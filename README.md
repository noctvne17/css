# MangaVerse

Project starter yang siap diunggah ke GitHub.

## Struktur
- `index.html` frontend
- `css/` styling
- `js/` JavaScript dan konfigurasi publik
- `assets/` gambar/icon
- `supabase/schema.sql` struktur database
- `.gitignore` mencegah rahasia ikut ter-upload

## Setup database
1. Buat project Supabase.
2. Buka SQL Editor.
3. Jalankan `supabase/schema.sql`.
4. Masukkan Supabase URL dan anon key ke `js/config.js`.
5. Jangan pernah memasukkan service_role key atau secret ke frontend/GitHub.

## Google Login
Konfigurasikan Google OAuth di provider/auth Supabase dan daftarkan URL redirect website kamu.

## Deploy
Upload repository ke GitHub lalu gunakan GitHub Pages atau hosting statis lain untuk frontend.
