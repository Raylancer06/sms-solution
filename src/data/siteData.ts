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
  name: "Skilled Manpower Solution",
  fullName: "Skilled Manpower Solution",
  tagline: "100% Job Placement for Skilled & Labour Workforce | Reliable Staffing Partner",
  phone: "+91 81781 80027",
  mobile: "+91 81781 80027",
  email: "Priyadarshi2287@gmail.com",
  address: "H No 207, A Block, Harit Vihar, Sant Nagar, Burari, New Delhi 110084",
  coverage: "Delhi, Burari, Noida, Greater Noida, Gurugram, Ghaziabad, Faridabad & Pan-India",
  hours: "24/7 Placement & Deployment Desk | Office: Mon–Sat, 9:00 AM – 7:00 PM",
};

export const HERO_STATS = [
  { value: 100, suffix: "%", label: "Job Placement When You Apply" },
  { value: 2500, suffix: "+", label: "Skilled & Labour Workers Placed" },
  { value: 180, suffix: "+", label: "Active Hiring Factories & Companies" },
  { value: 48, suffix: " Hr", label: "Fast Joining & Deployment" },
];

export const WORKER_PLACEMENT_STEPS = [
  {
    step: "01",
    title: "Apply Free Online or Visit Desk",
    description:
      "Submit your name, mobile number, and trade/job preference in 60 seconds—zero registration fees or hidden charges.",
  },
  {
    step: "02",
    title: "Quick Document & Skill Check",
    description:
      "Bring your Aadhaar and bank details for fast verification and a brief practical check for skilled or helper roles.",
  },
  {
    step: "03",
    title: "Get 100% Job Placement in 48 Hrs",
    description:
      "Receive your confirmed joining letter with timely salary, EPF/ESIC benefits, and direct deployment at a verified company.",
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
      "Direct placement and workforce supply for ITI-certified electricians, fitters, welders, CNC/machine operators, and site supervisors across top factories and engineering plants in Delhi NCR.",
    image: "/images/skilled-trades.jpg",
    iconName: "HardHat",
    highlights: [
      "100% job placement assistance for verified skilled applicants",
      "Direct factory & engineering plant openings across NCR",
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
    sectors: ["Manufacturing Plants", "Engineering Units", "Automotive & Ancillary", "Commercial Projects"],
    compliance: "100% Verified Jobs • CLRA, EPF & ESIC Compliant",
  },
  {
    id: "labour",
    slug: "/services/labour",
    title: "Factory, Warehouse & General Labour Jobs",
    shortTitle: "Labour Supply",
    tagline: "Immediate Openings for Packers, Loaders, Helpers & Construction",
    description:
      "Get 100% job placement if you apply for warehouse packing, loading/unloading, factory assembly helper, or civil construction labour roles—plus rapid bulk labour supply for businesses.",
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
    sectors: ["Warehouses & Logistics", "Factories & Godowns", "E-Commerce Hubs", "Construction Sites"],
    compliance: "Minimum Wages, EPF & ESIC Coverage",
  },
  {
    id: "corporate-staff",
    slug: "/services/corporate-staff",
    title: "Office Support & Commercial Staffing",
    shortTitle: "Office Support",
    tagline: "Data Entry, Front-Desk, Peon & Dispatch Job Placements",
    description:
      "Reliable placement for computer operators, receptionists, office boys, peons, and dispatch runners across corporate offices, banks, clinics, and institutions in Delhi NCR.",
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
    sectors: ["Corporate Offices", "IT Parks", "Educational Institutes", "Banks & Showrooms"],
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
      "Trusted healthcare staffing connecting qualified nurses, General Duty Assistants (GDA), and ward boys with multi-specialty hospitals, clinics, and home patient care.",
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
    title: "Industries & Factories",
    iconName: "Factory",
    summary: "Skilled machine operators, welders, fitters, electricians, assembly helpers, and shift labour teams.",
    roles: ["Machine Operators", "Factory Helpers", "Welders & Fitters", "Shift Supervisors"],
  },
  {
    id: "warehousing",
    title: "Warehousing & Logistics",
    iconName: "ShoppingBag",
    summary: "Packers, pickers, barcode sorters, loaders/unloaders, and inventory dispatch coordinators.",
    roles: ["Packers & Pickers", "Loaders & Unloaders", "Dispatch Staff", "Forklift Assistants"],
  },
  {
    id: "corporate",
    title: "Corporate Offices & IT Parks",
    iconName: "Building2",
    summary: "Data entry operators, front-desk staff, office boys, mechanized housekeeping, and MEP technicians.",
    roles: ["Office Support", "Facility Engineers", "Housekeeping", "Pantry & Peons"],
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
    summary: "Common-area housekeeping, gardeners, plumbers, electricians, and lift/DG maintenance staff.",
    roles: ["Multi-Technicians", "Housekeeping", "Gardeners", "Plumbers & Electricians"],
  },
  {
    id: "education",
    title: "Schools & Universities",
    iconName: "GraduationCap",
    summary: "Verified campus caretakers, lab assistants, office peons, drivers, and cleaning staff.",
    roles: ["Lab & Office Peons", "Bus Drivers & Helpers", "Housekeeping", "Maintenance Staff"],
  },
  {
    id: "hospitality",
    title: "Hotels & Hospitality",
    iconName: "UtensilsCrossed",
    summary: "Stewards, room attendants, kitchen helpers, valet drivers, and engineering support.",
    roles: ["Valet Drivers", "Stewards", "Room Attendants", "Kitchen Helpers"],
  },
  {
    id: "events",
    title: "Events & Construction Sites",
    iconName: "CalendarCheck",
    summary: "Civil helpers, booth setup labour, hospitality runners, and rapid site cleanup crews.",
    roles: ["Civil Helpers", "Setup Labour", "Hospitality Runners", "Cleanup Crew"],
  },
];

export const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Requirement & Skill Mapping",
    description: "We match your job skills (or company headcount) with exact shift timings and Delhi NCR locations.",
  },
  {
    step: "02",
    title: "Free Registration & Screening",
    description: "Zero-fee candidate onboarding with practical trade tests for electricians, operators, and technicians.",
  },
  {
    step: "03",
    title: "Aadhaar KYC & Verification",
    description: "100% Aadhaar, bank account, and address verification before site deployment.",
  },
  {
    step: "04",
    title: "Safety & PPE Orientation",
    description: "Workplace safety briefing, PPE helmet/vest readiness, and client SOP induction.",
  },
  {
    step: "05",
    title: "100% Job Placement in 48 Hrs",
    description: "Direct joining letter and deployment at verified factories, warehouses, or corporate sites.",
  },
  {
    step: "06",
    title: "Timely Salary & PF/ESIC",
    description: "Guaranteed monthly bank-credited wages, overtime tracking, and full statutory compliance.",
  },
];

