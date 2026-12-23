// Frigidaire built-in dishwasher (base, Gallery FGCD / FGID and Professional FPID families, Electrolux
// platform). Three generated pictures with no brand marks: the tub floor from above (served x 60–960,
// y 130–830: glass trap, fine filter screen, lower spray arm with an orbital satellite arm, heating
// element, float cap, feed tube), the base from below (served x 40–1000, y 180–1000: base pan and its
// float, circulation pump, drain pump with check valve, drain hose, inlet valve, wiring) and the sink
// cabinet (served x 60–980, y 60–920: drain hose high loop, air gap, disposal inlet, supply valve).
// Codes (i20, i30, i40) and drain facts from dishwasher-repair/frigidaire-not-draining; prices from
// brands/frigidaire-dishwasher-repair.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const frigidaireDishwasher: CutawayData = {
  slug: 'frigidaire-dishwasher',
  scope: 'fdw',
  imgPrefix: 'frigidaire-dishwasher',
  figLabel: 'FIG. 01 · Frigidaire dishwasher: the tub floor, the base from below, and the drain under the sink',
  views: [
    {
      key: 'floor', label: 'Tub floor',
      alt: 'Looking down into the floor of an empty stainless dishwasher tub: a clear plastic glass-trap cup with a handle in the center of a round fine mesh filter screen, a long gray lower spray arm across it with a small round secondary arm on its far end, a curved heating element near the back, a round float cap in the front corner and the feed tube going up the back wall.',
      baseImage: '/images/guides/frigidaire-dishwasher/cutaway-floor',
      baseSize: [1350, 1050],
      viewBox: [60, 130, 900, 700],
      hidden: [
        { id: 'pArm', d: 'M200,280 C400,380 650,500 870,610' },
        { id: 'pIn', d: 'M720,600 C650,640 580,640 510,600' },
        { id: 'pHeat', d: 'M260,275 C350,270 450,272 470,280' },
      ],
      flows: [
        { id: 'fArm', cls: 'cold', href: 'pArm' },
        { id: 'fIn', cls: 'vent', href: 'pIn' },
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
      ],
      shapes: [
        '<polygon data-part="filter" points="300,450 380,370 520,345 660,380 730,480 720,610 640,690 510,712 380,690 300,610"/>',
        '<polygon data-part="element" points="255,256 476,256 476,296 255,296"/>',
        '<polygon data-part="element" points="545,256 662,256 662,296 545,296"/>',
        '<polygon data-part="trap" points="425,512 595,512 595,692 425,692"/>',
        '<polygon data-part="feed" points="475,130 545,130 545,380 475,380"/>',
        '<polygon data-part="lowarm" points="175,282 192,256 890,593 880,630"/>',
        '<polygon data-part="orbit" points="650,248 815,248 832,556 800,556 790,395 650,392"/>',
        '<polygon data-part="float" points="85,708 192,708 192,802 85,802"/>',
      ].join('\n'),
      anchor: {
        filter: [360, 560], element: [300, 276], trap: [510, 602], feed: [510, 200], lowarm: [300, 330], orbit: [730, 318], float: [138, 755],
      },
    },
    {
      key: 'base', label: 'Base · from below',
      alt: 'A built-in dishwasher tipped back with the bottom panel off: a beige plastic base pan with a round white float in its corner, a round circulation pump and motor at the center, a drain pump to its right with a clear check valve on its outlet, a corrugated drain hose running down the right side and across the bottom, a brass water inlet valve at the bottom left and wiring along the top.',
      baseImage: '/images/guides/frigidaire-dishwasher/cutaway-base',
      baseSize: [1440, 1230],
      viewBox: [40, 180, 960, 820],
      hidden: [
        { id: 'pFill', d: 'M255,900 C300,860 330,820 380,780' },
        { id: 'pDrain', d: 'M720,600 C780,560 820,520 815,480 C830,650 840,800 700,900' },
      ],
      flows: [
        { id: 'fFill', cls: 'cold', href: 'pFill' },
        { id: 'fDrain', cls: 'vent', href: 'pDrain' },
      ],
      shapes: [
        '<polygon data-part="basepan" points="110,262 900,262 900,450 650,450 620,515 330,515 330,790 110,790"/>',
        '<polygon data-part="harness" points="100,212 920,212 920,262 100,262"/>',
        '<polygon data-part="floatsw" points="752,282 858,282 858,388 752,388"/>',
        '<polygon data-part="washpump" points="335,515 625,515 625,790 335,790"/>',
        '<polygon data-part="checkvalve" points="648,508 798,508 798,590 648,590"/>',
        '<polygon data-part="drainpump" points="648,590 800,590 800,780 648,780"/>',
        '<polygon data-part="drainhose" points="765,450 860,460 872,860 800,922 568,912 562,872 790,860 820,800 815,520 765,480"/>',
        '<polygon data-part="inlet" points="205,862 302,862 302,975 205,975"/>',
      ].join('\n'),
      anchor: {
        basepan: [220, 400], harness: [300, 237], floatsw: [805, 335], washpump: [480, 652], checkvalve: [723, 549], drainpump: [724, 685], drainhose: [845, 650], inlet: [253, 918],
      },
    },
    {
      key: 'sink', label: 'Under the sink',
      alt: 'An open sink base cabinet: a gray corrugated dishwasher drain hose comes through the left wall, climbs in a high loop to an air gap fitting under the counter, a black hose runs from the air gap down to the side inlet of a garbage disposal, and a braided supply line runs up from a chrome shut-off valve on the back wall.',
      baseImage: '/images/guides/frigidaire-dishwasher/cutaway-sink',
      baseSize: [1380, 1290],
      viewBox: [60, 60, 920, 860],
      hidden: [
        { id: 'pOut', d: 'M140,680 C250,650 290,560 285,420 C280,260 320,160 400,150 C450,150 490,150 515,160 C520,240 540,330 600,380 C640,395 670,400 700,400' },
        { id: 'pSup', d: 'M435,500 C440,400 480,300 535,210' },
      ],
      flows: [
        { id: 'fOut', cls: 'vent', href: 'pOut' },
        { id: 'fSup', cls: 'cold', href: 'pSup' },
      ],
      shapes: [
        '<polygon data-part="dwhose" points="120,640 200,640 255,520 272,250 330,148 400,132 472,132 472,178 400,172 342,192 308,300 302,560 252,682 200,708 120,708"/>',
        '<polygon data-part="airgap" points="478,52 548,52 548,202 478,202"/>',
        '<polygon data-part="disposal" points="682,285 858,285 858,662 682,662"/>',
        '<polygon data-part="knockout" points="495,205 540,205 562,320 722,368 722,422 600,408 508,302"/>',
        '<polygon data-part="supply" points="425,488 445,488 470,340 520,240 545,205 562,218 538,262 492,350 458,488"/>',
        '<polygon data-part="shutoff" points="402,488 468,488 468,552 402,552"/>',
      ].join('\n'),
      anchor: {
        dwhose: [285, 420], airgap: [513, 130], disposal: [770, 560], knockout: [650, 392], supply: [490, 345], shutoff: [435, 520],
      },
    },
  ],
  controls: { start: 'Run a wash', steam: 'Won\'t drain', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Water in and spray' },
    { cls: 'h', text: 'Heat' },
    { cls: 'v', text: 'Water going out' },
  ],
  idle: 'Tap any part on any of the three pictures, or run a wash and follow the water from the valve to the spray arms and out past the air gap.',
  lead: 'Two walk-throughs: how a Frigidaire fills, washes and drains, and what to check when water stays in the tub.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years of loads and hard water.',
  },
  scale: {
    part: 'trap',
    on: 'Years-later mode: tap the glass trap, the orbital spray arm, the heating element or the drain hose to see good next to years of use.',
    off: 'Back to a well-kept dishwasher.',
  },
  negParts: ['trap', 'orbit', 'element', 'dwhose'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    trap: 'A glass trap nobody emptied: glass, a bottle cap, food and grease. The drain slows, then stops.',
    orbit: 'The small orbital arm seized with scale. The bottom rack stops getting clean.',
    element: 'A heating element crusted with scale and burned through. Wet dishes, a weak Sanitize cycle.',
    dwhose: 'A drain hose sagging low and crushed behind stored bottles. The water won\'t leave.',
  },
  parts: {
    trap: {
      c: 'Drain · you can check',
      n: 'Glass trap',
      b: 'The clear cup in the center of the floor. It catches glass and hard bits before they reach the pump.',
      w: 'Lift it out by the handle and empty it. On a Frigidaire this is the first place to look for standing water.',
    },
    filter: {
      c: 'Drain · you can check',
      n: 'Filter screen',
      b: 'The fine mesh around the glass trap.',
      w: 'i40 means a clogged filter or sump. Wipe it clean; only twist it out if your model has a removable one, and don\'t force one that isn\'t meant to come out.',
    },
    lowarm: {
      c: 'Wash · you can check',
      n: 'Lower spray arm',
      b: 'Spins on the floor and sprays the lower rack.',
      w: 'Plugged holes or an arm that won\'t turn: the bottom rack stays dirty. Clear the holes, check nothing on the rack hangs down into it.',
    },
    orbit: {
      c: 'Wash · technician',
      n: 'Orbital spray arm (OrbitClean)',
      b: 'On Gallery and Professional models a small arm on the end of the lower arm spins on its own for a fuller spray pattern.',
      w: 'It wears and scales up at 6 to 8 years. Replacement $180 to $280.',
    },
    element: {
      c: 'Heat · technician',
      n: 'Heating element',
      b: 'Heats the water and dries the load; the Sanitize cycle depends on it.',
      w: 'Wet dishes or a Sanitize cycle that won\'t finish: the element, $260 to $420.',
    },
    feed: {
      c: 'Wash',
      n: 'Feed tube',
      b: 'Carries water from the pump up to the upper spray arm.',
      w: 'The upper rack has to dock with it; a rack pushed in crooked starves the upper arm.',
    },
    float: {
      c: 'Fill · you can check',
      n: 'Float',
      b: 'Rises with the water and tells the control the tub is full.',
      w: 'Make sure nothing sits on it or wedges it up; a stuck float stops the fill.',
    },
    basepan: {
      c: 'Leak · technician',
      n: 'Base pan',
      b: 'Catches any water that leaks under the tub.',
      w: 'Water in the pan lifts its float and sets i30, a leak warning, not a drain code.',
    },
    floatsw: {
      c: 'Leak · technician',
      n: 'Leak float',
      b: 'The float in the base pan. It trips when water collects underneath.',
      w: 'i30: find the leak first. A drain backup can trigger it, but the code means water got under the tub.',
    },
    washpump: {
      c: 'Wash · technician',
      n: 'Circulation pump and motor',
      b: 'Gives the spray its pressure.',
      w: 'Weak spray on both racks with the trap, filter and arms clean. $380 to $560.',
    },
    drainpump: {
      c: 'Drain · technician',
      n: 'Drain pump',
      b: 'Pumps the water out through the check valve and the drain hose.',
      w: 'i20 means it did not drain. With the trap, hose, disposal and air gap clear, the pump has usually failed: $220 to $340.',
    },
    checkvalve: {
      c: 'Drain · technician',
      n: 'Check valve',
      b: 'Lets water out of the drain pump and stops it flowing back.',
      w: 'A stuck check valve leaves water in the tub just like a dead pump. Check valve service $140 to $220.',
    },
    drainhose: {
      c: 'Drain · you can check',
      n: 'Drain hose',
      b: 'Runs from the check valve to the sink.',
      w: 'A kink behind the machine slows or stops the drain.',
    },
    inlet: {
      c: 'Fill · technician',
      n: 'Water inlet valve',
      b: 'Opens to let hot water in.',
      w: 'No water or a slow fill with the supply valve open: the inlet valve, $240 to $380.',
    },
    harness: {
      c: 'Controls · technician',
      n: 'Wiring and control',
      b: 'Connects the pumps, valve and floats to the control.',
      w: 'Control board $340 to $500 on base models, $380 to $560 on Gallery and Professional.',
    },
    dwhose: {
      c: 'Drain · you can check',
      n: 'Drain hose high loop',
      b: 'The hose should rise up under the counter before it drops to the drain.',
      w: 'A hose lying low lets sink water siphon back into the tub. A high loop is free.',
    },
    airgap: {
      c: 'Drain · you can check',
      n: 'Air gap',
      b: 'The fitting at the sink that keeps drain water from flowing back.',
      w: 'Water spitting out of it means it is clogged. Pull the cap and clear it.',
    },
    knockout: {
      c: 'Drain · you can check',
      n: 'Disposal inlet',
      b: 'Where the dishwasher drains into the garbage disposal.',
      w: 'A new disposal and a dishwasher that has never drained right: the knockout plug in this port was never removed.',
    },
    disposal: {
      c: 'Drain',
      n: 'Garbage disposal',
      b: 'The dishwasher drains through it.',
      w: 'A clogged disposal backs up into the dishwasher. Run it before a cycle.',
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
      w: 'No water at all is often just this valve left closed after other plumbing work.',
    },
  },
  brew: [
    {
      t: `Hot water comes from the ${t('shutoff', 'shut-off valve')} through the ${t('inlet', 'inlet valve')}; the ${t('float', 'float')} says when it is full.`,
      cool: ['shutoff', 'inlet', 'float'], flows: ['fFill', 'fSup'], view: 'base',
      s: 'The leak float in the base pan stays down.',
    },
    {
      t: `The ${t('washpump', 'circulation pump')} drives the ${t('lowarm', 'lower arm')} and, on Gallery models, the ${t('orbit', 'orbital arm')}.`,
      sc: 'A seized orbital arm: the bottom rack stays dirty.',
      cool: ['washpump', 'lowarm', 'orbit', 'feed'], flows: ['fArm'], view: 'floor',
      s: 'The feed tube carries water to the upper arm.',
    },
    {
      t: `The ${t('trap', 'glass trap')} and the ${t('filter', 'filter screen')} catch the food and glass.`,
      sc: 'A full trap: water stays in the tub.',
      cool: ['trap', 'filter'], flows: ['fIn'], view: 'floor',
      s: 'Empty the trap now and then.',
    },
    {
      t: `The ${t('element', 'element')} heats the water and, on Sanitize, runs it hotter.`,
      sc: 'A burned-out element: wet dishes.',
      glow: ['element'], flows: ['fHeat'], view: 'floor',
      s: 'Heated dry depends on it too.',
    },
    {
      t: `The ${t('drainpump', 'drain pump')} pushes the water past the ${t('checkvalve', 'check valve')}, up the ${t('dwhose', 'high loop')} and through the ${t('airgap', 'air gap')}.`,
      sc: 'A sagging, crushed hose: the water comes back.',
      cool: ['drainpump', 'checkvalve', 'dwhose', 'airgap', 'knockout'], flows: ['fOut', 'fDrain'], view: 'sink',
      s: 'i20 if it doesn\'t drain.',
    },
  ],
  steam: [
    {
      t: `Water in the tub: empty the ${t('trap', 'glass trap')} and wipe the ${t('filter', 'filter screen')}.`,
      glow: ['trap', 'filter'], view: 'floor',
      s: 'Scoop the water out with a cup first. i40 is a clogged filter or sump.',
    },
    {
      t: `New garbage disposal? Check the ${t('knockout', 'knockout plug')} came out.`,
      glow: ['knockout', 'disposal'], view: 'sink',
      s: 'And run the disposal: a clogged one backs up into the dishwasher.',
    },
    {
      t: `Look at the ${t('dwhose', 'drain hose')} and the ${t('airgap', 'air gap')}.`,
      glow: ['dwhose', 'airgap'], view: 'sink',
      s: 'No kinks, a high loop, and an air gap that isn\'t spitting water.',
    },
    {
      t: `All clear and water still stands: the ${t('drainpump', 'drain pump')} or its ${t('checkvalve', 'check valve')}.`,
      glow: ['drainpump', 'checkvalve'], view: 'base',
      s: 'Pump $220 to $340, check valve $140 to $220.',
    },
    {
      t: `Seeing i30 instead? That's the ${t('floatsw', 'leak float')}, not the drain.`,
      glow: ['floatsw', 'basepan'], view: 'base',
      s: 'Water got under the tub. Find the leak before clearing it.',
    },
  ],
  done: {
    brew: 'Filled, washed, heated and drained. Tap any part, or see what to check when water stays in the tub.',
    brewsc: 'That is a Frigidaire after years of loads and hard water. Turn the mode off to compare.',
    steam: 'Trap, plug, hose and air gap before the pump: so you don\'t pay for a pump you don\'t need. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Frigidaire is doing. Red is what we check first, blue is next.',
    items: {
      drain: {
        t: 'Won\'t drain (i20)',
        s: ['trap', 'filter', 'knockout', 'dwhose', 'airgap', 'drainpump', 'checkvalve'],
        u: 'The glass trap and filter, the plug, hose and air gap, then the pump or check valve.',
        c: 'Empty the glass trap and check the hose under the sink.',
      },
      clog: {
        t: 'i40 code',
        s: ['filter', 'trap'],
        u: 'A clogged filter or sump.',
        c: 'Clean the glass trap and the filter screen.',
      },
      leak: {
        t: 'i30 code',
        s: ['floatsw', 'basepan'],
        u: 'Water in the base pan: a leak, not a drain clog.',
        c: 'Look under the door and the machine for water.',
      },
      nocode: {
        t: 'Water, no code',
        s: ['trap', 'dwhose', 'drainpump'],
        u: 'Normal on many Frigidaire models: same checks as i20.',
        c: 'Start at the glass trap.',
      },
      dirty: {
        t: 'Dishes not clean',
        s: ['trap', 'lowarm', 'orbit', 'washpump'],
        u: 'A full trap or plugged arms, then the orbital arm or the pump.',
        c: 'Empty the trap and clear the arm holes.',
      },
      wet: {
        t: 'Dishes wet',
        s: ['element'],
        u: 'Rinse aid empty or the dry option off, then the element.',
        c: 'Fill the rinse aid and pick heated dry.',
      },
      nofill: {
        t: 'Won\'t fill',
        s: ['shutoff', 'supply', 'float', 'inlet'],
        u: 'The supply valve, a stuck float, then the inlet valve.',
        c: 'Open the valve under the sink.',
      },
      smell: {
        t: 'Smells',
        s: ['trap', 'filter', 'dwhose'],
        u: 'Old food in the trap, or sink water siphoning back.',
        c: 'Empty the trap and loop the hose up.',
      },
    },
  },
};
