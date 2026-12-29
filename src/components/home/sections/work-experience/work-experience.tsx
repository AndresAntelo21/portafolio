import { SectionCollage } from "../shared/section-collage";
import { useMatch } from "react-router-dom";
import { ExperienceCard } from "../projects/experience-card";
import { HomeSectionCarousel } from "../shared/home-section-carousel";

interface WorkExperienceProps {
  className?: string;
}

const EXPERIENCE_CARDS = [
  {
    imageSrc: "/work-experience/unison/unison-cover.webp",
    hoverImageSrc: "/work-experience/unison/unison-hover.webp",
    linkUrl: "/unison",
    companyName: "University of Sonora",
  },
  {
    imageSrc: "/work-experience/csipro/csipro-cover.webp",
    hoverImageSrc: "/work-experience/csipro/csipro-hover.webp",
    linkUrl: "/csipro",
    companyName: "CSI PRO",
  },
  {
    imageSrc: "/work-experience/telsoluciones/telsoluciones-cover.webp",
    hoverImageSrc: "/work-experience/telsoluciones/telsoluciones-hover.webp",
    linkUrl: "/telsoluciones",
    companyName: "TelSoluciones",
  },
  {
    imageSrc: "/work-experience/legrafica/legrafica-cover.webp",
    hoverImageSrc: "/work-experience/legrafica/legrafica-hover.webp",
    linkUrl: "/legrafica",
    companyName: "Legrafica",
  },
  {
    imageSrc: "/work-experience/vincco/vincco-cover.webp",
    hoverImageSrc: "/work-experience/vincco/vincco-hover.webp",
    linkUrl: "/vincco",
    companyName: "Vincco",
  },
  {
    imageSrc: "/work-experience/vado/vado-cover.webp",
    hoverImageSrc: "/work-experience/vado/vado-hover.webp",
    linkUrl: "/vado",
    companyName: "Vado",
  },
] as const;

export const WorkExperience: React.FC<WorkExperienceProps> = ({
  className,
}) => {
  const isStandalonePage = Boolean(useMatch("/work-experience"));
  const SectionHeading = isStandalonePage ? "h1" : "h2";

  return (
    <div
      className={`font-poppins flex flex-col gap-10 ${isStandalonePage ? "" : "pt-2"} text-2xl lg:text-center ${className}`}
    >
      <div className="flex flex-col gap-2">
        {isStandalonePage && <SectionCollage section="experience" />}
        <SectionHeading className="relative z-10 text-left text-3xl font-bold">
          WORK <span className="text-blue-primary">EXPERIENCE</span>
        </SectionHeading>
      </div>
      {!isStandalonePage && (
        <div className="min-w-0 lg:hidden">
          <HomeSectionCarousel
            items={EXPERIENCE_CARDS.map((card) => ({ ...card, id: card.linkUrl }))}
            ariaLabel="work experience"
            getSlideAriaLabel={(card) => `Go to ${card.companyName} experience`}
            renderSlide={(card) => <ExperienceCard {...card} animated={false} />}
          />
        </div>
      )}
      <div className={`grid w-full grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 ${isStandalonePage ? "" : "hidden lg:grid"}`}>
        {EXPERIENCE_CARDS.map((card, index) => (
          <ExperienceCard
            key={card.linkUrl}
            imageSrc={card.imageSrc}
            hoverImageSrc={card.hoverImageSrc}
            linkUrl={card.linkUrl}
            companyName={card.companyName}
            animationIndex={index}
          />
        ))}
      </div>
    </div>
  );
};
