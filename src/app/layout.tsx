import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const geistSans = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sponnect Exploration | Curated Travel Experiences",
  description:
    "Sponnect Exploration designs handcrafted travel itineraries across mountains, coasts, deserts, and cities with a focus on slow, meaningful journeys.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-[#1f2126] text-slate-100 antialiased`}
      >
        <div className="flex min-h-screen flex-col bg-gradient-to-b from-[#1f2126] via-[#181a20] to-[#111827]">
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
