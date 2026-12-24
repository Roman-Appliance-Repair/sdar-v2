// Thermador Freedom Collection built-in column refrigeration: a panel-ready refrigerator column with
// the door open (served x 290–850, y 100–1000), a freezer column with the rear evaporator cover off
// and the ice maker at the top (served x 180–930, y 120–1000), and the front-ventilated machine
// compartment behind the toe-kick grille (1200 grid, served x 250–1100, y 100–620). Each column is its
// own appliance with its own compressor. Prices from brands/thermador-built-in-refrigerator-repair
// (the only Thermador refrigeration price source). Logos left as generated (owner ruling 2026-12-24).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const thermadorRefrigerator: CutawayData = {
  slug: 'thermador-refrigerator',
  scope: 'thr',
  imgPrefix: 'thermador-refrigerator',
  figLabel: 'FIG. 01 · Thermador Freedom columns: refrigerator column, freezer column with the back cover off, and the machine compartment behind the toe kick',
  views: [
    {
      key: 'fridge', label: 'Refrigerator column',
      alt: 'A panel-ready built-in refrigerator column in a white custom kitchen with its tall door open: an LED-lit stainless interior with glass shelves, two drawers, a slotted air cover high on the back wall, a touch control strip at the top, door shelves, a black door gasket, hinges top and bottom, and a black ventilation grille in the toe kick.',
      baseImage: '/images/guides/thermador-refrigerator/cutaway-fridge',
      baseSize: [840, 1350],
      viewBox: [290, 100, 560, 900],
      hidden: [
        { id: 'pFcold', d: 'M477,250 C470,320 462,430 470,580' },
      ],
      flows: [
        { id: 'fFcold', cls: 'cold', href: 'pFcold' },
      ],
      shapes: [
        '<polygon data-part="controls" points="404,168 546,168 546,192 404,192"/>',
        '<polygon data-part="aircover" points="434,204 520,204 520,270 434,270"/>',
        '<polygon data-part="shelves" points="338,288 614,288 614,502 338,502"/>',
        '<polygon data-part="drawers" points="330,600 624,600 624,802 330,802"/>',
        '<polygon data-part="bins" points="598,132 778,132 778,642 598,642"/>',
        '<polygon data-part="gasket" points="784,94 816,94 816,912 784,912"/>',
        '<polygon data-part="hinge" points="576,124 662,124 662,152 576,152"/>',
        '<polygon data-part="hinge" points="582,822 672,822 672,862 582,862"/>',
        '<polygon data-part="kick" points="306,844 642,844 642,932 306,932"/>',
      ].join('\n'),
      anchor: {
        controls: [475, 180], aircover: [477, 237], shelves: [476, 395], drawers: [477, 700], bins: [688, 387],
        gasket: [800, 500], hinge: [619, 138], kick: [474, 888],
      },
    },
    {
      key: 'freezer', label: 'Freezer column · back cover off',
      alt: 'An 18-inch-style built-in freezer column in white cabinetry with its stainless door open and the rear cover removed: an ice maker with a white ice bin at the top left, wire baskets of frozen food below, a small black fan at the top of a lightly frosted aluminum evaporator coil, a heater tube along the bottom of the coil over a stainless drain trough, and the door hinges.',
      baseImage: '/images/guides/thermador-refrigerator/cutaway-freezer',
      baseSize: [1125, 1320],
      viewBox: [180, 120, 750, 880],
      hidden: [
        { id: 'pZcold', d: 'M476,280 C430,320 390,360 300,470' },
        { id: 'pMelt', d: 'M486,786 C488,800 490,815 492,830' },
      ],
      flows: [
        { id: 'fZcold', cls: 'cold', href: 'pZcold' },
        { id: 'fMelt', cls: 'hot', href: 'pMelt' },
      ],
      shapes: [
        '<polygon data-part="icemaker" points="196,168 362,168 362,286 196,286"/>',
        '<polygon data-part="icebin" points="198,288 366,288 366,416 198,416"/>',
        '<polygon data-part="fan" points="438,242 514,242 514,318 438,318"/>',
        '<polygon data-part="evaporator" points="400,324 570,324 570,770 400,770"/>',
        '<polygon data-part="heater" points="400,770 572,770 572,800 400,800"/>',
        '<polygon data-part="drain" points="398,802 600,802 600,852 398,852"/>',
        '<polygon data-part="baskets" points="194,444 372,444 372,936 194,936"/>',
        '<polygon data-part="closer" points="616,134 722,134 722,162 616,162"/>',
        '<polygon data-part="closer" points="614,932 720,932 720,970 614,970"/>',
      ].join('\n'),
      anchor: {
        icemaker: [279, 227], icebin: [282, 352], fan: [476, 280], evaporator: [485, 547], heater: [486, 785],
        drain: [499, 827], baskets: [283, 690], closer: [669, 148],
      },
    },
    {
      key: 'machine', label: 'Machine compartment · toe kick off',
      alt: 'The bottom of a built-in column refrigerator with the toe-kick grille removed and lying on the wood floor: a small control board in a clear box at the top, a black compressor with a white start relay on its side, a condenser fan, a dense black condenser coil facing forward with copper bends, a white drain pan along the bottom and bundled wiring at the left.',
      baseImage: '/images/guides/thermador-refrigerator/cutaway-machine',
      baseSize: [1275, 780],
      viewBox: [250, 100, 850, 520],
      hidden: [
        { id: 'pHot', d: 'M475,400 C520,440 600,470 700,440 C800,410 900,320 1000,240' },
        { id: 'pAir', d: 'M1000,360 C880,360 760,360 600,360' },
        { id: 'pDrop', d: 'M800,470 C800,480 800,490 800,505' },
      ],
      flows: [
        { id: 'fHot', cls: 'hot', href: 'pHot' },
        { id: 'fAir', cls: 'vent', href: 'pAir' },
        { id: 'fDrop', cls: 'hot', href: 'pDrop' },
      ],
      shapes: [
        '<polygon data-part="board" points="542,164 666,164 666,270 542,270"/>',
        '<polygon data-part="compressor" points="410,294 546,294 546,494 410,494"/>',
        '<polygon data-part="relay" points="348,378 412,378 412,448 348,448"/>',
        '<polygon data-part="condfan" points="540,278 652,278 652,442 540,442"/>',
        '<polygon data-part="condenser" points="700,164 1058,164 1058,490 700,490"/>',
        '<polygon data-part="drainpan" points="546,452 1072,452 1072,576 546,576"/>',
        '<polygon data-part="kickgrille" points="262,500 540,500 540,620 262,620"/>',
      ].join('\n'),
      anchor: {
        board: [604, 217], compressor: [478, 394], relay: [380, 413], condfan: [596, 360], condenser: [879, 327],
        drainpan: [809, 514], kickgrille: [400, 560],
      },
    },
  ],
  controls: { start: 'Run it', steam: 'One column warm', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Cold air' },
    { cls: 'h', text: 'Heat and melt water' },
    { cls: 'v', text: 'Airflow through the toe kick' },
  ],
  idle: 'Tap any part on any of the three pictures, or run it and follow the cold from the coil to the shelves and the heat out through the toe kick.',
  lead: 'Two walk-throughs: how a Freedom column keeps itself cold and clears its own frost, and the order our techs check a column that runs warm while its neighbors are fine.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see three parts after years without care.',
  },
  scale: {
    part: 'condenser',
    on: 'Years-later mode: tap the condenser, the evaporator or the door gasket to see good next to years without care.',
    off: 'Back to a well-kept column.',
  },
  negParts: ['condenser', 'evaporator', 'gasket'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    condenser: 'A condenser behind the toe kick matted with dust and pet hair. The heat can\'t get out the front, the compressor runs nonstop and the column warms.',
    evaporator: 'An evaporator locked in solid ice. No air passes, the fan stalls, and the column warms from the top.',
    gasket: 'A gasket flattened and torn at the corner. Warm, damp air leaks in, frost builds up and the compressor never rests.',
  },
  parts: {
    controls: {
      c: 'Controls · technician',
      n: 'Control panel and sensor',
      b: 'The touch strip at the top sets the temperature. A temperature sensor in the cabinet tells the control board how cold it is.',
      w: 'A column colder or warmer than the setting on a clean condenser: the sensor, $240 to $320, or the display board, $320 to $480.',
    },
    aircover: {
      c: 'Airflow · you can check',
      n: 'Air outlet',
      b: 'The slotted cover where cold air enters the refrigerator column from the coil behind the back wall.',
      w: 'Keep tall containers off it. Blocked, the top shelf stays warm.',
    },
    shelves: {
      c: 'Storage · you can check',
      n: 'Shelves',
      b: 'Glass shelves on adjustable rails, lit by LED strips on the side walls.',
      w: 'A dead LED strip is a light problem, not a cooling one. Note which side.',
    },
    drawers: {
      c: 'Storage · you can check',
      n: 'Drawers',
      b: 'The fresh-food drawers at the bottom of the column.',
      w: 'Water under them points at the defrost drain behind the back wall.',
    },
    bins: {
      c: 'Storage · you can check',
      n: 'Door shelves',
      b: 'The bins on the inside of the door panel.',
      w: 'Overloaded bins pull the door down so the gasket stops sealing at the top corner.',
    },
    gasket: {
      c: 'Seal · you can check',
      n: 'Door gasket',
      b: 'The magnetic seal around the door. On integrated columns it sits on a door that carries your cabinet panel.',
      w: 'Close the door on a dollar bill all around. Weak spots mean frost and a column that cycles too often. Replacement $280 to $420, integrated panel versions $320 to $460.',
    },
    hinge: {
      c: 'Door · technician',
      n: 'Hinges',
      b: 'Carry the door and your custom panel. Their adjustment sets how the gasket meets the cabinet.',
      w: 'A door that drops at the handle side or rubs the next column: hinge adjustment, done in place.',
    },
    kick: {
      c: 'Airflow · you can check',
      n: 'Toe-kick grille',
      b: 'The vent at the floor. These columns breathe through the front: room air comes in here, crosses the condenser and goes back out.',
      w: 'Never block it with a rug or a trim board. Vacuum it a few times a year.',
    },
    icemaker: {
      c: 'Ice · technician',
      n: 'Ice maker',
      b: 'At the top of the freezer column. A water valve at the back fills the mold.',
      w: 'No ice with the arm down and the water on: the module, $320 to $460, or the water inlet valve, $260 to $360.',
    },
    icebin: {
      c: 'Ice · you can check',
      n: 'Ice bin',
      b: 'Catches the cubes. The ice maker stops when the bin is full.',
      w: 'Cubes frozen into a block jam the bin. Empty it and break the block apart.',
    },
    fan: {
      c: 'Airflow · technician',
      n: 'Evaporator fan',
      b: 'Pulls air across the cold coil and pushes it into the cabinet. Each column has its own.',
      w: 'A buzz that grows, then silence and a warming column. Replacement $320 to $460 per column.',
    },
    evaporator: {
      c: 'Cooling',
      n: 'Evaporator coil',
      b: 'The cold coil behind the rear cover. Refrigerant boils off inside it and pulls the heat out of the air.',
      w: 'A light even frost is normal. A solid block of ice means the defrost is not working.',
    },
    heater: {
      c: 'Defrost · technician',
      n: 'Defrost heater and thermostat',
      b: 'A heater along the bottom of the coil melts the frost a few times a day. A thermostat on the tubing cuts it off.',
      w: 'Frost on the rear cover and a warm column. The pair usually runs $320 to $460.',
    },
    drain: {
      c: 'Drain · technician',
      n: 'Defrost drain',
      b: 'A trough under the coil. Melt water runs down a tube to the pan in the machine compartment.',
      w: 'When it freezes shut, ice builds on the floor of the column. We clear it with the defrost service.',
    },
    baskets: {
      c: 'Storage · you can check',
      n: 'Baskets',
      b: 'Wire baskets on slides.',
      w: 'Food packed against the rear cover blocks the air.',
    },
    closer: {
      c: 'Door · technician',
      n: 'Hinges and closer',
      b: 'Carry the door and pull it shut the last few inches.',
      w: 'A door that drifts open sounds the alarm and lets frost in.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Main control board',
      b: 'Runs the compressor, the fans, the defrost and the alarms for this column.',
      w: 'The last check after sensors and fans: $440 to $660.',
    },
    compressor: {
      c: 'Sealed system · technician',
      n: 'Compressor',
      b: 'Pumps refrigerant through this column\'s sealed system. Each column has its own.',
      w: 'Replacement with recharge runs $900 to $1,400. Against a new column, the repair usually still makes sense at 10 to 15 years.',
    },
    relay: {
      c: 'Starting · technician',
      n: 'Start relay and capacitor',
      b: 'Help the compressor start and cut it off if it draws too much current.',
      w: 'A click every few minutes and no cooling. We test these before any compressor work: $260 to $400.',
    },
    condfan: {
      c: 'Airflow · technician',
      n: 'Condenser fan',
      b: 'Pulls room air in through the toe kick, across the condenser, and pushes it back out.',
      w: 'Stopped, the compressor overheats and the column warms.',
    },
    condenser: {
      c: 'Heat · technician',
      n: 'Condenser coil',
      b: 'Where the heat from inside the column leaves, right behind the toe kick.',
      w: 'Kitchen dust and pet hair close it up. A deep clean $120 to $180 fixes a lot of warm-column calls without parts.',
    },
    drainpan: {
      c: 'Drain · you can check',
      n: 'Drain pan',
      b: 'Catches the defrost water. Warm air from the condenser dries it.',
      w: 'Dry pan with ice inside the column: the drain upstream is blocked.',
    },
    kickgrille: {
      c: 'Airflow · you can check',
      n: 'Toe-kick grille',
      b: 'Removed here. It clips back on with the slots lined up with the condenser.',
      w: 'Put it back the way it came off: a grille on upside down can send hot air back in.',
    },
  },
  brew: [
    {
      t: `The ${t('board', 'control board')} reads the column is warm and starts the ${t('compressor', 'compressor')}, with help from the ${t('relay', 'start relay')}.`,
      cool: ['board', 'relay', 'compressor'], view: 'machine',
      s: 'Every column has its own.',
    },
    {
      t: `Hot refrigerant runs through the ${t('condenser', 'condenser')}. The ${t('condfan', 'condenser fan')} pulls room air in through the toe kick and out again.`,
      sc: 'Dusty condenser: the heat stays, the compressor runs nonstop.',
      glow: ['condenser', 'condfan'], flows: ['fHot', 'fAir'], view: 'machine',
      s: 'Nothing breathes out the back. It all happens at the floor.',
      ssc: 'Warm air at the toe kick, and the column warms.',
    },
    {
      t: `Behind the rear cover the refrigerant boils off in the ${t('evaporator', 'evaporator')}, and the ${t('fan', 'fan')} pushes the cold air out.`,
      sc: 'An iced coil: almost no air gets through.',
      cool: ['evaporator', 'fan'], flows: ['fZcold'], view: 'freezer',
      s: 'A light frost on it is normal.',
    },
    {
      t: `In the refrigerator column the cold air enters through the ${t('aircover', 'air outlet')} and runs down over the ${t('shelves', 'shelves')}.`,
      cool: ['aircover', 'shelves'], flows: ['fFcold'], view: 'fridge',
      s: 'The control holds the setting with a sensor.',
    },
    {
      t: `The ${t('gasket', 'gasket')} keeps the cold in. The ${t('hinge', 'hinges')} set how it meets the cabinet.`,
      sc: 'A flattened gasket: frost and constant cycling.',
      cool: ['gasket', 'hinge'], view: 'fridge',
      s: 'Panels add weight, so hinge adjustment matters.',
    },
    {
      t: `A few times a day the ${t('heater', 'defrost heater')} melts the frost. The water runs into the ${t('drain', 'drain')} and down to the ${t('drainpan', 'pan')}.`,
      sc: 'No defrost: the coil ices over a little more each day.',
      glow: ['heater', 'drain'], flows: ['fMelt'], view: 'freezer',
      s: 'The condenser air dries the pan.',
    },
    {
      t: `In the freezer column the ${t('icemaker', 'ice maker')} fills, freezes and drops cubes into the ${t('icebin', 'bin')}.`,
      cool: ['icemaker', 'icebin'], view: 'freezer',
      s: 'It stops when the bin is full.',
    },
  ],
  steam: [
    {
      t: `One column warm, the rest fine: the fault lives in that column alone. First, the ${t('condenser', 'condenser')} behind its toe kick.`,
      glow: ['condenser', 'kickgrille'], view: 'machine',
      s: 'A deep clean fixes a lot of these without parts.',
    },
    {
      t: `Then the ${t('gasket', 'door gasket')} and the ${t('hinge', 'hinges')}: a door that doesn't seal lets damp air in all day.`,
      glow: ['gasket', 'hinge'], view: 'fridge',
      s: 'The dollar-bill test, all the way around.',
    },
    {
      t: `Then the ${t('fan', 'evaporator fan')} and the coil behind the rear cover: a stopped fan or a coil iced over from a ${t('heater', 'defrost')} fault.`,
      glow: ['fan', 'evaporator', 'heater'], view: 'freezer',
      s: 'Ice on the coil points at the defrost parts.',
    },
    {
      t: `Then the sensor and the ${t('board', 'control board')}, and the ${t('relay', 'start relay')} if the compressor won't start.`,
      glow: ['board', 'relay', 'controls'], view: 'machine',
      s: 'Relay before compressor, always.',
    },
    {
      t: `Only after all that do we look at the ${t('compressor', 'compressor')} and the sealed system. That part goes in the quote before any work starts.`,
      glow: ['compressor'], view: 'machine',
      s: 'Most columns never need it.',
    },
  ],
  done: {
    brew: 'Cold, frost-free, ice in the bin. Tap any part, or see how we check a column that runs warm.',
    brewsc: 'That is a column after years without care. Turn the mode off to compare.',
    steam: 'Condenser, gasket, fan and defrost cover most warm-column calls. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Thermador column is doing. Red is what we check first, blue is next.',
    items: {
      onewarm: {
        t: 'One column warm, others fine',
        s: ['condenser', 'condfan', 'fan', 'heater'],
        u: 'A dusty condenser, a stopped fan or an iced coil in that column alone.',
        c: 'Feel for warm air at that column\'s toe kick and listen for the fan inside.',
      },
      frost: {
        t: 'Frost on the rear cover',
        s: ['heater', 'drain', 'evaporator'],
        u: 'A defrost heater or thermostat that quit and let the coil ice over.',
        c: 'Look for a thick frost band on the back wall of the column.',
      },
      sweating: {
        t: 'Frost on food, door sweats',
        s: ['gasket', 'hinge', 'closer'],
        u: 'A door that doesn\'t seal: gasket, hinge adjustment or a closer.',
        c: 'Do the dollar-bill test around the door and see if it drifts open.',
      },
      noice: {
        t: 'No ice',
        s: ['icemaker', 'icebin'],
        u: 'A jammed bin, the ice maker module or the water valve.',
        c: 'Empty the bin, check the arm is down and the water supply is on.',
      },
      click: {
        t: 'Clicks, no cooling',
        s: ['relay', 'compressor'],
        u: 'The compressor tries to start and the overload trips.',
        c: 'Note how often it clicks. Leave the relay to us.',
      },
      temp: {
        t: 'Colder or warmer than the setting',
        s: ['controls', 'board', 'aircover'],
        u: 'A drifting sensor, the control, or blocked air.',
        c: 'Move food off the air outlet and check with a thermometer on the middle shelf.',
      },
      water: {
        t: 'Water under the drawers',
        s: ['drain', 'heater', 'drawers'],
        u: 'A frozen defrost drain sending water inside instead of to the pan.',
        c: 'Pull the drawers and look for water or ice on the column floor.',
      },
    },
  },
};
