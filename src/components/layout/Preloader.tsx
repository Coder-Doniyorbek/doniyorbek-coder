import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useProgress } from "@react-three/drei";

import { logo } from "../../assets";

/**
 * Sayt ochilayotganda ko'rinadigan kirish ekrani:
 * katta yugurib turuvchi matn, o'rtada foiz ko'rsatuvchi "pill",
 * yuklanib bo'lgach pardadek yuqoriga ko'tarilib, saytni ochadi.
 */

const WORDS = ["DONIYORBEK NORMURODOV", "FULL STACK DEVELOPER", "AI ENGINEER", "STARTUP FOUNDER"];

const MIN_TIME = 1600; // juda tez yopilib qolmasin
const MAX_TIME = 12000; // sekin internetda ham abadiy kutib qolmasin

const Marquee = ({ reverse = false, outline = false }: { reverse?: boolean; outline?: boolean }) => {
  const row = (
    <div className="flex shrink-0 items-center">
      {WORDS.map((w) => (
        <span key={w} className="flex items-center">
          <span className={`preloader-word ${outline ? "preloader-word--outline" : ""}`}>{w}</span>
          <span className="mx-6 text-[#915EFF] sm:mx-10">✦</span>
        </span>
      ))}
    </div>
  );

  return (
    <div className="flex overflow-hidden whitespace-nowrap">
      <div className={`flex ${reverse ? "preloader-marquee--reverse" : "preloader-marquee"}`}>
        {row}
        {row}
      </div>
    </div>
  );
};

const Preloader = () => {
  const { progress, active } = useProgress();
  const [shown, setShown] = useState(0);
  const [finished, setFinished] = useState(false);
  const [visible, setVisible] = useState(true);
  const real = useRef({ progress: 0, active: false });
  real.current = { progress, active };

  // Foizni silliq oshirib boramiz: haqiqiy yuklanish + vaqtga bog'liq "taxminiy" qism.
  // Hisob kadrlar soniga emas, o'tgan vaqtga bog'langan — sekin qurilmada ham to'g'ri ishlaydi.
  useEffect(() => {
    const start = performance.now();
    let last = start;
    let value = 0;
    let raf = 0;
    let forced = false;

    const tick = () => {
      const now = performance.now();
      const elapsed = now - start;
      const dt = Math.min((now - last) / 1000, 1);
      last = now;

      const { progress: p, active: a } = real.current;
      const timeBased = Math.min(88, (elapsed / 3000) * 88);
      const loaded = (p >= 100 && !a) || forced;
      const target = loaded && elapsed > MIN_TIME ? 100 : Math.max(timeBased, Math.min(p, 96));

      value += (target - value) * (1 - Math.exp(-dt * 5));
      if (target === 100 && value > 99.4) value = 100;
      setShown(value);

      if (value >= 100) {
        setFinished(true);
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    // Sekin internetda ham abadiy kutib qolmasin (kadrlarga bog'liq emas)
    const giveUp = setTimeout(() => {
      forced = true;
    }, MAX_TIME);
    const hardStop = setTimeout(() => setFinished(true), MAX_TIME + 2500);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(giveUp);
      clearTimeout(hardStop);
    };
  }, []);

  // 100% bo'lgach biroz "Xush kelibsiz" ko'rsatib, so'ng yopamiz
  useEffect(() => {
    if (!finished) return;
    const t = setTimeout(() => setVisible(false), 750);
    return () => clearTimeout(t);
  }, [finished]);

  // Yuklanayotganda sahifa surilmasin
  useEffect(() => {
    document.documentElement.style.overflow = visible ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          className="preloader fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          aria-live="polite"
          aria-label="Sayt yuklanmoqda"
        >
          {/* Yuqori qator */}
          <div className="flex items-center justify-between px-6 pt-6 sm:px-12 sm:pt-8">
            <div className="flex items-center gap-2">
              <img src={logo} alt="" className="h-8 w-8 object-contain" />
              <span className="text-[15px] font-bold tracking-wide text-white">doniyorbek-coder.uz</span>
            </div>
            <div className="preloader-bars flex h-6 items-end gap-[5px]" aria-hidden>
              {[0, 1, 2, 3].map((i) => (
                <span key={i} style={{ animationDelay: `${i * 0.15}s` }} />
              ))}
            </div>
          </div>

          {/* O'rta: yugurib turuvchi matn + foiz */}
          <motion.div
            className="relative flex flex-col gap-3 sm:gap-5"
            exit={{ opacity: 0, y: -60 }}
            transition={{ duration: 0.5 }}
          >
            <Marquee />
            <Marquee reverse outline />

            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <motion.div
                className="preloader-pill"
                animate={finished ? { scale: [1, 1.08, 1] } : { scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className="preloader-pill__inner">
                  {finished ? (
                    <span className="text-[14px] font-bold tracking-[0.2em] text-white sm:text-[16px]">
                      XUSH KELIBSIZ ✦
                    </span>
                  ) : (
                    <>
                      <span className="text-[12px] font-bold tracking-[0.2em] text-white sm:text-[14px]">
                        YUKLANMOQDA
                      </span>
                      <span className="w-[56px] text-right font-mono text-[15px] text-[#c9b3ff] sm:text-[17px]">
                        {Math.floor(shown)}%
                      </span>
                      <span className="preloader-cursor" />
                    </>
                  )}
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Pastki qator: progress chizig'i */}
          <div className="px-6 pb-8 sm:px-12 sm:pb-10">
            <div className="text-secondary mb-3 flex justify-between text-[12px] uppercase tracking-[0.25em]">
              <span>Portfolio</span>
              <span>{new Date().getFullYear()}</span>
            </div>
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#915EFF] via-[#f272c8] to-[#00cea8]"
                style={{ width: `${shown}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
