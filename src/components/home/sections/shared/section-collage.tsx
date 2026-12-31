type SectionCollageProps = {
  section: "experience" | "projects" | "certificates" | "challenges";
};

export function SectionCollage({ section }: SectionCollageProps) {
  const isChallenges = section === "challenges";
  const path = `/section-heroes/${isChallenges ? "challenges-v3" : section}.webp`;
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative -mt-4 w-screen ${isChallenges ? "mb-2" : "-mb-24 md:-mb-14"}`}
      style={{ marginLeft: "calc(50% - 50vw)" }}
    >
      <img
        {...(window.portfolioHeroes?.[path] ?? { src: path })}
        alt=""
        onLoad={(event) => {
          event.currentTarget.dataset.loaded = "true";
        }}
        fetchPriority="high"
        className={
          isChallenges
            ? "image-placeholder h-auto w-full"
            : "image-placeholder h-[clamp(18rem,40svh,23rem)] w-full object-cover object-center [mask-size:100%_80%] md:h-[clamp(11rem,min(25vw,43svh),28rem)] md:[mask-size:100%_100%]"
        }
        style={{
          maskImage: isChallenges
            ? undefined
            : "linear-gradient(to bottom, #000 0%, #000e 32%, #0008 60%, #0002 82%, transparent 100%)",
          maskRepeat: "no-repeat",
        }}
      />
    </div>
  );
}
