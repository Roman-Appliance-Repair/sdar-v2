// LG built-in electric wall oven (30-inch double, convection, self-clean and EasyClean). Three generated
// pictures: the front with the upper door down (served x 50–975, y 60–1000), the back on a dolly with the rear
// panel off (x 45–1005, y 20–980) and the top with the cover off (x 0–1024, y 60–960). Codes from our
// oven error-codes page (LG range list: F1/F2, F3, F9, F10/F20, F27). Prices at the higher of our LG and wall
// oven pages (owner ruling 2026-12-23). Logos left as generated (owner ruling 2026-12-24).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const lgWallOven: CutawayData = {
  slug: 'lg-wall-oven',
  scope: 'lwo',
  imgPrefix: 'lg-wall-oven',
  figLabel: 'FIG. 01 · LG built-in wall oven: the front with the upper door open, the back panel off, and the top cover off',
  views: [
    {
      key: 'front', label: 'Front · door open',
      alt: 'A black stainless 30-inch double wall oven in gray flat-panel cabinets with the upper door folded down: a glass touch panel with a display on top, a broil element across the ceiling of the dark blue-gray cavity, a thin temperature sensor rod at the upper left, a round convection fan cover in the back wall, two chrome racks, a smooth floor over the hidden bake element, a woven gasket and the hinges, and the closed lower oven below.',
      baseImage: '/images/guides/lg-wall-oven/cutaway-front',
      baseSize: [1388, 1410],
      viewBox: [50, 60, 925, 940],
      hidden: [
        { id: 'pConv', d: 'M512,414 C430,440 300,480 280,540 C420,580 620,580 760,540 C710,480 600,440 512,414' },
      ],
      flows: [
        { id: 'fConv', cls: 'hot', href: 'pConv' },
      ],
      shapes: [
        '<polygon data-part="console" points="200,85 825,85 825,175 200,175"/>',
        '<polygon data-part="latch" points="465,262 560,262 560,292 465,292"/>',
        '<polygon data-part="broil" points="300,238 720,238 720,262 300,262"/>',
        '<polygon data-part="sensor" points="283,285 320,285 320,488 283,488"/>',
        '<polygon data-part="convfan" points="425,338 600,338 600,490 425,490"/>',
        '<polygon data-part="rack" points="225,370 805,370 805,405 225,405"/>',
        '<polygon data-part="bake" points="225,600 805,600 805,660 225,660"/>',
        '<polygon data-part="gasket" points="190,240 215,240 215,680 190,680"/>',
        '<polygon data-part="gasket" points="812,240 837,240 837,680 812,680"/>',
        '<polygon data-part="hinge" points="170,645 192,645 192,702 170,702"/>',
        '<polygon data-part="hinge" points="833,645 855,645 855,702 833,702"/>',
        '<polygon data-part="door" points="55,690 965,690 965,815 55,815"/>',
        '<polygon data-part="lower" points="140,820 885,820 885,1000 140,1000"/>',
      ].join('\n'),
      anchor: {
        console: [512, 130], latch: [512, 277], broil: [380, 250], sensor: [301, 386], convfan: [512, 414], rack: [700, 388], bake: [512, 630], gasket: [202, 460], hinge: [181, 673], door: [512, 752], lower: [512, 910],
      },
    },
    {
      key: 'back', label: 'Back · panel off',
      alt: 'The back of a built-in wall oven on a dolly with the rear panel off: a gray insulation blanket, the convection fan motor in the center, the broil element terminals at the top and the bake element terminals at the bottom, a sensor plug and harness down the left, a metal conduit and a terminal block at the lower right.',
      baseImage: '/images/guides/lg-wall-oven/cutaway-back',
      baseSize: [1440, 1440],
      viewBox: [45, 20, 960, 960],
      hidden: [
        { id: 'pPower', d: 'M801,755 C760,640 700,560 640,470 C600,380 560,260 517,170' },
      ],
      flows: [
        { id: 'fPower', cls: 'hot', href: 'pPower' },
      ],
      shapes: [
        '<polygon data-part="insulation" points="640,200 940,200 940,480 640,480"/>',
        '<polygon data-part="broilterm" points="345,130 690,130 690,195 345,195"/>',
        '<polygon data-part="fanmotor" points="405,400 615,400 615,610 405,610"/>',
        '<polygon data-part="sensorplug" points="160,262 222,262 222,336 160,336"/>',
        '<polygon data-part="harness" points="112,340 230,340 230,800 112,800"/>',
        '<polygon data-part="conduit" points="560,585 810,585 810,712 560,712"/>',
        '<polygon data-part="terminal" points="755,712 848,712 848,798 755,798"/>',
        '<polygon data-part="baketerm" points="390,742 650,742 650,800 390,800"/>',
      ].join('\n'),
      anchor: {
        insulation: [790, 340], broilterm: [517, 162], fanmotor: [510, 505], sensorplug: [191, 299], harness: [171, 570], conduit: [685, 648], terminal: [801, 755], baketerm: [520, 771],
      },
    },
    {
      key: 'top', label: 'Top · cover off',
      alt: 'The top of a built-in wall oven with the cover off: a green control board at the left, a long tangential cooling fan across the middle, the door lock motor and latch at the front, a small round thermal fuse at the back, bundled wiring and the back of the glass touch panel along the front.',
      baseImage: '/images/guides/lg-wall-oven/cutaway-top',
      baseSize: [1536, 1350],
      viewBox: [0, 60, 1024, 900],
      hidden: [
        { id: 'pCool', d: 'M330,500 C500,500 680,500 840,500' },
      ],
      flows: [
        { id: 'fCool', cls: 'vent', href: 'pCool' },
      ],
      shapes: [
        '<polygon data-part="board" points="112,395 292,395 292,622 112,622"/>',
        '<polygon data-part="console" points="50,780 990,780 990,845 50,845"/>',
        '<polygon data-part="coolfan" points="312,415 852,415 852,588 312,588"/>',
        '<polygon data-part="lockmotor" points="385,598 622,598 622,792 385,792"/>',
        '<polygon data-part="limit" points="488,260 592,260 592,332 488,332"/>',
      ].join('\n'),
      anchor: {
        board: [202, 508], console: [520, 812], coolfan: [582, 500], lockmotor: [503, 695], limit: [540, 296],
      },
    },
  ],
  controls: { start: 'Bake', steam: 'Won\'t heat', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'Heat and power' },
    { cls: 'v', text: 'Cooling air' },
  ],
  idle: 'Tap any part on any of the three pictures, or press Bake and follow the power from the terminal block to the elements, and the cooling air over the board.',
  lead: 'Two walk-throughs: how an LG wall oven bakes and keeps its board cool, and the order our techs check one that won\'t heat.',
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
      w: 'F3 is a stuck or shorted key. Clean grease off the panel and cut power a minute.',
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
      w: 'Burned open: $245 to $420.',
    },
    sensor: {
      c: 'Heat · technician',
      n: 'Temperature sensor',
      b: 'Tells the board how hot the cavity is.',
      w: 'F1 or F2, or a drifting temperature: $200 to $360.',
    },
    convfan: {
      c: 'Heat · technician',
      n: 'ProBake convection fan and element',
      b: 'ProBake puts a heating element behind the fan, so the heat starts at the back wall.',
      w: 'Convection element $280 to $460; fan motor $320 to $520.',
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
      b: 'Hidden under the smooth floor, out of sight.',
      w: 'F9 or no heat: $245 to $420. No foil on the floor.',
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
      w: 'Sags or won\'t close: a pair $295 to $435.',
    },
    door: {
      c: 'Door · technician',
      n: 'Oven door and glass',
      b: 'Several panes with air between them.',
      w: 'Cracked inner glass: $340 to $580.',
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
      w: 'Grinds or stops: $320 to $520.',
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
      w: 'A board code, a dead display or a relay that won\'t close: $440 to $720.',
    },
    coolfan: {
      c: 'Cooling · technician',
      n: 'Cooling fan',
      b: 'Pushes air over the board and out the front vent.',
      w: 'Running after the oven is off is normal. F27 during self-clean: the fan stalled. Stop the cycle and let it cool.',
    },
    limit: {
      c: 'Safety · technician',
      n: 'Thermal fuse',
      b: 'Cuts power if the top of the oven overheats.',
      w: 'Blows when the cooling fan stops. $200 to $340; we find why.',
    },
    lockmotor: {
      c: 'Door · technician',
      n: 'Door lock motor',
      b: 'Locks the door for self-clean.',
      w: 'F10 or F20, or a door stuck locked: $440 to $640.',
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
      s: '$245 to $420.',
    },
    {
      t: `Then its ${t('baketerm', 'terminals')} and the ${t('broil', 'broil element')}.`,
      glow: ['baketerm'], view: 'back',
      s: 'Broil $245 to $420.',
    },
    {
      t: `Then the ${t('sensor', 'sensor')}.`,
      glow: ['sensor'], view: 'front',
      s: '$200 to $360.',
    },
    {
      t: `Last the ${t('board', 'control board')}.`,
      glow: ['board'], view: 'top',
      s: '$440 to $720.',
    },
  ],
  done: {
    brew: 'Power, relay, elements, fan, sensor. Tap any part, or see the order we check an LG wall oven that won\'t heat.',
    brewsc: 'That is an LG wall oven after years of baking and self-clean. Turn the mode off to compare.',
    steam: 'Element and its terminals first, then the sensor, then the board. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your LG wall oven is doing. Red is what we check first, blue is next.',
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
        u: 'The ProBake element or the fan motor.',
        c: 'Compare a plain Bake cycle.',
      },
      code: {
        t: 'F1, F3, F9, F10 or F27',
        s: ['board', 'sensor', 'console', 'lockmotor'],
        u: 'F1/F2 sensor, F3 keys, F9 not heating, F10/F20 lock, F27 cooling fan.',
        c: 'Write the code down, then cut power at the breaker for a minute.',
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
