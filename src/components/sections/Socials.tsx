import { CSSProperties } from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";

import { socials } from "../../constants/socials";
import { styles } from "../../constants/styles";
import { fadeIn } from "../../utils/motion";

// Ijtimoiy tarmoqlar kartalari: telefonda ro'yxat, kompyuterda 5 ustunli panel
const Socials = () => (
  <motion.div variants={fadeIn("up", "spring", 0.1, 0.8)} className="mb-14 max-sm:mb-10">
    {/* ===== Telefon: bitta ixcham karta, ikonkalar bir qatorda ===== */}
    <div className="social-dock relative overflow-hidden rounded-3xl border border-white/10 p-5 sm:hidden">
      <p className="text-secondary text-[11px] uppercase tracking-[0.2em]">Ijtimoiy tarmoqlar</p>
      <h3 className="mt-0.5 text-[20px] font-black text-white">Men bilan bog'laning</h3>

      <div className="mt-5 grid grid-cols-5 gap-2">
        {socials.map(({ name, handle, url, icon: Icon, background, glow }) => (
          <a
            key={name}
            href={url}
            target={url.startsWith("mailto:") ? undefined : "_blank"}
            rel="noopener noreferrer"
            aria-label={`${name}: ${handle}`}
            className="group flex flex-col items-center gap-2"
          >
            <span
              className="flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-200 group-active:scale-90"
              style={{ background, boxShadow: `0 8px 20px -6px ${glow}` }}
            >
              <Icon className="h-6 w-6 text-white" />
            </span>
            <span className="text-[11px] font-medium text-white/80">{name}</span>
          </a>
        ))}
      </div>
    </div>

    {/* ===== Kompyuter: kartalar paneli (o'zgarmagan) ===== */}
    <p className={`${styles.sectionSubText} max-sm:hidden`}>Ijtimoiy tarmoqlar</p>
    <h3 className="mt-1 text-[30px] font-black text-white max-sm:hidden sm:text-[40px]">
      Men bilan bog'laning
    </h3>

    <div className="mt-6 hidden gap-3 sm:grid sm:grid-cols-2 sm:gap-5 lg:grid-cols-5">
      {socials.map(({ name, handle, url, icon: Icon, background, glow }) => (
        <a
          key={name}
          href={url}
          target={url.startsWith("mailto:") ? undefined : "_blank"}
          rel="noopener noreferrer"
          aria-label={`${name}: ${handle}`}
          className="social-card group relative flex items-center gap-4 rounded-2xl border border-white/10 bg-tertiary/70 p-4 backdrop-blur lg:flex-col lg:items-start lg:p-6"
          style={{ "--glow": glow } as CSSProperties}
        >
          <span
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl shadow-lg transition-transform duration-300 group-hover:scale-110 lg:h-14 lg:w-14"
            style={{ background }}
          >
            <Icon className="h-6 w-6 text-white lg:h-7 lg:w-7" />
          </span>

          <span className="min-w-0 flex-1">
            <span className="block text-[16px] font-bold text-white">{name}</span>
            <span className="text-secondary block truncate text-[13px]">{handle}</span>
          </span>

          <FiArrowUpRight
            className="text-secondary h-5 w-5 shrink-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white lg:absolute lg:right-5 lg:top-5"
            aria-hidden
          />
        </a>
      ))}
    </div>
  </motion.div>
);

export default Socials;
