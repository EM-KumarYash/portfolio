// All site content in one place. Edit text here; components only render it.

export const person = {
    name: 'Kumar Yash',
    first: 'Yash',
    title: 'Associate Software Engineer',
    company: 'engineersmind',
    email: 'kumaryash24042002@gmail.com',
    phone: '+91 7970333532',
    location: 'India',
    timeZone: 'Asia/Kolkata',
    links: {
        github: 'https://github.com/kumaryash-24',
        linkedin: 'https://www.linkedin.com/in/kumar-yash-592973227',
        linktree: 'https://linktr.ee/kumaryash24',
    },
};

// Words on the flip calendar in the hero ("I am a …")
export const roles = [
    'Backend Engineer',
    'Full-Stack Developer',
    'API Designer',
    'Security-minded Dev',
    'Problem Solver',
];

export const stats = [
    { value: '180+', label: 'Production PRs merged' },
    { value: '1.5+', label: 'Years experience' },
    { value: '20+', label: 'Security fixes shipped' },
    { value: '3', label: 'Repos across one platform' },
];

// One door per skill. `work` fills the page behind the door.
export const doors = [
    {
        id: 'backend',
        plate: 'Backend',
        nav: 'Backend',
        color: '#2f4a6b',
        dark: '#1c2c40',
        title: 'Backend Engineering',
        intro: 'APIs, services and data layers for multi-tenant SaaS, owned end to end: schema, migrations, endpoints, tests and CI.',
        points: ['Node.js · Express · TypeScript', 'Microservices & API gateway', 'PostgreSQL · Sequelize · Prisma · Redis'],
        work: [
            {
                meta: 'HealthBus · engineersmind',
                name: 'Authentication from scratch',
                sub: 'Healthcare benefits & claims SaaS',
                desc: 'Designed and built the platform sign-in and session system: bcrypt, signed-then-encrypted tokens, HttpOnly-cookie refresh sessions, atomic rotation with reuse detection, sign-out-everywhere, login lockout and step-up re-authentication.',
                tags: ['Node.js', 'JWT / JWE', 'Redis'],
            },
            {
                meta: 'HealthBus · engineersmind',
                name: 'Group Data Intake',
                sub: 'AI-assisted document intake, end to end',
                desc: 'Malware-scan-gated uploads, AI document classification and extraction with confidence-based auto-accept, census validation, audit trail and a React review UI.',
                tags: ['AWS S3 / SQS', 'PostgreSQL', 'React'],
            },
            {
                meta: 'HealthBus · engineersmind',
                name: 'Liferay → PostgreSQL migration',
                sub: 'Performance & reliability',
                desc: 'Moved Liferay-backed endpoints to PostgreSQL/Sequelize; added gateway caching and compression, a cached dashboard endpoint, Redis timeouts and row-level locking.',
                tags: ['Sequelize', 'Redis', 'Gateway'],
            },
            {
                meta: 'Revi · engineersmind',
                name: 'Email campaign engine',
                sub: 'B2B SaaS CRM',
                desc: 'Multi-step campaign scheduling with SendGrid and a 5-minute cron pipeline tracking every email from PENDING to DELIVERED, BOUNCED or DEFERRED, plus a rule-based entry/exit condition engine with Zod and Prisma.',
                tags: ['SendGrid', 'Cron', 'Prisma · Zod'],
            },
        ],
    },
    {
        id: 'frontend',
        plate: 'Frontend',
        nav: 'Frontend',
        color: '#5f6b52',
        dark: '#3c4434',
        title: 'Frontend Development',
        intro: 'Product UIs in React and TypeScript that stay fast and readable, responsive down to phone width.',
        points: ['React 19 · TypeScript · Vite', 'TanStack Query · Redux · Formik', 'Dashboards, forms, review flows'],
        work: [
            {
                meta: 'HealthBus · engineersmind',
                name: 'Client Admin portal',
                sub: 'React 19 + TypeScript',
                desc: 'Onboarding, eligibility imports, KPI dashboards, admin management and consortium quotes, responsive down to phone width.',
                tags: ['React 19', 'TypeScript', 'React Query'],
            },
            {
                meta: 'Revi · engineersmind',
                name: 'Product configuration UI',
                sub: 'B2B SaaS CRM',
                desc: 'Configuration screens in React and TypeScript, plus Outlook-safe HTML emails with Handlebars templating.',
                tags: ['React', 'TypeScript', 'Handlebars'],
            },
            {
                meta: 'Personal project',
                name: 'Alumni Association Platform',
                sub: 'MERN stack',
                desc: 'Full-stack alumni network with a secure donation portal, job board, event management and real-time communication.',
                tags: ['MongoDB', 'Express', 'React · Node'],
                link: 'https://github.com/kumaryash-24/alumni-association-platform',
            },
        ],
    },
    {
        id: 'cloud',
        plate: 'Cloud & DevOps',
        nav: 'Cloud & DevOps',
        color: '#8a5a2e',
        dark: '#5c3a1c',
        title: 'Cloud & DevOps',
        intro: 'Shipping safely: containers, pipelines, cloud services and dependency hygiene across three repositories.',
        points: ['AWS: S3 · SQS · EC2 · Secrets Manager', 'Docker · GitHub Actions', 'Jest / Vitest coverage gates'],
        work: [
            {
                meta: 'HealthBus · engineersmind',
                name: 'CI on EKS spot runners',
                sub: 'Faster, cheaper pipelines',
                desc: 'Moved CI to self-hosted EKS spot runners and added Jest/Vitest coverage gates so every pull request is tested before merge.',
                tags: ['GitHub Actions', 'EKS', 'Docker'],
            },
            {
                meta: 'HealthBus · engineersmind',
                name: 'CVE clean-up',
                sub: 'Dependabot & Trivy',
                desc: 'Fixed Dependabot and Trivy vulnerabilities across the microservices, frontend and data-model repositories.',
                tags: ['Dependabot', 'Trivy', 'npm'],
            },
            {
                meta: 'HealthBus · engineersmind',
                name: 'Event-driven processing',
                sub: 'S3 + SQS',
                desc: 'Upload and processing flows built on S3 and SQS, with secrets kept in AWS Secrets Manager.',
                tags: ['AWS S3', 'SQS', 'Secrets Manager'],
            },
        ],
    },
    {
        id: 'security',
        plate: 'Security',
        nav: 'Security',
        color: '#6b3f52',
        dark: '#432735',
        title: 'Application Security',
        intro: 'Security work on a live healthcare platform: tenant isolation, session safety and protecting sensitive data.',
        points: ['Auth & session design', 'Multi-tenant access control', 'OWASP · PHI protection'],
        work: [
            {
                meta: 'HealthBus · engineersmind',
                name: '20+ security fixes',
                sub: 'Two platform audits + security reviews',
                desc: 'Fixed findings from the HB Admin and Client Admin portal audits and from security reviews: closed 10+ cross-organisation data-access paths, blocked admin account takeover, removed PHI and credential over-exposure from APIs, and fixed a SQL injection in user search.',
                tags: ['Tenant isolation', 'OWASP', 'PHI'],
            },
            {
                meta: 'HealthBus · engineersmind',
                name: 'Session hardening',
                sub: 'Defence in depth',
                desc: 'Refresh-token rotation with reuse detection, session caps, sign-out-everywhere, login lockout and step-up re-authentication for sensitive actions.',
                tags: ['HttpOnly cookies', 'Rotation', 'Lockout'],
            },
            {
                meta: 'Revi · engineersmind',
                name: 'Admin audit trail',
                sub: 'Compliance visibility',
                desc: 'Full actor attribution across campaign configuration changes, so every admin action can be traced.',
                tags: ['Audit log', 'Prisma', 'Node.js'],
            },
        ],
    },
    {
        id: 'projects',
        plate: 'Side Projects',
        nav: 'Projects',
        color: '#3b3a37',
        dark: '#201f1d',
        title: 'Side Projects',
        intro: 'Things built outside work, from full-stack web apps to computer vision.',
        points: ['MERN stack', 'Python · YOLOv8 · OpenCV', 'Open source on GitHub'],
        work: [
            {
                meta: 'Personal project',
                name: 'Alumni Association Platform',
                sub: 'MERN stack',
                desc: 'Alumni networking with a secure donation portal, job board, event management and real-time communication.',
                tags: ['MongoDB', 'Express', 'React · Node'],
                link: 'https://github.com/kumaryash-24/alumni-association-platform',
            },
            {
                meta: 'Personal project',
                name: 'Object Detection System',
                sub: 'Python · YOLOv8',
                desc: 'Real-time object detection for images, video and live feeds using YOLOv8, with frame-by-frame OpenCV processing.',
                tags: ['Python', 'YOLOv8', 'OpenCV'],
                link: 'https://github.com/kumaryash-24/object_Detection',
            },
        ],
    },
];

