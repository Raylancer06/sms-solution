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
  tagline: "Skilled, Semi-Skilled, Labour & Facility Workforce Partner",
  phone: "+91 81781 80027",
  mobile: "+91 81781 80027",
  email: "Priyadarshi2287@gmail.com",
  address: "H No 207, A Block, Harit Vihar, Sant Nagar, Burari, New Delhi 110084",
  coverage: "Delhi, Burari, Noida, Greater Noida, Gurugram, Ghaziabad, Faridabad & Pan-India",
  hours: "24/7 Operations Desk | Office: Mon–Sat, 9:00 AM – 7:00 PM",
};

export const HERO_STATS = [
  { value: 2500, suffix: "+", label: "Deployed Workforce" },
  { value: 180, suffix: "+", label: "Corporate & Industrial Clients" },
  { value: 98, suffix: "%", label: "Client Retention Rate" },
  { value: 24, suffix: "/7", label: "Rapid Deployment Desk" },
];

export const SERVICE_DIVISIONS: ServiceDivision[] = [
  {
    id: "manpower",
    slug: "/services/manpower",
    title: "Skilled & Technical Manpower Supply",
    shortTitle: "Skilled Manpower",
    tagline: "Trade-Tested Technicians, Operators & Certified Specialists",
    description:
      "End-to-end mobilization of ITI-certified technicians, machine operators, electricians, welders, and site supervisors for manufacturing plants, engineering units, and commercial projects across Delhi NCR and India.",
    image: "/images/manpower-industrial.jpg",
    iconName: "HardHat",
    highlights: [
      "Trade-tested & ITI-certified technical staff",
      "Rapid bulk mobilization within 48–72 hours",
      "Zero HR & payroll compliance burden on clients",
      "Dedicated site coordinator & attendance tracking",
    ],
    roles: [
      "CNC & Machine Operators",
      "Electricians, Fitters & Welders",
      "Quality Checkers & Line Supervisors",
      "Plumbers & Mechanical Technicians",
      "Site Engineers & Foremen",
      "Commercial & Fleet Drivers",
    ],
    sectors: ["Manufacturing Plants", "Engineering Units", "Automotive & Ancillary", "Commercial Projects"],
    compliance: "CLRA, EPF, ESIC & Minimum Wages Compliant",
  },
  {
    id: "labour",
    slug: "/services/labour",
    title: "Industrial, Warehouse & General Labour",
    shortTitle: "Labour Supply",
    tagline: "Reliable Helpers, Loaders, Packers & Construction Workforce",
    description:
      "Dependable, physically fit semi-skilled and unskilled labour teams for factories, e-commerce warehouses, logistics hubs, cold storage, and civil/infrastructure sites.",
    image: "/images/labour-warehouse.jpg",
    iconName: "Users",
    highlights: [
      "Scalable daily, monthly & contract labour gangs",
      "Aadhaar KYC & background-verified workers",
      "PPE safety gear & site discipline orientation",
      "Instant replacement guarantee for zero downtime",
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
    compliance: "100% Minimum Wages, EPF & ESIC Coverage",
  },
  {
    id: "corporate-staff",
    slug: "/services/corporate-staff",
    title: "Corporate & Office Support Staffing",
    shortTitle: "Office Support",
    tagline: "Trained Back-Office, Admin, Reception & Utility Personnel",
    description:
      "Smartly groomed, computer-literate administrative and office support staff to keep your corporate offices, banks, clinics, and institutions running smoothly every day.",
    image: "/images/hero-manpower-labour.jpg",
    iconName: "Building2",
    highlights: [
      "Screened for communication & computer proficiency",
      "Flexible temporary, contractual & permanent hiring",
      "Verified address, education & reference checks",
      "Single-window monthly billing & GST compliance",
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
    title: "Integrated Facility Management (IFM)",
    shortTitle: "Facility Management",
    tagline: "Technical MEP, HVAC & Preventive Building Operations",
    description:
      "Complete soft and hard facility management keeping your commercial towers, IT parks, and industrial campuses running at peak efficiency with preventive maintenance.",
    image: "/images/facility-housekeeping.jpg",
    iconName: "ShieldCheck",
    highlights: [
      "Preventive & breakdown MEP maintenance",
      "DG set, HVAC, lift & utility monitoring",
      "Vendor & AMC coordination with SLA tracking",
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
    compliance: "PPE-Equipped Staff & Hygiene SOPs",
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
];

export const INDUSTRIES: IndustrySector[] = [
  {
    id: "corporate",
    title: "Corporate Offices & IT Parks",
    iconName: "Building2",
    summary: "Front-desk executives, data entry operators, mechanized housekeeping, pantry staff, and MEP technicians.",
    roles: ["Office Support", "Facility Engineers", "Housekeeping", "Pantry & Peons"],
  },
  {
    id: "industrial",
    title: "Industries & Factories",
    iconName: "Factory",
    summary: "Skilled machine operators, assembly helpers, welders, electricians, and shift labour teams.",
    roles: ["Machine Operators", "Factory Helpers", "Electricians & Fitters", "Shift Supervisors"],
  },
  {
    id: "warehousing",
    title: "Warehousing & Logistics",
    iconName: "ShoppingBag",
    summary: "Packers, pickers, barcode sorters, loaders/unloaders, and inventory dispatch coordinators.",
    roles: ["Packers & Pickers", "Loaders & Unloaders", "Dispatch Staff", "Forklift Assistants"],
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
    title: "Events & Exhibitions",
    iconName: "CalendarCheck",
    summary: "Registration executives, booth setup labour, hospitality runners, and rapid post-event cleanup crews.",
    roles: ["Setup Labour", "Registration Staff", "Hospitality Runners", "Cleanup Crew"],
  },
];

export const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Requirement & Site Assessment",
    description: "We map your exact manpower count, skill grades, shift timings, and site location requirements.",
  },
  {
    step: "02",
    title: "Sourcing & Trade Screening",
    description: "Candidates are shortlisted from our vetted Delhi NCR & Pan-India talent pool with practical trade tests.",
  },
  {
    step: "03",
    title: "KYC & Background Verification",
    description: "100% Aadhaar, address, previous employment, and background verification before deployment.",
  },
  {
    step: "04",
    title: "Safety & Role Orientation",
    description: "Uniforming, workplace safety drills, PPE usage, and client-specific SOP briefing.",
  },
  {
    step: "05",
    title: "Rapid Mobilization & Handover",
    description: "Timely deployment within 48–72 hours with a dedicated field coordinator for smooth shift handover.",
  },
  {
    step: "06",
    title: "Attendance & Compliance Support",
    description: "Ongoing attendance monitoring, instant replacement backup, and monthly EPF/ESIC challans.",
  },
];

export const COMPLIANCE_PILLARS = [
  { code: "CLRA", title: "Contract Labour Compliance", detail: "Adherence to Contract Labour (Regulation & Abolition) Act and state labour norms." },
  { code: "EPF / ESIC", title: "EPF, ESIC & Minimum Wages", detail: "EPF, ESIC, minimum wages, and statutory benefits compliance wherever applicable." },
  { code: "GST & SLA", title: "Contractual & Tax Compliance", detail: "Clear contractual documentation, service agreements, and GST compliance." },
  { code: "KYC", title: "Identity & Document Verification", detail: "Mandatory Aadhaar, address, and document verification for every deployed worker." },
];

export const OPEN_POSITIONS = [
  {
    id: "tech-mep",
    title: "Electrician / HVAC / Multi-Technician",
    location: "Delhi, Burari, Noida & Gurugram",
    type: "Full-Time",
    experience: "ITI Certified, 2+ Years",
    salary: "₹18,000 – ₹28,000 / month + Benefits",
  },
  {
    id: "ind-op",
    title: "Industrial Machine Operator & Factory Helper",
    location: "Noida, Greater Noida, Bawana & Bhiwadi",
    type: "8-Hr / 12-Hr Shifts",
    experience: "0–3 Years",
    salary: "As per Minimum Wages + Overtime + PF/ESIC",
  },
  {
    id: "wh-labour",
    title: "Warehouse Packer, Picker & Loader",
    location: "Delhi NCR Logistics Hubs",
    type: "Full-Time / Rotational Shifts",
    experience: "0–2 Years (Freshers Welcome)",
    salary: "Minimum Wages + PF/ESIC",
  },
  {
    id: "office-sup",
    title: "Data Entry Operator / Office Boy / Peon",
    location: "Central Delhi, Noida & Gurugram",
    type: "Day Shift",
    experience: "0–2 Years",
    salary: "₹15,000 – ₹22,000 / month + PF/ESIC",
  },
  {
    id: "hk-staff",
    title: "Corporate Housekeeping & Pantry Staff",
    location: "Delhi, Noida, Gurugram",
    type: "Day Shift",
    experience: "0–2 Years",
    salary: "Minimum Wages + PF/ESIC + Bonus",
  },
  {
    id: "nurse-gda",
    title: "GNM Nurse / General Duty Assistant (GDA)",
    location: "Delhi & Noida Hospitals / Home Care",
    type: "12-Hr / Rotational Shifts",
    experience: "1+ Year Clinical / Home Care",
    salary: "₹16,000 – ₹30,000 / month",
  },
];
