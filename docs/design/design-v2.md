# Desain v2: fondasi visual TV, mobile, desktop

Status: **disetujui pemilik produk (7 Des 2026)**. Diterapkan bertahap, lihat bagian 9.
Menggantikan mockup v1, yang dinilai terlalu ramai. Mockup v1 tidak disimpan di repo.

Berkas:
- `foundations.html`: lembar fondasi (warna, huruf, skala) + frame TV, mobile, desktop. Buka langsung di browser.
- `compare-accent.html`: perbandingan aksen toska vs oranye, di TV dan mobile terang/gelap, status Aman dan Siaga.
- `v2.css`, `accent.css`: CSS bersama kedua halaman.
- `img/v2-*.png`: screenshot.

## 1. Arah

Arah ini disusun agen, bukan dari brand guide desa. Risikonya: selera agen cenderung ke pilihan bawaan. Kalau desa punya warna atau logo resmi, itu yang menang dan token di bawah ikut disesuaikan.

- **Bacaan desain:** papan informasi publik kantor desa, untuk warga segala usia yang duduk 2 sampai 4 m dari TV. Gaya tenang, huruf besar, satu titik fokus.
- **Setelan antislop:**
  - ENERGY 1 (layanan publik, bukan promosi).
  - RHYTHM 2 (kartu status berbeda bentuk dari kartu lain).
  - MOTION 1 (hanya pergantian slide dan ticker, sesuai F10 R-8).
- **Titik fokus:** blok warna status. Ini satu-satunya bidang warna besar di layar.
- **Motif identitas:** blok status yang sama di TV, mobile, dan desktop: warna penuh, ikon berbentuk khas, kata status tebal.
- **Layout:** sama dengan aplikasi sekarang. Status di atas, satu panel topik berputar di bawahnya, kolom kanan Penduduk dan Gempa Pangandaran, footer ticker dan QR.

## 2. Warna

Satu alasan per keputusan (R-31). Semua rasio dihitung dengan `contrast-check.py`.

| Token | Gelap (TV) | Terang (mobile, desktop) | Alasan |
|---|---|---|---|
| canvas | `#0e1a22` | `#eef3f4` | Nuansa laut malam pesisir Pangandaran; tidak hitam murni agar tidak ada halo di TV LED murah |
| surface | `#15252f` | `#ffffff` | Kartu dibedakan dari latar lewat nada, tanpa bayangan |
| surface-2 | `#1c303c` | `#f4f8f9` | Blok di dalam kartu (hari cuaca, produk) |
| line | `#2a4250` | `#d3dee2` | Pemisah dan tepi kartu di tema terang |
| ink-1 | `#edf2f4` (12.1 s.d. 15.6:1) | `#10212a` (14.7 s.d. 16.5:1) | Teks utama |
| ink-2 | `#a9b8c0` (6.7 s.d. 8.7:1) | `#3f525c` (7.3 s.d. 8.2:1) | Teks pendukung |
| ink-3 | `#8fa3ae` (5.2 s.d. 6.7:1) | `#566a74` (5.1 s.d. 5.7:1) | Meta: waktu sinkron, "per 17.00" |
| identitas | `#f47b20` (6.5:1) | `#a8481a` (5.2:1) | Hanya nama desa di header. Kembali ke ink-1 saat Waspada/Siaga/Awas (bagian 8a) |
| penanda | = ink-1 | = ink-1 | Garis topik aktif (TV), panah tautan, cincin fokus 3px (mobile) |

Warna status mengisi blok. Teks di atasnya selalu `#0e1a22`, dan setiap status punya ikon dengan bentuk sendiri, jadi status tidak pernah dibedakan oleh warna saja.

| Status | Isi blok | Kontras teks | Ikon |
|---|---|---|---|
| Aman | `#2fb85a` | 6.8:1 | lingkaran centang |
| Waspada | `#f2b83a` | 9.8:1 | segitiga ! |
| Siaga | `#ef8a52` | 7.1:1 | belah ketupat ! |
| Awas | `#e5575a` | 4.9:1 | segi delapan ! |
| Data tidak terkini | `#8a9aa4` | 6.1:1 | lingkaran ? |

Dua warna seri data (rasio laki-laki/perempuan): `#4f8fe0` dan `#d0789f`. Pasangan ini lolos validator dataviz di kedua tema:
- Buta warna: ΔE 9.9.
- Penglihatan normal: ΔE 19.7.
- Kontras ≥ 3:1 terhadap kartu.

Selalu disertai legenda berisi label dan angka.

Palet inti: netral + oranye identitas + warna status. Seri data hanya muncul di satu grafik.

## 3. Huruf

