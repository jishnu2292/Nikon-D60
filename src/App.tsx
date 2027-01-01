import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { CameraSimulator } from './components/CameraSimulator';
import { OccasionsGuide } from './components/OccasionsGuide';
import { ModeDialExplorer } from './components/ModeDialExplorer';
import { D60ButtonMap } from './components/D60ButtonMap';
import { BasicsGuide } from './components/BasicsGuide';
import { PracticeChallenges } from './components/PracticeChallenges';
import { CheatSheetModal } from './components/CheatSheetModal';
import type {
  ShootingMode,
  ScenePreset,
  PracticeChallenge,
} from './data/nikonD60Data';

const STORAGE_KEY = 'nikon_d60_completed_challenges_v1';

export default function App() {
  const [sceneId, setSceneId] = useState<ScenePreset['id']>('portrait');
  const [mode, setMode] = useState<ShootingMode>('M');
  const [activeChallengeId, setActiveChallengeId] = useState<string | null>(null);
  const [cheatSheetOpen, setCheatSheetOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [completedChallenges, setCompletedChallenges] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedChallenges));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedChallenges]);

  const scrollToSimulator = () => {
    const el = document.getElementById('simulator');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleLaunchSimulator = (
    nextMode: ShootingMode,
    nextScene?: ScenePreset['id']
  ) => {
    setMode(nextMode);
    if (nextScene) setSceneId(nextScene);
    setActiveChallengeId(null);
    scrollToSimulator();
  };

  const handleStartChallenge = (challenge: PracticeChallenge) => {
    setSceneId(challenge.sceneId);
    setMode(challenge.mode);
    setActiveChallengeId(challenge.id);
    scrollToSimulator();
  };

  const handleCompleteChallenge = (id: string) => {
    setCompletedChallenges((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const handleResetProgress = () => {
    setCompletedChallenges([]);
    setActiveChallengeId(null);
  };

  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col">
      {/* Top Bar Contract: Brand wordmark — 4 concise single-line links — 1 primary action */}
      <header className="sticky top-0 z-40 bg-canvas/92 backdrop-blur-md border-b border-line">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="text-base sm:text-lg font-bold tracking-tight text-ink whitespace-nowrap shrink-0 font-display"
          >
            Nikon D60 Guide
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-ink-muted">
            <a href="#occasions" className="hover:text-ink transition-colors whitespace-nowrap shrink-0">
              Occasions
            </a>
            <a href="#simulator" className="hover:text-ink transition-colors whitespace-nowrap shrink-0">
              Simulator
            </a>
            <a href="#modes" className="hover:text-ink transition-colors whitespace-nowrap shrink-0">
              Mode Dial
            </a>
            <a href="#controls" className="hover:text-ink transition-colors whitespace-nowrap shrink-0">
              Controls
            </a>
            <a href="#basics" className="hover:text-ink transition-colors whitespace-nowrap shrink-0">
              Basics
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setCheatSheetOpen(true);
              }}
              className="px-3.5 sm:px-4 py-2 text-xs font-medium text-white bg-ink rounded-lg hover:bg-neutral-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-nikon"
            >
              Cheat Sheet
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-2 rounded-lg text-ink hover:bg-canvas-subtle transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile sections"
            className="md:hidden border-t border-line bg-surface px-5 py-3 flex flex-col gap-1"
          >
            {[
              { href: '#occasions', label: 'Common Occasions' },
              { href: '#simulator', label: 'Live Simulator' },
              { href: '#modes', label: 'Mode Dial' },
              { href: '#controls', label: 'Camera Controls' },
              { href: '#basics', label: 'Basic Settings' },
              { href: '#challenges', label: 'Practice Challenges' },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 px-2 rounded-md text-sm font-medium text-ink hover:bg-canvas-subtle transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="top" className="flex-1 w-full max-w-[1200px] mx-auto px-5 sm:px-8 py-10 sm:py-12 space-y-14">
        {/* Compact, focused hero header leading straight into the simulator */}
        <div className="max-w-3xl">
          <p className="text-xs text-ink-muted mb-2.5">
            For the 10.2 MP Nikon D60 <span aria-hidden="true">·</span> 18–55mm f/3.5–5.6G VR kit lens
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-ink leading-[1.08]">
            Move beyond Auto mode on your Nikon D60.
          </h1>
          <p className="text-base text-ink-muted mt-4 leading-relaxed max-w-2xl">
            Practice aperture, shutter speed, and ISO on the live viewfinder below. Watch how each dial changes brightness, background blur, motion sharpness, and sensor grain—using the exact controls found on your camera body.
          </p>
        </div>

        {/* Centerpiece Two-Zone Camera Simulator */}
        <CameraSimulator
          sceneId={sceneId}
          onSceneChange={setSceneId}
          mode={mode}
          onModeChange={setMode}
          activeChallengeId={activeChallengeId}
          onClearChallenge={() => setActiveChallengeId(null)}
          completedChallenges={completedChallenges}
          onCompleteChallenge={handleCompleteChallenge}
        />

        {/* Real-Life Occasions Guide with Lighting Diagrams & Before/After Comparisons */}
        <OccasionsGuide onLaunchSimulator={handleLaunchSimulator} />

        {/* Interactive Nikon D60 Mode Dial Explorer */}
        <ModeDialExplorer onLaunchSimulator={handleLaunchSimulator} />

        {/* Interactive Nikon D60 Top & Rear Button Map */}
        <D60ButtonMap />

        {/* Essential D60 Settings & 3-Step Manual Starter */}
        <BasicsGuide />

        {/* Guided Hands-on Practice Challenges */}
        <PracticeChallenges
          completedIds={completedChallenges}
          activeChallengeId={activeChallengeId}
          onStartChallenge={handleStartChallenge}
          onResetProgress={handleResetProgress}
        />
      </main>

      <footer className="mt-16 border-t border-line bg-surface">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-ink-muted">
          <p>Nikon D60 Interactive Manual Mode Guide</p>
          <button
            type="button"
            onClick={() => setCheatSheetOpen(true)}
            className="hover:text-ink underline underline-offset-4 cursor-pointer self-start sm:self-auto"
          >
            Open Printable Cheat Sheet
          </button>
        </div>
      </footer>

      <CheatSheetModal open={cheatSheetOpen} onClose={() => setCheatSheetOpen(false)} />
    </div>
  );
}
