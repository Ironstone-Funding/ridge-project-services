/**
 * ============================================================
 * RIDGE PROJECT SERVICES — CENTRAL CONTENT CONFIGURATION
 * ============================================================
 * All company identifiers, content, and editable data live here.
 * Update values in this single file; every page pulls from it.
 * Placeholders are marked with brackets: [PLACEHOLDER]
 * ============================================================
 */

export const company = {
  name: 'Ridge Project Services',
  legalName: 'Ridge Project Services, LLC',
  tagline: 'Mission-Ready Project Solutions for Federal Agencies',
  shortDescription:
    'A Woman-Owned Small Business delivering reliable program management, facilities operations, and construction oversight to federal agencies nationwide.',
  founded: '[Year Founded]',
  headquarters: '[City, State]',
  employees: '[Number of Employees]',

  uei: '[PLACEHOLDER UEI]',
  cage: '[PLACEHOLDER CAGE]',

  phone: '[PLACEHOLDER PHONE]',
  email: '[PLACEHOLDER EMAIL]',
  website: 'https://ridgeprojectservices.com',

  address: {
    street: '[Street Address]',
    city: '[City]',
    state: '[State]',
    zip: '[ZIP Code]',
    full: '[Street Address], [City], [State] [ZIP Code]',
  },

  poc: {
    name: '[Primary Contact Name]',
    title: '[Title]',
    email: '[poc@ridgeprojectservices.com]',
    phone: '[POC Phone]',
  },

  sizeStatus: 'Small Business',
  setAsideEligibility: [
    'Woman-Owned Small Business (WOSB)',
    'Economically Disadvantaged Woman-Owned Small Business (EDWOSB)',
  ],
};

export const certifications = [
  {
    name: 'Woman-Owned Small Business',
    abbrev: 'WOSB',
    description:
      'SBA-certified Woman-Owned Small Business, eligible for WOSB federal contract set-asides.',
    verified: true,
    badge: true,
  },
  {
    name: 'Economically Disadvantaged WOSB',
    abbrev: 'EDWOSB',
    description:
      'Certified Economically Disadvantaged Woman-Owned Small Business for expanded set-aside eligibility.',
    verified: true,
    badge: true,
  },
  {
    name: '[Additional Certification]',
    abbrev: '[CERT]',
    description: '[Description of additional certification, if applicable.]',
    verified: false,
    badge: false,
  },
];

export const naicsCodes = [
  {
    code: '541611',
    description:
      'Administrative Management and General Management Consulting Services',
    primary: true,
  },
  {
    code: '541614',
    description:
      'Process, Physical Distribution, and Logistics Consulting Services',
  },
  {
    code: '236220',
    description: 'Commercial and Institutional Building Construction',
  },
  {
    code: '562910',
    description: 'Remediation Services',
  },
  {
    code: '561210',
    description: 'Facilities Support Services',
  },
];

export const pscCodes = [
  { code: 'R499', description: 'Other Professional Services' },
  { code: 'Z2AA', description: 'Maintenance of Office Buildings' },
  { code: 'S216', description: 'Housekeeping, Facilities Operations Support' },
];

export const coreCompetencies = [
  {
    title: 'Program & Project Management',
    summary:
      'End-to-end program oversight from planning through closeout, keeping complex federal projects on schedule and within budget.',
    description:
      'We manage multi-phase federal programs with disciplined scheduling, risk management, and stakeholder coordination. Our PMP-certified managers deliver measurable results on time and within budget, from initial planning through final closeout.',
    icon: 'clipboard',
  },
  {
    title: 'Facilities Operations & Maintenance',
    summary:
      'Day-to-day operations, preventive maintenance, and lifecycle management for government-owned facilities.',
    description:
      'Ridge provides full-spectrum facilities management including preventive and corrective maintenance, building systems operations, grounds keeping, and lifecycle planning. We keep mission-critical facilities operational, safe, and compliant.',
    icon: 'building',
  },
  {
    title: 'Logistics & Supply Chain Management',
    summary:
      'Responsive supply chain solutions ensuring the right materials reach the right location on schedule.',
    description:
      'From warehousing and inventory control to distribution and transportation management, we build logistics systems that reduce cost, improve visibility, and ensure uninterrupted supply to federal operations.',
    icon: 'truck',
  },
  {
    title: 'Construction Management & Oversight',
    summary:
      'Independent oversight of construction projects ensuring quality, safety, and contract compliance.',
    description:
      'We provide construction management, quality assurance, schedule analysis, and contract compliance oversight for renovation, new construction, and infrastructure projects across federal installations.',
    icon: 'hardhat',
  },
  {
    title: 'Environmental Compliance & Remediation',
    summary:
      'Environmental assessments, remediation planning, and regulatory compliance support.',
    description:
      'Ridge delivers Phase I and Phase II environmental site assessments, remediation action plans, NEPA compliance support, and hazardous materials management. We help agencies meet environmental obligations while keeping projects moving.',
    icon: 'leaf',
  },
];

