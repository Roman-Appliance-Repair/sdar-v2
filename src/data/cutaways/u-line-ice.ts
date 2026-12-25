// U-Line 15-inch outdoor clear-ice maker (U-CO29B type). Two generated pictures: the unit open in a stone
// outdoor island (served x 75–885, y 120–990) and the front machine compartment with the grille off (1200 grid,
// served x 255–1045, y 180–740). Prices from /brands/u-line/ (outdoor figures where the page gives two);
// $89 outdoor diagnostic.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const uLineIce: CutawayData = {
  slug: 'u-line-ice',
  scope: 'uli',
  imgPrefix: 'u-line-ice',
  figLabel: 'FIG. 01 · U-Line 15-inch outdoor clear-ice maker: door open, and the machine compartment with the grille off',
  views: [
    {
      key: 'front', label: 'Door open',
      alt: 'A 15-inch stainless outdoor ice maker built into a stone island by a pool, door open: the evaporator plate at the top with the copper water distributor tube along it, a stainless water trough under the plate, the bin thermostat on the left wall, a white bin full of clear cubes with a scoop, the door gasket and the louvered grille at the bottom.',
      baseImage: '/images/guides/u-line-ice/cutaway-front',
      baseSize: [1215, 1305],
      viewBox: [75, 120, 810, 870],
      hidden: [
        { id: 'pWater', d: 'M640,190 C640,260 640,320 640,370' },
        { id: 'pIce', d: 'M620,450 C620,490 620,520 620,560' },
      ],
      flows: [
        { id: 'fWater', cls: 'cold', href: 'pWater' },
        { id: 'fIce', cls: 'cold', href: 'pIce' },
      ],
      shapes: [
        '<polygon data-part="door" points="80,150 360,150 360,985 80,985"/>',
        '<polygon data-part="bin" points="385,485 842,485 842,800 385,800"/>',
        '<polygon data-part="evap" points="440,200 832,200 832,385 440,385"/>',
        '<polygon data-part="tube" points="422,178 848,178 848,240 422,240"/>',
        '<polygon data-part="trough" points="392,362 842,362 842,465 392,465"/>',
        '<polygon data-part="thermostat" points="390,258 430,258 430,345 390,345"/>',
        '<polygon data-part="scoop" points="738,500 845,500 845,592 738,592"/>',
        '<polygon data-part="gasket" points="345,150 378,150 378,830 345,830"/>',
        '<polygon data-part="grille" points="345,808 872,808 872,958 345,958"/>',
      ].join('\n'),
      anchor: {
        door: [220, 560], bin: [560, 700], evap: [640, 300], tube: [635, 205], trough: [620, 420], thermostat: [410, 300],
        scoop: [790, 545], gasket: [362, 500], grille: [610, 885],
      },
    },
    {
      key: 'machine', label: 'Grille off',
      alt: 'The front machine compartment of an undercounter ice maker with the lower grille removed: the condenser coil and condenser fan on the left, the black compressor, a brass water inlet valve with green corrosion on its fitting, a control board in a clear box, a grey drain pump with a hose and a white water pump.',
      baseImage: '/images/guides/u-line-ice/cutaway-machine',
      baseSize: [1185, 840],
      viewBox: [255, 180, 790, 560],
      hidden: [
        { id: 'pAir', d: 'M470,410 C430,410 400,410 360,410' },
        { id: 'pDrain', d: 'M770,440 C770,480 770,520 770,560' },
      ],
      flows: [
        { id: 'fAir', cls: 'vent', href: 'pAir' },
        { id: 'fDrain', cls: 'cold', href: 'pDrain' },
      ],
      shapes: [
        '<polygon data-part="coil" points="305,285 395,285 395,548 305,548"/>',
        '<polygon data-part="condfan" points="395,290 500,290 500,535 395,535"/>',
        '<polygon data-part="compressor" points="500,290 655,290 655,550 500,550"/>',
        '<polygon data-part="valve" points="608,228 722,228 722,392 608,392"/>',
        '<polygon data-part="board" points="742,202 1032,202 1032,378 742,378"/>',
        '<polygon data-part="drainpump" points="722,390 822,390 822,602 722,602"/>',
        '<polygon data-part="waterpump" points="840,470 968,470 968,595 840,595"/>',
        '<polygon data-part="intake" points="265,590 1000,590 1000,722 265,722"/>',
      ].join('\n'),
      anchor: {
        coil: [350, 415], condfan: [447, 412], compressor: [577, 420], valve: [665, 310], board: [887, 290],
        drainpump: [772, 540], waterpump: [904, 532], intake: [632, 656],
      },
    },
  ],
  controls: { start: 'Make a batch', steam: 'No ice', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Water and ice' },
    { cls: 'v', text: 'Condenser air' },
  ],
  idle: 'Tap any part on either picture, or make a batch to follow the water from the valve to the bin.',
  lead: 'Two walk-throughs: how a U-Line outdoor unit makes clear ice, and the order our techs check one that stopped.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see the evaporator plate and the condenser coil after years outdoors.',
  },
  scale: {
    part: 'evap',
    on: 'Years-later mode: tap the evaporator plate or the condenser coil to see good next to years of use.',
    off: 'Back to a clean, well-kept unit.',
  },
  negParts: ['evap', 'coil'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    evap: 'Scale on the plate. Cubes freeze cloudy, thin and slow.',
    coil: 'A coil packed with dust and leaves. Long runs, little ice.',
  },
  parts: {
    door: {
      c: 'Door · you can check',
      n: 'Door',
      b: 'Stainless, outdoor-rated.',
      w: 'Left open, the bin melts.',
    },
    bin: {
      c: 'Storage · you can check',
      n: 'Ice bin',
      b: 'Holds the ice. It is not a freezer.',
      w: 'Some melt is normal by design.',
    },
    evap: {
      c: 'Ice · technician',
      n: 'Evaporator plate',
      b: 'Water freezes on it in thin layers.',
      w: 'Scale: cloudy, slow ice.',
    },
    tube: {
      c: 'Water · technician',
      n: 'Distributor tube',
      b: 'Runs water over the plate.',
      w: 'Clogged holes: patchy sheets.',
    },
    trough: {
      c: 'Water · you can check',
      n: 'Water trough',
      b: 'Catches water to pump again.',
      w: 'Scale and slime build here.',
    },
    thermostat: {
      c: 'Controls · technician',
      n: 'Bin thermostat',
      b: 'Stops the unit when the bin is full.',
      w: 'Replacement: $185 to $285.',
    },
    scoop: {
      c: 'Storage · you can check',
      n: 'Scoop',
      b: 'Keep it out of the ice.',
      w: 'Left on the sensor, it stops production.',
    },
    gasket: {
      c: 'Door · technician',
      n: 'Door gasket',
      b: 'Seals the cabinet.',
      w: 'Replacement: $185 to $285.',
    },
    grille: {
      c: 'Airflow · you can check',
      n: 'Front grille',
      b: 'Air in and out for the condenser.',
      w: 'Keep it clear of leaves.',
    },
    coil: {
      c: 'Cooling · you can check',
      n: 'Condenser coil',
      b: 'Sheds the heat through the grille.',
      w: 'Dust and leaves: little ice.',
    },
    condfan: {
      c: 'Cooling · technician',
      n: 'Condenser fan',
      b: 'Pulls air over the coil.',
      w: 'Replacement: $285 to $425.',
    },
    compressor: {
      c: 'Sealed system · technician',
      n: 'Compressor',
      b: 'Pumps the refrigerant.',
      w: 'Out of warranty: $580 to $880.',
    },
    valve: {
      c: 'Water · technician',
      n: 'Water inlet valve',
      b: 'Lets water in for each batch.',
      w: 'Outdoor corrosion: $245 to $385.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Control board',
      b: 'Runs the freeze and harvest.',
      w: 'Replacement: $345 to $525.',
    },
    drainpump: {
      c: 'Drain · technician',
      n: 'Drain pump',
      b: 'Pumps melt water out.',
      w: 'Replacement: $245 to $385.',
    },
    waterpump: {
      c: 'Water · technician',
      n: 'Water pump',
      b: 'Sends trough water up to the tube.',
      w: 'Weak flow: thin, slow ice.',
    },
    intake: {
      c: 'Airflow · you can check',
      n: 'Grille opening',
      b: 'Where the condenser breathes.',
      w: 'Blocked: hot, long runs.',
    },
  },
  brew: [
    {
      t: `The ${t('valve', 'inlet valve')} fills the ${t('trough', 'trough')}.`,
      glow: ['valve', 'trough'], view: 'machine',
      s: 'One fill per batch.',
    },
    {
      t: `The ${t('waterpump', 'water pump')} sends water up the ${t('tube', 'distributor tube')} and over the ${t('evap', 'cold plate')}.`,
      sc: 'Scale on the plate: cloudy ice.',
      glow: ['waterpump', 'tube'], cool: ['evap'], flows: ['fWater'], view: 'front',
      s: 'Moving water freezes clear; air bubbles wash away.',
    },
    {
      t: `The ${t('board', 'board')} runs a harvest and the sheet drops into the ${t('bin', 'bin')}.`,
      glow: ['board', 'bin'], flows: ['fIce'], view: 'front',
      s: 'A grid cuts the sheet into cubes.',
    },
    {
      t: `The ${t('condfan', 'condenser fan')} pushes the heat out through the ${t('intake', 'grille')}; the ${t('drainpump', 'drain pump')} takes the melt.`,
      glow: ['condfan', 'drainpump'], flows: ['fAir', 'fDrain'], view: 'machine',
      s: 'Outdoors, that grille faces heat and leaves.',
    },
  ],
  steam: [
    {
      t: `Start simple: the ${t('scoop', 'scoop')}, the ${t('grille', 'grille')} and the water supply.`,
      glow: ['scoop', 'grille'], view: 'front',
      s: 'Free fixes first.',
    },
    {
      t: `No water on the plate: the ${t('valve', 'inlet valve')} or the ${t('waterpump', 'water pump')}.`,
      glow: ['valve', 'waterpump'], view: 'machine',
      s: 'Coastal air corrodes the valve fittings.',
    },
    {
      t: `Water but slow ice: the ${t('coil', 'condenser coil')} and the ${t('condfan', 'fan')}.`,
      glow: ['condfan'], cool: ['coil'], view: 'machine',
      s: 'Then the board, then the sealed system.',
    },
    {
      t: `Water on the patio: the ${t('drainpump', 'drain pump')}.`,
      glow: ['drainpump'], view: 'machine',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Valve, pump, plate, harvest, condenser. Tap any part, or see how we check one that stopped.',
    brewsc: 'That is a unit after years outdoors. Turn the mode off to compare.',
    steam: 'Scoop and grille, valve and pump, condenser, drain. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your U-Line is doing. Red is what we check first, blue is next.',
    items: {
      none: {
        t: 'No ice at all',
        s: ['valve', 'waterpump', 'thermostat'],
        u: 'No water reaching the plate, or the bin sensor thinks it is full.',
        c: 'Check the scoop and the water shutoff.',
      },
      slow: {
        t: 'Slow or thin ice',
        s: ['coil', 'condfan', 'evap'],
        u: 'A dirty condenser, a weak fan, or scale on the plate.',
        c: 'Look at the grille for leaves and dust.',
      },
      cloudy: {
        t: 'Cloudy cubes',
        s: ['evap', 'tube'],
        u: 'Scale on the plate or the distributor tube.',
        c: 'Note when it was last cleaned.',
      },
      leak: {
        t: 'Water on the patio',
        s: ['drainpump'],
        u: 'The drain pump or its hose.',
        c: 'Check the drain line outlet.',
      },
      melt: {
        t: 'Ice melts fast',
        s: ['gasket'],
        u: 'A worn door gasket. Some melt is normal.',
        c: 'Close the door on a dollar bill.',
      },
      noise: {
        t: 'Rattle or hum',
        s: ['condfan', 'compressor'],
        u: 'The condenser fan motor.',
        c: 'Note when the noise starts.',
      },
    },
  },
};
