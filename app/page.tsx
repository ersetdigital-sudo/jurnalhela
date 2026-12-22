import FormEmail from "@/components/FormEmail";
import PilihWarna from "@/components/PilihWarna";
import MockupHP from "@/components/MockupHP";
import RapikanUrl from "@/components/RapikanUrl";
import PopupDaftar from "@/components/PopupDaftar";
import { WARNA } from "@/lib/warna";
import { URL_SITUS } from "@/lib/situs";

const LANGKAH = [
  { judul: "Pilih warna hari ini", isi: "Satu, atau dua kalau perasaannya campur." },
  { judul: "Lengkapi satu kalimat", isi: '"Hari ini aku bilang gapapa padahal…" Tulis apa adanya.' },
  { judul: "Kasih satu hal buat istirahat", isi: "Kecil aja. Tidur lebih awal, jalan sore, atau cerita ke satu orang." },
];

const HALAMAN = [
  { src: "/gambar/hal-legenda.webp", alt: "Halaman legenda 6 warna perasaan", judul: "6 warna perasaan", isi: "Plus kata-kata buat nyebut rasanya." },
  { src: "/gambar/hal-harian.webp", alt: "Contoh halaman harian yang sudah diisi", judul: "31 halaman harian", isi: "Dua menit sebelum tidur." },
  { src: "/gambar/hal-ringkasan.webp", alt: "Halaman ringkasan bulanan berisi lingkaran warna", judul: "Bulanku dalam warna", isi: "Akhir bulan, polanya kelihatan sendiri." },
];

const FITUR = [
  { judul: "Cek mood sekali ketuk", isi: "Pilih warna, selesai dalam beberapa detik." },
  { judul: "Jurnal bebas", isi: "Tulis sepanjang atau sependek yang kamu mau." },
  { judul: "Pertanyaan harian", isi: "Nyambung sama mood-mu, biar nggak bingung mau nulis apa." },
  { judul: "Grafik mood", isi: "Lihat minggu mana yang paling berat." },
  { judul: "Pengingat", isi: "Di jam yang kamu pilih sendiri." },
  { judul: "Catatan haid", isi: "Biar kelihatan hubungannya sama mood-mu." },
  { judul: "Halaman bantuan", isi: "Buat hari-hari yang lagi berat banget." },
];

const TANYA = [
  { t: "Beneran gratis?", j: "Iya. Masukin email, PDF-nya langsung bisa di-download. Nggak ada biaya apa pun." },
  { t: "Emailku dipakai buat apa?", j: "Cuma buat ngirim PDF, cerita baru, tips, dan kabar versi aplikasi dari Hela, sesuai yang kamu setujui waktu daftar. Nggak dijual ke siapa pun, dan bisa minta dihapus kapan aja." },
  { t: "Bisa diisi langsung di HP?", j: "Bisa. Buka pakai Adobe Acrobat Reader (gratis) atau app Files di iPhone, terus ketuk kolomnya. Mau dicetak juga bisa, ukurannya A5." },
  { t: "Ini pengganti psikolog?", j: "Bukan. Jurnal ini alat bantu harian, bukan pengganti psikolog atau tenaga kesehatan. Kalau perasaan berat terus berminggu-minggu, atau muncul pikiran buat nyakitin diri sendiri, cerita ke orang yang kamu percaya dan cari bantuan profesional, misalnya psikolog atau puskesmas terdekat." },
  { t: "Kapan versi aplikasinya rilis?", j: "Belum ada tanggalnya. Daftar di bagian versi aplikasi, nanti kamu yang dikabarin duluan." },
];

