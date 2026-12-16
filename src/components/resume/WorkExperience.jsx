const WorkExperience = [
    {
        id: 1,
        title: "Associate Software Engineer — HealthBus",
        company: "engineersmind",
        companyUrl: "https://www.engineersmind.com/",
        companyLinkedIn: "https://www.linkedin.com/company/engineersmind/posts/",
        yearsActive: "May 2026 - Present",
        information: [
            "Shipped 180+ merged pull requests across the platform's Node.js microservices, React frontend and shared data-model package, owning features end to end: schema and migrations, APIs, UI, tests and CI.",
            "Designed and built the authentication system from scratch, then hardened it: bcrypt hashing, signed-then-encrypted tokens, HttpOnly-cookie refresh sessions, atomic refresh rotation with reuse detection and a session-age cap, sign-out-everywhere on password change, per-account login lockout, and step-up re-authentication for sensitive account changes.",
            "Shipped 20+ security fixes from two platform audits and security reviews on a multi-tenant healthcare system: closed 10+ cross-organisation data-access paths, blocked admin account takeover, removed credential and PHI over-exposure from API responses, enforced server-side purchase eligibility, and fixed a SQL injection in user search.",
            "Built the Group Data Intake product for employer plan renewals end to end: upload APIs gated on malware scanning, AI-based document classification and data extraction with confidence-based auto-accept, census validation, an activity audit trail, and the React review UI.",
            "Migrated legacy Liferay-backed endpoints to native PostgreSQL/Sequelize services, and improved performance and reliability: gateway preflight caching and compression, one cached endpoint replacing several dashboard calls, non-blocking CSS and route prefetching, Redis command timeouts with SCAN-based session cleanup, and row-level locking for concurrent admin actions.",
            "Built the Client Admin portal in React 19 and TypeScript (onboarding, eligibility imports, KPI dashboards, administrator management and the consortium quote flow), responsive down to phone width.",
            "Kept the supply chain and pipeline healthy: fixed Dependabot and Trivy CVEs across three repositories, added coverage gates with Jest and Vitest, and moved CI to self-hosted EKS spot runners.",
        ],
    },
    {
        id: 2,
        title: "Associate Software Engineer — Revi",
        company: "engineersmind",
        companyUrl: "https://www.engineersmind.com/",
        companyLinkedIn: "https://www.linkedin.com/company/engineersmind/posts/",
        yearsActive: "January 2026 - April 2026",
        information: [
            "Designed and built a multi-step email campaign scheduling engine using Node.js and the SendGrid API, triggering automated sequences on campaign enrollment and contact group membership.",
            "Built a cron-based processing pipeline running every 5 minutes to evaluate schedule eligibility and track full email delivery lifecycle from PENDING through DELIVERED, BOUNCED, or DEFERRED.",
            "Built a rule-based entry/exit condition engine for campaign states using Zod for schema validation and Prisma ORM for persistence, enabling automatic customer enrollment and removal.",
            "Built an admin-facing audit trail system with full actor attribution, capturing create/update/delete events across campaign configurations for compliance visibility.",
            "Resolved Outlook-specific HTML email rendering issues while integrating Handlebars for dynamic templating, and built the admin-facing product configuration UI in React and TypeScript.",
        ],
    },
    {
        id: 3,
        title: "Trainee Software Engineer",
        company: "engineersmind",
        companyUrl: "https://www.engineersmind.com/",
        companyLinkedIn: "https://www.linkedin.com/company/engineersmind/posts/",
        yearsActive: "June 2025 - December 2025",
        information: [
            "Led end-to-end implementation of account onboarding features including multi-step setup flows, account configuration APIs, and seed data logic for new account provisioning.",
            "Refactored legacy onboarding service layer — improved code structure, eliminated redundant database calls, and aligned with existing service patterns for maintainability.",
        ],
    },
];

export default WorkExperience;
