"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Phone,
  MapPin,
  Clock,
  Award,
  Users,
  Zap,
} from "lucide-react";
import {
  COMPANY,
  HERO_STATS,
  INDUSTRIES,
  WORKFLOW_STEPS,
  COMPLIANCE_PILLARS,
} from "@/data/siteData";
import {
  FadeUp,
  StaggerGrid,
  StaggerItem,
  AnimatedCounter,
  DynamicIcon,
} from "@/components/MotionPrimitives";
import { ServiceShowcaseTabs } from "@/components/ServiceShowcaseTabs";
import { QuoteForm } from "@/components/QuoteForm";

export default function HomePage() {
  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="bg-navy-grid text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/15 border border-orange-500/35 text-orange-400 text-xs font-semibold tracking-wide">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                CLRA &amp; EPF/ESIC Compliant &bull; Delhi NCR &amp; Pan-India
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold leading-[1.12] tracking-tight">
                Skilled Manpower.{" "}
                <span className="text-orange-400">Reliable Labour.</span>{" "}
                Complete Facility Care.
              </h1>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
                <strong className="text-white">{COMPANY.name}</strong> deploys trade-tested technicians, industrial &amp; warehouse labour, office support staff, mechanized housekeeping, and qualified nursing personnel across Delhi, Noida, Delhi NCR, and India.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="#quote"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm shadow-lg shadow-orange-500/30 hover:shadow-orange-500/40 transition-all duration-200 hover:-translate-y-0.5"
                >
                  Request Free Quotation
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="#services"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm backdrop-blur transition-colors"
                >
                  Explore 6 Service Divisions
                </Link>
              </div>

              {/* Trust Strip */}
              <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-orange-400" />
                  48–72 Hr Rapid Mobilization
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-orange-400" />
                  Aadhaar &amp; Police Verified Staff
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-orange-400" />
                  24/7 Operations Control Room
                </span>
              </div>
            </motion.div>

            {/* Right Visual Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 relative"
            >
              <div className="relative h-[340px] sm:h-[430px] rounded-2xl overflow-hidden border border-white/15 shadow-2xl shadow-black/40 group">
                <Image
                  src="/images/hero-manpower-labour.jpg"
                  alt="Skilled Manpower Solution technicians, office coordinators, and facility workforce"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent" />

                {/* Floating Operational Card */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  className="absolute bottom-4 left-4 right-4 bg-navy-950/85 backdrop-blur-md border border-white/15 rounded-xl p-4 flex items-center justify-between gap-4"
                >
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-orange-400">
                      Delhi NCR &amp; Pan-India Hub
                    </div>
                    <div className="text-sm font-semibold text-white mt-0.5">
                      48–72 Hr Workforce &amp; Labour Mobilization
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-orange-500 text-white flex items-center justify-center shrink-0 shadow-lg shadow-orange-500/30">
                    <Zap className="w-5 h-5" />
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. ANIMATED STATS BAR */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {HERO_STATS.map((stat, idx) => (
              <FadeUp key={stat.label} delay={idx * 0.08} className="text-center lg:text-left">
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

      {/* CONTINUOUS COMPLIANCE & SECTOR MARQUEE */}
      <div className="bg-navy-900 text-white/90 py-3 overflow-hidden border-b border-white/10">
        <div className="animate-marquee flex items-center gap-10 text-xs font-semibold tracking-wider uppercase whitespace-nowrap">
          {[
            "Skilled Technical Manpower",
            "Industrial & Warehouse Labour",
            "Corporate Office Support",
            "Integrated Facility Management",
            "Mechanized Housekeeping",
            "GNM & GDA Nursing Bureau",
            "100% EPF & ESIC Compliance",
            "48-Hr Rapid Mobilization",
            "Skilled Technical Manpower",
            "Industrial & Warehouse Labour",
            "Corporate Office Support",
            "Integrated Facility Management",
            "Mechanized Housekeeping",
            "GNM & GDA Nursing Bureau",
          ].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* 3. WHO WE ARE */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <FadeUp className="lg:col-span-6">
            <div className="relative h-80 sm:h-[420px] rounded-2xl overflow-hidden border border-slate-200 shadow-xl">
              <Image
                src="/images/about-briefing.jpg"
                alt="SMS Solution operations manager briefing security and facility staff"
                fill
                className="object-cover"
              />
              <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-lg bg-navy-900/90 backdrop-blur text-white text-xs font-semibold border border-white/10">
                Training &amp; Operations Briefing
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={0.12} className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-600">
              <Award className="w-4 h-4" />
              About SMS Solution
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900 leading-tight">
              Your Single-Window Partner for Skilled Manpower, Labour &amp; Facility Operations
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Founded to eliminate the friction of managing multiple contractors,{" "}
              <strong className="text-navy-900">Skilled Manpower Solution</strong> combines trade-tested technical staffing, dependable warehouse &amp; factory labour, and compliant HR outsourcing.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {[
                {
                  title: "Dedicated Field Coordinators",
                  desc: "Regular site visits, attendance tracking, and shift-handover supervision.",
                },
                {
                  title: "Zero Statutory Risk",
                  desc: "Transparent monthly EPF, ESIC, GST, and minimum-wage payroll.",
                },
                {
                  title: "Trade-Tested Manpower",
                  desc: "Practical skill screening for electricians, HVAC, and operators.",
                },
                {
                  title: "Instant Replacement Guarantee",
                  desc: "Dedicated reserve pool ensures zero unstaffed shifts.",
                },
              ].map((feat) => (
                <div key={feat.title} className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                  <div className="font-display font-bold text-navy-900 text-sm mb-1 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-orange-500" />
                    {feat.title}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{feat.desc}</p>
                </div>
              ))}
            </div>
            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-bold text-navy-900 hover:text-orange-600 transition-colors"
              >
                Learn more about our leadership &amp; training academy
                <ArrowRight className="w-4 h-4 text-orange-500" />
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* 4. SIX INTEGRATED SERVICE DIVISIONS (INTERACTIVE TABS) */}
      <section id="services" className="py-16 lg:py-24 bg-slate-50 bg-light-dots border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange-600">
              <Users className="w-4 h-4" />
              Core Capabilities
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900">
              Six Integrated Workforce &amp; Facility Divisions
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Select a division below to inspect deployed roles, compliance standards, and sector suitability.
            </p>
          </FadeUp>

          <ServiceShowcaseTabs />
        </div>
      </section>

      {/* 5. TAILORED WORKFORCE ACROSS 8 CORE SECTORS */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
                Industry Expertise
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900">
                Tailored Workforce Across 8 Core Sectors
              </h2>
            </div>
            <Link
              href="/industries"
              className="inline-flex items-center gap-2 text-sm font-bold text-navy-900 hover:text-orange-600 transition-colors shrink-0"
            >
              View All Sectors
              <ArrowRight className="w-4 h-4 text-orange-500" />
            </Link>
          </FadeUp>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {INDUSTRIES.map((ind) => (
              <StaggerItem
                key={ind.id}
                className="group bg-white rounded-2xl border border-slate-200 p-6 hover:border-orange-400 hover:shadow-xl hover:shadow-navy-900/5 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-navy-900 text-orange-400 group-hover:bg-orange-500 group-hover:text-white flex items-center justify-center mb-4 transition-colors duration-300">
                    <DynamicIcon name={ind.iconName} className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-navy-900 mb-2">
                    {ind.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                    {ind.summary}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-100">
                  {ind.roles.slice(0, 3).map((r) => (
                    <span
                      key={r}
                      className="px-2 py-1 rounded bg-slate-100 text-navy-900 text-[11px] font-semibold"
                    >
                      {r}
                    </span>
                  ))}
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 6. 6-STEP RECRUITMENT & DEPLOYMENT WORKFLOW */}
      <section className="py-16 lg:py-24 bg-navy-grid text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-400">
              How We Mobilize
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold">
              6-Step Recruitment &amp; Deployment Workflow
            </h2>
            <p className="text-slate-300 text-sm sm:text-base">
              Every guard, technician, and caretaker undergoes strict multi-stage screening before stepping onto your premises.
            </p>
          </FadeUp>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WORKFLOW_STEPS.map((step) => (
              <StaggerItem
                key={step.step}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-orange-500/40 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-2xl font-bold text-orange-400">
                    {step.step}
                  </span>
                  <span className="w-8 h-1 rounded-full bg-orange-500/60" />
                </div>
                <h3 className="font-display text-lg font-bold text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {step.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 7. COMPLIANCE & STATUTORY STANDARDS */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
              Statutory Assurance
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">
              100% Compliant. Zero Principal Employer Liability.
            </h2>
          </FadeUp>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {COMPLIANCE_PILLARS.map((item, i) => (
              <FadeUp
                key={item.code}
                delay={i * 0.08}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-navy-700 transition-colors"
              >
                <div className="inline-block px-3 py-1 rounded-md bg-navy-900 text-orange-400 font-mono text-xs font-bold mb-3">
                  {item.code}
                </div>
                <h3 className="font-display font-bold text-navy-900 text-base mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.detail}
                </p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* 8. QUOTATION & DEPLOYMENT DESK */}
      <section id="quote" className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <FadeUp className="lg:col-span-5 space-y-6">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
              Connect With Us
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900 leading-tight">
              Let&apos;s Discuss Your Manpower &amp; Labour Requirements
            </h2>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              Whether you need 5 office support staff in Delhi or 150+ industrial operators, warehouse loaders, and facility technicians across NCR, our operations team prepares a tailored deployment plan within 24 hours.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5 p-4 rounded-xl bg-white border border-slate-200">
                <MapPin className="w-5 h-5 text-orange-500 mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs font-bold uppercase text-slate-400">Head Office</div>
                  <div className="text-sm font-semibold text-navy-900">{COMPANY.address}</div>
                </div>
              </div>
              <div className="flex items-start gap-3.5 p-4 rounded-xl bg-white border border-slate-200">
                <Phone className="w-5 h-5 text-orange-500 mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs font-bold uppercase text-slate-400">24/7 Deployment Desk</div>
                  <div className="text-sm font-mono font-semibold text-navy-900">
                    {COMPANY.phone} / {COMPANY.mobile}
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3.5 p-4 rounded-xl bg-white border border-slate-200">
                <Clock className="w-5 h-5 text-orange-500 mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs font-bold uppercase text-slate-400">Coverage &amp; Hours</div>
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
