"use client";

import { Modal } from "@heroui/react";
import { useEffect, useState } from "react";
import FormEmail from "@/components/FormEmail";

// Popup pendaftaran PDF, pakai Modal HeroUI v3 (fokus terkunci, Esc menutup, scroll body terkunci).
// Tombol apa pun dengan atribut data-buka-popup membukanya.
export default function PopupDaftar() {
  const [terbuka, setTerbuka] = useState(false);

  useEffect(() => {
    const buka = (e: MouseEvent) => {
      if ((e.target as Element).closest("[data-buka-popup]")) setTerbuka(true);
    };
    document.addEventListener("click", buka);
    return () => document.removeEventListener("click", buka);
  }, []);

  return (
    <Modal.Backdrop isOpen={terbuka} onOpenChange={setTerbuka} variant="blur">
      <Modal.Container placement="center" size="sm" scroll="outside">
        <Modal.Dialog className="rounded-[32px] bg-krem p-5 sm:p-7">
          <Modal.Header className="pr-10">
            <Modal.Heading className="text-[26px] font-extrabold leading-tight tracking-[-0.02em] text-tinta">
              Satu langkah lagi, jurnalmu hampir siap
            </Modal.Heading>
            <p className="mt-2 text-[15px] leading-relaxed text-tinta/65">Tulis nama dan emailmu, tombol download-nya langsung muncul.</p>
          </Modal.Header>
          <Modal.Body className="mt-5 overflow-visible p-0">
            <FormEmail
              jenis="pdf"
              idForm="email-pdf"
              tombol="Ambil jurnalmu, gratis"
              teksSetuju="Aku setuju Hela ngirim PDF, cerita baru, tips, dan kabar versi aplikasi ke emailku. Bisa berhenti kapan aja."
            />
          </Modal.Body>
          <Modal.CloseTrigger />
        </Modal.Dialog>
      </Modal.Container>
    </Modal.Backdrop>
  );
}
