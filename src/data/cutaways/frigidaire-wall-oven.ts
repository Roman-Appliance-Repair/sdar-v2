// Frigidaire built-in electric wall oven (30-inch double, Gallery / Professional convection, self-clean). Three
// generated pictures with no brand marks: the front with the upper door down (served x 70–960, y 60–1000), the
// back on a dolly with the rear panel off (x 70–960, y 90–910) and the top with the cover off (x 0–1024,
// y 150–870). Facts from brands/frigidaire-wall-oven-repair and oven-repair/error-codes (F10, F30/F31,
// F90–F94); prices at the higher of our wall oven pages (owner ruling 2026-12-23).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const frigidaireWallOven: CutawayData = {
  slug: 'frigidaire-wall-oven',
  scope: 'fwo',
  imgPrefix: 'frigidaire-wall-oven',
  figLabel: 'FIG. 01 · Frigidaire built-in wall oven: the front with the upper door open, the back panel off, and the top cover off',
  views: [
    {
      key: 'front', label: 'Front · door open',
      alt: 'A black stainless 30-inch double wall oven in light gray flat-panel cabinets with the upper door folded down: a black glass control panel on top, cooling vents under it, a broil element across the top of the dark gray cavity, a thin sensor rod at the upper right, a round convection fan cover on the back wall, one rack, a smooth floor over the hidden bake element, a black gasket and hinges at the bottom corners, and the closed lower oven door below.',
      baseImage: '/images/guides/frigidaire-wall-oven/cutaway-front',
      baseSize: [1335, 1410],
      viewBox: [70, 60, 890, 940],
      hidden: [
        { id: 'pConv', d: 'M516,455 C430,480 330,520 320,580 C440,640 610,640 720,580 C700,520 600,480 516,455' },
      ],
      flows: [
        { id: 'fConv', cls: 'hot', href: 'pConv' },
      ],
      shapes: [
        '<polygon data-part="console" points="182,68 842,68 842,185 182,185"/>',
        '<polygon data-part="latch" points="480,200 545,200 545,225 480,225"/>',
        '<polygon data-part="broil" points="335,256 700,256 700,292 335,292"/>',
        '<polygon data-part="sensor" points="580,280 710,280 710,378 580,378"/>',
        '<polygon data-part="convfan" points="432,375 600,375 600,535 432,535"/>',
        '<polygon data-part="rack" points="258,432 768,432 768,464 258,464"/>',
        '<polygon data-part="bake" points="330,628 720,628 720,692 330,692"/>',
        '<polygon data-part="gasket" points="236,245 262,245 262,705 236,705"/>',
        '<polygon data-part="gasket" points="766,245 792,245 792,705 766,705"/>',
        '<polygon data-part="hinge" points="213,672 242,672 242,745 213,745"/>',
        '<polygon data-part="hinge" points="783,672 812,672 812,745 783,745"/>',
        '<polygon data-part="door" points="75,722 950,722 950,880 75,880"/>',
        '<polygon data-part="lower" points="205,886 835,886 835,1000 205,1000"/>',
      ].join('\n'),
      anchor: {
        console: [512, 126], latch: [512, 212], broil: [517, 274], sensor: [645, 329], convfan: [516, 455], rack: [380, 448], bake: [525, 660], gasket: [249, 475], hinge: [227, 708], door: [512, 800], lower: [520, 943],
      },
    },
    {
      key: 'back', label: 'Back · panel off',
      alt: 'The back of a built-in wall oven on a padded dolly with the rear panel removed: a gray insulation blanket with a round opening where the convection fan motor sits, two broil element terminals near the top and two bake element terminals near the bottom, a sensor plug and a wire harness on the left, and a terminal block with a flexible metal conduit at the lower right.',
      baseImage: '/images/guides/frigidaire-wall-oven/cutaway-back',
      baseSize: [1335, 1230],
      viewBox: [70, 90, 890, 820],
      hidden: [
        { id: 'pPower', d: 'M758,800 C700,700 640,560 600,420 C580,300 560,240 540,190' },
      ],
      flows: [
        { id: 'fPower', cls: 'hot', href: 'pPower' },
      ],
      shapes: [
        '<polygon data-part="insulation" points="180,245 450,245 450,390 180,390"/>',
        '<polygon data-part="broilterm" points="355,150 680,150 680,205 355,205"/>',
        '<polygon data-part="fanmotor" points="395,390 640,390 640,625 395,625"/>',
        '<polygon data-part="sensorplug" points="160,478 250,478 250,580 160,580"/>',
        '<polygon data-part="harness" points="150,590 200,590 200,760 150,760"/>',
        '<polygon data-part="conduit" points="655,660 870,660 870,890 655,890"/>',
        '<polygon data-part="terminal" points="705,758 812,758 812,842 705,842"/>',
        '<polygon data-part="baketerm" points="370,775 660,775 660,842 370,842"/>',
      ].join('\n'),
      anchor: {
        insulation: [315, 318], broilterm: [517, 177], fanmotor: [517, 507], sensorplug: [205, 529], harness: [175, 675], conduit: [840, 700], terminal: [758, 800], baketerm: [515, 808],
      },
    },
    {
      key: 'top', label: 'Top · cover off',
      alt: 'The top of a built-in wall oven with the cover off: a green control board with black relays on the left, a long cylindrical cooling fan blower with its motor at the far end, a small round thermal limit on a wire, a black door lock motor assembly near the front edge, wire harnesses and gray insulation.',
      baseImage: '/images/guides/frigidaire-wall-oven/cutaway-top',
      baseSize: [1536, 1080],
      viewBox: [0, 150, 1024, 720],
      hidden: [
        { id: 'pCool', d: 'M300,640 C450,560 620,440 820,340' },
      ],
      flows: [
        { id: 'fCool', cls: 'vent', href: 'pCool' },
      ],
      shapes: [
        '<polygon data-part="board" points="0,240 410,240 410,500 0,500"/>',
        '<polygon data-part="coolfan" points="230,560 760,250 900,330 900,450 420,750 250,700"/>',
        '<polygon data-part="limit" points="620,568 722,568 722,642 620,642"/>',
        '<polygon data-part="lockmotor" points="715,505 965,505 965,700 715,700"/>',
      ].join('\n'),
      anchor: {
        board: [200, 370], coolfan: [560, 470], limit: [671, 605], lockmotor: [840, 600],
      },
    },
  ],
  controls: { start: 'Bake', steam: 'Won\'t heat', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'Heat and power' },
    { cls: 'v', text: 'Cooling air' },
  ],
  idle: 'Tap any part on any of the three pictures, or press Bake and follow the power from the terminal block to the elements, and the cooling air over the board.',
  lead: 'Two walk-throughs: how a Frigidaire wall oven bakes and keeps its board cool, and the order our techs check one that won\'t heat.',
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
      w: 'Burned open: $245 to $380.',
    },
    sensor: {
      c: 'Heat · technician',
      n: 'Temperature sensor',
      b: 'Tells the board how hot the cavity is.',
      w: 'F30, F31 or a drifting temperature: $200 to $340.',
    },
    convfan: {
      c: 'Heat · technician',
      n: 'Convection fan and third element',
      b: 'Convection models heat the air right at the fan.',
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
      w: 'A loose plug throws F30 or F31 too; we check it before the sensor.',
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
      w: 'An F10 over-temperature code, a dead display or a relay that won\'t close: $440 to $720.',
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
      w: 'An F90-series code or a door stuck locked: $440 to $640.',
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
      s: 'Preheat takes 10 to 15 minutes.',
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
    brew: 'Power, relay, elements, fan, sensor. Tap any part, or see the order we check a Frigidaire wall oven that won\'t heat.',
    brewsc: 'That is a Frigidaire wall oven after years of baking and self-clean. Turn the mode off to compare.',
    steam: 'Element and its terminals first, then the sensor, then the board. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Frigidaire wall oven is doing. Red is what we check first, blue is next.',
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
        u: 'F30 or F31 sensor, F10 over-temperature, F90–F94 lock.',
        c: 'Write the code down. F10: cut power at the breaker.',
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