// "My story" timeline, newest first. `year` drives the rolling digits.
export const story = [
    {
        year: '2026',
        when: 'May 2026 — Now',
        title: 'Associate Software Engineer',
        org: 'engineersmind · HealthBus, healthcare benefits & claims SaaS',
        tone: '#2f4a6b',
        points: [
            '180+ merged pull requests across Node.js microservices, a React frontend and a shared data-model package.',
            'Built authentication from scratch, shipped 20+ security fixes and delivered the AI-assisted Group Data Intake product.',
            'Client Admin portal in React 19 + TypeScript; CI moved to EKS spot runners with coverage gates.',
        ],
    },
    {
        year: '2026',
        when: 'Jan 2026 — Apr 2026',
        title: 'Associate Software Engineer',
        org: 'engineersmind · Revi, B2B SaaS CRM',
        tone: '#5f6b52',
        points: [
            'Email campaign scheduling engine (Node.js, SendGrid) with a 5-minute cron delivery pipeline.',
            'Rule-based entry/exit condition engine with Zod and Prisma, and an admin audit trail.',
        ],
    },
    {
        year: '2025',
        when: 'Jun 2025 — Dec 2025',
        title: 'Trainee Software Engineer',
        org: 'engineersmind · Revi, B2B SaaS CRM',
        tone: '#8a5a2e',
        points: [
            'Led account onboarding end to end: multi-step setup flows, configuration APIs and seed data.',
            'Refactored the legacy onboarding service layer to remove redundant database calls.',
        ],
    },
    {
        year: '2022',
        when: '2022 — 2024',
        title: 'Campus builder',
        org: 'Android & IoT Club · GIET University',
        tone: '#6b3f52',
        points: [
            'Semi-finalist at Smart India Hackathon; 3-star Python on HackerRank.',
            'Trained 100+ students in IoT development and organised SHRUJAN 2.0, including Master Blind Coding.',
        ],
    },
    {
        year: '2021',
        when: 'Aug 2021 — May 2025',
        title: 'B.Tech, Computer Science & Engineering',
        org: 'Gandhi Institute of Engineering and Technology, Gunupur · CGPA 7.5',
        tone: '#3b3a37',
        points: [
            'Where it started: code in the classroom, projects and hackathons on the side.',
        ],
    },
];

