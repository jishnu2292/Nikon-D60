import React, { useState } from 'react';
import { ArrowUpRight, AlertTriangle, Check } from 'lucide-react';
import {
  OCCASIONS,
  type OccasionGuideEntry,
  type ShootingMode,
  type ScenePreset,
} from '../data/nikonD60Data';

interface OccasionsGuideProps {
  onLaunchSimulator: (mode: ShootingMode, sceneId: ScenePreset['id']) => void;
}

const SetupDiagram: React.FC<{ type: OccasionGuideEntry['diagramType'] }> = ({ type }) => {
  switch (type) {
    case 'hall':
      return (
        <svg viewBox="0 0 420 210" className="w-full h-full" aria-label="Lighting diagram for large hall with fluorescent tubelights">
          {/* Room walls & floor */}
          <rect x="16" y="16" width="388" height="178" rx="8" fill="#f7f7f5" stroke="#d8d8d0" strokeWidth="1.5" />
          <line x1="16" y1="158" x2="404" y2="158" stroke="#c8c8be" strokeWidth="1.5" />
          {/* Overhead fluorescent tubelights */}
          {[75, 195, 315].map((x) => (
            <g key={x}>
              <rect x={x - 32} y="30" width="64" height="8" rx="3" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
              <polygon points={`${x - 30},38 ${x + 30},38 ${x + 56},158 ${x - 56},158`} fill="#0ea5e9" opacity="0.09" />
            </g>
          ))}
          <text x="195" y="25" textAnchor="middle" fill="#0369a1" fontSize="9.5" fontFamily="DM Sans, sans-serif" fontWeight="600">
            Fluorescent tubelights (set WB: Fluorescent)
          </text>
          {/* People standing under middle light */}
          {[178, 198, 218].map((x, idx) => (
            <g key={x}>
              <circle cx={x} cy={112 - (idx === 1 ? 3 : 0)} r="7" fill="#171716" />
              <path d={`M${x - 9} 158 L${x - 7} 123 Q${x} 118 ${x + 7} 123 L${x + 9} 158 Z`} fill={idx === 1 ? '#595954' : '#3a3a37'} />
            </g>
          ))}
          <text x="198" y="176" textAnchor="middle" fill="#171716" fontSize="10" fontFamily="DM Sans, sans-serif" fontWeight="500">
            Place group directly under light
          </text>
          {/* Back row wall / distant dark stage */}
          <rect x="330" y="70" width="64" height="88" rx="3" fill="#2c2e33" opacity="0.88" />
          <text x="362" y="114" textAnchor="middle" fill="#e5e5e0" fontSize="8.5" fontFamily="DM Sans, sans-serif">
            Dim far
          </text>
          <text x="362" y="126" textAnchor="middle" fill="#e5e5e0" fontSize="8.5" fontFamily="DM Sans, sans-serif">
            stage
          </text>
          {/* Camera on left with flash-limit arc */}
          <g transform="translate(48,118)">
            <rect x="0" y="6" width="28" height="20" rx="3" fill="#171716" />
            <rect x="28" y="10" width="9" height="12" rx="1" fill="#3a3a37" />
            <circle cx="14" cy="16" r="5" fill="#e5a000" />
          </g>
          <path d="M88 100 Q122 130 88 158" stroke="#b91c1c" strokeWidth="1.5" strokeDasharray="4 3" fill="none" />
          <text x="86" y="92" textAnchor="middle" fill="#b91c1c" fontSize="8.5" fontFamily="DM Sans, sans-serif" fontWeight="600">
            Flash max ~3–4m
          </text>
          <text x="64" y="176" textAnchor="middle" fill="#595954" fontSize="9.5" fontFamily="DM Sans, sans-serif">
            D60 · VR ON
          </text>
        </svg>
      );
    case 'greenery':
      return (
        <svg viewBox="0 0 420 210" className="w-full h-full" aria-label="Lighting diagram for outdoor greenery">
          <rect x="16" y="16" width="388" height="178" rx="8" fill="#f7f7f5" stroke="#d8d8d0" strokeWidth="1.5" />
          <line x1="16" y1="158" x2="404" y2="158" stroke="#65a30d" strokeWidth="2" />
          {/* Sun & rays */}
          <circle cx="72" cy="48" r="15" fill="#facc15" stroke="#ca8a04" strokeWidth="1.5" />
          <line x1="90" y1="54" x2="178" y2="96" stroke="#eab308" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="88" y1="62" x2="215" y2="148" stroke="#eab308" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.65" />
          <text x="72" y="76" textAnchor="middle" fill="#854d0e" fontSize="9" fontFamily="DM Sans, sans-serif" fontWeight="600">
            Sun behind you
          </text>
          {/* Tree canopy creating open shade */}
          <circle cx="290" cy="76" r="36" fill="#15803d" opacity="0.2" stroke="#15803d" strokeWidth="1.5" />
          <circle cx="332" cy="84" r="30" fill="#166534" opacity="0.22" stroke="#166534" strokeWidth="1.5" />
          <rect x="285" y="110" width="12" height="48" fill="#78350f" opacity="0.7" />
          <rect x="328" y="112" width="10" height="46" fill="#78350f" opacity="0.7" />
          <text x="312" y="78" textAnchor="middle" fill="#14532d" fontSize="9" fontFamily="DM Sans, sans-serif" fontWeight="600">
            Soft open shade
          </text>
          <text x="312" y="90" textAnchor="middle" fill="#166534" fontSize="8" fontFamily="DM Sans, sans-serif">
            (D-Lighting ON)
          </text>
          {/* Person or focal point */}
          <circle cx="222" cy="112" r="7" fill="#171716" />
          <path d="M213 158 L215 123 Q222 118 229 123 L231 158 Z" fill="#3a3a37" />
          <text x="222" y="176" textAnchor="middle" fill="#171716" fontSize="9.5" fontFamily="DM Sans, sans-serif" fontWeight="500">
            f/4 for person · f/8 for trees
          </text>
          {/* Camera */}
          <g transform="translate(88,120)">
            <rect x="0" y="6" width="28" height="20" rx="3" fill="#171716" />
            <rect x="28" y="10" width="9" height="12" rx="1" fill="#3a3a37" />
            <circle cx="14" cy="16" r="5" fill="#e5a000" />
          </g>
          <text x="102" y="176" textAnchor="middle" fill="#595954" fontSize="9.5" fontFamily="DM Sans, sans-serif">
            ISO 100
          </text>
        </svg>
      );
    case 'indoor_home':
      return (
        <svg viewBox="0 0 420 210" className="w-full h-full" aria-label="Lighting diagram for indoor home window photography">
          <rect x="16" y="16" width="388" height="178" rx="8" fill="#f7f7f5" stroke="#d8d8d0" strokeWidth="1.5" />
          <line x1="16" y1="158" x2="404" y2="158" stroke="#c8c8be" strokeWidth="1.5" />
          {/* Bright side window */}
          <rect x="22" y="42" width="12" height="84" rx="2" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" />
          <polygon points="34,42 250,158 34,126" fill="#0ea5e9" opacity="0.12" />
          <text x="48" y="37" fill="#0369a1" fontSize="9.5" fontFamily="DM Sans, sans-serif" fontWeight="600">
            Soft window light (free!)
          </text>
          {/* Warm lamp on far right */}
          <line x1="348" y1="158" x2="348" y2="96" stroke="#78716c" strokeWidth="2.5" />
          <polygon points="334,96 362,96 355,74 341,74" fill="#fde68a" stroke="#d97706" strokeWidth="1.5" />
          <circle cx="348" cy="86" r="24" fill="#f59e0b" opacity="0.14" />
          <text x="348" y="64" textAnchor="middle" fill="#92400e" fontSize="8.5" fontFamily="DM Sans, sans-serif" fontWeight="600">
            Avoid mixing bulbs
          </text>
          {/* Subject facing toward window */}
          <circle cx="192" cy="112" r="7" fill="#171716" />
          <path d="M183 158 L185 123 Q192 118 199 123 L201 158 Z" fill="#3a3a37" />
          <line x1="180" y1="112" x2="150" y2="112" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="3 2" />
          <polygon points="150,109 144,112 150,115" fill="#0284c7" />
          <text x="192" y="176" textAnchor="middle" fill="#171716" fontSize="9.5" fontFamily="DM Sans, sans-serif" fontWeight="500">
            Face slightly toward glass
          </text>
          {/* Camera shooting from side */}
          <g transform="translate(96,120)">
            <rect x="0" y="6" width="28" height="20" rx="3" fill="#171716" />
            <rect x="28" y="10" width="9" height="12" rx="1" fill="#3a3a37" />
            <circle cx="14" cy="16" r="5" fill="#e5a000" />
          </g>
          <text x="110" y="176" textAnchor="middle" fill="#595954" fontSize="9.5" fontFamily="DM Sans, sans-serif">
            f/3.5 · Flash OFF
          </text>
        </svg>
      );
    case 'kids_inside':
      return (
        <svg viewBox="0 0 420 210" className="w-full h-full" aria-label="Lighting diagram for children playing indoors">
          <rect x="16" y="16" width="388" height="178" rx="8" fill="#f7f7f5" stroke="#d8d8d0" strokeWidth="1.5" />
          <line x1="16" y1="158" x2="404" y2="158" stroke="#c8c8be" strokeWidth="1.5" />
          {/* Ceiling lights ON */}
          {[140, 265].map((x) => (
            <g key={x}>
              <rect x={x - 18} y="26" width="36" height="8" rx="2" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.2" />
              <polygon points={`${x - 18},34 ${x + 18},34 ${x + 48},158 ${x - 48},158`} fill="#facc15" opacity="0.09" />
            </g>
          ))}
          <text x="202" y="24" textAnchor="middle" fill="#854d0e" fontSize="8.8" fontFamily="DM Sans, sans-serif" fontWeight="600">
            Turn ALL room lights ON + open curtains
          </text>
          {/* Running kids with motion lines */}
          <g transform="translate(226,0)">
            <line x1="-18" y1="112" x2="-4" y2="112" stroke="#d97706" strokeWidth="1.8" />
            <line x1="-26" y1="126" x2="-8" y2="126" stroke="#d97706" strokeWidth="1.8" />
            <line x1="-20" y1="140" x2="-6" y2="140" stroke="#d97706" strokeWidth="1.5" />
            <circle cx="14" cy="116" r="6" fill="#171716" />
            <path d="M9 144 L14 124 L24 142" stroke="#171716" strokeWidth="3.5" fill="none" strokeLinecap="round" />
            <circle cx="48" cy="108" r="6.5" fill="#171716" />
            <path d="M40 142 L48 117 L59 140" stroke="#171716" strokeWidth="3.5" fill="none" strokeLinecap="round" />
            <circle cx="72" cy="126" r="5" fill="#dc2626" />
          </g>
          <text x="268" y="176" textAnchor="middle" fill="#171716" fontSize="9.5" fontFamily="DM Sans, sans-serif" fontWeight="500">
            AF-C tracks moving kids
          </text>
          {/* Camera at 18mm wide for f/3.5 */}
          <g transform="translate(52,118)">
            <rect x="0" y="6" width="28" height="20" rx="3" fill="#171716" />
            <rect x="28" y="10" width="9" height="12" rx="1" fill="#3a3a37" />
            <circle cx="14" cy="16" r="5" fill="#e5a000" />
          </g>
          <line x1="94" y1="130" x2="195" y2="130" stroke="#8f6200" strokeWidth="1.4" strokeDasharray="4 3" />
          <text x="145" y="122" textAnchor="middle" fill="#8f6200" fontSize="8.5" fontFamily="IBM Plex Mono, monospace" fontWeight="600">
            1/250s · ISO 1600
          </text>
          <text x="72" y="176" textAnchor="middle" fill="#595954" fontSize="9" fontFamily="DM Sans, sans-serif">
            Zoom 18mm (f/3.5)
          </text>
        </svg>
      );
    case 'kids_outside':
      return (
        <svg viewBox="0 0 420 210" className="w-full h-full" aria-label="Lighting diagram for children playing outdoors">
          <rect x="16" y="16" width="388" height="178" rx="8" fill="#f7f7f5" stroke="#d8d8d0" strokeWidth="1.5" />
          <line x1="16" y1="158" x2="404" y2="158" stroke="#65a30d" strokeWidth="2.5" />
          {/* Sun high behind camera */}
          <circle cx="62" cy="46" r="14" fill="#facc15" stroke="#ca8a04" strokeWidth="1.5" />
          <text x="62" y="72" textAnchor="middle" fill="#854d0e" fontSize="8.5" fontFamily="DM Sans, sans-serif" fontWeight="600">
            Plenty of light
          </text>
          {/* Running kids outdoors */}
          <g transform="translate(232,0)">
            <circle cx="14" cy="108" r="6.5" fill="#171716" />
            <path d="M6 144 L14 117 L25 142" stroke="#171716" strokeWidth="3.5" fill="none" strokeLinecap="round" />
            <circle cx="56" cy="106" r="6.5" fill="#171716" />
            <path d="M48 144 L56 115 L67 142" stroke="#171716" strokeWidth="3.5" fill="none" strokeLinecap="round" />
            <circle cx="34" cy="150" r="5" fill="#171716" />
            {/* 3 burst frame outlines */}
            <rect x="-4" y="92" width="84" height="62" rx="4" fill="none" stroke="#16a34a" strokeWidth="1.2" strokeDasharray="3 3" />
          </g>
          <text x="272" y="84" textAnchor="middle" fill="#15803d" fontSize="8.5" fontFamily="IBM Plex Mono, monospace" fontWeight="600">
            Continuous burst (3 fps)
          </text>
          <text x="272" y="176" textAnchor="middle" fill="#171716" fontSize="9.5" fontFamily="DM Sans, sans-serif" fontWeight="500">
            AF-C + 1/500s–1/1000s
          </text>
          {/* Kneeling eye-level camera */}
          <g transform="translate(76,124)">
            <rect x="0" y="6" width="28" height="20" rx="3" fill="#171716" />
            <rect x="28" y="10" width="9" height="12" rx="1" fill="#3a3a37" />
            <circle cx="14" cy="16" r="5" fill="#e5a000" />
          </g>
          <line x1="118" y1="138" x2="222" y2="128" stroke="#8f6200" strokeWidth="1.4" strokeDasharray="4 3" />
          <text x="90" y="176" textAnchor="middle" fill="#595954" fontSize="9" fontFamily="DM Sans, sans-serif">
            Kneel to eye level
          </text>
        </svg>
      );
  }
};

