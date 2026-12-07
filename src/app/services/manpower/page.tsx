import React from "react";
import { SERVICE_DIVISIONS } from "@/data/siteData";
import { ServiceDetailTemplate } from "@/components/ServiceDetailTemplate";

export const metadata = {
  title: "Skilled, Semi-Skilled & Industrial Manpower",
  description: "Scalable industrial, technical, warehouse, and corporate office manpower outsourcing across Noida, Delhi NCR & Pan-India.",
};

export default function ManpowerServicesPage() {
  const service = SERVICE_DIVISIONS.find((s) => s.id === "manpower")!;
  return (
    <ServiceDetailTemplate
      service={service}
      extraTitle="Corporate & Industrial Staffing Categories"
      extraItems={[
        { title: "Manufacturing & Production", desc: "CNC/machine operators, assembly line workers, quality checkers, and factory floor helpers." },
        { title: "Warehousing & Logistics", desc: "Inventory pickers, packers, barcode scanners, forklift assistants, and loading/unloading crews." },
        { title: "Skilled Trade Technicians", desc: "ITI-certified electricians, welders, fitters, plumbers, and mechanical maintenance staff." },
        { title: "Corporate Office Support", desc: "Data entry operators, front-office receptionists, office boys, peons, and dispatch runners." },
        { title: "Commercial Drivers & Valet", desc: "Verified LMV/HMV drivers for corporate fleets, logistics vans, and hotel/mall valet desks." },
        { title: "Event & Exhibition Manpower", desc: "Short-term ushers, registration coordinators, crowd marshals, and booth setup assistants." },
      ]}
    />
  );
}
