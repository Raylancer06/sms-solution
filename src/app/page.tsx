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
  Briefcase,
  BadgeCheck,
} from "lucide-react";
import {
  COMPANY,
  HERO_STATS,
  INDUSTRIES,
  WORKFLOW_STEPS,
  COMPLIANCE_PILLARS,
  OPEN_POSITIONS,
  WORKER_PLACEMENT_STEPS,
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
      {/* 1. HERO SECTION (LABOUR & SKILLED JOBS FIRST) */}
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
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/20 border border-orange-500/40 text-orange-300 text-xs font-semibold tracking-wide">
                <BadgeCheck className="w-4 h-4 text-orange-400 shrink-0" />
                Get 100% Job When You Apply &bull; Haryana &amp; Delhi NCR
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold leading-[1.12] tracking-tight">
                Skilled, Labour &amp; Security Jobs.{" "}
                <span className="text-orange-400">Apply Today.</span>{" "}
                Get 100% Placed.
              </h1>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
                Looking for electrician, welder, fitter, machine operator, warehouse packer, helper, or security guard work?{" "}
                <strong className="text-white">{COMPANY.name}</strong> provides{" "}
                <strong className="text-orange-400">100% job placement support</strong> for verified applicants with timely salary, PF/ESIC, and 48-hour joining across Haryana &amp; Delhi NCR.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/careers"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm shadow-lg shadow-orange-500/30 hover:shadow-orange-500/40 transition-all duration-200"
                >
                  Apply Now — Get 100% Job
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="#quote"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm backdrop-blur transition-colors"
                >
                  Hire Manpower / Security
                </Link>
              </div>

              {/* Trust Strip */}
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-orange-400" />
                  100% Job Placement Guarantee
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-orange-400" />
                  Haryana &amp; Delhi NCR Sites
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-orange-400" />
                  48-Hr Fast Joining + PF/ESIC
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
                  src="/images/hero-skilled-labour.jpg"
                  alt="Skilled Indian technicians, welders, and warehouse labour workforce"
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
                      100% Job Placement Desk
                    </div>
                    <div className="text-sm font-semibold text-white mt-0.5">
                      Apply Today &amp; Join Within 48 Hours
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

      {/* CONTINUOUS JOB PLACEMENT MARQUEE */}
      <div className="bg-navy-900 text-white/90 py-3 overflow-hidden border-b border-white/10">
        <div className="animate-marquee flex items-center gap-10 text-xs font-semibold tracking-wider uppercase whitespace-nowrap">
          {[
            "Get 100% Job If You Apply",
            "Haryana & Delhi NCR Placements",
            "Skilled Electrician, Welder & Fitter Jobs",
            "Security Guard & Supervisor Openings",
            "Factory & Warehouse Labour Jobs",
            "48-Hr Fast Joining",
            "100% EPF & ESIC Benefits",
            "Get 100% Job If You Apply",
            "Haryana & Delhi NCR Placements",
            "Skilled Electrician, Welder & Fitter Jobs",
            "Security Guard & Supervisor Openings",
            "Factory & Warehouse Labour Jobs",
          ].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* 3. LIVE SKILLED & LABOUR JOB OPENINGS (100% PLACEMENT) */}
      <section className="py-16 lg:py-24 bg-slate-50 bg-light-dots border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange-600">
                <Briefcase className="w-4 h-4" />
                Immediate Hiring &bull; 100% Job Placement
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900">
                Active Skilled, Labour &amp; Security Job Openings
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Apply for any role below and get 100% job placement assistance across Haryana (Gurugram, Manesar, Faridabad, Sonipat) &amp; Delhi NCR.
              </p>
            </div>
            <Link
              href="/careers"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-navy-900 hover:bg-orange-500 text-white text-sm font-semibold transition-colors shrink-0"
            >
              Register &amp; Apply Now
              <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeUp>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {OPEN_POSITIONS.map((job) => (
              <StaggerItem
                key={job.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-xl hover:border-orange-400 transition-all duration-300 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold">
                      <BadgeCheck className="w-3.5 h-3.5" />
                      {job.badge}
                    </span>
                    <span className="text-[11px] font-semibold text-orange-600">
                      Immediate Joining
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-navy-900 leading-snug">
                    {job.title}
                  </h3>
                  <div className="space-y-1.5 text-xs text-slate-600">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                      {job.location}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                      {job.experience}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-3">
                  <div className="text-xs font-bold text-navy-900">{job.salary}</div>
                  <Link
                    href={`/careers?role=${encodeURIComponent(job.title)}`}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold transition-colors"
                  >
                    Apply &amp; Get 100% Job
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 4. HOW WORKERS GET 100% JOB PLACEMENT (3-STEP BANNER) */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <FadeUp className="lg:col-span-5">
            <div className="relative h-80 sm:h-[420px] rounded-2xl overflow-hidden border border-slate-200 shadow-xl">
              <Image
                src="/images/job-placement-desk.jpg"
                alt="Skilled worker receiving confirmed job joining letter at placement desk"
                fill
                className="object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 px-4 py-3 rounded-xl bg-navy-900/90 backdrop-blur text-white border border-white/10">
                <div className="text-xs font-bold text-orange-400 uppercase">
                  Haryana &amp; Delhi NCR Desk
                </div>
                <div className="text-sm font-semibold">
                  100% Job Placement for Verified Applicants
                </div>
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={0.12} className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-600">
              <Award className="w-4 h-4" />
              For Skilled Workers &amp; Labour Job Seekers
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900 leading-tight">
              Apply Once &amp; Get 100% Job Placement in 3 Simple Steps
            </h2>
            <p className="text-slate-600 leading-relaxed">
              At <strong className="text-navy-900">{COMPANY.name}</strong>, every verified skilled technician, machine operator, warehouse helper, and general labour applicant gets direct placement with confirmed monthly salary and statutory PF/ESIC protection.
            </p>

            <div className="space-y-4 pt-2">
              {WORKER_PLACEMENT_STEPS.map((s) => (
                <div
                  key={s.step}
                  className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200/80"
                >
                  <span className="font-mono text-lg font-extrabold text-orange-500 shrink-0">
                    {s.step}
                  </span>
                  <div>
                    <div className="font-display font-bold text-navy-900 text-sm sm:text-base">
                      {s.title}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-relaxed">
                      {s.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                href="/careers"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold shadow-md shadow-orange-500/20"
              >
                Start Job Registration
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 text-navy-900 hover:bg-slate-50 text-sm font-semibold"
              >
                About Our Placement Center
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* 5. SIX INTEGRATED WORKFORCE & JOB DIVISIONS */}
      <section id="services" className="py-16 lg:py-24 bg-slate-50 bg-light-dots border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange-600">
              <Users className="w-4 h-4" />
              Job Categories &amp; Workforce Divisions
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900">
              Six Specialized Manpower &amp; Job Divisions
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Whether you are applying for a job or hiring a reliable team, explore our 6 core divisions below.
            </p>
          </FadeUp>

          <ServiceShowcaseTabs />
        </div>
      </section>

      {/* 6. TAILORED WORKFORCE ACROSS 8 CORE SECTORS */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
                Where Our Workers Get Placed
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900">
                8 Core Industries Hiring Through Us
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

      {/* 7. 6-STEP ONBOARDING & DEPLOYMENT WORKFLOW */}
      <section className="py-16 lg:py-24 bg-navy-grid text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-400">
              End-to-End Process
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold">
              6-Step Screening &amp; 100% Placement Workflow
            </h2>
            <p className="text-slate-300 text-sm sm:text-base">
              Fast, transparent onboarding for skilled &amp; labour candidates—and zero compliance risk for hiring companies.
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

      {/* 8. COMPLIANCE & WORKER ASSURANCE */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
              Worker &amp; Employer Protection
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">
              100% Job Assurance &amp; Statutory Compliance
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

      {/* 9. EMPLOYER QUOTATION & WORKER HELP DESK */}
      <section id="quote" className="py-16 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <FadeUp className="lg:col-span-5 space-y-6">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
              For Companies &amp; Job Seekers
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-900 leading-tight">
              Hire Skilled Labour or Apply for 100% Job Placement
            </h2>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              Companies looking for 5 to 200+ skilled technicians, warehouse loaders, or factory helpers can request a proposal below. Workers looking for a job can{" "}
              <Link href="/careers" className="font-bold text-orange-600 underline">
                apply directly on our Careers page
              </Link>{" "}
              or call/WhatsApp our Burari, Delhi desk.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5 p-4 rounded-xl bg-white border border-slate-200">
                <MapPin className="w-5 h-5 text-orange-500 mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs font-bold uppercase text-slate-400">Placement &amp; Head Office</div>
                  <div className="text-sm font-semibold text-navy-900">{COMPANY.address}</div>
                </div>
              </div>
              <div className="flex items-start gap-3.5 p-4 rounded-xl bg-white border border-slate-200">
                <Phone className="w-5 h-5 text-orange-500 mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs font-bold uppercase text-slate-400">24/7 Helpline &amp; WhatsApp</div>
                  <div className="text-sm font-mono font-semibold text-navy-900">
                    {COMPANY.phone} / {COMPANY.secondaryPhone}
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
