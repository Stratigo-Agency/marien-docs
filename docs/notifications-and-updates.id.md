# Notifikasi dan Pembaruan

Marien memberi tahu kamu kalau ada yang perlu diperhatikan, dan menjaga layarmu tetap mutakhir. Halaman ini menjelaskan keduanya.

## Lonceng notifikasi

Cari **lonceng** di Marien CMS. Titik di lonceng berarti ada yang baru.

Klik untuk melihat isi 30 hari terakhir:

- Kabar dari Marien, misalnya fitur baru.
- Layar yang perlu perhatian, seperti layar yang melaporkan error. Klik salah satunya untuk membuka tab **Error & log** layar itu.
- Versi player baru.

Klik **Tandai semua dibaca** untuk menghilangkan titiknya.

## Jaga player tetap mutakhir

Marien Player mendapat versi baru dari waktu ke waktu. Isinya perbaikan masalah dan fitur baru. Contohnya versi 1.6.2, yang membantu layar pulih saat video gagal diputar.

**Player web** memperbarui dirinya sendiri. Saat Marien merilis versi baru, halamannya memuat ulang sendiri dalam beberapa menit.

**Player Android** juga memperbarui dirinya sendiri, tapi hanya kalau layarnya sudah jadi [Device Owner](remote-device-owner-setup.md). Tanpa Device Owner, seseorang harus memasang versi baru langsung di layar. Unduh dari [Versi Player](player-releases.md).

### Biarkan layarmu diperbarui otomatis

1. Buka **Pengaturan**, lalu **Umum**.
2. Aktifkan **Perbarui layar otomatis**.
3. Pilih jamnya. Layarmu akan memasang versi baru pada jam itu, jadi pilih jam yang sepi, misalnya pagi-pagi sekali.

### Perbarui satu layar

Buka halaman layarnya. Kalau ada versi yang lebih baru, kamu melihat **Ada pembaruan yang menunggu**. Tekan tombol perbarui dan konfirmasi. Layar menampilkan kartu kecil selama mengunduh dan memasang, lalu menyalakan ulang player sendiri. Biasanya kurang dari semenit.

Kamu bisa mengikutinya di halaman layar:

**Menunggu layar check-in**, lalu **Mengunduh**, lalu **Memasang**, lalu **Diperbarui**.

## Kalau pembaruan macet

| Yang terlihat | Artinya | Yang perlu dilakukan |
|---|---|---|
| Menunggu lama sekali | Layar offline, atau online tapi tidak bisa memasang sendiri. | Cek internet layar. Kalau sudah online tapi masih menunggu, kemungkinan layarnya bukan Device Owner. Pasang pembaruannya manual, atau siapkan [Device Owner](remote-device-owner-setup.md). |
| Mengunduh, tapi pelan | Jaringannya lemah. Layar terus mencoba dan melanjutkan dari bagian yang terhenti. | Tunggu beberapa menit. Koneksi yang lebih baik membantu. |
| Memasang, dan layar tidak kembali | Layar mulai memasang dan belum check-in lagi. | Cabut daya layar selama sepuluh detik, lalu colok lagi. Ketuk ikon Marien Player. |
| Gagal | Halamannya menampilkan alasannya. | Tekan **Coba lagi sekarang**. Kalau gagal lagi, [kabari kami](fixing-a-screen.md#masih-macet-kabari-kami). |

!!! tip
    Pembaruan tidak mematikan konten. Sampai versi baru terpasang, layar tetap memutar seperti biasa.
