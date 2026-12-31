// Membangun data/peta-uu.js untuk laman peta-uu.html: setiap naskah di katalog dikaitkan ke UU asalnya.
// Sumber kaitan: bagian Menimbang (mandat "sebagaimana dimaksud dalam Pasal ...") dan Mengingat tiap naskah.
// Jalankan dari akar repo: node scripts/peta_uu.js
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');

// ---------- katalog ----------
function ambilArray(teks, penanda) {
  const s = teks.indexOf(penanda);
  let i = teks.indexOf('[', s), d = 0, j = i;
  for (; j < teks.length; j++) { if (teks[j] === '[') d++; else if (teks[j] === ']' && !--d) break; }
  return eval(teks.slice(i, j + 1));
}
const rows = ambilArray(html, 'const catalogRows = [').filter(r => r.ready && !r.revoked);
const katalog = new Map(rows.map(r => [r.id, r]));
// Perpu yang naskahnya ikut dimuat dalam UU penetapannya (mis. Perpu 1/2004 ada di UU 19/2004): rujukan ke Perpu diarahkan ke UU itu.
const PERPU_DI_UU = new Map();
for (const r of rows) {
  const m = /^Penetapan\s+Peraturan\s+Pemerintah\s+Pengganti\s+Undang-Undang\s+Nomor\s+(\d+)\s+Tahun\s+(\d{4})/i.exec(r.title || '');
  if (m && !katalog.has(`perpu-${m[1]}-${m[2]}`)) PERPU_DI_UU.set(`perpu-${m[1]}-${m[2]}`, r.id);
}
const revoked = new Set(ambilArray(html, 'const catalogRows = [').filter(r => r.revoked).map(r => r.id));

// ---------- topik ----------
global.window = {};
eval(fs.readFileSync(path.join(ROOT, 'assets/topik.js'), 'utf8').split('\n(function')[0].split('\n(() =>')[0]);
const TOPIK = (window.TOPIK || []).map(t => ({ key: t.key, nama: t.nama, ikon: t.ikon, warna: t.warna, items: [...new Set(t.sub.flatMap(s => s.items))] }));

// ---------- pengenal rujukan ----------
const D = '[0-9OoIl]'; // OCR sering membaca 0 sebagai O dan 1 sebagai l/I
const angka = s => Number(s.replace(/[Oo]/g, '0').replace(/[Il]/g, '1'));
const tahunOk = y => y >= 1800 && y <= 2030;
const POLA = [
  { jenis: 'perpu', re: new RegExp(`Peraturan\\s+Pemerintah\\s+Pengganti\\s+Undang[-\\s­]*Undang\\s+(?:Republik\\s+Indonesia\\s+)?Nomor\\s+(${D}+)\\s+Tahun\\s+(${D}{4})`, 'gi') },
  { jenis: 'uu', re: new RegExp(`Undang[-\\s­]*Undang\\s+(?:Republik\\s+Indonesia\\s+)?(?:Nomor|No\\.?)\\s+(${D}+)\\s+Tahun\\s+(${D}{4})`, 'gi') },
  { jenis: 'pp', re: new RegExp(`Peraturan\\s+Pemerintah\\s+(?:Republik\\s+Indonesia\\s+)?Nomor\\s+(${D}+)\\s+Tahun\\s+(${D}{4})`, 'gi') },
  { jenis: 'perpres', re: new RegExp(`Peraturan\\s+Presiden\\s+(?:Republik\\s+Indonesia\\s+)?Nomor\\s+(${D}+)\\s+Tahun\\s+(${D}{4})`, 'gi') },
  { jenis: 'keppres', re: new RegExp(`Keputusan\\s+Presiden\\s+(?:Republik\\s+Indonesia\\s+)?Nomor\\s+(${D}+)\\s+Tahun\\s+(${D}{4})`, 'gi') },
  { jenis: 'pmk', re: new RegExp(`Peraturan\\s+Menteri\\s+Keuangan\\s+(?:Republik\\s+Indonesia\\s+)?Nomor\\s+(${D}+)(?:\\s*[\\/j]\\s*PMK\\.?\\s*[0-9O]*\\s*[\\/j]\\s*|\\s+Tahun\\s+)(${D}{4})`, 'gi') },
  { jenis: 'kmk', re: new RegExp(`Keputusan\\s+Menteri\\s+Keuangan\\s+(?:Republik\\s+Indonesia\\s+)?Nomor\\s+(${D}+)(?:\\s*[\\/j]\\s*KMK\\.?\\s*[0-9O]*\\s*[\\/j]\\s*|\\s+Tahun\\s+)(${D}{4})`, 'gi') },
  { jenis: 'permen', re: new RegExp(`Peraturan\\s+(?:Menteri|Badan|Otoritas\\s+Jasa\\s+Keuangan|Bank\\s+Indonesia)\\s+([A-Za-z ,\\/]{0,90}?)\\s*Nomor\\s+(${D}+)\\s+Tahun\\s+(${D}{4})`, 'gi') }
];
const LABEL = { uu: 'UU', perpu: 'Perpu', pp: 'PP', perpres: 'Perpres', keppres: 'Keppres', pmk: 'PMK', kmk: 'KMK', permen: 'Peraturan' };
const PERINGKAT = { uu: 0, perpu: 0, pp: 1, perpres: 2, keppres: 2, permen: 3, pmk: 3, kmk: 4, lain: 5 };

