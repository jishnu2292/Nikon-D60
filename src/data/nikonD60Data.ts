import scenePortraitImg from '../assets/images/scene_portrait_park_1798785486481.jpg';
import sceneActionImg from '../assets/images/scene_action_cyclist_1798785488151.jpg';
import sceneLandscapeImg from '../assets/images/scene_landscape_lake_1798785487157.jpg';
import sceneNightImg from '../assets/images/scene_night_cafe_1798785488049.jpg';
import occasionHallImg from '../assets/images/occasion_hall_tubelights_1798786658048.jpg';
import occasionGreeneryImg from '../assets/images/occasion_outside_greenery_1798786658409.jpg';
import occasionIndoorHomeImg from '../assets/images/occasion_indoor_home_1798786658980.jpg';
import occasionKidsInsideImg from '../assets/images/occasion_kids_inside_1798786659612.jpg';
import occasionKidsOutsideImg from '../assets/images/occasion_kids_outside_1798786659248.jpg';

export type ShootingMode = 'AUTO' | 'P' | 'S' | 'A' | 'M';

export interface ScenePreset {
  id:
    | 'portrait'
    | 'action'
    | 'landscape'
    | 'night'
    | 'hall'
    | 'greenery'
    | 'indoor_home'
    | 'kids_inside'
    | 'kids_outside';
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  targetEV: number; // Scene brightness EV at ISO 100
  idealMode: ShootingMode;
  defaultApertureIdx: number;
  defaultShutterIdx: number;
  defaultIsoIdx: number;
  lightingNote: string;
  tip: string;
  subjectFocusZone: { x: number; y: number; rx: number; ry: number }; // % mask for DOF preview
}

export interface ApertureOption {
  value: number;
  label: string;
  note: string;
}

export interface ShutterOption {
  seconds: number;
  label: string;
  note: string;
}

export interface IsoOption {
  value: number;
  label: string;
  d60Display: string;
  note: string;
}

// Nikon D60 + AF-S DX 18-55mm f/3.5-5.6G VR Kit Lens apertures (1/3 stops)
export const APERTURES: ApertureOption[] = [
  { value: 3.5, label: 'f/3.5', note: 'Widest (18mm). Most light & softest background.' },
  { value: 4.0, label: 'f/4.0', note: 'Bright & flattering for portraits.' },
  { value: 4.5, label: 'f/4.5', note: 'Good background separation outdoors.' },
  { value: 5.0, label: 'f/5.0', note: 'Moderate depth of field.' },
  { value: 5.6, label: 'f/5.6', note: 'Widest at 55mm. Balanced everyday sharpness.' },
  { value: 6.3, label: 'f/6.3', note: 'Slight extra sharpness across faces.' },
  { value: 7.1, label: 'f/7.1', note: 'Crisp group shots and street scenes.' },
  { value: 8.0, label: 'f/8.0', note: 'Sweet spot for sharpest lens detail.' },
  { value: 9.0, label: 'f/9.0', note: 'Wide depth of field for travel shots.' },
  { value: 10.0, label: 'f/10', note: 'Strong front-to-back focus.' },
  { value: 11.0, label: 'f/11', note: 'Ideal for sharp mountain landscapes.' },
  { value: 13.0, label: 'f/13', note: 'Deep focus, cuts light nicely in sun.' },
  { value: 16.0, label: 'f/16', note: 'Very deep focus; bright midday sun.' },
  { value: 22.0, label: 'f/22', note: 'Smallest opening. Slight softness from diffraction.' },
];

// Standard Nikon D60 shutter speeds (subset of key stops for easy learning)
export const SHUTTERS: ShutterOption[] = [
  { seconds: 4, label: '4"', note: 'Very slow. Tripod essential; blurs everything moving.' },
  { seconds: 2, label: '2"', note: 'Slow. Tripod needed for night light trails.' },
  { seconds: 1, label: '1"', note: 'Slow. Tripod required to avoid shake.' },
  { seconds: 1 / 2, label: '1/2', note: 'Too slow to handhold without blur.' },
  { seconds: 1 / 4, label: '1/4', note: 'Motion blur on walking people & camera shake.' },
  { seconds: 1 / 8, label: '1/8', note: 'Strong risk of handheld blur.' },
  { seconds: 1 / 15, label: '1/15', note: 'Only steady subjects with VR on and braced elbows.' },
  { seconds: 1 / 30, label: '1/30', note: 'Borderline handheld. Careful with moving people.' },
  { seconds: 1 / 60, label: '1/60', note: 'Safe minimum handheld speed for still scenes.' },
  { seconds: 1 / 125, label: '1/125', note: 'Crisp for portraits and calm walking.' },
  { seconds: 1 / 250, label: '1/250', note: 'Good for casual movement & street life.' },
  { seconds: 1 / 500, label: '1/500', note: 'Freezes cyclists, kids, and pets cleanly.' },
  { seconds: 1 / 1000, label: '1/1000', note: 'Freezes fast sports and splashes.' },
  { seconds: 1 / 2000, label: '1/2000', note: 'Ultra-fast freeze in bright daylight.' },
  { seconds: 1 / 4000, label: '1/4000', note: 'Fastest Nikon D60 shutter speed.' },
];

// Exact Nikon D60 ISO sensitivity stops
export const ISOS: IsoOption[] = [
  { value: 100, label: '100', d60Display: '100', note: 'Cleanest image quality. Default for daylight.' },
  { value: 200, label: '200', d60Display: '200', note: 'Very clean. Great for shade or overcast days.' },
  { value: 400, label: '400', d60Display: '400', note: 'Minimal grain. Useful indoors near windows.' },
  { value: 800, label: '800', d60Display: '800', note: 'Visible fine grain, still good for evening.' },
  { value: 1600, label: '1600', d60Display: '1600', note: 'Noticeable grain on D60 CCD. Emergency low light.' },
  { value: 3200, label: '3200', d60Display: 'HI 1', note: 'Heavy grain & color noise. Last resort only.' },
];

