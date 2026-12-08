import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppWidget } from "@/components/WhatsAppWidget";

export const metadata: Metadata = {
  title: {
    default: "Skilled Manpower Solution — Manpower, Labour & Facility Services in Delhi NCR",
    template: "%s | Skilled Manpower Solution",
  },
  description:
    "Skilled Manpower Solution provides skilled technicians, industrial & warehouse labour, corporate office support staff, housekeeping, nursing bureau, and facility management across Delhi, Burari, Noida, Delhi NCR & Pan-India.",
  keywords: [
    "Skilled Manpower Solution",
    "Manpower supply company in Delhi NCR",
    "Industrial labour supplier in Delhi",
    "Warehouse labour supply Noida",
    "Housekeeping services in Delhi NCR",
    "Nursing bureau in Delhi",
    "Facility management company",
    "Contractual manpower services",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Outfit:wght@500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900 antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppWidget />
      </body>
    </html>
  );
}
