// Whirlpool freestanding range: an electric WFE with the oven door open, a gas WFG cooktop with the grates
// off, and the back of a gas range with the rear panel removed. Three generated pictures with no brand marks
// (labels blurred): electric (served x 140–890, y 10–960), gas (x 60–1024, y 40–1000), back (x 110–960,
// y 60–960). Facts from brands/whirlpool-range-repair and whirlpool-stove-repair; prices at the higher of
// our pages (owner ruling 2026-12-23).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const whirlpoolRange: CutawayData = {
  slug: 'whirlpool-range',
  scope: 'wrg',
  imgPrefix: 'whirlpool-range',
  figLabel: 'FIG. 01 · Whirlpool range: an electric WFE with the oven open, a gas WFG cooktop with the grates off, and the back of a gas range with the rear panel removed',
  views: [
    {
      key: 'electric', label: 'Electric · oven open',
      alt: 'A stainless electric range with a black glass smoothtop and the oven door open: four radiant zones on the glass, the front-right one a larger dual ring, the back-guard console with a display and four knobs, and inside the oven the convection fan cover, the temperature sensor, two racks and the looped bake element on the floor.',
      baseImage: '/images/guides/whirlpool-range/cutaway-electric',
      baseSize: [1125, 1425],
      viewBox: [140, 10, 750, 950],
      hidden: [
        { id: 'pBake', d: 'M320,750 C420,700 600,700 720,740' },
        { id: 'pConv', d: 'M510,500 C420,520 330,600 330,680 C450,720 620,700 720,620' },
      ],
      flows: [
        { id: 'fBake', cls: 'hot', href: 'pBake' },
        { id: 'fConv', cls: 'hot', href: 'pConv' },
      ],
      shapes: [
        '<path data-part="gasket" fill-rule="evenodd" d="M222,408 L805,408 L805,805 L222,805 Z M245,428 L785,428 L785,790 L245,790 Z"/>',
        '<polygon data-part="console" points="215,20 810,20 810,130 215,130"/>',
        '<polygon data-part="glass" points="175,225 850,225 850,340 175,340"/>',
        '<polygon data-part="element" points="248,276 458,276 458,336 248,336"/>',
        '<polygon data-part="flexheat" points="535,268 798,268 798,338 535,338"/>',
        '<polygon data-part="convfan" points="430,430 598,430 598,580 430,580"/>',
        '<polygon data-part="sensor" points="298,492 402,492 402,528 298,528"/>',
        '<polygon data-part="bake" points="292,650 748,650 748,772 292,772"/>',
        '<polygon data-part="latch" points="482,388 528,388 528,412 482,412"/>',
        '<polygon data-part="door" points="135,800 890,800 890,925 135,925"/>',
      ].join('\n'),
      anchor: {
        gasket: [790, 600], console: [512, 75], glass: [500, 250], element: [353, 306], flexheat: [666, 303], convfan: [514, 505], sensor: [350, 510], bake: [520, 710], latch: [505, 400], door: [512, 862],
      },
    },
    {
      key: 'gas', label: 'Gas cooktop · grates off',
      alt: 'A stainless gas range from above with the cast-iron grates set aside: four round sealed burners with black caps and an oval center burner, a small white spark igniter beside each burner, the front control knobs and the back-guard display.',
      baseImage: '/images/guides/whirlpool-range/cutaway-gas',
      baseSize: [1446, 1440],
      viewBox: [60, 40, 964, 960],
      hidden: [
        { id: 'pGas', d: 'M390,760 C420,640 460,560 560,470' },
      ],
      flows: [
        { id: 'fGas', cls: 'hot', href: 'pGas' },
      ],
      shapes: [
        '<polygon data-part="grates" points="60,50 380,50 380,380 60,380"/>',
        '<polygon data-part="display" points="705,128 832,128 832,212 705,212"/>',
        '<polygon data-part="burner" points="242,368 395,368 395,472 242,472"/>',
        '<polygon data-part="igniter" points="390,432 414,432 414,472 390,472"/>',
        '<polygon data-part="oval" points="490,340 716,340 716,512 490,512"/>',
        '<polygon data-part="rear" points="420,255 532,255 532,338 420,338"/>',
        '<polygon data-part="cap" points="828,395 956,395 956,488 828,488"/>',
        '<polygon data-part="speedheat" points="684,532 858,532 858,668 684,668"/>',
        '<polygon data-part="knobs" points="70,560 250,560 760,770 760,940 650,940 340,790 70,650"/>',
      ].join('\n'),
      anchor: {
        grates: [220, 215], display: [768, 170], burner: [318, 420], igniter: [402, 452], oval: [603, 426], rear: [476, 296], cap: [892, 441], speedheat: [771, 600], knobs: [410, 720],
      },
    },
    {
      key: 'back', label: 'Back · panel off',
      alt: 'The back of a freestanding gas range with the rear access panel removed: the green control board at the top, the black spark module box, a thermal fuse on the upper right, wiring harnesses, the oven safety valve with a thin tube running into the oven floor, and the gas inlet pipe with the pressure regulator along the bottom.',
      baseImage: '/images/guides/whirlpool-range/cutaway-back',
      baseSize: [1275, 1350],
      viewBox: [110, 60, 850, 900],
      hidden: [
        { id: 'pLine', d: 'M140,880 C300,880 500,885 650,885 C760,885 810,860 815,800 C820,740 815,700 812,690' },
        { id: 'pValve', d: 'M560,650 C620,650 680,680 680,760 C680,780 670,800 670,805' },
      ],
      flows: [
        { id: 'fLine', cls: 'hot', href: 'pLine' },
        { id: 'fValve', cls: 'hot', href: 'pValve' },
      ],
      shapes: [
        '<polygon data-part="harness" points="235,320 815,320 815,600 235,600"/>',
        '<polygon data-part="board" points="283,183 480,183 480,312 283,312"/>',
        '<polygon data-part="spark" points="286,385 408,385 408,466 286,466"/>',
        '<polygon data-part="fuse" points="676,196 758,196 758,252 676,252"/>',
        '<polygon data-part="valve" points="492,610 568,610 568,678 492,678"/>',
        '<polygon data-part="glowbar" points="560,640 700,640 700,815 640,815 640,690 560,690"/>',
        '<polygon data-part="regulator" points="516,843 648,843 648,938 516,938"/>',
        '<polygon data-part="gasline" points="118,855 516,855 516,910 118,910"/>',
      ].join('\n'),
      anchor: {
        harness: [700, 470], board: [380, 245], spark: [345, 425], fuse: [716, 224], valve: [530, 644], glowbar: [670, 760], regulator: [582, 890], gasline: [300, 882],
      },
    },
  ],
  controls: { start: 'Light it', steam: 'Won\'t heat', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'Gas, flame and heat' },
  ],
  idle: 'Tap any part on any of the three pictures, or press Light it and follow the heat through an electric and a gas Whirlpool.',
  lead: 'Two walk-throughs: how a Whirlpool range heats, gas and electric, and the order our techs check an oven that won\'t heat.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years of hard cooking.',
  },
  scale: {
    part: 'burner',
    on: 'Years-later mode: tap a gas burner, the glass top, the bake element or the oven igniter to see good next to years of hard cooking.',
    off: 'Back to a well-kept range.',
  },
  negParts: ['burner', 'glass', 'bake', 'glowbar'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    burner: 'Cap crusted, ports clogged, igniter greasy. Clicks, won\'t catch.',
    glass: 'Burnt-on sugar and a crack. A cracked top is a replacement.',
    bake: 'Blistered, then burned through. The oven stays cold.',
    glowbar: 'Dull, ashy, cracked. It glows but the oven never fires.',
  },
  parts: {
    console: {
      c: 'Controls · technician',
      n: 'Control console',
      b: 'Display, knobs, AccuBake and Wi-Fi on newer models.',
      w: 'Board $440 to $720; Wi-Fi module $285 to $425.',
    },
    glass: {
      c: 'Cooktop · you can check',
      n: 'Glass smoothtop',
      b: 'Radiant elements heat through it.',
      w: 'Wipe spills before they burn on; a crack means a new top.',
    },
    element: {
      c: 'Cooktop · technician',
      n: 'Radiant element',
      b: 'One zone under the glass.',
      w: 'One zone dead: usually the element, $160 to $240.',
    },
    flexheat: {
      c: 'Cooktop · technician',
      n: 'FlexHeat dual element',
      b: 'Small or large ring for different pans.',
      w: 'Service runs $180 to $300.',
    },
    convfan: {
      c: 'Convection · technician',
      n: 'AccuBake convection fan',
      b: 'Moves the heat for even baking.',
      w: 'Failing motor: $285 to $440.',
    },
    sensor: {
      c: 'Oven · technician',
      n: 'Temperature sensor',
      b: 'Tells the board how hot it is.',
      w: 'Drifted: runs hot, cold or won\'t hold. $200 to $340.',
    },
    bake: {
      c: 'Oven · technician',
      n: 'Bake element',
      b: 'Bottom heat in an electric oven.',
      w: 'The usual electric no-heat part: $245 to $360.',
    },
    gasket: {
      c: 'Oven · you can check',
      n: 'Door gasket',
      b: 'Seals the heat in.',
      w: 'Torn or flat: $195 to $340.',
    },
    latch: {
      c: 'Self-clean · technician',
      n: 'Door lock',
      b: 'Locks the door for self-clean.',
      w: 'Stuck locked: lock motor $440 to $640.',
    },
    door: {
      c: 'Oven',
      n: 'Oven door',
      b: 'Hinges carry it.',
      w: 'Sags on rentals at 6 to 10 years: hinge service $295 to $435.',
    },
    grates: {
      c: 'Cooktop · you can check',
      n: 'Grates',
      b: 'Cast iron that holds the pans.',
      w: 'Seat them flat.',
    },
    display: {
      c: 'Controls',
      n: 'Display',
      b: 'Clock, oven settings and codes.',
      w: 'Write down any code before you call.',
    },
    burner: {
      c: 'Cooktop · you can check',
      n: 'Sealed burner',
      b: 'Spreads the flame evenly.',
      w: 'Clean the ports; cap $80 to $160.',
    },
    igniter: {
      c: 'Cooktop · technician',
      n: 'Spark igniter',
      b: 'Sparks to light the burner.',
      w: 'Clean or replace $140 to $220.',
    },
    oval: {
      c: 'Cooktop',
      n: 'Center oval burner',
      b: 'For a griddle.',
      w: 'Same checks as the round burners.',
    },
    rear: {
      c: 'Cooktop · you can check',
      n: 'Rear burner',
      b: 'Simmer-size burner.',
      w: 'Weak flame: clean the ports.',
    },
    cap: {
      c: 'Cooktop · you can check',
      n: 'Burner cap',
      b: 'Sits on the burner head.',
      w: 'Clicks, won\'t catch: reseat it.',
    },
    speedheat: {
      c: 'Cooktop · technician',
      n: 'SpeedHeat burner',
      b: 'High-output burner for fast boiling.',
      w: 'Service runs $140 to $240.',
    },
    knobs: {
      c: 'Controls · you can check',
      n: 'Knobs',
      b: 'Each turns a burner valve and a spark switch.',
      w: 'Knob $80 to $140; valve $240 to $380.',
    },
    harness: {
      c: 'Wiring · technician',
      n: 'Wiring harness',
      b: 'Connects the board, switches and igniters.',
      w: 'A loose connector mimics a dead part.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Control board',
      b: 'Runs the oven and its timing.',
      w: 'The last check: $440 to $720.',
    },
    spark: {
      c: 'Ignition · technician',
      n: 'Spark module',
      b: 'Sends the spark to every burner.',
      w: 'No spark or nonstop clicking: $180 to $280.',
    },
    fuse: {
      c: 'Safety · technician',
      n: 'Thermal fuse',
      b: 'Cuts power if the range overheats.',
      w: '$200 to $360. We find why it blew.',
    },
    valve: {
      c: 'Gas · technician',
      n: 'Oven safety valve',
      b: 'Opens only when the igniter is hot enough.',
      w: 'Never take it apart.',
    },
    glowbar: {
      c: 'Gas oven · technician',
      n: 'Oven igniter',
      b: 'Under the oven floor; glows to open the valve.',
      w: 'About 80% of "oven won\'t heat" calls: $240 to $340.',
    },
    regulator: {
      c: 'Gas · technician',
      n: 'Pressure regulator',
      b: 'Holds the gas pressure steady.',
      w: 'Leave it to a technician.',
    },
    gasline: {
      c: 'Gas · you can check',
      n: 'Gas supply',
      b: 'Your shutoff is behind the range.',
      w: 'Smell gas: leave, call the gas company from outside.',
    },
  },
  brew: [
    {
      t: `Gas: a ${t('knobs', 'knob')} opens a valve and the ${t('spark', 'spark module')} fires the ${t('igniter', 'igniter')}.`,
      sc: 'A greasy igniter clicks without lighting.',
      cool: ['knobs', 'spark', 'igniter'], flows: ['fGas'], view: 'gas',
      s: 'Clicking stops when it lights.',
    },
    {
      t: `The flame spreads under the ${t('cap', 'cap')}; ${t('speedheat', 'SpeedHeat')} runs hotter.`,
      sc: 'Clogged ports, uneven flame.',
      cool: ['burner', 'cap', 'rear', 'oval', 'speedheat'], view: 'gas',
      s: 'Blue and even is right.',
    },
    {
      t: `The gas oven: the ${t('glowbar', 'igniter')} heats until the ${t('valve', 'safety valve')} opens.`,
      sc: 'A weak igniter never opens it.',
      cool: ['glowbar', 'valve', 'regulator', 'gasline'], flows: ['fLine', 'fValve'], view: 'back',
      s: 'The board times it all.',
    },
    {
      t: `Electric: the ${t('bake', 'bake element')} heats, the ${t('sensor', 'sensor')} reports back.`,
      sc: 'A blistered element quits.',
      cool: ['bake', 'sensor', 'gasket'], flows: ['fBake'], view: 'electric',
      s: 'Drift means wrong temperatures.',
    },
    {
      t: `AccuBake: the ${t('convfan', 'convection fan')} moves the heat evenly.`,
      cool: ['convfan', 'element', 'flexheat'], flows: ['fConv'], view: 'electric',
      s: 'Uneven baking points here.',
    },
  ],
  steam: [
    {
      t: `Gas: the ${t('glowbar', 'oven igniter')}.`,
      glow: ['glowbar'], view: 'back',
      s: '$240 to $340. Most gas no-heat calls end here.',
    },
    {
      t: `Electric: the ${t('bake', 'bake element')}.`,
      glow: ['bake'], view: 'electric',
      s: '$245 to $360.',
    },
    {
      t: `Then the ${t('sensor', 'sensor')}.`,
      glow: ['sensor'], view: 'electric',
      s: '$200 to $340.',
    },
    {
      t: `Last the ${t('board', 'control board')}.`,
      glow: ['board'], view: 'back',
      s: '$440 to $720.',
    },
  ],
  done: {
    brew: 'Spark, flame, oven igniter, elements, fan. Tap any part, or see the order we check a Whirlpool oven that won\'t heat.',
    brewsc: 'That is a Whirlpool after years of hard cooking. Turn the mode off to compare.',
    steam: 'Igniter or element first, then the sensor, then the board. If you smell gas, stop. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Whirlpool range is doing. Red is what we check first, blue is next.',
    items: {
      click: {
        t: 'Burner clicks but won\'t light',
        s: ['igniter', 'cap', 'burner'],
        u: 'Cap, greasy igniter, then the spark module.',
        c: 'Reseat the cap; let a wet burner dry.',
      },
      nospark: {
        t: 'No spark on any burner',
        s: ['spark', 'harness'],
        u: 'Spark module or a loose connector.',
        c: 'Check the plug and the breaker.',
      },
      gasoven: {
        t: 'Gas oven won\'t heat',
        s: ['glowbar', 'valve'],
        u: 'A weak oven igniter.',
        c: 'Look through the floor: glow, no flame?',
      },
      electric: {
        t: 'Electric oven won\'t heat',
        s: ['bake', 'board'],
        u: 'Bake element, then the board.',
        c: 'Look for a blister or break.',
      },
      zone: {
        t: 'One glass zone won\'t heat',
        s: ['element', 'flexheat'],
        u: 'The element, or its switch.',
        c: 'Try another zone with the same pan.',
      },
      temp: {
        t: 'Runs hot or cold',
        s: ['sensor', 'gasket'],
        u: 'Drifted sensor or a leaky gasket.',
        c: 'Check the gasket for gaps.',
      },
      uneven: {
        t: 'AccuBake bakes unevenly',
        s: ['convfan', 'bake'],
        u: 'Convection fan motor.',
        c: 'Try one rack in the middle.',
      },
      locked: {
        t: 'Door stuck after self-clean',
        s: ['latch'],
        u: 'Lock motor or switch.',
        c: 'Let it cool fully first.',
      },
    },
  },
};
