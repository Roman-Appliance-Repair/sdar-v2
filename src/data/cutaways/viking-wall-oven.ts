// Viking Professional 30-inch double wall oven. Two generated pictures: the oven in walnut cabinetry with the upper
// door down (1024 grid, served x 40–900, y 30–1000) and on a dolly with the rear service panel off (1200 grid,
// served x 210–1000, y 90–790). Only the F02 probe code is named (from /brands/viking-oven-repair/); prices at the
// higher of that page and the Viking wall oven guide (owner rule); $89 diagnostic. Viking: Composition Brands
// since February 2026.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const vikingWallOven: CutawayData = {
  slug: 'viking-wall-oven',
  scope: 'vkw',
  imgPrefix: 'viking-wall-oven',
  figLabel: 'FIG. 01 · Viking 30-inch double wall oven: upper door down, and the back with the service panel off',
  views: [
    {
      key: 'front', label: 'Door down',
      alt: 'A 30-inch stainless professional double wall oven in dark walnut cabinetry: a panel with large knobs and a small display on top, the upper door lowered to show two racks, a glowing broil element, a temperature probe at the upper right, a round convection fan on the back wall, the door gasket and hinges, with the lower oven closed underneath.',
      baseImage: '/images/guides/viking-wall-oven/cutaway-front',
      baseSize: [1290, 1455],
      viewBox: [40, 30, 860, 970],
      hidden: [
        { id: 'pHeat', d: 'M690,375 C790,395 790,495 690,515 C590,495 590,395 690,375' },
      ],
      flows: [
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
      ],
      shapes: [
        '<polygon data-part="lower" points="330,805 880,805 880,1000 330,1000"/>',
        '<polygon data-part="door" points="40,640 890,640 890,800 40,800"/>',
        '<polygon data-part="bake" points="360,575 835,575 835,630 360,630"/>',
        '<polygon data-part="fan" points="625,370 755,370 755,500 625,500"/>',
        '<polygon data-part="racks" points="370,395 620,395 620,415 370,415"/>',
        '<polygon data-part="racks" points="370,515 835,515 835,560 370,560"/>',
        '<polygon data-part="broil" points="445,258 830,258 830,300 445,300"/>',
        '<polygon data-part="sensor" points="810,296 824,310 734,366 724,354"/>',
        '<polygon data-part="gasket" points="333,240 352,240 352,660 333,660"/>',
        '<polygon data-part="gasket" points="830,240 850,240 850,660 830,660"/>',
        '<polygon data-part="hinge" points="308,602 336,602 336,642 308,642"/>',
        '<polygon data-part="hinge" points="846,628 872,628 872,672 846,672"/>',
        '<polygon data-part="latch" points="528,194 592,194 592,216 528,216"/>',
        '<polygon data-part="controls" points="300,75 835,75 835,162 300,162"/>',
      ].join('\n'),
      anchor: {
        lower: [605, 900], door: [465, 720], bake: [597, 602], fan: [690, 435], racks: [495, 405], broil: [637, 279],
        sensor: [772, 331], gasket: [342, 450], hinge: [322, 622], latch: [560, 205], controls: [567, 118],
      },
    },
    {
      key: 'back', label: 'Service panel off',
      alt: 'The back of a wall oven on a workshop dolly with the service panel off: a round cooling blower at the top left, a green relay board at the top right, the door latch motor, the convection fan motor with element terminals in the center, yellow insulation on both sides, a terminal block at the bottom and a wiring harness down the right side.',
      baseImage: '/images/guides/viking-wall-oven/cutaway-back',
      baseSize: [1185, 1050],
      viewBox: [210, 90, 790, 700],
      hidden: [
        { id: 'pCool', d: 'M330,225 C390,220 440,220 495,225' },
        { id: 'pPower', d: 'M600,680 C700,560 800,420 760,300' },
      ],
      flows: [
        { id: 'fCool', cls: 'vent', href: 'pCool' },
        { id: 'fPower', cls: 'cold', href: 'pPower' },
      ],
      shapes: [
        '<polygon data-part="insulation" points="288,335 492,335 492,635 288,635"/>',
        '<polygon data-part="insulation" points="735,340 890,340 890,635 735,635"/>',
        '<polygon data-part="fanmotor" points="492,345 735,345 735,628 492,628"/>',
        '<polygon data-part="element" points="638,462 735,462 735,532 638,532"/>',
        '<polygon data-part="blower" points="315,140 495,140 495,310 315,310"/>',
        '<polygon data-part="board" points="660,162 865,162 865,297 660,297"/>',
        '<polygon data-part="lockmotor" points="620,322 785,322 785,412 620,412"/>',
        '<polygon data-part="terminal" points="505,652 690,652 690,712 505,712"/>',
        '<polygon data-part="harness" points="868,185 928,185 922,700 866,738 846,700 878,330"/>',
      ].join('\n'),
      anchor: {
        insulation: [390, 485], blower: [405, 225], board: [762, 230], lockmotor: [702, 367], fanmotor: [580, 500],
        element: [686, 497], terminal: [597, 682], harness: [900, 450],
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
  lead: 'Two walk-throughs: how a Viking wall oven bakes and self-cleans, and the order our techs check one that runs cold, stays locked or shows a probe code.',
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
    sensor: 'A sensor bent and baked dark. A probe code, or an oven off temperature.',
    fan: 'A convection element burnt through. Convection cold, bake still works.',
  },
  parts: {
    controls: {
      c: 'Controls · you can check',
      n: 'Control panel',
      b: 'Modes, temperatures and E or F codes.',
      w: 'Write down anything on the display before you call. Control board $680 to $940, display $425 to $620.',
    },
    latch: {
      c: 'Door · technician',
      n: 'Self-clean latch',
      b: 'Where the lock hook holds the door during self-clean.',
      w: 'Door stays locked after self-clean, or self-clean won\'t start: the latch and its motor.',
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
      w: 'A probe code, or an oven off temperature: $200 to $340.',
    },
    fan: {
      c: 'Heat · technician',
      n: 'Convection fan and element',
      b: 'Fan and its own element behind the back cover.',
      w: 'Convection cold, bake fine: element $285 to $440.',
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
      w: 'The usual no-heat part: $265 to $385.',
    },
    gasket: {
      c: 'Door · you can check',
      n: 'Door gasket',
      b: 'Seals heat in around the opening.',
      w: 'Torn or flat: $195 to $340.',
    },
    hinge: {
      c: 'Door · technician',
      n: 'Door hinges',
      b: 'Let the heavy door close slowly.',
      w: 'Door drops or won\'t close flat: pair $425 to $585.',
    },
    door: {
      c: 'Door · technician',
      n: 'Upper door',
      b: 'layered glass on heavy hinges.',
      w: 'Heat on the handle: gasket or hinge.',
    },
    lower: {
      c: 'Lower oven · technician',
      n: 'Lower oven',
      b: 'Its own elements and sensor.',
      w: 'Each oven has its own elements and sensor; one can fail while the other works.',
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
      w: 'Clicks but no heat, or nothing works: $680 to $940.',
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
      w: 'Grinds or stops: $385 to $540.',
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
      w: 'Check the breaker first. A tripped thermal fuse ($135 to $195) also kills power; we find out why it tripped.',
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
      sc: 'A drifting sensor: a probe code or an off bake.',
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
      s: 'Write it down before you call.',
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
    steam: 'Display, elements, sensor, then the board. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Viking oven is doing. Red is what we check first, blue is next.',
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
        c: 'Note which oven is cold.',
      },
      temp: {
        t: 'Runs hot or cold',
        s: ['sensor'],
        u: 'The temperature sensor.',
        c: 'Check with an oven thermometer.',
      },
      locked: {
        t: 'Door stays locked',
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
        t: 'Door drops or won\'t close',
        s: ['hinge', 'gasket'],
        u: 'Worn hinges.',
        c: 'Don\'t lean on the open door.',
      },
    },
  },
};
