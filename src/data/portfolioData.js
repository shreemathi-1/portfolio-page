// ─────────────────────────────────────────────────────────────
// All portfolio content lives in this one file.
// Replace the sample text and image paths with your own —
// no need to touch any component code.
// Images referenced as "/assets/..." should be placed in /public/assets/
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Shree Mathi K",
  role: "Software Developer — Fresher",
  // Shown as the dot-separated line above the name in the hero.
  roles: [
    "Web Developer",
    "MERN stack developer",
    "AI developer",
  ],
  tagline:
    ["I build clean, functional web applications and backend services using React.js,Node.js, and REST APIs and have a",
    "strong foundation in Java, Object-Oriented Programming, Data Structures and Algorithms, SQL and ",
    "good at MERN stack applications, AI/ML applications, and software development.",],
  location: "Coimbatore, Tamil Nadu, India",
  photo: "/assets/profile.webp",
  resumeFile: "/assets/shreemathi_Resume.pdf",
  about: [
    " I’m a Computer Science Engineering student specializing in Cyber Security, with a strong interest in building practical software that solves real problems.",
    "I enjoy working across the stack—from designing responsive interfaces and developing backend APIs to integrating databases, authentication, and AI-powered features.", 
    "My projects have taken me from full-stack web applications and security tools to RAG-based chatbots and developer-focused AI solutions, giving me hands-on experience beyond classroom concepts.",
    "I’m particularly interested in Java, Full Stack Development, AI/LLM applications, and problem solving. ",
    "I like understanding how things work under the hood, turning an idea into a working product, and continuously improving the implementation rather than stopping at a basic prototype.",
  ],
  socials: {
    github: "https://github.com/shreemathi-1",
    leetcode: "https://leetcode.com/u/shree_mathi_/",
    linkedin: "https://www.linkedin.com/in/shree-mathi-k-3456kk/",
    email: "shreemathik005@gmail.com",
    phone: "+91 8610482429",
  },
};

// The chip row under "Core Expertise" in the hero. "tone" picks the dot colour
// from the theme tokens — accent | ink | highlight | muted.
export const coreExpertise = [
  { name: "Java", tone: "accent" },
  { name: "MySQL", tone: "accent" },
  { name: "JavaScript", tone: "ink" },
  { name: "React", tone: "accent" },
  { name: "Node.js", tone: "accent" },
  { name: "Python", tone: "highlight" },
  // { name: "Tailwind CSS", tone: "ink" },
  // { name: "React Native", tone: "ink" },
  { name: "Git & GitHub", tone: "muted" },
  { name: "REST APIs", tone: "highlight" },
];

// The three areas the About section highlights, each with an icon tile.
export const focusAreas = [
  { icon: "🧩", label: "Full-Stack Web Development" },
  { icon: "⚡", label: "AI developer" },
  // { icon: "☁️", label: "Mobile application development" },
];

// Shown as the Education column beside the About text.
export const education = [
  {
    id: "edu-1",
    degree: "B.E. Computer Science & Engineering(Cyber Security)",
    institution: "Dr.NGP Institute of Technology, Coimbatore",
    years: "2023–2027",
    score: "CGPA: 8.71",
  },
  {
    id: "edu-2",
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Lourde Matha Convent Matric Higher Secondary School, Tiruppur",
    years: "2022–2023",
    score: "82.5%",
  },
];

