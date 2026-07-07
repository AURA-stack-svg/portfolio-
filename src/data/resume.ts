// Single source of truth for resume content (parsed from Shivam's PDF).
export const PROFILE = {
  name: "Shivam Kharat",
  handle: "shivam.kharat",
  title: "Software Developer · ML / Computer Vision",
  location: "Hyderabad, Telangana, India",
  email: "shivamkharat2004@gmail.com",
  phone: "+91 86885 24879",
  github: "https://github.com/AURA-stack-svg",
  linkedin: "https://www.linkedin.com/in/shivam-kharat-4a133b2a1/",
  summary:
    "Computer Science undergraduate with a strong foundation in building scalable, end-to-end software solutions spanning AI-powered web applications, mobile platforms, ERP systems, and real-time dashboards. Experienced across full-stack development, machine learning engineering, and mobile development through industry projects. Focused on translating complex technical challenges into clean, maintainable, and impactful products. Currently deepening expertise in deep learning, computer vision, and reinforcement learning.",
  status: "open to internships & collabs",
  spokenLanguages: ["English", "Marathi", "Hindi", "Telugu"],
};

export const ACHIEVEMENTS = [
  "Developed an AI image classifier outperforming traditional baselines",
  "Contributed to open-source ML and AI projects",
  "Currently exploring: Deep Learning, Reinforcement Learning, Blockchain, Cloud DevOps",
  "Placed 2nd in ODOO Hackathon",
  "Special mention in Step One Hackathon"
];

export const EDUCATIONS = [
  {
    school: "Amrita Vishwa Vidyapeetham",
    degree: "B.Tech in Computer Science and Engineering",
    period: "2023 — 2027",
    score: "CGPA: 7.1 / 10",
  },
  {
    school: "Chaitanya College",
    degree: "Intermediate",
    period: "2021 — 2023",
    score: "96.3%",
  },
  {
    school: "Meridian School",
    degree: "10th Grade",
    period: "Pre-2021",
    score: "94.3%",
  }
];

// For the top intro grid, we use the primary education
export const EDUCATION = EDUCATIONS[0];

export const EXPERIENCES = [
  {
    year: "Apr 2026 — Jul 2026",
    role: "Software Engineer Intern",
    company: "Tech Mahindra",
    type: "Internship",
    points: [
      "Built AI agents using Microsoft Copilot Studio to automate business workflows and handle natural language queries for internal/client use cases.",
      "Designed and configured conversational flows, topics, and actions within Copilot Studio, integrating with backend APIs and data sources.",
      "Collaborated with senior engineers to test, refine, and deploy agent solutions, improving response accuracy and task automation coverage."
    ],
    stack: ["Microsoft Copilot Studio", "AI Agents", "APIs"],
  },
  {
    year: "Apr 2025 — Jun 2025",
    role: "ML & Mobile Application Developer",
    company: "Excellentminds Software Technologies PVT LTD",
    type: "Internship",
    points: [
      "Built AI/ML solutions for clients focusing on computer vision and deep learning applications.",
      "Developed cross-platform mobile attendance app with real-time face recognition using Flutter and Python.",
      "Integrated TensorFlow models for personalized product recommendations and smart search features."
    ],
    stack: ["Python", "Flutter", "TensorFlow", "Computer Vision"],
  },
  {
    year: "Apr 2024 — May 2024",
    role: "Application Language Developer & Full Stack Developer",
    company: "VNK Software Solutions LLP",
    type: "Internship",
    points: [
      "Developed and customized features in Microsoft Dynamics 365 Business Central using AL (Application Language).",
      "Built ERP extensions to automate business operations, manage data flow, and enhance system capabilities.",
      "Designed and developed the company website end-to-end as a full-stack developer (frontend + backend).",
      "Collaborated with cross-functional teams to design and deploy scalable enterprise solutions."
    ],
    stack: ["AL", "MS Dynamics 365", "Node.js", "React", "ERP"],
  }
];

