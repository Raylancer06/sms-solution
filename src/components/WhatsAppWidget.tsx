"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, ShieldCheck } from "lucide-react";
import { COMPANY } from "@/data/siteData";

const QUICK_TOPICS = [
  "Apply for Skilled / Labour Job (100% Job)",
  "Apply for Security Guard Job (100% Job)",
  "Warehouse / Factory Helper Job in Haryana & NCR",
  "Hire Manpower / Security for Company",
];

export function WhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState(
    "Hello Skilled Manpower and Security Solution, I want to apply for a job (100% placement)."
  );

  // Strip non-digits for wa.me link (e.g. +91 98100 45678 -> 919810045678)
  const waNumber = COMPANY.mobile.replace(/\D/g, "");

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const url = `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.95 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="w-[330px] sm:w-[360px] rounded-2xl bg-white border border-slate-200 shadow-2xl shadow-navy-900/20 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-navy-900 text-white px-4 py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0 shadow">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-display font-bold text-sm flex items-center gap-1.5">
                    {COMPANY.name}
                    <span className="w-2 h-2 rounded-full bg-[#25D366] inline-block" />
                  </div>
                  <div className="text-[11px] text-slate-300">
                    24/7 Deployment Desk &bull; Replies fast
                  </div>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close WhatsApp chat"
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="p-4 bg-slate-50 space-y-3">
              <div className="bg-white border border-slate-200 rounded-xl rounded-tl-none p-3 text-xs text-slate-700 leading-relaxed shadow-sm">
                <p className="font-semibold text-navy-900 mb-1">
                  Namaste! Welcome to {COMPANY.name}.
                </p>
                <p>
                  Select a service or type your manpower, security, or facility requirement below to connect directly on WhatsApp.
                </p>
              </div>

              {/* Quick Topic Chips */}
              <div className="flex flex-wrap gap-1.5">
                {QUICK_TOPICS.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() =>
                      setMessage(
                        `Hello SMS Solution, I am enquiring about: ${topic}. Please share details.`
                      )
                    }
                    className="px-2.5 py-1 rounded-full bg-white border border-slate-200 hover:border-orange-400 hover:bg-orange-50 text-[11px] font-semibold text-navy-900 transition-colors"
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>

            {/* Message Input */}
            <form onSubmit={handleSend} className="p-3 bg-white border-t border-slate-200 space-y-2.5">
              <textarea
                rows={2}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your requirement..."
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs text-navy-900 focus:outline-none focus:border-[#25D366] focus:ring-2 focus:ring-[#25D366]/20 resize-none"
              />
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 text-[10px] text-slate-400 font-medium">
                  <ShieldCheck className="w-3.5 h-3.5 text-orange-500" />
                  Direct WhatsApp Support
                </span>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-bold shadow-md shadow-[#25D366]/25 transition-all"
                >
                  <Send className="w-3.5 h-3.5" />
                  Start Chat
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Launcher Button */}
      <motion.button
        type="button"
        aria-label="Open WhatsApp Chatbox"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => setOpen((v) => !v)}
        className="relative group inline-flex items-center gap-2.5 px-4 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold text-sm shadow-xl shadow-[#25D366]/35 transition-colors"
      >
        <span className="absolute -inset-1 rounded-full bg-[#25D366]/30 animate-ping pointer-events-none" />
        <MessageCircle className="w-5 h-5 relative z-10" />
        <span className="hidden sm:inline relative z-10 pr-0.5">
          {open ? "Close Chat" : "WhatsApp Us"}
        </span>
      </motion.button>
    </div>
  );
}
