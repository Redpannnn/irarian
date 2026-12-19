import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
  Great_Vibes,
  Cormorant_Garamond,
} from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const greatVibes = Great_Vibes({
  weight: "400",
  variable: "--font-great-vibes",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "The Wedding of Vidi & Hening | 10 Juli 2027",
  description:
    "Undangan pernikahan Vidi & Hening — Sabtu, 10 Juli 2027. Kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan memberikan doa restu.",
  openGraph: {
    title: "The Wedding of Vidi & Hening",
    description:
      "Kami mengundang Bapak/Ibu/Saudara/i untuk hadir di hari bahagia kami — Sabtu, 10 Juli 2027.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${greatVibes.variable} ${cormorant.variable} antialiased bg-[#efe6d6] text-foreground`}
      >
        {children}
        <Toaster position="top-center" richColors closeButton />
      </body>
    </html>
  );
}
