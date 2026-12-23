// KitchenAid built-in dishwasher (KDTE / KDTM / KDPE families, stainless tub, third rack). Three
// generated pictures with no brand marks: the racks with the door open (served x 140–900, y 0–1000:
// third rack, upper rack, middle spray arm, feed tube, lower rack, dispenser, gaskets, latch), the
// tub floor from above (served x 100–940, y 170–730: two-part filter, lower spray arm, sump, feed
// tube), and the base from below (served x 100–930, y 200–920: circulation pump and motor, drain
// pump, diverter motor, inlet valve, drain hose, wiring). Codes from producthelp.kitchenaid.com /
// producthelp.whirlpool.com (read 2026-12-23); prices from brands/kitchenaid-dishwasher-repair.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const kitchenaidDishwasher: CutawayData = {
  slug: 'kitchenaid-dishwasher',
  scope: 'kdw',
  imgPrefix: 'kitchenaid-dishwasher',
  figLabel: 'FIG. 01 · KitchenAid dishwasher: three racks, the tub floor, and the base from below',
  views: [
    {
      key: 'racks', label: 'Three racks',
      alt: 'A stainless-tub built-in dishwasher with the door open flat and three empty racks pulled out: a shallow third rack for cutlery at the very top, the upper rack with fold-down tines and a gray spray arm under it, the lower rack resting toward the door, a feed tube up the back wall, the detergent dispenser on the door, gaskets along the tub sides and the latch at the top.',
      baseImage: '/images/guides/kitchenaid-dishwasher/cutaway-racks',
      baseSize: [1140, 1500],
      viewBox: [140, 0, 760, 1000],
      hidden: [
        { id: 'pFeed', d: 'M512,520 C512,470 512,430 512,380' },
        { id: 'pMid', d: 'M330,375 C420,360 600,360 700,375' },
      ],
      flows: [
        { id: 'fFeed', cls: 'cold', href: 'pFeed' },
        { id: 'fMid', cls: 'cold', href: 'pMid' },
      ],
      shapes: [
        '<polygon data-part="uprack" points="195,155 830,155 830,345 195,345"/>',
        '<polygon data-part="thirdrack" points="230,50 810,50 810,130 230,130"/>',
        '<polygon data-part="midarm" points="315,350 712,350 712,402 315,402"/>',
        '<polygon data-part="feed" points="482,405 545,405 545,520 482,520"/>',
        '<polygon data-part="lowrack" points="160,525 865,525 865,780 160,780"/>',
        '<polygon data-part="dispenser" points="218,785 450,785 450,842 218,842"/>',
        '<polygon data-part="gasket" points="188,30 214,30 214,560 188,560"/>',
        '<polygon data-part="gasket" points="812,30 838,30 838,560 812,560"/>',
        '<polygon data-part="latch" points="470,6 555,6 555,32 470,32"/>',
      ].join('\n'),
      anchor: {
        thirdrack: [300, 90], uprack: [260, 250], midarm: [400, 376], feed: [512, 460], lowrack: [300, 650],
        dispenser: [334, 813], gasket: [825, 300], latch: [512, 19],
      },
    },
    {
      key: 'floor', label: 'Tub floor',
      alt: 'Looking down into the floor of a stainless dishwasher tub with the racks out: a cylindrical fine-mesh filter with a dark twist handle standing in an oval perforated coarse filter plate, a gray lower spray arm across the floor on its hub over the sump, and the bottom of the feed tube on the back wall.',
      baseImage: '/images/guides/kitchenaid-dishwasher/cutaway-floor',
      baseSize: [1260, 840],
      viewBox: [100, 170, 840, 560],
      hidden: [
        { id: 'pArm', d: 'M160,460 C400,500 650,560 880,600' },
        { id: 'pSump', d: 'M300,420 C400,470 460,520 510,580' },
      ],
      flows: [
        { id: 'fArm', cls: 'cold', href: 'pArm' },
        { id: 'fSump', cls: 'vent', href: 'pSump' },
      ],
      shapes: [
        '<polygon data-part="coarse" points="230,325 780,325 780,495 230,495"/>',
        '<polygon data-part="filter" points="425,270 605,270 605,470 425,470"/>',
        '<polygon data-part="sump" points="410,535 612,535 612,642 410,642"/>',
        '<polygon data-part="lowarm" points="135,435 905,578 900,632 135,487"/>',
        '<polygon data-part="feed" points="475,172 545,172 545,268 475,268"/>',
      ].join('\n'),
      anchor: {
        coarse: [320, 410], filter: [515, 370], sump: [520, 615], lowarm: [760, 580], feed: [510, 220],
      },
    },
    {
      key: 'base', label: 'Base · from below',
      alt: 'A built-in dishwasher tipped back with the bottom panel off, showing the base: a large round circulation pump and motor at the top center, a smaller drain pump to its right, a round diverter motor below the pump, a brass water inlet valve in the lower left corner with a copper fill line, a corrugated gray drain hose looping up the left side, and wiring along the right side inside a galvanized frame.',
      baseImage: '/images/guides/kitchenaid-dishwasher/cutaway-base',
      baseSize: [1245, 1080],
      viewBox: [100, 200, 830, 720],
      hidden: [
        { id: 'pIn', d: 'M270,780 C350,800 420,820 520,820' },
        { id: 'pOut', d: 'M750,600 C650,560 450,420 330,400 C240,420 210,520 240,700' },
      ],
      flows: [
        { id: 'fIn', cls: 'cold', href: 'pIn' },
        { id: 'fOut', cls: 'vent', href: 'pOut' },
      ],
      shapes: [
        '<polygon data-part="harness" points="705,350 852,350 852,872 530,872 530,842 705,720"/>',
        '<polygon data-part="drainhose" points="175,350 435,350 435,750 385,750 385,450 300,410 235,440 235,640 280,700 250,725 175,620"/>',
        '<polygon data-part="washpump" points="410,350 665,350 665,630 410,630"/>',
        '<polygon data-part="drainpump" points="690,510 815,510 815,690 690,690"/>',
        '<polygon data-part="diverter" points="440,650 625,650 625,800 440,800"/>',
        '<polygon data-part="inlet" points="205,718 340,718 340,832 205,832"/>',
      ].join('\n'),
      anchor: {
        drainhose: [210, 500], washpump: [538, 490], drainpump: [752, 600], diverter: [532, 725], inlet: [272, 775], harness: [820, 450],
      },
    },
  ],
  controls: { start: 'Run a wash', steam: 'Won\'t drain', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Water in and spray' },
    { cls: 'v', text: 'Water going out' },
  ],
  idle: 'Tap any part on any of the three pictures, or run a wash and follow the water from the valve to the three levels of racks and out through the drain pump.',
  lead: 'Two walk-throughs: how a KitchenAid fills, washes and drains, and what to check when it won\'t drain.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years of daily loads.',
  },
  scale: {
    part: 'filter',
    on: 'Years-later mode: tap the filter, the lower spray arm, the third rack or the dispenser to see good next to years of use.',
    off: 'Back to a well-kept dishwasher.',
  },
  negParts: ['filter', 'lowarm', 'thirdrack', 'dispenser'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    filter: 'Both filter parts packed with food, grease and glass. Slow drains, grit on glasses, a smell.',
    lowarm: 'Spray holes plugged with scale and food. The bottom rack stops coming out clean.',
    thirdrack: 'A cracked roller and a broken rail stop. The third rack sags and won\'t slide.',
    dispenser: 'A lid that sticks on caked detergent. The pod is still there at the end of the cycle.',
  },
  parts: {
    thirdrack: {
      c: 'Racks · you can check',
      n: 'Third rack',
      b: 'The shallow top rack for cutlery, serving spoons and espresso cups.',
      w: 'Rollers, rails and tine-adjust hardware wear at 5 to 8 years on daily use. Rail and roller $160 to $240, tine-adjust $140 to $240, rack hanger $120 to $200.',
    },
    uprack: {
      c: 'Racks · you can check',
      n: 'Upper rack',
      b: 'Holds glasses and bowls; it docks with the feed tube at the back.',
      w: 'Pushed in crooked, it misses the feed tube and the middle arm gets no water.',
    },
    midarm: {
      c: 'Wash · you can check',
      n: 'Middle spray arm',
      b: 'Under the upper rack, fed through the tube on the back wall.',
      w: 'Upper rack dirty with the lower one clean: check this arm spins and nothing hangs down into it.',
    },
    feed: {
      c: 'Wash',
      n: 'Feed tube',
      b: 'Carries water from the pump up to the middle arm and the top of the tub.',
      w: 'A tall pan in the lower rack can block it.',
    },
    lowrack: {
      c: 'Racks · you can check',
      n: 'Lower rack',
      b: 'Pots, plates and pans.',
      w: 'A handle sticking down stops the lower arm from turning, and the bottom rack comes out dirty.',
    },
    dispenser: {
      c: 'Door · you can check',
      n: 'Detergent dispenser',
      b: 'Opens partway through the wash to release the detergent.',
      w: 'Pod still there at the end: a dish blocking the lid, caked detergent, or the dispenser not opening.',
    },
    gasket: {
      c: 'Door · you can check',
      n: 'Tub gasket',
      b: 'Seals the door against the tub.',
      w: 'Wipe off food and film. A torn one leaks at the door; $240 to $400.',
    },
    latch: {
      c: 'Door · technician',
      n: 'Door latch and switch',
      b: 'Tells the control the door is shut.',
      w: 'A cycle that won\'t start or stops mid-wash with the door closed: the latch and switch, $200 to $320.',
    },
    filter: {
      c: 'Wash · you can check',
      n: 'Fine filter',
      b: 'The mesh cylinder with the twist handle. It catches what the coarse plate lets through.',
      w: 'KitchenAid tubs are quiet, so most owners never know there is a filter. Twist it out, rinse it, put it back. The single most common fix for slow drains.',
    },
    coarse: {
      c: 'Wash · you can check',
      n: 'Coarse filter plate',
      b: 'The perforated plate around the cylinder; it stops bigger pieces.',
      w: 'Lift it out with the cylinder and rinse it. Watch for broken glass underneath.',
    },
    sump: {
      c: 'Wash · technician',
      n: 'Sump',
      b: 'The well under the filter where the water collects for the pumps.',
      w: 'Water left here after a cycle points back at the filter, the hose or the drain pump.',
    },
    lowarm: {
      c: 'Wash · you can check',
      n: 'Lower spray arm',
      b: 'Spins on the floor and sprays the lower rack.',
      w: 'Plugged holes or an arm that won\'t spin: the bottom rack stays dirty. Clear the holes with a toothpick.',
    },
    washpump: {
      c: 'Wash · technician',
      n: 'Circulation pump and motor',
      b: 'Gives the spray its pressure.',
      w: 'Weak spray on every rack with the filter and arms clear. Whirlpool lists a wash motor error as F7E2. Pump $420 to $620.',
    },
    drainpump: {
      c: 'Drain · technician',
      n: 'Drain pump',
      b: 'Pumps the dirty water out through the drain hose, past a check valve.',
      w: 'F9E1 is a long drain, F9E2 a drain motor error. Filter, hose, knockout plug and air gap first; then the pump, $240 to $360.',
    },
    diverter: {
      c: 'Wash · technician',
      n: 'Diverter motor',
      b: 'Switches the water between the lower arm and the upper levels.',
      w: 'One level consistently dirty with clear arms, or FAE4 on the display: the diverter.',
    },
    inlet: {
      c: 'Fill · technician',
      n: 'Water inlet valve',
      b: 'Opens to let hot water in through the fill line.',
      w: 'F8E2 is a fill valve electric error, F8E5 a valve stuck open. H2O means no water: check the supply valve under the sink first. Valve $240 to $380.',
    },
    drainhose: {
      c: 'Drain · you can check',
      n: 'Drain hose',
      b: 'Runs from the drain pump to the sink, looping up under the counter.',
      w: 'A kink behind the machine, a hose lying low, or a new disposal with the knockout plug still in: the water won\'t leave.',
    },
    harness: {
      c: 'Controls · technician',
      n: 'Wiring and control',
      b: 'Connects the pumps, valve and sensors to the control in the door.',
      w: 'F2E2 is a control communication error; on 2014 to 2019 KitchenAid models it is often the user interface board. Board $380 to $580.',
    },
  },
  brew: [
    {
      t: `The ${t('latch', 'latch')} confirms the door is shut and the ${t('inlet', 'inlet valve')} lets hot water in.`,
      cool: ['latch', 'inlet'], flows: ['fIn'], view: 'base',
      s: 'H2O on the display means no water arrived.',
    },
    {
      t: `The ${t('washpump', 'circulation pump')} sprays the ${t('lowarm', 'lower arm')}; the ${t('diverter', 'diverter')} sends water up the ${t('feed', 'feed tube')}.`,
      sc: 'Plugged holes: the lower rack stays dirty.',
      cool: ['washpump', 'lowarm', 'diverter'], flows: ['fArm'], view: 'floor',
      s: 'The dispenser opens partway through.',
    },
    {
      t: `Water reaches the ${t('midarm', 'middle arm')} under the ${t('uprack', 'upper rack')} and the ${t('thirdrack', 'third rack')} above it.`,
      sc: 'A sagging third rack can block the spray at the top.',
      cool: ['midarm', 'uprack', 'thirdrack', 'feed'], flows: ['fFeed', 'fMid'], view: 'racks',
      s: 'Nothing on the racks should touch a spray arm.',
    },
    {
      t: `The ${t('coarse', 'coarse plate')} and the ${t('filter', 'fine filter')} catch the food before it returns to the ${t('sump', 'sump')}.`,
      sc: 'Both filter parts packed: slow drains and grit.',
      cool: ['coarse', 'filter', 'sump'], flows: ['fSump'], view: 'floor',
      s: 'Rinse them once a month.',
    },
    {
      t: `The ${t('drainpump', 'drain pump')} sends the water out through the ${t('drainhose', 'drain hose')}.`,
      sc: 'A kinked hose: water stands in the tub.',
      cool: ['drainpump', 'drainhose'], flows: ['fOut'], view: 'base',
      s: 'F9E1 if it takes too long.',
    },
  ],
  steam: [
    {
      t: `Water in the bottom: lift out the ${t('filter', 'fine filter')} and the ${t('coarse', 'coarse plate')}.`,
      glow: ['filter', 'coarse'], view: 'floor',
      s: 'Bail the water out with a cup first. Rinse both; mind the glass in the sump.',
    },
    {
      t: `Check the ${t('drainhose', 'drain hose')}: no kinks, a high loop under the counter.`,
      glow: ['drainhose'], view: 'base',
      s: 'New garbage disposal? Make sure the knockout plug was removed. Clogged air gap? Clear it.',
    },
    {
      t: `Look for a ${t('lowrack', 'rack')} or pan that kept the ${t('lowarm', 'lower arm')} from turning.`,
      glow: ['lowrack', 'lowarm'], view: 'floor',
      s: 'Dirty dishes and a slow drain often come together.',
    },
    {
      t: `Everything clear and water still stands: the ${t('drainpump', 'drain pump')} or its check valve.`,
      glow: ['drainpump'], view: 'base',
      s: 'F9E2 is a drain motor error. Pump $240 to $360.',
    },
    {
      t: `Tried all of it? Cut power for 30 seconds to clear the code, then run a short cycle.`,
      glow: ['harness'], view: 'base',
      s: 'If F9E1 comes back on a clean drain path, it is a service call.',
    },
  ],
  done: {
    brew: 'Filled, washed and drained, three racks deep. Tap any part, or see what to check when it won\'t drain.',
    brewsc: 'That is a KitchenAid after years of daily loads. Turn the mode off to compare.',
    steam: 'Filter, hose, plug and air gap before the pump: so you don\'t pay for a pump you don\'t need. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your KitchenAid is doing. Red is what we check first, blue is next.',
    items: {
      drain: {
        t: 'Won\'t drain (F9E1)',
        s: ['filter', 'coarse', 'drainhose', 'drainpump'],
        u: 'The filter, then the hose, knockout plug or air gap, then the drain pump.',
        c: 'Rinse both filter parts and check the hose under the sink.',
      },
      dirty: {
        t: 'Dishes not clean',
        s: ['filter', 'lowarm', 'midarm', 'washpump', 'diverter'],
        u: 'A dirty filter or plugged arms, then the pump or the diverter.',
        c: 'Rinse the filter, clear the arm holes, check nothing blocks an arm.',
      },
      toprack: {
        t: 'Third rack sticks',
        s: ['thirdrack'],
        u: 'Worn rollers, a broken rail stop or a cracked hanger.',
        c: 'Look for a missing roller or a rail end that snapped off.',
      },
      upper: {
        t: 'Upper rack dirty',
        s: ['uprack', 'midarm', 'feed', 'diverter'],
        u: 'The rack not docked with the feed tube, a blocked middle arm, then the diverter.',
        c: 'Push the upper rack straight in until it seats.',
      },
      wet: {
        t: 'Dishes wet',
        s: ['dispenser', 'harness'],
        u: 'Rinse aid empty or the dry option off, then the heating element (F4E2 / F4E3).',
        c: 'Fill the rinse aid and choose a heated dry option.',
      },
      nofill: {
        t: 'Won\'t fill (H2O)',
        s: ['inlet'],
        u: 'The supply valve under the sink, then the inlet valve (F8E2).',
        c: 'Open the valve under the sink.',
      },
      pod: {
        t: 'Pod left in',
        s: ['dispenser', 'lowrack'],
        u: 'A tall dish blocking the lid, or the dispenser not opening.',
        c: 'Keep tall items away from the door\'s dispenser.',
      },
      leak: {
        t: 'Leaks',
        s: ['gasket', 'dispenser'],
        u: 'A dirty or torn gasket, or suds from dish soap (F6E3).',
        c: 'Wipe the gasket; use dishwasher detergent only.',
      },
    },
  },
};