// Data terstruktur buat Google dan mesin jawaban AI (ChatGPT, Gemini, Perplexity, dll).
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${URL_SITUS}/#org`,
      name: "Jurnal Hela",
      alternateName: "Hela",
      url: URL_SITUS,
      logo: `${URL_SITUS}/gambar/ikon-512.png`,
      areaServed: { "@type": "Country", name: "Indonesia" },
    },
    {
      "@type": "WebSite",
      "@id": `${URL_SITUS}/#web`,
      url: URL_SITUS,
      name: "Jurnal Hela",
      inLanguage: "id-ID",
      publisher: { "@id": `${URL_SITUS}/#org` },
    },
    {
      "@type": "CreativeWork",
      "@id": `${URL_SITUS}/#pdf`,
      name: "Jurnal Hela: jurnal perasaan 31 hari (PDF gratis)",
      description:
        'Jurnal perasaan berformat PDF isi 39 halaman buat perempuan Indonesia yang sering bilang "aku gapapa" padahal lagi capek. Dipakai 2 menit sehari: pilih satu dari 6 warna perasaan, lengkapi satu kalimat, dan catat satu hal buat istirahat.',
      url: URL_SITUS,
      encodingFormat: "application/pdf",
      numberOfPages: 39,
      inLanguage: "id-ID",
      isAccessibleForFree: true,
      audience: { "@type": "PeopleAudience", suggestedGender: "female", geographicArea: { "@type": "Country", name: "Indonesia" } },
      author: { "@id": `${URL_SITUS}/#org` },
    },
    {
      "@type": "FAQPage",
      mainEntity: TANYA.map((q) => ({
        "@type": "Question",
        name: q.t,
        acceptedAnswer: { "@type": "Answer", text: q.j },
      })),
    },
  ],
};

const KATA = WARNA.flatMap((w) => w.kata.map((k) => ({ k, warna: w.warna })));

function Centang() {
  return (
    <svg viewBox="0 0 20 20" className="size-3" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 10.5l3 3 7-7" />
    </svg>
  );
}

