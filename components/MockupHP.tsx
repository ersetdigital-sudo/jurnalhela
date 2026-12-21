import { WARNA } from "@/lib/warna";

// Gambaran layar versi aplikasi (ilustrasi, bukan aplikasi beneran).
const MINGGU = [
  { h: "S", w: 5 },
  { h: "S", w: 1 },
  { h: "R", w: 3 },
  { h: "K", w: 5 },
  { h: "J", w: 2 },
  { h: "S", w: 0 },
  { h: "M", w: 1 },
];

export default function MockupHP() {
  return (
    <div className="relative mx-auto w-[272px] sm:w-[300px]">
      <div className="rounded-[46px] bg-tinta p-[10px] shadow-[0_40px_80px_-30px_rgba(46,35,39,0.55)]">
        <div className="overflow-hidden rounded-[37px] bg-krem">
          {/* status bar */}
          <div className="flex items-center justify-between px-7 pt-3 text-[11px] font-bold text-tinta">
            <span>21.04</span>
            <span className="h-[22px] w-[78px] rounded-full bg-tinta" aria-hidden />
            <span className="flex gap-1" aria-hidden>
              <span className="h-2.5 w-4 rounded-[3px] border-[1.5px] border-tinta" />
            </span>
          </div>

          <div className="px-5 pb-6 pt-5">
            <p className="text-[11px] font-semibold text-tinta/50">Minggu, 20 Des</p>
            <p className="mt-0.5 text-[19px] font-extrabold leading-tight text-tinta">Hai, gimana hari ini?</p>

            <div className="mt-4 grid grid-cols-3 gap-2">
              {WARNA.map((m, i) => (
                <div
                  key={m.nama}
                  className={`flex flex-col items-center gap-1.5 rounded-2xl py-2.5 text-[10px] font-bold ${i === 5 ? "bg-white shadow-sm ring-2 ring-plum/70" : "bg-white/60"}`}
                >
                  <span className="block size-7 rounded-full" style={{ background: m.warna }} />
                  {m.nama}
                </div>
              ))}
            </div>

            <div className="mt-3 rounded-2xl bg-white p-3.5 shadow-sm">
              <p className="text-[9.5px] font-bold uppercase tracking-wider text-rose">Pertanyaan hari ini</p>
              <p className="mt-1 text-[12.5px] font-bold leading-snug text-tinta">
                Hari ini kamu bilang &quot;gapapa&quot; ke siapa, padahal lagi capek?
              </p>
              <div className="mt-2.5 h-px bg-tinta/10" />
              <div className="mt-2.5 h-px bg-tinta/10" />
            </div>

            <div className="mt-3 rounded-2xl bg-white p-3.5 shadow-sm">
              <div className="flex items-baseline justify-between">
                <p className="text-[11px] font-bold text-tinta">Minggu ini</p>
                <p className="text-[10px] font-semibold text-tinta/45">2× capek</p>
              </div>
              <div className="mt-2.5 flex justify-between">
                {MINGGU.map((d, i) => (
                  <div key={i} className="flex flex-col items-center gap-1">
                    <span className="block size-[22px] rounded-full" style={{ background: WARNA[d.w].warna }} />
                    <span className="text-[9px] font-bold text-tinta/40">{d.h}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* kartu melayang */}
      <div className="absolute -left-10 top-24 hidden animate-melayang rounded-2xl bg-white px-4 py-3 shadow-[0_16px_40px_-16px_rgba(122,53,82,0.45)] sm:block">
        <p className="text-[10px] font-bold uppercase tracking-wider text-rose">Pengingat</p>
        <p className="mt-0.5 text-[13px] font-bold text-tinta">Udah cek perasaan hari ini?</p>
      </div>
      <div className="absolute -right-8 bottom-24 hidden animate-melayang rounded-2xl bg-white px-4 py-3 shadow-[0_16px_40px_-16px_rgba(122,53,82,0.45)] [animation-delay:-3s] sm:block">
        <div className="flex items-center gap-2">
          <span className="block size-3 rounded-full bg-tenang" />
          <p className="text-[13px] font-bold text-tinta">7 hari nulis</p>
        </div>
      </div>
    </div>
  );
}