// Hire-me questionnaire: each answer becomes a line in the email.
export const questions = [
    {
        key: 'reason',
        q: 'What brings you here?',
        options: ['A full-time role', 'A contract or freelance project', 'A collaboration', 'Just saying hi'],
    },
    {
        key: 'area',
        q: 'Which kind of work?',
        options: ['Backend / APIs', 'Full-stack product', 'Frontend / React', 'Security or DevOps'],
    },
    {
        key: 'when',
        q: 'When would it start?',
        options: ['As soon as possible', 'Within 1–3 months', "I'm flexible", 'Just exploring'],
    },
];

// Ability card (self-rated, 0–100). Edit freely.
export const ability = {
    skills: [
        { name: 'Backend (Node.js · APIs)', score: 85 },
        { name: 'Databases (PostgreSQL)', score: 80 },
        { name: 'Security (Auth · OWASP)', score: 80 },
        { name: 'Frontend (React · TS)', score: 75 },
    ],
    footer: [
        { k: 'based', v: 'India' },
        { k: 'works', v: 'Hybrid / Remote' },
        { k: 'replies', v: '< 1 day' },
    ],
};

// Full skills list, same groups and order as the resume.
export const toolkit = [
    { group: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'SQL', 'HTML', 'CSS'] },
    { group: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs', 'Microservices & API Gateway', 'Cron Jobs', 'Zod & Joi', 'SendGrid', 'Handlebars'] },
    { group: 'Frontend', items: ['React 19', 'TypeScript', 'Redux', 'TanStack React Query', 'Formik', 'Vite'] },
    { group: 'Database', items: ['PostgreSQL', 'Sequelize', 'Prisma', 'MySQL', 'Redis', 'Schema Design & Migrations'] },
    { group: 'Cloud & DevOps', items: ['AWS (S3, SQS, EC2, Secrets Manager)', 'Docker', 'GitHub Actions CI/CD', 'Dependabot', 'Trivy'] },
    { group: 'Security', items: ['Auth & Session Design (JWT/JWE, HttpOnly cookies)', 'Multi-tenant Access Control', 'OWASP', 'PHI Protection'] },
    { group: 'Tools', items: ['Git', 'GitHub', 'Jira', 'Confluence', 'Jest', 'Vitest', 'Playwright', 'VS Code'] },
];
