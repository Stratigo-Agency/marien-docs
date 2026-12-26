# Checklist Pasang Layar (untuk Teknisi)

Pakai daftar ini setiap kali memasang layar untuk klien. Isinya menyusun panduan lain dalam urutan yang benar, jadi tidak ada yang terlewat di lokasi. Centang tiap kotak sebelum pulang.

## Sebelum berangkat

- [ ] Akun klien masih punya slot layar kosong. Cek di **Pengaturan**, lalu **Paket & batas**. Kalau semua point terpakai, minta Marien menambah point.
- [ ] Kamu sudah tahu playernya: [web atau Android](web-or-android-player.md)? Smart TV pakai player web. Box, stick, dan panel Android pakai player Android.
- [ ] Laptop yang terhubung ke **Wi-Fi yang sama** dengan layar. Dibutuhkan untuk Device Owner dan WebView.

## Di layar

- [ ] **Pasang player.** Ikuti [Siapkan perangkat](setting-up-your-device.md). Layar harus menampilkan kode pairing.
- [ ] **Hubungkan** di Marien CMS, seperti di [Hubungkan layar](connecting-a-screen.md). Beri nama yang gampang dikenali klien, misalnya "Meja resepsionis".
- [ ] **Atur zona waktu** di halaman layar, tab **Pengaturan**. Zona waktu yang salah membuat jadwal nyala-mati berganti di jam yang salah.
- [ ] **Atur rotasi** kalau layarnya berdiri tegak. Lihat [Pengaturan layar](screen-settings.md#rotasi).
- [ ] **Aktifkan Device Owner** (khusus Android). Ini mencegah orang keluar dari aplikasi dan membuat layar bisa memperbarui dirinya sendiri. Ikuti [Device Owner lewat Wi-Fi](remote-device-owner-setup.md). Hapus dulu semua akun di perangkat, kalau tidak Android menolak.
- [ ] **Perbarui WebView** kalau layar akan menampilkan website, app cuaca, atau jam. Lihat [Perbarui WebView](updating-webview.md).
- [ ] **Cek panel diagnostics.** Tahan sudut kiri atas. Harus muncul `device owner (full kiosk)` dan versi player yang kamu harapkan.

## Uji coba

- [ ] Pasang playlist sederhana ke layar lewat [kampanye](creating-a-campaign.md). Lihat apakah tampil.
- [ ] Putar satu video penuh selama semenit, dengan suara kalau klien butuh suara.
- [ ] Buka **Tampilan langsung** di halaman layar. Kamu harus melihat apa yang tampil di layar.
- [ ] Cabut internet selama semenit. Layar harus tetap memutar konten.
- [ ] Matikan lalu nyalakan layar dengan tombol power. Setelah itu ketuk ikon Marien Player untuk menjalankannya lagi.

!!! warning "Player tidak jalan sendiri setelah listrik mati"
    Begitu listrik kembali, harus ada yang mengetuk ikon Marien Player. Ini disengaja, supaya layar yang kadang dipakai untuk keperluan lain tidak dipaksa kembali ke player. Beri tahu klien, dan tulis di catatan serah terima. Kalau layarnya khusus untuk signage, tanyakan ke Marien soal menjadikan player sebagai launcher.

## Layar khusus

**Panel signage Lango dan XBH** (misalnya model 6760V100) bisa memakai Marien Player, dengan dua hal yang perlu diketahui. Kecerahannya hanya mengikuti kontrol bawaan vendor, dan Marien Player sudah menyambung ke kontrol itu. Gambar dari **Tampilan langsung** di sebagian panel ini bisa menampilkan bercak hitam di tempat video diputar. Marien sudah menambalnya, jadi kabari kami kalau kamu masih melihatnya.

**TV dengan stick atau box HDMI** tidak punya lampu latar yang bisa diatur Android. Kecerahan diatur dengan remote TV-nya.

## Serah terima ke klien

- [ ] Tunjukkan cara [membuat playlist](creating-a-playlist.md) dan [kampanye](creating-a-campaign.md).
- [ ] Beri pemilik akun loginnya, dan [sub akun](adding-a-sub-account.md) untuk timnya.
- [ ] Beri tahu ke mana harus melihat kalau ada masalah: [Atasi masalah layar](fixing-a-screen.md).
- [ ] Tinggalkan catatan berisi nama layar, letaknya, dan siapa yang bisa dihubungi.
