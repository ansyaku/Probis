# Aturan Pengelolaan Repo `Probis`

Ini **satu-satunya** file aturan untuk repo ini: pengelolaan file, GitHub, dan konversi dokumen proses bisnis. Berlaku untuk pemilik maupun asisten AI (Claude, Gemini, Codex). Kalau ada aturan baru, tulis di sini, jangan buat file aturan lain. Cara kerja dan perintah siap pakai ada di iCloud `Probis/AGENTS.md`.

Kerangkanya sama dengan repo `ansyaku/peraturan`, tetapi isinya terpisah. Jangan mencampur naskah kedua repo.

---

## A. Aturan File & GitHub

1. **Repo ini publik** (`ansyaku/Probis`, folder `/Users/ansyaku/Documents/GITHUB/Probis`) dengan GitHub Pages aktif, atas keputusan pemilik (24 Des 2026). Semua yang di-commit bisa dibaca siapa saja.
2. **Data pribadi** pemilik (nama lengkap, NIP, email, riwayat) dan dokumen internal/rahasia **tidak boleh** di-commit.
3. **PDF dan Word tidak pernah di-commit.** PDF asli disimpan di folder `PDF/` repo ini, hanya di laptop. Cadangannya di iCloud `Probis/PDF`. PDF baru ditaruh di kedua tempat.
4. **Pengaman otomatis:** `.gitignore` mengabaikan PDF/Word, dan `.githooks/pre-commit` mengingatkan di setiap commit serta membatalkannya kalau ada PDF/Word. Jangan dilewati dengan `git add -f` atau `--no-verify`.
5. **Setelah clone baru**, aktifkan pengingatnya sekali: `git config core.hooksPath .githooks`.
6. **Nama PDF:** `<Jenis> Nomor <nomor> Tahun <tahun> - <Judul>.pdf`. Garis miring pada nomor diganti tanda hubung. Dokumen tanpa nomor: `<Jenis> - <Judul> (<tanggal/edisi>).pdf`. Cek dulu apakah isinya sudah ada dengan nama lain.

| Lokasi | Isi | Masuk GitHub? |
|---|---|---|
| `index.html` dan laman topik `*.html` | Web, dibuka langsung di laptop | Ya |
| `content/probis/` | Naskah `.md`, sumber utama | Ya |
| `data/probis/` | Data web `.js` dari naskah `.md` | Ya |
| `content/topik/` | Sumber `.md` laman topik | Ya |
| `assets/images/` | Gambar bagan | Ya |
| `PDF/` | Naskah asli | **Tidak** |

---

## B. Konversi Naskah

