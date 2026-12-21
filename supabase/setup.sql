-- ====== JURNAL HELA: tabel pendaftar ======
-- Jalankan sekali di Supabase > SQL Editor > New query > tempel semua > Run.

create table if not exists public.pendaftar (
  id           bigint generated always as identity primary key,
  nama         text check (nama is null or char_length(nama) <= 60),
  email        text not null check (char_length(email) <= 254 and email ~* '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'),
  jenis        text not null check (jenis in ('pdf', 'waitlist')),
  sumber       text not null default 'langsung' check (char_length(sumber) <= 40),
  setuju_email boolean not null default false,
  dibuat       timestamptz not null default now(),
  unique (email, jenis)
);

-- Kunci tabelnya: pengunjung website cuma boleh NAMBAH baris, nggak bisa baca, ubah, atau hapus.
alter table public.pendaftar enable row level security;

drop policy if exists "pengunjung boleh daftar" on public.pendaftar;
create policy "pengunjung boleh daftar"
  on public.pendaftar for insert
  to anon
  with check (jenis in ('pdf', 'waitlist'));

revoke all on public.pendaftar from anon, authenticated;
grant insert (nama, email, jenis, sumber, setuju_email) on public.pendaftar to anon;


-- ====== CEK ANGKA (jalankan kapan aja di SQL Editor) ======
-- Berapa yang daftar, per tombol dan per platform:
--
--   select jenis, sumber, count(*) as orang
--   from public.pendaftar
--   group by jenis, sumber
--   order by jenis, orang desc;
--
-- Daftar tunggu 30 hari terakhir (targetnya sekitar 100):
--
--   select count(*) from public.pendaftar
--   where jenis = 'waitlist' and dibuat > now() - interval '30 days';
--
-- Ambil email yang boleh dikirimin kabar:
--
--   select nama, email, jenis, dibuat from public.pendaftar
--   where setuju_email order by dibuat;
--
-- Hapus data orang yang minta dihapus:
--
--   delete from public.pendaftar where email = 'emailnya@contoh.com';
