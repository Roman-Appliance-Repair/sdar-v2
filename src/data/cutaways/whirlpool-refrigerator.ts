// Whirlpool side-by-side refrigerator (WRS family: freezer on the left, fresh food on the right, one
// evaporator). Layout: ice maker and bin at the top of the freezer, the evaporator behind the freezer
// back panel with the fan above it and the defrost heater along its bottom, cold air passing to the
// fresh-food side through a damper at the top of the divider, the water filter in the fresh-food
// ceiling, a temperature sensor on the side wall. Machine compartment at the lower back: compressor
// with start relay and overload, condenser fan, condenser coil, drain pan, water inlet valve; the main
// control board in a box above it. Prices from our whirlpool-refrigerator-repair page.
// Two generated studio pictures with no brand marks: the front with both doors off (1024 grid, served
// x 250–810, y 60–990) and the lower back with the cover off (served x 90–950, y 200–850).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const whirlpoolRefrigerator: CutawayData = {
  slug: 'whirlpool-refrigerator',
  scope: 'wr',
  imgPrefix: 'whirlpool-refrigerator',
  figLabel: 'FIG. 01 · Whirlpool side-by-side refrigerator cutaway and the machine compartment',
  views: [
    {
      key: 'front', label: 'Front · doors off',
      alt: 'Side-by-side refrigerator with both doors removed: freezer on the left with the ice maker and ice bin at the top, the evaporator fan and the finned evaporator coil exposed behind the back panel with the defrost heater along its bottom; fresh-food section on the right with an air outlet at the top of the divider, the water filter in the top right corner, a temperature sensor on the side wall, shelves and crisper drawers, and a toe grille at the bottom',
      baseImage: '/images/guides/whirlpool-refrigerator/cutaway-fridge',
      baseSize: [840, 1395],
      viewBox: [250, 60, 560, 930],
      hidden: [
        { id: 'pCold', d: 'M415,440 C415,330 470,180 540,160 C600,150 640,200 640,260' },
        { id: 'pWater', d: 'M715,240 C700,200 600,130 470,150' },
        { id: 'pMelt', d: 'M415,712 C415,780 420,860 430,905' },
      ],
      flows: [
        { id: 'fCold', cls: 'cold', href: 'pCold' },
        { id: 'fWater', cls: 'cold', href: 'pWater' },
        { id: 'fMelt', cls: 'hot', href: 'pMelt' },
      ],
      shapes: [
        '<polygon data-part="icemaker" points="320,122 492,122 492,252 320,252"/>',
        '<polygon data-part="bin" points="314,254 492,254 492,342 314,342"/>',
        '<polygon data-part="fan" points="380,400 452,400 452,470 380,470"/>',
        '<polygon data-part="evaporator" points="342,472 488,472 488,688 342,688"/>',
        '<polygon data-part="heater" points="342,688 488,688 488,724 342,724"/>',
        '<polygon data-part="damper" points="516,130 570,130 570,190 516,190"/>',
        '<polygon data-part="filter" points="686,128 742,128 742,242 686,242"/>',
        '<polygon data-part="sensor" points="728,288 764,288 764,360 728,360"/>',
        '<polygon data-part="crisper" points="520,640 752,640 752,880 520,880"/>',
        '<polygon data-part="grille" points="268,916 788,916 788,972 268,972"/>',
      ].join('\n'),
      anchor: {
        icemaker: [406, 187], bin: [403, 298], fan: [416, 435], evaporator: [415, 580], heater: [415, 706],
        damper: [543, 160], filter: [714, 185], sensor: [746, 324], crisper: [636, 760], grille: [528, 944],
      },
    },
    {
      key: 'machine', label: 'Back · machine compartment',
      alt: 'Lower back of a refrigerator with the cover off: a control board in an open black box above, and below it the black compressor with its start relay and overload on the side, a small black condenser fan, a black wire condenser coil, a white drain pan along the bottom and a water inlet valve in the lower right corner',
      baseImage: '/images/guides/whirlpool-refrigerator/cutaway-machine',
      baseSize: [1290, 975],
      viewBox: [90, 200, 860, 650],
      hidden: [
        { id: 'pHot', d: 'M415,650 C440,610 440,520 520,505 C580,500 620,505 640,520' },
        { id: 'pAir', d: 'M610,615 C560,612 500,615 450,620' },
        { id: 'pSupply', d: 'M900,780 C880,760 860,755 840,770' },
      ],
      flows: [
        { id: 'fHot', cls: 'hot', href: 'pHot' },
        { id: 'fAir', cls: 'vent', href: 'pAir' },
        { id: 'fSupply', cls: 'cold', href: 'pSupply' },
      ],
      shapes: [
        '<polygon data-part="board" points="148,240 312,240 312,442 148,442"/>',
        '<polygon data-part="compressor" points="200,560 420,560 420,800 200,800"/>',
        '<polygon data-part="relay" points="126,672 210,672 210,772 126,772"/>',
        '<polygon data-part="condfan" points="454,532 612,532 612,692 454,692"/>',
        '<polygon data-part="condenser" points="606,470 930,470 930,726 606,726"/>',
        '<polygon data-part="drainpan" points="448,756 800,756 800,826 448,826"/>',
        '<polygon data-part="valve" points="816,730 896,730 896,816 816,816"/>',
      ].join('\n'),
      anchor: {
        board: [230, 340], compressor: [310, 690], relay: [168, 722], condfan: [533, 612],
        condenser: [768, 598], drainpan: [624, 791], valve: [856, 773],
      },
    },
  ],
  controls: { start: 'Run it', steam: 'Freezer cold, fridge warm', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Cold air and water' },
    { cls: 'h', text: 'Heat' },
    { cls: 'v', text: 'Airflow at the back' },
  ],
  idle: 'Tap any part on either picture, or run it and follow the cold from the coil in the freezer to the fresh-food side.',
  lead: 'Two walk-throughs: how a side-by-side cools both sides with one coil, and the chain behind most "freezer is fine, fridge is warm" calls.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years without care.',
  },
  scale: {
    part: 'evaporator',
    on: 'Years-later mode: tap the condenser, the evaporator, the drain pan or the ice maker to see good next to years without care.',
    off: 'Back to a well-kept refrigerator.',
  },
  negParts: ['condenser', 'evaporator', 'drainpan', 'icemaker'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    condenser: 'A condenser and fan buried in dust and pet hair. The heat can\'t get out, the compressor runs nonstop and cooling fades.',
    evaporator: 'An evaporator locked in ice. No air passes, the fan jams, and the fresh-food side warms first.',
    drainpan: 'Sludge and mold in the drain pan. It smells, and a blocked drain upstream sends water to the floor.',
    icemaker: 'A bin of fused, shrunken cubes and an icicle on the fill tube. Ice that sits too long, or water freezing where it shouldn\'t.',
  },
  parts: {
    icemaker: {
      c: 'Ice · technician',
      n: 'Ice maker',
      b: 'Fills its tray with water, waits for it to freeze, then ejects the cubes into the bin.',
      w: 'No ice: check the filter, the supply valve and the freezer temperature first. A module swap usually runs $280 to $440.',
    },
    bin: {
      c: 'Ice · you can check',
      n: 'Ice bin',
      b: 'Holds the ice and feeds it to the dispenser in the door.',
      w: 'Cubes fused into a clump jam the dispenser. Empty it, break it up, and use ice more often.',
    },
    fan: {
      c: 'Airflow · technician',
      n: 'Evaporator fan',
      b: 'Pulls air across the cold coil and pushes it around the freezer and over to the fresh-food side.',
      w: 'Freezer cold, fridge warm is the classic sign. Often jammed by frost from a defrost fault. Replacement usually $280 to $440.',
    },
    evaporator: {
      c: 'Cooling',
      n: 'Evaporator',
      b: 'The one cold coil in the refrigerator, behind the freezer back panel. Refrigerant boils off inside it and pulls heat out of the air.',
      w: 'A solid block of ice on it means the defrost is not working. A light even frost is normal.',
    },
    heater: {
      c: 'Defrost · technician',
      n: 'Defrost heater',
      b: 'Warms the coil a few times a day to melt the frost. The water runs down a drain to the pan underneath.',
      w: 'A failed heater, its thermostat or the board that runs defrost lets ice build up. Heater and thermostat usually $320 to $480.',
    },
    damper: {
      c: 'Airflow · technician',
      n: 'Air damper',
      b: 'A small flap at the top of the divider that lets cold air from the freezer into the fresh-food side.',
      w: 'Stuck closed or iced shut, the fridge side warms while the freezer stays cold. Replacement usually $240 to $380.',
    },
    filter: {
      c: 'Water · you can check',
      n: 'Water filter',
      b: 'Filters the water for the ice maker and the door dispenser.',
      w: 'Replace it about every six months. A clogged one slows the water and the ice. Filter service usually $160 to $260.',
    },
    sensor: {
      c: 'Controls',
      n: 'Temperature sensor',
      b: 'A thermistor that tells the control board how cold the fresh-food side is.',
      w: 'If it reads wrong, the board doesn\'t call for cooling, or cools too much and freezes the lettuce.',
    },
    crisper: {
      c: 'Storage · you can check',
      n: 'Crispers and vents',
      b: 'Drawers and shelves inside the fresh-food section. Air has to move around them to reach everything.',
      w: 'Packed shelves blocking the vents cause warm spots. Leave space at the back and near the top.',
    },
    grille: {
      c: 'Airflow · you can check',
      n: 'Toe grille',
      b: 'The vent at the bottom front. On many models air for the machine compartment moves through it.',
      w: 'Keep it clear of rugs and boxes, and vacuum the dust behind it.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Control board',
      b: 'Runs the compressor, the fans and the adaptive defrost, based on the sensors and how often the doors open.',
      w: 'A board that stops running defrost is a common root cause of iced coils. Replacement usually $380 to $580.',
    },
    compressor: {
      c: 'Sealed system · technician',
      n: 'Compressor',
      b: 'Pumps refrigerant through the sealed system. It is the heart of the refrigerator.',
      w: 'Actual compressor failure is rare. Replacement after warranty runs $900 to $1,500, so everything else gets checked first.',
    },
    relay: {
      c: 'Starting · technician',
      n: 'Start relay and overload',
      b: 'Help the compressor start and cut it off if it draws too much current.',
      w: 'A click every few minutes and no cooling: the compressor tries to start, the overload trips. Relay and capacitor usually $180 to $280.',
    },
    condfan: {
      c: 'Airflow · technician',
      n: 'Condenser fan',
      b: 'Pulls air across the condenser to carry the heat away.',
      w: 'Stopped or slow, the compressor overheats and cooling fades. Replacement usually $260 to $420.',
    },
    condenser: {
      c: 'Heat · you can check',
      n: 'Condenser coil',
      b: 'Where the heat pulled out of the inside leaves the refrigerator.',
      w: 'Dust and pet hair keep it from shedding heat. Vacuum it once or twice a year, unplugged.',
    },
    drainpan: {
      c: 'Drain · you can check',
      n: 'Drain pan',
      b: 'Catches the defrost water, where the warm air from the condenser evaporates it.',
      w: 'It should be nearly dry. A full pan or water on the floor points at a clogged drain line inside.',
    },
    valve: {
      c: 'Water · technician',
      n: 'Water inlet valve',
      b: 'Opens to send water to the ice maker and the dispenser.',
      w: 'No water, a slow dispenser or a drip under the fridge. Replacement usually $240 to $380.',
    },
  },
  brew: [
    {
      t: `The ${t('compressor', 'compressor')} starts, with the help of the ${t('relay', 'start relay')}.`,
      cool: ['relay', 'compressor'], view: 'machine',
      s: 'The control board decides when.',
    },
    {
      t: `Hot refrigerant goes through the ${t('condenser', 'condenser')}. The ${t('condfan', 'condenser fan')} carries the heat out.`,
      sc: 'Dusty coils: the heat stays, the compressor runs nonstop.',
      glow: ['condenser', 'condfan'], flows: ['fHot', 'fAir'], view: 'machine',
      s: 'That is the warm air you feel at the bottom of the fridge.',
      ssc: 'The air coming out is hot, and cooling fades.',
    },
    {
      t: `Inside the freezer the refrigerant boils off in the ${t('evaporator', 'evaporator')} and the coil gets very cold.`,
      cool: ['evaporator'], view: 'front',
      s: 'One coil cools both sides.',
    },
    {
      t: `The ${t('fan', 'evaporator fan')} blows that cold air around the freezer and up to the ${t('damper', 'damper')}.`,
      sc: 'An iced coil: almost no air gets through.',
      cool: ['fan', 'damper'], flows: ['fCold'], view: 'front',
      s: 'The damper lets just enough into the fresh-food side.',
    },
    {
      t: `The ${t('sensor', 'sensor')} tells the ${t('board', 'board')} the fresh-food side is cold enough, and things slow down.`,
      cool: ['sensor'], view: 'front',
      s: 'Around 37°F in the fridge and 0°F in the freezer is the usual target.',
    },
    {
      t: `A few times a day the ${t('heater', 'defrost heater')} melts the frost off the coil. The water drains to the ${t('drainpan', 'drain pan')}.`,
      sc: 'No defrost: the coil ices over a little more each day.',
      glow: ['heater'], flows: ['fMelt'], view: 'front',
      s: 'The board times it by how often the doors open.',
    },
    {
      t: `Water from the ${t('valve', 'inlet valve')} goes through the ${t('filter', 'filter')} to the ${t('icemaker', 'ice maker')}.`,
      sc: 'An old filter: slow water, small cubes.',
      cool: ['filter', 'icemaker'], flows: ['fWater'], view: 'front',
      s: 'Replace the filter about every six months.',
    },
  ],
  steam: [
    {
      t: `The ${t('heater', 'defrost')} stops working: a heater, its thermostat, or the ${t('board', 'board')} that runs it.`,
      cool: ['heater'], view: 'front',
      s: 'Nothing shows from the outside at first.',
    },
    {
      t: `Frost builds on the ${t('evaporator', 'evaporator')} day by day until air can't pass.`,
      glow: ['evaporator'], view: 'front',
      s: 'The freezer still feels cold because it is next to the coil.',
    },
    {
      t: `The ${t('fan', 'fan')} jams in the ice or blows through a wall of frost. Little air reaches the ${t('damper', 'damper')}.`,
      glow: ['fan', 'damper'], view: 'front',
      s: 'The fresh-food side warms first. That is the classic sign.',
    },
    {
      t: `Our tech checks the coil, the fan, the heater and the damper, and clears the ice with steam, not a knife.`,
      cool: ['evaporator', 'fan', 'heater'], flows: ['fCold'], view: 'front',
      s: 'Clearing the ice alone only buys a few weeks.',
    },
    {
      t: `Then we find why defrost stopped, fix that part, and check the ${t('condenser', 'condenser')} and the ${t('relay', 'relay')} while we are there.`,
      cool: ['condenser', 'relay', 'board'], view: 'machine',
      s: 'Fan motor usually $280 to $440, heater and thermostat $320 to $480.',
    },
  ],
  done: {
    brew: 'Cold on both sides. Tap any part, or see why the fridge side warms while the freezer stays cold.',
    brewsc: 'That is a refrigerator after years without care. Turn the mode off to compare.',
    steam: 'A defrost fault, a stuck fan and a dusty condenser cause most warm-fridge calls. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your refrigerator is doing. Red is what we check first, blue is next.',
    items: {
      warmfridge: {
        t: 'Freezer cold, fridge warm',
        s: ['fan', 'evaporator', 'heater', 'damper'],
        u: 'A defrost fault icing the coil, a failed fan or a stuck damper.',
        c: 'Look for frost on the freezer back panel. Note any fan noise.',
      },
      bothwarm: {
        t: 'Both sides warm',
        s: ['condenser', 'condfan', 'relay', 'compressor'],
        u: 'A dusty condenser, a failed condenser fan, or a compressor that won\'t start.',
        c: 'Vacuum the coils with the fridge unplugged. Listen for the compressor.',
      },
      click: {
        t: 'Clicks every few minutes',
        s: ['relay', 'compressor'],
        u: 'The compressor tries to start and the overload trips.',
        c: 'Write down how often it clicks. Leave the relay to us.',
      },
      noice: {
        t: 'No ice or slow ice',
        s: ['filter', 'valve', 'icemaker'],
        u: 'An old filter, a closed supply, a frozen fill tube or the ice maker itself.',
        c: 'Replace an old filter and check the supply valve behind the fridge.',
      },
      water: {
        t: 'Water on the floor',
        s: ['drainpan', 'heater', 'valve'],
        u: 'A clogged defrost drain or a leaking inlet valve or line.',
        c: 'Look under the fridge and at the bottom of the fresh-food side for ice or water.',
      },
      frozen: {
        t: 'Food freezing in the fridge',
        s: ['sensor', 'damper', 'board'],
        u: 'A damper stuck open or a sensor reading too warm.',
        c: 'Check the temperature setting and keep food away from the air outlet at the top.',
      },
      noise: {
        t: 'Buzzing or rattling',
        s: ['fan', 'condfan', 'compressor'],
        u: 'A fan hitting ice, a worn fan motor or a loose part in the back.',
        c: 'Note whether the noise is inside the freezer or at the bottom back.',
      },
    },
  },
};