export const SCENES: ScenePreset[] = [
  {
    id: 'portrait',
    title: 'Park Portrait',
    subtitle: 'Afternoon shade',
    image: scenePortraitImg,
    alt: 'Young woman smiling in a sunlit botanical park holding a camera',
    targetEV: 11.5,
    idealMode: 'A',
    defaultApertureIdx: 1, // f/4.0
    defaultShutterIdx: 10, // 1/250
    defaultIsoIdx: 0, // ISO 100
    lightingNote: 'Soft open shade (EV 11.5)',
    tip: 'Use f/3.5–f/4.5 to gently blur the trees while keeping eyes sharp at 1/125s or faster.',
    subjectFocusZone: { x: 51, y: 50, rx: 22, ry: 44 },
  },
  {
    id: 'action',
    title: 'Bridge Cyclist',
    subtitle: 'Moving subject',
    image: sceneActionImg,
    alt: 'Commuter cyclist riding horizontally across a sunlit city bridge',
    targetEV: 13.5,
    idealMode: 'S',
    defaultApertureIdx: 4, // f/5.6
    defaultShutterIdx: 11, // 1/500
    defaultIsoIdx: 0, // ISO 100
    lightingNote: 'Bright daylight (EV 13.5)',
    tip: 'Choose 1/500s or faster to freeze the spinning wheels and moving cyclist.',
    subjectFocusZone: { x: 50, y: 55, rx: 24, ry: 34 },
  },
  {
    id: 'landscape',
    title: 'Alpine Lake',
    subtitle: 'Golden hour',
    image: sceneLandscapeImg,
    alt: 'Calm mountain lake reflecting peaks with foreground granite rocks',
    targetEV: 12.5,
    idealMode: 'A',
    defaultApertureIdx: 7, // f/8.0
    defaultShutterIdx: 9, // 1/125
    defaultIsoIdx: 0, // ISO 100
    lightingNote: 'Golden hour light (EV 12.5)',
    tip: 'Dial to f/8–f/11 and ISO 100 so both the close boulders and distant peaks stay tack sharp.',
    subjectFocusZone: { x: 50, y: 50, rx: 100, ry: 100 },
  },
  {
    id: 'night',
    title: 'Evening Cafe',
    subtitle: 'Blue hour low light',
    image: sceneNightImg,
    alt: 'Warmly lit corner European cafe on wet cobblestones at twilight',
    targetEV: 5.5,
    idealMode: 'M',
    defaultApertureIdx: 0, // f/3.5
    defaultShutterIdx: 7, // 1/30
    defaultIsoIdx: 3, // ISO 800
    lightingNote: 'Low twilight (EV 5.5)',
    tip: 'Open to f/3.5 first, raise ISO to 800 (try avoiding HI 1), and keep shutter at 1/30s–1/60s.',
    subjectFocusZone: { x: 64, y: 56, rx: 35, ry: 36 },
  },
  {
    id: 'hall',
    title: 'Tubelight Hall',
    subtitle: 'Poor fluorescent light',
    image: occasionHallImg,
    alt: 'Gathering inside a dimly lit large hall with overhead fluorescent tubelights',
    targetEV: 6.5,
    idealMode: 'A',
    defaultApertureIdx: 0, // f/3.5
    defaultShutterIdx: 8, // 1/60
    defaultIsoIdx: 3, // ISO 800
    lightingNote: 'Dim fluorescent hall (EV 6.5)',
    tip: 'Open to f/3.5, set ISO 800–1600, keep Fluorescent WB on, and avoid pop-up flash for wide room shots.',
    subjectFocusZone: { x: 46, y: 56, rx: 32, ry: 34 },
  },
  {
    id: 'greenery',
    title: 'Lush Greenery',
    subtitle: 'Bright outdoor park',
    image: occasionGreeneryImg,
    alt: 'Sunlit tropical green garden path surrounded by dense leafy foliage',
    targetEV: 12.5,
    idealMode: 'A',
    defaultApertureIdx: 7, // f/8.0
    defaultShutterIdx: 9, // 1/125
    defaultIsoIdx: 0, // ISO 100
    lightingNote: 'Dappled daylight (EV 12.5)',
    tip: 'Use A mode at f/8 for sharp trees everywhere, ISO 100, and Active D-Lighting ON for shadow detail.',
    subjectFocusZone: { x: 50, y: 50, rx: 100, ry: 100 },
  },
  {
    id: 'indoor_home',
    title: 'Indoor Home',
    subtitle: 'Window & room lamp',
    image: occasionIndoorHomeImg,
    alt: 'Person reading on a sofa in a cozy living room beside a sunlit window and warm lamp',
    targetEV: 8.5,
    idealMode: 'A',
    defaultApertureIdx: 0, // f/3.5
    defaultShutterIdx: 9, // 1/125
    defaultIsoIdx: 2, // ISO 400
    lightingNote: 'Mixed window & lamp (EV 8.5)',
    tip: 'Face your subject toward the window, use f/3.5–f/4, ISO 400–800, and keep the pop-up flash closed.',
    subjectFocusZone: { x: 42, y: 48, rx: 28, ry: 38 },
  },
  {
    id: 'kids_inside',
    title: 'Kids Indoors',
    subtitle: 'Fast motion, low light',
    image: occasionKidsInsideImg,
    alt: 'Two young children jumping and running with a ball inside a living room',
    targetEV: 8.5,
    idealMode: 'S',
    defaultApertureIdx: 0, // f/3.5
    defaultShutterIdx: 10, // 1/250
    defaultIsoIdx: 3, // ISO 800
    lightingNote: 'Moderate indoor light (EV 8.5)',
    tip: 'Prioritize shutter speed (1/250s minimum) with AF-C and ISO 800–1600. Sharp grainy shots beat blurry ones.',
    subjectFocusZone: { x: 54, y: 54, rx: 38, ry: 38 },
  },
  {
    id: 'kids_outside',
    title: 'Kids Outdoors',
    subtitle: 'Running in sunlight',
    image: occasionKidsOutsideImg,
    alt: 'Two children running and playing soccer on a bright green backyard lawn',
    targetEV: 13.5,
    idealMode: 'S',
    defaultApertureIdx: 4, // f/5.6
    defaultShutterIdx: 11, // 1/500
    defaultIsoIdx: 0, // ISO 100
    lightingNote: 'Bright outdoor daylight (EV 13.5)',
    tip: 'Use S mode at 1/500s–1/1000s, ISO 100–200, AF-C tracking, and hold the shutter for burst shots.',
    subjectFocusZone: { x: 52, y: 54, rx: 36, ry: 36 },
  },
];

