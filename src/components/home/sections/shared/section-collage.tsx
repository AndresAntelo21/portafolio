type SectionCollageProps = {
  section: "experience" | "projects" | "certificates" | "challenges";
};

export function SectionCollage({ section }: SectionCollageProps) {
  const path = `/section-heroes/${section}.webp`;
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative -mt-4 -mb-10 w-screen md:-mb-14"
      style={{ marginLeft: "calc(50% - 50vw)" }}
    >
      <img
        {...(window.portfolioHeroes?.[path] ?? { src: path })}
        alt=""
        onLoad={(event) => { event.currentTarget.dataset.loaded = "true"; }}
        fetchPriority="high"
        className="image-placeholder h-[clamp(11rem,min(25vw,43svh),28rem)] w-full object-cover object-center"
        style={{
          maskImage:
            "linear-gradient(to bottom, #000 0%, #000e 32%, #0008 60%, #0002 82%, transparent 100%)",
        }}
      />
    </div>
  );
}
