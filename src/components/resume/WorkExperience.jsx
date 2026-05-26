const WorkExperience = [
    {
        id: 1,
        title: "Associate Software Engineer",
        company: "engineersmind",
        yearsActive: "January 2026 - Present",
        information: [
            "Designed and built a multi-step email campaign scheduling engine using Node.js, TypeScript, and SendGrid API — supports automated email sequences triggered by campaign enrollment and contact group membership.",
            "Built a cron-based processing pipeline (every 5 min) that evaluates schedule eligibility, sends emails, and tracks full delivery lifecycle from PENDING to ACCEPTED to DELIVERED, BOUNCED, or DEFERRED.",
            "Extended email campaigns to contact groups by implementing group membership validation and dynamic enqueue/cancel logic without breaking existing customer campaign flow.",
            "Built an entry and exit condition engine for campaign states — supports rule-based automatic customer enrollment and removal based on configurable triggers.",
            "Built an admin-facing audit trail system tracking all campaign-level actions with full actor attribution (who changed what and when).",
            "Built admin-facing product configuration UI in React and TypeScript with controlled form components, API integration, and full error/loading state handling.",
        ],
    },
    {
        id: 2,
        title: "Trainee Software Engineer",
        company: "engineersmind",
        yearsActive: "June 2025 - December 2025",
        information: [
            "Led end-to-end implementation of account onboarding features including multi-step setup flows, account configuration APIs, and seed data logic for new account provisioning.",
            "Refactored legacy onboarding service layer — improved code structure, eliminated redundant database calls, and aligned with existing service patterns for maintainability.",
        ],
    },
];

export default WorkExperience;
