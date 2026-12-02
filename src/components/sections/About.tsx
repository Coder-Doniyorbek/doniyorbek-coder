import React, { useState } from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

import { services } from "../../constants";
import { SectionWrapper } from "../../hoc";
import { fadeIn } from "../../utils/motion";
import { config } from "../../constants/config";
import { Header } from "../atoms/Header";
import { useIsMobile } from "../../hooks/useIsMobile";

// Rasm public/images papkasida — Google Images uchun doimiy manzil
const doniyorbek = "/images/doniyorbek-normurodov.jpg";

interface IServiceCard {
  index: number;
  title: string;
  icon: string;
}

const ServiceCard: React.FC<IServiceCard> = ({
  index,
  title,
  icon,
}) => {
  const isMobile = useIsMobile();

  return (
    <Tilt
      glareEnable={!isMobile}
      tiltEnable={!isMobile}
      tiltMaxAngleX={30}
      tiltMaxAngleY={30}
      glareColor="#aaa6c3"
    >
      <div className="w-full sm:max-w-[250px] xs:w-[250px] max-sm:w-full">
        <motion.div
          variants={fadeIn("right", "spring", isMobile ? index * 0.15 : index * 0.5, 0.75)}
          className="green-pink-gradient shadow-card w-full rounded-[20px] p-[1px]"
        >
          <div className="bg-tertiary flex min-h-[280px] flex-col items-center justify-evenly rounded-[20px] px-12 py-5 max-sm:min-h-[150px] max-sm:gap-3 max-sm:px-3 max-sm:py-5">
            <img
              src={icon}
              alt={title}
              className="h-16 w-16 object-contain max-sm:h-12 max-sm:w-12"
            />

            <h3 className="text-center text-[20px] font-bold text-white max-sm:text-[15px] max-sm:leading-tight">
              {title}
            </h3>
          </div>
        </motion.div>
      </div>
    </Tilt>
  );
};

const About = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <Header
        useMotion={true}
        {...config.sections.about}
      />

      {/* Matn + Rasm */}
      <div className="mt-6 flex items-center gap-12 max-lg:flex-col-reverse max-sm:mt-8 max-sm:gap-8">

        {/* ==================== CHAP TOMON ==================== */}
        <motion.div
          variants={fadeIn("right", "spring", 0.1, 1)}
          className="flex-1"
        >
          <p
            className={`text-secondary max-w-3xl text-[17px] leading-[30px] max-sm:text-[15px] max-sm:leading-[26px] ${
              expanded ? "" : "max-sm:line-clamp-6"
            }`}
          >
            {config.sections.about.content}
          </p>
          {/* Telefonda uzun matnni yig'ib qo'yamiz */}
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            className="mt-3 text-[14px] font-semibold text-[#915EFF] sm:hidden"
          >
            {expanded ? "Yopish ↑" : "Batafsil o'qish ↓"}
          </button>
        </motion.div>

        {/* ==================== O‘NG TOMON — RASM ==================== */}
        <motion.div
          variants={fadeIn("left", "spring", 0.2, 1)}
          className="flex flex-1 justify-center"
        >
          <Tilt
            tiltMaxAngleX={8}
            tiltMaxAngleY={8}
            glareEnable={true}
            glareMaxOpacity={0.15}
            scale={1.02}
          >
            <div
              className="
                relative
                flex
                h-[480px]
                w-[370px]
                max-sm:h-[360px]
                max-sm:w-[280px]
                items-end
                justify-center
                overflow-hidden
                rounded-[30px]
                bg-[#0d111c]
                shadow-2xl
              "
            >

              {/* Orqa glow */}
              <div
                className="
                  absolute
                  -inset-10
                  rounded-full
                  bg-purple-500/20
                  blur-[80px]
                "
              />

              {/* Rasm */}
              <img
                src={doniyorbek}
                alt="Doniyorbek Normurodov — Full Stack Developer va AI Engineer, IT Park Zomin"
                width={619}
                height={1280}
                className="
                  relative
                  z-10
                  h-full
                  w-full
                  object-cover
                  object-top
                "
              />

              {/* Pastki gradient */}
              <div
                className="
                  absolute
                  bottom-0
                  left-0
                  right-0
                  z-20
                  h-32
                  bg-gradient-to-t
                  from-[#0d111c]
                  to-transparent
                "
              />

            </div>
          </Tilt>
        </motion.div>

      </div>

      {/* ==================== XIZMATLAR ==================== */}
      <div className="mt-20 flex flex-wrap gap-10 max-sm:mt-10 max-sm:grid max-sm:grid-cols-2 max-sm:gap-4">
        {services.map((service, index) => (
          <ServiceCard
            key={service.title}
            index={index}
            {...service}
          />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");