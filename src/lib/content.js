// Single source of truth for the landing page copy. The FAQ list also feeds
// the FAQPage structured data emitted at prerender time, so keep them here.

export const contact = {
  email: 'scaleontechnology@gmail.com',
  whatsappUrl:
    'https://wa.me/918459311191?text=Hi%2C%20I%27m%20interested%20in%20your%20automation%20services',
  location: 'Pune, Maharashtra, India',
  linkedin: 'https://www.linkedin.com/in/scaleon-technologies-242840373/',
  instagram: 'https://www.instagram.com/scaleon_technologies/',
};

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'solutions', label: 'Solutions' },
  { id: 'work', label: 'Products' },
  { id: 'process', label: 'Process' },
  { id: 'faq', label: 'FAQ' },
];

export const industries = [
  'Clinics & Healthcare',
  'Restaurants & Cafes',
  'Real Estate Firms',
  'Service Agencies',
  'Retail Stores',
  'Logistics',
  'Manufacturing',
  'E-commerce',
];

export const problems = [
  'Missed calls & leads = lost revenue',
  'Manual follow-ups that never happen',
  'No visibility on actual sales numbers',
  'Too many disconnected tools & spreadsheets',
];

export const solutions = [
  'AI answers calls & books appointments 24/7',
  'Auto-WhatsApp follow-ups for every lead',
  'Real-time automated business dashboards',
  'One unified system for your entire team',
];

export const services = [
  {
    id: 'calling',
    title: 'AI Calling & Support Agents',
    description: 'Never miss a call. Customers get instant answers and appointments are booked automatically — day or night.',
    tags: ['Voice AI', '24/7 answering', 'Appointment booking'],
  },
  {
    id: 'crm',
    title: 'Sales & CRM Automation',
    description: 'Every lead tracked. Every follow-up automated. Your pipeline moves even when your team is busy.',
    tags: ['Lead tracking', 'Auto follow-ups', 'Pipeline'],
  },
  {
    id: 'saas',
    title: 'SaaS Applications',
    description: 'Custom cloud platforms to manage your entire business from anywhere — with real-time analytics built in.',
    tags: ['Custom dashboards', 'Real-time analytics', 'Secure hosting', 'Mobile-friendly'],
  },
  {
    id: 'custom',
    title: 'Custom Business Automation',
    description: 'Built specifically for how your business works — workflows, scheduling and data sync that run on their own.',
    tags: ['Workflow automation', 'Process optimisation', 'Task scheduling', 'Data sync'],
  },
];

// Added to the address of every walkthrough video and poster. It goes up
// whenever they are re-recorded, so a browser never plays a copy of an older
// recording it saved (versioned files are cached for a year, see vercel.json).
export const mediaVersion = '?v=2';

