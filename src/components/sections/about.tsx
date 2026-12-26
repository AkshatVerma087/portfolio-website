import { config } from "@/data/config";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import {
  SiCplusplus,
  SiCss3,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJquery,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiPostgresql,
  SiRedis,
  SiDocker,
  SiGithubactions,
  SiJest,
  SiZod,
  SiPrisma,
  SiSocketdotio,
  SiLangchain,
  SiJsonwebtokens,
} from "react-icons/si";
import { FaJava, FaAws, FaDatabase, FaServer } from "react-icons/fa6";
import { VscCode } from "react-icons/vsc";
import type { IconType } from "react-icons";

const techIconMap: Record<string, IconType> = {
  "C++": SiCplusplus,
  Java: FaJava,
  Python: SiPython,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  "React.js": SiReact,
  "Next.js": SiNextdotjs,
  "Node.js": SiNodedotjs,
  "Express.js": SiExpress,
  SQL: FaDatabase,
  "REST APIs": FaServer,
  JWT: SiJsonwebtokens,
  Zod: SiZod,
  Prisma: SiPrisma,
  "Socket.IO": SiSocketdotio,
  LangGraph: SiLangchain,
  PostgreSQL: SiPostgresql,
  Redis: SiRedis,
  Docker: SiDocker,
  "GitHub Actions": SiGithubactions,
  AWS: FaAws,
  Jest: SiJest,
  HTML: SiHtml5,
  CSS: SiCss3,
  "Tailwind CSS": SiTailwindcss,
  jQuery: SiJquery,
  MongoDB: SiMongodb,
  MySQL: SiMysql,
  Git: SiGit,
  GitHub: SiGithub,
  "VS Code": VscCode,
};

const AboutSection = () => {
  return (
    <SectionWrapper id="about" className="min-h-[90vh] max-w-7xl mx-auto px-4">
      <SectionHeader
        id="about"
        title="About"
        desc="Final-year B.Tech CSE at LPU, building backends and AI products."
      />
      <Card className="bg-white/70 dark:bg-black/70 backdrop-blur-sm border-muted">
        <CardHeader>
          <CardTitle className="text-3xl">{config.author}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-base md:text-lg text-zinc-700 dark:text-zinc-200 leading-relaxed">
            {config.about.summary}
          </p>
          <p className="text-sm md:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
            {config.bio}
          </p>
          <div className="flex flex-wrap gap-3">
            {config.about.skills.map((skill) => {
              const Icon = techIconMap[skill];
              if (!Icon) return null;

              return (
                <div
                  key={skill}
                  className="inline-flex w-fit rounded-xl border border-zinc-300 dark:border-zinc-700 px-3 py-2 bg-white/70 dark:bg-zinc-900/60 items-center gap-2"
                >
                  <Icon className="text-lg text-zinc-800 dark:text-zinc-100" />
                  <span className="text-xs md:text-sm text-zinc-800 dark:text-zinc-200">
                    {skill}
                  </span>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </SectionWrapper>
  );
};

export default AboutSection;
