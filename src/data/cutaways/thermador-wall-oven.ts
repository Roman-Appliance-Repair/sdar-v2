// Thermador Masterpiece / Professional 30-inch double wall oven. Two generated pictures: the oven in grey
// shaker cabinetry with the upper door down (served x 140–890, y 85–1000) and on a dolly with the rear
// service panel off (1200 grid, served x 210–1050, y 95–780). Codes from /brands/thermador-oven-repair/;
// board and latch prices from the Thermador range guide, other parts at the higher of our existing oven
// ranges (owner ruling 2026-12-23); $89 diagnostic.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const thermadorWallOven: CutawayData = {
  slug: 'thermador-wall-oven',
  scope: 'two',
  imgPrefix: 'thermador-wall-oven',
  figLabel: 'FIG. 01 · Thermador 30-inch double wall oven: upper door down, and the back with the service panel off',
  views: [
    {
      key: 'front', label: 'Door down',
      alt: 'A stainless 30-inch double wall oven in light grey cabinetry with the upper door down: a glass control panel with a small display, the self-clean latch slot at the top of the opening, the broil element at the top of the cavity, a temperature sensor probe at the upper right, the round rear convection fan cover, two racks, the grey gasket, the door hinges, the open door with its handle, and the closed lower oven below.',
      baseImage: '/images/guides/thermador-wall-oven/cutaway-front',
      baseSize: [1125, 1373],
      viewBox: [140, 85, 750, 915],
      hidden: [
        { id: 'pHeat', d: 'M512,365 C630,385 640,515 512,535 C390,515 390,385 512,365' },
      ],
      flows: [
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
      ],
      shapes: [
        '<polygon data-part="lower" points="255,798 770,798 770,1000 255,1000"/>',
        '<polygon data-part="door" points="145,665 880,665 880,795 145,795"/>',
        '<polygon data-part="bake" points="272,575 752,575 752,650 272,650"/>',
        '<polygon data-part="fan" points="420,358 606,358 606,536 420,536"/>',
        '<polygon data-part="racks" points="285,430 745,430 745,456 285,456"/>',
        '<polygon data-part="racks" points="285,533 745,533 745,572 285,572"/>',
        '<polygon data-part="broil" points="300,264 640,264 640,326 300,326"/>',
        '<polygon data-part="sensor" points="676,266 708,270 670,432 648,428"/>',
        '<polygon data-part="gasket" points="252,258 276,258 276,652 252,652"/>',
        '<polygon data-part="gasket" points="750,258 774,258 774,652 750,652"/>',
        '<polygon data-part="hinge" points="232,638 258,638 258,672 232,672"/>',
        '<polygon data-part="hinge" points="768,638 794,638 794,672 768,672"/>',
        '<polygon data-part="latch" points="484,202 546,202 546,228 484,228"/>',
        '<polygon data-part="controls" points="252,100 772,100 772,188 252,188"/>',
      ].join('\n'),
      anchor: {
        lower: [512, 900], door: [512, 730], bake: [512, 612], fan: [513, 447], racks: [515, 443], broil: [380, 295],
        sensor: [678, 350], gasket: [264, 455], hinge: [245, 655], latch: [515, 215], controls: [512, 144],
      },
    },
    {
      key: 'back', label: 'Service panel off',
      alt: 'A stainless wall oven on a furniture dolly with the rear service panel off: a cylindrical cooling blower and a relay control board across the top, a door latch motor with a cam and two switches, the convection fan motor and element terminals in a foil-lined insulated recess, a ceramic terminal block with heavy wires, and wiring bundles along the left side.',
      baseImage: '/images/guides/thermador-wall-oven/cutaway-back',
      baseSize: [1260, 1028],
      viewBox: [210, 95, 840, 685],
      hidden: [
        { id: 'pCool', d: 'M370,225 C430,220 520,220 585,225' },
        { id: 'pPower', d: 'M460,620 C560,560 700,420 780,300' },
      ],
      flows: [
        { id: 'fCool', cls: 'vent', href: 'pCool' },
        { id: 'fPower', cls: 'cold', href: 'pPower' },
      ],
      shapes: [
        '<polygon data-part="insulation" points="596,350 942,350 942,662 596,662"/>',
        '<polygon data-part="blower" points="352,148 592,148 592,302 352,302"/>',
        '<polygon data-part="board" points="640,122 936,122 936,302 640,302"/>',
        '<polygon data-part="lockmotor" points="378,334 578,334 578,466 378,466"/>',
        '<polygon data-part="fanmotor" points="668,424 830,424 830,586 668,586"/>',
        '<polygon data-part="element" points="832,478 912,478 912,562 832,562"/>',
        '<polygon data-part="terminal" points="368,578 546,578 546,662 368,662"/>',
        '<polygon data-part="harness" points="248,200 332,200 332,742 248,742"/>',
      ].join('\n'),
      anchor: {
        insulation: [640, 390], blower: [472, 225], board: [788, 212], lockmotor: [478, 400], fanmotor: [749, 505],
        element: [872, 520], terminal: [457, 620], harness: [290, 470],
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
  lead: 'Two walk-throughs: how a Thermador wall oven bakes and self-cleans, and the order our techs check one that runs cold, stays locked or shows a code.',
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
    sensor: 'A sensor bent and baked dark. A sensor code, or an oven off temperature.',
    fan: 'A convection element burnt through. Convection cold, bake still works.',
  },
  parts: {
    controls: {
      c: 'Controls · you can check',
      n: 'Control panel',
      b: 'Modes, temperatures and E or F codes.',
      w: 'Write the code down before you call.',
    },
    latch: {
      c: 'Door · technician',
      n: 'Self-clean latch',
      b: 'Where the lock hook holds the door during self-clean.',
      w: 'Stuck locked: the latch and its motor.',
    },
    broil: {
      c: 'Heat · technician',
      n: 'Broil element',
      b: 'Top heat for broiling and preheat.',
      w: 'Burns open: $265 to $385.',
    },
    sensor: {
      c: 'Heat · technician',
      n: 'Temperature sensor',
      b: 'Tells the board how hot the cavity is.',
      w: 'Runs hot or cold, or one oven cold: $200 to $340.',
    },
    fan: {
      c: 'Heat · technician',
      n: 'Convection fan and element',
      b: 'Fan and its own element behind the back cover.',
      w: 'Convection cold, bake fine: $285 to $440.',
    },
    racks: {
      c: 'Cavity · you can check',
      n: 'Racks',
      b: 'Ride in the side guides.',
      w: 'Out before self-clean unless rated for it.',
    },
    bake: {
      c: 'Heat · technician',
      n: 'Hidden bake element',
      b: 'Bottom heat under the floor.',
      w: 'The usual no-heat part: $245 to $380.',
    },
    gasket: {
      c: 'Door · you can check',
      n: 'Door gasket',
      b: 'Seals heat in around the opening.',
      w: 'Torn or flat: $195 to $340.',
    },
    hinge: {
      c: 'Door · technician',
      n: 'Soft-close hinges',
      b: 'Let the heavy door close slowly.',
      w: 'Door drops or slams: pair $425 to $585.',
    },
    door: {
      c: 'Door · technician',
      n: 'Upper door',
      b: 'Layered glass on the soft-close hinges.',
      w: 'Heat on the handle: gasket or hinge.',
    },
    lower: {
      c: 'Lower oven · technician',
      n: 'Lower oven',
      b: 'Its own elements and sensor.',
      w: 'A sensor fault shuts off heat in one cavity.',
    },
    blower: {
      c: 'Cooling · technician',
      n: 'Cooling blower',
      b: 'Cools the electronics; runs on after cooking.',
      w: 'Noisy or stopped: the panel overheats.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Relay board',
      b: 'Relays switch each element, fan and the latch.',
      w: 'An element that won\'t switch on or off. $520 to $780.',
    },
    lockmotor: {
      c: 'Door · technician',
      n: 'Latch motor',
      b: 'Drives the self-clean lock; switches report its position.',
      w: 'Stuck locked: $440 to $640.',
    },
    insulation: {
      c: 'Body · technician',
      n: 'Insulation',
      b: 'Keeps self-clean heat in the cavity.',
      w: 'Shifted: hot spots on the cabinet.',
    },
    fanmotor: {
      c: 'Heat · technician',
      n: 'Convection fan motor',
      b: 'Spins the fan behind the cavity wall.',
      w: 'Grinds or stops: $340 to $540.',
    },
    element: {
      c: 'Heat · technician',
      n: 'Element terminals',
      b: 'Where the convection element is wired.',
      w: 'Scorched terminals: heat cuts out.',
    },
    terminal: {
      c: 'Power · technician',
      n: 'Terminal block',
      b: 'Where the 240-volt supply comes in.',
      w: 'Check the breaker first.',
    },
    harness: {
      c: 'Controls · technician',
      n: 'Wiring harness',
      b: 'Connects board, sensors, elements and latch.',
      w: 'Heat-damaged wire mimics a sensor fault.',
    },
  },
  brew: [
    {
      t: `You set a mode on the ${t('controls', 'panel')}; the ${t('board', 'relay board')} switches power.`,
      glow: ['controls', 'board'], flows: ['fPower'], view: 'back',
      s: 'From the terminal block to each element.',
    },
    {
      t: `The ${t('bake', 'bake')} and ${t('broil', 'broil')} elements preheat the cavity.`,
      sc: 'A thin element: slow preheat.',
      glow: ['bake', 'broil'], view: 'front',
      s: 'Each oven of a double has its own set.',
    },
    {
      t: `In convection the ${t('fan', 'fan and its element')} move the heat.`,
      sc: 'A burnt element: convection goes cold.',
      glow: ['fan'], flows: ['fHeat'], view: 'front',
      s: 'Even heat on every rack.',
    },
    {
      t: `The ${t('sensor', 'sensor')} reports the temperature; the board holds it.`,
      sc: 'A drifting sensor: a code or an off bake.',
      cool: ['sensor'], view: 'front',
      s: 'Checked against resistance, not guessed.',
    },
    {
      t: `For self-clean the ${t('lockmotor', 'latch motor')} locks the ${t('latch', 'door')}; the ${t('blower', 'blower')} keeps the electronics cool.`,
      glow: ['lockmotor'], cool: ['latch', 'blower'], flows: ['fCool'], view: 'back',
      s: 'The door stays locked until it cools.',
    },
  ],
  steam: [
    {
      t: `Read the code on the ${t('controls', 'panel')}.`,
      glow: ['controls'], view: 'front',
      s: 'Write it down with which oven shows it.',
    },
    {
      t: `No heat: the ${t('bake', 'bake')} and ${t('broil', 'broil')} elements.`,
      glow: ['bake', 'broil'], view: 'front',
      s: 'Measured, not guessed.',
    },
    {
      t: `Off temperature: the ${t('sensor', 'sensor')} and the ${t('harness', 'harness')}.`,
      glow: ['sensor', 'harness'], view: 'back',
      s: 'Resistance against temperature.',
    },
    {
      t: `Then the ${t('board', 'relay board')}.`,
      glow: ['board'], view: 'back',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Board, elements, fan, sensor, latch, blower. Tap any part, or see how we check an oven that won\'t heat right.',
    brewsc: 'That is an oven after years of baking. Turn the mode off to compare.',
    steam: 'Code, elements, sensor, then the board. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Thermador oven is doing. Red is what we check first, blue is next.',
    items: {
      noheat: {
        t: 'Won\'t heat',
        s: ['bake', 'board', 'terminal'],
        u: 'The bake element, a relay, or the supply.',
        c: 'Check the breaker; try broil.',
      },
      cavity: {
        t: 'One oven cold',
        s: ['sensor', 'lower', 'harness'],
        u: 'That cavity\'s sensor or heating circuit.',
        c: 'Note which oven shows the code.',
      },
      temp: {
        t: 'Runs hot or cold',
        s: ['sensor'],
        u: 'The temperature sensor.',
        c: 'Check with an oven thermometer.',
      },
      locked: {
        t: 'Door locked',
        s: ['lockmotor', 'latch'],
        u: 'The latch motor or its switches.',
        c: 'Let it cool fully; don\'t force the door.',
      },
      conv: {
        t: 'Convection weak',
        s: ['fan', 'fanmotor'],
        u: 'The convection element or fan motor.',
        c: 'Note whether bake still works.',
      },
      door: {
        t: 'Door drops or slams',
        s: ['hinge', 'gasket'],
        u: 'Worn soft-close hinges.',
        c: 'Don\'t lean on the open door.',
      },
    },
  },
};
