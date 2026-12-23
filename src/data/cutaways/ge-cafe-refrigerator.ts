// GE Café French door refrigerator (CFE / CWE / CVE families, matte finish with brushed handle hardware).
// Three generated pictures with no brand marks: both doors open (served x 110–910, y 90–990), the freezer
// with the drawer and rear panel out (x 40–980, y 130–990) and the machine compartment from behind
// (x 100–1000, y 180–850; compressor and board labels blurred). Facts from brands/ge-cafe-refrigerator-repair;
// prices at the higher of our refrigerator ranges (owner ruling 2026-12-23).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const geCafeRefrigerator: CutawayData = {
  slug: 'ge-cafe-refrigerator',
  scope: 'gcr',
  imgPrefix: 'ge-cafe-refrigerator',
  figLabel: 'FIG. 01 · GE Café French door refrigerator: both doors open, the freezer with the back panel off, and the machine compartment',
  views: [
    {
      key: 'front', label: 'Front · doors open',
      alt: 'A matte white French door refrigerator with brushed bronze handles and both doors open: the ice maker compartment in the top left corner, the round water filter housing in the top right, glass shelves, two crisper drawers, the ice and water dispenser housing on the inside of the left door, door bins on the right door, black door gaskets, and the freezer drawer below.',
      baseImage: '/images/guides/ge-cafe-refrigerator/cutaway-front',
      baseSize: [1200, 1350],
      viewBox: [110, 90, 800, 900],
      hidden: [
        { id: 'pAir', d: 'M512,180 C512,260 512,360 512,500' },
        { id: 'pWater', d: 'M640,245 C560,230 460,220 425,230' },
      ],
      flows: [
        { id: 'fAir', cls: 'cold', href: 'pAir' },
        { id: 'fWater', cls: 'cold', href: 'pWater' },
      ],
      shapes: [
        '<polygon data-part="icemaker" points="320,166 428,166 428,302 320,302"/>',
        '<polygon data-part="filter" points="612,182 675,182 675,248 612,248"/>',
        '<polygon data-part="shelves" points="335,305 690,305 690,500 335,500"/>',
        '<polygon data-part="crispers" points="330,512 692,512 692,600 330,600"/>',
        '<polygon data-part="dispenser" points="215,292 348,292 348,492 215,492"/>',
        '<polygon data-part="doorbins" points="675,178 802,178 802,578 675,578"/>',
        '<polygon data-part="gasket" points="192,140 216,140 216,652 192,652"/>',
        '<polygon data-part="gasket" points="818,130 842,130 842,668 818,668"/>',
        '<polygon data-part="handles" points="122,150 150,150 150,622 122,622"/>',
        '<polygon data-part="handles" points="876,150 902,150 902,622 876,622"/>',
        '<polygon data-part="handles" points="302,684 720,684 720,712 302,712"/>',
        '<polygon data-part="drawer" points="280,640 744,640 744,684 280,684"/>',
        '<polygon data-part="drawer" points="280,712 744,712 744,985 280,985"/>',
      ].join('\n'),
      anchor: {
        icemaker: [374, 234], filter: [643, 215], shelves: [512, 420], crispers: [512, 556], dispenser: [280, 390], doorbins: [738, 380], gasket: [204, 400], handles: [136, 390], drawer: [512, 850],
      },
    },
    {
      key: 'freezer', label: 'Freezer · back panel off',
      alt: 'The freezer of a bottom-freezer refrigerator with the drawer and rear panel removed: the evaporator fan in a white shroud at the top, the finned evaporator coil across the back wall, a round defrost thermostat clipped to a tube, the black defrost heater along the bottom of the coil, and the drain trough with its drain hole.',
      baseImage: '/images/guides/ge-cafe-refrigerator/cutaway-freezer',
      baseSize: [1410, 1290],
      viewBox: [40, 130, 940, 860],
      hidden: [
        { id: 'pFan', d: 'M507,370 C507,385 507,395 507,408' },
        { id: 'pMelt', d: 'M507,735 C507,755 507,770 507,790' },
      ],
      flows: [
        { id: 'fFan', cls: 'cold', href: 'pFan' },
        { id: 'fMelt', cls: 'cold', href: 'pMelt' },
      ],
      shapes: [
        '<polygon data-part="evapfan" points="285,205 730,205 730,372 285,372"/>',
        '<polygon data-part="evap" points="245,405 565,405 565,700 245,700"/>',
        '<polygon data-part="evap" points="565,405 778,405 778,570 650,570 650,700 565,700"/>',
        '<polygon data-part="dthermo" points="565,572 650,572 650,650 565,650"/>',
        '<polygon data-part="heater" points="272,702 732,702 732,734 272,734"/>',
        '<polygon data-part="trough" points="145,738 870,738 870,870 145,870"/>',
        '<polygon data-part="drain" points="475,782 540,782 540,812 475,812"/>',
      ].join('\n'),
      anchor: {
        evapfan: [507, 300], evap: [400, 550], dthermo: [607, 612], heater: [400, 718], trough: [250, 830], drain: [507, 797],
      },
    },
    {
      key: 'machine', label: 'Back · machine compartment',
      alt: 'The machine compartment at the bottom back of a refrigerator with the cover off: the black compressor with its start relay, the condenser fan, the black condenser coil, the main control board in a clear tray, the water inlet valve and water line, and the white drain pan.',
      baseImage: '/images/guides/ge-cafe-refrigerator/cutaway-machine',
      baseSize: [1350, 1005],
      viewBox: [100, 180, 900, 670],
      hidden: [
        { id: 'pHeat', d: 'M420,500 C520,500 620,480 760,470' },
      ],
      flows: [
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
      ],
      shapes: [
        '<polygon data-part="relay" points="188,300 308,300 308,392 188,392"/>',
        '<polygon data-part="compressor" points="148,392 398,392 398,640 148,640"/>',
        '<polygon data-part="cfan" points="420,350 548,350 548,662 420,662"/>',
        '<polygon data-part="coil" points="548,245 710,245 710,400 908,400 908,705 548,705"/>',
        '<polygon data-part="board" points="710,195 955,195 955,398 710,398"/>',
        '<polygon data-part="valve" points="905,452 1000,452 1000,548 905,548"/>',
        '<polygon data-part="waterline" points="932,548 982,548 982,780 932,780"/>',
        '<polygon data-part="pan" points="425,708 932,708 932,800 425,800"/>',
      ].join('\n'),
      anchor: {
        relay: [248, 346], compressor: [272, 516], cfan: [484, 506], coil: [728, 560], board: [832, 296], valve: [952, 500], waterline: [957, 660], pan: [678, 754],
      },
    },
  ],
  controls: { start: 'Run it', steam: 'Not cooling', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Cold air and water' },
    { cls: 'h', text: 'Heat out' },
  ],
  idle: 'Tap any part on any of the three pictures, or press Run it and follow the cold.',
  lead: 'Two walk-throughs: how a GE Café French door keeps cold and makes ice, and the order our techs check one that runs but stays warm.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years of use.',
  },
  scale: {
    part: 'gasket',
    on: 'Years-later mode: tap the door gasket, the condenser coil, the water filter or the ice maker to see good next to years without care.',
    off: 'Back to a well-kept refrigerator.',
  },
  negParts: ['gasket', 'coil', 'filter', 'icemaker'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    gasket: 'Torn and moldy at the corner. Warm air leaks in.',
    coil: 'Matted with dust and pet hair. It can\'t shed heat.',
    filter: 'Scaled and stained. Slow water, small ice.',
    icemaker: 'Small hollow cubes and one fused clump in the bin.',
  },
  parts: {
    icemaker: {
      c: 'Ice · technician',
      n: 'Ice maker',
      b: 'Makes ice in the fresh-food section.',
      w: 'Slow ice is the top Café call in hard-water homes. Valve and descale $280 to $440; module $420 to $620.',
    },
    filter: {
      c: 'Water · you can check',
      n: 'Water filter',
      b: 'Cleans the water for ice and the dispenser.',
      w: 'Change it every six months; hard water clogs it fast.',
    },
    shelves: {
      c: 'Fresh food',
      n: 'Shelves',
      b: 'Cold air comes down from the top.',
      w: 'Overpacked shelves block the air.',
    },
    crispers: {
      c: 'Fresh food',
      n: 'Crisper drawers',
      b: 'Keep produce humid.',
      w: 'Water under them: a blocked defrost drain.',
    },
    dispenser: {
      c: 'Door · technician',
      n: 'Dispenser housing',
      b: 'Carries ice and water to the door.',
      w: 'No flow: solenoid $180 to $280 or the fill valve.',
    },
    doorbins: {
      c: 'Door',
      n: 'Door bins',
      b: 'The warmest spot in the fridge.',
      w: 'Keep milk on a shelf, not here.',
    },
    gasket: {
      c: 'Door · you can check',
      n: 'Door gasket',
      b: 'Seals the door.',
      w: 'Loses its seal around 6 to 8 years: $240 to $400; counter-depth $240 to $420.',
    },
    handles: {
      c: 'Door · Café only',
      n: 'Brushed handles',
      b: 'The hardware you can swap: stainless, copper, bronze, black.',
      w: 'Loose or worn: kit $150 to $380 plus $120 to $180 labor.',
    },
    drawer: {
      c: 'Freezer',
      n: 'Freezer drawer',
      b: 'The coil sits behind its back wall.',
      w: 'A drawer that doesn\'t shut flush lets frost build.',
    },
    evapfan: {
      c: 'Freezer · technician',
      n: 'Evaporator fan',
      b: 'Pushes cold air to both sections.',
      w: 'Freezer cold, fridge warm: the usual cause. $300 to $480.',
    },
    evap: {
      c: 'Freezer · technician',
      n: 'Evaporator',
      b: 'The cold coil behind the freezer wall.',
      w: 'Iced solid: the defrost system has stopped.',
    },
    dthermo: {
      c: 'Freezer · technician',
      n: 'Defrost thermostat',
      b: 'Lets the heater run while the coil is cold.',
      w: 'Replaced with the heater: $440 to $680 together.',
    },
    heater: {
      c: 'Freezer · technician',
      n: 'Defrost heater',
      b: 'Melts frost off the coil.',
      w: 'Iced coil: heater and thermostat $440 to $680.',
    },
    trough: {
      c: 'Freezer',
      n: 'Drain trough',
      b: 'Catches melt water under the coil.',
      w: 'Ice on the freezer floor: a frozen drain.',
    },
    drain: {
      c: 'Freezer · technician',
      n: 'Defrost drain',
      b: 'Takes melt water to the pan.',
      w: 'Clogged: water pools under the crispers or the fridge.',
    },
    relay: {
      c: 'Back · technician',
      n: 'Start relay and capacitor',
      b: 'Start the compressor.',
      w: 'Clicking, no cooling, often around year 10: $180 to $280.',
    },
    compressor: {
      c: 'Back · technician',
      n: 'Compressor',
      b: 'A variable-speed compressor pumps the refrigerant.',
      w: 'Uncommon before year 12. Post-warranty $900 to $1,500, the last thing we quote.',
    },
    cfan: {
      c: 'Back · technician',
      n: 'Condenser fan',
      b: 'Pulls air across the coil.',
      w: 'Stopped: hot compressor, warm fridge. $290 to $520.',
    },
    coil: {
      c: 'Back · you can check',
      n: 'Condenser coil',
      b: 'Sheds the heat from inside.',
      w: 'Vacuum it once a year; twice with pets.',
    },
    board: {
      c: 'Back · technician',
      n: 'Main control board',
      b: 'Runs the fans, the defrost and the ice maker.',
      w: 'Tested after the parts it controls: $440 to $720.',
    },
    valve: {
      c: 'Water · technician',
      n: 'Water inlet valve',
      b: 'Lets water to the ice maker and dispenser.',
      w: 'Scaled by hard water: slow ice, no water. $290 to $520.',
    },
    waterline: {
      c: 'Water · you can check',
      n: 'Water line',
      b: 'Feeds the valve.',
      w: 'Check for kinks and drips behind the unit.',
    },
    pan: {
      c: 'Back',
      n: 'Drain pan',
      b: 'Melt water evaporates here.',
      w: 'Smell from the bottom: clean it.',
    },
  },
  brew: [
    {
      t: `The ${t('relay', 'start relay')} kicks on the ${t('compressor', 'compressor')}; the ${t('cfan', 'fan')} pulls air over the ${t('coil', 'coil')}.`,
      sc: 'Dusty coil: a hot, tired compressor.',
      cool: ['relay', 'compressor', 'cfan', 'coil', 'pan'], flows: ['fHeat'], view: 'machine',
      s: 'Clean the coil once a year.',
    },
    {
      t: `The ${t('evap', 'evaporator')} gets cold; the ${t('evapfan', 'fan')} pushes air across it.`,
      cool: ['evap', 'evapfan'], flows: ['fFan'], view: 'freezer',
      s: 'The fan feeds both sections.',
    },
    {
      t: `Cold air reaches the ${t('shelves', 'fresh-food section')}; the ${t('gasket', 'gaskets')} hold it in.`,
      sc: 'A torn gasket leaks the cold out.',
      cool: ['shelves', 'crispers', 'gasket', 'doorbins', 'handles'], flows: ['fAir'], view: 'front',
      s: 'Set from the panel on the door.',
    },
    {
      t: `The ${t('valve', 'valve')} sends water through the ${t('filter', 'filter')} to the ${t('icemaker', 'ice maker')} and the ${t('dispenser', 'dispenser')}.`,
      sc: 'A scaled filter: slow water, small ice.',
      cool: ['valve', 'waterline', 'filter', 'icemaker', 'dispenser'], flows: ['fWater'], view: 'front',
      s: 'Change the filter every six months.',
    },
    {
      t: `The ${t('heater', 'heater')} melts frost; water runs down the ${t('drain', 'drain')}.`,
      cool: ['heater', 'dthermo', 'trough', 'drain'], flows: ['fMelt'], view: 'freezer',
      s: 'Then cooling starts again.',
    },
  ],
  steam: [
    {
      t: `First the ${t('evapfan', 'evaporator fan')} and frost on the ${t('evap', 'coil')}.`,
      glow: ['evapfan', 'evap'], view: 'freezer',
      s: 'Freezer cold, fridge warm.',
    },
    {
      t: `Then the ${t('heater', 'defrost heater')} and ${t('dthermo', 'thermostat')}.`,
      glow: ['heater', 'dthermo'], view: 'freezer',
      s: 'A frosted coil blocks the air.',
    },
    {
      t: `Then the ${t('coil', 'coil')}, the ${t('cfan', 'condenser fan')} and the ${t('relay', 'start relay')}.`,
      glow: ['coil', 'cfan', 'relay'], view: 'machine',
      s: 'Dust first; it is free to fix.',
    },
    {
      t: `Last the ${t('board', 'board')} and the ${t('compressor', 'compressor')}.`,
      glow: ['board', 'compressor'], view: 'machine',
      s: 'The sealed system is last.',
    },
  ],
  done: {
    brew: 'Compressor, coil, air, ice, defrost. Tap any part, or see the order we check a Café that won\'t cool.',
    brewsc: 'That is a Café after years without care. Turn the mode off to compare.',
    steam: 'Fan, defrost, airflow, board. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your GE Café refrigerator is doing. Red is what we check first, blue is next.',
    items: {
      warm: {
        t: 'Fridge warm, freezer cold',
        s: ['evapfan', 'evap', 'heater'],
        u: 'Fan or a frosted coil.',
        c: 'Listen for the fan with the drawer open.',
      },
      both: {
        t: 'Both sections warm',
        s: ['coil', 'cfan', 'relay', 'compressor'],
        u: 'Airflow, relay, then compressor.',
        c: 'Clear the grille; vacuum the coil.',
      },
      ice: {
        t: 'No ice',
        s: ['icemaker', 'filter', 'valve'],
        u: 'Filter, valve or the module.',
        c: 'Check the ice maker is switched on.',
      },
      water: {
        t: 'Slow water',
        s: ['filter', 'dispenser', 'valve'],
        u: 'Filter first.',
        c: 'Change the filter.',
      },
      leak: {
        t: 'Water on the floor',
        s: ['drain', 'trough', 'waterline'],
        u: 'Defrost drain (often) or the water line.',
        c: 'Turn off the water if it drips behind.',
      },
      handle: {
        t: 'Loose or worn handle',
        s: ['handles'],
        u: 'The handle mount or the kit.',
        c: 'Don\'t overtighten on the matte finish.',
      },
      click: {
        t: 'Clicking, not cooling',
        s: ['relay', 'compressor'],
        u: 'Start relay.',
        c: 'Unplug for a minute, then plug in.',
      },
      frost: {
        t: 'Frost in the freezer',
        s: ['heater', 'dthermo', 'drawer'],
        u: 'Defrost, or a drawer left ajar.',
        c: 'Push the drawer shut.',
      },
    },
  },
};