export const PROJECTS = [
  {
    id: "secure-exam",
    title: "Secure Examination System",
    category: "Web Development & Security",
    blurb: "Cryptographically Secure Online Exams",
    metric: "hybrid encryption",
    stack: ["React 18", "TypeScript", "Node.js", "Express", "MongoDB", "JWT"],
    points: [
      "Built a full-stack online examination platform using hybrid encryption (RSA + AES) and digital signatures to guarantee confidentiality, integrity, and non-repudiation of exam submissions",
      "Implemented JWT-based authentication, an admin panel for exam/result management, and dedicated crypto endpoints for tamper-proof submissions"
    ],
    morph: "grid",
    github: "https://github.com/AURA-stack-svg",
    media: {
      type: "image",
      url: "/projects/api-auth-discovery.png",
    },
  },
  {
    id: "face-recog",
    title: "Face Recognition AI",
    category: "ML & Computer Vision",
    blurb: "Incremental Real-Time Identity Recognition",
    metric: "real-time processing",
    stack: ["Python", "InsightFace (ArcFace)", "OpenCV", "SQLite"],
    points: [
      "Built an incremental face recognition system using ArcFace 512-D embeddings, capable of learning new identities on the fly without retraining",
      "Designed a SQLite-backed pipeline with a REST API layer, supporting live webcam recognition, video file processing, and bulk dataset training"
    ],
    morph: "lattice",
    github: "https://github.com/AURA-stack-svg/Face_Recognition_AI",
    media: {
      type: "video",
      url: "https://raw.githubusercontent.com/AURA-stack-svg/Face_Recognition_AI/main/demo.mp4",
    },
  },
  {
    id: "gemini-app",
    title: "Gemini LangGraph Agent",
    category: "AI & Agents",
    blurb: "Autonomous Research Assistant",
    metric: "agentic workflows",
    stack: ["React", "Vite", "Python", "FastAPI", "LangGraph", "Google Gemini"],
    points: [
      "Built an agentic AI research assistant using LangGraph and Gemini that dynamically generates search queries, reflects on knowledge gaps, and iteratively refines results into cited answers",
      "Designed the LangGraph state graph (query generation → web research → reflection → refinement loop) and deployed it with a FastAPI backend and React frontend"
    ],
    morph: "sphere",
    github: "https://github.com/AURA-stack-svg/Gemini_Langgraph_App",
    media: {
      type: "image",
      url: "/projects/gemini-app.png",
    },
  },
  {
    id: "air-piano",
    title: "Air Piano",
    category: "ML & Computer Vision",
    blurb:
      "A touchless musical instrument using hand tracking. Features automatic calibration, real-time audio synthesis, and a guided song tutorial system.",
    metric: "98% tracking accuracy",
    stack: ["Python", "OpenCV", "CVZone", "Pygame", "NumPy"],
    morph: "piano",
    github: "https://github.com/AURA-stack-svg/Air_Piano",
    media: {
      type: "video",
      url: "https://github.com/user-attachments/assets/c91bb925-7333-4e76-9abf-afc954e9b6e5",
    },
  },
  {
    id: "sootiai",
    title: "sootiAI",
    category: "AI & Web Development",
    blurb:
      "A multi-purpose LLM agent designed for automated research, web scraping, and real-time data visualization. Capable of fetching and plotting complex trends.",
    metric: "automated data plotting",
    stack: ["Python", "React", "BeautifulSoup", "Matplotlib"],
    morph: "garment",
    github: "https://github.com/AURA-stack-svg/Sooti_AI_Store",
    media: {
      type: "image",
      url: "https://github.com/user-attachments/assets/956924de-e5f8-408f-920e-15a5b4cb0448",
    },
  },
  {
    id: "goal-directed-transporter",
    title: "Goal Directed Transporter",
    category: "Robotics & AI",
    blurb:
      "Autonomous transport robot using Webots. Implements a Finite State Machine (FSM) for navigation, object detection, and goal-oriented manipulation.",
    metric: "autonomous navigation",
    stack: ["Python", "Webots", "FSM", "Supervisor API"],
    morph: "terrain",
    github: "https://github.com/AURA-stack-svg/Goal_Directed_Transporter",
    media: {
      type: "image",
      url: "https://raw.githubusercontent.com/AURA-stack-svg/Goal_Directed_Transporter/main/demo_screenshot.png",
    },
  },
  {
    id: "leaf-disease",
    title: "Leaf Disease Detection",
    category: "ML & Computer Vision",
    blurb:
      "Deep learning system for identifying plant diseases from images. Trained on a custom dataset using CNNs to provide instant diagnosis.",
    metric: "92% validation accuracy",
    stack: ["Python", "PyTorch", "OpenCV", "Matplotlib"],
    morph: "lattice",
    github: "https://github.com/AURA-stack-svg/Leaf_Disease_Detection",
    media: {
      type: "image",
      url: "/projects/leaf-disease.png",
    },
  },
  {
    id: "secure-vote",
    title: "Secure Electronic Voting System",
    category: "Web Development",
    blurb: "Biometric Blockchain-Style Voting Platform",
    metric: "encrypted data",
    stack: ["React", "TypeScript", "Node.js", "Express", "Python", "Flask", "dlib", "PostgreSQL", "Nginx"],
    points: [
      "Built a full-stack biometric voting platform using real-time facial recognition (dlib) and HMAC-SHA256 ballot signing to guarantee tamper-proof, auditable elections",
      "Architected a 3-service microservice system (Node.js voting core, Python/Flask biometric & admin API, Nginx reverse proxy) with strict RBAC and TLS-secured WebRTC camera auth"
    ],
    morph: "grid",
    github: "https://github.com/AURA-stack-svg/Secure_Voting_System",
    media: {
      type: "image",
      url: "/projects/secure-vote.png",
    },
  },
  {
    id: "pravah",
    title: "Pravah",
    category: "Web Development",
    blurb:
      "Environmental monitoring dashboard that visualizes river flow and rainfall data from public APIs. Features real-time alerting.",
    metric: "live data tracking",
    stack: ["React", "Python", "REST APIs", "TailwindCSS"],
    morph: "sphere",
    github: "https://github.com/AURA-stack-svg/Pravah_Realtime_Data",
    media: {
      type: "image",
      url: "/projects/pravah.png",
    },
  },
  {
    id: "aura-svg",
    title: "AURA-stack-svg",
    category: "Developer Tools",
    blurb:
      "CLI tool for programmatically stacking and arranging SVG graphics. Streamlines design automation and bulk image generation.",
    metric: "cli efficiency",
    stack: ["Python", "SVG", "CLI", "OS"],
    morph: "face",
    github: "https://github.com/AURA-stack-svg/AURA-stack-svg",
    media: {
      type: "image",
      url: "/projects/aura-svg.png",
    },
  },
  {
    id: "openai-api",
    title: "OpenAI Flask API",
    category: "AI & Developer Tools",
    blurb:
      "A lightweight Flask-based API wrapper for seamless integration of OpenAI's LLMs. Features easy config and endpoint management.",
    metric: "llm integration",
    stack: ["Python", "Flask", "OpenAI"],
    morph: "grid",
    github: "https://github.com/AURA-stack-svg/OpenAI_Flask_API",
    media: {
      type: "image",
      url: "/projects/openai-api.png",
    },
  },
  {
    id: "perplexed-ai-search",
    title: "Perplexed AI Search",
    category: "AI & Web Development",
    blurb: "A sophisticated AI search engine inspired by Perplexity, utilizing LLMs and web search for intelligent query answering.",
    metric: "intelligent search",
    stack: ["JavaScript", "LLM", "API"],
    morph: "sphere",
    github: "https://github.com/AURA-stack-svg/Perplexed_AI_Search",
    media: {
      type: "image",
      url: "https://github.com/user-attachments/assets/f190473c-467c-4169-87c9-a285dc0f234f",
    },
  },
  {
    id: "nfiles-cloud-storage",
    title: "NFiles Cloud Storage",
    category: "Full Stack",
    blurb: "A secure, scalable cloud file-sharing and storage system with an intuitive interface and permission management.",
    metric: "scalable storage",
    stack: ["JavaScript", "Node.js", "Cloud"],
    morph: "lattice",
    github: "https://github.com/AURA-stack-svg/NFiles_Cloud_Storage",
    media: {
      type: "image",
      url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
    },
  },
  {
    id: "api-auth-discovery",
    title: "API Auth Discovery",
    category: "AI & Backend",
    blurb: "API Discovery & Auth Service eliminates the autonomy gap for AI agents. Features autonomous discovery, authentication, and integration with any API.",
    metric: "autonomous integration",
    stack: ["Python", "APIs", "Automation"],
    morph: "sphere",
    github: "https://github.com/AURA-stack-svg/API_Auth_Discovery",
    media: {
      type: "image",
      url: "/projects/api-auth-discovery.png",
    },
  },
  {
    id: "cafe-website",
    title: "Cafe Website POS",
    category: "Full Stack",
    blurb: "A premium café management ecosystem and Point-of-Sale (POS) application featuring real-time ordering sync, drag-and-drop floor plan editing, and a Kitchen Display System.",
    metric: "real-time pos",
    stack: ["React", "Next.js", "PostgreSQL", "Socket.IO"],
    morph: "ripple",
    github: "https://github.com/AURA-stack-svg/cafe-website",
    media: {
      type: "image",
      url: "/projects/cafe-website.png",
    },
  }
];