// Skills grouped by category. Each group gets an icon for its card.
// "proof" is a screenshot, certificate or short video clip backing the skill —
// an .mp4/.webm/.mov opens as a video, anything else as an image. null means
// nothing is uploaded yet.
export const skillGroups = [
  {
    category: "🤖 AI Skills",
    skills: [
      { name: "RAG", proof: "/assets/projects/rag-bot-1.webp" },
      { name: "Agents & skills", proof: "assets/skills/agents and skills.webp" },
      { name: "Agent harness", proof: "assets/skills/harness.webp"},
      { name: "Agent-based development", proof: "assets/skills/agents and skills.webp" },
      { name: "Claude code", proof: "assets/skills/claude-code.webp"}
    ],
  },
  {
    category: "💻 Programming Languages",
    skills: [
      { name: "Java", proof: "assets/skills/java.webp" },
      { name: "Python [Intermediate] ", proof:"assets/skills/python.webp"   },
      {name:"SQL" }
    ],
  },
  //  {
  //   category: "📱Mobile development",
  //   skills: [
  //     { name: "React Native", proof: null  },   
  //       { name: "Flutter", proof: null },   
  //      { name: "Android Studio", proof: null },
  //      { name: "XCode", proof: null },
  //   ],
  // },
  {
    category: "🎨 Frontend",
    skills: [
      { name: "HTML / CSS", proof: "assets/skills/html.webp"  },
      { name: "JavaScript", proof: "assets/skills/javascript.webp"  },
      {
        name: "React",
        proof: "assets/skills/react.webp",
      },
       { name: "TypeScript", proof: null },   
        { name: "Bootstrap", proof: null },   
      //  { name: "Tailwind CSS", proof: null },
    ],
  },
  {
    category: "⚙️ Backend & APIs",
    skills: [
      { name: "Node.js / Express", proof: "assets/skills/nodejs.webp" },
      {name:"Nestjs" },
       { name: "FastAPI [Intermediate]", proof: "assets/skills/nodejs.webp" },
      { name: "SpringBoot [Intermediate]", proof: "assets/skills/springboot.webp" },    
      { name: "REST APIs", proof: "assets/skills/springboot.webp" },
    ],
  },
  {
    category: "🗄️ Databases & Cloud",
    skills: [
      { name: "MySQL", proof: "assets/skills/sql-1.webp"},
      { name: "PostgreSQL", proof: "assets/skills/postgres.webp" },
       { name: "MongoDB [Intermediate]" },
      //  , proof: "assets/skills/postgres.webp"
    //  {
    //     name: "AWS (basics)",
    //     proof: "/assets/placeholders/certificate-placeholder.svg",
    //   }, 
    ],
  },
  {
    category: " 🛠️ Tools & Workflow",
    skills: [
      { name: "Git & GitHub", proof: "assets/skills/github.webp" },
      { name: "Figma", proof: "assets/skills/figma.webp" },
      { name: "PostMan", proof: "assets/skills/postman.webp"},
      { name: "Vercel", proof: "assets/skills/vercel.webp" },
       { name: "Nmap & BurpSuite", proof: null },
      { name: "Framer", proof: null },
      { name: "Jira & Notion", proof: null },
      { name: "n8n", proof: null },
    ],
  },
 
];

