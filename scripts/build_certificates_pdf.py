"""
Barcha sertifikatlarni bitta PDF faylga yig'adi:
    public/certificates/Doniyorbek_Normurodov_Sertifikatlar.pdf

Tartib va fayllar src/constants/certificates.ts dagi ro'yxatdan olinadi:
  - "file" PDF bo'lsa — asl PDF sahifalari qo'shiladi (vektor, eng tiniq);
  - aks holda "image" rasmi A4 sahifaga joylanadi.

Ishga tushirish (loyiha papkasida):
    pip install pymupdf
    python scripts/build_certificates_pdf.py
"""

import re
import sys
from pathlib import Path

import pymupdf

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
LIST_FILE = ROOT / "src" / "constants" / "certificates.ts"
OUT = PUBLIC / "certificates" / "Doniyorbek_Normurodov_Sertifikatlar.pdf"

A4 = pymupdf.paper_rect("a4")  # 595 x 842 pt


def read_entries():
    text = LIST_FILE.read_text(encoding="utf-8")
    body = text.split("export const certificates", 1)[1]
    entries = []
    for block in re.findall(r"\{(.*?)\n\s*\}", body, flags=re.S):
        get = lambda key: (m.group(1) if (m := re.search(rf'{key}:\s*"([^"]+)"', block)) else None)
        if get("image"):
            entries.append({"title": get("title"), "image": get("image"), "file": get("file")})
    return entries


def add_image_page(doc, path):
    img = pymupdf.open(path)
    w, h = img[0].rect.width, img[0].rect.height
    page_rect = A4 if h >= w else pymupdf.Rect(0, 0, A4.height, A4.width)
    page = doc.new_page(width=page_rect.width, height=page_rect.height)
    margin = 18
    box = pymupdf.Rect(margin, margin, page_rect.width - margin, page_rect.height - margin)
    page.insert_image(box, filename=str(path), keep_proportion=True)


def main():
    entries = read_entries()
    if not entries:
        sys.exit("certificates.ts dan sertifikat topilmadi")

    doc = pymupdf.open()
    for e in entries:
        src = e["file"] or e["image"]
        path = PUBLIC / src.lstrip("/").split("?")[0]
        if not path.exists():
            sys.exit(f"Fayl topilmadi: {path}")
        if path.suffix.lower() == ".pdf":
            doc.insert_pdf(pymupdf.open(path))
        else:
            add_image_page(doc, path)
        print("+", e["title"], "<-", path.name)

    doc.set_metadata({"title": "Doniyorbek Normurodov — Sertifikatlar", "author": "Doniyorbek Normurodov"})
    OUT.parent.mkdir(parents=True, exist_ok=True)
    doc.save(OUT, garbage=4, deflate=True)
    print(f"Tayyor: {OUT.relative_to(ROOT)}  ({doc.page_count} sahifa, {OUT.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
