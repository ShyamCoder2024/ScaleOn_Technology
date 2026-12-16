import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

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

// The server renderer and the structured data are imported lazily, so they
// become their own chunks that browsers never download. The structured data
// (company, services, products, FAQ) is generated from the same content the
// page renders, so it can never drift from what visitors read.
export async function prerender() {
  const [{ renderToString }, { jsonLdGraph }] = await Promise.all([import('react-dom/server'), import('./lib/seo.js')]);
  const html = renderToString(<App />);
  const jsonLd = JSON.stringify(jsonLdGraph()).replace(/</g, '\\u003c');
  return {
    html,
    head: {
      lang: 'en-IN',
      elements: new Set([{ type: 'script', props: { type: 'application/ld+json' }, children: jsonLd }]),
    },
  };
}
