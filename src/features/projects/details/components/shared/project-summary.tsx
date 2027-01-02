import { CheckIcon } from "@phosphor-icons/react";

import { ButtonLink } from "@/components/ui/button-link";
import { AllProjectsLink, getProjectStatus, type Project } from "@/features/projects/shared";

import { ProjectGallery } from "./project-gallery";

type ProjectSummaryProps = {
  project: Project;
};

export function ProjectSummary({ project }: ProjectSummaryProps) {
  const status = getProjectStatus(project);
  const facts = [
    { label: "Type", value: project.type },
    { label: "Role", value: project.role },
    { label: "Date", value: project.createdAt },
    { label: "Status", value: status.label },
  ];

  return (
    <div className="relative mx-auto flex w-full max-w-[960px] flex-col gap-12 pt-24 pb-32">
      <AllProjectsLink className="min-h-11 w-fit text-quiet hover:text-ink" />

      <header className="-mt-4 flex flex-wrap items-end justify-between gap-6">
        <div>
          <h1 className="text-lilac text-[clamp(40px,5vw,64px)] leading-[1.05] tracking-[-0.035em]">{project.name}</h1>
          <p className="mt-4 max-w-[620px] text-[18px] text-body text-pretty">{project.description}</p>
        </div>
        {status.isLive && project.link && (
          <ButtonLink href={project.link} target="_blank" rel="noopener">
            Open the site
          </ButtonLink>
        )}
      </header>

      <ProjectGallery name={project.name} images={project.images} />

      <dl className="grid grid-cols-2 gap-y-6 border-y border-line py-6 nav:grid-cols-4">
        {facts.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-[14px] text-quiet">{label}</dt>
            <dd className="mt-1 font-medium text-soft">{value}</dd>
          </div>
        ))}
      </dl>

      {project.features.length > 0 && (
        <section>
          <h2 className="text-[26px] tracking-[-0.025em]">What it does</h2>
          <ul className="mt-6 grid gap-x-10 gap-y-4 nav:grid-cols-2">
            {project.features.map((feature) => (
              <li key={feature} className="flex gap-3 text-[16px] text-body">
                <CheckIcon weight="bold" className="mt-1 size-4 text-brand-400" />
                {feature}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <h2 className="text-[26px] tracking-[-0.025em]">Built with</h2>
        <ul className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <li
              key={technology}
              className="flex h-9 items-center rounded-full bg-white/6 px-3.5 text-[14px] text-soft ring-1 ring-white/8 ring-inset"
            >
              {technology}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
