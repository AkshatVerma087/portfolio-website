"use client";
import Image from "next/image";
import React from "react";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalTrigger,
} from "../ui/animated-modal";
import { FloatingDock } from "../ui/floating-dock";
import Link from "next/link";

import SmoothScroll from "../smooth-scroll";
import projects, { Project } from "../../data/projects";
import { SectionHeader } from "./section-header";

import SectionWrapper from "../ui/section-wrapper";

const ProjectsSection = () => {
  return (
    <SectionWrapper id="projects" className="max-w-7xl mx-auto md:h-[130vh]">
      <SectionHeader id='projects' title="Projects" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <Modall key={project.src} project={project} />
        ))}
      </div>
    </SectionWrapper>
  );
};
const Modall = ({ project }: { project: Project }) => {
  return (
    <div className="flex items-center justify-center w-full">
      <Modal>
        <ModalTrigger className="bg-transparent flex justify-center group/modal-btn w-full">
          <div
            className="relative w-full max-w-[420px] h-auto rounded-lg overflow-hidden"
            style={{ aspectRatio: "3/2" }}
          >
            <Image
              className="absolute w-full h-full top-0 left-0 hover:scale-[1.05] transition-all"
              src={project.src}
              alt={project.title}
              width={300}
              height={300}
            />
            <div className="absolute w-full h-1/2 bottom-0 left-0 bg-gradient-to-t from-black via-black/85 to-transparent pointer-events-none">
              <div className="flex flex-col h-full items-start justify-end p-6">
                <div className="text-lg text-left">{project.title}</div>
                <div className="text-xs bg-white text-black rounded-lg w-fit px-2">
                  {project.category}
                </div>
              </div>
            </div>
          </div>
        </ModalTrigger>
        <ModalBody className="md:max-w-4xl md:max-h-[80%] overflow-auto">
          <SmoothScroll isInsideModal={true}>
            <ModalContent>
              <ProjectContents project={project} />
            </ModalContent>
          </SmoothScroll>
        </ModalBody>
      </Modal>
    </div>
  );
};
export default ProjectsSection;

const ProjectContents = ({ project }: { project: Project }) => {
  return (
    <>
      <h4 className="text-lg md:text-2xl text-neutral-600 dark:text-neutral-100 font-bold text-center mb-8">
        {project.title}
      </h4>
      <div className="flex flex-col md:flex-row md:justify-evenly max-w-screen overflow-hidden md:overflow-visible">
        <div className="flex flex-row md:flex-col-reverse justify-center items-center gap-2 text-3xl mb-8">
          <p className="text-sm mt-1 text-neutral-600 dark:text-neutral-500">
            Frontend
          </p>
          {project.skills.frontend?.length > 0 && (
            <FloatingDock items={project.skills.frontend} />
          )}
        </div>
        {project.skills.backend?.length > 0 && (
          <div className="flex flex-row md:flex-col-reverse justify-center items-center gap-2 text-3xl mb-8">
            <p className="text-sm mt-1 text-neutral-600 dark:text-neutral-500">
              Backend
            </p>
            <FloatingDock items={project.skills.backend} />
          </div>
        )}
      </div>

      {project.content}

      <div className="mt-4 px-4 py-4 bg-gray-100 dark:bg-neutral-900 rounded-md flex justify-end gap-4">
        <button className="px-2 py-1 bg-gray-200 text-black dark:bg-black dark:border-black dark:text-white border border-gray-300 rounded-md text-sm w-28">
          Cancel
        </button>
        <Link href={project.live} target="_blank">
          <button className="bg-black text-white dark:bg-white dark:text-black text-sm px-2 py-1 rounded-md border border-black w-28">
            Visit
          </button>
        </Link>
      </div>

      {(project.repoOverview || project.repoHighlights?.length || project.repoStack?.length) && (
        <div className="mt-5 rounded-xl border border-zinc-200/70 bg-zinc-50/70 p-4 md:p-5 dark:border-zinc-800 dark:bg-zinc-900/40">
          <h5 className="text-sm font-semibold tracking-wide text-zinc-900 dark:text-zinc-100">
            Repository Snapshot
          </h5>

          {project.repoOverview && (
            <p className="mt-3 text-sm leading-6 text-zinc-700 dark:text-zinc-300">
              {project.repoOverview}
            </p>
          )}

          {(project.repoHighlights ?? []).length > 0 && (
            <div className="mt-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                Key Features (from repo docs)
              </p>
              <ul className="mt-2 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
                {(project.repoHighlights ?? []).map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-zinc-500 dark:bg-zinc-300" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {(project.repoStack ?? []).length > 0 && (
            <div className="mt-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                Tech Stack (from GitHub)
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {(project.repoStack ?? []).map((stackItem) => (
                  <span
                    key={stackItem}
                    className="rounded-full border border-zinc-300/80 bg-white px-3 py-1 text-xs text-zinc-700 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300"
                  >
                    {stackItem}
                  </span>
                ))}
              </div>
            </div>
          )}

          {project.repoSource && (
            <p className="mt-4 text-[11px] text-zinc-500 dark:text-zinc-400">
              Source: {project.repoSource}
            </p>
          )}
        </div>
      )}
    </>
  );
};
