// Sub-Zero Classic built-in side-by-side (BI-48SD / CL4850SD family, 48-inch shown). Dual refrigeration:
// the freezer and the fresh-food side each have their own sealed circuit, compressor, evaporator and fan.
// The machine compartment sits at the top behind the louvered grille: condenser coil across the front,
// condenser fan behind it, the two compressors with their start components, the control board and the
// dual water valve. Inside: the ice maker at the top of the freezer, evaporator fans high on each rear
// wall with the evaporators behind the rear panels, gaskets, hinges and closers. Prices, codes and part
// numbers from brands/sub-zero, sub-zero-refrigerator-repair, sub-zero-built-in-refrigerator-repair and
// services/refrigerator-repair/sub-zero-problems-by-series.
// Two generated studio pictures with no brand marks: the refrigerator with both doors open (1024 grid,
// served x 30–995, y 35–975) and the machine compartment with the grille off (served x 20–1010, y 150–850).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const subZeroRefrigerator: CutawayData = {
  slug: 'sub-zero-refrigerator',
  scope: 'sz',
  imgPrefix: 'sub-zero-refrigerator',
  figLabel: 'FIG. 01 · Sub-Zero built-in side-by-side: doors open, and the machine compartment under the top grille',
  views: [
    {
      key: 'front', label: 'Doors open',
      alt: 'Premium 48-inch built-in side-by-side refrigerator in flat stainless steel with a louvered grille across the top, both doors open: the freezer on the left with an ice maker at the top, a white ice bin and two wire baskets, the refrigerator on the right with glass shelves trimmed in stainless, two clear crisper drawers, a control strip at the top and a round fan cover on each rear wall, door bins on both doors and heavy hinges at the top and bottom.',
      baseImage: '/images/guides/sub-zero-refrigerator/cutaway-front',
      baseSize: [1448, 1410],
      viewBox: [30, 35, 965, 940],
      hidden: [
        { id: 'pFz', d: 'M345,300 C330,380 300,520 330,640 C335,720 335,800 330,850' },
        { id: 'pRf', d: 'M588,300 C600,380 610,470 595,560 C580,650 590,760 595,850' },
      ],
      flows: [
        { id: 'fFz', cls: 'cold', href: 'pFz' },
        { id: 'fRf', cls: 'cold', href: 'pRf' },
      ],
      shapes: [
        '<polygon data-part="grille" points="215,42 775,42 775,168 215,168"/>',
        '<polygon data-part="hinges" points="180,170 286,170 286,196 180,196"/>',
        '<polygon data-part="hinges" points="705,170 808,170 808,196 705,196"/>',
        '<polygon data-part="hinges" points="200,888 286,888 286,918 200,918"/>',
        '<polygon data-part="hinges" points="705,888 792,888 792,918 705,918"/>',
        '<polygon data-part="ffan" points="314,238 380,238 380,302 314,302"/>',
        '<polygon data-part="icemaker" points="252,306 414,306 414,402 252,402"/>',
        '<polygon data-part="bin" points="254,486 416,486 416,570 254,570"/>',
        '<polygon data-part="evaporator" points="262,405 412,405 412,482 262,482"/>',
        '<polygon data-part="evaporator" points="462,462 728,462 728,545 462,545"/>',
        '<polygon data-part="baskets" points="254,636 416,636 416,858 254,858"/>',
        '<polygon data-part="controls" points="540,208 652,208 652,236 540,236"/>',
        '<polygon data-part="rfan" points="558,244 618,244 618,302 558,302"/>',
        '<polygon data-part="shelves" points="450,340 738,340 738,360 450,360"/>',
        '<polygon data-part="shelves" points="450,445 738,445 738,462 450,462"/>',
        '<polygon data-part="shelves" points="450,548 738,548 738,568 450,568"/>',
        '<polygon data-part="crispers" points="448,634 742,634 742,862 448,862"/>',
        '<polygon data-part="gasket" points="86,205 112,205 112,935 86,935"/>',
        '<polygon data-part="gasket" points="905,205 932,205 932,935 905,935"/>',
      ].join('\n'),
      anchor: {
        grille: [495, 105], hinges: [233, 183], ffan: [347, 270], icemaker: [333, 354], bin: [335, 528],
        evaporator: [595, 503], baskets: [335, 747], controls: [596, 222], rfan: [588, 273], shelves: [594, 455],
        crispers: [595, 748], gasket: [99, 570],
      },
    },
    {
      key: 'machine', label: 'Top grille off',
      alt: 'Machine compartment at the top of a built-in refrigerator with the grille removed: a wide black finned condenser coil across the front, a black condenser fan behind it, two small black compressors side by side at the back each with a start relay box on its side, copper tubing looping between them, a metal box holding a green control board on the right and a brass water valve with two solenoids and white water tubes on the left.',
      baseImage: '/images/guides/sub-zero-refrigerator/cutaway-machine',
      baseSize: [1485, 1050],
      viewBox: [20, 150, 990, 700],
      hidden: [
        { id: 'pAir', d: 'M510,800 C510,740 512,680 515,600 C518,540 520,500 522,470' },
        { id: 'pHot', d: 'M400,330 C470,300 560,300 650,320 C760,360 900,520 880,640' },
      ],
      flows: [
        { id: 'fAir', cls: 'vent', href: 'pAir' },
        { id: 'fHot', cls: 'hot', href: 'pHot' },
      ],
      shapes: [
        '<polygon data-part="condenser" points="68,592 958,592 958,830 68,830"/>',
        '<polygon data-part="condfan" points="340,455 690,455 690,588 340,588"/>',
        '<polygon data-part="compressors" points="320,335 470,335 470,480 320,480"/>',
        '<polygon data-part="compressors" points="580,335 730,335 730,480 580,480"/>',
        '<polygon data-part="relay" points="278,378 332,378 332,452 278,452"/>',
        '<polygon data-part="relay" points="532,378 588,378 588,452 532,452"/>',
        '<polygon data-part="board" points="760,366 902,366 902,522 760,522"/>',
        '<polygon data-part="valve" points="108,462 252,462 252,582 108,582"/>',
      ].join('\n'),
      anchor: {
        condenser: [513, 710], condfan: [515, 520], compressors: [395, 410], relay: [305, 415],
        board: [831, 444], valve: [180, 522],
      },
    },
  ],
  controls: { start: 'Run a cooling cycle', steam: 'Fridge warm, freezer fine', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Cold air' },
    { cls: 'h', text: 'Heat leaving' },
    { cls: 'v', text: 'Air through the condenser' },
  ],
  idle: 'Tap any part on either picture, or run a cooling cycle and follow two separate circuits, one for each side.',
  lead: 'Two walk-throughs: how a Sub-Zero cools each side on its own circuit, and the chain behind the most common call, a warm refrigerator with a cold freezer.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years without care.',
  },
  scale: {
    part: 'condenser',
    on: 'Years-later mode: tap the condenser, a gasket, an evaporator or the ice maker to see good next to years without care.',
    off: 'Back to a well-kept Sub-Zero.',
  },
  negParts: ['condenser', 'gasket', 'evaporator', 'icemaker'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    condenser: 'A condenser matted with dust and pet hair. Both compressors run hot and long, and both sides slowly warm up.',
    gasket: 'A gasket gone flat and cracked at the corner. Warm, damp air gets in, frost builds and the compressor runs more.',
    evaporator: 'An evaporator locked in solid frost after a defrost fault. The fan can\'t push air through it, so that side warms while the other stays cold.',
    icemaker: 'A fill tube plugged with ice and a dry, scaled mold. No water reaches the mold, so no ice, while the freezer itself is fine.',
  },
  parts: {
    grille: {
      c: 'Machine compartment · you can check',
      n: 'Top grille',
      b: 'The louvered panel across the top. Behind it is the whole machine compartment: condenser, fan, both compressors and the board.',
      w: 'It lifts or swings up for cleaning. Keep it clear; nothing stored on top of the cabinetry in front of it.',
    },
    hinges: {
      c: 'Doors · technician',
      n: 'Hinges and door closers',
      b: 'Heavy hinges that carry the doors and closers that pull them shut against the gasket.',
      w: 'A door that won\'t close on its own, sags, or stands proud of the panel next to it breaks the seal. Often worse on panel-ready doors because of the weight.',
    },
    ffan: {
      c: 'Cooling · technician',
      n: 'Freezer evaporator fan',
      b: 'Pulls air across the freezer evaporator and blows it back into the freezer and the ice maker.',
      w: 'Stopped or grinding, the freezer drifts warm and ice cream goes soft while the refrigerator side is fine.',
    },
    icemaker: {
      c: 'Ice · technician',
      n: 'Ice maker',
      b: 'At the top of the freezer. Fills a mold with water, freezes it, then drops the cubes into the bin.',
      w: 'Water supply and filter first, then a frozen fill tube, the water valve, then the module. EC 30 points at the ice-maker solenoid. Module usually $340 to $480.',
    },
    bin: {
      c: 'Ice · you can check',
      n: 'Ice bin',
      b: 'Catches the cubes. When it is full, the ice maker stops.',
      w: 'Cubes fused into a block can hold the arm up so it never makes more. Empty it, break them up and slide it back fully.',
    },
    evaporator: {
      c: 'Cooling · technician',
      n: 'Evaporators and defrost',
      b: 'One cold coil behind the rear panel of each side, each on its own circuit, with a defrost heater that clears the frost a few times a day.',
      w: 'A defrost fault buries the coil in frost and that side warms up. EC 20, 21 and 24 are defrost faults. A full manual defrost is a safe first step.',
    },
    baskets: {
      c: 'Freezer',
      n: 'Freezer baskets',
      b: 'Pull-out wire baskets on slides.',
      w: 'Overfilled baskets that block the air path behind them make the bottom of the freezer warmer than the top.',
    },
    controls: {
      c: 'Controls · you can check',
      n: 'Control panel',
      b: 'Sets both temperatures and shows service messages.',
      w: 'On BI units, holding colder and unit on/off together opens the diagnostic mode on serials starting 181. EC 05 to 07 are temperature sensors, EC 40 and 50 mean a compressor has run too long.',
    },
    rfan: {
      c: 'Cooling · technician',
      n: 'Fresh-food evaporator fan',
      b: 'Moves the cold air from the refrigerator\'s own evaporator through the shelves and drawers.',
      w: 'The most common Sub-Zero call: warm refrigerator, cold freezer. A worn bearing often buzzes or grinds first. The current part is 7012007.',
    },
    shelves: {
      c: 'Refrigerator',
      n: 'Glass shelves',
      b: 'Adjustable glass shelves with stainless edges.',
      w: 'Packed tight against the back wall, they block the air from the fan and the bottom shelf runs warm.',
    },
    crispers: {
      c: 'Refrigerator',
      n: 'Crisper drawers',
      b: 'Two sealed drawers at the bottom for produce.',
      w: 'Water under the crispers usually means a blocked or frozen defrost drain, not a leak from the water line.',
    },
    gasket: {
      c: 'Doors · you can check',
      n: 'Door gaskets',
      b: 'Magnetic seals around each door. They keep warm, damp kitchen air out.',
      w: 'Close a dollar bill in the door at a few points. If it slides out with no drag, that spot leaks. Usually $280 to $420 per section; 7042272 and 7042257 depending on model.',
    },
    condenser: {
      c: 'Machine compartment · you can check',
      n: 'Condenser coil',
      b: 'The wide finned coil right behind the grille. Both circuits shed their heat here.',
      w: 'The most avoidable Sub-Zero failure. Vacuum it at least once a year, twice with pets. A routine cleaning by us typically runs $180 to $280.',
    },
    condfan: {
      c: 'Machine compartment · technician',
      n: 'Condenser fan',
      b: 'Pulls room air through the condenser and across the compressors.',
      w: 'Silent while a compressor runs, or droning and rattling, it lets the whole compartment overheat. Worth telling us when you call.',
    },
    compressors: {
      c: 'Sealed system · technician',
      n: 'Two compressors',
      b: 'One for the freezer, one for the refrigerator. That is what Sub-Zero calls dual refrigeration.',
      w: 'Failures are rarer than people fear. Start components first; a compressor with recharge usually runs $890 to $1,400.',
    },
    relay: {
      c: 'Sealed system · technician',
      n: 'Start relays and capacitors',
      b: 'The small boxes on the side of each compressor that kick it into motion.',
      w: 'Clicking every few minutes with a warm compressor and no cooling. Relay and capacitor usually $240 to $380, tested before anyone condemns a compressor.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Control board',
      b: 'Reads the sensors, runs both compressors, the fans, defrost and the ice maker.',
      w: 'The current board 7041549 supersedes nine earlier numbers, so we match it to your serial. Main board usually $440 to $680.',
    },
    valve: {
      c: 'Water · technician',
      n: 'Dual water valve',
      b: 'Two solenoids that let water to the ice maker and, on dispenser models, to the door.',
      w: 'No ice and no water, or a dispenser that spits and clicks, often traces here (7011302). Usually $280 to $380.',
    },
  },
  brew: [
    {
      t: `The ${t('board', 'board')} calls for cold. The ${t('compressors', 'compressors')} start, one per side, each kicked off by its ${t('relay', 'start relay')}.`,
      cool: ['board', 'compressors', 'relay'], view: 'machine',
      s: 'Two separate sealed circuits, not one.',
    },
    {
      t: `The heat they pull out of the cabinet leaves through the ${t('condenser', 'condenser')}, with the ${t('condfan', 'condenser fan')} pulling air across it.`,
      sc: 'A dusty coil: everything up top runs hot and long.',
      glow: ['condenser'], cool: ['condfan'], flows: ['fHot', 'fAir'], view: 'machine',
      s: 'That air comes in and out through the top grille.',
      ssc: 'Both sides start drifting warm together.',
    },
    {
      t: `Behind each rear panel the ${t('evaporator', 'evaporator')} goes cold, and the ${t('ffan', 'freezer fan')} pushes that air through the freezer.`,
      cool: ['evaporator', 'ffan', 'baskets'], flows: ['fFz'], view: 'front',
      s: 'The freezer air also feeds the ice maker.',
    },
    {
      t: `On the other side the ${t('rfan', 'fresh-food fan')} does the same through the ${t('shelves', 'shelves')} and ${t('crispers', 'crispers')}.`,
      cool: ['rfan', 'shelves', 'crispers'], flows: ['fRf'], view: 'front',
      s: 'Its own cold coil, so no freezer air and no freezer odors.',
    },
    {
      t: `The ${t('valve', 'water valve')} opens for a few seconds and the ${t('icemaker', 'ice maker')} fills, freezes and drops cubes into the ${t('bin', 'bin')}.`,
      sc: 'A plugged fill tube: the mold stays dry.',
      cool: ['valve', 'icemaker', 'bin'], view: 'front',
      s: 'It stops when the bin is full.',
    },
    {
      t: `A few times a day each side defrosts its coil, and the ${t('gasket', 'gaskets')} keep warm air from bringing the frost back.`,
      sc: 'Tired gaskets: frost returns faster and the compressors run more.',
      glow: ['evaporator'], cool: ['gasket'], view: 'front',
      s: 'The melt water drains to a pan and evaporates.',
    },
  ],
  steam: [
    {
      t: `The ${t('rfan', 'fresh-food fan')} starts to buzz or grind as its bearing wears.`,
      glow: ['rfan'], view: 'front',
      s: 'Nobody notices; the fridge is still cold.',
    },
    {
      t: `One day it stops. The refrigerator\'s ${t('evaporator', 'evaporator')} is still cold, but no air moves through the shelves.`,
      glow: ['rfan', 'evaporator'], view: 'front',
      s: 'The freezer runs on its own circuit, so it stays fine.',
    },
    {
      t: `The refrigerator side climbs past 40°F while the ${t('ffan', 'freezer')} keeps ice cream hard.`,
      glow: ['shelves', 'crispers'], cool: ['ffan'], view: 'front',
      s: 'That split is the clue: one circuit, not the whole unit.',
    },
    {
      t: `Our tech checks the ${t('condenser', 'condenser')} and ${t('condfan', 'condenser fan')} first, then tests the fresh-food fan and looks for frost on that coil.`,
      cool: ['condenser', 'condfan', 'rfan', 'evaporator'], view: 'machine',
      s: 'A frosted coil means a defrost fault behind the fan problem.',
    },
    {
      t: `New fan (7012007) in, coil cleared, then we watch the refrigerator side pull down before we leave. Only if it doesn\'t do the ${t('relay', 'start components')} and compressor get looked at.`,
      cool: ['rfan', 'relay'], view: 'front',
      s: 'Most of these end at the fan, not the sealed system.',
    },
  ],
  done: {
    brew: 'Both sides cold, ice in the bin. Tap any part, or see why the fridge warms while the freezer stays cold.',
    brewsc: 'That is a Sub-Zero after years without care. Turn the mode off to compare.',
    steam: 'A fan, a frosted coil or a dusty condenser causes most warm-side calls. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Sub-Zero is doing. Red is what we check first, blue is next.',
    items: {
      fridgewarm: {
        t: 'Fridge warm, freezer cold',
        s: ['rfan', 'evaporator', 'relay'],
        u: 'The fresh-food evaporator fan, a coil frosted over from a defrost fault, then that circuit\'s start components.',
        c: 'Listen for the fan inside the refrigerator with the door switch held in.',
      },
      freezerwarm: {
        t: 'Freezer soft, fridge fine',
        s: ['ffan', 'evaporator', 'gasket'],
        u: 'The freezer fan, a defrost fault on the freezer coil, or a freezer door not sealing.',
        c: 'Check that nothing holds the freezer door open and the baskets are pushed in.',
      },
      bothwarm: {
        t: 'Both sides slowly warming',
        s: ['condenser', 'condfan', 'board'],
        u: 'Something both circuits share: a dusty condenser, a stopped condenser fan, power or the control.',
        c: 'Lift the top grille and look at the coil. Grey with dust is enough to explain it.',
      },
      service: {
        t: 'Service light or EC 50',
        s: ['condenser', 'compressors', 'board'],
        u: 'A compressor has been running too long, usually because the condenser can\'t shed heat.',
        c: 'Clean the condenser. If it comes back, stop clearing it and book a diagnostic.',
      },
      noice: {
        t: 'No ice, everything else cold',
        s: ['icemaker', 'valve', 'bin'],
        u: 'Water supply and filter, a frozen fill tube, the water valve, then the ice maker module.',
        c: 'Make sure the supply valve is open and the bin is in all the way.',
      },
      sweating: {
        t: 'Door sweating, frost at the edge',
        s: ['gasket', 'hinges'],
        u: 'A gasket that has lost its seal, or a door sagging on a worn hinge or closer.',
        c: 'Try the dollar-bill test around each door.',
      },
      water: {
        t: 'Water under the crispers',
        s: ['evaporator', 'crispers', 'valve'],
        u: 'A blocked or frozen defrost drain; on dispenser models, the water line.',
        c: 'Mop it up and note whether it comes back after every defrost.',
      },
      noise: {
        t: 'Buzz, grind or loud drone',
        s: ['rfan', 'ffan', 'condfan'],
        u: 'A worn fan bearing inside, or the condenser fan up top.',
        c: 'Note where it comes from: inside a compartment, or at the grille.',
      },
    },
  },
};
