// Kenmore bottom-freezer refrigerator. Kenmore is a Sears house brand built by other makers (the model
// prefix says which: 106/110/596/562 Whirlpool, 253/417 Frigidaire, 795/796 LG, 363/364 GE, 401/402
// Samsung), so the guide shows the parts every bottom-freezer shares and points at the model sticker.
// Three generated pictures with no brand marks: the front with the fresh-food door open (served x
// 300–900, y 50–980), the freezer with the drawer out and the back panel off (x 85–945, y 85–955) and the
// machine compartment (x 90–1120, y 180–740; the compressor label blurred). Facts from our Kenmore
// refrigerator pages; prices from refrigerator-repair and refrigerator-repair/not-cooling.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const kenmoreRefrigerator: CutawayData = {
  slug: 'kenmore-refrigerator',
  scope: 'kmr',
  imgPrefix: 'kenmore-refrigerator',
  figLabel: 'FIG. 01 · Kenmore bottom-freezer refrigerator: the fresh-food side, the freezer with the back panel off, and the machine compartment',
  views: [
    {
      key: 'fridge', label: 'Front · door open',
      alt: 'A white bottom-freezer refrigerator with the upper door open: a round air outlet at the top of the back wall, glass shelves, a blank white model sticker on the left inner wall, a temperature dial, two clear crisper drawers, door bins and the door gasket on the open door, and the freezer drawer below.',
      baseImage: '/images/guides/kenmore-refrigerator/cutaway-fridge',
      baseSize: [900, 1395],
      viewBox: [300, 50, 600, 930],
      hidden: [
        { id: 'pAir', d: 'M500,190 C500,260 470,330 470,420' },
      ],
      flows: [
        { id: 'fAir', cls: 'cold', href: 'pAir' },
      ],
      shapes: [
        '<polygon data-part="shelves" points="365,200 640,200 640,465 365,465"/>',
        '<polygon data-part="outlet" points="455,128 548,128 548,192 455,192"/>',
        '<polygon data-part="sticker" points="370,338 457,338 457,397 370,397"/>',
        '<polygon data-part="dial" points="482,418 528,418 528,452 482,452"/>',
        '<polygon data-part="crisper" points="365,470 640,470 640,588 365,588"/>',
        '<polygon data-part="bins" points="640,105 818,105 818,650 640,650"/>',
        '<path data-part="gasket" fill-rule="evenodd" d="M630,70 H872 V682 H630 Z M650,92 V660 H850 V92 Z"/>',
        '<polygon data-part="drawer" points="315,620 690,620 690,962 315,962"/>',
      ].join('\n'),
      anchor: {
        shelves: [600, 260], outlet: [501, 160], sticker: [413, 367], dial: [505, 435], crisper: [500, 530], bins: [730, 330], gasket: [861, 400], drawer: [500, 800],
      },
    },
    {
      key: 'freezer', label: 'Freezer · back panel off',
      alt: 'The freezer of a bottom-freezer refrigerator with the drawer out and the rear panel removed: a round black evaporator fan in a white shroud at the upper right, an aluminum finned evaporator coil with copper bends across the back, a small round defrost thermostat clipped to a tube, a black defrost heater along the bottom of the coil, and a white drain trough beneath it.',
      baseImage: '/images/guides/kenmore-refrigerator/cutaway-freezer',
      baseSize: [1290, 1305],
      viewBox: [85, 85, 860, 870],
      hidden: [
        { id: 'pUp', d: 'M670,270 C670,200 600,150 500,120' },
        { id: 'pMelt', d: 'M500,680 C500,700 505,720 505,745' },
      ],
      flows: [
        { id: 'fUp', cls: 'cold', href: 'pUp' },
        { id: 'fMelt', cls: 'hot', href: 'pMelt' },
      ],
      shapes: [
        '<polygon data-part="box" points="115,130 910,130 910,880 115,880"/>',
        '<polygon data-part="evapfan" points="545,175 805,175 805,380 545,380"/>',
        '<polygon data-part="evaporator" points="250,380 768,380 768,655 250,655"/>',
        '<polygon data-part="dthermo" points="362,522 408,522 408,582 362,582"/>',
        '<polygon data-part="heater" points="245,655 742,655 742,692 245,692"/>',
        '<polygon data-part="drain" points="210,695 808,695 808,782 210,782"/>',
      ].join('\n'),
      anchor: {
        box: [180, 800], evapfan: [670, 275], evaporator: [600, 470], dthermo: [385, 552], heater: [500, 674], drain: [500, 740],
      },
    },
    {
      key: 'machine', label: 'Back · machine compartment',
      alt: 'The lower back of a refrigerator with the cover off: a white drain pan across the top, a black compressor on the left with a white start relay box on its side, a small black condenser fan in a metal bracket in the middle, a black wire condenser coil on the right, and a brass water inlet valve with clear tubing at the lower right.',
      baseImage: '/images/guides/kenmore-refrigerator/cutaway-machine',
      baseSize: [1545, 840],
      viewBox: [90, 180, 1030, 560],
      hidden: [
        { id: 'pHot', d: 'M440,470 C520,440 700,420 800,420' },
        { id: 'pBlow', d: 'M630,510 C700,510 760,510 800,500' },
        { id: 'pWater', d: 'M990,640 C900,680 600,690 300,680' },
      ],
      flows: [
        { id: 'fHot', cls: 'hot', href: 'pHot' },
        { id: 'fBlow', cls: 'vent', href: 'pBlow' },
        { id: 'fWater', cls: 'cold', href: 'pWater' },
      ],
      shapes: [
        '<polygon data-part="drainpan" points="165,255 815,255 815,352 165,352"/>',
        '<polygon data-part="compressor" points="205,360 472,360 472,682 205,682"/>',
        '<polygon data-part="relay" points="198,500 332,500 332,608 198,608"/>',
        '<polygon data-part="condfan" points="505,360 755,360 755,665 505,665"/>',
        '<polygon data-part="condenser" points="788,290 1042,290 1042,692 788,692"/>',
        '<polygon data-part="valve" points="922,585 1052,585 1052,702 922,702"/>',
      ].join('\n'),
      anchor: {
        drainpan: [490, 300], compressor: [400, 430], relay: [265, 555], condfan: [630, 510], condenser: [880, 450], valve: [985, 640],
      },
    },
  ],
  controls: { start: 'Run it', steam: 'Fridge warm', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Cold air and water' },
    { cls: 'h', text: 'Heat' },
    { cls: 'v', text: 'Airflow at the back' },
  ],
  idle: 'Tap any part on any of the three pictures, or run it and follow the cold from the coil in the freezer up to the fresh-food side.',
  lead: 'Two walk-throughs: how a bottom-freezer cools both sections with one coil, and the order our techs check one whose fresh-food side is warm.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years without care.',
  },
  scale: {
    part: 'evaporator',
    on: 'Years-later mode: tap the door gasket, the evaporator, the condenser or the condenser fan to see good next to years without care.',
    off: 'Back to a well-kept refrigerator.',
  },
  negParts: ['gasket', 'evaporator', 'condenser', 'condfan'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    gasket: 'Torn at the corner and mildewed. Warm air leaks in, frost builds, the compressor never rests.',
    evaporator: 'Locked in ice. No air passes, and the fresh-food side warms first.',
    condenser: 'Choked with dust and pet hair. The heat can\'t get out and cooling fades.',
    condfan: 'Caked blade, one tip chipped. It spins slow or not at all.',
  },
  parts: {
    shelves: {
      c: 'Fresh food',
      n: 'Fresh-food section',
      b: 'Cooled by air from the freezer coil below.',
      w: 'Warm here, freezer fine: airflow, not the compressor, in most cases.',
    },
    outlet: {
      c: 'Airflow · you can check',
      n: 'Air outlet',
      b: 'Where cold air from the freezer comes into the fresh-food side.',
      w: 'Keep food from blocking it.',
    },
    sticker: {
      c: 'Model number · you can check',
      n: 'Model sticker',
      b: 'The first three digits say who built your Kenmore.',
      w: '106, 110, 596, 562 Whirlpool; 253, 417 Frigidaire; 795, 796 LG; 363, 364 GE; 401, 402 Samsung.',
    },
    dial: {
      c: 'Controls · you can check',
      n: 'Temperature control',
      b: 'Sets how cold the cabinet runs.',
      w: 'Check it wasn\'t bumped before you call.',
    },
    crisper: {
      c: 'Fresh food',
      n: 'Crisper drawers',
      b: 'Humidity drawers at the bottom of the fresh-food side.',
      w: 'Water under them: often a blocked defrost drain.',
    },
    bins: {
      c: 'Door',
      n: 'Door bins',
      b: 'The warmest place in the fridge.',
      w: 'Keep milk on a shelf, not here.',
    },
    gasket: {
      c: 'Door · you can check',
      n: 'Door gasket',
      b: 'The magnetic seal around the door.',
      w: 'A dollar bill should drag when you close the door on it. Replacement $200 to $380.',
    },
    drawer: {
      c: 'Freezer',
      n: 'Freezer drawer',
      b: 'Pulls out; the coil sits behind its back wall.',
      w: 'Drawer won\'t close flush: frost or a bent slide.',
    },
    box: {
      c: 'Freezer',
      n: 'Freezer compartment',
      b: 'The coldest section, with the cooling coil behind its back panel.',
      w: 'Heavy frost on the back panel: a defrost fault.',
    },
    evapfan: {
      c: 'Airflow · technician',
      n: 'Evaporator fan',
      b: 'Pushes air across the coil and up to the fresh-food side.',
      w: 'Freezer cold, fridge warm is the classic sign. $260 to $460.',
    },
    evaporator: {
      c: 'Cooling',
      n: 'Evaporator',
      b: 'The one cold coil, behind the freezer back panel.',
      w: 'A solid block of ice means the defrost isn\'t working.',
    },
    dthermo: {
      c: 'Defrost · technician',
      n: 'Defrost thermostat',
      b: 'Ends defrost once the coil is clear.',
      w: 'Fails open and defrost never runs: $260 to $400.',
    },
    heater: {
      c: 'Defrost · technician',
      n: 'Defrost heater',
      b: 'Melts the frost a few times a day.',
      w: 'Burnt out: ice builds on the coil. $440 to $680.',
    },
    drain: {
      c: 'Defrost · technician',
      n: 'Defrost drain',
      b: 'Carries the melt water down to the pan at the back.',
      w: 'Blocked: water under the crispers or on the floor. Clearing $200 to $300.',
    },
    drainpan: {
      c: 'Defrost · you can check',
      n: 'Drain pan',
      b: 'Catches melt water; warmth from below evaporates it.',
      w: 'Clean it if it smells.',
    },
    compressor: {
      c: 'Cooling · technician',
      n: 'Compressor',
      b: 'Pumps the refrigerant through both coils.',
      w: 'Mid-tier replacement $800 to $1,200, so everything else gets checked first.',
    },
    relay: {
      c: 'Cooling · technician',
      n: 'Start relay',
      b: 'Kicks the compressor on.',
      w: 'Clicks every few minutes, compressor never runs: often the relay.',
    },
    condfan: {
      c: 'Cooling · technician',
      n: 'Condenser fan',
      b: 'Blows air over the condenser and the compressor.',
      w: 'Stopped or slow: cooling fades. $290 to $520.',
    },
    condenser: {
      c: 'Cooling · you can check',
      n: 'Condenser coil',
      b: 'Sheds the heat pulled out of the cabinet.',
      w: 'Vacuum it, unplugged, once a year. Professional cleaning $150 to $280.',
    },
    valve: {
      c: 'Water · technician',
      n: 'Water inlet valve',
      b: 'Feeds the ice maker on models that have one.',
      w: 'No ice or a drip behind the fridge: one of the easier repairs.',
    },
  },
  brew: [
    {
      t: `The ${t('compressor', 'compressor')} runs; the ${t('condfan', 'fan')} blows its heat across the ${t('condenser', 'condenser')}.`,
      sc: 'A dusty coil: the heat stays in.',
      cool: ['compressor', 'relay', 'condfan', 'condenser'], flows: ['fHot', 'fBlow'], view: 'machine',
      s: 'At the back, near the floor.',
    },
    {
      t: `The ${t('evaporator', 'evaporator')} goes cold; the ${t('evapfan', 'fan')} sends that air up.`,
      sc: 'Iced coil: no air passes.',
      cool: ['evaporator', 'evapfan', 'box'], flows: ['fUp'], view: 'freezer',
      s: 'One coil cools both sections.',
    },
    {
      t: `Cold air comes in at the ${t('outlet', 'outlet')} and sinks past the ${t('shelves', 'shelves')}.`,
      sc: 'A torn gasket lets warm air in.',
      cool: ['outlet', 'shelves', 'crisper', 'gasket'], flows: ['fAir'], view: 'fridge',
      s: 'Set by the dial.',
    },
    {
      t: `A few times a day the ${t('heater', 'heater')} melts the frost; water runs down the ${t('drain', 'drain')}.`,
      sc: 'A dead heater: ice builds.',
      cool: ['heater', 'dthermo', 'drain'], flows: ['fMelt'], view: 'freezer',
      s: 'Then to the pan at the back.',
    },
  ],
  steam: [
    {
      t: `Read the ${t('sticker', 'model sticker')}: the prefix tells us who built it.`,
      glow: ['sticker'], view: 'fridge',
      s: 'Parts and patterns follow the maker.',
    },
    {
      t: `Look at the back: ${t('condenser', 'condenser')} clean, ${t('condfan', 'fan')} spinning?`,
      glow: ['condenser', 'condfan'], view: 'machine',
      s: 'Fan $290 to $520.',
    },
    {
      t: `Freezer cold, fridge warm: the ${t('evapfan', 'evaporator fan')}.`,
      glow: ['evapfan'], view: 'freezer',
      s: '$260 to $460.',
    },
    {
      t: `Ice on the ${t('evaporator', 'coil')}: the defrost ${t('heater', 'heater')} or ${t('dthermo', 'thermostat')}.`,
      glow: ['evaporator', 'heater', 'dthermo'], view: 'freezer',
      s: 'Heater $440 to $680.',
    },
  ],
  done: {
    brew: 'Compressor, coil, fan, outlet, defrost. Tap any part, or see the order we check a warm fresh-food side.',
    brewsc: 'That is a refrigerator after years without a coil cleaning or a new gasket. Turn the mode off to compare.',
    steam: 'Model prefix, the back, the fan, the defrost: cheapest and most likely first. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Kenmore is doing. Red is what we check first, blue is next.',
    items: {
      warm: {
        t: 'Fridge warm, freezer cold',
        s: ['evapfan', 'evaporator', 'heater'],
        u: 'Evaporator fan, then frost on the coil.',
        c: 'Listen for the fan inside the freezer.',
      },
      both: {
        t: 'Both sections warm',
        s: ['condfan', 'condenser', 'relay', 'compressor'],
        u: 'Condenser fan, dusty coil, relay.',
        c: 'Vacuum the coil, unplugged.',
      },
      frost: {
        t: 'Frost on the freezer back',
        s: ['heater', 'dthermo'],
        u: 'Defrost heater or thermostat.',
        c: 'Check the gasket seals.',
      },
      water: {
        t: 'Water under the crispers',
        s: ['drain'],
        u: 'Blocked defrost drain.',
        c: 'Towels down; call before it freezes over.',
      },
      runs: {
        t: 'Runs all the time',
        s: ['gasket', 'condenser'],
        u: 'Leaky gasket or dirty coil.',
        c: 'Dollar-bill test on the door.',
      },
      click: {
        t: 'Clicks, won\'t cool',
        s: ['relay', 'compressor'],
        u: 'Start relay, then the compressor.',
        c: 'Note how often it clicks.',
      },
      noise: {
        t: 'Noisy at the back',
        s: ['condfan', 'evapfan'],
        u: 'A fan blade hitting ice or dirt.',
        c: 'Note where the noise comes from.',
      },
      ice: {
        t: 'No ice / drip at the back',
        s: ['valve'],
        u: 'Water inlet valve or supply.',
        c: 'Check the supply valve is open.',
      },
    },
  },
};
