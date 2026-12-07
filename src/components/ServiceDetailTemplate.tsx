import React from "react";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, ArrowRight, ShieldCheck, Phone } from "lucide-react";
import { ServiceDivision, COMPANY } from "@/data/siteData";
import { FadeUp, StaggerGrid, StaggerItem, DynamicIcon } from "./MotionPrimitives";
import { QuoteForm } from "./QuoteForm";

export function ServiceDetailTemplate({
  service,
  extraTitle,
  extraItems,
}: {
  service: ServiceDivision;
  extraTitle: string;
  extraItems: { title: string; desc: string }[];
}) {
  return (
    <div>
      {/* Dark Navy Hero Banner */}
      <section className="bg-navy-grid text-white py-16 lg:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <FadeUp className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-400 text-xs font-semibold">
              <DynamicIcon name={service.iconName} className="w-4 h-4" />
              {service.shortTitle} Division
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold leading-tight">
              {service.title}
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
              {service.description}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="#quote"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm shadow-lg shadow-orange-500/25 transition-all"
              >
                Request Staff Deployment
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={`tel:${COMPANY.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-sm transition-colors"
              >
                <Phone className="w-4 h-4 text-orange-400" />
                {COMPANY.phone}
              </a>
            </div>
          </FadeUp>

          <FadeUp delay={0.15} className="lg:col-span-5">
            <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-white/15 shadow-2xl">
              <Image
                src={service.image}
                alt={service.title}
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2 text-xs font-semibold text-white bg-navy-900/80 backdrop-blur px-3.5 py-2 rounded-lg border border-white/10">
                <ShieldCheck className="w-4 h-4 text-orange-400 shrink-0" />
                {service.compliance}
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Key Highlights & Deployed Roles */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <FadeUp className="space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">
              Why Choose SMS Solution for {service.shortTitle}?
            </h2>
            <div className="space-y-3.5">
              {service.highlights.map((h) => (
                <div
                  key={h}
                  className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200/80"
                >
                  <CheckCircle2 className="w-5 h-5 text-orange-500 mt-0.5 shrink-0" />
                  <span className="text-navy-900 font-medium text-sm sm:text-base">{h}</span>
                </div>
              ))}
            </div>
          </FadeUp>

          <FadeUp delay={0.1} className="space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">
              Roles &amp; Categories We Deploy
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {service.roles.map((role) => (
                <div
                  key={role}
                  className="flex items-center gap-2.5 p-3.5 rounded-xl border border-navy-100 bg-navy-50/50 text-navy-900 font-semibold text-sm"
                >
                  <span className="w-2 h-2 rounded-full bg-orange-500 shrink-0" />
                  {role}
                </div>
              ))}
            </div>
            <div className="p-4 rounded-xl bg-orange-50 border border-orange-100 text-sm text-navy-900">
              <span className="font-bold text-orange-600">Primary Sectors: </span>
              {service.sectors.join(", ")}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Specialized Capabilities */}
      <section className="py-16 lg:py-20 bg-slate-50 bg-light-dots border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
              Operational Scope
            </span>
            <h2 className="font-display text-3xl font-bold text-navy-900">
              {extraTitle}
            </h2>
          </FadeUp>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {extraItems.map((item) => (
              <StaggerItem
                key={item.title}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:border-orange-300 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-navy-900 text-orange-400 flex items-center justify-center mb-4">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-navy-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Bottom Quote Section */}
      <section id="quote" className="py-16 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <QuoteForm />
        </div>
      </section>
    </div>
  );
}
