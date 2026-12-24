// Kenmore freestanding range (790-series, built by Kenmore): an electric smooth-top range with the oven
// door open, a gas cooktop with the grates off, and the back of a gas range with the rear panel removed.
// Three generated pictures with no brand marks (knob marks and small print blurred): electric (served
// x 150–870, y 40–1000), gas (x 0–1024, y 40–1000), back (x 190–880, y 85–980). Facts from
// brands/kenmore-oven-repair and oven-repair/error-codes (Kenmore F10, F30/F31, F90–F94 on 790-series
// models); prices at the higher of our range and Kenmore pages (owner ruling 2026-12-23).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const kenmoreRange: CutawayData = {
  slug: 'kenmore-range',
  scope: 'krg',
  imgPrefix: 'kenmore-range',
  figLabel: 'FIG. 01 · Kenmore range: an electric range with the oven open, a gas cooktop with the grates off, and the back of a gas range with the rear panel removed',
  views: [
    {
      key: 'electric', label: 'Electric · oven open',
      alt: 'A stainless freestanding electric range in white shaker cabinets with the oven door folded down: a black glass smooth-top with four radiant zone circles, a back guard with a small display and four knobs, and inside the oven a broil element across the top, a thin temperature sensor rod, a round convection fan cover, two racks, a smooth floor over the hidden bake element, a woven gasket and the hinges.',
      baseImage: '/images/guides/kenmore-range/cutaway-electric',
      baseSize: [1080, 1440],
      viewBox: [150, 40, 720, 960],
      hidden: [
        { id: 'pBake', d: 'M290,672 C420,660 610,660 740,672' },
        { id: 'pConv', d: 'M514,456 C420,480 330,540 330,600 C460,640 620,630 720,560' },
      ],
      flows: [
        { id: 'fBake', cls: 'hot', href: 'pBake' },
        { id: 'fConv', cls: 'hot', href: 'pConv' },
      ],
      shapes: [
        '<polygon data-part="console" points="272,50 750,50 750,150 272,150"/>',
        '<polygon data-part="touch" points="288,72 392,72 392,120 288,120"/>',
        '<polygon data-part="touch" points="632,72 738,72 738,120 632,120"/>',
        '<polygon data-part="glass" points="222,212 805,212 805,300 222,300"/>',
        '<polygon data-part="zone" points="532,244 732,244 732,282 532,282"/>',
        '<polygon data-part="latch" points="478,322 548,322 548,346 478,346"/>',
        '<polygon data-part="broil" points="360,362 676,362 676,388 360,388"/>',
        '<polygon data-part="sensor" points="330,366 362,366 362,470 330,470"/>',
        '<polygon data-part="convfan" points="430,375 598,375 598,538 430,538"/>',
        '<polygon data-part="bake" points="286,640 745,640 745,702 286,702"/>',
        '<polygon data-part="gasket" points="262,360 284,360 284,715 262,715"/>',
        '<polygon data-part="gasket" points="745,360 767,360 767,715 745,715"/>',
        '<polygon data-part="hinge" points="236,668 260,668 260,738 236,738"/>',
        '<polygon data-part="hinge" points="764,668 788,668 788,738 764,738"/>',
        '<polygon data-part="door" points="160,720 865,720 865,915 160,915"/>',
      ].join('\n'),
      anchor: {
        console: [512, 100], glass: [380, 280], zone: [632, 263], touch: [340, 96], latch: [512, 334], broil: [518, 375], sensor: [346, 418], convfan: [514, 456], bake: [515, 671], gasket: [273, 540], hinge: [248, 703], door: [512, 860],
      },
    },
    {
      key: 'gas', label: 'Gas cooktop · grates off',
      alt: 'A stainless gas range from above with the cast-iron grates set aside on the counter: four round sealed burners with black caps and a small white spark igniter beside each, an oval center burner, five knobs along the front and a small display on the back guard.',
      baseImage: '/images/guides/kenmore-range/cutaway-gas',
      baseSize: [1536, 1440],
      viewBox: [0, 40, 1024, 960],
      hidden: [
        { id: 'pGas', d: 'M742,860 C742,800 742,740 742,660' },
      ],
      flows: [
        { id: 'fGas', cls: 'hot', href: 'pGas' },
      ],
      shapes: [
        '<polygon data-part="grates" points="0,295 150,295 150,710 0,710"/>',
        '<polygon data-part="display" points="430,100 600,100 600,180 430,180"/>',
        '<polygon data-part="burner" points="208,575 362,575 362,705 208,705"/>',
        '<polygon data-part="igniter" points="262,660 292,660 292,700 262,700"/>',
        '<polygon data-part="cap" points="685,386 762,386 762,442 685,442"/>',
        '<polygon data-part="oval" points="455,425 575,425 575,645 455,645"/>',
        '<polygon data-part="power" points="665,575 818,575 818,705 665,705"/>',
        '<polygon data-part="knobs" points="200,820 830,820 830,895 200,895"/>',
      ].join('\n'),
      anchor: {
        grates: [75, 500], display: [515, 140], burner: [285, 625], igniter: [277, 680], cap: [723, 414], oval: [515, 535], power: [742, 625], knobs: [515, 858],
      },
    },
    {
      key: 'back', label: 'Back · panel off',
      alt: 'The back of a freestanding gas range pulled from the wall with the rear panel removed: a green control board near the top, a black spark module box, bundled wiring, a brass oven gas valve with a copper tube running down past the opening where the glowing oven igniter shows, a gas hose with a pressure regulator along the bottom and a coiled power cord.',
      baseImage: '/images/guides/kenmore-range/cutaway-back',
      baseSize: [1035, 1343],
      viewBox: [190, 85, 690, 895],
      hidden: [
        { id: 'pLine', d: 'M600,900 C620,860 660,800 697,757 C700,600 700,480 690,420 C650,440 600,470 562,482' },
        { id: 'pValve', d: 'M512,525 C510,580 510,620 512,650' },
      ],
      flows: [
        { id: 'fLine', cls: 'hot', href: 'pLine' },
        { id: 'fValve', cls: 'hot', href: 'pValve' },
      ],
      shapes: [
        '<polygon data-part="board" points="380,195 690,195 690,355 380,355"/>',
        '<polygon data-part="harness" points="640,230 762,230 762,420 640,420"/>',
        '<polygon data-part="spark" points="250,340 358,340 358,490 250,490"/>',
        '<polygon data-part="valve" points="462,440 562,440 562,525 462,525"/>',
        '<polygon data-part="ovburner" points="350,612 670,612 670,642 350,642"/>',
        '<polygon data-part="glowbar" points="382,646 650,646 650,690 382,690"/>',
        '<polygon data-part="regulator" points="660,715 735,715 735,800 660,800"/>',
        '<polygon data-part="gasline" points="540,760 700,760 700,935 540,935"/>',
        '<polygon data-part="cord" points="700,575 870,575 870,965 700,965"/>',
      ].join('\n'),
      anchor: {
        board: [535, 275], harness: [700, 325], spark: [304, 415], valve: [512, 482], ovburner: [510, 627], glowbar: [516, 668], regulator: [697, 757], gasline: [600, 870], cord: [820, 880],
      },
    },
  ],
  controls: { start: 'Heat it', steam: 'Won\'t heat', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'Gas, flame and heat' },
  ],
  idle: 'Tap any part on any of the three pictures, or press Heat it and follow the heat through an electric and a gas Kenmore.',
  lead: 'Two walk-throughs: how a Kenmore range heats, electric and gas, and the order our techs check an oven that won\'t heat.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years of daily cooking.',
  },
  scale: {
    part: 'burner',
    on: 'Years-later mode: tap the glass top, a gas burner, the door gasket or the bake element to see good next to years of daily cooking.',
    off: 'Back to a well-kept range.',
  },
  negParts: ['glass', 'burner', 'gasket', 'bake'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    glass: 'Burnt-on sugar and a crack. A cracked top is a replacement.',
    burner: 'Cap crusted, ports clogged, igniter greasy. Clicks, won\'t catch.',
    gasket: 'Frayed and flattened. Heat escapes; the front gets hot.',
    bake: 'Blistered and burned through. The oven stays cold.',
  },
  parts: {
    console: {
      c: 'Controls · technician',
      n: 'Back guard and display',
      b: 'Clock, oven settings and any code.',
      w: 'Write the code down before you call.',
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
      b: 'A ribbon element under the glass, switched by its knob.',
      w: 'One zone dead: the element or its switch, $185 to $285.',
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
      w: 'F90 to F94 or stuck locked: lock motor $440 to $640.',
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
      w: 'F30 or F31, or runs hot or cold: $200 to $340.',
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
      t: `Electric: you turn a ${t('touch', 'knob')} and the ${t('zone', 'element')} under the glass glows red.`,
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
    brew: 'Elements, fan, spark, oven igniter. Tap any part, or see the order we check a Kenmore oven that won\'t heat.',
    brewsc: 'That is a Kenmore after years of daily cooking. Turn the mode off to compare.',
    steam: 'Igniter or element first, then the sensor, then the board. If you smell gas, stop. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Kenmore range is doing. Red is what we check first, blue is next.',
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
        t: 'Runs hot or cold, F30 or F31',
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
        t: 'Door stuck locked, F90 to F94',
        s: ['latch'],
        u: 'The lock motor or switch.',
        c: 'Let it cool fully first.',
      },
    },
  },
};
