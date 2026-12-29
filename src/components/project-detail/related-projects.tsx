import { Link } from "react-router-dom";
import ProjectCard from "@/components/home/sections/projects/projects-card";
import { RelatedProjectTitle } from "@/components/project-detail/related-project-title";
import { RelatedProjectTechnologyRow } from "@/components/project-detail/related-project-technology-row";
import { getRelatedProjects } from "@/constants/related-projects";
import { cn } from "@/lib/utils";

type RelatedProjectsProps = {
  projectId: string;
  limit?: number;
  className?: string;
  accentClassName?: string;
};

export function RelatedProjects({
  projectId,
  limit = 3,
  className,
  accentClassName = "text-csipro",
}: RelatedProjectsProps) {
  const relatedProjects = getRelatedProjects(projectId, limit);

  if (relatedProjects.length === 0) {
    return null;
  }

  return (
    <section
      className={cn("mt-2 border-t border-white/10 pt-8 pb-8", className)}
      aria-labelledby="related-projects"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h2
          id="related-projects"
          className={cn(
            "font-poppins text-sm font-semibold tracking-[0.24em] uppercase",
            accentClassName,
          )}
        >
          Related projects
        </h2>
        <Link
          to="/projects"
          className="font-poppins text-sm text-white/70 transition-colors duration-300 hover:text-white"
        >
          View all projects
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {relatedProjects.map((project) => (
          <ProjectCard
            key={project.id}
            to={project.to}
            coverSrc={project.coverSrc}
            coverAlt={project.coverAlt}
            category={project.category}
            categoryClassName={project.categoryClassName}
            previewFocusRingClassName={project.previewFocusRingClassName}
            previewAriaLabel={`View project ${project.name}`}
            title={<RelatedProjectTitle projectId={project.id} />}
            description={
              <span className="line-clamp-2">{project.description}</span>
            }
            technologies={
              <RelatedProjectTechnologyRow
                stackId={project.technologyStackId}
              />
            }
            technologiesAriaLabel={`Technologies used in ${project.name}`}
            className="h-full [&_header]:max-w-full"
          />
        ))}
      </div>
    </section>
  );
}
