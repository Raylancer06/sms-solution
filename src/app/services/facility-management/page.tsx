import React from "react";
import { SERVICE_DIVISIONS } from "@/data/siteData";
import { ServiceDetailTemplate } from "@/components/ServiceDetailTemplate";

export const metadata = {
  title: "Integrated Facility Management",
  description: "End-to-end hard & soft facility management, MEP, HVAC, DG set operations, and preventive building maintenance.",
};

export default function FacilityManagementPage() {
  const service = SERVICE_DIVISIONS.find((s) => s.id === "facility")!;
  return (
    <ServiceDetailTemplate
      service={service}
      extraTitle="Technical & Building Operations Scope"
      extraItems={[
        { title: "Electrical & HT/LT Panels", desc: "24/7 transformer, switchgear, UPS, and DG set monitoring with preventive load logging." },
        { title: "HVAC & Chiller Operations", desc: "Central AC, AHU, and chiller plant operation to maintain optimal indoor air quality and energy efficiency." },
        { title: "Plumbing & STP/WTP Plants", desc: "Water supply management, sewage/effluent treatment plant operation, and leak-free maintenance." },
        { title: "Fire & Life Safety Systems", desc: "Daily checks of hydrant lines, sprinkler pressure, fire alarm panels, and mock evacuation drills." },
        { title: "Carpentry & Civil Upkeep", desc: "On-site multi-technicians for workstation repairs, glazing, painting touch-ups, and hardware fixes." },
        { title: "Helpdesk & SLA Reporting", desc: "Centralized complaint logging, AMC vendor coordination, and monthly asset health reports." },
      ]}
    />
  );
}
