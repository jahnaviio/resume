import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware for parsing JSON with a generous size limit for base64 file payloads
  app.use(express.json({ limit: '100mb' }));

  // Google OAuth URL endpoint
  app.get('/api/auth/url', (req, res) => {
    const clientId = req.query.client_id || process.env.VITE_GOOGLE_CLIENT_ID || '';
    const redirectUri = req.query.redirect_uri || '';
    
    if (!clientId) {
      return res.status(400).json({ error: 'Google Client ID is missing. Please configure it in the OAuth panel.' });
    }
    if (!redirectUri) {
      return res.status(400).json({ error: 'Redirect URI is missing.' });
    }

    const params = new URLSearchParams({
      client_id: clientId as string,
      redirect_uri: redirectUri as string,
      response_type: 'token',
      scope: 'https://www.googleapis.com/auth/documents https://www.googleapis.com/auth/drive.file',
      prompt: 'consent'
    });

    const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
    res.json({ url: authUrl });
  });

  // Google OAuth Callback endpoint - handles standard hash parsing for implicit flow
  app.get(['/auth/callback', '/auth/callback/'], (req, res) => {
    res.send(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Authentication Successful</title>
          <style>
            body {
              font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
              display: flex;
              align-items: center;
              justify-content: center;
              height: 100vh;
              background: #f8fafc;
              color: #0f172a;
              margin: 0;
            }
            .card {
              text-align: center;
              background: white;
              padding: 2rem;
              border-radius: 12px;
              box-shadow: 0 4px 12px rgba(0,0,0,0.05);
            }
            .spinner {
              border: 3px solid #f3f3f3;
              border-top: 3px solid #3b82f6;
              border-radius: 50%;
              width: 24px;
              height: 24px;
              animation: spin 1s linear infinite;
              margin: 0 auto 1rem auto;
            }
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
          </style>
        </head>
        <body>
          <div class="card">
            <div class="spinner"></div>
            <h3>Connecting to Google...</h3>
            <p>This window will close automatically shortly.</p>
          </div>
          <script>
            // Parse tokens from hash
            if (window.location.hash) {
              const hashParams = new URLSearchParams(window.location.hash.substring(1));
              const accessToken = hashParams.get('access_token');
              if (accessToken && window.opener) {
                window.opener.postMessage({ type: 'OAUTH_AUTH_SUCCESS', token: accessToken }, '*');
                window.close();
              }
            } else {
              const urlParams = new URLSearchParams(window.location.search);
              const error = urlParams.get('error');
              if (error && window.opener) {
                window.opener.postMessage({ type: 'OAUTH_AUTH_FAILURE', error: error }, '*');
                window.close();
              }
            }
          </script>
        </body>
      </html>
    `);
  });

  // API Route: Tailor Resume
  app.post('/api/tailor-resume', async (req, res) => {
    try {
      const { pdfBase64, textContent, targetRole } = req.body;

      if (!pdfBase64 && !textContent) {
        return res.status(400).json({ error: 'Please upload a resume PDF or supply the original text content.' });
      }

      if (!targetRole) {
        return res.status(400).json({ error: 'Please choose a target job role.' });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: 'GEMINI_API_KEY is not defined on the server side. Please check your system configuration.' });
      }

      const ai = new GoogleGenAI({ apiKey });

      const systemInstruction = `You are a high-end executive resume writing consultant and ATS (Applicant Tracking System) optimizer.
Your goal is to rebrand, rewrite, and format the user's existing resume to align beautifully for the target role: "${targetRole}".

CRITICAL INSTRUCTIONS:
1. TRUTHFUL & ACCURATE TRANSFORMATION:
   - Do NOT construct fake degrees, fake universities, fake employers, fake achievements, or fake personal contact details.
   - Refocus existing achievements, tasks, and project bullets to highlight aspects relevant to the target role.
   - Reframe technical achievements to showcase critical keywords, problem-solving, and metrics relevant to a "${targetRole}".

2. SUB-SECTION DIRECTIVES:
   - Name: Return the candidate's exact full name.
   - Contact Info: Preserve all original contact accounts: email, phone, location, LinkedIn, GitHub, etc. Do not modify.
   - Profile / Executive Summary: Write a highly polished, professional 2-3 sentence overview that positions the candidate as an incoming specialist/enthusiast for "${targetRole}", emphasizing relevant techniques, transferable strengths, and motivation.
   - Education: Maintain Vignan's Institute, Sri Chaitanya Junior college, and CGPA/percentage entries exactly as seen.
   - Skills Summary: Group logical role-related skills. Replace general machine learning concepts with target-role relevant skills where appropriate, ensuring they represent a truthful refinement of their technical capability (e.g., if Web Developer matches their portfolio/profile experience, include solid web techs like HTML, CSS, JavaScript, React, Tailwind, responsive design, Node.js, Express, REST APIs, Git, GitHub).
   - Projects: Rename or rewrite descriptions of their portfolio website, AI computer vision, or local chatbot to highlight structure, front-end features, APIs, server side, full stack, routing, interactive usability, performance and data structures relevant to development. Emphasize "Tools Used" and impact.
   - Experience: Map all positions and courses (AI Agents, Data Engineering, Job simulations) to role-specific bullet points. Write them in deep action-oriented sentences.

3. STRUCTURED JSON OUTPUT:
   You MUST return a JSON matching the requested schema exactly. No other conversational text.`;

      const jsonSchema = {
        type: 'OBJECT',
        properties: {
          name: { type: 'STRING' },
          contact: {
            type: 'OBJECT',
            properties: {
              email: { type: 'STRING' },
              phone: { type: 'STRING' },
              location: { type: 'STRING' },
              linkedin: { type: 'STRING' },
              github: { type: 'STRING' },
              portfolio: { type: 'STRING' }
            },
            required: ['email', 'phone']
          },
          summary: {
            type: 'OBJECT',
            properties: {
              title: { type: 'STRING' },
              text: { type: 'STRING' }
            },
            required: ['title', 'text']
          },
          education: {
            type: 'OBJECT',
            properties: {
              title: { type: 'STRING' },
              items: {
                type: 'ARRAY',
                items: {
                  type: 'OBJECT',
                  properties: {
                    institution: { type: 'STRING' },
                    degree: { type: 'STRING' },
                    cgpa: { type: 'STRING' },
                    year: { type: 'STRING' }
                  },
                  required: ['institution', 'degree']
                }
              }
            },
            required: ['title', 'items']
          },
          skills: {
            type: 'OBJECT',
            properties: {
              title: { type: 'STRING' },
              categories: {
                type: 'ARRAY',
                items: {
                  type: 'OBJECT',
                  properties: {
                    name: { type: 'STRING' },
                    items: {
                      type: 'ARRAY',
                      items: { type: 'STRING' }
                    }
                  },
                  required: ['name', 'items']
                }
              }
            },
            required: ['title', 'categories']
          },
          projects: {
            type: 'OBJECT',
            properties: {
              title: { type: 'STRING' },
              items: {
                type: 'ARRAY',
                items: {
                  type: 'OBJECT',
                  properties: {
                    name: { type: 'STRING' },
                    description: { type: 'STRING' },
                    tools: { type: 'STRING' }
                  },
                  required: ['name', 'description', 'tools']
                }
              }
            },
            required: ['title', 'items']
          },
          experience: {
            type: 'OBJECT',
            properties: {
              title: { type: 'STRING' },
              items: {
                type: 'ARRAY',
                items: {
                  type: 'OBJECT',
                  properties: {
                    role: { type: 'STRING' },
                    description: { type: 'STRING' }
                  },
                  required: ['role', 'description']
                }
              }
            },
            required: ['title', 'items']
          },
          achievements: {
            type: 'OBJECT',
            properties: {
              title: { type: 'STRING' },
              items: {
                type: 'ARRAY',
                items: { type: 'STRING' }
              }
            },
            required: ['title', 'items']
          }
        },
        required: [
          'name',
          'contact',
          'summary',
          'education',
          'skills',
          'projects',
          'experience',
          'achievements'
        ]
      };

      const contents: any[] = [];
      let promptText = `Analyze and optimize this resume for the target role: "${targetRole}".
Return the complete resume details in the requested structured JSON form. Make it robustly tailored, with high ATS keyword density.`;

      if (pdfBase64) {
        const base64Data = pdfBase64.includes(',') ? pdfBase64.split(',')[1] : pdfBase64;
        contents.push({
          inlineData: {
            mimeType: 'application/pdf',
            data: base64Data
          }
        });
        promptText += ` Note that the resume is provided in the PDF inline data. Please extract the structure and content accurately.`;
      } else if (textContent) {
        promptText += `\n\nHere is the original plain text of the resume:\n\n${textContent}`;
      }

      contents.push({ text: promptText });

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: contents,
        config: {
          systemInstruction: systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: jsonSchema as any
        }
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error('Gemini returned an empty text response.');
      }

      const tailoredData = JSON.parse(responseText);
      return res.json(tailoredData);

    } catch (error: any) {
      console.error('Error generating tailored resume:', error);
      return res.status(500).json({ error: error.message || 'An unexpected error occurred during resume tailoring.' });
    }
  });

  // Serve static assets and Vite SPA bundle
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
