# Tiyan Massage Semarang: arah desain

Dial: **ENERGY 1** (tenang), **RHYTHM 3** (tiap section berbeda komposisi), **MOTION 1-2** (hanya reveal pelan dan garis divider tergambar).

| Keputusan | Alasan satu baris |
|---|---|
| Krem `#F7F4EE` / `#FAF8F5` | Hangat seperti kertas buku menu spa, tidak menyilaukan seperti putih murni. |
| Olive `#2C3E35` + kayu `#5A4636` | Dua warna inti dari referensi brand (hijau daun, cokelat flyer lama). |
| Amber `#C88A4B` + tint `#E2A865` | Aksen tunggal: `#C88A4B` untuk garis dan ornamen (kontras di krem ~3:1), sedangkan `#E2A865` khusus sorotan teks tagline di atas olive gelap (`5.42:1`, lolos WCAG AA). |
| Tagline Hero & Footer (`Pijetan kenceng, ora njarem.`) | Eyebrow diubah ke sans-serif kecil agar serif display eksklusif milik tagline; punchline *"ora njarem."* memakai `amber-light` `#E2A865` + garis bawah amber `skip-ink` agar langsung menangkap mata, diikuti catatan arti bergaris kiri amber sebagai penanda terjemahan semboyan, lalu diulang dengan gaya serasi di Footer. |
| Cormorant Garamond + Plus Jakarta Sans | Serif berkarakter untuk suasana spa tradisional, sans humanis yang terbaca di layar HP untuk isi dan tombol. |
| Teratai line-art 1.4px | Satu motif identitas; stroke tetap tipis di semua ukuran (`vector-effect`). |
| Hero menyatu di latar olive `#2C3E35` | Permintaan klien agar foto dan tipografi menyatu tanpa bingkai kotak: masking gradasi horizontal di desktop dan vertikal di layar sempit menjaga kontras WCAG AA penuh di area teks sambil menampilkan suasana ruang terapi modern yang tenang dengan subjek khas Indonesia. Foto saat ini ilustrasi sementara resolusi tinggi siap diganti foto asli cabang. |
| Header adaptif (transparan di hero, frosted krem saat scroll) | Menyatu dengan hero gelap di awal layar lalu beralih mulus ke krem `#F7F4EE` begitu melewati hero; `backdrop-blur` tetap hanya pada satu elemen header (R-10). |
| Layanan: baris unggulan + buku menu interaktif | Pijat seluruh badan unggulan + dua halaman menu spa dengan lipatan tengah halus; setiap layanan (termasuk layanan tambahan) bisa diklik untuk langsung mengisi form pesan WhatsApp. |
| Galeri bingkai asimetris | 4 dokumentasi asli cabang (resepsionis & buku menu, 3 sertifikat pelatihan terapis, ruang terapi tertutup, minyak urut herbal) yang di-retouch ringan tanpa mengubah kondisi asli, disusun dalam plat arsip `01` sampai `04` dengan lightbox interaktif. |
| Keunggulan + Ulasan Google Maps | Judul sticky beserta panel ringkasan rating publik Google Maps asli (`5.0` dari `91` ulasan di 2 cabang) berdampingan daftar 4 keunggulan bergaris, diikuti strip marquee 1 baris bergaya kartu Google Review putih bersih (bintang emas `#B47612` berkontras `3.79:1`, avatar inisial warna brand `olive`/`wood`, emblem `G`), jeda saat hover/fokus, tombol kontrol Jeda/Putar (R-39), serta fallback scroll horizontal statis pada `prefers-reduced-motion: reduce` (override eksplisit R-19 sesuai R-37 atas permintaan pengguna). |
| Cara pesan di latar olive | Alur vertikal bernomor serif + slip pemesanan WhatsApp interaktif berbingkai ganda di atas motif Kawung tipis 4% (pasangan panel gelap kedua bersama Layanan), bukan 3 kartu langkah generik. |
| Cabang & Lokasi | Kartu bertingkat dua cabang asli Semarang (Grafika Barat & Jatingaleh) dengan tombol Salin alamat untuk kemudahan pesan ojek online. |
| FAQ (Tanya Jawab) di latar krem | Komposisi asimetris sticky + daftar akordeon native `<details>` bergaris tipis; seluruh pertanyaan spesifik keluhan nyata tamu (rasa pijat, minyak herbal, kondisi medis, privasi ruang, booking cabang), tanpa pertanyaan template. |
| Ulasan asli Google Maps | Terintegrasi langsung di section Keunggulan menggunakan data publik Google Maps asli (`5.0` dari `53` ulasan Grafika Barat + `38` ulasan Jatingaleh) disertai tautan cek langsung ke profil Google Maps cabang (R-17, R-18). |
| Harga dan durasi "menyusul" | R-17: tidak ada angka tanpa sumber. Harga per sesi diambil dari daftar asli Tiyan Massage; layanan tanpa tarif tetap diarahkan ke admin cabang. |
| Tanpa em dash, tanpa emoji | R-02 dan permintaan klien. |
| Radius: tombol 6px, bingkai kolase/galeri 20-24px, hero full-bleed tanpa bingkai | Radius bervariasi sesuai fungsi (R-11). |
| Shadow hanya di elemen melayang | Hanya pada dropdown header, tombol musik pojok kiri bawah, dan tombol serta panel WhatsApp pojok kanan bawah yang benar-benar melayang di atas konten (R-12). |
| Kontrol musik relaksasi pojok kiri bawah | Tombol bulat olive berbingkai sand (`>= 48x48px`) atas permintaan pengguna; `preload="none"` tanpa autoplay (R-40/WCAG 1.4.2), audio ambient tenang sementara di `public/audio/musik-relaksasi.wav` yang mudah diganti file final klien lewat `massageData.ts`. |
| Tombol melayang WhatsApp pojok kanan bawah | Hijau daun WhatsApp `#1B6B40` berteks ivory (`5.93:1`, WCAG AA) dengan bingkai sand (`8.66:1` di atas olive gelap) agar langsung dikenali tanpa mencolok neon; membuka panel pilih dua cabang (Grafika Barat & Jatingaleh) serta tautan ke form `#cara-pesan`, sejajar tinggi (`48px`) dengan tombol musik di kiri bawah, tanpa animasi pulse/glow berulang (R-13, R-19, R-25, R-29). |
| Glass hanya di header saat scroll | Satu elemen saja (`backdrop-blur`), patuh batas dosis R-10; glow tidak dipakai (R-13). |
