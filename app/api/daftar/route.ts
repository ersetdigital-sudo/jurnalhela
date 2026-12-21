import { NextResponse } from "next/server";
import { POLA_EMAIL } from "@/lib/daftar";
import { emailSambutan } from "@/lib/emailSambutan";
import { buatToken, unduhSiap } from "@/lib/unduh";
import { URL_SITUS } from "@/lib/situs";

// Simpan pendaftar ke Supabase lalu kirim email sambutan lewat Resend.
// Email cuma dikirim kalau barisnya BARU (409 = sudah pernah daftar), jadi alamat yang sama
// nggak bisa dipakai buat nge-spam orang lain.

const URL_SB = (process.env.NEXT_PUBLIC_SUPABASE_URL || "").replace(/\/+$/, "");
const KEY_SB = process.env.NEXT_PUBLIC_SUPABASE_KEY || "";
const KEY_RESEND = process.env.RESEND_API_KEY || "";
const DARI = process.env.EMAIL_DARI || "Hela <halo@mail.jurnalhela.my.id>";
const BALAS_KE = process.env.NEXT_PUBLIC_KONTAK_EMAIL || "halo@jurnalhela.my.id";

export async function POST(req: Request) {
  let b: Record<string, unknown>;
  try {
    b = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const nama = String(b.nama ?? "").trim().replace(/\s+/g, " ");
  const email = String(b.email ?? "").trim().toLowerCase();
  const jenis = b.jenis === "waitlist" ? "waitlist" : b.jenis === "pdf" ? "pdf" : null;
  const sumber = String(b.sumber ?? "langsung").toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 40) || "langsung";
  if (!nama || nama.length > 60 || !POLA_EMAIL.test(email) || email.length > 254 || !jenis || b.setuju !== true) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  if (!URL_SB || !KEY_SB || !unduhSiap) return NextResponse.json({ ok: false }, { status: 503 });
  // Link unduh PDF bertanda tangan (kedaluwarsa 30 hari). Dikasih juga ke yang daftar ulang.
  const unduh = jenis === "pdf" ? `/api/unduh?t=${buatToken()}` : null;

  const sb = await fetch(`${URL_SB}/rest/v1/pendaftar`, {
    method: "POST",
    headers: { apikey: KEY_SB, "Content-Type": "application/json", Prefer: "return=minimal" },
    body: JSON.stringify({ nama, email, jenis, sumber, setuju_email: true }),
  });
  if (sb.status === 409) return NextResponse.json({ ok: true, baru: false, unduh });
  if (!sb.ok) return NextResponse.json({ ok: false }, { status: 502 });

  let terkirim = false;
  if (KEY_RESEND) {
    const { subject, html } = emailSambutan(nama, jenis, unduh ? `${URL_SITUS}${unduh}` : "");
    try {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${KEY_RESEND}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from: DARI, to: [email], reply_to: BALAS_KE, subject, html }),
      });
      terkirim = r.ok;
      if (!r.ok) console.error("Resend gagal", r.status, await r.text());
    } catch (e) {
      console.error("Resend error", e);
    }
  }
  // Pendaftaran tetap sukses walau email gagal terkirim.
  return NextResponse.json({ ok: true, baru: true, terkirim, unduh });
}
