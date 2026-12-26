import { ReactNode } from "react";
import { RiJavascriptFill, RiNodejsFill, RiReactjsFill, RiNextjsFill } from "react-icons/ri";
import {
  SiDocker,
  SiExpress,
  SiGithubactions,
  SiJest,
  SiJsonwebtokens,
  SiLangchain,
  SiMongodb,
  SiPostgresql,
  SiPrisma,
  SiRedis,
  SiSocketdotio,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: ReactNode;
  repoOverview?: string;
  repoHighlights?: string[];
  repoStack?: string[];
  repoSource?: string;
  github?: string;
  live: string;
};

const TECH = {
  react: {
    title: "React",
    bg: "black",
    fg: "white",
    icon: <RiReactjsFill />,
  },
  tailwind: {
    title: "Tailwind CSS",
    bg: "black",
    fg: "white",
    icon: <SiTailwindcss />,
  },
  js: {
    title: "JavaScript",
    bg: "black",
    fg: "white",
    icon: <RiJavascriptFill />,
  },
  node: {
    title: "Node.js",
    bg: "black",
    fg: "white",
    icon: <RiNodejsFill />,
  },
  express: {
    title: "Express",
    bg: "black",
    fg: "white",
    icon: <SiExpress />,
  },
  mongodb: {
    title: "MongoDB",
    bg: "black",
    fg: "white",
    icon: <SiMongodb />,
  },
  jwt: {
    title: "JWT",
    bg: "black",
    fg: "white",
    icon: <SiJsonwebtokens />,
  },
  socket: {
    title: "Socket.IO",
    bg: "black",
    fg: "white",
    icon: <SiSocketdotio />,
  },
  ts: { title: "TypeScript", bg: "black", fg: "white", icon: <SiTypescript /> },
  nextjs: { title: "Next.js", bg: "black", fg: "white", icon: <RiNextjsFill /> },
  postgres: { title: "PostgreSQL", bg: "black", fg: "white", icon: <SiPostgresql /> },
  redis: { title: "Redis", bg: "black", fg: "white", icon: <SiRedis /> },
  docker: { title: "Docker", bg: "black", fg: "white", icon: <SiDocker /> },
  langgraph: { title: "LangGraph", bg: "black", fg: "white", icon: <SiLangchain /> },
  prisma: { title: "Prisma", bg: "black", fg: "white", icon: <SiPrisma /> },
  actions: { title: "GitHub Actions", bg: "black", fg: "white", icon: <SiGithubactions /> },
  jest: { title: "Jest", bg: "black", fg: "white", icon: <SiJest /> },
};