export default function Beranda() {
  return (
    <>
      <RapikanUrl />
      <PopupDaftar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }} />
      {/* ---------- NAV ---------- */}
      <header className="sticky top-0 z-40 border-b border-tinta/5 bg-krem/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <a href="#mulai" aria-label="Hela, ke atas">
            <img src="/gambar/logo-hela.png" alt="Hela" width={720} height={285} className="h-8 w-auto sm:h-9" />
          </a>
          <nav className="flex items-center gap-1 sm:gap-2">
            <a href="#isi" className="hidden rounded-full px-4 py-2 text-sm font-semibold text-tinta/70 hover:text-tinta md:block">Isi PDF</a>
            <a href="#aplikasi" className="hidden rounded-full px-4 py-2 text-sm font-semibold text-tinta/70 hover:text-tinta md:block">Versi aplikasi</a>
            <a href="#tanya" className="hidden rounded-full px-4 py-2 text-sm font-semibold text-tinta/70 hover:text-tinta md:block">Tanya</a>
            <button type="button" data-buka-popup className="rounded-full bg-tinta px-4 py-2.5 text-sm font-bold text-white transition hover:bg-plum sm:px-5">Ambil jurnalmu</button>
          </nav>
        </div>
      </header>

      <main>
        {/* ---------- HERO ---------- */}
        <section id="mulai" className="relative overflow-hidden">
          <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 size-[520px] rounded-full bg-blush/80 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-40 -left-32 size-[460px] rounded-full bg-mauve/25 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-rose/20 to-transparent" />

          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:pb-28 lg:pt-20">
            <div className="text-center lg:text-left">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-1.5 text-[13px] font-semibold text-plum shadow-sm ring-1 ring-tinta/5 backdrop-blur">
                <span className="flex -space-x-1" aria-hidden>
                  {WARNA.slice(0, 4).map((w) => (
                    <span key={w.nama} className="block size-3 rounded-full ring-2 ring-white" style={{ background: w.warna }} />
                  ))}
                </span>
                Gratis · 39 halaman · bisa diisi di HP
              </p>

              <h1 className="mx-auto mt-5 max-w-[15ch] text-[36px] font-extrabold leading-[1.05] tracking-[-0.03em] text-tinta min-[400px]:text-[40px] sm:mt-6 sm:text-6xl lg:mx-0 lg:text-[68px]">
                Udah berapa kali hari ini bilang{" "}
                <span className="relative whitespace-nowrap text-rose">
                  &quot;aku gapapa&quot;
                  <svg aria-hidden viewBox="0 0 300 18" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full text-blush">
                    <path d="M3 13C60 5 150 3 297 9" fill="none" stroke="currentColor" strokeWidth={7} strokeLinecap="round" />
                  </svg>
                </span>
                ?
              </h1>

              <p className="mx-auto mt-5 max-w-[46ch] text-base leading-relaxed text-tinta/65 sm:mt-6 sm:text-lg lg:mx-0">
                Jurnal Hela bantu kamu kasih nama ke perasaanmu, cukup 2 menit sehari. Isi nama dan emailmu, jurnalnya langsung bisa kamu ambil.
              </p>

              <div className="mx-auto mt-7 max-w-[460px] sm:mt-8 lg:mx-0">
                <button
                  type="button"
                  data-buka-popup
                  className="group flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-rose-500 text-base font-bold text-white shadow-[0_14px_30px_-10px_rgba(205,105,114,0.8)] transition hover:bg-rose active:scale-[0.99] sm:h-16 sm:text-lg"
                >
                  Ambil jurnalmu, gratis
                  <svg viewBox="0 0 24 24" className="size-5 transition group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M5 12h14m0 0l-5-5m5 5l-5 5" />
                  </svg>
                </button>
                <p className="mt-3 text-center text-[13px] text-tinta/55 lg:text-left">Cukup nama dan email, nggak sampai semenit.</p>
              </div>

              <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13px] font-semibold text-tinta/60 lg:justify-start">
                {["Langsung bisa di-download", "Tanpa biaya apa pun", "Bisa dicetak A5"].map((t) => (
                  <li key={t} className="flex items-center gap-1.5">
                    <span className="grid size-4 place-items-center rounded-full bg-tenang/25 text-plum">
                      <Centang />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            {/* tumpukan halaman PDF */}
            <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[440px] lg:max-w-none">
              <div aria-hidden className="absolute inset-x-6 inset-y-8 rounded-[48px] bg-gradient-to-br from-white/80 to-blush/60 blur-2xl" />
              <div className="relative mx-auto aspect-[5/5.2] w-full max-w-[460px]">
                <img
                  src="/gambar/hal-ringkasan.webp"
                  alt=""
                  width={640}
                  height={908}
                  className="absolute -bottom-2 left-[18%] hidden w-[46%] rotate-[-2deg] rounded-2xl bg-white shadow-[0_30px_60px_-24px_rgba(122,53,82,0.4)] sm:block"
                />
                <img
                  src="/gambar/hal-harian.webp"
                  alt=""
                  width={640}
                  height={908}
                  className="absolute right-0 top-6 w-[58%] rotate-[7deg] rounded-2xl bg-white shadow-[0_30px_60px_-24px_rgba(122,53,82,0.45)]"
                />
                <img
                  src="/gambar/hal-sampul.webp"
                  alt="Sampul Jurnal Hela"
                  width={640}
                  height={908}
                  className="absolute left-0 top-0 w-[62%] -rotate-[5deg] rounded-2xl bg-white shadow-[0_30px_60px_-20px_rgba(122,53,82,0.5)]"
                />

                {/* chip perasaan melayang */}
                <span className="absolute -right-1 top-2 flex animate-melayang items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-bold shadow-[0_12px_30px_-12px_rgba(122,53,82,0.5)] sm:right-0">
                  <span className="size-3 rounded-full" style={{ background: WARNA[1].warna }} />
                  {WARNA[1].nama}
                </span>
                <span className="absolute -left-1 top-[46%] flex animate-melayang items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-bold shadow-[0_12px_30px_-12px_rgba(122,53,82,0.5)] [animation-delay:-2s] sm:left-0">
                  <span className="size-3 rounded-full" style={{ background: WARNA[5].warna }} />
                  {WARNA[5].nama}
                </span>

                <div className="absolute -bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-2xl bg-white/95 px-3.5 py-2.5 shadow-[0_16px_40px_-16px_rgba(122,53,82,0.5)] backdrop-blur sm:bottom-2 sm:px-4 sm:py-3">
                  <span className="grid size-9 place-items-center rounded-full bg-blush text-sm font-extrabold text-rose">2&apos;</span>
                  <div>
                    <p className="text-sm font-bold leading-tight">2 menit sehari</p>
                    <p className="text-xs text-tinta/55">pilih warna, tulis satu kalimat</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- PITA KATA ---------- */}
        <div className="overflow-hidden bg-plum py-4" aria-hidden>
          <div className="flex w-max animate-geser gap-3">
            {[...KATA, ...KATA].map((x, i) => (
              <span key={i} className="flex items-center gap-2 whitespace-nowrap rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-white/90">
                <span className="block size-2.5 rounded-full" style={{ background: x.warna }} />
                {x.k}
              </span>
            ))}
          </div>
        </div>

        {/* ---------- KENAPA ---------- */}
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:py-28">
          <div>
            <p className="text-sm font-bold text-rose">Kenapa harus dinamain?</p>
            <h2 className="mt-3 max-w-[16ch] text-[30px] font-extrabold leading-[1.1] tracking-[-0.02em] min-[400px]:text-[34px] sm:text-5xl">
              Perasaan yang ditahan nggak hilang, cuma numpuk.
            </h2>
            <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-tinta/65 sm:mt-5 sm:text-lg">
              Ada cara kecil yang kebukti bantu: sebut perasaanmu pakai kata. Bingung mulainya? Mulai dari warnanya dulu.
            </p>
            <figure className="mt-8 border-l-4 border-blush pl-5">
              <blockquote className="text-base font-bold leading-snug sm:text-lg">
                Ngasih nama ke emosi bikin amigdala, &quot;alarm&quot; emosi di otak, jadi lebih tenang.
              </blockquote>
              <figcaption className="mt-2 text-sm text-tinta/50">Lieberman dkk., 2007, Psychological Science (UCLA)</figcaption>
            </figure>
          </div>
          <PilihWarna />
        </section>

        {/* ---------- ISI PDF ---------- */}
        <section id="isi" className="bg-blush-50 py-16 sm:py-20 lg:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-bold text-rose">Isi PDF-nya</p>
              <h2 className="mt-3 text-[30px] font-extrabold leading-[1.1] tracking-[-0.02em] min-[400px]:text-[34px] sm:text-5xl">Cukup buat sebulan penuh</h2>
            </div>

            <div className="-mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:mx-0 sm:mt-14 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:gap-10">
              {HALAMAN.map((h) => (
                <figure key={h.judul} className="w-[68%] shrink-0 snap-center sm:mx-auto sm:w-full sm:max-w-[300px]">
                  <img src={h.src} alt={h.alt} width={640} height={908} loading="lazy" className="w-full rounded-2xl bg-white shadow-[0_24px_50px_-24px_rgba(122,53,82,0.45)]" />
                  <figcaption className="mt-5 text-center">
                    <p className="font-bold">{h.judul}</p>
                    <p className="mt-1 text-sm text-tinta/55">{h.isi}</p>
                  </figcaption>
                </figure>
              ))}
            </div>

            <ol className="mx-auto mt-10 grid max-w-5xl gap-3 sm:mt-16 sm:gap-4 md:grid-cols-3">
              {LANGKAH.map((l, i) => (
                <li key={l.judul} className="flex gap-4 rounded-3xl bg-white p-5 shadow-sm sm:p-6">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-blush font-extrabold text-rose">{i + 1}</span>
                  <div>
                    <p className="font-bold">{l.judul}</p>
                    <p className="mt-1 text-sm leading-relaxed text-tinta/60">{l.isi}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-10 text-center sm:mt-12">
              <button type="button" data-buka-popup className="flex w-full items-center justify-center rounded-full sm:inline-flex sm:w-auto bg-rose-500 px-8 py-3.5 font-bold text-white shadow-[0_12px_28px_-10px_rgba(205,105,114,0.8)] transition hover:bg-rose">
                Ambil jurnalmu gratis
              </button>
            </div>
          </div>
        </section>

        {/* ---------- VERSI APLIKASI ---------- */}
        <section id="aplikasi" className="relative overflow-hidden bg-malam py-16 text-white sm:py-20 lg:py-28">
          <div aria-hidden className="pointer-events-none absolute -right-32 top-0 size-[480px] rounded-full bg-rose/30 blur-3xl" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 sm:gap-16 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="inline-flex rounded-full bg-white/10 px-3.5 py-1 text-[13px] font-semibold text-blush">Lagi dirancang</p>
              <h2 className="mt-5 max-w-[14ch] text-[30px] font-extrabold leading-[1.1] tracking-[-0.02em] min-[400px]:text-[34px] sm:text-5xl">Jurnal Hela versi aplikasi</h2>
              <p className="mt-4 max-w-[50ch] text-base leading-relaxed text-white/65 sm:mt-5 sm:text-lg">
                Semua yang ada di PDF, tapi lebih gampang diisi tiap hari dan polanya kelihatan sendiri. Rencananya sekali bayar, bukan langganan.
              </p>

              <ul className="mt-7 grid gap-x-6 gap-y-3.5 sm:mt-8 sm:grid-cols-2 sm:gap-y-4">
                {FITUR.map((f) => (
                  <li key={f.judul} className="flex gap-3">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-rose-500 text-white">
                      <Centang />
                    </span>
                    <div>
                      <p className="font-bold">{f.judul}</p>
                      <p className="mt-0.5 text-sm text-white/55">{f.isi}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-9 max-w-[480px] sm:mt-10">
                <p className="mb-3 font-bold">Mau jadi yang pertama tahu?</p>
                <FormEmail
                  jenis="waitlist"
                  idForm="email-aplikasi"
                  tombol="Kabarin aku"
                  teksSetuju="Kabarin aku lewat email pas versi aplikasi Jurnal Hela rilis."
                  tema="gelap"
                />
              </div>
            </div>

            <div className="relative">
              <MockupHP />
              <p className="mt-6 text-center text-xs text-white/40">Gambaran tampilan, masih bisa berubah</p>
            </div>
          </div>
        </section>

        {/* ---------- TANYA ---------- */}
        <section id="tanya" className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:py-28">
          <div>
            <p className="text-sm font-bold text-rose">Yang sering ditanya</p>
            <h2 className="mt-3 text-[30px] font-extrabold leading-[1.1] tracking-[-0.02em] min-[400px]:text-[34px] sm:text-5xl">Tanya-tanya</h2>
            <p className="mt-4 text-tinta/60">
              Soal email dan data, baca juga{" "}
              <a href="/privasi" className="font-semibold text-plum underline underline-offset-4">halaman privasi</a>.
            </p>
          </div>
          <div className="divide-y divide-tinta/10 border-y border-tinta/10">
            {TANYA.map((q) => (
              <details key={q.t} className="group py-1">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-base font-bold sm:py-5 sm:text-lg">
                  {q.t}
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-blush text-rose transition group-open:rotate-45" aria-hidden>
                    <svg viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round"><path d="M10 4v12M4 10h12" /></svg>
                  </span>
                </summary>
                <p className="pb-5 pr-2 text-[15px] leading-relaxed text-tinta/65 sm:pb-6 sm:pr-12 sm:text-base">{q.j}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      {/* ---------- PENUTUP ---------- */}
      <footer className="bg-rose text-white">
        <div className="mx-auto max-w-6xl px-5 py-16 text-center sm:px-8 sm:py-20">
          <img src="/gambar/logo-hela-putih.png" alt="Hela" width={720} height={285} loading="lazy" className="mx-auto h-14 w-auto sm:h-20" />
          <p className="mx-auto mt-6 max-w-[20ch] text-[28px] font-extrabold leading-tight tracking-[-0.02em] sm:text-4xl">
            Kamu nggak harus selalu gapapa.
          </p>
          <button type="button" data-buka-popup className="mt-8 flex w-full items-center justify-center rounded-full bg-white px-8 py-3.5 font-bold text-rose transition hover:bg-blush sm:inline-flex sm:w-auto">
            Ambil jurnalmu gratis
          </button>
        </div>
        <div className="border-t border-white/15">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-6 text-sm text-white/75 sm:flex-row sm:px-8">
            <span className="font-bold text-white">@jurnalhela</span>
            <span>
              <a href="/privasi" className="underline underline-offset-4">Privasi</a> · © 2026 Hela
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
