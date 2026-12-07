import React from "react";
import { SERVICE_DIVISIONS } from "@/data/siteData";
import { ServiceDetailTemplate } from "@/components/ServiceDetailTemplate";

export const metadata = {
  title: "Nursing Bureau & Healthcare Staffing",
  description: "Qualified GNM/B.Sc. nurses, GDA staff, ward boys, and 24/7 home patient care services across Delhi NCR.",
};

export default function NursingBureauPage() {
  const service = SERVICE_DIVISIONS.find((s) => s.id === "nursing")!;
  return (
    <ServiceDetailTemplate
      service={service}
      extraTitle="Clinical & Patient Care Roles"
      extraItems={[
        { title: "Registered Nurses (GNM / B.Sc.)", desc: "INC-verified nurses for hospital wards, ICUs, emergency rooms, and post-surgical care." },
        { title: "General Duty Assistants (GDA)", desc: "Trained bedside assistants supporting patient hygiene, mobility, vitals monitoring, and feeding." },
        { title: "Ward Boys & OT Attendants", desc: "Reliable non-clinical support for stretcher transport, ward upkeep, and diagnostic coordination." },
        { title: "24/7 Home Patient Care", desc: "Compassionate in-home nurses and attendants for elderly care, stroke recovery, and palliative support." },
        { title: "Maternal & Newborn Care", desc: "Experienced female attendants for post-delivery mother and infant care at home." },
        { title: "Corporate Medical Room Staff", desc: "Qualified occupational health nurses for factory and IT park first-aid & wellness rooms." },
      ]}
    />
  );
}
