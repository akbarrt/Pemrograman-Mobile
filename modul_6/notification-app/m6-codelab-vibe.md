# Refleksi Vibe Coding — Modul 6

## 1. Strategi

Saya membaca instruksi modul dan menggunakan source code yang tersedia sebagai dasar. Saya meminta bantuan AI untuk memahami API dan melengkapi bagian yang dibutuhkan, lalu menghubungkan fungsi notifikasi ke layar agar bisa dicoba dari aplikasi.

## 2. Prompt

Inti prompt yang saya gunakan:

> Bantu lengkapi codelab notifikasi sesuai instruksi Modul 6. Gunakan source code yang ada, jangan menambah fitur di luar kebutuhan, dan jelaskan bagian yang perlu saya pahami.

## 3. Evaluasi

Saya mencocokkan implementasi dengan alur modul dan tipe API Expo yang terpasang. Saya menjalankan `npx tsc --noEmit` dan `npx expo export --platform web`; keduanya berhasil. Saya juga memeriksa layar lokal dan push di browser. Pengiriman notifikasi pada perangkat fisik belum diuji. Codelab 1 saat ini menjadwalkan notifikasi harian pukul 19.44.

## 4. Debugging

- Tipe `DAILY` pada versi Expo yang terpasang tidak menerima properti `repeats`. Saya menghapus properti tersebut karena trigger `DAILY` sudah dijadwalkan setiap hari.
- Trigger `DAILY` mengikuti jam dan menit yang ditentukan. Jika alarm pukul 19.44 dijadwalkan setelah waktu itu lewat, alarm berikutnya jatuh pada pukul 19.44 keesokan hari. Android juga dapat sedikit menunda pengiriman karena optimasi sistem.
- Saya menemukan label tombol Codelab 1 masih menyebut pukul 12.00, sedangkan kode menjadwalkan pukul 19.44.
- Web menampilkan error karena `getLastNotificationResponseAsync()` hanya tersedia di native. Saya menambahkan pemeriksaan `Platform.OS` sebelum handler dan listener notifikasi dijalankan.
- Bundling web awalnya memerlukan `react-native-web` dan `react-dom`; keduanya dipasang menggunakan `npx expo install`.
- Expo Router menganggap file helper Code 1 dan 2 di folder `app/` sebagai rute. Saya memindahkannya ke folder `lib/` dan memanggilnya dari layar Notifikasi Lokal.

## 5. Pemahaman

Saat aplikasi dibuka dari cold start, `getLastNotificationResponseAsync()` memeriksa respons notifikasi yang membuka aplikasi. Saat pengguna mengetuk notifikasi ketika aplikasi berjalan, `addNotificationResponseReceivedListener` menerima responsnya. Keduanya meneruskan payload ke `routeToMissionScreen`, yang membaca `data.screen` dan membuka layar tujuan. Jika tujuan tidak tersedia atau bukan string, aplikasi diarahkan ke beranda (`/`).