function cariPermen(teksLembaga, n, y) {
  const akhir = `-${n}-${y}`;
  const calon = rows.filter(r => r.id.endsWith(akhir) && !r.id.startsWith('satu-') && !/^(uu|pp|perpres|perpu|pmk|kmk|keppres)-/.test(r.id));
  const t = teksLembaga.toLowerCase();
  // Lembaga harus cocok: "Peraturan Menteri Kesehatan Nomor 19 Tahun 2016" bukan Permendagri 19/2016.
  const kunci = [['koordinator bidang perekonomian', 'permenko-perekonomian'], ['hukum dan hak asasi', 'permenkumham'], ['imigrasi dan pemasyarakatan', 'permen-imipas'], ['energi', 'esdm'], ['otoritas', 'pojk'], ['bank indonesia', 'pbi'], ['kesehatan', 'permenkes'], ['lingkungan', 'lhk'], ['kehutanan', 'permenhut'],
    ['perencanaan', 'ppn'], ['aparatur', 'panrb'], ['dalam negeri', 'permendagri'], ['perhubungan', 'permenhub'], ['pertanian', 'permentan'], ['perdagangan', 'permendag'],
    ['komunikasi', 'permenkominfo'], ['badan usaha milik negara', 'bumn'], ['statistik', 'perbps'], ['informasi geospasial', 'perbig'], ['agraria', 'atr'],
    ['sosial', 'permensos'], ['perindustrian', 'permenperin'], ['ketenagakerjaan', 'permenaker'], ['tenaga kerja', 'permenaker'], ['pekerjaan umum', 'permenpupr'],
    ['badan pengaturan bumn', 'perbpbumn'], ['lembaga penjamin', 'plps'], ['investasi', 'bkpm']];
  for (const [k, p] of kunci) if (t.includes(k)) { const c = calon.find(r => r.id.includes(p)); return c ? c.id : null; }
  if (calon.length === 1 && !/^(inpres|kep|se|nd|perma)/.test(calon[0].id)) return calon[0].id;
  return null;
}

// Rujukan dalam satu potong teks, urut kemunculan.
function rujukan(teks) {
  const hasil = [];
  const terpakai = [];
  for (const { jenis, re } of POLA) {
    re.lastIndex = 0;
    let m;
    while ((m = re.exec(teks))) {
      const a = m.index, b = a + m[0].length;
      if (terpakai.some(([x, y]) => a < y && b > x)) continue; // perpu sudah tertangkap, jangan dihitung UU lagi
      let id, label, n, y;
      if (jenis === 'permen') {
        // "Peraturan Menteri ini mulai berlaku, Peraturan Menteri Kesehatan Nomor ...": pakai sebutan terakhir.
        const dalam = [...m[1].matchAll(/Peraturan\s+(?:Menteri|Badan|Otoritas\s+Jasa\s+Keuangan|Bank\s+Indonesia)\s+/gi)];
        if (dalam.length) {
          const ak = dalam[dalam.length - 1];
          const geser = m[0].indexOf(m[1]) + ak.index;
          const sisa = m[0].slice(geser);
          m = Object.assign([sisa, sisa.slice(ak[0].length).replace(/\s*Nomor[\s\S]*$/, ''), m[2], m[3]], { index: m.index + geser });
        }
        n = angka(m[2]); y = angka(m[3]);
        if (!tahunOk(y)) continue;
        id = cariPermen(m[0].replace(/\s*Nomor[\s\S]*$/, ""), n, y);
        label = `${m[0].replace(/\s+Nomor[\s\S]*$/, '').replace(/\s+/g, ' ').trim()} ${n}/${y}`;
        if (!id) id = 'luar:' + label.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      } else {
        n = angka(m[1]); y = angka(m[2]);
        if (!tahunOk(y)) continue;
        id = `${jenis}-${n}-${y}`;
        label = `${LABEL[jenis]} ${n}/${y}`;
      }
      if (PERPU_DI_UU.has(id)) { const u = katalog.get(PERPU_DI_UU.get(id)); id = u.id; label = u.num; }
      terpakai.push([a, b]);
      const sesudah = teks.slice(b, b + 260);
      const tentang = (sesudah.match(/^\s*(?:\([^)]*\)\s*)?tentang\s+([^();]+?)(?=\s*\(|;|,\s*(?:perlu|sebagaimana|dan\s+Pasal)|\s+sebagaimana|$)/i) || [])[1];
      hasil.push({ pos: a, id, jenis: id.startsWith('uu-') ? 'uu' : jenis, label, tentang: tentang ? tentang.replace(/\s+/g, ' ').trim().slice(0, 140) : '' });
    }
  }
  const stb = /Staatsblad\s+(1[89]\d\d)\s*[:,]?\s*(?:Nomor\s+)?(\d+)/gi;
  let ms;
  while ((ms = stb.exec(teks))) if (!terpakai.some(([x, y]) => ms.index < y && ms.index + ms[0].length > x)) {
    hasil.push({ pos: ms.index, id: `stb-${ms[2]}-${ms[1]}`, jenis: 'uu', label: `Stb. ${ms[1]}:${ms[2]}`, tentang: /Vendu/i.test(teks) ? 'Peraturan Lelang (Vendu Reglement)' : '' });
    terpakai.push([ms.index, ms.index + ms[0].length]);
  }
  return hasil.sort((p, q) => p.pos - q.pos);
}

