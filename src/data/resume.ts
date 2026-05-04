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
    "Computer Science undergraduate building scalable, end-to-end software — AI-powered web apps, mobile platforms, enterprise solutions, and real-time dashboards. Currently deepening expertise in deep learning, computer vision, and fine-tuning LLMs for agentic workflows.",
  status: "open to internships & collabs",
};

export const EDUCATION = {
  school: "Amrita Vishwa Vidyapeetham, Coimbatore",
  degree: "B.Tech, Computer Science & Engineering",
  period: "2023 — 2027",
  cgpa: "7.1 / 10",
};

export const EXPERIENCES = [
  {
    year: "Apr — Jun 2025",
    role: "ML & Mobile Application Developer",
    company: "Excellentminds Software Technologies",
    type: "Internship",
    points: [
      "Spearheaded development of a real-time attendance system using Flutter and Python, integrating facial recognition with >95% accuracy.",
      "Optimized TensorFlow-based recommendation engines to improve suggestion relevance for a 500+ user base.",
      "Deployed scalable backends using FastAPI to serve high-performance AI models with low latency."
    ],
    stack: ["Python", "Flutter", "TensorFlow", "Computer Vision", "FastAPI", "PostgreSQL"],
  },
  {
    year: "Apr — May 2024",
    role: "AL Language & Full-Stack Dev",
    company: "VNK Software Solutions LLP",
    type: "Internship",
    points: [
      "Modernized enterprise workflows by building custom Microsoft Dynamics 365 Business Central extensions using AL.",
      "Developed the company's full-stack web presence from scratch using React and Node.js.",
      "Automated inventory management pipelines, reducing manual operational effort by 40%."
    ],
    stack: ["AL", "MS Dynamics 365", "Node.js", "React", "ERP", "Azure"],
  },
];

export const PROJECTS = [
  {
    id: "face-recog",
    title: "Face Recognition System",
    category: "ML & Computer Vision",
    blurb:
      "Real-time face detection and recognition system. Features high-speed processing and supports multiple face tracking in complex environments.",
    metric: "real-time processing",
    stack: ["Python", "OpenCV", "TensorFlow", "NumPy"],
    morph: "lattice",
    github: "https://github.com/AURA-stack-svg/Face_Recognition_AI",
    media: {
      type: "video",
      url: "https://raw.githubusercontent.com/AURA-stack-svg/Face_Recognition_AI/main/demo.mp4",
    },
  },
  {
    id: "gemini-app",
    title: "Gemini Langgraph App",
    category: "AI & Agents",
    blurb:
      "Next-generation AI application built with Google's Gemini and LangGraph for complex agentic workflows and multi-step reasoning.",
    metric: "agentic workflows",
    stack: ["Python", "Gemini", "LangGraph"],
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
    title: "Secure Voting System",
    category: "Web Development",
    blurb:
      "A robust, multi-tier voting platform with secure authentication and real-time result aggregation. Designed for high availability.",
    metric: "encrypted data",
    stack: ["Node.js", "Express", "MongoDB", "React"],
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
];

export const SKILLS = {
  languages: ["Python", "JavaScript", "C++", "Java", "Dart", "HTML5", "CSS3", "AL"],
  web: ["React.js", "Node.js", "FastAPI"],
  mobile: ["Flutter", "React Native"],
  ml: ["PyTorch", "TensorFlow", "Scikit-learn", "Keras", "Computer Vision"],
  cloud: ["AWS", "Docker", "REST APIs", "CI/CD"],
  tools: ["Git", "GitHub", "VS Code", "Linux", "MS Dynamics 365"],
};

export const ALL_SKILLS = Array.from(
  new Set([
    ...SKILLS.languages,
    ...SKILLS.web,
    ...SKILLS.mobile,
    ...SKILLS.ml,
    ...SKILLS.cloud,
    ...SKILLS.tools,
  ]),
);

export const ACHIEVEMENTS = [
  "Developed an AI-powered image classifier using TensorFlow that outperforms traditional models.",
  "Contributed to several open-source AI/ML repositories.",
  "Built an e-commerce web application with React and Node.js, integrating AI-powered recommendations.",
];

export const RESUME_CONTEXT = `
Name: ${PROFILE.name}
Title: ${PROFILE.title}
Location: ${PROFILE.location}
Contact: ${PROFILE.email} · ${PROFILE.phone}
Summary: ${PROFILE.summary}

Education: ${EDUCATION.degree} at ${EDUCATION.school} (${EDUCATION.period}). CGPA ${EDUCATION.cgpa}.

Experience:
${EXPERIENCES.map(
  (e) =>
    `- ${e.role} at ${e.company} (${e.year}, ${e.type}). ${(e as any).points.join(" ")} Stack: ${e.stack.join(", ")}.`,
).join("\n")}

Projects:
${PROJECTS.map(
  (p) => `- ${p.title} [${p.category}] — ${p.blurb} Stack: ${p.stack.join(", ")}.`,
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
