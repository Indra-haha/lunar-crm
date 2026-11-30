# Papan Pipeline Pesanan

## Apa yang Anda lihat

Halaman ini bernama “Pipeline Pemesanan & Alur Produksi Pre-Order”. Jejaknya berbunyi “CRM › Pesanan & Pipeline” dengan penanda “TOWS: W-T (W1 + T2)”. Di kanan atas ada tulisan “Sinkronisasi otomatis aktif • Batch #12 Live”, tautan “Form Pemesanan (/pesan)”, tombol “Cetak Manifest”, dan tombol “Buat Pesanan Manual”.

Empat kartu ringkasan tampil:

- “Batch PO Aktif” — “Batch #12 Keychain & Print”, jumlah pesanan, dan total nominal. Kartu ini mereset semua filter bila diklik.
- “Dalam Pabrikasi” — jumlah pesanan yang sedang di vendor.
- “Perlu Perhatian (SLA)” — jumlah “Pesanan Overdue >3 Hari”. Kartu ini menyaring kartu yang terlambat bila diklik.
- “Siap Pick-Up Hari Ini” — jumlah “Pesanan Lolos QC” dan catatan “Siap dijemput J&T & SiCepat”.

Bilah filter berisi kolom “Filter kartu order berdasarkan nama, kode, atau produk...” dan pilihan “Filter Batch:” dengan “Semua Batch PO”, “Batch #12 Keychain & Print (Aktif)”, dan “Batch #11 Summer Merch”.

Papan terdiri dari lima kolom:

| Kolom | Penjelasan yang tampil |
| :--- | :--- |
| Order Masuk | Verifikasi DP & rekap format |
| Desain & Brief | Review cutline & mockup artwork |
| Produksi Vendor | Pabrikasi maklon massal & UV print |
| QA & Packing | Pemeriksaan fisik & QC packing |
| Siap Kirim / Selesai | Resi generated & paket pickup |

Kartu pesanan menampilkan kode pesanan, kanal, nama pelanggan, segmen, produk dan varian, jumlah pcs, nominal, lama tahap, serta tombol panah. Kartu yang terlambat menampilkan pita “Macet >3 Hari (SLA Terlampaui)” dan tombol “Follow-Up Vendor WA”.

## Langkah penggunaan

### Mencari dan menyaring kartu

1. Ketik nama, kode, atau produk pada kolom “Filter kartu order berdasarkan nama, kode, atau produk...”.
2. Pilih batch dari daftar “Filter Batch:”.
3. Klik kartu “Perlu Perhatian (SLA)” untuk menampilkan hanya yang terlambat; klik lagi untuk menampilkan semuanya.
4. Klik kartu “Batch PO Aktif” untuk mereset pencarian, batch, dan filter keterlambatan sekaligus.

### Membuka detail kartu

1. Klik kartu pesanan, bukan tombol panah di bawahnya.
2. Jendela “Detail Pesanan Merchandise” tampil dengan kode pesanan, “Pemesan”, “Batch PO”, “Produk & Varian”, jumlah, nominal, status bayar, dan “Catatan Brief” bila ada.
3. Gunakan tombol “Tutup” untuk kembali ke papan, atau “Buka Lembar QC” untuk membuka [Dukungan & Quality Control](03-alur-admin-support.md).

### Memindahkan tahap

1. Di bawah kartu, klik tombol “Lanjut” dengan panah kanan untuk memindahkan ke kolom berikutnya.
2. Klik tombol panah kiri untuk mengembalikan ke tahap sebelumnya.
3. Anda juga bisa membuka detail kartu lalu mengklik salah satu nama kolom pada “Pindahkan Tahap Alur Kerja:”.
4. Kartu tidak dipindahkan dengan cara digeser; gunakan tombol panah atau pilihan pada jendela detail.

### Membuat pesanan manual

1. Klik “Buat Pesanan Manual”. Jendela “Buat Pesanan Pre-Order Manual” tampil dan pesanan akan masuk ke tahap “Order Masuk”.
2. Pilih “Pilih Pelanggan Terdaftar *” dari daftar ID dan nama pelanggan.
3. Isi “Nama Produk Merchandise *”, “Varian & Finishing”, “Jumlah (Qty) *”, dan “Total Nominal (IDR) *”.
4. Pilih “Status Bayar”: “Lunas”, “DP 50%”, atau “Menunggu DP”.
5. Tulis “Catatan Brief & Aksesoris”, misalnya “Clasp star gold, kartu backing foil holo”.
6. Klik “Terbitkan Pesanan”.

### Mencetak manifest

1. Klik “Cetak Manifest” di kanan atas.
2. Jendela cetak dari peramban tampil; pilih simpan sebagai PDF atau cetak sesuai kebutuhan.

## Hasil yang Anda lihat

- Kartu berpindah ke kolom berikutnya atau sebelumnya setelah tombol panah dipakai.
- Kartu yang terlambat tetap menampilkan pita bahaya sampai statusnya berubah.
- Tombol “Follow-Up Vendor WA” membuka percakapan WhatsApp dengan pesan tertaut pada kode pesanan tersebut.
- Pesanan manual baru tampil di kolom “Order Masuk” dengan nama pelanggan, produk, varian, jumlah, nominal, dan status bayar yang diisi.
- Filter yang aktif ditampilkan pada kartu terkait, misalnya “• [Filter Aktif]” pada “Perlu Perhatian (SLA)”.

## Tips

- Periksa “Hari ke-n” pada kartu untuk melihat sudah berapa lama pesanan berada di suatu tahap.
- Gunakan filter batch sebelum mencetak manifest agar isi cetakan sesuai dengan batch yang sedang diproses.
- Data pelanggan dapat dibuka lebih lengkap di [Database Pelanggan](03-alur-admin-pelanggan.md).
- Kembali ke [Tampilan Utama Admin](03-alur-admin-shell.md) untuk memilih halaman lain.
