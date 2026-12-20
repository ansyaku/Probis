// Tab "Peta Peraturan": peta hubungan UU -> PP/Perpres -> PMK/KMK -> pedoman Itjen.
// Data: data/peta-peraturan.js. Satu warna per UU; semua turunannya ikut warna UU induk utamanya.
(() => {
  const D = window.PETA_PERATURAN;
  if (!D) return;
  const WARNA = ['#2563eb', '#0d9488', '#7c3aed', '#c2410c', '#15803d', '#be185d', '#0369a1', '#a16207', '#4338ca', '#b91c1c', '#0f766e', '#9333ea', '#475569'];
  const NW = 188, NH = 84, GX = 16, ROWH = 136, GROW = 96, PAD = 22, BANDGAP = 36, TOP = 58;

  const byId = new Map(D.nodes.map(n => [n.id, { ...n, anak: [], induk: [], turunan: [] }]));
  D.edges.forEach(e => {
    const s = byId.get(e.s), t = byId.get(e.t);
    s.turunan.push(e); t.induk.push(e);
    if (e.utama) { s.anak.push(t); t.indukUtama = s; t.pasalUtama = e.pasal; }
  });
  byId.forEach(n => n.anak.sort((a, b) => a.urut - b.urut));

  const singkat = n => {
    if (!n.nomor) return 'Mandat pengawasan';
    let s = n.nomor.replace(/\bNomor\b|\bNo\.?\b/gi, '').replace(/\s+/g, ' ').trim();
    s = s.replace(/^(UU|PP|PERPU|Perpres|PermenpanRB|Peraturan BKN|Peraturan BPKP)\s+(\d+)\s+Tahun\s+(\d{4})/i, '$1 $2/$3');
    s = s.replace(/^Peraturan Direktur Jenderal Anggaran\s*/i, 'Perdirjen Anggaran ').replace(/^Keputusan Kepala BPKP/i, 'Kep. Kepala BPKP');
    return s.replace(/^PermenpanRB/i, 'PermenPANRB');
  };

  // ---------- warna per UU ----------
  D.akar.forEach((id, i) => {
    const warna = WARNA[i % WARNA.length];
    const tandai = n => { n.warna = warna; n.uu = id; n.anak.forEach(tandai); };
    tandai(byId.get(id));
  });

  // ---------- tata letak ----------
  const isLeaf = n => !n.anak.length;
  function ukur(n) {
    const daun = n.anak.filter(isLeaf);
    const urutJenis = ['PER-IJ', 'KEP-IJ', 'SE', 'Nota Dinas'];
    const tahun = a => +((a.nomor.match(/(\d{4})\s*$/) || [])[1] || 0);
    n.grid = daun.length >= 6 ? [...daun].sort((a, b) => (urutJenis.indexOf(a.jenis) + 1 || 9) - (urutJenis.indexOf(b.jenis) + 1 || 9) || tahun(a) - tahun(b) || a.nomor.localeCompare(b.nomor, 'id', { numeric: true })) : [];
    n.lain = n.anak.filter(a => !n.grid.includes(a));
    n.kol = n.grid.length ? Math.min(5, Math.ceil(Math.sqrt(n.grid.length))) : 0;
    const gridW = n.kol ? n.kol * NW + (n.kol - 1) * GX + 24 : 0;
    const lainW = n.lain.reduce((s, a) => s + ukur(a), 0) + Math.max(0, n.lain.length - 1) * GX;
    n.w = Math.max(NW, lainW + (gridW && lainW ? GX : 0) + gridW);
    return n.w;
  }
  const bands = [];
  let tinggi = 0, TOPB = TOP;
  function tempatkan(n, x0, kedalaman) {
    n.x = x0 + n.w / 2 - NW / 2; n.y = TOPB + kedalaman * ROWH;
    tinggi = Math.max(tinggi, n.y + NH);
    const gridW = n.kol ? n.kol * NW + (n.kol - 1) * GX + 24 : 0;
    const lainW = n.lain.reduce((s, a) => s + a.w, 0) + Math.max(0, n.lain.length - 1) * GX;
    let x = x0 + (n.w - (lainW + (gridW && lainW ? GX : 0) + gridW)) / 2;
    n.lain.forEach(a => { tempatkan(a, x, kedalaman + 1); x += a.w + GX; });
    if (n.kol) {
      if (lainW) x += 0;
      const gy = TOPB + (kedalaman + 1) * ROWH;
      n.frame = { x, y: gy - 12, w: gridW, h: Math.ceil(n.grid.length / n.kol) * GROW - GROW + NH + 24 };
      n.grid.forEach((a, i) => {
        a.x = x + 12 + (i % n.kol) * (NW + GX); a.y = gy + Math.floor(i / n.kol) * GROW; a.dalamGrid = n;
        tinggi = Math.max(tinggi, a.y + NH + 14);
      });
    }
  }
  // lajur UU disusun dalam beberapa baris supaya peta tidak memanjang ke samping
  const akarN = D.akar.map(id => { const r = byId.get(id); ukur(r); return r; });
  const totalW = akarN.reduce((s, r) => s + r.w + PAD * 2 + BANDGAP, 0);
  const maksBaris = Math.max(...akarN.map(r => r.w + PAD * 2), totalW / 3);
  const baris = [[]]; let isi = 0;
  akarN.forEach(r => {
    const w = r.w + PAD * 2;
    if (isi && isi + w > maksBaris + 1) { baris.push([]); isi = 0; }
    baris.at(-1).push(r); isi += w + BANDGAP;
  });
  let LEBAR = 0, by = 0;
  baris.forEach(rs => {
    let bx = 0; TOPB = by + TOP; tinggi = 0;
    const awal = bands.length;
    rs.forEach(r => {
      tempatkan(r, bx + PAD, 0);
      bands.push({ id: r.id, x: bx, y: by, w: r.w + PAD * 2, warna: r.warna, nama: singkat(r), judul: r.judul });
      bx += r.w + PAD * 2 + BANDGAP;
    });
    const h = tinggi + 26 - by;
    bands.slice(awal).forEach(b => b.h = h);
    LEBAR = Math.max(LEBAR, bx - BANDGAP); by += h + 46;
  });
  const TINGGI = by - 46;

  // ---------- DOM ----------
  const el = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const root = el('peta-root');
  const vp = el('peta-viewport'), kanvas = el('peta-kanvas'), svg = el('peta-garis');
  kanvas.style.width = LEBAR + 'px'; kanvas.style.height = TINGGI + 'px';
  svg.setAttribute('width', LEBAR); svg.setAttribute('height', TINGGI);

  let html = '';
  bands.forEach(b => {
    html += `<div class="peta-lajur" style="left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px;--c:${b.warna}"><div class="peta-lajur-judul" title="${esc(b.nama + ' tentang ' + b.judul)}">${esc(b.nama)}</div></div>`;
  });
  byId.forEach(n => {
    if (n.frame) html += `<div class="peta-frame" style="left:${n.frame.x}px;top:${n.frame.y}px;width:${n.frame.w}px;height:${n.frame.h}px;--c:${n.warna}"><span>${n.grid.length} turunan ${esc(singkat(n))}</span></div>`;
  });
  byId.forEach(n => {
    const mandat = n.jenis === 'Mandat', akar = D.akar.includes(n.id);
    const extra = n.induk.length > 1 ? `<span class="peta-plus" title="Juga diturunkan dari aturan lain">+${n.induk.length - 1}</span>` : '';
    html += `<button class="peta-node${mandat ? ' mandat' : ''}${akar ? ' akar' : ''}" data-id="${n.id}" style="left:${n.x}px;top:${n.y}px;--c:${n.warna}">
      <span class="peta-node-atas"><span class="peta-jenis">${esc(mandat ? 'Mandat' : n.jenis)}</span>${n.pasalUtama ? `<span class="peta-pasal">${esc(n.pasalUtama)}</span>` : ''}${extra}${n.catatan ? '<span class="peta-awas" title="Perlu dicek">!</span>' : ''}</span>
      ${mandat ? '' : `<span class="peta-nomor">${esc(singkat(n))}</span>`}
      <span class="peta-judul">${esc(n.judul)}</span></button>`;
  });
  kanvas.insertAdjacentHTML('beforeend', html);

  // ---------- garis ----------
  const bawah = n => [n.x + NW / 2, n.y + NH], atas = n => [n.x + NW / 2, n.y];
  let g = '';
  byId.forEach(p => {
    (p.lain || []).forEach(c => {
      const [x1, y1] = bawah(p), [x2, y2] = atas(c), ym = y1 + (y2 - y1) / 2;
      g += `<path class="peta-e utama" data-s="${p.id}" data-t="${c.id}" d="M${x1} ${y1}V${ym}H${x2}V${y2}" style="--c:${c.warna}"/>`;
    });
    if (p.frame) {
      const [x1, y1] = bawah(p), x2 = p.frame.x + p.frame.w / 2, y2 = p.frame.y, ym = y1 + (y2 - y1) / 2;
      g += `<path class="peta-e utama" data-s="${p.id}" data-grid="${p.id}" d="M${x1} ${y1}V${ym}H${x2}V${y2}" style="--c:${p.warna}"/>`;
    }
  });
  // hubungan tambahan (lintas induk): satu garis ke bingkai bila semua anggota bingkai punya induk tambahan yang sama
  const sudah = new Set();
  D.edges.filter(e => !e.utama).forEach(e => {
    const s = byId.get(e.s), t = byId.get(e.t);
    let tujuan = t, kunci = e.s + '>' + e.t;
    if (t.dalamGrid) {
      const semua = t.dalamGrid.grid.filter(a => a.induk.some(x => x.s === e.s)).length >= t.dalamGrid.grid.length * 0.7;
      if (semua) { tujuan = null; kunci = e.s + '>grid' + t.dalamGrid.id; }
    }
    if (sudah.has(kunci)) return; sudah.add(kunci);
    const [x1, y1] = bawah(s);
    const [x2, y2] = tujuan ? atas(tujuan) : [t.dalamGrid.frame.x + t.dalamGrid.frame.w - 30, t.dalamGrid.frame.y];
    const dy = Math.max(60, Math.abs(y2 - y1) / 2);
    g += `<path class="peta-e tambahan" data-s="${e.s}" data-t="${e.t}"${tujuan ? '' : ` data-grid="${t.dalamGrid.id}"`} d="M${x1} ${y1}C${x1} ${y1 + dy},${x2} ${y2 - dy},${x2} ${y2}" style="--c:${s.warna}"/>`;
  });
  svg.innerHTML = `<defs></defs>${g}`;

  // ---------- geser & zoom ----------
  let sk = 1, tx = 0, ty = 0;
  const terap = () => { kanvas.style.transform = `translate(${tx}px,${ty}px) scale(${sk})`; kanvas.style.setProperty('--inv', Math.min(5, Math.max(1, 0.9 / sk)).toFixed(2)); el('peta-zoom-nilai').textContent = Math.round(sk * 100) + '%'; };
  const batas = v => Math.min(1.6, Math.max(0.12, v));
  function zoomDi(f, cx, cy) {
    const s2 = batas(sk * f); tx = cx - (cx - tx) * s2 / sk; ty = cy - (cy - ty) * s2 / sk; sk = s2; terap();
  }
  function pas(x, y, w, h, maks = 1) {
    const W = vp.clientWidth, H = vp.clientHeight;
    sk = batas(Math.min(maks, (W - 40) / w, (H - 40) / h));
    tx = (W - w * sk) / 2 - x * sk; ty = Math.max(16, (H - h * sk) / 2) - y * sk; terap();
  }
  const pasSemua = () => pas(0, 0, LEBAR, TINGGI);
  const pusatkan = (n, s = Math.max(sk, 0.85)) => {
    sk = batas(s); tx = vp.clientWidth / 2 - (n.x + NW / 2) * sk; ty = vp.clientHeight / 3 - (n.y + NH / 2) * sk; terap();
  };
  vp.addEventListener('wheel', e => {
    e.preventDefault();
    const r = vp.getBoundingClientRect();
    if (e.ctrlKey || e.metaKey) zoomDi(Math.exp(-e.deltaY * (e.deltaMode ? 0.05 : 0.01)), e.clientX - r.left, e.clientY - r.top); // cubit trackpad / Ctrl+gulir
    else { tx -= e.deltaX; ty -= e.deltaY; terap(); }
  }, { passive: false });
  const ptr = new Map(); let geser = null, cubit = null, pindah = 0;
  vp.addEventListener('pointerdown', e => {
    ptr.set(e.pointerId, [e.clientX, e.clientY]); vp.setPointerCapture(e.pointerId); pindah = 0;
    if (ptr.size === 1) geser = [e.clientX - tx, e.clientY - ty];
    if (ptr.size === 2) { const [a, b] = [...ptr.values()]; cubit = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), s: sk }; geser = null; }
  });
  vp.addEventListener('pointermove', e => {
    if (!ptr.has(e.pointerId)) return;
    ptr.set(e.pointerId, [e.clientX, e.clientY]);
    if (cubit && ptr.size === 2) {
      const [a, b] = [...ptr.values()], r = vp.getBoundingClientRect();
      zoomDi(cubit.s * Math.hypot(a[0] - b[0], a[1] - b[1]) / cubit.d / sk, (a[0] + b[0]) / 2 - r.left, (a[1] + b[1]) / 2 - r.top);
    } else if (geser) {
      pindah += Math.abs(e.movementX) + Math.abs(e.movementY);
      tx = e.clientX - geser[0]; ty = e.clientY - geser[1]; terap();
      if (pindah > 4) vp.classList.add('menggeser');
    }
  });
  const lepas = e => { ptr.delete(e.pointerId); if (ptr.size < 2) cubit = null; if (!ptr.size) { geser = null; setTimeout(() => vp.classList.remove('menggeser'), 0); } };
  vp.addEventListener('pointerup', lepas); vp.addEventListener('pointercancel', lepas);

  // ---------- pilih & sorot ----------
  const naskahId = n => {
    if (typeof catalogRows === 'undefined' || !n.nomor) return null;
    let id = null, m;
    if ((m = n.nomor.match(/^(PMK|KMK)\D*?(\d+)(?:\/[A-Z.0-9]+)?\/(\d{4})/i))) id = `${m[1].toLowerCase()}-${m[2]}-${m[3]}`;
    else if ((m = n.nomor.match(/^(PER|KEP)-0*([\d.]+)\/IJ(?:\.\d+)?\/(\d{4})/i))) id = `${m[1].toLowerCase()}-${m[2].replace('.', '-')}-ij-${m[3]}`;
    else if ((m = n.nomor.match(/^SE-0*(\d+)\/MK\.(\d+)\/(\d{4})/i))) id = `se-${m[1]}-mk${m[2]}-${m[3]}`;
    else if ((m = n.nomor.match(/^(UU|PP|Perpres|PermenpanRB|Perpu|Perppu)\s+(?:(?:No\.?|Nomor)\s*)?(\d+)\s+Tahun\s+(\d{4})/i))) id = `${m[1].toLowerCase().replace('perppu', 'perpu')}-${m[2]}-${m[3]}`;
    if (!id) return null;
    return catalogRows.some(r => r.id === id && r.ready) ? id : null;
  };
  function leluhur(n, set = new Set()) { n.induk.forEach(e => { if (!set.has(e.s)) { set.add(e.s); leluhur(byId.get(e.s), set); } }); return set; }
  function keturunan(n, set = new Set()) { n.turunan.forEach(e => { if (!set.has(e.t)) { set.add(e.t); keturunan(byId.get(e.t), set); } }); return set; }
  let terpilih = null;
  function pilih(id, fokus) {
    const n = byId.get(id); terpilih = n;
    const naik = leluhur(n), turun = keturunan(n), aktif = new Set([id, ...naik, ...turun]);
    root.classList.add('ada-pilihan');
    kanvas.querySelectorAll('.peta-node').forEach(b => {
      const i = +b.dataset.id;
      b.classList.toggle('terang', aktif.has(i)); b.classList.toggle('dipilih', i === id);
    });
    svg.querySelectorAll('.peta-e').forEach(p => {
      const s = +p.dataset.s, t = p.dataset.t !== undefined ? +p.dataset.t : null, gr = p.dataset.grid !== undefined ? byId.get(+p.dataset.grid) : null;
      const kena = aktif.has(s) && (t !== null ? aktif.has(t) : gr && gr.grid.some(a => aktif.has(a.id)));
      p.classList.toggle('terang', !!kena);
    });
    kanvas.querySelectorAll('.peta-frame').forEach(f => f.classList.remove('terang'));
    const tautan = (e, arah) => {
      const m = byId.get(arah === 'naik' ? e.s : e.t);
      return `<li><button class="peta-link" data-id="${m.id}" style="--c:${m.warna}"><b>${esc(m.jenis === 'Mandat' ? 'Mandat' : singkat(m))}</b> ${esc(m.judul)}</button>${e.pasal ? `<span class="peta-pasal kecil">${esc(e.pasal)}</span>` : ''}</li>`;
    };
    const nid = naskahId(n), uu = byId.get(n.uu);
    el('peta-info').innerHTML = `
      <button class="peta-info-tutup" onclick="petaTutupInfo()" aria-label="Tutup">✕</button>
      <div class="peta-info-jenis" style="--c:${n.warna}">${esc(n.jenis === 'Mandat' ? 'Mandat pengawasan' : n.jenis)} • lajur ${esc(singkat(uu))}</div>
      <h3>${esc(n.jenis === 'Mandat' ? n.judul : singkat(n))}</h3>
      ${n.jenis === 'Mandat' ? '' : `<p class="peta-info-judul">${esc(n.judul)}</p>`}
      ${n.ubah ? `<p class="peta-info-catatan">Sebagaimana telah diubah dengan ${esc(n.ubah)}</p>` : ''}
      ${n.catatan ? `<p class="peta-info-awas">⚠️ ${esc(n.catatan)}</p>` : ''}
      ${nid ? `<button class="peta-buka" onclick="petaBukaNaskah('${nid}')">📜 Baca naskahnya</button>` : ''}
      ${n.induk.length ? `<div class="peta-info-sub">Dasar / pemberi mandat</div><ul>${n.induk.map(e => tautan(e, 'naik')).join('')}</ul>` : ''}
      ${n.turunan.length ? `<div class="peta-info-sub">Turunan (${n.turunan.length})</div><ul>${n.turunan.map(e => tautan(e, 'turun')).join('')}</ul>` : '<div class="peta-info-sub">Belum ada turunan di peta</div>'}`;
    el('peta-info').classList.add('tampil');
    if (fokus) pusatkan(n);
  }
  function lepasPilihan() {
    terpilih = null; root.classList.remove('ada-pilihan');
    kanvas.querySelectorAll('.terang,.dipilih').forEach(x => x.classList.remove('terang', 'dipilih'));
    svg.querySelectorAll('.terang').forEach(x => x.classList.remove('terang'));
    el('peta-info').classList.remove('tampil');
  }
  window.petaTutupInfo = lepasPilihan;
  window.petaBukaNaskah = id => { switchMode('sdsn'); openRegulation(id); };
  kanvas.addEventListener('click', e => {
    if (vp.classList.contains('menggeser')) return;
    const b = e.target.closest('.peta-node');
    if (b) pilih(+b.dataset.id, false); else lepasPilihan();
  });
  el('peta-info').addEventListener('click', e => { const b = e.target.closest('.peta-link'); if (b) { pilih(+b.dataset.id, true); tampilkanPeta(); } });

  // ---------- kontrol ----------
  el('peta-zoom-in').onclick = () => zoomDi(1.25, vp.clientWidth / 2, vp.clientHeight / 2);
  el('peta-zoom-out').onclick = () => zoomDi(0.8, vp.clientWidth / 2, vp.clientHeight / 2);
  el('peta-pas').onclick = pasSemua;
  el('peta-semua').onchange = e => root.classList.toggle('semua-garis', e.target.checked);
  el('peta-legenda').innerHTML = bands.map(b => `<button class="peta-chip" data-band="${b.id}" style="--c:${b.warna}" title="${esc(b.nama + ' tentang ' + b.judul)}"><i></i>${esc(b.nama)}</button>`).join('');
  el('peta-legenda').addEventListener('click', e => {
    const c = e.target.closest('.peta-chip'); if (!c) return;
    const b = bands.find(x => x.id === +c.dataset.band); tampilkanPeta();
    if (daftarAktif) { document.getElementById('daftar-' + b.id)?.scrollIntoView({ block: 'start', behavior: 'smooth' }); return; }
    pas(b.x, b.y, b.w, Math.min(b.h, 900), 1);
  });

  // ---------- cari ----------
  const cari = el('peta-cari'), hasil = el('peta-hasil');
  const teks = n => `${n.nomor} ${singkat(n)} ${n.judul} ${n.ubah}`.toLowerCase();
  cari.addEventListener('input', () => {
    const q = cari.value.trim().toLowerCase();
    kanvas.querySelectorAll('.peta-node').forEach(b => b.classList.toggle('cocok', !!q && teks(byId.get(+b.dataset.id)).includes(q)));
    root.classList.toggle('mencari', !!q);
    if (!q) { hasil.innerHTML = ''; hasil.hidden = true; return; }
    const ada = [...byId.values()].filter(n => teks(n).includes(q)).slice(0, 12);
    hasil.innerHTML = ada.length ? ada.map(n => `<button data-id="${n.id}" style="--c:${n.warna}"><i></i><b>${esc(n.jenis === 'Mandat' ? 'Mandat' : singkat(n))}</b> <span>${esc(n.judul)}</span></button>`).join('') : '<div class="kosong">Tidak ditemukan</div>';
    hasil.hidden = false;
  });
  cari.addEventListener('keydown', e => { if (e.key === 'Enter') hasil.querySelector('button')?.click(); if (e.key === 'Escape') { cari.value = ''; cari.dispatchEvent(new Event('input')); } });
  hasil.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; hasil.hidden = true; tampilkanPeta(); pilih(+b.dataset.id, true); });

  // ---------- tampilan daftar ----------
  let daftarAktif = false;
  function pohon(n, edge) {
    const isi = `<span class="peta-jenis" style="--c:${n.warna}">${esc(n.jenis === 'Mandat' ? 'Mandat' : n.jenis)}</span> <b>${esc(n.jenis === 'Mandat' ? '' : singkat(n))}</b> ${esc(n.judul)}${edge && edge.pasal ? ` <span class="peta-pasal kecil">${esc(edge.pasal)}</span>` : ''}`;
    const lain = n.turunan.filter(e => !e.utama).map(e => {
      const m = byId.get(e.t);
      return `<li><button class="peta-link silang" data-id="${m.id}"><span class="peta-jenis" style="--c:${m.warna}">${esc(m.jenis === 'Mandat' ? 'Mandat' : m.jenis)}</span> <b>${esc(m.jenis === 'Mandat' ? '' : singkat(m))}</b> ${esc(m.judul)}${e.pasal ? ` <span class="peta-pasal kecil">${esc(e.pasal)}</span>` : ''} <span class="silang-ket">↗ juga di lajur ${esc(singkat(byId.get(m.uu)))}</span></button></li>`;
    }).join('');
    const jumlah = n.anak.length + n.turunan.filter(e => !e.utama).length;
    if (!jumlah) return `<li><button class="peta-link" data-id="${n.id}">${isi}</button></li>`;
    return `<li><details${n.anak.length < 8 ? ' open' : ''}><summary><button class="peta-link" data-id="${n.id}">${isi}</button><span class="jml">${jumlah}</span></summary><ul>${n.anak.map(a => pohon(a, a.induk.find(e => e.utama))).join('')}${lain}</ul></details></li>`;
  }
  el('peta-daftar').innerHTML = bands.map(b => {
    const r = byId.get(b.id);
    const isi = pohon(r, null).replace(/^<li><details[^>]*><summary>.*?<\/summary><ul>/s, '').replace(/<\/ul><\/details><\/li>$/s, '');
    return `<section class="peta-daftar-uu" id="daftar-${b.id}" style="--c:${b.warna}"><h3>${esc(b.nama)} <span>${esc(r.judul)}</span></h3><ul>${isi.startsWith('<li><button') && !r.turunan.length ? '' : isi}</ul></section>`;
  }).join('');
  el('peta-daftar').addEventListener('click', e => {
    const b = e.target.closest('.peta-link'); if (!b) return;
    e.preventDefault(); tampilkanPeta(); pilih(+b.dataset.id, true);
  });
  function tampilkanPeta() { daftarAktif = false; root.classList.remove('mode-daftar'); el('peta-btn-peta').classList.add('aktif'); el('peta-btn-daftar').classList.remove('aktif'); }
  el('peta-btn-peta').onclick = tampilkanPeta;
  el('peta-btn-daftar').onclick = () => { daftarAktif = true; root.classList.add('mode-daftar'); el('peta-btn-daftar').classList.add('aktif'); el('peta-btn-peta').classList.remove('aktif'); };

  // ringkasan
  const jml = j => D.nodes.filter(n => j(n)).length;
  el('peta-ringkas').textContent = `${D.akar.length} UU/Perpu • ${jml(n => n.jenis !== 'Mandat' && !D.akar.includes(n.id))} aturan turunan • ${jml(n => n.jenis === 'Mandat')} mandat`;

  // tampil pertama kali saat tab dibuka (ukuran viewport baru ada setelah terlihat)
  let siap = false;
  window.petaDibuka = () => { if (!siap && vp.clientWidth) { siap = true; pasSemua(); } };
})();