// Every product has a 12-second walkthrough video recorded from the mockup
// studio (design/mockups). `beats` drive both the on-video captions and the
// step highlights on the site, so they always stay in sync.
export const products = [
  {
    id: 'commerce',
    featured: true,
    name: 'ScaleOn Commerce',
    category: 'E-commerce platform',
    title: 'Your own premium online store, live in days',
    description:
      'A multi-business e-commerce platform for Indian SMBs. Any business can launch a beautiful store, take orders from the web and WhatsApp, and run stock, invoices and shipping from one admin — no developer needed.',
    beats: [
      { at: 0, label: 'Launch a store in a few clicks' },
      { at: 4, label: 'Orders flow in from web & WhatsApp' },
      { at: 8, label: 'Invoices, stock & shipping on autopilot' },
    ],
    tags: ['Multi-store', 'UPI checkout', 'GST invoices'],
    accent: '#7c5cff',
    link: 'https://scale-on-e-commerce-engine-frontend.vercel.app/',
  },
  {
    id: 'pos',
    featured: true,
    name: 'ScaleOn POS',
    category: 'Restaurant & café POS',
    title: 'Run your whole restaurant from one screen',
    description:
      'Complete restaurant and café management — table and QR orders, kitchen tickets, GST billing, inventory and daily reports. Built for busy kitchens that can’t afford a slow counter.',
    beats: [
      { at: 0, label: 'Take orders by table or QR menu' },
      { at: 4, label: 'The kitchen gets the ticket instantly' },
      { at: 8, label: 'Bill, GST & UPI in one tap' },
    ],
    tags: ['Table & QR orders', 'Kitchen display', 'GST billing'],
    accent: '#f97316',
  },
  {
    id: 'academy',
    featured: true,
    name: 'ScaleOn Academy',
    category: 'Learning platform',
    title: 'Your coaching institute, online',
    description:
      'A complete learning platform for tuition and coaching institutes — live classes, recorded lectures, AI-generated tests with automatic grading, and progress reports for parents. Built to handle 5,000+ learners.',
    beats: [
      { at: 0, label: 'Live classes for every batch' },
      { at: 4, label: 'AI-generated tests, graded automatically' },
      { at: 8, label: 'Progress reports sent to parents' },
    ],
    tags: ['Live classes', 'AI tests', 'Parent reports'],
    accent: '#2a82ee',
    link: 'https://studywise-banking-site.vercel.app/dashboard',
  },
  {
    id: 'voice',
    featured: true,
    name: 'ScaleOn Voice',
    category: 'AI calling agent',
    title: 'The 24/7 sales agent that never misses a call',
    description:
      'An AI voice agent that answers every call, understands what the customer needs, qualifies the lead, books the appointment and updates your CRM — day or night.',
    beats: [
      { at: 0, label: 'Answers every call instantly' },
      { at: 4, label: 'Understands, qualifies and books' },
      { at: 8, label: 'Lead synced to your CRM & WhatsApp' },
    ],
    tags: ['Voice AI', 'Lead qualification', 'CRM sync'],
    accent: '#f43f5e',
  },
  {
    id: 'payments',
    name: 'ScaleOn Pay',
    category: 'Payments platform',
    title: 'Collect payments and settle them automatically',
    description:
      'Our own payments platform — one checkout for UPI, cards and netbanking, payment links, real-time tracking, automatic settlements and reconciliation, with a developer-friendly API.',
    beats: [
      { at: 0, label: 'One checkout for UPI, cards & netbanking' },
      { at: 4, label: 'Every rupee tracked in real time' },
      { at: 8, label: 'Settlements reconciled automatically' },
    ],
    tags: ['UPI & cards', 'Payment links', 'Auto-reconciliation'],
    accent: '#10b981',
  },
  {
    id: 'school',
    name: 'ScaleOn School',
    category: 'School management',
    title: 'Attendance, fees and report cards — handled',
    description:
      'A complete school ERP — digital attendance, online fee collection with reminders, timetables, exams and report cards, with instant updates for parents.',
    beats: [
      { at: 0, label: 'Attendance marked in seconds' },
      { at: 4, label: 'Fees collected online, with reminders' },
      { at: 8, label: 'Report cards generated automatically' },
    ],
    tags: ['Attendance', 'Online fees', 'Report cards'],
    accent: '#ec4899',
  },
  {
    id: 'hospital',
    name: 'ScaleOn Care',
    category: 'Hospital management',
    title: 'A calmer front desk and a connected hospital',
    description:
      'Hospital and clinic management — appointments and OPD queues, admissions and beds, prescriptions, lab reports and billing, all connected in one system.',
    beats: [
      { at: 0, label: 'Appointments & OPD queue without chaos' },
      { at: 4, label: 'Beds and admissions in real time' },
      { at: 8, label: 'Prescriptions, lab & billing connected' },
    ],
    tags: ['OPD & appointments', 'Bed management', 'Lab & billing'],
    accent: '#0ea5e9',
  },
  {
    id: 'pharmacy',
    name: 'ScaleOn Pharma',
    category: 'Pharmacy management',
    title: 'Faster billing and zero expired stock',
    description:
      'Pharmacy software with quick prescription billing, batch and expiry tracking, low-stock alerts and automatic purchase orders to your distributors.',
    beats: [
      { at: 0, label: 'Bill a prescription in seconds' },
      { at: 4, label: 'Batch & expiry tracked automatically' },
      { at: 8, label: 'Reorders raised before stock runs out' },
    ],
    tags: ['Fast billing', 'Expiry alerts', 'Auto-reorder'],
    accent: '#0d9488',
  },
  {
    id: 'billing',
    name: 'ScaleOn Billing',
    category: 'Billing & GST',
    title: 'GST invoices and returns without the headache',
    description:
      'Create GST-ready invoices in one click, generate e-invoices and e-way bills, track payments, and keep GSTR-1 and GSTR-3B ready to file.',
    beats: [
      { at: 0, label: 'GST invoice created in one click' },
      { at: 4, label: 'E-invoice & e-way bill generated' },
      { at: 8, label: 'GSTR-1 & 3B ready to file' },
    ],
    tags: ['GST invoices', 'E-invoicing', 'GSTR returns'],
    accent: '#4f46e5',
  },
  {
    id: 'otp',
    name: 'ScaleOn Verify',
    category: 'OTP & WhatsApp OTP API',
    title: 'OTPs on WhatsApp with a single API call',
    description:
      'A free OTP service plus a WhatsApp OTP API. Plug it into your app or website and your users get verification codes on WhatsApp in seconds, with delivery tracking built in.',
    beats: [
      { at: 0, label: 'One API call sends the OTP' },
      { at: 4, label: 'Delivered on WhatsApp in seconds' },
      { at: 8, label: 'Every delivery tracked live' },
    ],
    tags: ['WhatsApp OTP', 'REST API', 'Free OTP service'],
    accent: '#22c55e',
  },
  {
    id: 'agents',
    name: 'ScaleOn Agents',
    category: 'Automation agents',
    title: 'AI agents that do the busywork, 24/7',
    description:
      'Custom automation agents that capture leads, qualify them, send WhatsApp follow-ups, update your sheets and CRM, and alert your team — around the clock.',
    beats: [
      { at: 0, label: 'Design the workflow visually' },
      { at: 4, label: 'AI agents do the work' },
      { at: 8, label: 'Runs 24/7 — nothing slips through' },
    ],
    tags: ['WhatsApp follow-ups', 'Lead routing', 'Sheets & CRM'],
    accent: '#84cc16',
  },
  {
    id: 'construction',
    name: 'ScaleOn Build',
    category: 'Construction management',
    title: 'Every site, budget and deadline in one view',
    description:
      'Construction project management — progress tracking, budgets and material control, schedules, contractor coordination and daily site reports with photos.',
    beats: [
      { at: 0, label: 'Track every site in one dashboard' },
      { at: 4, label: 'Budgets & materials under control' },
      { at: 8, label: 'Daily site reports from the field' },
    ],
    tags: ['Progress tracking', 'Budget control', 'Site reports'],
    accent: '#f59e0b',
  },
  {
    id: 'architecture',
    name: 'ScaleOn Studio',
    category: 'Architecture & design',
    title: 'Plans, 3D views and client approvals together',
    description:
      'Software for architecture and interior studios — manage drawings and 3D views, share revisions with clients for approval, and generate BOQs and cost estimates.',
    beats: [
      { at: 0, label: 'Plans, 3D views & revisions together' },
      { at: 4, label: 'Clients review and approve online' },
      { at: 8, label: 'BOQ & estimates generated automatically' },
    ],
    tags: ['3D & drawings', 'Client approvals', 'BOQ & estimates'],
    accent: '#a16207',
  },
];

