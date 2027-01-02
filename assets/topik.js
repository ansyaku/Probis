/* Tab Topics: rak buku per topik. Menambah naskah cukup menambah id di `items`;
   id yang belum ada di katalog (belum dikonversi) otomatis disembunyikan, jadi boleh dicantumkan lebih dulu.
   Satu Naskah selalu tampil paling atas di tiap subtopik. */
window.TOPIK = [
  { key: 'fiskal', nama: 'Keuangan Negara & BLU', ikon: '🏛️', warna: '#3d4f8a', ket: 'Keuangan negara dan perbendaharaan, subsidi dan PSO, Badan Layanan Umum (termasuk BPDP dan LPDP), keanggotaan organisasi internasional, dan SOP Kementerian Keuangan',
    sub: [
      { nama: 'Keuangan negara dan perbendaharaan', items: ['uu-17-2003', 'uu-1-2004', 'uu-15-2004', 'pp-39-2007', 'pp-23-2005', 'pp-74-2012', 'pp-71-2010', 'pp-8-2006', 'pp-50-2018', 'perpres-75-2021', 'pmk-67-2026', 'pmk-147-2021', 'pp-60-2008', 'pmk-222-2021', 'kmk-105-2022', 'pmk-10-2015', 'pmk-255-2015', 'pmk-100-2025', 'pp-45-2013', 'pmk-129-2020', 'pmk-202-2022', 'pmk-76-2025', 'satu-pmk-129-2020', 'pmk-173-2023', 'pmk-174-2023', 'pmk-175-2023', 'pmk-155-2023', 'pmk-72-2026', 'pmk-179-2017', 'uu-15-2006'] },
      { nama: 'Subsidi, kompensasi, dan kewajiban pelayanan publik (PSO)', items: ['pmk-20-2025', 'pmk-166-2023', 'pmk-73-2025', 'pmk-2-2024', 'pmk-97-2022', 'pmk-84-2016', 'pmk-173-2013', 'permenhub-55-2019', 'permenhub-73-2019'] },
      { nama: 'Organisasi, proses bisnis, dan SOP Kementerian Keuangan', items: ['satu-pmk-131-2015', 'pmk-131-2015', 'pmk-128-2020', 'kmk-158-2020', 'kmk-269-2021', 'pmk-164-2021'] },
      { nama: 'Keanggotaan dan kontribusi pada organisasi internasional', items: ['perpres-30-2019', 'keppres-13-2023', 'permenlu-8-2023', 'satu-uu-9-1966', 'uu-26-1956', 'uu-8-1966', 'uu-9-1966', 'uu-2-1967', 'perpres-172-2015'] },
      { nama: 'Badan Layanan Umum (BLU)', items: ['satu-pp-23-2005', 'pp-23-2005', 'pp-74-2012', 'satu-pmk-129-2020', 'pmk-129-2020', 'pmk-202-2022', 'pmk-76-2025', 'pmk-54-2024', 'pmk-94-2024', 'permendagri-79-2018'] },
      { nama: 'BLU pengelola dana perkebunan (BPDP)', items: ['pp-24-2015', 'perpres-132-2024', 'per-4-bpdp-2026'] },
      { nama: 'LPDP dan dana abadi pendidikan', items: ['perpres-111-2021', 'pmk-238-2010', 'pmk-47-2020'] }
    ] },
  { key: 'perencanaan', nama: 'Perencanaan & Penganggaran', ikon: '📊', warna: '#4a6b2f', ket: 'Perencanaan pembangunan nasional, RPJMN dan RKP, penganggaran, standar biaya, dan PNBP',
    sub: [
      { nama: 'Perencanaan pembangunan nasional', items: ['uu-25-2004', 'pp-17-2017', 'pp-20-2004', 'pp-39-2006', 'pp-40-2006', 'perpres-12-2025', 'permen-ppn-4-2026', 'satu-perpres-3-2016', 'perpres-3-2016', 'permen-ppn-4-2025', 'permen-ppn-6-2019', 'permen-ppn-1-2025'] },
      { nama: 'Rencana kerja K/L dan sinkronisasi perencanaan dan penganggaran', items: ['permen-ppn-3-2024', 'permen-ppn-6-2026', 'permen-ppn-1-2021'] },
      { nama: 'Pemantauan, evaluasi, dan manajemen risiko pembangunan', items: ['permen-ppn-11-2024', 'permen-ppn-1-2023', 'kepmenaker-121-2026', 'perpres-39-2023'] },
      { nama: 'Tujuan Pembangunan Berkelanjutan (TPB/SDGs) dan rencana aksi nasional', items: ['permen-ppn-6-2024', 'permen-ppn-1-2024', 'permen-ppn-1-2026', 'permen-ppn-8-2026'] },
      { nama: 'Penganggaran dan pelaksanaan anggaran', items: ['pmk-62-2023', 'pmk-107-2024', 'pmk-41-2026', 'pmk-73-2025', 'pmk-139-2024', 'pmk-23-2021', 'satu-pmk-127-2020', 'pmk-127-2020', 'kmk-191-2026'] },
      { nama: 'Standar biaya', items: ['pmk-54-2026', 'kmk-296-2026', 'pmk-3-2026'] },
      { nama: 'Penerimaan negara bukan pajak', items: ['uu-9-2018', 'pp-44-2025', 'pp-19-2025', 'pmk-212-2021', 'pmk-64-2026', 'pmk-51-2023', 'satu-pmk-118-2019', 'pmk-118-2019', 'pmk-45-2024', 'pmk-27-2024', 'pmk-94-2024', 'pmk-17-2022', 'pp-76-2020', 'pmk-115-2025', 'satu-pmk-179-2022', 'pmk-179-2022', 'pmk-12-2022'] }
    ] },
  { key: 'pembiayaan', nama: 'Pembiayaan & Utang Negara', ikon: '💹', warna: '#2f5d8a', ket: 'Surat utang negara, SBSN, pinjaman dan hibah, defisit, lindung nilai, penjaminan pemerintah, dan KPBU',
    sub: [
      { nama: 'Surat Utang Negara (SUN)', items: ['uu-24-2002', 'pp-76-2005', 'pmk-111-2024', 'pmk-94-2025', 'pmk-114-2023'] },
      { nama: 'Surat Berharga Syariah Negara (SBSN)', items: ['uu-19-2008', 'pp-16-2023', 'pmk-100-2023', 'permen-ppn-8-2020'] },
      { nama: 'Pinjaman dan hibah', items: ['pp-10-2011', 'pmk-117-2022', 'pp-38-2025', 'pmk-88-2024', 'permen-ppn-10-2020', 'permen-ppn-5-2025', 'permen-ppn-5-2022', 'permen-ppn-6-2025', 'kepmen-ppn-15-2026', 'kepmen-ppn-45-2026', 'kepmen-ppn-52-2026', 'kepmen-ppn-109-2026', 'permen-ppn-2-2014', 'permen-ppn-6-2016'] },
      { nama: 'Defisit, risiko, dan lindung nilai', items: ['pp-23-2003', 'pmk-36-2017'] },
      { nama: 'Penjaminan pemerintah', items: ['perpres-82-2015', 'perpres-103-2020', 'pmk-69-2023'] },
      { nama: 'Obligasi dan sukuk daerah', items: ['pmk-87-2024'] },
      { nama: 'Kerja sama pemerintah dan badan usaha (KPBU)', items: ['satu-permen-ppn-7-2023', 'perpres-38-2015', 'pmk-68-2024', 'perpres-3-2016', 'perpres-82-2015', 'satu-pmk-223-2012', 'pmk-223-2012', 'pmk-170-2018', 'pmk-260-2016', 'permen-ppn-6-2022', 'permen-ppn-9-2025', 'permen-ppn-7-2023', 'permen-ppn-4-2015'] }
    ] },
  { key: 'kekayaan-negara', nama: 'Barang Milik Negara & Piutang', ikon: '🏷️', warna: '#6b4a2f', ket: 'Barang milik negara/daerah, piutang negara, lelang, dan penilaian kekayaan negara (kekayaan negara yang tidak dipisahkan)',
    sub: [
      { nama: 'Barang milik negara/daerah (BMN/BMD)', items: ['satu-pp-27-2014', 'pmk-153-2021', 'pmk-40-2024', 'pmk-115-2020', 'satu-pmk-111-2016', 'pmk-111-2016', 'pmk-165-2021', 'pmk-181-2016', 'pmk-207-2021', 'pmk-83-2016', 'satu-pmk-145-2021', 'pmk-145-2021', 'pmk-162-2023', 'perber-186-2009', 'pmk-138-2024', 'pmk-140-2020', 'pmk-207-2022', 'pmk-120-2024', 'pmk-225-2021'] },
      { nama: 'Piutang negara', items: ['perpu-49-1960', 'satu-pp-28-2022', 'pp-28-2022', 'pp-4-2026', 'satu-pp-14-2005', 'pp-14-2005', 'pp-33-2006', 'pp-35-2017'] },
      { nama: 'Lelang', items: ['stb-189-1908', 'pmk-122-2023', 'pmk-86-2024'] },
      { nama: 'Penilaian kekayaan negara dan SDA', items: ['pmk-99-2024', 'perdirjen-kn-5-2021', 'perpres-75-2017'] }
    ] },
  { key: 'perpajakan', nama: 'Perpajakan', ikon: '🧾', warna: '#6b3d8a', ket: 'Ketentuan umum perpajakan, PPh, PPN dan PPnBM, bea meterai, pajak daerah, fasilitas, dan pajak minimum global',
    sub: [
      { nama: 'Ketentuan umum dan tata cara perpajakan', items: ['satu-uu-6-1983', 'uu-7-2021', 'satu-pmk-81-2024', 'pmk-81-2024', 'pmk-54-2025', 'pmk-1-2026', 'pmk-15-2025', 'pmk-111-2025', 'pmk-172-2023', 'pmk-58-2022', 'pmk-129-2023', 'pmk-18-2021', 'pp-50-2022', 'perpres-40-2018', 'pmk-108-2025', 'uu-14-2002', 'pmk-28-2026', 'pmk-17-2025', 'satu-pmk-118-2024', 'pmk-118-2024', 'pmk-71-2026', 'pmk-177-2022', 'pmk-142-2023', 'pp-9-2021', 'pmk-79-2023', 'pmk-2-2023', 'per-11-pj-2025'] },
      { nama: 'Penagihan pajak', items: ['satu-uu-19-1997', 'uu-19-1997', 'uu-19-2000', 'pmk-61-2023', 'pp-137-2000'] },
      { nama: 'PPh (umum)', items: ['satu-uu-7-1983', 'satu-pp-55-2022', 'pp-55-2022', 'pp-20-2026', 'pmk-66-2023', 'pmk-72-2023', 'pmk-96-2009', 'pmk-169-2015', 'pmk-74-2024', 'pp-19-2009', 'pp-49-2021', 'pmk-82-2009', 'pmk-14-2011', 'pp-9-2021', 'pp-93-2010'] },
      { nama: 'PPh 15', items: ['kmk-416-1996', 'kmk-417-1996', 'kmk-475-1996', 'kmk-634-1994', 'kmk-543-2002'] },
      { nama: 'PPh 21', items: ['pp-58-2023', 'pmk-168-2023', 'pp-68-2009', 'pmk-16-2010', 'pmk-262-2010', 'pp-80-2010'] },
      { nama: 'PPh 22', items: ['pmk-51-2025', 'pmk-37-2025', 'satu-pmk-48-2023', 'pmk-50-2025'] },
      { nama: 'PPh 23', items: ['pmk-141-2015', 'pmk-251-2008', 'pmk-69-2022'] },
      { nama: 'PPh 24', items: ['pmk-192-2018'] },
      { nama: 'PPh 25', items: ['pmk-215-2018'] },
      { nama: 'PPh Pasal 4 ayat (2) (final)', items: ['satu-pp-41-1994', 'pp-41-1994', 'pp-14-1997', 'satu-pp-51-2008', 'pp-51-2008', 'pp-40-2009', 'pp-9-2022', 'pp-34-2016', 'pp-34-2017', 'pp-131-2000', 'pp-132-2000', 'pp-91-2021', 'pp-22-2024', 'pp-15-2009', 'satu-pp-131-2000', 'pp-123-2015'] },
      { nama: 'Perpajakan internasional dan pajak minimum global', items: ['pmk-136-2024', 'perpres-77-2019', 'pmk-35-2019', 'pmk-192-2018', 'kmk-417-1996', 'kmk-634-1994', 'pmk-82-2009', 'pmk-14-2011'] },
      { nama: 'Bea meterai', items: ['uu-10-2020', 'pmk-78-2024', 'pp-86-2021'] },
      { nama: 'Pajak pertambahan nilai dan PPnBM', items: ['satu-pmk-48-2023', 'pmk-48-2023', 'pmk-52-2025', 'satu-uu-8-1983', 'satu-pmk-11-2025', 'pmk-11-2025', 'pmk-53-2025', 'pp-49-2022', 'satu-pp-73-2019', 'pp-73-2019', 'pp-74-2021', 'pp-61-2020', 'pmk-59-2024', 'pp-47-2020', 'pmk-60-2022', 'pmk-131-2024', 'pp-44-2022', 'pmk-50-2025', 'pmk-69-2022', 'pmk-5-2020'] },
      { nama: 'Pajak daerah dan retribusi daerah', items: ['uu-1-2022', 'pp-35-2023', 'permen-esdm-5-2024', 'permendagri-16-2025', 'permendagri-11-2026'] },
      { nama: 'Pajak Bumi dan Bangunan (PBB)', items: ['satu-pmk-186-2019', 'pmk-186-2019', 'pmk-234-2022', 'pmk-85-2024'] },
      { nama: 'Fasilitas perpajakan di kawasan', items: ['pp-41-2021'] },
      { nama: 'Perpajakan sektor migas dan minerba', items: ['pmk-67-2020', 'satu-pp-79-2010', 'pp-37-2018', 'pp-15-2022', 'pp-41-1982'] }
    ] },
  { key: 'pabean-cukai', nama: 'Pabean & Cukai', ikon: '🛃', warna: '#1f5f7a', ket: 'Kepabeanan impor dan ekspor, bea keluar, tempat penimbunan berikat, barang kiriman, dan cukai',
    sub: [
      { nama: 'Undang-Undang Kepabeanan dan Cukai', items: ['satu-uu-10-1995', 'uu-10-1995', 'uu-17-2006', 'satu-uu-11-1995', 'uu-11-1995', 'uu-39-2007'] },
      { nama: 'Impor, nilai pabean, dan sanksi', items: ['pmk-46-2022', 'pmk-26-2017', 'pmk-144-2022', 'satu-pp-28-2008', 'pp-28-2008', 'pp-39-2019', 'satu-pmk-158-2017', 'pmk-158-2017', 'pmk-97-2020', 'pp-34-2011', 'pmk-145-2022', 'pmk-149-2022', 'pmk-51-2017', 'pmk-136-2022', 'pmk-200-2011', 'pmk-258-2016', 'pp-21-1996', 'pp-55-1996', 'pp-54-2023', 'satu-pmk-200-2011', 'satu-pmk-51-2017', 'permendag-16-2025', 'perpres-44-2018', 'satu-per-13-bc-2021', 'per-13-bc-2021', 'per-7-bc-2023', 'inpres-5-2020', 'pmk-78-2023', 'pmk-185-2022', 'per-1-bc-2023', 'per-11-bc-2024', 'pmk-178-2017', 'pmk-106-2019', 'pmk-175-2021', 'pmk-45-2026', 'pmk-102-2019', 'pmk-216-2019', 'pmk-103-2007', 'pmk-200-2019', 'pmk-40-2018', 'per-13-bc-2026', 'satu-per-10-bc-2022', 'per-10-bc-2022', 'uu-1-2021', 'pmk-122-2021', 'pmk-91-2022', 'uu-7-1994', 'pmk-56-2022'] },
      { nama: 'Karantina hewan, ikan, dan tumbuhan', items: ['uu-21-2019', 'pp-29-2023', 'perbarantin-1-2024', 'perbarantin-14-2024', 'perbarantin-2-2025', 'pmk-27-2024', 'perbarantin-3-2024', 'perbarantin-9-2024'] },
      { nama: 'Barang kiriman', items: ['satu-pmk-96-2023', 'pmk-96-2023', 'pmk-111-2023', 'pmk-4-2025', 'pmk-141-2023', 'per-8-bc-2025'] },
      { nama: 'Ekspor dan bea keluar', items: ['pp-55-2008', 'pmk-155-2022', 'pmk-106-2022', 'satu-pmk-38-2024', 'pmk-38-2024', 'pmk-68-2025', 'uu-2-2009', 'pp-43-2019', 'permendag-6-2026', 'permendag-34-2023', 'permendag-39-2020', 'permendag-19-2019', 'permendag-59-2019', 'satu-permendag-24-2018', 'permendag-24-2018', 'per-23-bc-2024', 'per-22-bc-2024'] },
      { nama: 'Kawasan pabean, TPS, penimbunan, dan barang tidak dikuasai', items: ['pmk-109-2020', 'per-10-bc-2020', 'pmk-108-2020', 'pmk-92-2025', 'per-10-bc-2026'] },
      { nama: 'Penindakan, patroli laut, dan pembukuan', items: ['pmk-81-2021', 'pmk-105-2023', 'pmk-179-2019', 'pmk-104-2024'] },
      { nama: 'Tempat penimbunan berikat dan kawasan', items: ['satu-pp-32-2009', 'pp-32-2009', 'pp-85-2015', 'satu-pmk-131-2018', 'pmk-131-2018', 'pmk-65-2021', 'pmk-120-2013', 'satu-pmk-272-2015', 'pmk-272-2015', 'pmk-28-2018', 'pp-41-2021', 'pmk-22-2023', 'per-4-bc-2025', 'per-27-bc-2023', 'per-19-bc-2022'] },
      { nama: 'Mitra utama kepabeanan dan operator ekonomi bersertifikat (MITA, AEO)', items: ['pmk-128-2023', 'pmk-137-2023', 'satu-kep-173-bc-2024', 'kep-173-bc-2024', 'kep-37-bc-2025', 'kep-46-bc-2026', 'kep-146-bc-2026', 'per-21-bc-2024', 'per-20-bc-2024'] },
      { nama: 'Jaminan kepabeanan dan cukai', items: ['pmk-168-2022'] },
      { nama: 'Pelunasan dan pita cukai', items: ['per-9-bc-2024', 'per-1-bc-2026', 'per-24-bc-2018'] },
      { nama: 'Tarif cukai', items: ['satu-pmk-192-2021', 'pmk-192-2021', 'pmk-109-2022', 'pmk-191-2022', 'pmk-97-2024', 'satu-pmk-193-2021', 'pmk-193-2021', 'pmk-192-2022', 'pmk-96-2024', 'pmk-160-2023', 'per-19-bc-2024', 'satu-per-16-bc-2022', 'per-16-bc-2022', 'per-17-bc-2022'] },
      { nama: 'Pembebasan cukai', items: ['satu-pmk-82-2024', 'pmk-82-2024', 'pmk-34-2026'] }
    ] },
  { key: 'bank', nama: 'Bank', ikon: '🏦', warna: '#1f5f8b', ket: 'Perbankan dan prinsip kehati-hatian bank: permodalan, likuiditas, risiko, dan pelaporan',
    sub: [
      { nama: 'Perbankan', items: ['satu-uu-7-1992', 'uu-7-1992', 'uu-10-1998', 'pp-21-2018', 'pp-34-2023', 'pojk-17-2023', 'satu-pojk-5-2024', 'pojk-18-2016', 'seojk-34-2016', 'pojk-6-2015'] },
      { nama: 'Prinsip kehati-hatian bank: permodalan, likuiditas, risiko, dan pelaporan', items: ['satu-pojk-32-2018', 'satu-pojk-11-2016', 'seojk-11-2019', 'pojk-27-2022', 'seojk-26-2016', 'pojk-4-2016', 'pojk-65-2016', 'pojk-18-2025', 'pojk-34-2016', 'seojk-6-2020', 'pojk-38-2019', 'pojk-31-2019', 'pojk-12-2024', 'pojk-11-2022', 'pojk-11-2016', 'seojk-48-2017', 'pojk-20-2025', 'seojk-12-2018', 'seojk-25-2023', 'pojk-32-2018', 'seojk-24-2021', 'seojk-23-2022', 'seojk-29-2025'] }
    ] },
  { key: 'asuransi', nama: 'Asuransi', ikon: '🛡️', warna: '#2e7d4f', ket: 'Perasuransian dan penjaminan',
    sub: [
      { nama: 'Perasuransian dan jaminan', items: ['satu-uu-40-2014', 'uu-42-1999', 'uu-1-2016', 'uu-34-1964', 'pp-17-1965', 'pp-18-1965', 'pmk-15-2017', 'pmk-16-2017', 'satu-pojk-1-2016', 'pojk-1-2016', 'pojk-36-2016', 'pojk-26-2025', 'pmk-36-2008', 'uu-33-1964', 'pojk-28-2025'] }
    ] },
  { key: 'dapen', nama: 'Dana Pensiun', ikon: '🧓', warna: '#8a5a1f', ket: 'Dana pensiun',
    sub: [
      { nama: 'Dana pensiun', items: ['pojk-27-2023', 'pojk-9-2014', 'pojk-28-2025', 'pojk-60-2020', 'pojk-15-2019', 'pojk-8-2018', 'pojk-35-2024'] }
    ] },
  { key: 'moneter', nama: 'Moneter', ikon: '💱', warna: '#5a3d8a', ket: 'Bank Indonesia, kebijakan moneter, dan pengelolaan uang Rupiah',
    sub: [
      { nama: 'Bank Indonesia dan kebijakan moneter', items: ['satu-uu-23-1999', 'uu-23-1999', 'uu-3-2004', 'uu-6-2009', 'pbi-13-2024', 'pbi-9-2025', 'keppres-23-2017', 'pbi-9-2024', 'pbi-11-2024', 'pbi-4-2024', 'satu-padg-27-2025', 'padg-27-2025', 'padg-22-2026', 'padg-26-2026', 'padg-39-2026', 'pbi-6-2025', 'pbi-5-2025', 'padg-19-2025', 'padg-31-2026', 'satu-padg-21-2025', 'padg-21-2025', 'juknis-1-dpma-2025', 'juknis-4-dpma-2025', 'padg-2-2026', 'padg-4-2026', 'satu-padg-18-2025', 'padg-18-2025', 'padg-34-2026', 'padg-29-2025', 'padg-22-2025', 'satu-padg-21-2023', 'padg-21-2023', 'satu-padg-20-2025', 'padg-20-2025'] },
      { nama: 'Pengelolaan uang Rupiah', items: ['pbi-3-2026', 'padg-42-2026'] }
    ] },
  { key: 'sispem', nama: 'Sistem Pembayaran', ikon: '💳', warna: '#2c6fb0', ket: 'Sistem pembayaran',
    sub: [
      { nama: 'Sistem pembayaran', items: ['uu-3-2011', 'pbi-10-2025', 'padg-32-2025', 'pbi-10-2026', 'pbi-23-7-2021', 'pbi-17-9-2015', 'padg-21-12-2019', 'padg-27-2026', 'padg-24-2025', 'padg-21-11-2019', 'satu-padg-17-2023', 'padg-17-2023', 'padg-1-2025', 'padg-14-2025', 'padg-3-2026', 'satu-padg-21-18-2019', 'padg-21-18-2019', 'padg-23-8-2021', 'padg-24-1-2022', 'padg-3-2025', 'pbi-19-8-2017', 'padg-19-10-2017', 'juknis-1-dksp-2026'] }
    ] },
  { key: 'valas', nama: 'Valuta Asing', ikon: '💵', warna: '#4f7a28', ket: 'Pasar uang dan pasar valuta asing, lalu lintas devisa, dan devisa hasil ekspor',
    sub: [
      { nama: 'Pasar uang dan pasar valuta asing', items: ['pbi-6-2024', 'satu-padg-13-2024', 'padg-13-2024', 'padg-16-2025', 'padg-9-2025', 'padg-17-2026', 'padg-13-2025', 'padg-11-2026', 'padg-7-2026', 'satu-padg-11-2024', 'padg-11-2024'] },
      { nama: 'Lalu lintas devisa dan pendanaan luar negeri bank', items: ['padg-12-2025', 'padg-13-2026', 'padg-19-2026', 'padg-8-2026', 'padg-5-2023', 'padg-24-26-2022', 'satu-padg-7-2024', 'padg-7-2024', 'satu-padg-21-28-2019', 'padg-21-28-2019'] },
      { nama: 'Devisa hasil ekspor', items: ['satu-pp-36-2023', 'pp-36-2023', 'pp-8-2025', 'pp-2-2026', 'pp-21-2026', 'pp-22-2024'] }
    ] },
  { key: 'pasar-modal', nama: 'Pasar Modal', ikon: '📈', warna: '#b23a48', ket: 'Pasar modal dan perdagangan berjangka komoditi',
    sub: [
      { nama: 'Pasar modal dan perdagangan berjangka', items: ['satu-uu-8-1995', 'satu-uu-32-1997', 'uu-10-2011', 'pojk-31-2015', 'pojk-32-2024', 'pojk-18-2024', 'pojk-13-2025', 'pojk-31-2025', 'pp-31-2022', 'satu-uu-9-2006', 'uu-9-2006', 'uu-9-2011', 'satu-pp-36-2007', 'pp-36-2007', 'pp-70-2013', 'pmk-50-2025', 'seojk-16-2021', 'pojk-35-2014', 'pojk-33-2014', 'pojk-27-2014', 'pojk-34-2014', 'pojk-37-2014'] }
    ] },
  { key: 'ssk', nama: 'Stabilitas & Pengawasan', ikon: '🏛️', warna: '#3d4a5c', ket: 'Stabilitas sistem keuangan, pengawasan OJK, dan penjaminan simpanan (LPS)',
    sub: [
      { nama: 'Stabilitas sistem keuangan', items: ['satu-padg-23-2025', 'satu-uu-9-2016', 'pmk-64-2025', 'perpu-1-2020', 'kmk-872-2018', 'pmk-33-2020', 'plps-1-2024', 'pojk-2-2018', 'satu-pojk-5-2024', 'pojk-5-2024', 'pojk-22-2026', 'plps-2-2024', 'pbi-4-2024', 'satu-padg-27-2025', 'padg-27-2025', 'padg-22-2026', 'padg-26-2026', 'padg-39-2026', 'pojk-26-2015', 'plps-3-2008', 'satu-plps-4-2006', 'plps-4-2006', 'satu-plps-5-2006', 'plps-5-2006', 'plps-5-2024', 'plps-3-2020', 'plps-2-2007', 'plps-3-2005', 'plps-2-2011', 'plps-1-2014', 'plps-2-2019', 'plps-1-2019', 'plps-1-2021', 'plps-2-2017', 'plps-3-2017', 'plps-1-2017', 'plps-3-2011', 'pbi-17-22-2015', 'padg-1-2026', 'padg-23-2025', 'uu-2-2020', 'pp-33-2020'] },
      { nama: 'Pengawasan jasa keuangan dan penjaminan simpanan', items: ['satu-uu-21-2011', 'satu-uu-24-2004', 'uu-7-2009', 'pp-66-2008', 'pp-33-2020', 'pmk-27-2026', 'pmk-33-2020', 'plps-1-2024', 'plps-2-2024', 'plps-2-2020', 'plps-4-2024', 'plps-1-2018', 'plps-2-2025', 'plps-1-2025', 'plps-1a-2005', 'plps-1-2023', 'plps-1-2015', 'plps-1-2007', 'plps-2-2005', 'plps-2-2008', 'satu-plps-1-2006', 'plps-1-2006', 'satu-plps-1-2022', 'plps-1-2022', 'plps-1-2010', 'plps-2-2014', 'satu-plps-2-2010', 'plps-2-2010', 'satu-plps-1-2005', 'plps-1-2005', 'plps-2-2022', 'satu-plps-4-2019', 'plps-4-2019', 'satu-plps-1-2011', 'plps-1-2011', 'plps-3-2019', 'plps-1-2012'] }
    ] },
  { key: 'sektor-keuangan', nama: 'Lainnya', ikon: '📁', warna: '#1d5c7a', ket: 'Pengembangan sektor keuangan, profesi keuangan, lembaga pembiayaan dan pergadaian, pelindungan konsumen, dan anti pencucian uang',
    sub: [
      { nama: 'Pengembangan dan penguatan sektor keuangan', items: ['uu-4-2023', 'pp-43-2025', 'pp-49-2024', 'perpres-114-2020', 'pojk-30-2024', 'pojk-42-2024', 'pmk-69-2022', 'pojk-22-2015', 'pojk-1-2015', 'pp-11-2014'] },
      { nama: 'Profesi keuangan: akuntan, penilai, aktuaris, konsultan pajak', items: ['uu-34-1954', 'uu-5-2011', 'pp-20-2015', 'pmk-216-2017', 'satu-pmk-101-2014', 'pmk-101-2014', 'pmk-56-2017', 'pmk-228-2019', 'pmk-227-2020', 'pmk-55-2026', 'pmk-44-2026', 'pojk-5-2025'] },
      { nama: 'Lembaga pembiayaan dan pergadaian', items: ['pojk-30-2014', 'pojk-31-2016'] },
      { nama: 'Pelindungan konsumen dan penyelesaian sengketa sektor jasa keuangan', items: ['pojk-61-2020', 'pojk-22-2023', 'pojk-1-2014'] },
      { nama: 'Anti pencucian uang', items: ['uu-8-2010', 'padg-15-2025'] }
    ] },
  { key: 'danantara', nama: 'Danantara & BUMN', ikon: '🏢', warna: '#7a4a1d', ket: 'BUMN, Badan Pengelola Investasi Daya Anagata Nusantara, holding, dan penyertaan modal negara',
    sub: [
      { nama: 'Undang-Undang BUMN', items: ['satu-uu-19-2003', 'uu-19-2003', 'uu-1-2025', 'uu-16-2025', 'satu-uu-40-2007', 'uu-40-2007'] },
      { nama: 'Tata kelola, organ, dan aset BUMN', items: ['perbpbumn-1-2026', 'permen-bumn-2-2023', 'permen-bumn-3-2023', 'pp-41-2003', 'pp-45-2005', 'permen-bumn-1-2023', 'pp-12-1998', 'pp-45-2001'] },
      { nama: 'Organisasi dan tata kelola Danantara', items: ['satu-pp-10-2025', 'pp-10-2025', 'pp-19-2026', 'pp-34-2025'] },
      { nama: 'Penyertaan modal negara dan holding', items: ['satu-pp-18-1973', 'satu-pp-35-2009', 'pp-16-2025', 'pp-15-2025', 'satu-pp-44-2005', 'pp-44-2005', 'pp-72-2016', 'pp-33-2005', 'pp-59-2009', 'satu-pp-66-2007', 'pp-66-2007', 'pp-75-2008', 'pp-53-2020', 'pp-18-1973', 'pp-15-2020', 'pp-20-2020', 'pp-67-2020', 'pp-72-2020', 'pp-102-2021', 'pp-60-2023', 'pp-16-2024', 'pp-43-2022', 'pp-51-2022', 'pp-63-2022', 'satu-pp-41-1970', 'pp-41-1970', 'pp-44-2023', 'pmk-146-2022', 'pp-95-2015', 'pmk-246-2016'] },
      { nama: 'Lembaga Pengelola Investasi (INA)', items: ['pp-74-2020', 'pp-73-2020', 'pp-49-2021'] }
    ] },
  { key: 'smv', nama: 'SMV & Investasi Pemerintah', ikon: '🏗️', warna: '#4a5d73', ket: 'Special Mission Vehicle dan investasi pemerintah Kemenkeu: PT SMI, PT SMF, PT PII, LPEI, dan Pusat Investasi Pemerintah',
    sub: [
      { nama: 'PT Sarana Multi Infrastruktur (SMI)', items: ['satu-pp-66-2007', 'pp-66-2007', 'pp-75-2008', 'pp-53-2020', 'pmk-232-2015', 'pmk-174-2016', 'pmk-80-2022', 'pp-95-2015'] },
      { nama: 'PT Sarana Multigriya Finansial (SMF) dan pembiayaan sekunder perumahan', items: ['satu-perpres-19-2005', 'perpres-19-2005', 'perpres-1-2008', 'perpres-101-2016', 'perpres-100-2020', 'pmk-111-2021', 'pojk-12-2026', 'permenpkp-7-2026'] },
      { nama: 'PT Penjaminan Infrastruktur Indonesia (PII)', items: ['satu-pp-35-2009', 'pp-35-2009', 'pp-50-2016', 'pp-55-2020', 'perpres-78-2010', 'pmk-148-2022', 'perpres-103-2020'] },
      { nama: 'Lembaga Pembiayaan Ekspor Indonesia (LPEI)', items: ['uu-2-2009', 'pp-43-2019', 'pmk-58-2020', 'pmk-144-2021', 'pmk-183-2021', 'pmk-208-2021', 'pmk-198-2018'] },
      { nama: 'Investasi pemerintah', items: ['pp-63-2019', 'pmk-53-2020', 'satu-pmk-168-2018', 'pmk-168-2018', 'pmk-158-2021', 'pmk-193-2020'] }
    ] },
  { key: 'energy', nama: 'Energi', ikon: '⚡', warna: '#0a6b66', ket: 'Kebijakan energi, migas, listrik, nuklir, panas bumi, dan energi terbarukan',
    sub: [
      { nama: 'Energi dan kebijakan energi nasional', items: ['uu-30-2007', 'pp-40-2025', 'pp-33-2023', 'permen-esdm-3-2025', 'permen-esdm-8-2025', 'pp-25-2021', 'pp-19-2025', 'perpres-22-2017', 'perpres-96-2024'] },
      { nama: 'Ketenaganukliran', items: ['uu-10-1997', 'pp-2-2014', 'pp-54-2012', 'pp-61-2013', 'pp-45-2023', 'perbapeten-1-2026', 'uu-22-2023', 'perbapeten-1-2022', 'perbapeten-3-2021'] },
      { nama: 'Minyak dan gas bumi', items: ['satu-perpres-191-2014', 'satu-perpres-104-2007', 'satu-uu-22-2001', 'uu-22-2001', 'perpres-95-2012', 'satu-pp-35-2004', 'pp-35-2004', 'pp-34-2005', 'pp-55-2009', 'satu-pp-36-2004', 'pp-36-2004', 'pp-30-2009', 'satu-pp-67-2002', 'pp-67-2002', 'pp-49-2012', 'satu-pp-79-2010', 'pp-79-2010', 'satu-perpres-9-2013', 'perpres-9-2013', 'perpres-36-2018', 'pp-27-2017', 'pp-53-2017', 'pp-93-2021', 'pmk-212-2021', 'pmk-51-2023', 'pmk-139-2024', 'pmk-140-2020', 'pmk-207-2022', 'pmk-64-2026', 'pmk-67-2020', 'satu-pmk-118-2019', 'pmk-118-2019', 'perpres-191-2014', 'perpres-43-2018', 'perpres-69-2021', 'perpres-117-2021', 'permen-esdm-10-2024', 'perpres-104-2007', 'perpres-70-2021', 'satu-permen-esdm-37-2016', 'permen-esdm-37-2016', 'permen-esdm-1-2025', 'permen-esdm-13-2024', 'permen-esdm-14-2025', 'satu-perpres-40-2016', 'perpres-40-2016', 'perpres-121-2020', 'permen-esdm-28-2021', 'perbphmigas-2-2023', 'perpres-71-2021', 'perpres-38-2019', 'kepmen-esdm-2157k-2017', 'kepmen-esdm-118k-2019', 'kepbphmigas-118-2022', 'kepbphmigas-119-2022', 'perpres-146-2015', 'perpres-6-2019', 'perbphmigas-3-2023', 'permen-esdm-26-2009', 'kepmen-esdm-439k-2023', 'kepmen-esdm-255k-2022', 'kepmen-esdm-218k-2022', 'perbphmigas-4-2026', 'perbphmigas-3-2025', 'kepbphmigas-82-2025', 'perbphmigas-1-2023', 'perbphmigas-3-2024', 'perbphmigas-2-2024', 'perbphmigas-1-2024', 'kepbphmigas-36-2026'] },
      { nama: 'Ketenagalistrikan', items: ['satu-permen-esdm-27-2017', 'satu-uu-30-2009', 'uu-30-2009', 'satu-pp-14-2012', 'pp-14-2012', 'pp-23-2014', 'pp-62-2012', 'perpres-112-2022', 'permen-esdm-10-2025', 'permen-esdm-13-2025', 'permen-esdm-19-2025', 'permen-esdm-18-2019', 'permen-esdm-2-2025', 'perpres-14-2017', 'permen-esdm-27-2017', 'permen-esdm-5-2025', 'permen-esdm-4-2009', 'permen-esdm-10-2022', 'permen-esdm-7-2021', 'permen-esdm-11-2021', 'kepmen-esdm-85k-2025', 'permen-esdm-20-2020', 'kepmen-esdm-188k-2025', 'perpres-89-2025', 'satu-perpres-4-2016', 'perpres-4-2016'] },
      { nama: 'Panas bumi dan energi terbarukan', items: ['uu-21-2014', 'pp-7-2017', 'pmk-5-2025', 'perpres-112-2022', 'pmk-80-2022'] }
    ] },
  { key: 'mineral', nama: 'Mineral', ikon: '⛏️', warna: '#7a5c1e', ket: 'Usaha pertambangan, pengawasan, reklamasi, dan penerimaan negara',
    sub: [
      { nama: 'Pertambangan mineral dan batubara', items: ['satu-uu-4-2009', 'uu-4-2009', 'uu-3-2020', 'uu-2-2025', 'satu-pp-96-2021', 'pp-96-2021', 'pp-25-2024', 'pp-39-2025', 'satu-permen-esdm-17-2025', 'pp-25-2023', 'permen-esdm-7-2020', 'permen-esdm-17-2025', 'permen-esdm-6-2026', 'satu-permen-esdm-18-2025', 'permen-esdm-18-2025', 'permen-esdm-12-2026', 'perpres-55-2022', 'perpres-80-2023', 'permen-esdm-11-2025', 'satu-kepmen-esdm-267k-2022', 'kepmen-esdm-267k-2022', 'kepmen-esdm-399k-2023', 'permendag-15-2026', 'permen-esdm-14-2022', 'kepmen-esdm-365k-2026'] },
      { nama: 'Hilirisasi dan peningkatan nilai tambah', items: ['perpres-99-2026', 'keppres-1-2025', 'satu-permen-esdm-25-2018', 'permen-esdm-25-2018', 'permen-esdm-50-2018', 'permen-esdm-11-2019', 'permen-esdm-17-2020', 'pp-28-2025', 'satu-perpres-55-2019', 'perpres-55-2019', 'perpres-79-2023', 'satu-permen-esdm-6-2024', 'permen-esdm-6-2024', 'permen-esdm-6-2025', 'kepmen-esdm-296k-2023', 'kepmen-esdm-69k-2024'] },
      { nama: 'Pembinaan dan pengawasan', items: ['pp-55-2010', 'kepmen-esdm-1827k-2018', 'permen-esdm-26-2018', 'kepmen-esdm-1824k-2018'] },
      { nama: 'Reklamasi dan pascatambang', items: ['pp-78-2010', 'kepmen-esdm-442k-2026'] },
      { nama: 'Perpajakan dan PNBP pertambangan', items: ['pp-37-2018', 'pp-15-2022', 'pp-19-2025', 'permen-esdm-9-2025', 'pmk-17-2022'] }
    ] },
  { key: 'pertanian', nama: 'Pertanian & Perkebunan', ikon: '🌾', warna: '#5a7a1e', ket: 'Budi daya pertanian, lahan pertanian pangan, perkebunan dan kelapa sawit, serta pupuk bersubsidi',
    sub: [
      { nama: 'Penyelenggaraan dan budi daya pertanian', items: ['uu-22-2019', 'satu-pp-26-2021', 'pp-26-2021', 'pp-52-2023', 'permentan-11-2026', 'permentan-17-2026', 'permentan-48-2006', 'kepmentan-591-2020', 'permentan-127-2014', 'uu-13-2010', 'permentan-40-2014', 'permentan-37-2016', 'permentan-24-2025', 'permentan-70-2014', 'permentan-4-2026', 'pp-109-2015', 'permentan-22-2021', 'pp-25-2014'] },
      { nama: 'Lahan pertanian pangan berkelanjutan', items: ['uu-41-2009', 'pp-1-2011'] },
      { nama: 'Perkebunan dan kelapa sawit', items: ['uu-39-2014', 'perpres-16-2025', 'perpres-40-2023', 'pp-24-2015', 'perpres-132-2024', 'pmk-10-2026', 'per-4-bpdp-2026', 'permendag-16-2026', 'permendag-37-2026', 'permentan-49-2014', 'permentan-131-2013', 'juknisbun-15-2023', 'juknisbun-14-2023', 'juknisbun-32-2023', 'juknisbun-36-2023', 'juknisbun-11-2023', 'kepmentan-27-2021', 'permenperin-32-2024'] },
      { nama: 'Bantuan pemerintah sektor pertanian', items: ['permentan-2-2026'] },
      { nama: 'Mutu dan peredaran beras', items: ['permentan-22-2025', 'satu-permentan-31-2017', 'permentan-31-2017', 'permentan-48-2017'] },
      { nama: 'Penyuluhan dan kelembagaan petani', items: ['permentan-27-2023', 'permentan-67-2016'] },
      { nama: 'Pupuk bersubsidi', items: ['satu-permentan-15-2025', 'permentan-15-2025', 'permentan-3-2026', 'satu-permentan-10-2022', 'permentan-10-2022', 'permentan-1-2024', 'permentan-4-2025', 'satu-pmk-68-2016', 'pmk-68-2016', 'pmk-47-2025', 'pmk-19-2026', 'permen-kp-22-2025'] },
      { nama: 'Kesehatan hewan dan peternakan', items: ['permentan-31-2023', 'permentan-61-2015', 'permentan-31-2014'] }
    ] },
  { key: 'kelautan', nama: 'Kelautan & Perikanan', ikon: '🐟', warna: '#1f6f8b', ket: 'Ruang laut dan pesisir, kawasan konservasi, perikanan tangkap, budi daya ikan, pengolahan dan pemasaran hasil perikanan, serta pergaraman',
    sub: [
      { nama: 'Dasar hukum perikanan dan kelautan', items: ['satu-uu-31-2004', 'uu-31-2004', 'uu-45-2009', 'satu-uu-32-2014', 'uu-32-2014', 'pp-27-2021', 'perpres-16-2017'] },
      { nama: 'Wilayah negara dan hukum laut', items: ['uu-17-1985', 'uu-5-1983', 'uu-43-2008', 'uu-6-1996', 'uu-16-2023'] },
      { nama: 'Ruang laut, pesisir, dan sedimentasi', items: ['satu-permen-kp-30-2021', 'permen-kp-5-2025', 'kepmen-kp-7-2024', 'kepmen-kp-47-2024', 'permen-kp-30-2021', 'kepmen-kp-13-2026'] },
      { nama: 'Kawasan konservasi dan wisata bahari', items: ['permen-kp-7-2025', 'permen-kp-26-2024', 'kepdirjen-prl-53-2023', 'kepdirjen-prl-55-2023', 'permenparekraf-5-2020', 'permen-kp-14-2016', 'permen-kp-47-2016'] },
      { nama: 'Iklim dan nilai ekonomi karbon kelautan', items: ['permen-kp-1-2025', 'kepmen-kp-52-2024'] },
      { nama: 'Perikanan tangkap dan pelabuhan perikanan', items: ['kepmen-kp-47-2025', 'permen-kp-10-2019', 'permen-kp-7-2026'] },
      { nama: 'Perikanan budi daya', items: ['permen-kp-21-2024', 'permen-kp-22-2024', 'permen-kp-25-2022', 'permen-kp-22-2025', 'permen-kp-21-2025'] },
      { nama: 'Pengolahan, mutu, dan pemasaran hasil perikanan', items: ['permen-kp-6-2025', 'permen-kp-32-2024', 'permen-kp-9-2024', 'kepmen-kp-60-2026', 'kepmen-kp-29-2024'] },
      { nama: 'Usaha, kemitraan, dan pemberdayaan', items: ['permen-kp-31-2023', 'permen-kp-2-2026', 'kepmen-kp-94-2026'] },
      { nama: 'Pergaraman', items: ['perpres-17-2025'] }
    ] },
  { key: 'transportation', nama: 'Transportasi', ikon: '🚆', warna: '#0c6f8a', ket: 'Jalan, kereta api, laut, udara, dan multimoda',
    sub: [
      { nama: 'Transportasi jalan', items: ['satu-permenhub-118-2018', 'satu-uu-22-2009', 'uu-22-2009', 'satu-uu-38-2004', 'uu-38-2004', 'uu-2-2022', 'satu-perpres-55-2019', 'perpres-55-2019', 'perpres-79-2023', 'satu-perpres-64-2012', 'perpres-64-2012', 'perpres-125-2015', 'permen-esdm-25-2017', 'permen-esdm-19-2010', 'pp-23-2024', 'pp-30-2021', 'pp-32-2011', 'pp-55-2012', 'pp-79-2013', 'permenhub-118-2018', 'permenhub-17-2019', 'permenhub-12-2019', 'permenhub-73-2019', 'satu-perpol-5-2021', 'perpol-5-2021', 'perpol-2-2023', 'permenhub-13-2024'] },
      { nama: 'Jalan dan jalan tol: penyelenggaraan, teknis, dan pengusahaan', items: ['satu-permenpupr-1-2017', 'permenpu-16-2014', 'permenpupr-4-2023', 'permenpupr-6-2023', 'permenpu-12-2026', 'permenpupr-13-2024', 'permenpupr-3-2021', 'permenpupr-5-2023', 'permenpu-2-2026', 'permenpupr-1-2017'] },
      { nama: 'Transportasi perkeretaapian', items: ['satu-uu-23-2007', 'uu-23-2007', 'pp-72-2009', 'pp-61-2016', 'pp-33-2021', 'permenhub-14-2024', 'permenhub-32-2024', 'kepmenhub-1048-2026'] },
      { nama: 'Transportasi laut dan pelabuhan', items: ['satu-uu-17-2008', 'uu-17-2008', 'uu-66-2024', 'satu-uu-32-2014', 'uu-32-2014', 'pp-61-2009', 'pp-64-2015', 'pp-31-2021', 'pp-20-2010', 'pp-22-2011', 'permenhub-55-2019', 'pp-21-2010', 'kepmenhub-36-2025'] },
      { nama: 'Transportasi udara dan bandar udara', items: ['satu-permenhub-77-2011', 'satu-uu-1-2009', 'uu-1-2009', 'uu-21-2025', 'pp-32-2021', 'pp-70-2001', 'pp-77-2012', 'permenhub-89-2015', 'permenhub-77-2011', 'permenhub-92-2011', 'permenhub-30-2021', 'permenhub-8-2026', 'pp-3-2001', 'pp-40-2012', 'kepmenhub-55-2025', 'kepmenhub-1041-2026', 'permenhub-2-2026', 'permenhub-6-2026', 'kepmenhub-37-2025', 'kepmenhub-1290-2026', 'kepdirjen-hubud-4-2025', 'kepdirjen-hubud-7-2025', 'kepdirjen-hubud-21-2025', 'kepdirjen-hubud-8-2026'] },
      { nama: 'Transportasi multimoda', items: ['perpres-26-2012', 'permenhub-4-2026', 'permenhub-6-2025', 'kepmenhub-23-2025'] }
    ] },
  { key: 'usaha', nama: 'Ekonomi & Usaha', ikon: '🏭', warna: '#8a6a1d', ket: 'Cipta Kerja, penanaman modal, industri, perdagangan, persaingan usaha, dan ketenagakerjaan',
    sub: [
      { nama: 'Cipta Kerja', items: ['satu-uu-11-2020', 'uu-11-2020', 'perpu-2-2022', 'uu-6-2023', 'pp-9-2021'] },
      { nama: 'Penanaman modal', items: ['satu-uu-25-2007', 'uu-25-2007', 'perpres-123-2026', 'kepmeninvest-286-2025', 'permeninvest-6-2023', 'permenko-perekonomian-10-2023'] },
      { nama: 'Perseroan terbatas', items: ['satu-uu-40-2007', 'uu-40-2007', 'uu-4-1971', 'uu-16-2001', 'uu-28-2004', 'satu-uu-16-2001'] },
      { nama: 'Perindustrian, perdagangan, dan ekonomi kreatif', items: ['uu-3-2014', 'uu-7-2014', 'uu-24-2019', 'pp-80-2019', 'pp-14-2015', 'permendag-16-2025', 'permendag-19-2026', 'pp-29-2021', 'pp-3-2026', 'satu-pp-29-2021', 'pp-20-2024', 'permendag-6-2026', 'pp-34-2018', 'pp-24-2022', 'perpres-19-2024', 'permenperin-12-2012', 'perpres-74-2022', 'satu-permenperin-2-2025', 'permenperin-2-2025', 'permenperin-4-2026', 'uu-1-2021', 'perpres-122-2026', 'perpres-21-2012', 'uu-7-1994'] },
      { nama: 'Impor, ekspor, dan neraca komoditas', items: ['satu-perpres-61-2024', 'perpres-61-2024', 'perpres-7-2025', 'permendag-18-2025', 'permendag-31-2025', 'permendag-11-2026', 'permendag-15-2026', 'permendag-16-2026', 'permendag-37-2026', 'permendag-17-2026'] },
      { nama: 'Minyak goreng rakyat dan DMO', items: ['permendag-43-2025', 'permendag-20-2026', 'kepmendag-2397-2025', 'kepmendag-334-2026', 'kepdirjen-pdn-3-2026'] },
      { nama: 'Persaingan usaha dan perlindungan konsumen', items: ['satu-uu-5-1999', 'uu-5-1999', 'uu-8-1999'] },
      { nama: 'Ketenagakerjaan', items: ['uu-27-2026', 'uu-2-2004', 'permenaker-14-2025'] },
      { nama: 'Keselamatan dan kesehatan kerja (K3)', items: ['uu-1-1970', 'permenaker-5-2018'] },
      { nama: 'Pelatihan kerja dan standar kompetensi kerja (SKKNI)', items: ['kepmenaker-145-2026', 'permenaker-3-2016', 'kepmenaker-121-2026'] },
      { nama: 'UMKM dan Kredit Usaha Rakyat (KUR)', items: ['satu-permenko-perekonomian-1-2022', 'permenko-perekonomian-1-2022', 'permenko-perekonomian-1-2023', 'permenko-perekonomian-7-2024', 'permenko-perekonomian-7-2025', 'permenko-perekonomian-12-2025', 'permenko-perekonomian-2-2021', 'permen-kp-2-2026'] },
      { nama: 'Perizinan berusaha berbasis risiko', items: ['pp-28-2025', 'pp-5-2021', 'permenaker-14-2025', 'permenpar-6-2025'] }
    ] },
  { key: 'pariwisata', nama: 'Pariwisata', ikon: '🏝️', warna: '#1f7a7a', ket: 'Kepariwisataan, destinasi, usaha dan standar pariwisata, serta tata kelola Kementerian Pariwisata',
    sub: [
      { nama: 'Undang-undang kepariwisataan', items: ['uu-18-2025'] },
      { nama: 'Perencanaan, data, dan tata kelola kepariwisataan', items: ['permenpar-1-2026', 'permenpar-2-2025', 'permenpar-3-2026', 'permenpar-10-2019', 'permenpar-6-2026', 'permenpar-21-2016', 'permenpar-10-2016', 'permenparekraf-1-2023', 'permenpar-7-2025'] },
      { nama: 'Destinasi dan pengembangan wisata', items: ['permenparekraf-5-2020', 'permen-kp-14-2016', 'permenpar-2-2017', 'permenpar-7-2016', 'permenpar-5-2017', 'permenparekraf-2-2020', 'permen-kp-47-2016', 'permenparekraf-9-2021'] },
      { nama: 'Usaha, standar, sertifikasi, dan perizinan pariwisata', items: ['permenpar-13-2015', 'permenpar-18-2015', 'permenpar-16-2019', 'permenpar-4-2025', 'permenparekraf-18-2021', 'permenpar-6-2025'] }
    ] },
  { key: 'digital', nama: 'Transaksi Elektronik & Telekomunikasi', ikon: '📡', warna: '#2d5f8a', ket: 'Informasi dan transaksi elektronik, pos, telekomunikasi, dan penyiaran',
    sub: [
      { nama: 'Informasi dan transaksi elektronik', items: ['satu-uu-11-2008', 'uu-11-2008', 'uu-19-2016', 'uu-1-2024', 'perpres-32-2024', 'permenkominfo-5-2020', 'permenkominfo-10-2021', 'se-menkominfo-5-2016', 'permenkominfo-10-2015'] },
      { nama: 'Pos, telekomunikasi, dan penyiaran', items: ['pp-46-2021', 'pp-52-2000', 'satu-per-13-bc-2021', 'permenkominfo-1-2020', 'permenkominfo-1-2010', 'permenkominfo-11-2014'] }
    ] },
  { key: 'siber', nama: 'Data Pribadi & Keamanan Siber', ikon: '🔐', warna: '#2d5f8a', ket: 'Pelindungan data pribadi, keamanan siber, dan persandian',
    sub: [
      { nama: 'Pelindungan data pribadi dan keamanan siber', items: ['uu-27-2022', 'perpres-82-2022', 'perpres-47-2023', 'perbssn-7-2023', 'perbssn-8-2023', 'perbssn-9-2023', 'perbssn-10-2023', 'perbssn-1-2024', 'perbssn-2-2024', 'perbssn-5-2024', 'perbssn-14-2024', 'perbssn-5-2025', 'pbi-2-2024', 'satu-padg-24-2024', 'padg-24-2024', 'seojk-29-2022', 'padg-29-2026', 'juknis-kks-dpid-2026', 'perbssn-3-2026', 'perbssn-10-2019', 'perbssn-11-2024', 'perbssn-2-2026', 'permenkominfo-20-2016'] }
    ] },
  { key: 'spbe', nama: 'SPBE & Kearsipan', ikon: '🖥️', warna: '#2d5f8a', ket: 'Sistem Pemerintahan Berbasis Elektronik, keterbukaan informasi publik, dan kearsipan',
    sub: [
      { nama: 'Sistem Pemerintahan Berbasis Elektronik', items: ['perpres-95-2018', 'perpres-132-2022', 'pmk-110-2024', 'perbssn-4-2021', 'perpres-82-2023'] },
      { nama: 'Keterbukaan informasi publik dan kearsipan', items: ['uu-14-2008', 'pp-61-2010', 'uu-43-2009', 'pp-28-2012'] }
    ] },
  { key: 'satu-data', nama: 'Statistik, Satu Data & Geospasial', ikon: '📊', warna: '#2d5f8a', ket: 'Statistik, Satu Data Indonesia, informasi geospasial, dan Kebijakan Satu Peta',
    sub: [
      { nama: 'Statistik, satu data, dan informasi geospasial', items: ['uu-28-2026', 'uu-16-1997', 'pp-51-1999', 'uu-4-2011', 'pp-45-2021', 'perbps-5-2020', 'perbps-10-2023', 'inpres-4-2025', 'perpres-27-2014', 'satu-perpres-9-2016', 'perpres-9-2016', 'perpres-23-2021', 'perbig-18-2021', 'perbig-3-2023', 'perbig-3-2024', 'perbig-3-2025', 'kepka-bps-846-2024', 'perbps-4-2020', 'perbps-4-2019', 'perbps-2-2019', 'pp-13-2024', 'permenkominfo-1-2023', 'permenkes-18-2022', 'kepka-bps-6-2000', 'permen-ppn-17-2020', 'permen-ppn-7-2025'] },
      { nama: 'Informasi geospasial dan Kebijakan Satu Peta', items: ['satu-perpres-9-2016', 'perpres-9-2016', 'perpres-23-2021', 'perpres-27-2014', 'perbig-18-2021', 'perbig-3-2023', 'perbig-3-2024', 'perbig-3-2025', 'permen-atr-1-2023'] }
    ] },
  { key: 'health', nama: 'Kebijakan & Layanan Kesehatan', ikon: '🏥', warna: '#a33b4f', ket: 'Undang-undang kesehatan, standar pelayanan minimal, rumah sakit, puskesmas, rujukan, kegawatdaruratan, mutu layanan, dan upaya kesehatan masyarakat',
    sub: [
      { nama: 'Kebijakan dan pengelolaan kesehatan', items: ['uu-17-2023', 'pp-28-2024', 'perpres-13-2026', 'inpres-1-2017', 'perpres-72-2021', 'permenkes-18-2022'] },
      { nama: 'Standar pelayanan minimal dan dana kesehatan daerah', items: ['pp-2-2018', 'permenkes-6-2024', 'permenkes-18-2024'] },
      { nama: 'Rumah sakit, rujukan, dan kegawatdaruratan', items: ['permenkes-6-2026', 'permenkes-14-2024', 'permenkes-16-2024', 'kepmenkes-1645-2024', 'kepmenkes-1681-2024', 'permenkes-19-2016', 'permenkes-47-2018'] },
      { nama: 'Puskesmas dan mutu fasilitas pelayanan kesehatan', items: ['permenkes-19-2024', 'permenkes-34-2022', 'permenkes-30-2022', 'permenkes-11-2017', 'permenkes-24-2022'] },
      { nama: 'Upaya kesehatan masyarakat dan kesehatan kerja', items: ['permendagri-13-2024', 'permenkes-2-2025', 'permenkes-11-2022'] },
      { nama: 'Perizinan berusaha subsektor kesehatan', items: ['permenkes-11-2025'] }
    ] },
  { key: 'penyakit', nama: 'Penyakit, Wabah & Krisis Kesehatan', ikon: '🦠', warna: '#a33b4f', ket: 'Penanggulangan penyakit, imunisasi, kejadian luar biasa dan wabah, kewaspadaan dini, serta krisis kesehatan',
    sub: [
      { nama: 'Penanggulangan penyakit dan imunisasi', items: ['permenkes-3-2026', 'satu-kepmenkes-1098-2024', 'kepmenkes-1098-2024', 'kepmenkes-35-2025', 'kepmenkes-1450-2026', 'permenkes-59-2016'] },
      { nama: 'KLB, wabah, dan kewaspadaan dini', items: ['permenkes-1-2026', 'inpres-4-2019', 'pedoman-ira-rra-2025', 'pedoman-skdr-2023', 'se-dirjen-p2p-861-2026'] },
      { nama: 'Krisis kesehatan', items: ['kepmenkes-1502-2023'] }
    ] },
  { key: 'obat', nama: 'Obat, Alat Kesehatan & Psikotropika', ikon: '💊', warna: '#a33b4f', ket: 'Kefarmasian, perbekalan kesehatan, pengawasan obat dan makanan, alat kesehatan, antibiotik, narkotika, dan psikotropika',
    sub: [
      { nama: 'Farmasi, perbekalan, dan pengawasan obat dan makanan', items: ['inpres-6-2016', 'permenkes-5-2026', 'perbpom-27-2022', 'perbpom-28-2022', 'permenkes-28-2021'] },
      { nama: 'Alat kesehatan', items: ['permenkes-15-2023'] },
      { nama: 'Narkotika, psikotropika, dan prekursor', items: ['uu-35-2009', 'uu-5-1997', 'pp-40-2013', 'pp-44-2010', 'permenkes-10-2022'] }
    ] },
  { key: 'sdm-kesehatan', nama: 'SDM & Standar Kompetensi Kesehatan', ikon: '🩺', warna: '#a33b4f', ket: 'Pengelolaan SDM kesehatan, pendidikan tenaga medis, standar profesi, serta standar pendidikan dan kompetensi dokter dan dokter gigi',
    sub: [
      { nama: 'Pengelolaan SDM dan pendidikan tenaga kesehatan', items: ['permenkes-13-2025', 'kepmenkes-294-2026', 'kepmenkes-321-2020'] },
      { nama: 'Standar pendidikan dan kompetensi dokter dan dokter gigi', items: ['kepkki-2183-2026', 'kepkki-1516-2026'] },
      { nama: 'Standar pendidikan dan kompetensi dokter spesialis dan subspesialis', items: ['kepkki-1295-2026', 'kepkki-1297-2026', 'kepkki-1298-2026', 'kepkki-1299-2026', 'kepkki-1303-2026', 'kepkki-1320-2026', 'kepkki-1326-2026', 'kepkki-1292-2026', 'kepkki-1293-2026', 'kepkki-1294-2026', 'kepkki-1300-2026', 'kepkki-1302-2026', 'kepkki-1304-2026', 'kepkki-1305-2026', 'kepkki-1309-2026', 'kepkki-1317-2026', 'kepkki-1318-2026', 'kepkki-1319-2026', 'kepkki-1322-2026', 'kepkki-1323-2026', 'kepkki-1327-2026', 'kepkki-1328-2026', 'kepkki-155-2023', 'kepkki-180-2024', 'kepkki-154-2023'] },
      { nama: 'Standar pendidikan dan kompetensi dokter gigi spesialis dan subspesialis', items: ['kepkki-1517-2026', 'kepkki-1519-2026', 'kepkki-1520-2026', 'kepkki-1522-2026', 'kepkki-1523-2026', 'kepkki-275-2023'] }
    ] },
  { key: 'pnpk', nama: 'Pedoman Klinis (PNPK)', ikon: '📋', warna: '#a33b4f', ket: 'Pedoman Nasional Pelayanan Kedokteran per penyakit',
    sub: [
      { nama: 'Pedoman nasional pelayanan klinis (PNPK)', items: ['kepmenkes-1419-2023', 'kepmenkes-876-2026', 'kepmenkes-302-2026', 'kepmenkes-304-2026', 'kepmenkes-90-2019', 'kepmenkes-2162-2023', 'kepmenkes-303-2026', 'kepmenkes-1167-2025', 'kepmenkes-481-2019', 'kepmenkes-213-2019', 'kepmenkes-582-2026', 'kepmenkes-156-2026', 'kepmenkes-1438-2023', 'kepmenkes-1355-2022', 'kepmenkes-657-2026', 'kepmenkes-406-2018', 'kepmenkes-397-2020', 'kepmenkes-1634-2023', 'kepmenkes-762-2025', 'kepmenkes-350-2018', 'kepmenkes-778-2025'] }
    ] },
  { key: 'pembiayaan-kesehatan', nama: 'Pembiayaan Kesehatan', ikon: '💳', warna: '#a33b4f', ket: 'Jaminan Kesehatan Nasional (JKN), tarif layanan, dan PNBP kesehatan',
    sub: [
      { nama: 'Jaminan kesehatan nasional', items: ['satu-perbpjskes-6-2018', 'satu-permenkes-71-2013', 'satu-perpres-82-2018', 'perpres-82-2018', 'perpres-75-2019', 'perpres-64-2020', 'perpres-59-2024', 'satu-pp-87-2013', 'pp-87-2013', 'pp-84-2015', 'pp-53-2018', 'satu-pmk-78-2020', 'pmk-78-2020', 'pmk-51-2024', 'satu-pmk-10-2018', 'pmk-10-2018', 'pmk-33-2019', 'pmk-160-2019', 'pmk-8-2022', 'pmk-206-2013', 'pmk-39-2015', 'pmk-110-2025', 'pmk-73-2026', 'pmk-156-2019', 'permenkes-3-2023', 'permenkes-16-2019', 'satu-perpres-32-2014', 'perpres-32-2014', 'perpres-46-2021', 'permenkes-6-2022', 'kepmenkes-1645-2024', 'permenkes-23-2017', 'permenkes-7-2021', 'permenkes-5-2018', 'perbpjskes-1-2017', 'permenkes-99-2015', 'permenkes-71-2013', 'kepmenkes-1495-2026', 'kepmenkes-1451-2026', 'perpres-105-2013', 'perpres-12-2013', 'perbpjskes-6-2018', 'perbpjskes-6-2019', 'perbpjskes-5-2020', 'perbpjskes-7-2018'] },
      { nama: 'Tarif layanan dan PNBP kesehatan', items: ['pmk-45-2024', 'pmk-54-2024', 'permenkes-3-2023', 'pmk-94-2024', 'permenkes-15-2026'] }
    ] },
  { key: 'jamsos', nama: 'Jaminan Sosial', ikon: '🛡️', warna: '#7a2d5c', ket: 'SJSN dan BPJS, jaminan sosial ketenagakerjaan, jaminan ASN/TNI/Polri, kesejahteraan sosial, dan bantuan sosial',
    sub: [
      { nama: 'SJSN dan BPJS', items: ['satu-uu-40-2004', 'uu-40-2004', 'satu-uu-24-2011', 'uu-24-2011', 'pojk-5-2013', 'perpres-108-2013'] },
      { nama: 'Jaminan sosial ketenagakerjaan (JKK, JKM, JHT, JP, JKP)', items: ['satu-pp-44-2015', 'pp-44-2015', 'pp-82-2019', 'pp-49-2023', 'pp-45-2015', 'satu-pp-46-2015', 'pp-46-2015', 'pp-60-2015', 'satu-pp-37-2021', 'pp-37-2021', 'pp-6-2025', 'satu-pp-99-2013', 'pp-99-2013', 'pp-55-2015', 'pp-27-2026', 'permenaker-2-2025', 'permenaker-1-2025', 'permen-p2mi-9-2026'] },
      { nama: 'Jaminan sosial dan pensiun ASN, TNI, Polri (Taspen dan Asabri)', items: ['satu-pp-70-2015', 'pp-70-2015', 'pp-66-2017', 'pp-8-2024', 'pmk-82-2015', 'pmk-39-2021', 'satu-pmk-70-2018', 'pmk-70-2018', 'pmk-229-2020', 'pp-25-1981', 'uu-11-1969', 'perdirjen-ag-2-2022'] },
      { nama: 'Kesejahteraan sosial dan penanganan fakir miskin', items: ['uu-11-2009', 'uu-13-2011', 'uu-14-2019', 'pp-39-2012', 'pp-63-2013', 'pp-16-2015', 'uu-9-1961', 'uu-13-1998', 'uu-4-2024', 'uu-8-2016'] },
      { nama: 'Perlindungan sosial, bantuan sosial, dan data tunggal (DTSEN)', items: ['inpres-4-2025', 'permensos-3-2025', 'inpres-8-2025', 'perpres-163-2024', 'perpres-63-2017', 'satu-pmk-254-2015', 'pmk-254-2015', 'pmk-228-2016', 'pp-63-2013', 'pp-16-2015', 'permensos-2-2026'] }
    ] },
  { key: 'pendidikan', nama: 'Pendidikan & Kebudayaan', ikon: '🎓', warna: '#2f5f8a', ket: 'Guru dan dosen, pendidikan tinggi, pendanaan perguruan tinggi, vokasi, ilmu pengetahuan, pemajuan kebudayaan, dan cagar budaya',
    sub: [
      { nama: 'Sistem pendidikan nasional', items: ['uu-20-2003'] },
      { nama: 'Guru dan dosen', items: ['permendikbudristek-19-2024', 'pp-41-2009', 'uu-14-2005', 'permendiktisaintek-52-2025'] },
      { nama: 'Tunjangan guru ASN daerah', items: ['satu-kmk-8-km7-2025', 'permendikdasmen-10-2026', 'kmk-8-km7-2025', 'kmk-22-2025', 'permendagri-6-2025'] },
      { nama: 'Penyelenggaraan dan mutu pendidikan tinggi', items: ['permendiktisaintek-5-2026', 'permendikbudristek-32-2021', 'permendiktisaintek-9-2026', 'permendikbudristek-39-2021', 'permendikbudristek-50-2024', 'permendikbudristek-41-2021', 'permendikbudristek-55-2024', 'permendiktisaintek-39-2025'] },
      { nama: 'Pendanaan perguruan tinggi dan bantuan mahasiswa', items: ['satu-pp-26-2015', 'permendiktisaintek-2-2026', 'permendiktisaintek-1-2026', 'pp-26-2015', 'pp-8-2020', 'pmk-63-2024'] },
      { nama: 'Satu data pendidikan', items: ['permendikbudristek-31-2022', 'permendiktisaintek-14-2026'] },
      { nama: 'Vokasi dan sertifikasi profesi', items: ['permenaker-6-2025', 'pp-10-2018', 'perpres-68-2022'] },
      { nama: 'Ilmu pengetahuan dan teknologi', items: ['uu-11-2019'] },
      { nama: 'Pemajuan kebudayaan', items: ['uu-5-2017', 'pp-87-2021', 'permenbud-1-2025'] },
      { nama: 'Cagar budaya', items: ['uu-11-2010', 'pp-1-2022'] }
    ] },
  { key: 'adminduk', nama: 'Kependudukan & Keimigrasian', ikon: '🪪', warna: '#2f4f6b', ket: 'Administrasi kependudukan, pencatatan sipil, perkawinan, paspor, dan keimigrasian',
    sub: [
      { nama: 'Administrasi kependudukan dan pencatatan sipil', items: ['satu-uu-23-2006', 'uu-23-2006', 'uu-24-2013', 'pp-40-2019', 'perpres-96-2018', 'permendagri-108-2019', 'satu-permendagri-7-2019', 'permendagri-7-2019', 'permendagri-2-2023', 'permendagri-96-2019', 'satu-permendagri-72-2022', 'permendagri-72-2022', 'permendagri-7-2026', 'permendagri-6-2026', 'satu-permendagri-109-2019', 'permendagri-109-2019', 'permendagri-17-2023', 'permendagri-19-2026', 'permendagri-10-2026', 'uu-12-2006', 'permendagri-76-2020'] },
      { nama: 'Perkawinan', items: ['satu-uu-1-1974', 'uu-1-1974', 'uu-16-2019', 'pp-9-1975'] },
      { nama: 'Paspor dan dokumen perjalanan', items: ['permen-imipas-11-2026', 'permen-imipas-2-2026'] },
      { nama: 'Pengawasan keimigrasian dan organisasi imigrasi', items: ['permen-imipas-3-2024', 'permen-imipas-2-2025'] }
    ] },
  { key: 'lingkungan', nama: 'Lingkungan Hidup & Pencemaran', ikon: '🌿', warna: '#2f6b3a', ket: 'Perlindungan dan pengelolaan lingkungan hidup, sampah dan limbah, baku mutu, dan pemantauan kualitas lingkungan',
    sub: [
      { nama: 'Perlindungan dan pengelolaan lingkungan hidup', items: ['satu-uu-32-2009', 'uu-32-2009', 'uu-16-2016', 'pp-22-2021', 'uu-18-2008', 'pp-81-2012', 'perpres-109-2006', 'pp-27-2020', 'perpres-97-2017', 'perpres-83-2018', 'pp-26-2025', 'pp-4-2001', 'pp-74-2001', 'pp-21-2010', 'pp-40-2012', 'permen-lhk-4-2021', 'permen-lh-14-2025', 'perpres-109-2025', 'permen-lhk-10-2024', 'permen-lh-12-2026', 'permen-lh-3-2013', 'permen-lh-6-2026', 'permen-lh-7-2025'] },
      { nama: 'Pengelolaan sampah, limbah B3, dan limbah non-B3', items: ['permen-lhk-11-2024', 'permen-lhk-9-2024', 'permen-lhk-29-2020', 'permen-lhk-75-2019', 'permen-lhk-19-2021', 'permen-lh-19-2026'] },
      { nama: 'Pencemaran, baku mutu, dan pemantauan kualitas lingkungan', items: ['satu-permen-lhk-93-2018', 'permen-lhk-93-2018', 'permen-lhk-80-2019', 'pp-150-2000', 'permen-lhk-13-2021', 'permen-lh-5-2014', 'permen-lhk-5-2021', 'permen-lh-5-2026'] }
    ] },
  { key: 'kehutanan', nama: 'Kehutanan & Konservasi', ikon: '🌳', warna: '#2f6b3a', ket: 'Kehutanan, konservasi sumber daya alam hayati, serta pengendalian kebakaran hutan dan lahan',
    sub: [
      { nama: 'Kehutanan dan konservasi', items: ['satu-uu-41-1999', 'uu-41-1999', 'uu-19-2004', 'satu-uu-5-1990', 'uu-5-1990', 'uu-32-2024', 'satu-pp-23-2021', 'pp-23-2021', 'pp-8-2026', 'pmk-16-2026', 'satu-permen-lhk-7-2021', 'permen-lhk-7-2021', 'permenhut-20-2025', 'pp-26-2020', 'uu-37-2014', 'putusan-mk-35-2012', 'permen-lhk-18-2024', 'permenhan-13-2025'] },
      { nama: 'Pengendalian kebakaran hutan dan lahan', items: ['satu-permentan-5-2018', 'perdirjen-ppi-3-2018', 'permentan-5-2018', 'permentan-6-2025', 'perdirjen-ppi-6-2021', 'pp-45-2004', 'permen-lhk-32-2016', 'perdirjen-ppi-12-2020'] }
    ] },
  { key: 'karbon', nama: 'Karbon, Iklim & Pendanaan Lingkungan', ikon: '♻️', warna: '#2f6b3a', ket: 'Nilai ekonomi karbon, perdagangan karbon, dan pendanaan lingkungan hidup (BPDLH)',
    sub: [
      { nama: 'Nilai ekonomi karbon dan perdagangan karbon', items: ['perpres-110-2025', 'permen-lhk-21-2022', 'permenhut-6-2026', 'pojk-14-2023', 'perpres-98-2021', 'permen-kp-1-2025', 'permen-lh-23-2025', 'permen-lh-7-2026', 'permen-lh-11-2026', 'permen-lh-9-2026'] },
      { nama: 'Pendanaan lingkungan hidup (BPDLH)', items: ['pmk-176-2023', 'pp-46-2017', 'perpres-77-2018', 'pmk-124-2020', 'pmk-28-2025', 'permen-lh-2-2025'] }
    ] },
  { key: 'air', nama: 'Sumber Daya Air', ikon: '💧', warna: '#2f6b3a', ket: 'Pengelolaan sumber daya air, air tanah, irigasi, air minum, drainase, dan air limbah domestik',
    sub: [
      { nama: 'Sumber daya air', items: ['satu-uu-17-2019', 'uu-17-2019', 'pp-37-2012', 'uu-37-2014', 'permen-esdm-5-2024', 'permenpupr-12-2015', 'permenpupr-28-2015', 'permenpupr-25-2016', 'permenpu-12-2014', 'permen-esdm-4-2026', 'permenpupr-4-2017', 'permenpupr-27-2016', 'inpres-2-2025', 'perpres-46-2019', 'perpres-37-2023', 'pp-30-2024'] }
    ] },
  { key: 'bencana', nama: 'Kebencanaan', ikon: '🌋', warna: '#2f6b3a', ket: 'Penanggulangan bencana',
    sub: [
      { nama: 'Kebencanaan', items: ['uu-24-2007', 'perka-bnpb-2-2012', 'pp-21-2008', 'pmk-29-2024', 'pmk-28-2025'] }
    ] },
  { key: 'pertanahan', nama: 'Agraria & Pertanahan', ikon: '🗺️', warna: '#8a4b2a', ket: 'Agraria, pertanahan, dan pengadaan tanah untuk kepentingan umum',
    sub: [
      { nama: 'Agraria dan pertanahan', items: ['uu-5-1960', 'uu-2-2012', 'pp-18-2021', 'pp-19-2021', 'pp-39-2023', 'pp-64-2021', 'pp-24-1997', 'perber-186-2009', 'uu-4-1996', 'permen-atr-5-2020', 'permen-atr-25-2016', 'pmk-180-2021', 'pp-48-2025', 'perpres-100-2026', 'perpres-113-2021', 'pp-124-2021', 'pp-61-2022', 'permen-atr-16-2022', 'permen-atr-9-2025', 'pp-9-1987', 'satu-permen-atr-5-2025', 'permen-atr-5-2025', 'permen-atr-16-2021', 'permen-atr-18-2021', 'permen-atr-3-2023', 'permen-atr-1-2021', 'permen-atr-17-2021', 'permen-atr-20-2021', 'permen-atr-33-2021', 'permen-atr-15-2024', 'permen-atr-18-2024', 'permen-atr-3-2026', 'permen-atr-14-2024', 'pp-41-1964', 'perpu-51-1960', 'permen-atr-2-2017', 'pp-224-1961', 'perpu-56-1960', 'pp-25-2018', 'pp-24-2016', 'permen-atr-13-2017', 'pp-37-1998', 'permen-atr-6-2018', 'uu-41-2004', 'satu-pp-42-2006', 'pp-42-2006', 'permen-atr-21-2020', 'satu-permen-atr-3-1997', 'permen-atr-3-1997', 'perkaban-8-2012', 'permen-atr-7-2019'] },
      { nama: 'Pengadaan tanah untuk kepentingan umum dan pendanaannya', items: ['perpres-66-2020', 'satu-pmk-139-2020', 'pmk-139-2020', 'pmk-95-2023', 'satu-pmk-13-2013', 'pmk-13-2013', 'pmk-10-2016', 'permen-atr-6-2020'] }
    ] },
  { key: 'spasial', nama: 'Tata Ruang & Kawasan', ikon: '📐', warna: '#8a4b2a', ket: 'Penataan ruang dan kawasan khusus',
    sub: [
      { nama: 'Tata ruang', items: ['uu-26-2007', 'pp-34-2026', 'permen-atr-13-2021', 'permen-atr-15-2021', 'permen-atr-14-2022'] },
      { nama: 'Kawasan khusus', items: ['satu-uu-39-2009', 'uu-39-2009', 'satu-uu-3-2022', 'uu-3-2022', 'uu-21-2023'] }
    ] },
  { key: 'perumahan', nama: 'Perumahan & Permukiman', ikon: '🏘️', warna: '#8a4b2a', ket: 'Perkotaan, permukiman, perumahan MBR, dan kemudahan pembiayaan perumahan',
    sub: [
      { nama: 'Perkotaan dan permukiman', items: ['uu-20-2011', 'uu-1-2011', 'uu-4-2016', 'satu-pp-25-2020', 'pp-25-2020', 'pp-21-2024', 'pmk-111-2021', 'permenpupr-16-2021', 'permenpupr-14-2021', 'pp-12-2021', 'pp-13-2021'] },
      { nama: 'Perumahan MBR dan kemudahan pembiayaan perumahan', items: ['permenpkp-1-2026', 'satu-permenpkp-5-2025', 'permenpkp-5-2025', 'permenpkp-2-2026', 'satu-permenpkp-9-2025', 'permenpkp-9-2025', 'permenpkp-11-2025', 'permenpkp-7-2026', 'permenpkp-4-2026', 'permenpkp-8-2026'] }
    ] },
  { key: 'konstruksi', nama: 'Bangunan Gedung & Jasa Konstruksi', ikon: '🏗️', warna: '#8a4b2a', ket: 'Bangunan gedung dan jasa konstruksi',
    sub: [
      { nama: 'Bangunan gedung dan jasa konstruksi', items: ['permenpupr-14-2017', 'uu-28-2002', 'uu-2-2017', 'pp-22-2020', 'permenpu-24-2008', 'permenpu-26-2008', 'pp-16-2021', 'pp-14-2021', 'se-menpupr-15-2019'] }
    ] },
  { key: 'regional', nama: 'Pemerintahan Daerah', ikon: '🏛️', warna: '#2a6f6b', ket: 'Pemerintahan daerah, perangkat daerah, layanan Kementerian Dalam Negeri, dan Ibu Kota Nusantara',
    sub: [
      { nama: 'Pemerintahan daerah', items: ['satu-uu-23-2014', 'uu-23-2014', 'uu-2-2015', 'uu-9-2015', 'pp-12-2017', 'uu-11-2006', 'pp-2-2018', 'perpres-55-2022', 'permendagri-52-2014'] },
      { nama: 'Perangkat daerah, perkotaan, dan ketenteraman masyarakat', items: ['permendagri-7-2023', 'permendagri-24-2024', 'permendagri-26-2020'] },
      { nama: 'Layanan, data, dan bantuan pemerintah Kementerian Dalam Negeri', items: ['permendagri-1-2026', 'permendagri-1-2025', 'permendagri-5-2024'] },
      { nama: 'Ibu Kota Nusantara', items: ['satu-uu-3-2022', 'uu-3-2022', 'uu-21-2023', 'permen-ppn-6-2022'] }
    ] },
  { key: 'desa', nama: 'Desa & Pemberdayaan Masyarakat', ikon: '🏡', warna: '#2a6f6b', ket: 'Desa, Dana Desa, pembangunan dan pemberdayaan masyarakat desa, serta transmigrasi',
    sub: [
      { nama: 'Desa', items: ['satu-uu-6-2014', 'uu-6-2014', 'uu-3-2024', 'pmk-15-2026', 'permendagri-13-2024', 'permendagri-4-2007', 'permendagri-1-2017', 'permendagri-3-2024', 'permendagri-66-2007', 'permendagri-47-2016', 'permendagri-81-2015', 'permendes-14-2026', 'permendes-13-2025'] },
      { nama: 'Dana Desa: prioritas dan petunjuk operasional penggunaan', items: ['permendes-10-2025', 'permendes-16-2025', 'permendes-13-2023', 'permendes-14-2026', 'permendes-8-2022', 'permendes-7-2021', 'permendes-2-2024', 'permendes-7-2023'] },
      { nama: 'Pembangunan, pemberdayaan, dan pendampingan masyarakat desa', items: ['permendes-6-2023', 'permendes-5-2024', 'permendes-10-2025', 'permendes-11-2022', 'permendes-4-2023', 'permendes-3-2025', 'permendes-5-2026', 'permendes-9-2024', 'permendes-13-2025'] },
      { nama: 'Transmigrasi dan Kementerian Desa dan PDT', items: ['permendes-2-2026', 'permendes-4-2024', 'permendes-9-2026', 'permendes-8-2024'] }
    ] },
  { key: 'tkd', nama: 'Transfer ke Daerah', ikon: '🔁', warna: '#2a6f6b', ket: 'Hubungan keuangan pusat dan daerah, DBH, DAU, DAK, insentif fiskal, dan dana otonomi khusus',
    sub: [
      { nama: 'Hubungan keuangan pusat dan daerah', items: ['uu-1-2022', 'pp-35-2023', 'pmk-14-2024', 'pmk-29-2024', 'pmk-142-2023', 'pmk-87-2024', 'pp-1-2024', 'pmk-2-2024', 'pp-37-2023', 'pmk-97-2025'] },
      { nama: 'Dana bagi hasil (DBH)', items: ['pmk-35-2026', 'pmk-15-2026', 'pmk-10-2026', 'pmk-16-2026', 'pmk-22-2026'] },
      { nama: 'Dana alokasi umum (DAU)', items: ['pmk-35-2026', 'pmk-15-2026'] },
      { nama: 'Dana alokasi khusus (DAK)', items: ['pmk-25-2026', 'pmk-119-2025', 'permenkes-18-2024', 'permendagri-6-2025', 'permenparekraf-1-2023', 'permen-ppn-2-2026'] },
      { nama: 'Dana insentif daerah / insentif fiskal (DID)', items: ['pmk-91-2024'] },
      { nama: 'Dana otonomi khusus dan dana keistimewaan', items: ['pmk-33-2024', 'satu-pmk-163-2023', 'pmk-163-2023', 'pmk-88-2025', 'satu-uu-21-2001', 'uu-21-2001', 'perpu-1-2008', 'uu-35-2008', 'uu-2-2021', 'pp-107-2021', 'uu-11-2006', 'permen-ppn-1-2025'] }
    ] },
  { key: 'keuda', nama: 'Keuangan Daerah & BUMD', ikon: '🏦', warna: '#2a6f6b', ket: 'Pengelolaan keuangan daerah dan badan usaha milik daerah',
    sub: [
      { nama: 'Pengelolaan keuangan daerah', items: ['pp-12-2019', 'permendagri-77-2020', 'permendagri-52-2012', 'satu-permendagri-19-2016', 'permendagri-19-2016', 'permendagri-7-2024'] },
      { nama: 'Badan usaha milik daerah (BUMD)', items: ['pp-54-2017', 'permendagri-118-2018', 'permendagri-37-2018', 'permendagri-23-2024', 'pp-122-2015', 'satu-permendagri-71-2016', 'permendagri-71-2016', 'permendagri-21-2020', 'permendagri-70-2016', 'permendagri-21-2024'] }
    ] },
  { key: 'hukum', nama: 'Hukum & Peradilan', ikon: '⚖️', warna: '#5c4a3d', ket: 'UUD 1945, hukum pidana, perdata dan dagang, kekuasaan kehakiman, bantuan hukum, pemberantasan korupsi, dan hubungan luar negeri',
    sub: [
      { nama: 'Undang-Undang Dasar 1945', items: ['uud-1945', 'uud-asli-1945', 'uu-24-2009'] },
      { nama: 'Hukum pidana dan acara pidana', items: ['satu-pp-27-1983', 'uu-1-2023', 'uu-1-2026', 'uu-20-2025', 'uu-44-2008', 'pp-92-2015', 'pp-58-2010', 'pp-27-1983', 'perkap-6-2019', 'perpol-8-2021', 'uu-3-2026'] },
      { nama: 'Hukum perdata dan hukum dagang', items: ['kuhper-1847', 'kuhd-1847'] },
      { nama: 'Pembangunan hukum nasional', items: ['permenkum-21-2026'] },
      { nama: 'Kekuasaan kehakiman, peradilan, dan penyelesaian sengketa', items: ['uu-48-2009', 'uu-2-1986', 'uu-8-2004', 'uu-49-2009', 'uu-30-1999', 'uu-37-2004', 'perma-1-2016', 'perma-2-2015', 'perma-4-2019', 'perma-7-2022', 'satu-uu-2-1986', 'satu-perma-2-2015', 'uu-9-2004', 'uu-51-2009', 'uu-5-1986', 'sema-6-1994', 'perma-6-2018', 'perma-3-2022', 'satu-perma-1-2019', 'perma-1-2019', 'satu-uu-14-1985', 'uu-14-1985', 'uu-5-2004', 'uu-3-2009', 'satu-uu-24-2003', 'uu-24-2003', 'uu-8-2011', 'uu-4-2014', 'uu-7-2020', 'satu-uu-22-2004', 'uu-22-2004', 'uu-18-2011'] },
      { nama: 'Bantuan hukum dan advokat', items: ['pp-83-2008', 'permenkumham-4-2021', 'uu-16-2011', 'perma-1-2014', 'uu-18-2003', 'pp-42-2013'] },
      { nama: 'Pemberantasan korupsi', items: ['uu-31-1999', 'uu-28-1999', 'satu-uu-30-2002', 'uu-30-2002', 'uu-10-2015', 'uu-19-2019', 'perkpk-2-2014', 'perpres-54-2018', 'perkpk-1-2026', 'uu-20-2001', 'satu-uu-31-1999', 'perkpk-2-2019', 'perkpk-7-2016', 'perkpk-2-2020', 'perkpk-3-2024', 'satu-perkpk-2-2019', 'satu-perkpk-7-2016'] },
      { nama: 'Hubungan luar negeri dan Perwakilan RI', items: ['keppres-108-2003', 'kepmenlu-46-2023', 'permenlu-4-2023', 'permenlu-8-2024', 'uu-37-1999', 'uu-24-2000'] }
    ] },
  { key: 'tata-kelola', nama: 'Tata Kelola & Pengawasan Intern', ikon: '🔍', warna: '#5c4a3d', ket: 'Administrasi pemerintahan, pengadaan, akuntabilitas kinerja, SPIP, audit, reviu, pemeriksaan, integritas, dan penjaminan mutu pengawasan',
    sub: [
      { nama: 'Administrasi pemerintahan', items: ['uu-30-2014', 'pp-71-2019', 'uu-25-2009', 'uu-17-2014', 'uu-42-2014', 'uu-2-2018', 'uu-13-2019', 'satu-uu-17-2014', 'uu-37-2008'] },
      { nama: 'Hari libur nasional dan cuti bersama', items: ['skb-libur-2027'] },
      { nama: 'Pengadaan barang/jasa pemerintah', items: ['satu-perpres-16-2018', 'perpres-16-2018', 'perpres-12-2021', 'perpres-46-2025', 'permenhan-10-2022'] },
      { nama: 'Akuntabilitas kinerja instansi pemerintah', items: ['perpres-29-2014', 'permenpanrb-88-2021', 'pmk-239-2016'] },
      { nama: 'Standar pelayanan dan SOP administrasi pemerintahan', items: ['permenpanrb-15-2014', 'permenpanrb-35-2012'] },
      { nama: 'Tata kelola pengawasan intern dan SPIP', items: ['pmk-109-2021', 'kmk-1-km9-2025', 'kmk-296-2010', 'perbpkp-3-2026', 'perbpkp-5-2021', 'perbpkp-6-2026'] },
      { nama: 'Perencanaan, pelaksanaan, dan tindak lanjut pengawasan', items: ['kep-275-ij-2017', 'kep-53-ij-2018', 'kep-175-ij-2018', 'kep-176-ij-2018', 'per-6-ij-2020', 'per-6-ij-2021', 'per-5-ij-2021', 'per-11-ij-2022'] },
      { nama: 'Audit', items: ['per-8-ij-2015', 'per-1-ij-2021', 'per-14-ij-2022', 'per-5-ij-2017', 'per-9-ij-2014', 'kep-131-ij-2021', 'per-10-ij-2014', 'kep-201-ij-2021', 'perpres-5-2014', 'kepmenaker-145-2026'] },
      { nama: 'Pemeriksaan dan forensik', items: ['per-1-ij-2022', 'per-1-ij-2016', 'kep-93-ij-2026'] },
      { nama: 'Reviu, asistensi, dan konsultansi', items: ['per-3-ij-2013', 'kep-29-ij-2020', 'kep-30-ij-2020', 'se-1-mk9-2019', 'kep-146-ij-2013', 'per-6-ij-2015', 'per-10-ij-2015'] },
      { nama: 'Integritas, kepatuhan, dan kode etik', items: ['kep-152-ij-2021', 'kep-34-ij-2020', 'per-1-ij-2018', 'per-6-ij-2016', 'per-5-ij-2019', 'per-2-ij-2017', 'per-8-ij-2022', 'perkpk-2-2014'] },
      { nama: 'Penjaminan mutu dan survei persepsi', items: ['kep-148-1-ij-2017', 'per-5-ij-2015', 'per-10-ij-2016'] }
    ] },
  { key: 'pertahanan', nama: 'Pertahanan & Keamanan', ikon: '🛡️', warna: '#4a5a3a', ket: 'Pertahanan negara, alat peralatan pertahanan, intelijen, siber pertahanan, dan kepolisian',
    sub: [
      { nama: 'Undang-undang dan kebijakan pertahanan negara', items: ['uu-3-2002', 'satu-uu-34-2004', 'uu-34-2004', 'uu-3-2025', 'uu-23-2019', 'permenhan-6-2026', 'permenhan-17-2023', 'permenhan-12-2023', 'permenhan-13-2025', 'permenhan-16-2019'] },
      { nama: 'Pengadaan alat peralatan pertahanan dan keamanan', items: ['satu-permenhan-16-2019', 'permenhan-10-2022', 'permenhan-22-2025', 'permenhan-7-2022', 'permenhan-5-2024', 'permenhan-14-2020', 'permenhan-17-2014', 'permenhan-16-2019'] },
      { nama: 'Penelitian, standardisasi, sertifikasi, dan pemeliharaan alpalhankam', items: ['permenhan-17-2022', 'permenhan-5-2020', 'permenhan-8-2021', 'permenhan-3-2022', 'permenhan-9-2021'] },
      { nama: 'Intelijen negara', items: ['satu-perpres-90-2012', 'perpres-79-2020', 'perpres-67-2013', 'perpres-73-2017', 'perpres-90-2012', 'uu-17-2011'] },
      { nama: 'Telekomunikasi, sistem informasi, dan keamanan siber pertahanan', items: ['permenhan-37-2025', 'permenhan-7-2023', 'permenhan-21-2023', 'permenhan-34-2025', 'permenhan-19-2023', 'permenhan-38-2011', 'permenhan-21-2011', 'permenhan-8-2016', 'permenhan-82-2014'] },
      { nama: 'Prajurit, kesehatan, dan kesejahteraan', items: ['permenhan-6-2023', 'permenhan-12-2024', 'permenhan-11-2021', 'permenhan-18-2020'] },
      { nama: 'Hibah, kawasan hutan, dan perizinan senjata api', items: ['satu-permenhan-2-2020', 'permenhan-5-2023', 'permenhan-35-2025', 'permenhan-13-2025', 'permenhan-2-2020'] },
      { nama: 'Kepolisian Negara', items: ['uu-2-2002', 'uu-5-2026', 'perkap-1-2009', 'perkap-5-2024', 'perpres-17-2011', 'pp-2-2003', 'perkap-6-2019', 'perpol-8-2021', 'perkap-12-2009', 'perpol-2-2024', 'perpol-7-2022'] }
    ] }
];
/* Kelompok rak: 12 kelompok dari TOPIK + TOPIK2, dibagi dua tab. Paruh A (Keuangan & Ekonomi) = tab Topics A, paruh B (Manusia, Wilayah & Negara) = tab Topics B. */
window.TOPIK_PARUH = { A: 'Keuangan & Ekonomi', B: 'Manusia, Wilayah & Negara' };
window.TOPIK_KELOMPOK = [
  { paruh: 'A', nama: 'Keuangan Publik', ikon: '💰', warna: '#0a6b66', ket: 'APBN, perpajakan, kepabeanan, pembiayaan, dan kekayaan negara', keys: ['fiskal', 'perencanaan', 'pembiayaan', 'kekayaan-negara', 'perpajakan', 'pabean-cukai'] },
  { paruh: 'A', nama: 'Moneter & Sektor Keuangan', ikon: '🏦', warna: '#5b3f8c', ket: 'Bank, asuransi, dana pensiun, moneter, sistem pembayaran, valuta asing, pasar modal, serta stabilitas dan pengawasan sektor keuangan', keys: ['bank', 'asuransi', 'dapen', 'moneter', 'sispem', 'valas', 'pasar-modal', 'ssk', 'sektor-keuangan'] },
  { paruh: 'A', nama: 'Kekayaan Negara Dipisahkan', ikon: '💼', warna: '#8a5a1f', ket: 'BUMN, Danantara, penyertaan modal negara, dan Special Mission Vehicle', keys: ['danantara', 'smv'] },
  { paruh: 'A', nama: 'Sumber Daya Alam', ikon: '🌾', warna: '#4f7a28', ket: 'Energi, mineral dan batubara, pertanian, perkebunan, kelautan, dan perikanan', keys: ['energy', 'mineral', 'pertanian', 'kelautan'] },
  { paruh: 'A', nama: 'Infrastruktur, Industri & Jasa', ikon: '🚄', warna: '#1f5f8b', ket: 'Transportasi, Kereta Cepat Whoosh, revitalisasi perkeretaapian, industri, perdagangan, investasi, ketenagakerjaan, UMKM, dan pariwisata', keys: ['transportation', 'whoosh', 'kereta', 'usaha', 'pariwisata'] },
  { paruh: 'A', nama: 'Digital', ikon: '📡', warna: '#2c6fb0', ket: 'Transaksi elektronik, telekomunikasi, data pribadi, keamanan siber, SPBE, statistik, dan satu data', keys: ['digital', 'siber', 'spbe', 'satu-data'] },
  { paruh: 'B', nama: 'Kesehatan', ikon: '🩺', warna: '#b23a48', ket: 'Layanan kesehatan, penyakit dan wabah, obat dan alat kesehatan, SDM kesehatan, pedoman klinis, dan JKN', keys: ['health', 'penyakit', 'obat', 'sdm-kesehatan', 'pnpk', 'pembiayaan-kesehatan'] },
  { paruh: 'B', nama: 'Sosial', ikon: '👨‍👩‍👧', warna: '#c0702a', ket: 'Jaminan sosial, bantuan sosial, pendidikan, kebudayaan, kependudukan, dan keimigrasian', keys: ['jamsos', 'pendidikan', 'adminduk'] },
  { paruh: 'B', nama: 'Lingkungan', ikon: '🌳', warna: '#2e7d4f', ket: 'Lingkungan hidup, kehutanan, karbon dan iklim, sumber daya air, dan kebencanaan', keys: ['lingkungan', 'kehutanan', 'karbon', 'air', 'bencana'] },
  { paruh: 'B', nama: 'Spasial', ikon: '🗺️', warna: '#7a4b2a', ket: 'Pertanahan, tata ruang, kawasan, perumahan, permukiman, dan bangunan', keys: ['pertanahan', 'spasial', 'perumahan', 'konstruksi'] },
  { paruh: 'B', nama: 'Pemerintahan Daerah', ikon: '🏙️', warna: '#137a8a', ket: 'Pemerintahan daerah, desa, transfer ke daerah, keuangan daerah, BUMD, serta peraturan Kota Depok dan Kabupaten Karo', keys: ['regional', 'desa', 'tkd', 'keuda', 'depok', 'karo'] },
  { paruh: 'B', nama: 'Hukum & Pemerintahan', ikon: '⚖️', warna: '#3d4a5c', ket: 'Hukum dan peradilan, tata kelola dan pengawasan intern, naskah dinas, serta pertahanan dan keamanan', keys: ['hukum', 'tata-kelola', 'naskah-dinas', 'pertahanan'] }
];
window.TOPIK2 = [
  { key: 'whoosh', nama: 'Whoosh', ikon: '🚄', warna: '#b4232c', ket: 'Kereta Cepat Jakarta–Bandung: penugasan dan percepatan, komite, penjaminan pemerintah, penyelenggaraan kereta api kecepatan tinggi, lokasi, dan Proyek Strategis Nasional',
    sub: [
      { nama: 'Penugasan dan percepatan Kereta Cepat Jakarta–Bandung', items: ['satu-perpres-107-2015', 'perpres-107-2015', 'perpres-93-2021', 'perpres-29-2026', 'kepmenhub-296-2020'] },
      { nama: 'Komite Kereta Cepat Jakarta–Bandung', items: ['permenko-marves-7-2022'] },
      { nama: 'Penjaminan pemerintah dan pembiayaan', items: ['pmk-69-2023', 'pmk-148-2022', 'pmk-89-2023'] },
      { nama: 'Penyelenggaraan kereta api kecepatan tinggi', items: ['satu-uu-23-2007', 'uu-23-2007', 'pp-33-2021', 'pp-72-2009', 'pp-61-2016', 'permenhub-14-2024', 'permenhub-7-2022'] },
      { nama: 'Penetapan lokasi dan pengadaan tanah', items: ['perpres-66-2020', 'satu-pmk-139-2020', 'pmk-139-2020', 'pmk-95-2023', 'kepgub-dki-1640-2019'] },
      { nama: 'Proyek Strategis Nasional', items: ['satu-perpres-3-2016', 'perpres-3-2016', 'perpres-58-2017', 'perpres-56-2018', 'perpres-109-2020', 'pp-42-2021'] }
    ] },
  { key: 'kereta', nama: 'Revitalisasi Perkeretaapian', ikon: '🚆', warna: '#1f5f8b', ket: 'Kebijakan dasar perkeretaapian, rencana induk dan rencana strategis, angkutan perkotaan dan kawasan berorientasi transit (TOD), PSO dan subsidi, serta pengelolaan prasarana',
    sub: [
      { nama: 'Kebijakan dasar dan penyelenggaraan perkeretaapian', items: ['satu-uu-23-2007', 'uu-23-2007', 'pp-33-2021', 'pp-72-2009', 'pp-61-2016'] },
      { nama: 'Rencana induk dan rencana strategis perkeretaapian', items: ['kepmenhub-296-2020', 'kepmenhub-2128-2018', 'kepdirjen-ka-144-2025'] },
      { nama: 'Transportasi perkotaan dan kawasan berorientasi transit (TOD)', items: ['satu-perpres-98-2015', 'satu-pergub-dki-67-2019', 'permen-atr-16-2017', 'pergub-dki-67-2019', 'pergub-dki-50-2021', 'perpres-98-2015', 'perpres-65-2016', 'perpres-49-2017', 'perpres-55-2018'] },
      { nama: 'Kewajiban pelayanan publik (PSO) dan subsidi', items: ['permenhub-32-2024', 'pmk-84-2016', 'pmk-97-2022'] },
      { nama: 'Prasarana: penggunaan, perawatan, dan pengoperasian', items: ['permenhub-14-2024', 'kepmenhub-1048-2026'] },
      { nama: 'Kereta cepat dan proyek strategis', items: ['satu-perpres-107-2015', 'satu-perpres-3-2016', 'pp-42-2021', 'permenhub-7-2022'] }
    ] },
  { key: 'depok', nama: 'Depok', ikon: '🏙️', warna: '#2e7d4f', ket: 'Peraturan Kota Depok: peraturan daerah dan peraturan wali kota tentang pajak daerah dan retribusi daerah, tata ruang, perhubungan, dan perumahan.',
    sub: [
      { nama: 'Pajak daerah dan retribusi daerah', items: ['satu-perda-depok-1-2024', 'perda-depok-1-2024', 'perda-depok-8-2025', 'satu-perwali-depok-1-2024', 'perwali-depok-1-2024', 'perwali-depok-1-2026', 'perwali-depok-3-2024', 'perwali-depok-1-2025', 'perwali-depok-43-2024', 'perwali-depok-28-2024'] },
      { nama: 'Perumahan dan rumah susun', items: ['perwali-depok-29-2016'] },
      { nama: 'Tata ruang wilayah', items: ['perda-depok-9-2022'] },
      { nama: 'Perhubungan dan angkutan', items: ['perda-depok-3-2026', 'perwali-depok-7-2025'] }
    ] },
  { key: 'karo', nama: 'Karo', ikon: '⛰️', warna: '#7a4b2a', ket: 'Peraturan Kabupaten Karo (Sumatera Utara): peraturan bupati tentang pajak daerah, termasuk tata cara pemungutan dan pembebasan BPHTB bagi masyarakat berpenghasilan rendah.',
    sub: [
      { nama: 'Pajak daerah', items: ['perbup-karo-1-2025', 'perbup-karo-6-2025'] }
    ] },
  { key: 'naskah-dinas', nama: 'Naskah Dinas', ikon: '📝', warna: '#3b5b92', ket: 'Bahasa dalam naskah dinas: kewajiban penggunaan Bahasa Indonesia serta standar istilah, nama unit, dan nomenklatur jabatan dalam bahasa Inggris di lingkungan pemerintahan.',
    sub: [
      { nama: 'Penggunaan Bahasa Indonesia', items: ['perpres-63-2019'] },
      { nama: 'Istilah dan nomenklatur dalam bahasa Inggris', items: ['kmk-914-2016', 'surat-menpanrb-b9-2025', 'kmk-883-2019'] }
    ] }
];
window.SN_MENCAKUP = {'satu-kep-173-bc-2024': ['kep-173-bc-2024', 'kep-37-bc-2025', 'kep-46-bc-2026', 'kep-146-bc-2026'], 'satu-kepmen-esdm-267k-2022': ['kepmen-esdm-267k-2022', 'kepmen-esdm-399k-2023'], 'satu-kepmenkes-1098-2024': ['kepmenkes-1098-2024', 'kepmenkes-35-2025', 'kepmenkes-1450-2026'], 'satu-kmk-8-km7-2025': ['kmk-8-km7-2025', 'kmk-22-2025'], 'satu-padg-11-2024': ['padg-11-2024', 'padg-7-2026', 'padg-11-2026'], 'satu-padg-13-2024': ['padg-13-2024', 'padg-16-2025'], 'satu-padg-17-2023': ['padg-17-2023', 'padg-1-2025', 'padg-14-2025', 'padg-3-2026'], 'satu-padg-18-2025': ['padg-18-2025', 'padg-4-2026'], 'satu-padg-20-2025': ['padg-20-2025', 'padg-34-2026'], 'satu-padg-21-18-2019': ['padg-21-18-2019', 'padg-23-8-2021', 'padg-24-1-2022', 'padg-3-2025'], 'satu-padg-21-2023': ['padg-21-2023', 'padg-22-2025'], 'satu-padg-21-2025': ['padg-21-2025', 'padg-29-2025', 'padg-2-2026'], 'satu-padg-21-28-2019': ['padg-21-28-2019', 'padg-24-26-2022', 'padg-5-2023', 'padg-8-2026', 'padg-13-2026'], 'satu-padg-23-2025': ['padg-23-2025', 'padg-1-2026'], 'satu-padg-24-2024': ['padg-24-2024', 'padg-29-2026'], 'satu-padg-27-2025': ['padg-27-2025', 'padg-22-2026', 'padg-26-2026', 'padg-39-2026'], 'satu-padg-7-2024': ['padg-7-2024', 'padg-12-2025', 'padg-19-2026'], 'satu-per-10-bc-2022': ['per-10-bc-2022', 'per-13-bc-2026'], 'satu-per-13-bc-2021': ['per-13-bc-2021', 'per-7-bc-2023'], 'satu-per-16-bc-2022': ['per-16-bc-2022', 'per-19-bc-2024'], 'satu-perbpjskes-6-2018': ['perbpjskes-6-2018', 'perbpjskes-6-2019', 'perbpjskes-5-2020'], 'satu-perda-depok-1-2024': ['perda-depok-1-2024', 'perda-depok-8-2025'], 'satu-pergub-dki-67-2019': ['pergub-dki-67-2019', 'pergub-dki-50-2021'], 'satu-perkpk-2-2019': ['perkpk-2-2019', 'perkpk-1-2026'], 'satu-perkpk-7-2016': ['perkpk-7-2016', 'perkpk-2-2020', 'perkpk-3-2024'], 'satu-perma-1-2019': ['perma-1-2019', 'perma-7-2022'], 'satu-perma-2-2015': ['perma-2-2015', 'perma-4-2019'], 'satu-permen-atr-3-1997': ['permen-atr-3-1997', 'perkaban-8-2012', 'permen-atr-7-2019', 'permen-atr-16-2021'], 'satu-permen-atr-5-2025': ['permen-atr-5-2025', 'permen-atr-9-2025'], 'satu-permen-esdm-17-2025': ['permen-esdm-17-2025', 'permen-esdm-6-2026'], 'satu-permen-esdm-18-2025': ['permen-esdm-18-2025', 'permen-esdm-12-2026'], 'satu-permen-esdm-25-2018': ['permen-esdm-25-2018', 'permen-esdm-50-2018', 'permen-esdm-11-2019', 'permen-esdm-17-2020'], 'satu-permen-esdm-26-2009': ['permen-esdm-26-2009', 'permen-esdm-28-2021'], 'satu-permen-esdm-27-2017': ['permen-esdm-27-2017', 'permen-esdm-18-2019', 'permen-esdm-2-2025'], 'satu-permen-esdm-37-2016': ['permen-esdm-37-2016', 'permen-esdm-1-2025'], 'satu-permen-esdm-6-2024': ['permen-esdm-6-2024', 'permen-esdm-6-2025'], 'satu-permen-kp-30-2021': ['permen-kp-30-2021', 'permen-kp-5-2025'], 'satu-permen-lhk-7-2021': ['permen-lhk-7-2021', 'permenhut-20-2025'], 'satu-permen-lhk-93-2018': ['permen-lhk-93-2018', 'permen-lhk-80-2019'], 'satu-permen-ppn-7-2023': ['permen-ppn-7-2023', 'permen-ppn-9-2025'], 'satu-permendag-24-2018': ['permendag-24-2018', 'permendag-19-2019', 'permendag-59-2019', 'permendag-39-2020', 'permendag-34-2023'], 'satu-permendagri-109-2019': ['permendagri-109-2019', 'permendagri-6-2026'], 'satu-permendagri-19-2016': ['permendagri-19-2016', 'permendagri-7-2024'], 'satu-permendagri-7-2019': ['permendagri-7-2019', 'permendagri-2-2023'], 'satu-permendagri-71-2016': ['permendagri-71-2016', 'permendagri-21-2020'], 'satu-permendagri-72-2022': ['permendagri-72-2022', 'permendagri-19-2026'], 'satu-permenhan-16-2019': ['permenhan-16-2019', 'permenhan-14-2020', 'permenhan-22-2025'], 'satu-permenhan-2-2020': ['permenhan-2-2020', 'permenhan-35-2025'], 'satu-permenhub-118-2018': ['permenhub-118-2018', 'permenhub-17-2019'], 'satu-permenhub-77-2011': ['permenhub-77-2011', 'permenhub-92-2011'], 'satu-permenkes-71-2013': ['permenkes-71-2013', 'permenkes-99-2015', 'permenkes-23-2017', 'permenkes-5-2018', 'permenkes-7-2021'], 'satu-permenko-perekonomian-1-2022': ['permenko-perekonomian-1-2022', 'permenko-perekonomian-1-2023', 'permenko-perekonomian-7-2024', 'permenko-perekonomian-7-2025', 'permenko-perekonomian-12-2025'], 'satu-permenperin-2-2025': ['permenperin-2-2025', 'permenperin-4-2026'], 'satu-permenpkp-5-2025': ['permenpkp-5-2025', 'permenpkp-11-2025', 'permenpkp-1-2026'], 'satu-permenpkp-9-2025': ['permenpkp-9-2025', 'permenpkp-2-2026'], 'satu-permenpupr-1-2017': ['permenpupr-1-2017', 'permenpupr-3-2021'], 'satu-permentan-10-2022': ['permentan-10-2022', 'permentan-1-2024', 'permentan-4-2025'], 'satu-permentan-15-2025': ['permentan-15-2025', 'permentan-3-2026'], 'satu-permentan-31-2017': ['permentan-31-2017', 'permentan-22-2025'], 'satu-permentan-5-2018': ['permentan-5-2018', 'permentan-6-2025'], 'satu-perpol-5-2021': ['perpol-5-2021', 'perpol-2-2023'], 'satu-perpres-104-2007': ['perpres-104-2007', 'perpres-70-2021'], 'satu-perpres-107-2015': ['perpres-107-2015', 'perpres-93-2021', 'perpres-29-2026'], 'satu-perpres-16-2018': ['perpres-16-2018', 'perpres-12-2021', 'perpres-46-2025'], 'satu-perpres-19-2005': ['perpres-19-2005', 'perpres-1-2008', 'perpres-101-2016', 'perpres-100-2020'], 'satu-perpres-191-2014': ['perpres-191-2014', 'perpres-43-2018', 'perpres-69-2021', 'perpres-117-2021'], 'satu-perpres-3-2016': ['perpres-3-2016', 'perpres-58-2017', 'perpres-56-2018', 'perpres-109-2020'], 'satu-perpres-32-2014': ['perpres-32-2014', 'perpres-46-2021'], 'satu-perpres-38-2019': ['perpres-38-2019', 'perpres-71-2021'], 'satu-perpres-4-2016': ['perpres-4-2016', 'perpres-14-2017', 'perpres-89-2025'], 'satu-perpres-40-2016': ['perpres-40-2016', 'perpres-121-2020'], 'satu-perpres-55-2019': ['perpres-55-2019', 'perpres-79-2023'], 'satu-perpres-61-2024': ['perpres-61-2024', 'perpres-7-2025'], 'satu-perpres-64-2012': ['perpres-64-2012', 'perpres-125-2015'], 'satu-perpres-82-2018': ['perpres-82-2018', 'perpres-75-2019', 'perpres-64-2020', 'perpres-59-2024'], 'satu-perpres-9-2013': ['perpres-9-2013', 'perpres-36-2018'], 'satu-perpres-9-2016': ['perpres-9-2016', 'perpres-23-2021'], 'satu-perpres-90-2012': ['perpres-90-2012', 'perpres-73-2017', 'perpres-79-2020'], 'satu-perpres-98-2015': ['perpres-98-2015', 'perpres-65-2016', 'perpres-49-2017'], 'satu-perwali-depok-1-2024': ['perwali-depok-1-2024', 'perwali-depok-1-2026'], 'satu-plps-1-2005': ['plps-1-2005', 'plps-1a-2005'], 'satu-plps-1-2006': ['plps-1-2006', 'plps-1-2007'], 'satu-plps-1-2011': ['plps-1-2011', 'plps-1-2012', 'plps-1-2015', 'plps-3-2019'], 'satu-plps-1-2022': ['plps-1-2022', 'plps-1-2025'], 'satu-plps-2-2010': ['plps-2-2010', 'plps-2-2014', 'plps-1-2018', 'plps-2-2020'], 'satu-plps-4-2006': ['plps-4-2006', 'plps-2-2007', 'plps-3-2011'], 'satu-plps-4-2019': ['plps-4-2019', 'plps-2-2022', 'plps-2-2025'], 'satu-plps-5-2006': ['plps-5-2006', 'plps-3-2008'], 'satu-pmk-10-2018': ['pmk-10-2018', 'pmk-33-2019', 'pmk-160-2019', 'pmk-8-2022'], 'satu-pmk-101-2014': ['pmk-101-2014', 'pmk-56-2017', 'pmk-228-2019'], 'satu-pmk-11-2025': ['pmk-11-2025', 'pmk-53-2025'], 'satu-pmk-111-2016': ['pmk-111-2016', 'pmk-165-2021'], 'satu-pmk-118-2019': ['pmk-118-2019', 'pmk-51-2023'], 'satu-pmk-118-2024': ['pmk-118-2024', 'pmk-71-2026'], 'satu-pmk-127-2020': ['pmk-127-2020', 'pmk-23-2021'], 'satu-pmk-129-2020': ['pmk-129-2020', 'pmk-202-2022', 'pmk-76-2025'], 'satu-pmk-13-2013': ['pmk-13-2013', 'pmk-10-2016'], 'satu-pmk-131-2015': ['pmk-131-2015', 'pmk-128-2020'], 'satu-pmk-131-2018': ['pmk-131-2018', 'pmk-65-2021'], 'satu-pmk-139-2020': ['pmk-139-2020', 'pmk-95-2023'], 'satu-pmk-145-2021': ['pmk-145-2021', 'pmk-162-2023'], 'satu-pmk-158-2017': ['pmk-158-2017', 'pmk-97-2020'], 'satu-pmk-163-2023': ['pmk-163-2023', 'pmk-88-2025'], 'satu-pmk-168-2018': ['pmk-168-2018', 'pmk-158-2021'], 'satu-pmk-179-2022': ['pmk-179-2022', 'pmk-115-2025'], 'satu-pmk-186-2019': ['pmk-186-2019', 'pmk-234-2022'], 'satu-pmk-192-2021': ['pmk-192-2021', 'pmk-109-2022', 'pmk-191-2022', 'pmk-97-2024'], 'satu-pmk-193-2021': ['pmk-193-2021', 'pmk-192-2022', 'pmk-96-2024'], 'satu-pmk-200-2011': ['pmk-200-2011', 'pmk-258-2016'], 'satu-pmk-223-2012': ['pmk-223-2012', 'pmk-170-2018'], 'satu-pmk-254-2015': ['pmk-254-2015', 'pmk-228-2016'], 'satu-pmk-272-2015': ['pmk-272-2015', 'pmk-28-2018'], 'satu-pmk-38-2024': ['pmk-38-2024', 'pmk-68-2025'], 'satu-pmk-48-2023': ['pmk-48-2023', 'pmk-52-2025'], 'satu-pmk-51-2017': ['pmk-51-2017', 'pmk-136-2022'], 'satu-pmk-68-2016': ['pmk-68-2016', 'pmk-47-2025', 'pmk-19-2026'], 'satu-pmk-70-2018': ['pmk-70-2018', 'pmk-229-2020'], 'satu-pmk-78-2020': ['pmk-78-2020', 'pmk-51-2024'], 'satu-pmk-81-2024': ['pmk-81-2024', 'pmk-53-2025', 'pmk-54-2025', 'pmk-1-2026'], 'satu-pmk-82-2024': ['pmk-82-2024', 'pmk-34-2026'], 'satu-pmk-96-2023': ['pmk-96-2023', 'pmk-111-2023', 'pmk-4-2025'], 'satu-pojk-1-2016': ['pojk-1-2016', 'pojk-36-2016'], 'satu-pojk-11-2016': ['pojk-11-2016', 'pojk-34-2016', 'pojk-27-2022'], 'satu-pojk-32-2018': ['pojk-32-2018', 'pojk-38-2019'], 'satu-pojk-5-2024': ['pojk-5-2024', 'pojk-22-2026'], 'satu-pp-10-2025': ['pp-10-2025', 'pp-19-2026'], 'satu-pp-131-2000': ['pp-131-2000', 'pp-123-2015'], 'satu-pp-14-2005': ['pp-14-2005', 'pp-33-2006', 'pp-35-2017'], 'satu-pp-14-2012': ['pp-14-2012', 'pp-23-2014'], 'satu-pp-18-1973': ['pp-18-1973', 'pp-15-2020'], 'satu-pp-23-2005': ['pp-23-2005', 'pp-74-2012'], 'satu-pp-23-2021': ['pp-23-2021', 'pp-8-2026'], 'satu-pp-25-2020': ['pp-25-2020', 'pp-21-2024'], 'satu-pp-26-2015': ['pp-26-2015', 'pp-8-2020'], 'satu-pp-26-2021': ['pp-26-2021', 'pp-52-2023'], 'satu-pp-27-1983': ['pp-27-1983', 'pp-58-2010', 'pp-92-2015'], 'satu-pp-27-2014': ['pp-27-2014', 'pp-28-2020'], 'satu-pp-28-2008': ['pp-28-2008', 'pp-39-2019'], 'satu-pp-28-2022': ['pp-28-2022', 'pp-4-2026'], 'satu-pp-29-2021': ['pp-29-2021', 'pp-3-2026'], 'satu-pp-32-2009': ['pp-32-2009', 'pp-85-2015'], 'satu-pp-35-2004': ['pp-35-2004', 'pp-34-2005', 'pp-55-2009'], 'satu-pp-35-2009': ['pp-35-2009', 'pp-50-2016', 'pp-55-2020'], 'satu-pp-36-2004': ['pp-36-2004', 'pp-30-2009'], 'satu-pp-36-2007': ['pp-36-2007', 'pp-70-2013'], 'satu-pp-36-2023': ['pp-36-2023', 'pp-8-2025', 'pp-2-2026', 'pp-21-2026'], 'satu-pp-37-2021': ['pp-37-2021', 'pp-6-2025'], 'satu-pp-41-1970': ['pp-41-1970', 'pp-44-2023'], 'satu-pp-41-1994': ['pp-41-1994', 'pp-14-1997'], 'satu-pp-42-2006': ['pp-42-2006', 'pp-25-2018'], 'satu-pp-44-2005': ['pp-44-2005', 'pp-72-2016'], 'satu-pp-44-2015': ['pp-44-2015', 'pp-82-2019', 'pp-49-2023'], 'satu-pp-46-2015': ['pp-46-2015', 'pp-60-2015'], 'satu-pp-51-2008': ['pp-51-2008', 'pp-40-2009', 'pp-9-2022'], 'satu-pp-55-2022': ['pp-55-2022', 'pp-20-2026'], 'satu-pp-66-2007': ['pp-66-2007', 'pp-75-2008', 'pp-53-2020'], 'satu-pp-67-2002': ['pp-67-2002', 'pp-49-2012'], 'satu-pp-70-2015': ['pp-70-2015', 'pp-66-2017'], 'satu-pp-73-2019': ['pp-73-2019', 'pp-74-2021'], 'satu-pp-79-2010': ['pp-79-2010', 'pp-27-2017'], 'satu-pp-87-2013': ['pp-87-2013', 'pp-84-2015', 'pp-53-2018'], 'satu-pp-96-2021': ['pp-96-2021', 'pp-25-2024', 'pp-39-2025'], 'satu-pp-99-2013': ['pp-99-2013', 'pp-55-2015', 'pp-27-2026'], 'satu-uu-1-1974': ['uu-1-1974', 'uu-16-2019'], 'satu-uu-1-2009': ['uu-1-2009'], 'satu-uu-10-1995': ['uu-10-1995', 'uu-17-2006'], 'satu-uu-11-1995': ['uu-11-1995', 'uu-39-2007'], 'satu-uu-11-2008': ['uu-11-2008', 'uu-19-2016', 'uu-1-2024'], 'satu-uu-11-2020': ['uu-11-2020'], 'satu-uu-14-1985': ['uu-14-1985', 'uu-5-2004', 'uu-3-2009'], 'satu-uu-16-2001': ['uu-16-2001', 'uu-28-2004'], 'satu-uu-17-2008': ['uu-17-2008', 'uu-66-2024'], 'satu-uu-17-2014': ['uu-17-2014', 'uu-42-2014', 'uu-2-2018', 'uu-13-2019'], 'satu-uu-17-2019': ['uu-17-2019'], 'satu-uu-19-1997': ['uu-19-1997', 'uu-19-2000'], 'satu-uu-19-2003': ['uu-19-2003', 'uu-1-2025', 'uu-16-2025'], 'satu-uu-2-1986': ['uu-2-1986', 'uu-8-2004', 'uu-49-2009'], 'satu-uu-21-2001': ['uu-21-2001', 'perpu-1-2008', 'uu-35-2008', 'uu-2-2021'], 'satu-uu-21-2011': ['uu-21-2011'], 'satu-uu-22-2001': ['uu-22-2001'], 'satu-uu-22-2004': ['uu-22-2004', 'uu-18-2011'], 'satu-uu-22-2009': ['uu-22-2009'], 'satu-uu-23-1999': ['uu-23-1999', 'uu-3-2004', 'uu-6-2009'], 'satu-uu-23-2006': ['uu-23-2006', 'uu-24-2013'], 'satu-uu-23-2007': ['uu-23-2007'], 'satu-uu-23-2014': ['uu-23-2014', 'uu-2-2015', 'uu-9-2015'], 'satu-uu-24-2003': ['uu-24-2003', 'uu-8-2011', 'uu-7-2020'], 'satu-uu-24-2004': ['uu-24-2004', 'uu-7-2009'], 'satu-uu-24-2011': ['uu-24-2011'], 'satu-uu-25-2007': ['uu-25-2007'], 'satu-uu-3-2022': ['uu-3-2022', 'uu-21-2023'], 'satu-uu-30-2002': ['uu-30-2002', 'uu-10-2015', 'uu-19-2019'], 'satu-uu-30-2009': ['uu-30-2009'], 'satu-uu-31-1999': ['uu-31-1999', 'uu-20-2001'], 'satu-uu-31-2004': ['uu-31-2004', 'uu-45-2009'], 'satu-uu-32-1997': ['uu-32-1997', 'uu-10-2011'], 'satu-uu-32-2009': ['uu-32-2009'], 'satu-uu-32-2014': ['uu-32-2014'], 'satu-uu-34-2004': ['uu-34-2004', 'uu-3-2025'], 'satu-uu-38-2004': ['uu-38-2004', 'uu-2-2022'], 'satu-uu-39-2009': ['uu-39-2009'], 'satu-uu-4-2009': ['uu-4-2009', 'uu-3-2020', 'uu-2-2025'], 'satu-uu-40-2004': ['uu-40-2004'], 'satu-uu-40-2007': ['uu-40-2007'], 'satu-uu-40-2014': ['uu-40-2014'], 'satu-uu-41-1999': ['uu-41-1999', 'uu-19-2004'], 'satu-uu-5-1990': ['uu-5-1990', 'uu-32-2024'], 'satu-uu-5-1999': ['uu-5-1999'], 'satu-uu-6-1983': ['uu-6-1983', 'uu-9-1994', 'uu-16-2000', 'uu-28-2007', 'uu-16-2009'], 'satu-uu-6-2014': ['uu-6-2014', 'uu-3-2024'], 'satu-uu-7-1983': ['uu-7-1983', 'uu-7-1991', 'uu-10-1994', 'uu-17-2000', 'uu-36-2008'], 'satu-uu-7-1992': ['uu-7-1992', 'uu-10-1998'], 'satu-uu-8-1983': ['uu-8-1983', 'uu-11-1994', 'uu-18-2000', 'uu-42-2009'], 'satu-uu-8-1995': ['uu-8-1995'], 'satu-uu-9-1966': ['uu-9-1966', 'uu-2-1967'], 'satu-uu-9-2006': ['uu-9-2006', 'uu-9-2011'], 'satu-uu-9-2016': ['uu-9-2016']};
(function () {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const baris = id => (typeof catalogRows !== 'undefined' ? catalogRows : []).find(r => r.id === id && r.ready && !r.revoked);
  const isiSub = s => {
    const ada = s.items.map(baris).filter(Boolean);
    const tertutup = new Set(ada.filter(r => r.level === 'satu-naskah').flatMap(r => (window.SN_MENCAKUP || {})[r.id] || []));
    return ada.filter(r => r.level === 'satu-naskah').concat(ada.filter(r => r.level !== 'satu-naskah' && !tertutup.has(r.id)));
  };
  const jumlah = t => new Set(t.sub.flatMap(s => isiSub(s).map(r => r.id))).size;
  const SN = 'Susunan Dalam Satu Naskah - ';
  // Rak TOPIK dan TOPIK2 dilebur, lalu dibagi dua tab menurut paruh kelompoknya: Topics A (paruh A) dan Topics B (paruh B).
  // Rak yang belum dicantumkan di TOPIK_KELOMPOK ikut tab Topics A, di bagian "Lainnya".
  const semuaTopik = () => (window.TOPIK || []).concat(window.TOPIK2 || []);
  const kunciParuh = p => new Set((window.TOPIK_KELOMPOK || []).filter(g => g.paruh === p).flatMap(g => g.keys));
  const RAK = {
    topik: { paruh: 'A', data: () => { const b = kunciParuh('B'); return semuaTopik().filter(t => !b.has(t.key)); }, el: 'topik-isi', simpan: 'probis_topik', hitung: true },
    topik2: { paruh: 'B', data: () => { const b = kunciParuh('B'); return semuaTopik().filter(t => b.has(t.key)); }, el: 'topik2-isi', simpan: 'probis_topik2', hitung: true }
  };
  const rakDari = key => kunciParuh('B').has(key) ? 'topik2' : 'topik';

  // Tag topik per naskah: langsung (id ada di items) atau lewat Satu Naskah yang mencakup / dicakupnya.
  window.topikUntuk = function (id) {
    const cakup = window.SN_MENCAKUP || {};
    const kerabat = new Set([id]);
    for (const [sn, isi] of Object.entries(cakup)) {
      if (isi.includes(id)) kerabat.add(sn);
      if (sn === id) isi.forEach(i => kerabat.add(i));
    }
    const hasil = [];
    for (const tp of semuaTopik()) for (const s of tp.sub) {
      const langsung = s.items.includes(id);
      if (langsung || s.items.some(i => kerabat.has(i)))
        hasil.push({ key: tp.key, topik: tp.nama, ikon: tp.ikon, warna: tp.warna, sub: s.nama, langsung });
    }
    return hasil;
  };

  // Hitungan: naskah tayang di katalog vs yang sudah masuk salah satu topik (Topics atau Topics 2).
  function hitung() {
    const katalog = (typeof catalogRows !== 'undefined' ? catalogRows : []).filter(r => r.ready);
    const semua = katalog.filter(r => !r.revoked);
    const ids = new Set(semuaTopik().flatMap(t => t.sub.flatMap(s => s.items)));
    const cakup = window.SN_MENCAKUP || {};
    for (const [sn, isi] of Object.entries(cakup)) {
      if (ids.has(sn)) isi.forEach(i => ids.add(i));
      else if (isi.some(i => ids.has(i))) { ids.add(sn); isi.forEach(i => ids.add(i)); }
    }
    const belum = semua.filter(r => !ids.has(r.id)).sort((x, y) => (x.level + x.num).localeCompare(y.level + y.num, 'id', { numeric: true }));
    return { katalog: katalog.length, dicabut: katalog.length - semua.length, total: semua.length, petakan: semua.length - belum.length, belum };
  }

  function bilah() {
    const h = hitung();
    const pct = h.total ? Math.round(h.petakan / h.total * 100) : 0;
    return `<div class="topik-hitung">
      <span class="th-chip">📚 <b>${h.katalog}</b> naskah di katalog</span>
      ${h.dicabut ? `<a class="th-chip" href="dicabut.html" style="text-decoration:none;color:inherit" title="Lihat daftar peraturan yang dicabut">🚫 <b>${h.dicabut}</b> dicabut, tidak dihitung</a>` : ''}
      <span class="th-chip">📖 <b>${h.total}</b> berlaku</span>
      <span class="th-chip ok">✓ <b>${h.petakan}</b> terpetakan (${pct}%)</span>
      ${h.belum.length ? `<button class="th-chip belum" onclick="this.parentNode.nextElementSibling.hidden=!this.parentNode.nextElementSibling.hidden">⚠ <b>${h.belum.length}</b> belum terpetakan ▾</button>` : '<span class="th-chip ok">Semua naskah sudah terpetakan</span>'}
    </div>
    <div class="topik-belum" hidden><div class="kl-tabel-wadah"><table class="kl-tabel"><thead><tr><th>No.</th><th>Nomor</th><th>Judul</th><th>Jenis</th></tr></thead><tbody>${h.belum.map((r, i) => `<tr class="${r.level === 'satu-naskah' ? 'sn' : ''}" onclick="bukaDariTopik('${r.id}')">
      <td>${i + 1}</td><td style="white-space:nowrap"><b>${esc(r.num)}</b></td><td>${esc(r.title.replace(SN, ''))}</td><td>${esc(r.jenisRinci || '')}</td></tr>`).join('')}</tbody></table></div></div>`;
  }

  // Luar: enam lingkaran kelompok. Dalam: satu tabel naskah per kelompok, dengan tag rak dan subtopik sebagai penyaring.
  const KEL = () => window.TOPIK_KELOMPOK || [];
  const keadaan = {};  // per tab: { g: nama kelompok, rak: key, sub: nama subtopik, cari: teks }
  const simpan = nama => { try { sessionStorage.setItem(RAK[nama].simpan, JSON.stringify(keadaan[nama])); } catch {} };
  const rakKelompok = g => g.keys.map(k => semuaTopik().find(t => t.key === k)).filter(Boolean);
  const kelompokDari = key => KEL().find(g => g.keys.includes(key));
  const jsStr = s => esc(JSON.stringify(s));

  function lingkaran(nama) {
    const R = RAK[nama], el = document.getElementById(R.el);
    if (!el) return;
    keadaan[nama] = null;
    try { sessionStorage.removeItem(R.simpan); } catch {}
    const gs = KEL().filter(g => g.paruh === R.paruh);
    const dipakai = new Set(KEL().flatMap(g => g.keys));
    const lain = R.data().filter(t => !dipakai.has(t.key));
    const bulat = g => {
      const rk = rakKelompok(g);
      const n = new Set(rk.flatMap(t => t.sub.flatMap(s => isiSub(s).map(r => r.id)))).size;
      return `<button class="kl-bulat" style="--warna:${g.warna || '#0a6b66'}" onclick="bukaKelompok('${nama}', ${KEL().indexOf(g)})" title="${esc(g.ket)}">
        <span class="kl-lingkar"><span class="kl-ikon">${g.ikon}</span></span>
        <span class="kl-nama">${esc(g.nama)}</span>
        <span class="kl-jml">${n} naskah • ${rk.length} rak</span></button>`;
    };
    el.innerHTML = (R.hitung ? bilah() : '') + `<div class="kl-grid">${gs.map(bulat).join('')}</div>` +
      (lain.length ? `<section class="topik-kelompok"><h3>Lainnya</h3><div class="kl-grid">${lain.map(t => `<button class="kl-bulat" style="--warna:${t.warna}" onclick="bukaTopik('${t.key}')">
        <span class="kl-lingkar"><span class="kl-ikon">${t.ikon}</span></span><span class="kl-nama">${esc(t.nama)}</span><span class="kl-jml">${jumlah(t)} naskah</span></button>`).join('')}</div></section>` : '');
  }
  const rak = lingkaran;

  // Baris tabel: satu naskah sekali saja; tag-nya semua rak/subtopik tempat ia tercantum di kelompok ini.
  function barisKelompok(rk) {
    const peta = new Map();
    for (const t of rk) for (const s of t.sub) for (const r of isiSub(s)) {
      if (!peta.has(r.id)) peta.set(r.id, { r, tag: [] });
      peta.get(r.id).tag.push({ key: t.key, rak: t.nama, warna: t.warna, sub: s.nama });
    }
    return [...peta.values()];
  }

  window.bukaKelompok = function (nama, gi, rakKey, sub) {
    const R = RAK[nama], el = document.getElementById(R.el), g = KEL()[gi];
    if (!el || !g) return lingkaran(nama);
    const lama = keadaan[nama] && keadaan[nama].g === g.nama ? keadaan[nama] : {};
    const rakBaru = rakKey === undefined ? (lama.rak || '') : rakKey;
    const subBaru = sub === undefined ? (rakKey === undefined ? (lama.sub || '') : '') : sub;
    keadaan[nama] = { g: g.nama, rak: rakBaru, sub: subBaru, cari: lama.cari || '' };
    simpan(nama);
    const k = keadaan[nama], rk = rakKelompok(g), semua = barisKelompok(rk);
    const chip = (label, n, aktif, aksi, warna) => `<button class="kl-tag${aktif ? ' aktif' : ''}" ${warna ? `style="--warna:${warna}"` : ''} onclick="${aksi}">${label} <b>${n}</b></button>`;
    const tRak = rk.map(t => chip(`${t.ikon} ${esc(t.nama)}`, jumlah(t), k.rak === t.key, `bukaKelompok('${nama}', ${gi}, '${t.key}', '')`, t.warna)).join('');
    const rAktif = rk.find(t => t.key === k.rak);
    const tSub = rAktif ? rAktif.sub.map(s => ({ s, n: isiSub(s).length })).filter(x => x.n).map(({ s, n }) =>
      chip(esc(s.nama), n, k.sub === s.nama, `bukaKelompok('${nama}', ${gi}, '${rAktif.key}', ${jsStr(k.sub === s.nama ? '' : s.nama)})`, rAktif.warna)).join('') : '';
    el.innerHTML = `
      <button class="topik-kembali" onclick="tutupTopik('${nama}')">← Semua Kelompok</button>
      <div class="topik-kepala" style="--warna:${g.warna}"><span class="kl-lingkar kecil"><span class="kl-ikon">${g.ikon}</span></span><div><h2>${esc(g.nama)}</h2><p>${esc(g.ket)}</p></div></div>
      <div class="kl-tags">${chip('Semua rak', semua.length, !k.rak, `bukaKelompok('${nama}', ${gi}, '', '')`)}${tRak}</div>
      ${tSub ? `<div class="kl-tags sub">${tSub}</div>` : ''}
      <input class="kl-cari" type="search" placeholder="Cari nomor atau judul di kelompok ini..." value="${esc(k.cari)}" oninput="cariKelompok('${nama}', ${gi}, this.value)">
      <div class="kl-tabel-wadah"><table class="kl-tabel"><thead><tr><th>No.</th><th>Nomor</th><th>Judul</th><th>Tag</th></tr></thead><tbody id="${R.el}-tbody"></tbody></table></div>`;
    isiTabel(nama, gi);
    window.scrollTo({ top: 0 });
  };

  function isiTabel(nama, gi) {
    const R = RAK[nama], k = keadaan[nama], rk = rakKelompok(KEL()[gi]);
    const q = (k.cari || '').toLowerCase().trim();
    const rows = barisKelompok(rk).filter(x => (!k.rak || x.tag.some(t => t.key === k.rak && (!k.sub || t.sub === k.sub)))
      && (!q || (x.r.num + ' ' + x.r.title).toLowerCase().includes(q)));
    const tb = document.getElementById(`${R.el}-tbody`);
    if (!tb) return;
    tb.innerHTML = rows.length ? rows.map((x, i) => {
      const sn = x.r.level === 'satu-naskah';
      return `<tr class="${sn ? 'sn' : ''}" onclick="bukaDariTopik('${x.r.id}', '${nama}')">
        <td class="kl-no">${i + 1}</td>
        <td class="kl-nomor">${esc(x.r.num)}${sn ? '<span class="topik-sn">Satu Naskah</span>' : ''}</td>
        <td class="kl-judul">${esc(sn ? x.r.title.replace(SN, '') : x.r.title)}</td>
        <td>${x.tag.map(t => `<span class="kl-tagrow" style="--warna:${t.warna}" title="${esc(t.rak)}">${k.rak ? '' : `<b>${esc(t.rak)}</b> · `}${esc(t.sub)}</span>`).join('')}</td></tr>`;
    }).join('') : '<tr><td colspan="4" class="topik-kosong">Tidak ada naskah yang cocok.</td></tr>';
  }
  window.cariKelompok = function (nama, gi, v) { keadaan[nama].cari = v; simpan(nama); isiTabel(nama, gi); };

  // Dari tag topik di halaman naskah: buka kelompok yang memuat rak itu, dengan tag rak aktif.
  window.bukaTopik = function (key) {
    const nama = rakDari(key), g = kelompokDari(key);
    if (g) return window.bukaKelompok(nama, KEL().indexOf(g), key, '');
    const R = RAK[nama], t = R.data().find(x => x.key === key), el = document.getElementById(R.el);
    if (!t || !el) return lingkaran(nama);
    el.innerHTML = `<button class="topik-kembali" onclick="tutupTopik('${nama}')">← Semua Kelompok</button>
      <div class="topik-kepala" style="--warna:${t.warna}"><span class="buku-ikon">${t.ikon}</span><div><h2>${esc(t.nama)}</h2><p>${esc(t.ket)}</p></div></div>
      ${t.sub.map(s => `<section class="topik-sub"><h3>${esc(s.nama)} <span>${isiSub(s).length}</span></h3><div class="topik-daftar">${isiSub(s).map(r => `<button class="topik-naskah" onclick="bukaDariTopik('${r.id}', '${nama}')"><span class="topik-naskah-ikon">📘</span><span><span class="topik-naskah-no">${esc(r.num)}</span><span class="topik-naskah-judul">${esc(r.title)}</span></span></button>`).join('')}</div></section>`).join('')}`;
    window.scrollTo({ top: 0 });
  };

  window.bukaTopikDariTag = function (key) {
    switchMode(rakDari(key));
    window.bukaTopik(key);
  };

  window.tutupTopik = function (nama) {
    nama = nama || 'topik';
    lingkaran(nama);
    window.scrollTo({ top: 0 });
  };

  window.bukaDariTopik = function (id, nama) {
    window.asalTopik = nama || 'topik';
    switchMode('sdsn');
    openRegulation(id);
  };

  for (const nama of Object.keys(RAK)) {
    let s = null;
    try { s = JSON.parse(sessionStorage.getItem(RAK[nama].simpan) || 'null'); } catch {}
    const gi = s && s.g ? KEL().findIndex(g => g.nama === s.g && g.paruh === RAK[nama].paruh) : -1;
    if (gi >= 0) { keadaan[nama] = { g: s.g, rak: s.rak || '', sub: s.sub || '', cari: s.cari || '' }; window.bukaKelompok(nama, gi); }
    else lingkaran(nama);
  }
  let tab = null, doc = null;
  try { tab = sessionStorage.getItem('probis_tab'); doc = sessionStorage.getItem('probis_open_doc'); } catch {}
  if ((tab === 'topik' || tab === 'topik2') && !doc) switchMode(tab);
})();
