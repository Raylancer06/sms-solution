"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { SERVICE_DIVISIONS } from "@/data/siteData";
import { DynamicIcon } from "./MotionPrimitives";

export function ServiceShowcaseTabs() {
  const [activeId, setActiveId] = useState(SERVICE_DIVISIONS[0].id);
  const active = SERVICE_DIVISIONS.find((s) => s.id === activeId) || SERVICE_DIVISIONS[0];

  return (
    <div className="space-y-8">
      {/* Interactive Pill Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        {SERVICE_DIVISIONS.map((srv) => {
          const isActive = srv.id === activeId;
          return (
            <button
              key={srv.id}
              type="button"
              onClick={() => setActiveId(srv.id)}
              className={`relative inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                isActive
                  ? "text-white shadow-md shadow-navy-900/15"
                  : "text-navy-900 bg-white border border-slate-200 hover:border-orange-300 hover:bg-orange-50/50"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="activeServiceTab"
                  className="absolute inset-0 rounded-xl bg-navy-900 -z-0"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <DynamicIcon
                  name={srv.iconName}
                  className={`w-4 h-4 ${isActive ? "text-orange-400" : "text-orange-500"}`}
                />
                {srv.shortTitle}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Division Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="bg-white rounded-2xl border border-slate-200 shadow-xl shadow-navy-900/5 overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Image Side */}
            <div className="lg:col-span-5 relative min-h-[280px] lg:min-h-[420px] bg-navy-900">
              <Image
                src={active.image}
                alt={active.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 space-y-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500 text-white text-xs font-semibold shadow">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {active.compliance}
                </span>
                <p className="text-white/90 text-xs font-medium">
                  Sectors: {active.sectors.join(" • ")}
                </p>
              </div>
            </div>

            {/* Content Side */}
            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-600">
                  <DynamicIcon name={active.iconName} className="w-4 h-4" />
                  {active.tagline}
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">
                  {active.title}
                </h3>
                <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                  {active.description}
                </p>

                {/* Highlights */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {active.highlights.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100"
                    >
                      <CheckCircle2 className="w-4 h-4 text-orange-500 mt-0.5 shrink-0" />
                      <span className="text-xs sm:text-sm font-medium text-navy-900">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Deployed Roles */}
                <div className="pt-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                    Key Deployed Roles
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {active.roles.map((role) => (
                      <span
                        key={role}
                        className="px-3 py-1.5 rounded-lg bg-navy-50 text-navy-900 border border-navy-100 text-xs font-semibold"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-4">
                <Link
                  href={active.slug}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5"
                >
                  Explore {active.shortTitle}
                  <ArrowRight className="w-4 h-4 text-orange-400" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-orange-500 text-orange-600 hover:bg-orange-50 text-sm font-semibold transition-colors"
                >
                  Request Deployment Quote
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
