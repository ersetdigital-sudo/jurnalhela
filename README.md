# Landing page Jurnal Hela (Next.js)

Halaman depan buat link bio: form email untuk PDF gratis dan daftar tunggu versi aplikasi.
Tiap email masuk ke Supabase, ditandai `pdf` atau `waitlist` plus asal platformnya, jadi minatnya bisa diukur.

## Jalanin di laptop

```bash
npm install
cp .env.example .env.local   # isi kalau Supabase udah siap, boleh kosong dulu
npm run dev                  # buka http://localhost:3000
```

Selama `.env.local` kosong, form jalan di **mode pratinjau**: bisa dicoba, tapi email nggak disimpan.

## Supabase (database email)

1. supabase.com > New project (region Singapore).
2. SQL Editor > New query > tempel isi `supabase/setup.sql` > Run.
3. Project Settings > Data API: salin Project URL ke `NEXT_PUBLIC_SUPABASE_URL`.
4. Project Settings > API Keys: salin **anon public** / **publishable** key ke `NEXT_PUBLIC_SUPABASE_KEY`.
   Jangan pakai service_role / secret key.

Pengunjung cuma bisa nambah baris (RLS), nggak bisa baca data. Query buat ngecek angka ada di bawah `setup.sql`.

## Link di bio

Tambahin `?src=` biar ketahuan asalnya: `https://ALAMATMU/?src=tiktok`, `?src=ig`, `?src=yt`.

## Online-in

- **Vercel:** push ke GitHub > vercel.com > Add New Project > import repo > isi 3 env var di atas > Deploy.
- **Netlify / hosting statis:** `npm run export`, terus upload folder `out/`.
- Domain `.my.id`: tambahin di Settings > Domains (Vercel/Netlify), terus pasang catatan DNS yang dikasih di panel tempat beli domain.

## Struktur

- `app/page.tsx` semua teks dan bagian halaman
- `app/privasi/page.tsx` halaman privasi
- `components/FormEmail.tsx` form email (dipakai di hero dan bagian versi aplikasi)
- `components/PilihWarna.tsx` coba pilih warna perasaan
- `components/MockupHP.tsx` gambaran layar versi aplikasi
- `lib/daftar.ts` simpan email ke Supabase, baca `?src=`
- `public/` logo, contoh halaman PDF, `Jurnal-Hela.pdf`

Font Montserrat (lisensi OFL, ada di `app/fonts/`).

Panduan lengkap buat agent coding (Claude Code dll.) ada di `AGENTS.md`.
