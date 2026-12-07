import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const textOf = (html) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

export function assertPrerenderedHtml(html, outputName = 'dist/index.html') {
  const rootStart = html.indexOf('<div id="root">');
  const bodyEnd = html.indexOf('</body>', rootStart);

  if (rootStart === -1 || bodyEnd === -1) {
    throw new Error(`Pre-render verification failed: ${outputName} has no #root container.`);
  }

  const rootHtml = html.slice(rootStart, bodyEnd);
  const heading = rootHtml.match(/<h1[\s>][\s\S]*?<\/h1>/);
  const problems = [];

  if (!heading) {
    problems.push('<h1>');
  } else if (textOf(heading[0]) !== 'We build the tools that build your growth.') {
    problems.push(`h1 text (got "${textOf(heading[0])}")`);
  }

  const rootText = textOf(rootHtml);
  for (const content of ['Scaleon Technologies', 'Frequently asked questions']) {
    if (!rootText.includes(content)) problems.push(content);
  }

  if (!html.includes('"@type":"FAQPage"')) problems.push('FAQPage structured data');

  if (problems.length > 0) {
    throw new Error(`Pre-render verification failed: missing crawlable homepage content: ${problems.join(', ')}`);
  }
}

export async function verifyPrerenderedOutput() {
  const outputPath = resolve(process.cwd(), 'dist/index.html');
  const html = await readFile(outputPath, 'utf8');

  assertPrerenderedHtml(html);

  console.log('Pre-render verification passed: crawlable homepage HTML is present in dist/index.html.');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await verifyPrerenderedOutput();
}
