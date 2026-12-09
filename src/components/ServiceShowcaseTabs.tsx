"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Check, ShieldCheck } from "lucide-react";
import { SERVICE_DIVISIONS } from "@/data/siteData";
import { DynamicIcon } from "./MotionPrimitives";

export function ServiceShowcaseTabs() {
  const [activeId, setActiveId] = useState(SERVICE_DIVISIONS[0].id);
  const active = SERVICE_DIVISIONS.find((s) => s.id === activeId) || SERVICE_DIVISIONS[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
      {/* Left Rail: Numbered Division Index */}
      <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-slate-200 bg-stone-50/70 divide-y divide-slate-200">
        {SERVICE_DIVISIONS.map((srv, idx) => {
          const isActive = srv.id === activeId;
          const num = String(idx + 1).padStart(2, "0");
          return (
            <button
              key={srv.id}
              type="button"
              onClick={() => setActiveId(srv.id)}
              className={`w-full text-left px-5 py-4 flex items-center justify-between gap-3 transition-colors relative ${
                isActive ? "bg-white text-navy-900" : "text-slate-600 hover:bg-white/60 hover:text-navy-900"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeRailBar"
                  className="absolute left-0 top-0 bottom-0 w-1 bg-orange-500"
                  transition={{ type: "spring", stiffness: 400, damping: 35 }}
                />
              )}
              <div className="flex items-center gap-3.5 min-w-0">
                <span
                  className={`font-mono text-xs font-bold ${
                    isActive ? "text-orange-600" : "text-slate-400"
                  }`}
                >
                  {num}
                </span>
                <div className="min-w-0">
                  <div className="font-display font-bold text-sm truncate">
                    {srv.shortTitle}
                  </div>
                  <div className="text-[11px] text-slate-500 truncate mt-0.5">
                    {srv.sectors.slice(0, 2).join(" • ")}
                  </div>
                </div>
              </div>
              <DynamicIcon
                name={srv.iconName}
                className={`w-4 h-4 shrink-0 ${
                  isActive ? "text-orange-500" : "text-slate-400"
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Right Panel: Editorial Detail View */}
      <div className="lg:col-span-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 md:grid-cols-12 h-full"
          >
            {/* Image Column */}
            <div className="md:col-span-5 relative min-h-[260px] md:min-h-full bg-navy-900">
              <Image
                src={active.image}
                alt={active.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 space-y-1.5">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-orange-500 text-white text-[11px] font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {active.compliance}
                </div>
              </div>
            </div>

            {/* Content Column */}
            <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="text-[11px] font-mono font-semibold uppercase tracking-widest text-orange-600">
                  {active.tagline}
                </div>
                <h3 className="font-display text-2xl font-bold text-navy-900 leading-snug">
                  {active.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {active.description}
                </p>

                {/* Key Highlights */}
                <ul className="space-y-2 pt-1">
                  {active.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-navy-900 font-medium">
                      <Check className="w-4 h-4 text-orange-500 mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Deployed Roles */}
                <div className="pt-3 border-t border-slate-100">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2">
                    Roles Available
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {active.roles.map((role) => (
                      <span
                        key={role}
                        className="px-2.5 py-1 rounded bg-stone-50 border border-slate-200 text-navy-900 text-xs font-medium"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <Link
                  href={active.slug}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-navy-900 hover:text-orange-600 transition-colors"
                >
                  View Full Division Details
                  <ArrowUpRight className="w-4 h-4 text-orange-500" />
                </Link>
                <Link
                  href="/careers"
                  className="px-4 py-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold transition-colors"
                >
                  Apply for {active.shortTitle}
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
