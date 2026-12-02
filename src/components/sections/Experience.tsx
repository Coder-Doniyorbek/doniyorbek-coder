import React, { useState } from "react";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";

import "react-vertical-timeline-component/style.min.css";

import { experiences } from "../../constants";
import { SectionWrapper } from "../../hoc";
import { Header } from "../atoms/Header";
import { TExperience } from "../../types";
import { config } from "../../constants/config";
import MobileCarousel from "../layout/MobileCarousel";
import { useIsMobile } from "../../hooks/useIsMobile";

const ExperienceCard: React.FC<TExperience> = (experience) => {
  return (
    <VerticalTimelineElement
      className="exp-item"
      contentStyle={{
        background: "linear-gradient(145deg, #231c45 0%, #1a1533 55%, #151030 100%)",
        color: "#fff",
        borderRadius: "24px",
        border: "1px solid rgba(255, 255, 255, 0.08)",
        // Kutubxonaning pastki oq chizig'i o'rniga yumshoq nur
        boxShadow: "0 20px 50px -24px rgba(145, 94, 255, 0.55)",
        padding: "28px 30px",
      }}
      contentArrowStyle={{ borderRight: "8px solid #231c45" }}
      date={experience.date}
      iconStyle={{
        background: experience.iconBg,
        boxShadow: "0 0 0 4px #915EFF, 0 0 24px rgba(145, 94, 255, 0.6)",
      }}
      icon={
        <div className="flex h-full w-full items-center justify-center">
          <img
            src={experience.icon}
            alt={experience.companyName}
            className="h-[60%] w-[60%] object-contain"
          />
        </div>
      }
    >
      <div>
        <h3 className="text-[24px] font-bold text-white">{experience.title}</h3>
        <p
          className="text-secondary text-[16px] font-semibold"
          style={{ margin: 0 }}
        >
          {experience.companyName}
        </p>
      </div>

      <ul className="exp-points ml-5 mt-5 list-disc space-y-2">
        {experience.points.map((point, index) => (
          <li
            key={`experience-point-${index}`}
            className="text-white-100 pl-1 text-[14px] tracking-wider"
          >
            {point}
          </li>
        ))}
      </ul>
    </VerticalTimelineElement>
  );
};

// Telefon uchun ixcham karta: uzun ro'yxat "Batafsil" ortida
const MobileExperienceCard: React.FC<TExperience> = (experience) => {
  const [open, setOpen] = useState(false);
  const VISIBLE = 3;
  const points = open ? experience.points : experience.points.slice(0, VISIBLE);
  const hidden = experience.points.length - VISIBLE;

  return (
    <div className="h-full rounded-2xl border border-white/10 bg-[#1d1836] p-5">
      <div className="flex items-center gap-3">
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full"
          style={{ background: experience.iconBg }}
        >
          <img
            src={experience.icon}
            alt={experience.companyName}
            className="h-[60%] w-[60%] object-contain"
          />
        </div>
        <div className="min-w-0">
          <h3 className="text-[18px] font-bold leading-tight text-white">
            {experience.title}
          </h3>
          <p className="text-secondary text-[14px] font-semibold">
            {experience.companyName}
          </p>
        </div>
      </div>

      <span className="mt-4 inline-block rounded-full bg-[#915EFF]/15 px-3 py-1 text-[12px] font-medium text-[#c9b3ff]">
        {experience.date}
      </span>

      <ul className="ml-4 mt-4 list-disc space-y-2">
        {points.map((point, index) => (
          <li
            key={`m-experience-point-${index}`}
            className="text-white-100 pl-1 text-[13px] leading-[20px]"
          >
            {point}
          </li>
        ))}
      </ul>

      {hidden > 0 && (
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="mt-3 text-[13px] font-semibold text-[#915EFF]"
        >
          {open ? "Yopish ↑" : `Batafsil (+${hidden}) ↓`}
        </button>
      )}
    </div>
  );
};

const Experience = () => {
  const isMobile = useIsMobile();

  return (
    <>
      <Header useMotion={true} {...config.sections.experience} />

      {isMobile ? (
        <div className="mt-8">
          <MobileCarousel desktopClassName="">
            {experiences.map((experience, index) => (
              <MobileExperienceCard key={index} {...experience} />
            ))}
          </MobileCarousel>
        </div>
      ) : (
        <div className="mt-20 flex flex-col">
          <VerticalTimeline>
            {experiences.map((experience, index) => (
              <ExperienceCard key={index} {...experience} />
            ))}
          </VerticalTimeline>
        </div>
      )}
    </>
  );
};

export default SectionWrapper(Experience, "experience");
