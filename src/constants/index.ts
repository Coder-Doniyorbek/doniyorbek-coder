import type {
  TNavLink,
  TService,
  TTechnology,
  TExperience,
  TTestimonial,
  TProject,
} from "../types";

import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  threejs,
  startup,
} from "../assets";

export const navLinks: TNavLink[] = [
  {
    id: "about",
    title: "Men haqimda",
  },
  {
    id: "work",
    title: "Loyihalarim",
  },
  {
    id: "resume",
    title: "Rezyume",
  },
  {
    id: "contact",
    title: "Bog'lanish",
  },
  {
    id: "blog-link",
    title: "Blog",
    href: "https://coder-doniyorbek.github.io/Blog-sayt/",
  },
];

const services: TService[] = [
  {
    title: "Web Dasturchi",
    icon: web,
  },
  {
    title: "Telegram Bot Dasturchisi",
    icon: mobile,
  },
  {
    title: "Backend Dasturchi",
    icon: backend,
  },
  {
    title: "Yosh StartUpchi",
    icon: creator,
  },
];

const technologies: TTechnology[] = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "docker",
    icon: docker,
  },
];

const experiences: TExperience[] = [
    {
    title: "Yosh StartUpchi",
    companyName: "StartUP Base",
    icon: startup,
    iconBg: "#0d3e5f",
    date: "Yanvar 2023 - Hozirgi vaqtgacha",
    points: [
      "Texnologiya va innovatsion g‘oyalar asosida real raqamli mahsulotlar yaratishga qiziqadigan yosh startupchiman.",
      " Dasturlash va AI bo‘yicha bilimlarimdan foydalanib, o‘z g‘oyalarimni zamonaviy web-platformalar va ilovalarga aylantiraman.",
      "Startup loyihalarim:",
      "Vimora — raqamli xizmatlar va buyurtmalar platformasi",
      "UstozTop AI — AI asosidagi ta’lim platformasi",
      "EDU AI — AI va 3D texnologiyalarga asoslangan ta’lim platformasi",
      "ASTRA X AI — shaxsiy AI yordamchi"
    ],
  },
  {
    title: "Backend Dasturchi",
    companyName: "IT Park Zomin",
    icon: backend,
    iconBg: "#383E56",
    date: "May 2024 - Hozirgi vaqtgacha",
    points: [
       "Python va tegishli backend texnologiyalar yordamida server va API-larni ishlab chiqish va qo‘llab-quvvatlash.",
        "Ma’lumotlar bazalari (MySQL, PostgreSQL, MongoDB) bilan ishlash va ularni optimallashtirish.",
        "Server tomonidagi logika, autentifikatsiya va avtorizatsiya jarayonlarini yaratish va boshqarish.",
        "Kodlarni tekshirishda ishtirok etish, unit test yozish va jamoaga konstruktiv fikr-mulohaza berish."
    ],
  },
  {
    title: "Web Dasturchi",
    companyName: "Mohirdev",
    icon: web,
    iconBg: "#E6DEDD",
    date: "Aprel 2025 - Hozirgi vaqtgacha",
    points: [
      "Web ilovalarini React.js va boshqa tegishli texnologiyalar yordamida ishlab chiqish va qo‘llab-quvvatlash.",
      "Dizaynerlar, mahsulot menejerlari va boshqa dasturchilar bilan birgalikda yuqori sifatli mahsulotlar yaratish uchun hamkorlik qilish.",
      "Moslashuvchan dizaynni amalga oshirish va turli brauzerlar bilan moslikni ta'minlash.",
      "Kodlarni ko'rib chiqishda ishtirok etish va boshqa dasturchilarga konstruktiv fikr-mulohaza berish.",
    ],
  },
  {
    title: "Telegram Bot Dasturchi",
    companyName: "Mustaqil loyihalar",
    icon: mobile,
    iconBg: "#0d70cc",
    date: "Yanvar 2022 - Hozirgi vaqtgacha",
    points: [
      "Telegram botlarini ishlab chiqish va qo‘llab-quvvatlash.",
      "Foydalanuvchi tajribasini yaxshilash uchun bot interfeysini loyihalash.",
      "Botning ishlashini ta'minlash uchun server va API-larni integratsiya qilish.",
      "Kodlarni ko'rib chiqishda ishtirok etish va boshqa dasturchilarga konstruktiv fikr-mulohaza berish.",
    ],
  },
  {
    title: "AI Dasturchi",
    companyName: "Mustaqil loyihalar",
    icon: creator,
    iconBg: "#E6DEDD",
    date: "Yanvar 2023 - Hozirgi vaqtgacha",
    points: [
      "Sun'iy intellekt va mashinani o'rganish modellarini ishlab chiqish va qo‘llab-quvvatlash.",
      "AI modellarini samarali ishlashi uchun optimallashtirish va sozlash.",
      "AI modellarini turli ilovalarga integratsiya qilish.",
      "Katta hajmdagi ma'lumotlarni tahlil qilish va modellarni o'qitish uchun algoritmlarni yaratish.",
    ],
  },
  
];

