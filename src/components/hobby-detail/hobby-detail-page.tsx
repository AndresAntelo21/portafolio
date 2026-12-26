import { ScreenshotGallery } from "./screenshot-gallery";
import { ChallengeIcon } from "@/components/home/sections/hobbies/challenge-icon";
import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { HobbyCard } from "@/components/home/sections/hobbies/hobby-card";
import { HobbyLevelBadge } from "@/components/home/sections/hobbies/hobby-level-badge";
import { ProjectDetailLayout } from "@/components/project-detail/project-detail-layout";
import { ProjectDetailSection } from "@/components/project-detail/project-detail-section";
import { ProjectImageCarousel } from "@/components/project-detail/project-image-carousel";
import {
  getHobbyDetailTechnologies,
  getHobbyTechnologyStack,
} from "@/constants/hobby-technology-stacks";
import { challengeStyle, getHobbyById, HOBBY_ITEMS } from "@/constants/hobbies";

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

  const technologies = getHobbyDetailTechnologies(hobby.technologyStackId);
  const stack = new Set(technologies.map(({ title }) => title));
  const related = HOBBY_ITEMS.filter((item) => item.id !== hobby.id)
    .map((item) => ({
      item,
      score:
        getHobbyTechnologyStack(item.technologyStackId).filter(({ title }) =>
          stack.has(title),
        ).length +
        Number(item.level === hobby.level) +
        (item.gallery?.[0]?.[0]?.darkSrc && hobby.gallery?.[0]?.[0]?.darkSrc
          ? 3
          : 0),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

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
              <h1 className="font-poppins flex items-center gap-3 text-3xl font-bold text-white md:text-4xl">
                <ChallengeIcon id={hobby.id} />
                <span className="min-w-0">{hobby.title}</span>
              </h1>
              <HobbyLevelBadge level={hobby.level} />
            </div>
            <p className="font-poppins text-challenge-text text-sm tracking-[0.24em] uppercase">
              {hobby.category}
            </p>
          </header>
        }
        technologies={technologies}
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
      <section
        className="mt-2 border-t border-white/10 pt-8 pb-8"
        aria-labelledby="related-challenges"
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h2
            id="related-challenges"
            className="font-poppins text-challenge-text text-sm font-semibold tracking-[0.24em] uppercase"
          >
            Related challenges
          </h2>
          <Link
            to="/hobbies"
            className="text-sm text-white/70 hover:text-white"
          >
            View all challenges
          </Link>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {related.map(({ item }) => (
            <HobbyCard key={item.id} {...item} animated={false} />
          ))}
        </div>
      </section>
    </div>
  );
};
