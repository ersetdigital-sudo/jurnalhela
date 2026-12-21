import type { Jenis } from "@/lib/daftar";
import { URL_SITUS } from "@/lib/situs";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const FONT = "Montserrat,Arial,Helvetica,sans-serif";

/** Email sambutan Jurnal Hela. `nama` sudah divalidasi di server, tapi tetap di-escape. */
export function emailSambutan(nama: string, jenis: Jenis, linkUnduh = ""): { subject: string; html: string } {
  const n = esc(nama);
  const pdf = jenis === "pdf";
  const subject = pdf ? `Jurnalmu udah siap, ${nama}` : `Kamu udah masuk daftar, ${nama}`;
  const judul = pdf ? "Jurnalmu udah siap." : "Kamu udah masuk daftar.";
  const isi = pdf
    ? "Makasih udah ambil Jurnal Hela. Simpan PDF-nya di HP, terus isi pelan-pelan tiap malam. Cukup 2 menit: pilih satu warna perasaan, lengkapi satu kalimat, dan kasih satu hal kecil buat istirahat."
    : "Makasih udah daftar. Begitu versi aplikasi Jurnal Hela siap, kamu yang dikabarin duluan lewat email ini. Belum ada tanggal rilisnya, jadi sabar sebentar ya.";
  const tombol = pdf
    ? `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 auto 24px;"><tr><td align="center" style="background:#cd6972;border-radius:999px;"><a href="${esc(linkUnduh)}" style="display:inline-block;padding:15px 32px;font-family:${FONT};font-size:16px;font-weight:700;color:#ffffff;text-decoration:none;">Download PDF</a></td></tr></table>
        <p style="margin:0 0 6px;font-size:14px;line-height:1.6;color:#5a4d52;"><strong style="color:#2e2327;">Biar gampang diisi di HP:</strong> buka pakai Adobe Acrobat Reader (gratis) atau app Files di iPhone, terus ketuk kolomnya. Mau dicetak juga bisa, ukurannya A5.</p>`
    : "";

  const html = `<!DOCTYPE html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light"><title>${esc(subject)}</title></head>
<body style="margin:0;padding:0;background:#fdf5ef;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:#fdf5ef;">${pdf ? "PDF Jurnal Hela-mu ada di sini. Isi 2 menit tiap malam, pelan-pelan aja." : "Kamu yang dikabarin duluan pas versi aplikasi Hela rilis."}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#fdf5ef;"><tr><td align="center" style="padding:32px 16px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;">
<tr><td align="center" style="padding-bottom:20px;"><img src="${URL_SITUS}/gambar/logo-hela.png" alt="Hela" width="126" height="50" style="display:block;height:50px;width:auto;border:0;"></td></tr>
<tr><td style="background:#ffffff;border-radius:24px;padding:36px 28px;font-family:${FONT};color:#2e2327;">
<p style="margin:0 0 6px;font-size:14px;font-weight:700;color:#c45c67;">Halo, ${n}</p>
<h1 style="margin:0 0 14px;font-size:26px;line-height:1.2;font-weight:800;color:#2e2327;">${judul}</h1>
<p style="margin:0 0 22px;font-size:15px;line-height:1.65;color:#5a4d52;">${isi}</p>
${tombol}
<p style="margin:18px 0 0;font-size:14px;line-height:1.6;color:#5a4d52;">Pelan-pelan aja ya. Kamu nggak harus selalu gapapa.</p>
<p style="margin:6px 0 0;font-size:14px;font-weight:700;color:#7a3552;">Hela</p>
</td></tr>
<tr><td align="center" style="padding:22px 12px 0;font-family:${FONT};font-size:12px;line-height:1.6;color:#8a7c82;">
Kamu terima email ini karena daftar di jurnalhela.my.id dan setuju dikirimin kabar dari Hela.<br>
Mau berhenti atau minta datamu dihapus? Balas email ini atau kirim ke <a href="mailto:halo@jurnalhela.my.id" style="color:#7a3552;">halo@jurnalhela.my.id</a>.<br>
Jurnal Hela alat bantu harian, bukan pengganti psikolog atau tenaga kesehatan.
</td></tr>
</table></td></tr></table></body></html>`;

  return { subject, html };
}
