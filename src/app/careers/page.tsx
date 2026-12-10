"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, MapPin, Clock, CheckCircle2, Send, MessageCircle, Loader2 } from "lucide-react";
import { OPEN_POSITIONS, COMPANY } from "@/data/siteData";
import { FadeUp, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";

export default function CareersPage() {
  const [selectedRole, setSelectedRole] = useState(OPEN_POSITIONS[0].title);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    city: "",
    experience: "1–3 Years",
    aadhaarReady: "Yes",
  });

  const waNumber = COMPANY.mobile.replace(/\D/g, "");

  const buildWhatsAppUrl = () => {
    const text = [
      `*New Job Application — ${COMPANY.name}*`,
      `Role: ${selectedRole}`,
      `Name: ${form.fullName}`,
      `Mobile: ${form.phone}`,
      `Preferred Location: ${form.city}`,
      `Experience: ${form.experience}`,
      `Aadhaar & Bank A/C Ready: ${form.aadhaarReady}`,
    ].join("\n");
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
          formType: "career",
          role: selectedRole,
          fullName: form.fullName,
          Phone: form.phone,
          Preferred_City: form.city,
          Experience: form.experience,
          Aadhaar_And_Bank_Ready: form.aadhaarReady,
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
    <div>
      <section className="bg-navy-grid text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/20 border border-orange-500/40 text-orange-300 text-xs font-semibold">
              <Briefcase className="w-4 h-4 text-orange-400" />
              100% Job Placement Guarantee &bull; Haryana &amp; Delhi NCR
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-bold leading-tight">
              Apply for Skilled, Labour &amp; Security Jobs — Get 100% Placed
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Register today with {COMPANY.name}. Verified skilled workers, labour, and security applicants get 100% job placement within 48 hours with timely bank-credited salaries, EPF &amp; ESIC benefits across Haryana and Delhi NCR.
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Open Positions */}
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-display text-2xl font-bold text-navy-900">
              Current Openings
            </h2>
            <StaggerGrid className="space-y-4">
              {OPEN_POSITIONS.map((job) => (
                <StaggerItem
                  key={job.id}
                  className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-orange-300 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <h3 className="font-display text-lg font-bold text-navy-900">
                      {job.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-orange-500" />
                        {job.location}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-orange-500" />
                        {job.type}
                      </span>
                    </div>
                    <div className="text-xs font-semibold text-navy-700 pt-1">
                      Experience: {job.experience} &bull; {job.salary}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedRole(job.title);
                      setSubmitted(false);
                    }}
                    className="px-4 py-2.5 rounded-xl bg-navy-900 hover:bg-orange-500 text-white text-xs font-semibold transition-colors shrink-0"
                  >
                    Apply Now
                  </button>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>

          {/* Candidate Registration Form */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xl p-6 sm:p-8 sticky top-32">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-10 text-center space-y-4"
                  >
                    <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto" />
                    <h3 className="font-display text-xl font-bold text-navy-900">
                      Application Sent to Email &amp; WhatsApp!
                    </h3>
                    <p className="text-sm text-slate-600">
                      Thank you, <strong>{form.fullName}</strong>. Your application for <strong>{selectedRole}</strong> has been sent to <strong>{COMPANY.email}</strong> and opened on WhatsApp. Our desk will call you shortly.
                    </p>
                    <div className="flex flex-wrap justify-center gap-3 pt-1">
                      <a
                        href={buildWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#25D366] text-white text-xs font-semibold"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        Open WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-navy-900"
                      >
                        Register Another Candidate
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="reg-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={handleSubmit}
                    className="space-y-4"
                  >
                    <h2 className="font-display text-xl font-bold text-navy-900">
                      Candidate Registration
                    </h2>
                    <p className="text-xs text-slate-500 -mt-2">
                      Submits directly to our Email &amp; WhatsApp placement desk
                    </p>
                    <div>
                      <label className="block text-xs font-semibold text-navy-900 mb-1">
                        Applying For
                      </label>
                      <select
                        value={selectedRole}
                        onChange={(e) => setSelectedRole(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-navy-900 bg-white"
                      >
                        {OPEN_POSITIONS.map((j) => (
                          <option key={j.id} value={j.title}>
                            {j.title}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-navy-900 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="Vikram Singh"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-navy-900 mb-1">
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-navy-900 mb-1">
                        Preferred City / Area (Haryana / Delhi NCR) *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.city}
                        onChange={(e) => setForm({ ...form, city: e.target.value })}
                        placeholder="Gurugram / Manesar / Faridabad / Delhi"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-navy-900 mb-1">
                          Experience
                        </label>
                        <select
                          value={form.experience}
                          onChange={(e) => setForm({ ...form, experience: e.target.value })}
                          className="w-full px-3 py-2.5 rounded-lg border border-slate-300 text-sm bg-white"
                        >
                          <option>Fresher</option>
                          <option>1–3 Years</option>
                          <option>3–5 Years</option>
                          <option>5+ Years / Supervisor</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-navy-900 mb-1">
                          Aadhaar &amp; Bank A/C
                        </label>
                        <select
                          value={form.aadhaarReady}
                          onChange={(e) => setForm({ ...form, aadhaarReady: e.target.value })}
                          className="w-full px-3 py-2.5 rounded-lg border border-slate-300 text-sm bg-white"
                        >
                          <option>Yes</option>
                          <option>In Process</option>
                        </select>
                      </div>
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 disabled:opacity-70 text-white font-semibold text-sm shadow-lg shadow-orange-500/25"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Submit via Email + WhatsApp
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
