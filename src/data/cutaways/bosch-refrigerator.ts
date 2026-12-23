// Bosch counter-depth French door refrigerator (800 Series B36CL / B36CT family; Benchmark built-ins share
// the layout of the parts shown). Three generated pictures with no brand marks: both doors open with the
// freezer drawer out (served x 30–990, y 70–1000; control panel and food packs blurred), the freezer with
// the rear panel off (x 40–980, y 90–990) and the machine compartment from behind (x 100–950, y 180–980;
// compressor label blurred). Facts from brands/bosch-refrigerator-repair; prices at the higher of our
// refrigerator ranges (owner ruling 2026-12-23).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const boschRefrigerator: CutawayData = {
  slug: 'bosch-refrigerator',
  scope: 'bor',
  imgPrefix: 'bosch-refrigerator',
  figLabel: 'FIG. 01 · Bosch French door refrigerator: both doors open, the freezer with the back panel off, and the machine compartment',
  views: [
    {
      key: 'front', label: 'Front · doors open',
      alt: 'A stainless counter-depth French door refrigerator between white cabinets with both doors open and the freezer drawer pulled out: the control panel on the ceiling, glass shelves, a water dispenser on the inside wall, two clear humidity crisper drawers, door bins on both doors, the door gaskets, and the ice maker bin in the freezer drawer.',
      baseImage: '/images/guides/bosch-refrigerator/cutaway-front',
      baseSize: [1440, 1395],
      viewBox: [30, 70, 960, 930],
      hidden: [
        { id: 'pAir', d: 'M512,200 C512,300 512,400 512,510' },
        { id: 'pWater', d: 'M520,720 C460,735 410,750 380,770' },
      ],
      flows: [
        { id: 'fAir', cls: 'cold', href: 'pAir' },
        { id: 'fWater', cls: 'cold', href: 'pWater' },
      ],
      shapes: [
        '<polygon data-part="controls" points="438,152 590,152 590,195 438,195"/>',
        '<polygon data-part="shelves" points="405,262 715,262 715,392 405,392"/>',
        '<polygon data-part="dispenser" points="346,383 400,383 400,460 346,460"/>',
        '<polygon data-part="crispers" points="300,515 722,515 722,675 300,675"/>',
        '<polygon data-part="doorbins" points="125,190 298,190 298,672 125,672"/>',
        '<polygon data-part="doorbins" points="725,190 900,190 900,672 725,672"/>',
        '<polygon data-part="gasket" points="90,130 122,130 122,800 90,800"/>',
        '<polygon data-part="gasket" points="920,130 950,130 950,800 920,800"/>',
        '<polygon data-part="icemaker" points="312,760 435,760 435,840 312,840"/>',
        '<polygon data-part="drawer" points="215,842 808,842 808,1000 215,1000"/>',
      ].join('\n'),
      anchor: {
        controls: [512, 172], shelves: [560, 330], dispenser: [372, 420], crispers: [510, 600], doorbins: [810, 420], gasket: [106, 470], icemaker: [372, 800], drawer: [510, 920],
      },
    },
    {
      key: 'freezer', label: 'Freezer · back panel off',
      alt: 'The freezer of a bottom-freezer refrigerator with the drawer and rear panel removed: the evaporator fan in a white shroud at the top, the finned evaporator coil across the back wall, a round defrost thermostat clipped to a tube, the black defrost heater along the bottom of the coil, and the drain trough with its drain hole.',
      baseImage: '/images/guides/bosch-refrigerator/cutaway-freezer',
      baseSize: [1410, 1350],
      viewBox: [40, 90, 940, 900],
      hidden: [
        { id: 'pFan', d: 'M512,385 C512,395 512,402 512,412' },
        { id: 'pMelt', d: 'M510,800 C510,820 510,840 510,855' },
      ],
      flows: [
        { id: 'fFan', cls: 'cold', href: 'pFan' },
        { id: 'fMelt', cls: 'cold', href: 'pMelt' },
      ],
      shapes: [
        '<polygon data-part="evapfan" points="340,120 685,120 685,385 340,385"/>',
        '<polygon data-part="evap" points="130,410 735,410 735,712 130,712"/>',
        '<polygon data-part="evap" points="735,515 885,515 885,712 735,712"/>',
        '<polygon data-part="dthermo" points="738,418 805,418 805,510 738,510"/>',
        '<polygon data-part="heater" points="128,712 895,712 895,800 128,800"/>',
        '<polygon data-part="trough" points="60,800 960,800 960,950 60,950"/>',
        '<polygon data-part="drain" points="468,838 552,838 552,878 468,878"/>',
      ].join('\n'),
      anchor: {
        evapfan: [512, 250], evap: [400, 560], dthermo: [770, 465], heater: [300, 760], trough: [220, 900], drain: [510, 858],
      },
    },
    {
      key: 'machine', label: 'Back · machine compartment',
      alt: 'The machine compartment at the bottom back of a stainless refrigerator with the cover off: the condenser fan, the black compressor with its start relay, the flat condenser coil, the drain pan, the water inlet valve and the water line.',
      baseImage: '/images/guides/bosch-refrigerator/cutaway-machine',
      baseSize: [1275, 1200],
      viewBox: [100, 180, 850, 800],
      hidden: [
        { id: 'pHeat', d: 'M300,650 C400,620 500,600 650,560' },
      ],
      flows: [
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
      ],
      shapes: [
        '<polygon data-part="cfan" points="180,270 445,270 445,570 180,570"/>',
        '<polygon data-part="compressor" points="445,315 710,315 710,610 445,610"/>',
        '<polygon data-part="relay" points="362,470 498,470 498,600 362,600"/>',
        '<polygon data-part="coil" points="155,600 805,600 805,720 300,720 300,795 155,795"/>',
        '<polygon data-part="pan" points="300,720 795,720 795,890 160,890 160,800 300,800"/>',
        '<polygon data-part="valve" points="778,292 888,292 888,392 778,392"/>',
        '<polygon data-part="waterline" points="842,392 872,392 872,690 800,700 800,670 842,660"/>',
      ].join('\n'),
      anchor: {
        cfan: [312, 420], compressor: [580, 400], relay: [430, 535], coil: [560, 650], pan: [560, 820], valve: [833, 342], waterline: [857, 540],
      },
    },
  ],
  controls: { start: 'Run it', steam: 'Not cooling', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Cold air and water' },
    { cls: 'h', text: 'Heat out' },
  ],
  idle: 'Tap any part on any of the three pictures, or press Run it and follow the cold.',
  lead: 'Two walk-throughs: how a Bosch French door keeps cold and makes ice, and the order our techs check one that runs but stays warm.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years of use.',
  },
  scale: {
    part: 'gasket',
    on: 'Years-later mode: tap the door gasket, the condenser coil, the crisper drawers or the evaporator to see good next to years without care.',
    off: 'Back to a well-kept refrigerator.',
  },
  negParts: ['gasket', 'coil', 'crispers', 'evap'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    gasket: 'Torn and moldy at the corner. Warm air leaks in.',
    coil: 'Matted with dust and pet hair. It can\'t shed heat.',
    crispers: 'Stained, a leaf left to rot, grime on the seal edge.',
    evap: 'Iced solid. No air gets through to the fridge.',
  },
  parts: {
    controls: {
      c: 'Controls · you can check',
      n: 'Control panel',
      b: 'Sets both temperatures; Home Connect on Wi-Fi models.',
      w: 'Check the setting before anything else. Board $480 to $680.',
    },
    shelves: {
      c: 'Fresh food',
      n: 'Shelves',
      b: 'Cold air comes down from the top.',
      w: 'Overpacked shelves block the air.',
    },
    dispenser: {
      c: 'Water',
      n: 'Water dispenser',
      b: 'Inside the fresh-food section on many 800 Series models.',
      w: 'Slow water: the filter, then the valve.',
    },
    crispers: {
      c: 'Fresh food · you can check',
      n: 'VitaFreshPro drawers',
      b: 'Hold produce at its own humidity.',
      w: 'Produce spoils fast: the setting, the seal ($85 to $145) or the humidity sensor ($125 to $185).',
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
      w: 'Torn or flattened: $240 to $400.',
    },
    icemaker: {
      c: 'Ice · technician',
      n: 'Ice maker',
      b: 'Makes ice in the freezer drawer.',
      w: 'No ice with water flowing: module $300 to $520.',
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
      w: 'Iced coil: heater and thermostat $440 to $680. On some years the defrost runs from the main board.',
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
      w: 'Clogged: water pools under the fridge.',
    },
    cfan: {
      c: 'Back · technician',
      n: 'Condenser fan',
      b: 'Pulls air across the coil.',
      w: 'Stopped: hot compressor, warm fridge. $290 to $520.',
    },
    compressor: {
      c: 'Back · technician',
      n: 'Compressor',
      b: 'Pumps the refrigerant.',
      w: 'The last place we look: $900 to $1,500. Check your papers: on many 800 Series and Benchmark models the part is covered for 5 years.',
    },
    relay: {
      c: 'Back · technician',
      n: 'Start relay',
      b: 'Starts the compressor.',
      w: 'The most common Bosch fridge part we replace. Silent or clicking, no cooling: $180 to $280.',
    },
    coil: {
      c: 'Back · you can check',
      n: 'Condenser coil',
      b: 'Sheds the heat from inside.',
      w: 'Dust here is behind many no-cooling calls. Clean and check $160 to $260.',
    },
    pan: {
      c: 'Back',
      n: 'Drain pan',
      b: 'Melt water evaporates here.',
      w: 'Smell from the bottom: clean it.',
    },
    valve: {
      c: 'Water · technician',
      n: 'Water inlet valve',
      b: 'Lets water to the ice maker and dispenser.',
      w: 'Slow water with a new filter, or a drip: $290 to $520.',
    },
    waterline: {
      c: 'Water · you can check',
      n: 'Water line',
      b: 'Feeds the valve.',
      w: 'Check for kinks and drips behind the unit.',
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
      cool: ['shelves', 'crispers', 'gasket', 'doorbins', 'controls'], flows: ['fAir'], view: 'front',
      s: 'Set from the panel on the ceiling.',
    },
    {
      t: `The ${t('valve', 'valve')} sends water to the ${t('dispenser', 'dispenser')} and the ${t('icemaker', 'ice maker')}.`,
      sc: 'Produce left to rot in the drawers.',
      cool: ['valve', 'waterline', 'icemaker', 'dispenser', 'drawer'], flows: ['fWater'], view: 'front',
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
      t: `First the ${t('coil', 'coil')} and the ${t('cfan', 'condenser fan')}.`,
      glow: ['coil', 'cfan'], view: 'machine',
      s: 'Dust first; it is free to fix.',
    },
    {
      t: `Then the ${t('relay', 'start relay')}.`,
      glow: ['relay'], view: 'machine',
      s: 'Clicking at the back.',
    },
    {
      t: `Then the ${t('evapfan', 'evaporator fan')} and frost on the ${t('evap', 'coil')}.`,
      glow: ['evapfan', 'evap'], view: 'freezer',
      s: 'Freezer cold, fridge warm.',
    },
    {
      t: `Then the ${t('heater', 'defrost heater')} and ${t('dthermo', 'thermostat')}.`,
      glow: ['heater', 'dthermo'], view: 'freezer',
      s: 'The sealed system is last.',
    },
  ],
  done: {
    brew: 'Compressor, coil, air, ice, defrost. Tap any part, or see the order we check a Bosch that won\'t cool.',
    brewsc: 'That is a Bosch after years without care. Turn the mode off to compare.',
    steam: 'Airflow, relay, fan, defrost. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Bosch refrigerator is doing. Red is what we check first, blue is next.',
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
        s: ['icemaker', 'valve', 'waterline'],
        u: 'Filter, valve or the module.',
        c: 'Check the ice maker is switched on.',
      },
      water: {
        t: 'Slow water',
        s: ['dispenser', 'waterline', 'valve'],
        u: 'Filter first.',
        c: 'Change the filter.',
      },
      leak: {
        t: 'Water on the floor',
        s: ['drain', 'trough', 'waterline'],
        u: 'Defrost drain (often) or the water line.',
        c: 'Turn off the water if it drips behind.',
      },
      produce: {
        t: 'Produce spoils fast',
        s: ['crispers', 'gasket'],
        u: 'Drawer setting, seal or humidity sensor.',
        c: 'Check the drawer slider setting.',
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
