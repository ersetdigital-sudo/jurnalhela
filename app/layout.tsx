import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { URL_SITUS } from "@/lib/situs";
import "./globals.css";

const montserrat = localFont({
  src: "./fonts/montserrat.woff2",
  weight: "100 900",
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(URL_SITUS),
  title: { default: "Jurnal Hela · Jurnal perasaan PDF gratis, 2 menit sehari", template: "%s · Jurnal Hela" },
  description:
    'Jurnal perasaan PDF gratis buat kamu yang sering bilang "aku gapapa", padahal lagi capek. 31 hari, 2 menit sehari, bisa diisi di HP atau dicetak A5.',
  applicationName: "Jurnal Hela",
  keywords: ["jurnal perasaan", "jurnal mood", "mood tracker", "jurnal harian PDF", "jurnal gratis", "kesehatan mental", "self care", "Hela"],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  icons: { icon: "/gambar/ikon-32.png", apple: "/gambar/ikon-180.png" },
  openGraph: {
    title: 'Jurnal Hela, gratis buat kamu yang sering bilang "aku gapapa"',
    description: "Jurnal perasaan 31 hari. Cukup 2 menit sehari, bisa langsung diisi di HP.",
    url: "/",
    siteName: "Jurnal Hela",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: 'Jurnal Hela, gratis buat kamu yang sering bilang "aku gapapa"',
    description: "Jurnal perasaan 31 hari. Cukup 2 menit sehari, bisa langsung diisi di HP.",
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
