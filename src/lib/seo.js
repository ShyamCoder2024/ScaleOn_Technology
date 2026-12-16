// Everything search engines and AI assistants are told about the company,
// built from the same content the page shows (./content.js) so it can never
// drift from what visitors read:
//
//   jsonLdGraph()   structured data, added to the page <head> at build time
//   markdownPage()  the whole site as plain Markdown  -> /index.md, /llms-full.txt
//   llmsTxt()       a short index for AI tools         -> /llms.txt
//   sitemapXml()                                       -> /sitemap.xml
//
// Nothing here runs in the browser: main.jsx loads it only while prerendering
// and vite.config.js while building.
import {
  audiences,
  contact,
  cta,
  faqs,
  industries,
  mediaVersion,
  principles,
  problems,
  products,
  services,
  solutions,
  steps,
} from './content.js';

export const SITE_URL = 'https://www.scaleontechnology.in';

// The day the visible content last changed. Search engines only trust this
// date when it is honest, so move it when the copy changes, not on every build.
export const CONTENT_UPDATED = '2026-12-16';

// The search title and description. index.html carries the same two strings;
// the build fails if they ever differ (scripts/verify-prerender.mjs).
export const page = {
  title: 'AI Agents & Business Automation in Pune | Scaleon Technology',
  description:
    'Scaleon Technology is a Pune-based software agency building AI calling agents, WhatsApp and CRM automation, and custom SaaS for Indian businesses.',
};

export const company = {
  name: 'Scaleon Technology',
  shortName: 'ScaleOn',
  alternateNames: ['ScaleOn', 'ScaleOn Technology'],
  slogan: 'We build the tools that build your growth.',
  summary:
    'Scaleon Technology (ScaleOn) is a Pune-based software agency that builds AI agents, automation and SaaS tools for Indian businesses. It replaces manual work with systems that run on their own, so a business can grow without hiring more people.',
  founder: 'Shyam Mangaonkar',
  founded: '2024',
  address: {
    street: 'Shastri Nagar',
    city: 'Pune',
    region: 'Maharashtra',
    postalCode: '411038',
    country: 'IN',
  },
  hours: { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '18:00' },
  languages: ['English', 'Hindi'],
  priceRange: '₹₹',
  logo: `${SITE_URL}/brand/icon-512.png`,
  image: `${SITE_URL}/og-image.jpg`,
};

const whatsappNumber = contact.whatsappUrl.match(/wa\.me\/(\d+)/)[1];
const phone = `+${whatsappNumber}`;
const phoneDisplay = `+${whatsappNumber.slice(0, 2)} ${whatsappNumber.slice(2, 7)} ${whatsappNumber.slice(7)}`;
const whatsappLink = `https://wa.me/${whatsappNumber}`;

const anchor = (hash) => `${SITE_URL}/#${hash}`;
const productUrl = (product) => anchor(`product-${product.id}`);
const productImage = (product) => `${SITE_URL}/work/${product.id}-1280.webp${mediaVersion}`;

const productsIntro =
  'Thirteen platforms we have designed and built for Indian businesses — from restaurants and schools to hospitals and builders. Every deployment is configured and branded for the business that uses it.';

