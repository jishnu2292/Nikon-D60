import React, { useState } from 'react';
import {
  User,
  Mountain,
  Baby,
  Bike,
  Flower2,
  MoonStar,
  ZapOff,
  ArrowUpRight,
} from 'lucide-react';
import {
  MODE_DIAL_ENTRIES,
  type ModeDialEntry,
  type ShootingMode,
  type ScenePreset,
} from '../data/nikonD60Data';

interface ModeDialExplorerProps {
  onLaunchSimulator: (mode: ShootingMode, sceneId?: ScenePreset['id']) => void;
}

function renderDialGlyph(id: string) {
  switch (id) {
    case 'PORTRAIT':
      return <User className="w-4 h-4" aria-hidden="true" />;
    case 'LANDSCAPE':
      return <Mountain className="w-4 h-4" aria-hidden="true" />;
    case 'CHILD':
      return <Baby className="w-4 h-4" aria-hidden="true" />;
    case 'SPORTS':
      return <Bike className="w-4 h-4" aria-hidden="true" />;
    case 'CLOSE_UP':
      return <Flower2 className="w-4 h-4" aria-hidden="true" />;
    case 'NIGHT_PORTRAIT':
      return <MoonStar className="w-4 h-4" aria-hidden="true" />;
    case 'FLASH_OFF':
      return <ZapOff className="w-4 h-4" aria-hidden="true" />;
    case 'AUTO':
      return <span className="text-[10px] font-bold tracking-tight">AUTO</span>;
    default:
      return <span className="text-sm font-bold font-mono">{id}</span>;
  }
}

