// JennAir built-in electric wall oven (30-inch double, Rise / Nord, dual-fan convection, self-clean). Three
// generated pictures with no brand marks: the front with the upper door down (served x 30–1000, y 60–1000),
// the back on a dolly with the rear panel off (x 130–900, y 130–860) and the top with the cover off (x 0–1024,
// y 100–860). Facts from brands/jennair-wall-oven-repair; prices at the higher of our JennAir and JennAir
// wall oven pages (owner ruling 2026-12-23). No JennAir code table is published here: we have none verified.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const jennairWallOven: CutawayData = {
  slug: 'jennair-wall-oven',
  scope: 'jwo',
  imgPrefix: 'jennair-wall-oven',
  figLabel: 'FIG. 01 · JennAir built-in wall oven: the front with the upper door open, the back panel off, and the top cover off',
  views: [
    {
      key: 'front', label: 'Front · door open',
      alt: 'A stainless 30-inch double wall oven in dark walnut cabinets with the upper door folded down: a wide black glass display strip on top, a broil element across the top of the cobalt-gray cavity, a thin sensor probe at the upper left, a round convection fan cover on the back wall, two racks, a smooth floor over the hidden bake element, a black gasket with hinges at the bottom corners, a thick bar handle on the folded door, and the closed lower oven below.',
      baseImage: '/images/guides/jennair-wall-oven/cutaway-front',
      baseSize: [1455, 1410],
      viewBox: [30, 60, 970, 940],
      hidden: [
        { id: 'pConv', d: 'M513,468 C430,490 320,530 300,590 C420,650 610,650 740,590 C700,530 600,490 513,468' },
      ],
      flows: [
        { id: 'fConv', cls: 'hot', href: 'pConv' },
      ],
      shapes: [
        '<polygon data-part="console" points="122,68 900,68 900,195 122,195"/>',
        '<polygon data-part="latch" points="470,280 550,280 550,335 470,335"/>',
        '<polygon data-part="broil" points="312,276 712,276 712,312 312,312"/>',
        '<polygon data-part="sensor" points="300,330 345,330 345,462 300,462"/>',
        '<polygon data-part="convfan" points="428,383 598,383 598,553 428,553"/>',
        '<polygon data-part="rack" points="218,470 805,470 805,512 218,512"/>',
        '<polygon data-part="bake" points="232,632 800,632 800,692 232,692"/>',
        '<polygon data-part="gasket" points="186,255 212,255 212,700 186,700"/>',
        '<polygon data-part="gasket" points="812,255 838,255 838,700 812,700"/>',
        '<polygon data-part="hinge" points="164,672 190,672 190,732 164,732"/>',
        '<polygon data-part="hinge" points="834,672 860,672 860,732 834,732"/>',
        '<polygon data-part="door" points="35,730 990,730 990,862 35,862"/>',
        '<polygon data-part="lower" points="120,868 905,868 905,1000 120,1000"/>',
      ].join('\n'),
      anchor: {
        console: [512, 132], latch: [510, 322], broil: [512, 294], sensor: [322, 396], convfan: [513, 468], rack: [300, 491], bake: [516, 662], gasket: [199, 478], hinge: [177, 702], door: [512, 822], lower: [512, 934],
      },
    },
    {
      key: 'back', label: 'Back · panel off',
      alt: 'The back of a built-in wall oven on a padded dolly with the rear panel removed: gray insulation with a round opening where the convection fan motor sits beside a small terminal block for the ring element, two broil element terminals near the top and two bake element terminals near the bottom, a sensor plug and harness on the left, and a terminal block with a flexible metal conduit at the lower right.',
      baseImage: '/images/guides/jennair-wall-oven/cutaway-back',
      baseSize: [1155, 1095],
      viewBox: [130, 130, 770, 730],
      hidden: [
        { id: 'pPower', d: 'M753,726 C720,640 700,520 660,420 C620,330 560,280 515,255' },
      ],
      flows: [
        { id: 'fPower', cls: 'hot', href: 'pPower' },
      ],
      shapes: [
        '<polygon data-part="insulation" points="190,620 430,620 430,810 190,810"/>',
        '<polygon data-part="broilterm" points="430,228 600,228 600,282 430,282"/>',
        '<polygon data-part="fanmotor" points="355,350 668,350 668,650 355,650"/>',
        '<polygon data-part="sensorplug" points="198,418 262,418 262,518 198,518"/>',
        '<polygon data-part="harness" points="168,520 236,520 236,612 168,612"/>',
        '<polygon data-part="conduit" points="630,600 848,600 848,830 630,830"/>',
        '<polygon data-part="terminal" points="698,685 808,685 808,768 698,768"/>',
        '<polygon data-part="baketerm" points="436,718 592,718 592,768 436,768"/>',
      ].join('\n'),
      anchor: {
        insulation: [310, 715], broilterm: [515, 255], fanmotor: [490, 500], sensorplug: [230, 468], harness: [202, 566], conduit: [835, 640], terminal: [753, 726], baketerm: [514, 743],
      },
    },
    {
      key: 'top', label: 'Top · cover off',
      alt: 'The top of a built-in wall oven pulled partly out of a walnut cabinet with the cover off: a green control board with relays at the left, a smaller display board behind it with ribbon cables, a long cooling fan blower across the front, a black door lock motor assembly in the middle, a small round thermal limit at the back, wire harnesses and gray insulation.',
      baseImage: '/images/guides/jennair-wall-oven/cutaway-top',
      baseSize: [1536, 1140],
      viewBox: [0, 100, 1024, 760],
      hidden: [
        { id: 'pCool', d: 'M320,690 C450,600 620,470 830,370' },
      ],
      flows: [
        { id: 'fCool', cls: 'vent', href: 'pCool' },
      ],
      shapes: [
        '<polygon data-part="board" points="80,232 388,232 388,512 80,512"/>',
        '<polygon data-part="console" points="336,162 552,162 552,302 336,302"/>',
        '<polygon data-part="coolfan" points="300,640 520,520 640,400 830,340 862,400 700,480 560,560 380,722 300,700"/>',
        '<polygon data-part="lockmotor" points="495,400 672,400 672,582 495,582"/>',
        '<polygon data-part="limit" points="562,142 622,142 622,194 562,194"/>',
      ].join('\n'),
      anchor: {
        board: [234, 372], console: [444, 232], coolfan: [580, 520], lockmotor: [583, 491], limit: [592, 168],
      },
    },
  ],
  controls: { start: 'Bake', steam: 'Won\'t heat', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'Heat and power' },
    { cls: 'v', text: 'Cooling air' },
  ],
  idle: 'Tap any part on any of the three pictures, or press Bake and follow the power from the terminal block to the elements, and the cooling air over the board.',
  lead: 'Two walk-throughs: how a JennAir wall oven bakes and keeps its board cool, and the order our techs check one that won\'t heat.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years of baking and self-clean cycles.',
  },
  scale: {
    part: 'gasket',
    on: 'Years-later mode: tap the door gasket, the broil element, the convection fan or the bake element to see good next to years of use.',
    off: 'Back to a well-kept oven.',
  },
  negParts: ['gasket', 'broil', 'convfan', 'bake'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    gasket: 'Brittle and torn. Heat leaks; preheat drags on.',
    broil: 'Burned open with a scorch mark. No broil, slow preheat.',
    convfan: 'Grease baked into the slots. Uneven baking.',
    bake: 'Split and blistered. The oven won\'t bake.',
  },
  parts: {
    console: {
      c: 'Controls · technician',
      n: 'Control panel',
      b: 'Touch keys and display, wired to the board on top.',
      w: 'Dead keys or ghost touches: clean grease off the panel and cut power a minute.',
    },
    latch: {
      c: 'Door · technician',
      n: 'Lock latch',
      b: 'Where the lock hook catches the door for self-clean.',
      w: 'Won\'t lock or unlock: see the lock motor.',
    },
    broil: {
      c: 'Heat · technician',
      n: 'Broil element',
      b: 'The top element; it also helps preheat.',
      w: 'Burned open: $380 to $620.',
    },
    sensor: {
      c: 'Heat · technician',
      n: 'Temperature sensor',
      b: 'Tells the board how hot the cavity is.',
      w: 'A sensor code or a drifting temperature: $260 to $420.',
    },
    convfan: {
      c: 'Heat · technician',
      n: 'Convection fan and third element',
      b: 'Dual-fan convection heats the air right at the fan.',
      w: 'Third element $260 to $440; fan motor $440 to $720.',
    },
    rack: {
      c: 'Cavity · you can check',
      n: 'Rack',
      b: 'Chrome rack on side ladders.',
      w: 'Take racks out before self-clean unless the manual says otherwise.',
    },
    bake: {
      c: 'Heat · technician',
      n: 'Bake element',
      b: 'Under the floor on most models, out of sight.',
      w: 'The usual no-heat part: $380 to $620. No foil on the floor.',
    },
    gasket: {
      c: 'Door · you can check',
      n: 'Door gasket',
      b: 'Keeps the heat in the cavity.',
      w: 'Torn or flat: $195 to $340.',
    },
    hinge: {
      c: 'Door · technician',
      n: 'Door hinges',
      b: 'Spring hinges carry the heavy door.',
      w: 'Sags or won\'t close: a pair $300 to $500.',
    },
    door: {
      c: 'Door · technician',
      n: 'Oven door and glass',
      b: 'Several panes with air between them.',
      w: 'Cracked inner glass: $440 to $740.',
    },
    lower: {
      c: 'Double oven',
      n: 'Lower oven',
      b: 'Its own elements and sensor, one shared control.',
      w: 'One cavity dead, the other fine: usually that cavity\'s element or sensor. We quote each cavity.',
    },
    insulation: {
      c: 'Cavity',
      n: 'Insulation blanket',
      b: 'Wraps the cavity so the heat stays off the cabinet.',
      w: 'We put it back exactly where it was.',
    },
    broilterm: {
      c: 'Heat · technician',
      n: 'Broil element terminals',
      b: 'Where the broil element\'s wires connect at the back.',
      w: 'A burned terminal looks like a dead element.',
    },
    fanmotor: {
      c: 'Heat · technician',
      n: 'Convection fan motor',
      b: 'Spins the fan from behind the cavity.',
      w: 'Grinds or stops: $440 to $720.',
    },
    sensorplug: {
      c: 'Heat · technician',
      n: 'Sensor plug',
      b: 'Where the sensor meets the harness.',
      w: 'A loose plug throws a sensor code too; we check it before the sensor.',
    },
    harness: {
      c: 'Power · technician',
      n: 'Wire harness',
      b: 'High-temperature wiring from the board to every part.',
      w: 'Heat-cracked insulation: we check it on every call.',
    },
    conduit: {
      c: 'Power · technician only',
      n: 'Power conduit',
      b: 'A wall oven is hard-wired to its own 240-volt circuit.',
      w: 'Never pull the oven out or open this yourself.',
    },
    terminal: {
      c: 'Power · technician only',
      n: 'Terminal block',
      b: 'Where the house wiring meets the oven.',
      w: 'A burned screw: no heat, or one cavity dead.',
    },
    baketerm: {
      c: 'Heat · technician',
      n: 'Bake element terminals',
      b: 'Where the bake element\'s wires connect at the back.',
      w: 'Checked with the element on every no-heat call.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Control board',
      b: 'Its relays switch the elements, the fans and the lock.',
      w: 'A board code, a dead display or a relay that won\'t close: $520 to $880.',
    },
    coolfan: {
      c: 'Cooling · technician',
      n: 'Cooling fan',
      b: 'Pushes air over the board and out the front vent.',
      w: 'Running after the oven is off is normal. Loud or dead: we test the motor.',
    },
    limit: {
      c: 'Safety · technician',
      n: 'Thermal fuse',
      b: 'Cuts power if the top of the oven overheats.',
      w: 'Blows when the cooling fan stops. $260 to $420; we find why.',
    },
    lockmotor: {
      c: 'Door · technician',
      n: 'Door lock motor',
      b: 'Locks the door for self-clean.',
      w: 'A lock code or a door stuck locked: $440 to $640.',
    },
  },
  brew: [
    {
      t: `Power comes in at the ${t('terminal', 'terminal block')}; you press Bake on the ${t('console', 'panel')}.`,
      cool: ['terminal', 'conduit'], glow: ['terminal'], view: 'back',
      s: 'The display shows preheat.',
    },
    {
      t: `A relay on the ${t('board', 'board')} closes, and the ${t('coolfan', 'cooling fan')} starts.`,
      cool: ['board', 'coolfan', 'limit'], flows: ['fCool'], view: 'top',
      s: 'You hear the fan right away.',
    },
    {
      t: `Current runs through the ${t('baketerm', 'terminals')} to the ${t('bake', 'bake')} and ${t('broil', 'broil')} elements.`,
      sc: 'A split element stays cold.',
      glow: ['baketerm', 'broilterm', 'bake', 'broil'], flows: ['fPower'], view: 'back',
      s: 'The display shows when preheat is done.',
    },
    {
      t: `The ${t('convfan', 'convection fan')} spreads the heat; the ${t('gasket', 'gasket')} keeps it in.`,
      sc: 'Grease and a torn gasket: uneven and slow.',
      glow: ['convfan'], cool: ['gasket', 'rack'], flows: ['fConv'], view: 'front',
      s: 'Even heat on every rack.',
    },
    {
      t: `The ${t('sensor', 'sensor')} reports back and the board cycles the elements.`,
      cool: ['sensor'], view: 'front',
      s: 'It holds the set temperature.',
    },
  ],
  steam: [
    {
      t: `First the ${t('bake', 'bake element')}.`,
      glow: ['bake'], view: 'front',
      s: '$380 to $620.',
    },
    {
      t: `Then its ${t('baketerm', 'terminals')} and the ${t('broil', 'broil element')}.`,
      glow: ['baketerm'], view: 'back',
      s: 'Broil $380 to $620.',
    },
    {
      t: `Then the ${t('sensor', 'sensor')}.`,
      glow: ['sensor'], view: 'front',
      s: '$260 to $420.',
    },
    {
      t: `Last the ${t('board', 'control board')}.`,
      glow: ['board'], view: 'top',
      s: '$520 to $880.',
    },
  ],
  done: {
    brew: 'Power, relay, elements, fan, sensor. Tap any part, or see the order we check a JennAir wall oven that won\'t heat.',
    brewsc: 'That is a JennAir wall oven after years of baking and self-clean. Turn the mode off to compare.',
    steam: 'Element and its terminals first, then the sensor, then the board. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your JennAir wall oven is doing. Red is what we check first, blue is next.',
    items: {
      noheat: {
        t: 'Won\'t heat',
        s: ['bake', 'baketerm', 'board'],
        u: 'The bake element, then a relay.',
        c: 'Check both halves of the breaker.',
      },
      onecav: {
        t: 'One oven of a double is dead',
        s: ['lower', 'bake', 'sensor'],
        u: 'That cavity\'s element or sensor.',
        c: 'Note which oven and any code.',
      },
      temp: {
        t: 'Runs hot or cold',
        s: ['sensor', 'sensorplug', 'gasket'],
        u: 'A drifted sensor or a loose plug.',
        c: 'Use an oven thermometer on the middle rack.',
      },
      uneven: {
        t: 'Convection bakes unevenly',
        s: ['convfan', 'fanmotor'],
        u: 'The third element or the fan motor.',
        c: 'Compare a plain Bake cycle.',
      },
      code: {
        t: 'F-code on the display',
        s: ['board', 'sensor', 'console', 'lockmotor'],
        u: 'Sensor, keys, board or lock: the code points at one.',
        c: 'Write down both parts of the code.',
      },
      locked: {
        t: 'Door stuck locked',
        s: ['lockmotor', 'latch'],
        u: 'The lock motor or its switch.',
        c: 'Let it cool completely. Don\'t force it.',
      },
      shutoff: {
        t: 'Shuts off mid-bake',
        s: ['coolfan', 'limit'],
        u: 'A dead cooling fan trips the thermal fuse.',
        c: 'Listen for the fan when you start it.',
      },
      door: {
        t: 'Door won\'t close right',
        s: ['hinge', 'gasket'],
        u: 'Worn hinges.',
        c: 'Look for a gap at the top of the door.',
      },
    },
  },
};
