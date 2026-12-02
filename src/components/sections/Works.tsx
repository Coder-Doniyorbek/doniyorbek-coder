import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiAward, FiExternalLink, FiGithub, FiSend } from "react-icons/fi";

import { SectionWrapper } from "../../hoc";
import { projects } from "../../constants";
import { fadeIn } from "../../utils/motion";
import { config } from "../../constants/config";
import { Header } from "../atoms/Header";
import { TProject } from "../../types";
import MobileCarousel from "../layout/MobileCarousel";
import { useIsMobile } from "../../hooks/useIsMobile";

/**
 * "Loyihalarim" bo'limi:
 *  - tepada toifa bo'yicha filtr;
 *  - eng muhim (birinchi) loyiha katta "asosiy" karta bo'lib turadi;
 *  - qolganlari shisha uslubidagi kartalar.
 * Telefonda kartalar karusel bo'lib suriladi.
 */

const ALL = "Hammasi";


// Loyiha toifasi va havola turi (havolaga qarab avtomatik aniqlanadi)
const meta = (p: TProject) => {
  const u = p.sourceCodeLink;
  const category = /startup|hackathon/i.test(p.name)
    ? "Yutuq"
    : u.includes("t.me")
      ? "Telegram bot"
      : p.tags.some((t) => t.name === "web")
        ? "Platforma"
        : "AI dastur";
  if (u.includes("t.me")) return { category, linkLabel: "Botni ochish", Icon: FiSend };
  if (u.includes("github")) return { category, linkLabel: "GitHub", Icon: FiGithub };
  if (category === "Yutuq") return { category, linkLabel: "Isbotini ko'rish", Icon: FiAward };
  return { category, linkLabel: "Ko'rish", Icon: FiExternalLink };
};

const Pill = ({ tag }: { tag: TProject["tags"][number] }) => (
  <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[12px]">
    <span className={tag.color}>#{tag.name}</span>
  </span>
);