// Each project can include a gallery of screenshots and/or a demo video.
export const projects = [
  {
    id: "PromptGuard - Pre-Prompt Sensitive Data Protection System",
    name: "AI-Powered Data Leak Prevention System for AI Prompts and Source Code ",
    tagline:
      "A Web Application and also a VS Code Plugin to detect and mask sensitive data",
    description: [
      "Built a full-stack security web app that detects and masks sensitive data (card numbers, Aadhaar,",
"API keys) before it reaches AI chatbots or git commits. It combines regex rules with local ML models",
"and ships as a web app, a git pre-commit hook and a VS Code extension.",
"Tech stack: React, Python, Node.js, Express, PostgreSQL, VS Code Extension API, FastAPI",
    ],
    tech: ["React", " Node.js", "Express.js", "PostgresSQL"],

    github: "https://github.com/shreemathi-1/promptGuard",
    demo: "", // YouTube link, e.g. "https://youtu.be/VIDEO_ID"
    documentation: "https://drive.google.com/file/d/174pAb7vDGoNPPbq0ArCgBG4ZVlkhzwKX/view?usp=drive_link", // PDF link, e.g. "/assets/docs/project.pdf" or a Google Drive link
    // live: "",
    // video: "",
    screenshots: [
      "/assets/projects/promptGuard-1.webp",
      "/assets/projects/promptGuard-2.webp",
      "/assets/projects/promptGuard-3.webp",
      "/assets/projects/promptGuard-4.webp",
      "/assets/projects/promptGuard-5.webp",
      "/assets/projects/promptGuard-6.webp",
      "/assets/projects/promptGuard-7.webp",
      "/assets/projects/promptGuard-8.webp",
      "/assets/projects/promptGuard-9.webp",
      "/assets/projects/promptGuard-10.webp",
      "/assets/projects/promptGuard-11.webp",
    ],
  },
  {
    id: "GitHub Repository Analyzer",
    name: "GitHub Repository Analyzer WebApp",
    tagline: "A WebApp that analyzes and give insights about repositories",
    description: [
      "Developed an AI-powered application that analyzes GitHub repositories and generates project",
      "architecture insights to help developers understand unfamiliar codebases faster.",
      "Built an interactive repository structure visualization with AI-generated explanations for folders and",
      "files, technology stack and project summary.",
    ],
    tech: ["React", "NodeJS", "ExpressJS", "Gemini API", "GitHub API", "Vercel"],

    github: "https://github.com/shreemathi-1/repoIntelligence",
    demo: "", // YouTube link, e.g. "https://youtu.be/VIDEO_ID"
    documentation: "", // PDF link, e.g. "/assets/docs/project.pdf" or a Google Drive link
    // live: "https://spendwise-demo.onrender.com",
    screenshots: [
      "/assets/projects/repomind-1.webp",
      // "/assets/placeholders/project-placeholder.svg",
    ],
  },
  {
    id: "RAG-Based College Q&A Assisstant",
    name: "Website-Integrated RAG-Based College Q&A assisstant",
    tagline: "Search recipes by the ingredients already in your fridge.",
    description:
     [
      "Developed a source-grounded RAG chatbot for a college website that answers academic, examination,",
"and admissions queries from official institutional documents with easy knowledge-base updates -",
"new PDFs/documents can be ingested via a single script without code changes.",
"Built a full retrieval pipeline with local embedding generation, vector search, and LLM-based answer",
"synthesis, along with a REST API backend and an embeddable chat widget.",
     ],
    tech: ["Python", "FastAPI", "ChromaDB", "Sentence-Transformers", "Groq API"],
    github: "https://github.com/shreemathi-1/Website-Integrated-RAG-Based-College-Q-A-Chatbot",
    demo: "", // YouTube link, e.g. "https://youtu.be/VIDEO_ID"
    documentation: "", // PDF link, e.g. "/assets/docs/project.pdf" or a Google Drive link
    // live: "https://recipe-radar-demo.vercel.app",
    screenshots: ["/assets/projects/rag-bot-1.webp"],
  },
  {
    id: "SDLC",
    name: "Multi-Agent SDLC Automation System for Web and Mobile Development ",
    tagline: "A command-line task manager with tags, due dates and reminders.",
    description:
      "Built a multi-agent harness on custom agents and Agent Skills that automates the software development lifecycle (SDLC), from user stories through requirements, planning, UI/UX Designing, architecture, developing, testing, reviewing and releasing products that can be used in any project folders in GitHub Copilot, claude code or any IDEs.",
    tech: ["Agent Skills", "multi-agent orchestration", "GitHub Copilot Custom Agents", "Claude Code"],
    github: "https://github.com/shreemathi-1/SDLC-agents",
    demo: "", // YouTube link, e.g. "https://youtu.be/VIDEO_ID"
    documentation: "", // PDF link, e.g. "/assets/docs/project.pdf" or a Google Drive link
    live: "",
    screenshots: ["/assets/projects/sdlc-project.webp"],
  },
    {
    id: "Hotel Explorer Web Application",
    name: "Hotel Explorer Web Application",
    tagline: "A frontend-only Hotel Listing web application with full CRUD flows built using React",
    description:
     [
 "Built a responsive hotel listing SPA with React and Redux Toolkit, with a card-based layout, title search, price-range filter, sorting, pagination and a list/grid view toggle, styled to follow a given sample UI.",
"Implemented a single reusable form component for adding and editing hotels, with field validation, image upload preview and a success popup on deletion.",
"Created a detail page with an embedded OpenStreetMap map and Geolocation API distance, plus dynamic meta tags using React Helmet Async and alt text on all images. Data is served by a mock API layer with dummy data.",
     ],
    tech: ["React", "Redux Toolkit", "React Router", "React Helmet Async", "JavaScript", "CSS3", "Vite", "Geolocation API"],
    github: "https://github.com/shreemathi-1/Hotel-Explorer-Web-Application",
    demo: "https://youtu.be/hvVIXwwhpyg", // YouTube link, e.g. "https://youtu.be/VIDEO_ID"
    documentation: "https://drive.google.com/file/d/1IoTbHe8i6frFVoawbxLGq4N1mtKyGH4q/view?usp=drive_link", // PDF link, e.g. "/assets/docs/project.pdf" or a Google Drive link
     live: "https://hotel-explorer-web-application.vercel.app/",
    screenshots: ["/assets/projects/hotel-1.webp","/assets/projects/hotel-2.webp","/assets/projects/hotel-3.webp","/assets/projects/hotel-4.webp"],
  },
  
];