export const SKILLS = {
  languages: ["Python", "JavaScript", "C++", "Java", "Dart", "HTML5", "CSS3", "AL"],
  web: ["React.js", "Node.js", "FastAPI", "MongoDB"],
  mobile: ["Flutter", "React Native"],
  ml: ["PyTorch", "TensorFlow", "Scikit-learn", "Keras"],
  cloud: ["AWS", "Docker", "REST APIs", "CI/CD"],
  tools: ["Git", "GitHub", "VS Code", "Linux", "MS Dynamics 365"],
  interests: ["Deep Learning", "Reinforcement Learning", "Blockchain", "Cloud DevOps", "Computer Vision"]
};

export const ALL_SKILLS = Array.from(
  new Set([
    ...SKILLS.languages,
    ...SKILLS.web,
    ...SKILLS.mobile,
    ...SKILLS.ml,
    ...SKILLS.cloud,
    ...SKILLS.tools,
    ...SKILLS.interests,
  ]),
);

export const RESUME_CONTEXT = `
Name: ${PROFILE.name}
Title: ${PROFILE.title}
Location: ${PROFILE.location}
Contact: ${PROFILE.email} · ${PROFILE.phone}
Spoken Languages: ${PROFILE.spokenLanguages.join(", ")}
Summary: ${PROFILE.summary}
Education:
${EDUCATIONS.map((e) => `- ${e.degree} at ${e.school} (${e.period}). Score: ${e.score}.`).join("\n")}
Experience:
${EXPERIENCES.map(
  (e) =>
    `- ${e.role} at ${e.company} (${e.year}, ${e.type}). ${(e as any).points.join(" ")} Stack: ${e.stack.join(", ")}.`,
).join("\n")}

Projects:
${PROJECTS.map(
  (p) => `- ${p.title} [${p.category}] — ${p.blurb} Stack: ${p.stack.join(", ")}. Github: ${p.github}\n  ${p.points ? p.points.map(pt => `* ${pt}`).join('\n  ') : ''}`,
).join("\n")}

Skills:
- Languages: ${SKILLS.languages.join(", ")}
- Mobile: ${SKILLS.mobile.join(", ")}
- Web: ${SKILLS.web.join(", ")}
- ML: ${SKILLS.ml.join(", ")}
- Cloud/Platforms: ${SKILLS.cloud.join(", ")}
- Tools: ${SKILLS.tools.join(", ")}

Achievements:
${ACHIEVEMENTS.map((a) => `- ${a}`).join("\n")}
`.trim();