export function jsonLdGraph() {
  const organization = { '@id': anchor('organization') };
  const india = { '@type': 'Country', name: 'India' };
  const smallBusinesses = { '@type': 'BusinessAudience', audienceType: 'Small and medium businesses in India' };

  const serviceNodes = services.map((service) => ({
    '@type': 'Service',
    '@id': anchor(`service-${service.id}`),
    name: service.title,
    serviceType: service.title,
    description: service.description,
    url: anchor('solutions'),
    provider: organization,
    areaServed: india,
    audience: smallBusinesses,
  }));

  const productNodes = products.map((product) => ({
    '@type': 'Service',
    '@id': anchor(`product-${product.id}`),
    name: product.name,
    category: product.category,
    serviceType: product.category,
    slogan: product.title,
    description: product.description,
    image: productImage(product),
    url: productUrl(product),
    brand: { '@type': 'Brand', name: company.shortName },
    provider: organization,
    areaServed: india,
    audience: smallBusinesses,
  }));

  const catalog = (id, name, description, url, nodes) => ({
    '@type': 'OfferCatalog',
    '@id': anchor(id),
    name,
    description,
    url,
    numberOfItems: nodes.length,
    itemListElement: nodes.map((node) => ({ '@type': 'Offer', itemOffered: { '@id': node['@id'] } })),
  });

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'ProfessionalService'],
        '@id': organization['@id'],
        name: company.name,
        alternateName: company.alternateNames,
        url: `${SITE_URL}/`,
        logo: {
          '@type': 'ImageObject',
          '@id': anchor('logo'),
          url: company.logo,
          contentUrl: company.logo,
          width: 512,
          height: 512,
          caption: company.name,
        },
        image: company.image,
        description: company.summary,
        slogan: company.slogan,
        foundingDate: company.founded,
        founder: {
          '@type': 'Person',
          '@id': anchor('founder'),
          name: company.founder,
          jobTitle: 'Founder',
          worksFor: organization,
        },
        address: {
          '@type': 'PostalAddress',
          streetAddress: company.address.street,
          addressLocality: company.address.city,
          addressRegion: company.address.region,
          postalCode: company.address.postalCode,
          addressCountry: company.address.country,
        },
        areaServed: india,
        email: contact.email,
        telephone: phone,
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'sales',
          email: contact.email,
          telephone: phone,
          url: whatsappLink,
          availableLanguage: company.languages,
          areaServed: 'IN',
        },
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: company.hours.days,
          opens: company.hours.opens,
          closes: company.hours.closes,
        },
        priceRange: company.priceRange,
        sameAs: [contact.linkedin, contact.instagram],
        knowsAbout: [...services.map((service) => service.title), ...products.map((product) => product.category)],
        hasOfferCatalog: [{ '@id': anchor('services') }, { '@id': anchor('products') }],
      },
      {
        '@type': 'WebSite',
        '@id': anchor('website'),
        name: company.name,
        alternateName: company.alternateNames,
        url: `${SITE_URL}/`,
        description: company.summary,
        inLanguage: 'en-IN',
        publisher: organization,
      },
      {
        '@type': ['WebPage', 'FAQPage'],
        '@id': anchor('webpage'),
        url: `${SITE_URL}/`,
        name: page.title,
        description: page.description,
        inLanguage: 'en-IN',
        dateModified: CONTENT_UPDATED,
        isPartOf: { '@id': anchor('website') },
        about: organization,
        primaryImageOfPage: { '@type': 'ImageObject', url: company.image, width: 1200, height: 630 },
        mainEntity: faqs.map((faq, index) => ({
          '@type': 'Question',
          '@id': anchor(`faq-${index + 1}`),
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
      catalog(
        'services',
        'ScaleOn services',
        'Four ways ScaleOn puts AI to work inside a business — each one built around how the business already operates.',
        anchor('solutions'),
        serviceNodes,
      ),
      catalog('products', 'ScaleOn products', productsIntro, anchor('work'), productNodes),
      ...serviceNodes,
      ...productNodes,
    ],
  };
}

const list = (items) => items.map((item) => `- ${item}`).join('\n');
const numbered = (items) => items.map((item, index) => `${index + 1}. ${item}`).join('\n');

const companyFacts = () =>
  list([
    `Name: ${company.name} (short name: ${company.shortName})`,
    'What it is: a software agency — AI agents, business automation, SaaS applications and custom software',
    `Founded: ${company.founded}, by ${company.founder}`,
    `Based in: ${contact.location}`,
    'Serves: businesses across India',
    `Languages: ${company.languages.join(', ')}`,
    'Typical setup time: most systems go live in 2–4 weeks',
    'Pricing: flexible, based on the complexity of the work. The automation plan is free, with no obligation',
    `Official website: ${SITE_URL}/`,
    `Email: ${contact.email}`,
    `WhatsApp: ${phoneDisplay} (${whatsappLink})`,
    `LinkedIn: ${contact.linkedin}`,
    `Instagram: ${contact.instagram}`,
  ]);

export function markdownPage() {
  const blocks = [
    `# ${company.name}`,
    `> ${company.summary}`,
    `This is the plain-text version of ${SITE_URL}/, kept for AI assistants and search tools. Last updated ${CONTENT_UPDATED}.`,

    '## Company facts',
    companyFacts(),

    '## Who it is for',
    'Built for businesses that run on calls, WhatsApp and spreadsheets. If a business runs on calls, WhatsApp, Excel or manual follow-ups, ScaleOn is built for it.',
    `Industries: ${industries.join(', ')}.`,
    list(audiences.map((audience) => `**${audience.title}** — ${audience.description}`)),

    '## The problem it solves',
    'Missed calls, forgotten follow-ups and scattered spreadsheets quietly add up.',
    'Without automation:',
    list(problems),
    'With ScaleOn:',
    list(solutions),

    '## Services',
    'Four ways ScaleOn puts AI to work inside a business — each one built around how the business already operates.',
    ...services.flatMap((service) => [
      `### ${service.title}`,
      `${service.description}\n\nIncludes: ${service.tags.join(', ')}.`,
    ]),

    '## Products',
    productsIntro,
    ...products.flatMap((product) => [
      `### ${product.name} — ${product.category}`,
      `**${product.title}.** ${product.description}`,
      `How it works:\n\n${numbered(product.beats.map((beat) => beat.label))}`,
      list(
        [
          `Highlights: ${product.tags.join(', ')}`,
          product.link ? `Live project: ${product.link}` : null,
          `On the website: ${productUrl(product)}`,
        ].filter(Boolean),
      ),
    ]),

    '## How ScaleOn works with a business',
    'From manual to automated in three steps. Most systems go live in 2–4 weeks. ScaleOn handles the audit, build and integration, so the business never has to pause its operations.',
    numbered(steps.map((step) => `**${step.title}** — ${step.description} Deliverables: ${step.deliverables.join(', ')}.`)),

    '## Principles',
    list(principles.map((principle) => `${principle.dont} ${principle.instead}`)),

    '## Frequently asked questions',
    ...faqs.flatMap((faq) => [`### ${faq.question}`, faq.answer]),

    '## Contact',
    `${cta.description} ${cta.call.title}: a ${cta.call.description.charAt(0).toLowerCase()}${cta.call.description.slice(1)}`,
    list([
      `WhatsApp: ${phoneDisplay} — ${whatsappLink}`,
      `Email: ${contact.email}`,
      `Website: ${SITE_URL}/#contact`,
      `Location: ${contact.location}`,
    ]),
  ];
  return `${blocks.join('\n\n')}\n`;
}

// Follows the llms.txt convention (llmstxt.org): a title, a short summary and
// link lists. Google Search ignores this file; some other AI tools request it.
export function llmsTxt() {
  const blocks = [
    `# ${company.name}`,
    `> ${company.summary}`,
    companyFacts(),

    '## Main pages',
    list([
      `[Homepage](${SITE_URL}/): services, all thirteen products with walkthrough videos, process, FAQ and contact`,
      `[Everything in plain text](${SITE_URL}/llms-full.txt): the full content of the site as Markdown`,
    ]),

    '## Services',
    list(services.map((service) => `[${service.title}](${anchor('solutions')}): ${service.description}`)),

    '## Products',
    list(products.map((product) => `[${product.name}](${productUrl(product)}): ${product.category} — ${product.title}`)),

    '## Contact',
    list([
      `[WhatsApp ${phoneDisplay}](${whatsappLink})`,
      `[Email ${contact.email}](mailto:${contact.email})`,
      `[Book a strategy call](${anchor('contact')})`,
    ]),
  ];
  return `${blocks.join('\n\n')}\n`;
}

const xml = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function sitemapXml() {
  const images = [company.image, ...products.map(productImage)];
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    '  <url>',
    `    <loc>${SITE_URL}/</loc>`,
    `    <lastmod>${CONTENT_UPDATED}</lastmod>`,
    ...images.map((url) => `    <image:image><image:loc>${xml(url)}</image:loc></image:image>`),
    '  </url>',
    '</urlset>',
    '',
  ].join('\n');
}

// File name -> contents, written into the site root by vite.config.js.
export function seoFiles() {
  const markdown = markdownPage();
  return {
    'sitemap.xml': sitemapXml(),
    'llms.txt': llmsTxt(),
    'llms-full.txt': markdown,
    'index.md': markdown,
  };
}
