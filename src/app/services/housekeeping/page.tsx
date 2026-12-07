import React from "react";
import { SERVICE_DIVISIONS } from "@/data/siteData";
import { ServiceDetailTemplate } from "@/components/ServiceDetailTemplate";

export const metadata = {
  title: "Corporate Housekeeping & Deep Cleaning",
  description: "Mechanized corporate housekeeping, hospital sanitization, pantry management, and deep cleaning services.",
};

export default function HousekeepingPage() {
  const service = SERVICE_DIVISIONS.find((s) => s.id === "housekeeping")!;
  return (
    <ServiceDetailTemplate
      service={service}
      extraTitle="Housekeeping & Sanitization Scope"
      extraItems={[
        { title: "Daily Office & Lobby Care", desc: "Spotless maintenance of reception lobbies, workstations, glass partitions, and conference rooms." },
        { title: "Mechanized Floor Scrubbing", desc: "Auto-scrubbers, single-disc polishers, and industrial wet/dry vacuums for marble, granite, and epoxy floors." },
        { title: "Restroom Hygiene & Audits", desc: "Hourly sanitization checklists, odor control, and consumable replenishment for high-traffic washrooms." },
        { title: "Pantry & Executive Hospitality", desc: "Neat, groomed pantry staff for tea/coffee service, boardroom setups, and guest hospitality." },
        { title: "Hospital Infection Control", desc: "Color-coded mop systems and hospital-grade disinfectants for ICUs, wards, and diagnostic labs." },
        { title: "Facade & Carpet Deep Cleaning", desc: "Periodic shampooing, upholstery extraction, and high-reach glass cleaning schedules." },
      ]}
    />
  );
}
