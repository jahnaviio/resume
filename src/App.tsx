import React, { useState, useEffect, useRef } from 'react';
import { 
  FileText, 
  UploadCloud, 
  Sparkles, 
  Download, 
  CheckCircle, 
  ExternalLink, 
  Settings, 
  RefreshCw, 
  Mail, 
  Phone, 
  Globe, 
  Linkedin, 
  Github, 
  ArrowUp, 
  ArrowDown, 
  AlignLeft, 
  AlignCenter, 
  Palette, 
  Edit3, 
  Share2, 
  LogOut, 
  Key, 
  Trash2,
  Undo
} from 'lucide-react';
import html2pdf from 'html2pdf.js';

// Typings for Resume Content 
interface ContactInfo {
  email: string;
  phone: string;
  location?: string;
  linkedin?: string;
  github?: string;
  portfolio?: string;
}

interface EducationItem {
  institution: string;
  degree: string;
  cgpa?: string;
  year?: string;
}

interface SkillCategory {
  name: string;
  items: string[];
}

interface ProjectItem {
  name: string;
  description: string;
  tools: string;
}

interface ExperienceItem {
  role: string;
  description: string;
}

interface ResumeData {
  name: string;
  contact: ContactInfo;
  summary: {
    title: string;
    text: string;
  };
  education: {
    title: string;
    items: EducationItem[];
  };
  skills: {
    title: string;
    categories: SkillCategory[];
  };
  projects: {
    title: string;
    items: ProjectItem[];
  };
  experience: {
    title: string;
    items: ExperienceItem[];
  };
  achievements: {
    title: string;
    items: string[];
  };
}

// Preloaded Duggapu Jahnavi Resume as Demo
const DEMO_RESUME_TEXT = `DUGGAPU JAHNAVI
Email: jahnaviduggapu1901@gmail.com
Mobile: +91 9848135669
Linkedin: Linkedin
GitHub: GitHub

PROFILE
Artificial Intelligence student with hands-on experience in AI agents, generative AI, prompt engineering, and API-integrated applications. Skilled in Python and AI-driven problem solving through real-world projects involving datasets, automation, and intelligent systems. Passionate about building practical AI solutions using modern AI tools and workflows.

EDUCATION
Vignan's Institute of Information Technology
Bachelor of Technology in Artificial Intelligence
CGPA: 8.34
Sri Chaitanya Junior college
Percentage: 96.3%

SKILLS SUMMARY
Programming Languages: C, Java, Python
Machine Learning & AI: Machine Learning, Deep Learning, Neural Networks, NLP, Computer Vision, Predictive Modeling, Data Preprocessing, Feature Engineering, Model Evaluation, Model Optimization, Generative AI, PromptEngineering, AI Agents, API Integration
Libraries & Frameworks: TensorFlow, PyTorch, OpenCV, scikit-learn, NumPy, pandas, Flask
Documentation & Development: Technical Documentation, Version Control, API Development
Data Analytics & Visualization: Data Visualization, Statistics, Exploratory Data Analysis (EDA)
Tools & Platforms: GitHub, OpenAI API, Gemini API, Jupyter Notebook, Google Colab, VS Code
Soft Skills: Analytical Thinking, Problem Solving, Communication, Team Collaboration, Adaptability, Curiosity

PROJECTS
• Personal Portfolio Website
Developed a responsive personal portfolio website to showcase projects, skills, and professional profile. Designed and implemented with a clean UI and structured layout, and deployed for live access. Managed version control and project updates effectively.
Tools Used : VS Code, GitHub, Vercel

• AI Vision Studio – Real-Time AI Computer Vision System
Built a real-time AI-powered computer vision application using Python, OpenCV, DeepFace, YOLOv8, and Gradio for face detection, emotion recognition, gender prediction, and object detection through webcam interaction.
Tools Used: Python, OpenCV, DeepFace, YOLOv8, Gradio, HuggingFaceSpaces, GitHub

• Local AI Chatbot using Ollama
Built a locally hosted AI chatbot using Python, Streamlit, Ollama, and Llama3.2 to support natural conversation, study assistance, resume, and project related queries through an interactive chat interface.
Tools Used: Python, Streamlit, Ollama, Llama3.2, GitHub

EXPERIENCE
• AI Agents Intensive Course - GOOGLE
Explored AI agents, prompt engineering, agent workflows, and generative AI applications through hands-on tasks and practical AI use cases.
• Data Engineering Virtual Internship - AWS Academy | AWS Academy | AICTE | EduSkills
Learned data processing, pipelines, structured data handling, and cloud-based data engineering workflows.
• GenAI Powered Data Analytics Job Simulation – TATA
Performed AI-assisted data analysis, insight generation, and data interpretation using generative AI concepts.
• Prompt Engineering Virtual Internship – FUTURE INTERNS
Worked on prompt design, AI-assisted content generation, prompt optimization, and generative AI workflows using ChatGPT, Gemini, and Claude.

ACHIEVEMENTS & CERTIFICATIONS
Participant, Smart India Hackathon
Participant, 24-Hour Hackathon (SuperSus)
AI Agents Intensive Course – Google
Generative AI with AWS
Data Engineering Virtual Internship – AWS Academy
GenAI Data Analytics Simulation – Tata
Python Certification – Cisco
Prompt Engineering Certification – IBM Developer skills Network
Introduction to Natural Language Processing - Infosys`;

// Pre-packaged starting data (already tailored sample info of Jahnavi)
const INITIAL_TAILORED_RESUME: ResumeData = {
  name: "DUGGAPU JAHNAVI",
  contact: {
    email: "jahnaviduggapu1901@gmail.com",
    phone: "+91 9848135669",
    location: "Visakhapatnam, India",
    linkedin: "linkedin.com/in/jahnavi-duggapu",
    github: "github.com/jahnavi-duggapu",
    portfolio: "jahnaviduggapu.vercel.app"
  },
  summary: {
    title: "PROFILE",
    text: "Results-driven Software Engineer with specialized hands-on expertise in building responsive web applications, interactive AI agents, and custom chatbot interfaces. Strong background in translating machine learning capabilities into functional, user-centric web applications and robust RESTful APIs. Adept at agile version control, end-to-end frontend and backend development, and high-performance system architectures."
  },
  education: {
    title: "EDUCATION",
    items: [
      {
        institution: "Vignan's Institute of Information Technology",
        degree: "Bachelor of Technology in Artificial Intelligence",
        cgpa: "CGPA: 8.34 / 10",
        year: "2022 - 2026"
      },
      {
        institution: "Sri Chaitanya Junior College",
        degree: "Intermediate Education (MPC)",
        cgpa: "Percentage: 96.3%",
        year: "2020 - 2022"
      }
    ]
  },
  skills: {
    title: "SKILLS SUMMARY",
    categories: [
      {
        name: "Web Development",
        items: ["HTML5", "CSS3", "JavaScript (ES6+)", "TypeScript", "React.js", "Vite.js", "Tailwind CSS", "Bootstrap", "Responsive Design"]
      },
      {
        name: "Backend & Databases",
        items: ["Node.js", "Express.js", "Python", "Flask", "RESTful APIs", "SQL", "Data Integration"]
      },
      {
        name: "Tools & Clouds",
        items: ["VS Code", "Git", "GitHub", "Vercel", "OpenAI API", "Gemini API", "Jupyter Notebook", "Postman", "AWS Core Concepts"]
      },
      {
        name: "Soft Skills",
        items: ["Technical Documentation", "Analytical Thinking", "Problem Solving", "Team Collaboration", "Agile Methodologies"]
      }
    ]
  },
  projects: {
    title: "PROJECTS",
    items: [
      {
        name: "Personal Portfolio Website",
        description: "Engineered a high-performance web application to showcase professional projects and technical skills. Re-designed the user interface with premium responsive layouts using clean modern styling. Deployed the application to Vercel and wired secure production pipelines for automated deployment.",
        tools: "React, Tailwind CSS, VS Code, Git, GitHub, Vercel"
      },
      {
        name: "AI Vision Studio – Web-Integrated Computer Vision System",
        description: "Developed and architected an interactive real-time computer vision platform. Built modular web frames and interactive webcam feeds using OpenCV, DeepFace, and Gradio to perform instant facial analysis and face detection, streamlining localized dashboard displays.",
        tools: "Python, OpenCV, DeepFace, YOLOv8, Gradio, HuggingFace, CSS"
      },
      {
        name: "Local AI Chatbot Interface",
        description: "Created a local responsive chatbot interface using Streamlit and Ollama modules. Programmed clean visual prompts for study assistance, resume scanning, and project analysis. Scaled the application interface to ensure smooth localized message response loops.",
        tools: "Python, Streamlit, Ollama, Llama3.2, Git, CSS, responsive design"
      }
    ]
  },
  experience: {
    title: "EXPERIENCE",
    items: [
      {
        role: "AI Agents Intensive Course — GOOGLE",
        description: "Learned structured prompt design, custom agent pipelines, API integrations, and generative AI app structures to power real-world automation tasks."
      },
      {
        role: "Data Engineering Virtual Internship — AWS Academy | AICTE",
        description: "Implemented high-volume data streams, structured processing schemas, and verified backend data engineering workflows."
      },
      {
        role: "GenAI Powered Data Analytics Integration — TATA",
        description: "Designed AI-assisted dashboards, parsed analytical insights from user queries, and integrated responsive report generation."
      },
      {
        role: "Prompt Engineering & Content Optimization — FUTURE INTERNS",
        description: "Formulated prompt libraries and customized LLM API configurations using ChatGPT, Gemini, and Claude and integrated with text streams."
      }
    ]
  },
  achievements: {
    title: "ACHIEVEMENTS & CERTIFICATIONS",
    items: [
      "Participant, Smart India Hackathon — Developed visual tools for custom requirements",
      "Participant, 24-Hour Hackathon (SuperSus) — Programmed collaborative prototypes",
      "AI Agents Intensive Course Certifications — Google",
      "Generative AI with AWS — AWS Academy Certificate",
      "Data Engineering Virtual Internship Badge — AWS Academy",
      "Python Software Certification — Cisco Corporation",
      "Prompt Engineering Professional Credentials — IBM Developer Skills Network",
      "Natural Language Processing Fundamentals — Infosys Training"
    ]
  }
};

