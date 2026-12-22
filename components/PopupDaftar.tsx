"use client";

import { useEffect, useRef } from "react";
import FormEmail from "@/components/FormEmail";

// Popup pendaftaran PDF. Pakai <dialog> bawaan browser: fokus terkunci, Esc menutup, latar gelap otomatis.
// Tombol apa pun dengan atribut data-buka-popup membukanya.
export default function PopupDaftar() {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const buka = (e: MouseEvent) => {
      if (!(e.target as Element).closest("[data-buka-popup]")) return;
      ref.current?.showModal();
      ref.current?.querySelector("input")?.focus();
    };
    document.addEventListener("click", buka);
    return () => document.removeEventListener("click", buka);
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="judul-popup"
      onClick={(e) => e.target === ref.current && ref.current.close()}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[460px] overflow-y-auto rounded-[32px] bg-transparent p-0 text-tinta backdrop:bg-tinta/55 backdrop:backdrop-blur-sm"
    >
      <div className="relative rounded-[32px] bg-krem p-5 pt-7 sm:p-7 sm:pt-9">
        <button
          type="button"
          aria-label="Tutup"
          onClick={() => ref.current?.close()}
          className="absolute right-4 top-4 grid size-9 place-items-center rounded-full bg-white text-tinta/60 shadow-sm ring-1 ring-tinta/5 transition hover:text-tinta"
        >
          <svg viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" aria-hidden>
            <path d="M5 5l10 10M15 5L5 15" />
          </svg>
        </button>
        <h2 id="judul-popup" className="pr-10 text-[26px] font-extrabold leading-tight tracking-[-0.02em]">
          Satu langkah lagi, jurnalmu hampir siap
        </h2>
        <p className="mb-5 mt-2 text-[15px] leading-relaxed text-tinta/65">Tulis nama dan emailmu, tombol download-nya langsung muncul.</p>
        <FormEmail
          jenis="pdf"
          idForm="email-pdf"
          tombol="Ambil jurnalmu, gratis"
          teksSetuju="Aku setuju Hela ngirim PDF, cerita baru, tips, dan kabar versi aplikasi ke emailku. Bisa berhenti kapan aja."
        />
      </div>
    </dialog>
  );
}
