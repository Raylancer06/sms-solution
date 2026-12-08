import React from "react";
import { SERVICE_DIVISIONS } from "@/data/siteData";
import { ServiceDetailTemplate } from "@/components/ServiceDetailTemplate";

export const metadata = {
  title: "Industrial, Warehouse & General Labour Supply",
  description: "Scalable, KYC-verified warehouse packers, loaders, factory helpers, and civil/construction labour teams across Delhi NCR & Pan-India.",
};

export default function LabourServicesPage() {
  const service = SERVICE_DIVISIONS.find((s) => s.id === "labour")!;
  return (
    <ServiceDetailTemplate
      service={service}
      extraTitle="Industrial & Warehouse Labour Categories"
      extraItems={[
        { title: "Warehouse Packers & Pickers", desc: "Trained e-commerce fulfillment staff for sorting, scanning, kitting, and order packing." },
        { title: "Loading & Unloading Crews", desc: "Physically fit labour teams for dock operations, container stuffing, and godown handling." },
        { title: "Factory Assembly Helpers", desc: "Dependable shift-based floor helpers supporting production lines and packaging machinery." },
        { title: "Construction & Civil Labour", desc: "PPE-equipped general helpers, masons, and site-support gangs for infrastructure projects." },
        { title: "Material Handling & Inventory", desc: "Pallet-jack operators, stock counters, and cold-storage handling personnel." },
        { title: "Seasonal & Bulk Mobilization", desc: "Rapid scaling of 20–200+ workers during peak festive dispatch or plant shutdowns." },
      ]}
    />
  );
}
