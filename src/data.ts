import { projectImages } from "./project-images";
export type ProjectGroup = "addcomposites" | "client-projects" | "personal";
export type Project = {
  title: string;
  category: string;
  group: ProjectGroup;
  description: string;
  stack: string[];
  href?: string;
  githubHref?: string;
  image?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "Banquet First ERP",
    group: "addcomposites",
    category: "Enterprise · Addcomposites",
    image: projectImages["Banquet First ERP"],
    description:
      "An ERP for leads, customers, bookings, payments, and business operations, with real-time communication and workflow automation.",
    stack: [
      "React",
      "TypeScript",
      "Redux",
      "MUI",
      "Socket.IO",
      "Node.js",
      "PostgreSQL",
    ],
    href: "https://www.banquetfirst.com/",
    githubHref: "https://github.com/Sakshij2810/addcomposites-work-overview",
  },
  {
    title: "Addcomposites Website",
    group: "addcomposites",
    category: "Corporate · Addcomposites",
    image: projectImages.Addcomposites,
    description:
      "A corporate website showcasing Addcomposites’ additive manufacturing equipment and lightweight structural component solutions.",
    stack: [],
  },
  {
    title: "Addcomposites PM Tool",
    group: "addcomposites",
    category: "Enterprise · Addcomposites",
    image: projectImages["Addcomposites PM Tool"],
    description:
      "An internal project management tool with AI-assisted task planning, Gantt timelines, work packages, and Google Workspace integrations.",
    stack: [
      "React",
      "TypeScript",
      "Redux",
      "MUI",
      "PostgreSQL",
      "Google APIs",
      "Socket.IO",
    ],
    githubHref: "https://github.com/Sakshij2810/addcomposites-work-overview",
  },
  {
    title: "AddStack",
    group: "addcomposites",
    category: "Engineering · Addcomposites",
    image: projectImages.AddStack,
    description:
      "Composite materials design software for laminate calculation, material management, 3D visualization, and failure analysis.",
    stack: [
      "React",
      "TypeScript",
      "Three.js",
      "Tailwind",
      "PostgreSQL",
      "Drizzle ORM",
    ],
    href: "https://addstack.addcomposites.com/",
  },
  {
    title: "Resin Flow Simulator",
    group: "addcomposites",
    category: "Engineering · Addcomposites",
    image: projectImages["Resin Flow Simulator"],
    description:
      "A web simulator for composite manufacturing with 2D flow modeling, interactive visualization, project management, and learning content.",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "PostgreSQL",
      "Express.js",
      "Passport.js",
    ],
    href: "https://resin-flow-simulator.addcomposites.com/",
  },
  {
    title: "Composite Rotor Design Suite",
    group: "addcomposites",
    category: "Engineering · Addcomposites",
    image: projectImages["Composite Rotor Design Suite"],
    description:
      "A design suite for composite rotor engineering, combining structural analysis, material selection, 3D visualization, and optimization.",
    stack: ["React", "TypeScript", "Three.js", "Node.js", "PostgreSQL"],
  },
  {
    title: "CrossRoads Helpline",
    group: "addcomposites",
    category: "Social impact · Addcomposites",
    image: projectImages["CrossRoads Helpline"],
    description:
      "A crisis support and case management platform with anonymous chat, counselor assignment, escalation workflows, and secure communication.",
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL", "Socket.IO"],
  },
  {
    title: "Hotel Irada",
    group: "addcomposites",
    category: "Hospitality · Addcomposites",
    image: projectImages["Hotel Irada"],
    description:
      "A hotel management platform pairing a premium booking experience with guest services and property management tools.",
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL"],
  },
  {
    title: "Hotel BNB Management",
    group: "addcomposites",
    category: "Hospitality · Addcomposites",
    image: projectImages["Hotel BNB Management"],
    description:
      "A management system for hotel and BnB operations, with a booking engine, guest CRM, room inventory, and analytics.",
    stack: ["React", "TypeScript", "Node.js", "MongoDB", "MUI"],
  },
  {
    title: "Rockworth Financial",
    group: "addcomposites",
    category: "Finance · Addcomposites",
    image: projectImages["Rockworth Financial"],
    description:
      "A financial services platform for investment management, portfolio tracking, risk assessment, and reporting.",
    stack: ["React", "TypeScript", "Python", "PostgreSQL", "Chart.js"],
  },
  {
    title: "Recycle City Backoffice",
    group: "addcomposites",
    category: "Operations · Addcomposites",
    image: projectImages["Recycle City Backoffice"],
    description:
      "A back-office dashboard for recycling operations, covering CRM, lead workflows, inventory, gate entries, and campaigns.",
    stack: ["React", "TypeScript", "Redux", "MUI", "Socket.IO", "ReactFlow"],
  },
  {
    title: "Linkentie",
    group: "addcomposites",
    category: "Networking · Addcomposites",
    image: projectImages.Linkentie,
    description:
      "A business networking platform for professional profiles, connection matching, meeting scheduling, and real-time messaging.",
    stack: ["React", "Node.js", "PostgreSQL", "Socket.IO"],
  },
  {
    title: "Aaxel Platform",
    group: "addcomposites",
    category: "Business · Addcomposites",
    image: projectImages["Aaxel Platform"],
    description:
      "A business management platform for project tracking, team collaboration, task management, and reporting.",
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL"],
  },
  {
    title: "Task Management — Edgenroots",
    group: "addcomposites",
    category: "Operations · Addcomposites",
    image: projectImages["Task Management"],
    description:
      "A team task management system for assignments, progress tracking, deadlines, and collaboration.",
    stack: ["React", "TypeScript", "Node.js", "MongoDB"],
  },
  {
    title: "Wisteria Jewels",
    group: "client-projects",
    category: "E-commerce · Client",
    image: projectImages["Wisteria Jewels"],
    description:
      "An online jewelry store connected to Odoo ERP, with shipping automation and WhatsApp and email marketing workflows.",
    stack: ["Odoo", "Python", "PostgreSQL", "JavaScript", "CSS"],
    href: "https://www.wisteriajewels.com/",
  },
  {
    title: "SwarajRise",
    group: "client-projects",
    category: "Web · Client",
    image: projectImages["SwarajRise"],
    description:
      "A company project showcase and portfolio management platform with project tracking.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Node.js"],
    href: "https://swaraj-verse-frontend.vercel.app/",
  },
  {
    title: "SwarajVerse",
    group: "client-projects",
    category: "Web · Client",
    image: projectImages["SwarajVerse"],
    description:
      "An interactive showcase for web applications and internal tools, with project categories and detailed project pages.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    href: "https://swaraj-verse-frontend.vercel.app/projects",
  },

  {
    title: "Multi-Agent AI Interview Platform",
    group: "personal",
    category: "AI · Full stack",
    image: projectImages.InterviewPrepAI,
    description:
      "An interview preparation platform that analyzes resumes, creates personalized mock interviews with multi-agent workflows, and turns responses into actionable feedback.",
    stack: [
      "React",
      "Node.js",
      "LangGraph",
      "LangChain",
      "MongoDB",
      "Redis",
      "Docker",
    ],
    href: "https://multi-agent-ai-interview-platform-dusky.vercel.app",
    githubHref:
      "https://github.com/Sakshij2810/Multi-Agent-AI-Interview-Platform",
  },

  {
    title: "Personal AI Memory Action Assistant",
    group: "personal",
    category: "AI · Full stack",
    image: projectImages.MemoSphereAI,
    description:
      "A multimodal Personal AI Memory & Action Assistant that organizes photos, videos, documents, and voice recordings into connected memories, enabling users to search, recall personal information, and perform tasks through natural language or voice.",
    stack: [
      "React",
      "Node.js",
      "LangGraph",
      "LangChain",
      "RAG",
      "MCP",
      "pgvector",
      "Vector DB",
      "OpenCV",
      "YuNet",
      "SFace",
      "Google Gemini API",
      "PostgreSQL",
      "Redis",
      "BullMQ",
      "TypeScript",
      "Docker",
    ],

    githubHref:
      "https://github.com/Sakshij2810/Personal-AI-Memory-Action-Assistant",
  },

  {
    title: "Evolent - Mini Lovable",
    group: "personal",
    category: "Developer tool · AI",
    image: projectImages.Evolent,
    description:
      "Mini-Lovable is an AI-powered app builder that turns natural-language ideas into software through an agent workflow.",
    stack: ["TypeScript", "Node.js"],
    githubHref: "https://github.com/Sakshij2810/Mini-Lovable",
  },

  {
    title: "mypi code stream",
    group: "personal",
    category: "Developer tool · AI",
    description:
      "A terminal-based AI coding agent with provider abstractions, streaming responses, tool calling, and a multi-turn agent loop for natural-language coding tasks.",
    stack: ["TypeScript", "Node.js"],
    githubHref: "https://github.com/Sakshij2810/mypi-code-stream",
  },
  {
    title: "Rejouice",
    group: "personal",
    category: "Creative web · Personal",
    image: projectImages["Rejouice"],
    description:
      "A creative agency website concept focused on expressive motion, smooth scrolling, and contemporary visual design.",
    stack: ["React", "GSAP", "Locomotive Scroll", "CSS"],
    githubHref: "https://github.com/Sakshij2810",
  },
  {
    title: "3D T-Shirt Customizer",
    group: "personal",
    category: "3D · Personal",
    image: projectImages["3D T-Shirt Customizer"],
    description:
      "An interactive apparel customizer with image upload, color controls, and a real-time 3D preview.",
    stack: ["React", "Three.js", "WebGL", "Node.js"],
    githubHref: "https://github.com/Sakshij2810",
  },
  {
    title: "E-Commerce Platform",
    group: "personal",
    category: "Commerce · Personal",
    image: projectImages["E-Commerce Platform"],
    description:
      "A full-stack storefront with product discovery, cart and order flows, Razorpay payments, and an admin dashboard.",
    stack: ["React", "Node.js", "MongoDB", "Razorpay", "Express"],
    githubHref: "https://github.com/Sakshij2810",
  },
  {
    title: "StackOverflow Clone",
    group: "personal",
    category: "Community · Personal",
    image: projectImages["StackOverflow Clone"],
    description:
      "A question and answer platform with authentication, voting, and a user reputation system.",
    stack: ["React", "Node.js", "MongoDB", "Express", "JWT"],
    githubHref: "https://github.com/Sakshij2810",
  },
];