// Rujukan umum yang bukan "induk" substansi (organisasi kementerian, UUD, kabinet, dst.)
const UMUM_JUDUL = /(Kementerian Negara|Organisasi dan Tata Kerja|Pembentukan .*Kementerian|Kabinet|Pengangkatan .*Menteri|Pembentukan Peraturan Perundang|Kementerian Keuangan$|Susunan Organisasi|Perubahan .*Organisasi)/i;
const UMUM_ID = new Set(['uu-39-2008', 'uu-12-2011', 'uu-15-2019', 'uu-13-2022', 'uu-61-2024']);
const umum = (r, teks) => UMUM_ID.has(r.id) || UMUM_JUDUL.test(r.tentang || '') || /Organisasi dan Tata Kerja/i.test(teks.slice(r.pos, r.pos + 220));

// Basis rujukan: id di katalog, atau Satu Naskah diarahkan ke naskah aslinya.
const satuKe = id => id.replace(/^satu-/, '');

// ---------- pencabutan ----------
// Dibaca dari ketentuan penutup tiap naskah: "... dicabut dan dinyatakan tidak berlaku".
// Hanya pencabutan utuh; pencabutan pasal/lampiran tertentu ("Pasal 114 ...", "ketentuan mengenai ...") diabaikan.
// Rujukan kedua dst. dalam satu butir ikut dicabut hanya bila judulnya "Perubahan ..." (mis. PP 49/2011 atas PP 1/2008).
const cabut = new Map(); // id dicabut -> { oleh, label }
const tahunId = id => +((id.match(/(\d{4})$/) || [])[1] || 0);
for (const r of rows) {
  if (r.id.startsWith('satu-')) continue;
  const f = path.join(ROOT, 'content/probis', r.id + '.md');
  if (!fs.existsSync(f)) continue;
  let b = fs.readFileSync(f, 'utf8');
  const pj = b.search(/\n#+\s*PENJELASAN/i); if (pj > 0) b = b.slice(0, pj);
  const paras = b.split(/\n\s*\n/);
  for (let i = 0; i < paras.length; i++) {
    // "dicabut dan dinyatakan tidak berlaku", atau gaya lama "Dengan berlakunya ... dinyatakan tidak berlaku".
    // Pembuka di atas daftar: "(1) Dengan berlakunya Undang-undang ini, dinyatakan tidak berlaku:" lalu a., b., c. (UU 22/2001 Pasal 66).
    if (/(?:dinyatakan\s+tidak\s+berlaku|dicabut\s+dan\s+dinyatakan\s+tidak\s+berlaku)\s*(?:lagi)?\s*:\s*$/i.test(paras[i]) && !/Pasal|ketentuan|Lampiran|masih\s+tetap|apabila/i.test(paras[i])) {
      for (let j = i + 1; j < paras.length && /^\s*(\d{1,2}\.|[a-z]\.|\d{1,2}\))\s/.test(paras[j]); j++) {
        for (const it of paras[j].split(/;\s*(?:dan\s+)?(?=\S)/)) {
          const rs = rujukan(it).filter(x => x.id !== r.id);
          if (!rs.length || /(Pasal\s+\d|ketentuan|Lampiran)/i.test(it.slice(0, rs[0].pos))) continue;
          if (/sepanjang\s+(?:mengatur|mengenai|berkaitan|terkait|yang\s+mengatur)/i.test(it)) continue;
          const y = rs[0];
          if (tahunId(y.id) > (tahunId(r.id) || r.year)) continue;
          if (!cabut.has(y.id)) cabut.set(y.id, { oleh: r.id, label: y.label, tentang: y.tentang || '' });
        }
      }
      continue;
    }
    const gayaA = (/dicabut/i.test(paras[i]) && /tidak\s+berlaku/i.test(paras[i])) || /^\s*Dengan\s+(?:berlakunya|ditetapkannya|diundangkannya)[\s\S]*dinyatakan\s+tidak\s+berlaku/i.test(paras[i]);
    // Gaya lama berbutir: "Dengan berlakunya Undang-undang ini maka : a. ...; c. UU 14/1967 ..., dinyatakan tidak berlaku lagi." (UU 7/1992 Pasal 60)
    if (!gayaA && !/dinyatakan\s+tidak\s+berlaku/i.test(paras[i])) continue;
    const blokPar = [paras[i]]; let intro = '';
    for (let j = i - 1; j >= 0 && j >= i - 80; j--) {
      if (/^\s*\d{1,4}\)\s*;?\s*$/.test(paras[j])) continue; // sisa potongan seperti "29);" di tengah daftar
      if (!/^\s*(\d{1,2}\.|[a-z]\.|\d{1,2}\))\s/.test(paras[j])) { intro = paras[j]; break; }
      blokPar.unshift(paras[j]);
    }
    if (!gayaA && !/^\s*Dengan\s+(?:mulai\s+)?(?:berlakunya|ditetapkannya|diundangkannya)/i.test(intro)) continue;
    // Pencabutan sebagian: pembuka daftar berbunyi "ketentuan mengenai:" / "Pasal ..." dan paragraf pencabutan
    // langsung menyebut peraturannya (UU 4/2023 Pasal 327 atas UU 37/2004). Bukan pencabutan utuh.
    if (blokPar.length > 1 && /(ketentuan\s+(?:mengenai|dalam|sebagaimana)|Pasal\s+\d)[^.]*:\s*$/i.test(intro) && /^\s*(?:Undang|Peraturan|Keputusan)/.test(paras[i])) continue;
    for (const seg of blokPar) for (const it of seg.split(/;\s*(?:dan\s+)?(?=\S)|,\s+dan\s+(?=(?:Peraturan|Undang|Keputusan)\s)/)) {
      const rs = rujukan(it).filter(x => x.id !== r.id);
      // Butir lanjutan yang hanya menulis "Nomor 120/PMK.04/2013 tentang ..." (jenisnya disebut di butir sebelumnya)
      const pendek = it.match(/^\s*(?:\d{1,2}\.|[a-z]\.)?\s*Nomor\s+(\d+)\s*[\/j]\s*(PMK|KMK)[.\w]*?\s*[\/j]\s*(\d{4})/);
      if (pendek) rs.unshift({ pos: 0, id: `${pendek[2].toLowerCase()}-${pendek[1]}-${pendek[3]}`, jenis: pendek[2].toLowerCase(), label: `${pendek[2]} ${pendek[1]}/${pendek[3]}`, tentang: '' });
      if (!rs.length) continue;
      if (/(Pasal\s+\d|ketentuan|Lampiran|Matriks|Angka\s+[IVX])/i.test(it.slice(0, rs[0].pos))) continue;
      if (/sepanjang\s+(?:mengatur|mengenai|berkaitan|terkait|yang\s+mengatur)/i.test(it)) continue; // dicabut sebagian (Permenkes 19/2024 atas Permenkes 14/2021)
      const kena = [rs[0], ...rs.slice(1).filter(y => y.jenis === rs[0].jenis && /^Perubahan/i.test(y.tentang || '') && !/Pasal\s+\d/i.test(it.slice(rs[0].pos, y.pos)))];
      for (const y of kena) {
        if (tahunId(y.id) > (tahunId(r.id) || r.year)) continue;
        if (!cabut.has(y.id)) cabut.set(y.id, { oleh: r.id, label: y.label, tentang: y.tentang || '' });
      }
    }
  }
}
// Pencabutan yang bunyi resminya salah sebut jenis, jadi tidak terbaca otomatis.
// PP 40/2025 Pasal 92 menulis "Peraturan Presiden Nomor 79 Tahun 2014", maksudnya PP 79/2014 (KEN).
const CABUT_MANUAL = { 'pp-79-2014': { oleh: 'pp-40-2025', label: 'PP 79/2014' },
  // Kepmenkes bernomor HK.01.07/MENKES/... belum dikenali pola rujukan; dicatat dari Diktum KETUJUH PNPK baru.
  'kepmenkes-603-2020': { oleh: 'kepmenkes-302-2026', label: 'Kepmenkes HK.01.07/MENKES/603/2020', tentang: 'PNPK Tata Laksana Diabetes Melitus Tipe 2 Dewasa', jenis: 'permen' },
  'kepmenkes-675-2019': { oleh: 'kepmenkes-876-2026', label: 'Kepmenkes HK.01.07/MENKES/675/2019', tentang: 'PNPK Tata Laksana Sindrom Koroner Akut', jenis: 'permen' },
  // Permenkes bernomor gaya lama .../MENKES/PER/.../tahun, juga belum dikenali pola rujukan.
  'permenkes-1691-2011': { oleh: 'permenkes-11-2017', label: 'Permenkes 1691/MENKES/PER/VIII/2011', tentang: 'Keselamatan Pasien Rumah Sakit', jenis: 'permen' },
  'permenkes-269-2008': { oleh: 'permenkes-24-2022', label: 'Permenkes 269/MENKES/PER/III/2008', tentang: 'Rekam Medis', jenis: 'permen' },
  'kepmenkes-394-2019': { oleh: 'kepmenkes-304-2026', label: 'Kepmenkes HK.01.07/MENKES/394/2019', tentang: 'PNPK Tata Laksana Stroke', jenis: 'permen'  },
  // Permendes belum dikenali pola rujukan; dicatat dari pasal pencabutan Permendes PDT 3/2025 dan 13/2025.
  'permendes-4-2023': { oleh: 'permendes-3-2025', label: 'Permendes PDTT 4/2023', tentang: 'Perubahan Kedua atas Permendes PDTT 18/2019 tentang Pedoman Umum Pendampingan Masyarakat Desa', jenis: 'permen' },
  'permendes-6-2023': { oleh: 'permendes-13-2025', label: 'Permendes PDTT 6/2023', tentang: 'Perubahan atas Permendes PDTT 21/2020 tentang Pedoman Umum Pembangunan Desa dan Pemberdayaan Masyarakat Desa', jenis: 'permen' } };
