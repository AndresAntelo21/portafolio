import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

const MOBILE_SLIDE_BASIS = "basis-[80%] md:basis-[calc(50%-0.5rem)]";
const SCROLL_DURATION = 25;

const desktopNavClassName =
  "top-1/2 z-20 hidden size-10 -translate-y-1/2 rounded-full border-white/15 bg-zinc-950/90 text-white shadow-lg shadow-black/40 backdrop-blur-sm hover:bg-zinc-900 hover:text-white disabled:pointer-events-none disabled:opacity-30 lg:inline-flex";

function subscribeLgViewport(onStoreChange: () => void) {
  const mq = window.matchMedia("(min-width: 1024px)");
  mq.addEventListener("change", onStoreChange);
  return () => mq.removeEventListener("change", onStoreChange);
}

function getLgViewportSnapshot() {
  return window.matchMedia("(min-width: 1024px)").matches;
}

function getLgViewportServerSnapshot() {
  return false;
}

function useIsLgViewport() {
  return useSyncExternalStore(
    subscribeLgViewport,
    getLgViewportSnapshot,
    getLgViewportServerSnapshot,
  );
}

export type HomeSectionCarouselProps<TItem extends { id: string }> = {
  items: TItem[];
  ariaLabel: string;
  getSlideAriaLabel: (item: TItem, index: number) => string;
  renderSlide: (item: TItem) => ReactNode;
};

export function HomeSectionCarousel<TItem extends { id: string }>({
  items,
  ariaLabel,
  getSlideAriaLabel,
  renderSlide,
}: HomeSectionCarouselProps<TItem>) {
  const isLg = useIsLgViewport();
  const [api, setApi] = useState<CarouselApi>();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [snapCount, setSnapCount] = useState(items.length);

  const onSelect = useCallback((carouselApi: CarouselApi | undefined) => {
    if (!carouselApi) return;
    setSelectedIndex(carouselApi.selectedScrollSnap());
    setSnapCount(carouselApi.scrollSnapList().length);
  }, []);

  const carouselOpts = useMemo(
    () => ({
      align: "center" as const,
      breakpoints: {
        "(min-width: 768px)": { align: "start" as const },
        "(min-width: 1024px)": { slidesToScroll: 3 },
        "(prefers-reduced-motion: reduce)": { duration: 0 },
      },
      loop: false,
      containScroll: "trimSnaps" as const,
      dragFree: false,
      duration: SCROLL_DURATION,
      slidesToScroll: 1,
    }),
    [],
  );

  useEffect(() => {
    if (!api) return;

    onSelect(api);
    api.on("select", onSelect);
    api.on("reInit", onSelect);

    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api, onSelect]);

  useEffect(() => {
    if (!api) return;
    const root = api.rootNode();
    const onScroll = () => root.classList.add("carousel-scrolling");
    const onSettle = () => root.classList.remove("carousel-scrolling");
    api.on("scroll", onScroll);
    api.on("settle", onSettle);
    return () => {
      api.off("scroll", onScroll);
      api.off("settle", onSettle);
      onSettle();
    };
  }, [api]);

  useEffect(() => {
    if (!api) return;

    const root = api.rootNode();
    const slides = Array.from(
      root.querySelectorAll<HTMLElement>(
        '[role="group"][aria-roledescription="slide"]',
      ),
    );

    if (slides.length === 0) return;

    let frame = 0;
    const syncSlideHeights = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        slides.forEach((slide) => {
          slide.style.height = "";
        });

        const maxHeight = Math.max(
          ...slides.map((slide) => slide.getBoundingClientRect().height),
        );

        slides.forEach((slide) => {
          slide.style.height = `${maxHeight}px`;
        });
      });
    };

    const observers = slides.map((slide) => {
      const observer = new ResizeObserver(syncSlideHeights);
      observer.observe(slide);
      return observer;
    });

    syncSlideHeights();
    window.addEventListener("resize", syncSlideHeights);

    return () => {
      cancelAnimationFrame(frame);
      observers.forEach((observer) => observer.disconnect());
      window.removeEventListener("resize", syncSlideHeights);
      slides.forEach((slide) => {
        slide.style.height = "";
      });
    };
  }, [api, items.length]);

  if (items.length === 0) {
    return null;
  }

  return (
    <Carousel
      setApi={setApi}
      opts={carouselOpts}
      viewportClassName="box-border px-4 py-2 md:px-0"
      className="w-full"
      aria-label={ariaLabel}
    >
      <div className="flex flex-col gap-6">
        <div className="relative">
          <div
            className={cn(
              "min-w-0",
              !isLg && "-mx-4 w-[calc(100%+2rem)] md:mx-0 md:w-full",
            )}
          >
            <CarouselContent
              className="items-stretch will-change-transform gap-4 !-ml-0"
            >
              {items.map((item) => (
                <CarouselItem
                  key={item.id}
                  className={
                    isLg
                      ? "basis-[calc((100%-2rem)/3)] !pl-0 [&>*]:h-full"
                      : cn(MOBILE_SLIDE_BASIS, "!pl-0 [&>*]:h-full")
                  }
                >
                  {renderSlide(item)}
                </CarouselItem>
              ))}
            </CarouselContent>
          </div>

          <CarouselPrevious
            variant="outline"
            size="icon"
            aria-label={`Previous ${ariaLabel}`}
            className={cn(desktopNavClassName, "!left-3")}
          >
            <ChevronLeft className="size-5" />
          </CarouselPrevious>

          <CarouselNext
            variant="outline"
            size="icon"
            aria-label={`Next ${ariaLabel}`}
            className={cn(desktopNavClassName, "!right-3")}
          >
            <ChevronRight className="size-5" />
          </CarouselNext>
        </div>

        {snapCount > 1 ? (
          <div
            className="flex items-center justify-center gap-2 lg:hidden"
            role="tablist"
            aria-label={`${ariaLabel} slides`}
          >
            {items.slice(0, snapCount).map((item, index) => {
              const isActive = index === selectedIndex;

              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-label={getSlideAriaLabel(item, index)}
                  aria-selected={isActive}
                  className={cn(
                    "relative h-2 rounded-full transition-all duration-300 after:absolute after:-inset-x-2 after:-inset-y-4 after:content-['']",
                    isActive
                      ? "bg-blue-primary w-6"
                      : "w-2 bg-white/30 hover:bg-white/50",
                  )}
                  onClick={() => api?.scrollTo(index)}
                />
              );
            })}
          </div>
        ) : null}
      </div>
    </Carousel>
  );
}
