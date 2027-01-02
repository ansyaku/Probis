// Ambil data entitas BUMN dari https://data.bumn.go.id/statistic?select=is_bumn-true
// dan tulis ke data/bumn.js untuk laman data-bumn.html.
// Pakai: node scripts/bumn_data.js            (unduh langsung)
//        node scripts/bumn_data.js page.html  (dari file HTML yang sudah diunduh)
const fs = require('fs');
const path = require('path');
const vm = require('vm');

async function ambil() {
  if (process.argv[2]) return fs.readFileSync(process.argv[2], 'utf8');
  const r = await fetch('https://data.bumn.go.id/statistic?select=is_bumn-true', { headers: { 'User-Agent': 'Mozilla/5.0' } });
  if (!r.ok) throw new Error('Gagal mengunduh: ' + r.status);
  return r.text();
}

(async () => {
  const html = await ambil();
  const m = html.match(/const data = (\[[\s\S]*?\]);\s*\n/);
  if (!m) throw new Error('Data tidak ditemukan di halaman (struktur situs berubah?)');
  // Literal objek JS (bukan JSON): dievaluasi di sandbox kosong tanpa akses Node, dengan batas waktu.
  const data = vm.runInNewContext('(' + m[1] + ')', Object.create(null), { timeout: 2000 }).find(v => v && v.data && v.data.entities).data;
  const bersih = s => (s || '').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  const E = data.entities.map(e => ({
    id: +e.id_entitas,
    induk: e.id_entitas_induk == null ? null : +e.id_entitas_induk,
    kode: e.kode_huruf || '',
    nama: bersih(e.nama_lengkap),
    singkat: bersih(e.nama_singkat),
    bumn: !!e.is_bumn,
    kp: e.kepemilikan_pemerintah || '',      // Induk / Minoritas (untuk BUMN)
    kb: e.kepemilikan_bumn || '',            // Anak, Cucu, Cicit, ... (untuk anak usaha)
    lvl: e.level_hirarki,
    status: e.status_operasi || '',
    klaster: e.klaster_industri || '',
    bentuk: e.bentuk_entitas || '',
    saham: e.persentase_saham == null ? null : +e.persentase_saham,
    tbk: !!e.warna_tbk || /\bTbk\b/.test(e.nama_lengkap || ''),
    alamat: bersih(e.alamat_kantor_pusat),
  }));
  const klaster = (data.clusters || []).map(c => c.name);
  const tgl = new Date().toISOString().slice(0, 10);
  const out = `// Dibuat oleh scripts/bumn_data.js dari data.bumn.go.id (diambil ${tgl}). Jangan diedit manual.\n` +
    `window.BUMN_DATA = ${JSON.stringify({ diambil: tgl, sumber: 'https://data.bumn.go.id/statistic?select=is_bumn-true', klaster, entitas: E })};\n`;
  fs.writeFileSync(path.join(__dirname, '..', 'data', 'bumn.js'), out);
  console.log(`${E.length} entitas, ${E.filter(e => e.bumn).length} BUMN, ${klaster.length} klaster -> data/bumn.js`);
})().catch(e => { console.error(e.message); process.exit(1); });
