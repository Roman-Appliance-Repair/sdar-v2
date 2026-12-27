// Samsung freestanding range: an electric smooth-top with the oven door open, a gas cooktop with the grates
// off, and the back of a gas range with the rear panel removed (Wi-Fi board beside the main board). Three
// generated pictures with no brand marks (knob marks and small print blurred): electric (served x 150–870,
// y 20–980), gas (x 0–1024, y 150–850), back (x 120–910, y 40–1000). Facts from brands/samsung-range-repair
// and oven-repair/error-codes (Samsung C-24 over-temp, C-10 sensor, legacy SE/5E sensor, C-F0
// communication); prices at the higher of our range and Samsung pages (owner ruling 2026-12-23).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const samsungRange: CutawayData = {
  slug: 'samsung-range',
  scope: 'srg',
  imgPrefix: 'samsung-range',
  figLabel: 'FIG. 01 · Samsung range: an electric range with the oven open, a gas cooktop with the grates off, and the back of a gas range with the rear panel removed',
  views: [
    {
      key: 'electric', label: 'Electric · oven open',
      alt: 'A black stainless freestanding electric range in navy blue cabinets with the oven door folded down: a black glass smooth-top with five radiant zones, a wide blank touch display on the back guard, four knobs on the front edge, and inside the oven a broil element across the top, a thin temperature sensor rod at the upper right, a round convection fan cover, two racks, a smooth floor over the hidden bake element, a woven gasket and the hinges.',
      baseImage: '/images/guides/samsung-range/cutaway-electric',
      baseSize: [1080, 1440],
      viewBox: [150, 20, 720, 960],
      hidden: [
        { id: 'pBake', d: 'M276,703 C420,690 610,690 756,703' },
        { id: 'pConv', d: 'M512,506 C420,530 330,590 330,650 C460,690 620,680 720,610' },
      ],
      flows: [
        { id: 'fBake', cls: 'hot', href: 'pBake' },
        { id: 'fConv', cls: 'hot', href: 'pConv' },
      ],
      shapes: [
        '<polygon data-part="console" points="250,35 775,35 775,155 250,155"/>',
        '<polygon data-part="glass" points="195,212 830,212 830,268 195,268"/>',
        '<polygon data-part="zone" points="535,250 735,250 735,290 535,290"/>',
        '<polygon data-part="touch" points="225,268 345,268 345,306 225,306"/>',
        '<polygon data-part="touch" points="675,268 800,268 800,306 675,306"/>',
        '<polygon data-part="latch" points="482,382 548,382 548,402 482,402"/>',
        '<polygon data-part="broil" points="345,418 680,418 680,442 345,442"/>',
        '<polygon data-part="sensor" points="612,430 752,430 752,535 612,535"/>',
        '<polygon data-part="convfan" points="430,425 595,425 595,588 430,588"/>',
        '<polygon data-part="bake" points="272,670 760,670 760,736 272,736"/>',
        '<polygon data-part="gasket" points="238,412 262,412 262,750 238,750"/>',
        '<polygon data-part="gasket" points="765,412 789,412 789,750 765,750"/>',
        '<polygon data-part="hinge" points="218,718 242,718 242,778 218,778"/>',
        '<polygon data-part="hinge" points="783,718 807,718 807,778 783,778"/>',
        '<polygon data-part="door" points="155,760 870,760 870,900 155,900"/>',
      ].join('\n'),
      anchor: {
        console: [512, 95], glass: [370, 240], zone: [635, 270], touch: [285, 287], latch: [515, 392], broil: [512, 430], sensor: [690, 470], convfan: [512, 506], bake: [516, 703], gasket: [250, 580], hinge: [230, 748], door: [512, 835],
      },
    },
    {
      key: 'gas', label: 'Gas cooktop · grates off',
      alt: 'A black stainless gas range from above with the side grates set on the counter: four round sealed burners with black caps and a small white spark igniter beside each, a large high-output burner at the front right, an oval center burner under the middle grate, five knobs along the front and a small blank display on the back guard.',
      baseImage: '/images/guides/samsung-range/cutaway-gas',
      baseSize: [1536, 1050],
      viewBox: [0, 150, 1024, 700],
      hidden: [
        { id: 'pGas', d: 'M726,830 C726,780 726,720 726,650' },
      ],
      flows: [
        { id: 'fGas', cls: 'hot', href: 'pGas' },
      ],
      shapes: [
        '<polygon data-part="grates" points="0,285 130,285 130,735 0,735"/>',
        '<polygon data-part="display" points="425,185 600,185 600,247 425,247"/>',
        '<polygon data-part="burner" points="232,555 357,555 357,680 232,680"/>',
        '<polygon data-part="igniter" points="278,662 300,662 300,694 278,694"/>',
        '<polygon data-part="cap" points="668,345 775,345 775,450 668,450"/>',
        '<polygon data-part="oval" points="455,405 567,405 567,612 455,612"/>',
        '<polygon data-part="power" points="640,540 812,540 812,695 640,695"/>',
        '<polygon data-part="knobs" points="200,790 830,790 830,850 200,850"/>',
      ].join('\n'),
      anchor: {
        grates: [65, 510], display: [512, 216], burner: [295, 610], igniter: [289, 678], cap: [721, 397], oval: [511, 508], power: [726, 617], knobs: [515, 820],
      },
    },
    {
      key: 'back', label: 'Back · panel off',
      alt: 'The back of a freestanding gas range pulled from the wall with the rear panel removed: a green control board with a small Wi-Fi board on it near the top, a black spark module box at the left, bundled wiring, a brass oven gas valve with copper tubing, the glowing oven igniter at the bottom of the oven, a gas hose with a pressure regulator on the floor and a coiled power cord.',
      baseImage: '/images/guides/samsung-range/cutaway-back',
      baseSize: [1185, 1440],
      viewBox: [120, 40, 790, 960],
      hidden: [
        { id: 'pLine', d: 'M230,935 C300,920 360,910 401,937 C500,900 560,880 600,860 C560,800 540,700 525,648' },
        { id: 'pValve', d: 'M590,586 C690,590 715,640 700,705' },
      ],
      flows: [
        { id: 'fLine', cls: 'hot', href: 'pLine' },
        { id: 'fValve', cls: 'hot', href: 'pValve' },
      ],
      shapes: [
        '<polygon data-part="board" points="392,155 672,155 672,348 392,348"/>',
        '<polygon data-part="harness" points="700,200 792,200 792,540 700,540"/>',
        '<polygon data-part="spark" points="208,185 320,185 320,352 208,352"/>',
        '<polygon data-part="valve" points="450,525 600,525 600,648 450,648"/>',
        '<polygon data-part="ovburner" points="330,728 720,728 720,762 330,762"/>',
        '<polygon data-part="glowbar" points="338,684 692,684 692,726 338,726"/>',
        '<polygon data-part="gasline" points="125,880 605,880 605,985 125,985"/>',
        '<polygon data-part="regulator" points="350,885 452,885 452,990 350,990"/>',
        '<polygon data-part="cord" points="635,690 910,690 910,975 635,975"/>',
      ].join('\n'),
      anchor: {
        board: [532, 252], harness: [746, 370], spark: [264, 268], valve: [525, 586], ovburner: [525, 745], glowbar: [515, 705], gasline: [230, 935], regulator: [401, 937], cord: [835, 925],
      },
    },
  ],
  controls: { start: 'Heat it', steam: 'Won\'t heat', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'Gas, flame and heat' },
  ],
  idle: 'Tap any part on any of the three pictures, or press Heat it and follow the heat through an electric and a gas Samsung.',
  lead: 'Two walk-throughs: how a Samsung range heats, electric and gas, and the order our techs check an oven that won\'t heat.',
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
      w: 'C-24: the oven heated faster than normal. Clear the vent at the back of the cooktop first.',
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
      w: 'C-10 during cooking, or runs hot or cold: $200 to $340.',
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
    brew: 'Elements, fan, spark, oven igniter. Tap any part, or see the order we check a Samsung oven that won\'t heat.',
    brewsc: 'That is a Samsung after years of daily cooking. Turn the mode off to compare.',
    steam: 'Igniter or element first, then the sensor, then the board. If you smell gas, stop. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Samsung range is doing. Red is what we check first, blue is next.',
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
        t: 'Runs hot or cold, C-10 during cooking',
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