export const COMPLIANCE_PILLARS = [
  { code: "100% JOB", title: "100% Job Placement Support", detail: "Verified skilled & labour applicants receive guaranteed placement across active hiring sites." },
  { code: "EPF / ESIC", title: "EPF, ESIC & Minimum Wages", detail: "Timely bank salary, minimum wages, EPF, and ESIC benefits wherever applicable." },
  { code: "CLRA", title: "Contract Labour Compliance", detail: "Full adherence to Contract Labour (Regulation & Abolition) Act & state labour norms." },
  { code: "ZERO FEE", title: "Free Worker Registration", detail: "Transparent onboarding with zero hidden charges for labour & skilled job seekers." },
];

export const OPEN_POSITIONS = [
  {
    id: "tech-mep",
    title: "Electrician / Welder / Fitter / HVAC Technician",
    location: "Delhi, Burari, Noida & Gurugram",
    type: "Full-Time • 100% Job Placement",
    experience: "ITI / 1+ Year (Helpers Also Welcome)",
    salary: "₹18,000 – ₹30,000 / month + OT + PF/ESIC",
    badge: "100% Job Guarantee",
  },
  {
    id: "ind-op",
    title: "CNC / Machine Operator & Factory Helper",
    location: "Noida, Greater Noida, Bawana & Bhiwadi",
    type: "8-Hr / 12-Hr Shifts • Immediate Joining",
    experience: "Freshers & Experienced Both Welcome",
    salary: "₹16,500 – ₹25,000 / month + Overtime + PF",
    badge: "100% Job Guarantee",
  },
  {
    id: "wh-labour",
    title: "Warehouse Packer, Picker, Loader & Unloader",
    location: "Delhi NCR E-Commerce & Logistics Hubs",
    type: "Full-Time / Rotational Shifts",
    experience: "0–3 Years (Freshers Welcome)",
    salary: "₹15,500 – ₹21,000 / month + PF/ESIC",
    badge: "100% Job Guarantee",
  },
  {
    id: "const-labour",
    title: "Construction Helper, Mason & Site Labour",
    location: "Delhi, Noida, Gurugram & Faridabad",
    type: "Day Shift • Weekly / Monthly Payout",
    experience: "0–5 Years",
    salary: "As per Minimum Wages + Safety PPE",
    badge: "100% Job Guarantee",
  },
  {
    id: "office-sup",
    title: "Data Entry Operator / Office Boy / Driver",
    location: "Central Delhi, Burari, Noida & Gurugram",
    type: "Day Shift",
    experience: "0–2 Years",
    salary: "₹15,000 – ₹24,000 / month + PF/ESIC",
    badge: "100% Job Guarantee",
  },
  {
    id: "hk-nurse",
    title: "Housekeeping, Pantry & GDA / Ward Boy",
    location: "Delhi & Noida Offices / Hospitals",
    type: "Day / 12-Hr Rotational Shifts",
    experience: "0–2 Years",
    salary: "₹15,000 – ₹26,000 / month + PF/ESIC",
    badge: "100% Job Guarantee",
  },
];
