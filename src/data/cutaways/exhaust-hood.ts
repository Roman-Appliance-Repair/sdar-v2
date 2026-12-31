// Commercial kitchen exhaust system: Type 1 canopy hood over a cook line, and the rooftop belt-drive upblast
// fan with its hood tilted open. Two generated pictures: the hood (served x 15–1000, y 0–1000) and the roof fan
// (1200 grid, served x 260–990, y 10–880). Prices from /commercial/exhaust-hood-repair/; $120 diagnostic.
// Fire suppression is State Fire Marshal licensed work: we point to it, we don't claim it.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const exhaustHood: CutawayData = {
  slug: 'exhaust-hood',
  scope: 'exh',
  imgPrefix: 'exhaust-hood',
  figLabel: 'FIG. 01 · Commercial kitchen exhaust: the Type 1 hood over the line, and the upblast fan on the roof',
  views: [
    {
      key: 'hood', label: 'The hood',
      alt: 'A long stainless Type 1 exhaust hood over a range and fryer: a row of slanted baffle grease filters, recessed lights, fire suppression nozzles on a pipe inside the canopy, the grease trough with a collection cup hanging at the left end, and a wall control panel with fan and light switches.',
      baseImage: '/images/guides/exhaust-hood/cutaway-hood',
      baseSize: [1478, 1500],
      viewBox: [15, 0, 985, 1000],
      hidden: [
        { id: 'pSmoke', d: 'M650,860 C640,760 600,640 520,470 C480,380 430,300 420,180' },
      ],
      flows: [
        { id: 'fSmoke', cls: 'vent', href: 'pSmoke' },
      ],
      shapes: [
        '<polygon data-part="canopy" points="20,0 990,0 990,520 760,620 20,690"/>',
        '<polygon data-part="line" points="440,730 950,730 950,1000 440,1000"/>',
        '<polygon data-part="filters" points="130,270 245,270 790,470 760,590 125,465"/>',
        '<polygon data-part="trough" points="120,560 755,598 752,682 120,650"/>',
        '<polygon data-part="cup" points="75,648 170,648 170,725 75,725"/>',
        '<polygon data-part="lights" points="392,190 535,190 535,275 392,275"/>',
        '<polygon data-part="lights" points="652,365 742,365 742,405 652,405"/>',
        '<polygon data-part="nozzles" points="355,55 415,55 415,190 355,190"/>',
        '<polygon data-part="nozzles" points="620,285 890,465 890,560 620,475"/>',
        '<polygon data-part="panel" points="852,585 980,585 980,702 852,702"/>',
      ].join('\n'),
      anchor: {
        canopy: [200, 120], line: [600, 900], filters: [420, 420], trough: [400, 620], cup: [122, 690], lights: [463, 233],
        nozzles: [385, 120], panel: [916, 643],
      },
    },
    {
      key: 'roof', label: 'The roof fan',
      alt: 'A stainless belt-drive upblast exhaust fan on a roof curb with its hood tilted open: the motor, the drive belt and two pulleys, the shaft running in two pillow-block bearings, the fan wheel underneath, the disconnect switch on the side of the curb, and the grease containment box with an absorbent pad at the base.',
      baseImage: '/images/guides/exhaust-hood/cutaway-roof',
      baseSize: [1095, 1305],
      viewBox: [260, 10, 730, 870],
      hidden: [
        { id: 'pUp', d: 'M650,520 C640,420 620,300 600,120' },
      ],
      flows: [
        { id: 'fUp', cls: 'vent', href: 'pUp' },
      ],
      shapes: [
        '<polygon data-part="lid" points="270,15 905,15 905,80 640,315 300,380 270,300"/>',
        '<polygon data-part="curb" points="290,400 975,415 975,600 560,800 290,560"/>',
        '<polygon data-part="wheel" points="470,410 795,410 795,555 470,555"/>',
        '<polygon data-part="motor" points="460,322 595,322 595,425 460,425"/>',
        '<polygon data-part="belt" points="596,345 735,345 735,415 596,415"/>',
        '<polygon data-part="bearings" points="428,400 495,400 495,465 428,465"/>',
        '<polygon data-part="bearings" points="735,340 790,340 790,392 735,392"/>',
        '<polygon data-part="disconnect" points="422,560 522,560 522,738 422,738"/>',
        '<polygon data-part="grease" points="660,640 978,640 978,860 660,860"/>',
      ].join('\n'),
      anchor: {
        lid: [560, 150], curb: [800, 500], wheel: [640, 500], motor: [527, 373], belt: [665, 380], bearings: [461, 432],
        disconnect: [472, 649], grease: [800, 760],
      },
    },
  ],
  controls: { start: 'Turn the hood on', steam: 'Weak draw or loud fan', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'v', text: 'Smoke, grease and exhaust air' },
  ],
  idle: 'Tap any part on either picture, or turn the hood on and follow the smoke from the line to the roof.',
  lead: 'Two walk-throughs: how a kitchen exhaust system pulls smoke off the line, and the order our techs check one that draws weak or gets loud.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether your staff can check it or it needs a technician. Turn on the years-later mode to see the baffle filters after weeks without a wash.',
  },
  scale: {
    part: 'filters',
    on: 'Years-later mode: tap the baffle filters to see clean next to grease-loaded.',
    off: 'Back to a well-kept hood.',
  },
  negParts: ['filters'],
  negLbl: { a: 'Clean', b: 'Weeks later' },
  negCap: {
    filters: 'Baffles caked with grease. Airflow drops, smoke rolls out the front, and the fire risk climbs.',
  },
  parts: {
    canopy: {
      c: 'Hood · staff can check',
      n: 'Hood canopy',
      b: 'Captures smoke and grease over the line.',
      w: 'Smoke rolling out: low draw.',
    },
    line: {
      c: 'Cook line · staff can check',
      n: 'Cook line',
      b: 'Range and fryer under the hood.',
      w: 'Many are interlocked with the fan.',
    },
    filters: {
      c: 'Hood · staff can check',
      n: 'Baffle filters',
      b: 'Knock grease out of the air.',
      w: 'Wash them on schedule; loaded baffles choke the draw.',
    },
    trough: {
      c: 'Grease · staff can check',
      n: 'Grease trough',
      b: 'Catches grease off the filters.',
      w: 'Damaged channel: drips onto the line. $120 to $300.',
    },
    cup: {
      c: 'Grease · staff can check',
      n: 'Grease cup',
      b: 'Collects grease from the trough.',
      w: 'Empty it before it overflows.',
    },
    lights: {
      c: 'Hood · technician',
      n: 'Hood lights',
      b: 'Sealed fixtures inside the canopy.',
      w: 'On the same panel as the fan.',
    },
    nozzles: {
      c: 'Fire suppression · licensed contractor',
      n: 'Fire suppression nozzles',
      b: 'Part of the suppression system.',
      w: 'Serviced by a State Fire Marshal licensed contractor, not us.',
    },
    panel: {
      c: 'Controls · technician',
      n: 'Hood control panel',
      b: 'Fan and light switches, speed control, interlock.',
      w: 'Stuck on or won\'t start: $200 to $400.',
    },
    lid: {
      c: 'Roof fan · technician',
      n: 'Fan hood',
      b: 'Hinged cover over the drive.',
      w: 'Opened only with the disconnect off.',
    },
    curb: {
      c: 'Roof fan · technician',
      n: 'Curb and housing',
      b: 'Sits over the duct on the roof.',
      w: 'Grease at the base: a cleaning issue.',
    },
    wheel: {
      c: 'Roof fan · technician',
      n: 'Fan wheel',
      b: 'Throws the exhaust up and out.',
      w: 'Damaged by a seized bearing: $600 to $1,400+ with the motor.',
    },
    motor: {
      c: 'Roof fan · technician',
      n: 'Fan motor',
      b: 'Drives the wheel through the belt.',
      w: 'Burned or seized: $560 to $1,720.',
    },
    belt: {
      c: 'Roof fan · technician',
      n: 'Drive belt and pulleys',
      b: 'Turn the fan shaft.',
      w: 'Worn or loose: weak draw. $150 to $280.',
    },
    bearings: {
      c: 'Roof fan · technician',
      n: 'Shaft bearings',
      b: 'Carry the fan shaft.',
      w: 'Grinding: $200 to $450 if caught early.',
    },
    disconnect: {
      c: 'Electrical · technician',
      n: 'Disconnect switch',
      b: 'Cuts power at the fan.',
      w: 'Always off before anyone touches the fan.',
    },
    grease: {
      c: 'Grease · staff can check',
      n: 'Grease containment box',
      b: 'Keeps grease off the roof.',
      w: 'Replace the pad at cleaning.',
    },
  },
  brew: [
    {
      t: `Staff switch the fan on at the ${t('panel', 'hood panel')}, or the ${t('line', 'line')} interlock does it.`,
      glow: ['panel', 'line'], view: 'hood',
      s: 'Many cooklines won\'t light with the fan off.',
    },
    {
      t: `On the roof the ${t('motor', 'motor')} turns the ${t('wheel', 'fan wheel')} through the ${t('belt', 'belt')}.`,
      sc: 'A slack belt: the wheel turns slow.',
      glow: ['motor', 'wheel'], cool: ['belt'], flows: ['fUp'], view: 'roof',
      s: 'It runs on two shaft bearings.',
    },
    {
      t: `Smoke rises into the ${t('canopy', 'canopy')} and through the ${t('filters', 'baffle filters')}.`,
      sc: 'Loaded baffles: smoke rolls out the front.',
      glow: ['canopy'], cool: ['filters'], flows: ['fSmoke'], view: 'hood',
      s: 'The baffles knock grease out.',
    },
    {
      t: `Grease runs to the ${t('trough', 'trough')} and ${t('cup', 'cup')}; on the roof, the ${t('grease', 'containment box')} catches the rest.`,
      cool: ['trough', 'cup'], view: 'hood',
      s: 'Empty the cup daily.',
    },
  ],
  steam: [
    {
      t: `Weak draw: the ${t('filters', 'filters')} first.`,
      glow: ['filters'], view: 'hood',
      s: 'Grease-loaded baffles are the most common cause.',
    },
    {
      t: `Then the ${t('belt', 'belt')} and ${t('motor', 'motor')} speed.`,
      glow: ['belt', 'motor'], view: 'roof',
      s: 'Disconnect off before the hood opens.',
    },
    {
      t: `Grinding or vibration: the ${t('bearings', 'bearings')}.`,
      glow: ['bearings', 'wheel'], view: 'roof',
      s: 'Caught early, the wheel survives.',
    },
    {
      t: `Won't start or won't stop: the ${t('panel', 'speed control and interlock')}.`,
      glow: ['panel'], view: 'hood',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Panel, roof fan, filters, grease. Tap any part, or see how we check a hood that draws weak.',
    brewsc: 'That is a hood after weeks without a filter wash. Turn the mode off to compare.',
    steam: 'Filters, belt and motor, bearings, controls. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your hood is doing. Red is what we check first, blue is next.',
    items: {
      weak: {
        t: 'Weak draw, smoke rolls out',
        s: ['filters', 'belt', 'motor'],
        u: 'Loaded filters, a worn belt or a slow motor.',
        c: 'Wash the baffles first.',
      },
      noise: {
        t: 'Grinding or rumbling',
        s: ['bearings', 'wheel'],
        u: 'Failing shaft bearings.',
        c: 'Call before it seizes.',
      },
      dead: {
        t: 'Fan won\'t start',
        s: ['panel', 'motor', 'disconnect'],
        u: 'The control, the motor or the disconnect.',
        c: 'Check the breaker and the roof disconnect.',
      },
      stuck: {
        t: 'Won\'t turn off',
        s: ['panel'],
        u: 'A failed speed control or interlock relay.',
        c: 'Note when it started.',
      },
      drip: {
        t: 'Grease dripping',
        s: ['trough', 'cup', 'filters'],
        u: 'A full cup or a damaged trough.',
        c: 'Empty the cup; check filters sit right.',
      },
      roof: {
        t: 'Grease on the roof',
        s: ['grease', 'curb'],
        u: 'A full containment box; time for cleaning.',
        c: 'Schedule hood cleaning.',
      },
    },
  },
};
