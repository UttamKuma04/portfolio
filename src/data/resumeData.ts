// ============================================================
// Resume Data, Uttam Kumar
// All portfolio content extracted directly from the resume
// ============================================================

export const personalInfo = {
  name: "Uttam Kumar",
  headline: "Backend Engineer & Python Developer",
  // Cycled by the hero headline. Add or reorder freely. The headline
  // reserves width from the longest entry, so nothing shifts.
  roles: ["Backend Engineer", "Software Developer", "Django Developer"],
  taglines: [
    "Backend Engineer",
    "Python Developer",
    "Django & DRF Expert",
    "Automation Engineer",
    "ETL Developer",
    "Algorithmic Trading Dev",
    "AI/ML Enthusiast",
  ],
  summary:
    "I write Python and Django backends. Most of my work is REST APIs, authentication, and services that call AI models. I use Docker, AWS, Celery with Redis, and CI/CD workflows day to day. What I pay attention to is how a system behaves under real traffic: query counts, retry paths, and which part gives out first.",
  phone: "+91 9065880852",
  email: "Uttamraj5050@gmail.com",
  location: "New Delhi, India",
  github: "https://github.com/UttamKuma04",
  linkedin: "https://linkedin.com/in/uttam-kumar-ab5b78235/",
  leetcode: "https://leetcode.com/uttamraj5050",
  resumeUrl: "/resume.pdf",
};

export const education = [
  {
    institution: "Guru Gobind Singh Indraprastha University",
    location: "New Delhi, India",
    degree: "B.Tech in Computer Science and Engineering (IoT)",
    period: "2023-2027",
    cgpa: "Expected 2027",
    // icon key resolved in component via iconMap
    iconKey: "graduation",
  },
];

export const skills = {
  languages: ["Python", "JavaScript", "SQL", "HTML5", "CSS3", "TypeScript", "OOP"],
  frontend: ["React.js", "Next.js", "Tailwind CSS", "Bootstrap", "Responsive UI"],
  backend: [
    "Django",
    "Django REST Framework",
    "FastAPI",
    "Flask",
    "REST APIs",
    "GraphQL",
    "WebSockets",
    "Microservices",
    "Middleware",
    "Security Middleware",
  ],
  databases: [
    "PostgreSQL",
    "MySQL",
    "Redis",
    "MongoDB",
    "SQLite",
    "Query Tuning",
    "Database Design",
  ],
  cloudDevOps: [
    "AWS S3",
    "AWS EC2",
    "Docker",
    "GitHub Actions",
    "CI/CD",
    "Linux",
    "Nginx",
    "Gunicorn",
    "Celery",
  ],
  systemDesign: [
    "JWT Authentication",
    "API Security",
    "Load Balancing",
    "Caching",
    "Async Processing",
    "Message Queues",
    "Scalable Architecture",
  ],
  aiTools: [
    "Postman",
    "Swagger/OpenAPI",
    "pytest",
    "unittest",
    "Git",
    "GitHub",
    "AI/ML Integrations",
    "Rate Limiting",
    "LLM APIs",
  ],
  coreConcepts: [
    "DBMS",
    "OS",
    "Computer Networks",
    "OOPs",
    "SDLC",
    "Design Patterns",
    "DSA",
  ],
};

export const experience = [
  {
    company: "CreditXchange.AI",
    role: "Backend Developer, AI Systems, Secure Infrastructure",
    location: "New Delhi, India",
    period: "July 2025 - October 2025",
    type: "Full-time",
    iconKey: "trending-up",
    responsibilities: [
      "Built and reworked the backend APIs behind algorithmic trading workflows, which brought trade execution latency down 15%.",
      "Rebuilt the ETL and data-processing pipelines in Python and Pandas to run asynchronously. Throughput went up 30%.",
      "Moved analytics storage onto AWS S3 and reworked the reporting flow, so the data was easier to reach and still access-controlled.",
      "Added caching and rewrote the slower database queries, which is what let the high-volume financial data processing keep up.",
    ],
  },
  {
    company: "Growth for Impact",
    role: "Backend Developer and Data Tech Intern",
    location: "Remote",
    period: "January 2026 - May 2026",
    type: "Internship",
    iconKey: "leaf",
    responsibilities: [
      "Built the Python pipelines that ingest and enrich datasets from 10,000+ companies, then organise them for a live job platform. Keeping that feed accurate and keeping it moving were the two things the platform depended on.",
      "Built and maintained the notification service that sends job alerts over SMTP, both scheduled and targeted. Most of the work after launch went into reliability and response time.",
    ],
  },
];