// Rendered as the Experience timeline. "highlights" are the arrow bullets;
// "photo" is kept for reference but the timeline layout does not display it.
export const internships = [
  {
    id: "internship-3",
    company: "J2LS Digital Solutions ",
    role: "Backend Developer Intern",
    duration: "November 2026 – Present",
    // length: "Present",
    location: "Remote",
    // photo: "/assets/internships/",
    // certificate: "/assets/internships/web_deve_Intern.webp",
    description:
    [
      "Experienced in developing real-world projects using Nodejs and NestJS Framework and gained collorating on product deployment, production services ",
   ],
    highlights: 
    [
      "Skilled in building scalable RESTful APIs using Node.js and NestJS",
      "Integrated backend services with Angular and Flutter applications, and database connectivity in a current project.",
   ],
    tech: ["Nodejs", "Nestjs", "PostgresQL","Javascript","Angular and Flutter Application Connectivity"],
  },
  {
    id: "internship-1",
    company: "Tamil Nadu Government Cyber Crime Wing – Chennai",
    role: "Web Developer Intern",
    duration: "Jun 2025 – Jul 2025",
    length: "1 month",
    location: "Chennai, India",
    photo: "/assets/internships/web_deve_Intern.webp",
    certificate: "/assets/internships/web_deve_Intern.webp",
    description:
    [
      "Developed a role-based Daily Situation Report (DSR) web app for managing cybercrime reports across",
      "Multiple police stations using ReactJS, Postgres, Supabase, and RESTful APIs.",
  ],
    highlights: [
      "Developed a role-based Daily Situation Report (DSR) web app for managing cybercrime reports across",
"multiple police stations using ReactJS, Postgres, Supabase, OAuth authentication and RESTful APIs.",
    ],
    tech: ["React", "Javascript", "Nodejs"],
  },
  {
    id: "internship-2",
    company: "Hackup Technologies",
    role: "Cyber Security Intern",
    duration: "Jun 2025",
    length: "15 days",
    location: "Hybrid - Coimbatore",
    photo: "/assets/internships/testing_intern.webp",
    certificate: "/assets/internships/testing_intern.webp",
    description:
    [
      "Learned the fundamentals of web application security testing and vulnerability assessments using",
"Nmap, Wireshark and BurpSuite.",
    ],
    highlights: [
      "Built internal REST APIs for a reporting tool used by 5 analysts daily",
      "Wrote data-cleaning scripts that reduced manual spreadsheet work by roughly 6 hours a week",
      "Worked in Python and Flask against a PostgreSQL warehouse",
    ],
    tech: ["Python", "Flask", "PostgreSQL"],
  },
];

