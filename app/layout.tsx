import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const montserrat = localFont({
  src: "./fonts/montserrat.woff2",
  weight: "100 900",
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL) : undefined,
  title: "Jurnal Hela · Jurnal perasaan gratis, 2 menit sehari",
  description:
    'Jurnal perasaan gratis buat kamu yang sering bilang "aku gapapa", padahal lagi capek. Cukup 2 menit sehari, bisa langsung diisi di HP.',
  icons: { icon: "/gambar/ikon-32.png", apple: "/gambar/ikon-180.png" },
  openGraph: {
    title: 'Jurnal Hela, gratis buat kamu yang sering bilang "aku gapapa"',
    description: "Jurnal perasaan 31 hari. Cukup 2 menit sehari, bisa langsung diisi di HP.",
    images: ["/gambar/ikon-512.png"],
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#fdf5ef" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={montserrat.variable}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
