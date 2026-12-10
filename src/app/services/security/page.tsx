import React from "react";
import { SERVICE_DIVISIONS } from "@/data/siteData";
import { ServiceDetailTemplate } from "@/components/ServiceDetailTemplate";

export const metadata = {
  title: "Security Guard & Protection Services in Haryana & Delhi NCR",
  description:
    "Trained male & female security guards, armed guards (where legally authorised), and industrial security supervisors across Gurugram, Faridabad, Manesar, Noida & Delhi NCR.",
};

export default function SecurityServicesPage() {
  const service = SERVICE_DIVISIONS.find((s) => s.id === "security")!;
  return (
    <ServiceDetailTemplate
      service={service}
      extraTitle="Security Solutions We Deploy Across Haryana & Delhi NCR"
      extraItems={[
        { title: "Factory & Industrial Gate Security", desc: "24/7 perimeter vigilance, material gate-pass checks, and night patrolling for Manesar, Gurugram, Faridabad, and Noida plants." },
        { title: "Corporate & IT Park Guarding", desc: "Smartly uniformed reception & lobby security, visitor verification, and CCTV monitoring." },
        { title: "Warehouse & Logistics Security", desc: "Round-the-clock dispatch dock security, vehicle seal checks, and stock protection." },
        { title: "Residential Society & Mall Guards", desc: "Courteous, alert gate guards, boom-barrier control, and female security staff." },
        { title: "Armed Guards (Where Legally Authorised)", desc: "Licensed weapon-carrying personnel for high-value facilities, banks, and cash transit." },
        { title: "100% Job Placement for Guards", desc: "Verified male and female security applicants get fast placement in 8-hr and 12-hr shifts with PF/ESIC." },
      ]}
    />
  );
}