const testimonials: TTestimonial[] = [
  {
    testimonial:
      "ASTRA X juda zo'r ovozli yordamchi. Men uni kundalik vazifalarimni bajarishda ishlatdim va u juda foydali bo'ldi. U har doim o'z vaqtida javob berdi va mening barcha ehtiyojlarimni qondirdi.",
    name: "Rasul Karimov",
    designation: "Frontend Dasturchi",
    company: "rasuldev",
    image: "https://i.pinimg.com/originals/fc/15/c2/fc15c272ac709ac76e60d0898f65c3b6.png",
  },
  {
    testimonial:
      "ChatGPT bot bilan ishlash juda yoqimli va samarali bo'ldi. U har doim o'z vaqtida yordam berdi va bizning barcha ehtiyojlarimizni qondirdi.",
    name: "Aliya Tursunova",
    designation: "Loyiha Menejeri",
    company: "Startup XYZ",
    image: "https://cdn3d.iconscout.com/3d/premium/thumb/user-3d-icon-png-download-4124795@0.png",
  },
  {
    testimonial:
      "Vimora platformasi bu juda zo'r! Unda juda ko'p dizaynlar va shablonlar mavjud, bu esa bizning tadbirimizni yanada maxsus va esda qolarli qiladi.",
    name: "Sardor Islomov",
    designation: "Yosh Dasturchi",
    company: "itsardor",
    image: "https://yt3.googleusercontent.com/ytc/AIdro_n--sa-uCcjdWU6sfGX0jtklYzPeChadikSxmSkUJodFA=s900-c-k-c0x00ffffff-no-rj",
  },
];

