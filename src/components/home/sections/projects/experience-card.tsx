import { useState } from "react";
import { motion } from "motion/react";

interface ExperienceCardProps {
  imageSrc: string;
  hoverImageSrc: string;
  linkUrl?: string;
  isUnderConstruction?: boolean;
  constructionMessage?: string;
  animationIndex?: number;
  companyName?: string;
  animated?: boolean;
}

const getCardMotion = (animationIndex: number) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: {
    duration: 0.45,
    delay: animationIndex * 0.06,
    ease: "easeOut" as const,
  },
});

export const ExperienceCard: React.FC<ExperienceCardProps> = ({
  imageSrc,
  hoverImageSrc,
  linkUrl,
  isUnderConstruction = false,
  constructionMessage = "Portfolio under construction",
  animationIndex = 0,
  companyName,
  animated = true,
}) => {
  const [preview, setPreview] = useState<"idle" | "loading" | "ready">("idle");
  const handleRedirect = () => {
    if (linkUrl && !isUnderConstruction) {
      window.location.href = linkUrl;
    }
  };

  return (
    <motion.div {...(animated ? getCardMotion(animationIndex) : {})}>
      <div
        role={linkUrl && !isUnderConstruction ? "link" : undefined}
        tabIndex={linkUrl && !isUnderConstruction ? 0 : undefined}
        onKeyDown={linkUrl && !isUnderConstruction ? (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); handleRedirect(); } } : undefined}
        aria-label={linkUrl && !isUnderConstruction ? `View work experience at ${companyName ?? "company"}` : "Portfolio under construction"}
        className={`${animated ? "transform transition-transform duration-300 hover:scale-105" : ""} ${linkUrl && !isUnderConstruction ? 'cursor-pointer' : 'cursor-not-allowed'}`}
        onPointerEnter={(event) => {
          if (animated && event.pointerType !== "touch" && !isUnderConstruction && preview === "idle") {
            setPreview("loading");
          }
        }}
        onClick={handleRedirect}
      >
        <div className="size-40 rounded-2xl overflow-hidden w-full shadow-lg relative group">
          <img
            loading="lazy"
            decoding="async"
            onLoad={(event) => { event.currentTarget.dataset.loaded = "true"; }}
            src={imageSrc}
            alt="Experience Image"
            className="image-placeholder h-full w-full object-cover"
          />
          {animated && preview !== "idle" && (
            <img
              src={hoverImageSrc}
              alt=""
              onLoad={() => setPreview("ready")}
              onError={() => setPreview("idle")}
              className={`pointer-events-none absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-300 ${preview === "ready" ? "group-hover:opacity-100" : ""}`}
            />
          )}
          {isUnderConstruction && (
            <div className="absolute bottom-3 right-3 z-10">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-lg">
                <svg
                  className="w-4 h-4 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span className="text-xs font-semibold text-white uppercase tracking-wide drop-shadow-md">
                  {constructionMessage}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