for (const [id, v] of Object.entries(CABUT_MANUAL)) if (!cabut.has(id) && katalog.has(v.oleh)) cabut.set(id, v);
// Pencabutan oleh peraturan yang belum ada di pustaka (dicatat dari status JDIH yang dikirim pemilik).
const CABUT_LUAR = {
  'pp-8-2013': { label: 'PP 8/2013', tentang: 'Ketelitian Peta Rencana Tata Ruang', olehLuar: 'PP 21/2021', olehLuarJudul: 'Penyelenggaraan Penataan Ruang' },
  'per-24-bc-2018': { label: 'PER-24/BC/2018', tentang: 'Tata Cara Pelunasan Cukai', olehLuar: 'PER-3/BC/2026', olehLuarJudul: 'Tata Cara Pelunasan Cukai' },
  'per-9-bc-2024': { label: 'PER-9/BC/2024', tentang: 'Perubahan Kedua atas PER-24/BC/2018 tentang Tata Cara Pelunasan Cukai', olehLuar: 'PER-3/BC/2026', olehLuarJudul: 'Tata Cara Pelunasan Cukai (induk dicabut)' },
  'uu-4-2014': { label: 'UU 4/2014', tentang: 'Penetapan Perppu 1/2013 tentang Perubahan Kedua UU Mahkamah Konstitusi', olehLuar: 'Putusan MK 1-2/PUU-XII/2014', olehLuarJudul: 'Pengujian UU 4/2014 (dibatalkan seluruhnya)' }
};
for (const [id, v] of Object.entries(CABUT_LUAR)) if (!cabut.has(id)) cabut.set(id, { oleh: null, ...v });
for (const id of revoked) if (!cabut.has(id)) cabut.set(id, { oleh: null });
// Pengganti terakhir yang ada di katalog (rantai: A dicabut B, B dicabut C -> C).
function pengganti(id) {
  const jejak = new Set();
  while (cabut.has(id) && cabut.get(id).oleh && !jejak.has(id)) { jejak.add(id); id = cabut.get(id).oleh; }
  return katalog.has(id) ? id : null;
}