export const pastPerformance = [
  {
    title: 'Facilities Maintenance and Operations Support',
    agency: 'Department of Veterans Affairs',
    customer: 'VA Medical Center, [Location]',
    contractNumber: '[Contract Number]',
    value: '[Contract Value]',
    period: '[Start Year] to [End Year]',
    role: 'Prime Contractor',
    scope:
      'Provided comprehensive facilities maintenance, building systems operations, and preventive maintenance for a 500,000 sq. ft. VA medical campus serving over 40,000 veterans annually.',
    outcome:
      'Achieved 98% work order completion rate within SLA timelines. Reduced emergency maintenance calls by 30% through a proactive preventive maintenance program. Received "Excellent" CPARS rating.',
    challenge:
      'The facility had aging infrastructure with deferred maintenance backlogs, creating frequent service disruptions in patient care areas.',
    solution:
      'Implemented a priority-based maintenance scheduling system, cross-trained technicians for multi-trade response, and built a predictive maintenance dashboard to address failures before they affected operations.',
    category: 'Facilities',
  },
  {
    title: 'Environmental Remediation and Site Restoration',
    agency: 'U.S. Army Corps of Engineers',
    customer: 'USACE, [District]',
    contractNumber: '[Contract Number]',
    value: '[Contract Value]',
    period: '[Start Year] to [End Year]',
    role: 'Prime Contractor',
    scope:
      'Led environmental assessment and remediation of contaminated soil and groundwater at a former military installation, including removal of underground storage tanks and restoration of 15 acres.',
    outcome:
      'Completed remediation 45 days ahead of schedule with zero safety incidents. Achieved regulatory closure from state environmental agency on first submission.',
    challenge:
      'Complex contamination profile with multiple contaminant types requiring different treatment approaches, combined with a compressed regulatory timeline.',
    solution:
      'Developed a phased remediation plan that ran soil excavation and groundwater treatment in parallel, coordinated weekly with the state regulator to avoid review delays, and maintained a dedicated safety officer on site.',
    category: 'Environmental',
  },
  {
    title: 'Construction Management and Quality Assurance',
    agency: 'Department of Defense',
    customer: '[Military Installation, Location]',
    contractNumber: '[Contract Number]',
    value: '[Contract Value]',
    period: '[Start Year] to [End Year]',
    role: 'Prime Contractor',
    scope:
      'Provided independent construction management oversight, quality assurance inspections, and schedule analysis for a $25M barracks renovation project covering four buildings.',
    outcome:
      'Identified and resolved 150+ quality deficiencies before substantial completion, keeping the project within 2% of the original budget. Delivered on the original schedule despite two unforeseen site conditions.',
    challenge:
      'Multiple concurrent renovation phases in occupied buildings required careful coordination to maintain habitability standards while construction progressed.',
    solution:
      'Created a phased occupancy and construction plan that minimized relocations, conducted daily quality walks with the construction contractor, and held weekly progress reviews with the Contracting Officer Representative.',
    category: 'Construction',
  },
  {
    title: 'Program Management and Administrative Support',
    agency: 'General Services Administration',
    customer: 'GSA, [Region]',
    contractNumber: '[Contract Number]',
    value: '[Contract Value]',
    period: '[Start Year] to [End Year]',
    role: 'Prime Contractor',
    scope:
      'Delivered program management, procurement support, and administrative services for a portfolio of 12 federal building operations across a multi-state region.',
    outcome:
      'Standardized reporting across all 12 facilities, reducing administrative processing time by 40%. Supported successful execution of $15M in annual facility operations budgets with zero audit findings.',
    challenge:
      'Inconsistent processes and reporting formats across facilities made portfolio-level visibility difficult for regional leadership.',
    solution:
      'Designed and deployed standardized templates, a centralized tracking system, and monthly portfolio dashboards. Trained facility managers on the new processes to ensure adoption.',
    category: 'Management',
  },
];

