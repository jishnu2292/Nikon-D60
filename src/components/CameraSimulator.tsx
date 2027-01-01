import React, { useEffect, useState } from 'react';
import { Aperture, Camera, Check, AlertTriangle, RotateCcw, Sparkles } from 'lucide-react';
import {
  APERTURES,
  SHUTTERS,
  ISOS,
  SCENES,
  PRACTICE_CHALLENGES,
  type ShootingMode,
  type ScenePreset,
  type PracticeChallenge,
  calculateExposureDelta,
  findBestApertureIndex,
  findBestShutterIndex,
} from '../data/nikonD60Data';

interface CameraSimulatorProps {
  sceneId: ScenePreset['id'];
  onSceneChange: (id: ScenePreset['id']) => void;
  mode: ShootingMode;
  onModeChange: (mode: ShootingMode) => void;
  activeChallengeId: string | null;
  onClearChallenge: () => void;
  completedChallenges: string[];
  onCompleteChallenge: (id: string) => void;
}

const MODES: { id: ShootingMode; label: string; short: string }[] = [
  { id: 'AUTO', label: 'Auto', short: 'Camera controls everything' },
  { id: 'P', label: 'P', short: 'Programmed Auto' },
  { id: 'S', label: 'S', short: 'Shutter Priority' },
  { id: 'A', label: 'A', short: 'Aperture Priority' },
  { id: 'M', label: 'M', short: 'Full Manual' },
];

