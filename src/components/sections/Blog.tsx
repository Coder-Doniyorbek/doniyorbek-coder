import { motion } from "framer-motion";
import { FiArrowUpRight, FiBookOpen, FiCalendar, FiClock } from "react-icons/fi";

import { SectionWrapper } from "../../hoc";
import { Header } from "../atoms/Header";
import { fadeIn } from "../../utils/motion";
import { BLOG_URL, blogPosts } from "../../constants/blog";

/**
 * Blog bo'limi: blog saytini qisqacha tanishtiradi.
 * So'nggi 3 ta maqola + "Blogga o'tish" tugmasi (blog yangi oynada ochiladi).
 */

const LATEST = 3;

const Blog = () => {
  const latest = blogPosts.slice(0, LATEST);
  const topics = new Set(blogPosts.map((p) => p.category)).size;

  return (
    <div className="blog-panel relative overflow-hidden rounded-[32px] border border-white/10 p-10 max-sm:rounded-3xl max-sm:p-5">
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:gap-14">
        {/* Chap tomon */}
        <div>
          <Header useMotion={true} p="Maqolalarim" h2="Blog" />
          <motion.p
            variants={fadeIn("", "", 0.1, 1)}
            className="text-secondary mt-4 max-w-md text-[16px] leading-[28px] max-sm:text-[14px] max-sm:leading-[24px]"
          >
            Backend, Telegram botlar, DevOps va zamonaviy texnologiyalar haqida o'z tajribamdan foydali maqolalar
            yozaman.
          </motion.p>

          <motion.div variants={fadeIn("up", "spring", 0.2, 0.75)} className="mt-6 flex gap-3 max-sm:hidden">
            <span className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
              <span className="block text-[24px] font-black leading-none text-white">{blogPosts.length}</span>
              <span className="text-secondary text-[12px]">maqola</span>
            </span>
            <span className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
              <span className="block text-[24px] font-black leading-none text-white">{topics}</span>
              <span className="text-secondary text-[12px]">yo'nalish</span>
            </span>
          </motion.div>

          <motion.a
            variants={fadeIn("up", "spring", 0.3, 0.75)}
            href={BLOG_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="blog-cta group mt-8 inline-flex items-center gap-3 rounded-2xl px-6 py-4 font-bold text-white max-sm:hidden"
          >
            <FiBookOpen className="h-5 w-5" />
            Blogga o'tish
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 transition-transform duration-300 group-hover:rotate-45">
              <FiArrowUpRight />
            </span>
          </motion.a>
        </div>

        {/* O'ng tomon: so'nggi maqolalar */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeIn("up", "spring", 0.15, 0.75)}
          className="flex flex-col gap-4"
        >
          <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-[#c9b3ff]">So'nggi maqolalar</p>
          {latest.map((post, i) => (
            <a
              key={post.title}
              href={`${BLOG_URL}#blog`}
              target="_blank"
              rel="noopener noreferrer"
              className={`blog-item group flex items-center gap-5 rounded-2xl border border-white/10 bg-[#0d0b22]/80 p-3 pr-5 max-sm:gap-3 max-sm:pr-3 ${
                i >= 2 ? "max-sm:hidden" : ""
              }`}
            >
              <div className="relative h-[92px] w-[130px] shrink-0 overflow-hidden rounded-xl max-sm:h-[72px] max-sm:w-[84px]">
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="min-w-0 flex-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#f272c8]">{post.category}</span>
                <h3 className="mt-1 line-clamp-2 text-[16px] font-bold leading-snug text-white max-sm:text-[14px]">
                  {post.title}
                </h3>
                <div className="text-secondary mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px]">
                  <span className="flex items-center gap-1.5">
                    <FiCalendar /> {post.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <FiClock /> {post.readTime}
                  </span>
                </div>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/5 text-white transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#915EFF] max-sm:hidden">
                <FiArrowUpRight />
              </span>
            </a>
          ))}
          <a
            href={BLOG_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-secondary mt-1 self-end text-[14px] font-semibold transition hover:text-white max-sm:hidden"
          >
            Barcha {blogPosts.length} ta maqola →
          </a>
          {/* Telefonda: katta tugma pastda */}
          <a
            href={BLOG_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="blog-cta mt-1 flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl px-4 py-4 text-[15px] font-bold text-white sm:hidden"
          >
            <FiBookOpen className="h-5 w-5" />
            Blogga o'tish ({blogPosts.length} ta maqola)
            <FiArrowUpRight />
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default SectionWrapper(Blog, "blog");
