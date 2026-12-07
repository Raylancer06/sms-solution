export interface ServiceDivision {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  image: string;
  iconName: string;
  highlights: string[];
  roles: string[];
  sectors: string[];
  compliance: string;
}

export interface IndustrySector {
  id: string;
  title: string;
  iconName: string;
  summary: string;
  roles: string[];
}

export const COMPANY = {
  name: "SMS Solution",
  fullName: "Skilled Manpower and Security Solution",
  tagline: "Skilled Manpower and Security Solution",
  phone: "+91 120 421 7800",
  mobile: "+91 98100 45678",
  email: "info@smssolution.in",
  address: "Sector 18, Noida, Gautam Buddh Nagar, Uttar Pradesh 201301",
  coverage: "Noida, Greater Noida, Delhi, Gurugram, Ghaziabad, Faridabad & Pan-India",
  hours: "24/7 Operations Control Room | Office: Mon–Sat, 9:00 AM – 7:00 PM",
};

export const HERO_STATS = [
  { value: 2500, suffix: "+", label: "Deployed Personnel" },
  { value: 180, suffix: "+", label: "Corporate & Industrial Clients" },
  { value: 98, suffix: "%", label: "Client Retention Rate" },
  { value: 24, suffix: "/7", label: "Rapid Response Desk" },
];

