// Wolf M/E Series 30-inch built-in electric wall oven. Two generated pictures: the oven in its cabinet
// with the door down (served x 100–930, y 90–1010) and pulled out with the rear panel off (1200 grid,
// served x 245–975, y 55–755). Facts (F1/F3/F4/RELAY STUCK, parts 811452/815572/807052) and prices from
// /brands/wolf-wall-oven-repair/; $89 diagnostic.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const wolfWallOven: CutawayData = {
  slug: 'wolf-wall-oven',
  scope: 'wwo',
  imgPrefix: 'wolf-wall-oven',
  figLabel: 'FIG. 01 · Wolf built-in wall oven: door down, and the back with the rear panel off',
  views: [
    {
      key: 'front', label: 'Door down',
      alt: 'A stainless built-in electric wall oven in walnut cabinetry with the door down: glass touch display and a round red-ringed knob on the control panel, a cooling vent slot under it, the broil element at the top of the cavity, a thin temperature sensor probe at the upper left, the rear convection fan cover, two chrome racks, the door gasket around the opening and the door hinges.',
      baseImage: '/images/guides/wolf-wall-oven/cutaway-front',
      baseSize: [1245, 1380],
      viewBox: [100, 90, 830, 920],
      hidden: [
        { id: 'pHeat', d: 'M512,440 C640,470 660,610 512,640 C380,610 380,470 512,440' },
      ],
      flows: [
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
      ],
      shapes: [
        '<polygon data-part="door" points="50,900 990,900 990,1010 50,1010"/>',
        '<polygon data-part="bake" points="205,735 825,735 825,835 205,835"/>',
        '<polygon data-part="gasket" points="176,292 206,292 206,852 176,852"/>',
        '<polygon data-part="gasket" points="820,292 852,292 852,852 820,852"/>',
        '<polygon data-part="fan" points="410,438 615,438 615,640 410,640"/>',
        '<polygon data-part="racks" points="220,470 805,470 805,502 220,502"/>',
        '<polygon data-part="racks" points="225,640 805,640 805,702 225,702"/>',
        '<polygon data-part="broil" points="360,316 700,316 700,362 360,362"/>',
        '<polygon data-part="sensor" points="278,316 302,316 356,470 330,476"/>',
        '<polygon data-part="controls" points="446,120 580,120 580,198 446,198"/>',
        '<polygon data-part="controls" points="736,118 818,118 818,200 736,200"/>',
        '<polygon data-part="vent" points="205,238 820,238 820,266 205,266"/>',
        '<polygon data-part="hinge" points="152,838 188,838 188,908 152,908"/>',
        '<polygon data-part="hinge" points="838,838 874,838 874,908 838,908"/>',
      ].join('\n'),
      anchor: {
        door: [520, 955], bake: [515, 785], gasket: [191, 570], fan: [512, 540], racks: [512, 486], broil: [530, 339],
        sensor: [317, 395], controls: [513, 159], vent: [512, 252], hinge: [170, 873],
      },
    },
    {
      key: 'back', label: 'Rear panel off',
      alt: 'A built-in wall oven on a service cart with the rear panel off: a cooling blower and a large relay control board along the top, a fiberglass insulation blanket around the round convection fan motor in the middle, the convection element terminals beside it, a wiring harness down the right side, and the power terminal block with heavy cables at the bottom.',
      baseImage: '/images/guides/wolf-wall-oven/cutaway-back',
      baseSize: [1095, 1050],
      viewBox: [245, 55, 730, 700],
      hidden: [
        { id: 'pCool', d: 'M380,165 C450,160 560,160 630,165' },
        { id: 'pPower', d: 'M690,665 C760,600 850,450 820,240' },
      ],
      flows: [
        { id: 'fCool', cls: 'vent', href: 'pCool' },
        { id: 'fPower', cls: 'cold', href: 'pPower' },
      ],
      shapes: [
        '<polygon data-part="insulation" points="420,262 812,262 812,618 420,618"/>',
        '<polygon data-part="blower" points="362,92 636,92 636,238 362,238"/>',
        '<polygon data-part="board" points="648,92 902,92 902,242 648,242"/>',
        '<polygon data-part="fanmotor" points="495,352 692,352 692,562 495,562"/>',
        '<polygon data-part="element" points="702,388 792,388 792,502 702,502"/>',
        '<polygon data-part="harness" points="815,262 935,262 935,622 815,622"/>',
        '<polygon data-part="terminal" points="512,628 872,628 872,708 512,708"/>',
      ].join('\n'),
      anchor: {
        insulation: [460, 300], blower: [500, 165], board: [775, 167], fanmotor: [593, 457], element: [747, 445],
        harness: [875, 440], terminal: [690, 668],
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
  lead: 'Two walk-throughs: how a Wolf wall oven bakes and keeps its temperature, and the order our techs check one that runs cold, runs hot or shows a code.',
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
    sensor: 'A sensor bent and baked dark. A sensor code or an oven that drifts off temperature.',
    fan: 'A convection element burnt through. Convection modes go cold, bake still works.',
  },
  parts: {
    controls: {
      c: 'Controls · you can check',
      n: 'Display and knob',
      b: 'Set the mode and temperature; show F codes.',
      w: 'Dim or dead display: $380 to $620.',
    },
    vent: {
      c: 'Cooling · you can check',
      n: 'Cooling vent',
      b: 'Lets the blower push hot air out above the door.',
      w: 'Keep it clear of towels and trim.',
    },
    broil: {
      c: 'Heat · technician',
      n: 'Broil element',
      b: 'Top heat for broiling and preheat.',
      w: 'Burns through: $420 to $680.',
    },
    sensor: {
      c: 'Heat · technician',
      n: 'Temperature sensor',
      b: 'Tells the board how hot the cavity is.',
      w: 'A sensor code or a drifting temperature. $280 to $440.',
    },
    fan: {
      c: 'Heat · technician',
      n: 'Convection fan and element',
      b: 'Fan and ring element behind the back cover.',
      w: 'Element burns through: $420 to $680.',
    },
    racks: {
      c: 'Cavity · you can check',
      n: 'Racks',
      b: 'Ride in the side guides.',
      w: 'Pull out before self-clean unless rated for it.',
    },
    bake: {
      c: 'Heat · technician',
      n: 'Hidden bake element',
      b: 'Bottom heat under the floor.',
      w: 'Slow preheat, pale bottoms: $420 to $680.',
    },
    gasket: {
      c: 'Door · you can check',
      n: 'Door gasket',
      b: 'Seals heat in around the opening.',
      w: 'Torn or flattened: heat on the panel above.',
    },
    hinge: {
      c: 'Door · technician',
      n: 'Door hinges',
      b: 'Carry a heavy door; set the seal.',
      w: 'Door sags or won\'t close: $320 to $520.',
    },
    door: {
      c: 'Door · technician',
      n: 'Door and latch',
      b: 'Triple glass; the latch locks for self-clean.',
      w: 'Stuck locked: latch fault. Glass $460 to $760.',
    },
    blower: {
      c: 'Cooling · technician',
      n: 'Cooling blower',
      b: 'Keeps the electronics and cabinet cool.',
      w: 'Noisy or stopped: panel runs hot.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Control board',
      b: 'Relays switch each element.',
      w: 'An element that stays on with the controls off: $580 to $920.',
    },
    insulation: {
      c: 'Body · technician',
      n: 'Insulation',
      b: 'Keeps heat in the cavity, off the cabinet.',
      w: 'Shifted blanket: hot spots on the cabinet.',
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
      w: 'Loose or scorched terminals: heat cuts out.',
    },
    harness: {
      c: 'Controls · technician',
      n: 'Wiring harness',
      b: 'Connects the board, sensor and elements.',
      w: 'Damaged wire can look like a sensor fault.',
    },
    terminal: {
      c: 'Power · technician',
      n: 'Terminal block',
      b: 'Where the 240-volt supply comes in.',
      w: 'Check the breaker first.',
    },
  },
  brew: [
    {
      t: `You set a mode on the ${t('controls', 'controls')}; the ${t('board', 'board')} closes a relay.`,
      glow: ['controls', 'board'], flows: ['fPower'], view: 'back',
      s: 'Power from the terminal block to each element.',
    },
    {
      t: `The ${t('bake', 'bake element')} and ${t('broil', 'broil element')} preheat the cavity.`,
      sc: 'A worn element: slow preheat.',
      glow: ['bake', 'broil'], view: 'front',
      s: 'The convection fan joins in for convection modes.',
    },
    {
      t: `The ${t('fan', 'convection fan')} moves the heat round the cavity.`,
      sc: 'A burnt element: convection modes go cold.',
      glow: ['fan'], flows: ['fHeat'], view: 'front',
      s: 'Even heat on every rack.',
    },
    {
      t: `The ${t('sensor', 'sensor')} reports the temperature, and the board switches elements to hold it.`,
      sc: 'A drifting sensor: runs hot or cold.',
      cool: ['sensor'], view: 'front',
      s: 'A code if the reading is lost.',
    },
    {
      t: `The ${t('blower', 'cooling blower')} keeps the electronics cool through the ${t('vent', 'vent')}.`,
      cool: ['blower'], flows: ['fCool'], view: 'back',
      s: 'It may run after the oven is off.',
    },
  ],
  steam: [
    {
      t: `Note the code on the ${t('controls', 'display')}.`,
      glow: ['controls'], view: 'front',
      s: 'Write down the exact code before you call.',
    },
    {
      t: `No heat or slow preheat: the ${t('bake', 'bake')} and ${t('broil', 'broil')} elements.`,
      glow: ['bake', 'broil'], view: 'front',
      s: 'Measured, not guessed.',
    },
    {
      t: `Off temperature: the ${t('sensor', 'sensor')} and the ${t('harness', 'harness')}.`,
      glow: ['sensor', 'harness'], view: 'back',
      s: 'Resistance checked against temperature.',
    },
    {
      t: `Then the ${t('board', 'board')}.`,
      glow: ['board'], view: 'back',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Board, elements, fan, sensor, blower. Tap any part, or see how we check an oven that won\'t heat right.',
    brewsc: 'That is an oven after years of baking. Turn the mode off to compare.',
    steam: 'Code, elements, sensor, then the board. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Wolf oven is doing. Red is what we check first, blue is next.',
    items: {
      noheat: {
        t: 'Won\'t heat',
        s: ['bake', 'board', 'terminal'],
        u: 'The bake element, a relay, or the supply.',
        c: 'Check the breaker; try broil to see if any heat comes on.',
      },
      temp: {
        t: 'Runs hot or cold',
        s: ['sensor', 'harness'],
        u: 'The temperature sensor or its wiring.',
        c: 'Check with an oven thermometer on the middle rack.',
      },
      codes: {
        t: 'Sensor code',
        s: ['sensor', 'harness'],
        u: 'The sensor circuit: the sensor or its harness.',
        c: 'Turn the breaker off for 30 seconds once.',
      },
      latch: {
        t: 'Door locked',
        s: ['door'],
        u: 'A stuck self-clean latch.',
        c: 'Let it cool fully; don\'t force the door.',
      },
      relay: {
        t: 'Element stays on',
        s: ['board'],
        u: 'A relay on the board welded closed.',
        c: 'Switch the breaker off and call.',
      },
      conv: {
        t: 'Convection weak or noisy',
        s: ['fan', 'fanmotor'],
        u: 'The convection element or the fan motor.',
        c: 'Note whether bake still works.',
      },
    },
  },
};
