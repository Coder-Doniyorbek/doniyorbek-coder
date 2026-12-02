import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiAward,
  FiCheckCircle,
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
  FiChevronUp,
  FiDownload,
  FiExternalLink,
  FiMaximize2,
  FiX,
} from "react-icons/fi";

import { SectionWrapper } from "../../hoc";
import { Header } from "../atoms/Header";
import { fadeIn } from "../../utils/motion";
import { ALL_CERTIFICATES_PDF, certificates, TCertificate } from "../../constants/certificates";
import MobileCarousel from "../layout/MobileCarousel";
import { useIsMobile } from "../../hooks/useIsMobile";

/**
 * Sertifikatlar: ixcham galereya.
 *  - kompyuterda dastlab 4 tasi, qolganlari "Yana N ta" tugmasi bilan ochiladi;
 *  - telefonda hammasi yonga suriladigan karuselda (sahifa cho'zilmaydi);
 *  - har birini yuklab olish va "Hammasini yuklab olish" (bitta PDF);
 *  - bosilganda to'liq ekranda ochiladi (strelkalar, Esc).
 */

const INITIAL_VISIBLE = 4;

// Yuklab olinadigan fayl va uning nomi
const downloadOf = (c: TCertificate) => {
  const url = c.file ?? c.image;
  const ext = url.split(".").pop() ?? "jpg";
  const name = `Doniyorbek_Normurodov_${c.title.replace(/[^a-zA-Z0-9]+/g, "_").replace(/^_|_$/g, "")}.${ext}`;
  return { url, name, isPdf: ext.toLowerCase() === "pdf" };
};

const CertificateCard = ({ cert, onOpen }: { cert: TCertificate; onOpen: () => void }) => {
  const dl = downloadOf(cert);
  return (
    <div className="cert-card group flex h-full w-full flex-col rounded-3xl border border-white/10 bg-[#0d0b22]/90 p-3">
      {/* Sertifikat rasmi: o'lchami har xil bo'lsa ham bir xil ramkada */}
      <button
        type="button"
        onClick={onOpen}
        className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#151030]"
        aria-label={`${cert.title} sertifikatini kattalashtirish`}
      >
        <img
          src={cert.thumb}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full scale-125 object-cover opacity-40 blur-2xl"
        />
        <img
          src={cert.thumb}
          alt={`${cert.title} — Doniyorbek Normurodov sertifikati`}
          loading="lazy"
          className="relative h-full w-full object-contain p-4 drop-shadow-[0_12px_25px_rgba(0,0,0,0.55)] transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <span className="absolute inset-0 flex items-center justify-center bg-[#050816]/0 opacity-0 transition-all duration-300 group-hover:bg-[#050816]/40 group-hover:opacity-100">
          <span className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-[13px] font-semibold text-white ring-1 ring-white/25 backdrop-blur-md">
            <FiMaximize2 /> Kattalashtirish
          </span>
        </span>
        <span className="absolute left-3 top-3 rounded-full bg-black/55 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
          {cert.kind}
        </span>
      </button>

      <div className="flex flex-1 flex-col px-2 pb-1 pt-4">
        <h3 className="text-[18px] font-bold leading-snug text-white">{cert.title}</h3>
        <p className="text-secondary mt-1 text-[13px]">{cert.issuer}</p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-4 text-[12px]">
          <span className="flex flex-col gap-1">
            <span className="text-white/60">{cert.date}</span>
            <span className="flex items-center gap-1.5 font-semibold text-[#00cea8]">
              <FiCheckCircle /> {cert.verifyUrl ? "Onlayn tasdiqlanadi" : "QR-kodli"}
            </span>
          </span>
          <a
            href={dl.url}
            download={dl.name}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/5 text-white ring-1 ring-white/10 transition-all hover:bg-[#915EFF] hover:ring-transparent"
            aria-label={`${cert.title} sertifikatini yuklab olish`}
            title={`Yuklab olish (${dl.isPdf ? "PDF" : "JPG"})`}
          >
            <FiDownload />
          </a>
        </div>
      </div>
    </div>
  );
};

const Lightbox = ({
  index,
  onClose,
  onMove,
}: {
  index: number;
  onClose: () => void;
  onMove: (dir: 1 | -1) => void;
}) => {
  const cert = certificates[index];
  const dl = downloadOf(cert);
  const many = certificates.length > 1;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onMove(1);
      if (e.key === "ArrowLeft") onMove(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = prev;
    };
  }, [onClose, onMove]);

  const arrow = "absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition hover:bg-[#915EFF]";

  return createPortal(
    <motion.div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-[#050816]/90 p-4 backdrop-blur-md sm:p-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={cert.title}
    >
      <div className="absolute right-4 top-4 flex items-center gap-2">
        <span className="text-secondary mr-1 text-[13px]">
          {index + 1} / {certificates.length}
        </span>
        <button
          type="button"
          onClick={onClose}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/20 transition hover:bg-white/20"
          aria-label="Yopish"
        >
          <FiX className="h-5 w-5" />
        </button>
      </div>

      {many && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onMove(-1);
            }}
            className={`${arrow} left-3 sm:left-6`}
            aria-label="Oldingi sertifikat"
          >
            <FiChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onMove(1);
            }}
            className={`${arrow} right-3 sm:right-6`}
            aria-label="Keyingi sertifikat"
          >
            <FiChevronRight className="h-5 w-5" />
          </button>
        </>
      )}

      <AnimatePresence mode="wait">
        <motion.figure
          key={index}
          className="flex max-h-full flex-col items-center"
          initial={{ opacity: 0, scale: 0.94, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.12 } }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={cert.image}
            alt={`${cert.title} — Doniyorbek Normurodov sertifikati`}
            className="max-h-[74vh] w-auto max-w-[88vw] rounded-xl shadow-2xl ring-1 ring-white/10"
          />
          <figcaption className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-center text-[14px] text-white">
            <span className="font-bold">{cert.title}</span>
            <span className="text-secondary">{cert.date}</span>
            {cert.code && <span className="text-secondary font-mono text-[12px]">№ {cert.code}</span>}
            {cert.verifyUrl && (
              <a
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 font-semibold text-[#00cea8] hover:underline"
              >
                Tekshirish <FiExternalLink />
              </a>
            )}
            <a
              href={dl.url}
              download={dl.name}
              className="flex items-center gap-2 rounded-full bg-gradient-to-r from-[#915EFF] to-[#f272c8] px-4 py-2 font-semibold text-white shadow-lg shadow-[#915EFF]/30 transition hover:brightness-110"
            >
              <FiDownload /> Yuklab olish ({dl.isPdf ? "PDF" : "JPG"})
            </a>
          </figcaption>
        </motion.figure>
      </AnimatePresence>
    </motion.div>,
    document.body
  );
};

