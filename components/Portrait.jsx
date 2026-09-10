'use client';

const LAYERS = ['p-construction', 'p-line', 'p-tone', 'p-colour'];

/**
 * The four stacked layers of one drawing. `pass` is a number from 0 to 3 —
 * whole numbers show a single layer, values in between cross-fade, so 2.6
 * sits partway from graphite into colour.
 */
export default function Portrait({ pass = 0, className = '' }) {
  return (
    <div className={`portrait ${className}`} aria-hidden="true">
      {LAYERS.map((cls, i) => (
        <div
          key={cls}
          className={cls}
          style={{ opacity: Math.max(0, Math.min(1, 1 - Math.abs(pass - i))) }}
        />
      ))}
    </div>
  );
}
