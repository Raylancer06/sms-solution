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
  name: "Skilled Manpower and Security Solution",
  fullName: "Skilled Manpower and Security Solution",
  tagline: "100% Job Placement for Skilled, Labour & Security Workforce | Haryana & Delhi NCR",
  phone: "+91 81686 99306",
  secondaryPhone: "+91 99102 20365",
  mobile: "+91 81686 99306",
  email: "Priyadarshi2287@gmail.com",
  address: "H No 207, A Block, Harit Vihar, Sant Nagar, Burari, New Delhi 110084",
  coverage: "Haryana (Gurugram, Faridabad, Manesar, Sonipat, Panipat, Bahadurgarh) & Delhi NCR (Delhi, Noida, Greater Noida, Ghaziabad)",
  hours: "24/7 Placement & Deployment Desk | Office: Mon–Sat, 9:00 AM – 7:00 PM",
};

export const HERO_STATS = [
  { value: 100, suffix: "%", label: "Job Placement When You Apply" },
  { value: 2500, suffix: "+", label: "Skilled, Labour & Security Staff Placed" },
  { value: 180, suffix: "+", label: "Active Companies in Haryana & NCR" },
  { value: 48, suffix: " Hr", label: "Fast Joining & Deployment" },
];

export const WORKER_PLACEMENT_STEPS = [
  {
    step: "01",
    title: "Apply Online or Visit Placement Desk",
    description:
      "Submit your name, mobile number, and job preference (Skilled Trade, Labour, Security, or Office) in 60 seconds.",
  },
  {
    step: "02",
    title: "Document Verification & Skill Check",
    description:
      "Complete Aadhaar KYC, bank verification, and a brief practical or physical screening for your chosen role.",
  },
  {
    step: "03",
    title: "Get 100% Job Placement in 48 Hrs",
    description:
      "Receive your confirmed joining letter with timely salary, EPF/ESIC benefits, and direct deployment in Haryana or Delhi NCR.",
  },
];

