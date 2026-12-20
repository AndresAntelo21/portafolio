import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { HobbyItem } from "@/constants/hobbies";

type Slides = NonNullable<HobbyItem["gallery"]>;
const control =
  "grid size-10 shrink-0 place-items-center rounded-full bg-white/10 text-white hover:bg-challenge/25 hover:text-challenge-text focus-visible:outline-challenge cursor-pointer";

export function ScreenshotGallery({ slides }: { slides: Slides }) {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef<number | null>(null);
  const strip = useRef<HTMLDivElement>(null);
  const slide = slides[index];

  function select(next: number) {
    const i = (next + slides.length) % slides.length;
    setIndex(i);
  }

  function images(group: Slides[number]) {
    return group.map((item) => (
      <img
        key={item.src}
        src={item.src}
        alt={item.alt}
        draggable={false}
        className="h-full min-w-0 flex-1 object-cover object-top"
      />
    ));
  }

  function controls() {
    return (
      <div className="flex items-center justify-between gap-2 px-3 py-3 text-white">
        <button
          type="button"
          className={control}
          aria-label="Previous screenshot"
          onClick={() => select(index - 1)}
        >
          <ChevronLeft />
        </button>
        <div aria-live="polite" className="text-center text-xs sm:text-sm">
          <span className="mr-2 text-challenge-text tabular-nums">
            {index + 1} / {slides.length}
          </span>
        </div>
        <button
          type="button"
          className={control}
          aria-label="Next screenshot"
          onClick={() => select(index + 1)}
        >
          <ChevronRight />
        </button>
        {
          <button
            type="button"
            className={control}
            aria-label="Close gallery"
            onClick={() => dialog.current?.close()}
          >
            <X size={20} />
          </button>
        }
      </div>
    );
  }

  return (
    <section
      aria-label="Project screenshots"
      className="min-w-0 overflow-hidden rounded-2xl bg-zinc-950 ring-1 ring-white/10"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          select(index + (event.key === "ArrowLeft" ? -1 : 1));
        }
      }}
      onTouchStart={(event) => {
        start.current = event.touches[0].clientX;
      }}
      onTouchEnd={(event) => {
        if (
          start.current === null ||
          strip.current?.contains(event.target as Node)
        )
          return;
        const dx = event.changedTouches[0].clientX - start.current;
        if (Math.abs(dx) > 65) select(index + (dx < 0 ? 1 : -1));
        start.current = null;
      }}
    >
      <button
        type="button"
        className="group relative flex focus-visible:outline-challenge focus-visible:-outline-offset-2 aspect-[2/1] w-full cursor-zoom-in overflow-hidden"
        aria-label="Open screenshot gallery"
        onClick={() => dialog.current?.showModal()}
      >
        {images(slide)}
        <span className="absolute top-2 right-2 rounded-full bg-black/80 p-2 text-white group-hover:text-challenge-text">
          <Expand size={17} />
        </span>
      </button>
      <div className="flex items-center gap-1 px-1 py-2 sm:gap-3 sm:px-3">
        <button
          type="button"
          className={control}
          aria-label="Previous screenshot"
          onClick={() => select(index - 1)}
        >
          <ChevronLeft />
        </button>
        <div ref={strip} className="flex min-w-0 flex-1 gap-1 sm:gap-2">
          {slides.map((group, i) => (
            <button
              key={group[0].src}
              type="button"
              aria-label={group.map((item) => item.alt).join("; ")}
              aria-current={i === index}
              onClick={() => select(i)}
              className="flex aspect-[1.7] min-h-7 min-w-0 flex-1 cursor-pointer overflow-hidden rounded-md border-2 border-transparent opacity-65 hover:opacity-100 hover:border-challenge/60 focus-visible:outline-challenge aria-current:border-challenge aria-current:opacity-100"
            >
              {images(group)}
            </button>
          ))}
        </div>
        <button
          type="button"
          className={control}
          aria-label="Next screenshot"
          onClick={() => select(index + 1)}
        >
          <ChevronRight />
        </button>
      </div>
      <dialog
        ref={dialog}
        aria-label="Screenshot gallery"
        className="fixed inset-0 m-auto max-h-none w-[96vw] max-w-[1320px] rounded-xl bg-zinc-950 backdrop:bg-black/90"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        {controls()}
        <div
          key={index}
          className="flex max-h-[78dvh] items-start overflow-y-auto overscroll-contain [scrollbar-width:none]"
        >
          {slide.map((item) => (
            <img
              key={item.src}
              src={item.src}
              alt={item.alt}
              className="min-w-0 flex-1"
            />
          ))}
        </div>
      </dialog>
    </section>
  );
}