export const profile = {
  name: "Sakshi Jadhav",
  email: "sakshi2020jadhav@gmail.com",
  phone: "+91 8767552325",
  location: "Beed, Maharashtra, India",
  github: "https://github.com/Sakshij2810",
  linkedin: "https://linkedin.com/in/sakshjadhav",
  codeforces: "https://codeforces.com/profile/Sakshi2810",
  x: "https://x.com/Sakshij2810",
  resume:
    "https://drive.google.com/file/d/1LxsQDIi7PX8TYuRztornmAyUvSnmFrgh/view",
};

export const experience = [
  {
    company: "Addcomposites oy",
    role: "Full Stack Developer",
    period: "Jul 2024 — Present",
    location: "Remote",
    summary:
      "Building and supporting enterprise software across ERP, operations, and composite engineering products.",
    details: [
      "Developed business modules across CRM, leads, payments, bookings, and workflow automation.",
      "Integrated real-time WhatsApp communication and Google Chat workflows.",
      "Built reusable React components and improved performance across data-heavy modules.",
    ],
    stack: ["TypeScript", "React", "Node.js", "Express", "SQL", "Socket.IO"],
  },
  {
    company: "Wisteria",
    role: "Web Developer Intern",
    period: "Apr 2024 — Jul 2024",
    location: "Remote",
    summary:
      "Worked on the jewelry store experience and connected commerce operations.",
    details: [
      "Improved website design and user engagement.",
      "Added form validation and integrated Shiprocket delivery date calculations.",
      "Supported WhatsApp and email marketing workflows.",
    ],
    stack: ["JavaScript", "HTML", "CSS", "Odoo"],
  },
  {
    company: "UpGrad",
    role: "Full Stack Developer Trainee",
    period: "Aug 2023 — Mar 2024",
    location: "Remote",
    summary:
      "Completed hands-on full-stack training and built commerce and community applications.",
    details: [
      "Built an e-commerce application with payments, product search, and order tracking.",
      "Created a Q&A application inspired by Stack Overflow.",
    ],
    stack: ["MERN", "Razorpay", "JWT", "Chart.js"],
  },
];

