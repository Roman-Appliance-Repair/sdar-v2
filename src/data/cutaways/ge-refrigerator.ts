// GE French-door refrigerator (GFE / GNE family, bottom freezer drawer, through-the-door ice and water).
// Three generated pictures with no brand marks: the front with the doors open and the freezer drawer out
// (served x 110–910, y 55–985; a small mark on the ice compartment blurred), the freezer cavity with the
// drawer and the back panel off (served x 40–980, y 170–870) and the machine compartment from the back
// (served x 80–960, y 230–760). Facts and prices from brands/ge-refrigerator-repair (failure ranking,
// price table) and refrigerator-repair/ge-not-cooling (no code on the display is normal for GE).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const geRefrigerator: CutawayData = {
  slug: 'ge-refrigerator',
  scope: 'ger',
  imgPrefix: 'ge-refrigerator',
  figLabel: 'FIG. 01 · GE French-door refrigerator: the front, the freezer with its back panel off, and the machine compartment',
  views: [
    {
      key: 'front', label: 'Front · doors open',
      alt: 'A stainless French-door refrigerator with both doors open and the freezer drawer pulled out: the ice maker compartment at the top left, the dispenser housing on the inside of the left door, the round water filter housing in the top right corner, the air duct with vents on the back wall, black door gaskets, and the empty freezer drawer with a wire basket.',
      baseImage: '/images/guides/ge-refrigerator/cutaway-front',
      baseSize: [1200, 1395],
      viewBox: [110, 55, 800, 930],
      hidden: [
        { id: 'pAir', d: 'M512,200 C520,300 560,380 640,420' },
      ],
      flows: [
        { id: 'fAir', cls: 'cold', href: 'pAir' },
      ],
      shapes: [
        '<polygon data-part="drawer" points="262,640 760,640 760,975 262,975"/>',
        '<polygon data-part="duct" points="445,155 580,155 580,478 445,478"/>',
        '<polygon data-part="icemaker" points="320,125 422,125 422,276 320,276"/>',
        '<polygon data-part="dispenser" points="205,256 346,256 346,470 205,470"/>',
        '<polygon data-part="filter" points="598,142 668,142 668,228 598,228"/>',
        '<polygon data-part="gasket" points="155,90 215,90 215,640 155,640"/>',
      ].join('\n'),
      anchor: {
        drawer: [510, 760], duct: [512, 320], icemaker: [370, 200], dispenser: [270, 360], filter: [633, 185], gasket: [185, 360],
      },
    },
    {
      key: 'freezer', label: 'Freezer · back panel off',
      alt: 'The bottom freezer of a French-door refrigerator with the drawer out and the back panel removed: the aluminum evaporator coil across the back wall, the black defrost heater along its bottom, a round defrost thermostat clipped to a tube, the evaporator fan at the top right, a temperature sensor beside it and the drain trough with its drain hole at the bottom.',
      baseImage: '/images/guides/ge-refrigerator/cutaway-freezer',
      baseSize: [1410, 1050],
      viewBox: [40, 170, 940, 700],
      hidden: [
        { id: 'pFan', d: 'M600,420 C640,380 680,340 698,290' },
        { id: 'pMelt', d: 'M400,640 C440,680 480,700 512,712' },
      ],
      flows: [
        { id: 'fFan', cls: 'cold', href: 'pFan' },
        { id: 'fMelt', cls: 'hot', href: 'pMelt' },
      ],
      shapes: [
        '<polygon data-part="evaporator" points="215,375 800,375 800,585 215,585"/>',
        '<polygon data-part="heater" points="205,585 812,585 812,660 205,660"/>',
        '<polygon data-part="dthermo" points="272,478 348,478 348,532 272,532"/>',
        '<polygon data-part="fan" points="632,222 762,222 762,348 632,348"/>',
        '<polygon data-part="sensor" points="765,288 808,288 808,372 765,372"/>',
        '<polygon data-part="drain" points="172,662 852,662 852,760 172,760"/>',
      ].join('\n'),
      anchor: {
        evaporator: [600, 430], heater: [500, 620], dthermo: [310, 505], fan: [697, 285], sensor: [786, 330], drain: [510, 730],
      },
    },
    {
      key: 'machine', label: 'Back · machine compartment',
      alt: 'The machine compartment at the back of a refrigerator with the access panel off: the black compressor on the left with the start relay box on its side, the condenser coil in the middle, the condenser fan on the right, the white drain pan under the fan, the water inlet valve with a copper line at the top right and the control box above the coil.',
      baseImage: '/images/guides/ge-refrigerator/cutaway-machine',
      baseSize: [1320, 795],
      viewBox: [80, 230, 880, 530],
      hidden: [
        { id: 'pHot', d: 'M600,560 C650,560 700,550 760,540' },
        { id: 'pSup', d: 'M880,620 C880,520 880,450 870,400' },
      ],
      flows: [
        { id: 'fHot', cls: 'vent', href: 'pHot' },
        { id: 'fSup', cls: 'cold', href: 'pSup' },
      ],
      shapes: [
        '<polygon data-part="compressor" points="145,405 328,405 328,702 145,702"/>',
        '<polygon data-part="relay" points="152,548 258,548 258,642 152,642"/>',
        '<polygon data-part="condenser" points="335,380 622,380 622,722 335,722"/>',
        '<polygon data-part="cfan" points="625,425 850,425 850,650 625,650"/>',
        '<polygon data-part="pan" points="625,652 915,652 915,748 625,748"/>',
        '<polygon data-part="board" points="522,250 722,250 722,378 522,378"/>',
        '<polygon data-part="inlet" points="808,328 912,328 912,422 808,422"/>',
      ].join('\n'),
      anchor: {
        compressor: [230, 470], relay: [205, 595], condenser: [478, 550], cfan: [737, 537], pan: [770, 700], board: [620, 312], inlet: [860, 375],
      },
    },
  ],
  controls: { start: 'Run it', steam: 'Fridge warm', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Cold air and water' },
    { cls: 'h', text: 'Melt water' },
    { cls: 'v', text: 'Heat out' },
  ],
  idle: 'Tap any part on any of the three pictures, or run it and follow the cold from the freezer coil up into the fridge and the heat out the back.',
  lead: 'Two walk-throughs: how a GE French-door keeps both sections cold, and the order our techs check when the fridge runs warm with no code on the display.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years of use.',
  },
  scale: {
    part: 'condenser',
    on: 'Years-later mode: tap the condenser, the evaporator, the water filter or the ice maker to see good next to years of use.',
    off: 'Back to a well-kept refrigerator.',
  },
  negParts: ['condenser', 'evaporator', 'filter', 'icemaker'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    condenser: 'Dust and pet hair packed into the fins. The fridge slowly loses cooling, worst in an LA summer.',
    evaporator: 'A coil buried in ice: the defrost failed. Air can\'t pass, the fridge side goes warm.',
    filter: 'Scale from hard water at the inlet. Slow dispenser, then a tired inlet valve.',
    icemaker: 'Cubes fused into one block and frost on the walls. Usually months of slowing down first.',
  },
  parts: {
    drawer: {
      c: 'Freezer · you can check',
      n: 'Freezer drawer',
      b: 'The bottom freezer; the evaporator sits behind its back panel.',
      w: 'Frost on the back wall of the drawer is the tell for a defrost problem. Check the drawer closes fully.',
    },
    duct: {
      c: 'Air · you can check',
      n: 'Air duct and damper',
      b: 'Cold air from the freezer comes up here into the fridge; a damper door meters it.',
      w: 'Keep the vents clear of food. A damper stuck closed: freezer cold, fridge warm, $240 to $380.',
    },
    icemaker: {
      c: 'Ice · technician',
      n: 'Ice maker',
      b: 'Fills, freezes and drops cubes into the bucket below.',
      w: 'The module wears out around 6 to 10 years, $280 to $440. Ice production usually slows for months first; filter and valve service upstream can extend it.',
    },
    dispenser: {
      c: 'Water · technician',
      n: 'Dispenser',
      b: 'Ice chute and water paddle on the left door.',
      w: 'Clicks but nothing comes out: the actuator or chute, $180 to $280, after the filter and valve.',
    },
    filter: {
      c: 'Water · you can check',
      n: 'Water filter',
      b: 'Cleans the water for the dispenser and the ice maker.',
      w: 'The highest-volume GE call starts here: LA hard water scales it. Filter service and housing clean $160 to $260; replace on schedule.',
    },
    gasket: {
      c: 'Seal · you can check',
      n: 'Door gasket',
      b: 'Seals each door against the cabinet.',
      w: 'Loses its seal around 6 to 10 years: the fridge runs constantly, sweat on the trim. $220 to $380.',
    },
    evaporator: {
      c: 'Cooling · technician',
      n: 'Evaporator coil',
      b: 'The cold coil behind the freezer panel; everything is cooled from here.',
      w: 'A wall of frost on it means the defrost failed. Part of a sealed system: don\'t touch it.',
    },
    heater: {
      c: 'Defrost · technician',
      n: 'Defrost heater',
      b: 'Melts the frost off the coil a few times a day.',
      w: 'Burns out, the coil ices over, cooling drops. Heater and thermostat $320 to $480.',
    },
    dthermo: {
      c: 'Defrost · technician',
      n: 'Defrost thermostat',
      b: 'Lets the heater run only while the coil is cold.',
      w: 'Replaced with the heater as a pair.',
    },
    fan: {
      c: 'Air · technician',
      n: 'Evaporator fan',
      b: 'Blows the cold air off the coil, through the freezer and up to the fridge.',
      w: 'The classic "freezer cold, fridge warm" GE call, and the first thing our techs test: $280 to $440. Frost from a failed defrost often jams it.',
    },
    sensor: {
      c: 'Controls · technician',
      n: 'Temperature sensor',
      b: 'Tells the board how cold the freezer is.',
      w: 'A drifting sensor throws the cooling and defrost timing off.',
    },
    drain: {
      c: 'Defrost · technician',
      n: 'Drain trough',
      b: 'Catches the melt water and sends it to the pan at the back.',
      w: 'Frozen drain: water or ice under the freezer drawer.',
    },
    compressor: {
      c: 'Cooling · technician',
      n: 'Compressor',
      b: 'Pumps the refrigerant through the system.',
      w: 'Rarely the real fault. Post-warranty replacement $900 to $1,500, the last thing we quote.',
    },
    relay: {
      c: 'Cooling · technician',
      n: 'Start relay and capacitor',
      b: 'Helps the compressor start.',
      w: 'Clicking and no cooling is far more often this than the compressor: $180 to $280.',
    },
    condenser: {
      c: 'Cooling · you can check',
      n: 'Condenser coil',
      b: 'Sheds the heat the refrigerator pulled out of your food.',
      w: 'The most common thing you can fix yourself. Vacuum it; coil clean with a diagnostic $160 to $260.',
    },
    cfan: {
      c: 'Cooling · technician',
      n: 'Condenser fan',
      b: 'Pulls air across the condenser and over the compressor.',
      w: 'Not spinning with the compressor running: $260 to $420.',
    },
    pan: {
      c: 'Defrost',
      n: 'Drain pan',
      b: 'Melt water lands here and evaporates in the warm air.',
      w: 'Overflowing pan: a drain or a defrost problem above.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Main control board',
      b: 'Runs the compressor, the fans and the defrost timing on newer GE models.',
      w: 'Can mimic several part failures, so we test it, not guess. $380 to $580.',
    },
    inlet: {
      c: 'Water · technician',
      n: 'Water inlet valve',
      b: 'Opens to feed the ice maker and the dispenser.',
      w: 'Stuck closed (no water) or dripping: $240 to $380.',
    },
  },
  brew: [
    {
      t: `The ${t('compressor', 'compressor')} starts with help from the ${t('relay', 'start relay')}.`,
      cool: ['compressor', 'relay', 'board'], view: 'machine',
      s: 'The board decides when it runs.',
    },
    {
      t: `The ${t('cfan', 'condenser fan')} pulls air over the ${t('condenser', 'condenser coil')} and the heat goes out.`,
      sc: 'Coils full of dust: slow loss of cooling.',
      cool: ['condenser', 'cfan'], flows: ['fHot'], view: 'machine',
      s: 'Vacuum the coil once or twice a year.',
    },
    {
      t: `The ${t('evaporator', 'evaporator')} gets cold; the ${t('fan', 'fan')} blows the air through the freezer.`,
      sc: 'A coil buried in ice: the fridge side goes warm.',
      cool: ['evaporator', 'fan', 'sensor'], flows: ['fFan'], view: 'freezer',
      s: 'GE usually shows no code when this fails.',
    },
    {
      t: `Cold air rises through the ${t('duct', 'duct and damper')} into the fridge; the ${t('gasket', 'gaskets')} keep it in.`,
      cool: ['duct', 'gasket'], flows: ['fAir'], view: 'front',
      s: 'Keep the vents clear of food.',
    },
    {
      t: `A few times a day the ${t('heater', 'defrost heater')} melts the frost; water runs down the ${t('drain', 'drain')}.`,
      cool: ['heater', 'dthermo', 'drain'], flows: ['fMelt'], view: 'freezer',
      s: 'It ends in the pan at the back.',
    },
    {
      t: `The ${t('inlet', 'inlet valve')} feeds water through the ${t('filter', 'filter')} to the ${t('icemaker', 'ice maker')}.`,
      sc: 'Scale in the filter: slow water, slow ice.',
      cool: ['filter', 'icemaker', 'dispenser'], view: 'front',
      s: 'Replace the filter on schedule.',
    },
  ],
  steam: [
    {
      t: `No code on the display: normal for GE. Start with the ${t('condenser', 'condenser coil')}.`,
      glow: ['condenser'], view: 'machine',
      s: 'Vacuum it. This alone fixes a lot of gradual no-cool calls.',
    },
    {
      t: `Freezer cold, fridge warm: the ${t('fan', 'evaporator fan')}.`,
      glow: ['fan'], view: 'freezer',
      s: '$280 to $440. Our first test.',
    },
    {
      t: `Frost on the freezer back wall: the ${t('heater', 'defrost heater')} or ${t('dthermo', 'thermostat')}.`,
      glow: ['heater', 'dthermo', 'evaporator'], view: 'freezer',
      s: '$320 to $480 as a pair.',
    },
    {
      t: `Fan and defrost good: the ${t('duct', 'damper')}, then the ${t('board', 'board')}.`,
      glow: ['duct', 'board'], view: 'front',
      s: 'Damper $240 to $380, board $380 to $580.',
    },
    {
      t: `Compressor clicks but won't run: the ${t('relay', 'start relay')} before the ${t('compressor', 'compressor')}.`,
      glow: ['relay', 'compressor'], view: 'machine',
      s: 'Relay $180 to $280.',
    },
  ],
  done: {
    brew: 'Cold made in the freezer, sent up to the fridge, frost melted, heat sent out the back. Tap any part, or see the order we check a GE that runs warm.',
    brewsc: 'That is a GE after years of dust, hard water and no filter changes. Turn the mode off to compare.',
    steam: 'Coils, fan, defrost, damper, board, relay: in that order, and the first one is yours. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your GE is doing. Red is what we check first, blue is next.',
    items: {
      warm: {
        t: 'Fridge warm, freezer cold',
        s: ['fan', 'heater', 'duct', 'board'],
        u: 'The evaporator fan, then defrost, then the damper.',
        c: 'Look for frost behind the freezer back wall.',
      },
      both: {
        t: 'Both sections warm',
        s: ['condenser', 'cfan', 'relay', 'compressor'],
        u: 'The coils and condenser fan, then the start relay.',
        c: 'Vacuum the condenser coil.',
      },
      ice: {
        t: 'No ice',
        s: ['filter', 'inlet', 'icemaker'],
        u: 'Filter, inlet valve, then the module.',
        c: 'Replace an old filter first.',
      },
      water: {
        t: 'Slow or no water',
        s: ['filter', 'inlet', 'dispenser'],
        u: 'Filter, valve, then the actuator.',
        c: 'Check the supply valve behind the fridge is open.',
      },
      leak: {
        t: 'Water on the floor',
        s: ['drain', 'pan', 'inlet'],
        u: 'A frozen drain or a dripping valve.',
        c: 'Look under the freezer drawer.',
      },
      runs: {
        t: 'Runs all the time',
        s: ['gasket', 'condenser'],
        u: 'Door seal or dirty coils.',
        c: 'Close the door on a dollar bill; it should hold.',
      },
      click: {
        t: 'Clicks, won\'t cool',
        s: ['relay', 'compressor'],
        u: 'The start relay.',
        c: 'Nothing to do yourself.',
      },
      frost: {
        t: 'Frost in the freezer',
        s: ['heater', 'dthermo', 'gasket'],
        u: 'Defrost, or a drawer that doesn\'t close.',
        c: 'Check the drawer seals all round.',
      },
    },
  },
};
