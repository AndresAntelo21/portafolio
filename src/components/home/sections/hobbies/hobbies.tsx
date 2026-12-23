import { SectionCollage } from "../shared/section-collage";
import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { SectionPagination } from "@/components/ui/section-pagination";
import { HOBBY_ITEMS } from "@/constants/hobbies";
import { usePaginatedPageSize } from "@/hooks/use-paginated-page-size";
import { SideProjectsCarousel } from "./hobbies-carousel";
import { HobbyCard } from "./hobby-card";

export const SideProjects = () => {
  const location = useLocation();
  const isStandalonePage = location.pathname === "/hobbies";
  const SectionHeading = isStandalonePage ? "h1" : "h2";
  const paginatedPageSize = usePaginatedPageSize();
  const [page, setPage] = useState(1);
  const cardsTopRef = useRef<HTMLDivElement>(null);

  const pageSize = paginatedPageSize;

  const totalPages = Math.max(1, Math.ceil(HOBBY_ITEMS.length / pageSize));

  const visibleSideProjects = useMemo(() => {
    const start = (page - 1) * pageSize;
    return HOBBY_ITEMS.slice(start, start + pageSize);
  }, [page, pageSize]);

  useEffect(() => {
    if (!isStandalonePage) return;
    setPage((currentPage) => Math.min(currentPage, totalPages));
  }, [isStandalonePage, totalPages]);

  const scrollToCardsFromPagination = () => {
    requestAnimationFrame(() => {
      cardsTopRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  };

  const handlePageChange = (nextPage: number) => {
    setPage(nextPage);
    scrollToCardsFromPagination();
  };

  return (
    <div className={`font-poppins relative z-10 flex flex-col gap-5 pb-10 lg:gap-8 ${isStandalonePage ? "" : "pt-10"}`}>
      <div className="flex flex-col gap-2">
        {isStandalonePage && <SectionCollage section="challenges" />}
        <SectionHeading className="relative z-10 text-left text-3xl font-bold">
          FRONTEND <span className="text-blue-primary">CHALLENGES</span>
        </SectionHeading>
      </div>

      <div
        ref={cardsTopRef}
        className="scroll-mt-[calc(5rem+env(safe-area-inset-top,0px))] lg:scroll-mt-[calc(6rem+env(safe-area-inset-top,0px))]"
      >
        {isStandalonePage || HOBBY_ITEMS.length === 1 ? (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-6">
            {visibleSideProjects.map((hobby, index) => (
              <HobbyCard key={hobby.id} {...hobby} animationIndex={index} />
            ))}
          </div>
        ) : (
          <SideProjectsCarousel items={HOBBY_ITEMS} />
        )}
      </div>

      {isStandalonePage && totalPages > 1 && (
        <SectionPagination
          page={page}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          ariaLabel="Frontend challenges pagination"
        />
      )}
    </div>
  );
};
