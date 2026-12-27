// Whirlpool built-in electric wall oven (30-inch, single or double, True Convection, self-clean). Three
// generated pictures with no brand marks: the front of a double oven with the upper door open (1024 grid,
// served x 130–900, y 40–1000), the back of the oven on a dolly with the rear panel off (served x 70–960,
// y 50–950) and the top with the cover off seen from the rear corner (served x 60–1010, y 130–960; labels
// on the fan motor, the board and the thermal fuse blurred). Facts from brands/whirlpool-wall-oven-repair
// and oven-repair/error-codes; prices at the higher of our Whirlpool oven pages (owner ruling 2026-12-23).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const whirlpoolWallOven: CutawayData = {
  slug: 'whirlpool-wall-oven',
  scope: 'wwo',
  imgPrefix: 'whirlpool-wall-oven',
  figLabel: 'FIG. 01 · Whirlpool built-in wall oven: the front with the upper door open, the back panel off, and the top cover off',
  views: [
    {
      key: 'front', label: 'Front · door open',
      alt: 'A stainless 30-inch double wall oven in dark walnut cabinets with the upper door folded down: the control panel on top, a broil element loop across the top of the blue-gray speckled cavity, a thin sensor rod at the upper right, a square-framed round convection fan cover on the back wall, one chrome rack, a smooth floor, a gray woven gasket around the opening, the lock latch slot above it, hinge arms at the bottom corners and the closed lower oven below.',
      baseImage: '/images/guides/whirlpool-wall-oven/cutaway-front',
      baseSize: [1155, 1440],
      viewBox: [130, 40, 770, 960],
      hidden: [
        { id: 'pConv', d: 'M515,460 C430,480 330,520 300,600 C420,660 610,660 730,600 C700,520 600,480 515,460' },
      ],
      flows: [
        { id: 'fConv', cls: 'hot', href: 'pConv' },
      ],
      shapes: [
        '<polygon data-part="console" points="150,55 875,55 875,170 150,170"/>',
        '<polygon data-part="latch" points="492,196 565,196 565,220 492,220"/>',
        '<polygon data-part="broil" points="315,252 705,252 705,302 315,302"/>',
        '<polygon data-part="sensor" points="702,262 742,274 662,408 640,400"/>',
        '<polygon data-part="convfan" points="398,342 632,342 632,572 398,572"/>',
        '<polygon data-part="rack" points="235,438 790,438 790,482 235,482"/>',
        '<polygon data-part="bake" points="240,618 790,618 790,690 240,690"/>',
        '<polygon data-part="gasket" points="203,235 230,235 230,702 203,702"/>',
        '<polygon data-part="gasket" points="795,235 822,235 822,702 795,702"/>',
        '<polygon data-part="hinge" points="176,652 206,652 206,742 176,742"/>',
        '<polygon data-part="hinge" points="818,652 848,652 848,742 818,742"/>',
        '<polygon data-part="door" points="60,722 1000,722 1000,888 60,888"/>',
        '<polygon data-part="lower" points="95,892 935,892 935,1000 95,1000"/>',
      ].join('\n'),
      anchor: {
        console: [512, 112], latch: [528, 208], broil: [420, 277], sensor: [690, 335], convfan: [515, 457],
        rack: [700, 460], bake: [515, 654], gasket: [216, 470], hinge: [191, 697], door: [520, 805], lower: [515, 945],
      },
    },
    {
      key: 'back', label: 'Back · panel off',
      alt: 'The back of a stainless wall oven on a moving dolly with the rear panel removed: a gray insulation blanket with a round opening where the convection fan motor sits, two broil element terminals near the top and two bake element terminals near the bottom with high-temperature wires, a white sensor plug at the left, wire harnesses along both sides, and a black terminal block at the lower right with a flexible metal conduit.',
      baseImage: '/images/guides/whirlpool-wall-oven/cutaway-back',
      baseSize: [1335, 1350],
      viewBox: [70, 50, 890, 900],
      hidden: [
        { id: 'pPower', d: 'M760,720 C700,600 640,420 610,300' },
      ],
      flows: [
        { id: 'fPower', cls: 'hot', href: 'pPower' },
      ],
      shapes: [
        '<polygon data-part="insulation" points="160,330 395,330 395,420 160,420"/>',
        '<polygon data-part="broilterm" points="392,268 642,268 642,318 392,318"/>',
        '<polygon data-part="fanmotor" points="408,424 616,424 616,632 408,632"/>',
        '<polygon data-part="sensorplug" points="206,542 268,542 268,582 206,582"/>',
        '<polygon data-part="harness" points="112,250 160,250 160,830 112,830"/>',
        '<polygon data-part="conduit" points="728,700 785,648 880,638 898,568 914,574 908,664 802,692 746,722"/>',
        '<polygon data-part="terminal" points="698,718 822,718 822,798 698,798"/>',
        '<polygon data-part="baketerm" points="392,748 642,748 642,798 392,798"/>',
      ].join('\n'),
      anchor: {
        insulation: [278, 375], broilterm: [517, 293], fanmotor: [512, 528], sensorplug: [237, 562], harness: [136, 540],
        conduit: [830, 655], terminal: [760, 758], baketerm: [517, 773],
      },
    },
    {
      key: 'top', label: 'Top · cover off',
      alt: 'A stainless wall oven slid partly out of a dark wood cabinet with the top cover off, seen from the rear corner: a green control board with black relays at the left, a long cylindrical cooling fan blower across the middle with its motor at the right end, a small round thermal fuse on the vent duct behind it, a door lock motor with its latch rod at the front, and gray insulation over the cavity.',
      baseImage: '/images/guides/whirlpool-wall-oven/cutaway-top',
      baseSize: [1425, 1245],
      viewBox: [60, 130, 950, 830],
      hidden: [
        { id: 'pCool', d: 'M300,300 C450,350 620,420 800,470' },
      ],
      flows: [
        { id: 'fCool', cls: 'vent', href: 'pCool' },
      ],
      shapes: [
        '<polygon data-part="board" points="95,362 420,362 420,556 95,556"/>',
        '<polygon data-part="coolfan" points="265,255 322,225 772,365 852,420 846,522 760,502 265,345"/>',
        '<polygon data-part="limit" points="676,280 752,280 752,332 676,332"/>',
        '<polygon data-part="lockmotor" points="372,600 590,572 602,690 408,716"/>',
      ].join('\n'),
      anchor: {
        board: [258, 459], coolfan: [560, 380], limit: [714, 306], lockmotor: [490, 645],
      },
    },
  ],
  controls: { start: 'Bake', steam: 'Won\'t heat', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'Heat and power' },
    { cls: 'v', text: 'Cooling air' },
  ],
  idle: 'Tap any part on any of the three pictures, or press Bake and follow the power from the terminal block to the elements, and the cooling air over the board.',
  lead: 'Two walk-throughs: how a Whirlpool wall oven bakes and keeps its board cool, and the order our techs check one that won\'t heat.',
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
      w: 'F2-E0 is a stuck key; clean grease off the panel and cut power a minute.',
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
      w: 'Burned open: $245 to $380.',
    },
    sensor: {
      c: 'Heat · technician',
      n: 'Temperature sensor',
      b: 'Tells the board how hot the cavity is.',
      w: 'F3-E0 or a drifting temperature: $200 to $340.',
    },
    convfan: {
      c: 'Heat · technician',
      n: 'Convection fan and third element',
      b: 'True Convection models heat the air right at the fan.',
      w: 'Third element $260 to $440; fan motor $285 to $480.',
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
      w: 'The usual no-heat part: $245 to $380. No foil on the floor.',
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
      w: 'Cracked inner glass: $320 to $560.',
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
      w: 'Grinds or stops: $285 to $480.',
    },
    sensorplug: {
      c: 'Heat · technician',
      n: 'Sensor plug',
      b: 'Where the sensor meets the harness.',
      w: 'A loose plug throws F3-E0 too; we check it before the sensor.',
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
      w: 'F1 codes, a dead display or a relay that won\'t close: $440 to $720.',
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
      w: 'Blows when the cooling fan stops. $200 to $360; we find why.',
    },
    lockmotor: {
      c: 'Door · technician',
      n: 'Door lock motor',
      b: 'Locks the door for self-clean.',
      w: 'F5 code or a door stuck locked: $440 to $640.',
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
      s: '$245 to $380.',
    },
    {
      t: `Then its ${t('baketerm', 'terminals')} and the ${t('broil', 'broil element')}.`,
      glow: ['baketerm'], view: 'back',
      s: 'Broil $245 to $380.',
    },
    {
      t: `Then the ${t('sensor', 'sensor')}.`,
      glow: ['sensor'], view: 'front',
      s: '$200 to $340.',
    },
    {
      t: `Last the ${t('board', 'control board')}.`,
      glow: ['board'], view: 'top',
      s: '$440 to $720.',
    },
  ],
  done: {
    brew: 'Power, relay, elements, fan, sensor. Tap any part, or see the order we check a Whirlpool wall oven that won\'t heat.',
    brewsc: 'That is a Whirlpool wall oven after years of baking and self-clean. Turn the mode off to compare.',
    steam: 'Element and its terminals first, then the sensor, then the board. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Whirlpool wall oven is doing. Red is what we check first, blue is next.',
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
        u: 'F3-E0 sensor, F2-E0 keys, F1 board, F5 lock.',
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
