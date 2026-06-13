import type { Metadata } from "next";
import { Geist, Inter } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Dooley Designs — Websites for small businesses",
  description:
    "I design and build fast, modern websites for small businesses — premium work and personal service from one person who actually picks up the phone. Based in Wilmington, NC.",
  keywords: "website design, small business websites, Wilmington NC web designer, web development",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
