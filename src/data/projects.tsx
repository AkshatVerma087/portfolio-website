import { ReactNode } from "react";
import { RiJavascriptFill, RiNodejsFill, RiReactjsFill } from "react-icons/ri";
import {
  SiExpress,
  SiJquery,
  SiJsonwebtokens,
  SiMongodb,
  SiMysql,
  SiPhp,
  SiSocketdotio,
  SiTailwindcss,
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
  php: {
    title: "PHP",
    bg: "black",
    fg: "white",
    icon: <SiPhp />,
  },
  mysql: {
    title: "MySQL",
    bg: "black",
    fg: "white",
    icon: <SiMysql />,
  },
  jquery: {
    title: "jQuery",
    bg: "black",
    fg: "white",
    icon: <SiJquery />,
  },
};

const projects: Project[] = [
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
          Includes issue lifecycle tracking, comments, upvotes, and media upload
          workflows with realtime status updates.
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
  {
    id: "task-flow",
    category: "Productivity",
    title: "Task Flow - Task Manager",
    src: "/assets/akshat/projects/task-flow.png",
    screenshots: ["task-flow.png"],
    skills: {
      frontend: [TECH.js, TECH.jquery],
      backend: [TECH.php, TECH.mysql],
    },
    github: "https://github.com/AkshatVerma087/Task-flow",
    live: "https://github.com/AkshatVerma087/Task-flow",
    repoSource:
      "GitHub repository structure + language breakdown",
    repoOverview:
      "Task Flow is a PHP-based task manager with authentication, CRUD operations, analytics, calendar views, and import/export support.",
    repoHighlights: [
      "Task CRUD with status updates and deadline handling",
      "Calendar and analytics pages for task visibility",
      "Auth flow with login/register/logout",
      "SQL schema plus import/export utilities",
    ],
    repoStack: [
      "Backend/App: PHP",
      "Database: MySQL (database.sql)",
      "Frontend: HTML, CSS, jQuery/AJAX interactions",
      "GitHub languages: PHP, HTML",
    ],
    content: (
      <div className="space-y-3 text-sm text-zinc-700 dark:text-zinc-300">
        <p>
          Task management app supporting categorization, deadlines, and
          priorities with AJAX-powered CRUD flows.
        </p>
        <p>
          Built to keep interactions snappy without full page reloads.
        </p>
      </div>
    ),
  },
  {
    id: "markdown-previewer",
    category: "Frontend Utility",
    title: "Markdown Previewer",
    src: "/assets/akshat/projects/markdown-previewer.png",
    screenshots: ["markdown-previewer.png"],
    skills: {
      frontend: [TECH.react, TECH.js],
      backend: [],
    },
    github: "https://github.com/AkshatVerma087/markdown-previewer",
    live: "https://github.com/AkshatVerma087/markdown-previewer",
    repoSource:
      "GitHub README + repository language breakdown",
    repoOverview:
      "Markdown Previewer is a real-time markdown editor/preview app built for freeCodeCamp Front End Development Libraries requirements.",
    repoHighlights: [
      "Live markdown rendering while typing",
      "GitHub Flavored Markdown support",
      "Preloaded example markdown and responsive dual-pane UI",
      "No build step required for local run (open index.html)",
    ],
    repoStack: [
      "UI: React 18 via CDN + Babel",
      "Parser: Marked.js",
      "Styling/Icons: CSS3, Font Awesome",
      "GitHub languages: CSS, JavaScript, HTML",
    ],
    content: (
      <div className="space-y-3 text-sm text-zinc-700 dark:text-zinc-300">
        <p>
          Real-time markdown editor with instant preview and a clean writing
          surface for formatting-focused workflows.
        </p>
      </div>
    ),
  },
];

export default projects;