// Physical EV calculation: positive = overexposed (+), negative = underexposed (-)
export function calculateExposureDelta(
  sceneEV: number,
  aperture: number,
  shutterSeconds: number,
  iso: number
): number {
  const cameraEV100 = Math.log2((aperture * aperture) / shutterSeconds);
  const effectiveEV = cameraEV100 - Math.log2(iso / 100);
  // If effectiveEV is LOWER than sceneEV, camera lets in MORE light -> positive (overexposed)
  return sceneEV - effectiveEV;
}

export function findBestShutterIndex(
  sceneEV: number,
  aperture: number,
  iso: number,
  expComp = 0
): number {
  let bestIdx = 0;
  let bestDiff = Infinity;
  for (let i = 0; i < SHUTTERS.length; i++) {
    const delta = calculateExposureDelta(sceneEV, aperture, SHUTTERS[i].seconds, iso) - expComp;
    if (Math.abs(delta) < bestDiff) {
      bestDiff = Math.abs(delta);
      bestIdx = i;
    }
  }
  return bestIdx;
}

export function findBestApertureIndex(
  sceneEV: number,
  shutterSeconds: number,
  iso: number,
  expComp = 0
): number {
  let bestIdx = 0;
  let bestDiff = Infinity;
  for (let i = 0; i < APERTURES.length; i++) {
    const delta = calculateExposureDelta(sceneEV, APERTURES[i].value, shutterSeconds, iso) - expComp;
    if (Math.abs(delta) < bestDiff) {
      bestDiff = Math.abs(delta);
      bestIdx = i;
    }
  }
  return bestIdx;
}

export interface ModeDialEntry {
  id: string;
  symbol: string;
  label: string;
  group: 'Manual & Semi-Auto' | 'Auto' | 'Scene Modes';
  angleDeg: number; // Position around top mode dial
  youControl: string;
  cameraControls: string;
  flashBehavior: string;
  bestFor: string;
  summary: string;
  d60Tip: string;
  simulatorMode?: ShootingMode;
  simulatorScene?: ScenePreset['id'];
}

// Accurate Nikon D60 Mode Dial order (clockwise around the dial)
export const MODE_DIAL_ENTRIES: ModeDialEntry[] = [
  {
    id: 'M',
    symbol: 'M',
    label: 'Manual',
    group: 'Manual & Semi-Auto',
    angleDeg: -60,
    youControl: 'Shutter speed, Aperture, ISO, Flash',
    cameraControls: 'Only meters light (guides you with the + / 0 / - bar)',
    flashBehavior: 'Manual pop-up only (won’t surprise-fire)',
    bestFor: 'Full creative control, night scenes, consistent series, tricky lighting',
    summary: 'You decide brightness and look directly. Use the viewfinder meter to center the marker under 0 before shooting.',
    d60Tip: 'Spin the rear Command Dial for Shutter Speed. Hold the top ± button while spinning the dial to change Aperture.',
    simulatorMode: 'M',
    simulatorScene: 'night',
  },
  {
    id: 'A',
    symbol: 'A',
    label: 'Aperture Priority',
    group: 'Manual & Semi-Auto',
    angleDeg: -30,
    youControl: 'Aperture (f-stop), ISO, Exposure Comp (±)',
    cameraControls: 'Shutter speed automatically',
    flashBehavior: 'Manual pop-up only',
    bestFor: 'Portraits (low f-number), landscapes (f/8–f/11), 80% of everyday shooting',
    summary: 'The best bridge from Auto to Manual. You choose background blur or sharpness, and the D60 nails the brightness.',
    d60Tip: 'Spin the rear wheel to change f-stop directly (no need to hold ±). Watch shutter speed stays above 1/60s.',
    simulatorMode: 'A',
    simulatorScene: 'portrait',
  },
  {
    id: 'S',
    symbol: 'S',
    label: 'Shutter Priority',
    group: 'Manual & Semi-Auto',
    angleDeg: 0,
    youControl: 'Shutter speed, ISO, Exposure Comp (±)',
    cameraControls: 'Aperture automatically',
    flashBehavior: 'Manual pop-up only',
    bestFor: 'Freezing cyclists/sports (1/500s+) or intentionally blurring motion (1/15s)',
    summary: 'Lock in how motion looks. Pick a fast speed to freeze action or a slow one to show movement.',
    d60Tip: 'If the aperture number blinks in the viewfinder, the lens hit its f/3.5 or f/22 limit—adjust ISO to compensate.',
    simulatorMode: 'S',
    simulatorScene: 'action',
  },
  {
    id: 'P',
    symbol: 'P',
    label: 'Programmed Auto',
    group: 'Manual & Semi-Auto',
    angleDeg: 30,
    youControl: 'ISO, White Balance, Focus Mode, Exposure Comp (±)',
    cameraControls: 'Both shutter & aperture (with Flexible Program shift)',
    flashBehavior: 'Manual pop-up only',
    bestFor: 'Quick walk-around shooting when you want real JPEG/RAW control without Auto flash',
    summary: 'Like a smarter Auto mode. The camera picks a safe shutter/aperture pair, and you keep control over color and ISO.',
    d60Tip: 'Spin the Command Dial to “shift” between pairs (e.g. f/4 @ 1/250 vs f/8 @ 1/60) with the exact same brightness.',
    simulatorMode: 'P',
    simulatorScene: 'landscape',
  },
  {
    id: 'AUTO',
    symbol: 'AUTO',
    label: 'Auto',
    group: 'Auto',
    angleDeg: 60,
    youControl: 'Zoom and shutter press',
    cameraControls: 'Exposure, ISO, White Balance, Focus, Flash',
    flashBehavior: 'Pops up automatically in dim light',
    bestFor: 'Handing your camera to someone else for a quick snapshot',
    summary: 'Fully automatic point-and-shoot mode. Reliable in daylight, but locks out RAW, White Balance, and creative blur.',
    d60Tip: 'Notice how often the flash pops up indoors? Switching to P or A stops automatic flash instantly.',
    simulatorMode: 'AUTO',
    simulatorScene: 'portrait',
  },
  {
    id: 'FLASH_OFF',
    symbol: 'NO FLASH',
    label: 'Flash Off',
    group: 'Auto',
    angleDeg: 90,
    youControl: 'Zoom and framing',
    cameraControls: 'Exposure, high ISO, slow shutter as needed',
    flashBehavior: 'Always disabled',
    bestFor: 'Museums, churches, concerts, and natural indoor mood',
    summary: 'Identical to Auto, except it keeps the pop-up flash locked down and raises ISO instead.',
    d60Tip: 'Hold the camera extra steady—because there is no flash, the D60 often chooses slow shutter speeds like 1/15s.',
  },
  {
    id: 'PORTRAIT',
    symbol: 'PORTRAIT',
    label: 'Portrait',
    group: 'Scene Modes',
    angleDeg: 120,
    youControl: 'Framing & flash choice',
    cameraControls: 'Widest aperture possible & softer skin tones',
    flashBehavior: 'Auto fill flash when dark',
    bestFor: 'Headshots and single-person photos with blurred backgrounds',
    summary: 'Biases the camera toward a low f-number for soft backgrounds and warmer, flatter skin rendering.',
    d60Tip: 'Once comfortable, use A mode at f/3.5–f/4.5 instead for more predictable results.',
    simulatorMode: 'A',
    simulatorScene: 'portrait',
  },
  {
    id: 'LANDSCAPE',
    symbol: 'LAND',
    label: 'Landscape',
    group: 'Scene Modes',
    angleDeg: 150,
    youControl: 'Framing',
    cameraControls: 'Smaller aperture (f/8+) & punchier greens/blues',
    flashBehavior: 'Disabled',
    bestFor: 'Bright daylight scenery, mountains, and cityscapes',
    summary: 'Uses a smaller aperture to keep both near and far elements sharp, while boosting color saturation.',
    d60Tip: 'For cleaner shadows and custom sharpness, replicate this in A mode at f/8–f/11 and ISO 100.',
    simulatorMode: 'A',
    simulatorScene: 'landscape',
  },
  {
    id: 'CHILD',
    symbol: 'CHILD',
    label: 'Child',
    group: 'Scene Modes',
    angleDeg: 180,
    youControl: 'Framing',
    cameraControls: 'Vivid clothes colors with gentle skin tones',
    flashBehavior: 'Auto in dim light',
    bestFor: 'Toddlers playing in bright parks',
    summary: 'Similar to Portrait, but nudges color saturation slightly higher for bright clothing and playgrounds.',
    d60Tip: 'Indoors, children move fast—try S mode at 1/250s and ISO 800 to stop motion blur.',
  },
  {
    id: 'SPORTS',
    symbol: 'SPORTS',
    label: 'Sports',
    group: 'Scene Modes',
    angleDeg: 210,
    youControl: 'Continuous burst by holding shutter',
    cameraControls: 'Fast shutter speed & continuous focus (AF-C)',
    flashBehavior: 'Disabled',
    bestFor: 'Outdoor running, cycling, and pets',
    summary: 'Prioritizes fast shutter speed to freeze action and tracks moving subjects while you half-press.',
    d60Tip: 'The D60 shoots up to 3 frames per second. Hold the shutter button halfway while tracking.',
    simulatorMode: 'S',
    simulatorScene: 'action',
  },
  {
    id: 'CLOSE_UP',
    symbol: 'MACRO',
    label: 'Close up',
    group: 'Scene Modes',
    angleDeg: 240,
    youControl: 'Distance (stay ~28cm+ from subject on kit lens)',
    cameraControls: 'Balances background blur with close detail',
    flashBehavior: 'Auto when dim',
    bestFor: 'Flowers, food plates, jewelry, and small objects',
    summary: 'Adjusts vividness and uses the center focus point for tiny nearby subjects.',
    d60Tip: 'On the 18–55mm VR kit lens, zoom to 55mm and step back about 1 foot (28 cm) for the sharpest close-ups.',
  },
  {
    id: 'NIGHT_PORTRAIT',
    symbol: 'NIGHT',
    label: 'Night portrait',
    group: 'Scene Modes',
    angleDeg: 270,
    youControl: 'Ask subject to stay still for a beat',
    cameraControls: 'Slow shutter + pop-up flash (slow sync)',
    flashBehavior: 'Slow-sync flash fires automatically',
    bestFor: 'People standing in front of city lights at dusk',
    summary: 'Fires the flash to light your friend while leaving the shutter open slightly longer so background lights still glow.',
    d60Tip: 'Because the shutter stays open, brace your elbows or use a tripod so the city lights don’t streak.',
    simulatorMode: 'M',
    simulatorScene: 'night',
  },
];

