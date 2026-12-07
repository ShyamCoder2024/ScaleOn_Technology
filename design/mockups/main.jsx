import { createRoot } from 'react-dom/client';
import { products } from '../../src/lib/content.js';
import { SCREENS } from './screens/index.js';
import './studio.css';

const params = new URLSearchParams(window.location.search);
const id = params.get('p');

function Gallery() {
  return (
    <div className="grid grid-cols-3 gap-6 p-8">
      {products.map((product) => (
        <a key={product.id} href={`?p=${product.id}`} className="block">
          <div className="h-[300px] w-[400px] overflow-hidden rounded-xl bg-white shadow">
            {SCREENS[product.id] ? (
              <iframe
                title={product.name}
                src={`?p=${product.id}&t=${params.get('t') ?? 6}`}
                className="pointer-events-none h-[750px] w-[1000px] origin-top-left scale-[0.4] border-0"
              />
            ) : (
              <p className="p-6 text-sm text-muted">Not built yet</p>
            )}
          </div>
          <p className="mt-2 text-sm font-medium">{product.name}</p>
        </a>
      ))}
    </div>
  );
}

const Screen = id ? SCREENS[id] : null;
createRoot(document.getElementById('root')).render(Screen ? <Screen /> : <Gallery />);

window.__seek = (seconds) => {
  for (const animation of document.getAnimations()) {
    animation.pause();
    animation.currentTime = seconds * 1000;
  }
};

async function markReady() {
  await document.fonts.ready;
  await Promise.all(
    [...document.images].map((img) =>
      img.complete ? null : new Promise((resolve) => img.addEventListener('load', resolve, { once: true })),
    ),
  );
  const frozenAt = params.get('t');
  if (Screen && frozenAt != null) window.__seek(Number(frozenAt));
  window.__ready = true;
}

requestAnimationFrame(() => setTimeout(markReady, 60));
