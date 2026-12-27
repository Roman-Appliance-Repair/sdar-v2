// Bosch 300/500 Series 24-inch compact front-load washer (belt drive, brushed motor). Two generated pictures:
// the washer in a laundry nook with the door and pump-filter flap open (served x 45–915, y 110–1000) and on
// the bench with the rear panel off (1200 grid, served x 210–995, y 10–840). Codes and prices from
// /brands/bosch-washer-repair/; $89 diagnostic.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const boschWasher: CutawayData = {
  slug: 'bosch-washer',
  scope: 'bwa',
  imgPrefix: 'bosch-washer',
  figLabel: 'FIG. 01 · Bosch 24-inch compact washer: door and filter flap open, and the back with the rear panel off',
  views: [
    {
      key: 'front', label: 'Door open',
      alt: 'A white 24-inch compact front-load washer under a shelf: the round door open showing the stainless drum and grey door gasket, the door lock latch on the right of the opening, the detergent drawer pulled out at top left, the program dial and display, and the small flap at the bottom right open on the drain pump filter cap and emergency drain hose.',
      baseImage: '/images/guides/bosch-washer/cutaway-front',
      baseSize: [1305, 1335],
      viewBox: [45, 110, 870, 890],
      hidden: [
        { id: 'pFill', d: 'M350,200 C420,260 480,330 540,420' },
      ],
      flows: [
        { id: 'fFill', cls: 'cold', href: 'pFill' },
      ],
      shapes: [
        '<polygon data-part="door" points="55,285 372,285 372,785 55,785"/>',
        '<polygon data-part="drum" points="410,330 715,330 715,650 410,650"/>',
        '<polygon data-part="gasket" points="378,318 410,318 410,665 378,665"/>',
        '<polygon data-part="gasket" points="715,318 748,318 748,665 715,665"/>',
        '<polygon data-part="lock" points="745,462 778,462 778,520 745,520"/>',
        '<polygon data-part="drawer" points="232,120 472,120 472,248 232,248"/>',
        '<polygon data-part="controls" points="480,128 856,128 856,216 480,216"/>',
        '<polygon data-part="filter" points="648,772 818,772 818,932 648,932"/>',
      ].join('\n'),
      anchor: {
        door: [210, 535], drum: [560, 490], gasket: [394, 490], lock: [761, 491], drawer: [352, 184], controls: [668, 172], filter: [733, 852],
      },
    },
    {
      key: 'back', label: 'Rear panel off',
      alt: 'A compact front-load washer on a workbench with the rear panel off: a suspension spring at the top, a water inlet valve with two solenoids in the top right corner, a small pressure switch beside it, the large drum pulley with a ribbed belt down to the motor at the bottom, a shock absorber under the tub, a heating element with terminals at the lower right of the tub, the drain pump with hoses at the bottom right, and a control board on the left side.',
      baseImage: '/images/guides/bosch-washer/cutaway-back',
      baseSize: [1178, 1245],
      viewBox: [210, 10, 785, 830],
      hidden: [
        { id: 'pDrain', d: 'M740,560 C760,620 790,680 820,740' },
        { id: 'pIn', d: 'M870,150 C800,140 760,130 720,110' },
      ],
      flows: [
        { id: 'fDrain', cls: 'vent', href: 'pDrain' },
        { id: 'fIn', cls: 'cold', href: 'pIn' },
      ],
      shapes: [
        '<polygon data-part="pulley" points="478,232 735,232 735,490 478,490"/>',
        '<polygon data-part="belt" points="495,490 700,490 640,700 570,700"/>',
        '<polygon data-part="spring" points="578,52 632,52 632,212 578,212"/>',
        '<polygon data-part="valve" points="815,52 928,52 928,172 815,172"/>',
        '<polygon data-part="pressure" points="722,148 802,148 802,202 722,202"/>',
        '<polygon data-part="shock" points="402,408 478,408 478,602 402,602"/>',
        '<polygon data-part="heater" points="722,302 822,302 822,530 722,530"/>',
        '<polygon data-part="board" points="260,292 338,292 338,568 260,568"/>',
        '<polygon data-part="motor" points="508,612 668,612 668,782 508,782"/>',
        '<polygon data-part="pump" points="752,688 898,688 898,812 752,812"/>',
      ].join('\n'),
      anchor: {
        pulley: [606, 330], belt: [600, 560], spring: [605, 130], valve: [871, 112], pressure: [762, 175], shock: [440, 505],
        heater: [772, 415], board: [299, 430], motor: [588, 697], pump: [825, 750],
      },
    },
  ],
  controls: { start: 'Run a wash', steam: 'Won\'t drain', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Fresh water' },
    { cls: 'v', text: 'Drain water' },
  ],
  idle: 'Tap any part on either picture, or run a wash and follow the water from the valve to the drum and out through the pump.',
  lead: 'Two walk-throughs: how a Bosch compact washer runs a cycle, and the order our techs check one that won\'t drain or shows a code.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see two parts after years of washing.',
  },
  scale: {
    part: 'filter',
    on: 'Years-later mode: tap the drain pump filter or the shock absorber to see good next to years of washing.',
    off: 'Back to a well-kept washer.',
  },
  negParts: ['filter', 'shock'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    filter: 'A pump filter packed with lint, a hair tie and coins. E18, water left in the drum.',
    shock: 'A worn shock absorber with a cracked mount. Violent shaking on spin.',
  },
  parts: {
    door: {
      c: 'Door · you can check',
      n: 'Door and hinge',
      b: 'Glass door on a hinge; closes onto the gasket.',
      w: 'Sagging hinge: $125 to $185.',
    },
    drum: {
      c: 'Drum · you can check',
      n: 'Drum',
      b: 'Turns on bearings at the back of the tub.',
      w: 'Roaring on spin: bearings, $485 to $685.',
    },
    gasket: {
      c: 'Door · you can check',
      n: 'Door gasket',
      b: 'The rubber bellows sealing door to tub.',
      w: 'Torn or moldy: $245 to $385.',
    },
    lock: {
      c: 'Door · technician',
      n: 'Door lock',
      b: 'Locks the door before water goes in.',
      w: 'E16 or E34. $195 to $285.',
    },
    drawer: {
      c: 'Water · you can check',
      n: 'Detergent drawer',
      b: 'Water flushes detergent from here into the tub.',
      w: 'Clogged with detergent: rinse it out.',
    },
    controls: {
      c: 'Controls · you can check',
      n: 'Dial and display',
      b: 'Programs and E or F codes.',
      w: 'Write down the code before you call.',
    },
    filter: {
      c: 'Drain · you can check',
      n: 'Drain pump filter',
      b: 'Catches coins, hair and lint before the pump.',
      w: 'Clean it with a towel and tray ready.',
    },
    pulley: {
      c: 'Drive · technician',
      n: 'Drum pulley',
      b: 'The belt turns the drum through this.',
      w: 'Wobbles if the bearings are going.',
    },
    belt: {
      c: 'Drive · technician',
      n: 'Drive belt',
      b: 'Links the motor to the drum.',
      w: 'Off or worn: drum won\'t turn.',
    },
    spring: {
      c: 'Suspension · technician',
      n: 'Suspension spring',
      b: 'Hangs the tub from the top.',
      w: 'Stretched or broken: $245 to $345.',
    },
    valve: {
      c: 'Water · technician',
      n: 'Water inlet valve',
      b: 'Lets hot and cold water in.',
      w: 'Won\'t fill or drips: $165 to $245.',
    },
    pressure: {
      c: 'Water · technician',
      n: 'Pressure switch',
      b: 'Tells the board the water level.',
      w: 'Over- or underfills: $125 to $185.',
    },
    shock: {
      c: 'Suspension · technician',
      n: 'Shock absorbers',
      b: 'Damp the tub on spin.',
      w: 'Worn set: shaking. $385 to $540.',
    },
    heater: {
      c: 'Heat · technician',
      n: 'Heating element',
      b: 'Heats the water in the tub.',
      w: 'Scale kills it: $185 to $265.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Control board',
      b: 'Runs the motor, valve, pump and lock.',
      w: 'Checked last. $385 to $580.',
    },
    motor: {
      c: 'Drive · technician',
      n: 'Motor',
      b: 'Brushless EcoSilence motor; turns the drum through the belt.',
      w: 'E80 is a drive circuit fault: the motor, its wiring or the board.',
    },
    pump: {
      c: 'Drain · technician',
      n: 'Drain pump',
      b: 'Pumps the water out.',
      w: 'Hums, won\'t drain: $165 to $245.',
    },
  },
  brew: [
    {
      t: `The ${t('lock', 'door lock')} closes, then the ${t('valve', 'inlet valve')} opens.`,
      glow: ['lock'], cool: ['valve'], flows: ['fIn'], view: 'back',
      s: 'E16 or E34 if the lock doesn\'t catch.',
    },
    {
      t: `Water flushes the ${t('drawer', 'drawer')} into the ${t('drum', 'drum')}; the ${t('pressure', 'pressure switch')} watches the level.`,
      cool: ['drawer', 'drum'], flows: ['fFill'], view: 'front',
      s: 'The heater warms it if the program asks.',
    },
    {
      t: `The ${t('motor', 'motor')} turns the drum through the ${t('belt', 'belt')} and ${t('pulley', 'pulley')}.`,
      sc: 'A slipping belt: a slow or weak spin.',
      glow: ['motor'], cool: ['belt', 'pulley'], view: 'back',
      s: 'The springs and shocks hold the tub steady.',
    },
    {
      t: `The ${t('pump', 'drain pump')} empties the tub through the ${t('filter', 'filter')}.`,
      sc: 'A packed filter: E18.',
      glow: ['pump'], cool: ['filter'], flows: ['fDrain'], view: 'back',
      s: 'Then the spin.',
    },
  ],
  steam: [
    {
      t: `Clean the ${t('filter', 'drain pump filter')} first.`,
      glow: ['filter'], view: 'front',
      s: 'Towel and a shallow tray: water comes out.',
    },
    {
      t: `Check the drain hose is no higher than 39 inches.`,
      view: 'front',
      s: 'Too high gives E18 by design.',
    },
    {
      t: `Filter clean, still E18: the drain hose run and the ${t('pump', 'pump')}.`,
      glow: ['pump', 'lock'], view: 'back',
      s: 'Bosch ties E18 to the pump and the hose.',
    },
    {
      t: `Then the ${t('board', 'board')}.`,
      glow: ['board'], view: 'back',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Lock, valve, drum, motor, pump. Tap any part, or see how we check a washer that won\'t drain.',
    brewsc: 'That is a washer after years of loads. Turn the mode off to compare.',
    steam: 'Filter, hose height, pump and lock, then the board. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Bosch washer is doing. Red is what we check first, blue is next.',
    items: {
      drain: {
        t: 'Won\'t drain, E18',
        s: ['filter', 'pump'],
        u: 'A packed filter, the hose too high, or the pump.',
        c: 'Clean the filter; check the hose height.',
      },
      lock: {
        t: 'E16 or E34, door won\'t lock',
        s: ['lock', 'board'],
        u: 'The door lock assembly.',
        c: 'Unplug for five minutes, then try again.',
      },
      leak: {
        t: 'E23, water underneath',
        s: ['pump', 'gasket', 'valve'],
        u: 'Water in the base pan: pump seal, gasket or valve.',
        c: 'Look for a torn gasket and a loose filter cap.',
      },
      shake: {
        t: 'Shakes hard on spin',
        s: ['shock', 'spring'],
        u: 'An unbalanced load, or worn shocks.',
        c: 'Redistribute the load and try again.',
      },
      spin: {
        t: 'E80 or weak spin',
        s: ['motor', 'belt'],
        u: 'The belt, or the motor and its drive circuit.',
        c: 'Note the code and whether it drains.',
      },
      fill: {
        t: 'Won\'t fill',
        s: ['valve', 'pressure'],
        u: 'The inlet valve or its mesh screens.',
        c: 'Check both taps are on and the hoses not kinked.',
      },
    },
  },
};
