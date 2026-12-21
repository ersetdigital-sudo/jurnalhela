import { createHmac, timingSafeEqual } from "node:crypto";

// Link unduh bertanda tangan: "<kedaluwarsa>.<tanda tangan>". Dibuat server setelah orang daftar,
// dicek di /api/unduh. PDF-nya sendiri ada di bucket Supabase privat, bukan di repo.

const SECRET = process.env.UNDUH_SECRET || "";
export const MASA_BERLAKU_DETIK = 30 * 24 * 3600;

const tandai = (exp: string) => createHmac("sha256", SECRET).update(exp).digest("base64url");

export const unduhSiap = SECRET.length >= 32;

export function buatToken(): string {
  const exp = String(Math.floor(Date.now() / 1000) + MASA_BERLAKU_DETIK);
  return `${exp}.${tandai(exp)}`;
}

export function tokenSah(token: string): boolean {
  if (!unduhSiap) return false;
  const [exp, sig] = token.split(".");
  if (!exp || !sig || !/^\d+$/.test(exp) || Number(exp) < Date.now() / 1000) return false;
  const a = Buffer.from(sig);
  const b = Buffer.from(tandai(exp));
  return a.length === b.length && timingSafeEqual(a, b);
}
