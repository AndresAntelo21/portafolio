// import { ContactButton } from "@/components/button/contact-button";

import { ContactButton } from "@/components/button/contact-button";
// import Aurora from "@/components/ui/Aurora/Aurora";
import TiltedCard from "@/components/ui/TiltedCard/TiltedCard";
import { Globe } from "lucide-react";
import { lazy, Suspense, useState } from "react";

const MinecraftSkinHeadTrack = lazy(() =>
  import("@/components/ui/MinecraftSkinHeadTrack/MinecraftSkinHeadTrack").then(
    (module) => ({ default: module.MinecraftSkinHeadTrack }),
  ),
);
const portrait = "/hero/me-background.webp";

export const Hero = () => {
  const [minecraftCard, setMinecraftCard] = useState(false);

  return (
    <>
      <div className="font-poppins flex w-full flex-col text-4xl font-bold lg:flex-row lg:text-5xl">
        <div className="lg:flex lg:flex-row lg:items-center">
          <div className="flex w-full flex-col items-start gap-4 pb-4">
            <h1 className="text-4xl font-bold lg:text-5xl">
              Hi! I'm <span className="text-blue-primary">Andrés Antelo</span>{" "}
              and I'm a{" "}
              <span className="text-blue-primary">Full Stack developer</span>.
            </h1>
            <p className="flex items-center gap-2 text-sm font-normal text-zinc-300 md:text-base">
              <Globe aria-hidden="true" className="size-4" />
              Spanish (Native) · English (B2)
            </p>
            <div className="hidden lg:block">
              <ContactButton className="items-start" />
            </div>
          </div>
          <div className="flex w-full flex-col items-center gap-4 lg:w-[50%]">
            <TiltedCard
              imageSrc={
                minecraftCard
                  ? "/minecraft-skin/background-skin.webp"
                  : (window.portfolioHeroes?.[portrait]?.src ?? portrait)
              }
              altText="Full Stack Developer"
              containerHeight="300px"
              containerWidth="300px"
              imageHeight="300px"
              imageWidth="300px"
              rotateAmplitude={12}
              scaleOnHover={1.05}
              showMobileWarning={false}
              showTooltip={true}
              displayOverlayContent={true}
              overlayContent={
                <button
                  type="button"
                  aria-pressed={minecraftCard}
                  onClick={(e) => {
                    e.stopPropagation();
                    setMinecraftCard((open) => !open);
                  }}
                  className="font-minecraft m-0 inline-flex h-auto min-h-0 cursor-pointer items-center border-0 bg-transparent p-0 text-[10px] [line-height:1] leading-none font-semibold whitespace-nowrap"
                >
                  Andres Antelo
                </button>
              }
              foregroundContent={
                minecraftCard ? (
                  <div className="relative h-full w-full overflow-hidden">
                    <div className="flex h-full w-full items-end justify-center overflow-hidden">
                      <div className="origin-bottom translate-y-48 scale-[0.9]">
                        <Suspense fallback={null}>
                          <MinecraftSkinHeadTrack
                            skin="/minecraft-skin/mine-andres.png"
                            width={320}
                            height={480}
                          />
                        </Suspense>
                      </div>
                    </div>
                  </div>
                ) : null
              }
            />
            <ContactButton className="lg:hidden" />
          </div>
        </div>
      </div>
    </>
  );
};
