// LG freestanding range: an electric glass-top with the oven open (hidden bake, convection), a gas cooktop
// with the grates off (five burners, oval center), and the back of a gas range with the rear panel removed
// (Wi-Fi module on the main board). Three generated pictures: electric (served x 130–900, y 80–1000), gas
// (x 0–1024, y 140–860), back (x 100–1010, y 40–1000). Codes from oven-repair/error-codes (LG range list:
// F1/F2 sensor, F3 key, F9 not heating, F10/F20 door lock, F27 cooling fan). Prices at the higher of our LG
// and range pages (owner ruling 2026-12-23). Logos left as generated (owner ruling 2026-12-24).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const lgRange: CutawayData = {
  slug: 'lg-range',
  scope: 'lgr',
  imgPrefix: 'lg-range',
  figLabel: 'FIG. 01 · LG range: an electric range with the oven open, a gas cooktop with the grates off, and the back of a gas range with the rear panel removed',
  views: [
    {
      key: 'electric', label: 'Electric · oven open',
      alt: 'A stainless freestanding electric range in light gray shaker cabinets with the oven door folded down: a black glass smooth-top with five radiant zones, a glass touch panel with a blue display on the back guard, and inside the dark oven a broil element across the ceiling, a thin temperature sensor rod at the upper left, a round convection fan cover, two chrome racks, a smooth floor over the hidden bake element, a woven gasket and the hinges.',
      baseImage: '/images/guides/lg-range/cutaway-electric',
      baseSize: [1155, 1380],
      viewBox: [130, 80, 770, 920],
      hidden: [
        { id: 'pBake', d: 'M270,625 C420,612 610,612 760,625' },
        { id: 'pConv', d: 'M512,410 C420,440 320,500 320,560 C460,600 620,590 720,530' },
      ],
      flows: [
        { id: 'fBake', cls: 'hot', href: 'pBake' },
        { id: 'fConv', cls: 'hot', href: 'pConv' },
      ],
      shapes: [
        '<polygon data-part="glass" points="205,100 830,100 830,165 205,165"/>',
        '<polygon data-part="zone" points="545,128 758,128 758,164 545,164"/>',
        '<polygon data-part="console" points="470,168 552,168 552,192 470,192"/>',
        '<polygon data-part="touch" points="350,168 468,168 468,192 350,192"/>',
        '<polygon data-part="touch" points="555,168 672,168 672,192 555,192"/>',
        '<polygon data-part="latch" points="486,270 546,270 546,290 486,290"/>',
        '<polygon data-part="broil" points="340,303 690,303 690,330 340,330"/>',
        '<polygon data-part="sensor" points="350,318 380,318 380,442 350,442"/>',
        '<polygon data-part="convfan" points="435,340 590,340 590,480 435,480"/>',
        '<polygon data-part="bake" points="255,590 775,590 775,660 255,660"/>',
        '<polygon data-part="gasket" points="240,295 262,295 262,665 240,665"/>',
        '<polygon data-part="gasket" points="765,295 790,295 790,665 765,665"/>',
        '<polygon data-part="hinge" points="210,643 234,643 234,692 210,692"/>',
        '<polygon data-part="hinge" points="793,643 817,643 817,692 793,692"/>',
        '<polygon data-part="door" points="145,672 880,672 880,840 145,840"/>',
      ].join('\n'),
      anchor: {
        console: [511, 180], glass: [380, 130], zone: [650, 146], touch: [409, 180], latch: [516, 280], broil: [430, 316], sensor: [365, 380], convfan: [512, 410], bake: [516, 625], gasket: [251, 480], hinge: [222, 668], door: [512, 756],
      },
    },
    {
      key: 'gas', label: 'Gas cooktop · grates off',
      alt: 'A stainless freestanding gas range from above with the side grates set on the counter: five sealed burners with black caps, a large high-output burner at the front right and an oval burner in the center, five knobs on the front edge and a glass touch display on the back guard.',
      baseImage: '/images/guides/lg-range/cutaway-gas',
      baseSize: [1536, 1080],
      viewBox: [0, 140, 1024, 720],
      hidden: [
        { id: 'pGas', d: 'M720,840 C720,780 720,720 720,640' },
      ],
      flows: [
        { id: 'fGas', cls: 'hot', href: 'pGas' },
      ],
      shapes: [
        '<polygon data-part="grates" points="0,265 185,265 185,770 0,770"/>',
        '<polygon data-part="display" points="400,170 640,170 640,215 400,215"/>',
        '<polygon data-part="burner" points="248,575 358,575 358,682 248,682"/>',
        '<polygon data-part="igniter" points="338,588 370,588 370,624 338,624"/>',
        '<polygon data-part="cap" points="665,335 770,335 770,440 665,440"/>',
        '<polygon data-part="oval" points="458,410 568,410 568,610 458,610"/>',
        '<polygon data-part="power" points="640,552 800,552 800,705 640,705"/>',
        '<polygon data-part="knobs" points="220,790 800,790 800,845 220,845"/>',
      ].join('\n'),
      anchor: {
        grates: [92, 518], display: [520, 192], burner: [303, 628], igniter: [354, 606], cap: [717, 387], oval: [513, 510], power: [720, 628], knobs: [510, 818],
      },
    },
    {
      key: 'back', label: 'Back · panel off',
      alt: 'The back of a freestanding gas range pulled from the wall with the rear panel removed: a green control board with a small Wi-Fi module on it near the top, a black spark module box at the left, bundled wiring down the right, a brass oven gas valve with copper tubing, the oven igniter glowing above the burner tube through an opening at the bottom, a yellow gas hose with a pressure regulator and a coiled power cord.',
      baseImage: '/images/guides/lg-range/cutaway-back',
      baseSize: [1215, 1380],
      viewBox: [100, 40, 810, 920],
      hidden: [
        { id: 'pLine', d: 'M500,897 C380,900 280,890 240,820 C230,700 235,560 240,470 C300,462 400,462 450,462' },
        { id: 'pValve', d: 'M503,505 C505,560 505,600 505,640' },
      ],
      flows: [
        { id: 'fLine', cls: 'hot', href: 'pLine' },
        { id: 'fValve', cls: 'hot', href: 'pValve' },
      ],
      shapes: [
        '<polygon data-part="board" points="365,135 675,135 675,305 365,305"/>',
        '<polygon data-part="harness" points="700,330 830,330 830,760 700,760"/>',
        '<polygon data-part="spark" points="188,318 355,318 355,445 188,445"/>',
        '<polygon data-part="valve" points="448,415 558,415 558,505 448,505"/>',
        '<polygon data-part="ovburner" points="400,680 640,680 640,755 400,755"/>',
        '<polygon data-part="glowbar" points="420,612 588,612 588,652 420,652"/>',
        '<polygon data-part="gasline" points="215,480 262,480 262,860 450,885 450,925 240,905 215,860"/>',
        '<polygon data-part="regulator" points="455,860 545,860 545,935 455,935"/>',
        '<polygon data-part="cord" points="740,780 905,780 905,960 740,960"/>',
      ].join('\n'),
      anchor: {
        board: [520, 220], harness: [765, 545], spark: [271, 381], valve: [503, 460], ovburner: [520, 718], glowbar: [504, 632], gasline: [238, 680], regulator: [500, 897], cord: [860, 900],
      },
    },
  ],
  controls: { start: 'Heat it', steam: 'Won\'t heat', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'Gas, flame and heat' },
  ],
  idle: 'Tap any part on any of the three pictures, or press Heat it and follow the heat through an electric and a gas LG.',
  lead: 'Two walk-throughs: how an LG range heats, electric and gas, and the order our techs check an oven that won\'t heat.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years of daily cooking.',
  },
  scale: {
    part: 'burner',
    on: 'Years-later mode: tap the glass top, a gas burner, the oven igniter or the convection fan to see good next to years of daily cooking.',
    off: 'Back to a well-kept range.',
  },
  negParts: ['glass', 'burner', 'glowbar', 'convfan'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    glass: 'Burnt-on sugar and a crack. A cracked top is a replacement.',
    burner: 'Cap crusted, ports clogged, igniter greasy. Clicks, won\'t catch.',
    glowbar: 'Dull and cracked. It glows, but the oven never lights.',
    convfan: 'Grease baked into the slots. Convection stops baking evenly.',
  },
  parts: {
    console: {
      c: 'Controls · technician',
      n: 'Back guard and display',
      b: 'Clock, oven settings and any code.',
      w: 'F3 is a stuck key. If the oven heats when it should be off, cut power at the breaker.',
    },
    glass: {
      c: 'Cooktop · you can check',
      n: 'Glass cooktop',
      b: 'Radiant elements under the glass glow red and heat the pan through it.',
      w: 'A crack means a new top. Wipe spills when it cools.',
    },
    zone: {
      c: 'Cooktop · technician',
      n: 'Radiant element',
      b: 'A ribbon element under the glass, switched by the board.',
      w: 'One zone dead: the element or its switch, $185 to $285.',
    },
    touch: {
      c: 'Controls · technician',
      n: 'Touch keys',
      b: 'SmoothTouch keys on the back guard switch each zone through the board.',
      w: 'A dead key or F3: grease on the panel, then the key panel or the board.',
    },
    latch: {
      c: 'Self-clean · technician',
      n: 'Door lock',
      b: 'Locks the door for self-clean.',
      w: 'F10 or F20, or stuck locked after self-clean: lock motor $440 to $640.',
    },
    broil: {
      c: 'Oven · technician',
      n: 'Broil element',
      b: 'Top heat; it also helps preheat.',
      w: 'Burned open: $245 to $360.',
    },
    sensor: {
      c: 'Oven · technician',
      n: 'Temperature sensor',
      b: 'Tells the board how hot the oven is.',
      w: 'F1 or F2, or runs hot or cold: $200 to $340.',
    },
    convfan: {
      c: 'Convection · technician',
      n: 'Convection fan',
      b: 'Moves the heat for even baking on convection models.',
      w: 'Grinds or stops: $285 to $440.',
    },
    bake: {
      c: 'Oven · technician',
      n: 'Hidden bake element',
      b: 'Under the floor in an electric oven.',
      w: 'F9 or no heat on electric: $245 to $360.',
    },
    gasket: {
      c: 'Oven · you can check',
      n: 'Door gasket',
      b: 'Seals the heat in.',
      w: 'Torn or flat: $195 to $340.',
    },
    hinge: {
      c: 'Oven · technician',
      n: 'Door hinges',
      b: 'Carry the door and keep it tight.',
      w: 'Door sags or won\'t close: $295 to $435 a pair.',
    },
    door: {
      c: 'Oven',
      n: 'Oven door',
      b: 'Glass panes with air between them.',
      w: 'Don\'t lean or stand on it.',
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
      w: 'A blank display with power on: board.',
    },
    burner: {
      c: 'Cooktop · you can check',
      n: 'Sealed burner',
      b: 'Spreads the flame evenly.',
      w: 'Clean the ports; cap $80 to $160.',
    },
    igniter: {
      c: 'Cooktop · technician',
      n: 'Surface igniter',
      b: 'Sparks to light the burner.',
      w: 'Clean or replace $145 to $220.',
    },
    cap: {
      c: 'Cooktop · you can check',
      n: 'Burner cap',
      b: 'Sits on the burner head.',
      w: 'Clicks, won\'t catch: reseat it.',
    },
    oval: {
      c: 'Cooktop',
      n: 'Center oval burner',
      b: 'For a griddle.',
      w: 'Same checks as the round burners.',
    },
    power: {
      c: 'Cooktop · technician',
      n: 'High-output burner',
      b: 'The big front burner for fast boiling.',
      w: 'Weak or yellow flame: ports or the orifice.',
    },
    knobs: {
      c: 'Controls · you can check',
      n: 'Knobs',
      b: 'Each opens a burner valve and a spark switch.',
      w: 'Clicks with the knob off: a wet or failed switch.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Control board',
      b: 'Runs the oven and its timing.',
      w: 'The last check: $440 to $720.',
    },
    harness: {
      c: 'Wiring · technician',
      n: 'Wiring harness',
      b: 'Connects the board, switches and igniters.',
      w: 'A loose connector mimics a dead part.',
    },
    spark: {
      c: 'Ignition · technician',
      n: 'Spark module',
      b: 'Sends the spark to every burner.',
      w: 'No spark or nonstop clicking: $200 to $300.',
    },
    valve: {
      c: 'Gas · technician',
      n: 'Oven gas valve',
      b: 'Opens only when the igniter is hot enough.',
      w: 'Never take it apart: $280 to $440.',
    },
    glowbar: {
      c: 'Gas oven · technician',
      n: 'Oven igniter',
      b: 'Glows next to the oven burner and opens the valve.',
      w: 'The usual gas no-heat part: $240 to $340.',
    },
    ovburner: {
      c: 'Gas oven',
      n: 'Oven burner',
      b: 'Under the oven floor.',
      w: 'Lifts out for the igniter.',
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
    cord: {
      c: 'Power · you can check',
      n: 'Power cord',
      b: 'A gas range still needs 120 volts for the spark and igniter.',
      w: 'Unplugged range: no spark, no oven.',
    },
  },
  brew: [
    {
      t: `Electric: you tap a ${t('touch', 'key')} and the ${t('zone', 'element')} under the glass glows red.`,
      sc: 'The glass passes the heat to the pan.',
      cool: ['zone', 'touch', 'glass'], view: 'electric',
      s: 'The glass stays cooler than the pan.',
    },
    {
      t: `The oven: the ${t('bake', 'bake')} and ${t('broil', 'broil')} elements heat, the ${t('sensor', 'sensor')} reports back.`,
      sc: 'A burned element stays cold.',
      glow: ['bake', 'broil'], cool: ['sensor', 'gasket'], flows: ['fBake'], view: 'electric',
      s: 'The board cycles them to hold temperature.',
    },
    {
      t: `Convection: the ${t('convfan', 'fan')} moves the heat.`,
      cool: ['convfan'], flows: ['fConv'], view: 'electric',
      s: 'Uneven baking points here.',
    },
    {
      t: `Gas: a ${t('knobs', 'knob')} opens a valve, the ${t('spark', 'spark module')} fires the ${t('igniter', 'igniter')}.`,
      sc: 'A greasy igniter clicks without lighting.',
      cool: ['knobs', 'igniter', 'burner', 'cap', 'power'], flows: ['fGas'], view: 'gas',
      s: 'Clicking stops when it lights.',
    },
    {
      t: `The gas oven: the ${t('glowbar', 'igniter')} glows until the ${t('valve', 'valve')} opens and the ${t('ovburner', 'burner')} lights.`,
      sc: 'A weak igniter never opens it.',
      glow: ['glowbar'], cool: ['valve', 'ovburner', 'regulator', 'gasline'], flows: ['fLine', 'fValve'], view: 'back',
      s: 'The board times it all.',
    },
  ],
  steam: [
    {
      t: `Gas: the ${t('glowbar', 'oven igniter')}.`,
      glow: ['glowbar'], view: 'back',
      s: '$240 to $340.',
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
    brew: 'Elements, fan, spark, oven igniter. Tap any part, or see the order we check an LG oven that won\'t heat.',
    brewsc: 'That is an LG after years of daily cooking. Turn the mode off to compare.',
    steam: 'Igniter or element first, then the sensor, then the board. If you smell gas, stop. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your LG range is doing. Red is what we check first, blue is next.',
    items: {
      zone: {
        t: 'One cooktop zone won\'t heat',
        s: ['zone', 'touch'],
        u: 'The element or its infinite switch.',
        c: 'Does the zone glow at all on high?',
      },
      click: {
        t: 'Burner clicks but won\'t light',
        s: ['igniter', 'cap', 'burner'],
        u: 'Cap, greasy igniter, then the spark module.',
        c: 'Reseat the cap; let a wet burner dry.',
      },
      nonstop: {
        t: 'Clicks with the knob off',
        s: ['knobs', 'spark'],
        u: 'A wet or failed spark switch.',
        c: 'After a spill, let it dry for a day.',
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
        c: 'Check both halves of the breaker.',
      },
      temp: {
        t: 'Runs hot or cold, F1 or F2',
        s: ['sensor', 'gasket'],
        u: 'A drifted sensor or a leaky gasket.',
        c: 'Use an oven thermometer on the middle rack.',
      },
      uneven: {
        t: 'Convection bakes unevenly',
        s: ['convfan', 'bake'],
        u: 'The convection fan motor.',
        c: 'Listen for the fan on a convection setting.',
      },
      locked: {
        t: 'Door stuck locked',
        s: ['latch'],
        u: 'The lock motor or switch.',
        c: 'Let it cool fully first.',
      },
    },
  },
};