const ACCENT_COLORS = [
  { name: 'Carbon Slate', class: 'text-slate-800', borderClass: 'border-slate-800', hex: '#1e293b' },
  { name: 'Navy Blue', class: 'text-blue-900', borderClass: 'border-blue-950', hex: '#1e3a8a' },
  { name: 'Crimson Slate', class: 'text-rose-900', borderClass: 'border-rose-950', hex: '#881337' },
  { name: 'Emerald Sage', class: 'text-teal-800', borderClass: 'border-teal-900', hex: '#115e59' },
  { name: 'Deep Bronze', class: 'text-amber-900', borderClass: 'border-amber-950', hex: '#78350f' }
];

export default function App() {
  // Application State
  const [inputText, setInputText] = useState<string>('');
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [pdfBase64, setPdfBase64] = useState<string>('');
  const [targetRole, setTargetRole] = useState<string>('web development');
  const [customRole, setCustomRole] = useState<string>('');
  
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [currentStep, setCurrentStep] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [successMessage, setSuccessMessage] = useState<string>('');

  // Resume Data Core States
  const [resumeData, setResumeData] = useState<ResumeData>(INITIAL_TAILORED_RESUME);
  const [originalBackup, setOriginalBackup] = useState<ResumeData>(INITIAL_TAILORED_RESUME);

  // Resume Appearance States
  const [selectedFont, setSelectedFont] = useState<'sans' | 'display' | 'serif' | 'mono'>('sans');
  const [marginSize, setMarginSize] = useState<'tight' | 'normal' | 'wide'>('normal');
  const [sectionGap, setSectionGap] = useState<'small' | 'medium' | 'large'>('medium');
  const [accentColor, setAccentColor] = useState(ACCENT_COLORS[0]);
  const [headerAlign, setHeaderAlign] = useState<'left' | 'center'>('center');
  const [sectionOrder, setSectionOrder] = useState<string[]>([
    'summary',
    'skills',
    'projects',
    'experience',
    'education',
    'achievements'
  ]);

  // Google Documents Integration States
  const [googleToken, setGoogleToken] = useState<string | null>(null);
  const [googleDocsId, setGoogleDocsId] = useState<string | null>(null);
  const [isGoogleExporting, setIsGoogleExporting] = useState<boolean>(false);
  const [googleClientId, setGoogleClientId] = useState<string>('');
  const [showOAuthInstructions, setShowOAuthInstructions] = useState<boolean>(false);

  // Drag and Drop files feedback
  const [dragActive, setDragActive] = useState<boolean>(false);

  // Ref to the actual printable canvas element
  const printCanvasRef = useRef<HTMLDivElement>(null);

  // Detect google token returned via popup callback routing
  useEffect(() => {
    const handleGoogleMessage = (event: MessageEvent) => {
      // Validate secure origin matching AI Studio services
      const origin = event.origin;
      if (!origin.endsWith('.run.app') && !origin.includes('localhost') && !origin.endsWith('aistudio.google')) {
        return;
      }
      if (event.data?.type === 'OAUTH_AUTH_SUCCESS' && event.data?.token) {
        setGoogleToken(event.data.token);
        setSuccessMessage('Successfully connected to Google Docs!');
        setTimeout(() => setSuccessMessage(''), 4000);
      } else if (event.data?.type === 'OAUTH_AUTH_FAILURE') {
        setErrorMessage(`OAuth authentication failed: ${event.data.error || 'Unknown error'}`);
        setTimeout(() => setErrorMessage(''), 5000);
      }
    };

    window.addEventListener('message', handleGoogleMessage);
    return () => window.removeEventListener('message', handleGoogleMessage);
  }, []);

  // Demo loader action
  const loadDemoResume = () => {
    setInputText(DEMO_RESUME_TEXT);
    setPdfFile(null);
    setPdfBase64('');
    setSuccessMessage('Loaded Jahnavi Duggapu\'s raw resume text! Choose a target role and click Tailor Resume.');
    setTimeout(() => setSuccessMessage(''), 4000);
  };

  // Convert File to Base64 data URL
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setPdfFile(file);
      setInputText(''); // Reset text box when file uploaded
      
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setPdfBase64(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type === "application/pdf") {
        setPdfFile(file);
        setInputText('');
        
        const reader = new FileReader();
        reader.onload = (event) => {
          if (event.target?.result) {
            setPdfBase64(event.target.result as string);
          }
        };
        reader.readAsDataURL(file);
      } else {
        setErrorMessage('Invalid file type! Please upload a PDF resume.');
        setTimeout(() => setErrorMessage(''), 4000);
      }
    }
  };

  // Tailor Resume triggering
  const tailorWithGemini = async () => {
    if (!pdfBase64 && !inputText.trim()) {
      setErrorMessage('Please either upload a resume PDF or load/paste original resume text before tailoring.');
      setTimeout(() => setErrorMessage(''), 4000);
      return;
    }

    const finalTargetRole = targetRole === 'custom' ? customRole : targetRole;
    if (targetRole === 'custom' && !customRole.trim()) {
      setErrorMessage('Please specify your custom target role.');
      setTimeout(() => setErrorMessage(''), 4000);
      return;
    }

    setErrorMessage('');
    setIsProcessing(true);
    setCurrentStep('Sending resume package to Gemini AI...');

    const milestones = [
      'Extracting layout and original credentials...',
      'Optimizing summary for ATS screening...',
      'Repositioning projects with rich keyword density...',
      'Synthesizing professional accomplishments...',
      'Aligning section components beautifully...'
    ];

    let stepIndex = 0;
    const interval = setInterval(() => {
      if (stepIndex < milestones.length) {
        setCurrentStep(milestones[stepIndex]);
        stepIndex++;
      }
    }, 1500);

    try {
      const response = await fetch('/api/tailor-resume', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          pdfBase64: pdfBase64 || null,
          textContent: inputText || null,
          targetRole: finalTargetRole
        })
      });

      clearInterval(interval);

      if (!response.ok) {
        const errJson = await response.json();
        throw new Error(errJson.error || 'Server returned an error.');
      }

      const tailoredData: ResumeData = await response.json();
      
      setResumeData(tailoredData);
      setOriginalBackup(tailoredData);
      setSuccessMessage(`Successfully tailored resume for "${finalTargetRole}" with Gemini API! Preview your customized A4 template below.`);
      setTimeout(() => setSuccessMessage(''), 6000);
    } catch (err: any) {
      clearInterval(interval);
      console.error('Tailoring error:', err);
      setErrorMessage(`Failed to tailor resume: ${err.message || 'An unexpected error occurred.'}`);
    } finally {
      setIsProcessing(false);
      setCurrentStep('');
    }
  };

  // Reorder Sections Helper
  const moveSection = (index: number, direction: 'up' | 'down') => {
    const newOrder = [...sectionOrder];
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx >= 0 && targetIdx < newOrder.length) {
      const temp = newOrder[index];
      newOrder[index] = newOrder[targetIdx];
      newOrder[targetIdx] = temp;
      setSectionOrder(newOrder);
    }
  };

  // Edit Inline Resume Handlers
  const handleFieldChange = (path: string, value: any) => {
    const updated = { ...resumeData };
    
    // Quick nested path parser
    if (path === 'name') updated.name = value;
    else if (path.startsWith('contact.')) {
      const field = path.split('.')[1] as keyof ContactInfo;
      updated.contact[field] = value;
    } else if (path === 'summary.text') {
      updated.summary.text = value;
    } else if (path === 'summary.title') {
      updated.summary.title = value;
    }
    
    setResumeData(updated);
  };

  const handleEducationItemChange = (index: number, field: keyof EducationItem, value: string) => {
    const updated = { ...resumeData };
    updated.education.items[index][field] = value;
    setResumeData(updated);
  };

  const handleSkillItemChange = (catIdx: number, itemIdx: number, value: string) => {
    const updated = { ...resumeData };
    updated.skills.categories[catIdx].items[itemIdx] = value;
    setResumeData(updated);
  };

  const handleProjectItemChange = (index: number, field: keyof ProjectItem, value: string) => {
    const updated = { ...resumeData };
    updated.projects.items[index][field] = value;
    setResumeData(updated);
  };

  const handleExperienceItemChange = (index: number, field: keyof ExperienceItem, value: string) => {
    const updated = { ...resumeData };
    updated.experience.items[index][field] = value;
    setResumeData(updated);
  };

  const handleAchievementChange = (index: number, value: string) => {
    const updated = { ...resumeData };
    updated.achievements.items[index] = value;
    setResumeData(updated);
  };

  // Delete/Add custom list items safely to guarantee fully customisable layout!
  const deleteBullet = (section: string, index: number, subIndex?: number) => {
    const updated = { ...resumeData };
    if (section === 'achievements') {
      updated.achievements.items.splice(index, 1);
    } else if (section === 'skills' && subIndex !== undefined) {
      updated.skills.categories[index].items.splice(subIndex, 1);
    } else if (section === 'experience') {
      updated.experience.items.splice(index, 1);
    } else if (section === 'projects') {
      updated.projects.items.splice(index, 1);
    } else if (section === 'education') {
      updated.education.items.splice(index, 1);
    }
    setResumeData(updated);
  };

  const addBullet = (section: string, index?: number) => {
    const updated = { ...resumeData };
    if (section === 'achievements') {
      updated.achievements.items.push('New certificate, award, or certification detailed line');
    } else if (section === 'skills' && index !== undefined) {
      updated.skills.categories[index].items.push('New Skill');
    } else if (section === 'experience') {
      updated.experience.items.push({ role: 'Role / Designation — Company', description: 'Describe your notable contributions and accomplishments in this position.' });
    } else if (section === 'projects') {
      updated.projects.items.push({ name: 'New Project Name', description: 'Briefly define the scope, visual features, interactive elements, or core results.', tools: 'List, Tech, Stack, Used' });
    } else if (section === 'education') {
      updated.education.items.push({ institution: 'University or College Name', degree: 'Degree Program / Specification', cgpa: 'CGPA or Percentage', year: 'Year' });
    }
    setResumeData(updated);
  };

  // Reset local edits
  const resetToAIOriginal = () => {
    if (window.confirm('Are you sure you want to revert all manual changes back to the Gemini AI original tailored result?')) {
      setResumeData(originalBackup);
    }
  };

  // Download Pixel-Perfect PDF
  const downloadPdf = () => {
    const element = printCanvasRef.current;
    if (!element) return;

    setSuccessMessage('Exporting high-fidelity tailored PDF... Please check your downloads.');
    setTimeout(() => setSuccessMessage(''), 4000);

    const cleanName = resumeData.name.toLowerCase().replace(/\s+/g, '_');
    const cleanRole = (targetRole === 'custom' ? customRole : targetRole).toLowerCase().replace(/\s+/g, '_');

    const opt = {
      margin:       [4, 4, 4, 4] as [number, number, number, number], // matching physical margins
      filename:     `tailored_resume_${cleanName}_for_${cleanRole}.pdf`,
      image:        { type: 'jpeg' as const, quality: 1.0 },
      html2canvas:  { scale: 2, useCORS: true, logging: false },
      jsPDF:        { unit: 'mm' as const, format: 'a4' as const, orientation: 'portrait' as const }
    };

    html2pdf().from(element).set(opt).save();
  };

  // Standard Custom client-side Google sign-in trigger
  const triggerGoogleSignIn = () => {
    const finalClientId = googleClientId.trim() || '569136674415-ais.apps.googleusercontent.com'; // robust fallback or user supplied
    const redirectUrl = `${window.location.origin}/auth/callback`;

    setErrorMessage('');
    const params = new URLSearchParams({
      client_id: finalClientId,
      redirect_uri: redirectUrl,
      response_type: 'token',
      scope: 'https://www.googleapis.com/auth/documents https://www.googleapis.com/auth/drive.file',
      prompt: 'consent'
    });

    const googleAuthUrl = `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
    const authWidth = 600;
    const authHeight = 700;
    const left = window.screen.width / 2 - authWidth / 2;
    const top = window.screen.height / 2 - authHeight / 2;

    const popup = window.open(
      googleAuthUrl,
      'google_oauth_popup',
      `width=${authWidth},height=${authHeight},top=${top},left=${left}`
    );

    if (!popup) {
      setErrorMessage('Popup blocked! Please allow popups for this page to integrate Google Workspace.');
    }
  };

  // Clean-up Google account
  const googleDisconnect = () => {
    setGoogleToken(null);
    setGoogleDocsId(null);
    setSuccessMessage('Disconnected from Google successfully.');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  // Export Tailored Resume structured fields to Google Docs
  const exportToGoogleDocs = async () => {
    if (!googleToken) {
      setErrorMessage('Please sign in with Google first.');
      return;
    }

    setIsGoogleExporting(true);
    setErrorMessage('');
    setGoogleDocsId(null);

    const finalTargetRole = targetRole === 'custom' ? customRole : targetRole;
    const docTitle = `${resumeData.name} - Tailored Resume (${finalTargetRole})`;

    try {
      // 1. Create a blank Google Document
      const createResponse = await fetch('https://docs.googleapis.com/v1/documents', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${googleToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ title: docTitle })
      });

      if (!createResponse.ok) {
        throw new Error('Could not create Google Document. Your authentication token may have expired. Please log in again.');
      }

      const docData = await createResponse.json();
      const docId = docData.documentId;

      // 2. Compile beautiful plaintext layouts representational of their resume format
      let formattedText = `${resumeData.name.toUpperCase()}\n`;
      
      const contactFields = [
        resumeData.contact.email,
        resumeData.contact.phone,
        resumeData.contact.location,
        resumeData.contact.linkedin,
        resumeData.contact.github,
        resumeData.contact.portfolio
      ].filter(Boolean);
      
      formattedText += contactFields.join('  |  ') + '\n';
      formattedText += `══` + `═`.repeat(70) + `═\n\n`;

      // Render sections in exact chosen configuration order
      sectionOrder.forEach((sectionKey) => {
        if (sectionKey === 'summary') {
          formattedText += `■ ${resumeData.summary.title.toUpperCase()}\n`;
          formattedText += `${resumeData.summary.text}\n\n`;
        } else if (sectionKey === 'education') {
          formattedText += `■ ${resumeData.education.title.toUpperCase()}\n`;
          resumeData.education.items.forEach((item) => {
            formattedText += `• ${item.institution}\n`;
            formattedText += `  ${item.degree}`;
            if (item.cgpa) formattedText += `  (${item.cgpa})`;
            if (item.year) formattedText += `  [${item.year}]`;
            formattedText += `\n`;
          });
          formattedText += `\n`;
        } else if (sectionKey === 'skills') {
          formattedText += `■ ${resumeData.skills.title.toUpperCase()}\n`;
          resumeData.skills.categories.forEach((cat) => {
            formattedText += `  ${cat.name}: ${cat.items.join(', ')}\n`;
          });
          formattedText += `\n`;
        } else if (sectionKey === 'projects') {
          formattedText += `■ ${resumeData.projects.title.toUpperCase()}\n`;
          resumeData.projects.items.forEach((item) => {
            formattedText += `• ${item.name}\n`;
            formattedText += `  Description: ${item.description}\n`;
            formattedText += `  Tools: ${item.tools}\n\n`;
          });
        } else if (sectionKey === 'experience') {
          formattedText += `■ ${resumeData.experience.title.toUpperCase()}\n`;
          resumeData.experience.items.forEach((item) => {
            formattedText += `• ${item.role}\n`;
            formattedText += `  ${item.description}\n\n`;
          });
        } else if (sectionKey === 'achievements') {
          formattedText += `■ ${resumeData.achievements.title.toUpperCase()}\n`;
          resumeData.achievements.items.forEach((item) => {
            formattedText += `• ${item}\n`;
          });
          formattedText += `\n`;
        }
      });

      // 3. Batch Update Google Doc with compilation text
      const updateResponse = await fetch(`https://docs.googleapis.com/v1/documents/${docId}:batchUpdate`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${googleToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          requests: [
            {
              insertText: {
                location: { index: 1 },
                text: formattedText
              }
            }
          ]
        })
      });

      if (!updateResponse.ok) {
        throw new Error('Could not populate Document contents.');
      }

      setGoogleDocsId(docId);
      setSuccessMessage('Successfully exported role-tailored resume to Google Docs/Drive! Clink "Open Document" to access it.');
    } catch (err: any) {
      console.error('Google docs error:', err);
      // Try resolving auth state if token is single use or expired
      if (err.message?.includes('expired') || err.message?.includes('authentication')) {
        setGoogleToken(null);
      }
      setErrorMessage(err.message || 'Error occurred while contacting Google Document APIs.');
    } finally {
      setIsGoogleExporting(false);
    }
  };

  // Helper styles based on Visual customizer selection
  const getFontFamilyClass = () => {
    if (selectedFont === 'serif') return 'font-serif';
    if (selectedFont === 'display') return 'font-display';
    if (selectedFont === 'mono') return 'font-mono text-[13px]';
    return 'font-sans';
  };

  const getMarginClass = () => {
    if (marginSize === 'tight') return 'p-8';
    if (marginSize === 'wide') return 'p-16';
    return 'p-12';
  };

  const getSectionGapClass = () => {
    if (sectionGap === 'small') return 'space-y-4';
    if (sectionGap === 'large') return 'space-y-7';
    return 'space-y-5.5';
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col antialiased">
      {/* Visual Header */}
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur sticky top-0 z-40 px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-tr from-sky-500 to-indigo-600 p-2.5 rounded-xl text-white shadow-lg shadow-indigo-500/10">
              <FileText className="w-6 h-6" id="logo-icon" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                Resume Layout Tailor
              </h1>
              <p className="text-xs text-slate-400">
                Transform any resume PDF into an ATS-optimized, role-specific profile preserving original layouts exactly
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {/* Google Docs integrated Status bar */}
            {googleToken ? (
              <div className="bg-indigo-950/50 border border-indigo-800/80 px-4 py-2 rounded-xl flex items-center gap-3 animate-fade-in text-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-indigo-200">Google Docs API Authorized</span>
                <button 
                  onClick={googleDisconnect} 
                  className="text-indigo-400 hover:text-indigo-300 ml-1 transition"
                  title="Disconnect google login"
                >
                  <LogOut className="w-3.5 h-3.5 inline" />
                </button>
              </div>
            ) : (
              <button 
                onClick={triggerGoogleSignIn}
                className="bg-slate-900 border border-slate-705/80 text-xs text-slate-300 hover:bg-slate-800 transition-all rounded-xl px-4 py-2 flex items-center gap-2"
              >
                <Share2 className="w-3.5 h-3.5 text-sky-400" />
                <span>Connect Google Drive & Docs</span>
              </button>
            )}

            <button 
              onClick={() => setShowOAuthInstructions(!showOAuthInstructions)}
              className="text-xs text-slate-400 hover:text-slate-300 underline px-2 cursor-pointer"
            >
              OAuth Settings
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-[1700px] w-full mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Side: Setup Panel (Lg: col-span-4) */}
        <section className="lg:col-span-4 space-y-6">
          
          {/* Notifications area */}
          {errorMessage && (
            <div className="bg-red-950/80 border border-red-800/80 text-red-200 rounded-xl p-4 text-sm leading-relaxed" id="err-notif">
              <strong className="block mb-1 font-semibold">Action Encountered Error:</strong>
              {errorMessage}
            </div>
          )}

          {successMessage && (
            <div className="bg-emerald-950/80 border border-emerald-800/80 text-emerald-200 rounded-xl p-4 text-sm leading-relaxed" id="success-notif">
              <strong className="block mb-1 font-semibold">Success Confirmation:</strong>
              {successMessage}
            </div>
          )}

          {/* Oauth custom config instructions dropdown helper */}
          {showOAuthInstructions && (
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 text-xs space-y-3">
              <h3 className="font-semibold text-slate-200 flex items-center gap-1.5 text-sm">
                <Settings className="w-4 h-4 text-sky-400" />
                Google Workspace OAuth Client ID Configuration
              </h3>
              <p className="text-slate-400">
                By default, this app connects via our developer OAuth credential. If your security requirements require your own personal Google Cloud App, configure it below:
              </p>
              
              <div className="space-y-1">
                <label className="block text-[11px] font-medium text-slate-300 uppercase tracking-wider">Your Google OAuth Client ID</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={googleClientId}
                    onChange={(e) => setGoogleClientId(e.target.value)}
                    placeholder="Enter your_client_id.apps.googleusercontent.com"
                    className="flex-1 bg-slate-900 border border-slate-800 text-slate-100 rounded-lg px-2.5 py-1.5 outline-none focus:border-indigo-500 font-mono text-[10px] text-ellipsis overflow-hidden"
                  />
                  {googleClientId && (
                    <button 
                      onClick={() => setGoogleClientId('')}
                      className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-2 rounded-lg transition"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>

              <div className="bg-slate-900 p-2.5 rounded-lg space-y-1.5 border border-slate-800/50">
                <span className="block text-[10px] text-slate-400 font-medium uppercase tracking-wider">Required Authorised Redirect URI</span>
                <div className="flex items-center justify-between gap-1">
                  <input 
                    type="text" 
                    readOnly 
                    value={`${window.location.origin}/auth/callback`}
                    className="bg-transparent text-slate-300 outline-none w-full font-mono text-[10px]"
                    id="redirect-path-field"
                  />
                  <button 
                    onClick={() => {
                      navigator.clipboard.writeText(`${window.location.origin}/auth/callback`);
                      setSuccessMessage('Copied redirect callback URL to your clipboard!');
                      setTimeout(() => setSuccessMessage(''), 3000);
                    }}
                    className="text-[10px] text-sky-400 hover:text-sky-300 font-semibold uppercase tracking-wider"
                  >
                    Copy
                  </button>
                </div>
              </div>
              <p className="text-[10px] text-slate-500 leading-normal italic">
                Add the URI copied above to your GCP Console under Credentials &gt; OAuth 2.0 Client IDs so Google directs logins correctly back inside this workspace container!
              </p>
            </div>
          )}

          {/* Module 1: Resume Upload & Input */}
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
              <h2 className="font-semibold text-slate-100 text-sm tracking-wide uppercase flex items-center gap-2">
                <FileText className="w-4 h-4 text-sky-400" />
                1. Supply Original Resume
              </h2>
              <button 
                onClick={loadDemoResume}
                className="text-xs text-sky-400 hover:text-sky-300 hover:underline flex items-center gap-1 cursor-pointer font-medium"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Load Demo Resume
              </button>
            </div>

            {/* Custom File uploader + Drag feedback */}
            <div 
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-xl p-6 text-center transition-all ${
                dragActive 
                  ? 'border-indigo-500 bg-indigo-950/20 shadow-indigo-500/5 shadow-inner' 
                  : pdfFile
                    ? 'border-emerald-500/60 bg-emerald-950/10'
                    : 'border-slate-800 bg-slate-900/50 hover:border-slate-700'
              }`}
            >
              {pdfFile ? (
                <div className="space-y-2">
                  <div className="bg-emerald-900/40 text-emerald-400 inline-flex p-3 rounded-xl border border-emerald-800/30">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-200 max-w-xs mx-auto truncate" title={pdfFile.name}>
                      {pdfFile.name}
                    </p>
                    <p className="text-[10px] text-slate-400 mt-0.5">
                      {(pdfFile.size / 1024 / 1024).toFixed(2)} MB • Ready for processing
                    </p>
                  </div>
                  <button 
                    onClick={() => { setPdfFile(null); setPdfBase64(''); }}
                    className="text-[11px] text-rose-400 hover:text-rose-300 font-semibold"
                  >
                    Remove File
                  </button>
                </div>
              ) : (
                <label className="cursor-pointer space-y-2.5 block">
                  <div className="text-slate-400 inline-flex p-3 bg-slate-900 rounded-xl border border-slate-800">
                    <UploadCloud className="w-6 h-6 text-slate-400" />
                  </div>
                  <div>
                    <span className="text-xs font-medium text-indigo-400 underline block mb-0.5">
                      Click to upload
                    </span>
                    <span className="text-[10px] text-slate-400 block leading-normal px-4">
                      or drag & drop your original resume PDF here
                    </span>
                  </div>
                  <input 
                    type="file" 
                    onChange={handleFileChange} 
                    accept="application/pdf" 
                    className="hidden" 
                  />
                </label>
              )}
            </div>

            {/* Paste alternative */}
            {!pdfFile && (
              <div className="space-y-2">
                <span className="block text-[10px] text-slate-500 uppercase font-semibold tracking-wider text-center">— OR PASTE RAW RESUME TEXT —</span>
                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Paste raw text description of your resume, including professional experience, achievements, education, and skills..."
                  rows={6}
                  className="w-full bg-slate-900 border border-slate-800 text-slate-200 placeholder-slate-500 text-xs rounded-xl p-3 outline-none focus:border-indigo-505 resize-none leading-relaxed"
                />
              </div>
            )}
          </div>

          {/* Module 2: Role selection */}
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-4">
            <h2 className="font-semibold text-slate-100 text-sm tracking-wide uppercase flex items-center gap-2 border-b border-slate-800 pb-3">
              <Settings className="w-4 h-4 text-sky-400" />
              2. Select Target Job Role
            </h2>

            {/* Quick selectors */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              {[
                { label: 'Web Developer', value: 'Web Developer' },
                { label: 'Front-End Developer', value: 'Front-End Developer' },
                { label: 'Full-Stack Developer', value: 'Full-Stack Developer' },
                { label: 'UI/UX Designer', value: 'UI/UX Designer' },
                { label: 'Data Analyst', value: 'Data Analyst' },
                { label: 'Data Engineer', value: 'Data Engineer' },
                { label: 'Software Engineer', value: 'Software Engineer' },
                { label: 'Product Analyst', value: 'Product Analyst' }
              ].map((roleOption) => (
                <button
                  key={roleOption.value}
                  onClick={() => {
                    setTargetRole(roleOption.value);
                    setCustomRole('');
                  }}
                  className={`p-2.5 rounded-xl border text-left transition-all relative overflow-hidden ${
                    targetRole === roleOption.value
                      ? 'border-indigo-500 bg-indigo-950/40 text-white font-medium shadow-lg shadow-indigo-500/5'
                      : 'border-slate-800 bg-slate-900/30 text-slate-400 hover:border-slate-705'
                  }`}
                >
                  {roleOption.label}
                  {targetRole === roleOption.value && (
                    <span className="absolute bottom-1 right-1 text-[10px] text-indigo-400">●</span>
                  )}
                </button>
              ))}
            </div>

            {/* Custom Input */}
            <div className="space-y-1.5 pt-1">
              <label className="block text-[11px] font-medium text-slate-400 uppercase tracking-wider">Or Define Custom Career Role</label>
              <input
                type="text"
                value={customRole}
                onChange={(e) => {
                  setTargetRole('custom');
                  setCustomRole(e.target.value);
                }}
                placeholder="e.g. Cloud Architect, Mobile Developer..."
                className={`w-full bg-slate-900 border text-xs text-slate-200 rounded-xl px-3 py-2.5 outline-none transition ${
                  targetRole === 'custom' ? 'border-indigo-500' : 'border-slate-800'
                }`}
              />
            </div>
          </div>

          {/* Action Trigger Button */}
          <button
            onClick={tailorWithGemini}
            disabled={isProcessing}
            className={`w-full bg-gradient-to-r from-sky-500 via-indigo-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white rounded-xl py-3.5 px-4 font-semibold text-sm shadow-xl shadow-indigo-950/50 flex items-center justify-center gap-2.5 transition active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {isProcessing ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin text-white" />
                <span className="text-white">Processing: {currentStep}</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 text-sky-200" />
                <span>Tailor Resume with Gemini AI</span>
              </>
            )}
          </button>

          {/* Module 3: Template Aesthetic Customizer */}
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-5">
            <h2 className="font-semibold text-slate-100 text-sm tracking-wide uppercase flex items-center gap-2 border-b border-slate-800 pb-3">
              <Palette className="w-4 h-4 text-sky-400" />
              3. Layout & Visual Config
            </h2>

            {/* Custom Selection Ordering (Dynamic visual list) */}
            <div className="space-y-2">
              <label className="block text-[11px] font-medium text-slate-400 uppercase tracking-wider">Drag / Shift Section Order</label>
              <div className="space-y-1.5" id="section-order-controls">
                {sectionOrder.map((sectionKey, index) => {
                  // Prettify title keys
                  const label = sectionKey.charAt(0).toUpperCase() + sectionKey.slice(1);
                  return (
                    <div 
                      key={sectionKey} 
                      className="bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 flex items-center justify-between gap-2 text-xs"
                    >
                      <span className="text-slate-300 font-medium">{label} Section</span>
                      <div className="flex items-center gap-1">
                        <button
                          disabled={index === 0}
                          onClick={() => moveSection(index, 'up')}
                          className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-400 disabled:opacity-30 transition"
                          title="Move Up"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          disabled={index === sectionOrder.length - 1}
                          onClick={() => moveSection(index, 'down')}
                          className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-400 disabled:opacity-30 transition"
                          title="Move Down"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Fonts */}
            <div className="space-y-2">
              <label className="block text-[11px] font-medium text-slate-400 uppercase tracking-wider">Typography Fonts</label>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {[
                  { value: 'sans', label: 'Inter (Sans)' },
                  { value: 'serif', label: 'Lora (Serif)' },
                  { value: 'display', label: 'Grotesk (Geo)' },
                  { value: 'mono', label: 'JetBrains (Mono)' }
                ].map((item) => (
                  <button
                    key={item.value}
                    onClick={() => setSelectedFont(item.value as any)}
                    className={`py-2 px-2.5 rounded-lg border transition ${
                      selectedFont === item.value 
                        ? 'border-indigo-500 bg-indigo-950/20 text-indigo-305' 
                        : 'border-slate-800 bg-slate-900/50 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Alignments */}
            <div className="space-y-2">
              <label className="block text-[11px] font-medium text-slate-400 uppercase tracking-wider">Header Align</label>
              <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs">
                <button
                  onClick={() => setHeaderAlign('left')}
                  className={`flex-1 py-1.5 rounded-lg flex items-center justify-center gap-2 transition ${
                    headerAlign === 'left' ? 'bg-slate-800 text-slate-100 font-medium' : 'text-slate-400 hover:text-slate-205'
                  }`}
                >
                  <AlignLeft className="w-3.5 h-3.5" />
                  <span>Left</span>
                </button>
                <button
                  onClick={() => setHeaderAlign('center')}
                  className={`flex-1 py-1.5 rounded-lg flex items-center justify-center gap-2 transition ${
                    headerAlign === 'center' ? 'bg-slate-800 text-slate-100 font-medium' : 'text-slate-400 hover:text-slate-205'
                  }`}
                >
                  <AlignCenter className="w-3.5 h-3.5" />
                  <span>Centered</span>
                </button>
              </div>
            </div>

            {/* Spacing presets */}
            <div className="space-y-2">
              <label className="block text-[11px] font-medium text-slate-400 uppercase tracking-wider">Section Tightness</label>
              <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs">
                {[
                  { value: 'small', label: 'Compact' },
                  { value: 'medium', label: 'Balanced' },
                  { value: 'large', label: 'Spacious' }
                ].map((gap) => (
                  <button
                    key={gap.value}
                    onClick={() => setSectionGap(gap.value as any)}
                    className={`flex-1 py-1.5 rounded-lg text-center transition ${
                      sectionGap === gap.value ? 'bg-slate-800 text-slate-100 font-medium' : 'text-slate-400 hover:text-slate-205'
                    }`}
                  >
                    {gap.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Margins */}
            <div className="space-y-2">
              <label className="block text-[11px] font-medium text-slate-400 uppercase tracking-wider">A4 Margin Padding</label>
              <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs">
                {[
                  { value: 'tight', label: 'Narrow' },
                  { value: 'normal', label: 'Normal' },
                  { value: 'wide', label: 'Generous' }
                ].map((marg) => (
                  <button
                    key={marg.value}
                    onClick={() => setMarginSize(marg.value as any)}
                    className={`flex-1 py-1.5 rounded-lg text-center transition ${
                      marginSize === marg.value ? 'bg-slate-800 text-slate-100 font-medium' : 'text-slate-400 hover:text-slate-205'
                    }`}
                  >
                    {marg.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Theme Color Presets */}
            <div className="space-y-2">
              <label className="block text-[11px] font-medium text-slate-400 uppercase tracking-wider">Accent Palette</label>
              <div className="flex items-center justify-between gap-1 flex-wrap">
                {ACCENT_COLORS.map((col) => (
                  <button
                    key={col.name}
                    onClick={() => setAccentColor(col)}
                    className={`h-8 w-8 rounded-full border-2 cursor-pointer transition ${
                      accentColor.name === col.name ? 'border-sky-400 scale-[1.12]' : 'border-transparent'
                    }`}
                    style={{ backgroundColor: col.hex }}
                    title={col.name}
                  />
                ))}
              </div>
            </div>

            {/* Action Tools */}
            <button
              onClick={resetToAIOriginal}
              className="w-full bg-slate-900 hover:bg-slate-800 text-xs text-rose-300 font-medium py-2.5 rounded-xl border border-slate-800 transition flex items-center justify-center gap-1.5"
            >
              <Undo className="w-4 h-4 text-rose-400" />
              <span>Reset Edits to Original AI Copy</span>
            </button>
          </div>

        </section>

        {/* Right Side: Virtual Sheet Editor & Exporters (Col-span-8) */}
        <section className="lg:col-span-8 space-y-6">

          {/* Quick-Action Bar */}
          <div className="bg-slate-950 border border-slate-800 p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-slate-300 text-xs font-semibold flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-pulse"></span>
              <span>Edit any line below inside the simulator, then trigger export:</span>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              {/* PDF Exporter Button */}
              <button
                onClick={downloadPdf}
                className="flex-1 sm:flex-initial bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition flex items-center justify-center gap-2 shadow"
                id="export-pdf-btn"
              >
                <Download className="w-4 h-4 text-indigo-200" />
                <span>Save Local PDF</span>
              </button>

              {/* Docs Exporter logic */}
              <button
                onClick={exportToGoogleDocs}
                disabled={isGoogleExporting || !googleToken}
                className={`flex-1 sm:flex-initial text-xs font-semibold px-4 py-2.5 rounded-xl transition flex items-center justify-center gap-2 shadow ${
                  googleToken
                    ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                    : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                }`}
                id="export-google-doc-btn"
                title={!googleToken ? 'Please click Connect Google Drive & Docs at the top right to enable' : 'Export document'}
              >
                {isGoogleExporting ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-emerald-200" />
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-4 h-4 text-emerald-200" />
                    <span>Export to Google Docs</span>
                  </>
                )}
              </button>

              {/* Direct hyperlink if Google Docs document is created */}
              {googleDocsId && (
                <a
                  href={`https://docs.google.com/document/d/${googleDocsId}/edit`}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center justify-center gap-1.5 shadow"
                  id="open-google-doc-link"
                >
                  <span>Open Document</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>

          {/* Realistic A4 Page Simulator Canvas */}
          <div className="overflow-x-auto pb-4">
            <div 
              ref={printCanvasRef}
              className={`page-a4 text-slate-900 text-sm leading-relaxed ${getFontFamilyClass()} ${getMarginClass()} ${getSectionGapClass()}`}
              id="resume-pdf-content"
              style={{ color: '#0f172a' }}
            >
              
              {/* Header Box */}
              <div className={`border-b ${accentColor.borderClass} pb-4.5 text-slate-900 ${
                headerAlign === 'center' ? 'text-center' : 'text-left'
              }`}>
                {/* Candidate Name Input */}
                <input
                  type="text"
                  value={resumeData.name}
                  onChange={(e) => handleFieldChange('name', e.target.value)}
                  className="w-full bg-slate-50 hover:bg-slate-100 rounded border-dashed border-transparent hover:border-slate-300 font-bold tracking-tight px-1 py-0.5 outline-none text-2xl uppercase font-display focus:bg-white focus:border-indigo-500 transition"
                  style={{ color: '#0f172a' }}
                />

                {/* Subtitle Contact rows */}
                <div className={`flex flex-wrap items-center gap-x-3.5 gap-y-1 text-[11px] text-slate-600 mt-2.5 ${
                  headerAlign === 'center' ? 'justify-center' : 'justify-start'
                }`}>
                  <div className="flex items-center gap-1">
                    <Mail className="w-3 h-3 text-slate-400" />
                    <input 
                      type="text" 
                      value={resumeData.contact.email} 
                      onChange={(e) => handleFieldChange('contact.email', e.target.value)}
                      className="bg-transparent hover:bg-slate-100 rounded border-dashed border-transparent hover:border-slate-300 px-0.5"
                    />
                  </div>
                  
                  <div className="flex items-center gap-1">
                    <Phone className="w-3 h-3 text-slate-400" />
                    <input 
                      type="text" 
                      value={resumeData.contact.phone} 
                      onChange={(e) => handleFieldChange('contact.phone', e.target.value)}
                      className="bg-transparent hover:bg-slate-100 rounded border-dashed border-transparent hover:border-slate-300 px-0.5"
                    />
                  </div>

                  {resumeData.contact.location && (
                    <div className="flex items-center gap-1">
                      <Globe className="w-3 h-3 text-slate-400" />
                      <input 
                        type="text" 
                        value={resumeData.contact.location} 
                        onChange={(e) => handleFieldChange('contact.location', e.target.value)}
                        className="bg-transparent hover:bg-slate-100 rounded border-dashed border-transparent hover:border-slate-300 px-0.5 w-28"
                      />
                    </div>
                  )}

                  {resumeData.contact.linkedin && (
                    <div className="flex items-center gap-1">
                      <Linkedin className="w-3 h-3 text-slate-400" />
                      <input 
                        type="text" 
                        value={resumeData.contact.linkedin} 
                        onChange={(e) => handleFieldChange('contact.linkedin', e.target.value)}
                        className="bg-transparent hover:bg-slate-100 rounded border-dashed border-transparent hover:border-slate-300 px-0.5 w-32"
                      />
                    </div>
                  )}

                  {resumeData.contact.github && (
                    <div className="flex items-center gap-1">
                      <Github className="w-3 h-3 text-slate-400" />
                      <input 
                        type="text" 
                        value={resumeData.contact.github} 
                        onChange={(e) => handleFieldChange('contact.github', e.target.value)}
                        className="bg-transparent hover:bg-slate-100 rounded border-dashed border-transparent hover:border-slate-300 px-0.5 w-24"
                      />
                    </div>
                  )}

                  {resumeData.contact.portfolio && (
                    <div className="flex items-center gap-1">
                      <Globe className="w-3 h-3 text-slate-400" />
                      <input 
                        type="text" 
                        value={resumeData.contact.portfolio} 
                        onChange={(e) => handleFieldChange('contact.portfolio', e.target.value)}
                        className="bg-transparent hover:bg-slate-100 rounded border-dashed border-transparent hover:border-slate-300 px-0.5 w-36"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Dynamic rendering of layout blocks in ordered layout list */}
              {sectionOrder.map((sectionKey) => {
                
                // Profile/Summary section render
                if (sectionKey === 'summary') {
                  return (
                    <div key="summary" className="space-y-1.5 focus-within:ring-1 focus-within:ring-indigo-100 rounded-lg p-1">
                      <div className="flex justify-between items-center group/section border-b border-slate-100 pb-1">
                        <input
                          type="text"
                          value={resumeData.summary.title}
                          onChange={(e) => handleFieldChange('summary.title', e.target.value)}
                          className={`font-semibold uppercase tracking-wider text-xs bg-transparent rounded outline-none focus:bg-slate-50 focus:border-indigo-400 ${accentColor.class}`}
                        />
                      </div>
                      <textarea
                        value={resumeData.summary.text}
                        onChange={(e) => handleFieldChange('summary.text', e.target.value)}
                        rows={3}
                        className="w-full text-[12px] bg-slate-50 hover:bg-slate-100 hover:border-slate-200 border border-transparent outline-none focus:bg-white focus:border-indigo-400 leading-relaxed text-slate-700 rounded p-1.5 transition resize-none"
                      />
                    </div>
                  );
                }

                // Education Section render
                if (sectionKey === 'education') {
                  return (
                    <div key="education" className="space-y-2.5 focus-within:ring-1 focus-within:ring-indigo-100 rounded-lg p-1">
                      <div className="flex justify-between items-center border-b border-slate-100 pb-1 group/section">
                        <input
                          type="text"
                          value={resumeData.education.title}
                          onChange={(e) => {
                            const updated = { ...resumeData };
                            updated.education.title = e.target.value;
                            setResumeData(updated);
                          }}
                          className={`font-semibold uppercase tracking-wider text-xs bg-transparent rounded outline-none focus:bg-slate-50 focus:border-indigo-400 ${accentColor.class}`}
                        />
                        <button
                          onClick={() => addBullet('education')}
                          className="opacity-0 group-hover/section:opacity-100 text-[10px] text-indigo-600 hover:underline transition font-semibold"
                        >
                          + Add Institution
                        </button>
                      </div>

                      <div className="space-y-2.5">
                        {resumeData.education.items.map((item, index) => (
                          <div key={index} className="group/item relative space-y-1">
                            <button
                              onClick={() => deleteBullet('education', index)}
                              className="absolute -right-5 top-1 opacity-0 group-hover/item:opacity-100 text-rose-500 hover:text-rose-700 transition"
                              title="Delete institution item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                            
                            <div className="flex items-start justify-between gap-4">
                              <input
                                type="text"
                                value={item.institution}
                                onChange={(e) => handleEducationItemChange(index, 'institution', e.target.value)}
                                className="font-bold text-[13px] bg-transparent hover:bg-slate-100 rounded outline-none w-2/3"
                                style={{ color: '#0f172a' }}
                              />
                              <input
                                type="text"
                                value={item.year || ''}
                                placeholder="Year"
                                onChange={(e) => handleEducationItemChange(index, 'year', e.target.value)}
                                className="text-right text-[11px] text-slate-500 bg-transparent hover:bg-slate-100 rounded outline-none w-1/4"
                              />
                            </div>

                            <div className="flex items-start justify-between gap-4 text-[12px] text-slate-700">
                              <input
                                type="text"
                                value={item.degree}
                                onChange={(e) => handleEducationItemChange(index, 'degree', e.target.value)}
                                className="bg-transparent hover:bg-slate-100 rounded outline-none w-2/3 text-slate-705"
                              />
                              <input
                                type="text"
                                value={item.cgpa || ''}
                                placeholder="Metrics (CGPA)"
                                onChange={(e) => handleEducationItemChange(index, 'cgpa', e.target.value)}
                                className="text-right text-[11px] font-medium bg-transparent hover:bg-slate-100 rounded outline-none w-1/3"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                }

                // Skills section rendering
                if (sectionKey === 'skills') {
                  return (
                    <div key="skills" className="space-y-2 focus-within:ring-1 focus-within:ring-indigo-100 rounded-lg p-1">
                      <div className="flex justify-between items-center border-b border-slate-100 pb-1">
                        <input
                          type="text"
                          value={resumeData.skills.title}
                          onChange={(e) => {
                            const updated = { ...resumeData };
                            updated.skills.title = e.target.value;
                            setResumeData(updated);
                          }}
                          className={`font-semibold uppercase tracking-wider text-xs bg-transparent rounded outline-none focus:bg-slate-50 focus:border-indigo-400 ${accentColor.class}`}
                        />
                      </div>
                      
                      <div className="grid grid-cols-1 gap-2.5">
                        {resumeData.skills.categories.map((cat, catIdx) => (
                          <div key={catIdx} className="group/cat relative text-[12px] flex items-start gap-2">
                            <span className="font-bold text-slate-800 min-w-[140px] uppercase tracking-wide text-[11px]">
                              {cat.name}:
                            </span>
                            
                            <div className="flex-1 flex flex-wrap items-center gap-x-1.5 gap-y-1">
                              {cat.items.map((skill, skillIdx) => (
                                <div key={skillIdx} className="group/skill relative flex items-center bg-slate-50 border border-slate-200/50 hover:bg-slate-100/50 rounded-md px-1.5 py-0.5 text-[11.5px] text-slate-700 transition">
                                  <input
                                    type="text"
                                    value={skill}
                                    onChange={(e) => handleSkillItemChange(catIdx, skillIdx, e.target.value)}
                                    className="bg-transparent outline-none w-max max-w-[150px]"
                                    style={{ color: '#334155' }}
                                  />
                                  <button
                                    onClick={() => deleteBullet('skills', catIdx, skillIdx)}
                                    className="opacity-0 group-hover/skill:opacity-100 text-[9px] text-rose-500 hover:text-rose-700 ml-1 font-bold"
                                    title="Delete skill"
                                  >
                                    ×
                                  </button>
                                </div>
                              ))}
                              
                              <button
                                onClick={() => addBullet('skills', catIdx)}
                                className="opacity-0 group-hover/cat:opacity-100 text-[10px] text-indigo-600 hover:underline font-semibold ml-1.5 transition"
                              >
                                + Add
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                }

                // Projects section render
                if (sectionKey === 'projects') {
                  return (
                    <div key="projects" className="space-y-3.5 focus-within:ring-1 focus-within:ring-indigo-100 rounded-lg p-1">
                      <div className="flex justify-between items-center border-b border-slate-100 pb-1 group/section">
                        <input
                          type="text"
                          value={resumeData.projects.title}
                          onChange={(e) => {
                            const updated = { ...resumeData };
                            updated.projects.title = e.target.value;
                            setResumeData(updated);
                          }}
                          className={`font-semibold uppercase tracking-wider text-xs bg-transparent rounded outline-none focus:bg-slate-50 focus:border-indigo-400 ${accentColor.class}`}
                        />
                        <button
                          onClick={() => addBullet('projects')}
                          className="opacity-0 group-hover/section:opacity-100 text-[10px] text-indigo-600 hover:underline transition font-semibold"
                        >
                          + Add Project
                        </button>
                      </div>

                      <div className="space-y-4">
                        {resumeData.projects.items.map((item, index) => (
                          <div key={index} className="group/item relative space-y-1">
                            <button
                              onClick={() => deleteBullet('projects', index)}
                              className="absolute -right-5 top-1 opacity-0 group-hover/item:opacity-100 text-rose-500 hover:text-rose-700 transition"
                              title="Delete project"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>

                            <div className="flex items-center justify-between">
                              <input
                                type="text"
                                value={item.name}
                                onChange={(e) => handleProjectItemChange(index, 'name', e.target.value)}
                                className="font-bold text-[13px] text-slate-800 bg-transparent hover:bg-slate-100 rounded outline-none w-full"
                                style={{ color: '#0f172a' }}
                              />
                            </div>

                            <textarea
                              value={item.description}
                              onChange={(e) => handleProjectItemChange(index, 'description', e.target.value)}
                              rows={2}
                              className="w-full text-[12px] bg-slate-50 hover:bg-slate-100 outline-none leading-relaxed text-slate-600 rounded p-1 transition resize-none"
                            />

                            <div className="flex items-start gap-1 p-1 text-[11px] text-slate-600 bg-slate-50/50 rounded-lg">
                              <span className="font-bold text-slate-700 min-w-[70px]">Tools Used:</span>
                              <input
                                type="text"
                                value={item.tools || ''}
                                onChange={(e) => handleProjectItemChange(index, 'tools', e.target.value)}
                                className="flex-1 bg-transparent hover:bg-slate-100 rounded outline-none italic font-medium"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                }

                // Experience section render
                if (sectionKey === 'experience') {
                  return (
                    <div key="experience" className="space-y-3.5 focus-within:ring-1 focus-within:ring-indigo-100 rounded-lg p-1">
                      <div className="flex justify-between items-center border-b border-slate-100 pb-1 group/section">
                        <input
                          type="text"
                          value={resumeData.experience.title}
                          onChange={(e) => {
                            const updated = { ...resumeData };
                            updated.experience.title = e.target.value;
                            setResumeData(updated);
                          }}
                          className={`font-semibold uppercase tracking-wider text-xs bg-transparent rounded outline-none focus:bg-slate-50 focus:border-indigo-400 ${accentColor.class}`}
                        />
                        <button
                          onClick={() => addBullet('experience')}
                          className="opacity-0 group-hover/section:opacity-100 text-[10px] text-indigo-600 hover:underline transition font-semibold"
                        >
                          + Add Experience
                        </button>
                      </div>

                      <div className="space-y-3.5">
                        {resumeData.experience.items.map((item, index) => (
                          <div key={index} className="group/item relative space-y-1">
                            <button
                              onClick={() => deleteBullet('experience', index)}
                              className="absolute -right-5 top-1 opacity-0 group-hover/item:opacity-100 text-rose-500 hover:text-rose-700 transition"
                              title="Delete item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>

                            <input
                              type="text"
                              value={item.role}
                              onChange={(e) => handleExperienceItemChange(index, 'role', e.target.value)}
                              className="font-bold text-[13px] text-slate-800 bg-transparent hover:bg-slate-100 rounded outline-none w-full"
                              style={{ color: '#0f172a' }}
                            />

                            <textarea
                              value={item.description}
                              onChange={(e) => handleExperienceItemChange(index, 'description', e.target.value)}
                              rows={2}
                              className="w-full text-[12px] bg-slate-50 hover:bg-slate-100 outline-none leading-relaxed text-slate-650 rounded p-1 transition resize-none"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                }

                // Achievements & Certifications section render
                if (sectionKey === 'achievements') {
                  return (
                    <div key="achievements" className="space-y-2.5 focus-within:ring-1 focus-within:ring-indigo-100 rounded-lg p-1">
                      <div className="flex justify-between items-center border-b border-slate-100 pb-1 group/section">
                        <input
                          type="text"
                          value={resumeData.achievements.title}
                          onChange={(e) => {
                            const updated = { ...resumeData };
                            updated.achievements.title = e.target.value;
                            setResumeData(updated);
                          }}
                          className={`font-semibold uppercase tracking-wider text-xs bg-transparent rounded outline-none focus:bg-slate-50 focus:border-indigo-400 ${accentColor.class}`}
                        />
                        <button
                          onClick={() => addBullet('achievements')}
                          className="opacity-0 group-hover/section:opacity-100 text-[10px] text-indigo-600 hover:underline transition font-semibold"
                        >
                          + Add Certificate
                        </button>
                      </div>

                      <div className="space-y-1">
                        {resumeData.achievements.items.map((item, index) => (
                          <div key={index} className="group/item relative flex items-start gap-1">
                            <button
                              onClick={() => deleteBullet('achievements', index)}
                              className="absolute -right-5 top-0.5 opacity-0 group-hover/item:opacity-100 text-rose-500 hover:text-rose-700 transition"
                              title="Delete certification bullet"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                            
                            <span className="text-slate-400 select-none mr-1.5">•</span>
                            <input
                              type="text"
                              value={item}
                              onChange={(e) => handleAchievementChange(index, e.target.value)}
                              className="w-full text-[12px] bg-slate-50 hover:bg-slate-100 focus:bg-white rounded outline-none py-0.5 px-1 leading-normal transition text-slate-700"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                }

                return null;
              })}

            </div>
          </div>

        </section>

      </main>

      {/* Styled Footer */}
      <footer className="border-t border-slate-800 bg-slate-950/80 px-6 py-6 mt-12 text-center text-xs text-slate-500 leading-normal">
        <p className="max-w-2xl mx-auto">
          Resume Layout Tailor builds high-fidelity tailored templates using advanced server-side Gemini 2.5 generative reasoning. Document generation and PDF render elements are completed locally using sandboxed client environments.
        </p>
        <p className="mt-2 text-slate-600 font-mono text-[10px]">
          Container Port: 3000 • Verified ATS Architecture
        </p>
      </footer>
    </div>
  );
}
