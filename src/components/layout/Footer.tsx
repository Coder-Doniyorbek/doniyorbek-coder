import { FiArrowUp } from "react-icons/fi";

import { socials } from "../../constants/socials";
import { logo } from "../../assets";

const Footer = () => (
  <footer className="relative z-10 mx-auto max-w-7xl px-6 pb-10 pt-6 sm:px-16">
    <div className="h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />

    <div className="mt-8 flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
      <div className="flex items-center gap-3">
        <img src={logo} alt="" className="h-9 w-9 object-contain" />
        <div>
          <p className="text-[16px] font-bold text-white">Doniyorbek Normurodov</p>
          <p className="text-secondary text-[13px]">Full Stack Developer · AI Engineer</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {socials.map(({ name, url, icon: Icon, background }) => (
          <a
            key={name}
            href={url}
            target={url.startsWith("mailto:") ? undefined : "_blank"}
            rel="noopener noreferrer"
            aria-label={name}
            title={name}
            className="footer-social flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-all duration-300 hover:-translate-y-1 hover:border-transparent"
            style={{ ["--bg" as string]: background }}
          >
            <Icon className="relative z-10 h-5 w-5" />
          </a>
        ))}
      </div>
    </div>

    <div className="text-secondary mt-8 flex flex-col items-center gap-3 text-center text-[13px] sm:flex-row sm:justify-between sm:text-left">
      <p>© {new Date().getFullYear()} Doniyorbek Normurodov. Barcha huquqlar himoyalangan.</p>
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="flex items-center gap-2 font-medium text-white/80 transition-colors hover:text-white"
      >
        Yuqoriga <FiArrowUp />
      </button>
    </div>
  </footer>
);

export default Footer;