export interface HardwareHotspot {
  id: string;
  view: 'top' | 'rear';
  number: number;
  name: string;
  location: string;
  x: number; // SVG %
  y: number; // SVG %
  inManualMode: string;
  generalUse: string;
}

export const HARDWARE_HOTSPOTS: HardwareHotspot[] = [
  {
    id: 'shutter',
    view: 'top',
    number: 1,
    name: 'Shutter Release Button',
    location: 'Top right grip',
    x: 78,
    y: 72,
    inManualMode: 'Half-press wakes the light meter inside the viewfinder so you can see the + / 0 / − bar and locks focus.',
    generalUse: 'Half-press to focus & meter; full-press smoothly (squeeze, don’t stab) to capture the photo.',
  },
  {
    id: 'power',
    view: 'top',
    number: 2,
    name: 'Power Switch',
    location: 'Ring around shutter',
    x: 78,
    y: 59,
    inManualMode: 'Flip ON before twisting the Mode Dial to M.',
    generalUse: 'Flick right with your index finger to turn on; turn OFF before changing lenses.',
  },
  {
    id: 'exp_comp',
    view: 'top',
    number: 3,
    name: '± / Aperture Button',
    location: 'Behind shutter button',
    x: 70,
    y: 44,
    inManualMode: 'Crucial D60 trick: HOLD this button while spinning the rear Command Dial to change Aperture (f-stop).',
    generalUse: 'In P, S, or A mode, hold this and spin the dial to make photos brighter (+EV) or darker (−EV).',
  },
  {
    id: 'mode_dial',
    view: 'top',
    number: 4,
    name: 'Mode Dial',
    location: 'Top right shoulder',
    x: 61,
    y: 28,
    inManualMode: 'Line up the letter M with the white index notch to enter full Manual exposure.',
    generalUse: 'Switches between M, A, S, P, Auto, Flash Off, and 6 Scene Modes.',
  },
  {
    id: 'flash',
    view: 'top',
    number: 5,
    name: 'Built-in Flash & Hot Shoe',
    location: 'Center top hump',
    x: 47,
    y: 38,
    inManualMode: 'Stays closed unless you press the small lightning button on the front-left side.',
    generalUse: 'Use the silver hot shoe mount for an external Nikon Speedlight flash.',
  },
  {
    id: 'lens_switches',
    view: 'top',
    number: 6,
    name: 'Lens A/M & VR Switches',
    location: 'Left side of 18–55mm lens',
    x: 28,
    y: 66,
    inManualMode: 'Keep lens on A (autofocus) when starting out; flip to M only when focusing manually by hand.',
    generalUse: 'Leave VR (Vibration Reduction) ON when handholding; turn VR OFF if mounted on a tripod.',
  },
  {
    id: 'viewfinder',
    view: 'rear',
    number: 1,
    name: 'Optical Viewfinder',
    location: 'Center top rear',
    x: 49,
    y: 24,
    inManualMode: 'Shows Shutter Speed, Aperture, Focus Dot, and the exposure meter (+ left, 0 center, − right).',
    generalUse: 'Use the tiny diopter slider on its right edge until viewfinder text looks razor sharp to your eye.',
  },
  {
    id: 'command_dial',
    view: 'rear',
    number: 2,
    name: 'Command Dial (Thumb Wheel)',
    location: 'Top right rear corner',
    x: 80,
    y: 21,
    inManualMode: 'Spin alone to change Shutter Speed. Hold top ± button + spin to change Aperture.',
    generalUse: 'The D60 has one wheel (not two). It changes f-stop in A, speed in S, and shifts pairs in P.',
  },
  {
    id: 'info_i',
    view: 'rear',
    number: 3,
    name: 'Info (i) Quick-Settings Button',
    location: 'Bottom left beside LCD',
    x: 18,
    y: 78,
    inManualMode: 'Opens the on-screen control grid so you can jump straight to ISO, White Balance, Metering, and AF Mode.',
    generalUse: 'Press once to wake the screen; press again to highlight settings and edit with the Multi-selector & OK.',
  },
  {
    id: 'menu',
    view: 'rear',
    number: 4,
    name: 'MENU Button',
    location: 'Left beside LCD',
    x: 18,
    y: 44,
    inManualMode: 'Use once to set Fn button to ISO Sensitivity, so you never have to dig into menus mid-shoot.',
    generalUse: 'Accesses Playback, Shooting, Custom Settings (pencil icon), and Setup menus.',
  },
  {
    id: 'ae_af_lock',
    view: 'rear',
    number: 5,
    name: 'AE-L / AF-L Button',
    location: 'Right of viewfinder',
    x: 68,
    y: 24,
    inManualMode: 'Locks focus distance when shooting in AF-S, useful if you want to focus and recompose.',
    generalUse: 'Hold to lock focus or exposure reading while recomposing your shot.',
  },
  {
    id: 'multi_ok',
    view: 'rear',
    number: 6,
    name: 'Multi-selector & OK Button',
    location: 'Right of LCD',
    x: 78,
    y: 55,
    inManualMode: 'Moves the active focus point (Left/Center/Right) and adjusts values inside the (i) info panel.',
    generalUse: 'Press arrows to choose focus point or browse photos; press OK to confirm any setting.',
  },
];

