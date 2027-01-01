#!/usr/bin/env python3
"""Bangun tata-naskah-dinas.html (Knowledge) dari content/probis/pmk-164-2021.md.

Judul bagian lampiran yang di naskah hanya berupa baris tebal/biasa dijadikan heading:
  ## I.–VI.        bagian lampiran
  ### A.–H.        jenis naskah dinas / pokok ketentuan
  #### FORMAT ...  contoh format
  ##### 1. ...     subpokok (Kertas, Sampul, Penerimaan, ...)
Jalankan ulang setiap kali naskah PMK 164/2021 diperbarui.
"""
import json, re, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / 'content/probis/pmk-164-2021.md'
TPL = ROOT / 'scripts/knowledge_tnd.html'
OUT = ROOT / 'tata-naskah-dinas.html'

teks = SRC.read_text()
fm, body = re.match(r'^---\n(.*?)\n---\n(.*)$', teks, re.S).groups()
meta = dict(re.findall(r'^(\w+): "?(.*?)"?$', fm, re.M))

baris = body.split('\n')
di_lampiran = False
hasil = []
for b in baris:
    t = b.strip()
    if t == '## LAMPIRAN':
        di_lampiran = True
        hasil.append('# LAMPIRAN')
        continue
    if di_lampiran and not t.startswith('>') and not t.startswith('#'):
        polos = re.sub(r'^\*\*(.*)\*\*$', r'\1', t)
        if re.match(r'^[A-H]\. [A-Z].{2,100}$', polos) and not re.search(r'[;,.]$', polos):
            polos = re.sub(r'\s+terdiri atas:$', '', polos).rstrip(':')
            hasil.append('### ' + polos)
            continue
        if polos == 'Format Naskah Dinas Pengaturan yang Berbentuk Peraturan':
            polos = polos.upper()
        if re.match(r'^(CONTOH )?FORMAT [A-Z(]', polos) and len(polos) < 260 and polos == polos.upper():
            hasil.append('#### ' + polos)
            continue
        if (re.match(r'^\d{1,2}\. [A-Z][^;]{2,85}$', polos) and not re.search(r'[.;,]$', polos)
                and not re.search(r'(meliputi|memuat|dalam bentuk|sebagai berikut):$', polos)):
            hasil.append('##### ' + polos.rstrip(':'))
            continue
    hasil.append(b)

md = '\n'.join(hasil)
data = {'md': md, 'judul': meta.get('judul', ''), 'halaman': meta.get('halaman', ''), 'catatan': meta.get('catatan', '')}
js = json.dumps(data, ensure_ascii=False).replace('</', '<\\/')
html = TPL.read_text().replace('/*__DATA__*/null', js)
OUT.write_text(html)
print('ok', OUT.name, len(html) // 1024, 'KB;', sum(1 for x in hasil if re.match(r'#{1,5} ', x)), 'heading')
