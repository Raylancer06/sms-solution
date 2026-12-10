"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { COMPANY, SERVICE_DIVISIONS } from "@/data/siteData";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Utility Bar */}
      <div className="bg-navy-950 text-slate-200 text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between">
          <div className="flex items-center gap-4 truncate">
            <span className="inline-flex items-center gap-1.5 text-orange-400 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">Apply Today &amp; Get 100% Job Placement</span>
              <span className="sm:hidden">100% Job Placement</span>
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-orange-500" />
              Haryana (Gurugram, Faridabad, Manesar) &amp; Delhi NCR
            </span>
          </div>
          <div className="flex items-center gap-4 sm:gap-6 shrink-0">
            <a
              href={`tel:${COMPANY.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 font-mono text-white hover:text-orange-400 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-orange-500" />
              {COMPANY.phone}
            </a>
            <a
              href={`tel:${COMPANY.secondaryPhone.replace(/\s+/g, "")}`}
              className="hidden lg:inline-flex items-center gap-1.5 font-mono text-slate-300 hover:text-orange-400 transition-colors"
            >
              {COMPANY.secondaryPhone}
            </a>
            <a
              href={`mailto:${COMPANY.email}`}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-orange-400 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-orange-500" />
              {COMPANY.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav
        className={`transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg shadow-navy-900/5 border-b border-slate-200/80"
            : "bg-white border-b border-slate-200"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <div className="relative h-12 w-44 sm:w-52">
              <Image
                src="/logo.png"
                alt="SMS Solution — Skilled Manpower and Security Solution"
                fill
                className="object-contain object-left transition-transform duration-300 group-hover:scale-[1.02]"
                priority
              />
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            <Link
              href="/"
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                pathname === "/"
                  ? "text-orange-600 bg-orange-50"
                  : "text-navy-900 hover:text-orange-600 hover:bg-slate-50"
              }`}
            >
              Home
            </Link>

            <Link
              href="/about"
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                pathname === "/about"
                  ? "text-orange-600 bg-orange-50"
                  : "text-navy-900 hover:text-orange-600 hover:bg-slate-50"
              }`}
            >
              About Us
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                onClick={() => setServicesOpen((v) => !v)}
                className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  pathname.startsWith("/services")
                    ? "text-orange-600 bg-orange-50"
                    : "text-navy-900 hover:text-orange-600 hover:bg-slate-50"
                }`}
              >
                Services
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    servicesOpen ? "rotate-180 text-orange-500" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.18 }}
                    className="absolute left-0 top-full pt-2 w-80"
                  >
                    <div className="bg-white rounded-xl shadow-xl shadow-navy-900/10 border border-slate-200 p-2">
                      {SERVICE_DIVISIONS.map((srv) => (
                        <Link
                          key={srv.id}
                          href={srv.slug}
                          className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-orange-50/70 transition-colors group"
                        >
                          <div className="w-2 h-2 rounded-full bg-orange-500 mt-2 shrink-0 group-hover:scale-125 transition-transform" />
                          <div>
                            <div className="text-sm font-semibold text-navy-900 group-hover:text-orange-600">
                              {srv.shortTitle}
                            </div>
                            <div className="text-xs text-slate-500 line-clamp-1">
                              {srv.tagline}
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/industries"
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                pathname === "/industries"
                  ? "text-orange-600 bg-orange-50"
                  : "text-navy-900 hover:text-orange-600 hover:bg-slate-50"
              }`}
            >
              Industries
            </Link>

            <Link
              href="/careers"
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                pathname === "/careers"
                  ? "text-orange-600 bg-orange-50"
                  : "text-navy-900 hover:text-orange-600 hover:bg-slate-50"
              }`}
            >
              Careers
            </Link>

            <Link
              href="/contact"
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                pathname === "/contact"
                  ? "text-orange-600 bg-orange-50"
                  : "text-navy-900 hover:text-orange-600 hover:bg-slate-50"
              }`}
            >
              Contact
            </Link>
          </div>

          {/* Right CTA + Mobile Menu Button */}
          <div className="flex items-center gap-3">
            <Link
              href="/careers"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold shadow-md shadow-orange-500/20 hover:shadow-lg hover:shadow-orange-500/30 transition-all duration-200 hover:-translate-y-0.5"
            >
              Apply for 100% Job
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              type="button"
              aria-label="Toggle Menu"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden p-2 rounded-lg text-navy-900 hover:bg-slate-100 transition-colors"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden overflow-hidden bg-white border-t border-slate-200"
            >
              <div className="px-4 py-4 space-y-1">
                <Link href="/" className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-navy-900 hover:bg-slate-50">
                  Home
                </Link>
                <Link href="/about" className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-navy-900 hover:bg-slate-50">
                  About Us
                </Link>
                <div className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                  Our Services
                </div>
                <div className="pl-3 space-y-1 border-l-2 border-orange-500/40 ml-3">
                  {SERVICE_DIVISIONS.map((srv) => (
                    <Link
                      key={srv.id}
                      href={srv.slug}
                      className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:text-orange-600 hover:bg-orange-50/50"
                    >
                      {srv.shortTitle}
                    </Link>
                  ))}
                </div>
                <Link href="/industries" className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-navy-900 hover:bg-slate-50">
                  Industries We Serve
                </Link>
                <Link href="/careers" className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-navy-900 hover:bg-slate-50">
                  Careers &amp; Registration
                </Link>
                <Link href="/contact" className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-navy-900 hover:bg-slate-50">
                  Contact Us
                </Link>
                <div className="pt-3">
                  <Link
                    href="/contact"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-orange-500 text-white text-sm font-semibold"
                  >
                    Request Free Quotation
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