export interface BasicSettingTopic {
  id: string;
  title: string;
  d60Path: string;
  summary: string;
  options: { name: string; when: string; recommendation?: boolean }[];
}

export const BASIC_SETTINGS: BasicSettingTopic[] = [
  {
    id: 'iso',
    title: 'ISO Sensitivity',
    d60Path: 'Press (i) → ISO · or assign to front Fn button',
    summary: 'Controls how aggressively the D60 boosts the light signal. Always keep ISO as low as your shutter speed allows to prevent grainy speckles.',
    options: [
      { name: 'ISO 100', when: 'Sunny outdoors, bright shade, or on a tripod.', recommendation: true },
      { name: 'ISO 200–400', when: 'Overcast skies, indoor daylight near windows.' },
      { name: 'ISO 800', when: 'Dusk, evening street lamps, dim cafes.' },
      { name: 'ISO 1600 / HI 1', when: 'Very dark handheld emergencies only (heavy CCD grain).' },
    ],
  },
  {
    id: 'focus',
    title: 'Focus Mode (AF-A / AF-S / AF-C / MF)',
    d60Path: 'Press (i) → Focus mode',
    summary: 'The Nikon D60 has 3 autofocus points (left, center, right) and works with AF-S or AF-I lenses for autofocus.',
    options: [
      { name: 'AF-S (Single-servo)', when: 'Still portraits, landscapes, food. Locks focus and beeps once.', recommendation: true },
      { name: 'AF-C (Continuous)', when: 'Moving cyclists, running kids, pets. Tracks continuously.' },
      { name: 'AF-A (Auto-servo)', when: 'Default mix—camera guesses if the subject moved.' },
      { name: 'MF (Manual focus)', when: 'Macro close-ups, night stars, or shooting through glass.' },
    ],
  },
  {
    id: 'wb',
    title: 'White Balance (Color Temperature)',
    d60Path: 'Press (i) → WB (White Balance)',
    summary: 'Removes orange or blue color casts so whites look genuinely white under sun, clouds, or yellow indoor bulbs.',
    options: [
      { name: 'Auto (A)', when: 'Reliable starting choice for mixed daylight.', recommendation: true },
      { name: 'Direct Sunlight', when: 'Bright midday sun; locks consistent skin tones.' },
      { name: 'Cloudy / Shade', when: 'Warms up cool blue shadows slightly.' },
      { name: 'Incandescent / Tungsten', when: 'Fixes overly orange household lamps at night.' },
    ],
  },
  {
    id: 'metering',
    title: 'Metering Mode',
    d60Path: 'Press (i) → Metering',
    summary: 'Decides which part of the scene the D60 reads to set the + / 0 / − light meter bar in your viewfinder.',
    options: [
      { name: '3D Color Matrix II', when: 'Reads the whole scene. Best 95% of the time.', recommendation: true },
      { name: 'Center-Weighted', when: 'Prioritizes the middle circle for classic portraits.' },
      { name: 'Spot', when: 'Measures one tiny point (active focus square) for harsh backlighting.' },
    ],
  },
  {
    id: 'quality',
    title: 'Image Quality & Active D-Lighting',
    d60Path: 'Press (i) → QUAL / D-Lighting',
    summary: 'Choose whether photos are ready-to-share JPEGs or editable digital negatives (NEF/RAW).',
    options: [
      { name: 'FINE (Large JPEG)', when: 'Small files, crisp straight out of the camera for sharing.', recommendation: true },
      { name: 'NEF (RAW)', when: 'Maximum editing latitude to rescue bright skies or dark shadows.' },
      { name: 'Active D-Lighting: ON', when: 'Bright sunny days with harsh dark shadows under trees/hats.' },
    ],
  },
];

