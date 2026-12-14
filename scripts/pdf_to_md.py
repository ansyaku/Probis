#!/usr/bin/env python3
"""
Publication-grade PDF-to-Structured-Markdown converter for Indonesian regulations.
Fixes:
- Proper cross-block & cross-page paragraph reflow (no broken 1-line paragraphs!)
- Clean Indonesian legal list hierarchy: (1), 1., a., 1), a) with zero double bullets
- Full multi-line BSrE & JDIH watermark/footer stripping
- Clean vector table extraction without text duplication
- OCR typo cleanup
"""

import os
import re
import pymupdf


WATERMARK_PATTERNS = [
    r"^\s*-\s*\d+\s*-\s*$",
    r"^\s*www\.peraturan\.go\.id\s*$",
    r"^\s*jdih\.kemenkeu\.go\.id\s*$",
    r"^\s*www\.jdih\.kemenkeu\.go\.id\s*$",
    r"^\s*jdih\.menpan\.go\.id\s*$",
    r"^\s*www\.djpp\.kemenkumham\.go\.id\s*$",
    r"^\s*\d{4},\s*No\.\s*\d+\s*$",
    r"^\s*SK\s+No\s+\d+\s*[A-Z]?\s*$",
    r"^\s*P\s*R[\.\s]*E\s*S[!I1L\.\s]*D\s*E\s*N\s+R\s*E\s*P\s*U\s*B\s*[LI1U]\s*K\s+I\s*N\s*D\s*O\s*N\s*E\s*S[!I1L\.\s]*A\s*$",
    r"^\s*P\s*R[\.\s]*E\s*S[!I1L\.\s]*D\s*E\s*N\s*$",
    r"^\s*R\s*E\s*P\s*U\s*B\s*[LI1U]\s*K\s+I\s*N\s*D\s*O\s*N\s*E\s*S[!I1L\.\s]*A\s*$",
    r"^\s*KEMENTERIAN\s+KEUANGAN\s+REPUBLIK\s+INDONESIA\s*$",
    r".*sertifikat\s+elektronik.*BSrE.*",
    r".*pindai\s+QR\s+Code.*",
    r".*satu\.kemenkeu\.go\.id.*",
    r".*tte\.komdigi\.go\.id.*",
    r"^\s*Balai\s+Besar\s+Sertifikasi\s+Elektronik.*$",
    r"^\s*elektronik,\s*silakan\s+pindai.*$",
    r"^\s*tangan\s+elektronik,\s*silakan\s+pindai.*$",
]
WATERMARK_RE = [re.compile(p, re.IGNORECASE) for p in WATERMARK_PATTERNS]


def clean_ocr_text(text: str) -> str:
    text = re.sub(r"\b2[Oo0][lI1]([0-9])\b", r"201\1", text)
    text = re.sub(r"\b2[Oo0]2([Oo0])\b", "2020", text)
    text = re.sub(r"\b2[Oo0]2([0-9])\b", r"202\1", text)
    text = re.sub(r"\b19([0-9])[Oo]\b", r"19\g<1>0", text)
    text = re.sub(r"\bNomor\s+[I1l][I1l]\b", "Nomor 11", text)
    text = re.sub(r"\bNOMOR\s+[I1l][I1l]\b", "NOMOR 11", text)
    text = text.replace("MENTER!", "MENTERI")
    text = text.replace("PRES!DEN", "PRESIDEN")
    text = text.replace("REPUBUK", "REPUBLIK")
    text = text.replace("UNDANG.UNDANG", "UNDANG-UNDANG")
    text = text.replace("INIX)NESIA", "INDONESIA")
    text = text.replace("sesua1", "sesuai")
    text = text.replace("prms1p", "prinsip")
    text = text.replace("\u0414", "").replace("\u047c", "").replace("\u0416", "")
    text = text.replace("\u00a0", " ")
    return text


def is_watermark_line(line: str) -> bool:
    s = line.strip()
    if not s:
        return False
    return any(rx.match(s) for rx in WATERMARK_RE)


