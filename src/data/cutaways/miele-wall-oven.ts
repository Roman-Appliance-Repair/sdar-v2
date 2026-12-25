// Miele Generation 7000 (H 7000) 24-inch built-in convection wall oven with pyrolytic self-clean. Two
// generated pictures: the oven in white cabinetry with the door down (served x 65–965, y 95–935) and on a
// cart with the rear panel off (1200 grid, served x 160–1050, y 40–800). Prices from
// /brands/miele-wall-oven-repair/; $89 diagnostic. No fault codes claimed (the brand page lists none).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const mieleWallOven: CutawayData = {
  slug: 'miele-wall-oven',
  scope: 'mov',
  imgPrefix: 'miele-wall-oven',
  figLabel: 'FIG. 01 · Miele 24-inch wall oven: door down, and the back with the rear panel off',
  views: [
    {
      key: 'front', label: 'Door down',
      alt: 'A black-glass 24-inch built-in wall oven in white cabinetry with the door down: a touch display strip above the door, a cooling air outlet under it, the self-clean lock catch at the top of the opening, a top grill element, a thin temperature sensor at the upper left, the round rear convection fan cover, telescopic side runners holding a tray, the door seal around the opening and the glass door with its handle.',
      baseImage: '/images/guides/miele-wall-oven/cutaway-front',
      baseSize: [1350, 1260],
      viewBox: [65, 95, 900, 840],
      hidden: [
        { id: 'pHeat', d: 'M512,385 C620,410 625,520 512,540 C400,520 400,410 512,385' },
      ],
      flows: [
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
      ],
      shapes: [
        '<polygon data-part="door" points="70,700 958,700 958,930 70,930"/>',
        '<polygon data-part="bake" points="272,600 758,600 758,688 272,688"/>',
        '<polygon data-part="fan" points="428,378 598,378 598,538 428,538"/>',
        '<polygon data-part="tray" points="270,515 760,515 760,592 270,592"/>',
        '<polygon data-part="runners" points="256,348 292,348 292,622 256,622"/>',
        '<polygon data-part="runners" points="712,348 766,348 766,622 712,622"/>',
        '<polygon data-part="grill" points="330,292 720,292 720,332 330,332"/>',
        '<polygon data-part="lock" points="482,280 542,280 542,310 482,310"/>',
        '<polygon data-part="sensor" points="284,350 442,350 442,376 284,376"/>',
        '<polygon data-part="seal" points="238,278 258,278 258,692 238,692"/>',
        '<polygon data-part="seal" points="768,278 790,278 790,692 768,692"/>',
        '<polygon data-part="display" points="182,104 842,104 842,220 182,220"/>',
        '<polygon data-part="vent" points="240,221 790,221 790,240 240,240"/>',
      ].join('\n'),
      anchor: {
        door: [514, 815], bake: [515, 644], fan: [513, 458], tray: [515, 553], runners: [274, 485], grill: [400, 312],
        lock: [512, 295], sensor: [363, 363], seal: [248, 485], display: [512, 162], vent: [515, 230],
      },
    },
    {
      key: 'back', label: 'Rear panel off',
      alt: 'A built-in wall oven on a service cart with the rear panel off: a tangential cooling blower and a relay control board along the top, a small door-lock motor with a cam below them, a grey insulation blanket around the round convection fan motor, the element terminals beside it, a wiring harness down the right side and a terminal block at the bottom right.',
      baseImage: '/images/guides/miele-wall-oven/cutaway-back',
      baseSize: [1335, 1140],
      viewBox: [160, 40, 890, 760],
      hidden: [
        { id: 'pCool', d: 'M270,150 C380,145 520,145 640,150' },
        { id: 'pPower', d: 'M880,720 C940,600 960,400 900,215' },
      ],
      flows: [
        { id: 'fCool', cls: 'vent', href: 'pCool' },
        { id: 'fPower', cls: 'cold', href: 'pPower' },
      ],
      shapes: [
        '<polygon data-part="insulation" points="320,318 800,318 800,742 320,742"/>',
        '<polygon data-part="blower" points="245,98 650,98 650,202 245,202"/>',
        '<polygon data-part="board" points="655,95 980,95 980,222 655,222"/>',
        '<polygon data-part="lockmotor" points="468,238 670,238 670,348 468,348"/>',
        '<polygon data-part="fanmotor" points="448,448 642,448 642,632 448,632"/>',
        '<polygon data-part="element" points="732,420 828,420 828,582 732,582"/>',
        '<polygon data-part="harness" points="902,180 1000,180 1000,688 902,688"/>',
        '<polygon data-part="terminal" points="826,690 928,690 928,752 826,752"/>',
      ].join('\n'),
      anchor: {
        insulation: [370, 400], blower: [447, 150], board: [817, 158], lockmotor: [569, 293], fanmotor: [545, 540],
        element: [780, 501], harness: [951, 434], terminal: [877, 721],
      },
    },
  ],
  controls: { start: 'Run a bake', steam: 'Won\'t heat right', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'Convection heat' },
    { cls: 'c', text: 'Power' },
    { cls: 'v', text: 'Cooling air' },
  ],
  idle: 'Tap any part on either picture, or run a bake and follow the power from the board to the elements.',
  lead: 'Two walk-throughs: how a Miele wall oven bakes and self-cleans, and the order our techs check one that runs cold, runs hot or stays locked.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see two parts after years of baking.',
  },
  scale: {
    part: 'sensor',
    on: 'Years-later mode: tap the temperature sensor or the convection fan to see good next to years of baking.',
    off: 'Back to a well-kept oven.',
  },
  negParts: ['sensor', 'fan'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    sensor: 'A sensor bent and baked dark. The oven drifts off temperature.',
    fan: 'A convection element burnt through. Fan modes go cold, top and bottom heat still work.',
  },
  parts: {
    display: {
      c: 'Controls · you can check',
      n: 'Touch display',
      b: 'Modes, temperatures and MasterChef programs.',
      w: 'Programs misbehave: firmware and reload, $180 to $320.',
    },
    vent: {
      c: 'Cooling · you can check',
      n: 'Cooling air outlet',
      b: 'Where the cooling blower pushes air out.',
      w: 'Keep it clear; warm air here is normal.',
    },
    lock: {
      c: 'Door · technician',
      n: 'Self-clean lock catch',
      b: 'Holds the door during the pyrolytic clean.',
      w: 'Stays locked when cool: lock motor.',
    },
    grill: {
      c: 'Heat · technician',
      n: 'Top heat and grill element',
      b: 'Top heat and broiling.',
      w: 'Burns through: $420 to $680.',
    },
    sensor: {
      c: 'Heat · technician',
      n: 'Temperature sensor',
      b: 'Tells the board how hot the cavity is.',
      w: 'Runs hot or cold: $340 to $540.',
    },
    fan: {
      c: 'Heat · technician',
      n: 'Convection fan and element',
      b: 'Fan and ring element behind the back cover.',
      w: 'Element burns through: $420 to $680.',
    },
    runners: {
      c: 'Cavity · you can check',
      n: 'Telescopic runners',
      b: 'Slide trays and racks out.',
      w: 'Take out before a pyrolytic clean unless rated for it.',
    },
    tray: {
      c: 'Cavity · you can check',
      n: 'Tray',
      b: 'Sits on the runners.',
      w: 'Out for self-clean.',
    },
    bake: {
      c: 'Heat · technician',
      n: 'Bottom heat element',
      b: 'Hidden under the floor.',
      w: 'Slow preheat, pale bottoms: $420 to $680.',
    },
    seal: {
      c: 'Door · you can check',
      n: 'Door seal',
      b: 'Seals heat in around the opening.',
      w: 'Flattened or torn: heat at the top of the door.',
    },
    door: {
      c: 'Door · technician',
      n: 'Door and hinges',
      b: 'Layered glass on two hinges.',
      w: 'Glass $420 to $720; hinge $280 to $480.',
    },
    blower: {
      c: 'Cooling · technician',
      n: 'Cooling blower',
      b: 'Cools the electronics; runs on after cooking.',
      w: 'Loud all the time: worn bearing.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Control board',
      b: 'Relays switch each element and the fan.',
      w: 'Checked last. $620 to $980.',
    },
    lockmotor: {
      c: 'Door · technician',
      n: 'Door-lock motor',
      b: 'Drives the self-clean lock catch.',
      w: 'Door stuck locked: $320 to $520.',
    },
    insulation: {
      c: 'Body · technician',
      n: 'Insulation',
      b: 'Keeps self-clean heat in the cavity.',
      w: 'Shifted blanket: hot cabinetry.',
    },
    fanmotor: {
      c: 'Heat · technician',
      n: 'Convection fan motor',
      b: 'Spins the fan behind the cavity wall.',
      w: 'Grinds or stops: $480 to $780.',
    },
    element: {
      c: 'Heat · technician',
      n: 'Element terminals',
      b: 'Where the convection element is wired.',
      w: 'Scorched terminals: heat cuts out.',
    },
    harness: {
      c: 'Controls · technician',
      n: 'Wiring harness',
      b: 'Connects board, sensor, elements and lock.',
      w: 'Heat-damaged wire mimics a sensor fault.',
    },
    terminal: {
      c: 'Power · technician',
      n: 'Terminal block',
      b: 'Where the supply comes in.',
      w: 'Check the breaker first.',
    },
  },
  brew: [
    {
      t: `You choose a mode on the ${t('display', 'display')}; the ${t('board', 'board')} switches the elements.`,
      glow: ['display', 'board'], flows: ['fPower'], view: 'back',
      s: 'Power from the terminal block.',
    },
    {
      t: `The ${t('bake', 'bottom')} and ${t('grill', 'top')} elements preheat; in fan modes the ${t('fan', 'convection fan')} takes over.`,
      sc: 'A burnt element: one mode goes cold.',
      glow: ['bake', 'grill', 'fan'], flows: ['fHeat'], view: 'front',
      s: 'Even heat on every runner.',
    },
    {
      t: `The ${t('sensor', 'sensor')} reports the temperature and the board holds it.`,
      sc: 'A drifting sensor: hot or cold bakes.',
      cool: ['sensor'], view: 'front',
      s: 'Checked against an oven thermometer.',
    },
    {
      t: `For a self-clean the ${t('lockmotor', 'lock motor')} closes the ${t('lock', 'catch')}.`,
      glow: ['lockmotor'], cool: ['lock'], view: 'back',
      s: 'It stays locked until the oven cools.',
    },
    {
      t: `The ${t('blower', 'cooling blower')} keeps the electronics cool through the ${t('vent', 'outlet')}.`,
      cool: ['blower'], flows: ['fCool'], view: 'back',
      s: 'It runs on after cooking. That is normal.',
    },
  ],
  steam: [
    {
      t: `Which modes heat? Fan modes point at the ${t('fan', 'convection element')}.`,
      glow: ['fan'], view: 'front',
      s: 'Top or bottom only: that element.',
    },
    {
      t: `Off temperature: the ${t('sensor', 'sensor')}.`,
      glow: ['sensor'], view: 'front',
      s: 'Resistance checked against temperature.',
    },
    {
      t: `Programs misbehave: firmware on the ${t('display', 'display')} first.`,
      glow: ['display'], view: 'front',
      s: 'Then a reset and profile reload.',
    },
    {
      t: `Then the ${t('board', 'board')}.`,
      glow: ['board'], view: 'back',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Board, elements, fan, sensor, lock, blower. Tap any part, or see how we check an oven that won\'t heat right.',
    brewsc: 'That is an oven after years of baking. Turn the mode off to compare.',
    steam: 'Elements, sensor, firmware, then the board. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Miele oven is doing. Red is what we check first, blue is next.',
    items: {
      noheat: {
        t: 'Won\'t heat',
        s: ['bake', 'grill', 'board'],
        u: 'An element or a relay on the board.',
        c: 'Check the breaker; try another mode.',
      },
      fan: {
        t: 'Fan modes cold',
        s: ['fan', 'fanmotor'],
        u: 'The convection element or fan motor.',
        c: 'Note whether top and bottom heat still work.',
      },
      temp: {
        t: 'Runs hot or cold',
        s: ['sensor', 'harness'],
        u: 'The temperature sensor or its wiring.',
        c: 'Check with an oven thermometer.',
      },
      locked: {
        t: 'Door stays locked',
        s: ['lockmotor', 'lock'],
        u: 'The door-lock motor or its switch.',
        c: 'Let it cool fully; don\'t force the door.',
      },
      noise: {
        t: 'Loud fan all the time',
        s: ['blower'],
        u: 'A worn cooling blower bearing.',
        c: 'Running on after cooking is normal.',
      },
      programs: {
        t: 'Programs act up',
        s: ['display', 'board'],
        u: 'Firmware, then the control board.',
        c: 'Note which program and what it does.',
      },
    },
  },
};
