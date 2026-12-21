"use client";

import { useEffect, useRef, useState } from "react";
import { POLA_EMAIL, modePratinjau, simpanEmail, type Jenis } from "@/lib/daftar";

type Props = {
  jenis: Jenis;
  idForm: string;
  tombol: string;
  teksSetuju: string;
  /** "terang" di atas latar krem/putih, "gelap" di atas latar plum */
  tema?: "terang" | "gelap";
};

export default function FormEmail({ jenis, idForm, tombol, teksSetuju, tema = "terang" }: Props) {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [setuju, setSetuju] = useState(false);
  const [status, setStatus] = useState<"diam" | "kirim" | "beres">("diam");
  const [salah, setSalah] = useState("");
  const mulai = useRef(0);
  const madu = useRef<HTMLInputElement>(null);
  const hasilRef = useRef<HTMLDivElement>(null);
  const gelap = tema === "gelap";

  useEffect(() => {
    mulai.current = Date.now();
  }, []);
  useEffect(() => {
    if (status === "beres") hasilRef.current?.focus();
  }, [status]);

  async function kirim(e: React.FormEvent) {
    e.preventDefault();
    setSalah("");
    const namaBersih = nama.trim().replace(/\s+/g, " ");
    if (!namaBersih || namaBersih.length > 60) {
      setSalah("Tulis nama panggilanmu dulu ya (maksimal 60 huruf).");
      return;
    }
    const bersih = email.trim().toLowerCase();
    if (!POLA_EMAIL.test(bersih) || bersih.length > 254) {
      setSalah("Email-nya kayaknya belum bener, coba cek lagi ya.");
      return;
    }
    if (!setuju) {
      setSalah("Centang dulu kotaknya ya, biar Hela boleh ngirim kabar ke emailmu.");
      return;
    }
    const bot = (madu.current?.value ?? "") !== "" || Date.now() - mulai.current < 2500;
    setStatus("kirim");
    try {
      if (!bot) await simpanEmail(namaBersih, bersih, jenis, setuju);
      setStatus("beres");
    } catch {
      if (jenis === "pdf") {
        setStatus("beres"); // PDF tetap dikasih walau gagal nyimpen
        return;
      }
      setStatus("diam");
      setSalah("Lagi gagal nyimpen, coba lagi sebentar ya.");
    }
  }

  if (status === "beres") {
    return (
      <div
        ref={hasilRef}
        tabIndex={-1}
        aria-live="polite"
        className={`rounded-3xl p-6 text-center outline-none sm:p-7 ${gelap ? "bg-white/10 text-white" : "bg-white text-tinta shadow-[0_12px_40px_-12px_rgba(122,53,82,0.25)]"}`}
      >
        <div className={`mx-auto mb-4 grid size-12 place-items-center rounded-full ${gelap ? "bg-white/15" : "bg-blush"}`}>
          <svg viewBox="0 0 24 24" className={`size-6 ${gelap ? "text-white" : "text-rose"}`} fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </div>
        {jenis === "pdf" ? (
          <>
            <p className="text-lg font-bold">Jurnalmu udah siap</p>
            <p className="mt-1 text-sm text-tinta/60">Simpan di HP, terus isi pelan-pelan tiap malam.</p>
            <a
              href="/Jurnal-Hela.pdf"
              download
              className="mt-5 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-rose-500 px-7 font-bold text-white shadow-[0_10px_24px_-8px_rgba(205,105,114,0.7)] transition hover:bg-rose"
            >
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 19.5h14" />
              </svg>
              Download PDF
            </a>
          </>
        ) : (
          <>
            <p className="text-lg font-bold">Kamu udah masuk daftar</p>
            <p className={`mt-1 text-sm ${gelap ? "text-white/70" : "text-tinta/60"}`}>Begitu versi aplikasinya siap, kamu yang dikabarin duluan.</p>
          </>
        )}
        {modePratinjau && (
          <p className={`mt-4 text-xs font-semibold ${gelap ? "text-blush" : "text-plum"}`}>Mode pratinjau: email belum disimpan.</p>
        )}
      </div>
    );
  }

  const kolom = gelap
    ? "bg-white/10 text-white ring-1 ring-white/20 placeholder:text-white/50 focus:ring-2 focus:ring-white/60"
    : "bg-krem/70 text-tinta ring-1 ring-tinta/10 placeholder:text-tinta/40 focus:bg-white focus:ring-2 focus:ring-rose-500";

  return (
    <form onSubmit={kirim} noValidate className="w-full">
      <div
        className={`rounded-3xl p-4 text-left sm:p-5 ${
          gelap ? "bg-white/10 ring-1 ring-white/20" : "bg-white shadow-[0_24px_60px_-24px_rgba(122,53,82,0.4)] ring-1 ring-tinta/5"
        }`}
      >
        <label htmlFor={`${idForm}-nama`} className="sr-only">
          Nama panggilanmu
        </label>
        <input
          id={`${idForm}-nama`}
          type="text"
          autoComplete="given-name"
          maxLength={60}
          placeholder="Nama panggilanmu"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          className={`h-13 w-full rounded-2xl px-4 text-base outline-none transition ${kolom}`}
        />
        <label htmlFor={idForm} className="sr-only">
          Emailmu
        </label>
        <input
          id={idForm}
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="Tulis emailmu"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={`mt-2.5 h-13 w-full rounded-2xl px-4 text-base outline-none transition ${kolom}`}
        />
        <input ref={madu} type="text" name="situs" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] size-px overflow-hidden" />
        <label className={`mt-3.5 flex cursor-pointer items-start gap-2.5 text-[13px] leading-snug ${gelap ? "text-white/70" : "text-tinta/60"}`}>
          <input
            type="checkbox"
            checked={setuju}
            onChange={(e) => setSetuju(e.target.checked)}
            className="mt-0.5 size-4 shrink-0 accent-rose-500"
          />
          <span>{teksSetuju}</span>
        </label>
        <button
          type="submit"
          disabled={status === "kirim"}
          className={`group mt-4 flex h-14 w-full items-center justify-center gap-2 rounded-2xl text-base font-bold transition active:scale-[0.99] disabled:opacity-60 ${
            gelap
              ? "bg-white text-plum hover:bg-blush"
              : "bg-rose-500 text-white shadow-[0_14px_30px_-10px_rgba(205,105,114,0.8)] hover:bg-rose"
          }`}
        >
          {status === "kirim" ? "Sebentar…" : tombol}
          {status !== "kirim" && (
            <svg viewBox="0 0 24 24" className="size-5 transition group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M5 12h14m0 0l-5-5m5 5l-5 5" />
            </svg>
          )}
        </button>
      </div>
      <p role="alert" className={`mt-2 min-h-5 px-2 text-left text-sm font-semibold ${gelap ? "text-blush" : "text-[#b23a3a]"}`}>
        {salah}
      </p>
    </form>
  );
}