// ---------- olah tiap naskah ----------
const nodes = [];
const luar = new Map(); // rujukan yang belum ada di katalog
function catatLuar(r) {
  if (katalog.has(r.id)) return;
  const o = luar.get(r.id) || { id: r.id, jenis: r.jenis, label: r.label, tentang: '', ada: false, dicabut: cabut.has(r.id), ...(pengganti(r.id) ? { diganti: pengganti(r.id) } : {}) };
  if (!o.tentang && r.tentang) o.tentang = r.tentang;
  luar.set(r.id, o);
}

function frontmatter(md) {
  const m = md.match(/^---\n([\s\S]*?)\n---/);
  const o = {};
  if (m) m[1].split('\n').forEach(l => { const k = l.match(/^(\w+):\s*"?(.*?)"?\s*$/); if (k) o[k[1]] = k[2]; });
  return { meta: o, body: m ? md.slice(m[0].length) : md };
}

const jenisDariId = id => {
  const s = satuKe(id);
  if (/^(uu|stb)-/.test(s)) return 'uu';
  if (/^perpu-/.test(s)) return 'perpu';
  if (/^pp-/.test(s)) return 'pp';
  if (/^perpres-/.test(s)) return 'perpres';
  if (/^keppres-/.test(s)) return 'keppres';
  if (/^pmk-/.test(s)) return 'pmk';
  if (/^kmk-/.test(s)) return 'kmk';
  if (/^(per|kep|se)-/.test(s)) return 'lain';
  return 'permen';
};

