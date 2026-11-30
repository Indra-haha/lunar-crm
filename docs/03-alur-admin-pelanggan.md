# Database Pelanggan

## Apa yang Anda lihat

Halaman ini bernama “Database Pelanggan (Single Customer View)”. Di atasnya ada jejak “CRM › Database Pelanggan”, penanda “UU PDP No. 27/2022 Patuh (100% Masked)”, dan penanda “Omni-Channel Live Sync”.

Empat kartu kecil tampil: “Total Pelanggan”, “VIP Loyal”, “Batch #12 Aktif”, dan “PDP Masking” dengan angka 100%. Kartu “Total Pelanggan” dan “VIP Loyal” dapat diklik untuk mereset atau mengaktifkan filter.

Bilah pencarian bertuliskan “Cari nama, ID, username medsos, kota, atau nomor...”. Di sampingnya ada dua pilihan:

- Kanal: “Semua Kanal (Omni)”, “Instagram DM”, “WhatsApp Direct”, “Web Pre-Order Form”, “TikTok Shop / Inquiry”.
- Segmen: “Semua Segmen”, “VIP Loyal”, “Regular Customer”, “Pasif / Dormant”.

Tombol “Export CSV” tersedia untuk Admin Utama. Bila Anda Staff, tombol tampil redup dengan penanda “Admin Only”. Tombol “Tambah Pelanggan Baru” tetap tampil.

Tabel “Direktori Pelanggan” menampilkan penanda “Data Masked Otomatis (UU No.27/2022)” dan kolom: ID, Nama Lengkap, Username Medsos, No. WhatsApp (PDP), Kanal Asal, Total Order, Terakhir Belanja, Segmen, dan Aksi. Di sebelah kanan, panel “Single Customer View” tampil setelah satu baris dipilih.

## Langkah penggunaan

### Mencari dan menyaring pelanggan

1. Ketik nama, ID pelanggan, username, kota, atau nomor pada kolom pencarian.
2. Pilih kanal asal dari daftar yang tersedia.
3. Pilih segmen, misalnya “VIP Loyal” atau “Pasif / Dormant”.
4. Klik kartu “Total Pelanggan” untuk menampilkan kembali semua pelanggan.
5. Periksa penanda “n dari n Ditampilkan” di atas tabel untuk jumlah hasil.

### Membuka detail pelanggan

1. Klik salah satu baris pada tabel.
2. Panel “Single Customer View” tampil di sebelah kanan dan menampilkan nama, username, kanal, nomor tersensor, serta tombol “Chat WA”.
3. Lihat ringkasan “Total Belanja”, “Nilai AOV”, dan “Retensi PO”.
4. Periksa “Pesanan Terkait (n)” untuk riwayat pesanan, dan “Riwayat Tiket Layanan & QA (n)” untuk riwayat komplain.
5. Gunakan “Edit Profil” untuk mengubah data, “Refresh Profil” untuk memuat ulang tampilan, atau “Tutup Panel” untuk menutup panel.
6. Tombol hapus tersedia untuk Admin Utama; bila Anda Staff, tombol itu tidak dapat dipakai.

### Menambah atau mengubah pelanggan

1. Klik “Tambah Pelanggan Baru”. Jendela dengan judul sama tampil dan memberi ID unik serta nomor tersensor otomatis.
2. Isi “Nama Lengkap *”, “Username Medsos *”, dan “No. WhatsApp (PDP) *”.
3. Pilih “Kanal Asal”: “Instagram DM”, “WhatsApp”, “Web Form”, atau “TikTok Shop”.
4. Pilih “Segmen”: “Regular Customer”, “VIP Loyal”, atau “Pasif / Dormant”.
5. Isi “Kota Domisili”, misalnya “Jakarta / Surabaya / Bandung”.
6. Centang “Pelanggan menyetujui penerimaan promo pre-order (Opt-in UU PDP)” bila pelanggan bersedia menerima promo.
7. Klik “Simpan Pelanggan”. Untuk mengubah data, buka “Edit Profil” dan isi kolom yang sama, lalu simpan.

### Mengubah izin promosi

1. Buka detail pelanggan.
2. Di bagian “Kepatuhan Privasi (UU PDP)”, lihat penanda “Opt-In Valid”.
3. Geser sakelar “Terima Promo PO WhatsApp”. Keterangan di bawahnya adalah “Katalog pre-order berkala & voucher VIP”.
4. Penanda izin berubah mengikuti sakelar tersebut.

### Membuat pesanan dari detail pelanggan

1. Buka detail pelanggan, lalu klik “Pesanan Batch #12”.
2. Jendela “+ Pesanan Pre-Order Batch #12” tampil dengan nama dan ID pelanggan di bagian atas.
3. Isi “Nama Produk Merchandise *”, “Varian / Spesifikasi”, “Jumlah (Qty) *”, “Total Nilai (IDR) *”, dan “Catatan Brief & Aksesoris”.
4. Klik “Terbitkan Pesanan”. Pesanan baru tampil pada “Pesanan Terkait”.

### Mengirim pesan WhatsApp dan membuka template

1. Di detail pelanggan, klik “Chat WA” untuk membuka percakapan WhatsApp dengan sapaan yang sudah terisi.
2. Klik “Kirim Template WA” untuk membuka [Leads / Calon Pelanggan](03-alur-admin-leads.md) dan memilih balasan siap pakai.
3. Gunakan tombol “Export CSV” bila Anda Admin Utama dan ingin mengunduh daftar pelanggan yang sedang tampil.

## Hasil yang Anda lihat

- Tabel hanya menampilkan pelanggan yang cocok dengan pencarian dan filter yang dipilih.
- Panel detail menampilkan satu pelanggan lengkap dengan ringkasan belanja, pesanan, tiket, dan pengaturan izin promo.
- Nomor WhatsApp selalu tampil tersensor pada tabel dan panel; tombol “Chat WA” tetap membuka percakapan.
- Pesanan yang diterbitkan dari panel langsung masuk ke daftar “Pesanan Terkait”.
- Jika tidak ada hasil, tabel menampilkan “Tidak ada pelanggan yang cocok dengan pencarian atau filter.”

## Tips

- Gunakan filter “VIP Loyal” untuk mencari pelanggan dengan nilai belanja tinggi.
- Pastikan izin “Terima Promo PO WhatsApp” aktif sebelum mengirim promo dari [Dashboard & Ulasan](03-alur-admin-dashboard.md).
- Pesanan yang dibuat di sini akan tampil juga di [Papan Pipeline Pesanan](03-alur-admin-pipeline.md).
- Kembali ke [Tampilan Utama Admin](03-alur-admin-shell.md) untuk membuka halaman lain.