Web statis ini punya empat tab: **Peta Peraturan** (peta hubungan UU sampai pedoman Itjen; data di `data/peta-peraturan.js`, tampilan di `assets/peta.js`), **Naskah Probis** (katalog, layar baca, daftar isi, dan bookmark), **Topics A** dan **Topics B** (rak buku per topik; rak `window.TOPIK` dan `window.TOPIK2` dilebur lalu dikelompokkan 12 kelompok, dibagi dua tab menurut `paruh`. Topics A *Keuangan & Ekonomi*: Keuangan Publik, Moneter & Sektor Keuangan, Kekayaan Negara Dipisahkan, Sumber Daya Alam, Infrastruktur/Industri & Jasa (termasuk Whoosh dan Revitalisasi Perkeretaapian), Digital. Topics B *Manusia, Wilayah & Negara*: Kesehatan, Sosial, Lingkungan, Spasial, Pemerintahan Daerah (termasuk Depok dan Karo), Hukum & Pemerintahan (termasuk Naskah Dinas). Tampilan luar: enam lingkaran kelompok (ikon dan warna di `TOPIK_KELOMPOK`); diklik masuk ke tabel naskah kelompok itu dengan tag rak dan subtopik sebagai penyaring plus kotak cari. Susunan kelompoknya di `window.TOPIK_KELOMPOK` (rak baru wajib dicantumkan di salah satu kelompok; yang tidak tercantum tampil di "Lainnya" di Topics A). Batas yang disepakati: BLU (termasuk BPDP dan LPDP) di Keuangan Publik, kecuali BPDLH di Lingkungan; JKN di Kesehatan; BUMD di Pemerintahan Daerah; KND hanya BUMN/Danantara dan SMV; Moneter & Sektor Keuangan dibagi sembilan rak/tag: Bank, Asuransi, Dana Pensiun, Moneter, Sistem Pembayaran, Valuta Asing, Pasar Modal, Stabilitas & Pengawasan (SSK, OJK, LPS), Lainnya; lingkaran enam sebaris di laptop, dua di HP; data dan tampilan di `assets/topik.js`, naskah ditambah cukup dengan id di `items`, id yang belum ada di katalog otomatis tersembunyi, di atas rak ada hitungan naskah katalog vs terpetakan dan daftar yang belum terpetakan (naskah yang tercakup Satu Naskah terpetakan dianggap terpetakan), Satu Naskah tampil paling atas dan naskah asli serta perubahannya (daftar `SN_MENCAKUP` di file yang sama, dibuat ulang dengan `alat/sn_mencakup.py` setiap menambah Satu Naskah) disembunyikan; naikkan `?p=` skripnya di `index.html`), dan **Laman Visual per Topik** (bagan lintas naskah). Di peta, satu UU memakai satu warna dan semua turunannya ikut warna itu. Menambah aturan cukup dengan menambah `nodes` dan `edges` (`s` = pemberi mandat, `t` = turunan, `utama: true` untuk satu garis induk utama), lalu menaikkan `?p=` skripnya di `index.html` (peta sengaja memakai `?p=`, bukan `?v=`, supaya `pasang.py` tetap menemukan satu `?v=` saja). Warnanya **tosca**: utama `#0a6b66`, terang `#0c827b`, aksen `#17a398`, latar `#f2f9f8`; laman topik baru memakai warna yang sama. Laman **Dicabut** (`dicabut.html`, tab 🚫 di portal) mendaftar peraturan yang dicabut seluruhnya (pencabutan sebagian tidak dihitung) beserta pencabut dan pengganti terkininya; datanya `data/dicabut.js` dibuat ulang oleh `node scripts/peta_uu.js` bersama Peta UU Asal, lalu naikkan `?p=` di `dicabut.html` dan `peta-uu.html`. Peraturan yang dicabut oleh aturan di luar pustaka (status dari JDIH) dicatat di `CABUT_LUAR` dalam `scripts/peta_uu.js`. Layar kunci hanya tampilan, bukan enkripsi; isinya tetap terbuka karena repo publik.

### Format sumber: Markdown (`.md`)

- 1 file `.md` per naskah dengan **YAML frontmatter**: `id`, `kategori`, `nomor`, `tahun`, `judul`, `status`, `catatan`, `sumber_pdf`, `halaman`. Beberapa PDF dalam satu naskah dipisah `; ` di `sumber_pdf`. Dokumen tanpa nomor: `nomor` diisi sebutan singkatnya.
- `kategori`: `satu-naskah`, `uu-pp` (UU), `perpu`, `pp`, `perpres`, `pmk-kmk`, `perirjen`, `se-nd`, `lainnya` (termasuk SOP dan peta proses bisnis). Daftarnya ada di `kategori` pada `index.html`.
- Baris katalog ditambahkan di `catalogRows` pada `index.html`. `level` diisi kunci kategori; label dan urutannya otomatis. Panel filter di kiri katalog mengelompokkan naskah per jenis rinci (PMK/KMK, Permen/Kepmen ESDM, Permendag/Kepmendag, POJK, dst.) dari awalan `num` lewat `JENIS_RINCI` di `index.html`; jenis baru yang belum tercakup masuk "Lainnya", jadi tambahkan regexnya di sana.
- Heading yang konsisten (`##` lalu `###`) membentuk daftar isi di panel kanan.
- Bagan disimpan sebagai `assets/images/<id>-bagan-<hal>.png` dan dipanggil dengan `![keterangan](assets/images/...)` pada baris tersendiri.
- Kotak format/formulir ditulis dengan `> ` di tiap baris (baris kosongnya `>`), kotak di dalam kotak `>> `; web menampilkannya sebagai satu kotak. Blok kode memakai tiga backtick.
- **Satu Naskah** (`kategori: satu-naskah`, id `satu-<id asli>`): naskah gabungan versi terbaru, tidak resmi. Judulnya `Susunan Dalam Satu Naskah - <nama UU>` (di katalog dan `judul` frontmatter). Stabilo ditulis `{{N|teks}}`, dengan N = perubahan ke-N: 1 kuning, 2 cyan, 3 hijau muda, 4 pink, 5 abu-abu, 6 oranye muda, 7 ungu muda. Pasal yang berubah dibungkus kotak `:::ubah N <label>` … `:::`; bunyi lamanya di dalam kotak `:::lama <judul tombol>` … `:::`. Pasal tanpa kotak berarti tidak berubah. Stabilo boleh dipakai di dalam sel tabel Markdown (pembaca tabel tidak memecah kolom di dalam `{{N|…}}`), tetapi tidak di tabel HTML.
- Tanda bintang catatan kaki ditulis `\*)`, `\*\*)`, dst. Naskah yang sudah dicabut diberi `status: "Dicabut"`, `catatan` penggantinya, dan `revoked: true` di katalog.

