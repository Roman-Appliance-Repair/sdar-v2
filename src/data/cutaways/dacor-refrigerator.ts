// Dacor 36-inch French door refrigerator with a middle climate drawer and bottom freezer. Two generated pictures:
// the fridge with both doors open in walnut cabinetry (served x 55–970, y 40–1000) and the lower back with the
// rear access cover off (1200 grid, served x 260–1020, y 100–750). Prices from /brands/dacor-refrigerator-repair/;
// $89 diagnostic.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const dacorRefrigerator: CutawayData = {
  slug: 'dacor-refrigerator',
  scope: 'dcr',
  imgPrefix: 'dacor-refrigerator',
  figLabel: 'FIG. 01 · Dacor 36-inch French door: doors open, and the machine compartment at the lower back',
  views: [
    {
      key: 'front', label: 'Doors open',
      alt: 'A 36-inch stainless French door refrigerator in walnut cabinetry with both doors open: the ice maker in the left door, air outlets on the back wall, a temperature sensor housing on the left wall, the water filter at the top right, glass shelves, two crisper drawers, door bins, black door gaskets and hinges, a middle climate drawer pulled out a little and the bottom freezer drawer.',
      baseImage: '/images/guides/dacor-refrigerator/cutaway-front',
      baseSize: [1372, 1440],
      viewBox: [55, 40, 915, 960],
      hidden: [
        { id: 'pCold', d: 'M512,250 C512,330 512,420 512,500' },
      ],
      flows: [
        { id: 'fCold', cls: 'cold', href: 'pCold' },
      ],
      shapes: [
        '<polygon data-part="ldoor" points="62,50 160,50 160,700 62,700"/>',
        '<polygon data-part="rdoor" points="750,50 965,50 965,700 750,700"/>',
        '<polygon data-part="freezer" points="235,722 790,722 790,1000 235,1000"/>',
        '<polygon data-part="shelves" points="398,272 715,272 715,460 398,460"/>',
        '<polygon data-part="crispers" points="310,490 718,490 718,615 310,615"/>',
        '<polygon data-part="evap" points="340,185 638,185 638,270 340,270"/>',
        '<polygon data-part="icemaker" points="160,172 305,172 305,335 160,335"/>',
        '<polygon data-part="filter" points="640,162 692,162 692,272 640,272"/>',
        '<polygon data-part="sensor" points="343,290 394,290 394,357 343,357"/>',
        '<polygon data-part="drawer" points="290,668 735,668 735,720 290,720"/>',
        '<polygon data-part="gasket" points="284,110 300,110 300,668 284,668"/>',
        '<polygon data-part="gasket" points="735,110 751,110 751,668 735,668"/>',
        '<polygon data-part="hinge" points="268,646 334,646 334,666 268,666"/>',
        '<polygon data-part="hinge" points="692,646 740,646 740,666 692,666"/>',
      ].join('\n'),
      anchor: {
        ldoor: [110, 450], rdoor: [910, 450], freezer: [512, 860], shelves: [600, 330], crispers: [512, 552], evap: [490, 228],
        icemaker: [232, 253], filter: [666, 217], sensor: [368, 323], drawer: [512, 694], gasket: [292, 420], hinge: [301, 656],
      },
    },
    {
      key: 'back', label: 'Back cover off',
      alt: 'The lower back of a refrigerator pulled from the wall with the rear access cover off: an inverter control board in a clear housing, the black compressor, the condenser fan in its round shroud, the condenser coil behind it, a white defrost drain pan, and the brass water inlet valve with copper and plastic lines.',
      baseImage: '/images/guides/dacor-refrigerator/cutaway-back',
      baseSize: [1140, 975],
      viewBox: [260, 100, 760, 650],
      hidden: [
        { id: 'pAir', d: 'M900,320 C820,320 760,320 700,320' },
        { id: 'pDrain', d: 'M700,470 C720,520 740,560 760,600' },
      ],
      flows: [
        { id: 'fAir', cls: 'vent', href: 'pAir' },
        { id: 'fDrain', cls: 'cold', href: 'pDrain' },
      ],
      shapes: [
        '<polygon data-part="condfan" points="560,165 865,165 865,470 560,470"/>',
        '<polygon data-part="coil" points="865,150 965,150 965,470 865,470"/>',
        '<polygon data-part="compressor" points="400,280 575,280 575,525 400,525"/>',
        '<polygon data-part="board" points="295,150 415,150 415,330 295,330"/>',
        '<polygon data-part="pan" points="580,495 940,495 940,720 580,720"/>',
        '<polygon data-part="valve" points="840,515 945,515 945,632 840,632"/>',
      ].join('\n'),
      anchor: {
        condfan: [712, 317], coil: [915, 310], compressor: [487, 402], board: [355, 240], pan: [700, 620], valve: [892, 573],
      },
    },
  ],
  controls: { start: 'Run a cooling cycle', steam: 'Not cooling', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Cold air and water' },
    { cls: 'v', text: 'Condenser air' },
  ],
  idle: 'Tap any part on either picture, or run a cooling cycle to follow the cold air and the heat.',
  lead: 'Two walk-throughs: how a Dacor French door keeps cold, and the order our techs check one that is warming up.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see the condenser coil and the door gasket after years of use.',
  },
  scale: {
    part: 'coil',
    on: 'Years-later mode: tap the condenser coil or a door gasket to see good next to years of use.',
    off: 'Back to a well-kept fridge.',
  },
  negParts: ['coil', 'gasket'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    coil: 'A condenser coil matted with dust. The compressor runs long and hot.',
    gasket: 'A torn, mildewed gasket. Warm air leaks in, frost builds.',
  },
  parts: {
    ldoor: {
      c: 'Door · you can check',
      n: 'Left French door',
      b: 'Carries the ice maker and dispenser.',
      w: 'Must close fully against the flapper.',
    },
    rdoor: {
      c: 'Door · you can check',
      n: 'Right French door',
      b: 'Door bins.',
      w: 'Must close flush with the left.',
    },
    freezer: {
      c: 'Freezer · you can check',
      n: 'Freezer drawer',
      b: 'Bottom freezer on slides.',
      w: 'Overfilled, it won\'t seal.',
    },
    shelves: {
      c: 'Cabinet · you can check',
      n: 'Shelves',
      b: 'Glass shelves under the lights.',
      w: 'Keep the back outlets clear.',
    },
    crispers: {
      c: 'Cabinet · you can check',
      n: 'Crisper drawers',
      b: 'Produce drawers.',
      w: 'Ice behind them points to defrost.',
    },
    evap: {
      c: 'Cooling · technician',
      n: 'Air outlets and evaporator fan',
      b: 'Cold air comes out here.',
      w: 'Evaporator fan: $260 to $440.',
    },
    icemaker: {
      c: 'Ice · technician',
      n: 'Ice maker',
      b: 'In the left door.',
      w: 'Fill valve and descale: $280 to $440.',
    },
    filter: {
      c: 'Water · you can check',
      n: 'Water filter',
      b: 'Feeds ice and water.',
      w: 'Change it on schedule.',
    },
    sensor: {
      c: 'Controls · technician',
      n: 'Temperature sensor',
      b: 'Tells the board how cold it is.',
      w: 'Replacement: $180 to $340.',
    },
    drawer: {
      c: 'Cabinet · technician',
      n: 'Climate drawer',
      b: 'Middle drawer with its own temperature.',
      w: 'Sensor or baffle: $180 to $360.',
    },
    gasket: {
      c: 'Door · you can check',
      n: 'Door gaskets',
      b: 'Seal the doors and drawers.',
      w: 'Torn or flat: $220 to $400.',
    },
    hinge: {
      c: 'Door · technician',
      n: 'Door hinges',
      b: 'Hold the doors level.',
      w: 'Re-shim: $240 to $420.',
    },
    condfan: {
      c: 'Cooling · technician',
      n: 'Condenser fan',
      b: 'Pulls air over the coil.',
      w: 'Stopped or noisy: $280 to $480.',
    },
    coil: {
      c: 'Cooling · you can check',
      n: 'Condenser coil',
      b: 'Sheds the heat at the back.',
      w: 'Dust: long, hot runs.',
    },
    compressor: {
      c: 'Sealed system · technician',
      n: 'Compressor',
      b: 'Variable-speed inverter compressor.',
      w: 'Out of warranty: $1,000 to $1,800.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Inverter and control board',
      b: 'Drives the compressor speed.',
      w: 'Main board: $480 to $780.',
    },
    pan: {
      c: 'Defrost · you can check',
      n: 'Drain pan',
      b: 'Catches defrost water to evaporate.',
      w: 'Smell or overflow: a blocked drain.',
    },
    valve: {
      c: 'Water · technician',
      n: 'Water inlet valve',
      b: 'Feeds the ice maker and dispenser.',
      w: 'Replaced with the fill service.',
    },
  },
  brew: [
    {
      t: `The ${t('board', 'inverter board')} sets the ${t('compressor', 'compressor')} speed.`,
      glow: ['board', 'compressor'], view: 'back',
      s: 'Slow when it can, fast when it must.',
    },
    {
      t: `The evaporator fan blows cold air out of the ${t('evap', 'back outlets')} past the ${t('shelves', 'shelves')}.`,
      glow: ['evap', 'shelves'], flows: ['fCold'], view: 'front',
      s: 'The sensor tells the board when to slow down.',
    },
    {
      t: `The ${t('condfan', 'condenser fan')} pulls room air over the ${t('coil', 'coil')}.`,
      sc: 'A dusty coil: long, hot runs.',
      glow: ['condfan'], cool: ['coil'], flows: ['fAir'], view: 'back',
      s: 'The heat leaves at the bottom.',
    },
    {
      t: `Defrost water drips into the ${t('pan', 'drain pan')} and evaporates.`,
      glow: ['pan'], flows: ['fDrain'], view: 'back',
      s: 'No plumbing needed.',
    },
  ],
  steam: [
    {
      t: `Start simple: the ${t('gasket', 'gaskets')} and the ${t('coil', 'coil')}.`,
      glow: ['gasket'], cool: ['coil'], view: 'front',
      s: 'A leaking seal or dusty coil is the free fix.',
    },
    {
      t: `Warm everywhere: the ${t('condfan', 'condenser fan')} and the ${t('board', 'inverter board')}.`,
      glow: ['condfan', 'board'], view: 'back',
      s: 'Board before compressor, always.',
    },
    {
      t: `Freezer fine, fridge warm: the ${t('evap', 'evaporator fan')} or defrost.`,
      glow: ['evap'], view: 'front',
      s: 'Frost behind the panel blocks the air.',
    },
    {
      t: `Drawer temperature wrong: the ${t('drawer', 'climate drawer')} sensor.`,
      glow: ['drawer', 'sensor'], view: 'front',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Inverter, evaporator fan, condenser, defrost. Tap any part, or see how we check a warm fridge.',
    brewsc: 'That is a fridge after years of use. Turn the mode off to compare.',
    steam: 'Gaskets, condenser fan, board, evaporator fan. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Dacor is doing. Red is what we check first, blue is next.',
    items: {
      warm: {
        t: 'Both sections warm',
        s: ['condfan', 'board', 'coil'],
        u: 'The condenser fan, the inverter board, or a dusty coil.',
        c: 'Feel for warm air at the bottom front.',
      },
      fridge: {
        t: 'Freezer cold, fridge warm',
        s: ['evap', 'sensor'],
        u: 'The evaporator fan or a defrost problem.',
        c: 'Look for frost on the back wall.',
      },
      ice: {
        t: 'No ice',
        s: ['icemaker', 'valve', 'filter'],
        u: 'The fill valve, a clogged filter, or scale.',
        c: 'Check the filter date.',
      },
      drawer: {
        t: 'Middle drawer wrong temperature',
        s: ['drawer'],
        u: 'The drawer sensor or air baffle.',
        c: 'Check its setting on the panel.',
      },
      door: {
        t: 'Doors uneven or won\'t seal',
        s: ['hinge', 'gasket'],
        u: 'A hinge out of shim or a torn gasket.',
        c: 'Close a dollar bill in each door.',
      },
      noise: {
        t: 'Loud at the bottom',
        s: ['condfan', 'compressor'],
        u: 'The condenser fan motor.',
        c: 'Note when the noise starts and stops.',
      },
    },
  },
};
