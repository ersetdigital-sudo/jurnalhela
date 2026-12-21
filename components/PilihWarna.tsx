"use client";

import { useState } from "react";
import { WARNA } from "@/lib/warna";

export default function PilihWarna() {
  const [pilih, setPilih] = useState<number | null>(null);
  const w = pilih === null ? null : WARNA[pilih];

  return (
    <div className="rounded-[28px] bg-white p-6 shadow-[0_20px_60px_-24px_rgba(122,53,82,0.35)] sm:p-8">
      <p className="text-sm font-bold text-tinta">Hari ini warnamu apa?</p>
      <div role="group" aria-label="Pilih warna perasaanmu hari ini" className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-6">
        {WARNA.map((m, i) => {
          const aktif = pilih === i;
          return (
            <button
              key={m.nama}
              type="button"
              aria-pressed={aktif}
              onClick={() => setPilih(i)}
              className={`group flex flex-col items-center gap-2 rounded-2xl py-3 text-xs font-semibold transition ${
                aktif ? "bg-krem" : "hover:bg-krem/70"
              } focus-visible:outline-2 focus-visible:outline-plum`}
            >
              <span
                className={`block size-11 rounded-full shadow-[inset_0_-4px_0_rgba(0,0,0,0.08)] transition ${
                  aktif ? "scale-110 ring-4 ring-white outline-2 outline-plum" : "group-hover:scale-105"
                }`}
                style={{ background: m.warna }}
              />
              {m.nama}
            </button>
          );
        })}
      </div>

      <div aria-live="polite" className="mt-6 min-h-[104px] rounded-2xl bg-krem p-5">
        {w ? (
          <>
            <p className="text-sm font-bold">
              {w.nama}. Mungkin rasanya:
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {w.kata.map((k) => (
                <span key={k} className="rounded-full bg-white px-3 py-1 text-[13px] font-semibold text-plum">
                  {k}
                </span>
              ))}
            </div>
            <p className="mt-3 text-sm text-tinta/65">{w.pesan}</p>
          </>
        ) : (
          <p className="text-sm text-tinta/55">Ketuk satu warna. Nggak ada jawaban yang salah.</p>
        )}
      </div>
    </div>
  );
}