---

### 1. Penanganan Tabel
- **Aturan:** Apabila terdapat tabel di dalam dokumen sumber (baik di batang tubuh maupun di lampiran), tabel tersebut **harus diubah menjadi tabel asli** (bukan gambar/screenshot dan bukan teks polos tanpa struktur).
- **Praktik yang diterapkan:**
  - Pada sumber Markdown (`.md`): gunakan **Markdown table** (atau tabel HTML bersih bila ada penggabungan sel `rowspan`/`colspan` yang kompleks).
  - Jika diekspor ke LaTeX: gunakan paket tabel standar yang rapi seperti `booktabs`, `longtable`, `tabularx` / `array`, serta `multirow` / `multicol`.
  - Pertahankan struktur kolom, baris, serta isi teks secara akurat sesuai dokumen asli.
  - Lampiran hasil scan juga dikonversi. Hindari tabel palsu dari tata letak Word tanpa garis.

---

### 2. Penanganan Bagan / Diagram / Infografis
- **Aturan:** Untuk setiap bagan, diagram alur, matriks visual, atau infografis, **lakukan pertimbangan terlebih dahulu** apakah lebih tepat:
  1. **Dibuat ulang sebagai diagram berbasis kode** (**Mermaid** pada Markdown/Web, atau **TikZ** jika untuk LaTeX), atau
  2. **Di-capture / diekstrak sebagai gambar** (PNG/SVG/PDF crop resolusi tinggi).
- **Kriteria Pertimbangan:**
  - **Gunakan Mermaid / TikZ** apabila:
    - Bagan bersifat struktural dan relatif sederhana hingga menengah (misalnya diagram alur/flowchart, bagan organisasi, matriks 9-box, alur tahapan proses, atau relasi kotak-panah).
    - Teks di dalam bagan perlu dapat dicari (*searchable*), mudah diedit ulang, dan tajam di segala skala (*vector*).
  - **Gunakan Capture / Ekstrak Gambar** apabila:
    - Bagan berupa infografis padat, ilustrasi kompleks, ikonografi khusus, atau tata letak grafis yang berisiko kehilangan akurasi/proporsi jika digambar ulang.
    - Dokumen sumber berupa halaman scan/gambar berkualitas memadai yang jauh lebih efektif dan presisi jika di-crop rapi dan disimpan di folder gambar (misalnya `assets/images/`).
  - Untuk setiap bagan yang ditemui saat konversi, catat keputusan yang dipilih (Mermaid/TikZ vs Capture) beserta alasannya secara singkat bila perlu.

---

### 3. Standar Tipografi & Pemformatan Naskah (Pelajaran dari QA)
Aturan wajib untuk setiap konversi PDF ke Markdown (`.md`) dan publikasi web:

