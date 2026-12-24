// Amana freestanding range: an electric coil-top with the oven door open, a gas cooktop with the grates off,
// and the back of a gas range with the rear panel removed. Three generated pictures: electric (served x
// 130–900, y 10–1000), gas (x 0–1024, y 30–990), back (x 90–970, y 20–1000). Facts from
// brands/amana-range-repair; prices at the higher of our Amana and range pages (owner ruling 2026-12-23). No
// code table: we have none verified for Amana ranges. Logos left as generated (owner ruling 2026-12-24).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const amanaRange: CutawayData = {
  slug: 'amana-range',
  scope: 'arg',
  imgPrefix: 'amana-range',
  figLabel: 'FIG. 01 · Amana range: an electric range with the oven open, a gas cooktop with the grates off, and the back of a gas range with the rear panel removed',
  views: [
    {
      key: 'electric', label: 'Electric · oven open',
      alt: 'A white freestanding electric coil-top range in light wood cabinets with the oven door folded down: four black spiral coil elements on chrome drip bowls, a back guard with four knobs and a small clock display, and inside the gray oven a broil element across the top, a thin temperature sensor rod at the upper left, two racks, the bake element in plain sight along the floor, a woven gasket and the hinges.',
      baseImage: '/images/guides/amana-range/cutaway-electric',
      baseSize: [1155, 1485],
      viewBox: [130, 10, 770, 990],
      hidden: [
        { id: 'pBake', d: 'M305,680 C420,668 610,668 728,680' },
      ],
      flows: [
        { id: 'fBake', cls: 'hot', href: 'pBake' },
      ],
      shapes: [
        '<polygon data-part="console" points="240,25 785,25 785,140 240,140"/>',
        '<polygon data-part="touch" points="262,48 362,48 362,102 262,102"/>',
        '<polygon data-part="touch" points="662,48 762,48 762,102 662,102"/>',
        '<polygon data-part="coil" points="248,208 448,208 448,308 248,308"/>',
        '<polygon data-part="coil" points="572,208 782,208 782,308 572,308"/>',
        '<polygon data-part="latch" points="484,352 552,352 552,374 484,374"/>',
        '<polygon data-part="broil" points="350,392 680,392 680,422 350,422"/>',
        '<polygon data-part="sensor" points="352,402 382,402 382,532 352,532"/>',
        '<polygon data-part="bake" points="300,632 732,632 732,722 300,722"/>',
        '<polygon data-part="gasket" points="238,390 262,390 262,722 238,722"/>',
        '<polygon data-part="gasket" points="765,390 790,390 790,722 765,722"/>',
        '<polygon data-part="hinge" points="222,702 246,702 246,748 222,748"/>',
        '<polygon data-part="hinge" points="780,702 804,702 804,748 780,748"/>',
        '<polygon data-part="door" points="140,740 885,740 885,868 140,868"/>',
      ].join('\n'),
      anchor: {
        console: [512, 82], touch: [312, 75], coil: [348, 258], latch: [518, 363], broil: [515, 407], sensor: [367, 467], bake: [516, 680], gasket: [250, 556], hinge: [234, 725], door: [512, 805],
      },
    },
    {
      key: 'gas', label: 'Gas cooktop · grates off',
      alt: 'A white freestanding gas range from above with the cast-iron grates set on the counter: four sealed burners with black caps and a small white spark igniter beside each, a larger high-output burner at the front right, four knobs on the front edge and a small blank display on the back guard.',
      baseImage: '/images/guides/amana-range/cutaway-gas',
      baseSize: [1536, 1440],
      viewBox: [0, 30, 1024, 960],
      hidden: [
        { id: 'pGas', d: 'M724,900 C724,840 724,780 724,700' },
      ],
      flows: [
        { id: 'fGas', cls: 'hot', href: 'pGas' },
      ],
      shapes: [
        '<polygon data-part="grates" points="0,300 160,300 160,800 0,800"/>',
        '<polygon data-part="display" points="432,110 602,110 602,188 432,188"/>',
        '<polygon data-part="burner" points="266,626 378,626 378,732 266,732"/>',
        '<polygon data-part="igniter" points="396,652 422,652 422,692 396,692"/>',
        '<polygon data-part="cap" points="650,398 748,398 748,484 650,484"/>',
        '<polygon data-part="power" points="650,602 798,602 798,742 650,742"/>',
        '<polygon data-part="knobs" points="198,885 862,885 862,952 198,952"/>',
      ].join('\n'),
      anchor: {
        grates: [80, 550], display: [517, 149], burner: [322, 679], igniter: [409, 672], cap: [699, 441], power: [724, 672], knobs: [530, 918],
      },
    },
    {
      key: 'back', label: 'Back · panel off',
      alt: 'The back of a freestanding gas range pulled from the wall with the rear panel removed: a green control board near the top, a black spark module box at the left, bundled wiring, a brass oven gas valve with copper tubing, the oven burner glowing through an opening at the bottom, a gas flex hose with a pressure regulator and a coiled power cord.',
      baseImage: '/images/guides/amana-range/cutaway-back',
      baseSize: [1320, 1470],
      viewBox: [90, 20, 880, 980],
      hidden: [
        { id: 'pLine', d: 'M400,815 C500,820 600,818 663,817 C700,760 700,600 640,560 C610,550 590,548 580,546' },
        { id: 'pValve', d: 'M508,605 C508,620 510,640 515,660' },
      ],
      flows: [
        { id: 'fLine', cls: 'hot', href: 'pLine' },
        { id: 'fValve', cls: 'hot', href: 'pValve' },
      ],
      shapes: [
        '<polygon data-part="board" points="405,72 775,72 775,305 405,305"/>',
        '<polygon data-part="harness" points="778,160 880,160 880,350 778,350"/>',
        '<polygon data-part="spark" points="168,130 348,130 348,320 168,320"/>',
        '<polygon data-part="valve" points="435,485 582,485 582,605 435,605"/>',
        '<polygon data-part="ovburner" points="370,630 668,630 668,742 370,742"/>',
        '<polygon data-part="glowbar" points="480,638 558,638 558,702 480,702"/>',
        '<polygon data-part="gasline" points="370,760 610,760 610,862 370,862"/>',
        '<polygon data-part="regulator" points="610,772 716,772 716,862 610,862"/>',
        '<polygon data-part="cord" points="812,240 880,240 880,980 700,980 700,860 812,860"/>',
      ].join('\n'),
      anchor: {
        board: [590, 190], harness: [830, 255], spark: [258, 225], valve: [508, 545], ovburner: [420, 690], glowbar: [519, 670], gasline: [470, 815], regulator: [663, 817], cord: [800, 920],
      },
    },
  ],
  controls: { start: 'Heat it', steam: 'Won\'t heat', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'Gas, flame and heat' },
  ],
  idle: 'Tap any part on any of the three pictures, or press Heat it and follow the heat through an electric and a gas Amana.',
  lead: 'Two walk-throughs: how an Amana range heats, electric and gas, and the order our techs check an oven that won\'t heat.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years of daily cooking.',
  },
  scale: {
    part: 'burner',
    on: 'Years-later mode: tap a coil, a gas burner, the oven igniter or the bake element to see good next to years of daily cooking.',
    off: 'Back to a well-kept range.',
  },
  negParts: ['coil', 'burner', 'glowbar', 'bake'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    coil: 'A blistered spot on the coil and a drip bowl crusted with burned grease. It sparks, then goes dead.',
    burner: 'Cap crusted, ports clogged, igniter greasy. Clicks, won\'t catch.',
    glowbar: 'Dull and cracked. It glows, but the oven never lights.',
    bake: 'Blistered and burned through. The oven stays cold.',
  },
  parts: {
    console: {
      c: 'Controls · technician',
      n: 'Back guard and display',
      b: 'Clock, oven settings and any code.',
      w: 'Write the code down before you call.',
    },
    coil: {
      c: 'Cooktop · technician',
      n: 'Coil element and drip bowl',
      b: 'The spiral coil glows red; it plugs into a terminal block under the cooktop.',
      w: 'One coil dead: the coil, its terminal block or the switch behind its knob. Coil $145 to $245.',
    },
    touch: {
      c: 'Controls · technician',
      n: 'Surface knobs',
      b: 'Each knob turns an infinite switch behind the back guard.',
      w: 'Stuck on high or dead: the switch behind the knob.',
    },
    latch: {
      c: 'Self-clean · technician',
      n: 'Door lock',
      b: 'Locks the door for self-clean.',
      w: 'Stuck locked after self-clean: lock motor $440 to $640.',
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
      w: 'Runs hot or cold: $200 to $340.',
    },
    bake: {
      c: 'Oven · technician',
      n: 'Bake element',
      b: 'Along the floor of the oven, in plain sight on most Amana electrics.',
      w: 'The usual electric no-heat part: $245 to $360.',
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
      w: 'No spark or nonstop clicking: $145 to $285.',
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
      t: `Electric: you turn a ${t('touch', 'knob')} and the ${t('coil', 'coil')} glows red.`,
      sc: 'A burned spot on the coil: sparks, then nothing.',
      cool: ['coil', 'touch'], view: 'electric',
      s: 'The switch behind the knob cycles it on and off.',
    },
    {
      t: `The oven: the ${t('bake', 'bake')} and ${t('broil', 'broil')} elements heat, the ${t('sensor', 'sensor')} reports back.`,
      sc: 'A burned element stays cold.',
      glow: ['bake', 'broil'], cool: ['sensor', 'gasket'], flows: ['fBake'], view: 'electric',
      s: 'The board cycles them to hold temperature.',
    },
    {
      t: `The ${t('gasket', 'gasket')} keeps the heat in, and the ${t('latch', 'lock')} holds the door for self-clean.`,
      cool: ['gasket', 'latch'], view: 'electric',
      s: 'Never put foil on the bake element.',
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
    brew: 'Coils, elements, spark, oven igniter. Tap any part, or see the order we check an Amana oven that won\'t heat.',
    brewsc: 'That is an Amana after years of daily cooking. Turn the mode off to compare.',
    steam: 'Igniter or element first, then the sensor, then the board. If you smell gas, stop. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Amana range is doing. Red is what we check first, blue is next.',
    items: {
      zone: {
        t: 'One coil won\'t heat',
        s: ['coil', 'touch'],
        u: 'The coil, its terminal block, then the infinite switch.',
        c: 'Swap it with a coil the same size: if it heats, it was the coil.',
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
        t: 'Runs hot or cold',
        s: ['sensor', 'gasket'],
        u: 'A drifted sensor or a leaky gasket.',
        c: 'Use an oven thermometer on the middle rack.',
      },
      spark: {
        t: 'A coil sparks or glows in one spot',
        s: ['coil', 'touch'],
        u: 'A burned coil or a burned terminal block.',
        c: 'Turn it off and don\'t use that coil.',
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