def format_md_table(rows: list) -> str:
    if not rows:
        return ""
    cleaned = []
    for row in rows:
        c_row = []
        for cell in row:
            val = "" if cell is None else str(cell)
            val = clean_ocr_text(val)
            val = re.sub(r"\s*\n\s*", " ", val).strip()
            val = re.sub(r"\s{2,}", " ", val)
            val = val.replace("|", "\\|")
            c_row.append(val)
        if any(c_row):
            cleaned.append(c_row)
    if not cleaned:
        return ""

    non_empty_counts = [sum(1 for x in r if x) for r in cleaned]
    if len(set(non_empty_counts)) == 1 and non_empty_counts[0] >= 2 and non_empty_counts[0] < len(cleaned[0]):
        cleaned = [[x for x in r if x] for r in cleaned]
    else:
        ncols = max(len(r) for r in cleaned)
        for r in cleaned:
            while len(r) < ncols:
                r.append("")
        keep_cols = [c for c in range(ncols) if any(r[c] for r in cleaned)]
        if not keep_cols:
            return ""
        cleaned = [[r[c] for c in keep_cols] for r in cleaned]

    ncols = max(len(r) for r in cleaned)
    if ncols < 2:
        return ""
    for r in cleaned:
        while len(r) < ncols:
            r.append("")

    header = cleaned[0]
    body = cleaned[1:] if len(cleaned) > 1 else []
    lines = [
        "| " + " | ".join(header) + " |",
        "| " + " | ".join(["---"] * ncols) + " |",
    ]
    for r in body:
        lines.append("| " + " | ".join(r) + " |")
    return "\n".join(lines)


def bbox_overlaps(b1, b2, tol=6.0) -> bool:
    x0, y0, x1, y1 = b1
    tx0, ty0, tx1, ty1 = b2[0] - tol, b2[1] - tol, b2[2] + tol, b2[3] + tol
    ix0 = max(x0, tx0)
    iy0 = max(y0, ty0)
    ix1 = min(x1, tx1)
    iy1 = min(y1, ty1)
    if ix1 <= ix0 or iy1 <= iy0:
        return False
    inter = (ix1 - ix0) * (iy1 - iy0)
    area = max((x1 - x0) * (y1 - y0), 1.0)
    return (inter / area) >= 0.35


def extract_page_elements(page, extract_tables=True):
    table_items = []
    table_bboxes = []

    if extract_tables:
        try:
            tabs = page.find_tables()
            if tabs and tabs.tables:
                for t in tabs.tables:
                    data = t.extract()
                    if data and len(data) >= 2 and max(len(r) for r in data) >= 2:
                        md_tab = format_md_table(data)
                        if md_tab:
                            table_bboxes.append(t.bbox)
                            table_items.append((t.bbox[1], t.bbox[0], "table", md_tab))
        except Exception:
            pass

    text_items = []
    blocks = page.get_text("blocks")
    for b in blocks:
        x0, y0, x1, y1, txt, bno, btype = b
        if btype != 0:
            continue
        if any(bbox_overlaps((x0, y0, x1, y1), tb) for tb in table_bboxes):
            continue
        txt_clean = clean_ocr_text(txt)
        lines = [ln.strip() for ln in txt_clean.splitlines() if ln.strip() and not is_watermark_line(ln)]
        # Baris berisi angka saja = nomor halaman hanya bila berdiri sendiri di satu blok.
        # Di tengah blok, angka itu bagian kalimat ("Pasal / 5 / ayat (1)"), jangan dibuang.
        if len(lines) == 1 and re.fullmatch(r"\d+", lines[0]):
            continue
        if not lines:
            continue
        text_items.append((y0, x0, "text", "\n".join(lines)))

    all_items = table_items + text_items
    all_items.sort(key=lambda item: (round(item[0], 1), round(item[1], 1)))
    return all_items


