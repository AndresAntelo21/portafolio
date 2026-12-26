import type { HobbyItem } from "@/constants/hobbies";
import { HomeSectionCarousel } from "@/components/home/sections/shared/home-section-carousel";
import { HobbyCard } from "./hobby-card";

type SideProjectsCarouselProps = {
  items: HobbyItem[];
};

export const SideProjectsCarousel = ({ items }: SideProjectsCarouselProps) => (
  <HomeSectionCarousel
    items={items}
    ariaLabel="Frontend challenges carousel"
    getSlideAriaLabel={(hobby, index) =>
      `Go to side project ${index + 1}: ${hobby.title}`
    }
    renderSlide={(hobby) => (
      <HobbyCard
        {...hobby}
        coverSrc={hobby.homeCover?.src ?? hobby.coverSrc}
        coverAlt={hobby.homeCover?.alt ?? hobby.coverAlt}
        animated={false}
      />
    )}
  />
);
