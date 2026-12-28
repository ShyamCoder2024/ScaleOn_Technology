import { Fragment } from 'react';

// Splits a heading into words that rise out of masks, like the hero headline.
// Use inside <Reveal variant="words">; the styles are in src/index.css.
export function RiseText({ text }) {
  const words = text.split(' ');
  return words.map((word, index) => (
    <Fragment key={index}>
      <span className="rise-mask">
        <span className="rise-word" style={{ '--i': index }}>
          {word}
        </span>
      </span>
      {index < words.length - 1 ? ' ' : null}
    </Fragment>
  ));
}
