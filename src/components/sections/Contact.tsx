import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

import { EarthCanvas } from "../canvas";
import { SectionWrapper } from "../../hoc";
import { slideIn } from "../../utils/motion";
import { config } from "../../constants/config";
import { Header } from "../atoms/Header";
import { StatusModal, StatusModalState } from "../atoms/StatusModal";
import Socials from "./Socials";

const INITIAL_STATE = Object.fromEntries(
  Object.keys(config.contact.form).map((input) => [input, ""])
);

const emailjsConfig = {
  // Service va Template ID maxfiy emas; Vercel'da berilmasa shu qiymatlar ishlatiladi.
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_dx2j4ek",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_ipzbnzc",
  autoReplyTemplateId: import.meta.env.VITE_EMAILJS_AUTO_REPLY_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};

const Contact = () => {
  const formRef = useRef<HTMLFormElement | null>(null);

  const [form, setForm] = useState(INITIAL_STATE);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<StatusModalState>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Bo'sh maydonlarni tekshirish
    if (!form.name || !form.email || !form.message) {
      setStatus({
        type: "error",
        title: "Maydonlar to'ldirilmagan",
        text: "Ism, email va xabar maydonlarini to'ldiring.",
      });
      return;
    }

    // EmailJS konfiguratsiyasini tekshirish
    if (
      !emailjsConfig.serviceId ||
      !emailjsConfig.templateId ||
      !emailjsConfig.publicKey
    ) {
      console.error("EmailJS configuration missing:", {
        serviceId: emailjsConfig.serviceId,
        templateId: emailjsConfig.templateId,
        publicKey: emailjsConfig.publicKey
          ? "MAVJUD"
          : "YO'Q",
      });

      setStatus({
        type: "error",
        title: "Xabar yuborilmadi",
        text: "Forma vaqtincha ishlamayapti. Telegram orqali yozing: @doniyorbek_coder",
      });

      return;
    }

    setLoading(true);

    try {
      // ==========================================
      // 1. SENGA XABAR YUBORISH
      // ==========================================
      await emailjs.send(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        {
          name: form.name,
          email: form.email,
          message: form.message,
          title: "Portfolio saytidan yangi xabar",
          time: new Date().toLocaleString("uz-UZ"),
        },
        emailjsConfig.publicKey
      );

      console.log("✅ Asosiy xabar Gmail orqali yuborildi.");

      // ==========================================
      // 2. MIJOZGA AUTO-REPLY YUBORISH
      // ==========================================
      if (emailjsConfig.autoReplyTemplateId) {
        try {
          await emailjs.send(
            emailjsConfig.serviceId,
            emailjsConfig.autoReplyTemplateId,
            {
              name: form.name,
              email: form.email,
              message: form.message,
            },
            emailjsConfig.publicKey
          );

          console.log("✅ Auto-reply mijozga yuborildi.");
        } catch (autoReplyError) {
          // Auto-reply ishlamasa ham asosiy xabar yuborilgan bo'ladi.
          console.error(
            "⚠️ Auto-reply yuborishda xatolik:",
            autoReplyError
          );
        }
      }

      // ==========================================
      // MUVAFFAQIYAT
      // ==========================================
      setStatus({
        type: "success",
        title: "Xabaringiz yuborildi",
        text: `Rahmat, ${form.name}! Tez orada siz bilan bog'lanaman.`,
      });

      // Formani tozalash
      setForm(INITIAL_STATE);
 } catch (error: any) {
  console.error("❌ EMAILJS FULL ERROR:", error);
  console.error("❌ Status:", error?.status);
  console.error("❌ Text:", error?.text);
  console.error("❌ Message:", error?.message);

  setStatus({
    type: "error",
    title: "Xabar yuborilmadi",
    text: "Nimadir xato ketdi. Birozdan keyin qayta urinib ko'ring yoki Telegram orqali yozing: @doniyorbek_coder",
  });
} finally {
  setLoading(false);
}
  };

  return (
    <>
    <StatusModal status={status} onClose={() => setStatus(null)} />
    <Socials />
    <div className="flex flex-col-reverse gap-10 overflow-hidden xl:mt-12 xl:flex-row">
      {/* ==========================================
          CONTACT FORM
      ========================================== */}
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className="bg-black-100 flex-[0.75] rounded-2xl p-8"
      >
        <Header useMotion={false} {...config.contact} />

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="mt-12 flex flex-col gap-8"
        >
          {Object.keys(config.contact.form).map((input) => {
            const { span, placeholder } =
              config.contact.form[
                input as keyof typeof config.contact.form
              ];

            const Component =
              input === "message" ? "textarea" : "input";

            return (
              <label key={input} className="flex flex-col">
                <span className="mb-4 font-medium text-white">
                  {span}
                </span>

                <Component
                  type={input === "email" ? "email" : "text"}
                  name={input}
                  value={form[input]}
                  onChange={handleChange}
                  placeholder={placeholder}
                  required
                  className="bg-tertiary placeholder:text-secondary rounded-lg border-none px-6 py-4 font-medium text-white outline-none"
                  {...(input === "message" && {
                    rows: 7,
                  })}
                />
              </label>
            );
          })}

          <button
            type="submit"
            disabled={loading}
            className="bg-tertiary shadow-primary w-fit rounded-xl px-8 py-3 font-bold text-white shadow-md outline-none transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Yuborilmoqda..." : "Yuborish"}
          </button>
        </form>
      </motion.div>

      {/* ==========================================
          EARTH CANVAS
      ========================================== */}
      <motion.div
        variants={slideIn("right", "tween", 0.2, 1)}
        className="h-[350px] md:h-[550px] xl:h-auto xl:flex-1"
      >
        <EarthCanvas />
      </motion.div>
    </div>
    </>
  );
};

export default SectionWrapper(Contact, "contact");