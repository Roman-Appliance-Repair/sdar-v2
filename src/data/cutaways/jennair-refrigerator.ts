// JennAir 48-inch built-in side-by-side (JS48 layout) with the machine compartment on top. Two generated
// pictures: the fridge with both doors open in cabinetry (served x 90–940, y 15–1000) and the top machine
// compartment with the grille off (1200 grid, served x 178–1195, y 150–760; a hand holding a flashlight at the
// far left is cropped out). Prices from /brands/jennair-refrigerator-repair/; $89 diagnostic.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const jennairRefrigerator: CutawayData = {
  slug: 'jennair-refrigerator',
  scope: 'jfr',
  imgPrefix: 'jennair-refrigerator',
  figLabel: 'FIG. 01 · JennAir 48-inch built-in side-by-side: doors open, and the machine compartment on top',
  views: [
    {
      key: 'front', label: 'Doors open',
      alt: 'A 48-inch built-in stainless side-by-side refrigerator in wood cabinetry with both doors open: the top grille, the ice maker and bin at the top of the freezer, a vented evaporator fan cover, freezer baskets, glass shelves and two crisper drawers on the fresh-food side, door bins and gaskets.',
      baseImage: '/images/guides/jennair-refrigerator/cutaway-front',
      baseSize: [1275, 1485],
      viewBox: [90, 15, 850, 990],
      hidden: [
        { id: 'pCold', d: 'M385,470 C385,560 385,640 385,760' },
      ],
      flows: [
        { id: 'fCold', cls: 'cold', href: 'pCold' },
      ],
      shapes: [
        '<polygon data-part="fdoor" points="108,118 278,118 278,988 108,988"/>',
        '<polygon data-part="rdoor" points="752,118 928,118 928,988 752,988"/>',
        '<polygon data-part="grille" points="240,28 786,28 786,150 240,150"/>',
        '<polygon data-part="icemaker" points="288,195 466,195 466,356 288,356"/>',
        '<polygon data-part="evap" points="305,390 466,390 466,552 305,552"/>',
        '<polygon data-part="baskets" points="288,648 466,648 466,890 288,890"/>',
        '<polygon data-part="shelves" points="500,295 748,295 748,590 500,590"/>',
        '<polygon data-part="crispers" points="498,652 752,652 752,892 498,892"/>',
        '<polygon data-part="gasket" points="895,150 922,150 922,960 895,960"/>',
      ].join('\n'),
      anchor: {
        fdoor: [190, 560], rdoor: [810, 470], grille: [513, 89], icemaker: [377, 275], evap: [385, 470], baskets: [377, 770],
        shelves: [624, 440], crispers: [625, 770], gasket: [908, 550],
      },
    },
    {
      key: 'top', label: 'Grille off',
      alt: 'The machine compartment on top of a built-in refrigerator with the grille removed: the black compressor with its start relay, an inverter control board in a grey housing beside it, the condenser coil, the black condenser fan, and the brass water inlet valve with water lines.',
      baseImage: '/images/guides/jennair-refrigerator/cutaway-top',
      baseSize: [1526, 915],
      viewBox: [178, 150, 1017, 610],
      hidden: [
        { id: 'pAir', d: 'M1050,480 C950,470 850,480 700,500' },
        { id: 'pWater', d: 'M1010,630 C960,640 920,630 890,620' },
      ],
      flows: [
        { id: 'fAir', cls: 'vent', href: 'pAir' },
        { id: 'fWater', cls: 'cold', href: 'pWater' },
      ],
      shapes: [
        '<polygon data-part="coil" points="648,352 885,352 885,640 648,640"/>',
        '<polygon data-part="compressor" points="365,388 625,388 625,658 365,658"/>',
        '<polygon data-part="relay" points="292,508 372,508 372,612 292,612"/>',
        '<polygon data-part="inverter" points="730,282 906,282 906,472 730,472"/>',
        '<polygon data-part="condfan" points="900,352 1052,352 1052,612 900,612"/>',
        '<polygon data-part="valve" points="838,568 952,568 952,668 838,668"/>',
      ].join('\n'),
      anchor: {
        coil: [690, 560], compressor: [495, 523], relay: [332, 560], inverter: [818, 377], condfan: [976, 482], valve: [895, 618],
      },
    },
  ],
  controls: { start: 'Run a cooling cycle', steam: 'Not cooling', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Cold air and water' },
    { cls: 'v', text: 'Condenser air' },
  ],
  idle: 'Tap any part on either picture, or run a cooling cycle and follow the heat up to the machine compartment on top.',
  lead: 'Two walk-throughs: how a JennAir built-in cools, and the order our techs check one that runs warm.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see two parts after years of use.',
  },
  scale: {
    part: 'coil',
    on: 'Years-later mode: tap the condenser coil or a door gasket to see good next to years of use.',
    off: 'Back to a well-kept fridge.',
  },
  negParts: ['coil', 'gasket'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    coil: 'A condenser coil matted with dust. On a top-mount built-in, kitchen grease and dust settle here fast.',
    gasket: 'A torn, mildewed gasket. Warm air leaks in, frost builds.',
  },
  parts: {
    fdoor: {
      c: 'Door · you can check',
      n: 'Freezer door',
      b: 'Carries the dispenser on dispenser models.',
      w: 'Must close fully; heavy doors sag.',
    },
    rdoor: {
      c: 'Door · you can check',
      n: 'Fresh-food door',
      b: 'Door bins on the panel side.',
      w: 'Hinge on panel-ready units: $185 to $265.',
    },
    grille: {
      c: 'Access · technician',
      n: 'Top grille',
      b: 'Lets the machine compartment breathe.',
      w: 'Never block it with cabinetry or boxes.',
    },
    icemaker: {
      c: 'Ice · technician',
      n: 'Ice maker',
      b: 'Makes ice at the top of the freezer.',
      w: 'Module failed: $265 to $365.',
    },
    evap: {
      c: 'Cooling · technician',
      n: 'Evaporator fan cover',
      b: 'Behind it: evaporator, fan and defrost heater.',
      w: 'Fan $245 to $345; defrost heater $225 to $325.',
    },
    baskets: {
      c: 'Cabinet · you can check',
      n: 'Freezer baskets',
      b: 'Wire baskets on slides.',
      w: 'Don\'t pack them against the fan cover.',
    },
    shelves: {
      c: 'Cabinet · you can check',
      n: 'Shelves',
      b: 'Glass shelves and lighting.',
      w: 'Keep the air vents clear.',
    },
    crispers: {
      c: 'Cabinet · technician',
      n: 'VitaFreshPlus drawers',
      b: 'Humidity-controlled crispers.',
      w: 'Sensor $125 to $185; seal $85 to $145.',
    },
    gasket: {
      c: 'Door · you can check',
      n: 'Door gaskets',
      b: 'Seal the tall doors.',
      w: 'Torn or flat: $225 to $385.',
    },
    coil: {
      c: 'Cooling · you can check',
      n: 'Condenser coil',
      b: 'Sheds the heat on top of the unit.',
      w: 'Dust and grease: hot, long runs.',
    },
    compressor: {
      c: 'Sealed system · technician',
      n: 'Compressor',
      b: 'Variable speed on newer models.',
      w: 'Out of warranty: $780 to $1,380.',
    },
    relay: {
      c: 'Sealed system · technician',
      n: 'Start relay',
      b: 'Starts the compressor on older models.',
      w: 'Clicking, won\'t start: $95 to $155.',
    },
    inverter: {
      c: 'Controls · technician',
      n: 'Inverter board',
      b: 'Sets compressor speed on newer models.',
      w: 'Tested before the compressor: $385 to $485.',
    },
    condfan: {
      c: 'Cooling · technician',
      n: 'Condenser fan',
      b: 'Pulls air over the coil.',
      w: 'Thumping or stopped: $225 to $325.',
    },
    valve: {
      c: 'Water · technician',
      n: 'Water inlet valve',
      b: 'Feeds the ice maker and dispenser.',
      w: 'Failed solenoid: $185 to $265.',
    },
  },
  brew: [
    {
      t: `The control starts the ${t('compressor', 'compressor')}, through the ${t('relay', 'relay')} or the ${t('inverter', 'inverter board')}.`,
      glow: ['compressor', 'inverter'], cool: ['relay'], view: 'top',
      s: 'All the machinery sits on top.',
    },
    {
      t: `Behind the ${t('evap', 'freezer back cover')} the evaporator gets cold and a fan pushes air through both sides.`,
      glow: ['evap'], flows: ['fCold'], view: 'front',
      s: 'The freezer feeds the fresh-food side.',
    },
    {
      t: `The ${t('condfan', 'condenser fan')} pulls air through the ${t('grille', 'grille')} and over the ${t('coil', 'coil')}.`,
      sc: 'A dusty coil: long, hot runs.',
      glow: ['condfan'], cool: ['coil'], flows: ['fAir'], view: 'top',
      s: 'The heat leaves at the top of the kitchen.',
    },
    {
      t: `The ${t('valve', 'inlet valve')} feeds the ${t('icemaker', 'ice maker')}.`,
      cool: ['valve', 'icemaker'], flows: ['fWater'], view: 'top',
      s: 'Change the filter every six months.',
    },
  ],
  steam: [
    {
      t: `Doors, ${t('gasket', 'gaskets')} and the ${t('grille', 'grille')} first.`,
      glow: ['gasket', 'grille'], view: 'front',
      s: 'A blocked grille cooks the compressor.',
    },
    {
      t: `Then the ${t('coil', 'condenser coil')} and ${t('condfan', 'fan')}.`,
      glow: ['coil', 'condfan'], view: 'top',
      s: 'Dust and grease settle up here.',
    },
    {
      t: `Frost on the freezer back wall: the ${t('evap', 'evaporator fan and defrost')}.`,
      glow: ['evap'], view: 'front',
      s: 'Panel off to see it.',
    },
    {
      t: `Then the ${t('relay', 'relay')} or ${t('inverter', 'inverter board')}, then the ${t('compressor', 'compressor')}.`,
      glow: ['relay', 'inverter', 'compressor'], view: 'top',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Compressor, evaporator, condenser, ice maker. Tap any part, or see how we check a built-in that runs warm.',
    brewsc: 'That is a fridge after years of use. Turn the mode off to compare.',
    steam: 'Doors and grille, condenser, defrost, then the compressor controls. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your JennAir is doing. Red is what we check first, blue is next.',
    items: {
      warm: {
        t: 'Both sides warm',
        s: ['coil', 'condfan', 'relay', 'inverter'],
        u: 'A dusty coil, a stopped fan, or the start controls.',
        c: 'Check nothing blocks the top grille.',
      },
      fresh: {
        t: 'Fridge warm, freezer cold',
        s: ['evap'],
        u: 'The evaporator fan or a defrost fault.',
        c: 'Look for frost on the freezer back wall.',
      },
      ice: {
        t: 'No ice or water',
        s: ['valve', 'icemaker'],
        u: 'The inlet valve or the ice maker.',
        c: 'Replace an old filter; check the water supply.',
      },
      click: {
        t: 'Clicks, won\'t cool',
        s: ['relay', 'inverter', 'compressor'],
        u: 'The start relay or inverter, then the compressor.',
        c: 'Note how often it clicks.',
      },
      noise: {
        t: 'Whine or thumping',
        s: ['condfan', 'evap'],
        u: 'A worn fan motor or a damaged fan blade.',
        c: 'Note whether it comes from the top or inside.',
      },
      drawer: {
        t: 'Produce wilts fast',
        s: ['crispers'],
        u: 'The humidity sensor or drawer seal.',
        c: 'Check the drawer setting.',
      },
    },
  },
};
