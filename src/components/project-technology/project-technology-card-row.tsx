import Tooltip from "@/components/ui/tooltip/tooltip";
import {
  getProjectTechnologyStack,
  type ProjectTechnologyStackId,
} from "@/constants/project-technology-stacks";

type ProjectTechnologyCardRowProps = {
  stackId: ProjectTechnologyStackId;
};

const MAX_VISIBLE_TECHNOLOGIES = 5;

export function ProjectTechnologyCardRow({
  stackId,
}: ProjectTechnologyCardRowProps) {
  const technologies = getProjectTechnologyStack(stackId);
  const visibleTechnologies = technologies.slice(0, MAX_VISIBLE_TECHNOLOGIES);
  const hiddenTechnologies = technologies.slice(MAX_VISIBLE_TECHNOLOGIES);
  const hiddenTechnologyCount = hiddenTechnologies.length;

  return (
    <>
      {visibleTechnologies.map((technology) => {
        const Icon = technology.cardIcon;

        return (
          <li key={technology.title} className="flex items-center">
            <Tooltip content={technology.title}>
              <Icon aria-label={technology.title} />
            </Tooltip>
          </li>
        );
      })}
      {hiddenTechnologyCount > 0 ? (
        <li className="flex items-center">
          <Tooltip
            content={
              <div className="flex flex-col gap-1.5">
                <span className="font-medium text-white">
                  More technologies
                </span>
                <ul className="flex flex-col gap-1">
                  {hiddenTechnologies.map((technology) => {
                    const Icon = technology.cardIcon;

                    return (
                      <li
                        key={technology.title}
                        className="flex items-center gap-2"
                      >
                        <Icon aria-hidden="true" className="size-4 shrink-0" />
                        <span>{technology.title}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            }
          >
            <span
              aria-label={`${hiddenTechnologyCount} more technologies`}
              className="text-sm font-medium leading-none text-white/70"
            >
              +{hiddenTechnologyCount}
            </span>
          </Tooltip>
        </li>
      ) : null}
    </>
  );
}
