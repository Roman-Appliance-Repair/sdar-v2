// Commercial coin-op front-load washer (laundromat / on-premise class: Speed Queen, Dexter, Continental
// Girbau, Electrolux Professional, Wascomat). Two generated pictures: the washer on the floor with the door
// open (served x 210–950, y 80–960) and the back with the rear panel off (1200 grid, served x 300–1010,
// y 60–880). Prices from commercial washer-repair, not-spinning and leaking-water (higher range where they
// differ); $120 commercial diagnostic.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const commercialWasher: CutawayData = {
  slug: 'commercial-washer',
  scope: 'cwa',
  imgPrefix: 'commercial-washer',
  figLabel: 'FIG. 01 · Commercial coin-op front-load washer: on the floor with the door open, and the back with the panel off',
  views: [
    {
      key: 'front', label: 'Door open',
      alt: 'A stainless commercial coin-operated front-load washer in a laundromat: the round door open showing the perforated stainless drum in a grey door gasket, the door lock beside the opening, the detergent dispenser drawer at the top left, a card reader with a small display and a coin slot at the top right, a service lock below them, and a handle across the lower panel.',
      baseImage: '/images/guides/commercial-washer/cutaway-front',
      baseSize: [1110, 1320],
      viewBox: [210, 80, 740, 880],
      hidden: [
        { id: 'pFill', d: 'M320,200 C380,260 430,320 470,380' },
      ],
      flows: [
        { id: 'fFill', cls: 'cold', href: 'pFill' },
      ],
      shapes: [
        '<polygon data-part="door" points="660,285 940,285 940,695 660,695"/>',
        '<path data-part="gasket" fill-rule="evenodd" d="M340,318 H662 V640 H340 Z M372,345 V612 H635 V345 Z"/>',
        '<polygon data-part="drum" points="372,345 635,345 635,612 372,612"/>',
        '<polygon data-part="dispenser" points="220,120 425,120 425,232 220,232"/>',
        '<polygon data-part="payment" points="598,122 768,122 768,232 598,232"/>',
        '<polygon data-part="lock" points="308,460 338,460 338,495 308,495"/>',
      ].join('\n'),
      anchor: {
        door: [800, 490], gasket: [356, 560], drum: [503, 478], dispenser: [322, 176], payment: [683, 177], lock: [323, 478],
      },
    },
    {
      key: 'back', label: 'Panel off',
      alt: 'The back of a commercial front-load washer with the rear panel off: the control board at the top left, hot and cold water inlet valves with braided hoses at the top right, a variable-frequency inverter drive box on the left, the large three-spoke drum pulley with the bearing housing at its center, a drive belt down to the motor at the bottom, and the drain pump with its hose at the lower left.',
      baseImage: '/images/guides/commercial-washer/cutaway-back',
      baseSize: [1065, 1230],
      viewBox: [300, 60, 710, 820],
      hidden: [
        { id: 'pWater', d: 'M860,230 C820,280 760,300 700,320' },
        { id: 'pDrive', d: 'M660,770 C680,700 720,640 760,600' },
        { id: 'pDrain', d: 'M500,620 C490,680 490,720 495,760' },
      ],
      flows: [
        { id: 'fWater', cls: 'cold', href: 'pWater' },
        { id: 'fDrive', cls: 'hot', href: 'pDrive' },
        { id: 'fDrain', cls: 'vent', href: 'pDrain' },
      ],
      shapes: [
        '<polygon data-part="pulley" points="490,315 825,315 825,640 490,640"/>',
        '<polygon data-part="belt" points="540,580 580,580 640,770 700,770 760,580 800,580 720,800 610,800"/>',
        '<polygon data-part="bearing" points="615,405 700,405 700,520 615,520"/>',
        '<polygon data-part="board" points="400,100 545,100 545,195 400,195"/>',
        '<polygon data-part="valves" points="815,115 940,115 940,245 815,245"/>',
        '<polygon data-part="inverter" points="345,365 458,365 458,530 345,530"/>',
        '<polygon data-part="motor" points="595,700 720,700 720,815 595,815"/>',
        '<polygon data-part="pump" points="445,725 552,725 552,840 445,840"/>',
      ].join('\n'),
      anchor: {
        pulley: [560, 360], belt: [660, 785], bearing: [657, 462], board: [472, 148], valves: [877, 180], inverter: [401, 448], motor: [657, 757], pump: [498, 782],
      },
    },
  ],
  controls: { start: 'Run a cycle', steam: 'Won\'t spin or drain', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Water in' },
    { cls: 'h', text: 'Drive' },
    { cls: 'v', text: 'Drain' },
  ],
  idle: 'Tap any part on either picture, or run a cycle and follow the water and the drive from coin to spin.',
  lead: 'Two walk-throughs: what a coin-op front-loader does between a swipe and a spin, and the order our techs check one that won\'t spin or drain.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether staff can check it or it needs a technician. Turn on the years-later mode to see two parts after years of cycles.',
  },
  scale: {
    part: 'belt',
    on: 'Years-later mode: tap the drive belt or the door gasket to see good next to years of cycles.',
    off: 'Back to a well-kept machine.',
  },
  negParts: ['belt', 'gasket'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    belt: 'A glazed, cracked belt missing ribs. Slips on spin, then breaks.',
    gasket: 'Mold and a tear in the fold. Leaks onto the floor mid-cycle.',
  },
  parts: {
    door: {
      c: 'Body · staff can check',
      n: 'Door',
      b: 'Heavy glass door; seals against the gasket.',
      w: 'Sagging hinges: leaks and lock faults.',
    },
    gasket: {
      c: 'Body · technician',
      n: 'Door gasket',
      b: 'Seals the door to the tub.',
      w: 'Torn or moldy: water on the floor. $485 to $685.',
    },
    drum: {
      c: 'Wash · staff can check',
      n: 'Drum',
      b: 'Perforated stainless drum that turns inside the tub.',
      w: 'Coins and underwire jam between drum and tub.',
    },
    dispenser: {
      c: 'Wash · staff can check',
      n: 'Detergent dispenser',
      b: 'Water flushes the soap in at the right moment.',
      w: 'Caked soap: overflow and suds out the front.',
    },
    payment: {
      c: 'Controls · staff can check',
      n: 'Coin slot and card reader',
      b: 'Takes payment and starts the cycle.',
      w: 'Jammed coins or a reader fault: machine won\'t start.',
    },
    lock: {
      c: 'Door · technician',
      n: 'Door lock',
      b: 'Locks the door before water and spin.',
      w: 'No lock, no cycle, or no extract. $385 to $785.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Control board',
      b: 'Runs the cycle, valves, drive and pump.',
      w: 'Rarely the cause; checked last. $585 to $985.',
    },
    valves: {
      c: 'Water · technician',
      n: 'Inlet valves',
      b: 'Let hot and cold water in.',
      w: 'Won\'t fill, or keeps filling. Hoses $185 to $285.',
    },
    inverter: {
      c: 'Drive · technician',
      n: 'Inverter drive',
      b: 'Controls the motor speed from wash to high extract.',
      w: 'Faults stop the spin. $785 to $1,485.',
    },
    pulley: {
      c: 'Drive · technician',
      n: 'Drum pulley',
      b: 'The belt turns this large pulley and the drum with it.',
      w: 'Loose or cracked: wobble and noise on spin.',
    },
    bearing: {
      c: 'Drive · technician',
      n: 'Bearings and seal',
      b: 'Carry the drum shaft at the back of the tub.',
      w: 'Grinding on spin. Caught late, a major service.',
    },
    belt: {
      c: 'Drive · technician',
      n: 'Drive belt',
      b: 'Carries the motor\'s power to the drum.',
      w: 'Slips or breaks: drum won\'t turn. $245 to $385.',
    },
    motor: {
      c: 'Drive · technician',
      n: 'Motor',
      b: 'Turns the drum through the belt.',
      w: 'Won\'t turn or overheats. $785 to $1,485.',
    },
    pump: {
      c: 'Drain · technician',
      n: 'Drain pump',
      b: 'Pumps the water out before each spin.',
      w: 'No drain, no spin. $385 to $585.',
    },
  },
  brew: [
    {
      t: `The ${t('payment', 'reader')} starts the cycle; the ${t('lock', 'door lock')} closes.`,
      cool: ['payment', 'lock'], view: 'front',
      s: 'No lock, no water.',
    },
    {
      t: `The ${t('valves', 'inlet valves')} fill through the ${t('dispenser', 'dispenser')}.`,
      cool: ['valves', 'dispenser'], flows: ['fWater', 'fFill'], view: 'back',
      s: 'Soap goes in with the water.',
    },
    {
      t: `The ${t('inverter', 'inverter')} drives the ${t('motor', 'motor')}, ${t('belt', 'belt')} and ${t('pulley', 'pulley')}.`,
      sc: 'A glazed belt slips on extract.',
      glow: ['motor', 'inverter'], cool: ['belt', 'pulley'], flows: ['fDrive'], view: 'back',
      s: 'Slow for washing, fast for spin.',
    },
    {
      t: `The ${t('pump', 'pump')} drains, then the drum spins on its ${t('bearing', 'bearings')}.`,
      cool: ['pump', 'bearing'], flows: ['fDrain'], view: 'back',
      s: 'No drain, no spin.',
    },
  ],
  steam: [
    {
      t: `Water left in: the ${t('pump', 'drain pump')}.`,
      glow: ['pump'], view: 'back',
      s: 'And the drain line behind it.',
    },
    {
      t: `Won't spin: the ${t('lock', 'door lock')} and ${t('belt', 'belt')}.`,
      glow: ['lock', 'belt'], view: 'back',
      s: 'Then the drive.',
    },
    {
      t: `Then the ${t('inverter', 'inverter')} and ${t('motor', 'motor')}.`,
      glow: ['inverter', 'motor'], view: 'back',
      s: 'Codes read on the spot.',
    },
    {
      t: `Grinding: the ${t('bearing', 'bearings')}.`,
      glow: ['bearing'], view: 'back',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Pay, lock, fill, wash, drain, spin. Tap any part, or see how we check a machine that won\'t spin.',
    brewsc: 'That is a machine after years of cycles. Turn the mode off to compare.',
    steam: 'Pump, lock and belt, drive, then bearings. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your washer is doing. Red is what we check first, blue is next.',
    items: {
      spin: {
        t: 'Won\'t spin',
        s: ['belt', 'lock', 'inverter'],
        u: 'A slipping belt, a lock that won\'t confirm, or the drive.',
        c: 'Note any code on the display.',
      },
      drain: {
        t: 'Won\'t drain',
        s: ['pump'],
        u: 'A jammed or failed drain pump, or a blocked drain line.',
        c: 'Check the floor drain isn\'t backing up.',
      },
      start: {
        t: 'Won\'t start',
        s: ['payment', 'lock', 'board'],
        u: 'Payment, a door lock fault, or the board.',
        c: 'Check for jammed coins and the breaker.',
      },
      leak: {
        t: 'Leaking',
        s: ['gasket', 'dispenser', 'pump'],
        u: 'A torn gasket, soap overflow, or a hose.',
        c: 'Too much detergent causes suds leaks.',
      },
      noise: {
        t: 'Grinding or banging',
        s: ['bearing', 'pulley'],
        u: 'Bearings, or a loose pulley.',
        c: 'Take it out of service before it seizes.',
      },
      fill: {
        t: 'Won\'t fill',
        s: ['valves'],
        u: 'An inlet valve or a clogged screen.',
        c: 'Are both water supplies on?',
      },
    },
  },
};
