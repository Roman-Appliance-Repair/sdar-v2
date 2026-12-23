// Amana top-freezer refrigerator (the ART/ATB volume platform). Three generated pictures with no brand
// marks: the cabinet with both doors open (served x 260–970, y 90–990), the freezer with the rear panel
// off (x 100–930, y 100–930) and the machine compartment from behind (x 240–780, y 0–900; relay label
// blurred). Facts from brands/amana-refrigerator-repair and refrigerator-repair/amana-not-cooling;
// prices at the higher of our refrigerator ranges (owner ruling 2026-12-23).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const amanaRefrigerator: CutawayData = {
  slug: 'amana-refrigerator',
  scope: 'amr',
  imgPrefix: 'amana-refrigerator',
  figLabel: 'FIG. 01 · Amana top-freezer refrigerator: both doors open, the freezer with the back panel off, and the machine compartment',
  views: [
    {
      key: 'front', label: 'Front · doors open',
      alt: 'A white top-freezer refrigerator with both doors open: the freezer on top with an ice tray and the air vent on its back wall, the cold control housing with a light at the top of the fresh-food section, glass shelves, two crisper drawers, door bins and the gray door gaskets.',
      baseImage: '/images/guides/amana-refrigerator/cutaway-front',
      baseSize: [1065, 1350],
      viewBox: [260, 90, 710, 900],
      hidden: [
        { id: 'pAir', d: 'M465,240 C465,300 465,360 463,420' },
      ],
      flows: [
        { id: 'fAir', cls: 'cold', href: 'pAir' },
      ],
      shapes: [
        '<polygon data-part="freezer" points="290,140 635,140 635,365 290,365"/>',
        '<polygon data-part="bins" points="630,545 885,545 885,770 630,770"/>',
        '<polygon data-part="shelves" points="305,525 630,525 630,625 305,625"/>',
        '<polygon data-part="crispers" points="302,715 628,715 628,870 302,870"/>',
        '<polygon data-part="gasket" points="905,372 948,372 948,975 905,975"/>',
        '<polygon data-part="vent" points="408,208 522,208 522,262 408,262"/>',
        '<polygon data-part="tray" points="322,258 484,258 484,280 322,280"/>',
        '<polygon data-part="control" points="418,406 508,406 508,462 418,462"/>',
        '<polygon data-part="grille" points="280,900 630,900 630,940 280,940"/>',
      ].join('\n'),
      anchor: {
        freezer: [340, 320], bins: [760, 650], shelves: [360, 575], crispers: [465, 800], gasket: [926, 680], vent: [465, 235], tray: [400, 269], control: [463, 434], grille: [455, 920],
      },
    },
    {
      key: 'freezer', label: 'Freezer · back panel off',
      alt: 'The freezer of a top-freezer refrigerator with the rear panel removed: the finned evaporator coil across the back wall, the evaporator fan with a black blade at the top right, a round defrost thermostat clipped to the coil tube, the defrost heater along the bottom of the coil and the drain opening below it.',
      baseImage: '/images/guides/amana-refrigerator/cutaway-freezer',
      baseSize: [1245, 1245],
      viewBox: [100, 100, 830, 830],
      hidden: [
        { id: 'pFan', d: 'M700,300 C640,380 560,420 460,440' },
        { id: 'pMelt', d: 'M515,770 C515,790 515,800 515,815' },
      ],
      flows: [
        { id: 'fFan', cls: 'cold', href: 'pFan' },
        { id: 'fMelt', cls: 'cold', href: 'pMelt' },
      ],
      shapes: [
        '<polygon data-part="evap" points="212,360 815,360 815,718 212,718"/>',
        '<polygon data-part="evapfan" points="635,168 792,168 792,326 635,326"/>',
        '<polygon data-part="dthermo" points="558,322 632,322 632,392 558,392"/>',
        '<polygon data-part="heater" points="215,718 815,718 815,778 215,778"/>',
        '<polygon data-part="drain" points="452,786 578,786 578,832 452,832"/>',
      ].join('\n'),
      anchor: {
        evap: [400, 540], evapfan: [713, 247], dthermo: [595, 357], heater: [300, 748], drain: [515, 809],
      },
    },
    {
      key: 'machine', label: 'Back · machine compartment',
      alt: 'The back of a refrigerator pulled from the wall with the lower access panel off: the black condenser coil on the back of the cabinet, the condenser fan, the white drain pan above the black compressor, and the start relay on the side of the compressor.',
      baseImage: '/images/guides/amana-refrigerator/cutaway-machine',
      baseSize: [810, 1350],
      viewBox: [240, 0, 540, 900],
      hidden: [
        { id: 'pHeat', d: 'M560,700 C540,560 520,420 500,300' },
      ],
      flows: [
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
      ],
      shapes: [
        '<polygon data-part="coil" points="280,10 725,10 725,305 280,305"/>',
        '<polygon data-part="cfan" points="300,408 460,408 460,650 300,650"/>',
        '<polygon data-part="pan" points="385,455 760,455 760,560 385,560"/>',
        '<polygon data-part="compressor" points="495,560 700,560 700,782 495,782"/>',
        '<polygon data-part="relay" points="392,648 495,648 495,770 392,770"/>',
      ].join('\n'),
      anchor: {
        coil: [500, 160], cfan: [370, 530], pan: [570, 505], compressor: [600, 670], relay: [443, 710],
      },
    },
  ],
  controls: { start: 'Run it', steam: 'Not cooling', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Cold air' },
    { cls: 'h', text: 'Heat out' },
  ],
  idle: 'Tap any part on any of the three pictures, or press Run it and follow the cold.',
  lead: 'Two walk-throughs: how an Amana keeps cold, and the order our techs check one that runs but stays warm.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years of use.',
  },
  scale: {
    part: 'gasket',
    on: 'Years-later mode: tap the door gasket, the condenser coil, the evaporator or the evaporator fan to see good next to years without care.',
    off: 'Back to a well-kept refrigerator.',
  },
  negParts: ['gasket', 'coil', 'evap', 'evapfan'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    gasket: 'Torn, flattened and moldy. Warm air leaks in.',
    coil: 'Matted with dust and pet hair. It can\'t shed heat.',
    evap: 'A solid block of ice. No air gets through.',
    evapfan: 'Blade frozen in ice. Cold freezer, warm fridge.',
  },
  parts: {
    freezer: {
      c: 'Freezer',
      n: 'Freezer compartment',
      b: 'The coil behind its back wall cools both sections.',
      w: 'Frost on the back wall: a defrost problem.',
    },
    vent: {
      c: 'Freezer · you can check',
      n: 'Air vent',
      b: 'Where the fan blows cold air out.',
      w: 'Keep it clear of food.',
    },
    tray: {
      c: 'Freezer',
      n: 'Ice tray',
      b: 'No ice maker on many top-freezers.',
      w: 'An add-on ice maker module runs $280 to $440.',
    },
    control: {
      c: 'Fresh food · you can check',
      n: 'Cold control',
      b: 'Sets how hard the compressor runs.',
      w: 'Bumped dial first; a failed control $180 to $280.',
    },
    shelves: {
      c: 'Fresh food',
      n: 'Shelves',
      b: 'Cold air sinks down from the vent.',
      w: 'Overpacked shelves block the air.',
    },
    crispers: {
      c: 'Fresh food',
      n: 'Crisper drawers',
      b: 'Keep produce humid.',
      w: 'Water under them: a blocked defrost drain.',
    },
    bins: {
      c: 'Door',
      n: 'Door bins',
      b: 'The warmest spot in the fridge.',
      w: 'Keep milk on a shelf, not here.',
    },
    gasket: {
      c: 'Door · you can check',
      n: 'Door gasket',
      b: 'Seals the door.',
      w: 'Torn or flattened, often at 6 to 8 years in rentals: $220 to $380.',
    },
    grille: {
      c: 'Front · you can check',
      n: 'Toe grille',
      b: 'Lets the machine compartment breathe.',
      w: 'Vacuum behind it with the coils.',
    },
    evap: {
      c: 'Freezer · technician',
      n: 'Evaporator',
      b: 'The cold coil behind the freezer wall.',
      w: 'Iced solid: the defrost system has stopped.',
    },
    evapfan: {
      c: 'Freezer · technician',
      n: 'Evaporator fan',
      b: 'Pushes cold air into the fridge.',
      w: 'Cold freezer, warm fridge: the classic. $260 to $460.',
    },
    dthermo: {
      c: 'Freezer · technician',
      n: 'Defrost thermostat',
      b: 'Lets the heater run while the coil is cold.',
      w: 'Failed open: frost builds up. $260 to $400.',
    },
    heater: {
      c: 'Freezer · technician',
      n: 'Defrost heater',
      b: 'Melts frost off the coil a few times a day.',
      w: 'Iced coil with a good thermostat: $440 to $680.',
    },
    drain: {
      c: 'Freezer · technician',
      n: 'Defrost drain',
      b: 'Takes melt water to the pan.',
      w: 'Frozen shut: ice on the freezer floor. $200 to $300.',
    },
    coil: {
      c: 'Back · you can check',
      n: 'Condenser coil',
      b: 'Sheds the heat pulled from inside.',
      w: 'Clean it once a year. Clean and check $150 to $280.',
    },
    cfan: {
      c: 'Back · technician',
      n: 'Condenser fan',
      b: 'Cools the compressor and coil.',
      w: 'Stopped: hot compressor, warm fridge. $290 to $520.',
    },
    pan: {
      c: 'Back',
      n: 'Drain pan',
      b: 'Melt water evaporates here.',
      w: 'Smell from the back: clean it.',
    },
    compressor: {
      c: 'Back · technician',
      n: 'Compressor',
      b: 'Pumps the refrigerant.',
      w: 'On a 10-year-plus Amana, $900 to $1,500 can beat the value of the fridge. We tell you straight.',
    },
    relay: {
      c: 'Back · technician',
      n: 'Start relay',
      b: 'Starts the compressor.',
      w: 'Clicking every few minutes, no cooling: $180 to $280.',
    },
  },
  brew: [
    {
      t: `The ${t('relay', 'start relay')} kicks on the ${t('compressor', 'compressor')}.`,
      cool: ['relay', 'compressor', 'cfan'], view: 'machine',
      s: 'Clicking means the relay.',
    },
    {
      t: `Cold refrigerant chills the ${t('evap', 'evaporator')}; the ${t('evapfan', 'fan')} blows air across it.`,
      sc: 'Iced coil: no air.',
      cool: ['evap', 'evapfan'], flows: ['fFan'], view: 'freezer',
      s: 'The fan feeds both sections.',
    },
    {
      t: `Air comes out the ${t('vent', 'vent')} and down into the fridge, set by the ${t('control', 'cold control')}.`,
      cool: ['vent', 'freezer', 'control', 'shelves', 'crispers'], flows: ['fAir'], view: 'front',
      s: 'The gasket keeps it in.',
    },
    {
      t: `Heat leaves through the ${t('coil', 'condenser coil')} on the back.`,
      sc: 'Dusty coils: a hot, tired compressor.',
      cool: ['coil', 'cfan', 'pan'], flows: ['fHeat'], view: 'machine',
      s: 'Clean it once a year.',
    },
    {
      t: `A few times a day the ${t('heater', 'heater')} melts the frost; water runs down the ${t('drain', 'drain')}.`,
      cool: ['heater', 'dthermo', 'drain'], flows: ['fMelt'], view: 'freezer',
      s: 'Then cooling starts again.',
    },
  ],
  steam: [
    {
      t: `First the ${t('coil', 'condenser coil')} and the ${t('cfan', 'condenser fan')}.`,
      glow: ['coil', 'cfan'], view: 'machine',
      s: 'The cheapest fix first.',
    },
    {
      t: `Then the ${t('relay', 'start relay')}.`,
      glow: ['relay'], view: 'machine',
      s: 'Clicking at the back.',
    },
    {
      t: `Then the ${t('evapfan', 'evaporator fan')} and frost on the ${t('evap', 'coil')}.`,
      glow: ['evapfan', 'evap'], view: 'freezer',
      s: 'Cold freezer, warm fridge.',
    },
    {
      t: `Then the ${t('heater', 'defrost heater')} and ${t('dthermo', 'thermostat')}.`,
      glow: ['heater', 'dthermo'], view: 'freezer',
      s: 'Only then the sealed system.',
    },
  ],
  done: {
    brew: 'Compressor, coil, fan, air, defrost. Tap any part, or see the order we check an Amana that won\'t cool.',
    brewsc: 'That is an Amana after years without care. Turn the mode off to compare.',
    steam: 'Coils, relay, fan, defrost. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Amana refrigerator is doing. Red is what we check first, blue is next.',
    items: {
      warm: {
        t: 'Fridge warm, freezer cold',
        s: ['evapfan', 'evap', 'heater'],
        u: 'Fan or a frosted coil.',
        c: 'Listen for the fan with the freezer door open.',
      },
      both: {
        t: 'Both sections warm',
        s: ['coil', 'cfan', 'relay', 'compressor'],
        u: 'Coils, fan, relay, then compressor.',
        c: 'Clean the coils.',
      },
      click: {
        t: 'Clicking, not cooling',
        s: ['relay', 'compressor'],
        u: 'Start relay.',
        c: 'Unplug for a minute, then plug in.',
      },
      frost: {
        t: 'Frost on the freezer wall',
        s: ['heater', 'dthermo', 'evap'],
        u: 'Defrost system.',
        c: 'Check the door closes on the gasket.',
      },
      water: {
        t: 'Water under the crispers',
        s: ['drain', 'crispers'],
        u: 'Blocked defrost drain.',
        c: 'Mop it; the drain needs a tech.',
      },
      runs: {
        t: 'Runs all the time',
        s: ['gasket', 'coil', 'control'],
        u: 'Gasket, coils or control.',
        c: 'Close the door on a dollar bill: it should hold.',
      },
      freeze: {
        t: 'Freezes food in the fridge',
        s: ['control', 'vent'],
        u: 'Cold control.',
        c: 'Turn the dial back a step.',
      },
      noise: {
        t: 'Buzzing or rattling',
        s: ['evapfan', 'cfan', 'pan'],
        u: 'A fan or a loose pan.',
        c: 'Note whether it is inside or behind.',
      },
    },
  },
};
