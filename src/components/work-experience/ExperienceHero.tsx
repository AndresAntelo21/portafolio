import type { CSSProperties, ReactNode } from "react";

export type ExperienceHeroProps = {
  backgroundImage: string;
  /** Brand mark above the title — rendered alone, no pill or caption. */
  badgeIcon?: ReactNode;
  titleLine1: string;
  titleLine2: string;
  description: ReactNode;
  /**
   * Brand accent for this experience (second title line). Also exposed as
   * `var(--experience-hero-accent)` — use class `experience-hero-accent` on spans inside `description`.
   */
  accentColor: string;
  /** CSS `background-position` for the hero image (e.g. `center 28%` to show the frame higher). */
  backgroundPosition?: string;
};

/** Image + dim layer fade out toward the bottom (mask alpha). */
const IMAGE_FADE_MASK =
  "linear-gradient(to bottom, #000 0%, #000e 32%, #0008 60%, #0002 82%, transparent 100%)";

export function ExperienceHero({
  backgroundImage,
  badgeIcon,
  titleLine1,
  titleLine2,
  description,
  accentColor,
  backgroundPosition = "center center",
}: ExperienceHeroProps) {
  const sectionStyle = {
    width: "100vw",
    marginLeft: "calc(50% - 50vw)",
    marginRight: "calc(50% - 50vw)",
    "--experience-hero-accent": accentColor,
  } as CSSProperties;

  return (
    <section className="font-poppins relative isolate" style={sectionStyle}>
      <div
        className="relative flex min-h-[clamp(18rem,40svh,23rem)] w-full flex-col items-center justify-center overflow-hidden px-4 py-6 text-center md:min-h-[clamp(11rem,min(25vw,43svh),28rem)]"
      >
        <div
          className="absolute inset-0 w-full [mask-size:100%_80%] md:[mask-size:100%_100%]"
          style={{
            WebkitMaskImage: IMAGE_FADE_MASK,
            maskImage: IMAGE_FADE_MASK,
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
          }}
          aria-hidden
        >
          <div
            className="absolute inset-0 w-full bg-cover bg-no-repeat"
            style={{
              backgroundImage: `url(${backgroundImage})`,
              backgroundPosition,
            }}
          />
          <div className="absolute inset-0 bg-black/45" />
        </div>

        <div className="relative z-10 flex w-full flex-col items-center gap-4 md:gap-5">
          {badgeIcon}

          <h1 className="flex max-w-2xl flex-col gap-1 text-3xl leading-[1.1] font-bold tracking-tight text-balance md:text-4xl lg:text-5xl">
            <span className="text-white [text-shadow:0_2px_24px_rgba(0,0,0,0.45)]">
              {titleLine1}
            </span>
            <span
              className="[text-shadow:0_2px_20px_rgba(0,0,0,0.35)]"
              style={{ color: accentColor }}
            >
              {titleLine2}
            </span>
          </h1>

          <p className="w-full max-w-4xl text-xs leading-relaxed text-pretty text-white/88 sm:text-sm md:text-base">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
