import { useEffect, useRef, useState } from "react";

/**
 * Sichqoncha uchun maxsus kursor (faqat kompyuterda):
 *  - kichik nuqta — sichqonchani aniq kuzatadi;
 *  - halqa — biroz kechikib, silliq ergashadi;
 *  - orqasida binafsha → pushti → zangori rangli "kometa" izi;
 *  - havola/tugma ustida halqa kattalashadi, bosilganda siqiladi;
 *  - 3D modellar ustida "aylantiring" ishorasi chiqadi.
 * Telefonda va "kamroq harakat" sozlamasi yoqilganda umuman ishlamaydi.
 */

type Mode = "default" | "link" | "drag" | "text" | "hidden";

const TRAIL = 22; // izdagi nuqtalar soni
const INTERACTIVE = "a, button, [role='button'], label, select, summary, .cursor-pointer";
const TEXT = "input, textarea, [contenteditable='true']";

const canUseCursor = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const CustomCursor = () => {
  const [enabled, setEnabled] = useState(canUseCursor);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Qurilma o'zgarsa (masalan, planshetga sichqoncha ulansa) qayta tekshiramiz
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(canUseCursor());
    mq.addEventListener("change", update);
    rm.addEventListener("change", update);
    return () => {
      mq.removeEventListener("change", update);
      rm.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const dot = dotRef.current!;
    const ring = ringRef.current!;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    document.documentElement.classList.add("has-custom-cursor");

    const mouse = { x: -100, y: -100 };
    const ringPos = { x: -100, y: -100 };
    const trail = Array.from({ length: TRAIL }, () => ({ x: -100, y: -100 }));
    let mode: Mode = "default";
    let visible = false;
    let pressed = false;
    let lastMove = 0;
    let raf = 0;
    let running = false;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const setMode = (m: Mode) => {
      if (m === mode) return;
      mode = m;
      ring.dataset.mode = m;
      dot.dataset.mode = m;
    };

    const draw = () => {
      const now = performance.now();
      // Halqa silliq ergashadi
      ringPos.x += (mouse.x - ringPos.x) * 0.18;
      ringPos.y += (mouse.y - ringPos.y) * 0.18;

      // Iz: har bir nuqta oldingisiga tortiladi
      trail[0].x += (mouse.x - trail[0].x) * 0.5;
      trail[0].y += (mouse.y - trail[0].y) * 0.5;
      for (let i = 1; i < TRAIL; i++) {
        trail[i].x += (trail[i - 1].x - trail[i].x) * 0.45;
        trail[i].y += (trail[i - 1].y - trail[i].y) * 0.45;
      }

      dot.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;
      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) scale(${pressed ? 0.8 : 1})`;

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      if (visible && mode !== "text" && mode !== "hidden") {
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        for (let i = 1; i < TRAIL; i++) {
          const a = trail[i - 1];
          const b = trail[i];
          const t = i / TRAIL;
          // binafsha → pushti → zangori
          const hue = t < 0.5 ? 262 + (322 - 262) * (t * 2) : 322 - (322 - 170) * ((t - 0.5) * 2);
          ctx.strokeStyle = `hsla(${hue}, 95%, 68%, ${(1 - t) * 0.55})`;
          ctx.lineWidth = (1 - t) * 7 + 0.5;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // Sichqoncha to'xtab, hamma narsa joyiga kelgach — chizishni to'xtatamiz
      const tail = trail[TRAIL - 1];
      const settled =
        Math.abs(tail.x - mouse.x) < 0.3 &&
        Math.abs(tail.y - mouse.y) < 0.3 &&
        Math.abs(ringPos.x - mouse.x) < 0.3 &&
        Math.abs(ringPos.y - mouse.y) < 0.3;
      if (settled && now - lastMove > 200) {
        running = false;
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        return;
      }
      raf = requestAnimationFrame(draw);
    };

    const wake = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      lastMove = performance.now();
      if (!visible) {
        visible = true;
        // Birinchi harakatda kursor "uchib" kelmasin
        ringPos.x = mouse.x;
        ringPos.y = mouse.y;
        trail.forEach((p) => {
          p.x = mouse.x;
          p.y = mouse.y;
        });
        dot.style.opacity = "1";
        ring.style.opacity = "1";
      }
      wake();
    };

    const onOver = (e: MouseEvent) => {
      const el = e.target as Element | null;
      if (!el?.closest) return;
      if (el.closest(TEXT)) setMode("text");
      else if (el.closest(INTERACTIVE)) setMode("link");
      else if (el.closest("canvas")) setMode("drag");
      else setMode("default");
    };

    const onDown = () => {
      pressed = true;
      ring.classList.add("is-pressed");
      wake();
    };
    const onUp = () => {
      pressed = false;
      ring.classList.remove("is-pressed");
      wake();
    };
    const onLeave = () => {
      visible = false;
      dot.style.opacity = "0";
      ring.style.opacity = "0";
      wake();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    window.addEventListener("blur", onLeave);
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("blur", onLeave);
      window.removeEventListener("resize", resize);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[9999]">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div ref={ringRef} className="cursor-ring" data-mode="default">
        <span className="cursor-ring__circle" />
        <span className="cursor-ring__label">↻</span>
      </div>
      <div ref={dotRef} className="cursor-dot" data-mode="default" />
    </div>
  );
};

export default CustomCursor;
