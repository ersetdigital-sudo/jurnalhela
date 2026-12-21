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

/** Mengembalikan link unduh PDF bertanda tangan (jenis "pdf") dari server. */
export async function simpanEmail(nama: string, email: string, jenis: Jenis, setuju: boolean): Promise<string | null> {
  if (modePratinjau) {
    await new Promise((r) => setTimeout(r, 500));
    return null;
  }
  // Lewat server sendiri (/api/daftar): dia yang nyimpan ke Supabase dan ngirim email sambutan.
  // Duplikat dibalas ok:true oleh server, jadi cukup cek res.ok.
  const res = await fetch("/api/daftar", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nama, email, jenis, sumber: ambilSumber(), setuju }),
  });
  if (!res.ok) throw new Error(`Gagal nyimpen (${res.status})`);
  return ((await res.json()) as { unduh?: string | null }).unduh ?? null;
}
