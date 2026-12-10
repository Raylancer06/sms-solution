import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, ShieldCheck, ArrowUpRight } from "lucide-react";
import { COMPANY, SERVICE_DIVISIONS } from "@/data/siteData";

export function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-5">
            <div className="bg-white rounded-xl p-3 inline-block shadow-md">
              <div className="relative h-12 w-48">
                <Image
                  src="/logo.png"
                  alt="SMS Solution — Skilled Manpower and Security Solution"
                  fill
                  className="object-contain object-left"
                />
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              {COMPANY.fullName} delivers skilled technicians, industrial &amp; warehouse labour, corporate office support, housekeeping, nursing bureau, and integrated facility management across Delhi NCR and Pan-India.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-orange-400">
              <ShieldCheck className="w-4 h-4" />
              100% EPF, ESIC &amp; CLRA Compliant
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display text-white font-semibold text-base mb-5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-orange-500" />
              Service Divisions
            </h3>
            <ul className="space-y-3 text-sm">
              {SERVICE_DIVISIONS.map((srv) => (
                <li key={srv.id}>
                  <Link
                    href={srv.slug}
                    className="inline-flex items-center gap-1 text-slate-400 hover:text-orange-400 transition-colors"
                  >
                    {srv.shortTitle}
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-white font-semibold text-base mb-5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-orange-500" />
              Company &amp; Sectors
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/about" className="text-slate-400 hover:text-orange-400 transition-colors">
                  About SMS Solution
                </Link>
              </li>
              <li>
                <Link href="/industries" className="text-slate-400 hover:text-orange-400 transition-colors">
                  Industries We Serve
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-slate-400 hover:text-orange-400 transition-colors">
                  Careers &amp; Candidate Registration
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-400 hover:text-orange-400 transition-colors">
                  Request a Free Quotation
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-white font-semibold text-base mb-5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-orange-500" />
              Deployment Desk
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-orange-500 mt-1 shrink-0" />
                <span className="text-slate-400">{COMPANY.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-orange-500 shrink-0" />
                <div className="font-mono text-white">
                  <a href={`tel:${COMPANY.phone.replace(/\s+/g, "")}`} className="hover:text-orange-400 block">
                    {COMPANY.phone}
                  </a>
                  <a href={`tel:${COMPANY.secondaryPhone.replace(/\s+/g, "")}`} className="hover:text-orange-400 text-xs text-slate-400 block">
                    {COMPANY.secondaryPhone} (24/7 Desk)
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-orange-500 shrink-0" />
                <a href={`mailto:${COMPANY.email}`} className="text-slate-300 hover:text-orange-400">
                  {COMPANY.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
          </p>
          <p className="text-center">
            Serving {COMPANY.coverage}
          </p>
          <p className="text-slate-400">
            Designed &amp; Developed by{" "}
            <a
              href="https://raylancer.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-400 hover:text-orange-300 font-semibold underline underline-offset-2"
            >
              Raylancer Services
            </a>{" "}
            (raylancer.com)
          </p>
        </div>
      </div>
    </footer>
  );
}
