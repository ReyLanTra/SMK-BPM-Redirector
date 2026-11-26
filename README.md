# Pengalihan Website Pemilihan OSIS 2026/2027

Halaman pengalihan resmi untuk domain `smkbpm.web.id` menuju website pemilihan Ketua dan Wakil Ketua OSIS SMK Bhakti Praja Margasari periode 2026/2027.

## Konfigurasi Environment Variable

Salin `.env.example` menjadi `.env` (atau atur di Environment Variables Vercel):

```env
TARGET_URL="https://osisbpm.web.id"
REDIRECT_DURATION_MS="5000"
```

- `TARGET_URL`: alamat dasar website tujuan tanpa garis miring di akhir (mendukung juga `NEXT_PUBLIC_TARGET_URL`).
- `REDIRECT_DURATION_MS`: durasi hitung mundur pengalihan dalam milidetik, bawaan `5000` untuk 5 detik (mendukung juga `NEXT_PUBLIC_REDIRECT_DURATION_MS`).

Logika pembacaan dan validasi bawaan berada di `lib/config.ts`.

## Menjalankan Secara Lokal

```bash
npm run dev
```

## Build Produksi

```bash
npm run build
```
