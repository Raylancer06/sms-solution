import React from "react";
import { Phone, Mail, MapPin, Clock, ShieldCheck } from "lucide-react";
import { COMPANY } from "@/data/siteData";
import { FadeUp } from "@/components/MotionPrimitives";
import { QuoteForm } from "@/components/QuoteForm";

export const metadata = {
  title: "Contact Us",
  description: "Contact Skilled Manpower Solution for skilled technicians, industrial & warehouse labour, office support, facility management, housekeeping, or nursing staff in Delhi NCR & Pan-India.",
};

export default function ContactPage() {
  return (
    <div>
      <section className="bg-navy-grid text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-400 text-xs font-semibold">
              <ShieldCheck className="w-4 h-4" />
              24/7 Deployment &amp; Operations Desk
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-bold leading-tight">
              Let&apos;s Discuss Your Manpower &amp; Labour Requirements
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Reach out for a free workforce requirement assessment, statutory wage breakup, and rapid deployment timeline.
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <FadeUp className="lg:col-span-5 space-y-5">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-5 shadow-sm">
              <h2 className="font-display text-xl font-bold text-navy-900">
                {COMPANY.name} — Direct Channels
              </h2>
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-orange-500 mt-0.5 shrink-0" />
                  <div>
                    <div className="font-semibold text-navy-900">Head Office</div>
                    <div className="text-slate-600">{COMPANY.address}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-orange-500 mt-0.5 shrink-0" />
                  <div>
                    <div className="font-semibold text-navy-900">Phone &amp; 24/7 Ops</div>
                    <div className="font-mono text-slate-700">{COMPANY.phone}</div>
                    <div className="font-mono text-slate-600">{COMPANY.secondaryPhone}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-orange-500 mt-0.5 shrink-0" />
                  <div>
                    <div className="font-semibold text-navy-900">Email</div>
                    <div className="text-slate-600">{COMPANY.email}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-orange-500 mt-0.5 shrink-0" />
                  <div>
                    <div className="font-semibold text-navy-900">Operating Hours</div>
                    <div className="text-slate-600">{COMPANY.hours}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-navy-900 text-white p-6 rounded-2xl space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-orange-400">
                Service Footprint
              </div>
              <p className="text-sm text-slate-200 leading-relaxed">
                {COMPANY.coverage}
              </p>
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
