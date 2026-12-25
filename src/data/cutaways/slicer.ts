// Commercial gravity-feed meat slicer, belt-drive (the common deli layout). Two generated pictures: the
// slicer on the counter (served x 40–960, y 140–900) and the base opened on the bench with the blade off
// (1200 grid, served x 130–1130, y 60–800). Prices from /commercial/slicer-repair/ (hub price table);
// $120 commercial diagnostic.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const slicer: CutawayData = {
  slug: 'slicer',
  scope: 'slc',
  imgPrefix: 'slicer',
  figLabel: 'FIG. 01 · Commercial gravity-feed meat slicer: on the counter, and the base opened with the blade off',
  views: [
    {
      key: 'counter', label: 'On the counter',
      alt: 'A commercial gravity-feed meat slicer on a deli counter: the round blade inside its ring guard, the ribbed gauge plate, the product tray with a meat grip handle on the carriage arm, the sharpener on top of the blade, the thickness knob and the on-off switch on the base.',
      baseImage: '/images/guides/slicer/cutaway-counter',
      baseSize: [1380, 1140],
      viewBox: [40, 140, 920, 760],
      hidden: [
        { id: 'pCut', d: 'M320,390 C420,420 520,450 600,470' },
        { id: 'pSpin', d: 'M660,270 C780,300 800,520 700,620' },
      ],
      flows: [
        { id: 'fCut', cls: 'cold', href: 'pCut' },
        { id: 'fSpin', cls: 'hot', href: 'pSpin' },
      ],
      shapes: [
        '<polygon data-part="tray" points="55,325 330,320 330,450 220,455 55,420"/>',
        '<polygon data-part="blade" points="660,250 790,300 840,440 790,590 660,650 540,600 495,440 540,290"/>',
        '<polygon data-part="gauge" points="270,255 500,215 520,300 440,420 280,430"/>',
        '<polygon data-part="arm" points="300,430 500,500 590,545 570,580 300,470"/>',
        '<polygon data-part="grip" points="205,285 470,375 465,445 410,440 205,320"/>',
        '<polygon data-part="sharpener" points="625,155 850,160 850,280 625,250"/>',
        '<polygon data-part="knob" points="780,625 905,625 905,750 780,750"/>',
        '<polygon data-part="switch" points="612,745 685,745 685,830 612,830"/>',
      ].join('\n'),
      anchor: {
        tray: [140, 380], blade: [680, 450], gauge: [390, 300], arm: [460, 505], grip: [330, 355], sharpener: [740, 210],
        knob: [842, 688], switch: [648, 788],
      },
    },
    {
      key: 'base', label: 'Base opened',
      alt: 'A commercial meat slicer on a workbench with the blade removed and the base open: the motor, a capacitor, the switch box with its wiring, the small drive pulley and the toothed belt running to the large blade hub pulley with its bearing, and the carriage slide rod with its bearings along the bottom.',
      baseImage: '/images/guides/slicer/cutaway-base',
      baseSize: [1500, 1110],
      viewBox: [130, 60, 1000, 740],
      hidden: [
        { id: 'pBelt', d: 'M520,205 C650,200 800,200 900,215' },
        { id: 'pPower', d: 'M340,180 C320,260 300,330 300,420 C340,470 380,480 420,480' },
      ],
      flows: [
        { id: 'fBelt', cls: 'hot', href: 'pBelt' },
        { id: 'fPower', cls: 'cold', href: 'pPower' },
      ],
      shapes: [
        '<polygon data-part="motor" points="340,350 600,350 600,660 340,660"/>',
        '<polygon data-part="hub" points="752,200 940,200 940,390 752,390"/>',
        '<polygon data-part="pulley" points="438,210 585,210 585,350 438,350"/>',
        '<polygon data-part="belt" points="540,190 900,190 900,220 540,220"/>',
        '<polygon data-part="capacitor" points="235,335 335,335 335,560 235,560"/>',
        '<polygon data-part="switchbox" points="275,115 410,115 410,232 275,232"/>',
        '<polygon data-part="rod" points="595,600 1075,600 1075,672 595,672"/>',
      ].join('\n'),
      anchor: {
        motor: [470, 505], hub: [846, 295], pulley: [511, 280], belt: [720, 205], capacitor: [285, 447], switchbox: [342, 173],
        rod: [835, 636],
      },
    },
  ],
  controls: { start: 'Slice', steam: 'Won\'t start or cuts badly', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Power and product' },
    { cls: 'h', text: 'Drive' },
  ],
  idle: 'Tap any part on either picture, or run a slice and follow the power from the switch to the blade.',
  lead: 'Two walk-throughs: how a gravity slicer turns a log of ham into even slices, and the order our techs check one that won\'t start or cuts ragged.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether staff can check it or it needs a technician. Turn on the years-later mode to see three parts after years behind a deli counter.',
  },
  scale: {
    part: 'blade',
    on: 'Years-later mode: tap the blade, the belt or the slide rod to see good next to years of service.',
    off: 'Back to a well-kept slicer.',
  },
  negParts: ['blade', 'belt', 'rod'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    blade: 'A nicked, worn edge. Ragged slices, more pressure, more risk.',
    belt: 'A cracked, glazed belt. The blade slows under load.',
    rod: 'Residue on the slide rod. The carriage drags and jerks.',
  },
  parts: {
    blade: {
      c: 'Cutting · technician',
      n: 'Blade',
      b: 'Spins at a steady speed and does the cutting.',
      w: 'Sharpened until too small, then replaced. $380 to $720.',
    },
    gauge: {
      c: 'Cutting · staff can check',
      n: 'Gauge plate',
      b: 'Its position sets the slice thickness.',
      w: 'Must close fully over the edge at zero when cleaning.',
    },
    tray: {
      c: 'Product · staff can check',
      n: 'Product tray',
      b: 'Holds the meat or cheese at an angle to the blade.',
      w: 'Cracks or a loose mount make uneven slices.',
    },
    arm: {
      c: 'Carriage · technician',
      n: 'Carriage arm',
      b: 'Carries the tray back and forth past the blade.',
      w: 'Worn bushings: play and drag. Rebuild $440 to $720.',
    },
    grip: {
      c: 'Product · staff can check',
      n: 'Meat grip',
      b: 'Holds the product and keeps hands away from the edge.',
      w: 'Always use it. A missing grip is a hand injury waiting.',
    },
    sharpener: {
      c: 'Cutting · staff can check',
      n: 'Sharpener',
      b: 'Two stones hone and deburr the edge.',
      w: 'Worn or greasy stones stop sharpening. $140 to $240.',
    },
    knob: {
      c: 'Controls · staff can check',
      n: 'Thickness knob',
      b: 'Moves the gauge plate in or out.',
      w: 'Stiff or slipping: the gauge linkage needs service.',
    },
    switch: {
      c: 'Controls · technician',
      n: 'On-off switch',
      b: 'Starts and stops the motor through the interlocks.',
      w: 'Interlocks keep it off with guards open. $260 to $440.',
    },
    motor: {
      c: 'Drive · technician',
      n: 'Motor',
      b: 'Turns the drive pulley.',
      w: 'Hums or trips the breaker: bearings or windings. $580 to $980.',
    },
    capacitor: {
      c: 'Drive · technician',
      n: 'Capacitor',
      b: 'Gives the motor its starting kick.',
      w: 'Weak: the motor hums and won\'t spin up. $80 to $180.',
    },
    switchbox: {
      c: 'Controls · technician',
      n: 'Switch box',
      b: 'Where switch, interlock and motor wiring meet.',
      w: 'Grease and wash water corrode the terminals.',
    },
    pulley: {
      c: 'Drive · technician',
      n: 'Drive pulley',
      b: 'On the motor shaft; drives the belt.',
      w: 'A loose set screw lets the belt slip.',
    },
    belt: {
      c: 'Drive · technician',
      n: 'Drive belt',
      b: 'Carries power from the motor to the blade hub.',
      w: 'Stretches, cracks and slips under load. $180 to $320.',
    },
    hub: {
      c: 'Drive · technician',
      n: 'Blade hub and bearing',
      b: 'The big pulley that carries the blade.',
      w: 'Worn bearings: noise and blade wobble.',
    },
    rod: {
      c: 'Carriage · staff can check',
      n: 'Slide rod',
      b: 'The carriage rides on it.',
      w: 'Keep it clean and lightly oiled with food-safe oil.',
    },
  },
  brew: [
    {
      t: `The ${t('switch', 'switch')} sends power through the ${t('switchbox', 'switch box')}; the ${t('capacitor', 'capacitor')} kicks the ${t('motor', 'motor')}.`,
      glow: ['motor'], cool: ['switchbox', 'capacitor'], flows: ['fPower'], view: 'base',
      s: 'Only with every guard closed.',
    },
    {
      t: `The ${t('pulley', 'drive pulley')} turns the ${t('belt', 'belt')}, which spins the ${t('hub', 'blade hub')}.`,
      sc: 'A glazed belt slips under load.',
      glow: ['belt', 'hub'], cool: ['pulley'], flows: ['fBelt'], view: 'base',
      s: 'Steady speed, even slices.',
    },
    {
      t: `The ${t('blade', 'blade')} spins; the ${t('knob', 'knob')} sets the ${t('gauge', 'gauge plate')}.`,
      sc: 'A worn edge tears instead of slicing.',
      glow: ['blade'], cool: ['gauge', 'knob'], flows: ['fSpin'], view: 'counter',
      s: 'Thickness is the gauge gap.',
    },
    {
      t: `The ${t('tray', 'tray')} and ${t('grip', 'grip')} ride the ${t('arm', 'carriage')} past the edge.`,
      sc: 'Residue on the rod: the carriage drags.',
      glow: ['tray', 'arm'], cool: ['grip'], flows: ['fCut'], view: 'counter',
      s: 'One smooth stroke per slice.',
    },
  ],
  steam: [
    {
      t: `Won't start: first the guards and ${t('switch', 'interlocks')}.`,
      glow: ['switch'], view: 'counter',
      s: 'A guard not seated keeps it off.',
    },
    {
      t: `Hums but won't spin: the ${t('capacitor', 'capacitor')} and ${t('motor', 'motor')}.`,
      glow: ['capacitor', 'motor'], view: 'base',
      s: 'Never force the blade by hand.',
    },
    {
      t: `Slows under load: the ${t('belt', 'belt')} and ${t('pulley', 'pulley')}.`,
      glow: ['belt', 'pulley', 'hub'], view: 'base',
      s: 'A slipping belt squeals.',
    },
    {
      t: `Ragged slices: the ${t('blade', 'blade')} and ${t('sharpener', 'sharpener')}.`,
      glow: ['blade', 'sharpener'], view: 'counter',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Even slices, smooth stroke. Tap any part, or see how we check one that won\'t start.',
    brewsc: 'That is a slicer after years behind the counter. Turn the mode off to compare.',
    steam: 'Guards, capacitor and motor, belt, then blade and sharpener. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your slicer is doing. Red is what we check first, blue is next.',
    items: {
      dead: {
        t: 'Won\'t start at all',
        s: ['switch', 'switchbox'],
        u: 'A guard interlock open, the switch, or wiring.',
        c: 'Check the plug, the breaker and every guard seated.',
      },
      hum: {
        t: 'Hums but won\'t spin',
        s: ['capacitor', 'motor'],
        u: 'A weak capacitor or a seized motor bearing.',
        c: 'Turn it off. Don\'t push the blade.',
      },
      slow: {
        t: 'Slows down in the meat',
        s: ['belt', 'pulley', 'hub'],
        u: 'A stretched or glazed belt slipping.',
        c: 'Listen for a squeal under load.',
      },
      ragged: {
        t: 'Ragged or torn slices',
        s: ['blade', 'sharpener'],
        u: 'A dull edge, or stones that no longer sharpen.',
        c: 'Sharpen per the label, then try again.',
      },
      uneven: {
        t: 'Uneven thickness',
        s: ['gauge', 'knob', 'arm'],
        u: 'Gauge linkage wear or carriage play.',
        c: 'Is the product tight under the grip?',
      },
      drag: {
        t: 'Carriage drags or jerks',
        s: ['rod', 'arm'],
        u: 'A dirty slide rod or worn carriage bushings.',
        c: 'Clean the rod and oil it lightly.',
      },
    },
  },
};