STRUCTURAL_START_RE = re.compile(
    r"^("
    r"BAB\s+[IVXLCDM]+\b|"
    r"Bagian\s+(Kesatu|Kedua|Ketiga|Keempat|Kelima|Keenam|Ketujuh|Kedelapan|Kesembilan|Kesepuluh|Kesebelas|Keduabelas|Ketigabelas)\b|"
    r"Paragraf\s+\d+\b|"
    r"Pasal\s+\d+[A-Z]?\b|"
    r"LAMPIRAN(\s+[IVXLCDM\d]+)?\b|"
    r"PENJELASAN\b|"
    r"\(\d+\)(\s+|$)|"
    r"[a-z]\.\s+|"
    r"\d+\.\s+|"
    r"\d{1,2}\)\s+|"
    r"[a-z]\)\s+|"
    r"[IVXLCDM]+\.\s+|"
    r"[A-Z]\.\s+|"
    r"(Menimbang|Mengingat|MEMUTUSKAN|Menetapkan|KESATU|KEDUA|KETIGA|KEEMPAT|KELIMA|KEENAM|KETUJUH)\b|"
    r"(Ditetapkan|Diundangkan|LEMBARAN|BERITA|TAMBAHAN|Ditandatangani|Salinan|Agar\s+setiap)\b|"
    r"(Yth\.|Dari|Sifat|Hal|Tanggal|Tembusan|NOTA\s+DINAS)\b|"
    r"(MENTERI|PRESIDEN|INSPEKTUR\s+JENDERAL|KEPALA\s+BADAN|DIREKTUR\s+JENDERAL)\b"
    r")"
)

# Standalone marker lines like "(1)" or "a." or "1." that PDF splits onto their own line before the text
BARE_MARKER_RE = re.compile(r"^(\(\d+\)|[a-z]\.|\d+\.|\d+\)|[a-z]\)|[IVXLCDM]+\.|[A-Z]\.|:)$")


def is_all_caps_heading(s: str) -> bool:
    letters = [c for c in s if c.isalpha()]
    return len(letters) >= 4 and all(c.isupper() for c in letters)


def ends_sentence(s: str) -> bool:
    s = s.rstrip()
    return bool(s) and s[-1] in ".;:!"


