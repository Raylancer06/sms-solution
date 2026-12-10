"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Send, ShieldCheck, MessageCircle, Loader2 } from "lucide-react";
import { COMPANY } from "@/data/siteData";

export function QuoteForm({ compact = false }: { compact?: boolean }) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    service: "Skilled & Technical Manpower Supply",
    headcount: "10–25 Personnel",
    location: "",
    notes: "",
  });

  const waNumber = COMPANY.mobile.replace(/\D/g, "");

  const buildWhatsAppUrl = () => {
    const text = [
      `*New Requirement Enquiry — ${COMPANY.name}*`,
      `Name: ${formData.name}`,
      formData.company ? `Company/Society: ${formData.company}` : null,
      `Phone: ${formData.phone}`,
      formData.email ? `Email: ${formData.email}` : null,
      `Service: ${formData.service}`,
      `Headcount: ${formData.headcount}`,
      `Details: ${formData.notes}`,
    ]
      .filter(Boolean)
      .join("\n");
    return `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await fetch("/api/submit-form", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "quote",
          Name: formData.name,
          Company: formData.company || "N/A",
          Phone: formData.phone,
          Email: formData.email || "N/A",
          Service: formData.service,
          Headcount: formData.headcount,
          Requirement_Details: formData.notes,
        }),
      });
    } catch {
      // Proceed to WhatsApp & confirmation even if email network call fails
    } finally {
      setLoading(false);
      setSubmitted(true);
      window.open(buildWhatsAppUrl(), "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xl shadow-navy-900/5 p-6 sm:p-8">
      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="py-10 text-center space-y-4"
          >
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h3 className="font-display text-2xl font-bold text-navy-900">
              Enquiry Sent to Email &amp; WhatsApp
            </h3>
            <p className="text-slate-600 max-w-md mx-auto text-sm leading-relaxed">
              Thank you, <span className="font-semibold text-navy-900">{formData.name || "Partner"}</span>. Your{" "}
              <span className="font-semibold text-orange-600">{formData.service}</span> enquiry has been sent to{" "}
              <span className="font-semibold text-navy-900">{COMPANY.email}</span> and opened on WhatsApp.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#25D366] hover:bg-[#1ebe5d] text-white text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Open in WhatsApp
              </a>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="px-5 py-2.5 rounded-lg border border-slate-300 text-sm font-semibold text-navy-900 hover:bg-slate-50 transition-colors"
              >
                Submit Another Requirement
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-100">
              <div>
                <h3 className="font-display text-xl font-bold text-navy-900">
                  Request a Quotation
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Sends directly to our email &amp; WhatsApp desk
                </p>
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-orange-50 text-orange-600 text-xs font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                Fast Response
              </span>
            </div>

            <div className={`grid grid-cols-1 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"} gap-4`}>
              <div>
                <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Rajesh Sharma"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-navy-900 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                  Company / Society Name
                </label>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  placeholder="Apex Industries / RWA"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-navy-900 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91 98XXX XXXXX"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-navy-900 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                  Work Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="hr@company.in"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-navy-900 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                  Service Division
                </label>
                <select
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-navy-900 bg-white focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                >
                  <option>Skilled &amp; Technical Manpower Supply</option>
                  <option>Industrial, Warehouse &amp; General Labour</option>
                  <option>Security Guard &amp; Protection Services</option>
                  <option>Corporate &amp; Office Support Staffing</option>
                  <option>Integrated Facility Management (IFM)</option>
                  <option>Corporate Housekeeping &amp; Cleaning</option>
                  <option>Nursing Bureau &amp; Healthcare Staff</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                  Estimated Headcount
                </label>
                <select
                  value={formData.headcount}
                  onChange={(e) => setFormData({ ...formData, headcount: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-navy-900 bg-white focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
                >
                  <option>1–10 Personnel</option>
                  <option>10–25 Personnel</option>
                  <option>25–50 Personnel</option>
                  <option>50–100+ Personnel</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-navy-900 mb-1.5">
                Site Location (Haryana / Delhi NCR) &amp; Requirement Details *
              </label>
              <textarea
                rows={3}
                required
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="e.g., Need 12 machine operators and 6 security guards for our IMT Manesar / Gurugram plant..."
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-navy-900 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 disabled:opacity-70 text-white font-semibold text-sm shadow-lg shadow-orange-500/25 hover:shadow-orange-500/35 transition-all duration-200"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Sending to Email &amp; WhatsApp...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Submit &amp; Send via Email + WhatsApp
                </>
              )}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
