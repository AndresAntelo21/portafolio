import type { HobbyItem } from "@/constants/hobbies";
import { HomeSectionCarousel } from "@/components/home/sections/shared/home-section-carousel";
import { HobbyCard } from "./hobby-card";
import { ViewAllCard } from "../shared/view-all-card";

type SideProjectsCarouselProps = {
  items: HobbyItem[];
};

export const SideProjectsCarousel = ({ items }: SideProjectsCarouselProps) => (
  <HomeSectionCarousel
    items={[
      ...items.slice(0, 5),
      ...(items.length > 5 ? [{ id: "view-all" as const }] : []),
    ]}
    ariaLabel="Frontend challenges carousel"
    getSlideAriaLabel={(hobby, index) =>
      "title" in hobby
        ? `Go to side project ${index + 1}: ${hobby.title}`
        : "View all challenges"
    }
    renderSlide={(hobby) =>
      "title" in hobby ? (
        <HobbyCard {...hobby} animated={false} />
      ) : (
        <ViewAllCard
          to="/hobbies"
          label="View all challenges"
          image="/section-heroes/challenges.webp"
        />
      )
    }
  />
);
