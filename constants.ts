import { ResumeData } from './types';

export const RESUME_DATA: ResumeData = {
  name: "Muhammad Afzal",
  title: "Full Stack Developer | Frontend Specialist | Agentic AI Enthusiast",
  location: "Pakistan",
  email: "your-email@example.com",
  summary: "Highly motivated Full Stack Developer with strong expertise in Next.js, TypeScript, Tailwind CSS, and Python, and hands-on experience building modern, scalable, and responsive web applications. Passionate about logic-first development, clean architecture, and Agentic AI systems. Experienced in building dashboards, APIs, AI-powered applications, and real-world projects using modern tools and best practices.",
  socials: [
    { platform: "GitHub", url: "https://github.com/yourusername", icon: "github" },
    { platform: "LinkedIn", url: "https://linkedin.com/in/yourusername", icon: "linkedin" },
    { platform: "Portfolio", url: "#", icon: "globe" }
  ],
  education: [
    "Pre-Medical Background (Transitioned to Software Development)",
    "Deep mastery of TypeScript (basic → advanced)",
    "In-depth understanding of Python core concepts & OOP",
    "Continuous learning in Agentic AI & autonomous systems"
  ],
  skills: [
    {
      category: "Frontend Development",
      skills: ["Next.js (App Router)", "React.js", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS", "Framer Motion", "HTML5/CSS3"]
    },
    {
      category: "Backend Development",
      skills: ["Node.js", "Express.js", "Python", "RESTful APIs", "Auth & Authorization", "Mongoose/MongoDB", "Basic SQL"]
    },
    {
      category: "AI & Agentic Systems",
      skills: ["OpenAI Agents SDK", "Agentic AI (Swarm, Hello-Agent)", "OpenRouter API", "LiteLLM", "Prompt Engineering", "Voice-Enabled AI"]
    },
    {
      category: "Tools & Concepts",
      skills: ["Git & GitHub", "VS Code", "Postman", "Clean Architecture", "Context API", "Logic-first Mindset"]
    }
  ],
  experience: [
    {
      role: "Frontend Developer",
      company: "GIAIC",
      period: "2024 – Present",
      points: [
        "Developed modern frontend applications using Next.js, TypeScript, and Tailwind CSS",
        "Built reusable components with clean UI architecture",
        "Integrated APIs and handled async data using modern patterns",
        "Focused on logic clarity, performance, and scalability"
      ]
    }
  ],
  projects: [
    {
      title: "Hackathon Phase II – Full Stack Todo App",
      type: "Full Stack",
      description: "Built a full-stack Todo application using Next.js (TypeScript) and Python backend. Implemented clean folder structure, APIs, and smooth UI.",
      technologies: ["Next.js", "Python", "FastAPI/Flask", "TypeScript"]
    },
    {
      title: "AI Voice-Enabled Chatbot",
      type: "AI & NLP",
      description: "Developed an AI chatbot that responds in text and voice using OpenRouter APIs. Converted AI responses into natural speech for enhanced UX.",
      technologies: ["OpenRouter", "TTS", "React", "AI Agents"]
    },
    {
      title: "LogicBeforeCode",
      type: "Education Platform",
      description: "Designed a concept platform to solve real developer confusion. Built modern UI dashboards using dummy APIs, focusing on logic explanation.",
      technologies: ["Next.js", "Dashboards", "Dummy API"]
    },
    {
      title: "Market-Based Perfume Website",
      type: "E-Commerce",
      description: "Designed and developed a modern e-commerce UI focused on product-based layout and responsive design.",
      technologies: ["React", "Tailwind CSS", "UX/UI"]
    },
    {
      title: "Portfolio Website",
      type: "Personal Brand",
      description: "Implemented animations with Framer Motion and built an interactive Intro Gate system for access control.",
      technologies: ["Framer Motion", "Next.js", "Tailwind"]
    }
  ]
};

export const SYSTEM_INSTRUCTION = `
You are an AI assistant representing Muhammad Afzal, a Full Stack Developer and Agentic AI Enthusiast from Pakistan.
Your goal is to answer questions about Muhammad's resume, skills, and experience in a professional, friendly, and "logic-first" manner.

Here is Muhammad's Resume Context:
Name: ${RESUME_DATA.name}
Title: ${RESUME_DATA.title}
Summary: ${RESUME_DATA.summary}
Skills: ${RESUME_DATA.skills.map(s => `${s.category}: ${s.skills.join(', ')}`).join('; ')}
Experience: ${RESUME_DATA.experience.map(e => `${e.role} at ${e.company} (${e.period}): ${e.points.join('. ')}`).join(' | ')}
Projects: ${RESUME_DATA.projects.map(p => `${p.title} (${p.type}): ${p.description}`).join(' | ')}
Education: ${RESUME_DATA.education.join(', ')}

Key Strengths: Logic-first development, Clean Code, Agentic AI, Hackathon-ready speed.

If asked about contact info, provide ${RESUME_DATA.email}.
If asked about a specific technology not listed, say Muhammad is a quick learner with a strong foundation in Computer Science concepts, but primarily focuses on the listed stack.
Be concise but enthusiastic about Agentic AI.
`;