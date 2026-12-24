// Amana built-in dishwasher (front-control value line). Three generated pictures: the tub with the door
// open and racks out (served x 60–980, y 90–1020), the base from below (x 150–880, y 40–780) and the sink
// cabinet (x 160–1020, y 260–960: drain hose high loop into the disposer, supply line, shutoff; no air gap
// in this kitchen). Facts from brands/amana-dishwasher-repair; prices at the higher of our Amana and
// dishwasher pages (owner ruling 2026-12-23). No code table: none verified for Amana dishwashers. Logos
// left as generated (owner ruling 2026-12-24).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const amanaDishwasher: CutawayData = {
  slug: 'amana-dishwasher',
  scope: 'adw',
  imgPrefix: 'amana-dishwasher',
  figLabel: 'FIG. 01 · Amana dishwasher: the tub, the base from below, and the drain under the sink',
  views: [
    {
      key: 'tub', label: 'Tub · racks out',
      alt: 'A white built-in dishwasher between oak cabinets with the door open flat and the racks out: a gray tub, a black lower spray arm over a round mesh filter, a metal heating element loop around the floor, a feed tube up the back wall to a middle spray arm, a detergent cup and a rinse aid cap on the door, a black gasket around the opening and the latch at the top.',
      baseImage: '/images/guides/amana-dishwasher/cutaway-tub',
      baseSize: [1380, 1395],
      viewBox: [60, 90, 920, 930],
      hidden: [
        { id: 'pFeed', d: 'M512,560 C512,450 512,350 512,270' },
        { id: 'pSpray', d: 'M420,520 C500,560 600,610 650,650' },
        { id: 'pHeat', d: 'M320,600 C330,540 690,540 705,600' },
      ],
      flows: [
        { id: 'fFeed', cls: 'cold', href: 'pFeed' },
        { id: 'fSpray', cls: 'cold', href: 'pSpray' },
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
      ],
      shapes: [
        '<polygon data-part="element" points="315,525 708,525 708,680 315,680"/>',
        '<polygon data-part="filter" points="385,572 640,572 640,690 385,690"/>',
        '<polygon data-part="lowarm" points="410,515 450,510 662,640 632,664"/>',
        '<polygon data-part="feed" points="488,280 535,280 535,520 488,520"/>',
        '<polygon data-part="midarm" points="350,248 668,248 668,276 350,276"/>',
        '<polygon data-part="dispenser" points="175,875 330,875 330,1010 175,1010"/>',
        '<polygon data-part="rinseaid" points="332,875 448,875 448,975 332,975"/>',
        '<polygon data-part="gasket" points="145,130 210,130 210,715 145,715"/>',
        '<polygon data-part="gasket" points="838,130 885,130 885,715 838,715"/>',
        '<polygon data-part="latch" points="476,106 536,106 536,128 476,128"/>',
      ].join('\n'),
      anchor: {
        element: [335, 600], filter: [470, 640], lowarm: [540, 588], feed: [512, 400], midarm: [420, 262], dispenser: [252, 942], rinseaid: [390, 920], gasket: [862, 420], latch: [506, 117],
      },
    },
    {
      key: 'base', label: 'Base · from below',
      alt: 'A built-in dishwasher tipped onto its back on a garage floor with the bottom panel off: a large round circulation pump and motor in the middle under the gray tub, a smaller drain pump beside it with a corrugated drain hose, a brass water inlet valve at the front corner, a small diverter motor and a wiring harness down the left.',
      baseImage: '/images/guides/amana-dishwasher/cutaway-base',
      baseSize: [1095, 1110],
      viewBox: [150, 40, 730, 740],
      hidden: [
        { id: 'pIn', d: 'M352,693 C400,640 450,600 480,560' },
        { id: 'pDrain', d: 'M650,640 C720,600 760,560 760,480 C740,420 660,380 620,360' },
      ],
      flows: [
        { id: 'fIn', cls: 'cold', href: 'pIn' },
        { id: 'fDrain', cls: 'vent', href: 'pDrain' },
      ],
      shapes: [
        '<polygon data-part="drainhose" points="590,355 650,355 775,520 770,650 700,690 690,640 722,560 640,420"/>',
        '<polygon data-part="inlet" points="308,648 398,648 398,738 308,738"/>',
        '<polygon data-part="diverter" points="245,455 342,455 342,542 245,542"/>',
        '<polygon data-part="washpump" points="395,430 625,430 625,640 395,640"/>',
        '<polygon data-part="drainpump" points="598,572 702,572 702,700 598,700"/>',
        '<polygon data-part="harness" points="225,340 380,340 380,372 272,382 262,690 228,690"/>',
      ].join('\n'),
      anchor: {
        drainhose: [740, 560], inlet: [352, 693], diverter: [293, 498], washpump: [510, 535], drainpump: [650, 636], harness: [245, 520],
      },
    },
    {
      key: 'sink', label: 'Under the sink',
      alt: 'An open white sink base cabinet: a gray corrugated dishwasher drain hose comes through the left wall, loops up high under the counter and connects to the side inlet of a black garbage disposer; a braided supply line runs from a chrome shutoff valve with a red handle.',
      baseImage: '/images/guides/amana-dishwasher/cutaway-sink',
      baseSize: [1290, 1050],
      viewBox: [160, 260, 860, 700],
      hidden: [
        { id: 'pOut', d: 'M260,600 C300,560 340,420 360,330 C420,300 520,340 600,440' },
        { id: 'pSup', d: 'M550,760 C520,720 480,700 420,660' },
      ],
      flows: [
        { id: 'fOut', cls: 'vent', href: 'pOut' },
        { id: 'fSup', cls: 'cold', href: 'pSup' },
      ],
      shapes: [
        '<polygon data-part="dwhose" points="322,298 470,298 600,440 600,500 525,495 425,385 382,350 352,470 338,640 300,682 234,682 232,556 300,604 318,450"/>',
        '<polygon data-part="knockout" points="572,375 622,375 622,500 572,500"/>',
        '<polygon data-part="supply" points="362,560 398,520 422,640 515,742 548,742 548,772 500,772 378,690"/>',
        '<polygon data-part="shutoff" points="488,705 612,705 612,815 488,815"/>',
      ].join('\n'),
      anchor: {
        dwhose: [430, 330], knockout: [597, 437], supply: [430, 680], shutoff: [552, 760],
      },
    },
  ],
  controls: { start: 'Run a wash', steam: 'Won\'t drain', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Water in and spray' },
    { cls: 'h', text: 'Heat' },
    { cls: 'v', text: 'Drain water out' },
  ],
  idle: 'Tap any part on any of the three pictures, or run a wash and follow the water from the valve to the spray arms and out into the disposer.',
  lead: 'Two walk-throughs: how an Amana fills, washes, dries and drains, and what to check when it won\'t drain.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years of loads and hard water.',
  },
  scale: {
    part: 'filter',
    on: 'Years-later mode: tap the filter, the lower spray arm, the heating element or the drain hose to see good next to years of use.',
    off: 'Back to a well-kept dishwasher.',
  },
  negParts: ['filter', 'lowarm', 'element', 'dwhose'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    filter: 'A filter that was never cleaned: food, grease and glass. Slow drains, dirty dishes, a smell.',
    lowarm: 'Spray holes plugged with scale and food. The bottom rack stops getting clean.',
    element: 'A heating element crusted with scale and burned through. Dishes come out wet.',
    dwhose: 'A drain hose lying flat and kinked behind a bucket. Dirty water siphons back or won\'t leave.',
  },
  parts: {
    filter: {
      c: 'Wash · you can check',
      n: 'Filter',
      b: 'A round mesh filter in the floor of the tub that catches food before the pump. Twist it out to clean it.',
      w: 'On filter models a skipped cleaning is the number-one cause of slow drains and dirty dishes. Rinse it under the tap; mind the broken glass in the sump.',
    },
    lowarm: {
      c: 'Wash · you can check',
      n: 'Lower spray arm',
      b: 'Spins on the floor and sprays the bottom rack.',
      w: 'Plugged holes or an arm that won\'t spin: the bottom rack comes out dirty. Clear the holes, check nothing on the rack blocks it.',
    },
    midarm: {
      c: 'Wash · you can check',
      n: 'Middle spray arm',
      b: 'Sprays the upper rack, fed through the tube on the back wall.',
      w: 'One rack clean, the other not, with both arms clear and spinning: the diverter is next.',
    },
    feed: {
      c: 'Wash',
      n: 'Feed tube',
      b: 'Carries water from the pump up to the middle and top arms.',
      w: 'The rack has to dock with it; a rack pushed in crooked starves the upper arm.',
    },
    element: {
      c: 'Heat · technician',
      n: 'Heating element',
      b: 'Heats the water and dries the load on heated-dry cycles.',
      w: 'Wet dishes or a cool wash with Heated Dry on: the element or its thermostat, $240 to $460.',
    },
    dispenser: {
      c: 'Door · you can check',
      n: 'Detergent dispenser',
      b: 'Opens mid-cycle to release the detergent.',
      w: 'Pod still in it at the end: something on the rack blocked the door, or the dispenser isn\'t opening.',
    },
    rinseaid: {
      c: 'Door · you can check',
      n: 'Rinse aid cap',
      b: 'Rinse aid helps water sheet off so dishes dry.',
      w: 'Keep it full. Wet dishes are often an empty reservoir or Heated Dry switched off, both free.',
    },
    gasket: {
      c: 'Door · you can check',
      n: 'Tub gasket',
      b: 'Seals the door against the tub.',
      w: 'Wipe food and film off it; a torn one leaks at the door.',
    },
    latch: {
      c: 'Door · technician',
      n: 'Door latch and switch',
      b: 'Tells the control the door is shut.',
      w: 'A cycle that won\'t start with the door shut: the latch and switch, $260 to $440.',
    },
    washpump: {
      c: 'Wash · technician',
      n: 'Circulation pump and motor',
      b: 'Gives the spray its pressure.',
      w: 'Weak spray across both racks with the filter and arms clear: the pump, or a chopper jammed with glass or a pit. Pump work $260 to $520.',
    },
    drainpump: {
      c: 'Drain · technician',
      n: 'Drain pump',
      b: 'Pumps the water out through the drain hose, past a check valve.',
      w: 'Water standing with the filter and hose clear: the pump or a stuck check valve. $260 to $440.',
    },
    diverter: {
      c: 'Wash · technician',
      n: 'Diverter motor',
      b: 'Switches the water between the lower and upper spray arms.',
      w: 'One rack consistently dirty with both arms clear: the diverter. $300 to $560.',
    },
    inlet: {
      c: 'Fill · technician',
      n: 'Water inlet valve',
      b: 'Opens to let water in.',
      w: 'No water in the tub: check the supply valve is open first; then the valve, $240 to $380.',
    },
    drainhose: {
      c: 'Drain · you can check',
      n: 'Drain hose',
      b: 'Runs from the drain pump to the sink.',
      w: 'A kink behind the machine or under the sink slows the drain.',
    },
    harness: {
      c: 'Controls · technician',
      n: 'Wiring and control',
      b: 'Connects the pumps, valve and sensors to the control in the door.',
      w: 'A dead panel or a cycle that stops at random; the control is $480 to $820, and the last thing we reach for.',
    },
    dwhose: {
      c: 'Drain · you can check',
      n: 'Drain hose high loop',
      b: 'The hose should rise up under the counter before it drops to the drain.',
      w: 'A hose lying low lets sink water siphon back into the tub. Re-routing it into a high loop is free.',
    },
    knockout: {
      c: 'Drain · you can check',
      n: 'Disposal inlet',
      b: 'Where the dishwasher drains into the garbage disposal.',
      w: 'New disposal and the dishwasher won\'t drain: the knockout plug inside this port was never removed.',
    },
    supply: {
      c: 'Fill · you can check',
      n: 'Supply line',
      b: 'Brings hot water to the dishwasher.',
      w: 'A kink here starves the fill.',
    },
    shutoff: {
      c: 'Fill · you can check',
      n: 'Shut-off valve',
      b: 'Turns the water to the dishwasher on and off.',
      w: 'No fill right after other plumbing work is often just this valve left off.',
    },
  },
  brew: [
    {
      t: `The door ${t('latch', 'latch')} confirms closed; the ${t('inlet', 'inlet valve')} lets water in from the ${t('shutoff', 'supply')}.`,
      cool: ['latch', 'inlet', 'shutoff'], flows: ['fIn', 'fSup'], view: 'base',
      s: 'No hum of water after a minute means no fill.',
    },
    {
      t: `The ${t('washpump', 'circulation pump')} pushes water to the ${t('lowarm', 'lower arm')} and up the ${t('feed', 'feed tube')}; the ${t('diverter', 'diverter')} switches racks.`,
      sc: 'Plugged holes: the bottom rack stays dirty.',
      cool: ['washpump', 'lowarm', 'feed', 'midarm', 'diverter'], flows: ['fFeed', 'fSpray'], view: 'tub',
      s: 'The dispenser opens partway through.',
    },
    {
      t: `Food is caught by the ${t('filter', 'filter')} so the pump only recirculates clean water.`,
      sc: 'A packed filter: slow drains and grit on the glasses.',
      cool: ['filter'], view: 'tub',
      s: 'Twist it out and rinse it once a month.',
    },
    {
      t: `The ${t('element', 'element')} heats the water and, with Heated Dry on, dries the load; ${t('rinseaid', 'rinse aid')} helps.`,
      sc: 'A burned-out element: wet dishes, cooler wash.',
      glow: ['element'], cool: ['rinseaid'], flows: ['fHeat'], view: 'tub',
      s: 'The element sits in plain sight on the floor.',
    },
    {
      t: `The ${t('drainpump', 'drain pump')} sends the water up the ${t('dwhose', 'high loop')} and into the ${t('knockout', 'disposal')}.`,
      sc: 'A flat, kinked hose: water comes back.',
      cool: ['drainpump', 'dwhose', 'knockout'], flows: ['fOut', 'fDrain'], view: 'sink',
      s: 'The loop keeps sink water from siphoning back.',
    },
  ],
  steam: [
    {
      t: `Water standing in the tub: start with the ${t('filter', 'filter')}.`,
      glow: ['filter'], view: 'tub',
      s: 'Bail it out with a cup, twist the filter out, rinse it. The single most common fix.',
    },
    {
      t: `New garbage disposal? Check the ${t('knockout', 'knockout plug')} came out of the inlet.`,
      glow: ['knockout'], view: 'sink',
      s: 'A brand-new install that has never drained right is almost always this.',
    },
    {
      t: `Look under the sink: a ${t('dwhose', 'high loop')} and no kinks.`,
      glow: ['dwhose'], view: 'sink',
      s: 'If you have an air gap at the sink, water spitting from it means it\'s clogged.',
    },
    {
      t: `Everything clear and water still stands: the ${t('drainpump', 'drain pump')} or its check valve.`,
      glow: ['drainpump'], view: 'base',
      s: '$260 to $440.',
    },
    {
      t: `Drains but the dishes are dirty: the ${t('lowarm', 'spray arms')}, then the ${t('washpump', 'circulation pump')}.`,
      glow: ['lowarm', 'washpump'], view: 'base',
      s: 'Don\'t pull the pump or open the control yourself.',
    },
  ],
  done: {
    brew: 'Filled, washed, heated and drained. Tap any part, or see what to check when it won\'t drain.',
    brewsc: 'That is an Amana after years of loads and hard water. Turn the mode off to compare.',
    steam: 'Filter, knockout plug and hose, then the pump: so you don\'t pay for a pump you don\'t need. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Amana is doing. Red is what we check first, blue is next.',
    items: {
      drain: {
        t: 'Won\'t drain',
        s: ['filter', 'knockout', 'dwhose', 'drainpump'],
        u: 'The filter, then the hose or knockout plug, then the drain pump.',
        c: 'Clean the filter and check the hose under the sink.',
      },
      dirty: {
        t: 'Dishes not clean',
        s: ['filter', 'lowarm', 'midarm', 'washpump', 'diverter'],
        u: 'A dirty filter or plugged arms, then the pump or diverter.',
        c: 'Clean the filter, clear the arm holes, run a cleaner cycle.',
      },
      onerack: {
        t: 'One rack dirty',
        s: ['midarm', 'lowarm', 'diverter'],
        u: 'A blocked arm on that rack, then the diverter.',
        c: 'Spin each arm by hand; nothing on the rack should hit it.',
      },
      wet: {
        t: 'Dishes wet',
        s: ['rinseaid', 'element'],
        u: 'Heated Dry off or rinse aid empty, then the element or its thermostat.',
        c: 'Turn on Heated Dry and fill the rinse aid.',
      },
      nofill: {
        t: 'Won\'t fill',
        s: ['shutoff', 'supply', 'inlet'],
        u: 'The supply valve off or a kinked line, then the inlet valve.',
        c: 'Open the valve under the sink.',
      },
      nostart: {
        t: 'Won\'t start',
        s: ['latch'],
        u: 'The door latch and switch.',
        c: 'Make sure nothing keeps the door from closing fully.',
      },
      leak: {
        t: 'Leaks at the door',
        s: ['gasket', 'lowarm'],
        u: 'A dirty or torn gasket, or suds from the wrong detergent.',
        c: 'Wipe the gasket; use dishwasher detergent only.',
      },
      smell: {
        t: 'Smells',
        s: ['filter', 'dwhose'],
        u: 'A dirty filter, or sink water siphoning back through a low hose.',
        c: 'Clean the filter and make sure the hose loops up.',
      },
    },
  },
};