export const skillGroups = [
  {
    label: "Frontend",
    items: [
      "React.js",
      "TypeScript",
      "JavaScript",
      "Redux Toolkit",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
      "Vite",
      "Three.js",
      "GSAP",
      "Framer Motion",
      "WebGL",
    ],
  },
  {
    label: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Socket.IO",
      "OAuth 2.0",
      "Passport.js",
      "JWT",
    ],
  },
  {
    label: "Databases & Infrastructure",
    items: ["MongoDB", "PostgreSQL", "Redis", "Docker", "Drizzle ORM", "SQL"],
  },
  {
    label: "AI & Applied AI",
    items: [
      "LLM APIs",
      "AI Agents",
      "Agentic Workflows",
      "LangGraph",
      "LangChain",
      "Tool Calling",
      "Prompt Engineering",
    ],
  },
  {
    label: "Tools & Platforms",
    items: [
      "Git",
      "GitHub",
      "Jira",
      "Firebase",
      "Odoo",
      "Webflow",
      "WordPress",
      "Google APIs",
      "ReactFlow",
    ],
  },
  {
    label: "Languages & more",
    items: [
      "Python",
      "Java",
      "Razorpay",
      "Chart.js",
      "Redux Thunk",
      "React Router",
      "Formik",
      "Yup",
      "Locomotive Scroll",
    ],
  },
];
