"use client";
import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode;
  /** width classes for each slide, e.g. "basis-1/2 lg:basis-1/5" */
  slide: string;
  gap?: string;
  autoplay?: number;
  dots?: boolean;
  arrows?: boolean;
  arrowClass?: string;
  className?: string;
};

// Scroll-snap carousel: arrows/dots page by the visible width, like the source's Fancyapps carousel.
export function Carousel({ children, slide, gap = "gap-5", autoplay, dots = true, arrows = true, arrowClass, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);

  const measure = useCallback(() => {
    const el = ref.current;
    if (!el?.clientWidth) return;
    setPages(Math.max(1, Math.round(el.scrollWidth / el.clientWidth)));
    setPage(Math.round(el.scrollLeft / el.clientWidth));
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const go = useCallback((p: number) => {
    const el = ref.current;
    if (!el?.clientWidth) return;
    const n = Math.max(1, Math.round(el.scrollWidth / el.clientWidth));
    const next = (p + n) % n;
    el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (!autoplay) return;
    const t = setInterval(() => go(page + 1), autoplay);
    return () => clearInterval(t);
  }, [autoplay, go, page]);

  const arrow = "absolute top-1/2 z-10 grid size-[30px] -translate-y-1/2 place-items-center bg-black/25 text-white transition hover:bg-black/50 lg:size-10";
  return (
    <div className={cn("relative", className)}>
      <div ref={ref} onScroll={measure} className={cn("no-scrollbar flex snap-x snap-mandatory overflow-x-auto", gap)}>
        {Children.map(children, (c) => (
          <div className={cn("shrink-0 snap-start", slide)}>{c}</div>
        ))}
      </div>
      {arrows && pages > 1 && (
        <>
          <button aria-label="Trước" onClick={() => go(page - 1)} className={cn(arrow, "left-2.5", arrowClass)}>
            <ChevronLeft className="size-5" />
          </button>
          <button aria-label="Sau" onClick={() => go(page + 1)} className={cn(arrow, "right-2.5", arrowClass)}>
            <ChevronRight className="size-5" />
          </button>
        </>
      )}
      {dots && pages > 1 && (
        <div className="mt-4 flex justify-center gap-1.5">
          {Array.from({ length: pages }, (_, i) => (
            <button
              key={i}
              aria-label={`Trang ${i + 1}`}
              onClick={() => go(i)}
              className={cn("size-2 rounded-full bg-black/20", i === page && "bg-black/50")}
            />
          ))}
        </div>
      )}
    </div>
  );
}
