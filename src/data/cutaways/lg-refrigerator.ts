// LG French-door refrigerator (LFXS / LRMV families). Front with both doors open: ice compartment at the
// top of the left door side, the water filter in the top right corner of the fridge ceiling, an InstaView
// door-in-door glass panel on the right door, crispers and a full-width pantry drawer, bottom freezer
// drawer. Freezer drawer opened with the rear panel off: the evaporator coil, the evaporator fan above
// it, a defrost sensor clipped to the coil, the defrost heater along its bottom and the drain trough.
// Machine compartment at the lower back: the horizontal linear (inverter) compressor, a drain pan above
// it, the condenser coil, the condenser fan, the inverter board, and the water inlet valve. Codes from
// services/refrigerator-repair/lg-error-codes (FF, IF, CF, dH, CL vs CL-E/CH-E), ice-maker facts from
// lg-ice-maker-not-working (filter 6 months, freezer below 19°F, Test button), the compressor warranty
// from lg-not-cooling, prices from brands/lg-refrigerator-repair. Three generated pictures with no
// brand marks: front (896x1200 grid, served x 70–830, y 170–760), freezer (1024 grid, served x 200–840,
// y 140–620) and the machine compartment (1200x896 grid, served x 100–1100, y 420–800; board sticker
// blurred).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const lgRefrigerator: CutawayData = {
  slug: 'lg-refrigerator',
  scope: 'lgr',
  imgPrefix: 'lg-refrigerator',
  figLabel: 'FIG. 01 · LG French-door refrigerator: the front, the freezer with its back panel off, and the machine compartment',
  views: [
    {
      key: 'front', label: 'Front · doors open',
      alt: 'Stainless French-door refrigerator with both doors open and an empty lit interior: an ice compartment box at the top left, an ice and water dispenser housing on the inside of the left door, a round water filter in the top right corner of the ceiling, a tinted glass door-in-door panel with bins on the right door, glass shelves, two crisper drawers, and a full-width pantry drawer.',
      baseImage: '/images/guides/lg-refrigerator/cutaway-front',
      baseSize: [1140, 885],
      viewBox: [70, 170, 760, 590],
      hidden: [
        { id: 'pVent', d: 'M445,290 C445,360 440,440 445,530' },
        { id: 'pWater', d: 'M595,280 C520,300 400,300 300,300' },
      ],
      flows: [
        { id: 'fVent', cls: 'cold', href: 'pVent' },
        { id: 'fWater', cls: 'cold', href: 'pWater' },
      ],
      shapes: [
        '<polygon data-part="icemaker" points="258,228 338,228 338,352 258,352"/>',
        '<polygon data-part="dispenser" points="152,352 288,352 288,445 152,445"/>',
        '<polygon data-part="filter" points="566,226 624,226 624,294 566,294"/>',
        '<polygon data-part="vents" points="385,260 510,260 510,284 385,284"/>',
        '<polygon data-part="instaview" points="652,242 752,242 752,648 652,648"/>',
        '<polygon data-part="crisper" points="266,548 618,548 618,642 266,642"/>',
        '<polygon data-part="pantry" points="268,648 628,648 628,714 268,714"/>',
        '<polygon data-part="gasket" points="114,212 142,212 142,748 114,748"/>',
      ].join('\n'),
      anchor: {
        icemaker: [298, 290], dispenser: [220, 398], filter: [595, 260], vents: [447, 272], instaview: [702, 445],
        crisper: [442, 595], pantry: [448, 681], gasket: [128, 480],
      },
    },
    {
      key: 'freezer', label: 'Freezer · back panel off',
      alt: 'Bottom freezer drawer of a French-door refrigerator pulled open with the rear wall panel removed: a wide finned evaporator coil with copper bends across the back, a round black fan in a white housing above it, a small black sensor clipped to the coil, a drain trough under the coil, and the white drawer liner below.',
      baseImage: '/images/guides/lg-refrigerator/cutaway-freezer',
      baseSize: [960, 720],
      viewBox: [200, 140, 640, 480],
      hidden: [
        { id: 'pFz', d: 'M505,320 C505,280 505,240 505,210' },
        { id: 'pMelt', d: 'M400,560 C450,585 560,590 620,575' },
      ],
      flows: [
        { id: 'fFz', cls: 'cold', href: 'pFz' },
        { id: 'fMelt', cls: 'hot', href: 'pMelt' },
      ],
      shapes: [
        '<polygon data-part="evapfan" points="440,240 640,240 640,325 440,325"/>',
        '<polygon data-part="evaporator" points="302,330 720,330 720,528 302,528"/>',
        '<polygon data-part="sensor" points="494,380 546,380 546,428 494,428"/>',
        '<polygon data-part="defrost" points="302,528 720,528 720,560 302,560"/>',
        '<polygon data-part="drain" points="286,562 748,562 748,610 286,610"/>',
      ].join('\n'),
      anchor: {
        evapfan: [508, 282], evaporator: [600, 450], sensor: [520, 404], defrost: [510, 544], drain: [517, 588],
      },
    },
    {
      key: 'machine', label: 'Back · machine compartment',
      alt: 'Lower back of a refrigerator with the rear cover off: a water inlet valve with a braided supply hose on the left, a black horizontal capsule-shaped compressor on rubber mounts, a white plastic drain pan above it, a compact black condenser coil, a round black condenser fan in a shroud, and a gray inverter board box with a wiring harness on the right.',
      baseImage: '/images/guides/lg-refrigerator/cutaway-machine',
      baseSize: [1500, 570],
      viewBox: [100, 420, 1000, 380],
      hidden: [
        { id: 'pAir', d: 'M995,560 C900,560 820,580 700,600' },
        { id: 'pHot', d: 'M610,560 C640,540 680,520 720,510' },
      ],
      flows: [
        { id: 'fAir', cls: 'vent', href: 'pAir' },
        { id: 'fHot', cls: 'hot', href: 'pHot' },
      ],
      shapes: [
        '<polygon data-part="inlet" points="130,468 218,468 218,545 130,545"/>',
        '<polygon data-part="drainpan" points="234,440 678,440 678,500 234,500"/>',
        '<polygon data-part="compressor" points="258,515 662,515 662,762 258,762"/>',
        '<polygon data-part="condenser" points="678,470 780,470 780,772 678,772"/>',
        '<polygon data-part="condfan" points="778,445 1002,445 1002,665 778,665"/>',
        '<polygon data-part="board" points="842,666 1002,666 1002,770 842,770"/>',
      ].join('\n'),
      anchor: {
        inlet: [174, 506], drainpan: [456, 470], compressor: [460, 638], condenser: [729, 620], condfan: [890, 555],
        board: [922, 718],
      },
    },
  ],
  controls: { start: 'Run a cooling cycle', steam: 'Freezer cold, fridge warm', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Cold air and water' },
    { cls: 'h', text: 'Heat' },
    { cls: 'v', text: 'Airflow at the back' },
  ],
  idle: 'Tap any part on any of the three pictures, or run a cooling cycle and follow the cold from the compressor to the shelves.',
  lead: 'Two walk-throughs: how an LG French-door makes cold and ice, and why the fridge side warms up while the freezer stays cold.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years of dust, frost and use.',
  },
  scale: {
    part: 'evaporator',
    on: 'Years-later mode: tap the condenser, the evaporator, the ice maker or the door gasket to see good next to years of use.',
    off: 'Back to a well-kept refrigerator.',
  },
  negParts: ['condenser', 'evaporator', 'icemaker', 'gasket'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    condenser: 'A condenser matted with dust and pet hair. The compressor runs hot and long and the whole box runs warm.',
    evaporator: 'An evaporator buried in frost because the defrost stopped. No air gets through, and the fridge side warms first.',
    icemaker: 'An ice compartment frosted over and a bin of fused ice. Often a door or seal letting warm, damp air in.',
    gasket: 'A gasket torn and folded over. Warm air leaks in, frost builds, and the compressor never rests.',
  },
  parts: {
    icemaker: {
      c: 'Ice · you can check',
      n: 'Ice maker',
      b: 'On most LG French-doors the ice maker sits in an insulated compartment at the top of the left side, with its own fan blowing freezer air into it.',
      w: 'IF is that ice fan, often frost-locked. A standard module typically fails at 6 to 8 years; Craft Ice has its own module, $380 to $560 with service.',
    },
    dispenser: {
      c: 'Ice · you can check',
      n: 'Ice and water dispenser',
      b: 'The chute and housing that deliver ice and water through the left door.',
      w: 'Water but no ice points up to the ice maker; no water and no ice points to the filter or the inlet valve.',
    },
    filter: {
      c: 'Water · you can check',
      n: 'Water filter',
      b: 'A cartridge near the top of the fridge section; the exact spot depends on the filter type. Every drop to the dispenser and the ice maker goes through it.',
      w: 'Good for about six months. An overdue filter is the single most common reason the ice slows down and then stops.',
    },
    vents: {
      c: 'Air · you can check',
      n: 'Air vents',
      b: 'Cold air from the freezer coil comes into the fridge through vents in the rear wall.',
      w: 'A packed shelf in front of them can make a healthy fridge run warm. Keep a hand\'s width clear.',
    },
    instaview: {
      c: 'Door · technician',
      n: 'InstaView Door-in-Door',
      b: 'A tinted glass panel in the outer door: knock twice and it lights up so you can see in without opening.',
      w: 'The seal between the glass layers can break down and fog it. Inner glass $480 to $780, the full door-in-door $680 to $1,100.',
    },
    crisper: {
      c: 'Storage · you can check',
      n: 'Crisper drawers',
      b: 'Humidity-controlled drawers at the bottom of the fridge.',
      w: 'Frozen produce in a crisper usually means the fridge is set too cold, or cold air is dumping in from a stuck damper.',
    },
    pantry: {
      c: 'Storage · you can check',
      n: 'Full-width pantry drawer',
      b: 'A wide drawer under the crispers, often with its own temperature setting.',
      w: 'If it runs warmer than the rest, check nothing is blocking the vent behind it.',
    },
    gasket: {
      c: 'Door · you can check',
      n: 'Door gaskets',
      b: 'The magnetic seals around each door and the freezer drawer.',
      w: 'A torn or folded gasket lets warm air in, frost builds, and the compressor runs without rest. Wipe them and check for gaps.',
    },
    evapfan: {
      c: 'Air · technician',
      n: 'Evaporator fan',
      b: 'Blows air across the freezer coil and up into the fridge compartment.',
      w: 'The classic freezer cold, fridge warm. FF on the panel: the motor failed or frost locked the blade. Typically $280 to $440.',
    },
    evaporator: {
      c: 'Cooling · technician',
      n: 'Evaporator coil',
      b: 'The cold coil behind the freezer wall. Everything that cools the food starts here.',
      w: 'Frost on it is normal; a solid block of ice means the defrost has failed.',
    },
    sensor: {
      c: 'Defrost · technician',
      n: 'Defrost sensor',
      b: 'Tells the control when the coil is clear so the defrost heater can stop.',
      w: 'A bad sensor stops the defrost as surely as a bad heater. Sensor codes on the panel need a technician.',
    },
    defrost: {
      c: 'Defrost · technician',
      n: 'Defrost heater',
      b: 'Runs along the bottom of the coil and melts the frost off a few times a day.',
      w: 'dH means the defrost isn\'t completing. Heater and thermostat work typically $320 to $480.',
    },
    drain: {
      c: 'Defrost · technician',
      n: 'Defrost drain',
      b: 'Carries the melt water from the coil down to the pan by the compressor.',
      w: 'A clogged drain freezes, ice builds under the coil, and water can show up under the crispers or on the floor.',
    },
    inlet: {
      c: 'Water · technician',
      n: 'Water inlet valve',
      b: 'Opens to send water to the dispenser and the ice maker.',
      w: 'A failing valve can drip into the unit or starve the ice maker. Typically $240 to $380.',
    },
    drainpan: {
      c: 'Defrost',
      n: 'Drain pan',
      b: 'Catches the defrost water; the heat from the compressor dries it off.',
      w: 'A pan that overflows points back up to the defrost drain or a leak.',
    },
    compressor: {
      c: 'Cooling · technician',
      n: 'Linear compressor',
      b: 'LG\'s inverter-driven linear compressor, with fewer moving parts than a standard one. It pumps the refrigerant through the system.',
      w: 'Models built 2014 to 2017 had a documented no-cooling defect. LG covers the linear/inverter compressor for 10 years on parts, so check your purchase date. Labor typically $400 to $650.',
    },
    condenser: {
      c: 'Cooling · you can check',
      n: 'Condenser coil',
      b: 'Sheds the heat the refrigerant picked up inside the box.',
      w: 'Dust on it makes everything run warm and long. Vacuum it a couple of times a year.',
    },
    condfan: {
      c: 'Cooling · technician',
      n: 'Condenser fan',
      b: 'Pulls air across the condenser and the compressor.',
      w: 'CF on the panel: the fan isn\'t sending its feedback signal. A failed one lets the compressor overheat.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Inverter board',
      b: 'Drives the linear compressor at variable speed.',
      w: 'Tested only after the fans, the defrost and the airflow check out. Control board work runs $380 to $600.',
    },
  },
  brew: [
    {
      t: `The ${t('compressor', 'linear compressor')} pumps refrigerant; the ${t('condfan', 'condenser fan')} and ${t('condenser', 'condenser')} shed its heat.`,
      sc: 'Dust on the condenser: the compressor runs hot and long.',
      glow: ['compressor', 'condenser'], cool: ['condfan'], flows: ['fAir', 'fHot'], view: 'machine',
      s: 'Speed varies with the load.',
    },
    {
      t: `The cold refrigerant reaches the ${t('evaporator', 'evaporator')} in the freezer, and the ${t('evapfan', 'evaporator fan')} blows air across it.`,
      cool: ['evaporator', 'evapfan'], flows: ['fFz'], view: 'freezer',
      s: 'FF if the fan stalls.',
    },
    {
      t: `Cold air comes into the fridge through the ${t('vents', 'rear vents')}.`,
      cool: ['vents', 'crisper', 'pantry'], flows: ['fVent'], view: 'front',
      s: 'Keep the vents clear.',
    },
    {
      t: `Water passes the ${t('inlet', 'inlet valve')} and the ${t('filter', 'filter')} to the ${t('icemaker', 'ice maker')} and the ${t('dispenser', 'dispenser')}.`,
      sc: 'An overdue filter: ice slows, then stops.',
      cool: ['filter', 'icemaker', 'dispenser'], flows: ['fWater'], view: 'front',
      s: 'Freezer below 19°F for the ice maker to run.',
    },
    {
      t: `A few times a day the ${t('defrost', 'defrost heater')} melts the frost; the ${t('sensor', 'sensor')} ends it and the water runs down the ${t('drain', 'drain')}.`,
      sc: 'A failed defrost: the coil turns into a block of ice.',
      glow: ['defrost'], cool: ['sensor', 'drain'], flows: ['fMelt'], view: 'freezer',
      s: 'dH if the defrost doesn\'t finish.',
    },
  ],
  steam: [
    {
      t: `Freezer cold, fridge warm. The cold is being made, it just isn\'t reaching the fridge.`,
      glow: ['vents'], view: 'front',
      s: 'First rule out a packed shelf in front of the vents.',
    },
    {
      t: `Most often the ${t('evapfan', 'evaporator fan')}: a dead motor or frost locking the blade. FF on the panel says the same.`,
      glow: ['evapfan'], view: 'freezer',
      s: 'Fan motor typically $280 to $440.',
    },
    {
      t: `If the ${t('evaporator', 'coil')} is a block of ice, the ${t('defrost', 'defrost heater')} or the ${t('sensor', 'sensor')} failed.`,
      glow: ['evaporator', 'defrost'], cool: ['sensor'], view: 'freezer',
      s: 'A full thaw clears it for a while; it comes back until the part is replaced.',
    },
    {
      t: `Both sides warm? Then the ${t('condenser', 'condenser')}, the ${t('condfan', 'condenser fan')} or the ${t('compressor', 'compressor')}.`,
      glow: ['compressor'], cool: ['condenser', 'condfan'], view: 'machine',
      s: 'Check the 10-year compressor parts warranty first.',
    },
  ],
  done: {
    brew: 'Cold made, moved, and defrosted. Tap any part, or see why the fridge side warms up.',
    brewsc: 'That is an LG after years of dust and frost. Turn the mode off to compare.',
    steam: 'Vents, fan, defrost, then the compressor: in that order, so the big part is the last thing anyone suspects. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your LG is doing. Red is what we check first, blue is next.',
    items: {
      warmfridge: {
        t: 'Freezer cold, fridge warm',
        s: ['evapfan', 'defrost', 'vents'],
        u: 'The evaporator fan, a defrost failure, or blocked vents.',
        c: 'Clear the shelf in front of the rear vents.',
      },
      bothwarm: {
        t: 'Both sides warm',
        s: ['condenser', 'condfan', 'compressor', 'board'],
        u: 'A dusty condenser or dead condenser fan, then the linear compressor.',
        c: 'Vacuum the condenser and check the purchase date for the 10-year compressor warranty.',
      },
      ff: {
        t: 'FF on the panel',
        s: ['evapfan', 'defrost'],
        u: 'Freezer fan stalled, very often frost-locked.',
        c: 'A full defrost (about a day, doors open) often clears it. If it returns, it is the fan or the defrost.',
      },
      dh: {
        t: 'dH on the panel',
        s: ['defrost', 'sensor'],
        u: 'The defrost isn\'t completing: heater, sensor or fuse.',
        c: 'Not an emergency, but it won\'t fix itself.',
      },
      cf: {
        t: 'CF on the panel',
        s: ['condfan', 'condenser'],
        u: 'The condenser fan isn\'t reporting back.',
        c: 'Make sure nothing is blocking the back of the fridge.',
      },
      noice: {
        t: 'No ice',
        s: ['filter', 'icemaker', 'inlet'],
        u: 'An overdue filter, a warm freezer, the ice fan (IF), the inlet valve, or the module.',
        c: 'Change a filter older than six months and press the Test button about 3 seconds.',
      },
      water: {
        t: 'Water under the crispers or on the floor',
        s: ['drain', 'inlet', 'drainpan'],
        u: 'A frozen defrost drain or a dripping inlet valve.',
        c: 'Check the supply line connection behind the fridge.',
      },
      cl: {
        t: 'CL on the panel',
        s: ['board'],
        u: 'CL and CH are refrigerant leak codes, low and high side: a job for a technician. A locked panel shows a Lock icon instead.',
        c: 'Hold the Lock button 3 to 5 seconds.',
      },
    },
  },
};
