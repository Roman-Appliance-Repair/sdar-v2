// Viking built-in side-by-side refrigerator (Professional / 7 Series style, 48-inch shown) with the
// mechanical compartment on top behind the louvered grille. Two generated pictures: both doors open
// (served x 90–930, y 20–1000) and the top compartment with the grille off (1200 grid, served x 40–1170,
// y 200–620). Prices at the higher of brands/viking-refrigerator-repair and
// viking-built-in-refrigerator-repair (owner ruling 2026-12-23). Viking is Composition Brands since
// February 2026 (factual-accuracy §1.1): no owner logistics, no factory phone. Logos left as generated.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const vikingRefrigerator: CutawayData = {
  slug: 'viking-refrigerator',
  scope: 'vkr',
  imgPrefix: 'viking-refrigerator',
  figLabel: 'FIG. 01 · Viking built-in side-by-side with both doors open, and the mechanical compartment on top with the grille off',
  views: [
    {
      key: 'inside', label: 'Doors open',
      alt: 'A stainless 48-inch built-in side-by-side refrigerator between walnut cabinets with both doors open: a louvered grille panel across the top, an ice maker and bin at the top of the freezer, a slotted air cover on the freezer back wall and wire baskets below, a digital control panel at the top of the fresh-food side with a slotted fan cover under it, glass shelves and three drawers, door bins on both doors, black door gaskets and heavy hinges.',
      baseImage: '/images/guides/viking-refrigerator/cutaway-inside',
      baseSize: [1260, 1470],
      viewBox: [90, 20, 840, 980],
      hidden: [
        { id: 'pFcold', d: 'M610,290 C600,360 600,460 612,560' },
        { id: 'pZcold', d: 'M378,500 C370,570 368,650 372,760' },
      ],
      flows: [
        { id: 'fFcold', cls: 'cold', href: 'pFcold' },
        { id: 'fZcold', cls: 'cold', href: 'pZcold' },
      ],
      shapes: [
        '<polygon data-part="grille" points="240,30 786,30 786,166 240,166"/>',
        '<polygon data-part="icemaker" points="284,214 450,214 450,402 284,402"/>',
        '<polygon data-part="zcover" points="328,448 428,448 428,542 328,542"/>',
        '<polygon data-part="baskets" points="284,598 452,598 452,902 284,902"/>',
        '<polygon data-part="controls" points="538,210 700,210 700,240 538,240"/>',
        '<polygon data-part="fcover" points="548,258 672,258 672,312 548,312"/>',
        '<polygon data-part="shelves" points="486,344 750,344 750,568 486,568"/>',
        '<polygon data-part="drawers" points="486,644 750,644 750,900 486,900"/>',
        '<polygon data-part="doorbins" points="734,214 866,214 866,672 734,672"/>',
        '<polygon data-part="doorbins" points="164,330 296,330 296,942 164,942"/>',
        '<polygon data-part="gasket" points="116,160 152,160 152,976 116,976"/>',
        '<polygon data-part="gasket" points="868,160 906,160 906,980 868,980"/>',
        '<polygon data-part="hinge" points="228,164 306,164 306,192 228,192"/>',
        '<polygon data-part="hinge" points="718,164 796,164 796,192 718,192"/>',
      ].join('\n'),
      anchor: {
        grille: [513, 98], icemaker: [367, 308], zcover: [378, 495], baskets: [368, 750], controls: [619, 225],
        fcover: [610, 285], shelves: [618, 456], drawers: [618, 772], doorbins: [800, 443], gasket: [134, 568],
        hinge: [267, 178],
      },
    },
    {
      key: 'top', label: 'Top compartment · grille off',
      alt: 'The mechanical compartment above the doors of a stainless built-in refrigerator with the louvered grille removed, under a walnut cabinet: a wide condenser coil at the left, a condenser fan beside it, copper tubing, a black compressor with a start relay box on its side, an electronic control board at the upper right and a brass water valve at the lower right.',
      baseImage: '/images/guides/viking-refrigerator/cutaway-top',
      baseSize: [1695, 630],
      viewBox: [40, 200, 1130, 420],
      hidden: [
        { id: 'pHot', d: 'M820,470 C750,560 600,560 470,555 C350,555 250,555 130,550' },
        { id: 'pAir', d: 'M130,420 C300,420 450,430 560,440' },
        { id: 'pWater', d: 'M1040,520 C1040,560 1040,590 1040,620' },
      ],
      flows: [
        { id: 'fHot', cls: 'hot', href: 'pHot' },
        { id: 'fAir', cls: 'vent', href: 'pAir' },
        { id: 'fWater', cls: 'cold', href: 'pWater' },
      ],
      shapes: [
        '<polygon data-part="condenser" points="124,266 490,266 490,580 124,580"/>',
        '<polygon data-part="condfan" points="494,344 600,344 600,538 494,538"/>',
        '<polygon data-part="compressor" points="720,370 914,370 914,572 720,572"/>',
        '<polygon data-part="relay" points="666,450 740,450 740,528 666,528"/>',
        '<polygon data-part="board" points="860,266 1052,266 1052,374 860,374"/>',
        '<polygon data-part="valve" points="984,476 1092,476 1092,582 984,582"/>',
      ].join('\n'),
      anchor: {
        condenser: [307, 423], condfan: [547, 441], compressor: [817, 471], relay: [703, 489], board: [956, 320],
        valve: [1038, 529],
      },
    },
  ],
  controls: { start: 'Run it', steam: 'Warm and frosting', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Cold air and water' },
    { cls: 'h', text: 'Heat' },
    { cls: 'v', text: 'Airflow at the top' },
  ],
  idle: 'Tap any part on either picture, or run it and follow the heat out the top grille and the cold air down both sides.',
  lead: 'Two walk-throughs: how a top-mount built-in cools both sides, and the order our techs check one that runs warm and frosts up.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see three parts after years without care.',
  },
  scale: {
    part: 'condenser',
    on: 'Years-later mode: tap the condenser, the fan cover or the door gasket to see good next to years without care.',
    off: 'Back to a well-kept refrigerator.',
  },
  negParts: ['condenser', 'fcover', 'gasket'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    condenser: 'A top condenser matted with kitchen grease and dust. Cooking vapor rises right into it, the heat can\'t get out, and the compressor runs nonstop.',
    fcover: 'The coil behind the fan cover locked in ice after a defrost fault. No air passes and the side warms.',
    gasket: 'A stiff gasket torn at the bottom corner with mold. Damp air leaks in, frost builds up and the compressor never rests.',
  },
  parts: {
    grille: {
      c: 'Airflow · you can check',
      n: 'Top grille',
      b: 'The louvered panel over the mechanical compartment. Room air goes in and out through it.',
      w: 'Keep it clear. Lift it off a few times a year and vacuum the dust behind it, with the power off.',
    },
    icemaker: {
      c: 'Ice · technician',
      n: 'Ice maker and bin',
      b: 'At the top of the freezer. The water valve in the top compartment fills the mold.',
      w: 'No ice with the arm down and the filter fresh: the module, $345 to $485, or the water valve, $280 to $380.',
    },
    zcover: {
      c: 'Airflow · technician',
      n: 'Freezer air cover',
      b: 'Behind it are the freezer evaporator coil, its fan and the defrost heater.',
      w: 'Frost around it and a soft freezer: a defrost fault or the fan. Evaporator fan $320 to $480.',
    },
    baskets: {
      c: 'Storage · you can check',
      n: 'Freezer baskets',
      b: 'Wire baskets on slides.',
      w: 'Packed tight against the back wall, they block the air.',
    },
    controls: {
      c: 'Controls · technician',
      n: 'Control panel and sensors',
      b: 'Sets both temperatures. Sensors inside each side tell the board how cold it is.',
      w: 'A side that drifts from the setting on a clean condenser: a sensor, $240 to $320.',
    },
    fcover: {
      c: 'Airflow · technician',
      n: 'Fresh-food fan cover',
      b: 'Behind it are the fresh-food evaporator, its fan and the defrost parts.',
      w: 'Frost on it, water dripping, or a fan that buzzes: defrost heater and thermostat $320 to $460, fan $320 to $480.',
    },
    shelves: {
      c: 'Storage · you can check',
      n: 'Shelves',
      b: 'Glass shelves on adjustable rails.',
      w: 'Keep tall containers off the fan cover so the top shelf gets air.',
    },
    drawers: {
      c: 'Storage · you can check',
      n: 'Crisper and deli drawers',
      b: 'The drawers at the bottom of the fresh-food side.',
      w: 'Water under them points at the defrost drain behind the back wall.',
    },
    doorbins: {
      c: 'Storage · you can check',
      n: 'Door bins',
      b: 'Bins on both doors.',
      w: 'Heavy bottles in the top bins pull the door down so the gasket stops sealing.',
    },
    gasket: {
      c: 'Seal · you can check',
      n: 'Door gaskets',
      b: 'The magnetic seals on both doors.',
      w: 'Close the door on a dollar bill all around. Weak spots mean frost and a compressor that never rests. Replacement $285 to $420 per door.',
    },
    hinge: {
      c: 'Door · technician',
      n: 'Hinges',
      b: 'Carry the heavy doors and set how the gaskets meet the cabinet.',
      w: 'A door that sags or won\'t close on its own: hinge adjustment, and leveling the unit.',
    },
    condenser: {
      c: 'Heat · technician',
      n: 'Condenser coil',
      b: 'Where the heat from both sides leaves, right behind the top grille.',
      w: 'Cooking grease and dust rise into it. A deep clean $120 to $180 fixes a lot of warm calls without parts.',
    },
    condfan: {
      c: 'Airflow · technician',
      n: 'Condenser fan',
      b: 'Pulls air through the grille and across the condenser.',
      w: 'Stopped, the compressor overheats and both sides warm. Replacement $285 to $385.',
    },
    compressor: {
      c: 'Sealed system · technician',
      n: 'Compressor',
      b: 'Pumps refrigerant through the sealed system.',
      w: 'Many Viking built-ins carry a long sealed-system warranty, so we check coverage first. Out of warranty, a compressor runs $1,400 to $2,200.',
    },
    relay: {
      c: 'Starting · technician',
      n: 'Start relay',
      b: 'Helps the compressor start and protects it.',
      w: 'A click every few minutes and no cooling. We test it before any compressor work: $260 to $400.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Control board',
      b: 'Runs the compressor, fans, defrost and alarms.',
      w: 'The last check after sensors and fans: $580 to $820. On older units with discontinued boards, a rebuild is often the practical fix.',
    },
    valve: {
      c: 'Water · technician',
      n: 'Water valve',
      b: 'Sends water to the ice maker and the dispenser.',
      w: 'No ice, or a drip from the top compartment. Replacement $280 to $380.',
    },
  },
  brew: [
    {
      t: `The ${t('board', 'control board')} reads a side is warm and starts the ${t('compressor', 'compressor')}, with help from the ${t('relay', 'start relay')}.`,
      cool: ['board', 'relay', 'compressor'], view: 'top',
      s: 'All of it sits above the doors.',
    },
    {
      t: `Hot refrigerant runs through the ${t('condenser', 'condenser')}. The ${t('condfan', 'condenser fan')} pulls room air through the ${t('grille', 'top grille')}.`,
      sc: 'Greasy condenser: the heat stays, the compressor runs nonstop.',
      glow: ['condenser', 'condfan'], flows: ['fHot', 'fAir'], view: 'top',
      s: 'Cooking vapor rises right into it.',
      ssc: 'Hot air at the grille, and both sides warm.',
    },
    {
      t: `Behind the ${t('fcover', 'fan cover')} on the fresh-food side, a cold coil and a fan push air down over the ${t('shelves', 'shelves')}.`,
      cool: ['fcover', 'shelves'], flows: ['fFcold'], view: 'inside',
      s: 'The control holds the setting with a sensor.',
    },
    {
      t: `The freezer has its own coil and fan behind the ${t('zcover', 'air cover')}.`,
      sc: 'An iced coil: almost no air gets through.',
      cool: ['zcover', 'baskets'], flows: ['fZcold'], view: 'inside',
      s: 'A few times a day a heater melts the frost.',
    },
    {
      t: `The ${t('gasket', 'gaskets')} keep the cold in. The ${t('hinge', 'hinges')} set how they meet the cabinet.`,
      sc: 'A stiff gasket: frost and constant cycling.',
      cool: ['gasket', 'hinge'], view: 'inside',
      s: 'A unit that tilts forward lets the doors swing open.',
    },
    {
      t: `The ${t('valve', 'water valve')} up top fills the ${t('icemaker', 'ice maker')}.`,
      cool: ['valve', 'icemaker'], flows: ['fWater'], view: 'top',
      s: 'Change the water filter every six months.',
    },
  ],
  steam: [
    {
      t: `First the ${t('condenser', 'condenser')} behind the top grille. A greasy coil is behind a lot of warm calls.`,
      glow: ['condenser', 'condfan', 'grille'], view: 'top',
      s: 'A deep clean often fixes it without parts.',
    },
    {
      t: `Then the ${t('gasket', 'gaskets')} and the ${t('hinge', 'hinges')}: a door that doesn't seal lets damp air in all day.`,
      glow: ['gasket', 'hinge'], view: 'inside',
      s: 'The dollar-bill test, all the way around.',
    },
    {
      t: `Frost on the ${t('fcover', 'fan cover')} or the ${t('zcover', 'freezer cover')} means the coil behind it has iced over: a defrost heater or thermostat, or a stopped fan.`,
      glow: ['fcover', 'zcover'], view: 'inside',
      s: 'Ice on the coil points at the defrost parts.',
    },
    {
      t: `Then the sensors and the ${t('board', 'board')}, and the ${t('relay', 'start relay')} if the compressor won't start.`,
      glow: ['board', 'relay', 'controls'], view: 'top',
      s: 'Relay before compressor, always.',
    },
    {
      t: `Only after all that do we look at the ${t('compressor', 'sealed system')}, and we check the warranty before quoting it.`,
      glow: ['compressor'], view: 'top',
      s: 'Most Viking built-ins never need it.',
    },
  ],
  done: {
    brew: 'Both sides cold, ice in the bin. Tap any part, or see how we check one that runs warm.',
    brewsc: 'That is a refrigerator after years without care. Turn the mode off to compare.',
    steam: 'Condenser, gaskets, fans and defrost cover most Viking refrigerator calls. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Viking refrigerator is doing. Red is what we check first, blue is next.',
    items: {
      bothwarm: {
        t: 'Both sides warm',
        s: ['condenser', 'condfan', 'relay', 'compressor'],
        u: 'A greasy condenser, a stopped condenser fan, or a compressor that won\'t start.',
        c: 'Feel for warm air at the top grille and listen for the fan up there.',
      },
      onewarm: {
        t: 'One side warm, the other fine',
        s: ['fcover', 'zcover', 'controls'],
        u: 'That side\'s fan or defrost, or a sensor.',
        c: 'Look for frost on that side\'s fan cover and listen for its fan.',
      },
      frost: {
        t: 'Frost on the back wall',
        s: ['fcover', 'zcover', 'gasket'],
        u: 'A defrost fault, or a door letting damp air in.',
        c: 'Do the dollar-bill test on that door.',
      },
      noice: {
        t: 'No ice',
        s: ['icemaker', 'valve'],
        u: 'The ice maker, the water valve, or an old filter.',
        c: 'Check the arm is down and the filter is fresh.',
      },
      click: {
        t: 'Clicks, no cooling',
        s: ['relay', 'compressor'],
        u: 'The compressor tries to start and the overload trips.',
        c: 'Note how often it clicks. Leave the relay to us.',
      },
      door: {
        t: 'Door won\'t stay shut',
        s: ['hinge', 'gasket', 'doorbins'],
        u: 'A sagging hinge, a unit out of level, or heavy door bins.',
        c: 'Lighten the top door bins and see if it closes on its own.',
      },
      water: {
        t: 'Water under the drawers',
        s: ['fcover', 'drawers'],
        u: 'A frozen defrost drain behind the back wall.',
        c: 'Pull the drawers and look for water or ice on the floor of the cabinet.',
      },
    },
  },
};
