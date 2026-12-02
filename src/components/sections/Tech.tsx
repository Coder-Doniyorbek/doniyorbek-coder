import { BallCanvas } from "../canvas";
import TechBallsCanvas from "../canvas/TechBalls";
import { SectionWrapper } from "../../hoc";
import { technologies } from "../../constants";
import { useIsMobile } from "../../hooks/useIsMobile";
import CanvasErrorBoundary from "../layout/CanvasErrorBoundary";
import { Header } from "../atoms/Header";

// WebGL ishlamasa ko'rsatiladigan yengil variant (CSS bilan "suzib" turadi)
const StaticBall = ({ icon, name, index }: { icon: string; name: string; index: number }) => (
  <div
    className="tech-ball flex h-full w-full items-center justify-center rounded-full"
    style={{ animationDelay: `${(index % 5) * 0.4}s` }}
  >
    <img src={icon} alt={name} className="h-1/2 w-1/2 object-contain" loading="lazy" />
  </div>
);

const StaticGrid = () => (
  <div className="flex flex-row flex-wrap justify-center gap-6">
    {technologies.map((technology, index) => (
      <div className="h-20 w-20" key={technology.name}>
        <StaticBall icon={technology.icon} name={technology.name} index={index} />
      </div>
    ))}
  </div>
);

const Tech = () => {
  const isMobile = useIsMobile();

  return (
    <>
      <Header useMotion={true} p="Men ishlatadigan" h2="Texnologiyalar" />

      {isMobile ? (
        // Telefon: barcha sharlar bitta 3D oynada uchib yuradi
        <div className="mt-4">
          <CanvasErrorBoundary fallback={<StaticGrid />}>
            <TechBallsCanvas techs={technologies} />
          </CanvasErrorBoundary>
          <p className="text-secondary mt-1 text-center text-[13px]">
            Sharlarga barmog'ingizni tekkizib ko'ring 👆
          </p>
        </div>
      ) : (
        // Kompyuter: avvalgi ko'rinish o'zgarmagan
        <div className="mt-14 flex flex-row flex-wrap justify-center gap-10">
          {technologies.map((technology, index) => (
            <div className="h-28 w-28" key={technology.name}>
              <CanvasErrorBoundary
                fallback={<StaticBall icon={technology.icon} name={technology.name} index={index} />}
              >
                <BallCanvas icon={technology.icon} />
              </CanvasErrorBoundary>
            </div>
          ))}
        </div>
      )}
    </>
  );
};

export default SectionWrapper(Tech, "tech");
