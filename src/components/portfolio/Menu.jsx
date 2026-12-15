import Work1 from "../../assets/screenshot.png";
import Work2 from "../../assets/blog-1.svg";
import Work3 from "../../assets/blog-2.svg";
import Work4 from "../../assets/blog-3.svg";

const Menu = [
    {
        id: 1,
        image: Work4,
        title: "HealthBus — Healthcare Benefits SaaS",
        stack: "Node.js · Express · React 19 · TypeScript · PostgreSQL · Sequelize · Redis · AWS · Docker",
        description: "Multi-tenant healthcare benefits & claims SaaS (microservices + React). 180+ merged PRs: authentication built from scratch (signed+encrypted tokens, HttpOnly-cookie sessions, rotation with reuse detection), security-audit remediation (tenant isolation, account-takeover prevention, PHI protection), and the Group Data Intake product with AI document classification.",
        category: ["Frontend", "Backend"],
        url: null,
        repositoryUrl: null,
    },
    {
        id: 2,
        image: Work1,
        title: "Alumni Association Platform",
        stack: "MongoDB · Express.js · React · Node.js",
        description: "Full-stack alumni networking platform with secure donation portal, job board, event management, and real-time communication.",
        category: ["Frontend", "Backend"],
        url: null,
        repositoryUrl: "https://github.com/kumaryash-24/alumni-association-platform",
    },
    {
        id: 3,
        image: Work2,
        title: "Object Detection System",
        stack: "Python · YOLOv8 · OpenCV",
        description: "Real-time object detection for images, video, and live feeds using YOLOv8 with frame-by-frame OpenCV processing pipeline.",
        category: ["Backend"],
        url: null,
        repositoryUrl: "https://github.com/kumaryash-24/object-detection",
    },
    {
        id: 4,
        image: Work3,
        title: "Revi — B2B SaaS CRM",
        stack: "Node.js · TypeScript · React · PostgreSQL · Prisma",
        description: "Production B2B CRM platform. Built email campaign scheduling engine, audit trail system, campaign condition engine, and onboarding flows.",
        category: ["Frontend", "Backend"],
        url: null,
        repositoryUrl: null,
    },
];

export default Menu;
