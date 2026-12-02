import { BrowserRouter } from "react-router-dom";

import {
  About,
  Contact,
  Experience,
  Feedbacks,
  Hero,
  Navbar,
  Tech,
  Works,
  StarsCanvas,
} from "./components";
import { useEffect } from "react";
import { config } from "./constants/config";
import Preloader from "./components/layout/Preloader";
import Footer from "./components/layout/Footer";
import CustomCursor from "./components/layout/CustomCursor";
import Resume from "./components/sections/Resume";
import Certificates from "./components/sections/Certificates";
import Blog from "./components/sections/Blog";

const App = () => {
  useEffect(() => {
    if (document.title !== config.html.title) {
      document.title = config.html.title;
    }
  }, []);

  return (
    <BrowserRouter>
      <Preloader />
      <CustomCursor />
      <div className="bg-primary relative z-0 [overflow-x:clip]">
        <div className="bg-hero-pattern bg-cover bg-center bg-no-repeat">
          <Navbar />
          <Hero />
        </div>
        <About />
        <Experience />
        <Tech />
        <Works />
        <Certificates />
        <Blog />
        <Feedbacks />
        <Resume />
        <div className="relative z-0">
          <Contact />
          <Footer />
          <StarsCanvas />
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;
