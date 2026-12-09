"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Phone,
  MapPin,
  Clock,
  BadgeCheck,
} from "lucide-react";
import {
  COMPANY,
  HERO_STATS,
  INDUSTRIES,
  WORKFLOW_STEPS,
  COMPLIANCE_PILLARS,
  WORKER_PLACEMENT_STEPS,
} from "@/data/siteData";
import {
  FadeUp,
  AnimatedCounter,
  DynamicIcon,
} from "@/components/MotionPrimitives";
import { ServiceShowcaseTabs } from "@/components/ServiceShowcaseTabs";
import { JobBoardSection } from "@/components/JobBoardSection";
import { QuoteForm } from "@/components/QuoteForm";

export default function HomePage() {
  return (
    <div>
      {/* 1. EDITORIAL HERO SECTION */}
      <section className="bg-navy-grid text-white relative overflow-hidden border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Typographic Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="border-l-4 border-orange-500 pl-4 space-y-1">
                <div className="font-mono text-xs uppercase tracking-widest text-orange-400 font-semibold">
                  Delhi NCR &bull; Burari &bull; Noida &bull; Pan-India
                </div>
                <div className="text-sm text-slate-300 font-medium">
                  100% Job Placement When You Apply &bull; Zero Registration Fee
                </div>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold leading-[1.08] tracking-tight">
                Skilled &amp; Labour Jobs.{" "}
                <span className="text-orange-400">Apply Today.</span>{" "}
                Get 100% Placed.
              </h1>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
                <strong className="text-white">{COMPANY.name}</strong> connects electricians, welders, fitters, machine operators, warehouse packers, and factory helpers with{" "}
                <strong className="text-white">verified jobs within 48 hours</strong>—and supplies reliable, KYC-verified manpower to companies.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  href="/careers"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm shadow-lg shadow-orange-500/25 transition-all duration-200"
                >
                  Apply Now — Get 100% Job
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="#quote"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm transition-colors"
                >
                  Hire Manpower / Labour
                </Link>
              </div>

              {/* Clean Grounded Trade Strip */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-300 font-medium">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-orange-400" />
                  100% Job Placement Guarantee
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-orange-400" />
                  Timely Bank Salary + PF / ESIC
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-orange-400" />
                  48-Hr Fast Joining
                </span>
              </div>
            </motion.div>

            {/* Right Framed Photo Composition */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <div className="rounded-xl overflow-hidden border border-white/15 bg-navy-950 shadow-2xl">
                <div className="relative h-[300px] sm:h-[360px]">
                  <Image
                    src="/images/hero-skilled-labour.jpg"
                    alt="Skilled Indian technicians, welders, and warehouse labour workforce"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="px-5 py-3.5 bg-navy-950 border-t border-white/10 flex items-center justify-between gap-3">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-orange-400">
                      Active Recruitment Desk
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-white">
                      Burari, New Delhi &bull; +91 81781 80027
                    </div>
                  </div>
                  <Link
                    href="/careers"
                    className="px-3 py-1.5 rounded bg-orange-500/20 border border-orange-500/40 text-orange-300 hover:bg-orange-500 hover:text-white text-xs font-semibold transition-colors shrink-0"
                  >
                    Register Free
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. SWISS-GRID STATS STRIP */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
            {HERO_STATS.map((stat, idx) => (
              <FadeUp key={stat.label} delay={idx * 0.06} className="py-7 px-4 sm:px-6 first:pl-0">
                <div className="font-display text-3xl sm:text-4xl font-extrabold text-navy-900">
                  <span className="text-orange-500">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </span>
                </div>
                <div className="text-xs sm:text-sm font-semibold text-slate-600 mt-1">
                  {stat.label}
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* LIVE TICKER */}
      <div className="bg-navy-900 text-white/90 py-2.5 overflow-hidden border-b border-white/10">
        <div className="animate-marquee flex items-center gap-10 text-[11px] font-mono font-semibold tracking-wider uppercase whitespace-nowrap">
          {[
            "Get 100% Job If You Apply",
            "Electrician • Welder • Fitter • CNC Operator",
            "Warehouse Packers & Loaders Needed",
            "Zero Registration Fee",
            "48-Hr Fast Joining in Delhi NCR",
            "EPF & ESIC Benefits",
            "Get 100% Job If You Apply",
            "Electrician • Welder • Fitter • CNC Operator",
            "Warehouse Packers & Loaders Needed",
            "Zero Registration Fee",
            "48-Hr Fast Joining in Delhi NCR",
          ].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* 3. INTERACTIVE JOB BOARD (REPLACES GENERIC CARD GRID) */}
      <section className="py-16 lg:py-20 bg-stone-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <FadeUp className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="font-mono text-xs font-bold uppercase tracking-widest text-orange-600">
                Immediate Hiring &bull; 100% Job Placement
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900">
                Active Skilled &amp; Labour Job Openings
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Filter by trade or category and apply directly. Verified applicants receive 100% job placement support across Delhi NCR.
              </p>
            </div>
            <Link
              href="/careers"
              className="inline-flex items-center gap-2 text-sm font-bold text-navy-900 hover:text-orange-600 transition-colors shrink-0"
            >
              Open Full Candidate Form
              <ArrowUpRight className="w-4 h-4 text-orange-500" />
            </Link>
          </FadeUp>

          <JobBoardSection />
        </div>
      </section>

      {/* 4. EDITORIAL 3-STEP PLACEMENT SPLIT */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <FadeUp className="lg:col-span-5">
            <div className="rounded-xl overflow-hidden border border-slate-200 shadow-lg bg-white">
              <div className="relative h-72 sm:h-96">
                <Image
                  src="/images/job-placement-desk.jpg"
                  alt="Skilled worker receiving confirmed job joining letter at placement desk"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4 bg-navy-900 text-white flex items-center justify-between">
                <div>
                  <div className="font-mono text-[11px] text-orange-400 uppercase">
                    Zero Registration Fee
                  </div>
                  <div className="text-sm font-semibold">
                    100% Job Placement for Verified Applicants
                  </div>
                </div>
                <BadgeCheck className="w-6 h-6 text-orange-400 shrink-0" />
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={0.1} className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <div className="font-mono text-xs font-bold uppercase tracking-widest text-orange-600">
                How Workers Get Placed
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900 leading-tight">
                Apply Once &amp; Get 100% Job Placement in 3 Simple Steps
              </h2>
            </div>

            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {WORKER_PLACEMENT_STEPS.map((s) => (
                <div key={s.step} className="py-5 flex items-start gap-5">
                  <span className="font-mono text-2xl font-extrabold text-orange-500 shrink-0 leading-none pt-0.5">
                    {s.step}
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-navy-900 text-base sm:text-lg">
                      {s.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                      {s.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/careers"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold shadow-sm"
              >
                Start Free Job Registration
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-navy-900 hover:text-orange-600"
              >
                About Our Placement Center
                <ArrowUpRight className="w-4 h-4 text-orange-500" />
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* 5. SIX WORKFORCE & JOB DIVISIONS (EDITORIAL MATRIX) */}
      <section id="services" className="py-16 lg:py-24 bg-stone-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <FadeUp className="max-w-2xl space-y-2">
            <div className="font-mono text-xs font-bold uppercase tracking-widest text-orange-600">
              Workforce &amp; Job Divisions
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900">
              Six Specialized Manpower &amp; Labour Divisions
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Select any division on the left to inspect available roles, compliance coverage, and sector deployments.
            </p>
          </FadeUp>

          <ServiceShowcaseTabs />
        </div>
      </section>

      {/* 6. SWISS-GRID INDUSTRIES (NO REPETITIVE ROUNDED BUBBLES) */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <FadeUp className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="font-mono text-xs font-bold uppercase tracking-widest text-orange-600">
                Where Our Workforce Operates
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900">
                8 Core Industries Hiring Through Us
              </h2>
            </div>
            <Link
              href="/industries"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-navy-900 hover:text-orange-600 transition-colors shrink-0"
            >
              Explore All Sectors
              <ArrowUpRight className="w-4 h-4 text-orange-500" />
            </Link>
          </FadeUp>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-slate-200 rounded-xl overflow-hidden">
            {INDUSTRIES.map((ind) => (
              <div
                key={ind.id}
                className="group bg-white p-6 border-r border-b border-slate-200 hover:bg-stone-50 transition-colors flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <DynamicIcon
                      name={ind.iconName}
                      className="w-5 h-5 text-orange-500"
                    />
                    <span className="w-2 h-2 rounded-full bg-slate-200 group-hover:bg-orange-500 transition-colors" />
                  </div>
                  <h3 className="font-display text-base font-bold text-navy-900">
                    {ind.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {ind.summary}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100">
                  {ind.roles.slice(0, 2).map((r) => (
                    <span
                      key={r}
                      className="text-[11px] font-mono font-medium text-navy-700"
                    >
                      &bull; {r}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. 6-STEP ONBOARDING & DEPLOYMENT WORKFLOW */}
      <section className="py-16 lg:py-24 bg-navy-grid text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <FadeUp className="max-w-2xl space-y-2">
            <div className="font-mono text-xs font-bold uppercase tracking-widest text-orange-400">
              End-to-End Standard
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold">
              6-Step Screening &amp; 100% Placement Workflow
            </h2>
            <p className="text-slate-300 text-sm sm:text-base">
              Fast, transparent onboarding for skilled &amp; labour candidates—and zero compliance risk for hiring companies.
            </p>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/15 rounded-xl overflow-hidden">
            {WORKFLOW_STEPS.map((step) => (
              <div
                key={step.step}
                className="p-6 sm:p-7 border-r border-b border-white/15 bg-white/[0.02] hover:bg-white/[0.05] transition-colors space-y-3"
              >
                <div className="font-mono text-sm font-bold text-orange-400">
                  STEP {step.step}
                </div>
                <h3 className="font-display text-lg font-bold text-white">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. COMPLIANCE & WORKER ASSURANCE */}
      <section className="py-14 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {COMPLIANCE_PILLARS.map((item) => (
              <div
                key={item.code}
                className="border-l-2 border-orange-500 pl-4 space-y-1"
              >
                <div className="font-mono text-xs font-bold text-orange-600">
                  {item.code}
                </div>
                <h3 className="font-display font-bold text-navy-900 text-base">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. EMPLOYER QUOTATION & WORKER HELP DESK */}
      <section id="quote" className="py-16 lg:py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <FadeUp className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <div className="font-mono text-xs font-bold uppercase tracking-widest text-orange-600">
                For Companies &amp; Job Seekers
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900 leading-tight">
                Hire Skilled Labour or Apply for 100% Job Placement
              </h2>
            </div>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              Companies looking for 5 to 200+ skilled technicians, warehouse loaders, or factory helpers can request a proposal here. Workers looking for a job can{" "}
              <Link href="/careers" className="font-bold text-orange-600 underline">
                apply directly on our Job Openings page
              </Link>{" "}
              or call/WhatsApp our Burari, New Delhi desk.
            </p>

            <div className="divide-y divide-slate-200 border-y border-slate-200 bg-white rounded-xl px-5">
              <div className="py-4 flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-orange-500 mt-1 shrink-0" />
                <div>
                  <div className="font-mono text-[11px] uppercase text-slate-400">Placement &amp; Head Office</div>
                  <div className="text-sm font-semibold text-navy-900">{COMPANY.address}</div>
                </div>
              </div>
              <div className="py-4 flex items-start gap-3.5">
                <Phone className="w-4 h-4 text-orange-500 mt-1 shrink-0" />
                <div>
                  <div className="font-mono text-[11px] uppercase text-slate-400">24/7 Helpline &amp; WhatsApp</div>
                  <div className="text-sm font-mono font-semibold text-navy-900">
                    {COMPANY.phone}
                  </div>
                </div>
              </div>
              <div className="py-4 flex items-start gap-3.5">
                <Clock className="w-4 h-4 text-orange-500 mt-1 shrink-0" />
                <div>
                  <div className="font-mono text-[11px] uppercase text-slate-400">Coverage &amp; Hours</div>
                  <div className="text-sm font-semibold text-navy-900">{COMPANY.hours}</div>
                </div>
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={0.1} className="lg:col-span-7">
            <QuoteForm />
          </FadeUp>
        </div>
      </section>
    </div>
  );
}