def format_legal_markdown(raw_elements: list) -> str:
    out_parts = []
    line_buf = []

    def flush_lines():
        nonlocal line_buf
        if not line_buf:
            return

        # Step 1: Attach bare markers like "(1)" or "a." or ":" to the following line
        merged_markers = []
        i = 0
        n = len(line_buf)
        while i < n:
            cur = line_buf[i].strip()
            if not cur:
                i += 1
                continue
            if BARE_MARKER_RE.match(cur) and i + 1 < n:
                nxt = line_buf[i + 1].strip()
                if cur == ":" and merged_markers:
                    merged_markers[-1] = merged_markers[-1] + " : " + nxt
                else:
                    merged_markers.append(cur + " " + nxt)
                i += 2
                continue
            merged_markers.append(cur)
            i += 1

        # Step 2: Walk lines and reflow paragraphs cleanly
        paras = []
        i = 0
        n = len(merged_markers)
        while i < n:
            ln = merged_markers[i]

            # BAB heading
            if re.match(r"^BAB\s+[IVXLCDM]+$", ln):
                title_parts = []
                j = i + 1
                while j < n and is_all_caps_heading(merged_markers[j]) and not re.match(r"^(BAB|Bagian|Paragraf|Pasal|LAMPIRAN)\b", merged_markers[j]):
                    title_parts.append(merged_markers[j])
                    j += 1
                paras.append(f"## {ln} — {' '.join(title_parts)}" if title_parts else f"## {ln}")
                i = j
                continue

            # Bagian heading
            if re.match(r"^Bagian\s+(Kesatu|Kedua|Ketiga|Keempat|Kelima|Keenam|Ketujuh|Kedelapan|Kesembilan|Kesepuluh|Kesebelas|Keduabelas|Ketigabelas)$", ln):
                title_parts = []
                j = i + 1
                while j < n and not STRUCTURAL_START_RE.match(merged_markers[j]) and len(title_parts) < 2:
                    title_parts.append(merged_markers[j])
                    j += 1
                paras.append(f"### {ln} — {' '.join(title_parts)}" if title_parts else f"### {ln}")
                i = j
                continue

            # Paragraf heading
            if re.match(r"^Paragraf\s+\d+$", ln):
                title_parts = []
                j = i + 1
                if j < n and not STRUCTURAL_START_RE.match(merged_markers[j]):
                    title_parts.append(merged_markers[j])
                    j += 1
                paras.append(f"#### {ln} — {' '.join(title_parts)}" if title_parts else f"#### {ln}")
                i = j
                continue

            # Pasal heading
            if re.match(r"^Pasal\s+\d+[A-Z]?$", ln):
                paras.append(f"### {ln}")
                i += 1
                continue

            # Lampiran heading
            if re.match(r"^LAMPIRAN(\s+[IVXLCDM\d]+)?$", ln):
                paras.append(f"---\n\n## {ln}")
                i += 1
                continue

            # Penjelasan heading
            if ln == "PENJELASAN":
                paras.append("---\n\n## PENJELASAN")
                i += 1
                continue

            # All-caps standalone header block (e.g. PERATURAN MENTERI KEUANGAN...)
            if is_all_caps_heading(ln) and len(ln) < 95:
                caps_buf = [ln]
                j = i + 1
                while j < n and is_all_caps_heading(merged_markers[j]) and len(merged_markers[j]) < 95:
                    if re.match(r"^(BAB|LAMPIRAN|PENJELASAN|MEMUTUSKAN|NOTA\s+DINAS)\b", merged_markers[j]):
                        break
                    caps_buf.append(merged_markers[j])
                    j += 1
                paras.append("**" + " ".join(caps_buf) + "**")
                i = j
                continue

            # Regular paragraph or legal list item: keep joining wrapped continuation lines!
            buf = [ln]
            j = i + 1
            while j < n:
                nxt = merged_markers[j]
                if STRUCTURAL_START_RE.match(nxt):
                    break
                if is_all_caps_heading(nxt) and len(nxt) < 95:
                    break
                # Stop after complete sentence if previous line is a short closing/metadata line
                prev = buf[-1]
                if prev.endswith(":") or (ends_sentence(prev) and len(prev) < 62 and nxt[0].isupper()):
                    break
                # Join hyphenated split word
                if prev.endswith("-") and not prev.endswith(" -") and nxt and nxt[0].islower():
                    buf[-1] = prev[:-1] + nxt
                else:
                    buf.append(nxt)
                j += 1

            merged = re.sub(r"\s{2,}", " ", " ".join(buf)).strip()
            # Split inline (2), (3) if accidentally glued after sentence end
            merged = re.sub(r"([.;])\s+(\(\d+\)\s+[A-Z])", r"\1\n\n\2", merged)
            paras.append(merged)
            i = j

        out_parts.append("\n\n".join(p for p in paras if p.strip()))
        line_buf = []

    for kind, content in raw_elements:
        if kind == "table":
            flush_lines()
            out_parts.append(content)
        else:
            for ln in content.splitlines():
                if ln.strip():
                    line_buf.append(ln.strip())

    flush_lines()
    result = "\n\n".join(p for p in out_parts if p.strip())
    result = re.sub(r"\n{3,}", "\n\n", result)
    return result.strip() + "\n"


