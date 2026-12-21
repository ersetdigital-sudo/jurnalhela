import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = 'Jurnal Hela: jurnal perasaan PDF gratis buat kamu yang sering bilang "aku gapapa"';
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const WARNA = ["#f5c451", "#74c29a", "#7fa2e6", "#b08ed8", "#e5675e", "#b2a8a6"];

// Gambar pratinjau link (WhatsApp, IG, TikTok bio, X). Font bawaan, tanpa file tambahan.
export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "linear-gradient(135deg,#fdf5ef,#fed0ce)", color: "#2e2327" }}>
        <div style={{ display: "flex", fontSize: 44, fontWeight: 800, color: "#c45c67" }}>Hela</div>
        <div style={{ display: "flex", marginTop: 24, fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>Jurnal perasaan gratis, 2 menit sehari</div>
        <div style={{ display: "flex", marginTop: 28, fontSize: 34, color: "#7a3552" }}>PDF 31 hari buat kamu yang sering bilang "aku gapapa"</div>
        <div style={{ display: "flex", marginTop: 48, gap: 16 }}>
          {WARNA.map((w) => (
            <div key={w} style={{ width: 56, height: 56, borderRadius: 16, background: w }} />
          ))}
        </div>
      </div>
    ),
    size,
  );
}
