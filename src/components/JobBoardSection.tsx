"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, MapPin, Clock, BadgeCheck } from "lucide-react";
import { OPEN_POSITIONS } from "@/data/siteData";

const FILTERS = [
  { id: "all", label: "All Openings" },
  { id: "skilled", label: "Skilled Trades" },
  { id: "labour", label: "Factory & Warehouse Labour" },
  { id: "office", label: "Office, Housekeeping & Care" },
];

function matchesFilter(id: string, filter: string) {
  if (filter === "all") return true;
  if (filter === "skilled") return id === "tech-mep" || id === "ind-op";
  if (filter === "labour") return id === "wh-labour" || id === "const-labour" || id === "ind-op";
  if (filter === "office") return id === "office-sup" || id === "hk-nurse";
  return true;
}

export function JobBoardSection() {
  const [filter, setFilter] = useState("all");
  const filtered = OPEN_POSITIONS.filter((j) => matchesFilter(j.id, filter));

  return (
    <div className="space-y-6">
      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div className="flex flex-wrap items-center gap-2">
          {FILTERS.map((f) => {
            const active = f.id === filter;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                  active
                    ? "bg-navy-900 text-white"
                    : "bg-white border border-slate-200 text-slate-700 hover:border-slate-300"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
        <div className="text-xs font-mono text-slate-500">
          Showing {filtered.length} active roles &bull; Zero registration fee
        </div>
      </div>

      {/* Structured Job Directory List */}
      <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200 overflow-hidden">
        <AnimatePresence mode="popLayout">
          {filtered.map((job) => (
            <motion.div
              key={job.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="p-5 sm:px-7 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-stone-50/80 transition-colors"
            >
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="font-display text-base sm:text-lg font-bold text-navy-900">
                    {job.title}
                  </h3>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold">
                    <BadgeCheck className="w-3 h-3" />
                    {job.badge}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-orange-500" />
                    {job.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-orange-500" />
                    {job.experience}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 shrink-0">
                <div className="text-left lg:text-right">
                  <div className="font-mono text-xs sm:text-sm font-bold text-navy-900">
                    {job.salary}
                  </div>
                  <div className="text-[11px] text-slate-500">{job.type}</div>
                </div>
                <Link
                  href={`/careers?role=${encodeURIComponent(job.title)}`}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold transition-colors"
                >
                  Apply &amp; Get 100% Job
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