export const ModeDialExplorer: React.FC<ModeDialExplorerProps> = ({ onLaunchSimulator }) => {
  const [selectedId, setSelectedId] = useState<string>('M');
  const [filter, setFilter] = useState<'All' | ModeDialEntry['group']>('All');

  const selected = MODE_DIAL_ENTRIES.find((m) => m.id === selectedId) ?? MODE_DIAL_ENTRIES[0];
  const visibleList =
    filter === 'All'
      ? MODE_DIAL_ENTRIES
      : MODE_DIAL_ENTRIES.filter((m) => m.group === filter);

  // Rotate dial so selected item aligns to the white index notch at top (0 deg = 12 o'clock)
  const dialRotation = -selected.angleDeg;

  return (
    <section id="modes" className="scroll-mt-20 pt-14 border-t border-line">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs text-ink-muted mb-1">Every stop on the top-right dial</p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
            Mode Dial Explorer
          </h2>
        </div>

        <div className="flex items-center gap-1 p-1 bg-canvas-subtle rounded-lg overflow-x-auto self-start md:self-auto">
          {(['All', 'Manual & Semi-Auto', 'Auto', 'Scene Modes'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === tab ? 'bg-surface text-ink shadow-sm' : 'text-ink-muted hover:text-ink'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Interactive Physical Mode Dial Visual */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="w-full max-w-[360px] rounded-xl border border-line bg-surface p-4 sm:p-6 flex flex-col items-center overflow-hidden">
            {/* Fixed white Nikon index marker */}
            <div className="flex flex-col items-center mb-1.5">
              <span className="text-[11px] font-medium text-ink-muted mb-1">Index mark</span>
              <span className="block w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[9px] border-t-nikon" />
            </div>

            {/* Rotating Knurled Dial */}
            <div className="relative w-[268px] h-[268px] scale-[0.86] sm:scale-100 origin-center -my-4 sm:my-0 rounded-full bg-[#1d1f23] shadow-lg ring-4 ring-[#2e3137] select-none flex items-center justify-center">
              {/* Outer knurling ticks */}
              <div
                className="w-full h-full rounded-full relative transition-transform duration-300 ease-out"
                style={{ transform: `rotate(${dialRotation}deg)` }}
              >
                {MODE_DIAL_ENTRIES.map((entry) => {
                  const rad = ((entry.angleDeg - 90) * Math.PI) / 180;
                  const r = 104;
                  const cx = 134 + r * Math.cos(rad);
                  const cy = 134 + r * Math.sin(rad);
                  const isActive = entry.id === selectedId;
                  const isAutoGreen = entry.id === 'AUTO';
                  const isManualYellow = ['M', 'A', 'S', 'P'].includes(entry.id);

                  return (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => setSelectedId(entry.id)}
                      aria-label={`Select ${entry.label} mode`}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-nikon ${
                        isActive
                          ? 'bg-nikon text-ink shadow-md'
                          : isAutoGreen
                          ? 'text-emerald-400 hover:bg-white/10'
                          : isManualYellow
                          ? 'text-white hover:bg-white/10'
                          : 'text-white/75 hover:bg-white/10'
                      }`}
                      style={{
                        left: `${cx}px`,
                        top: `${cy}px`,
                        transform: `translate(-50%, -50%) rotate(${-dialRotation}deg)`,
                      }}
                    >
                      {renderDialGlyph(entry.id)}
                    </button>
                  );
                })}
              </div>

              {/* Center metal cap */}
              <div className="pointer-events-none absolute w-24 h-24 rounded-full bg-gradient-to-b from-[#2f3238] to-[#17181c] border border-white/10 flex flex-col items-center justify-center text-center px-2">
                <span className="font-mono text-lg font-semibold text-white">
                  {selected.symbol === 'NO FLASH' ? 'OFF' : selected.symbol === 'PORTRAIT' ? 'P' : selected.symbol === 'LAND' ? 'L' : selected.symbol === 'MACRO' ? 'M*' : selected.symbol === 'NIGHT' ? 'NP' : selected.symbol === 'CHILD' ? 'C' : selected.symbol === 'SPORTS' ? 'SP' : selected.symbol}
                </span>
                <span className="text-[10px] text-white/60 leading-tight mt-0.5">
                  {selected.group === 'Manual & Semi-Auto' ? 'Creative' : selected.group === 'Auto' ? 'Automatic' : 'Scene'}
                </span>
              </div>
            </div>

            <p className="text-xs text-ink-muted mt-5 text-center">
              Click any icon on the dial (or list) to turn it and see what changes.
            </p>
          </div>
        </div>

        {/* Mode Detail & Selectable Index */}
        <div className="lg:col-span-7 space-y-6">
          {/* Active Mode Detail Card */}
          <div className="rounded-xl border border-line bg-surface p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-line">
              <div>
                <p className="text-xs text-ink-muted">{selected.group}</p>
                <h3 className="text-xl font-bold text-ink mt-0.5">
                  {selected.label}
                  {['M', 'A', 'S', 'P'].includes(selected.id) && (
                    <span className="ml-2 font-mono text-base font-medium text-nikon-ink">
                      ({selected.id})
                    </span>
                  )}
                </h3>
              </div>
              {selected.simulatorMode && (
                <button
                  type="button"
                  onClick={() =>
                    onLaunchSimulator(selected.simulatorMode!, selected.simulatorScene)
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-ink text-white text-xs font-medium hover:bg-neutral-800 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Try in Simulator</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <p className="text-sm text-ink leading-relaxed mt-4">{selected.summary}</p>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 mt-5 pt-5 border-t border-line text-sm">
              <div>
                <dt className="text-xs font-medium text-ink-muted mb-1">You control</dt>
                <dd className="text-ink leading-snug">{selected.youControl}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-ink-muted mb-1">D60 controls</dt>
                <dd className="text-ink leading-snug">{selected.cameraControls}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-ink-muted mb-1">Built-in flash</dt>
                <dd className="text-ink leading-snug">{selected.flashBehavior}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-ink-muted mb-1">Best used for</dt>
                <dd className="text-ink leading-snug">{selected.bestFor}</dd>
              </div>
            </dl>

            <div className="mt-5 pt-4 border-t border-line text-xs text-ink-muted leading-relaxed">
              <span className="font-semibold text-ink">Nikon D60 tip: </span>
              {selected.d60Tip}
            </div>
          </div>

          {/* Clean Index Grid of All Modes */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {visibleList.map((m) => {
              const active = m.id === selectedId;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelectedId(m.id)}
                  className={`text-left px-3.5 py-2.5 rounded-lg border transition-colors cursor-pointer ${
                    active
                      ? 'border-ink bg-ink text-white'
                      : 'border-line bg-surface text-ink hover:bg-canvas-subtle'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className={active ? 'text-nikon' : 'text-ink-muted'}>
                      {renderDialGlyph(m.id)}
                    </span>
                    <span className="text-xs font-medium truncate">{m.label}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
