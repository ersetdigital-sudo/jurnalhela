// Simpan email ke tabel `pendaftar` di Supabase (lihat supabase/setup.sql).
// Pengunjung cuma bisa NAMBAH baris; baca/ubah/hapus dikunci RLS.

export type Jenis = "pdf" | "waitlist";

const URL_SB = (process.env.NEXT_PUBLIC_SUPABASE_URL || "").replace(/\/+$/, "");
const KEY_SB = process.env.NEXT_PUBLIC_SUPABASE_KEY || "";

export const modePratinjau = !/^https:\/\//.test(URL_SB) || !KEY_SB;

export const POLA_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Asal pengunjung dari link bio: ?src=tiktok atau ?utm_source=ig */
export function ambilSumber(): string {
  if (typeof window === "undefined") return "langsung";
  const q = new URLSearchParams(window.location.search);
  let s = (q.get("src") || q.get("utm_source") || "").toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 40);
  try {
    if (s) sessionStorage.setItem("hela_src", s);
    else s = sessionStorage.getItem("hela_src") || "";
  } catch {}
  return s || "langsung";
}

export async function simpanEmail(nama: string, email: string, jenis: Jenis, setuju: boolean): Promise<void> {
  if (modePratinjau) {
    await new Promise((r) => setTimeout(r, 500));
    return;
  }
  const res = await fetch(`${URL_SB}/rest/v1/pendaftar`, {
    method: "POST",
    headers: { apikey: KEY_SB, "Content-Type": "application/json", Prefer: "return=minimal" },
    body: JSON.stringify({ nama, email, jenis, sumber: ambilSumber(), setuju_email: setuju }),
  });
  // 409 = email ini udah pernah daftar di tombol yang sama, anggap berhasil
  if (!res.ok && res.status !== 409) throw new Error(`Gagal nyimpen (${res.status})`);
}
