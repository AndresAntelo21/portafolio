import { motion } from "motion/react";
import ProjectCard from "@/components/home/sections/projects/projects-card";
import { HobbyLevelBadge } from "@/components/home/sections/hobbies/hobby-level-badge";
import { HobbyTechnologyCardRow } from "@/components/hobby-technology/hobby-technology-card-row";
import type { HobbyItem } from "@/constants/hobbies";

type HobbyCardProps = HobbyItem & {
  animationIndex?: number;
  animated?: boolean;
};

export const HobbyCard = ({
  id,
  title,
  category,
  cardDescription,
  coverSrc,
  coverAlt,
  technologyStackId,
  level,
  animationIndex = 0,
  animated = true,
}: HobbyCardProps) => {
  const cardBody = (
    <ProjectCard
      to={`/hobbies/${id}`}
      previewAriaLabel={`View frontend challenge ${title}`}
      fullCover={id === "browser-extensions-manager-ui"}
      coverSrc={coverSrc}
      coverAlt={coverAlt}
      category={category}
      categoryClassName="font-semibold text-blue-primary"
      level={<HobbyLevelBadge level={level} />}
      title={<span className="font-poppins text-xl font-bold">{title}</span>}
      description={cardDescription}
      technologies={<HobbyTechnologyCardRow stackId={technologyStackId} />}
      technologiesAriaLabel="Technologies used in this frontend challenge"
      previewFocusRingClassName="focus-visible:ring-blue-primary"
      className="h-full"
    />
  );

  if (!animated) {
    return <div className="h-full w-full">{cardBody}</div>;
  }

  return (
    <motion.div
      className="h-full w-full"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.45,
        delay: animationIndex * 0.06,
        ease: "easeOut",
      }}
    >
      {cardBody}
    </motion.div>
  );
};
