# Undangan Wayang - panduan singkat
1. Buat repo GitHub BARU bernama weddingrenno-hellen, upload semua isi folder ini. Settings > Pages > Deploy from branch > main.
2. Isi aset: foto ke assets/photos (hero, groom, bride, story, 1-6.jpg), musik ke assets/music/music.mp3. Kompres foto (maks ~300 KB) agar cepat.
3. Buat Google Sheet baru > Extensions > Apps Script > tempel Code.gs > Deploy > Web app (Me / Anyone). Salin URL /exec.
4. Edit config.js: ganti semua XXX dan isi rsvpEndpoint.
5. Nama tamu otomatis: tambahkan ?to=Nama+Tamu di link undangan.

## Daftar tamu + link + kirim WA (di Google Sheet)
1. Tempel Code.gs terbaru di Apps Script, simpan, pilih fungsi setupTamu, klik Jalankan (setujui izin jika diminta). Tidak perlu deploy ulang.
2. Di sheet "Pengaturan", ganti NAMA-REPO pada alamat website dengan alamat situs yang sebenarnya. Isi pesan bisa diubah di situ juga.
3. Di sheet "Tamu", ketik nama di kolom A (nomor HP di kolom B, boleh kosong). Link muncul di kolom C, klik "Kirim WA" di kolom D.
