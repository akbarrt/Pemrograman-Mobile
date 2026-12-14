# Modul 6 — Codelab Notifikasi

Catatan singkat pengerjaan Codelab 1–3 dan cara mengakses fiturnya di aplikasi.

## Perubahan dari Catatan Sebelumnya

- Menambahkan ringkasan konfigurasi Firebase Cloud Messaging (FCM) Android yang sudah dirujuk oleh konfigurasi proyek.
- Menambahkan langkah membuat development build Android memakai profil `development` dari EAS.
- Menjelaskan bahwa file konfigurasi FCM lokal dan kredensial pengirim FCM adalah dua hal berbeda; status kredensial di EAS perlu diperiksa di dashboard/CLI.

## Codelab 1 — Notifikasi Harian

Fungsi di [`lib/code1.ts`](./lib/code1.ts) menjadwalkan notifikasi harian pukul 19.44 menggunakan trigger `DAILY`. Trigger ini berulang setiap hari dan tidak memerlukan properti `repeats`. Jika dijadwalkan setelah pukul 19.44, notifikasi berikutnya dijadwalkan untuk pukul 19.44 keesokan hari. Di Android, waktu pengiriman juga dapat sedikit terlambat karena optimasi sistem.

## Codelab 2 — Membatalkan Pengingat

Fungsi di [`lib/code2.ts`](./lib/code2.ts) menyimpan ID dari `scheduleNotificationAsync()`. Fungsi `completeMissionAndCancelAlert()` menggunakan `cancelScheduledNotificationAsync(activeReminderId)` agar hanya pengingat tersebut yang dibatalkan.

## Codelab 3 — Routing Respons Notifikasi

Di [`app/_layout.tsx`](./app/_layout.tsx), `routeToMissionScreen` membaca `data.screen` dan membuka layar tujuan. Fungsi ini digunakan untuk respons cold start dan saat notifikasi diketuk. Jika `data.screen` bukan string, pengguna diarahkan ke beranda (`/`). Listener foreground mencatat notifikasi yang masuk.

## Rubrik Penilaian Modul dan Progres

Bobot berikut mengikuti bagian **Kriteria Penilaian** di halaman 27 modul. Status progres hanya menunjukkan hal yang tampak pada kode dan catatan saat ini; ini bukan nilai resmi.

| Kriteria | Bobot | Progres |
|---|---:|---|
| Codelab 1–3 | 30% | Kode notifikasi harian, pengingat yang dapat dibatalkan, dan routing respons sudah tersedia. Pengujian native belum dikonfirmasi. |
| **Tugas Minggu Demo** | **70%** | |
| └ Pemberitahuan Lokal & Terjadwal | 5% | Implementasi Codelab 1–2 tersedia dan terhubung ke layar Notifikasi Lokal; uji perangkat belum dikonfirmasi. |
| └ Pendaftaran Token Push | 5% | Layar dan helper pendaftaran token tersedia; token pada perangkat fisik belum dikonfirmasi. |
| └ Pengujian Pemberitahuan Push Jarak Jauh | 10% | Belum terverifikasi berhasil menerima push. Kredensial FCM V1 di EAS juga perlu diperiksa. |
| └ Penerima Pemberitahuan & Perutean Dalam Aplikasi | 15% | Handler cold start dan ketukan notifikasi tersedia di root layout; uji pada perangkat belum dikonfirmasi. |
| └ Jawab Pertanyaan | 15% | Dinilai saat demonstrasi/ditanya asisten lab; belum tercatat selesai. |
| └ Menyelesaikan Tantangan (kode langsung) | 20% | Dinilai saat demonstrasi dengan memodifikasi kode langsung; belum tercatat selesai. |
| **Total** | **100%** | Nilai akhir ditentukan melalui penilaian asisten lab. |

## Mengakses Fitur

- Dari beranda, buka **Notifikasi Lokal** di [`app/local.tsx`](./app/local.tsx).
  - Tombol **Jadwalkan alarm pukul 12.00** menjalankan Codelab 1, tetapi kode saat ini menjadwalkan alarm pukul 19.44.
  - **Mulai misi** menjadwalkan pengingat Codelab 2 selama 30 menit.
  - **Selesaikan misi dan batalkan pengingat** membatalkan pengingat yang tersimpan.
- Buka **Notifikasi Push** di [`app/push.tsx`](./app/push.tsx), lalu tekan **Daftar dan ambil Expo Push Token**. Gunakan **Salin Token** untuk menyalin token.

## Konfigurasi Firebase untuk Push Android

Konfigurasi aplikasi saat ini memakai package Android `com.notificationapp`, file `google-services.json` di folder utama proyek, dan plugin `expo-notifications`. `app.json` sudah menunjuk ke file tersebut melalui `android.googleServicesFile`. Helper registrasi push mengambil EAS `projectId` dari konfigurasi aplikasi saat meminta Expo Push Token.

Jika menyiapkan Firebase dari awal:

1. Di Firebase Console, buat atau pilih project, lalu tambahkan aplikasi Android dengan package `com.notificationapp`.
2. Unduh `google-services.json` untuk aplikasi itu dan simpan di folder utama `notification-app`, sejajar dengan `app.json`.
3. Pastikan `android.googleServicesFile` di `app.json` menunjuk ke `./google-services.json`.
4. Untuk mengirim push Android lewat Expo Push Service, buat kredensial service account FCM V1 di Firebase Console, lalu tambahkan/upload ke kredensial Android project di Expo/EAS. File ini berbeda dari `google-services.json`.

`google-services.json` berisi konfigurasi client Firebase. Sebaliknya, service-account JSON berisi private key: jangan masukkan ke aplikasi, jangan commit atau bagikan. `.gitignore` proyek sudah mengabaikan `service-account.json`. Konfigurasi lokal hanya menunjukkan file FCM client dirujuk; kredensial FCM V1 yang tersimpan di EAS tidak dapat dipastikan dari source code dan perlu dicek di Expo dashboard atau EAS CLI.

## Development Build Android

Profil `development` di [`eas.json`](./eas.json) sudah mengaktifkan `developmentClient` dan distribusi internal. Paket `expo-dev-client` juga sudah menjadi dependency, sehingga aplikasi dapat dijalankan sebagai development build, bukan Expo Go.

Dari terminal di folder proyek:

```bash
npx eas-cli@latest login
npx eas-cli@latest build --platform android --profile development
```

Setelah build selesai, buka tautan hasil build dari EAS pada perangkat Android untuk memasang aplikasi. Jalankan development server:

```bash
npx expo start --dev-client
```

Buka aplikasi development build yang sudah terpasang dan hubungkan ke development server. Jika `app.json`, konfigurasi Firebase, atau dependency native berubah, buat development build baru agar perubahan native masuk ke aplikasi.

## Catatan Pengujian

Layar dapat dibuka melalui web, tetapi notifikasi lokal dan registrasi push perlu diuji di aplikasi Android atau iOS. Untuk menguji notifikasi harian, jadwalkan sebelum pukul 19.44 atau tunggu jadwal hari berikutnya. Untuk menguji push, pasang development build, berikan izin, ambil Expo Push Token, lalu gunakan Expo push notifications tool untuk mengirim notifikasi percobaan. Pengujian push Android juga memerlukan kredensial FCM V1 yang valid di EAS.
