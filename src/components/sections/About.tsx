import React from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";

import { services } from "../../constants";
import { SectionWrapper } from "../../hoc";
import { fadeIn } from "../../utils/motion";
import { config } from "../../constants/config";
import { Header } from "../atoms/Header";

// Rasm company papkasida
import doniyorbek from "../../assets/company/doniyorbek.jpg";

interface IServiceCard {
  index: number;
  title: string;
  icon: string;
}

const ServiceCard: React.FC<IServiceCard> = ({
  index,
  title,
  icon,
}) => (
  <Tilt
    glareEnable
    tiltEnable
    tiltMaxAngleX={30}
    tiltMaxAngleY={30}
    glareColor="#aaa6c3"
  >
    <div className="max-w-[250px] w-full xs:w-[250px]">
      <motion.div
        variants={fadeIn("right", "spring", index * 0.5, 0.75)}
        className="green-pink-gradient shadow-card w-full rounded-[20px] p-[1px]"
      >
        <div className="bg-tertiary flex min-h-[280px] flex-col items-center justify-evenly rounded-[20px] px-12 py-5">
          <img
            src={icon}
            alt={title}
            className="h-16 w-16 object-contain"
          />

          <h3 className="text-center text-[20px] font-bold text-white">
            {title}
          </h3>
        </div>
      </motion.div>
    </div>
  </Tilt>
);

const About = () => {
  return (
    <>
      <Header
        useMotion={true}
        {...config.sections.about}
      />

      {/* Matn + Rasm */}
      <div className="mt-6 flex items-center gap-12 max-lg:flex-col">

        {/* ==================== CHAP TOMON ==================== */}
        <motion.div
          variants={fadeIn("right", "spring", 0.1, 1)}
          className="flex-1"
        >
          <p className="text-secondary max-w-3xl text-[17px] leading-[30px]">
            {config.sections.about.content}
          </p>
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
                alt="Doniyorbek Normurodov"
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
      <div className="mt-20 flex flex-wrap gap-10 max-sm:justify-center">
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