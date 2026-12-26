import { ScreenshotGallery } from "./screenshot-gallery";
import { useEffect } from "react";
import { Navigate, useParams } from "react-router-dom";
import { HobbyLevelBadge } from "@/components/home/sections/hobbies/hobby-level-badge";
import { ProjectDetailLayout } from "@/components/project-detail/project-detail-layout";
import { ProjectDetailSection } from "@/components/project-detail/project-detail-section";
import { ProjectImageCarousel } from "@/components/project-detail/project-image-carousel";
import { getHobbyDetailTechnologies } from "@/constants/hobby-technology-stacks";
import { challengeStyle, getHobbyById } from "@/constants/hobbies";

const HOBBY_ACCENT = {
  accentTextClassName: "text-challenge-text",
  sidebarClassName:
    "border-challenge/30 bg-zinc-950/90 ring-1 ring-white/[0.04]",
  chipClassName: "border-challenge/30 bg-challenge/10",
  linkClassName:
    "border-challenge/35 bg-challenge/10 hover:border-challenge hover:bg-challenge/20 focus-visible:ring-challenge",
} as const;

export const HobbyDetailPage = () => {
  const { hobbyId } = useParams();
  const hobby = getHobbyById(hobbyId);

  useEffect(() => {
    if (!hobby) return;

    document.title = `${hobby.title} | Andrés Antelo Portfolio`;
  }, [hobby]);

  if (!hobby) {
    return <Navigate to="/hobbies" replace />;
  }

  return (
    <div style={challengeStyle(hobby.accentColor)}>
      <ProjectDetailLayout
        carousel={
          hobby.gallery?.length ? (
            <ScreenshotGallery key={hobby.id} slides={hobby.gallery} />
          ) : (
            <ProjectImageCarousel
              slides={[{ src: hobby.coverSrc, alt: hobby.coverAlt }]}
            />
          )
        }
        header={
          <header className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="flex min-w-0 flex-col gap-3">
              <h1 className="font-poppins text-3xl font-bold text-white md:text-4xl">
                {hobby.title}
              </h1>
              <HobbyLevelBadge level={hobby.level} />
            </div>
            <p className="font-poppins text-challenge-text text-sm tracking-[0.24em] uppercase">
              {hobby.category}
            </p>
          </header>
        }
        technologies={getHobbyDetailTechnologies(hobby.technologyStackId)}
        period={hobby.period}
        links={hobby.links ?? []}
        {...HOBBY_ACCENT}
      >
        <ProjectDetailSection
          title="Project Description"
          accentClassName={HOBBY_ACCENT.accentTextClassName}
        >
          {typeof hobby.detailDescription === "string" ? (
            <p>{hobby.detailDescription}</p>
          ) : (
            hobby.detailDescription
          )}
        </ProjectDetailSection>

        <ProjectDetailSection
          title="Highlights"
          accentClassName={HOBBY_ACCENT.accentTextClassName}
        >
          <ul className="marker:text-challenge ml-5 list-disc space-y-3">
            {hobby.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </ProjectDetailSection>
      </ProjectDetailLayout>
    </div>
  );
};
