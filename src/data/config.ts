const config = {
  title: "Akshat Verma | Backend & Full Stack Engineer",
  headline: "Backend & Full Stack Engineer",
  description: {
    long: "Akshat Verma is a final-year B.Tech CSE student (2027) and backend-focused full stack engineer. He has shipped production code at ReflectWise Labs and builds with Node.js, TypeScript, PostgreSQL, Redis, Docker, Next.js and LangGraph, backed by 600+ LeetCode problems.",
    short:
      "Portfolio of Akshat Verma, a backend and full stack engineer building scalable APIs and AI-powered products.",
  },
  keywords: [
    "Akshat Verma",
    "portfolio",
    "full-stack developer",
    "software engineer",
    "web development",
    "backend engineer",
    "typescript",
    "postgresql",
    "redis",
    "langgraph",
    "react",
    "next.js",
    "node.js",
    "express",
    "mongodb",
    "mysql",
    "data structures and algorithms",
    "React",
    "Next.js",
  ],
  author: "Akshat Verma",
  email: "akshatvermagms@gmail.com",
  site: "https://akshatverma.dev",
  resumeUrl: "/assets/akshat/resume/akshat-verma-resume.pdf",
  bio: "Final-year B.Tech CSE student (2027) with production backend experience in Node.js, TypeScript, PostgreSQL, Redis, Docker and CI, plus AI agents with LangGraph. 600+ LeetCode problems solved, available to join immediately.",
  about: {
    summary:
      "I build reliable backends and the products on top of them: multi-tenant APIs with strict isolation, Redis-backed rate limiting and caching, and AI agent pipelines that give reproducible results. Most recently I spent six months as a full stack Software Engineer Intern at ReflectWise Labs, shipping features to 250+ active users.",
    skills: [
      "JavaScript",
      "TypeScript",
      "Java",
      "C++",
      "SQL",
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT",
      "Zod",
      "Prisma",
      "Socket.IO",
      "LangGraph",
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
      "Docker",
      "GitHub Actions",
      "AWS",
      "Jest",
      "Git",
    ],
  },
  certifications: [
    {
      title: "Java NEO Certification",
      file: "/assets/akshat/certifications/java-neo.pdf",
    },
    {
      title: "CodeQuest Certification",
      file: "/assets/akshat/certifications/codequest.pdf",
    },
    {
      title: "Cloud Computing Certification",
      file: "/assets/akshat/certifications/cloud-computing.pdf",
    },
    {
      title: "C++ NEO Certification",
      file: "/assets/akshat/certifications/cpp-neo.pdf",
    },
  ],

  education: [
    {
      institute: "Lovely Professional University",
      location: "Phagwara, Punjab",
      degree: "Bachelor of Technology - Computer Science and Engineering",
      period: "Aug 2023 - May 2027",
      details: ["CGPA: 8.07"],
    },
    {
      institute: "Greenway Public School",
      location: "Roorkee, Uttarakhand",
      degree: "Intermediate",
      period: "Mar 2022 - May 2023",
      details: ["PCM", "Percentage: 84"],
    },
    {
      institute: "Greenway Public School",
      location: "Roorkee, Uttarakhand",
      degree: "Matriculation",
      period: "Mar 2020 - May 2021",
      details: ["Percentage: 86"],
    },
  ],

  leetcode: {
    username: "akshat_verma087",
  },

  codechef: {
    username: "akshat_verma08",
    rating: 1572,
  },

  github: {
    username: "AkshatVerma087",
  },

  // for github stars button
  githubUsername: "",
  githubRepo: "",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  social: {
    twitter: "",
    linkedin: "https://www.linkedin.com/in/akshat-verma087",
    instagram: "",
    facebook: "",
    github: "https://github.com/AkshatVerma087",
  },
};
export { config };