1. **Awal Naskah Peraturan:** Langsung mulai dari judul resmi peraturan (`UNDANG-UNDANG...`, `PERATURAN PEMERINTAH...`, `PERATURAN MENTERI...`, `PERATURAN BADAN...`, `PERATURAN INSPEKTUR JENDERAL...`, `KEPUTUSAN MENTERI...`). Buang elemen sebelum judul seperti `SALINAN`, logo, kop lembaga di atas judul, atau header `BERITA NEGARA`. *(Khusus Nota Dinas tetap memakai kop ringkas.)* Baris judul rata tengah, masing-masing di baris sendiri: jenis peraturan → `NOMOR …` → `TENTANG` → judul → `DENGAN RAHMAT TUHAN YANG MAHA ESA` → pejabat penetap.
2. **Reflow Paragraf Utuh:** Jangan memutus baris per blok PDF; sambungkan kalimat dan butir lanjutan lintas baris/halaman menjadi paragraf utuh.
3. **Konsiderans & Diktum (`Menimbang:`, `Mengingat:`, `Menetapkan:`):**
   - Selalu tampilkan **`**Menimbang:**`**, **`**Mengingat:**`**, dan **`**Menetapkan:**`** di baris sendiri, lalu mulai daftar huruf (`a.`, `b.`) atau angka (`1.`, `2.`) / judul penetapan di baris baru berikutnya.
4. **Daftar Hukum (*Hanging-Indent* tanpa Bullet Ganda):**
   - Tulis butir hukum secara polos di Markdown (`(1)`, `1.`, `a.`, `1)`, `a)`) — **jangan** pakai `- a.` (agar tidak muncul bullet ganda `• a.`).
   - Regex sub-butir di parser web hanya mencocokkan angka **1–2 digit** (`1)`–`99)`) agar nomor Berita Negara/Lembaran Negara 3–4 digit (seperti `1063)`) tidak salah terformat sebagai sub-butir.
5. **Header, Alamat & Tanda Tangan:**
   - Hanya judul tebal **ALL-CAPS** yang dirata-tengah; teks tanda tangan normal-case (`**Ditandatangani secara elektronik**`, nama pejabat) tetap **rata kiri**.
   - Untuk **Nota Dinas**: kop alamat dirata-tengah (awalan `^`), judul langsung nomor ND (mis. `## ND-179/PP.7/2026`), dan metadata (`Yth.`, `Dari`, `Sifat`, `Hal`, `Tanggal`) disajikan dalam tabel rapi.
6. **Pembersihan Watermark & Footer:**
   - Hapus otomatis nomor halaman (`- 2 -`), URL JDIH (`www.peraturan.go.id`, `jdih.menpan.go.id`, `jdih.kemenkeu.go.id`), nomor Berita Negara running header (`2022, No.1144`), dan seluruh baris footer tanda tangan elektronik **BSrE / QR Code**.
7. **Menyimpan Hasil Konversi:**
   - Simpan sumber asli di `content/probis/<id>.md` dan generate modul data *lazy-load* `data/probis/<id>.js` berisi `window.__REG_CACHE__["<id>"] = "<isi .md>"` (agar bisa dibuka offline lewat `file://`).
   - Naikkan versi *cache-buster* (`?v=...`) di `index.html` setiap kali memperbarui konten `.js`.
   - Pakai `alat/pasang.py` di iCloud `Probis`; skrip itu mengerjakan ketiganya sekaligus. Cadangan konversi tanpa agy: `scripts/pdf_to_md.py`.

---

## Catatan Tertunda

- **Status, daftar PDF yang belum dikonversi (per 21 Des 2026 malam: 9 PDF, semuanya antre Codex), daftar naskah yang belum diperiksa (71 + 24 hasil Python 21 Des), dan serah terima untuk Claude/agy/Codex** ada di iCloud `Probis/AGENTS.md` bagian 8 (mulai dari 8.0). Perbarui di sana, jangan di sini.

- **PER-11/IJ/2022 (15 Des 2026):** teks lengkap. Tangkapan layar sudah dipasang untuk hal 25–36 (24 gambar, koordinat di `per11crop.py` folder kerja). Hal 37–209 juga penuh tangkapan layar tetapi tidak diberi penanda oleh agy/Codex, jadi belum dipasang. Naskah dan katalog sudah memberi tahu pembaca. Pemilik minta ditunda (\"lampirannya nanti aja\"); kerjakan hanya kalau diminta.
- **PER-09/IJ/2014 (15 Des 2026):** sengaja hanya halaman 1–10 (keputusan pemilik). Tabel langkah kerja halaman 11–540 belum disalin; naskah dan katalog bertanda "belum lengkap".
