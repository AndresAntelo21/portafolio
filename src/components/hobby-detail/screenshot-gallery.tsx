import { useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  MoveHorizontal,
  X,
} from "lucide-react";
import type { HobbyItem } from "@/constants/hobbies";

type Slides = NonNullable<HobbyItem["gallery"]>;
const control =
  "grid size-10 shrink-0 place-items-center rounded-full bg-white/10 text-white hover:bg-challenge/25 hover:text-challenge-text focus-visible:outline-challenge cursor-pointer";

export function ScreenshotGallery({ slides }: { slides: Slides }) {
  const [index, setIndex] = useState(0);
  const [split, setSplit] = useState(50);
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef<number | null>(null);
  const strip = useRef<HTMLDivElement>(null);
  const slide = slides[index];

  const requested = useRef(0);

  async function select(next: number) {
    const i = (next + slides.length) % slides.length;
    requested.current = i;
    if (slides[i].every((item) => item.darkSrc)) {
      // Keep the current pair visible until both themes are ready.
      await Promise.allSettled(
        slides[i].flatMap(({ src, darkSrc }) =>
          [src, darkSrc!].map((url) => {
            const image = new Image();
            image.src = url;
            return image.decode();
          }),
        ),
      );
      if (requested.current !== i) return;
    }
    setSplit(50);
    setIndex(i);
  }

  function images(group: Slides[number], full = false, position = split) {
    return group.map((item, column) => {
      const cut = Math.min(
        100,
        Math.max(0, position * group.length - column * 100),
      );
      return (
        <span
          key={item.src}
          className={
            full ? "relative min-w-0 flex-1" : "relative h-full min-w-0 flex-1"
          }
        >
          <img
            src={item.src}
            alt={item.alt}
            draggable={false}
            className={
              full ? "block w-full" : "h-full w-full object-cover object-top"
            }
          />
          {item.darkSrc && (
            <img
              src={item.darkSrc}
              alt=""
              draggable={false}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top"
              style={{ clipPath: "inset(0 0 0 " + cut + "%)" }}
            />
          )}
        </span>
      );
    });
  }

  function comparison() {
    if (!slide.every((item) => item.darkSrc)) return null;
    return (
      <>
        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-md"
          style={{ left: split + "%" }}
        >
          <MoveHorizontal className="bg-challenge absolute top-1/2 left-1/2 size-9 -translate-1/2 rounded-full border-2 border-white p-1.5 text-white shadow-lg" />
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={split}
          aria-label="Compare light and dark themes"
          aria-valuetext={split + "% light, " + (100 - split) + "% dark"}
          onChange={(event) => setSplit(event.target.valueAsNumber)}
          onKeyDown={(event) => event.stopPropagation()}
          onTouchStart={(event) => event.stopPropagation()}
          onTouchEnd={(event) => event.stopPropagation()}
          className="absolute inset-x-0 top-1/2 h-12 w-full -translate-y-1/2 cursor-ew-resize touch-pan-y opacity-0"
        />
      </>
    );
  }

  function controls() {
    return (
      <div className="flex items-center justify-between gap-2 px-3 py-3 text-white">
        <button
          type="button"
          className={control}
          aria-label="Previous screenshot"
          onClick={() => select(requested.current - 1)}
        >
          <ChevronLeft />
        </button>
        <div aria-live="polite" className="text-center text-xs sm:text-sm">
          <span className="text-challenge-text mr-2 tabular-nums">
            {index + 1} / {slides.length}
          </span>
        </div>
        <button
          type="button"
          className={control}
          aria-label="Next screenshot"
          onClick={() => select(requested.current + 1)}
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
          select(requested.current + (event.key === "ArrowLeft" ? -1 : 1));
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
        if (Math.abs(dx) > 65) select(requested.current + (dx < 0 ? 1 : -1));
        start.current = null;
      }}
    >
      <div className="has-[input:focus-visible]:ring-challenge relative overflow-hidden has-[input:focus-visible]:ring-2 has-[input:focus-visible]:ring-inset">
        <button
          type="button"
          className="group focus-visible:outline-challenge relative flex aspect-[2/1] w-full cursor-zoom-in overflow-hidden focus-visible:-outline-offset-2"
          aria-label="Open screenshot gallery"
          onClick={() => dialog.current?.showModal()}
        >
          {images(slide)}
          <span className="group-hover:text-challenge-text absolute top-2 right-2 z-10 rounded-full bg-black/80 p-2 text-white">
            <Expand size={17} />
          </span>
        </button>
        {comparison()}
      </div>
      <div className="flex items-center gap-1 px-1 py-2 sm:gap-3 sm:px-3">
        <button
          type="button"
          className={control}
          aria-label="Previous screenshot"
          onClick={() => select(requested.current - 1)}
        >
          <ChevronLeft />
        </button>
        <div
          ref={strip}
          className="flex min-w-0 flex-1 justify-center gap-1 sm:gap-2"
        >
          {slides.map((group, i) => (
            <button
              key={group[0].src}
              type="button"
              aria-label={group.map((item) => item.alt).join("; ")}
              aria-current={i === index}
              onClick={() => select(i)}
              className="hover:border-challenge/60 focus-visible:outline-challenge aria-current:border-challenge flex aspect-[1.7] min-h-7 min-w-0 basis-[calc((100%-1rem)/5)] cursor-pointer overflow-hidden rounded-md border-2 border-transparent opacity-65 hover:opacity-100 aria-current:opacity-100 sm:basis-[calc((100%-2rem)/5)]"
            >
              {images(group, false, 50)}
            </button>
          ))}
        </div>
        <button
          type="button"
          className={control}
          aria-label="Next screenshot"
          onClick={() => select(requested.current + 1)}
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
          <div className="has-[input:focus-visible]:ring-challenge relative flex w-full items-start overflow-hidden has-[input:focus-visible]:ring-2 has-[input:focus-visible]:ring-inset">
            {images(slide, true)}
            {comparison()}
          </div>
        </div>
      </dialog>
    </section>
  );
}
