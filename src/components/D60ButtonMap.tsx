import React, { useState } from 'react';
import { HARDWARE_HOTSPOTS, type HardwareHotspot } from '../data/nikonD60Data';

export const D60ButtonMap: React.FC = () => {
  const [view, setView] = useState<'top' | 'rear'>('top');
  const [activeId, setActiveId] = useState<string>('exp_comp');

  const pins = HARDWARE_HOTSPOTS.filter((h) => h.view === view);
  const selected: HardwareHotspot =
    pins.find((h) => h.id === activeId) ?? pins[0];

  const handleViewChange = (next: 'top' | 'rear') => {
    setView(next);
    const first = HARDWARE_HOTSPOTS.find((h) => h.view === next);
    if (first) setActiveId(first.id);
  };

  return (
    <section id="controls" className="scroll-mt-20 pt-14 border-t border-line">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs text-ink-muted mb-1">Exact Nikon D60 body layout</p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
            Where the Manual Controls Live
          </h2>
        </div>

        <div className="flex items-center gap-1 p-1 bg-canvas-subtle rounded-lg self-start md:self-auto">
          <button
            type="button"
            onClick={() => handleViewChange('top')}
            className={`px-4 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              view === 'top' ? 'bg-surface text-ink shadow-sm' : 'text-ink-muted hover:text-ink'
            }`}
          >
            Top View
          </button>
          <button
            type="button"
            onClick={() => handleViewChange('rear')}
            className={`px-4 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              view === 'rear' ? 'bg-surface text-ink shadow-sm' : 'text-ink-muted hover:text-ink'
            }`}
          >
            Rear View
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Schematic Camera Diagram */}
        <div className="lg:col-span-7 rounded-xl border border-line bg-surface p-6 flex flex-col justify-center">
          <div className="relative w-full aspect-[16/10] bg-canvas rounded-lg border border-line overflow-hidden select-none">
            {view === 'top' ? (
              <svg viewBox="0 0 640 400" className="w-full h-full" aria-label="Nikon D60 top view diagram">
                {/* 18-55mm Lens Barrel */}
                <rect x="172" y="190" width="166" height="164" rx="10" fill="#23252a" stroke="#3c4048" strokeWidth="2" />
                <rect x="164" y="218" width="182" height="58" rx="4" fill="#17191c" />
                {/* Zoom grip ribs */}
                {Array.from({ length: 24 }).map((_, i) => (
                  <line
                    key={i}
                    x1={174 + i * 7}
                    y1="222"
                    x2={174 + i * 7}
                    y2="272"
                    stroke="#34373e"
                    strokeWidth="2"
                  />
                ))}
                {/* Lens gold Nikon band */}
                <rect x="172" y="330" width="166" height="5" fill="#d99b00" opacity="0.85" />
                {/* Lens A/M & VR switch bump on left side */}
                <rect x="155" y="242" width="17" height="44" rx="3" fill="#2e3137" stroke="#4a4e57" />
                <rect x="159" y="250" width="9" height="10" rx="1" fill="#e5e5e0" />
                <rect x="159" y="268" width="9" height="10" rx="1" fill="#e5e5e0" />

                {/* Main Camera Body Top Plate */}
                <path
                  d="M90 155 C90 128 112 108 145 108 L490 108 C524 108 552 135 552 175 L552 292 C552 315 530 330 502 330 L470 330 C448 330 434 295 434 275 L434 248 L120 248 C100 248 90 232 90 212 Z"
                  fill="#1f2126"
                  stroke="#3b3f47"
                  strokeWidth="2"
                />

                {/* Pop-up flash / Pentamirror hump */}
                <path
                  d="M210 108 L228 96 L350 96 L372 108 L368 232 L212 232 Z"
                  fill="#292c33"
                  stroke="#464b54"
                  strokeWidth="2"
                />
                {/* Hot shoe */}
                <rect x="266" y="126" width="52" height="48" rx="4" fill="#b7bac2" stroke="#6d727c" strokeWidth="2" />
                <rect x="276" y="136" width="32" height="32" rx="2" fill="#2f3239" />

                {/* Mode Dial (RIGHT shoulder — authentic Nikon D60!) */}
                <circle cx="390" cy="126" r="36" fill="#17191d" stroke="#525762" strokeWidth="2" />
                <circle cx="390" cy="126" r="27" fill="#25282e" stroke="#3c4048" />
                <text x="390" y="130" textAnchor="middle" fill="#e5a000" fontSize="11" fontFamily="IBM Plex Mono, monospace" fontWeight="600">
                  M A S P
                </text>
                {/* White index notch */}
                <rect x="387" y="83" width="6" height="8" rx="1" fill="#ffffff" />

                {/* +/- Exposure Comp / Aperture Button */}
                <circle cx="448" cy="176" r="14" fill="#2b2f36" stroke="#6d727c" strokeWidth="1.5" />
                <text x="448" y="180" textAnchor="middle" fill="#e8e8e3" fontSize="12" fontFamily="IBM Plex Mono, monospace">
                  ±
                </text>

                {/* Power ring & Shutter release on ergonomic grip */}
                <ellipse cx="496" cy="242" rx="26" ry="20" fill="#2b2f36" stroke="#606570" strokeWidth="2" />
                <circle cx="496" cy="242" r="13" fill="#d8dae0" stroke="#7a7f8a" strokeWidth="1.5" />

                {/* Classic Nikon red grip stripe */}
                <path d="M465 322 Q502 332 536 312" stroke="#c92a2a" strokeWidth="4" fill="none" strokeLinecap="round" />

                {/* Labels */}
                <text x="115" y="176" fill="#8b9099" fontSize="11" fontFamily="DM Sans, sans-serif">
                  Strap lug
                </text>
                <text x="255" y="382" textAnchor="middle" fill="#595954" fontSize="11" fontFamily="DM Sans, sans-serif">
                  Lens front (facing subject)
                </text>
              </svg>
            ) : (
              <svg viewBox="0 0 640 400" className="w-full h-full" aria-label="Nikon D60 rear view diagram">
                {/* Main Rear Body */}
                <rect x="78" y="96" width="484" height="252" rx="28" fill="#1e2024" stroke="#3c4048" strokeWidth="2" />
                {/* Pentamirror top bump */}
                <path d="M225 96 L248 50 L392 50 L415 96 Z" fill="#262930" stroke="#3c4048" strokeWidth="2" />
                {/* Optical Viewfinder Eyepiece */}
                <rect x="278" y="70" width="84" height="62" rx="8" fill="#121316" stroke="#525762" strokeWidth="2" />
                <rect x="294" y="84" width="52" height="36" rx="4" fill="#202833" stroke="#3e4b5e" />

                {/* 2.5" Rear LCD Screen */}
                <rect x="158" y="156" width="246" height="162" rx="6" fill="#111317" stroke="#454a54" strokeWidth="2" />
                <rect x="170" y="168" width="222" height="138" rx="3" fill="#1c222b" />
                {/* Simulated D60 info display on LCD */}
                <text x="184" y="192" fill="#e5e7eb" fontSize="12" fontFamily="IBM Plex Mono, monospace">M   1/250   F4.0</text>
                <text x="184" y="218" fill="#e5a000" fontSize="11" fontFamily="IBM Plex Mono, monospace">ISO 100   AF-S   WB A</text>
                <line x1="184" y1="234" x2="378" y2="234" stroke="#374151" />
                <text x="184" y="258" fill="#9ca3af" fontSize="10" fontFamily="DM Sans, sans-serif">Press (i) to highlight &amp; edit settings</text>
                <text x="184" y="280" fill="#9ca3af" fontSize="10" fontFamily="IBM Plex Mono, monospace">QUAL: FINE   METERING: MATRIX</text>

                {/* Left column buttons (Playback, MENU, Zoom, Info i) */}
                {[
                  { y: 150, label: 'PLAY' },
                  { y: 186, label: 'MENU' },
                  { y: 224, label: 'Q / ?' },
                  { y: 262, label: '−' },
                  { y: 300, label: 'i' },
                ].map((btn) => (
                  <g key={btn.label}>
                    <circle cx="116" cy={btn.y} r="13" fill="#2c3038" stroke="#5d636e" strokeWidth="1.5" />
                    <text x="116" y={btn.y + 3.5} textAnchor="middle" fill="#e5e7eb" fontSize={btn.label === 'i' ? 12 : 7} fontFamily="IBM Plex Mono, monospace">
                      {btn.label}
                    </text>
                  </g>
                ))}

                {/* AE-L / AF-L button */}
                <circle cx="432" cy="98" r="13" fill="#2c3038" stroke="#5d636e" strokeWidth="1.5" />
                <text x="432" y="101" textAnchor="middle" fill="#e5e7eb" fontSize="7" fontFamily="IBM Plex Mono, monospace">AE-L</text>

                {/* Command Dial thumb wheel (top right rear) */}
                <rect x="478" y="68" width="66" height="24" rx="6" fill="#2f333b" stroke="#6d727c" strokeWidth="2" />
                {Array.from({ length: 10 }).map((_, i) => (
                  <line key={i} x1={486 + i * 5.5} y1="71" x2={486 + i * 5.5} y2="89" stroke="#525762" strokeWidth="1.5" />
                ))}

                {/* Multi-selector & OK button */}
                <circle cx="496" cy="222" r="40" fill="#282b31" stroke="#525762" strokeWidth="2" />
                <circle cx="496" cy="222" r="16" fill="#1b1d21" stroke="#6d727c" strokeWidth="1.5" />
                <text x="496" y="226" textAnchor="middle" fill="#f5f5f4" fontSize="10" fontFamily="IBM Plex Mono, monospace">OK</text>

                <text x="320" y="382" textAnchor="middle" fill="#595954" fontSize="11" fontFamily="DM Sans, sans-serif">
                  Rear side (facing photographer)
                </text>
              </svg>
            )}

            {/* Interactive Numbered Hotspot Pins */}
            {pins.map((pin) => {
              const isSelected = pin.id === selected.id;
              return (
                <button
                  key={pin.id}
                  type="button"
                  onClick={() => setActiveId(pin.id)}
                  aria-label={`Inspect ${pin.name}`}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 sm:w-8 sm:h-8 rounded-full font-mono text-[11px] sm:text-xs font-semibold flex items-center justify-center transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-ink ${
                    isSelected
                      ? 'bg-nikon text-ink scale-115 shadow-md ring-2 ring-white'
                      : 'bg-white text-ink border border-ink/25 shadow-sm hover:scale-105'
                  }`}
                  style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                >
                  {pin.number}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Detail Panel & Button List */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="rounded-xl border border-line bg-surface p-6">
            <div className="flex items-center gap-2 text-xs text-ink-muted mb-1">
              <span className="font-mono font-semibold text-nikon-ink">0{selected.number}</span>
              <span aria-hidden="true">·</span>
              <span>{selected.location}</span>
            </div>
            <h3 className="text-lg font-bold text-ink">{selected.name}</h3>

            <div className="mt-4 space-y-3 text-sm leading-relaxed">
              <div>
                <p className="text-xs font-semibold text-ink mb-0.5">In Manual (M) mode</p>
                <p className="text-ink-muted">{selected.inManualMode}</p>
              </div>
              <div className="pt-3 border-t border-line">
                <p className="text-xs font-semibold text-ink mb-0.5">Everyday use</p>
                <p className="text-ink-muted">{selected.generalUse}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {pins.map((p) => {
              const active = p.id === selected.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActiveId(p.id)}
                  className={`text-left px-3.5 py-2.5 rounded-lg border text-xs transition-colors flex items-center gap-2.5 cursor-pointer ${
                    active
                      ? 'border-ink bg-ink text-white'
                      : 'border-line bg-surface text-ink hover:bg-canvas-subtle'
                  }`}
                >
                  <span
                    className={`font-mono font-semibold tabular-nums ${
                      active ? 'text-nikon' : 'text-ink-muted'
                    }`}
                  >
                    {p.number}
                  </span>
                  <span className="truncate font-medium">{p.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
