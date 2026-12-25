// Haier compact 24-inch counter-depth top-freezer refrigerator (HA10TG21 family layout). Two generated
// pictures: the fridge with both doors open in a guesthouse kitchenette (served x 20–930, y 75–1015) and the
// lower back pulled from the wall (1200 grid, served x 90–890, y 0–850). Prices from
// /brands/haier-refrigerator-repair/ (compact rows); $89 diagnostic.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const haierRefrigerator: CutawayData = {
  slug: 'haier-refrigerator',
  scope: 'hfr',
  imgPrefix: 'haier-refrigerator',
  figLabel: 'FIG. 01 · Haier compact top-freezer: doors open, and the back pulled from the wall',
  views: [
    {
      key: 'front', label: 'Doors open',
      alt: 'A compact 24-inch stainless top-freezer refrigerator with both doors open: the freezer with an ice tray in front of a vented evaporator fan cover, the fresh-food section with a round temperature dial and light, glass shelves, a small defrost drain hole in the back wall, a crisper drawer, and door bins and gaskets on all four doors.',
      baseImage: '/images/guides/haier-refrigerator/cutaway-front',
      baseSize: [1365, 1410],
      viewBox: [20, 75, 910, 940],
      hidden: [
        { id: 'pCold', d: 'M400,360 C400,420 410,470 420,560' },
      ],
      flows: [
        { id: 'fCold', cls: 'cold', href: 'pCold' },
      ],
      shapes: [
        '<polygon data-part="door" points="50,452 290,452 290,1012 50,1012"/>',
        '<polygon data-part="door" points="570,436 925,436 925,1012 570,1012"/>',
        '<polygon data-part="fdoor" points="24,84 246,84 246,500 24,500"/>',
        '<polygon data-part="fdoor" points="596,84 848,84 848,456 596,456"/>',
        '<polygon data-part="shelves" points="278,505 575,505 575,646 278,646"/>',
        '<polygon data-part="crisper" points="285,700 578,700 578,882 285,882"/>',
        '<polygon data-part="evap" points="285,234 516,234 516,358 285,358"/>',
        '<polygon data-part="tray" points="272,358 494,358 494,396 272,396"/>',
        '<polygon data-part="control" points="456,458 576,458 576,522 456,522"/>',
        '<polygon data-part="drain" points="392,648 432,648 432,692 392,692"/>',
      ].join('\n'),
      anchor: {
        door: [170, 740], fdoor: [135, 300], shelves: [330, 575], crisper: [430, 790], evap: [400, 296], tray: [383, 377],
        control: [516, 490], drain: [412, 670],
      },
    },
    {
      key: 'back', label: 'Back',
      alt: 'The back of a compact top-freezer refrigerator pulled from the wall: a black wire-and-tube condenser coil across the upper back, a grey defrost drain tube running down into a white drain pan on top of the compressor, the black compressor with its start relay and overload clipped to the side, and a small condenser fan beside it.',
      baseImage: '/images/guides/haier-refrigerator/cutaway-back',
      baseSize: [1200, 1275],
      viewBox: [90, 0, 800, 850],
      hidden: [
        { id: 'pDrain', d: 'M760,215 C800,280 780,360 690,395' },
        { id: 'pAir', d: 'M760,540 C700,520 640,505 560,500' },
      ],
      flows: [
        { id: 'fDrain', cls: 'cold', href: 'pDrain' },
        { id: 'fAir', cls: 'vent', href: 'pAir' },
      ],
      shapes: [
        '<polygon data-part="coil" points="130,2 880,2 880,290 130,290"/>',
        '<polygon data-part="tube" points="565,200 815,200 815,405 565,405"/>',
        '<polygon data-part="pan" points="350,378 742,378 742,460 350,460"/>',
        '<polygon data-part="compressor" points="400,458 676,458 676,742 400,742"/>',
        '<polygon data-part="relay" points="306,578 426,578 426,726 306,726"/>',
        '<polygon data-part="condfan" points="690,444 840,444 840,650 690,650"/>',
      ].join('\n'),
      anchor: {
        coil: [300, 145], tube: [690, 302], pan: [546, 419], compressor: [538, 600], relay: [366, 652], condfan: [765, 547],
      },
    },
  ],
  controls: { start: 'Run a cooling cycle', steam: 'Not cooling', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Cold air and defrost water' },
    { cls: 'v', text: 'Condenser air' },
  ],
  idle: 'Tap any part on either picture, or run a cooling cycle and follow the cold from the freezer down to the fridge.',
  lead: 'Two walk-throughs: how a compact Haier top-freezer cools, and the order our techs check one that runs warm or leaks water.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see two parts after years of use.',
  },
  scale: {
    part: 'drain',
    on: 'Years-later mode: tap the defrost drain or the condenser coil to see good next to years of use.',
    off: 'Back to a well-kept fridge.',
  },
  negParts: ['drain', 'coil'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    drain: 'A defrost drain plugged with ice. Water pools under the crisper or ice sheets down the wall.',
    coil: 'A condenser coil matted with dust. The compressor runs hot and long.',
  },
  parts: {
    fdoor: {
      c: 'Door · you can check',
      n: 'Freezer door',
      b: 'Seals the small top freezer.',
      w: 'Torn gasket: frost. $180 to $320.',
    },
    door: {
      c: 'Door · you can check',
      n: 'Fridge door',
      b: 'Door bins and a magnetic gasket.',
      w: 'Check it closes fully.',
    },
    evap: {
      c: 'Cooling · technician',
      n: 'Evaporator fan cover',
      b: 'Behind it: evaporator, fan and defrost heater.',
      w: 'Fan $220 to $380; defrost $220 to $360.',
    },
    tray: {
      c: 'Freezer · you can check',
      n: 'Ice tray',
      b: 'Manual ice on most compact models.',
      w: 'Keep it off the fan cover vents.',
    },
    control: {
      c: 'Controls · you can check',
      n: 'Temperature dial',
      b: 'The cold control sets how long the compressor runs.',
      w: 'Won\'t switch on or off: $200 to $340.',
    },
    shelves: {
      c: 'Cabinet · you can check',
      n: 'Shelves',
      b: 'Glass shelves.',
      w: 'Don\'t pack food against the back wall.',
    },
    drain: {
      c: 'Water · you can check',
      n: 'Defrost drain',
      b: 'Carries defrost water out the back.',
      w: 'Plugged: water inside. Clear and heater check $220 to $360.',
    },
    crisper: {
      c: 'Cabinet · you can check',
      n: 'Crisper',
      b: 'The bottom drawer.',
      w: 'Water under it: the defrost drain.',
    },
    coil: {
      c: 'Cooling · you can check',
      n: 'Condenser coil',
      b: 'Sheds heat off the back.',
      w: 'Needs space behind it. Clean $160 to $240.',
    },
    tube: {
      c: 'Water · you can check',
      n: 'Drain tube',
      b: 'Takes defrost water to the pan.',
      w: 'Kinked or pulled off: leaks.',
    },
    pan: {
      c: 'Water · you can check',
      n: 'Drain pan',
      b: 'The compressor heat dries the water.',
      w: 'Overflowing: too much defrost water.',
    },
    compressor: {
      c: 'Sealed system · technician',
      n: 'Compressor',
      b: 'Pumps refrigerant through the system.',
      w: 'Post-warranty: $800 to $1,400.',
    },
    relay: {
      c: 'Sealed system · technician',
      n: 'Start relay and overload',
      b: 'Start the compressor and protect it.',
      w: 'Clicks, won\'t start: $180 to $260.',
    },
    condfan: {
      c: 'Cooling · technician',
      n: 'Condenser fan',
      b: 'Cools the compressor.',
      w: 'Stopped: runs warm. $240 to $400.',
    },
  },
  brew: [
    {
      t: `The ${t('control', 'temperature dial')} calls for cold; the ${t('relay', 'relay')} starts the ${t('compressor', 'compressor')}.`,
      glow: ['control', 'compressor'], cool: ['relay'], view: 'front',
      s: 'The dial is the thermostat.',
    },
    {
      t: `Behind the ${t('evap', 'freezer back cover')} the evaporator gets cold and a fan pushes the air down to the fridge.`,
      glow: ['evap'], flows: ['fCold'], view: 'front',
      s: 'The freezer cools first.',
    },
    {
      t: `Heat leaves through the ${t('coil', 'condenser coil')} on the back and the ${t('condfan', 'fan')}.`,
      sc: 'A dusty coil against a wall: long, hot runs.',
      cool: ['coil', 'condfan'], flows: ['fAir'], view: 'back',
      s: 'It needs a few inches of space.',
    },
    {
      t: `Defrost water runs down the ${t('drain', 'drain')} and ${t('tube', 'tube')} to the ${t('pan', 'pan')}.`,
      sc: 'Ice in the drain: water inside the fridge.',
      cool: ['drain', 'tube', 'pan'], flows: ['fDrain'], view: 'back',
      s: 'The compressor heat dries it.',
    },
  ],
  steam: [
    {
      t: `Dial setting and ${t('fdoor', 'door seals')} first.`,
      glow: ['control', 'fdoor'], view: 'front',
      s: 'A door left ajar is the cheapest fix.',
    },
    {
      t: `Space behind the fridge and a clean ${t('coil', 'coil')}.`,
      glow: ['coil'], view: 'back',
      s: 'Compacts often sit tight in cabinetry.',
    },
    {
      t: `Freezer cold, fridge warm: the ${t('evap', 'evaporator fan and defrost')}.`,
      glow: ['evap', 'drain'], view: 'front',
      s: 'And whether the drain is iced.',
    },
    {
      t: `Then the ${t('relay', 'relay')} and the ${t('compressor', 'compressor')}.`,
      glow: ['relay', 'compressor'], view: 'back',
      s: 'You get the price, and an honest repair-or-replace call.',
    },
  ],
  done: {
    brew: 'Dial, compressor, evaporator, coil, drain. Tap any part, or see how we check a compact fridge that runs warm.',
    brewsc: 'That is a fridge after years of use. Turn the mode off to compare.',
    steam: 'Dial and seals, coil, defrost, then the compressor. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Haier fridge is doing. Red is what we check first, blue is next.',
    items: {
      warm: {
        t: 'Fridge warm, freezer cold',
        s: ['evap', 'drain'],
        u: 'The evaporator fan or a defrost fault.',
        c: 'Look for frost on the freezer back wall.',
      },
      both: {
        t: 'Both sections warm',
        s: ['coil', 'condfan', 'relay'],
        u: 'A dusty coil, a stopped fan, or the start relay.',
        c: 'Pull it out a few inches from the wall.',
      },
      water: {
        t: 'Water under the crisper',
        s: ['drain', 'tube'],
        u: 'An iced or blocked defrost drain.',
        c: 'Check the drain tube at the back is on.',
      },
      frost: {
        t: 'Heavy frost in the freezer',
        s: ['fdoor', 'evap'],
        u: 'A gasket leak or a defrost fault.',
        c: 'Check the freezer door seals all round.',
      },
      click: {
        t: 'Clicks, won\'t cool',
        s: ['relay', 'compressor'],
        u: 'The start relay, then the compressor.',
        c: 'Note how often it clicks.',
      },
      cold: {
        t: 'Freezes everything',
        s: ['control'],
        u: 'The temperature dial (cold control).',
        c: 'Turn the dial warmer and wait a day.',
      },
    },
  },
};
