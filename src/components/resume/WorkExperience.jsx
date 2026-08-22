const WorkExperience = [
    {
        id: 1,
        title: "Associate Software Engineer — HealthBus",
        company: "engineersmind",
        companyUrl: "https://www.engineersmind.com/",
        companyLinkedIn: "https://www.linkedin.com/company/engineersmind/posts/",
        yearsActive: "May 2026 - Present",
        information: [
            "Designed and built HealthBus's own authentication system from scratch — bcrypt password hashing, RS256-signed JWE access/refresh tokens, and Redis-backed refresh-token rotation with replay protection — replacing the legacy Liferay JWE login flow.",
            "Built an end-to-end eligibility and member data import pipeline supporting Excel/CSV uploads, plan-ID mapping, and duplicate-email/concurrent-transaction handling, paired with a React/TypeScript column-mapping upload UI.",
            "Implemented consortium account support across the stack, including a gateway reverse-proxy route (http-proxy-middleware) for streaming org assets between microservices and the consortium quote/guest-request flow UI.",
            "Identified and fixed a SQL injection vulnerability by parameterizing a raw Sequelize.literal search query in a production search endpoint.",
            "Migrated legacy Liferay-backed endpoints (subscription plans, service-org APIs) to native PostgreSQL/Sequelize services and set up CI test-coverage gates with Jest and Vitest across backend and frontend services.",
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
