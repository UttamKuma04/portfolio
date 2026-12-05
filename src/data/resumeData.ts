// ============================================================
// Resume Data — Uttam Kumar
// All portfolio content extracted directly from the resume
// ============================================================

export const personalInfo = {
  name: "Uttam Kumar",
  headline: "Backend Engineer & Python Developer",
  // Cycled by the hero headline. Add or reorder freely — the headline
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
    "Software Developer specializing in Python, Django, and scalable backend systems with experience building production-grade APIs, AI-integrated services, and secure authentication infrastructure. Hands-on with Docker, AWS, Celery/Redis, and CI/CD workflows. Passionate about high-velocity shipping, system reliability, and applying AI tooling in real-world architectures.",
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
    period: "2023 – 2027",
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
    role: "Backend Developer | AI Systems | Secure Infrastructure",
    location: "New Delhi, India",
    period: "July 2025 – October 2025",
    type: "Full-time",
    iconKey: "trending-up",
    responsibilities: [
      "Architected scalable backend systems and APIs for algorithmic trading workflows, reducing trade execution latency by 15%.",
      "Engineered asynchronous ETL and data-processing pipelines using Python and Pandas, improving throughput by 30%.",
      "Integrated AWS S3 cloud storage and streamlined backend workflows for secure analytics reporting and data accessibility.",
      "Enhanced backend performance using caching and database query refinements for high-volume financial data processing.",
    ],
  },
  {
    company: "Growth for Impact",
    role: "Backend Developer and Data Tech Intern",
    location: "Remote",
    period: "January 2026 – May 2026",
    type: "Internship",
    iconKey: "leaf",
    responsibilities: [
      "Spearheaded scalable Python-based data ingestion and enrichment pipelines to process and organize datasets from 10,000+ companies, ensuring accurate and efficient data flow for a live job platform.",
      "Built and maintained real-time backend notification services with SMTP-based workflows to deliver scheduled and targeted job alerts with enhanced reliability and response performance.",
    ],
  },
];

export const projects = [
  {
    title: "PingBEAT",
    subtitle: "Uptime & API Monitoring",
    description:
      "Monitors websites and APIs end to end: SSL certificate tracking, incident records, scheduled maintenance windows, evidence export and alert routing through the channels a team already uses. Running in production.",
    technologies: ["JavaScript", "Django", "PostgreSQL"],
    features: [
      "SSL certificate tracking with expiry warnings",
      "Incident records and scheduled maintenance windows",
      "Evidence export and multi-channel alert routing",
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
      "An ESG data review platform: CSV ingestion with per-record validation, an approve/reject workflow for reviewers, dashboard metrics and a full audit trail of every decision.",
    technologies: [
      "Django REST Framework",
      "React.js",
      "PostgreSQL",
      "AWS S3",
      "JWT",
    ],
    features: [
      "CSV ingestion with per-record validation",
      "Approve / reject reviewer workflow",
      "Dashboard metrics backed by audit logs",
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
      "Sales and operations CRM for a water-treatment chemicals company — quotations, a central price master and routing rules, plus the shared backend that powers the field team's mobile app.",
    technologies: [
      "Django",
      "Django REST Framework",
      "PostgreSQL",
      "React.js",
      "TypeScript",
      "AWS EC2",
    ],
    features: [
      "Quotation builder backed by a central price master",
      "Rule-based routing across sales and operations",
      "Shared API backend for the field mobile app",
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
      "Exam proctoring platform with live candidate monitoring, severity-scored incidents and a reviewable evidence timeline, so every flag can be audited after the fact rather than taken on trust.",
    technologies: ["Django", "JavaScript", "Docker"],
    features: [
      "Live candidate monitoring during exams",
      "Severity-scored incident detection",
      "Reviewable evidence timeline per session",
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
      "An online pharmacy and medical assistant: medicine catalogue, cart and checkout, prescription matching driven by OCR, and an AI chat assistant. Dockerised with CI and Kubernetes manifests.",
    technologies: [
      "Django",
      "Django REST Framework",
      "OCR",
      "LLM APIs",
      "Kubernetes",
    ],
    features: [
      "Catalogue, cart and checkout flow",
      "Prescription matching powered by OCR",
      "AI chat assistant built on LLM APIs",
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
      "A commerce backend built for throughput: inventory management, product search, caching and rate limiting, with order processing moved off the request path onto a task queue.",
    technologies: ["Django", "Django REST Framework", "Redis", "Celery"],
    features: [
      "Inventory management and product search",
      "Redis caching with request rate limiting",
      "Asynchronous order processing via Celery",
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
      "Reduced trade execution latency by 15% at CreditXchange.AI through scalable API architecture.",
    iconKey: "award",
    category: "Professional",
  },
  {
    title: "ETL Pipeline Throughput",
    description:
      "Improved data processing throughput by 30% using asynchronous Python/Pandas ETL pipelines.",
    iconKey: "zap",
    category: "Professional",
  },
  {
    title: "Large-Scale Data Engineering",
    description:
      "Built data ingestion pipelines for 10,000+ company datasets at Growth for Impact.",
    iconKey: "bar-chart",
    category: "Professional",
  },
  {
    title: "AI Healthcare Innovation",
    description:
      "Developed PharmaCare — an AI-powered platform improving medicine access in Tier-2/3 regions with OCR + LLM.",
    iconKey: "cpu",
    category: "Project",
  },
  {
    title: "Full-Stack APM Platform",
    description:
      "Built PingBEAT from scratch — a fully containerized uptime monitoring & APM platform.",
    iconKey: "rocket",
    category: "Project",
  },
  {
    title: "Open Source Contributor",
    description:
      "Active on GitHub with production-grade repositories and contributions to backend tooling.",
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
