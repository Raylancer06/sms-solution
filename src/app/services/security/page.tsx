import React from "react";
import { SERVICE_DIVISIONS } from "@/data/siteData";
import { ServiceDetailTemplate } from "@/components/ServiceDetailTemplate";

export const metadata = {
  title: "Security Guard & Protection Services",
  description: "PSARA-licensed unarmed guards, armed gunmen, bouncers, PSOs, and 24/7 patrolling services in Noida, Delhi NCR & India.",
};

export default function SecurityServicesPage() {
  const service = SERVICE_DIVISIONS.find((s) => s.id === "security")!;
  return (
    <ServiceDetailTemplate
      service={service}
      extraTitle="Security Solutions We Deploy"
      extraItems={[
        { title: "Corporate & IT Park Guarding", desc: "Smartly uniformed front-desk security, visitor badge issuance, and material gate-pass control." },
        { title: "Industrial Perimeter Security", desc: "24/7 factory gate management, weighbridge checks, and night patrolling with guard-tour logs." },
        { title: "Armed Guards & Gunmen", desc: "Licensed weapon-carrying personnel for banks, cash transit, high-value warehouses, and jewelry hubs." },
        { title: "Residential Township Security", desc: "Courteous, vigilant gate guards, boom-barrier control, and MyGate/visitor app coordination." },
        { title: "VIP Escort & Bouncers", desc: "Physically fit close-protection officers and event marshals for executives, expos, and hospitality venues." },
        { title: "Quick Response Team (QRT)", desc: "Mobile field supervisors conducting surprise night audits and rapid emergency backup across NCR." },
      ]}
    />
  );
}