const Certificates = () => {
  const isMobile = useIsMobile();
  const [open, setOpen] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const close = useCallback(() => setOpen(null), []);
  const move = useCallback(
    (dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + certificates.length) % certificates.length)),
    []
  );

  const hidden = Math.max(0, certificates.length - INITIAL_VISIBLE);
  // Telefonda karusel — hammasi; kompyuterda — dastlab 4 tasi
  const visible = isMobile || showAll ? certificates : certificates.slice(0, INITIAL_VISIBLE);

  const cards = visible.map((c, i) => (
    <div key={c.title} className={i >= INITIAL_VISIBLE && !isMobile ? "works-card-in h-full" : "h-full"}>
      <CertificateCard cert={c} onOpen={() => setOpen(i)} />
    </div>
  ));

  return (
    <>
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-14">
        {/* Chap tomon: sarlavha, qisqa ma'lumot va "hammasini yuklab olish" */}
        <div className="lg:sticky lg:top-28">
          <Header useMotion={true} p="Bilimlarim tasdig'i" h2="Sertifikatlar" />
          <motion.p
            variants={fadeIn("", "", 0.1, 1)}
            className="text-secondary mt-4 max-w-md text-[16px] leading-[28px] max-sm:text-[14px] max-sm:leading-[24px]"
          >
            O'qigan kurslarim va qatnashgan tanlovlarimdan olgan sertifikatlarim. Ustiga bosib, to'liq hajmda ko'rishingiz
            yoki yuklab olishingiz mumkin.
          </motion.p>

          <motion.div variants={fadeIn("up", "spring", 0.2, 0.75)} className="mt-6 flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 max-sm:hidden">
              <FiAward className="h-5 w-5 text-[#c9b3ff]" />
              <span className="text-[22px] font-black text-white">{certificates.length}</span>
              <span className="text-secondary text-[13px]">ta sertifikat</span>
            </span>
            <a
              href={ALL_CERTIFICATES_PDF}
              download="Doniyorbek_Normurodov_Sertifikatlar.pdf"
              className="cert-download-all flex items-center gap-3 rounded-2xl px-5 py-3 font-semibold text-white max-sm:w-full max-sm:justify-center"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15">
                <FiDownload />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-[15px]">Hammasini yuklab olish</span>
                <span className="text-[11px] font-normal text-white/70">Bitta PDF fayl · {certificates.length} ta sertifikat</span>
              </span>
            </a>
          </motion.div>
        </div>

        {/* O'ng tomon: kartalar */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeIn("up", "spring", 0.15, 0.75)}
        >
          <MobileCarousel desktopClassName="grid gap-6 sm:grid-cols-2" itemWidth="80%">
            {cards}
          </MobileCarousel>

          {!isMobile && hidden > 0 && (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAll((v) => !v)}
                className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 font-semibold text-white transition-all hover:border-[#915EFF]/70 hover:bg-[#915EFF]/10"
              >
                {showAll ? (
                  <>
                    Kamroq ko'rsatish <FiChevronUp />
                  </>
                ) : (
                  <>
                    Yana {hidden} ta sertifikat <FiChevronDown />
                  </>
                )}
              </button>
            </div>
          )}
        </motion.div>
      </div>

      <AnimatePresence>{open !== null && <Lightbox index={open} onClose={close} onMove={move} />}</AnimatePresence>
    </>
  );
};

export default SectionWrapper(Certificates, "certificates");
