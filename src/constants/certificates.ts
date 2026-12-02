export type TCertificate = {
  title: string;
  issuer: string;
  date: string;
  // Turi: kurs, tanlov, g'oliblik va h.k.
  kind: string;
  // To'liq o'lchamdagi rasm (ochilganda ko'rinadi)
  image: string;
  // Kichik rasm (kartada ko'rinadi)
  thumb: string;
  // Sertifikat raqami (bo'lsa)
  code?: string;
  // Onlayn tekshirish havolasi (bo'lsa)
  verifyUrl?: string;
  // Yuklab olinadigan fayl (asl PDF bo'lsa — shu, bo'lmasa to'liq rasm ishlatiladi)
  file?: string;
};

/**
 * Sertifikatlar ro'yxati.
 * Yangi sertifikat qo'shish:
 *  1) rasmni public/images/certificates/ ga qo'ying (asl PDF bo'lsa — public/certificates/ ga);
 *  2) shu ro'yxatga bitta obyekt qo'shing;
 *  3) "Hammasini yuklab olish" PDF'ini yangilash: python scripts/build_certificates_pdf.py
 */
export const certificates: TCertificate[] = [
  {
    title: "Back-end dasturlash kursi",
    issuer: "IT Park Jizzax filiali · UZCORP",
    date: "10.11.2025",
    kind: "Kurs",
    image: "/images/certificates/it-park-backend-dasturlash-sertifikati.jpg",
    thumb: "/images/certificates/it-park-backend-dasturlash-sertifikati-thumb.jpg",
    code: "ZMT-B-B2751",
  },
  {
    title: "National AI Hackathon: Jizzakh",
    issuer: "Milliy AI hakaton · jamoa bilan ishtirok",
    date: "29.06 – 02.07.2026",
    kind: "Hakaton",
    image: "/images/certificates/national-ai-hackathon-jizzax-2026-sertifikati.jpg",
    thumb: "/images/certificates/national-ai-hackathon-jizzax-2026-sertifikati-thumb.jpg",
    verifyUrl: "https://eventflow.uz/uz/certificates/verify?code=28af4043-fd13-4402-81d4-99d1259b5b8b",
    file: "/certificates/national-ai-hackathon-jizzax-2026-sertifikati.pdf",
  },
];

// Barcha sertifikatlar bitta PDF faylda ("Hammasini yuklab olish" tugmasi uchun)
export const ALL_CERTIFICATES_PDF = "/certificates/Doniyorbek_Normurodov_Sertifikatlar.pdf";