export const projects = [
  {
    title: "PingBEAT",
    subtitle: "Uptime & API Monitoring",
    description:
      "Checks whether websites and APIs are up, and says when they are not. Tracks SSL certificate expiry, records each incident, handles maintenance windows, exports evidence, and sends alerts to channels a team already uses. Running in production.",
    technologies: ["JavaScript", "Django", "PostgreSQL"],
    features: [
      "Warns before an SSL certificate expires",
      "Incident history and planned maintenance windows",
      "Exports evidence and sends alerts to existing channels",
    ],
    github: "https://github.com/UttamKuma04/pingbeat",
    liveDemo: "https://pingbeat.in",
    category: "Backend",
    iconKey: "activity",
  },
  {
    title: "InsightHub",
    subtitle: "ESG Data Review Platform",
    description:
      "A review tool for ESG data. Reviewers upload a CSV, every record is validated on the way in, then they approve or reject each one. The dashboard shows counts, and every decision hits an audit trail.",
    technologies: [
      "Django REST Framework",
      "React.js",
      "PostgreSQL",
      "AWS S3",
      "JWT",
    ],
    features: [
      "Validates every record in an uploaded CSV",
      "Reviewers approve or reject each record",
      "Dashboard counts backed by an audit log",
    ],
    github: "https://github.com/UttamKuma04/InsightHub",
    liveDemo: "https://insight-hub-iota-two.vercel.app",
    category: "Full-Stack",
    iconKey: "bar-chart",
  },
  {
    title: "UWCPL CRM",
    subtitle: "Sales & Operations CRM",
    description:
      "Sales and operations CRM for a water-treatment chemicals company. Builds quotations off a central price master, routes work by rule between sales and operations, and serves the field team's mobile app.",
    technologies: [
      "Django",
      "Django REST Framework",
      "PostgreSQL",
      "React.js",
      "TypeScript",
      "AWS EC2",
    ],
    features: [
      "Quotations built off a central price master",
      "Routes work between sales and operations by rule",
      "Same API backend serves the field mobile app",
    ],
    github: "https://github.com/UttamKuma04/uwcpl_crm",
    liveDemo: "#",
    category: "Full-Stack",
    iconKey: "briefcase",
  },
  {
    title: "VigilEye",
    subtitle: "Online Exam Proctoring",
    description:
      "Exam proctoring. Watches candidates during a sitting, scores each incident by severity, and keeps an evidence timeline you can scroll back through. Every flag can be checked afterwards instead of taken on trust.",
    technologies: ["Django", "JavaScript", "Docker"],
    features: [
      "Watches candidates live during a sitting",
      "Scores each incident by severity",
      "Evidence timeline you can replay per session",
    ],
    github: "https://github.com/UttamKuma04/VigilEye",
    liveDemo: "https://d1g00uqevud8qh.cloudfront.net/",
    category: "Full-Stack",
    iconKey: "shield",
  },
  {
    title: "PharmaCare",
    subtitle: "Online Pharmacy & Medical Assistant",
    description:
      "An online pharmacy with a medical assistant. Catalogue, cart and checkout. Prescriptions are read with OCR and matched to products, and an AI assistant answers questions. Dockerised, with CI and Kubernetes manifests.",
    technologies: [
      "Django",
      "Django REST Framework",
      "OCR",
      "LLM APIs",
      "Kubernetes",
    ],
    features: [
      "Medicine catalogue, cart and checkout",
      "Matches prescriptions read by OCR",
      "Chat assistant running on LLM APIs",
    ],
    github: "https://github.com/UttamKuma04/Pharmacare",
    liveDemo: "https://pharamcare.shop/",
    category: "AI/ML",
    iconKey: "heart-pulse",
  },
  {
    title: "backend-aforron",
    subtitle: "Commerce Backend",
    description:
      "A commerce backend. Handles inventory and product search, caches what it can, rate-limits callers, and runs order processing on a Celery queue instead of inside the request.",
    technologies: ["Django", "Django REST Framework", "Redis", "Celery"],
    features: [
      "Inventory tracking and product search",
      "Redis caching and per-caller rate limits",
      "Order processing moved onto a Celery queue",
    ],
    github: "https://github.com/UttamKuma04/backend-aforron",
    liveDemo: "#",
    category: "Backend",
    iconKey: "box",
  },
];

export const certifications = [
  {
    title: "Python for Everybody",
    issuer: "Coursera / University of Michigan",
    year: "2024",
    iconKey: "code",
  },
  {
    title: "Django REST Framework Mastery",
    issuer: "Udemy",
    year: "2024",
    iconKey: "layers",
  },
  {
    title: "AWS Cloud Practitioner Essentials",
    issuer: "AWS Training",
    year: "2025",
    iconKey: "cloud",
  },
  {
    title: "Docker & Kubernetes Fundamentals",
    issuer: "Udemy",
    year: "2025",
    iconKey: "box",
  },
];

export const achievements = [
  {
    title: "Algorithmic Trading Latency Optimization",
    description:
      "Cut trade execution latency 15% at CreditXchange.AI by reworking how the trading APIs were put together.",
    iconKey: "award",
    category: "Professional",
  },
  {
    title: "ETL Pipeline Throughput",
    description:
      "Raised data processing throughput 30% by making the Python and Pandas ETL pipelines asynchronous.",
    iconKey: "zap",
    category: "Professional",
  },
  {
    title: "Large-Scale Data Engineering",
    description:
      "Built the ingestion pipelines for 10,000+ company datasets at Growth for Impact.",
    iconKey: "bar-chart",
    category: "Professional",
  },
  {
    title: "AI Healthcare Innovation",
    description:
      "Built PharmaCare from the ground up: OCR and LLM APIs put medicine ordering within reach in Tier-2 and Tier-3 regions.",
    iconKey: "cpu",
    category: "Project",
  },
  {
    title: "Full-Stack APM Platform",
    description:
      "Built PingBEAT from the ground up. It is a containerized uptime monitoring and APM platform.",
    iconKey: "rocket",
    category: "Project",
  },
  {
    title: "Open Source Contributor",
    description:
      "Active on GitHub, both with my own repositories and with contributions to backend tooling.",
    iconKey: "github",
    category: "Community",
  },
];

export const stats = [
  { label: "Projects Built", value: "10+" },
  { label: "Technologies", value: "25+" },
  { label: "Latency Reduced", value: "15%" },
  { label: "Throughput Improved", value: "30%" },
];