// Certifications gallery. "image" is the certificate picture itself —
// drop the real file in /public/assets and point at it here. These entries are
// sample placeholders: replace the titles, issuers and dates with your own.
export const certifications = [
  {
    id: "cert-1",
    title: "Artificial intelligence",
    issuer: "Elewayte",
    date: "April - May 2024",
    image: "/assets/certifications/elewayte_AI_certificate.webp",
  },
  {
    id: "cert-2",
    title: "HTML Essential Training",
    issuer: "LinkedIn Learning",
    date: "May 2026",
    image: "/assets/certifications/html_LL_certificate.webp",
  },
  {
    id: "cert-3",
    title: "MySQL Essential Training",
    issuer: "LinkedIn Learning",
    date: "Jun 2026",
    image: "/assets/certifications/mySQL_LL_certificate.webp",
  },
  {
    id: "cert-4",
    title: "Learning Git and Githu",
    issuer: "LinkedIn Learning",
    date: "Jun 2026",
    image: "/assets/certifications/git_LL_certificate.webp",
  },
  {
    id: "cert-5",
    title: "Frontend Development - HTML",
    issuer: "Great Learning",
    date: "April 2024",
    image: "/assets/certifications/frontend_GL.webp",
  },
  {
    id: "cert-6",
    title: "Introduction to Artificial Intelligence",
    issuer: "Great Learning",
    date: "March 2024",
    image: "/assets/certifications/intro_AI_GL_certificate.webp",
  },
  {
    id: "cert-7",
    title: "National Seminar on In-Vehicle Intrusion Detection System",
    issuer: "Dr. N.G.P. Institute of Technology (CSIR sponsored)",
    date: "April 2024",
    image: "/assets/certifications/CSIR_IVIDS_seminar_certificate.webp",
  },
  {
    id: "cert-8",
    title: "Introduction to MongoDB",
    issuer: "MongoDB",
    date: "August 2024",
    image: "/assets/certifications/mongodb_intro_certificate.webp",
  },
  {
    id: "cert-9",
    title: "Getting Started with MongoDB Atlas",
    issuer: "MongoDB",
    date: "August 2024",
    image: "/assets/certifications/mongodb_atlas_certificate.webp",
  },
  {
    id: "cert-10",
    title: "Connecting to a MongoDB Database",
    issuer: "MongoDB",
    date: "August 2024",
    image: "/assets/certifications/mongodb_connecting_certificate.webp",
  },
  {
    id: "cert-11",
    title: "MongoDB Basics - ICT Academy Learnathon",
    issuer: "MongoDB",
    date: "August 2024",
    image: "/assets/certifications/mongodb_basics_ICT_certificate.webp",
  },
  {
    id: "cert-12",
    title: "Introduction to AI and Vector Search",
    issuer: "MongoDB",
    date: "August 2024",
    image: "/assets/certifications/mongodb_vector_search_certificate.webp",
  },
  {
    id: "cert-13",
    title: "Generate code with Azure OpenAI Service",
    issuer: "Microsoft",
    date: "September 2024",
    image: "/assets/certifications/ms_azure_openai_certificate.webp",
  },
  {
    id: "cert-14",
    title: "Explore generative AI with Copilot in Bing",
    issuer: "Microsoft",
    date: "September 2024",
    image: "/assets/certifications/ms_copilot_bing_certificate.webp",
  },
  {
    id: "cert-15",
    title: "Fundamentals of Generative AI",
    issuer: "Microsoft",
    date: "September 2024",
    image: "/assets/certifications/ms_generative_ai_certificate.webp",
  },
  {
    id: "cert-16",
    title: "Privacy and Security in Online Social Media",
    issuer: "NPTEL (IIIT Hyderabad / IIT Madras)",
    date: "Jan - Apr 2025",
    image: "/assets/certifications/nptel_privacy_security_certificate.webp",
  },
  {
    id: "cert-17",
    title: "Deep Learning Onramp",
    issuer: "MathWorks",
    date: "September 2024",
    image: "/assets/certifications/mathworks_deep_learning_certificate.webp",
  },
  // {
  //   id: "cert-6",
  //   title: "SQL for Data Analysis",
  //   issuer: "Sample Academy",
  //   date: "February 2024",
  //   image: "/assets/placeholders/certificate-placeholder.svg",
  // },
];

