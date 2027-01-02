"use client";

import { findProject, ProjectBackdrop } from "@/features/projects/shared";

import { ProjectSummary } from "./shared/project-summary";

type ProjectDetailsSectionProps = {
  slug: string;
};

export function ProjectDetailsSection({ slug }: ProjectDetailsSectionProps) {
  const project = findProject(slug);

  return (
    <article className="relative w-full">
      <ProjectBackdrop />
      {project ? (
        <ProjectSummary project={project} />
      ) : (
        <div className="w-full flex items-center justify-center min-h-[40rem]">
          <p className="text-body">Project not found.</p>
        </div>
      )}
    </article>
  );
}