export interface PracticeChallenge {
  id: string;
  number: number;
  title: string;
  sceneId: ScenePreset['id'];
  mode: ShootingMode;
  goal: string;
  hint: string;
  check: (state: {
    sceneId: ScenePreset['id'];
    mode: ShootingMode;
    aperture: number;
    shutterSeconds: number;
    iso: number;
    evDelta: number;
  }) => { passed: boolean; feedback: string };
}

export const PRACTICE_CHALLENGES: PracticeChallenge[] = [
  {
    id: 'bokeh-portrait',
    number: 1,
    title: 'Soft Background Portrait',
    sceneId: 'portrait',
    mode: 'A',
    goal: 'Use f/4.5 or wider, ISO 100–200, and keep exposure within ±0.7 EV of 0.',
    hint: 'On a low f-stop like f/3.5 or f/4.0, the D60 lets in lots of light and softens the park trees.',
    check: ({ sceneId, aperture, iso, evDelta, shutterSeconds }) => {
      if (sceneId !== 'portrait') return { passed: false, feedback: 'Switch to the Park Portrait scene first.' };
      if (aperture > 4.5) return { passed: false, feedback: `Aperture is f/${aperture}. Open wider to f/4.5 or lower to blur the background.` };
      if (iso > 200) return { passed: false, feedback: `ISO is ${iso}. Drop to 100 or 200 for cleanest daytime skin tones.` };
      if (shutterSeconds > 1 / 60) return { passed: false, feedback: 'Shutter speed is too slow for handheld portraits. Aim for 1/60s or faster.' };
      if (Math.abs(evDelta) > 0.75) return { passed: false, feedback: 'Adjust settings so the meter sits near 0 (balanced exposure).' };
      return { passed: true, feedback: 'Nailed it! Wide aperture, crisp shutter, clean ISO, balanced exposure.' };
    },
  },
  {
    id: 'freeze-cyclist',
    number: 2,
    title: 'Freeze the Moving Cyclist',
    sceneId: 'action',
    mode: 'S',
    goal: 'Use shutter speed 1/500s or faster with balanced exposure (±0.7 EV).',
    hint: 'Switch to S or M mode and spin the Command Dial to 1/500 or 1/1000 to stop wheel blur.',
    check: ({ sceneId, shutterSeconds, evDelta }) => {
      if (sceneId !== 'action') return { passed: false, feedback: 'Switch to the Bridge Cyclist scene first.' };
      if (shutterSeconds > 1 / 500) return { passed: false, feedback: 'Still slightly slow! Push shutter to 1/500s or faster to freeze the spokes.' };
      if (Math.abs(evDelta) > 0.75) return { passed: false, feedback: 'Balance the exposure meter back near 0.' };
      return { passed: true, feedback: 'Frozen sharp! Fast shutter speed locked the motion cleanly.' };
    },
  },
  {
    id: 'sharp-landscape',
    number: 3,
    title: 'Razor-Sharp Lake Landscape',
    sceneId: 'landscape',
    mode: 'M',
    goal: 'In Manual (M) mode, set f/8–f/11, ISO 100, and center the meter within ±0.7 EV.',
    hint: 'Try f/8 or f/11 at ISO 100, then adjust shutter speed around 1/60–1/125 until the meter centers on 0.',
    check: ({ sceneId, mode, aperture, iso, evDelta }) => {
      if (sceneId !== 'landscape') return { passed: false, feedback: 'Switch to the Alpine Lake scene first.' };
      if (mode !== 'M') return { passed: false, feedback: 'Switch the simulator mode to M (Manual) for this exercise.' };
      if (aperture < 8 || aperture > 11) return { passed: false, feedback: `Aperture is f/${aperture}. Dial into the sweet spot between f/8 and f/11.` };
      if (iso !== 100) return { passed: false, feedback: `ISO is ${iso}. Use ISO 100 for maximum landscape sharpness.` };
      if (Math.abs(evDelta) > 0.75) return { passed: false, feedback: 'Balance shutter speed so the viewfinder meter hits 0.' };
      return { passed: true, feedback: 'Perfect Manual landscape exposure! Both foreground rocks and peaks are crisp.' };
    },
  },
  {
    id: 'evening-cafe',
    number: 4,
    title: 'Balanced Handheld Twilight',
    sceneId: 'night',
    mode: 'M',
    goal: 'In M mode, get a balanced photo (±0.8 EV) at f/3.5–f/4.0, 1/30s or faster, and ISO ≤ 1600.',
    hint: 'Open aperture all the way to f/3.5 first, set shutter to 1/30s, then nudge ISO up to 800–1600.',
    check: ({ sceneId, mode, aperture, shutterSeconds, iso, evDelta }) => {
      if (sceneId !== 'night') return { passed: false, feedback: 'Switch to the Evening Cafe scene first.' };
      if (mode !== 'M') return { passed: false, feedback: 'Switch to M mode to balance all three controls manually.' };
      if (aperture > 4.0) return { passed: false, feedback: 'Open your aperture to f/3.5 or f/4.0 to let in more evening light.' };
      if (shutterSeconds > 1 / 30) return { passed: false, feedback: 'Keep shutter at 1/30s or faster so it stays handholdable.' };
      if (iso > 1600) return { passed: false, feedback: 'Avoid HI 1 (3200)—keep ISO at 800 or 1600 for cleaner shadows.' };
      if (Math.abs(evDelta) > 0.85) return { passed: false, feedback: 'Exposure is off—bring the meter closer to 0.' };
      return { passed: true, feedback: 'Well handled! You avoided heavy HI 1 noise and kept it steady at twilight.' };
    },
  },
];

