/* Tab Topics: rak buku per topik. Menambah naskah cukup menambah id di `items`;
   id yang belum ada di katalog (belum dikonversi) otomatis disembunyikan, jadi boleh dicantumkan lebih dulu.
   Satu Naskah selalu tampil paling atas di tiap subtopik. */
window.TOPIK = [
  { key: 'energy', nama: 'Energy', ikon: '⚡', warna: '#0a6b66', ket: 'Energi, migas, minerba, listrik, dan energi terbarukan',
    sub: [
      { nama: 'Energi dan kebijakan energi nasional', items: ['uu-30-2007', 'pp-40-2025', 'pp-33-2023', 'uu-10-1997', 'pp-25-2021', 'pp-19-2025'] },
      { nama: 'Minyak dan gas bumi', items: ['satu-uu-22-2001', 'uu-22-2001', 'pp-35-2004', 'pp-34-2005', 'pp-55-2009', 'pp-36-2004', 'pp-30-2009', 'pp-67-2002', 'pp-49-2012', 'pp-79-2010', 'pp-27-2017', 'pp-53-2017', 'pp-70-2001'] },
      { nama: 'Pertambangan mineral dan batubara', items: ['satu-uu-4-2009', 'uu-4-2009', 'uu-3-2020', 'uu-2-2025'] },
      { nama: 'Ketenagalistrikan', items: ['satu-uu-30-2009', 'uu-30-2009'] },
      { nama: 'Panas bumi dan energi terbarukan', items: ['uu-21-2014', 'pp-7-2017'] }
    ] },
  { key: 'transportation', nama: 'Transportation', ikon: '🚆', warna: '#0c6f8a', ket: 'Jalan, kereta api, laut, udara, dan multimoda',
    sub: [
      { nama: 'Transportasi jalan', items: ['satu-uu-22-2009', 'uu-22-2009', 'satu-uu-38-2004', 'uu-38-2004', 'uu-2-2022'] },
      { nama: 'Transportasi perkeretaapian', items: ['satu-uu-23-2007', 'uu-23-2007'] },
      { nama: 'Transportasi laut dan pelabuhan', items: ['satu-uu-17-2008', 'uu-17-2008', 'uu-66-2024', 'satu-uu-32-2014', 'uu-32-2014'] },
      { nama: 'Transportasi udara dan bandar udara', items: ['satu-uu-1-2009', 'uu-1-2009', 'uu-21-2025'] },
      { nama: 'Transportasi multimoda', items: [] }
    ] },
  { key: 'mineral', nama: 'Mineral', ikon: '⛏️', warna: '#7a5c1e', ket: 'Usaha pertambangan, pengawasan, reklamasi, dan penerimaan negara',
    sub: [
      { nama: 'Pertambangan mineral dan batubara', items: ['satu-uu-4-2009', 'uu-4-2009', 'uu-3-2020', 'uu-2-2025'] },
      { nama: 'Pembinaan dan pengawasan', items: ['pp-55-2010'] },
      { nama: 'Reklamasi dan pascatambang', items: ['pp-78-2010'] },
      { nama: 'Perpajakan dan PNBP pertambangan', items: ['pp-37-2018', 'pp-19-2025'] }
    ] },
  { key: 'health', nama: 'Health', ikon: '🩺', warna: '#a33b4f', ket: 'Kesehatan dan jaminan sosial kesehatan',
    sub: [
      { nama: 'Kesehatan', items: ['uu-17-2023'] },
      { nama: 'Jaminan sosial kesehatan', items: ['satu-uu-40-2004', 'uu-40-2004', 'satu-uu-24-2011', 'uu-24-2011'] }
    ] }
];

(function () {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const baris = id => (typeof catalogRows !== 'undefined' ? catalogRows : []).find(r => r.id === id && r.ready);
  const isiSub = s => {
    const ada = s.items.map(baris).filter(Boolean);
    return ada.filter(r => r.level === 'satu-naskah').concat(ada.filter(r => r.level !== 'satu-naskah'));
  };
  const jumlah = t => new Set(t.sub.flatMap(s => isiSub(s).map(r => r.id))).size;
  const SN = 'Susunan Dalam Satu Naskah - ';

  function rak() {
    const el = document.getElementById('topik-isi');
    el.innerHTML = `<div class="rak">${window.TOPIK.map(t => `
      <button class="buku" style="--warna:${t.warna}" onclick="bukaTopik('${t.key}')">
        <span class="buku-punggung"></span>
        <span class="buku-sampul">
          <span class="buku-ikon">${t.ikon}</span>
          <span class="buku-judul">${esc(t.nama)}</span>
          <span class="buku-ket">${esc(t.ket)}</span>
          <span class="buku-jml">📖 ${jumlah(t)} naskah • ${t.sub.length} subtopik</span>
        </span>
      </button>`).join('')}</div>`;
  }

  window.bukaTopik = function (key) {
    const t = window.TOPIK.find(x => x.key === key);
    if (!t) return rak();
    try { sessionStorage.setItem('probis_topik', key); } catch {}
    const el = document.getElementById('topik-isi');
    el.innerHTML = `
      <button class="topik-kembali" onclick="tutupTopik()">← Semua Topik</button>
      <div class="topik-kepala" style="--warna:${t.warna}"><span class="buku-ikon">${t.ikon}</span><div><h2>${esc(t.nama)}</h2><p>${esc(t.ket)}</p></div></div>
      ${t.sub.map(s => {
        const isi = isiSub(s);
        return `<section class="topik-sub"><h3>${esc(s.nama)} <span>${isi.length}</span></h3>
          ${isi.length ? `<div class="topik-daftar">${isi.map(r => {
            const sn = r.level === 'satu-naskah';
            const judul = sn ? r.title.replace(SN, '') : r.title;
            return `<button class="topik-naskah${sn ? ' sn' : ''}" onclick="bukaDariTopik('${r.id}')">
              <span class="topik-naskah-ikon">${sn ? '📚' : '📘'}</span>
              <span><span class="topik-naskah-no">${esc(r.num)}</span>${sn ? '<span class="topik-sn">Satu Naskah</span>' : ''}
              <span class="topik-naskah-judul">${esc(judul)}</span></span></button>`;
          }).join('')}</div>` : '<p class="topik-kosong">Belum ada naskah di pustaka.</p>'}
        </section>`;
      }).join('')}`;
    window.scrollTo({ top: 0 });
  };

  window.tutupTopik = function () {
    try { sessionStorage.removeItem('probis_topik'); } catch {}
    rak();
    window.scrollTo({ top: 0 });
  };

  window.bukaDariTopik = function (id) {
    window.asalTopik = true;
    switchMode('sdsn');
    openRegulation(id);
  };

  let key = null;
  try { key = sessionStorage.getItem('probis_topik'); } catch {}
  key ? window.bukaTopik(key) : rak();
  let tab = null, doc = null;
  try { tab = sessionStorage.getItem('probis_tab'); doc = sessionStorage.getItem('probis_open_doc'); } catch {}
  if (tab === 'topik' && !doc) switchMode('topik');
})();
