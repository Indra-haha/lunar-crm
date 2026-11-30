# Dukungan & Quality Control

## Apa yang Anda lihat

Halaman ini bernama “Quality Assurance (QA) & Customer Support Ticketing”. Jejaknya berbunyi “CRM › Tiket Keluhan & Kontrol Kualitas QA” dengan penanda “TOWS: W1 + T2 & W2 + T3”. Di kanan atas ada tulisan “Zero-Defect Guarantee • Pre-Packing Inspection”.

Halaman terbagi dua bagian besar.

### Bagian pemeriksaan fisik

Bagian “Verifikasi Akhir Sebelum Packing (Digital QC Checklist)” memiliki pilihan “Pilih Pesanan QC:” berisi kode pesanan, nama pelanggan, dan produk. Setelah dipilih, ringkasan pesanan menampilkan produk, varian, “Qty”, “Pemesan”, “Brief”, “Target Ekspedisi” dengan “Hari ini, 17:00 WIB”, serta penanda “Siap Masuk Packing”.

Empat pemeriksaan wajib tampil dengan penanda jumlah, misalnya “0/4 Terverifikasi”:

1. “1. Kesesuaian Desain & Varian Sisi Cetak” — tanda “Valid”.
2. “2. Kelengkapan Jumlah & Aksesoris Pendukung” — tanda “Lengkap”.
3. “3. Integritas Fisik & Hasil Cetak UV Epoxy” — tanda “Bebas Cacat”.
4. “4. Proteksi Peel-Off Film & Bubble Wrap” — tanda “Terpasang”.

Di bawahnya ada “Nama Pemeriksa (Inspector QC)” dan “Catatan Pemeriksaan” dengan contoh “Catatan kebersihan atau packing...”. Di sisi kanan ada “Dokumentasi Foto Bukti QC”, penanda “GRID MAT: 6.0 x 4.8 CM • PASS”, tombol “Zoom 100%”, “Foto diambil 14:22 WIB”, dan “Auto-lampirkan ke WhatsApp”.

Tombol yang tersedia: “Approve QC & Kirim WhatsApp” dan “Tolak QC (Rework)”.

### Bagian tiket keluhan

Bagian “Log Tiket Komplain & Pelayanan Pelanggan” memiliki tombol “Form Keluhan Publik”, “Form CSAT (/form-survei)”, “Salin Link Form”, dan “Buat Tiket Manual”. Kolom pencarian bertuliskan “Cari no tiket, pesanan, PIC, atau isu...”.

Pilihan kategori: “Semua Tiket (n)”, “Kategori A: Cacat Fisik (n)”, “Kategori B: Ekspedisi (n)”, dan “Kategori C: Teknis (n)”.

Tabel menampilkan kolom: No. Tiket, No. Pesanan, Pelanggan & Kontak, Kategori & Ringkasan Isu, PIC Studio, Status, Durasi CRT, dan “Ubah Status & WA”. Status yang tersedia adalah “Open”, “In Progress”, dan “Resolved ✅”.

## Langkah penggunaan

### Memeriksa dan menyetujui pesanan

1. Pilih pesanan pada “Pilih Pesanan QC:”.
2. Periksa ringkasan produk, varian, jumlah, pemesan, brief, dan target ekspedisi.
3. Centang empat poin pada “Daftar Uji Kualitas Fisik (4 Poin Verifikasi)” sesuai kondisi barang.
4. Isi “Nama Pemeriksa (Inspector QC)” dan “Catatan Pemeriksaan”.
5. Buka “Dokumentasi Foto Bukti QC” dan klik “Zoom 100%” bila ingin melihat lebih dekat.
6. Klik “Approve QC & Kirim WhatsApp” bila semua pemeriksaan lolos.
7. Bila tidak lolos, klik “Tolak QC (Rework)” dan konfirmasi pengembalian ke vendor.

### Membuka formulir publik

1. Klik “Form Keluhan Publik” untuk membuka formulir pengajuan keluhan pembeli di tab baru.
2. Klik “Form CSAT (/form-survei)” untuk membuka kuesioner kepuasan di tab baru.
3. Klik “Salin Link Form” untuk menyalin tautan formulir keluhan. Tulisan berubah menjadi “Link Tersalin!” selama beberapa detik.

### Mencari dan memperbarui tiket

1. Ketik nomor tiket, nomor pesanan, PIC, atau isu pada kolom pencarian.
2. Klik salah satu pilihan kategori untuk menyaring tiket.
3. Lihat kategori pada kolom “Kategori & Ringkasan Isu”, misalnya “Cacat Fisik / Salah Cetak”, “Keterlambatan Ekspedisi”, atau “Pertanyaan Teknis”.
4. Ubah status melalui daftar di kolom “Ubah Status & WA”: pilih “Open”, “In Progress”, atau “Resolved ✅”.
5. Klik tombol “WA” pada baris tiket untuk mengirim pembaruan bila tombol tersebut tersedia.

### Membuat tiket manual

1. Klik “Buat Tiket Manual”. Jendela “Terbitkan Tiket Keluhan Baru” tampil.
2. Pilih “Pilih Pesanan Terkait *” dari daftar pesanan.
3. Pilih “Kategori Isu *”: “Kategori A: Cacat Fisik / Salah Cetak”, “Kategori B: Keterlambatan Ekspedisi”, atau “Kategori C: Pertanyaan Teknis / Status”.
4. Isi “Ringkasan Keluhan / Detail Isu *”, misalnya “Deskripsikan komplain pembeli secara spesifik...”.
5. Isi “PIC Penanggung Jawab”.
6. Klik “Terbitkan Tiket”.

## Hasil yang Anda lihat

- Setiap centangan yang aktif menampilkan tanda “Valid”, “Lengkap”, “Bebas Cacat”, atau “Terpasang”, dan penghitung “n/4 Terverifikasi” bertambah.
- Setelah persetujuan, pesan “QC Approved! ... berhasil lolos uji fisik 100% ...” tampil dan pesanan berpindah ke tahap siap kirim di [Papan Pipeline Pesanan](03-alur-admin-pipeline.md).
- Jendela WhatsApp terbuka dengan pesan konfirmasi yang sudah menyebut nama pelanggan, kode pesanan, produk, dan nama pemeriksa.
- Penolakan QC mengembalikan pesanan ke tahap vendor untuk perbaikan dan menampilkan pesan konfirmasi.
- Status tiket berubah sesuai pilihan pada tabel, dan tautan formulir berhasil disalin saat tulisan “Link Tersalin!” muncul.

## Tips

- Isi catatan pemeriksa dengan hal kecil yang penting, seperti sisa plastik pelindung atau kondisi kartu backing.
- Gunakan filter “Semua Tiket (n)” untuk kembali melihat seluruh keluhan setelah menyaring kategori.
- Ulasan dengan nilai rendah dapat dibuka di [Survei & Ulasan](03-alur-admin-survei.md).
- Kembali ke [Tampilan Utama Admin](03-alur-admin-shell.md) untuk membuka halaman lain.