export const CameraSimulator: React.FC<CameraSimulatorProps> = ({
  sceneId,
  onSceneChange,
  mode,
  onModeChange,
  activeChallengeId,
  onClearChallenge,
  completedChallenges,
  onCompleteChallenge,
}) => {
  const scene = SCENES.find((s) => s.id === sceneId) ?? SCENES[0];
  const activeChallenge: PracticeChallenge | undefined = PRACTICE_CHALLENGES.find(
    (c) => c.id === activeChallengeId
  );

  const [apertureIdx, setApertureIdx] = useState(scene.defaultApertureIdx);
  const [shutterIdx, setShutterIdx] = useState(scene.defaultShutterIdx);
  const [isoIdx, setIsoIdx] = useState(scene.defaultIsoIdx);
  const [expComp, setExpComp] = useState(0); // -2 to +2 EV (for P, S, A)
  const [shutterFlashing, setShutterFlashing] = useState(false);
  const [lastShotNote, setLastShotNote] = useState<{
    headline: string;
    detail: string;
    status: 'good' | 'warn';
  } | null>(null);
  const [imgError, setImgError] = useState(false);

  // Sync defaults when switching scenes
  useEffect(() => {
    setImgError(false);
    setLastShotNote(null);
    setExpComp(0);
    if (mode === 'AUTO' || mode === 'P') {
      setApertureIdx(scene.defaultApertureIdx);
      setShutterIdx(scene.defaultShutterIdx);
      setIsoIdx(scene.defaultIsoIdx);
    } else if (mode === 'A') {
      setApertureIdx(scene.defaultApertureIdx);
      setIsoIdx(scene.defaultIsoIdx);
      setShutterIdx(
        findBestShutterIndex(
          scene.targetEV,
          APERTURES[scene.defaultApertureIdx].value,
          ISOS[scene.defaultIsoIdx].value,
          0
        )
      );
    } else if (mode === 'S') {
      setShutterIdx(scene.defaultShutterIdx);
      setIsoIdx(scene.defaultIsoIdx);
      setApertureIdx(
        findBestApertureIndex(
          scene.targetEV,
          SHUTTERS[scene.defaultShutterIdx].seconds,
          ISOS[scene.defaultIsoIdx].value,
          0
        )
      );
    }
    // In M mode, intentionally let the user keep or adjust exposure themselves
    // (or start near scene default only when scene changes from selector)
  }, [sceneId]); // eslint-disable-line react-hooks/exhaustive-deps

  // Auto-calculate dependent setting when in AUTO, P, S, or A
  const handleModeSwitch = (nextMode: ShootingMode) => {
    onModeChange(nextMode);
    setLastShotNote(null);
    if (nextMode === 'AUTO' || nextMode === 'P') {
      setExpComp(0);
      setIsoIdx(scene.defaultIsoIdx);
      setApertureIdx(scene.defaultApertureIdx);
      setShutterIdx(scene.defaultShutterIdx);
    } else if (nextMode === 'A') {
      setShutterIdx(
        findBestShutterIndex(
          scene.targetEV,
          APERTURES[apertureIdx].value,
          ISOS[isoIdx].value,
          expComp
        )
      );
    } else if (nextMode === 'S') {
      setApertureIdx(
        findBestApertureIndex(
          scene.targetEV,
          SHUTTERS[shutterIdx].seconds,
          ISOS[isoIdx].value,
          expComp
        )
      );
    }
  };

  const handleApertureChange = (idx: number) => {
    setApertureIdx(idx);
    if (mode === 'A') {
      setShutterIdx(
        findBestShutterIndex(scene.targetEV, APERTURES[idx].value, ISOS[isoIdx].value, expComp)
      );
    }
  };

  const handleShutterChange = (idx: number) => {
    setShutterIdx(idx);
    if (mode === 'S') {
      setApertureIdx(
        findBestApertureIndex(scene.targetEV, SHUTTERS[idx].seconds, ISOS[isoIdx].value, expComp)
      );
    }
  };

  const handleIsoChange = (idx: number) => {
    setIsoIdx(idx);
    if (mode === 'A') {
      setShutterIdx(
        findBestShutterIndex(
          scene.targetEV,
          APERTURES[apertureIdx].value,
          ISOS[idx].value,
          expComp
        )
      );
    } else if (mode === 'S') {
      setApertureIdx(
        findBestApertureIndex(
          scene.targetEV,
          SHUTTERS[shutterIdx].seconds,
          ISOS[idx].value,
          expComp
        )
      );
    }
  };

  const handleExpCompChange = (nextVal: number) => {
    setExpComp(nextVal);
    if (mode === 'A' || mode === 'P') {
      setShutterIdx(
        findBestShutterIndex(
          scene.targetEV,
          APERTURES[apertureIdx].value,
          ISOS[isoIdx].value,
          nextVal
        )
      );
    } else if (mode === 'S') {
      setApertureIdx(
        findBestApertureIndex(
          scene.targetEV,
          SHUTTERS[shutterIdx].seconds,
          ISOS[isoIdx].value,
          nextVal
        )
      );
    }
  };

  const handleMatchMeter = () => {
    if (mode === 'S') {
      setApertureIdx(
        findBestApertureIndex(
          scene.targetEV,
          SHUTTERS[shutterIdx].seconds,
          ISOS[isoIdx].value,
          0
        )
      );
      setExpComp(0);
    } else {
      setShutterIdx(
        findBestShutterIndex(
          scene.targetEV,
          APERTURES[apertureIdx].value,
          ISOS[isoIdx].value,
          0
        )
      );
      setExpComp(0);
    }
    setLastShotNote(null);
  };

  const handleResetScene = () => {
    setApertureIdx(scene.defaultApertureIdx);
    setShutterIdx(scene.defaultShutterIdx);
    setIsoIdx(scene.defaultIsoIdx);
    setExpComp(0);
    setLastShotNote(null);
  };

  const aperture = APERTURES[apertureIdx];
  const shutter = SHUTTERS[shutterIdx];
  const iso = ISOS[isoIdx];

  const evDelta = calculateExposureDelta(scene.targetEV, aperture.value, shutter.seconds, iso.value);
  const clampedMeter = Math.max(-2.5, Math.min(2.5, evDelta));

  // Visual simulation calculations
  // Brightness: gentle perceptual curve so ±3 EV is clearly readable, not solid black/white immediately
  const brightness = Math.max(0.14, Math.min(2.45, Math.pow(1.42, evDelta)));
  const contrast = evDelta > 1.2 ? 1 + (evDelta - 1.2) * 0.14 : evDelta < -1.5 ? 1.06 : 1.0;

  // Depth-of-field background blur (strongest on portrait/indoor_home, subtle on action/hall/kids, foreground blur on landscape/greenery)
  const dofStrength =
    scene.id === 'portrait'
      ? Math.max(0, (11 - aperture.value) * 0.95)
      : scene.id === 'indoor_home' || scene.id === 'hall'
      ? Math.max(0, (9 - aperture.value) * 0.55)
      : scene.id === 'action' || scene.id === 'kids_inside' || scene.id === 'kids_outside'
      ? Math.max(0, (9 - aperture.value) * 0.4)
      : scene.id === 'landscape' || scene.id === 'greenery'
      ? Math.max(0, (7 - aperture.value) * 0.9)
      : Math.max(0, (7 - aperture.value) * 0.4);

  // Motion blur (cyclist & playing kids move quickly; slow shutter adds ghost offsets)
  const isMovingScene =
    scene.id === 'action' || scene.id === 'kids_inside' || scene.id === 'kids_outside';
  const motionThreshold = scene.id === 'kids_inside' ? 1 / 125 : 1 / 250;
  const actionMotionLevel = isMovingScene
    ? shutter.seconds >= 1 / 4
      ? 1
      : shutter.seconds >= 1 / 15
      ? 0.85
      : shutter.seconds >= 1 / 60
      ? 0.62
      : shutter.seconds >= 1 / 125
      ? 0.42
      : shutter.seconds >= motionThreshold
      ? 0.2
      : 0
    : 0;

  // Handheld camera shake softening below 1/60s (slightly mitigated by Nikon VR kit lens to ~1/30s)
  const shakeBlurPx =
    shutter.seconds > 1 / 15
      ? 2.8
      : shutter.seconds > 1 / 30
      ? 1.4
      : shutter.seconds > 1 / 60
      ? 0.45
      : 0;

  // CCD sensor grain from ISO (D60 ISO 1600 / HI 1 noticeably grainy)
  const grainOpacity =
    iso.value === 100
      ? 0
      : iso.value === 200
      ? 0.06
      : iso.value === 400
      ? 0.14
      : iso.value === 800
      ? 0.25
      : iso.value === 1600
      ? 0.42
      : 0.62;

  const isLowShutterRisk = shutter.seconds > 1 / 60;
  const isOverexposed = evDelta > 0.75;
  const isUnderexposed = evDelta < -0.75;

  // Nikon D60 viewfinder exposure meter ticks: LEFT = +, CENTER = 0, RIGHT = -
  const meterTicks = [
    { val: 2, label: '+' },
    { val: 1.33, label: '' },
    { val: 0.67, label: '' },
    { val: 0, label: '0' },
    { val: -0.67, label: '' },
    { val: -1.33, label: '' },
    { val: -2, label: '−' },
  ];

  const isTickLit = (tickVal: number) => {
    if (tickVal === 0) return true;
    if (tickVal > 0 && clampedMeter >= tickVal - 0.32) return true;
    if (tickVal < 0 && clampedMeter <= tickVal + 0.32) return true;
    return false;
  };

  const challengeResult = activeChallenge
    ? activeChallenge.check({
        sceneId,
        mode,
        aperture: aperture.value,
        shutterSeconds: shutter.seconds,
        iso: iso.value,
        evDelta,
      })
    : null;

  const handleTakePhoto = () => {
    setShutterFlashing(true);
    setTimeout(() => setShutterFlashing(false), 160);

    if (challengeResult?.passed && activeChallenge) {
      onCompleteChallenge(activeChallenge.id);
    }

    const notes: string[] = [];
    if (isOverexposed) {
      notes.push(`Overexposed by +${evDelta.toFixed(1)} EV (try a faster shutter, higher f-number, or lower ISO).`);
    } else if (isUnderexposed) {
      notes.push(`Underexposed by ${evDelta.toFixed(1)} EV (try a slower shutter, lower f-number, or higher ISO).`);
    }
    if (isMovingScene && shutter.seconds > motionThreshold) {
      notes.push(
        scene.id === 'kids_inside'
          ? 'Kids playing indoors show blur—use 1/250s or faster (raise ISO to 800–1600).'
          : 'Moving subject shows motion blur—use 1/500s or faster to freeze action.'
      );
    }
    if (isLowShutterRisk && scene.id !== 'night' && scene.id !== 'hall') {
      notes.push(`Shutter (${shutter.label}) is slow for handholding; brace elbows or speed it up.`);
    }
    if (iso.value >= 1600) {
      notes.push(`ISO ${iso.d60Display} introduces visible CCD grain on the D60.`);
    }

    if (notes.length === 0) {
      setLastShotNote({
        headline: 'Balanced exposure captured',
        detail: `${aperture.label} · ${shutter.label} · ISO ${iso.d60Display} — clean, sharp frame with well-controlled light.`,
        status: 'good',
      });
    } else {
      setLastShotNote({
        headline: isOverexposed
          ? 'Too bright — check your meter'
          : isUnderexposed
          ? 'Too dark — check your meter'
          : 'Shot captured with a tradeoff',
        detail: notes[0],
        status: 'warn',
      });
    }
  };

  const apertureDisabled = mode === 'AUTO' || mode === 'P' || mode === 'S';
  const shutterDisabled = mode === 'AUTO' || mode === 'P' || mode === 'A';
  const isoDisabled = mode === 'AUTO';
  const expCompVisible = mode === 'P' || mode === 'S' || mode === 'A';

  return (
    <section id="simulator" className="scroll-mt-20">
      {/* Top toolbar: scene picker & mode dial controls */}
      <div className="flex flex-col gap-3 mb-5">
        <div className="flex items-center gap-1 p-1 bg-canvas-subtle rounded-lg overflow-x-auto max-w-full">
          {SCENES.map((s) => {
            const active = s.id === sceneId;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => onSceneChange(s.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-nikon ${
                  active
                    ? 'bg-surface text-ink shadow-sm'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {s.title}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-1 p-1 bg-ink rounded-lg overflow-x-auto">
            {MODES.map((m) => {
              const active = m.id === mode;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => handleModeSwitch(m.id)}
                  title={m.short}
                  className={`px-3.5 py-2 text-xs font-mono font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-nikon ${
                    active
                      ? 'bg-nikon text-ink'
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>
          <span className="text-xs text-ink-muted">
            Selected scene: <strong className="text-ink font-medium">{scene.title}</strong> ({scene.lightingNote})
          </span>
        </div>
      </div>

      {/* Active Challenge Goal Banner (if practicing a mission) */}
      {activeChallenge && challengeResult && (
        <div className="mb-5 px-4 py-3.5 rounded-lg border border-line bg-surface flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-ink-muted mb-0.5">
              <span>Practice Challenge {activeChallenge.number}</span>
              <span aria-hidden="true">·</span>
              <span className={challengeResult.passed ? 'text-emerald-700 font-medium' : 'text-nikon-ink font-medium'}>
                {challengeResult.passed ? 'Goal met — press Take Photo to save' : 'In progress'}
              </span>
            </div>
            <p className="text-sm font-medium text-ink">
              {activeChallenge.title}: <span className="font-normal text-ink-muted">{activeChallenge.goal}</span>
            </p>
            <p className="text-xs text-ink-muted mt-1">{challengeResult.feedback}</p>
          </div>
          <button
            type="button"
            onClick={onClearChallenge}
            className="text-xs font-medium text-ink-muted hover:text-ink underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-center"
          >
            Exit challenge
          </button>
        </div>
      )}

      {/* Two-zone interactive sandbox */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* LEFT ZONE: Interactive Viewfinder Stage (7/12 ~ 58–62%) */}
        <div className="lg:col-span-8 flex flex-col rounded-xl overflow-hidden bg-viewfinder border border-black/15">
          {/* Scene meta bar inside viewfinder frame */}
          <div className="flex items-center justify-between px-4 py-2.5 text-xs text-white/75 border-b border-white/10">
            <div className="flex items-center gap-2 truncate">
              <span className="font-medium text-white">{scene.title}</span>
              <span aria-hidden="true" className="text-white/35">·</span>
              <span>{scene.lightingNote}</span>
            </div>
            <div className="flex items-center gap-3 whitespace-nowrap shrink-0 font-mono text-[11px] tabular-nums">
              {isLowShutterRisk && (
                <span className="text-amber-300 flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Shake risk</span>
                </span>
              )}
              {iso.value >= 1600 && (
                <span className="text-amber-300">High noise</span>
              )}
              {!isLowShutterRisk && iso.value < 1600 && Math.abs(evDelta) <= 0.75 && (
                <span className="text-emerald-300">Balanced</span>
              )}
            </div>
          </div>

          {/* Photo Viewport */}
          <div className="relative aspect-[3/2] w-full overflow-hidden bg-black">
            {!imgError ? (
              <>
                {/* Layer 1: Base blurred background for realistic DOF */}
                <img
                  src={scene.image}
                  alt={scene.alt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="absolute inset-0 w-full h-full object-cover transition-[filter] duration-150 select-none"
                  style={{
                    filter: `brightness(${brightness.toFixed(3)}) contrast(${contrast.toFixed(2)}) blur(${(dofStrength + shakeBlurPx).toFixed(2)}px)`,
                    transform: dofStrength > 0.2 ? 'scale(1.03)' : 'scale(1)',
                  }}
                />

                {/* Layer 2: Masked sharp subject layer for DOF effect */}
                {dofStrength > 0.15 && scene.id !== 'landscape' && scene.id !== 'greenery' && (
                  <img
                    src={scene.image}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover transition-[filter] duration-150 pointer-events-none select-none"
                    style={{
                      filter: `brightness(${brightness.toFixed(3)}) contrast(${contrast.toFixed(2)}) blur(${shakeBlurPx.toFixed(2)}px)`,
                      maskImage: `radial-gradient(ellipse ${scene.subjectFocusZone.rx}% ${scene.subjectFocusZone.ry}% at ${scene.subjectFocusZone.x}% ${scene.subjectFocusZone.y}%, black 52%, transparent 94%)`,
                      WebkitMaskImage: `radial-gradient(ellipse ${scene.subjectFocusZone.rx}% ${scene.subjectFocusZone.ry}% at ${scene.subjectFocusZone.x}% ${scene.subjectFocusZone.y}%, black 52%, transparent 94%)`,
                    }}
                  />
                )}

                {/* Layer 2b: Landscape / greenery foreground blur simulation when aperture is wide open */}
                {dofStrength > 0.15 && (scene.id === 'landscape' || scene.id === 'greenery') && (
                  <img
                    src={scene.image}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover transition-[filter] duration-150 pointer-events-none select-none"
                    style={{
                      filter: `brightness(${brightness.toFixed(3)}) contrast(${contrast.toFixed(2)}) blur(${shakeBlurPx.toFixed(2)}px)`,
                      maskImage: 'linear-gradient(to bottom, transparent 0%, black 22%, black 58%, transparent 90%)',
                      WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 22%, black 58%, transparent 90%)',
                    }}
                  />
                )}

                {/* Layer 3: Directional horizontal motion blur ghosting on moving cyclist */}
                {actionMotionLevel > 0 && (
                  <>
                    <img
                      src={scene.image}
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
                      style={{
                        opacity: actionMotionLevel * 0.36,
                        transform: `translateX(${actionMotionLevel * -22}px)`,
                        filter: `brightness(${brightness.toFixed(3)}) blur(${(actionMotionLevel * 3).toFixed(1)}px)`,
                      }}
                    />
                    <img
                      src={scene.image}
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
                      style={{
                        opacity: actionMotionLevel * 0.28,
                        transform: `translateX(${actionMotionLevel * 18}px)`,
                        filter: `brightness(${brightness.toFixed(3)}) blur(${(actionMotionLevel * 2.5).toFixed(1)}px)`,
                      }}
                    />
                  </>
                )}

                {/* Layer 4: Subtle ISO CCD grain overlay */}
                {grainOpacity > 0 && (
                  <div
                    className="ccd-grain absolute inset-0 transition-opacity duration-150"
                    style={{ opacity: grainOpacity }}
                  />
                )}
              </>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-neutral-900 text-white/70 gap-2 p-6 text-center">
                <Camera className="w-8 h-8 opacity-60" aria-hidden="true" />
                <p className="text-sm font-medium">{scene.title}</p>
                <p className="text-xs text-white/50">{scene.lightingNote}</p>
              </div>
            )}

            {/* Authentic Nikon D60 3 Focus Points overlay */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
              <div className="w-[46%] flex items-center justify-between">
                <div className="w-5 h-3.5 border border-white/35 rounded-[1px]" />
                <div className="w-6 h-4 border border-nikon/85 rounded-[1px] shadow-[0_0_0_1px_rgba(0,0,0,0.45)]" />
                <div className="w-5 h-3.5 border border-white/35 rounded-[1px]" />
              </div>
            </div>

            {/* Shutter curtain blink animation */}
            {shutterFlashing && (
              <div className="absolute inset-0 bg-black/90 pointer-events-none z-20 transition-opacity duration-150" />
            )}
          </div>

          {/* Authentic Nikon D60 Bottom Optical Viewfinder Data Bar */}
          <div className="bg-[#08090a] px-4 py-3 border-t border-white/10 font-mono tabular-nums text-xs sm:text-sm text-emerald-400 flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
            <div className="flex items-center gap-4">
              <span
                className="inline-flex items-center gap-1.5 text-emerald-400"
                title="Focus confirmed indicator"
              >
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
                <span className="text-white/55 text-[11px] font-sans">Focus</span>
              </span>
              <span className="text-white font-semibold">{shutter.label}</span>
              <span className="text-white font-semibold">F{aperture.value.toFixed(aperture.value % 1 === 0 ? 0 : 1)}</span>
            </div>

            {/* Classic Nikon Exposure Meter (+ on LEFT, 0 CENTER, - on RIGHT) */}
            <div className="flex items-center gap-1.5" aria-label={`Exposure meter: ${evDelta >= 0 ? '+' : ''}${evDelta.toFixed(1)} stops`}>
              <span className="text-[11px] text-white/60 mr-0.5">+</span>
              <div className="flex items-end gap-[3px] h-4">
                {meterTicks.map((t) => {
                  const lit = isTickLit(t.val);
                  const isCenter = t.val === 0;
                  const isWarning = lit && Math.abs(t.val) >= 1.33;
                  return (
                    <span
                      key={t.val}
                      className={`w-[3px] rounded-xs transition-colors ${
                        isCenter ? 'h-4' : Math.abs(t.val) === 2 ? 'h-3.5' : 'h-2.5'
                      } ${
                        lit
                          ? isWarning
                            ? 'bg-amber-400'
                            : 'bg-emerald-400'
                          : 'bg-white/20'
                      }`}
                    />
                  );
                })}
              </div>
              <span className="text-[11px] text-white/60 ml-0.5">−</span>
              <span className="ml-2 text-[11px] text-white/75 min-w-[50px] text-right">
                {evDelta > 0.05 ? `+${evDelta.toFixed(1)}` : evDelta < -0.05 ? evDelta.toFixed(1) : '0.0'} EV
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-white/90">ISO {iso.d60Display}</span>
              <span className="text-nikon font-semibold">{mode}</span>
            </div>
          </div>

          {/* Real-time shot feedback or scene tip */}
          <div className="px-4 py-3 bg-[#16181c] border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            {lastShotNote ? (
              <div className="flex items-start gap-2 text-white/90">
                {lastShotNote.status === 'good' ? (
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <div>
                  <span className="font-semibold text-white">{lastShotNote.headline}: </span>
                  <span className="text-white/75">{lastShotNote.detail}</span>
                </div>
              </div>
            ) : (
              <p className="text-white/75">
                <span className="text-white font-medium">Scene tip:</span> {scene.tip}
              </p>
            )}
            <span className="text-white/45 whitespace-nowrap shrink-0 text-[11px]">
              Meter reads + left, − right (Nikon default)
            </span>
          </div>
        </div>

        {/* RIGHT ZONE: Nikon D60 Control Deck (4/12) */}
        <div className="lg:col-span-4 rounded-xl border border-line bg-surface p-5 flex flex-col justify-between gap-5">
          <div className="space-y-5">
            {/* Mode explanation strip */}
            <div className="pb-4 border-b border-line">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-base font-semibold text-ink">
                  {mode === 'AUTO' && 'Auto Mode'}
                  {mode === 'P' && 'Programmed Auto (P)'}
                  {mode === 'S' && 'Shutter Priority (S)'}
                  {mode === 'A' && 'Aperture Priority (A)'}
                  {mode === 'M' && 'Manual Mode (M)'}
                </h3>
                <button
                  type="button"
                  onClick={handleResetScene}
                  className="inline-flex items-center gap-1 text-xs text-ink-muted hover:text-ink transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </div>
              <p className="text-xs text-ink-muted mt-1.5 leading-relaxed">
                {mode === 'M' &&
                  'On your real D60: spin the rear wheel for Shutter Speed. Hold the top ± button + spin the wheel for Aperture.'}
                {mode === 'A' &&
                  'You pick Aperture (background blur or sharpness). The D60 automatically sets Shutter Speed to hit 0 EV.'}
                {mode === 'S' &&
                  'You pick Shutter Speed (freeze or blur motion). The D60 automatically picks Aperture.'}
                {mode === 'P' &&
                  'The D60 chooses both Shutter & Aperture automatically, while you still control ISO and Exposure Comp.'}
                {mode === 'AUTO' &&
                  'Everything is locked automatic—switch to A, S, or M above to take control.'}
              </p>
            </div>

            {/* Aperture Slider */}
            <div className="space-y-2">
              <div className="flex items-baseline justify-between gap-2">
                <label htmlFor="aperture-slider" className="text-sm font-medium text-ink flex items-center gap-1.5">
                  <Aperture className="w-4 h-4 text-ink-muted" aria-hidden="true" />
                  <span>Aperture</span>
                  {apertureDisabled && (
                    <span className="text-[11px] font-normal text-ink-muted">(Auto)</span>
                  )}
                </label>
                <span className="font-mono text-sm font-semibold tabular-nums text-ink">
                  {aperture.label}
                </span>
              </div>
              <input
                id="aperture-slider"
                type="range"
                min={0}
                max={APERTURES.length - 1}
                step={1}
                value={apertureIdx}
                disabled={apertureDisabled}
                onChange={(e) => handleApertureChange(Number(e.target.value))}
                className="camera-slider w-full"
              />
              <div className="flex items-center justify-between text-[11px] text-ink-muted">
                <span>Blurred bg (f/3.5)</span>
                <span>Sharp all (f/22)</span>
              </div>
              <p className="text-xs text-ink-muted leading-snug">{aperture.note}</p>
            </div>

            {/* Shutter Speed Slider */}
            <div className="space-y-2 pt-3 border-t border-line/70">
              <div className="flex items-baseline justify-between gap-2">
                <label htmlFor="shutter-slider" className="text-sm font-medium text-ink">
                  Shutter Speed{' '}
                  {shutterDisabled && (
                    <span className="text-[11px] font-normal text-ink-muted">(Auto)</span>
                  )}
                </label>
                <span className="font-mono text-sm font-semibold tabular-nums text-ink">
                  {shutter.label}
                </span>
              </div>
              <input
                id="shutter-slider"
                type="range"
                min={0}
                max={SHUTTERS.length - 1}
                step={1}
                value={shutterIdx}
                disabled={shutterDisabled}
                onChange={(e) => handleShutterChange(Number(e.target.value))}
                className="camera-slider w-full"
              />
              <div className="flex items-center justify-between text-[11px] text-ink-muted">
                <span>Motion blur (4")</span>
                <span>Freeze (1/4000)</span>
              </div>
              <p className="text-xs text-ink-muted leading-snug">{shutter.note}</p>
            </div>

            {/* ISO Slider */}
            <div className="space-y-2 pt-3 border-t border-line/70">
              <div className="flex items-baseline justify-between gap-2">
                <label htmlFor="iso-slider" className="text-sm font-medium text-ink">
                  ISO Sensitivity{' '}
                  {isoDisabled && (
                    <span className="text-[11px] font-normal text-ink-muted">(Auto)</span>
                  )}
                </label>
                <span className="font-mono text-sm font-semibold tabular-nums text-ink">
                  ISO {iso.d60Display}
                </span>
              </div>
              <input
                id="iso-slider"
                type="range"
                min={0}
                max={ISOS.length - 1}
                step={1}
                value={isoIdx}
                disabled={isoDisabled}
                onChange={(e) => handleIsoChange(Number(e.target.value))}
                className="camera-slider w-full"
              />
              <div className="flex items-center justify-between text-[11px] text-ink-muted">
                <span>Clean (100)</span>
                <span>Grainy (HI 1)</span>
              </div>
              <p className="text-xs text-ink-muted leading-snug">{iso.note}</p>
            </div>

            {/* Exposure Compensation (only in P, S, A modes) */}
            {expCompVisible && (
              <div className="space-y-2 pt-3 border-t border-line/70">
                <div className="flex items-baseline justify-between gap-2">
                  <label htmlFor="exp-comp-slider" className="text-sm font-medium text-ink">
                    Exposure Comp (± button)
                  </label>
                  <span className="font-mono text-sm font-semibold tabular-nums text-ink">
                    {expComp > 0 ? `+${expComp.toFixed(1)}` : expComp.toFixed(1)} EV
                  </span>
                </div>
                <input
                  id="exp-comp-slider"
                  type="range"
                  min={-2}
                  max={2}
                  step={0.5}
                  value={expComp}
                  onChange={(e) => handleExpCompChange(Number(e.target.value))}
                  className="camera-slider w-full"
                />
                <p className="text-xs text-ink-muted">
                  Nudge brighter (+) or darker (−) when the camera’s guess isn’t quite right.
                </p>
              </div>
            )}
          </div>

          {/* Primary Actions */}
          <div className="pt-4 border-t border-line flex flex-col gap-2.5">
            <button
              type="button"
              onClick={handleTakePhoto}
              className="w-full py-2.5 px-4 rounded-lg bg-ink text-white text-sm font-medium hover:bg-neutral-800 active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-nikon"
            >
              <Camera className="w-4 h-4" aria-hidden="true" />
              <span>Take Photo</span>
            </button>

            {mode === 'M' && Math.abs(evDelta) > 0.35 && (
              <button
                type="button"
                onClick={handleMatchMeter}
                className="w-full py-2 px-4 rounded-lg border border-line bg-canvas text-ink text-xs font-medium hover:bg-canvas-subtle transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-nikon-ink" aria-hidden="true" />
                <span>Auto-center meter to 0 EV</span>
              </button>
            )}

            {completedChallenges.length > 0 && (
              <p className="text-[11px] text-center text-ink-muted pt-0.5 tabular-nums">
                {completedChallenges.length} of {PRACTICE_CHALLENGES.length} practice challenges completed
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