export const steps = [
  {
    title: 'Audit',
    description: 'We study where you lose time & money.',
    deliverables: ['Workflow walkthrough', 'Leak & bottleneck map'],
  },
  {
    title: 'Deploy',
    description: 'We integrate AI into your workflow.',
    deliverables: ['AI agents & automations', 'Tool integrations'],
  },
  {
    title: 'Scale',
    description: 'You grow without hiring more people.',
    deliverables: ['Live dashboards', 'Ongoing support'],
  },
];

// The feature mosaic between "How it works" and "Who we help"
// (components/Overview.jsx). The tool chips and the sample week in the chart
// are drawn there, next to their artwork.
export const overview = {
  automate: {
    accent: 'Automate',
    title: ['your work.', 'Focus on what matters.'],
    description: 'AI-powered workflows that save teams hours every week.',
    badge: 'Workflow Automated',
  },
  notification: {
    title: 'Automation completed!',
    text: 'Weekly client report sent automatically',
    time: '2:34 PM',
  },
  connect: {
    title: ['Connect your', 'Tools Now.'],
    description: '120+ integrations available',
  },
  insights: {
    tag: 'Productivity Insights',
    value: '48 hours',
    label: 'saved this week!',
  },
  search: {
    title: ['Find anything', 'instantly'],
    placeholder: 'Search tasks, docs, workflows...',
  },
};

export const audiences = [
  {
    id: 'clinics',
    title: 'Clinics & Salons',
    description: 'Appointment booking, reminders and fewer no-shows.',
  },
  {
    id: 'realestate',
    title: 'Real Estate Firms',
    description: 'Instant lead response and site-visit follow-ups.',
  },
  {
    id: 'restaurants',
    title: 'Restaurants & Cafes',
    description: 'Orders, reservations and WhatsApp campaigns.',
  },
  {
    id: 'agencies',
    title: 'Service Agencies',
    description: 'CRM, client onboarding and reporting on autopilot.',
  },
  {
    id: 'founders',
    title: 'SMB Founders',
    description: 'One dashboard for sales, team and daily operations.',
  },
];

export const principles = [
  { dont: "We don't sell generic software.", instead: 'Every system is built around your workflow.' },
  { dont: "We don't force unnecessary tools.", instead: 'We plug into the tools you already use.' },
  { dont: "We don't disappear after delivery.", instead: 'Dedicated support as you scale.' },
  { dont: "We don't build systems you can't understand.", instead: 'Simple to run — even if you are not tech-savvy.' },
];

