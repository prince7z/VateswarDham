import type { Metadata } from "next";
import {
  Hind,
  Inter,
  Libre_Baskerville,
  Tiro_Devanagari_Hindi,
} from "next/font/google";
import "./globals.css";

const hind = Hind({
  variable: "--font-hindi-ui",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const inter = Inter({
  variable: "--font-english-ui",
  subsets: ["latin"],
});

const tiro = Tiro_Devanagari_Hindi({
  variable: "--font-hindi-display",
  subsets: ["devanagari", "latin"],
  weight: "400",
});

const libre = Libre_Baskerville({
  variable: "--font-english-display",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "वातेश्वरधाम | Vateshwar Dham",
    template: "%s | वातेश्वरधाम",
  },
  description:
    "Vateshwar Dham Mandir, Pipariya, Jabalpur - Ram Bhakti, Hanuman Lala and community seva.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="hi" className={`${hind.variable} ${inter.variable} ${tiro.variable} ${libre.variable}`}>
      <body>{children}</body>
    </html>
  );
}
