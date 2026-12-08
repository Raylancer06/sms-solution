import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Target, Eye, Award, ArrowRight, CheckCircle2 } from "lucide-react";
import { COMPANY, WORKFLOW_STEPS } from "@/data/siteData";
import { FadeUp, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";

export const metadata = {
  title: "About Us",
  description: "Learn about Skilled Manpower Solution — our leadership, trade-testing process, and compliant manpower & labour operations across Delhi NCR & Pan-India.",
};

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-navy-grid text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <FadeUp className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-400 text-xs font-semibold">
              <ShieldCheck className="w-4 h-4" />
              About {COMPANY.name}
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-bold leading-tight">
              Simplifying Workforce &amp; Labour Management Across India
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              {COMPANY.fullName} is a trusted manpower, industrial labour, office staffing, and integrated facility management partner headquartered in Burari, New Delhi, serving factories, warehouses, corporate parks, hospitals, and residential townships.
            </p>
          </FadeUp>
          <FadeUp delay={0.15} className="lg:col-span-5">
            <div className="relative h-72 sm:h-80 rounded-2xl overflow-hidden border border-white/15 shadow-2xl">
              <Image
                src="/images/about-briefing.jpg"
                alt="SMS Solution training and leadership briefing"
                fill
                className="object-cover"
              />
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <FadeUp className="p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-navy-900 text-orange-400 flex items-center justify-center">
              <Target className="w-6 h-6" />
            </div>
            <h2 className="font-display text-2xl font-bold text-navy-900">Our Mission</h2>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              To empower organizations with disciplined, background-verified, and trade-certified personnel while maintaining 100% statutory compliance (CLRA, EPF, ESIC, Minimum Wages) and ethical worker welfare.
            </p>
          </FadeUp>

          <FadeUp delay={0.1} className="p-8 rounded-2xl bg-navy-900 text-white space-y-4">
            <div className="w-12 h-12 rounded-xl bg-orange-500 text-white flex items-center justify-center">
              <Eye className="w-6 h-6" />
            </div>
            <h2 className="font-display text-2xl font-bold">Our Vision</h2>
            <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
              To be North India&apos;s most trusted single-window partner for skilled manpower, industrial &amp; warehouse labour, healthcare nursing, and smart facility management—recognized for rapid mobilization and zero-defect site audits.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Training & Discipline */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="max-w-2xl mb-10 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
              Quality Assurance
            </span>
            <h2 className="font-display text-3xl font-bold text-navy-900">
              Our 6-Stage Vetting &amp; Training Process
            </h2>
          </FadeUp>
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WORKFLOW_STEPS.map((s) => (
              <StaggerItem
                key={s.step}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm"
              >
                <div className="font-mono text-xl font-bold text-orange-500 mb-2">{s.step}</div>
                <h3 className="font-display font-bold text-navy-900 text-lg mb-2">{s.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{s.description}</p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <Award className="w-12 h-12 text-orange-500 mx-auto" />
          <h2 className="font-display text-3xl font-bold text-navy-900">
            Ready to Partner with {COMPANY.name}?
          </h2>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-orange-500" /> Free Site Assessment
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-orange-500" /> 48-Hour Mobilization
            </span>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm shadow-lg shadow-orange-500/25"
          >
            Request a Proposal
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
