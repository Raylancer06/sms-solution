import React from "react";
import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import { INDUSTRIES } from "@/data/siteData";
import { FadeUp, StaggerGrid, StaggerItem, DynamicIcon } from "@/components/MotionPrimitives";

export const metadata = {
  title: "Industries We Serve",
  description: "Tailored skilled manpower, warehouse labour, office support, housekeeping, and facility management across factories, warehouses, corporate offices, hospitals, and residential societies.",
};

export default function IndustriesPage() {
  return (
    <div>
      <section className="bg-navy-grid text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-400 text-xs font-semibold">
              <Layers className="w-4 h-4" />
              Sector-Specific Deployment
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-bold leading-tight">
              Industries We Serve Across Delhi NCR &amp; India
            </h1>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Every industry carries distinct skill, safety, and staffing protocols. Skilled Manpower Solution screens and deploys specialized workforce teams tailored to your sector.
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-slate-50 bg-light-dots">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {INDUSTRIES.map((ind) => (
              <StaggerItem
                key={ind.id}
                className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm hover:shadow-xl hover:border-orange-300 transition-all duration-300 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-navy-900 text-orange-400 flex items-center justify-center shrink-0">
                      <DynamicIcon name={ind.iconName} className="w-6 h-6" />
                    </div>
                    <h2 className="font-display text-xl font-bold text-navy-900">
                      {ind.title}
                    </h2>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {ind.summary}
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-slate-100">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Commonly Deployed Roles
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {ind.roles.map((r) => (
                      <span
                        key={r}
                        className="px-3 py-1 rounded-lg bg-navy-50 text-navy-900 border border-navy-100 text-xs font-semibold"
                      >
                        {r}
                      </span>
                    ))}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <FadeUp className="mt-14 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm shadow-lg shadow-orange-500/25"
            >
              Request Sector-Specific Staffing Quote
              <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeUp>
        </div>
      </section>
    </div>
  );
}
