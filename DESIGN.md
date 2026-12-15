# Tiyan Massage Semarang: arah desain

Dial: **ENERGY 1** (tenang), **RHYTHM 3** (tiap section berbeda komposisi), **MOTION 1-2** (hanya reveal pelan dan garis divider tergambar).

| Keputusan | Alasan satu baris |
|---|---|
| Krem `#F7F4EE` / `#FAF8F5` | Hangat seperti kertas buku menu spa, tidak menyilaukan seperti putih murni. |
| Olive `#2C3E35` + kayu `#5A4636` | Dua warna inti dari referensi brand (hijau daun, cokelat flyer lama). |
| Amber `#C88A4B` | Aksen tunggal, hanya garis dan ornamen karena kontras teks di krem hanya ~3:1. |
| Cormorant Garamond + Plus Jakarta Sans | Serif berkarakter untuk suasana spa tradisional, sans humanis yang terbaca di layar HP untuk isi dan tombol. |
| Teratai line-art 1.4px | Satu motif identitas; stroke tetap tipis di semua ukuran (`vector-effect`). |
| Hero menyatu di latar olive `#2C3E35` | Permintaan klien agar foto dan tipografi menyatu tanpa bingkai kotak: masking gradasi horizontal di desktop dan vertikal di layar sempit menjaga kontras WCAG AA penuh di area teks sambil menampilkan suasana ruang terapi modern yang tenang dengan subjek khas Indonesia. Foto saat ini ilustrasi sementara resolusi tinggi siap diganti foto asli cabang. |
| Header adaptif (transparan di hero, frosted krem saat scroll) | Menyatu dengan hero gelap di awal layar lalu beralih mulus ke krem `#F7F4EE` begitu melewati hero; `backdrop-blur` tetap hanya pada satu elemen header (R-10). |
| Layanan: baris unggulan + buku menu interaktif | Pijat seluruh badan unggulan + dua halaman menu spa dengan lipatan tengah halus; setiap layanan (termasuk layanan tambahan) bisa diklik untuk langsung mengisi form pesan WhatsApp. |
| Galeri bingkai asimetris | 4 dokumentasi asli cabang (resepsionis & buku menu, 3 sertifikat pelatihan terapis, ruang terapi tertutup, minyak urut herbal) yang di-retouch ringan tanpa mengubah kondisi asli, disusun dalam plat arsip `01` sampai `04` dengan lightbox interaktif. |
| Keunggulan: judul sticky + daftar bergaris | Ritme berbeda dari section layanan; ikon garis tipis dalam cincin kertas + penomoran serif halus. |
| Cara pesan di latar olive | Alur vertikal bernomor serif + slip pemesanan WhatsApp interaktif berbingkai ganda di atas motif Kawung tipis 4% (pasangan panel gelap kedua bersama Layanan), bukan 3 kartu langkah generik. |
| Cabang & Lokasi | Kartu bertingkat dua cabang asli Semarang (Grafika Barat & Jatingaleh) dengan tombol Salin alamat untuk kemudahan pesan ojek online. |
| FAQ (Tanya Jawab) di latar krem | Komposisi asimetris sticky + daftar akordeon native `<details>` bergaris tipis; seluruh pertanyaan spesifik keluhan nyata tamu (rasa pijat, minyak herbal, kondisi medis, privasi ruang, booking cabang), tanpa pertanyaan template. |
| Testimoni kosong berlabel `[DATA ASLI]` | R-18: tidak ada ulasan fiktif. |
| Harga dan durasi "menyusul" | R-17: tidak ada angka tanpa sumber. Harga per sesi diambil dari daftar asli Tiyan Massage; layanan tanpa tarif tetap diarahkan ke admin cabang. |
| Tanpa em dash, tanpa emoji | R-02 dan permintaan klien. |
| Radius: tombol 6px, bingkai kolase/galeri 20-24px, hero full-bleed tanpa bingkai | Radius bervariasi sesuai fungsi (R-11). |
| Shadow hanya di dropdown | Satu-satunya elemen yang benar-benar melayang di atas konten (R-12). |
| Glass hanya di header saat scroll | Satu elemen saja (`backdrop-blur`), patuh batas dosis R-10; glow tidak dipakai (R-13). |
