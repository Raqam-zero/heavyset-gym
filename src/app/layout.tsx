import type { Metadata } from "next";
import localFont from "next/font/local";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import "./globals.css";

const unbounded = localFont({
  src: [
    {
      path: "../../public/fonts/unbounded-800.woff2",
      weight: "800",
      style: "normal",
    },
    {
      path: "../../public/fonts/unbounded-900.woff2",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-unbounded",
  display: "swap",
});

const geist = localFont({
  src: [
    {
      path: "../../public/fonts/geist-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/geist-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/geist-600.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/geist-700.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-geist",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: [
    {
      path: "../../public/fonts/jetbrains-mono-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/jetbrains-mono-700.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Heavyset — Train heavy. Live loud.",
  description:
    "Coached strength, boxing and HIIT classes, 24/7 open gym and three locations. Book your first class free.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${unbounded.variable} ${geist.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#0a0a0a] text-[#f5f5f0] antialiased selection:bg-[#c6ff00] selection:text-[#0a0a0a]">
        <SmoothScroll />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