export const OccasionsGuide: React.FC<OccasionsGuideProps> = ({ onLaunchSimulator }) => {
  const [activeId, setActiveId] = useState<OccasionGuideEntry['id']>('hall');
  const [previewMode, setPreviewMode] = useState<'fixed' | 'mistake'>('fixed');
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const occasion = OCCASIONS.find((o) => o.id === activeId) ?? OCCASIONS[0];

  const handleSelectOccasion = (id: OccasionGuideEntry['id']) => {
    setActiveId(id);
    setPreviewMode('fixed');
  };

  // Visual simulation classes/styles for Auto mistake vs Fixed shot
  const getPhotoFilter = () => {
    if (previewMode === 'fixed') {
      return occasion.id === 'kids_inside'
        ? { filter: 'none', grain: 0.16, ghost: 0 }
        : { filter: 'none', grain: 0, ghost: 0 };
    }
    switch (occasion.mistakeVisualStyle) {
      case 'fluorescent_dim':
        return {
          filter: 'brightness(0.68) contrast(1.08) hue-rotate(34deg) saturate(0.85) blur(0.6px)',
          grain: 0.22,
          ghost: 0,
        };
      case 'harsh_flat':
        return {
          filter: 'brightness(1.38) contrast(1.25) saturate(0.78)',
          grain: 0,
          ghost: 0,
        };
      case 'orange_dim':
        return {
          filter: 'brightness(0.72) sepia(0.55) saturate(1.45) contrast(1.05)',
          grain: 0.18,
          ghost: 0,
        };
      case 'indoor_motion_blur':
        return {
          filter: 'brightness(0.88) blur(1.2px)',
          grain: 0.08,
          ghost: 0.85,
        };
      case 'outdoor_motion_blur':
        return {
          filter: 'blur(0.7px)',
          grain: 0,
          ghost: 0.65,
        };
    }
  };

  const visual = getPhotoFilter();

  return (
    <section id="occasions" className="scroll-mt-20 pt-14 border-t border-line">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-xs text-ink-muted mb-1">Step-by-step Nikon D60 recipes with diagrams</p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
            Common Occasions Guide
          </h2>
        </div>

        <button
          type="button"
          onClick={() => onLaunchSimulator(occasion.recommendedMode, occasion.id)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-ink text-white text-xs font-medium hover:bg-neutral-800 transition-colors cursor-pointer whitespace-nowrap self-start md:self-auto"
        >
          <span>Practice {occasion.shortLabel} in Simulator</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* 5 Occasion Selector Tabs */}
      <div className="flex items-center gap-1.5 p-1 bg-canvas-subtle rounded-lg overflow-x-auto mb-6">
        {OCCASIONS.map((item) => {
          const active = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectOccasion(item.id)}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
                active ? 'bg-surface text-ink shadow-sm' : 'text-ink-muted hover:text-ink'
              }`}
            >
              <span className={`font-mono text-[11px] ${active ? 'text-nikon-ink font-semibold' : 'text-ink-muted/70'}`}>
                {item.number}.
              </span>
              <span>{item.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Main Two-Column Visual Guide */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: Interactive Before/After Photo + Setup Diagram */}
        <div className="lg:col-span-6 space-y-5">
          {/* Interactive Auto Mistake vs Fixed Photo Card */}
          <div className="rounded-xl border border-line bg-surface overflow-hidden">
            <div className="flex flex-wrap items-center justify-between px-4 py-3 border-b border-line gap-2">
              <div className="flex items-center gap-1 p-0.5 bg-canvas-subtle rounded-md">
                <button
                  type="button"
                  onClick={() => setPreviewMode('mistake')}
                  className={`px-2.5 sm:px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                    previewMode === 'mistake' ? 'bg-surface text-ink shadow-sm' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  Auto Mistake
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewMode('fixed')}
                  className={`px-2.5 sm:px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                    previewMode === 'fixed' ? 'bg-surface text-ink shadow-sm' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  Recommended D60
                </button>
              </div>
              <span className="text-[11px] text-ink-muted whitespace-nowrap">
                {occasion.difficulty}
              </span>
            </div>

            <div className="relative aspect-[3/2] w-full overflow-hidden bg-neutral-900">
              {!imgErrors[occasion.id] ? (
                <>
                  <img
                    src={occasion.image}
                    alt={occasion.alt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgErrors((prev) => ({ ...prev, [occasion.id]: true }))}
                    className="w-full h-full object-cover transition-[filter] duration-200 select-none"
                    style={{ filter: visual.filter }}
                  />
                  {visual.ghost > 0 && (
                    <>
                      <img
                        src={occasion.image}
                        alt=""
                        aria-hidden="true"
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
                        style={{
                          opacity: visual.ghost * 0.38,
                          transform: `translateX(${-visual.ghost * 18}px)`,
                          filter: `blur(${visual.ghost * 2.5}px)`,
                        }}
                      />
                      <img
                        src={occasion.image}
                        alt=""
                        aria-hidden="true"
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
                        style={{
                          opacity: visual.ghost * 0.28,
                          transform: `translateX(${visual.ghost * 16}px)`,
                          filter: `blur(${visual.ghost * 2}px)`,
                        }}
                      />
                    </>
                  )}
                  {visual.grain > 0 && (
                    <div
                      className="ccd-grain absolute inset-0"
                      style={{ opacity: visual.grain }}
                    />
                  )}
                </>
              ) : (
                <div className="w-full h-full flex items-center justify-center text-white/70 text-sm p-6 text-center">
                  {occasion.title}
                </div>
              )}
            </div>

            <div className="px-4 py-3.5 border-t border-line flex items-start gap-2.5 text-xs leading-relaxed">
              {previewMode === 'mistake' ? (
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
              ) : (
                <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
              )}
              <div>
                <span className="font-semibold text-ink">
                  {previewMode === 'mistake' ? occasion.autoMistakeLabel : occasion.recommendedModeName}:{' '}
                </span>
                <span className="text-ink-muted">
                  {previewMode === 'mistake' ? occasion.autoMistakeDesc : occasion.fixedDesc}
                </span>
              </div>
            </div>
          </div>

          {/* Custom Lighting & Position Diagram */}
          <div className="rounded-xl border border-line bg-surface p-4">
            <div className="flex items-baseline justify-between mb-2.5">
              <h3 className="text-sm font-semibold text-ink">Lighting &amp; Camera Diagram</h3>
              <span className="text-[11px] text-ink-muted">Side illustration</span>
            </div>
            <div className="aspect-[2/1] w-full">
              <SetupDiagram type={occasion.diagramType} />
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Exact Mode, Settings Bars, Button Steps, Variations */}
        <div className="lg:col-span-6 space-y-5">
          <div className="rounded-xl border border-line bg-surface p-6">
            <div className="pb-4 border-b border-line">
              <p className="text-xs text-ink-muted mb-1">
                Occasion 0{occasion.number} <span aria-hidden="true">·</span> Recommended dial mode
              </p>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl font-bold text-ink">{occasion.title}</h3>
                <span className="font-mono text-sm font-semibold text-nikon-ink">
                  Dial: {occasion.recommendedModeName}
                </span>
              </div>
              <p className="text-xs text-ink-muted mt-1.5 leading-relaxed">
                {occasion.whenToUse}
              </p>
              <p className="text-xs text-ink-muted mt-1">
                <span className="font-medium text-ink">Easy backup:</span> {occasion.backupDialMode}
              </p>
            </div>

            {/* Visual Exposure Triangle Gauge Bars */}
            <div className="py-5 space-y-3.5 border-b border-line">
              <div>
                <div className="flex items-baseline justify-between text-xs mb-1">
                  <span className="font-medium text-ink">Aperture (f-stop)</span>
                  <span className="font-mono font-semibold text-ink tabular-nums">{occasion.settings.aperture}</span>
                </div>
                <div className="h-2 rounded-full bg-canvas-subtle overflow-hidden">
                  <div
                    className="h-full rounded-full bg-ink transition-all duration-300"
                    style={{ width: `${occasion.settings.aperturePct}%` }}
                  />
                </div>
                <div className="flex justify-between text-[10px] text-ink-muted mt-0.5">
                  <span>Narrow / sharp all (f/11)</span>
                  <span>Wide / bright (f/3.5)</span>
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between text-xs mb-1">
                  <span className="font-medium text-ink">Shutter Speed</span>
                  <span className="font-mono font-semibold text-ink tabular-nums">{occasion.settings.shutter}</span>
                </div>
                <div className="h-2 rounded-full bg-canvas-subtle overflow-hidden">
                  <div
                    className="h-full rounded-full bg-nikon transition-all duration-300"
                    style={{ width: `${occasion.settings.shutterPct}%` }}
                  />
                </div>
                <div className="flex justify-between text-[10px] text-ink-muted mt-0.5">
                  <span>Slow (1/30s)</span>
                  <span>Fast freeze (1/1000s)</span>
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between text-xs mb-1">
                  <span className="font-medium text-ink">ISO Sensitivity</span>
                  <span className="font-mono font-semibold text-ink tabular-nums">{occasion.settings.iso}</span>
                </div>
                <div className="h-2 rounded-full bg-canvas-subtle overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#595954] transition-all duration-300"
                    style={{ width: `${occasion.settings.isoPct}%` }}
                  />
                </div>
                <div className="flex justify-between text-[10px] text-ink-muted mt-0.5">
                  <span>Clean (100)</span>
                  <span>High light boost (1600)</span>
                </div>
              </div>
            </div>

            {/* Mini Nikon D60 (i) Screen Summary Grid */}
            <dl className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-3 py-4 border-b border-line text-xs">
              <div>
                <dt className="text-ink-muted">White Balance</dt>
                <dd className="font-medium text-ink mt-0.5">{occasion.settings.whiteBalance}</dd>
              </div>
              <div>
                <dt className="text-ink-muted">Focus Mode</dt>
                <dd className="font-medium text-ink mt-0.5">{occasion.settings.focusMode}</dd>
              </div>
              <div>
                <dt className="text-ink-muted">Metering</dt>
                <dd className="font-medium text-ink mt-0.5">{occasion.settings.metering}</dd>
              </div>
              <div>
                <dt className="text-ink-muted">Pop-up Flash</dt>
                <dd className="font-medium text-ink mt-0.5">{occasion.settings.flash}</dd>
              </div>
              <div className="col-span-2 sm:col-span-2">
                <dt className="text-ink-muted">Release / Drive</dt>
                <dd className="font-medium text-ink mt-0.5">{occasion.settings.drive}</dd>
              </div>
            </dl>

            {/* Exact 4-Step Button Sequence */}
            <div className="pt-4">
              <h4 className="text-xs font-semibold text-ink mb-2.5">How to dial it in on your D60</h4>
              <ol className="space-y-2 text-xs text-ink-muted leading-relaxed">
                {occasion.buttonSteps.map((step, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="font-mono font-semibold text-nikon-ink shrink-0">
                      {i + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* When to adjust table */}
          <div className="rounded-xl border border-line bg-surface p-5">
            <h4 className="text-xs font-semibold text-ink mb-3">When to adjust these settings</h4>
            <div className="divide-y divide-line text-xs">
              {occasion.variations.map((v) => (
                <div key={v.situation} className="py-2.5 first:pt-0 last:pb-0">
                  <p className="font-medium text-ink">{v.situation}</p>
                  <p className="text-ink-muted mt-0.5 leading-relaxed">{v.change}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