export const leadership = [
  {
    name: '[President/CEO Name]',
    title: 'President & Chief Executive Officer',
    bio: '[Brief professional bio highlighting years of experience, relevant federal contracting background, leadership philosophy, and key achievements. Two to three sentences that convey credibility and stability.]',
    image: null,
  },
  {
    name: '[VP Operations Name]',
    title: 'Vice President of Operations',
    bio: '[Brief professional bio highlighting operational expertise, relevant agency experience, certifications, and track record. Two to three sentences.]',
    image: null,
  },
  {
    name: '[Director of Contracts Name]',
    title: 'Director of Contracts & Compliance',
    bio: '[Brief professional bio highlighting contracting expertise, FAR/DFARS knowledge, compliance track record, and relevant credentials. Two to three sentences.]',
    image: null,
  },
];

export const contractVehicles = [
  {
    name: '[GSA Schedule / GWAC / IDIQ Name]',
    number: '[Contract Number]',
    description:
      '[Description of the contract vehicle, ordering information, and what services are available through it.]',
    orderingGuide:
      '[How contracting officers can place orders through this vehicle.]',
  },
];

export const differentiators = [
  {
    title: 'Responsive and Reliable',
    description:
      'We answer the phone, meet deadlines, and do what we say. Federal program managers count on Ridge because we communicate proactively and deliver consistently.',
  },
  {
    title: 'Specialized, Not Spread Thin',
    description:
      'We focus on what we do best: program management, facilities, construction oversight, and environmental services. Depth of expertise means lower risk for your program.',
  },
  {
    title: 'WOSB Set-Aside Ready',
    description:
      'As a certified Woman-Owned Small Business, Ridge helps agencies meet socioeconomic contracting goals while delivering experienced, capable performance.',
  },
  {
    title: 'Proven Federal Track Record',
    description:
      'Our past performance speaks for itself: on-time delivery, within-budget execution, and strong CPARS ratings across multiple agencies and contract types.',
  },
];

export const teamingBenefits = [
  {
    title: 'WOSB/EDWOSB Certification',
    description:
      'Ridge brings verified small business status to your team, helping meet socioeconomic subcontracting goals and strengthening proposals for set-aside and full-and-open competitions.',
  },
  {
    title: 'Proven Past Performance',
    description:
      'We contribute relevant past performance references with strong CPARS ratings, adding credibility to proposals in facilities, environmental, and construction management.',
  },
  {
    title: 'Flexible and Collaborative',
    description:
      'We integrate seamlessly into prime contractor teams, matching your processes and reporting requirements. Our leadership is accessible and responsive throughout the period of performance.',
  },
  {
    title: 'Specialized Capabilities',
    description:
      'Ridge fills critical capability gaps in program management, facilities operations, environmental compliance, and construction oversight without adding overhead.',
  },
];

export const news = [
  {
    id: 'contract-award-va-2024',
    title: 'Ridge Project Services Awarded VA Facilities Maintenance Contract',
    date: '[YYYY-MM-DD]',
    summary:
      'Ridge was selected as the prime contractor for a multi-year facilities maintenance and operations contract supporting a VA Medical Center, reinforcing our commitment to serving those who served.',
    category: 'Contract Award',
    featured: true,
  },
  {
    id: 'wosb-recertification-2024',
    title: 'Ridge Completes WOSB Recertification',
    date: '[YYYY-MM-DD]',
    summary:
      'Ridge Project Services has successfully completed its Woman-Owned Small Business recertification through the SBA, maintaining eligibility for WOSB and EDWOSB set-aside contracts.',
    category: 'Certification',
    featured: false,
  },
  {
    id: 'safety-milestone-2024',
    title: 'Ridge Achieves Two Years Without a Lost-Time Safety Incident',
    date: '[YYYY-MM-DD]',
    summary:
      'Our field teams have maintained an outstanding safety record across all active project sites, reflecting our commitment to protecting our people and our clients’ operations.',
    category: 'Company News',
    featured: false,
  },
  {
    id: 'industry-event-2024',
    title: 'Ridge Presents at Federal Facilities Management Conference',
    date: '[YYYY-MM-DD]',
    summary:
      'Ridge leadership shared insights on proactive maintenance strategies for aging federal facilities at this year’s conference, connecting with agency leaders and industry partners.',
    category: 'Thought Leadership',
    featured: false,
  },
];

