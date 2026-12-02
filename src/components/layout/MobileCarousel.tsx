import { Children, ReactNode, useCallback, useEffect, useRef, useState } from "react";
import { FiPause } from "react-icons/fi";

import { useIsMobile } from "../../hooks/useIsMobile";

interface Props {
  children: ReactNode;
  // Kompyuterdagi oddiy joylashuv (masalan, "flex flex-wrap gap-7")
  desktopClassName: string;
  // Telefonda bitta kartaning kengligi
  itemWidth?: string;
  // Kartalar o'zi almashinib tursinmi
  autoPlay?: boolean;
  // Har bir karta necha ms ko'rinib turadi
  interval?: number;
  // Foydalanuvchi bosgandan/surgandan keyin necha ms to'xtab turadi
  pauseAfterInteraction?: number;
}

/**
 * Telefonda kartalarni yonma-yon suriladigan karusel qiladi:
 *  - kartalar o'zi aylanib turadi;
 *  - foydalanuvchi bossa yoki sursa — 1 daqiqa to'xtaydi, keyin yana davom etadi;
 *  - pastda nuqtalar (faol nuqta to'lib boradi).
 * Kompyuterda esa oddiy joylashuvni saqlaydi.
 */
const MobileCarousel = ({
  children,
  desktopClassName,
  itemWidth = "82%",
  autoPlay = true,
  interval = 4000,
  pauseAfterInteraction = 60_000,
}: Props) => {
  const isMobile = useIsMobile();
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(0);
  const resumeTimer = useRef<ReturnType<typeof setTimeout>>();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const items = Children.toArray(children);
  const count = items.length;

  const touchStart = useRef<{ x: number; y: number; decided: boolean } | null>(null);
  const playing = isMobile && autoPlay && !paused && inView && count > 1;

  // Qaysi karta markazda ekanini aniqlash
  useEffect(() => {
    const track = trackRef.current;
    if (!isMobile || !track) return;

    const onScroll = () => {
      const slides = Array.from(track.children) as HTMLElement[];
      const center = track.scrollLeft + track.clientWidth / 2;
      let best = 0;
      let bestDist = Infinity;
      slides.forEach((slide, i) => {
        const dist = Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - center);
        if (dist < bestDist) {
          bestDist = dist;
          best = i;
        }
      });
      activeRef.current = best;
      setActive(best);
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, [isMobile]);

  // Karusel ekranda ko'rinyaptimi (ko'rinmasa aylanmaydi)
  useEffect(() => {
    const el = wrapRef.current;
    if (!isMobile || !el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), {
      threshold: 0.4,
    });
    io.observe(el);
    return () => io.disconnect();
  }, [isMobile]);

  const goTo = useCallback((i: number) => {
    const track = trackRef.current;
    const slide = track?.children[i] as HTMLElement | undefined;
    if (track && slide) {
      track.scrollTo({
        left: slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2,
        behavior: "smooth",
      });
    }
  }, []);

  // Avtomatik aylanish
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      if (document.hidden) return;
      goTo((activeRef.current + 1) % count);
    }, interval);
    return () => clearInterval(id);
  }, [playing, count, interval, goTo, active]);

  // Foydalanuvchi tegdi — 1 daqiqaga to'xtatamiz
  const pause = useCallback(() => {
    setPaused(true);
    clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => setPaused(false), pauseAfterInteraction);
  }, [pauseAfterInteraction]);

  useEffect(() => () => clearTimeout(resumeTimer.current), []);

  // Faqat ataylab qilingan harakat to'xtatadi:
  //  - kartalarni YONGA surish;
  //  - kartaga bosish (click).
  // Sahifani yuqori-pastga surish (barmoq kartalar ustidan o'tsa ham) to'xtatmaydi.
  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY, decided: false };
  };
  const onTouchMove = (e: React.TouchEvent) => {
    const start = touchStart.current;
    if (!start || start.decided) return;
    const t = e.touches[0];
    const dx = Math.abs(t.clientX - start.x);
    const dy = Math.abs(t.clientY - start.y);
    if (dx < 10 && dy < 10) return;
    start.decided = true;
    if (dx > dy) pause(); // gorizontal surish — foydalanuvchi kartalarni ko'ryapti
  };

  if (!isMobile) {
    return <div className={desktopClassName}>{children}</div>;
  }

  return (
    <div
      ref={wrapRef}
      className="-mx-6"
      onClick={pause}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
    >
      <div
        ref={trackRef}
        className="no-scrollbar relative flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-6 pb-2"
      >
        {items.map((child, i) => (
          <div key={i} className="shrink-0 snap-center" style={{ width: itemWidth }}>
            {child}
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-center gap-2">
        {items.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`${i + 1}-karta`}
            onClick={() => goTo(i)}
            className={`relative h-2 overflow-hidden rounded-full transition-all duration-300 ${
              active === i ? "w-7 bg-[#915EFF]/30" : "w-2 bg-secondary/40"
            }`}
          >
            {active === i && (
              <span
                // key: har yangi kartada to'lish animatsiyasi boshidan boshlansin
                key={`${i}-${playing}`}
                className={`absolute inset-y-0 left-0 rounded-full bg-[#915EFF] ${
                  playing ? "carousel-dot-fill" : "w-full"
                }`}
                style={playing ? { animationDuration: `${interval}ms` } : undefined}
              />
            )}
          </button>
        ))}

        {paused && (
          <span className="text-secondary ml-1 flex items-center gap-1 text-[11px]" title="1 daqiqadan keyin yana aylanadi">
            <FiPause className="h-3 w-3" />
          </span>
        )}
      </div>
    </div>
  );
};

export default MobileCarousel;
