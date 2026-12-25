// Hotpoint top-load washer (GE Appliances' value line, mechanical knobs, belt drive). Two generated
// pictures: looking into the tub with the lid open (served x 120–1000, y 0–960) and the inside with
// the cabinet off (1200 grid, served x 150–1050, y 30–880). Prices from the GE washer diagram and our
// other washer diagrams (owner ruling 2026-12-23: the higher existing ranges). Logos left as
// generated (photo-pipeline §6).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const hotpointWasher: CutawayData = {
  slug: 'hotpoint-washer',
  scope: 'hpw',
  imgPrefix: 'hotpoint-washer',
  figLabel: 'FIG. 01 · Hotpoint top-load washer with the lid open, and the inside with the cabinet off',
  views: [
    {
      key: 'top', label: 'Lid open',
      alt: 'Looking down into a white top-load washer with the lid open: a tall agitator with a blue fabric softener cap in the middle of a perforated wash basket, a bleach cup at the front of the opening, the lid switch catch at the back right, and three mechanical knobs for cycle, water level and temperature on the panel above.',
      baseImage: '/images/guides/hotpoint-washer/cutaway-top',
      baseSize: [1320, 1440],
      viewBox: [120, 0, 880, 960],
      hidden: [
        { id: 'pFill', d: 'M560,250 C600,330 620,400 600,500' },
      ],
      flows: [
        { id: 'fFill', cls: 'cold', href: 'pFill' },
      ],
      shapes: [
        '<polygon data-part="basket" points="200,560 300,420 500,370 700,400 800,520 780,640 650,740 400,760 240,680"/>',
        '<polygon data-part="agitator" points="418,480 590,480 590,750 418,750"/>',
        '<polygon data-part="softener" points="456,382 552,382 552,476 456,476"/>',
        '<polygon data-part="bleach" points="484,758 684,758 684,900 484,900"/>',
        '<polygon data-part="timer" points="398,20 510,20 510,150 398,150"/>',
        '<polygon data-part="level" points="520,90 610,90 610,180 520,180"/>',
        '<polygon data-part="temp" points="628,140 712,140 712,224 628,224"/>',
        '<polygon data-part="lidswitch" points="764,362 858,362 858,448 764,448"/>',
      ].join('\n'),
      anchor: {
        basket: [320, 600], agitator: [504, 615], softener: [504, 429], bleach: [584, 829], timer: [454, 85],
        level: [565, 135], temp: [670, 182], lidswitch: [811, 405],
      },
    },
    {
      key: 'inside', label: 'Cabinet off',
      alt: 'A white top-load washer with the cabinet removed: two water inlet valves with hoses at the top back, the large outer tub hanging on suspension rods with springs at the corners, a drive motor with a belt to the transmission under the tub, a black drain pump with hoses at the bottom, and a clear pressure tube running up the right side.',
      baseImage: '/images/guides/hotpoint-washer/cutaway-inside',
      baseSize: [1350, 1275],
      viewBox: [150, 30, 900, 850],
      hidden: [
        { id: 'pIn', d: 'M780,250 C760,300 720,330 650,340' },
        { id: 'pDrain', d: 'M600,580 C620,660 640,720 650,780' },
      ],
      flows: [
        { id: 'fIn', cls: 'cold', href: 'pIn' },
        { id: 'fDrain', cls: 'vent', href: 'pDrain' },
      ],
      shapes: [
        '<polygon data-part="valve" points="708,108 912,108 912,250 708,250"/>',
        '<polygon data-part="tub" points="346,262 832,262 812,520 700,580 450,580 360,520"/>',
        '<polygon data-part="suspension" points="268,272 300,272 386,560 380,820 350,820 330,580"/>',
        '<polygon data-part="suspension" points="868,272 900,272 860,580 820,820 790,820 790,560"/>',
        '<polygon data-part="motor" points="368,598 498,598 498,722 368,722"/>',
        '<polygon data-part="belt" points="418,668 560,640 600,676 440,708"/>',
        '<polygon data-part="trans" points="532,578 700,578 700,722 600,722 532,690"/>',
        '<polygon data-part="pump" points="590,720 706,720 706,846 590,846"/>',
        '<polygon data-part="pressure" points="908,96 950,96 944,740 870,750 908,700"/>',
      ].join('\n'),
      anchor: {
        valve: [810, 179], tub: [590, 420], suspension: [334, 560], motor: [433, 660], belt: [500, 676],
        trans: [616, 640], pump: [648, 783], pressure: [930, 420],
      },
    },
  ],
  controls: { start: 'Run a load', steam: 'Won\'t drain', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Water in' },
    { cls: 'v', text: 'Drain' },
  ],
  idle: 'Tap any part on either picture, or run a load and follow the water from the valve into the tub and out through the pump.',
  lead: 'Two walk-throughs: how a Hotpoint top-loader washes, and the order our techs check one that won\'t drain.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see three parts after years without care.',
  },
  scale: {
    part: 'pump',
    on: 'Years-later mode: tap the drain pump, the suspension rods or the inlet valve to see good next to years without care.',
    off: 'Back to a well-kept washer.',
  },
  negParts: ['pump', 'suspension', 'valve'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    pump: 'A sock, coins and lint jammed in the pump. The tub stays full.',
    suspension: 'A worn, cracked dampening cup. The tub bangs on spin.',
    valve: 'Inlet screens clogged with rust and scale. It fills slowly or not at all.',
  },
  parts: {
    basket: {
      c: 'Tub · you can check',
      n: 'Wash basket',
      b: 'The perforated basket the clothes sit in. It spins to wring them out.',
      w: 'Small items slip over the rim and end up in the pump. Use a mesh bag for socks.',
    },
    agitator: {
      c: 'Wash · technician',
      n: 'Agitator',
      b: 'Swings back and forth to move the clothes.',
      w: 'Turns freely by hand or makes a grinding noise: worn agitator parts. Belt and agitator service $185 to $285.',
    },
    softener: {
      c: 'Dispenser · you can check',
      n: 'Fabric softener cap',
      b: 'Holds softener and releases it in the rinse.',
      w: 'Gummed up, it dumps softener early. Rinse it in warm water.',
    },
    bleach: {
      c: 'Dispenser · you can check',
      n: 'Bleach cup',
      b: 'Bleach goes here, never straight onto clothes.',
      w: 'Overfilled, it spills into the wash right away.',
    },
    timer: {
      c: 'Controls · technician',
      n: 'Cycle knob and timer',
      b: 'A mechanical timer steps through fill, wash, drain, spin.',
      w: 'Stops mid-cycle or won\'t advance: the timer. Quoted on the visit.',
    },
    level: {
      c: 'Controls · you can check',
      n: 'Water level knob',
      b: 'Sets how full the tub gets before washing.',
      w: 'Too low for a big load and clothes come out half-washed.',
    },
    temp: {
      c: 'Controls · you can check',
      n: 'Temperature knob',
      b: 'Picks hot, warm or cold through the two inlet valves.',
      w: 'Only cold water on every setting: the hot valve or its screen.',
    },
    lidswitch: {
      c: 'Safety · technician',
      n: 'Lid switch',
      b: 'Tells the washer the lid is shut.',
      w: 'Fills and washes but won\'t spin: the lid switch. Switch $145 to $245.',
    },
    valve: {
      c: 'Water · technician',
      n: 'Water inlet valve',
      b: 'Two valves, hot and cold, with a mesh screen in each hose port.',
      w: 'Slow fill or no fill: the screens or the valve, $240 to $380. One stuck open can overfill.',
    },
    tub: {
      c: 'Tub · technician',
      n: 'Outer tub',
      b: 'Holds the water around the wash basket.',
      w: 'Water under the washer: a hose, the pump or the tub seal.',
    },
    suspension: {
      c: 'Balance · technician',
      n: 'Suspension rods',
      b: 'Four spring-loaded rods hang the tub from the corners.',
      w: 'Banging and walking on spin, even with balanced loads. $440 to $640.',
    },
    motor: {
      c: 'Drive · technician',
      n: 'Drive motor',
      b: 'Turns the transmission through the belt.',
      w: 'Hums and won\'t turn, or smells hot. $385 to $580.',
    },
    belt: {
      c: 'Drive · technician',
      n: 'Drive belt',
      b: 'Connects the motor to the transmission.',
      w: 'Burning-rubber smell or slow spin: belt and agitator service $185 to $285.',
    },
    trans: {
      c: 'Drive · technician',
      n: 'Transmission',
      b: 'Turns the motor\'s spin into agitation and spin.',
      w: 'Agitates but won\'t spin, with the lid switch tested good: quoted on the visit. On an older washer we give you the repair-or-replace numbers.',
    },
    pump: {
      c: 'Drain · technician',
      n: 'Drain pump',
      b: 'Pumps the water out to the standpipe.',
      w: 'Tub stays full: a sock or a coin in the pump, or the pump itself. The most common no-drain repair: $380 to $540.',
    },
    pressure: {
      c: 'Water · technician',
      n: 'Pressure tube',
      b: 'Air pressure in this tube tells the controls how full the tub is.',
      w: 'Kinked or clogged, the washer overfills or never starts washing.',
    },
  },
  brew: [
    {
      t: `The ${t('timer', 'timer')} opens the ${t('valve', 'inlet valve')}, and the ${t('pressure', 'pressure tube')} tells it when the ${t('tub', 'tub')} is full.`,
      cool: ['valve', 'pressure', 'tub', 'level', 'temp'], flows: ['fIn'], view: 'inside',
      s: 'Hot, cold or warm comes from the temperature knob.',
    },
    {
      t: `The ${t('motor', 'motor')} turns the ${t('trans', 'transmission')} through the ${t('belt', 'belt')}, and the ${t('agitator', 'agitator')} moves the clothes.`,
      glow: ['motor', 'belt', 'trans', 'agitator', 'basket'], flows: ['fFill'], view: 'top',
      s: 'The softener cap releases in the rinse.',
    },
    {
      t: `The ${t('pump', 'pump')} drains the tub.`,
      sc: 'A sock in the pump: the tub stays full.',
      glow: ['pump'], flows: ['fDrain'], view: 'inside',
      s: 'Then it spins.',
      ssc: 'No drain means no spin.',
    },
    {
      t: `With the ${t('lidswitch', 'lid')} shut, the basket spins, hung on the ${t('suspension', 'suspension rods')}.`,
      sc: 'Worn rods: banging on spin.',
      glow: ['lidswitch', 'suspension', 'basket'], view: 'inside',
      s: 'The rods keep it steady.',
    },
  ],
  steam: [
    {
      t: `First the drain hose and the standpipe, then a load the ${t('timer', 'timer')} can finish.`,
      glow: ['timer'], view: 'top',
      s: 'A kinked hose looks like a dead pump.',
    },
    {
      t: `Then the ${t('pump', 'drain pump')}: a sock, a coin, a hair tie.`,
      glow: ['pump'], view: 'inside',
      s: 'The most common find.',
    },
    {
      t: `Then the ${t('lidswitch', 'lid switch')} and the ${t('belt', 'belt')}.`,
      glow: ['lidswitch', 'belt'], view: 'top',
      s: 'Some no-spin calls are really no-drain calls.',
    },
    {
      t: `Last the ${t('motor', 'motor')} and the ${t('trans', 'transmission')}.`,
      glow: ['motor', 'trans'], view: 'inside',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Load washed and spun. Tap any part, or see how we check one that won\'t drain.',
    brewsc: 'That is a washer after years without care. Turn the mode off to compare.',
    steam: 'Hose, pump, lid switch and belt, then the drive. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Hotpoint washer is doing. Red is what we check first, blue is next.',
    items: {
      drain: {
        t: 'Won\'t drain',
        s: ['pump', 'belt'],
        u: 'Something in the pump, a kinked hose, or the pump itself.',
        c: 'Check the drain hose for kinks.',
      },
      spin: {
        t: 'Won\'t spin',
        s: ['lidswitch', 'belt', 'trans'],
        u: 'The lid switch, the belt, or water not draining.',
        c: 'Press the lid down firmly and try spin only.',
      },
      fill: {
        t: 'Won\'t fill or fills slowly',
        s: ['valve', 'pressure'],
        u: 'Clogged inlet screens or a failed valve.',
        c: 'Open both taps fully; check the hoses for kinks.',
      },
      bang: {
        t: 'Bangs on spin',
        s: ['suspension', 'basket'],
        u: 'Worn suspension rods, or a load all on one side.',
        c: 'Spread the load out and try again.',
      },
      agitate: {
        t: 'Won\'t agitate',
        s: ['agitator', 'belt', 'motor'],
        u: 'Worn agitator parts, the belt, or the motor.',
        c: 'Twist the agitator by hand: if it turns freely, it\'s worn.',
      },
      leak: {
        t: 'Leaks',
        s: ['tub', 'pump', 'valve'],
        u: 'A hose, the pump, or the tub seal.',
        c: 'Note where the water shows up first.',
      },
    },
  },
};
