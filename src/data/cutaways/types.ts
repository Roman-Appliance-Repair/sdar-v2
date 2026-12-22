// Shape of a machine cutaway: everything CutawayDiagram.astro needs to draw one machine.
// One module per machine lives next to this file. SVG strings are in the base picture's viewBox units.
export interface Step {
  t: string;          // step text, HTML; <i class="t" data-part="…"> words link to parts
  sc?: string;        // the same step with scale ("6 months" mode), shown under the text
  cool?: string[];    // parts lit blue (cold / mechanical)
  glow?: string[];    // parts lit copper (hot)
  flows?: string[];   // ids of <use class="flow"> to animate
  drips?: boolean; puffs?: boolean;
  s: string; ssc?: string; // status line, and its scale variant
  view?: string;      // multi-view machines: on phones, switch to this view for the step
}
export interface PartText { c?: string; n: string; b: string; w: string }
export interface Symptom { t: string; s: string[]; u: string; c: string }
export interface Clip { clip: string; parts: string[]; title: string; text: string; credit: string }
// One picture of the machine. Single-view machines put these fields on CutawayData itself;
// multi-view machines (front and back, say) list them in `views`. Part ids are shared across views,
// flow and hose ids must be unique across all of them.
export interface CutawayView {
  key: string; label: string; alt: string;
  baseImage: string; baseSize: [number, number];
  viewBox: [number, number, number, number];
  svgDefs?: string; hoses?: { id: string; d: string }[]; hidden?: { id: string; d: string }[];
  flows?: { id: string; cls: string; href: string }[]; svgExtras?: string;
  shapes: string; anchor: Record<string, [number, number]>;
}
export interface CutawayData {
  slug: string;        // audio folder under public/audio/<slug>/
  alt?: string;         // alt text of the base picture
  scope: string;       // extra class on the root, for per-machine CSS hooks
  imgPrefix: string;   // photo pairs: /images/guides/<imgPrefix>/<part>-clean.webp and -neglected.webp
  baseImage?: string;   // base picture path without extension: <base>.webp, <base>-960.webp, <base>.jpg
  baseSize?: [number, number]; // base picture width and height in px
  figLabel: string;
  viewBox?: [number, number, number, number];
  svgDefs?: string;     // patterns, filters, gradients (no hose paths)
  hoses?: { id: string; d: string }[];   // visible hose paths
  hidden?: { id: string; d: string }[];  // dotted hidden sections
  flows?: { id: string; cls: string; href: string }[];
  svgExtras?: string;   // crust, steam, drips: anything drawn over the hoses, under the shapes
  shapes?: string;      // the <g id="shapes"> children: silhouettes and control hotspots
  controls: { start: string; steam?: string; scale: string; reset: string };
  legend: { cls: string; text: string }[];
  idle: string; lead: string;
  card: { cap: string; title: string; body: string };
  scale: { part: string; on: string; off: string };
  negParts: string[];
  negCap: Record<string, string>;
  negLbl?: { a: string; b: string };
  views?: CutawayView[]; // two or more pictures; desktop shows them side by side, phones get tabs
  parts: Record<string, PartText>;
  anchor?: Record<string, [number, number]>;
  brew: Step[]; steam?: Step[];
  done: { brew: string; brewsc: string; steam?: string };
  symptoms?: { label: string; items: Record<string, Symptom> };
  sounds?: { label: string; clips: Clip[] };
}
