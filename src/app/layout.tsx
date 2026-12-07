import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppWidget } from "@/components/WhatsAppWidget";

export const metadata: Metadata = {
  title: {
    default: "SMS Solution — Manpower Supply & Security Services in Noida | Delhi NCR",
    template: "%s | SMS Solution",
  },
  description:
    "Looking for reliable manpower supply and security services in Noida and Delhi NCR? SMS Solution (Skilled Manpower and Security Solution) provides skilled and unskilled manpower, trained security guards, housekeeping staff, nursing personnel, facility management, and industrial staffing solutions.",
  keywords: [
    "Manpower supply company in Noida",
    "Security agency in Noida",
    "Security guard services in Delhi NCR",
    "Manpower consultancy in Greater Noida",
    "Housekeeping services in Noida",
    "Nursing bureau in Noida",
    "Industrial manpower supplier",
    "Corporate manpower services",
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
