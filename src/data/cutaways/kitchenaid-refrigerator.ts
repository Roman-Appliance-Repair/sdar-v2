// KitchenAid counter-depth French door refrigerator (KRFC / KRFF families; built-in KBSN / KBSD share the
// layout of the parts shown). Three generated pictures with no brand marks: the fresh-food section with
// both doors open (served x 100–920, y 75–775), the freezer with the drawer and rear panel out (x 70–950,
// y 30–930) and the machine compartment from behind (x 110–830, y 240–960; relay label blurred). Facts
// from brands/kitchenaid-refrigerator-repair and refrigerator-repair/kitchenaid-not-cooling; prices at the
// higher of our refrigerator ranges (owner ruling 2026-12-23).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const kitchenaidRefrigerator: CutawayData = {
  slug: 'kitchenaid-refrigerator',
  scope: 'kar',
  imgPrefix: 'kitchenaid-refrigerator',
  figLabel: 'FIG. 01 · KitchenAid French door refrigerator: the fresh-food section, the freezer with the back panel off, and the machine compartment',
  views: [
    {
      key: 'front', label: 'Front · doors open',
      alt: 'A stainless counter-depth French door refrigerator set into white cabinets with both upper doors open: the ice maker in the upper left corner of the fresh-food section, the water filter in the upper right, glass shelves, two crisper drawers, the ice dispenser housing and bins on the left door, gallon bins on the right door, the hinged center mullion on the left door edge, the door gaskets, and the freezer drawer below.',
      baseImage: '/images/guides/kitchenaid-refrigerator/cutaway-front',
      baseSize: [1230, 1050],
      viewBox: [100, 75, 820, 700],
      hidden: [
        { id: 'pAir', d: 'M510,180 C510,260 512,360 512,520' },
        { id: 'pWater', d: 'M662,285 C600,240 500,200 430,220' },
      ],
      flows: [
        { id: 'fAir', cls: 'cold', href: 'pAir' },
        { id: 'fWater', cls: 'cold', href: 'pWater' },
      ],
      shapes: [
        '<polygon data-part="shelves" points="345,290 700,290 700,460 345,460"/>',
        '<polygon data-part="doorbins" points="700,170 840,170 840,590 700,590"/>',
        '<polygon data-part="crispers" points="322,545 702,545 702,640 322,640"/>',
        '<polygon data-part="drawer" points="285,685 740,685 740,775 285,775"/>',
        '<polygon data-part="icemaker" points="315,165 430,165 430,305 315,305"/>',
        '<polygon data-part="filter" points="640,166 688,166 688,288 640,288"/>',
        '<polygon data-part="dispenser" points="205,305 345,305 345,405 205,405"/>',
        '<polygon data-part="mullion" points="158,120 192,120 192,682 158,682"/>',
        '<polygon data-part="gasket" points="852,120 882,120 882,692 852,692"/>',
        '<polygon data-part="controls" points="118,266 140,266 140,326 118,326"/>',
      ].join('\n'),
      anchor: {
        shelves: [600, 410], doorbins: [770, 300], crispers: [420, 600], drawer: [510, 740], icemaker: [372, 235], filter: [664, 230], dispenser: [270, 350], mullion: [175, 500], gasket: [867, 450], controls: [129, 296],
      },
    },
    {
      key: 'freezer', label: 'Freezer · back panel off',
      alt: 'The freezer of a French door refrigerator with the drawer and the rear panel removed: the evaporator fan in its white shroud at the top, a round defrost thermostat clipped to a tube, the finned evaporator coil across the back wall, the defrost heater along the bottom of the coil, and the drain trough with its drain hole below.',
      baseImage: '/images/guides/kitchenaid-refrigerator/cutaway-freezer',
      baseSize: [1320, 1350],
      viewBox: [70, 30, 880, 900],
      hidden: [
        { id: 'pFan', d: 'M510,300 C510,330 505,345 500,362' },
        { id: 'pMelt', d: 'M510,750 C510,775 510,790 510,810' },
      ],
      flows: [
        { id: 'fFan', cls: 'cold', href: 'pFan' },
        { id: 'fMelt', cls: 'cold', href: 'pMelt' },
      ],
      shapes: [
        '<polygon data-part="trough" points="145,775 885,775 885,880 145,880"/>',
        '<polygon data-part="evap" points="210,365 810,365 810,700 210,700"/>',
        '<polygon data-part="evapfan" points="355,170 665,170 665,320 355,320"/>',
        '<polygon data-part="dthermo" points="602,322 658,322 658,366 602,366"/>',
        '<polygon data-part="heater" points="220,700 815,700 815,748 220,748"/>',
        '<polygon data-part="drain" points="472,794 548,794 548,826 472,826"/>',
      ].join('\n'),
      anchor: {
        trough: [250, 840], evap: [380, 540], evapfan: [510, 245], dthermo: [630, 344], heater: [320, 724], drain: [510, 810],
      },
    },
    {
      key: 'machine', label: 'Back · machine compartment',
      alt: 'The machine compartment at the bottom back of a stainless French door refrigerator with the cover off: the black compressor with its start relay, the condenser fan, the black condenser coil, the white drain pan, the water inlet valve at the corner and the blue water line.',
      baseImage: '/images/guides/kitchenaid-refrigerator/cutaway-machine',
      baseSize: [1080, 1080],
      viewBox: [110, 240, 720, 720],
      hidden: [
        { id: 'pHeat', d: 'M340,720 C400,660 460,640 620,640' },
        
      ],
      flows: [
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
        
      ],
      shapes: [
        '<polygon data-part="coil" points="500,530 770,530 770,765 500,765"/>',
        '<polygon data-part="pan" points="410,780 770,780 770,880 410,880"/>',
        '<polygon data-part="compressor" points="255,605 420,605 420,830 255,830"/>',
        '<polygon data-part="cfan" points="410,560 500,560 500,700 410,700"/>',
        '<polygon data-part="relay" points="190,705 250,705 250,782 190,782"/>',
        '<polygon data-part="waterline" points="205,782 262,782 690,858 690,886 258,852 200,804"/>',
        '<polygon data-part="valve" points="700,822 778,822 778,915 700,915"/>',
      ].join('\n'),
      anchor: {
        coil: [640, 650], pan: [560, 830], compressor: [338, 715], cfan: [455, 630], relay: [220, 743], waterline: [470, 845], valve: [738, 868],
      },
    },
  ],
  controls: { start: 'Run it', steam: 'Not cooling', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Cold air and water' },
    { cls: 'h', text: 'Heat out' },
  ],
  idle: 'Tap any part on any of the three pictures, or press Run it and follow the cold.',
  lead: 'Two walk-throughs: how a KitchenAid French door keeps cold and makes ice, and the order our techs check one that runs but stays warm.',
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
    icemaker: 'One fused clump and frost at the chute.',
  },
  parts: {
    shelves: {
      c: 'Fresh food',
      n: 'Shelves',
      b: 'Cold air comes down from the top.',
      w: 'Overpacked shelves block the air.',
    },
    doorbins: {
      c: 'Door',
      n: 'Door bins',
      b: 'The warmest spot in the fridge.',
      w: 'Keep milk on a shelf, not here.',
    },
    crispers: {
      c: 'Fresh food',
      n: 'Crisper drawers',
      b: 'Keep produce humid.',
      w: 'Water under them: a blocked defrost drain.',
    },
    drawer: {
      c: 'Freezer',
      n: 'Freezer drawer',
      b: 'The coil sits behind its back wall.',
      w: 'A drawer that doesn\'t shut flush lets frost build.',
    },
    icemaker: {
      c: 'Ice · technician',
      n: 'Ice maker',
      b: 'Makes ice in the fresh-food section.',
      w: 'No ice with water flowing: module $300 to $520.',
    },
    filter: {
      c: 'Water · you can check',
      n: 'Water filter',
      b: 'Cleans the water for ice and the dispenser.',
      w: 'Change it every six months; hard water clogs it. Filter and housing $160 to $260.',
    },
    dispenser: {
      c: 'Door',
      n: 'Ice dispenser housing',
      b: 'Carries ice to the door chute.',
      w: 'Clumped ice jams the auger.',
    },
    mullion: {
      c: 'Door · you can check',
      n: 'Center mullion',
      b: 'Folds out to seal the two doors.',
      w: 'Stuck folded: sweating and warm air.',
    },
    gasket: {
      c: 'Door · you can check',
      n: 'Door gasket',
      b: 'Seals the door.',
      w: 'Torn or flattened: $240 to $400; panel-ready built-ins $280 to $460.',
    },
    controls: {
      c: 'Door',
      n: 'Controls',
      b: 'Set the temperatures.',
      w: 'Check the setting before anything else.',
    },
    trough: {
      c: 'Freezer',
      n: 'Drain trough',
      b: 'Catches melt water under the coil.',
      w: 'Ice on the freezer floor: a frozen drain.',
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
      b: 'Pushes cold air to both sections.',
      w: 'Freezer cold, fridge warm: the usual cause. $300 to $480.',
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
    drain: {
      c: 'Freezer · technician',
      n: 'Defrost drain',
      b: 'Takes melt water to the pan.',
      w: 'Frozen shut: water or ice where it shouldn\'t be.',
    },
    coil: {
      c: 'Back · you can check',
      n: 'Condenser coil',
      b: 'Sheds the heat from inside.',
      w: 'In a cabinet it clogs fast. Clean and check $180 to $280.',
    },
    pan: {
      c: 'Back',
      n: 'Drain pan',
      b: 'Melt water evaporates here.',
      w: 'Smell from the bottom: clean it.',
    },
    compressor: {
      c: 'Back · technician',
      n: 'Compressor',
      b: 'Pumps the refrigerant.',
      w: 'The last place we look: $1,000 to $1,600 on built-ins.',
    },
    cfan: {
      c: 'Back · technician',
      n: 'Condenser fan',
      b: 'Pulls air across the coil.',
      w: 'Stopped: hot compressor, warm fridge. $290 to $520.',
    },
    relay: {
      c: 'Back · technician',
      n: 'Start relay',
      b: 'Starts the compressor.',
      w: 'Clicking, no cooling: $180 to $280.',
    },
    waterline: {
      c: 'Water · you can check',
      n: 'Water line',
      b: 'Feeds the valve.',
      w: 'Check for kinks and drips behind the unit.',
    },
    valve: {
      c: 'Water · technician',
      n: 'Water inlet valve',
      b: 'Lets water to the ice maker and dispenser.',
      w: 'Slow water with a new filter, or a drip: $290 to $520.',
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
      t: `Cold air reaches the ${t('shelves', 'fresh-food section')}; the ${t('mullion', 'mullion')} and ${t('gasket', 'gaskets')} hold it in.`,
      sc: 'A torn gasket leaks the cold out.',
      cool: ['shelves', 'crispers', 'mullion', 'gasket', 'doorbins', 'controls'], flows: ['fAir'], view: 'front',
      s: 'Set from the door controls.',
    },
    {
      t: `The ${t('valve', 'valve')} sends water through the ${t('filter', 'filter')} to the ${t('icemaker', 'ice maker')}.`,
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
      t: `First the ${t('coil', 'coil')} and the ${t('cfan', 'condenser fan')}.`,
      glow: ['coil', 'cfan'], view: 'machine',
      s: 'In a cabinet, airflow first.',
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
    brew: 'Compressor, coil, air, ice, defrost. Tap any part, or see the order we check a KitchenAid that won\'t cool.',
    brewsc: 'That is a KitchenAid after years without care. Turn the mode off to compare.',
    steam: 'Airflow, relay, fan, defrost. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your KitchenAid refrigerator is doing. Red is what we check first, blue is next.',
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
        s: ['filter', 'waterline', 'valve'],
        u: 'Filter first.',
        c: 'Change the filter.',
      },
      leak: {
        t: 'Water on the floor',
        s: ['drain', 'trough', 'waterline'],
        u: 'Defrost drain or the water line.',
        c: 'Turn off the water if it drips behind.',
      },
      sweat: {
        t: 'Sweating between the doors',
        s: ['mullion', 'gasket'],
        u: 'Mullion or gasket.',
        c: 'Check the mullion flips out.',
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