const projects: Project[] = [
  {
    id: "multi-tenant-saas",
    category: "Backend",
    title: "Multi-Tenant SaaS Backend",
    src: "/assets/akshat/projects/multi-tenant-saas.png",
    screenshots: ["multi-tenant-saas.png"],
    skills: {
      frontend: [],
      backend: [TECH.node, TECH.postgres, TECH.redis, TECH.jwt, TECH.docker, TECH.actions, TECH.jest],
    },
    github: "https://github.com/AkshatVerma087/multi-tenant-saas-backend",
    live: "https://github.com/AkshatVerma087/multi-tenant-saas-backend",
    repoSource: "Project README and resume (Aug–Oct 2026)",
    repoOverview:
      "A multi-tenant SaaS backend where every request is scoped to a tenant taken from a verified JWT, with plan-based rate limits, tamper-proof audit logs and integration tests in CI.",
    repoHighlights: [
      "Tenant isolation across 9 REST endpoints with 4-tier RBAC; isolation tests return 404 for another tenant's records",
      "Redis rate limiting keyed on tenant, by plan: 100 / 500 / 2,000 requests per 15 min, 0 failures at 100 concurrent users",
      "B-Tree indexes on tenant foreign keys cut the core tenant query from 14.92 ms to 0.11 ms (135x)",
      "Append-only audit logs enforced with PostgreSQL REVOKE permissions",
      "Jest + Supertest suites against PostgreSQL 16 and Redis 7 containers gate every merge in GitHub Actions",
    ],
    repoStack: [
      "Runtime: Node.js, Express",
      "Data: PostgreSQL 16, Redis 7",
      "Auth: JWT, RBAC",
      "DevOps/Testing: Docker, GitHub Actions, Jest, Supertest",
    ],
    content: (
      <div className="space-y-3 text-sm text-zinc-700 dark:text-zinc-300">
        <p>
          The project I&apos;m proudest of: a backend that keeps each
          tenant&apos;s data strictly separate without trusting anything the
          client sends.
        </p>
        <p>
          Every SQL query is scoped to the tenant ID from a verified JWT, rate
          limits follow each tenant&apos;s subscription plan, and audit logs
          can&apos;t be edited after the fact.
        </p>
      </div>
    ),
  },
  {
    id: "ai-investment-research-agent",
    category: "AI Agents",
    title: "AI Investment Research Agent",
    src: "/assets/akshat/projects/ai-research-agent.png",
    screenshots: ["ai-research-agent.png"],
    skills: {
      frontend: [TECH.nextjs, TECH.tailwind],
      backend: [TECH.node, TECH.langgraph, TECH.postgres, TECH.prisma, TECH.redis, TECH.docker],
    },
    github: "https://github.com/AkshatVerma087/Ai-investment-research-tracker",
    live: "https://github.com/AkshatVerma087/Ai-investment-research-tracker",
    repoSource: "Project README and resume (Jun–Jul 2026)",
    repoOverview:
      "An AI research agent that pulls market, news and SEC filing data in parallel and turns it into a reproducible Invest / Pass report, served through a Next.js dashboard.",
    repoHighlights: [
      "8-node LangGraph pipeline fetches Tavily, FMP and SEC EDGAR in parallel, cutting ingestion from 8.8 s to 391 ms (22x)",
      "Weighted score computed in code across 6 fixed categories at temperature 0, removing a 4.0 → 3.6 drift on identical input",
      "Each stage cached in Upstash Redis with data-specific TTLs (2 h to 7 days); 20 research requests per user per day",
      "Next.js dashboard with report history, Express + Prisma API with 9 endpoints, Google sign-in and refresh-token auth",
      "Shipped as 3 deployed services",
    ],
    repoStack: [
      "Agent: LangGraph (Node.js)",
      "Frontend: Next.js, Tailwind CSS",
      "API/Data: Express, Prisma, PostgreSQL, Upstash Redis",
      "Infra: Docker",
    ],
    content: (
      <div className="space-y-3 text-sm text-zinc-700 dark:text-zinc-300">
        <p>
          Ask about a company and the agent gathers live data from three
          sources at once, cleans it, and scores it the same way every time.
        </p>
        <p>
          The main lesson: keep the maths in code and let the model explain it,
          so identical input always gives an identical decision.
        </p>
      </div>
    ),
  },

  {
    id: "civicfix",
    category: "Civic Tech",
    title: "CivicFix - Civic Issue Reporting Platform",
    src: "/assets/akshat/projects/civicfix.png",
    screenshots: ["civicfix.png"],
    skills: {
      frontend: [TECH.react, TECH.tailwind, TECH.js],
      backend: [TECH.node, TECH.express, TECH.mongodb, TECH.jwt, TECH.socket],
    },
    github: "https://github.com/AkshatVerma087/CivicFix",
    live: "https://github.com/AkshatVerma087/CivicFix",
    repoSource:
      "GitHub README + repository language breakdown",
    repoOverview:
      "CivicSense is a full-stack civic issue reporting and management platform with citizen, authority, and admin roles, plus realtime notifications via Socket.IO.",
    repoHighlights: [
      "Role-based workflows for citizens, authorities, and admins",
      "Issue lifecycle from report to resolution confirmation",
      "Interactive map and analytics dashboard with leaderboard",
      "Realtime notifications and updates using Socket.IO",
    ],
    repoStack: [
      "Frontend: React 19, Vite 7, React Router, Recharts, Leaflet",
      "Backend: Node.js, Express.js, Socket.IO",
      "Data/Auth/Storage: MongoDB Atlas, JWT, Cloudinary",
      "GitHub languages: JavaScript, CSS, HTML",
    ],
    content: (
      <div className="space-y-3 text-sm text-zinc-700 dark:text-zinc-300">
        <p>
          Full-stack civic issue reporting platform with role-based access for
          Citizens, Authorities, and Admins.
        </p>
        <p>
          33 REST APIs on Render with a React client on Vercel. Issues are
          found by radius using MongoDB 2dsphere queries and status changes
          reach each user live through Socket.IO rooms. Load tested with
          Artillery: 800 requests from 200 virtual users, 0 failures.
        </p>
      </div>
    ),
  },
  {
    id: "ecoleaf-learning",
    category: "EdTech",
    title: "Ecoleaf Learning - Gamified Education Platform",
    src: "/assets/akshat/projects/ecoleaf.png",
    screenshots: ["ecoleaf.png"],
    skills: {
      frontend: [TECH.react, TECH.js],
      backend: [TECH.node, TECH.express, TECH.mongodb],
    },
    github: "https://github.com/AkshatVerma087/Ecoleaf-learning",
    live: "https://github.com/AkshatVerma087/Ecoleaf-learning",
    repoSource:
      "GitHub docs (API_ENDPOINTS.md) + repository language breakdown",
    repoOverview:
      "Ecoleaf Learning is a gamified EdTech platform with authenticated student flows, admin tooling, and a broad API surface for courses, lessons, quizzes, tasks, and carbon tracking.",
    repoHighlights: [
      "Auth endpoints for student and admin login/registration",
      "Course, lesson, and quiz modules with progress tracking",
      "Daily tasks and proof uploads for engagement loops",
      "Carbon tracker and admin analytics endpoints",
    ],
    repoStack: [
      "Frontend: React + Vite + Tailwind setup",
      "Backend: Node.js + Express API routes",
      "Data/Auth: MongoDB + JWT middleware",
      "GitHub languages: JavaScript, TypeScript",
    ],
    content: (
      <div className="space-y-3 text-sm text-zinc-700 dark:text-zinc-300">
        <p>
          Gamified learning experience with quizzes, daily challenges, points,
          badges, and level progression.
        </p>
        <p>
          Includes role-based access control and student progress tracking.
        </p>
      </div>
    ),
  },
];

export default projects;
