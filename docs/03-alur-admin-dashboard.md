# Dashboard & Ulasan

## Apa yang Anda lihat

Halaman ini bernama “Dashboard KPI Layanan & Ulasan CSAT”. Di atas halaman ada jejak “CRM › Dashboard KPI Layanan & Ulasan CSAT”, tautan “Form Survei Publik (/form-survei)”, dan penanda “Audit CSAT Purnajual Terverifikasi (P12)”.

Empat kartu angka tampil di baris pertama:

| Kartu | Isi yang tampil | Arah kartu |
| :--- | :--- | :--- |
| FRT | Angka menit, “On Track”, “Target: <15m” | [Leads / Calon Pelanggan](03-alur-admin-leads.md) |
| Customer Resolution (CRT) | Angka jam, “Optimal”, “Target: <4.0 Jam” | [Dukungan & Quality Control](03-alur-admin-support.md) |
| CSAT Satisfaction | Nilai “/ 5.0” dan selisih angka | Bagian kurasi ulasan di halaman ini |
| First Contact Resolution | Persentase, “Exceeds Target”, “Target: >85%” | [Papan Pipeline Pesanan](03-alur-admin-pipeline.md) |

Di bawah kartu ada dua grafik:

- **“Tren Mingguan FRT vs Batas SLA (Menit)”** dengan legenda “Realisasi FRT” dan “Batas SLA (15m)”. Di bawah grafik tertulis “Rata-rata mingguan: 8.5 Menit” dan “100% Sesuai SLA Layanan”.
- **“Distribusi Kategori Keluhan”** dengan tiga bagian: “Kategori A: Cacat Fisik / Salah Cetak”, “Kategori B: Keterlambatan Ekspedisi”, dan “Kategori C: Pertanyaan Teknis & Status”. Masing-masing menampilkan jumlah kasus dan catatan singkat, seperti “Zero Hassle (S1)”, “PIC Terjadwal”, atau “FCR Tinggi”.

Bagian “Pengaturan Jadwal Siaran Promo PO & Repeat Order (P12 Roadmap)” berisi pilihan jadwal, isi pesan, daftar target pelanggan pasif, dan pelacakan respons. Bagian “Kurasi Ulasan CSAT & Testimonial Showcase” berisi kartu ulasan beserta sakelar “Pin ke Materi Medsos”.

## Langkah penggunaan

### Membuka form survei

1. Klik tautan “Form Survei Publik (/form-survei)” di bagian atas.
2. Form kuesioner kepuasan pelanggan tampil di tab baru.

### Menjadwalkan siaran promo

1. Di bagian “Pengaturan Jadwal Siaran Promo PO & Repeat Order (P12 Roadmap)”, pilih salah satu jadwal: “Kirim Segera”, “Batch #13 Open”, atau “Pilih Tanggal”.
2. Jika memilih “Pilih Tanggal”, kolom tanggal tampil. Ada tombol cepat “Besok”, “+3 Hari”, “+1 Minggu”, dan “+2 Minggu (Batch Depan)”.
3. Ubah isi pada kolom “Template Teks Pesan Promosi WhatsApp”. Tulisan `{nama}` akan diganti dengan nama masing-masing pelanggan.
4. Klik “Daftar Target (n)” untuk melihat calon penerima.
5. Klik tombol jadwalkan promo di sampingnya untuk menjadwalkan dan menjalankan siaran. Tombol ini dapat dipakai Admin Utama. Bila Anda Staff, tombol tampil abu-abu bertanda terkunci dan banner “Mode Peninjauan Operasional” muncul.

### Meninjau pelanggan pasif dan mengirim promo

1. Klik “Daftar Target (n)” atau tombol “Kirim Promo PO ke Pelanggan Pasif (>60 hari)”.
2. Jendela “Siaran Promo Retargeting Pelanggan Pasif (>60 Hari)” tampil. Di dalamnya ada angka “Total Pelanggan Pasif”, “Opt-In Siap Dikirim”, dan “Perlindungan UU PDP”.
3. Periksa daftar “Daftar Target Pelanggan Pasif (>60 Hari)”. Setiap baris menampilkan nama, username, lama tidak aktif, batch terakhir, nomor tersensor, kota, serta tanda “Opt-in Aktif” atau “Opt-out (PDP Protected)”.
4. Ubah isi “Template Pesan WhatsApp Promosi” bila perlu. Ada pilihan cepat “Diskon 15% Batch #12” dan “Gratis Ongkir + Keychain”.
5. Untuk penerima yang berizin, tersedia tombol “Kirim Chat WA”. Yang tidak berizin menampilkan “Tidak Diizinkan”.
6. Centang “Sekaligus buka tab WhatsApp Web (n nomor aktif)” bila ingin membuka percakapan sekaligus.
7. Klik “Kirim Siaran ke Semua (n) & Buka Riwayat Log”, atau “Batal” jika belum siap.

### Menyematkan ulasan

1. Di bagian “Kurasi Ulasan CSAT & Testimonial Showcase”, pilih tab “Semua Ulasan (n)”, “Rating Bintang 5 (n)”, atau “Tersemat di Medsos (n)”.
2. Setiap kartu menampilkan nama pelanggan, username dan kota, kode pesanan, bintang, nama produk, isi ulasan, serta sakelar “Pin ke Materi Medsos”.
3. Admin Utama dapat menggeser sakelar itu. Keadaan sakelar berubah langsung di kartu ulasan.
4. Bila Anda Staff, sakelar tampil redup. Jika tetap dicoba, muncul pemberitahuan bahwa penyematan ulasan hanya untuk Admin Utama.
5. Jumlah ulasan yang tersemat tampil pada “Status Kurasi: n Ulasan Dipin Siap Tayang (TOWS S-O)”.

## Hasil yang Anda lihat

- Kartu angka, grafik FRT mingguan, dan grafik kategori keluhan tampil dengan angka yang tersedia.
- Penjadwalan promo yang dijalankan Admin Utama menampilkan pesan sukses; halaman riwayat log dapat dibuka melalui tautan “Buka Log Leads →”.
- Modal daftar target menampilkan jumlah penerima yang berizin dan yang tidak berizin sebelum tombol pengiriman dipakai.
- Ulasan yang disematkan berpindah ke tab “Tersemat di Medsos” dan jumlah di “Status Kurasi” bertambah.
- Kartu FRT membawa Anda ke halaman calon pelanggan, kartu CRT ke halaman tiket, dan kartu FCR ke papan pesanan.

## Tips

- Gunakan tab “Rating Bintang 5” untuk mencari calon testimoni dengan cepat.
- Nomor pada daftar target sudah tersensor; tombol “Kirim Chat WA” hanya tersedia untuk penerima dengan izin aktif.
- Untuk mengubah izin promosi pelanggan, buka [Database Pelanggan](03-alur-admin-pelanggan.md).
- Ulasan juga dikelola lebih rinci di [Survei & Ulasan](03-alur-admin-survei.md).
