import React, { useState } from 'react';
import { BASIC_SETTINGS } from '../data/nikonD60Data';

export const BasicsGuide: React.FC = () => {
  const [activeId, setActiveId] = useState(BASIC_SETTINGS[0].id);
  const topic = BASIC_SETTINGS.find((b) => b.id === activeId) ?? BASIC_SETTINGS[0];

  return (
    <section id="basics" className="scroll-mt-20 pt-14 border-t border-line">
      <div className="mb-8">
        <p className="text-xs text-ink-muted mb-1">Beyond the exposure triangle</p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
          Essential D60 Settings
        </h2>
      </div>

      {/* 3-step quick start to Manual Mode */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 pb-10 border-b border-line">
        <div>
          <p className="font-mono text-xs font-semibold text-nikon-ink mb-2">Step 01</p>
          <h3 className="text-base font-semibold text-ink mb-1.5">Pick your Aperture (f-stop)</h3>
          <p className="text-sm text-ink-muted leading-relaxed">
            Want a blurred background behind a person? Choose <strong className="text-ink font-medium">f/3.5–f/4.5</strong>. Want everything sharp in a landscape? Choose <strong className="text-ink font-medium">f/8–f/11</strong>. On D60 in M mode, hold <span className="font-mono text-xs text-ink">±</span> + spin the wheel.
          </p>
        </div>
        <div>
          <p className="font-mono text-xs font-semibold text-nikon-ink mb-2">Step 02</p>
          <h3 className="text-base font-semibold text-ink mb-1.5">Set ISO as low as possible</h3>
          <p className="text-sm text-ink-muted leading-relaxed">
            Start at <strong className="text-ink font-medium">ISO 100</strong> outdoors for crisp, grain-free images. Only raise it to 400 or 800 when light fades and your shutter speed drops too low to handhold.
          </p>
        </div>
        <div>
          <p className="font-mono text-xs font-semibold text-nikon-ink mb-2">Step 03</p>
          <h3 className="text-base font-semibold text-ink mb-1.5">Center the meter with Shutter Speed</h3>
          <p className="text-sm text-ink-muted leading-relaxed">
            Half-press the shutter, look at the <span className="font-mono text-xs text-ink">+ | | | 0 | | | −</span> bar inside the viewfinder, and spin the rear wheel until the bars align at <strong className="text-ink font-medium">0</strong>.
          </p>
        </div>
      </div>

      {/* Interactive Settings Tabs */}
      <div className="flex items-center gap-1.5 p-1 bg-canvas-subtle rounded-lg overflow-x-auto mb-6 max-w-full">
        {BASIC_SETTINGS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveId(item.id)}
            className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              item.id === activeId
                ? 'bg-surface text-ink shadow-sm'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            {item.title.split(' (')[0]}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-line bg-surface p-6">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-line">
          <h3 className="text-lg font-bold text-ink">{topic.title}</h3>
          <span className="font-mono text-xs text-ink-muted">{topic.d60Path}</span>
        </div>

        <p className="text-sm text-ink-muted leading-relaxed mt-4 max-w-3xl">
          {topic.summary}
        </p>

        <div className="mt-5 divide-y divide-line">
          {topic.options.map((opt) => (
            <div
              key={opt.name}
              className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-6"
            >
              <div className="flex items-baseline gap-2.5 shrink-0">
                <span className="font-mono text-sm font-semibold text-ink">{opt.name}</span>
                {opt.recommendation && (
                  <span className="text-[11px] font-medium text-nikon-ink">Good default</span>
                )}
              </div>
              <p className="text-sm text-ink-muted sm:text-right">{opt.when}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Nikon D60-specific hardware notes */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
        <div className="pt-4 border-t border-line">
          <h4 className="font-semibold text-ink mb-1">Set your Fn button to ISO</h4>
          <p className="text-ink-muted leading-relaxed">
            Go to <span className="font-mono text-xs text-ink">MENU → Custom Setting (Pencil) → 05 Fn button → ISO sensitivity</span>. Now you can hold the front-left button and spin the wheel to change ISO without taking your eye from the viewfinder.
          </p>
        </div>
        <div className="pt-4 border-t border-line">
          <h4 className="font-semibold text-ink mb-1">Lens compatibility reminder</h4>
          <p className="text-ink-muted leading-relaxed">
            The Nikon D60 does not have a focus motor inside the camera body. Use <strong className="text-ink font-medium">AF-S</strong> (or AF-I) lenses for autofocus. Older AF lenses still mount and take sharp photos, just with manual focus.
          </p>
        </div>
      </div>
    </section>
  );
};
