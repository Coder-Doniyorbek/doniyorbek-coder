import type { IconType } from "react-icons";
import { FaGithub, FaInstagram, FaLinkedinIn, FaTelegramPlane } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export type TSocial = {
  name: string;
  handle: string;
  url: string;
  icon: IconType;
  // Ikonka foni (brend rangi yoki gradient)
  background: string;
  // Kartaga sichqoncha/barmoq kelganda chiqadigan nur rangi
  glow: string;
};

/**
 * Ijtimoiy tarmoqlar ro'yxati.
 * Yangi tarmoq qo'shish uchun shu ro'yxatga bitta obyekt qo'shing
 * (masalan, YouTube: FaYoutube, TikTok: FaTiktok — "react-icons/fa" dan).
 */
export const socials: TSocial[] = [
  {
    name: "Telegram",
    handle: "@doniyorbek_coder",
    url: "https://t.me/doniyorbek_coder",
    icon: FaTelegramPlane,
    background: "linear-gradient(135deg, #2AABEE 0%, #229ED9 100%)",
    glow: "rgba(42, 171, 238, 0.45)",
  },
  {
    name: "Instagram",
    handle: "@_dasturchilife_",
    url: "https://instagram.com/_dasturchilife_/",
    icon: FaInstagram,
    background: "linear-gradient(45deg, #f58529 0%, #dd2a7b 50%, #8134af 100%)",
    glow: "rgba(221, 42, 123, 0.45)",
  },
  {
    name: "GitHub",
    handle: "Coder-Doniyorbek",
    url: "https://github.com/Coder-Doniyorbek",
    icon: FaGithub,
    background: "linear-gradient(135deg, #3b3f46 0%, #16181d 100%)",
    glow: "rgba(255, 255, 255, 0.25)",
  },
  {
    name: "LinkedIn",
    handle: "Doniyorbek Normurodov",
    url: "https://www.linkedin.com/in/doniyorbek-normurodov-694a16376",
    icon: FaLinkedinIn,
    background: "linear-gradient(135deg, #0A66C2 0%, #004182 100%)",
    glow: "rgba(10, 102, 194, 0.5)",
  },
  {
    name: "Email",
    handle: "coderdoniyorbek@gmail.com",
    url: "mailto:coderdoniyorbek@gmail.com",
    icon: MdEmail,
    background: "linear-gradient(135deg, #915EFF 0%, #6b3fd6 100%)",
    glow: "rgba(145, 94, 255, 0.5)",
  },
];
