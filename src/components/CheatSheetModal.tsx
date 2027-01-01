import React, { useEffect } from 'react';
import { X, Printer } from 'lucide-react';

interface CheatSheetModalProps {
  open: boolean;
  onClose: () => void;
}

const STARTING_RECIPES = [
  {
    scene: '1. Large Hall (Tubelights)',
    mode: 'A or M',
    aperture: 'f/3.5 – f/5.6',
    shutter: '1/60s min',
    iso: '800 – 1600',
    tip: 'WB: Fluorescent, VR ON, Flash OFF for wide hall shots.',
  },
  {
    scene: '2. Outside Greenery',
    mode: 'A',
    aperture: 'f/8 (or f/4 person)',
    shutter: '1/125s+ (auto)',
    iso: '100',
    tip: 'WB: Direct Sunlight or Shade; Active D-Lighting ON.',
  },
  {
    scene: '3. Indoor at Home',
    mode: 'A',
    aperture: 'f/3.5 – f/4.0',
    shutter: '1/60s+',
    iso: '400 – 800',
    tip: 'Use window light, Flash OFF; WB Incandescent for warm lamps.',
  },
  {
    scene: '4. Children Playing Indoors',
    mode: 'S (or M)',
    aperture: 'Auto (f/3.5)',
    shutter: '1/250s min',
    iso: '800 – 1600',
    tip: 'AF-C + Continuous burst. Zoom to 18mm to stay at f/3.5.',
  },
  {
    scene: '5. Children Playing Outdoors',
    mode: 'S (or Sports)',
    aperture: 'Auto (f/5.6–f/8)',
    shutter: '1/500s – 1/1000s',
    iso: '100 – 200',
    tip: 'AF-C + Continuous burst; kneel to child eye level.',
  },
];

export const CheatSheetModal: React.FC<CheatSheetModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cheatsheet-title"
    >
      <div
        className="w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-xl bg-surface border border-line shadow-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-line">
          <div>
            <p className="text-xs text-ink-muted mb-1">18–55mm f/3.5–5.6G VR kit lens</p>
            <h2 id="cheatsheet-title" className="text-xl sm:text-2xl font-bold text-ink">
              Nikon D60 Pocket Cheat Sheet
            </h2>
          </div>
          <div className="flex items-center gap-2 no-print">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-line text-xs font-medium text-ink hover:bg-canvas-subtle transition-colors cursor-pointer whitespace-nowrap"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Print</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close cheat sheet"
              className="p-1.5 rounded-lg text-ink-muted hover:text-ink hover:bg-canvas-subtle transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Starting Settings Table */}
        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-line text-xs text-ink-muted">
                <th className="py-2.5 pr-4 font-medium">Scene</th>
                <th className="py-2.5 px-3 font-medium">Mode</th>
                <th className="py-2.5 px-3 font-medium">Aperture</th>
                <th className="py-2.5 px-3 font-medium">Shutter</th>
                <th className="py-2.5 pl-3 font-medium">ISO</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {STARTING_RECIPES.map((row) => (
                <tr key={row.scene}>
                  <td className="py-3 pr-4">
                    <div className="font-medium text-ink">{row.scene}</div>
                    <div className="text-xs text-ink-muted mt-0.5">{row.tip}</div>
                  </td>
                  <td className="py-3 px-3 font-mono text-xs font-semibold text-nikon-ink whitespace-nowrap">
                    {row.mode}
                  </td>
                  <td className="py-3 px-3 font-mono text-xs tabular-nums text-ink whitespace-nowrap">
                    {row.aperture}
                  </td>
                  <td className="py-3 px-3 font-mono text-xs tabular-nums text-ink whitespace-nowrap">
                    {row.shutter}
                  </td>
                  <td className="py-3 pl-3 font-mono text-xs tabular-nums text-ink whitespace-nowrap">
                    {row.iso}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Quick D60 Manual Key Combos */}
        <div className="mt-6 pt-5 border-t border-line grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div>
            <p className="font-semibold text-ink mb-1">Change Shutter (M)</p>
            <p className="text-ink-muted">Spin the rear Command Dial directly with your thumb.</p>
          </div>
          <div>
            <p className="font-semibold text-ink mb-1">Change Aperture (M)</p>
            <p className="text-ink-muted">Hold the top <span className="font-mono text-ink">±</span> button + spin the rear Command Dial.</p>
          </div>
          <div>
            <p className="font-semibold text-ink mb-1">Quick Settings Grid</p>
            <p className="text-ink-muted">Press <span className="font-mono text-ink">(i)</span> on the bottom-left back to change ISO, WB, AF, and Metering.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