// Katta "asosiy" karta — rasm butun kartani egallaydi
const FeaturedCard = ({ project: p }: { project: TProject }) => {
  const m = meta(p);
  return (
    <a
      href={p.sourceCodeLink}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block h-full min-h-[400px] overflow-hidden rounded-3xl border border-white/10 transition-shadow duration-500 hover:shadow-[0_25px_70px_-20px_rgba(145,94,255,0.7)] lg:min-h-[460px]"
    >
      <img
        src={p.image}
        alt={`${p.name} — Doniyorbek Normurodov loyihasi`}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-[#050816]/55 to-transparent" />
      <div className="absolute left-5 top-5 flex gap-2 max-sm:left-4 max-sm:top-4">
        <span className="rounded-full bg-gradient-to-r from-[#915EFF] to-[#f272c8] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
          ★ Asosiy
        </span>
        <span className="rounded-full bg-black/50 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
          {m.category}
        </span>
      </div>
      <span className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#915EFF] max-sm:right-4 max-sm:top-4 max-sm:h-10 max-sm:w-10">
        <FiArrowUpRight className="h-5 w-5" />
      </span>
      <div className="absolute inset-x-0 bottom-0 p-7 max-sm:p-5">
        <h3 className="text-[34px] font-black leading-tight text-white max-sm:text-[24px]">{p.name}</h3>
        <p className="mt-3 line-clamp-3 max-w-xl text-[15px] leading-[25px] text-white/75 max-sm:text-[13px] max-sm:leading-[21px]">
          {p.description}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {p.tags.map((t) => (
            <Pill key={t.name} tag={t} />
          ))}
          <span className="ml-auto flex items-center gap-2 text-[14px] font-semibold text-white max-sm:hidden">
            <m.Icon /> {m.linkLabel}
          </span>
        </div>
      </div>
    </a>
  );
};

// Oddiy loyiha kartasi — shisha uslubi, ustiga borganda chegarasi nurlanadi
const ProjectCard = ({ project: p }: { project: TProject }) => {
  const m = meta(p);
  return (
    <div className="group h-full rounded-3xl bg-gradient-to-br from-white/15 to-white/[0.02] p-[1.5px] transition-all duration-500 hover:-translate-y-2 hover:from-[#915EFF] hover:to-[#00cea8] hover:shadow-[0_25px_60px_-20px_rgba(145,94,255,0.6)]">
      <div className="flex h-full flex-col rounded-[22px] bg-[#0d0b22]/95 p-4">
        <div className="relative h-44 overflow-hidden rounded-2xl">
          <img
            src={p.image}
            alt={`${p.name} — Doniyorbek Normurodov loyihasi`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <span className="absolute left-3 top-3 rounded-full bg-black/50 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
            {m.category}
          </span>
        </div>
        <h3 className="mt-5 text-[20px] font-bold text-white">{p.name}</h3>
        <p className="text-secondary mt-2 line-clamp-3 text-[14px] leading-[22px]">{p.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <Pill key={t.name} tag={t} />
          ))}
        </div>
        <a
          href={p.sourceCodeLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto flex items-center justify-between border-t border-white/10 pt-4 text-[14px] font-semibold text-white"
          style={{ marginTop: "1.25rem" }}
        >
          <span className="flex items-center gap-2">
            <m.Icon className="text-[#c9b3ff]" /> {m.linkLabel}
          </span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 transition-all group-hover:rotate-45 group-hover:bg-[#915EFF]">
            <FiArrowUpRight />
          </span>
        </a>
      </div>
    </div>
  );
};

const Works = () => {
  const isMobile = useIsMobile();
  const [active, setActive] = useState(ALL);
  // Foydalanuvchi filtrni bosganmi (shundan keyin kartalar CSS bilan chiqadi)
  const [touched, setTouched] = useState(false);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    projects.forEach((p) => {
      const c = meta(p).category;
      counts.set(c, (counts.get(c) ?? 0) + 1);
    });
    return [{ name: ALL, count: projects.length }, ...Array.from(counts, ([name, count]) => ({ name, count }))];
  }, []);

  const list = projects.filter((p) => active === ALL || meta(p).category === active);
  // "Hammasi" tanlanganda birinchi loyiha katta bo'lib ko'rinadi
  const featured = active === ALL ? list[0] : undefined;
  const rest = featured ? list.slice(1) : list;

  return (
    <>
      <Header useMotion={true} {...config.sections.works} />

      <div className="flex w-full">
        <motion.p
          variants={fadeIn("", "", 0.1, 1)}
          className="text-secondary mt-3 max-w-3xl text-[17px] leading-[30px] max-sm:text-[15px] max-sm:leading-[26px] max-sm:line-clamp-4"
        >
          {config.sections.works.content}
        </motion.p>
      </div>

      {/* Toifa bo'yicha filtr */}
      <motion.div
        variants={fadeIn("up", "spring", 0.2, 0.75)}
        className="no-scrollbar mt-12 flex gap-2 max-sm:-mx-6 max-sm:mt-8 max-sm:overflow-x-auto max-sm:px-6 sm:flex-wrap"
        role="tablist"
        aria-label="Loyihalarni toifa bo'yicha saralash"
      >
        {categories.map((c) => (
          <button
            key={c.name}
            type="button"
            role="tab"
            aria-selected={active === c.name}
            onClick={() => {
              setTouched(true);
              setActive(c.name);
            }}
            className={`shrink-0 rounded-full px-5 py-2 text-[14px] font-semibold transition-all max-sm:px-4 max-sm:text-[13px] ${
              active === c.name
                ? "bg-gradient-to-r from-[#915EFF] to-[#f272c8] text-white shadow-lg shadow-[#915EFF]/30"
                : "text-secondary border border-white/10 bg-white/[0.03] hover:text-white"
            }`}
          >
            {c.name}
            <span className="ml-1.5 text-[11px] opacity-60">{c.count}</span>
          </button>
        ))}
      </motion.div>

      <div className="mt-8 max-sm:mt-6">
        {isMobile ? (
          // key: filtr o'zgarganda karusel boshidan boshlansin
          <MobileCarousel key={active} desktopClassName="">
            {[
              ...(featured ? [<FeaturedCard key="featured" project={featured} />] : []),
              ...rest.map((p) => <ProjectCard key={p.name} project={p} />),
            ]}
          </MobileCarousel>
        ) : (
          // Birinchi marta: bo'lim ko'ringanda framer-motion bilan chiqadi.
          // Filtr bosilgandan keyin: kartalar oddiy CSS animatsiya bilan darhol chiqadi.
          <div key={active} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[...(featured ? [featured] : []), ...rest].map((p, i) => {
              const isFeatured = p === featured;
              const card = isFeatured ? <FeaturedCard project={p} /> : <ProjectCard project={p} />;
              const span = isFeatured ? "sm:col-span-2 lg:row-span-2" : "";
              return touched ? (
                <div key={p.name} className={`works-card-in ${span}`} style={{ animationDelay: `${i * 70}ms` }}>
                  {card}
                </div>
              ) : (
                <motion.div
                  key={p.name}
                  // Har bir karta o'zi ekranga kirganda chiqadi (bo'limning umumiy signaliga bog'liq emas)
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.15 }}
                  variants={fadeIn("up", "spring", (i % 3) * 0.12, 0.75)}
                  className={span}
                >
                  {card}
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
};

export default SectionWrapper(Works, "work");
