// Blog sayti manzili
export const BLOG_URL = "https://coder-doniyorbek.github.io/Blog-sayt/";

export type TBlogPost = {
  title: string;
  description: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
};

const img = (id: string) => `https://images.unsplash.com/photo-${id}?w=480&h=320&fit=crop&q=80`;

/**
 * Blogdagi maqolalar (eng yangisi birinchi).
 * Blogga yangi maqola qo'shilsa — shu ro'yxatning boshiga ham qo'shing.
 * Portfolioda faqat birinchi 3 tasi ko'rinadi.
 */
export const blogPosts: TBlogPost[] = [
  {
    title: "Python Backend: REST API yaratishning eng yaxshi usullari",
    description: "FastAPI va Django REST Framework bilan professional API: authentication, pagination va error handling.",
    category: "Python",
    date: "15 Fevral, 2026",
    readTime: "8 daqiqa",
    image: img("1526379095098-d400fd0bf935"),
  },
  {
    title: "Telegram Bot: Avtomatik to'lov tizimini integratsiya qilish",
    description: "Click, Payme va boshqa to'lov tizimlari bilan Telegram bot integratsiyasi, webhook va xavfsizlik.",
    category: "Telegram",
    date: "10 Fevral, 2026",
    readTime: "12 daqiqa",
    image: img("1611746872915-64382b5c76da"),
  },
  {
    title: "LMS Platforma: Student Dashboard arxitekturasi",
    description: "Progress tracking, analytics va real-time yangilanishlar bilan zamonaviy dashboard.",
    category: "LMS",
    date: "5 Fevral, 2026",
    readTime: "10 daqiqa",
    image: img("1460925895917-afdab827c52f"),
  },
  {
    title: "Server Deploy: Oracle Cloud'da bepul VPS sozlash",
    description: "Oracle Cloud Free Tier'da Python loyihalarni deploy qilish: Nginx, SSL va CI/CD.",
    category: "DevOps",
    date: "28 Yanvar, 2026",
    readTime: "15 daqiqa",
    image: img("1558494949-ef010cbdcc31"),
  },
  {
    title: "Admin Panel: Django bilan kuchli boshqaruv tizimi",
    description: "Django Admin'ni moslashtirish, custom dashboard va ruxsatlar tizimi.",
    category: "Python",
    date: "20 Yanvar, 2026",
    readTime: "11 daqiqa",
    image: img("1551288049-bebda4e38f71"),
  },
  {
    title: "Bootstrap 5: Zamonaviy responsive dizayn yaratish",
    description: "Premium UI komponentlar, dark mode va tezlikni oshirish.",
    category: "Frontend",
    date: "15 Yanvar, 2026",
    readTime: "9 daqiqa",
    image: img("1547658719-da2b51169166"),
  },
  {
    title: "Database: PostgreSQL optimizatsiya strategiyalari",
    description: "Query optimization, indexing, connection pooling va caching — real misollar bilan.",
    category: "Database",
    date: "10 Yanvar, 2026",
    readTime: "14 daqiqa",
    image: img("1544383835-bda2bc66a55d"),
  },
  {
    title: "API Security: JWT va OAuth2 implementatsiyasi",
    description: "JWT token'lar, OAuth2 flow va rate limiting — OWASP standartlari asosida.",
    category: "Security",
    date: "5 Yanvar, 2026",
    readTime: "13 daqiqa",
    image: img("1555949963-ff9fe0c870eb"),
  },
  {
    title: "CI/CD: GitHub Actions bilan avtomatik deploy",
    description: "Avtomatik test, build va deploy pipeline, Docker va monitoring.",
    category: "DevOps",
    date: "28 Dekabr, 2025",
    readTime: "10 daqiqa",
    image: img("1618401471353-b98afee0b2eb"),
  },
];
