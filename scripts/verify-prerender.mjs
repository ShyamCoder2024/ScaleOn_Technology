import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

import { faqs, products, services } from '../src/lib/content.js';
import { company, page } from '../src/lib/seo.js';

const decode = (text) =>
  text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'");
const textOf = (html) => decode(html.replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
const typesOf = (node) => [].concat(node['@type'] ?? []);

// Everything a search engine or AI assistant needs must be in the HTML that is
// built ahead of time, because many of them never run JavaScript. The build
// fails if any of it goes missing.
export function assertPrerenderedHtml(html, outputName = 'dist/index.html') {
  const rootStart = html.indexOf('<div id="root">');
  const bodyEnd = html.indexOf('</body>', rootStart);

  if (rootStart === -1 || bodyEnd === -1) {
    throw new Error(`Pre-render verification failed: ${outputName} has no #root container.`);
  }

  const head = html.slice(0, rootStart);
  const rootHtml = html.slice(rootStart, bodyEnd);
  const heading = rootHtml.match(/<h1[\s>][\s\S]*?<\/h1>/);
  const problems = [];

  // Visible content
  if (!heading) {
    problems.push('<h1>');
  } else if (textOf(heading[0]) !== 'We build the tools that build your growth.') {
    problems.push(`h1 text (got "${textOf(heading[0])}")`);
  }

  const rootText = textOf(rootHtml);
  for (const content of [company.name, 'Frequently asked questions']) {
    if (!rootText.includes(content)) problems.push(content);
  }
  for (const service of services) {
    if (!rootText.includes(service.description)) problems.push(`description of the service "${service.title}"`);
  }
  for (const product of products) {
    if (!rootText.includes(product.name)) problems.push(`product name "${product.name}"`);
    if (!rootText.includes(product.description)) problems.push(`description of "${product.name}"`);
  }
  for (const faq of faqs) {
    if (!rootText.includes(faq.answer)) problems.push(`answer to "${faq.question}"`);
  }

  // Search title and description
  const title = decode((head.match(/<title>([\s\S]*?)<\/title>/) ?? [])[1] ?? '');
  const description = decode((head.match(/<meta name="description"\s+content="([^"]*)"/) ?? [])[1] ?? '');
  if (title !== page.title) problems.push(`<title> equal to page.title in src/lib/seo.js (got "${title}")`);
  if (description !== page.description) problems.push('meta description equal to page.description in src/lib/seo.js');
  if (title.length > 60) problems.push(`a title of at most 60 characters (it has ${title.length})`);
  if (description.length < 110 || description.length > 160) {
    problems.push(`a description of 110-160 characters (it has ${description.length})`);
  }
  if (!/<link rel="canonical" href="https:\/\/www\.scaleontechnology\.in\/"/.test(head)) problems.push('canonical link');
  if (/<meta name="robots"[^>]*noindex/i.test(head)) problems.push('an indexable page (robots meta says noindex)');

  // The company is "Scaleon Technology". The only place the plural may appear
  // is inside the existing social profile addresses.
  const plural = html.replace(/scaleon[-_]technologies/g, '').match(/scaleon\s*technologies/i);
  if (plural) problems.push(`the brand name without "${plural[0]}"`);

  // Structured data
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((match) => match[1]);
  if (blocks.length !== 1) {
    problems.push(`exactly one structured-data block (found ${blocks.length})`);
  } else {
    let nodes = [];
    try {
      nodes = JSON.parse(blocks[0])['@graph'] ?? [];
    } catch (error) {
      problems.push(`valid structured data (${error.message})`);
    }
    const ofType = (type) => nodes.filter((node) => typesOf(node).includes(type));
    const ids = new Set(nodes.map((node) => node['@id']));
    const organization = ofType('Organization')[0];

    if (!organization) problems.push('Organization structured data');
    else {
      if (organization.name !== company.name) problems.push('Organization name');
      for (const key of ['url', 'logo', 'description', 'address', 'telephone', 'email', 'sameAs']) {
        if (!organization[key]) problems.push(`Organization ${key}`);
      }
    }
    if (ofType('WebSite').length !== 1) problems.push('WebSite structured data');
    const faqPage = ofType('FAQPage')[0];
    if (!faqPage || faqPage.mainEntity?.length !== faqs.length) problems.push('FAQPage structured data with every question');
    if (ofType('Service').length !== services.length + products.length) {
      problems.push(`${services.length + products.length} Service entries (services and products)`);
    }
    // Every reference inside the graph must point at something that exists.
    const references = JSON.stringify(nodes).match(/\{"@id":"[^"]+"\}/g) ?? [];
    for (const reference of new Set(references)) {
      const id = JSON.parse(reference)['@id'];
      if (!ids.has(id)) problems.push(`structured-data target ${id}`);
    }
  }

  if (problems.length > 0) {
    throw new Error(`Pre-render verification failed: missing crawlable homepage content: ${problems.join(', ')}`);
  }
}

export async function verifyPrerenderedOutput() {
  const outputPath = resolve(process.cwd(), 'dist/index.html');
  const html = await readFile(outputPath, 'utf8');

  assertPrerenderedHtml(html);

  // Files generated next to the page for search engines and AI tools.
  const expected = {
    'sitemap.xml': '<loc>https://www.scaleontechnology.in/</loc>',
    'robots.txt': 'Sitemap: https://www.scaleontechnology.in/sitemap.xml',
    'llms.txt': `# ${company.name}`,
    'llms-full.txt': '## Frequently asked questions',
    'index.md': '## Frequently asked questions',
    '404.html': 'noindex',
  };
  for (const [file, content] of Object.entries(expected)) {
    const text = await readFile(resolve(process.cwd(), 'dist', file), 'utf8').catch(() => '');
    if (!text.includes(content)) throw new Error(`Pre-render verification failed: dist/${file} is missing or incomplete.`);
  }

  console.log('Pre-render verification passed: crawlable homepage HTML is present in dist/index.html.');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await verifyPrerenderedOutput();
}