export const careers = [
  {
    id: 'project-manager',
    title: 'Project Manager',
    location: '[City, State]',
    type: 'Full-Time',
    clearance: '[Clearance Requirement]',
    summary:
      'Lead federal project delivery from planning through closeout. PMP certification and five or more years of government contracting experience required.',
  },
  {
    id: 'facilities-tech',
    title: 'Facilities Maintenance Technician',
    location: '[City, State]',
    type: 'Full-Time',
    clearance: '[Clearance Requirement]',
    summary:
      'Perform preventive and corrective maintenance on building systems at a federal facility. Multi-trade experience preferred.',
  },
  {
    id: 'environmental-specialist',
    title: 'Environmental Specialist',
    location: '[City, State]',
    type: 'Full-Time',
    clearance: '[Clearance Requirement]',
    summary:
      'Support environmental assessments, remediation projects, and regulatory compliance activities. Three or more years of relevant experience required.',
  },
];

export const seoMeta = {
  home: {
    title:
      'Ridge Project Services | Woman-Owned Small Business Government Contractor',
    description:
      'Ridge Project Services is a WOSB delivering program management, facilities operations, construction oversight, and environmental services to federal agencies.',
  },
  about: {
    title: 'About Ridge Project Services | Our Mission & Leadership',
    description:
      'Learn about Ridge Project Services, a Woman-Owned Small Business with a proven track record in federal program management, facilities operations, and construction oversight.',
  },
  capabilities: {
    title:
      'Capabilities & Services | Ridge Project Services',
    description:
      'Core competencies in program management, facilities operations and maintenance, logistics, construction management, and environmental compliance for federal agencies.',
  },
  pastPerformance: {
    title: 'Past Performance | Ridge Project Services',
    description:
      'Representative federal contract experience across facilities maintenance, environmental remediation, construction management, and program support.',
  },
  capabilityStatement: {
    title:
      'Capability Statement | Ridge Project Services',
    description:
      'Download the Ridge Project Services capability statement. WOSB/EDWOSB certified, UEI, CAGE, NAICS codes, core competencies, and past performance summary.',
  },
  contracts: {
    title:
      'Contracts & Certifications | Ridge Project Services',
    description:
      'WOSB/EDWOSB certifications, NAICS codes, PSC codes, UEI, CAGE, contract vehicles, and set-aside eligibility for Ridge Project Services.',
  },
  contact: {
    title: 'Contact Ridge Project Services',
    description:
      'Contact Ridge Project Services for federal contracting opportunities, teaming arrangements, and capability briefings. Woman-Owned Small Business.',
  },
  teaming: {
    title:
      'Teaming & Partnerships | Ridge Project Services',
    description:
      'Partner with Ridge Project Services. WOSB/EDWOSB certification, proven past performance, and specialized capabilities for your federal proposal team.',
  },
  news: {
    title: 'News & Insights | Ridge Project Services',
    description:
      'Latest contract awards, certifications, company milestones, and thought leadership from Ridge Project Services.',
  },
  careers: {
    title: 'Careers at Ridge Project Services',
    description:
      'Join the Ridge Project Services team. Current openings in project management, facilities maintenance, environmental services, and more.',
  },
};

export const values = [
  {
    title: 'Mission First',
    description:
      'Our clients serve the public. We treat their mission as our own and align every decision with the outcomes that matter to the people they serve.',
  },
  {
    title: 'Integrity in Every Detail',
    description:
      'We do what we say, report what we find, and hold ourselves to a higher standard than the contract requires. Trust is earned through consistency.',
  },
  {
    title: 'Relentless Reliability',
    description:
      'Federal programs depend on predictability. We build teams, systems, and habits that deliver on time, on budget, and without surprises.',
  },
  {
    title: 'People-Centered Performance',
    description:
      'Great results start with great people. We invest in our team, respect our partners, and build relationships that last beyond single contracts.',
  },
];
