'use client';

import { useState } from 'react';

interface Props {
  images: string[];
  title: string;
}

export default function Lightbox({ images, title }: Props) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        {images.map((src, i) => (
          <button
            key={i}
            onClick={() => setOpen(i)}
            className="reg-mark overflow-hidden rounded-[var(--radius-card)] border border-ink/10 shadow-soft transition-transform hover:-translate-y-1"
          >
            <img src={src} alt={`${title} ${i + 1}`} className="aspect-[4/3] w-full object-cover" loading="lazy" />
          </button>
        ))}
      </div>

      {open !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6"
          onClick={() => setOpen(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            className="absolute right-6 top-6 text-paper/80 hover:text-paper"
            aria-label="Cerrar"
            onClick={() => setOpen(null)}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
          <img
            src={images[open]}
            alt={`${title} ${open + 1}`}
            className="max-h-[85vh] max-w-5xl rounded-lg object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 text-paper/80 hover:text-paper disabled:opacity-30"
            disabled={open === 0}
            onClick={() => setOpen((o) => (o !== null ? o - 1 : 0))}
            aria-label="Anterior"
          >
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 text-paper/80 hover:text-paper disabled:opacity-30"
            disabled={open === images.length - 1}
            onClick={() => setOpen((o) => (o !== null ? o + 1 : 0))}
            aria-label="Siguiente"
          >
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      )}
    </>
  );
}
