# G Kost (Aplikasi Penghuni Android)

Pembungkus WebView Android Kotlin super ringan (~2-4 MB) untuk penghuni dan calon penghuni **Griya Kost Putri (G Kost)**.

## Fitur Utama (Campuran B + C)
- Membuka `https://griyakos.vercel.app/?app=tenant` dengan `User-Agent` `GKostTenantApp/1.0` dan header `X-GKos-Client: tenant-app`.
- Halaman awal bersih tanpa tombol Masuk / Admin.
- Menu bawah ke-4 selalu **Kamar saya** (verifikasi OTP cukup 1x per HP dengan sesi panjang).
- Jalur `/admin` diblokir total di level APK dan web.
- Mendukung unggah foto bukti transfer dari galeri/file, cetak/simpan kuitansi & invoice ke PDF (`PrintManager`), tautan WhatsApp (`wa.me`) & Google Maps, tarik untuk muat ulang (*swipe-to-refresh*), dan layar offline.

## Setup GitHub Actions & Laman Unduh
1. Buat repositori publik baru di GitHub dengan nama `gkos-app`.
2. Push folder ini ke branch `main`.
3. Aktifkan GitHub Pages di **Settings > Pages > Build and deployment > Source: GitHub Actions**.
4. (Opsional untuk rilis permanen) Tambahkan secret `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, dan `ANDROID_KEY_PASSWORD` di **Settings > Secrets and variables > Actions** (bila belum diisi, CI tetap membangun APK dengan debug signing).