export interface OccasionGuideEntry {
  id: 'hall' | 'greenery' | 'indoor_home' | 'kids_inside' | 'kids_outside';
  number: number;
  title: string;
  shortLabel: string;
  difficulty: string;
  image: string;
  alt: string;
  recommendedMode: ShootingMode;
  recommendedModeName: string;
  backupDialMode: string;
  whenToUse: string;
  settings: {
    aperture: string;
    aperturePct: number; // visual bar 0-100 (wide = high, narrow = low)
    shutter: string;
    shutterPct: number; // visual bar 0-100 (fast = high, slow = low)
    iso: string;
    isoPct: number; // visual bar 0-100
    whiteBalance: string;
    focusMode: string;
    metering: string;
    flash: string;
    drive: string;
  };
  autoMistakeLabel: string;
  autoMistakeDesc: string;
  fixedDesc: string;
  mistakeVisualStyle: 'fluorescent_dim' | 'harsh_flat' | 'orange_dim' | 'indoor_motion_blur' | 'outdoor_motion_blur';
  buttonSteps: string[];
  variations: { situation: string; change: string }[];
  diagramType: 'hall' | 'greenery' | 'indoor_home' | 'kids_inside' | 'kids_outside';
}

export const OCCASIONS: OccasionGuideEntry[] = [
  {
    id: 'hall',
    number: 1,
    title: 'Large Hall with Tubelights',
    shortLabel: 'Tubelight Hall',
    difficulty: 'Tricky low light',
    image: occasionHallImg,
    alt: 'Guests standing and chatting inside a dimly lit community hall under overhead fluorescent tubelights',
    recommendedMode: 'A',
    recommendedModeName: 'A (Aperture Priority)',
    backupDialMode: 'M for steady exposure across the whole event',
    whenToUse: 'Use A when people stand still or walk slowly. Switch to M if the background stage curtain tricks the light meter into making faces too bright or dark.',
    settings: {
      aperture: 'f/3.5 (few) · f/5.6 (group)',
      aperturePct: 92,
      shutter: '1/60s minimum',
      shutterPct: 45,
      iso: 'ISO 800 – 1600',
      isoPct: 75,
      whiteBalance: 'Fluorescent',
      focusMode: 'AF-S (Center point)',
      metering: 'Matrix (or Center-Weighted)',
      flash: 'OFF for wide room shots',
      drive: 'Single shot',
    },
    autoMistakeLabel: 'Typical Auto mistake',
    autoMistakeDesc: 'Overhead tubelights cause a sickly green tint, dark shadowy background, or harsh flash washing out only the closest person.',
    fixedDesc: 'Fluorescent WB neutralizes the green cast, f/3.5 + ISO 800–1600 brightens the whole hall naturally without blinding guests.',
    mistakeVisualStyle: 'fluorescent_dim',
    buttonSteps: [
      'Twist Mode Dial to A (keep VR ON on the lens).',
      'Spin rear Command Dial to f/3.5 (or f/5.0–f/5.6 for multi-row group photos).',
      'Press (i) → set ISO to 800 (bump to 1600 only if shutter drops below 1/30s).',
      'Press (i) → set WB to Fluorescent so skin tones look natural, not greenish.',
    ],
    variations: [
      { situation: 'Few people posing calmly', change: 'f/3.5–f/4.0, 1/60s, ISO 800. Keep subjects standing directly under a tubelight.' },
      { situation: 'Large group in 2–3 rows', change: 'Narrow to f/5.6 so back row faces stay sharp, and raise ISO to 1600.' },
      { situation: 'Must use pop-up flash', change: 'Only works within 3–4 meters (10 ft). Step closer and switch WB back to Auto.' },
    ],
    diagramType: 'hall',
  },
  {
    id: 'greenery',
    number: 2,
    title: 'Outside with Greenery',
    shortLabel: 'Greenery',
    difficulty: 'Beginner friendly',
    image: occasionGreeneryImg,
    alt: 'Lush sunlit tropical park pathway surrounded by dense green leaves and ferns',
    recommendedMode: 'A',
    recommendedModeName: 'A (Aperture Priority)',
    backupDialMode: 'Landscape scene mode for one-turn setup',
    whenToUse: 'Use A mode so you control sharpness directly: f/8 for wide garden scenery, or f/4–f/5.6 when placing a person in front of trees.',
    settings: {
      aperture: 'f/8 (scenery) · f/4 (person)',
      aperturePct: 48,
      shutter: '1/125s – 1/500s (Auto)',
      shutterPct: 68,
      iso: 'ISO 100',
      isoPct: 12,
      whiteBalance: 'Direct Sunlight or Shade',
      focusMode: 'AF-S (Single)',
      metering: 'Matrix',
      flash: 'OFF',
      drive: 'Single shot',
    },
    autoMistakeLabel: 'Harsh sun & flat shadows',
    autoMistakeDesc: 'Bright midday light blows out leaves into harsh yellow-white patches while hiding deep tree shadows as muddy black.',
    fixedDesc: 'ISO 100 + f/8 keeps foliage crisp front to back, while Active D-Lighting balances bright skies and dark leaves.',
    mistakeVisualStyle: 'harsh_flat',
    buttonSteps: [
      'Twist Mode Dial to A.',
      'Spin Command Dial to f/8 (or f/4 if a person stands close to the camera).',
      'Press (i) → set ISO to 100 and White Balance to Direct Sunlight (or Shade under trees).',
      'Press (i) → turn Active D-Lighting ON to recover shadows under leaves.',
    ],
    variations: [
      { situation: 'Just trees, path & scenery', change: 'Stay at f/8–f/11 and zoom toward 18–24mm for wide front-to-back sharpness.' },
      { situation: 'Person standing in greenery', change: 'Zoom to 55mm, open to f/4–f/5.6, and stand in open shade so eyes don’t squint.' },
      { situation: 'Overcast or rainy day', change: 'Raise ISO to 200 and switch WB to Cloudy for warmer, richer greens.' },
    ],
    diagramType: 'greenery',
  },
  {
    id: 'indoor_home',
    number: 3,
    title: 'Indoor at Home',
    shortLabel: 'Indoor Home',
    difficulty: 'Moderate',
    image: occasionIndoorHomeImg,
    alt: 'Person reading on a sofa inside a cozy living room near a sunlit window and warm floor lamp',
    recommendedMode: 'A',
    recommendedModeName: 'A (Aperture Priority)',
    backupDialMode: 'P mode (flash stays closed unless you pop it up)',
    whenToUse: 'Best for calm family portraits, food, pets resting, or cozy room shots without harsh flash shadows on the wall.',
    settings: {
      aperture: 'f/3.5 – f/4.0',
      aperturePct: 90,
      shutter: '1/60s or faster',
      shutterPct: 48,
      iso: 'ISO 400 – 800',
      isoPct: 52,
      whiteBalance: 'Auto (near window) / Tungsten (lamps)',
      focusMode: 'AF-S',
      metering: 'Matrix',
      flash: 'OFF (use window light!)',
      drive: 'Single shot',
    },
    autoMistakeLabel: 'Orange cast & dim shadows',
    autoMistakeDesc: 'Indoor yellow bulbs turn faces overly orange/red, or Auto fires the pop-up flash and creates ugly dark wall shadows.',
    fixedDesc: 'Window light + f/3.5 + ISO 400–800 keeps skin tones soft, warm, and natural with crisp room detail.',
    mistakeVisualStyle: 'orange_dim',
    buttonSteps: [
      'Move your subject near a bright window (facing slightly toward the glass).',
      'Twist Mode Dial to A and spin the wheel to f/3.5 (widest opening on your lens).',
      'Press (i) → set ISO to 400 (or 800 at night with only ceiling lamps on).',
      'If lamps make the photo too orange, press (i) → WB → Incandescent.',
    ],
    variations: [
      { situation: 'Daytime beside a window', change: 'Turn off overhead yellow bulbs so light colors don’t clash; ISO 200–400 works great.' },
      { situation: 'Evening with warm lamps only', change: 'Use ISO 800, f/3.5, WB Incandescent, and brace elbows against your ribs at 1/30–1/60s.' },
      { situation: 'Backlit in front of bright window', change: 'Hold top ± button and dial to +0.7 or +1.0 EV so the face doesn’t turn into a silhouette.' },
    ],
    diagramType: 'indoor_home',
  },
  {
    id: 'kids_inside',
    number: 4,
    title: 'Children Playing Inside House',
    shortLabel: 'Kids Indoors',
    difficulty: 'Hardest everyday shot',
    image: occasionKidsInsideImg,
    alt: 'Two young children playfully jumping and running with a ball inside a living room',
    recommendedMode: 'S',
    recommendedModeName: 'S (Shutter Priority)',
    backupDialMode: 'M mode: f/3.5, 1/250s, ISO 1600',
    whenToUse: 'Always prioritize shutter speed over everything else indoors with active kids. Auto mode picks slow speeds like 1/30s which turn smiling faces into smears.',
    settings: {
      aperture: 'Auto (widest f/3.5–f/4.5)',
      aperturePct: 95,
      shutter: '1/250s minimum',
      shutterPct: 76,
      iso: 'ISO 800 – 1600',
      isoPct: 82,
      whiteBalance: 'Auto (or Fluorescent)',
      focusMode: 'AF-C (Continuous)',
      metering: 'Matrix',
      flash: 'OFF (or quick close fill only)',
      drive: 'Continuous (3 fps burst)',
    },
    autoMistakeLabel: 'Blurry hands & faces',
    autoMistakeDesc: 'Auto tries to keep ISO low by slowing shutter speed down to 1/30s—every jump, wave, and laugh becomes blurry.',
    fixedDesc: '1/250s freezes jumping motion cleanly. Mild grain at ISO 1600 is totally fine—a sharp grainy memory beats a blurry clean photo.',
    mistakeVisualStyle: 'indoor_motion_blur',
    buttonSteps: [
      'Twist Mode Dial to S (Shutter Priority) and spin the wheel to 1/250.',
      'Press (i) → set ISO to 800 (or 1600 if the room is dim and aperture blinks).',
      'Press (i) → set Focus Mode to AF-C so the camera tracks moving kids.',
      'Press (i) → set Release Mode to Continuous and hold shutter down for 2–3 frames.',
    ],
    variations: [
      { situation: 'Sitting on floor playing with blocks', change: 'You can relax shutter speed to 1/125s and drop ISO down to 400–800.' },
      { situation: 'Running or jumping fast', change: 'Push shutter up to 1/250s–1/320s, turn on ALL room lights, and zoom out to 18mm (stays f/3.5!).' },
      { situation: 'Still too dark at f/3.5?', change: 'Switch to ISO 1600. On the D60, zoom to 18mm instead of 55mm to gain over 1 full stop of light.' },
    ],
    diagramType: 'kids_inside',
  },
  {
    id: 'kids_outside',
    number: 5,
    title: 'Children Playing Outside House',
    shortLabel: 'Kids Outdoors',
    difficulty: 'Easy & fun',
    image: occasionKidsOutsideImg,
    alt: 'Two joyful children running and playing soccer on a green backyard lawn on a sunny afternoon',
    recommendedMode: 'S',
    recommendedModeName: 'S (Shutter Priority)',
    backupDialMode: 'Sports scene mode (auto-sets fast shutter + AF-C)',
    whenToUse: 'Use S mode whenever kids are running, riding cycles, swinging, or kicking a ball outside. Daylight gives you plenty of light for ultra-sharp action.',
    settings: {
      aperture: 'Auto (usually f/5.6 – f/8)',
      aperturePct: 60,
      shutter: '1/500s – 1/1000s',
      shutterPct: 92,
      iso: 'ISO 100 – 200',
      isoPct: 18,
      whiteBalance: 'Direct Sunlight',
      focusMode: 'AF-C (Continuous)',
      metering: 'Matrix',
      flash: 'OFF',
      drive: 'Continuous (3 fps burst)',
    },
    autoMistakeLabel: 'Soft feet & trailing motion',
    autoMistakeDesc: 'Standard Auto or Portrait modes may only use 1/160s—hair, swinging feet, and the ball smear during fast sprints.',
    fixedDesc: '1/500s–1/1000s freezes flying hair, blades of grass, and mid-air strides razor sharp at crystal-clean ISO 100.',
    mistakeVisualStyle: 'outdoor_motion_blur',
    buttonSteps: [
      'Twist Mode Dial to S (Shutter Priority) and spin the wheel to 1/500 (or 1/1000 for running/swings).',
      'Press (i) → set ISO to 100 (or 200 on cloudy afternoons).',
      'Press (i) → set Focus Mode to AF-C and Release Mode to Continuous burst.',
      'Kneel down to the children’s eye level—photos feel instantly more engaging.',
    ],
    variations: [
      { situation: 'Walking or playing in sandbox', change: '1/250s is plenty and keeps ISO at 100 easily.' },
      { situation: 'Sprinting, cycling or water splashes', change: 'Dial to 1/1000s to freeze flying water drops and spinning wheels cleanly.' },
      { situation: 'Evening sunset playtime', change: 'Keep 1/500s, and raise ISO to 400–800 as the sun dips low.' },
    ],
    diagramType: 'kids_outside',
  },
];
