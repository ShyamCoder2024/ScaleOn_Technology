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
  { id: 'work', label: 'Work' },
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

export const products = [
  {
    id: 'voice',
    eyebrow: 'Voice AI',
    title: 'The 24/7 Sales Agent That Never Sleeps',
    description: 'Handles customer calls, books appointments, and syncs data automatically. No more missed opportunities.',
    tags: ['Voice AI', 'CRM', 'Automation'],
    accent: '#fb7185',
  },
  {
    id: 'commerce',
    eyebrow: 'Commerce platform',
    title: 'ScaleOn E-Commerce Engine',
    description: 'A config-driven platform for Indian SMBs. Fully admin-controlled, ultra-fast and enterprise-stable — no developer needed after deployment.',
    tags: ['E-Commerce', 'SMB India', 'Config-Driven'],
    accent: '#a78bfa',
    link: 'https://scale-on-e-commerce-engine-frontend.vercel.app/',
  },
  {
    id: 'lms',
    eyebrow: 'Education AI',
    title: 'AI-Powered Learning Management System',
    description: 'An enterprise-grade platform handling 5,000+ users, with AI-generated quizzes, automated grading and deep analytics. Built for high-scale education.',
    tags: ['LMS', 'Education AI', 'Enterprise'],
    accent: '#60a5fa',
    link: 'https://studywise-banking-site.vercel.app/dashboard',
  },
  {
    id: 'whatsapp',
    eyebrow: 'Messaging',
    title: 'WhatsApp Growth Engine',
    description: 'Turn everyday conversations into consistent conversions with automated follow-ups, broadcast campaigns and instant support replies.',
    tags: ['WhatsApp API', 'Marketing', 'Support'],
    accent: '#34d399',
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
        { label: 'Our work', href: '#work' },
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