export const achievements = [
  {
    id: "ach-1",
    title: "Unisys UIP Project Ideathon — Finalist",
    year: "2026",
    photo: "/assets/highlights/Unisys_certificate.webp",
    description:
      "Team of 4 selected among top 50 nationally out of 1000+ teams for a Project Innovation Ideathon Challenge ",
  },
  {
    id: "ach-2",
    title: "College Debugging Competition” — 1st Place",
    year: "2024",
    photo: "/assets/highlights/CTF_winning_certificate.webp",
    description:
      "Won the annual inter-department competitive Capture The Flag contest.",
  },
  // {
  //   id: "ach-3",
  //   title: "Open-source contributor",
  //   year: "2024",
  //   photo: "/assets/placeholders/achievement-placeholder.svg",
  //   description:
  //     "Merged 5 accepted pull requests to a mid-size open-source React UI library.",
  // },
];

// Used to embed the free, public GitHub / LeetCode stat-card services.
// Events and workshops attended, shown under Highlights. "image" is the
// participation certificate. These are sample placeholders — replace them.
export const workshops = [
 {
  id: "ws-1",
  title: "Paper presentation and coding competitions",
  organiser: "Bannari Amman Institute of Technology (BIT)",
  format: "Paper presentation & Technical Competitions",
  date: "Nov 6, 2024",
  image: "/assets/events/BIT_Paper_Presentation_certificate.webp",
},
  {
  id: "ws-2",
  title: "BuildX'26 Buildathon",
  organiser: "BuildX'26",
  format: "6-Week Buildathon",
  date: "Jun 1 – Jul 13, 2026",
  description: "Explored AI tools and learned to leverage AI-powered technologies for rapid prototyping, development, and problem-solving.",
  image: "/assets/events/BuildX_buildathon_certificate.webp",
},
  {
  id: "ws-3",
  title: "Hands-on Workshop on LangChain and AI",
  organiser: "PSG Institute of Technology and Applied Research",
  format: "2-Day Workshop",
  date: "Mar 15–16, 2024",
  description: "Gained hands-on exposure to LangChain and its applications in building LLM-powered applications and AI workflows.",
  image: "/assets/events/langchain-workshop.webp",
},
  {
  id: "ws-4",
  title: "Bharatiya Antariksh Hackathon 2026",
  organiser: "ISRO, powered by Hack2skill",
  format: "National Hackathon (idea submission)",
  date: "2026",
  image: "/assets/events/ISRO_antariksh_hackathon_certificate.webp",
},
  {
  id: "ws-5",
  title: "INTELLINA 2K25 Hackathon",
  organiser: "Coimbatore Institute of Technology (Dept. of AI&DS)",
  format: "Hackathon",
  date: "Apr 4, 2025",
  image: "/assets/events/intellina_hackathon_certificate.webp",
},
  {
  id: "ws-6",
  title: "PINNACLE 2K24 Paper Presentation",
  organiser: "Coimbatore Institute of Technology (ECE Association, IETE & IE(I))",
  format: "National Level Technical Symposium",
  date: "Mar 22, 2024",
  image: "/assets/events/CIT_pinnacle_paper_presentation_certificate.webp",
},
];

export const tracking = {
  githubUsername: "shreemathi-1",
  leetcodeUsername: "shree_mathi_",
};

export const contact = {
  heading: "Let's connect",
  message:
    "I'm actively looking for a full-time or internship role as a fresher developer. The fastest way to reach me is email or LinkedIn — I reply within a day.",
};