const projects: TProject[] = [
    {
    name: "Yosh StartUpchi",
    description:
      "Men Doniyorbek Normurodov Zomin tumanida o'tkazilgan Ideaton startaplar tanlovining individual yo'nalishida 1-o'rinni qo'lga kiritdim. Ushbu tanlovda men o'z startap g'oyamni taqdim etdim va hakamlar hay'ati tomonidan eng innovatsion va amalga oshirilishi mumkin bo'lgan loyiha sifatida tan olindi.",
    tags: [
      {
        name: "startup",
        color: "blue-text-gradient",
      },
      {
        name: "ideathon",
        color: "green-text-gradient",
      },
      {
        name: "g'olib",
        color: "pink-text-gradient",
      },
    ],
    image: "/images/projects/ideaton-startup-tanlovi-golibi.jpg?v=2",
    sourceCodeLink: "https://gov.uz/oz/zomin/news/view/160109",
  },
    {
    name: "AI Hackathon",
    description:
      "Men o'z jamoam bilan birga Jizzax National AI Hackathon 2026 tanlovida ishtirok etdim va o'z bilim va ko'nikmalarimni oshirdim. Ushbu tanlovda biz sun'iy intellekt va zamonaviy texnologiyalarni qo'llab, innovatsion yechimlar yaratishga harakat qildik. Bunday tanlovlarda birgalikda ishlash juda foydali bo'ldi.",
    tags: [
      {
        name: "ai",
        color: "blue-text-gradient",
      },
      {
        name: "hackathon",
        color: "green-text-gradient",
      },
      {
        name: "jamoa",
        color: "pink-text-gradient",
      },
    ],
    image: "/images/projects/jizzax-ai-hackathon-2026-sertifikat.jpg?v=2",
    sourceCodeLink: "https://eventflow.uz/uz/certificates/verify?code=28af4043-fd13-4402-81d4-99d1259b5b8b",
  },
  {
    name: "ChatGPT 5_bot",
    description:
      "Bu bot ChatGPT 5 modeliga asoslangan bo'lib, foydalanuvchilarga tabiiy tilni tushunish va javob berish imkonini beradi. U turli sohalarda, jumladan mijozlarga xizmat ko'rsatish, kontent yaratish va shaxsiy yordam kabi vazifalarni bajarishda yordam berishi mumkin.",
    tags: [
      {
        name: "aiogram",
        color: "blue-text-gradient",
      },
      {
        name: "python",
        color: "green-text-gradient",
      },
      {
        name: "openai",
        color: "pink-text-gradient",
      },
    ],
    image: "/images/projects/chatgpt-telegram-bot.jpg?v=2",
    sourceCodeLink: "https://t.me/Uz_ChatGPT_AI_bot",
  },
  {
    name: "ASTRA X Ovozli Yordamchi",
    description:
      "ASTRA X - bu ovozli yordamchi dastur bo'lib, foydalanuvchilarga kundalik vazifalarni bajarishda yordam beradi. U ovozli buyruqlarni tushunish va javob berish qobiliyatiga ega bo'lib, shaxsiy yordamchi sifatida ishlaydi.",
    tags: [
      {
        name: "python",
        color: "blue-text-gradient",
      },
      {
        name: "pyttsx3",
        color: "green-text-gradient",
      },
      {
        name: "tts",
        color: "pink-text-gradient",
      },
    ],
    image: "/images/projects/astra-x-ovozli-yordamchi.jpg?v=2",
    sourceCodeLink: "https://github.com/Coder-Doniyorbek",
  },
  {
    name: "Rassom AI_Bot",
    description:
      "Rassom AI_Bot - bu foydalanuvchilarga matnli tavsiflar asosida tasvirlar yaratishga imkon beruvchi Telegram botidir. U ilg'or sun'iy intellekt modellaridan foydalanib, foydalanuvchilarning ijodiy g'oyalarini jonli tasvirlarga aylantiradi.",
    tags: [
      {
        name: "aiogram",
        color: "blue-text-gradient",
      },
      {
        name: "telebot",
        color: "green-text-gradient",
      },
      {
        name: "infip",
        color: "pink-text-gradient",
      },
    ],
    image: "/images/projects/rassom-ai-telegram-bot.jpg?v=2",
    sourceCodeLink: "https://t.me/Rassom_Chizadigan_AI_bot",
  },
  {
    name: "Vimora Platformasi",
    description:
      "Vimora - bu sizning baxtli kuningizni elektron tarzda taklifnoma qilish imkonini beruvchi platformadir. Ushbu platforma foydalanuvchilarga o'zlarining shaxsiy elektron taklifnomalarini yaratish va ularni do'stlari va oilasi bilan baham ko'rish imkonini beradi.",
    tags: [
      {
        name: "web",
        color: "blue-text-gradient",
      },
      {
        name: "platforma",
        color: "green-text-gradient",
      },
      {
        name: "taklifnoma",
        color: "pink-text-gradient",
      },
    ],
    image: "/images/projects/vimora-elektron-taklifnoma-platformasi.jpg?v=2",
    sourceCodeLink: "https://github.com/Coder-Doniyorbek",
  },
];

export { services, technologies, experiences, testimonials, projects };