export const SERVICE_DIVISIONS: ServiceDivision[] = [
  {
    id: "security",
    slug: "/services/security",
    title: "Security Guard & Protection Services",
    shortTitle: "Security Services",
    tagline: "PSARA-Compliant Uniformed Vigilance & Access Control",
    description:
      "Police-verified, physically fit, and rigorously trained security personnel for corporate parks, industrial plants, residential societies, malls, and VIP events across Delhi NCR and India.",
    image: "/images/security-services.jpg",
    iconName: "ShieldCheck",
    highlights: [
      "PSARA-licensed & police-verified personnel",
      "24/7 patrolling, CCTV & gate pass management",
      "Fire-fighting & emergency evacuation drills",
      "Ex-servicemen supervisors & QRT support",
    ],
    roles: [
      "Security Guards (Male & Female)",
      "Armed Guards (Where Legally Authorised)",
      "Unarmed Security Guards",
      "Corporate & Industrial Security",
      "Residential, Mall & Hospital Security",
      "School, College & Event Security",
    ],
    sectors: ["Corporate Offices", "Industrial & Factories", "Residential Societies", "Hospitals, Malls & Schools"],
    compliance: "Subject to PSARA Licence & State Regulations",
  },
  {
    id: "manpower",
    slug: "/services/manpower",
    title: "Skilled, Semi-Skilled & Industrial Manpower",
    shortTitle: "Manpower Supply",
    tagline: "Scalable Workforce Outsourcing for Manufacturing & Offices",
    description:
      "End-to-end workforce mobilization from certified technicians, machine operators, and warehouse loaders to back-office executives, data entry operators, and commercial drivers.",
    image: "/images/manpower-industrial.jpg",
    iconName: "HardHat",
    highlights: [
      "Rapid bulk mobilization within 48–72 hours",
      "Zero HR & payroll compliance burden on clients",
      "Trade-tested technicians & ITI-certified staff",
      "Dedicated site coordinator & attendance tracking",
    ],
    roles: [
      "Office Boys, Peons & Assistants",
      "Data Entry & Computer Operators",
      "Receptionists & Front-Desk Executives",
      "Warehouse & Logistics Staff",
      "Factory & Industrial Workers",
      "Loading/Unloading & General Helpers",
    ],
    sectors: ["Manufacturing Plants", "Warehouses & Logistics", "Corporate Offices", "E-Commerce Hubs"],
    compliance: "EPF, ESIC & Minimum Wages Compliant",
  },
  {
    id: "facility",
    slug: "/services/facility-management",
    title: "Integrated Facility Management (IFM)",
    shortTitle: "Facility Management",
    tagline: "Technical MEP, HVAC & Preventive Building Operations",
    description:
      "Complete soft and hard facility management keeping your commercial towers, IT parks, and industrial campuses running at peak efficiency with preventive maintenance.",
    image: "/images/facility-housekeeping.jpg",
    iconName: "Building2",
    highlights: [
      "Preventive & breakdown MEP maintenance",
      "DG set, HVAC, lift & fire-system monitoring",
      "Vendor & AMC coordination with SLA tracking",
      "Energy optimization & daily inspection logs",
    ],
    roles: [
      "Facility Managers & Site Engineers",
      "HVAC & Chiller Operators",
      "DG Set & HT/LT Panel Technicians",
      "Plumbers, Carpenters & Multi-Technicians",
      "STP / WTP Plant Operators",
      "Helpdesk & Mailroom Coordinators",
    ],
    sectors: ["IT Parks", "Commercial Towers", "Hospitals", "Hotels & Malls"],
    compliance: "ISO-Aligned SOPs & Safety Permit Protocols",
  },
  {
    id: "housekeeping",
    slug: "/services/housekeeping",
    title: "Corporate Housekeeping & Deep Cleaning",
    shortTitle: "Housekeeping",
    tagline: "Mechanized Sanitization, Pantry & Janitorial Excellence",
    description:
      "Trained, uniformed housekeeping teams equipped with eco-friendly chemicals and mechanized scrubbers to maintain spotless offices, hospitals, and residential complexes.",
    image: "/images/facility-housekeeping.jpg",
    iconName: "Sparkles",
    highlights: [
      "Eco-certified cleaning agents & modern machinery",
      "Hospital-grade sanitization & infection control",
      "Pantry, boardroom & executive hospitality",
      "Daily checklists & surprise supervisor audits",
    ],
    roles: [
      "Housekeeping Supervisors & Stewards",
      "Office & Lobby Cleaning Specialists",
      "Mechanized Floor Scrubber Operators",
      "Pantry Boys & Office Hospitality Staff",
      "Facade, Glass & Carpet Deep Cleaners",
      "Horticulture & Landscape Gardeners",
    ],
    sectors: ["Corporate Offices", "Hospitals & Clinics", "Schools & Colleges", "Residential Complexes"],
    compliance: "PPE-Equipped Staff & Biomedical Waste SOPs",
  },
  {
    id: "nursing",
    slug: "/services/nursing-bureau",
    title: "Nursing Bureau & Healthcare Staffing",
    shortTitle: "Nursing Bureau",
    tagline: "Qualified GNM/B.Sc. Nurses, GDA & Home Patient Care",
    description:
      "Compassionate, background-verified clinical and non-clinical healthcare professionals for multi-specialty hospitals, diagnostic centers, and 24/7 home patient care.",
    image: "/images/nursing-healthcare.jpg",
    iconName: "HeartPulse",
    highlights: [
      "INC-registered GNM & B.Sc. Nursing staff",
      "Trained General Duty Assistants (GDA) & ward boys",
      "ICU, OT, elderly & post-operative home care",
      "12-hour & 24-hour rotational shift coverage",
    ],
    roles: [
      "Registered & Staff Nurses",
      "ICU Nurses",
      "Patient Care Attendants",
      "GDA Staff & Ward Boys",
      "Home Nursing & Elderly Care",
      "Medical Support Staff",
    ],
    sectors: ["Multi-Specialty Hospitals", "Clinics & Nursing Homes", "Rehab Centers", "Home Healthcare"],
    compliance: "Qualification, Registration & Healthcare Norms Verified",
  },
  {
    id: "events",
    slug: "/services/manpower#events",
    title: "Event Security & Hospitality Manpower",
    shortTitle: "Event Manpower",
    tagline: "Crowd Control, VIP Escort & Exhibition Ground Staff",
    description:
      "Agile short-term deployment of smartly dressed bouncers, female frisking guards, registration coordinators, and valet drivers for corporate summits, expos, and weddings.",
    image: "/images/about-briefing.jpg",
    iconName: "Users",
    highlights: [
      "Briefed & uniformed teams for 1-day to multi-week expos",
      "Female security officers & VIP close protection",
      "Queue management, ticketing & parking marshals",
      "Seamless coordination with local venue authorities",
    ],
    roles: [
      "Event Bouncers & Crowd Marshals",
      "Female Security Frisking Staff",
      "VIP Escort & Close Protection",
      "Registration & Usher Executives",
      "Valet Parking Drivers",
      "Post-Event Rapid Cleanup Crew",
    ],
    sectors: ["Trade Exhibitions", "Corporate Summits", "Concerts & Weddings", "Convention Centers"],
    compliance: "Briefed on Venue Emergency & Crowd SOPs",
  },
];