| Kandidat | Alasan | Catatan |
|---|---|---|
| **A. Atkinson Hyperlegible Next** (rekomendasi) | Dirancang untuk pembaca berpenglihatan rendah; Il1 dan O0 jelas beda, penting untuk TV yang dibaca dari jauh | Angka 0 bergaris miring. Lebih jelas, tapi jam tampak sedikit "teknis" |
| B. Plus Jakarta Sans | Buatan studio Indonesia (Tokotype), lebih berkarakter | Il1 lebih mirip satu sama lain |

- Keduanya berlisensi OFL dan punya angka tabular. Sudah dicek di Chromium: lebar "1111" sama dengan "0000", jadi jam tidak bergeser.
- Implementasi memakai file woff2 yang disimpan di `apps/web` (self-host). Tidak ada request ke Google Fonts saat kiosk berjalan.
- Mockup memakai Google Fonts hanya untuk pratinjau.

Skala (px). TV memakai rasio 1.25 dengan minimum 16. Mobile memakai rasio 1.2 dengan minimum 13; isian form 16 agar iOS tidak zoom.

| Peran | TV | Mobile | Desktop |
|---|---|---|---|
| meta | 16 | 13 | 13 |
| isi | 20 | 16 | 16 |
| judul kartu | 20 tebal | 19 | 19 |
| pesan utama | 25 | 19 tebal | 23 |
| angka | 49 (jam 39) | 28 | 33 |
| angka utama | 61 | 33 | 40 |

- Berat huruf: 400 untuk isi; 700 untuk judul dan angka; 800 hanya untuk kata status.
- Tidak ada huruf kapital semua atau label dengan spasi huruf lebar, kecuali judul layar Awas yang sudah ada.
- Tidak ada font monospace.

Jarak: 4, 8, 12, 16, 24, 32, 48. Sudut: 4 (QR, label), 8 (blok dalam), 12 (kartu). Tanpa bayangan, gradien, glow, atau titik "live".

## 4. Layout

### TV 1280 x 720

```
16 | header 56: nama desa + kecamatan ............ jam 17.09 WIB, tanggal
12 | kiri 733                         | kanan 503
   | status 150: [blok 264][pesan]    | Penduduk Desa 260 (statis)
12 | panel topik 370:                 | Gempa Pangandaran 260 (statis)
   |   baris 5 topik (penanda aksen)  |
   |   isi slide                      |
12 | footer 76: ticker pengumuman ........ "Pindai untuk membuka di HP" [QR 66]
16
```

Total 720, diverifikasi tanpa overflow di frame normal dan tidak-diketahui.

Yang dibuang dibanding tampilan sekarang, dan alasannya:
- Badge "LOBBY" dan "Siaran Langsung" dengan titik hijau: titik "live" dekoratif tanpa status nyata.
- Penomoran tab "01 / 05" dan titik indikator: noise. Baris topik sudah menunjukkan posisi.
- Bar gradien "Skala Rendah/Sedang/Kuat" di kartu gempa: gradien pelangi dekoratif.
- Sebaran per dusun di kartu Penduduk: pindah ke slide Profil Warga, sesuai F07 (kartu Penduduk hanya total, KK, rasio).
- Kalimat penjelas tambahan di kartu cuaca dan gempa ("Suhu maksimum harian...", "Radius pantauan aman"): teks karangan, sebagian sudah dihapus di PR #7.

QR naik dari 34 px ke kotak putih 66 px agar bisa dipindai dari kursi tunggu.

### Mobile 390 (halaman `/`)

Urutan kartu sama dengan sekarang: header (judul, waktu, tombol Perbarui 48 px) → Status → Cuaca & Gempa → Pengumuman → CiMart → Portal Aplikasi → footer.

Kartu berupa permukaan putih dengan garis 1px, tanpa bayangan. Lebar minimum 320 tanpa scroll horizontal (F11 NFR-2). Target sentuh ≥ 48 px.

### Desktop (halaman `/` di layar lebar)

Ada tiga keadaan, titik putusnya ditentukan oleh konten:
- **Di bawah ±600 px:** satu kolom (frame mobile).
- **±600 sampai ±900 px:** satu kolom lebar maks 640. Produk CiMart 3 per baris.
- **Di atas ±900 px:** dua kolom, lebar isi maks 1040. Kiri: Status, Cuaca & Gempa, Pengumuman. Kanan: Portal Aplikasi, CiMart.

Angka titik putus final dicek saat implementasi dengan menyempitkan viewport.

## 5. State (aturan tampilan)

