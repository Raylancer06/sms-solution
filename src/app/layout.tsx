import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppWidget } from "@/components/WhatsAppWidget";

export const metadata: Metadata = {
  title: {
    default: "Skilled Manpower and Security Solution — Jobs & Workforce in Haryana & Delhi NCR",
    template: "%s | Skilled Manpower and Security Solution",
  },
  description:
    "Skilled Manpower and Security Solution provides 100% job placement for skilled technicians, factory & warehouse labour, security guards, office staff, housekeeping, and nursing bureau across Haryana (Gurugram, Faridabad, Manesar, Sonipat) and Delhi NCR.",
  keywords: [
    "Skilled Manpower and Security Solution",
    "Manpower jobs in Haryana",
    "Labour jobs in Delhi NCR",
    "Security guard agency in Gurugram and Faridabad",
    "Factory helper jobs in Manesar and Noida",
    "Warehouse packer jobs in Haryana",
    "Security guard jobs in Delhi NCR",
    "Facility management and housekeeping Haryana",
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