for (const r of rows) {
  const node = { id: r.id, num: r.num, judul: r.title, jenis: r.level === 'satu-naskah' ? 'satu' : jenisDariId(r.id), tahun: r.year, refs: [], mandat: null, induk: null, akar: null };
  nodes.push(node);
  if (node.jenis === 'satu') { node.induk = satuKe(r.id); continue; }
  const f = path.join(ROOT, 'content/probis', r.id + '.md');
  if (!fs.existsSync(f)) continue;
  const { body } = frontmatter(fs.readFileSync(f, 'utf8'));
  const iMenimbang = body.search(/Menimbang\s*:?/i);
  const iMengingat = body.search(/\*\*Mengingat|^Mengingat\s*:/im);
  let iAkhir = body.search(/MEMUTUSKAN|\*\*Menetapkan|^Menetapkan\s*:/m);
  if (iAkhir < 0) iAkhir = Math.min(body.length, 12000);
  let menimbang = iMenimbang >= 0 ? body.slice(iMenimbang, iMengingat > iMenimbang ? iMengingat : iAkhir) : '';
  let mengingat = iMengingat >= 0 && iAkhir > iMengingat ? body.slice(iMengingat, iAkhir) : '';
  // Hasil konversi Python kadang menaruh judul Menimbang/Mengingat/Menetapkan berurutan dan isinya sesudahnya.
  if (!rujukan(menimbang + mengingat).length) {
    let j = body.search(/MEMUTUS|\n##\s|\nPasal\s+1\s*\n/);
    if (j < 0) j = Math.min(body.length, 12000);
    const kepala = body.slice(0, j);
    menimbang = kepala.split(/\n\s*\n/).filter(p => /\bbahwa\b/i.test(p)).join(';\n');
    mengingat = kepala.split(/\n\s*\n/).filter(p => !/\bbahwa\b/i.test(p)).join('\n\n');
  }
  const sendiri = satuKe(r.id);

  // Mengingat: tiap butir diwakili rujukan pertamanya; rujukan sesudahnya di butir yang sama adalah perubahan.
  const butir = mengingat.split(/\n\s*\n|(?=\n\s*\d{1,2}\.\s)/);
  const ingat = [];
  for (const b of butir) {
    const rs = rujukan(b).filter(x => x.id !== sendiri);
    if (!rs.length) continue;
    const pokok = rs[0];
    pokok.ubah = rs.slice(1).filter(x => x.jenis === pokok.jenis || x.jenis === 'perpu' || x.jenis === 'uu').map(x => x.label);
    pokok.umum = umum(pokok, b);
    if (!ingat.some(x => x.id === pokok.id)) ingat.push(pokok);
  }
  // Menimbang: rujukan yang memberi mandat ("sebagaimana dimaksud dalam Pasal ...", "melaksanakan ketentuan ...").
  const mandat = [];
  for (const kal of menimbang.split(/;\s*\n|\n\s*[a-z]\.\s/)) {
    if (!/(dimaksud\s+dalam|melaksanakan\s+ketentuan|amanat|diamanatkan|mendelegasikan|ketentuan\s+Pasal)/i.test(kal)) continue;
    // Butir "ketentuan dalam PMK X ... perlu dilakukan penggantian" menunjuk aturan yang diganti, bukan pemberi mandat.
    if (/perlu\s+(?:dilakukan\s+)?(?:penggantian|diganti|mengganti|pembaruan|diperbarui)/i.test(kal) && !/melaksanakan\s+ketentuan/i.test(kal)) continue;
    for (const x of rujukan(kal)) {
      if (x.id === sendiri || umum(x, kal)) continue;
      const ps = kal.slice(Math.max(0, kal.lastIndexOf('Pasal', x.pos)), x.pos).match(/Pasal[\s\S]*?(?=\s+(?:Undang|Peraturan|Keputusan)|$)/);
      x.pasal = ps && ps[0].length < 160 ? ps[0].replace(/\s+/g, ' ').replace(/\s*(dan|serta)?\s*$/, '').trim() : '';
      if (cabut.has(x.id)) { // dasar mandat sudah dicabut: pindah ke penggantinya (kalau ada di pustaka)
        catatLuar(x);
        const g = pengganti(x.id);
        if (!g || g === sendiri) continue;
        x.asal = x.id; x.id = g; x.label = katalog.get(g).num; x.jenis = jenisDariId(g);
      }
      if (!mandat.some(y => y.id === x.id)) mandat.push(x);
    }
  }

  // Naskah perubahan / penetapan Perpu: induknya UU/PP yang diubah.
  const ubahan = /^(Perubahan|Penetapan)/i.test(r.title) ? (rujukan(r.title)[0] || null) : null;

  node.refs = ingat.map(x => ({ id: x.id, label: x.label, tentang: x.tentang, umum: !!x.umum, ...(cabut.has(x.id) ? { dicabut: true } : {}) }));
  [...ingat, ...mandat].forEach(catatLuar);
  if (ubahan) { catatLuar(ubahan); node.induk = ubahan.id; node.relasi = 'mengubah'; }
  else if (mandat.length) {
    // Mandat dari peraturan setingkat di atasnya yang paling dekat.
    const m = [...mandat].sort((p, q) => PERINGKAT[q.jenis] - PERINGKAT[p.jenis])[0];
    node.induk = m.id; node.relasi = 'mandat'; node.pasal = m.pasal;
    node.mandat = mandat.map(x => ({ id: x.id, label: x.label, pasal: x.pasal, ...(x.asal ? { asal: x.asal } : {}) }));
  } else {
    const subst = ingat.filter(x => !x.umum && (PERINGKAT[x.jenis] ?? 5) < (PERINGKAT[node.jenis] ?? 5))
      .map(x => cabut.has(x.id) ? (pengganti(x.id) && pengganti(x.id) !== sendiri ? { ...x, id: pengganti(x.id), jenis: jenisDariId(pengganti(x.id)) } : null) : x).filter(Boolean);
    // Tanpa mandat tegas: pakai rujukan Mengingat yang paling dekat tingkatnya.
    const p = subst.sort((p, q) => PERINGKAT[q.jenis] - PERINGKAT[p.jenis])[0];
    if (p) { node.induk = p.id; node.relasi = 'mengingat'; }
  }
  // UU asal langsung dari rujukan sendiri (cadangan bila rantai induk putus di luar katalog)
  const uuSendiri = [...mandat, ...ingat].find(x => (x.jenis === 'uu' || x.jenis === 'perpu') && !x.umum && !cabut.has(x.id));
  node.uuLangsung = uuSendiri ? uuSendiri.id : null;
}

// ---------- telusuri UU asal ----------
const byId = new Map(nodes.map(n => [n.id, n]));
// UU perubahan: akarnya UU yang diubah (rantai). UU lain: akar = dirinya.
function akarDari(id, jejak = new Set()) {
  if (jejak.has(id)) return null;
  jejak.add(id);
  const n = byId.get(id);
  if (!n) { // di luar katalog
    if (cabut.has(id) && pengganti(id)) return akarDari(pengganti(id), jejak);
    const j = (luar.get(id) || {}).jenis || jenisDariId(id);
    return j === 'uu' || j === 'perpu' ? id : null;
  }
  if ((n.jenis === 'uu' || n.jenis === 'perpu') && n.relasi !== 'mengubah') return n.id;
  if (n.induk) {
    const a = akarDari(n.induk, jejak);
    if (a) return a;
  }
  return n.uuLangsung || null;
}
for (const n of nodes) n.akar = akarDari(n.id);
// Perpu yang ditetapkan menjadi UU: kelompokkan ke UU penetapannya kalau UU itu ada di katalog.
for (const n of nodes) {
  if (n.jenis === 'perpu' && n.akar === n.id) {
    const uu = nodes.find(m => m.relasi === 'mengubah' && m.induk === n.id && m.jenis === 'uu');
    if (uu) { n.induk = uu.id; n.relasi = 'ditetapkan'; }
  }
}
for (const n of nodes) n.akar = akarDari(n.id);
for (const n of nodes) {
  if (n.jenis === 'uu' && n.relasi === 'mengubah') n.akar = akarDari(n.induk) || n.akar;
}

// Simpan hanya rujukan luar yang benar-benar dipakai sebagai induk/akar, plus untuk label.
const dipakai = new Set(nodes.flatMap(n => [n.induk, n.akar, ...n.refs.map(r => r.id), ...(n.mandat || []).map(m => m.id)]).filter(Boolean));
const luarList = [...luar.values()].filter(o => dipakai.has(o.id));

// Topik per naskah
const topikNaskah = {};
for (const t of TOPIK) for (const id of t.items) (topikNaskah[id] = topikNaskah[id] || []).push(t.key);

const out = {
  dibuat: new Date().toISOString().slice(0, 10),
  topik: TOPIK.map(({ key, nama, ikon, warna }) => ({ key, nama, ikon, warna })),
  topikNaskah,
  nodes: nodes.map(n => { const o = { ...n }; delete o.uuLangsung; if (!o.refs.length) delete o.refs; if (!o.mandat) delete o.mandat; return o; }),
  luar: luarList
};
fs.writeFileSync(path.join(ROOT, 'data/peta-uu.js'),
  '// Dibuat otomatis oleh scripts/peta_uu.js dari Menimbang/Mengingat tiap naskah. Jangan diedit manual; jalankan ulang skripnya.\n' +
  'window.PETA_UU = ' + JSON.stringify(out) + ';\n');

// ---------- daftar peraturan yang dicabut (laman dicabut.html) ----------
const semuaRows = new Map(ambilArray(html, 'const catalogRows = [').map(r => [r.id, r]));
const luarSemua = new Map([...luar.values()].map(o => [o.id, o]));
const dicabutList = [...cabut.entries()].map(([id, v]) => {
  const row = semuaRows.get(id), lr = luarSemua.get(id), ol = v.oleh ? semuaRows.get(v.oleh) : null;
  const akhir = pengganti(id);
  const o = {
    id, label: (row && row.num) || v.label || (lr && lr.label) || id,
    tentang: (row && row.title) || v.tentang || (lr && lr.tentang) || '',
    jenis: id.startsWith('luar:') ? ((lr && lr.jenis) || 'permen') : jenisDariId(id),
    tahun: tahunId(id) || (row && row.year) || 0,
    ada: !!row
  };
  if (ol) { o.oleh = v.oleh; o.olehNum = ol.num; o.olehJudul = ol.title; }
  else if (v.olehLuar) { o.olehNum = v.olehLuar; o.olehJudul = v.olehLuarJudul; o.olehLuar = true; }
  else if (row && row.sub) { const m = row.sub.match(/(?:dicabut|diganti)[^•]*/i); if (m) o.ket = m[0].trim(); }
  if (akhir && akhir !== v.oleh) { o.akhir = akhir; o.akhirNum = katalog.get(akhir).num; }
  return o;
}).sort((a, b) => (PERINGKAT[a.jenis] ?? 5) - (PERINGKAT[b.jenis] ?? 5) || b.tahun - a.tahun || a.label.localeCompare(b.label, 'id', { numeric: true }));
fs.writeFileSync(path.join(ROOT, 'data/dicabut.js'),
  '// Dibuat otomatis oleh scripts/peta_uu.js dari ketentuan pencabutan di naskah pustaka. Jangan diedit manual.\n' +
  'window.DICABUT = ' + JSON.stringify({ dibuat: new Date().toISOString().slice(0, 10), items: dicabutList }) + ';\n');

// Penjaga: naskah di pustaka yang terbaca dicabut tetapi belum bertanda revoked di katalog (angka 🚫 Topics jadi beda).
const belumTanda = dicabutList.filter(i => i.ada && !revoked.has(i.id));
if (belumTanda.length) console.log('PERHATIAN: dicabut tapi belum revoked di katalog:', belumTanda.map(i => `${i.id} (oleh ${i.olehNum || '?'})`).join(', '));

// Ringkasan
const akarHitung = {};
nodes.forEach(n => { const k = n.akar || '(tanpa UU)'; akarHitung[k] = (akarHitung[k] || 0) + 1; });
console.log('dicabut terbaca', cabut.size, '| rujukan luar yang dicabut', luarList.filter(o => o.dicabut).length);
console.log('naskah', nodes.length, '| rujukan luar', luarList.length, '| kelompok UU', Object.keys(akarHitung).length);
console.log('relasi', JSON.stringify(nodes.reduce((a, n) => (a[n.relasi || (n.jenis === 'satu' ? 'satu' : 'tanpa')] = (a[n.relasi || (n.jenis === 'satu' ? 'satu' : 'tanpa')] || 0) + 1, a), {})));
console.log(Object.entries(akarHitung).sort((a, b) => b[1] - a[1]).slice(0, 25).map(([k, v]) => k + ':' + v).join('  '));
