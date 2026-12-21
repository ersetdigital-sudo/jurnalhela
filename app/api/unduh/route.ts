import { tokenSah } from "@/lib/unduh";

// Kirim PDF dari bucket Supabase privat, hanya kalau token-nya sah dan belum kedaluwarsa.
const URL_SB = (process.env.NEXT_PUBLIC_SUPABASE_URL || "").replace(/\/+$/, "");
const KEY = process.env.SUPABASE_SERVICE_KEY || "";

export async function GET(req: Request) {
  const t = new URL(req.url).searchParams.get("t") || "";
  if (!tokenSah(t)) {
    return new Response("Link unduhnya sudah kedaluwarsa atau tidak valid. Daftar lagi di jurnalhela.my.id ya.", {
      status: 403,
      headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
    });
  }
  if (!URL_SB || !KEY) return new Response("Belum siap.", { status: 503 });

  const r = await fetch(`${URL_SB}/storage/v1/object/pdf/Jurnal-Hela.pdf`, {
    headers: { apikey: KEY, Authorization: `Bearer ${KEY}` },
  });
  if (!r.ok) return new Response("Berkas tidak ditemukan.", { status: 502 });

  return new Response(await r.arrayBuffer(), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="Jurnal-Hela.pdf"',
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
