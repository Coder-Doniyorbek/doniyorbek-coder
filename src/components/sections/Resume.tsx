import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import { FiCheck, FiDownload, FiEye, FiFileText } from "react-icons/fi";

import { SectionWrapper } from "../../hoc";
import { Header } from "../atoms/Header";
import { fadeIn } from "../../utils/motion";
import { useIsMobile } from "../../hooks/useIsMobile";

const RESUME_URL = "/resume/Doniyorbek_Normurodov_Resume.pdf";
const PREVIEW_URL = "/resume/resume-preview.jpg";
const FILE_NAME = "Doniyorbek_Normurodov_Resume.pdf";

const facts = [
  { label: "Format", value: "PDF" },
  { label: "Hajmi", value: "1 sahifa" },
  { label: "Til", value: "English" },
];

const highlights = [
  "Full-Stack: Python, Django, FastAPI, React, Next.js",
  "MarosimGo, Astra X, SlideLab, Vemora loyihalari",
  "Ideaton — 1-o'rin, Kiberxavfsizlik — 2-o'rin",
  "Tuman IT koordinatori (35 ovoz bilan saylangan)",
];

type State = "idle" | "loading" | "done";

const DownloadButton = () => {
  const [state, setState] = useState<State>("idle");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const onClick = () => {
    if (state !== "idle") return;
    setState("loading");
    timers.current.push(
      setTimeout(() => setState("done"), 1100),
      setTimeout(() => setState("idle"), 3400)
    );
  };

  return (
    <a
      href={RESUME_URL}
      download={FILE_NAME}
      onClick={onClick}
      className={`resume-btn group ${state !== "idle" ? "is-" + state : ""}`}
      aria-label="Rezyumeni PDF ko'rinishida yuklab olish"
    >
      <span className="resume-btn__fill" />
      <span className="relative z-[1] flex items-center gap-3">
        <span className="resume-btn__icon">
          {state === "done" ? (
            <FiCheck className="h-5 w-5" />
          ) : (
            <FiDownload className={`h-5 w-5 ${state === "loading" ? "animate-bounce" : ""}`} />
          )}
        </span>
        <span className="text-[16px] font-bold">
          {state === "idle" && "Rezyumeni yuklab olish"}
          {state === "loading" && "Yuklanmoqda..."}
          {state === "done" && "Yuklab olindi!"}
        </span>
      </span>
    </a>
  );
};

const Preview = () => (
  <div className="resume-paper group relative">
    <img
      src={PREVIEW_URL}
      alt="Doniyorbek Normurodov — rezyume (CV) birinchi sahifasi"
      loading="lazy"
      className="block w-full rounded-xl"
      width={993}
      height={1404}
    />
    {/* Sahifa bo'ylab yuguruvchi yorug'lik chizig'i */}
    <span className="resume-paper__scan" aria-hidden />
    {/* Ustiga olib borganda "Ko'rish" */}
    <a
      href={RESUME_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="absolute inset-0 flex items-center justify-center rounded-xl bg-[#050816]/0 opacity-0 transition-all duration-300 group-hover:bg-[#050816]/55 group-hover:opacity-100"
      aria-label="Rezyumeni yangi oynada ochish"
    >
      <span className="flex items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 font-semibold text-white backdrop-blur-md ring-1 ring-white/30">
        <FiEye /> To'liq ko'rish
      </span>
    </a>
  </div>
);

const Resume = () => {
  const isMobile = useIsMobile();

  return (
    <>
      <Header useMotion={true} p="Tajribam bir sahifada" h2="Rezyume (CV)" />

      <div className="mt-12 flex flex-col items-center gap-12 max-sm:mt-8 max-sm:gap-8 lg:flex-row lg:items-center lg:gap-16">
        {/* Rezyume ko'rinishi */}
        <motion.div
          variants={fadeIn("up", "spring", 0.1, 0.9)}
          className="relative w-full max-w-[340px] shrink-0 max-sm:max-w-[260px] lg:max-w-[380px]"
        >
          <div className="resume-glow" aria-hidden />
          {isMobile ? (
            <Preview />
          ) : (
            <Tilt
              tiltMaxAngleX={8}
              tiltMaxAngleY={8}
              glareEnable
              glareMaxOpacity={0.18}
              glareBorderRadius="12px"
              scale={1.02}
              transitionSpeed={1200}
            >
              <Preview />
            </Tilt>
          )}
        </motion.div>

        {/* Matn va tugmalar */}
        <motion.div variants={fadeIn("up", "spring", 0.2, 0.9)} className="w-full flex-1">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#915EFF] to-[#f272c8] text-white shadow-lg shadow-[#915EFF]/30">
              <FiFileText className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="break-all text-[18px] font-bold text-white max-sm:text-[15px]">Doniyorbek_Normurodov_Resume</p>
              <p className="text-secondary text-[13px]">Young Full-Stack Developer · AI Enthusiast</p>
            </div>
          </div>

          <p className="text-secondary mt-5 max-w-2xl text-[16px] leading-[28px] max-sm:text-[14px] max-sm:leading-[24px]">
            Ko'nikmalarim, loyihalarim, ta'limim va yutuqlarim jamlangan rezyumeni yuklab oling — hamkorlik,
            stajirovka yoki loyiha taklifi uchun qulay.
          </p>

          <ul className="mt-6 grid gap-3 max-sm:hidden sm:grid-cols-2">
            {highlights.map((h) => (
              <li
                key={h}
                className="flex items-start gap-2.5 rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3 text-[14px] text-white/85"
              >
                <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-[#915EFF] to-[#00cea8]" />
                {h}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2">
            {facts.map((f) => (
              <span
                key={f.label}
                className="rounded-full border border-white/10 bg-tertiary px-3.5 py-1.5 text-[12px] text-secondary"
              >
                {f.label}: <span className="font-semibold text-white">{f.value}</span>
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 max-sm:flex-col max-sm:items-stretch">
            <DownloadButton />
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-2xl border border-white/15 px-6 py-4 font-semibold text-white transition-all duration-300 hover:border-[#915EFF]/70 hover:bg-[#915EFF]/10"
            >
              <FiEye className="h-5 w-5" /> Brauzerda ko'rish
            </a>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default SectionWrapper(Resume, "resume");
