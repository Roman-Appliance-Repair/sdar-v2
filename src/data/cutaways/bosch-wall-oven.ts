// Bosch built-in electric wall oven (Benchmark-style SideOpening door, true European convection). Three
// generated pictures with no brand marks (labels blurred): the front with the side door swung open (served
// x 55–955, y 110–910), the back with the rear panel off (x 100–920, y 60–860) and the top of the chassis with
// the cover off (x 0–1024, y 300–780). Facts from brands/bosch-oven-repair (E118/E218 cooling fan, E302,
// ring element on type C cavities, SideOpening hinges); prices at the higher of our wall oven pages (owner
// ruling 2026-12-23).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const boschWallOven: CutawayData = {
  slug: 'bosch-wall-oven',
  scope: 'bwo',
  imgPrefix: 'bosch-wall-oven',
  figLabel: 'FIG. 01 · Bosch built-in wall oven: the side door open, the back panel off, and the top of the chassis with the cover off',
  views: [
    {
      key: 'front', label: 'Front · side door open',
      alt: 'A stainless and black glass 30-inch wall oven in white flat-panel cabinets with its door swung open to the left on vertical hinges: a black glass control panel on top with cooling vents beneath it, a broil element across the top of the gray cavity, a thin temperature sensor, a round convection fan cover on the back wall, telescopic rack rails with two racks, a smooth floor and a black gasket around the opening.',
      baseImage: '/images/guides/bosch-wall-oven/cutaway-front',
      baseSize: [1350, 1200],
      viewBox: [55, 110, 900, 800],
      hidden: [
        { id: 'pConv', d: 'M628,510 C540,520 420,560 410,640 C540,690 740,680 850,600' },
        { id: 'pVent', d: 'M860,256 C700,256 520,256 380,256' },
      ],
      flows: [
        { id: 'fConv', cls: 'hot', href: 'pConv' },
        { id: 'fVent', cls: 'vent', href: 'pVent' },
      ],
      shapes: [
        '<polygon data-part="console" points="290,120 945,120 945,235 290,235"/>',
        '<polygon data-part="vent" points="380,245 860,245 860,266 380,266"/>',
        '<polygon data-part="door" points="100,175 300,175 300,915 100,915"/>',
        '<polygon data-part="hinge" points="300,236 322,236 322,282 300,282"/>',
        '<polygon data-part="hinge" points="302,762 346,762 346,792 302,792"/>',
        '<polygon data-part="broil" points="470,316 800,316 800,347 470,347"/>',
        '<polygon data-part="sensor" points="424,322 446,322 470,468 450,472"/>',
        '<polygon data-part="ring" points="515,405 740,405 740,620 515,620"/>',
        '<polygon data-part="racks" points="370,600 875,600 875,652 370,652"/>',
        '<polygon data-part="bake" points="362,662 884,662 884,724 362,724"/>',
        '<polygon data-part="gasket" points="343,300 366,300 366,735 343,735"/>',
        '<polygon data-part="gasket" points="878,300 897,300 897,735 878,735"/>',
      ].join('\n'),
      anchor: {
        console: [618, 178], vent: [620, 256], door: [200, 545], hinge: [311, 259], broil: [640, 331], sensor: [446, 400],
        ring: [628, 512], racks: [622, 626], bake: [622, 693], gasket: [354, 520],
      },
    },
    {
      key: 'back', label: 'Back · panel off',
      alt: 'The back of a built-in wall oven on a padded dolly with the rear panel removed: a gray insulation blanket, the convection fan motor in the center, the ring element terminals beside it with braided high-temperature wires, wire harnesses around the frame and a black terminal block with a flexible metal conduit at the bottom.',
      baseImage: '/images/guides/bosch-wall-oven/cutaway-back',
      baseSize: [1230, 1200],
      viewBox: [100, 60, 820, 800],
      hidden: [
        { id: 'pPower', d: 'M540,780 C560,700 620,600 700,480' },
      ],
      flows: [
        { id: 'fPower', cls: 'hot', href: 'pPower' },
      ],
      shapes: [
        '<polygon data-part="insulation" points="240,160 450,160 450,370 240,370"/>',
        '<polygon data-part="harness" points="198,130 232,130 232,740 198,740"/>',
        '<polygon data-part="fanmotor" points="455,385 635,385 635,560 455,560"/>',
        '<polygon data-part="elemterm" points="650,385 790,385 790,530 650,530"/>',
        '<polygon data-part="conduit" points="800,455 884,520 872,700 640,800 620,770 838,650 822,525"/>',
        '<polygon data-part="terminal" points="462,745 625,745 625,830 462,830"/>',
      ].join('\n'),
      anchor: {
        insulation: [345, 265], harness: [215, 435], fanmotor: [545, 472], elemterm: [720, 458], conduit: [845, 620], terminal: [543, 787],
      },
    },
    {
      key: 'top', label: 'Top · cover off',
      alt: 'The top of a built-in wall oven chassis with the cover removed: a green relay control board and a smaller user interface board joined by ribbon cables, a long tangential cooling fan blower across the front, a black door lock motor assembly at the center front, a small thermal fuse on a wire and a bundle of harnesses on the right.',
      baseImage: '/images/guides/bosch-wall-oven/cutaway-top',
      baseSize: [1536, 720],
      viewBox: [0, 300, 1024, 480],
      hidden: [
        { id: 'pCool', d: 'M120,530 C320,530 560,530 840,530' },
      ],
      flows: [
        { id: 'fCool', cls: 'vent', href: 'pCool' },
      ],
      shapes: [
        '<polygon data-part="board" points="390,340 625,340 625,440 390,440"/>',
        '<polygon data-part="uiboard" points="645,340 800,340 800,405 645,405"/>',
        '<polygon data-part="coolfan" points="95,460 860,460 860,600 95,600"/>',
        '<polygon data-part="lockmotor" points="385,620 640,620 640,742 385,742"/>',
        '<polygon data-part="fuse" points="250,634 330,634 330,666 250,666"/>',
        '<polygon data-part="harness" points="690,560 940,560 940,690 690,690"/>',
      ].join('\n'),
      anchor: {
        board: [508, 390], uiboard: [722, 372], coolfan: [400, 530], lockmotor: [512, 681], fuse: [290, 650], harness: [815, 625],
      },
    },
  ],
  controls: { start: 'Bake', steam: 'Won\'t heat', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'Heat and power' },
    { cls: 'v', text: 'Cooling air' },
  ],
  idle: 'Tap any part on any of the three pictures, or press Bake and follow the power to the elements, the convection ring and the cooling fan.',
  lead: 'Two walk-throughs: how a Bosch wall oven bakes with European convection, and the order our techs check one that won\'t heat.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years of baking and self-clean cycles.',
  },
  scale: {
    part: 'ring',
    on: 'Years-later mode: tap the convection ring, the cooling fan, the gasket or the bake element to see good next to years of use.',
    off: 'Back to a well-kept oven.',
  },
  negParts: ['ring', 'coolfan', 'gasket', 'bake'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    ring: 'Burned through behind the fan cover. Convection bakes cold.',
    coolfan: 'Clogged with greasy dust and seized. An error code follows.',
    gasket: 'Frayed and off its clip. Heat leaks, the front gets hot.',
    bake: 'Burned through under the floor. No bake.',
  },
  parts: {
    console: {
      c: 'Controls · technician',
      n: 'Glass control panel',
      b: 'Touch keys and display over the boards.',
      w: 'Dead or ghost touches: panel $425 to $620.',
    },
    vent: {
      c: 'Cooling · you can check',
      n: 'Cooling vent',
      b: 'Where the cooling fan blows air out.',
      w: 'Never block it with a towel or trim.',
    },
    door: {
      c: 'Door · technician',
      n: 'SideOpening door',
      b: 'Swings sideways like a cabinet door.',
      w: 'Sags or won\'t close flush: the hinges.',
    },
    hinge: {
      c: 'Door · technician',
      n: 'Vertical hinges',
      b: 'Carry the whole door on one side.',
      w: 'A pair runs $425 to $585.',
    },
    broil: {
      c: 'Heat · technician',
      n: 'Broil element',
      b: 'Top heat; also helps preheat.',
      w: 'Burned open: $265 to $385.',
    },
    sensor: {
      c: 'Heat · technician',
      n: 'Temperature sensor',
      b: 'Tells the board how hot the cavity is.',
      w: 'Runs hot or cold: $200 to $340.',
    },
    ring: {
      c: 'Heat · technician',
      n: 'European convection ring',
      b: 'A third element behind the fan heats the moving air.',
      w: 'Convection cold, Bake fine: $285 to $440.',
    },
    racks: {
      c: 'Cavity · you can check',
      n: 'Telescopic rails',
      b: 'Racks slide out on bearings.',
      w: 'Out before self-clean unless your manual says otherwise.',
    },
    bake: {
      c: 'Heat · technician',
      n: 'Hidden bake element',
      b: 'Under the floor, out of sight.',
      w: 'The usual no-heat part: $245 to $380.',
    },
    gasket: {
      c: 'Door · you can check',
      n: 'Door gasket',
      b: 'Seals the door so the heat stays in.',
      w: 'Torn or flat: $195 to $340.',
    },
    insulation: {
      c: 'Cavity',
      n: 'Insulation blanket',
      b: 'Keeps the heat off your cabinets.',
      w: 'We put it back where it was.',
    },
    harness: {
      c: 'Wiring · technician',
      n: 'Wire harness',
      b: 'High-temperature wiring to each part.',
      w: 'A loose plug acts like a dead part.',
    },
    fanmotor: {
      c: 'Heat · technician',
      n: 'Convection fan motor',
      b: 'Spins the fan behind the ring.',
      w: 'Grinds or stops: $285 to $480.',
    },
    elemterm: {
      c: 'Heat · technician',
      n: 'Ring element terminals',
      b: 'Where the ring\'s wires come through the back.',
      w: 'A burned terminal looks like a dead ring.',
    },
    conduit: {
      c: 'Power · technician only',
      n: 'Power conduit',
      b: 'Hard-wired to its own 240-volt circuit.',
      w: 'Never pull the oven out yourself.',
    },
    terminal: {
      c: 'Power · technician only',
      n: 'Terminal block',
      b: 'Where the house wiring meets the oven.',
      w: 'A burned screw: no heat or a dead oven.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Relay control board',
      b: 'Switches the elements and the fans.',
      w: 'The last check: $440 to $720.',
    },
    uiboard: {
      c: 'Controls · technician',
      n: 'User interface board',
      b: 'Behind the glass panel.',
      w: 'Part of the panel repair, $425 to $620.',
    },
    coolfan: {
      c: 'Cooling · technician',
      n: 'Cooling fan',
      b: 'Keeps the boards cool; runs after the oven is off.',
      w: 'An error code, or a loud or silent fan: $245 to $345.',
    },
    lockmotor: {
      c: 'Self-clean · technician',
      n: 'Door lock motor',
      b: 'Locks the door for self-clean.',
      w: 'Stuck locked: $440 to $640.',
    },
    fuse: {
      c: 'Safety · technician',
      n: 'Thermal fuse',
      b: 'Cuts power if the chassis overheats.',
      w: '$200 to $360. We find why it blew.',
    },
  },
  brew: [
    {
      t: `Power comes in at the ${t('terminal', 'terminal block')}; you press Bake on the ${t('console', 'panel')}.`,
      cool: ['terminal', 'conduit', 'console'], view: 'back',
      s: 'The display shows preheat.',
    },
    {
      t: `The ${t('board', 'relay board')} switches on the ${t('bake', 'bake')} and ${t('broil', 'broil')} elements.`,
      sc: 'A burned element stays cold.',
      glow: ['bake', 'broil'], cool: ['board'], flows: ['fPower'], view: 'front',
      s: 'The sensor reports back.',
    },
    {
      t: `On convection the ${t('fanmotor', 'fan motor')} spins and the ${t('ring', 'ring')} heats the moving air.`,
      sc: 'A burned ring: convection cold.',
      glow: ['ring'], cool: ['fanmotor', 'elemterm'], flows: ['fConv'], view: 'front',
      s: 'Even heat on every rack.',
    },
    {
      t: `The ${t('coolfan', 'cooling fan')} pulls air over the boards and out the ${t('vent', 'vent')}.`,
      sc: 'A clogged fan brings up an error code.',
      cool: ['coolfan', 'vent', 'fuse'], flows: ['fCool', 'fVent'], view: 'top',
      s: 'It runs after the oven is off.',
    },
    {
      t: `The ${t('gasket', 'gasket')} and ${t('hinge', 'hinges')} keep the side door sealed.`,
      sc: 'A sagging door leaks heat.',
      cool: ['gasket', 'hinge', 'door'], view: 'front',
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
      t: `Then the ${t('sensor', 'sensor')}.`,
      glow: ['sensor'], view: 'front',
      s: '$200 to $340.',
    },
    {
      t: `On a code, the ${t('coolfan', 'cooling fan')}.`,
      glow: ['coolfan'], view: 'top',
      s: 'Cooling fan: $245 to $345.',
    },
    {
      t: `Last the ${t('board', 'relay board')}.`,
      glow: ['board'], view: 'top',
      s: '$440 to $720.',
    },
  ],
  done: {
    brew: 'Power, elements, convection ring, cooling air, door. Tap any part, or see the order we check a Bosch that won\'t heat.',
    brewsc: 'That is a Bosch wall oven after years of baking and self-clean. Turn the mode off to compare.',
    steam: 'Element first, then the sensor, the cooling fan on a code, then the board. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Bosch wall oven is doing. Red is what we check first, blue is next.',
    items: {
      noheat: {
        t: 'Won\'t heat',
        s: ['bake', 'terminal'],
        u: 'The bake element.',
        c: 'Check both halves of the breaker.',
      },
      conv: {
        t: 'Bakes fine, convection doesn\'t',
        s: ['ring', 'fanmotor', 'elemterm'],
        u: 'The ring element or the fan motor.',
        c: 'Listen for the fan on a convection setting.',
      },
      e118: {
        t: 'An E code on the display',
        s: ['coolfan', 'harness'],
        u: 'The cooling fan, or its wiring.',
        c: 'Cut power 30 seconds once; if it returns, call.',
      },
      e302: {
        t: 'A code and the oven shuts off',
        s: ['coolfan', 'fuse', 'board'],
        u: 'Overheating, often a stalled cooling fan.',
        c: 'Don\'t keep restarting it. Let it cool.',
      },
      temp: {
        t: 'Runs hot or cold',
        s: ['sensor', 'gasket'],
        u: 'A drifted sensor or a leaky gasket.',
        c: 'Use an oven thermometer on the middle rack.',
      },
      door: {
        t: 'Side door sags or won\'t close',
        s: ['hinge', 'gasket'],
        u: 'Worn vertical hinges.',
        c: 'Don\'t hang anything on the open door.',
      },
      touch: {
        t: 'Panel dead or ghost touches',
        s: ['console', 'uiboard', 'board'],
        u: 'The panel or the board behind it.',
        c: 'Wipe the glass dry; cut power a minute.',
      },
      locked: {
        t: 'Door stuck locked after self-clean',
        s: ['lockmotor'],
        u: 'The lock motor.',
        c: 'Let it cool completely. Don\'t force it.',
      },
    },
  },
};
