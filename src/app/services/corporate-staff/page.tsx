import React from "react";
import { SERVICE_DIVISIONS } from "@/data/siteData";
import { ServiceDetailTemplate } from "@/components/ServiceDetailTemplate";

export const metadata = {
  title: "Corporate & Office Support Staffing",
  description: "Verified data entry operators, receptionists, office boys, peons, and administrative support staff for offices in Delhi NCR.",
};

export default function CorporateStaffPage() {
  const service = SERVICE_DIVISIONS.find((s) => s.id === "corporate-staff")!;
  return (
    <ServiceDetailTemplate
      service={service}
      extraTitle="Office & Administrative Staffing Categories"
      extraItems={[
        { title: "Data Entry & Computer Operators", desc: "Accurate MS Office, Excel, ERP, and MIS reporting operators for back-office teams." },
        { title: "Front-Desk & Receptionists", desc: "Polite, well-groomed front-office executives managing visitor logs and call routing." },
        { title: "Office Boys & Peons", desc: "Trustworthy multi-tasking staff for document movement, filing, and workstation support." },
        { title: "Dispatch & Mailroom Staff", desc: "Courier tracking, inward/outward register management, and inter-office runners." },
        { title: "Pantry & Boardroom Hospitality", desc: "Hygienic tea/coffee service and conference room setup for executive meetings." },
        { title: "Admin & Accounts Assistants", desc: "Junior administrative coordinators for vendor bills, attendance, and office operations." },
      ]}
    />
  );
}
