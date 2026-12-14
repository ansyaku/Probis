// Tombol melayang "Home" untuk portal dan semua laman topik. Muncul setelah halaman digulir.
(() => {
  const gaya = document.createElement('style');
  gaya.textContent = `
    .tombol-home { position: fixed; right: 22px; bottom: calc(20px + env(safe-area-inset-bottom, 0px)); z-index: 90;
      padding: 11px 18px; border: 1px solid rgba(255,255,255,.35); border-radius: 999px; background: #0f2c59; color: #fff;
      font: 700 14px/1.4 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; text-decoration: none;
      box-shadow: 0 4px 16px rgba(15,44,89,.32); opacity: 0; visibility: hidden; transform: translateY(8px);
      transition: opacity .18s, transform .18s, visibility .18s; }
    .tombol-home.tampil { opacity: 1; visibility: visible; transform: none; }
    .tombol-home:hover { background: #1e4278; }
    .tombol-home:focus-visible { outline: 3px solid #c6972c; outline-offset: 2px; }
    @media print { .tombol-home { display: none; } }`;
  document.head.appendChild(gaya);

  const t = document.createElement('a');
  t.className = 'tombol-home';
  t.href = 'index.html';
  t.textContent = '🏠 Home';
  t.title = 'Kembali ke daftar probis';
  // Di portal cukup pindah layar, tanpa memuat ulang halaman
  if (typeof backToCatalog === 'function') t.addEventListener('click', e => { e.preventDefault(); backToCatalog(); });
  document.body.appendChild(t);

  const cek = () => t.classList.toggle('tampil', scrollY > 250);
  addEventListener('scroll', cek, { passive: true });
  cek();
})();