export const INDUSTRIES: IndustrySector[] = [
  {
    id: "corporate",
    title: "Corporate Offices & IT Parks",
    iconName: "Building2",
    summary: "Front-desk security, mechanized housekeeping, pantry staff, and MEP technicians.",
    roles: ["Lobby Guards", "Facility Engineers", "Housekeeping", "Pantry & Peons"],
  },
  {
    id: "industrial",
    title: "Industries & Factories",
    iconName: "Factory",
    summary: "Gate security, perimeter patrolling, skilled operators, helpers, and warehouse loaders.",
    roles: ["Machine Operators", "Industrial Guards", "Loaders & Packers", "Electricians"],
  },
  {
    id: "healthcare",
    title: "Hospitals & Healthcare",
    iconName: "Stethoscope",
    summary: "GNM nurses, GDA attendants, ward boys, and infection-control sanitization teams.",
    roles: ["GNM / B.Sc. Nurses", "GDA Staff", "Ward Boys", "Sanitization Crew"],
  },
  {
    id: "residential",
    title: "Residential Societies & Townships",
    iconName: "Home",
    summary: "24/7 gate security, visitor verification, CCTV monitoring, and common-area upkeep.",
    roles: ["Gate Security", "Supervisors", "Gardeners", "Plumbers & Electricians"],
  },
  {
    id: "retail",
    title: "Shopping Malls & Retail",
    iconName: "ShoppingBag",
    summary: "Crowd control, baggage screening, loss-prevention guards, and high-traffic cleaning.",
    roles: ["Floor Marshals", "Female Guards", "Washroom Attendants", "Parking Staff"],
  },
  {
    id: "education",
    title: "Schools & Universities",
    iconName: "GraduationCap",
    summary: "Child-safe verified campus guards, bus attendants, lab assistants, and caretakers.",
    roles: ["Campus Security", "Lady Guards", "Lab & Office Peons", "Housekeeping"],
  },
  {
    id: "hospitality",
    title: "Hotels & Hospitality",
    iconName: "UtensilsCrossed",
    summary: "Doormen, valet drivers, room attendants, stewarding, and engineering support.",
    roles: ["Valet Drivers", "Stewards", "Room Attendants", "Security Concierge"],
  },
  {
    id: "events",
    title: "Events & Exhibitions",
    iconName: "CalendarCheck",
    summary: "Bouncers, VIP escorts, registration staff, and rapid setup/teardown manpower.",
    roles: ["Event Bouncers", "VIP PSOs", "Crowd Control", "Cleanup Crew"],
  },
];

export const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Site & Requirement Audit",
    description: "Our operations lead assesses your site layout, shift matrix, risk profile, and exact skill requirements.",
  },
  {
    step: "02",
    title: "Sourcing & Skill Screening",
    description: "Candidates are shortlisted from our vetted NCR & Pan-India talent pool with trade and physical tests.",
  },
  {
    step: "03",
    title: "Police & Background Verification",
    description: "100% Aadhaar, address, previous employment, and police verification before any site deployment.",
  },
  {
    step: "04",
    title: "Site-Specific Induction Training",
    description: "Uniforming, fire-safety drills, etiquette, and client-specific SOP briefing at our training center.",
  },
  {
    step: "05",
    title: "Rapid Mobilization & Handover",
    description: "Timely deployment within 48–72 hours with a dedicated field officer for seamless shift handover.",
  },
  {
    step: "06",
    title: "24/7 Audits & Compliance Reporting",
    description: "Surprise night checks, biometric attendance tracking, and monthly EPF/ESIC compliance challans.",
  },
];

export const COMPLIANCE_PILLARS = [
  { code: "PSARA", title: "PSARA & State Regulations", detail: "Security services provided subject to applicable PSARA licence and state regulations." },
  { code: "EPF / ESIC", title: "EPF, ESIC & Minimum Wages", detail: "EPF, ESIC, minimum wages, and statutory benefits compliance wherever applicable." },
  { code: "GST & SLA", title: "Contractual & Tax Compliance", detail: "Clear contractual documentation, service agreements, and GST compliance." },
  { code: "KYC + PCC", title: "Identity & Police Verification", detail: "Employee identity, document verification, and police verification wherever required." },
];

export const OPEN_POSITIONS = [
  {
    id: "sec-guard",
    title: "Security Guard (Male & Female)",
    location: "Noida, Greater Noida, Delhi NCR",
    type: "Full-Time / Rotational Shifts",
    experience: "0–3 Years (Freshers Welcome)",
    salary: "As per Minimum Wages + PF/ESIC",
  },
  {
    id: "sec-sup",
    title: "Security Supervisor / Ex-Serviceman",
    location: "Noida Sector 62, Gurugram, Faridabad",
    type: "Full-Time",
    experience: "3+ Years / Ex-Army Preferred",
    salary: "Competitive + Conveyance",
  },
  {
    id: "hk-staff",
    title: "Corporate Housekeeping & Pantry Staff",
    location: "Noida, Delhi, Gurugram",
    type: "Day Shift",
    experience: "0–2 Years",
    salary: "Minimum Wages + PF/ESIC + Bonus",
  },
  {
    id: "tech-mep",
    title: "Electrician / HVAC / Multi-Technician",
    location: "Delhi NCR Commercial Towers",
    type: "Full-Time",
    experience: "ITI Certified, 2+ Years",
    salary: "₹18,000 – ₹28,000 / month + Benefits",
  },
  {
    id: "nurse-gda",
    title: "GNM Nurse / General Duty Assistant (GDA)",
    location: "Noida & Delhi Hospitals / Home Care",
    type: "12-Hr / Rotational Shifts",
    experience: "1+ Year Clinical / Home Care",
    salary: "₹16,000 – ₹30,000 / month",
  },
  {
    id: "ind-op",
    title: "Industrial Machine Operator & Helper",
    location: "Greater Noida, Ecotech & Bhiwadi",
    type: "8-Hr / 12-Hr Shifts",
    experience: "1+ Year Manufacturing",
    salary: "As per Industry Norms + Overtime + PF",
  },
];
