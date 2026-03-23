const config = {
  title: "Akshat Verma | Full Stack Developer",
  headline: "Full Stack Developer",
  description: {
    long: "Akshat Verma is a Full Stack Developer skilled in C++, Java, Python, and JavaScript, with experience in React, Next.js, Node.js, Express, and Django. Strong in DSA and problem-solving, focused on building scalable and efficient applications.",
    short:
      "Portfolio of Akshat Verma, a full stack developer focused on scalable and efficient products.",
  },
  keywords: [
    "Akshat Verma",
    "portfolio",
    "full-stack developer",
    "software engineer",
    "web development",
    "react",
    "next.js",
    "node.js",
    "express",
    "django",
    "mongodb",
    "mysql",
    "data structures and algorithms",
    "React",
    "Next.js",
  ],
  author: "Akshat Verma",
  email: "akshatvermagms@gmail.com",
  site: "https://akshatverma.dev",
  resumeUrl: "https://drive.google.com/file/d/1IH3OQF7mk0kiFUMqRN0kXhQZIE1bOSCu/view?usp=sharing",
  bio: "Full Stack Developer skilled in C++, Java, Python, and JavaScript, with experience in React, Next.js, Node.js, Express, and Django. Strong in DSA and problem-solving, with a focus on building scalable and efficient applications.",
  about: {
    summary:
      "I build reliable full-stack products with clean architecture and practical problem solving. I enjoy turning complex workflows into usable interfaces and scalable backend systems.",
    skills: [
      "C++",
      "Java",
      "Python",
      "JavaScript",
      "C",
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "Django",
      "HTML",
      "CSS",
      "Tailwind CSS",
      "jQuery",
      "MongoDB",
      "MySQL",
      "SQL Server",
      "Git",
      "GitHub",
      "VS Code",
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
      period: "Aug 2023 - Present",
      details: ["CGPA: 8.04"],
    },
    {
      institute: "Greenway Public School",
      location: "Roorkee, Uttarakhand",
      degree: "Intermediate",
      period: "Mar 2022 - May 2023",
      details: ["PCM", "Percentage: 85"],
    },
    {
      institute: "Greenway Public School",
      location: "Roorkee, Uttarakhand",
      degree: "Matriculation",
      period: "Mar 2020 - May 2021",
      details: ["Percentage: 83"],
    },
  ],

  leetcode: {
    username: "akshat_verma087",
  },

  // for github stars button
  githubUsername: "",
  githubRepo: "",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  social: {
    twitter: "",
    linkedin: "https://linkedin.com/in/akshat-verma-8a61b529a/",
    instagram: "",
    facebook: "",
    github: "https://github.com/AkshatVerma087",
  },
};
export { config };
