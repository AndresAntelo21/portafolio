import { motion } from "motion/react";
import ProjectCard from "@/components/home/sections/projects/projects-card";
import { HobbyLevelBadge } from "@/components/home/sections/hobbies/hobby-level-badge";
import { HobbyTechnologyCardRow } from "@/components/hobby-technology/hobby-technology-card-row";
import { challengeStyle, type HobbyItem } from "@/constants/hobbies";

type HobbyCardProps = HobbyItem & {
  animationIndex?: number;
  animated?: boolean;
};

export const HobbyCard = ({
  id,
  title,
  category,
  accentColor,
  cardDescription,
  coverSrc,
  coverAlt,
  homeCover,
  technologyStackId,
  level,
  animationIndex = 0,
  animated = true,
}: HobbyCardProps) => {
  const cardBody = (
    <ProjectCard
      to={`/hobbies/${id}`}
      previewAriaLabel={`View frontend challenge ${title}`}
      fullCover={id === "browser-extensions-manager-ui" && coverSrc !== homeCover?.src}
      previewImageClassName={coverSrc === homeCover?.src ? "object-top" : undefined}
      coverSrc={coverSrc}
      coverAlt={coverAlt}
      category={category}
      categoryClassName="font-semibold text-challenge-text"
      level={<HobbyLevelBadge level={level} />}
      title={
        <span
          title={title}
          className="font-poppins block truncate text-xl font-bold"
        >
          {title}
        </span>
      }
      description={cardDescription}
      technologies={<HobbyTechnologyCardRow stackId={technologyStackId} />}
      technologiesAriaLabel="Technologies used in this frontend challenge"
      previewFocusRingClassName="focus-visible:ring-challenge"
      className="h-full [&_header]:max-w-full"
    />
  );

  if (!animated) {
    return (
      <div style={challengeStyle(accentColor)} className="h-full w-full">
        {cardBody}
      </div>
    );
  }

  return (
    <motion.div
      style={challengeStyle(accentColor)}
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