export const cta = {
  eyebrow: 'Transform today',
  title: 'Ready to remove the manual work?',
  description:
    'Get a free automation plan tailored to your business structure. Practical steps you can implement next week.',
  note: '100% free · No obligation',
  call: {
    title: 'Book your strategy call',
    description: '15-minute call to identify your biggest automation opportunities.',
  },
};

export const footer = {
  tagline: 'Building the future of business automation. We replace manual workflows with intelligent systems.',
  columns: [
    {
      title: 'Company',
      links: [
        { label: 'About us', href: '#about' },
        { label: 'Our products', href: '#work' },
        { label: 'How it works', href: '#process' },
        { label: 'FAQ', href: '#faq' },
      ],
    },
    {
      title: 'Services',
      links: [
        { label: 'AI Automation', href: '#solutions' },
        { label: 'CRM Solutions', href: '#solutions' },
        { label: 'SaaS Applications', href: '#solutions' },
        { label: 'Consulting', href: '#contact' },
      ],
    },
  ],
};

export const results = [
  { value: 70, suffix: '%', label: 'Fewer no-shows' },
  { value: 40, suffix: '%', label: 'Higher conversions' },
  { value: 80, suffix: '%', label: 'Less manual data entry' },
  { value: 24, suffix: '/7', label: 'Automated operations' },
];

export const testimonials = [
  {
    text: "ScaleOn's automation tools helped us reduce manual data entry by 80%. As a textile manufacturer, this efficiency is crucial for our margins.",
    name: 'Rajesh Kumar',
    role: 'Owner, Kumar Textiles',
  },
  {
    text: "The AI chatbot handles customer queries 24/7. We've seen a 40% increase in online orders since integrating it into our website.",
    name: 'Priya Sharma',
    role: 'Founder, StyleHub Boutique',
  },
  {
    text: 'Managing inventory for my three hardware stores was a nightmare. This ERP solution unified everything perfectly.',
    name: 'Amit Patel',
    role: 'Director, Patel Hardware & Tools',
  },
  {
    text: 'Professional and timely delivery. The custom dashboard gave me visibility into my logistics business that I never had before.',
    name: 'Suresh Reddy',
    role: 'CEO, Reddy Logistics',
  },
  {
    text: 'Best decision for our coaching center. The student management system saves us hours of admin work every week.',
    name: 'Anjali Gupta',
    role: 'Principal, Excel Academy',
  },
  {
    text: 'ScaleOn understood our specific needs as a B2B supplier. The automated invoicing system basically pays for itself.',
    name: 'Vikram Singh',
    role: 'MD, Singh Industrial Supplies',
  },
  {
    text: 'Our restaurant chain needed a better POS integration. These guys delivered a seamless solution that works flawlessly.',
    name: 'Arjun Nair',
    role: 'Founder, Spice Route Kitchens',
  },
  {
    text: 'Highly recommended for any Indian SME looking to digitize. The support team speaks our language and understands our market.',
    name: 'Swati Deshmukh',
    role: 'Co-founder, Deshmukh Interiors',
  },
  {
    text: "From a local shop to an online brand, ScaleOn's e-commerce tools made the transition incredibly smooth.",
    name: 'Manoj Verma',
    role: 'Owner, Verma Electronics',
  },
];

export const faqs = [
  {
    question: 'Is this custom-built for my business?',
    answer:
      "Yes. We don't sell generic templates. We analyze your specific workflow — whether you're a clinic, agency, or retailer — and build automation that fits exactly how you operate.",
  },
  {
    question: 'How long does setup take?',
    answer:
      "Most systems go live in 2–4 weeks. We handle the entire audit, build, and integration process so you don't have to pause your operations.",
  },
  {
    question: 'Is it expensive?',
    answer:
      'We prioritize ROI. Our solutions are designed to pay for themselves by recovering lost leads and saving manual labor hours. We offer flexible pricing based on the complexity of your needs.',
  },
  {
    question: 'Do you provide support?',
    answer:
      "Always. We don't just hand over the keys and leave. You get dedicated support to ensure your systems keep running smoothly as you scale.",
  },
  {
    question: 'Can this integrate with WhatsApp / existing tools?',
    answer:
      'Absolutely. We specialize in WhatsApp automation and can integrate with your existing CRM, sheets, or booking software.',
  },
  {
    question: 'Do I need to be tech-savvy to use it?',
    answer:
      'No. Everything we build works even if you are not tech-savvy. We handle the technical setup completely, and your team keeps working the way it already does — no long training needed.',
  },
  {
    question: 'Which businesses do you work with?',
    answer:
      'Clinics and salons, real estate firms, restaurants and cafes, service agencies, retailers, logistics, manufacturing and e-commerce businesses. If your business runs on calls, WhatsApp, Excel, or manual follow-ups, it is built for you.',
  },
];