| Keadaan | TV | Mobile |
|---|---|---|
| Status ok | Blok warna + ikon + kata; pesan; "Sinkronisasi HH.MM WIB" | Blok warna penuh lebar + pesan |
| Status stale | Blok tetap, meta berganti ke `staleNotice` | sama |
| Status tidak dikenal / tidak tersedia | Blok abu-abu, ikon ?, "Data tidak terkini" (F01, AC-F01-1); pesan "Status tidak dapat dipastikan". **Tidak pernah hijau** (F01) | sama |
| Modul stale | Label "per HH.MM" di pojok judul kartu (F12) | sama |
| Modul unavailable | Judul tetap; satu kalimat dari copy `unavailable`; tanpa angka | sama |
| Loading | Teks "Memuat…" di posisi isi, tanpa skeleton | sama |
| Awas | Layar Awas penuh yang sudah ada. Belum didesain ulang di v2 | Banner darurat yang sudah ada |

## 6. Copy yang perlu persetujuan

Teks baru atau berubah di mockup. Belum diubah di kode.

1. ~~Kata blok status saat tidak dikenal: "Tidak diketahui".~~ Tidak dipakai: spec F01 (tabel state, AC-F01-1) mewajibkan "Data tidak terkini", dan spec lebih tinggi dari desain. Pesan di sebelahnya tetap `status.unknown`.
2. Deskripsi Portal Aplikasi diganti agar tidak mengklaim hal yang belum pasti:
   - SIGAP sekarang: "…Pesisir BMKG". SIGAP adalah aplikasi desa, bukan milik BMKG.
   - Kata "terintegrasi" dibuang.
   - Usulan baru: "Kesiapsiagaan bencana", "Surat dari Kantor Desa", "Produk warga Cibenda".
   - `appsSubtitle` dihapus.
3. Penjelasan saat topik Gempa Terkini tidak tersedia: "Data gempa dari BMKG belum bisa diambil. Layar akan memperbarui sendiri."
4. Footer mobile: baris "Papan Informasi Publik" dihapus karena mengulang judul.

## 7. Penyesuaian spec yang perlu dicatat

- **F10 dan layout:** layout sekarang memakai **satu** panel berisi 5 topik yang berputar. Spec F10 menggambarkan beberapa card yang masing-masing berotasi, dan F07 menempatkan Profil Warga di kolom kanan.
  - Usulan: catat di spec bahwa Layanan Surat, Profil Warga, Cuaca, CiMart, dan Gempa Terkini berbagi satu panel.
  - Aturan ketukan 15 detik dan "tanpa animasi panjang" tetap berlaku.
  - Keputusan (langkah 3): slide setiap topik dijejer berurutan dalam satu siklus panel (Surat → Profil → Cuaca → CiMart → Gempa), dan panel memakai `ketukan mod n` dengan n = jumlah semua slide (F10 R-2, R-4). Contoh data normal: 13 slide; CiMart fase 1 dengan 8 produk dan 7 gempa: 20 slide (±5 menit).
- **Mobile (langkah 4):**
  - Produk CiMart tetap berupa jalur geser manual seperti di F09 R-11, bukan grid. Mockup menampilkan grid 2 kolom. Jalur ini menampilkan 2 kartu di HP, 3 kartu di 600–899, dan 2 kartu di kolom kanan desktop.
  - Ikon cuaca tetap ada (mockup tanpa ikon). Ikonnya sama dengan TV.
  - Label suhu mengikuti F04 R-4: "Maks 30°C" dan "Peluang hujan 20%".
  - Di bawah 360 px, judul turun ke 19 px dan suhu ke 23 px supaya tidak meluap.
- **Ticker:** teks bergerak terus lebih dari 5 detik tanpa tombol jeda (R-39). Ini pengecualian kiosk: TV tidak punya input. Mobile tidak memakai ticker.

## 8. Keputusan

Sudah diputuskan (7 Des 2026):
1. Font: **A, Atkinson Hyperlegible Next**.
2. Tema mobile/desktop: **ikut pengaturan HP** (`prefers-color-scheme`). Mobile gelap memakai token TV. Frame gelap ada di `compare-accent.html`.
3. Copy bagian 6: **disetujui**.
4. Logo: **ada**. Warnanya tidak dipakai sebagai token.
5. Layar Awas: garis besar sudah oke, dipoles di akhir.

6. Aksen: **opsi C dengan aturan peringatan** (bagian 8a).
7. Logo: lambang Kabupaten Pangandaran dari pemilik, disimpan di `assets/`:
   - `logo-kab-pangandaran.png`: potongan rapat, untuk header (TV 46px, mobile dan desktop 40px).
   - `logo-kab-pangandaran-ikon.png`: dengan margin, untuk favicon dan ikon aplikasi.
   - Saat implementasi, ikon aplikasi perlu latar penuh, karena sudut transparan diisi warna oleh OS.
   - Alt text: "Lambang Kabupaten Pangandaran".