export const SERVICE_DIVISIONS: ServiceDivision[] = [
  {
    id: "manpower",
    slug: "/services/manpower",
    title: "Skilled Technical Jobs & Manpower Supply",
    shortTitle: "Skilled Manpower",
    tagline: "100% Job Placement for Technicians, Operators & Tradespeople",
    description:
      "Direct placement and workforce supply for ITI-certified electricians, fitters, welders, CNC/machine operators, and site supervisors across factories and industrial belts in Haryana & Delhi NCR.",
    image: "/images/skilled-trades.jpg",
    iconName: "HardHat",
    highlights: [
      "100% job placement assistance for verified skilled applicants",
      "Direct factory & industrial openings in Gurugram, Manesar, Faridabad & Noida",
      "Timely bank-credited salary + EPF, ESIC & overtime",
      "Fast 48–72 hour mobilization for hiring companies",
    ],
    roles: [
      "Electricians & Wiremen",
      "Welders & Mechanical Fitters",
      "CNC & Machine Operators",
      "Plumbers & Pipe Fitters",
      "Quality Checkers & Line Supervisors",
      "Commercial & Fleet Drivers",
    ],
    sectors: ["Haryana Industrial Belts", "Manufacturing Plants", "Automotive & Ancillary", "Commercial Projects"],
    compliance: "100% Verified Jobs • CLRA, EPF & ESIC Compliant",
  },
  {
    id: "labour",
    slug: "/services/labour",
    title: "Factory, Warehouse & General Labour Jobs",
    shortTitle: "Labour Supply",
    tagline: "Immediate Openings for Packers, Loaders, Helpers & Construction",
    description:
      "Get 100% job placement if you apply for warehouse packing, loading/unloading, factory assembly helper, or civil construction labour roles across Haryana & Delhi NCR hubs.",
    image: "/images/labour-warehouse.jpg",
    iconName: "Users",
    highlights: [
      "Freshers & experienced labour both welcome — 100% job support",
      "8-hour & 12-hour shift options with overtime pay",
      "Safe PPE-equipped warehouses, factories & sites",
      "Instant replacement guarantee for corporate clients",
    ],
    roles: [
      "Warehouse Packers & Pickers",
      "Loading & Unloading Workers",
      "Factory Assembly Helpers",
      "Construction & Civil Helpers",
      "Material Handling & Sorting Staff",
      "General Shift Labour Teams",
    ],
    sectors: ["Warehouses & Logistics", "Manesar & Sonipat Factories", "E-Commerce Hubs", "Construction Sites"],
    compliance: "Minimum Wages, EPF & ESIC Coverage",
  },
  {
    id: "security",
    slug: "/services/security",
    title: "Security Guard & Protection Services",
    shortTitle: "Security Solution",
    tagline: "Trained Security Guards, Supervisors & Industrial Vigilance",
    description:
      "Background-verified, physically fit, and trained male and female security guards, armed guards (where legally authorised), and supervisors for factories, warehouses, corporate parks, and residential societies across Haryana and Delhi NCR.",
    image: "/images/security-services.jpg",
    iconName: "ShieldCheck",
    highlights: [
      "100% placement support for trained security guard applicants",
      "Male & female guards, gatekeepers & patrolling supervisors",
      "24/7 access control, CCTV & material gate-pass checks",
      "Subject to applicable PSARA & state regulatory norms",
    ],
    roles: [
      "Unarmed Security Guards (Male & Female)",
      "Armed Guards (Where Legally Authorised)",
      "Security Supervisors & Gatekeepers",
      "Industrial & Warehouse Security",
      "Residential Society & Mall Guards",
      "Night Patrolling & Event Marshals",
    ],
    sectors: ["Factories & Warehouses", "Corporate Offices", "Residential Societies", "Malls & Hospitals"],
    compliance: "Subject to PSARA Licence & State Regulations",
  },
  {
    id: "corporate-staff",
    slug: "/services/corporate-staff",
    title: "Office Support & Commercial Staffing",
    shortTitle: "Office Support",
    tagline: "Data Entry, Front-Desk, Peon & Dispatch Job Placements",
    description:
      "Reliable placement for computer operators, receptionists, office boys, peons, and dispatch runners across corporate offices, banks, clinics, and institutions in Haryana & Delhi NCR.",
    image: "/images/hero-skilled-labour.jpg",
    iconName: "Building2",
    highlights: [
      "Guaranteed interview & placement for qualified applicants",
      "Day-shift corporate & showroom opportunities",
      "Verified address & background screening",
      "Single-window monthly billing for employers",
    ],
    roles: [
      "Data Entry & Computer Operators",
      "Front-Desk & Reception Executives",
      "Office Boys, Peons & Runners",
      "Dispatch & Mailroom Assistants",
      "Office Administration Staff",
      "Pantry & Executive Hospitality Staff",
    ],
    sectors: ["Gurugram Cyber Hub", "Noida & Delhi Offices", "Educational Institutes", "Banks & Showrooms"],
    compliance: "Verified KYC, EPF, ESIC & Labour Law Compliant",
  },
  {
    id: "facility",
    slug: "/services/facility-management",
    title: "Facility Management & MEP Technician Jobs",
    shortTitle: "Facility Management",
    tagline: "HVAC, DG Set, Plumbing & Preventive Building Operations",
    description:
      "Placement and deployment of certified HVAC operators, DG technicians, and multi-technicians keeping commercial towers, IT parks, and industrial campuses running smoothly.",
    image: "/images/facility-management.jpg",
    iconName: "ShieldCheck",
    highlights: [
      "Steady full-time roles for HVAC & MEP technicians",
      "Preventive & breakdown maintenance teams",
      "DG set, lift & utility monitoring",
      "Energy optimization & daily inspection logs",
    ],
    roles: [
      "Facility Managers & Supervisors",
      "HVAC & Chiller Operators",
      "DG Set & HT/LT Panel Technicians",
      "Plumbers, Carpenters & Multi-Technicians",
      "STP / WTP Plant Operators",
      "Building Maintenance Crew",
    ],
    sectors: ["IT Parks", "Commercial Towers", "Hospitals", "Hotels & Malls"],
    compliance: "ISO-Aligned SOPs & Safety Permit Protocols",
  },
  {
    id: "housekeeping",
    slug: "/services/housekeeping",
    title: "Housekeeping, Cleaning & Pantry Jobs",
    shortTitle: "Housekeeping",
    tagline: "Immediate Placement for Cleaning, Pantry & Sanitization Staff",
    description:
      "Trained housekeeping and pantry staff deployed across corporate offices, hospitals, and residential societies with full PPE gear and eco-friendly cleaning equipment.",
    image: "/images/housekeeping-services.jpg",
    iconName: "Sparkles",
    highlights: [
      "100% placement support for male & female housekeeping staff",
      "Eco-certified cleaning agents & modern machinery",
      "Pantry, boardroom & executive hospitality roles",
      "Timely salary & PF/ESIC benefits",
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
    compliance: "PPE-Equipped Staff & Hygiene SOPs",
  },
  {
    id: "nursing",
    slug: "/services/nursing-bureau",
    title: "Nursing Bureau & Patient Care Jobs",
    shortTitle: "Nursing Bureau",
    tagline: "Placement for GNM/B.Sc. Nurses, GDA & Ward Boys",
    description:
      "Trusted healthcare staffing connecting qualified nurses, General Duty Assistants (GDA), and ward boys with multi-specialty hospitals, clinics, and home patient care across Haryana & Delhi NCR.",
    image: "/images/nursing-healthcare.jpg",
    iconName: "HeartPulse",
    highlights: [
      "Immediate shifts for GNM/B.Sc. nurses & GDA staff",
      "12-hour & 24-hour rotational hospital/home care",
      "Credential & registration verification",
      "Competitive monthly payouts",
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
];

export const INDUSTRIES: IndustrySector[] = [
  {
    id: "industrial",
    title: "Haryana & NCR Factories",
    iconName: "Factory",
    summary: "Skilled machine operators, welders, fitters, electricians, assembly helpers, and factory security.",
    roles: ["Machine Operators", "Factory Helpers", "Welders & Fitters", "Gate Security"],
  },
  {
    id: "warehousing",
    title: "Warehousing & Logistics",
    iconName: "ShoppingBag",
    summary: "Packers, pickers, barcode sorters, loaders/unloaders, and warehouse security across NCR hubs.",
    roles: ["Packers & Pickers", "Loaders & Unloaders", "Dispatch Staff", "Warehouse Guards"],
  },
  {
    id: "corporate",
    title: "Corporate Offices & IT Parks",
    iconName: "Building2",
    summary: "Data entry operators, front-desk staff, office boys, housekeeping, security, and MEP technicians.",
    roles: ["Office Support", "Security Guards", "Facility Engineers", "Housekeeping"],
  },
  {
    id: "healthcare",
    title: "Hospitals & Healthcare",
    iconName: "Stethoscope",
    summary: "GNM nurses, GDA attendants, ward boys, hospital security, and sanitization teams.",
    roles: ["GNM / B.Sc. Nurses", "GDA Staff", "Ward Boys", "Sanitization Crew"],
  },
  {
    id: "residential",
    title: "Residential Societies & Townships",
    iconName: "Home",
    summary: "24/7 gate security, common-area housekeeping, gardeners, plumbers, and electricians.",
    roles: ["Society Security", "Multi-Technicians", "Housekeeping", "Plumbers & Electricians"],
  },
  {
    id: "education",
    title: "Schools & Universities",
    iconName: "GraduationCap",
    summary: "Verified campus guards, caretakers, lab assistants, office peons, drivers, and cleaning staff.",
    roles: ["Campus Security", "Lab & Office Peons", "Bus Drivers & Helpers", "Housekeeping"],
  },
  {
    id: "hospitality",
    title: "Hotels & Hospitality",
    iconName: "UtensilsCrossed",
    summary: "Stewards, room attendants, kitchen helpers, valet drivers, security concierge, and maintenance.",
    roles: ["Valet Drivers", "Stewards", "Room Attendants", "Security Concierge"],
  },
  {
    id: "events",
    title: "Events & Construction Sites",
    iconName: "CalendarCheck",
    summary: "Civil helpers, site security, booth setup labour, hospitality runners, and cleanup crews.",
    roles: ["Civil Helpers", "Site Security", "Setup Labour", "Cleanup Crew"],
  },
];

export const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Requirement & Skill Mapping",
    description: "We match your job skills (or company headcount) with exact shift timings across Haryana & Delhi NCR.",
  },
  {
    step: "02",
    title: "Candidate Registration & Screening",
    description: "Structured onboarding with practical trade tests for technicians, operators, labour, and security staff.",
  },
  {
    step: "03",
    title: "Aadhaar KYC & Police Verification",
    description: "100% Aadhaar, bank account, address, and police verification wherever required before deployment.",
  },
  {
    step: "04",
    title: "Safety & Role Orientation",
    description: "Workplace safety briefing, PPE helmet/vest readiness, security drills, and client SOP induction.",
  },
  {
    step: "05",
    title: "100% Job Placement in 48 Hrs",
    description: "Direct joining letter and deployment at verified factories, warehouses, societies, or corporate sites.",
  },
  {
    step: "06",
    title: "Timely Salary & PF/ESIC",
    description: "Guaranteed monthly bank-credited wages, overtime tracking, and full statutory compliance.",
  },
];

export const COMPLIANCE_PILLARS = [
  { code: "100% JOB", title: "100% Job Placement Support", detail: "Verified skilled, labour & security applicants receive guaranteed placement across active sites." },
  { code: "EPF / ESIC", title: "EPF, ESIC & Minimum Wages", detail: "Timely bank salary, minimum wages, EPF, and ESIC benefits wherever applicable." },
  { code: "PSARA / CLRA", title: "PSARA & Labour Law Compliance", detail: "Operations aligned with CLRA norms and PSARA regulations where applicable." },
  { code: "KYC + PCC", title: "Verified Workforce Onboarding", detail: "Aadhaar, address, and police verification for safe, trustworthy site deployment." },
];

export const OPEN_POSITIONS = [
  {
    id: "tech-mep",
    title: "Electrician / Welder / Fitter / HVAC Technician",
    location: "Gurugram, Manesar, Faridabad, Noida & Delhi",
    type: "Full-Time • 100% Job Placement",
    experience: "ITI / 1+ Year (Helpers Also Welcome)",
    salary: "₹18,000 – ₹30,000 / month + OT + PF/ESIC",
    badge: "100% Job Guarantee",
  },
  {
    id: "ind-op",
    title: "CNC / Machine Operator & Factory Helper",
    location: "IMT Manesar, Sonipat, Panipat, Bawana & Noida",
    type: "8-Hr / 12-Hr Shifts • Immediate Joining",
    experience: "Freshers & Experienced Both Welcome",
    salary: "₹16,500 – ₹25,000 / month + Overtime + PF",
    badge: "100% Job Guarantee",
  },
  {
    id: "wh-labour",
    title: "Warehouse Packer, Picker, Loader & Unloader",
    location: "Gurugram, Bahadurgarh, Faridabad & Delhi NCR",
    type: "Full-Time / Rotational Shifts",
    experience: "0–3 Years (Freshers Welcome)",
    salary: "₹15,500 – ₹21,000 / month + PF/ESIC",
    badge: "100% Job Guarantee",
  },
  {
    id: "sec-guard",
    title: "Security Guard & Supervisor (Male & Female)",
    location: "Haryana (Gurugram, Faridabad) & Delhi NCR",
    type: "Full-Time / 8-Hr & 12-Hr Shifts",
    experience: "0–3 Years (Ex-Servicemen Welcome)",
    salary: "₹16,000 – ₹26,000 / month + PF/ESIC",
    badge: "100% Job Guarantee",
  },
  {
    id: "const-labour",
    title: "Construction Helper, Mason & Site Labour",
    location: "Gurugram, Faridabad, Noida & Delhi",
    type: "Day Shift • Weekly / Monthly Payout",
    experience: "0–5 Years",
    salary: "As per Minimum Wages + Safety PPE",
    badge: "100% Job Guarantee",
  },
  {
    id: "office-hk",
    title: "Office Support, Housekeeping & GDA Nursing Staff",
    location: "Delhi, Burari, Gurugram & Noida",
    type: "Day / 12-Hr Rotational Shifts",
    experience: "0–2 Years",
    salary: "₹15,000 – ₹26,000 / month + PF/ESIC",
    badge: "100% Job Guarantee",
  },
];
