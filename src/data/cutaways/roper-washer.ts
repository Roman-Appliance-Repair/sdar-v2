// Roper top-load washer, classic direct-drive layout (RTW4300/4340/4440 era: motor on the side, drain
// pump bolted to the motor, a rubber motor coupling into the gearcase, agitator dogs in the top of the
// agitator). Newer Roper top-loaders use the belt-drive layout shown in the Amana guide; the page says
// so. Two generated pictures: the top with the lid open (served x 30–994, y 80–920) and the machine with
// the cabinet off (1200 grid, served x 140–1060, y 30–800). Prices: Whirlpool-platform top-load ranges
// from brands/amana-laundry-repair, brands/whirlpool-washer-repair and brands/maytag pages (higher
// range where they differ, owner ruling 2026-12-23). $89 diagnostic.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const roperWasher: CutawayData = {
  slug: 'roper-washer',
  scope: 'rpw',
  imgPrefix: 'roper-washer',
  figLabel: 'FIG. 01 · Roper direct-drive top-load washer: the top with the lid open, and the machine with the cabinet off',
  views: [
    {
      key: 'top', label: 'Lid open',
      alt: 'A white top-load washer with the lid open: a perforated wash basket, a tall center agitator with a cap on top, the lid switch actuator at the right front of the opening, and the back console with a mechanical timer dial and water level and temperature knobs.',
      baseImage: '/images/guides/roper-washer/cutaway-top',
      baseSize: [1446, 1260],
      viewBox: [30, 80, 964, 840],
      hidden: [
        { id: 'pFill', d: 'M720,380 C700,480 640,560 600,640' },
      ],
      flows: [
        { id: 'fFill', cls: 'cold', href: 'pFill' },
      ],
      shapes: [
        '<polygon data-part="lid" points="45,160 480,92 555,480 170,645 45,170"/>',
        '<polygon data-part="console" points="530,270 990,380 990,560 560,460"/>',
        '<polygon data-part="timer" points="666,352 748,352 748,432 666,432"/>',
        '<polygon data-part="knobs" points="778,398 900,398 900,474 778,474"/>',
        '<polygon data-part="basket" points="310,600 730,600 730,815 310,815"/>',
        '<polygon data-part="agitator" points="455,660 580,660 580,815 455,815"/>',
        '<polygon data-part="dogs" points="466,608 568,608 568,660 466,660"/>',
        '<polygon data-part="lidswitch" points="764,588 872,588 872,676 764,676"/>',
      ].join('\n'),
      anchor: {
        lid: [300, 380], console: [760, 420], timer: [707, 392], knobs: [839, 436], basket: [370, 720], agitator: [517, 740],
        dogs: [517, 634], lidswitch: [818, 632],
      },
    },
    {
      key: 'drive', label: 'Cabinet off',
      alt: 'A direct-drive top-load washer with the cabinet removed, standing in a garage: the white outer tub hanging on springs, braided fill hoses into the inlet valve at the top, a clear pressure tube running up the side of the tub, a black motor on the left with a white drain pump bolted to its front and black hoses, a black rubber motor coupling between the motor shaft and the gearcase, and the metal gearcase under the tub.',
      baseImage: '/images/guides/roper-washer/cutaway-drive',
      baseSize: [1380, 1155],
      viewBox: [140, 30, 920, 770],
      hidden: [
        { id: 'pDrain', d: 'M300,700 C240,650 200,560 230,460 C260,400 330,370 420,360' },
        { id: 'pSpin', d: 'M480,592 C540,592 600,592 680,592' },
      ],
      flows: [
        { id: 'fDrain', cls: 'vent', href: 'pDrain' },
        { id: 'fSpin', cls: 'hot', href: 'pSpin' },
      ],
      shapes: [
        '<polygon data-part="tub" points="470,110 900,110 900,500 470,500"/>',
        '<polygon data-part="valve" points="672,40 800,40 800,122 672,122"/>',
        '<polygon data-part="ptube" points="790,90 848,90 848,560 790,560"/>',
        '<polygon data-part="springs" points="448,110 492,110 492,340 448,340"/>',
        '<polygon data-part="motor" points="230,456 515,456 515,600 410,600 410,720 230,720"/>',
        '<polygon data-part="pump" points="214,600 410,600 410,772 214,772"/>',
        '<polygon data-part="coupling" points="515,545 620,545 620,642 515,642"/>',
        '<polygon data-part="gearcase" points="620,508 790,508 790,662 620,662"/>',
      ].join('\n'),
      anchor: {
        tub: [685, 300], valve: [736, 81], ptube: [819, 330], springs: [470, 225], motor: [360, 520], pump: [312, 686],
        coupling: [567, 593], gearcase: [705, 585],
      },
    },
  ],
  controls: { start: 'Run a load', steam: 'Won\'t spin or drain', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Water in' },
    { cls: 'h', text: 'Drive' },
    { cls: 'v', text: 'Drain' },
  ],
  idle: 'Tap any part on either picture, or run a load and follow the water in, the motor turning the gearcase and the water out.',
  lead: 'Two walk-throughs: how a direct-drive Roper fills, agitates, drains and spins, and the order our techs check one that won\'t spin or drain.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see three parts after years of loads.',
  },
  scale: {
    part: 'coupling',
    on: 'Years-later mode: tap the motor coupling, the drain pump or the agitator dogs to see new next to worn.',
    off: 'Back to a healthy washer.',
  },
  negParts: ['coupling', 'pump', 'dogs'],
  negLbl: { a: 'New', b: 'Years later' },
  negCap: {
    coupling: 'A chewed coupling with a snapped fork. The motor hums or runs, the drum doesn\'t move.',
    pump: 'A sock in the pump. Water stays in the tub and the spin never starts.',
    dogs: 'Worn agitator dogs. The bottom of the agitator turns, the top just wiggles.',
  },
  parts: {
    lid: {
      c: 'Body · you can check',
      n: 'Lid',
      b: 'Closes the tub and presses the lid switch.',
      w: 'A bent lid or broken hinge can miss the switch: no spin.',
    },
    console: {
      c: 'Controls · technician',
      n: 'Console',
      b: 'Holds the timer, the selector switches and the wiring.',
      w: 'Water or mice inside can short it.',
    },
    timer: {
      c: 'Controls · technician',
      n: 'Mechanical timer',
      b: 'Steps the machine through fill, wash, drain and spin.',
      w: 'Burnt contacts: stops mid-cycle or skips a step. Timer swap $180 to $280.',
    },
    knobs: {
      c: 'Controls · you can check',
      n: 'Water level and temperature',
      b: 'Set how full and how warm.',
      w: 'Check they are where you think before calling.',
    },
    basket: {
      c: 'Wash · you can check',
      n: 'Wash basket',
      b: 'Holds the clothes and spins them dry.',
      w: 'A load all on one side bangs and shuts the spin down.',
    },
    agitator: {
      c: 'Wash · you can check',
      n: 'Center agitator',
      b: 'Turns back and forth to move the clothes.',
      w: 'If the bottom moves and the top doesn\'t, see the dogs.',
    },
    dogs: {
      c: 'Wash · technician',
      n: 'Agitator dogs',
      b: 'Little ratchet cams that drive the top of the agitator one way.',
      w: 'Worn smooth: the top only wiggles and clothes don\'t turn over. A small part, usually done in one visit.',
    },
    lidswitch: {
      c: 'Safety · technician',
      n: 'Lid switch',
      b: 'Tells the washer the lid is closed.',
      w: 'The most common no-spin cause. $145 to $245.',
    },
    tub: {
      c: 'Wash · technician',
      n: 'Outer tub',
      b: 'Holds the water around the basket.',
      w: 'A leak under the center usually means the tub seal. Transmission seal work $385 to $580.',
    },
    valve: {
      c: 'Water · technician',
      n: 'Water inlet valve',
      b: 'Lets hot and cold water in.',
      w: 'Slow fill, no fill or water that won\'t stop. $185 to $285.',
    },
    ptube: {
      c: 'Water · technician',
      n: 'Pressure tube',
      b: 'Tells the water level switch how full the tub is.',
      w: 'A clogged or split tube: overfill or endless fill. Pressure switch $185 to $285.',
    },
    springs: {
      c: 'Suspension · technician',
      n: 'Suspension springs',
      b: 'Hold the tub and soak up the shaking.',
      w: 'Stretched or broken: banging on spin.',
    },
    motor: {
      c: 'Drive · technician',
      n: 'Drive motor',
      b: 'Reverses direction: one way agitates, the other spins and pumps.',
      w: 'Hums and won\'t start, or trips the breaker. Tested after the coupling.',
    },
    pump: {
      c: 'Drain · you can check',
      n: 'Drain pump',
      b: 'Bolted to the front of the motor; pumps water out on spin.',
      w: 'Socks and coins jam it. Replacement $245 to $385.',
    },
    coupling: {
      c: 'Drive · technician',
      n: 'Motor coupling',
      b: 'Connects the motor to the gearcase. Made to break first to protect them.',
      w: 'The classic Roper failure: motor runs, drum doesn\'t. $185 to $285.',
    },
    gearcase: {
      c: 'Drive · technician',
      n: 'Gearcase and clutch',
      b: 'Turns the agitator on wash and the basket on spin.',
      w: 'A worn clutch spins slow and leaves clothes wet. Clutch $440 to $680.',
    },
  },
  brew: [
    {
      t: `The ${t('timer', 'timer')} opens the ${t('valve', 'inlet valve')}; the ${t('ptube', 'pressure tube')} says when it\'s full.`,
      cool: ['timer', 'knobs'], flows: ['fFill'], view: 'top',
      s: 'Fill to the level you picked.',
    },
    {
      t: `The ${t('motor', 'motor')} turns the ${t('coupling', 'coupling')} and the ${t('gearcase', 'gearcase')}; the ${t('agitator', 'agitator')} works.`,
      sc: 'A broken coupling: the motor runs, nothing moves.',
      glow: ['motor', 'coupling', 'gearcase'], flows: ['fSpin'], view: 'drive',
      s: 'The dogs turn the top of the agitator.',
    },
    {
      t: `The motor reverses: the ${t('pump', 'pump')} pushes the water out.`,
      sc: 'A sock in the pump: water stays in.',
      glow: ['pump'], flows: ['fDrain'], view: 'drive',
      s: 'Draining starts as the spin starts.',
    },
    {
      t: `With the ${t('lidswitch', 'lid switch')} closed, the ${t('basket', 'basket')} spins up.`,
      cool: ['lidswitch', 'basket', 'lid'], view: 'top',
      s: 'Clothes come out damp, not dripping.',
    },
  ],
  steam: [
    {
      t: `First the ${t('lidswitch', 'lid switch')} and the load in the ${t('basket', 'basket')}.`,
      glow: ['lidswitch', 'basket'], view: 'top',
      s: 'The most common no-spin call.',
    },
    {
      t: `Then the ${t('pump', 'drain pump')}: is something jammed in it?`,
      glow: ['pump'], view: 'drive',
      s: 'Water left in the tub points here.',
    },
    {
      t: `Then the ${t('coupling', 'coupling')} and the ${t('motor', 'motor')}.`,
      glow: ['coupling', 'motor'], view: 'drive',
      s: 'Motor runs, drum still: coupling.',
    },
    {
      t: `Last the ${t('gearcase', 'gearcase and clutch')} and the ${t('timer', 'timer')}.`,
      glow: ['gearcase', 'timer'], view: 'drive',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Washed, drained, spun. Tap any part, or see how we check one that won\'t spin or drain.',
    brewsc: 'That is a direct-drive washer after years of loads. Turn the mode off to compare.',
    steam: 'Lid switch, pump, coupling, then the gearcase and timer. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Roper is doing. Red is what we check first, blue is next.',
    items: {
      nospin: {
        t: 'Won\'t spin',
        s: ['lidswitch', 'coupling', 'pump', 'gearcase'],
        u: 'The lid switch, a broken coupling, or water that never drained.',
        c: 'Spread the load out and close the lid firmly.',
      },
      nodrain: {
        t: 'Won\'t drain',
        s: ['pump', 'coupling'],
        u: 'Something in the pump, or the motor isn\'t turning it.',
        c: 'Check the drain hose isn\'t kinked or pushed too far into the standpipe.',
      },
      hum: {
        t: 'Hums, does nothing',
        s: ['motor', 'pump'],
        u: 'A jammed pump stalling the motor, or the motor itself.',
        c: 'Turn it off; a humming motor overheats.',
      },
      agitate: {
        t: 'Agitator top won\'t turn',
        s: ['dogs', 'agitator'],
        u: 'Worn agitator dogs.',
        c: 'Turn the top of the agitator by hand: it should catch one way.',
      },
      leak: {
        t: 'Leaks underneath',
        s: ['pump', 'tub', 'valve'],
        u: 'A cracked pump, a hose or the tub seal.',
        c: 'Note whether it leaks on fill, wash or spin.',
      },
      wet: {
        t: 'Clothes come out soaked',
        s: ['gearcase', 'pump', 'lidswitch'],
        u: 'A worn clutch spinning slow, or a slow drain.',
        c: 'Try a smaller load first.',
      },
    },
  },
};
