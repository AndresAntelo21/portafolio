// import { ContactButton } from "@/components/button/contact-button";

import { ContactButton } from "@/components/button/contact-button";
// import Aurora from "@/components/ui/Aurora/Aurora";
import TiltedCard from "@/components/ui/TiltedCard/TiltedCard";
import { Globe } from "lucide-react";
import { lazy, Suspense, useEffect, useRef, useState } from "react";

const MinecraftSkinHeadTrack = lazy(() =>
  import("@/components/ui/MinecraftSkinHeadTrack/MinecraftSkinHeadTrack").then(
    (module) => ({ default: module.MinecraftSkinHeadTrack }),
  ),
);
const portrait = "/hero/me-background.webp";

function HonorMeter({ pixelArt }: { pixelArt: boolean }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [honor, setHonor] = useState(78);

  useEffect(() => {
    const audio = audioRef.current;
    return () => audio?.pause();
  }, []);

  function increaseHonor() {
    setHonor((current) => Math.min(current + 7, 92));

    const audio = audioRef.current;
    if (audio) {
      audio.currentTime = 0;
      void audio.play().catch(() => {});
    }
  }

  return (
    <div className="pointer-events-none absolute inset-x-8 bottom-1 z-10 h-11">
      {pixelArt ? (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-1/2 h-3 -translate-y-1/2 border-2 border-[#211719] shadow-[2px_2px_0_#211719]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(to right, transparent 0 calc(8.333% - 2px), #211719 calc(8.333% - 2px) 8.333%), linear-gradient(to bottom, #fff7 2px, transparent 2px calc(100% - 2px), #331a2580 calc(100% - 2px)), linear-gradient(to right, #aa282c, #e46f6c 48%, #fff8ed)",
          }}
        />
      ) : (
        <>
          <div
            aria-hidden="true"
            className="bg-size-[100%_100%] absolute -inset-x-3 top-1/2 h-6 -translate-y-1/2 bg-[url('/hero/honor/ink.svg')]"
          />
          {/* The PNG includes an indicator near its right edge. Show only the track. */}
          <div className="pointer-events-none absolute inset-x-0 top-1/2 aspect-[508/12] -translate-y-1/2 overflow-hidden">
            <img
              src="/hero/honor/bar.png"
              alt=""
              className="absolute -top-[283.33%] -left-[9.06%] w-[126.18%] max-w-none brightness-125 saturate-150"
            />
          </div>
        </>
      )}
      <button
        type="button"
        aria-label="Increase honor and play sound"
        onClick={increaseHonor}
        style={{ left: `${honor}%` }}
        className={`pointer-events-auto absolute top-0 grid size-11 -translate-x-1/2 cursor-pointer touch-manipulation place-items-center border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-white active:scale-90 motion-safe:transition-[left,scale] motion-safe:duration-300 ${pixelArt ? "" : "rounded-full"}`}
      >
        <img
          src={
            pixelArt ? "/hero/honor/cowboy-pixel.webp" : "/hero/honor/button.png"
          }
          alt=""
          draggable={false}
          className={pixelArt ? "size-8" : "size-7 rounded-full object-cover"}
        />
      </button>
      <span className="sr-only" role="status">
        Honor level: {honor}
      </span>
      <audio ref={audioRef} src="/hero/honor/chime.mp3" preload="auto" />
    </div>
  );
}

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
              rotateAmplitude={0}
              scaleOnHover={1}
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
                  className="font-minecraft relative m-0 inline-flex h-auto min-h-0 cursor-pointer items-center border-0 bg-transparent p-0 text-[10px] [line-height:1] leading-none font-semibold whitespace-nowrap after:absolute after:-inset-x-4 after:-inset-y-5 after:content-[''] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  Andres Antelo
                </button>
              }
              foregroundContent={
                <>
                  {minecraftCard && (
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
                  )}
                  <HonorMeter pixelArt={minecraftCard} />
                </>
              }
            />
            <ContactButton className="lg:hidden" />
          </div>
        </div>
      </div>
    </>
  );
};
