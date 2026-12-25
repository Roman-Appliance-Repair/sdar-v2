// Miele W1-class front-load washer (honeycomb-pattern drum, TwinDos auto-dosing). Two generated pictures:
// the washer with the door open and the drain filter flap down (served x 40–1000, y 110–1000) and a
// front-loader on the bench with the top and back off (1200 grid, served x 230–1010, y 100–896). Prices
// from our washer pages (higher range where pages differ); $89 diagnostic.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const mieleWasher: CutawayData = {
  slug: 'miele-washer',
  scope: 'mwa',
  imgPrefix: 'miele-washer',
  figLabel: 'FIG. 01 · Miele W1 front-loader: door open, and the inside with the top and back off',
  views: [
    {
      key: 'front', label: 'Door open',
      alt: 'A white European front-loading washer in a laundry room: the round door open showing a stainless honeycomb-pattern drum inside a grey rubber door gasket, the detergent drawer pulled out at the top left with two liquid detergent cartridges, a dial and display on the top panel, the door lock slot on the right of the opening, and the drain filter flap open at the bottom right.',
      baseImage: '/images/guides/miele-washer/cutaway-front',
      baseSize: [1440, 1335],
      viewBox: [40, 110, 960, 890],
      hidden: [
        { id: 'pFill', d: 'M360,240 C420,300 480,340 560,380' },
        { id: 'pDrain', d: 'M600,700 C640,780 700,840 770,900' },
      ],
      flows: [
        { id: 'fFill', cls: 'cold', href: 'pFill' },
        { id: 'fDrain', cls: 'vent', href: 'pDrain' },
      ],
      shapes: [
        '<polygon data-part="door" points="50,300 390,300 390,805 50,805"/>',
        '<path data-part="gasket" fill-rule="evenodd" d="M398,332 H778 V722 H398 Z M445,372 V688 H742 V372 Z"/>',
        '<polygon data-part="drum" points="445,372 742,372 742,688 445,688"/>',
        '<polygon data-part="twindos" points="218,128 495,128 495,272 218,272"/>',
        '<polygon data-part="controls" points="545,158 842,158 842,242 545,242"/>',
        '<polygon data-part="lock" points="772,500 808,500 808,545 772,545"/>',
        '<polygon data-part="filter" points="695,815 848,815 848,1000 695,1000"/>',
      ].join('\n'),
      anchor: {
        door: [220, 550], gasket: [420, 520], drum: [593, 530], twindos: [356, 200], controls: [693, 200], lock: [790, 522], filter: [771, 905],
      },
    },
    {
      key: 'inside', label: 'Inside',
      alt: 'A front-loading washer on a workbench with the top and back panels removed: the grey outer tub hanging on springs and dampers, the water inlet valves with blue and red hoses at the top back, the control board in a white housing at the top right, the heating element entering the bottom of the tub, the drive motor and belt pulley at the lower left, and the drain pump with its hoses at the bottom.',
      baseImage: '/images/guides/miele-washer/cutaway-inside',
      baseSize: [1170, 1194],
      viewBox: [230, 100, 780, 796],
      hidden: [
        { id: 'pWater', d: 'M560,150 C560,220 600,280 600,320' },
        { id: 'pOut', d: 'M600,650 C600,690 600,720 595,760' },
      ],
      flows: [
        { id: 'fWater', cls: 'cold', href: 'pWater' },
        { id: 'fOut', cls: 'vent', href: 'pOut' },
      ],
      shapes: [
        '<polygon data-part="tub" points="355,265 845,265 845,650 355,650"/>',
        '<polygon data-part="suspension" points="468,290 612,290 612,645 468,645"/>',
        '<polygon data-part="valves" points="520,128 672,128 672,205 520,205"/>',
        '<polygon data-part="board" points="702,128 908,128 908,252 702,252"/>',
        '<polygon data-part="heater" points="698,520 772,520 772,705 698,705"/>',
        '<polygon data-part="motor" points="392,612 522,612 522,742 392,742"/>',
        '<polygon data-part="pump" points="528,712 662,712 662,822 528,822"/>',
      ].join('\n'),
      anchor: {
        tub: [700, 400], suspension: [540, 470], valves: [596, 166], board: [805, 190], heater: [735, 612], motor: [457, 677], pump: [595, 767],
      },
    },
  ],
  controls: { start: 'Run a wash', steam: 'Won\'t drain or spin', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Water in' },
    { cls: 'v', text: 'Drain' },
  ],
  idle: 'Tap any part on either picture, or run a wash and follow the water from the valves to the drain.',
  lead: 'Two walk-throughs: what a Miele does during a wash, and the order our techs check one that stops full of water or won\'t spin.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see two parts after years of washing.',
  },
  scale: {
    part: 'filter',
    on: 'Years-later mode: tap the drain filter or the door gasket to see good next to years of washing.',
    off: 'Back to a well-kept washer.',
  },
  negParts: ['filter', 'gasket'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    filter: 'A drain filter packed with lint, coins and a hair tie. Water stays in the drum.',
    gasket: 'Mold and a small tear in the gasket fold. Smell first, then a leak.',
  },
  parts: {
    door: {
      c: 'Body · you can check',
      n: 'Door',
      b: 'Seals against the gasket and locks during the wash.',
      w: 'Leave it ajar between washes so the gasket dries.',
    },
    gasket: {
      c: 'Body · you can check',
      n: 'Door gasket',
      b: 'The rubber seal between the door and the drum.',
      w: 'Mold, socks and tears in the fold. Wipe it dry.',
    },
    drum: {
      c: 'Wash · you can check',
      n: 'Honeycomb drum',
      b: 'Miele\'s drum pattern: the clothes ride on a thin film of water.',
      w: 'Coins and underwire get between drum and tub.',
    },
    twindos: {
      c: 'Dosing · you can check',
      n: 'TwinDos drawer',
      b: 'Doses detergent from two cartridges automatically.',
      w: 'A half-used cartridge thickens and clogs the lines.',
    },
    controls: {
      c: 'Controls · you can check',
      n: 'Dial and display',
      b: 'Program, options and fault messages.',
      w: 'Note the exact message before you call.',
    },
    lock: {
      c: 'Door · technician',
      n: 'Door lock',
      b: 'Locks the door and tells the board it is closed.',
      w: 'No lock, no start. $260 to $440.',
    },
    filter: {
      c: 'Drain · you can check',
      n: 'Drain filter',
      b: 'Catches coins and lint before the pump.',
      w: 'Clogged: water stays in the drum. Towels down first.',
    },
    tub: {
      c: 'Wash · technician',
      n: 'Outer tub',
      b: 'Holds the water; the drum spins inside it.',
      w: 'Roaring on spin: the drum bearings. $880 to $1,280.',
    },
    suspension: {
      c: 'Body · technician',
      n: 'Springs and dampers',
      b: 'Hang the tub and soak up the spin.',
      w: 'Worn dampers: banging and walking on spin.',
    },
    valves: {
      c: 'Water · technician',
      n: 'Inlet valves',
      b: 'Open to let hot and cold water in.',
      w: 'Won\'t fill or won\'t stop. $260 to $380.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Control board',
      b: 'Runs the program, motor and pump.',
      w: 'Checked last, after every input. $580 to $880.',
    },
    heater: {
      c: 'Heat · technician',
      n: 'Heating element',
      b: 'Heats the water in the bottom of the tub.',
      w: 'Cold washes or a tripped breaker. $260 to $460.',
    },
    motor: {
      c: 'Drive · technician',
      n: 'Drive motor',
      b: 'Turns the drum for washing and spinning.',
      w: 'Won\'t turn or won\'t spin. $385 to $620.',
    },
    pump: {
      c: 'Drain · technician',
      n: 'Drain pump',
      b: 'Pumps the water out between and after washes.',
      w: 'Hums but won\'t drain. $380 to $540.',
    },
  },
  brew: [
    {
      t: `The ${t('lock', 'door lock')} closes and the ${t('valves', 'inlet valves')} open.`,
      cool: ['lock', 'valves'], flows: ['fWater', 'fFill'], view: 'inside',
      s: 'No lock, no water.',
    },
    {
      t: `${t('twindos', 'TwinDos')} doses; the ${t('heater', 'heater')} warms the water.`,
      sc: 'Thick detergent clogs the dosing lines.',
      glow: ['heater'], cool: ['twindos'], view: 'inside',
      s: 'Just the detergent the load needs.',
    },
    {
      t: `The ${t('motor', 'motor')} turns the ${t('drum', 'drum')} inside the ${t('tub', 'tub')}.`,
      glow: ['motor'], cool: ['drum', 'tub'], view: 'front',
      s: 'Washing, then spinning.',
    },
    {
      t: `The ${t('pump', 'pump')} drains through the ${t('filter', 'filter')}.`,
      sc: 'A packed filter stops the drain.',
      cool: ['pump', 'filter'], flows: ['fOut', 'fDrain'], view: 'inside',
      s: 'Then a fast spin.',
    },
  ],
  steam: [
    {
      t: `Water left in the drum: the ${t('filter', 'drain filter')} first.`,
      glow: ['filter'], view: 'front',
      s: 'Most often it is the filter.',
    },
    {
      t: `Then the ${t('pump', 'drain pump')}.`,
      glow: ['pump'], view: 'inside',
      s: 'Hums but nothing moves.',
    },
    {
      t: `Won't spin: load balance, then the ${t('motor', 'motor')}.`,
      glow: ['motor', 'suspension'], view: 'inside',
      s: 'A single towel won\'t spin.',
    },
    {
      t: `Won't start: the ${t('lock', 'door lock')}, then the ${t('board', 'board')}.`,
      glow: ['lock', 'board'], view: 'inside',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Lock, fill, dose, heat, wash, drain, spin. Tap any part, or see how we check a washer that won\'t drain.',
    brewsc: 'That is a washer after years of washing. Turn the mode off to compare.',
    steam: 'Filter, pump, motor and balance, then lock and board. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Miele is doing. Red is what we check first, blue is next.',
    items: {
      drain: {
        t: 'Won\'t drain',
        s: ['filter', 'pump'],
        u: 'A clogged filter or a failed pump.',
        c: 'Towels down, then open the filter flap.',
      },
      spin: {
        t: 'Won\'t spin',
        s: ['motor', 'pump', 'suspension'],
        u: 'An unbalanced load, a slow drain, or the motor.',
        c: 'Add towels to a single heavy item.',
      },
      start: {
        t: 'Won\'t start',
        s: ['lock', 'board'],
        u: 'The door not locking.',
        c: 'Close the door firmly; check the breaker.',
      },
      cold: {
        t: 'Washes cold',
        s: ['heater'],
        u: 'The heating element.',
        c: 'Is the program set to cold?',
      },
      dose: {
        t: 'TwinDos not dosing',
        s: ['twindos'],
        u: 'A thickened or empty cartridge.',
        c: 'Reseat the cartridges and check the fill level.',
      },
      noise: {
        t: 'Loud on spin, or leaks',
        s: ['tub', 'suspension', 'gasket'],
        u: 'Bearings, dampers, or a torn gasket.',
        c: 'Check the gasket fold for socks and tears.',
      },
    },
  },
};
