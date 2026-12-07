import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { faqs } from './lib/content';

// This module is both the browser entry and the build-time prerender entry
// (vite-prerender-plugin runs it in Node), so DOM work is guarded.
if (typeof window !== 'undefined') {
  const rootElement = document.getElementById('root');
  const app = (
    <StrictMode>
      <App />
    </StrictMode>
  );

  if (rootElement.innerHTML.trim().length > 0) {
    hydrateRoot(rootElement, app);
  } else {
    createRoot(rootElement).render(app);
  }
}

// FAQPage structured data is generated from the same content the FAQ section
// renders, so the rich-result markup can never drift from the visible page.
function faqJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

// Imported lazily so the server renderer becomes its own chunk that browsers
// never download.
export async function prerender() {
  const { renderToString } = await import('react-dom/server');
  const html = renderToString(<App />);
  return {
    html,
    head: {
      lang: 'en-IN',
      elements: new Set([{ type: 'script', props: { type: 'application/ld+json' }, children: faqJsonLd() }]),
    },
  };
}