### 8a. Aksen: toska atau oranye

Masalah utama: status Siaga berwarna oranye (`#ef8a52`).
- **Oranye terang** yang cukup kontras di layar gelap (`#f47b20`) hanya berjarak ΔE 4.0 dari Siaga. Mata tidak bisa membedakannya; batas aman dataviz ΔE 15.
- **Oranye tua** (`#a8481a`) cukup berbeda dan lolos kontras di tema terang (5.2:1), tapi terlalu redup di layar gelap TV.

| Opsi | Isi | Normal | Saat Siaga | Penilaian |
|---|---|---|---|---|
| A. Toska | Aksen toska di penanda topik, tautan, fokus | Tenang, tanpa identitas khusus | Tidak bentrok | Paling aman, paling netral |
| B. Oranye penuh | Oranye menggantikan toska di semua tempat | Hangat | Garis topik di TV, panah tautan, dan cincin fokus di mobile tampak seperti bagian dari peringatan | **Tidak disarankan** |
| C. Oranye di nama desa | Oranye hanya pada nama desa di header (TV `#f47b20`, terang `#a8481a`); penanda dan tautan memakai warna teks | Ada identitas, sedikit | Nama oranye menempel di atas blok Siaga oranye | Layak, dengan satu aturan |

**Dipilih: C, dengan aturan tambahan**. Saat status Waspada, Siaga, atau Awas, nama desa kembali ke warna teks biasa, sehingga selama ada peringatan oranye hanya berarti status. Implementasinya satu class di root layout berdasarkan level status.

## 9. Rencana implementasi

Satu tiket desain, dikerjakan bertahap agar setiap PR kecil:

1. `tokens.css`: token v2 (TV gelap, mobile ikut tema HP), font self-host. Token lama tetap ada sampai komponen pindah ke token v2. Cek: `pnpm check`, build, e2e.
2. TV: header, status, footer + QR.
3. TV: panel topik dan kartu kanan, termasuk semua state di bagian 5.
4. Mobile + desktop: tiga keadaan layout, tema ikut HP. Setelah ini token lama dihapus.
5. Copy (bagian 6) sesuai keputusan.

Setiap langkah: e2e lama tetap hijau, screenshot per skenario dibandingkan dengan frame di `foundations.html`.

## 10. Delivery Gate (mockup)

Mockup ini statis. Klik dicek lewat pemeriksaan kode, bukan dijalankan (R-35).

- **R-02:** PASS. Tidak ada em dash di teks UI mockup.
- **R-17 / R-36 / R-38:**
  - Hasil: PASS.
  - Angka berasal dari data contoh mock upstream, dan lembar menyatakannya di paragraf pembuka.
  - QR ditandai sebagai placeholder "QR".
  - "Data per Nov 2026" adalah contoh.
- **R-25:**
  - Hasil: PASS.
  - Semua pasangan teks di bagian 2 dihitung; minimum 4.9:1 (teks di blok Awas).
  - ink-3 tidak dipakai di bawah 5.1:1.
- **R-27:** PASS. Frame "tidak diketahui" menunjukkan status tidak dikenal, modul stale ("per 14.20"), dan modul unavailable. Aturan loading ada di bagian 5.
- **R-03:**
  - Hasil: PASS untuk frame 390. Tidak ada overflow.
  - 320 px belum dirender: dicek saat implementasi.
- **R-26 / R-39:**
  - Tombol "Perbarui" di mockup adalah `<button>` tanpa aksi. Di aplikasi aksinya sudah ada.
  - Link aplikasi di mockup menunjuk ke anchor halaman ini, sebagai pengganti URL dari env.
  - Tab topik TV bukan kontrol.
- **R-19:** PASS. Tidak ada animasi di mockup. Ticker dicatat sebagai pengecualian kiosk (bagian 7).
- **R-06:** PASS. Satu keluarga huruf dengan alasan tertulis; tanpa monospace, tanpa label kapital ber-tracking lebar.
- **R-01 / R-12 / R-13:** PASS. Tanpa gradien, bayangan, atau glow.
- **R-21 / R-34:** gelap untuk TV beralasan (ruang lobi, kontras blok status). Mobile ikut tema HP; kedua tema dirender di `compare-accent.html`, tanpa overflow.
- **R-29:** PASS. Netral + 1 aksen + warna status semantik + 2 seri data di satu grafik.
- **R-37:**
  - Hasil: PASS.
  - Arah dari brief pengguna (dark mode, layout sekarang, tidak ramai).
  - Bagian yang berasal dari agen ditandai di bagian 1.
