import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privasi",
  description: "Data apa yang disimpan Jurnal Hela, dipakai buat apa, dan cara minta datamu dihapus.",
  alternates: { canonical: "/privasi" },
};

const KONTAK = process.env.NEXT_PUBLIC_KONTAK_EMAIL || "";

const BAGIAN: { judul: string; isi: string[] }[] = [
  {
    judul: "Yang kami simpan",
    isi: [
      "Nama panggilan dan alamat email yang kamu tulis.",
      "Kamu daftar buat apa: PDF gratis atau kabar versi aplikasi.",
      "Persetujuanmu buat dikirimin email dari Hela (kotak yang kamu centang waktu daftar).",
      "Dari mana kamu datang (misalnya TikTok atau Instagram), kalau link-nya bawa tanda itu.",
      "Waktu kamu daftar.",
    ],
  },
  {
    judul: "Dipakai buat apa",
    isi: [
      "Ngirim PDF, cerita baru, tips, dan kabar dari Hela ke emailmu.",
      "Kalau kamu daftar versi aplikasi: ngabarin pas aplikasinya rilis.",
      "Ngitung berapa orang yang tertarik, biar kami tahu perlu bikin versi aplikasinya atau nggak.",
    ],
  },
];

export default function Privasi() {
  return (
    <>
      <header className="border-b border-tinta/5">
        <div className="mx-auto flex h-16 max-w-3xl items-center px-5 sm:px-8">
          <a href="/" aria-label="Hela, ke halaman utama">
            <img src="/gambar/logo-hela.png" alt="Hela" width={720} height={285} className="h-8 w-auto" />
          </a>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
        <p className="text-sm font-bold text-rose">Privasi</p>
        <h1 className="mt-3 text-4xl font-extrabold leading-tight tracking-[-0.02em]">Soal email yang kamu kasih</h1>
        <p className="mt-4 text-lg text-tinta/65">
          Singkatnya: kami cuma nyimpen yang perlu, nggak dijual ke siapa pun, dan kamu bisa minta dihapus kapan aja.
        </p>

        {BAGIAN.map((b) => (
          <section key={b.judul} className="mt-10">
            <h2 className="text-xl font-bold">{b.judul}</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-tinta/70">
              {b.isi.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </section>
        ))}

        <section className="mt-10">
          <h2 className="text-xl font-bold">Isi jurnalmu</h2>
          <p className="mt-3 text-tinta/70">Kami nggak nyimpen isi jurnalmu. PDF-nya kamu isi sendiri di HP atau di kertas, dan nggak pernah dikirim ke kami.</p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold">Disimpan di mana</h2>
          <p className="mt-3 text-tinta/70">Di database Supabase yang cuma bisa dibuka pengelola Hela. Email kamu nggak dijual, disewakan, atau dikasih ke pihak lain.</p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold">Berhenti atau hapus data</h2>
          <p className="mt-3 text-tinta/70">
            Mau berhenti dapet email, atau mau semua datamu dihapus?{" "}
            {KONTAK ? (
              <>
                Kirim email ke <a href={`mailto:${KONTAK}`} className="font-semibold text-plum underline">{KONTAK}</a> atau DM{" "}
                <b>@jurnalhela</b>, nanti kami hapus.
              </>
            ) : (
              <>
                DM <b>@jurnalhela</b>, nanti kami hapus.
              </>
            )}
          </p>
        </section>

        <p className="mt-12 text-sm text-tinta/45">Terakhir diperbarui 20 Desember 2026.</p>
        <a href="/" className="mt-6 inline-block font-semibold text-plum underline underline-offset-4">Balik ke Jurnal Hela</a>
      </main>
    </>
  );
}
