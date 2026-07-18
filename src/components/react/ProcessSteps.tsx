'use client';

import { useState } from 'react';

interface Phase {
  title: string;
  body: string;
}

interface Props {
  phases: Phase[];
}

export default function ProcessSteps({ phases }: Props) {
  const [active, setActive] = useState(0);

  return (
    <div className="grid gap-8 md:grid-cols-12">
      <ol className="md:col-span-5 space-y-1">
        {phases.map((p, i) => (
          <li key={i}>
            <button
              onClick={() => setActive(i)}
              className={`flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left transition-colors ${
                active === i ? 'bg-green/10' : 'hover:bg-ink/5'
              }`}
            >
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono text-sm ${
                  active === i ? 'bg-green text-paper' : 'border border-ink/20 text-ink/60'
                }`}
              >
                {i + 1}
              </span>
              <span className={`font-medium ${active === i ? 'text-green' : 'text-ink/70'}`}>
                {p.title}
              </span>
            </button>
          </li>
        ))}
      </ol>
      <div className="md:col-span-7 flex items-center">
        <div key={active} className="animate-[fadeIn_0.4s_ease]">
          <h4 className="font-display text-2xl font-semibold">{phases[active].title}</h4>
          <p className="mt-3 text-ink/70 leading-relaxed">{phases[active].body}</p>
        </div>
      </div>
    </div>
  );
}