def convert_pdf(pdf_path: str, out_path: str, meta: dict, extract_tables: bool = True, table_from_page: int = 1):
    doc = pymupdf.open(pdf_path)
    raw_elements = []
    for i, page in enumerate(doc):
        use_tabs = extract_tables and ((i + 1) >= table_from_page)
        elems = extract_page_elements(page, extract_tables=use_tabs)
        for _, _, kind, content in elems:
            raw_elements.append((kind, content))

    body_md = format_legal_markdown(raw_elements)

    if meta.get("kategori") != "nota-dinas":
        # Start directly at official title (strip SALINAN, logo, kop lembaga, BERITA NEGARA)
        start_re = re.compile(
            r"(UNDANG-UNDANG|PERATURAN\s+(PEMERINTAH|PRESIDEN|MENTERI|BADAN|INSPEKTUR\s+JENDERAL)|KEPUTUSAN\s+(MENTERI|INSPEKTUR\s+JENDERAL)|SURAT\s+EDARAN)",
            re.IGNORECASE,
        )
        m_start = start_re.search(body_md[:900])
        if m_start:
            prefix = body_md[:m_start.start()]
            rest = body_md[m_start.start():]
            last_line = prefix.splitlines()[-1] if prefix.splitlines() else ""
            if "**" in last_line and not prefix.rstrip().endswith("**"):
                rest = "**" + rest
            body_md = rest

        # Split DENGAN RAHMAT TUHAN YANG MAHA ESA & enacting authority onto their own lines
        body_md = re.sub(
            r"\s*(DENGAN\s+RAHMAT\s+TUHAN\s+YANG\s+MAHA\s+ESA)\s*",
            r"**\n\n**\1**\n\n**",
            body_md,
            count=1,
        )
        body_md = re.sub(r"\*{3,}", "**", body_md)
        body_md = re.sub(r"(?m)^\*\*\s*\*\*$", "", body_md)
        body_md = re.sub(
            r"\s+(PRESIDEN REPUBLIK INDONESIA,|MENTERI [A-Z\s]+,|INSPEKTUR JENDERAL,|KEPALA BADAN [A-Z\s]+,)\*\*",
            r"**\n\n**\1**",
            body_md,
            count=1,
        )
        # Strip OCR-garbled running page headers (PRESIDEN REPUBLIK INDONESIA without comma)
        body_md = re.sub(r"(?m)^\*{0,2}\s*P[^,\n]{0,14}N\s+R[^,\n]{0,12}K\s+I[^,\n]{0,14}A\s*\*{0,2}\s*$", "", body_md)
        body_md = re.sub(r"P[^,\n]{0,14}N\s+R[^,\n]{0,12}K\s+I[^,\n]{0,14}A\s+(?=BAB\b|Pasal\b|Bagian\b)", "", body_md)
        body_md = re.sub(r"\bBAB([IVXLCDM]+)\b", r"BAB \1", body_md)

        # Ensure Menimbang / Mengingat / Menetapkan start on their own bold line
        body_md = re.sub(r"(?m)^(Menimbang|Mengingat|Menetapkan)\s*:\s*(1\.|a\.)\s*\n\n+", r"**\1:**\n\n\2 ", body_md)
        body_md = re.sub(r"(?m)^(Menimbang|Mengingat|Menetapkan)\s*:\s*(.+)$", r"**\1:**\n\n\2", body_md)
        body_md = re.sub(r"(?m)^(Menimbang|Mengingat|Menetapkan)\s*:\s*$", r"**\1:**", body_md)
        body_md = re.sub(
            r"\*\*Menetapkan:\*\*\s*\n+([\s\S]{10,450}?)\n+(## BAB\b|### Pasal\b|KESATU\b)",
            lambda m: "**Menetapkan:**\n\n" + re.sub(r"\s+", " ", re.sub(r"\*\*", "", m.group(1))).strip() + "\n\n" + m.group(2),
            body_md,
            count=1,
        )
        body_md = re.sub(r"(Nomor|Tahun)\n\n(\d{3,5}\)\s+)", r"\1 \2", body_md)

    fm_lines = [
        "---",
        f"id: {meta['id']}",
        f"kategori: {meta['kategori']}",
        f"nomor: \"{meta['nomor']}\"",
        f"tahun: {meta['tahun']}",
        f"judul: \"{meta['judul']}\"",
        f"status: \"{meta.get('status', 'Berlaku')}\"",
    ]
    if meta.get("catatan"):
        fm_lines.append(f"catatan: \"{meta['catatan']}\"")
    fm_lines.append(f"sumber_pdf: \"{os.path.basename(pdf_path)}\"")
    fm_lines.append(f"halaman: {len(doc)}")
    fm_lines.append("---\n")

    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, "w", encoding="utf-8") as f:
        f.write("\n".join(fm_lines) + "\n" + body_md)
    print(f"OK -> {out_path} ({len(doc)} pages, {len(body_md):,} chars)")
