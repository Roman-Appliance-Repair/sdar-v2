// Whirlpool built-in dishwasher (WDT / WDF / WDP families, the same platform KitchenAid, Maytag and
// JennAir dishwashers are built on). Three generated pictures with no brand marks: the tub with the
// door open and racks out (served x 40–1000, y 0–990: lower and middle spray arms, feed tube,
// cylindrical filter, heating element loop, dispenser, rinse aid cap, gasket, latch), the base from
// below (served x 120–910, y 80–880: circulation pump and motor, drain pump, inlet valve, diverter
// motor, drain hose; a small sticker blurred) and the sink cabinet (served x 40–1010, y 60–880: drain
// hose high loop, air gap, disposer inlet, supply valve). F#E# family keys, prices and facts from
// dishwasher-repair/whirlpool-error-codes, -not-draining, -not-cleaning and -not-drying.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const whirlpoolDishwasher: CutawayData = {
  slug: 'whirlpool-dishwasher',
  scope: 'wdw',
  imgPrefix: 'whirlpool-dishwasher',
  figLabel: 'FIG. 01 · Whirlpool dishwasher: the tub, the base from below, and the drain under the sink',
  views: [
    {
      key: 'tub', label: 'Tub · racks out',
      alt: 'A stainless built-in dishwasher with the door open flat and racks removed: a gray tub with a lower spray arm on the floor, a curved heating element loop around the sump, a round cylindrical mesh filter at the back of the floor, a vertical feed tube up the back wall to a middle spray arm, a detergent dispenser and a round rinse aid cap on the inside of the door, black gaskets along the tub sides and the latch at the top.',
      baseImage: '/images/guides/whirlpool-dishwasher/cutaway-tub',
      baseSize: [1440, 1485],
      viewBox: [40, 0, 960, 990],
      hidden: [
        { id: 'pFeed', d: 'M512,600 C512,450 512,350 512,260' },
        { id: 'pSpray', d: 'M300,600 C400,560 620,560 720,600' },
        { id: 'pHeat', d: 'M280,690 C300,620 720,620 745,690' },
      ],
      flows: [
        { id: 'fFeed', cls: 'cold', href: 'pFeed' },
        { id: 'fSpray', cls: 'cold', href: 'pSpray' },
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
      ],
      shapes: [
        '<polygon data-part="element" points="265,615 762,615 762,718 265,718"/>',
        '<polygon data-part="lowarm" points="290,575 730,575 730,640 290,640"/>',
        '<polygon data-part="filter" points="555,605 657,605 657,705 555,705"/>',
        '<polygon data-part="feed" points="490,40 535,40 535,570 490,570"/>',
        '<polygon data-part="midarm" points="305,242 720,242 720,280 305,280"/>',
        '<polygon data-part="dispenser" points="175,795 418,795 418,855 175,855"/>',
        '<polygon data-part="rinseaid" points="460,788 562,788 562,842 460,842"/>',
        '<polygon data-part="gasket" points="118,60 156,60 156,680 118,680"/>',
        '<polygon data-part="gasket" points="874,30 908,30 908,680 874,680"/>',
        '<polygon data-part="latch" points="470,4 545,4 545,36 470,36"/>',
      ].join('\n'),
      anchor: {
        element: [300, 690], lowarm: [380, 607], filter: [606, 655], feed: [512, 400], midarm: [400, 261],
        dispenser: [296, 825], rinseaid: [511, 815], gasket: [891, 400], latch: [507, 20],
      },
    },
    {
      key: 'base', label: 'Base · from below',
      alt: 'A built-in dishwasher tipped back with the bottom panel off, showing the base: a large round circulation pump and motor in the middle under the gray tub, a smaller drain pump beside it with a corrugated drain hose running up the left side, a brass water inlet valve in the upper left corner, a small diverter motor on the sump above the pump, and bundles of wiring along the right side.',
      baseImage: '/images/guides/whirlpool-dishwasher/cutaway-base',
      baseSize: [1185, 1200],
      viewBox: [120, 80, 790, 800],
      hidden: [
        { id: 'pIn', d: 'M215,360 C260,420 340,460 420,470' },
        { id: 'pDrain', d: 'M300,650 C250,620 220,560 215,420' },
      ],
      flows: [
        { id: 'fIn', cls: 'cold', href: 'pIn' },
        { id: 'fDrain', cls: 'vent', href: 'pDrain' },
      ],
      shapes: [
        '<polygon data-part="drainhose" points="195,405 240,405 240,700 300,760 390,760 390,790 300,790 205,720"/>',
        '<polygon data-part="inlet" points="172,312 252,312 252,405 172,405"/>',
        '<polygon data-part="diverter" points="452,335 568,335 568,432 452,432"/>',
        '<polygon data-part="washpump" points="405,500 612,500 612,722 405,722"/>',
        '<polygon data-part="drainpump" points="260,580 382,580 382,712 260,712"/>',
        '<polygon data-part="harness" points="600,340 850,340 850,640 735,640 600,470"/>',
      ].join('\n'),
      anchor: {
        drainhose: [218, 560], inlet: [212, 358], diverter: [510, 383], washpump: [508, 610], drainpump: [321, 646], harness: [760, 500],
      },
    },
    {
      key: 'sink', label: 'Under the sink',
      alt: 'An open sink base cabinet: a gray corrugated dishwasher drain hose comes through the left wall, climbs in a high loop clamped up under the countertop, runs to a chrome air gap fitting, and a black hose goes from the air gap to the side inlet of a garbage disposal; a braided supply line from a chrome shut-off valve heads toward the dishwasher.',
      baseImage: '/images/guides/whirlpool-dishwasher/cutaway-sink',
      baseSize: [1455, 1230],
      viewBox: [40, 60, 970, 820],
      hidden: [
        { id: 'pOut', d: 'M110,690 C200,640 200,300 230,190 C270,140 340,150 420,230 C470,280 500,300 540,280 C560,320 560,380 640,400 C700,410 740,400 760,395' },
        { id: 'pSup', d: 'M540,560 C540,470 480,380 380,380 C300,380 240,420 230,520' },
      ],
      flows: [
        { id: 'fOut', cls: 'vent', href: 'pOut' },
        { id: 'fSup', cls: 'cold', href: 'pSup' },
      ],
      shapes: [
        '<polygon data-part="dwhose" points="85,640 175,640 175,250 230,150 340,150 500,280 530,322 470,322 340,215 250,210 222,300 222,665 140,725 85,725"/>',
        '<polygon data-part="airgap" points="505,150 582,150 582,300 505,300"/>',
        '<polygon data-part="knockout" points="530,320 775,375 775,432 600,425 530,380"/>',
        '<polygon data-part="supply" points="228,375 400,368 540,408 548,525 505,525 500,425 400,395 245,420"/>',
        '<polygon data-part="shutoff" points="505,525 577,525 577,595 505,595"/>',
      ].join('\n'),
      anchor: {
        dwhose: [195, 470], airgap: [543, 225], knockout: [680, 405], supply: [400, 385], shutoff: [541, 560],
      },
    },
  ],
  controls: { start: 'Run a wash', steam: 'Won\'t drain', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Water in and spray' },
    { cls: 'h', text: 'Heat' },
    { cls: 'v', text: 'Drain water out' },
  ],
  idle: 'Tap any part on any of the three pictures, or run a wash and follow the water from the valve to the spray arms and out past the air gap.',
  lead: 'Two walk-throughs: how a Whirlpool fills, washes, dries and drains, and what to check when it won\'t drain.',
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
      b: 'A cylinder in the floor of the tub that catches food before the pump. Twist it out to clean it.',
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
      w: 'Current models show heating faults as F4E2 or F4E3; older ones as F7E1. Element or its thermostat $180 to $460.',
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
      w: 'Weak spray across both racks with the filter and arms clear: the pump, or a chopper jammed with glass or a pit. On current models a wash motor fault shows as F7E2. Pump work $260 to $520.',
    },
    drainpump: {
      c: 'Drain · technician',
      n: 'Drain pump',
      b: 'Pumps the water out through the drain hose, past a check valve.',
      w: 'Water standing with the filter, hose and air gap clear: the pump or a stuck check valve. On current models F9E2 is a drain motor error. $260 to $440.',
    },
    diverter: {
      c: 'Wash · technician',
      n: 'Diverter motor',
      b: 'Switches the water between the lower and upper spray arms.',
      w: 'One rack consistently dirty, or FAE4 on current models: the diverter. $300 to $560.',
    },
    inlet: {
      c: 'Fill · technician',
      n: 'Water inlet valve',
      b: 'Opens to let water in.',
      w: 'On current models F8E2 and F8E5 are fill valve faults. Check the supply valve is open first; then the valve, $240 to $380.',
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
      w: 'F1E1 and F6E1 point at the control; $480 to $820, and the last thing we reach for.',
    },
    dwhose: {
      c: 'Drain · you can check',
      n: 'Drain hose high loop',
      b: 'The hose should rise up under the counter before it drops to the drain.',
      w: 'A hose lying low lets sink water siphon back into the tub. Re-routing it into a high loop is free.',
    },
    airgap: {
      c: 'Drain · you can check',
      n: 'Air gap',
      b: 'The fitting at the sink that keeps drain water from flowing back. California kitchens often use one.',
      w: 'Water spitting out of it at the sink means it\'s clogged. Pull the cap and clear it.',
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
      w: 'H2O on the display is often just this valve turned off after other plumbing work.',
    },
  },
  brew: [
    {
      t: `The door ${t('latch', 'latch')} confirms closed; the ${t('inlet', 'inlet valve')} lets water in from the ${t('shutoff', 'supply')}.`,
      cool: ['latch', 'inlet', 'shutoff'], flows: ['fIn', 'fSup'], view: 'base',
      s: 'H2O means no water reached the tub.',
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
      s: 'Heating codes: F4E2 / F4E3 on current models.',
    },
    {
      t: `The ${t('drainpump', 'drain pump')} sends the water up the ${t('dwhose', 'high loop')}, through the ${t('airgap', 'air gap')} and into the ${t('knockout', 'disposal')}.`,
      sc: 'A flat, kinked hose: water comes back.',
      cool: ['drainpump', 'dwhose', 'airgap', 'knockout'], flows: ['fOut', 'fDrain'], view: 'sink',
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
      t: `Look under the sink: a ${t('dwhose', 'high loop')}, no kinks, and a clear ${t('airgap', 'air gap')}.`,
      glow: ['dwhose', 'airgap'], view: 'sink',
      s: 'Water spitting at the air gap means it\'s clogged.',
    },
    {
      t: `Everything clear and water still stands: the ${t('drainpump', 'drain pump')} or its check valve.`,
      glow: ['drainpump'], view: 'base',
      s: 'F9E1 is a long drain; F9E2 a drain motor error. $260 to $440.',
    },
    {
      t: `Drains but the dishes are dirty: the ${t('lowarm', 'spray arms')}, then the ${t('washpump', 'circulation pump')}.`,
      glow: ['lowarm', 'washpump'], view: 'base',
      s: 'Don\'t pull the pump or open the control yourself.',
    },
  ],
  done: {
    brew: 'Filled, washed, heated and drained. Tap any part, or see what to check when it won\'t drain.',
    brewsc: 'That is a Whirlpool after years of loads and hard water. Turn the mode off to compare.',
    steam: 'Filter, knockout plug, hose and air gap, then the pump: so you don\'t pay for a pump you don\'t need. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Whirlpool is doing. Red is what we check first, blue is next.',
    items: {
      drain: {
        t: 'Won\'t drain',
        s: ['filter', 'knockout', 'dwhose', 'airgap', 'drainpump'],
        u: 'The filter, then the hose, air gap or knockout plug, then the drain pump.',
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
        t: 'Won\'t fill (H2O)',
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
