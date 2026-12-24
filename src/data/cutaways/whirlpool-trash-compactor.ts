// Whirlpool 15-inch undercounter trash compactor. Three generated pictures with no brand marks: the front with
// the drawer pulled open (served x 160–860, y 30–990), the cabinet out of the opening with the drawer and side
// panel off (x 120–840, y 40–990) and the bottom with the cover off, unit on its back (x 80–980, y 30–990).
// Facts and prices from services/trash-compactor-repair and its won't-start / not-compacting / door-issues
// pages, higher ranges (owner ruling 2026-12-23).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const whirlpoolTrashCompactor: CutawayData = {
  slug: 'whirlpool-trash-compactor',
  scope: 'wtc',
  imgPrefix: 'whirlpool-trash-compactor',
  figLabel: 'FIG. 01 · Whirlpool trash compactor: the drawer open, the cabinet with the side panel off, and the drive underneath',
  views: [
    {
      key: 'front', label: 'Front · drawer open',
      alt: 'A white 15-inch undercounter trash compactor in wood cabinets with the drawer pulled out on its slides: a tied compactor bag in a wire basket, the flat steel ram plate at the top of the dark cavity, a key switch on the drawer front and a vented toe-kick below.',
      baseImage: '/images/guides/whirlpool-trash-compactor/cutaway-front',
      baseSize: [1050, 1440],
      viewBox: [160, 30, 700, 960],
      hidden: [
        { id: 'pRam', d: 'M512,175 C512,260 512,340 512,430' },
      ],
      flows: [
        { id: 'fRam', cls: 'hot', href: 'pRam' },
      ],
      shapes: [
        '<polygon data-part="ram" points="285,150 740,150 740,198 285,198"/>',
        '<polygon data-part="cavity" points="260,202 765,202 765,318 260,318"/>',
        '<polygon data-part="bag" points="300,320 720,320 720,500 300,500"/>',
        '<polygon data-part="basket" points="288,505 745,505 745,775 288,775"/>',
        '<polygon data-part="slides" points="172,355 286,355 286,670 172,670"/>',
        '<polygon data-part="slides" points="745,355 852,355 852,670 745,670"/>',
        '<polygon data-part="drawer" points="240,800 780,800 780,905 240,905"/>',
        '<polygon data-part="key" points="315,832 375,832 375,890 315,890"/>',
        '<polygon data-part="toekick" points="230,906 790,906 790,982 230,982"/>',
      ].join('\n'),
      anchor: {
        ram: [512, 174], cavity: [512, 260], bag: [510, 400], basket: [512, 700], slides: [229, 512], drawer: [600, 852],
        key: [345, 861], toekick: [512, 944],
      },
    },
    {
      key: 'cabinet', label: 'Cabinet · panel off',
      alt: 'A 15-inch trash compactor pulled out onto a tiled kitchen floor with the drawer and side panel removed: two tall threaded power screws in the back corners, the flat steel ram plate riding on them, the drawer slide rails along the sides and a control box with a key switch and a red start button on top.',
      baseImage: '/images/guides/whirlpool-trash-compactor/cutaway-cabinet',
      baseSize: [1080, 1425],
      viewBox: [120, 40, 720, 950],
      hidden: [
        { id: 'pScrew', d: 'M705,690 C705,520 705,380 705,160' },
      ],
      flows: [
        { id: 'fScrew', cls: 'hot', href: 'pScrew' },
      ],
      shapes: [
        '<polygon data-part="controls" points="495,125 670,125 670,205 495,205"/>',
        '<polygon data-part="start" points="616,142 658,142 658,182 616,182"/>',
        '<polygon data-part="ram" points="270,272 765,272 765,410 270,410"/>',
        '<polygon data-part="screws" points="290,215 370,215 370,810 290,810"/>',
        '<polygon data-part="screws" points="670,135 740,135 740,700 670,700"/>',
        '<polygon data-part="rails" points="495,390 760,390 760,505 495,505"/>',
        '<polygon data-part="rails" points="485,585 730,585 730,760 485,760"/>',
      ].join('\n'),
      anchor: {
        controls: [540, 165], start: [637, 162], ram: [540, 340], screws: [330, 560], rails: [620, 450],
      },
    },
    {
      key: 'drive', label: 'Underneath · cover off',
      alt: 'The bottom of a trash compactor lying on its back on a workbench with the cover off: the drive motor in the center, a roller chain running from its small sprocket to the large sprockets at the bottoms of the two power screws, a chain tension spring, a black start capacitor, a wire harness to a small switch and the power cord.',
      baseImage: '/images/guides/whirlpool-trash-compactor/cutaway-drive',
      baseSize: [1350, 1440],
      viewBox: [80, 30, 900, 960],
      hidden: [
        { id: 'pChain', d: 'M490,600 C560,520 680,400 780,290' },
      ],
      flows: [
        { id: 'fChain', cls: 'hot', href: 'pChain' },
      ],
      shapes: [
        '<polygon data-part="capacitor" points="415,245 610,245 610,345 415,345"/>',
        '<polygon data-part="motor" points="400,450 580,450 580,645 400,645"/>',
        '<polygon data-part="chain" points="330,700 640,420 690,450 370,740"/>',
        '<polygon data-part="sprockets" points="705,215 860,215 860,350 705,350"/>',
        '<polygon data-part="sprockets" points="205,700 330,700 330,800 205,800"/>',
        '<polygon data-part="screws" points="200,345 280,345 280,690 200,690"/>',
        '<polygon data-part="screws" points="720,380 790,380 790,720 720,720"/>',
        '<polygon data-part="tensioner" points="635,515 692,515 692,690 635,690"/>',
        '<polygon data-part="harness" points="468,650 560,650 560,850 468,850"/>',
        '<polygon data-part="dirswitch" points="555,850 648,850 648,970 555,970"/>',
        '<polygon data-part="cord" points="900,260 975,260 975,960 900,960"/>',
      ].join('\n'),
      anchor: {
        capacitor: [512, 295], motor: [490, 548], chain: [500, 580], sprockets: [782, 282], screws: [240, 520],
        tensioner: [663, 602], harness: [514, 750], dirswitch: [600, 910], cord: [937, 610],
      },
    },
  ],
  controls: { start: 'Compact', steam: 'Won\'t start', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'Drive and motion' },
  ],
  idle: 'Tap any part on any of the three pictures, or press Compact and follow one cycle from the key switch to the ram and back.',
  lead: 'Two walk-throughs: how a Whirlpool compactor runs one cycle, and the order our techs check one that won\'t start.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years of daily trash.',
  },
  scale: {
    part: 'chain',
    on: 'Years-later mode: tap the chain, a power screw, a drawer slide or the motor to see good next to years of use.',
    off: 'Back to a well-kept compactor.',
  },
  negParts: ['chain', 'screws', 'slides', 'motor'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    chain: 'Stretched and rusty, off the sprocket. Motor hums, ram stays put.',
    screws: 'Threads packed with gunk, drive nut cracked. The ram jams or tilts.',
    slides: 'Bent track, cracked roller, sticky spills. The drawer drags.',
    motor: 'Scorched and oily. Hums or trips, won\'t turn.',
  },
  parts: {
    ram: {
      c: 'Compaction · technician',
      n: 'Ram',
      b: 'A steel plate that presses the trash down.',
      w: 'Stuck down or tilted: screws, nut or chain.',
    },
    cavity: {
      c: 'Cabinet · you can check',
      n: 'Cavity',
      b: 'Where the ram travels.',
      w: 'Spills here end up in the slides and the switches.',
    },
    bag: {
      c: 'Drawer · you can check',
      n: 'Compactor bag',
      b: 'Heavy-duty bag made for compactors.',
      w: 'Kitchen bags split under the ram.',
    },
    basket: {
      c: 'Drawer · you can check',
      n: 'Drawer basket',
      b: 'Holds the bag; tilts or lifts out to change it.',
      w: 'Overfilled: the ram can\'t finish the stroke.',
    },
    slides: {
      c: 'Drawer · technician',
      n: 'Drawer slides',
      b: 'Carry a drawer full of trash.',
      w: 'Drags or drops: $160 to $240.',
    },
    drawer: {
      c: 'Drawer · technician',
      n: 'Drawer and latch',
      b: 'A safety switch won\'t let it run with the drawer open.',
      w: 'Latch $185 to $285; drawer switch $145 to $245.',
    },
    key: {
      c: 'Controls · you can check',
      n: 'Key switch',
      b: 'Locks the compactor so children can\'t start it.',
      w: 'Turn it to On first. Worn switch: $125 to $185.',
    },
    toekick: {
      c: 'Cabinet',
      n: 'Toe-kick',
      b: 'Covers the base and lets the motor breathe.',
      w: 'Keep it clear.',
    },
    controls: {
      c: 'Controls · technician',
      n: 'Control box',
      b: 'Key switch, start switch and the wiring behind them.',
      w: 'A failed start switch: $145 to $185.',
    },
    start: {
      c: 'Controls · you can check',
      n: 'Start button',
      b: 'Starts one cycle.',
      w: 'Many models need a 2 to 3 second hold, not a tap.',
    },
    screws: {
      c: 'Drive · technician',
      n: 'Power screws',
      b: 'Two threaded rods that drive the ram down and up.',
      w: 'Worn or packed with gunk: $385 to $625 for both.',
    },
    rails: {
      c: 'Cabinet · technician',
      n: 'Slide rails',
      b: 'Where the drawer slides ride in the cabinet.',
      w: 'Bent rails make the drawer bind.',
    },
    capacitor: {
      c: 'Drive · technician only',
      n: 'Start capacitor',
      b: 'Gives the motor its kick to start under load.',
      w: 'Holds a charge. Hands off.',
    },
    motor: {
      c: 'Drive · technician',
      n: 'Drive motor',
      b: 'Turns the chain that turns both screws.',
      w: 'Hums, trips or burns: $345 to $525.',
    },
    chain: {
      c: 'Drive · technician',
      n: 'Drive chain',
      b: 'Links the motor to both power screws.',
      w: 'Off its sprocket or stretched: $185 to $285.',
    },
    sprockets: {
      c: 'Drive · technician',
      n: 'Sprockets',
      b: 'At the bottom of each screw and on the motor.',
      w: 'Worn teeth with the chain: $280 to $400 together.',
    },
    tensioner: {
      c: 'Drive · technician',
      n: 'Chain tensioner',
      b: 'Keeps the chain tight on the sprockets.',
      w: 'Weak spring: the chain jumps.',
    },
    harness: {
      c: 'Wiring · technician',
      n: 'Wiring harness',
      b: 'Connects the switches and the motor.',
      w: 'A loose plug acts like a dead switch.',
    },
    dirswitch: {
      c: 'Controls · technician',
      n: 'Directional switch',
      b: 'Reverses the motor when the ram hits bottom or the top limit.',
      w: 'Ram goes down and stops: $145 to $245.',
    },
    cord: {
      c: 'Power · you can check',
      n: 'Power cord',
      b: 'Plugs into an outlet under the counter.',
      w: 'Check the plug and the breaker first.',
    },
  },
  brew: [
    {
      t: `Turn the ${t('key', 'key switch')} on, close the ${t('drawer', 'drawer')} and hold ${t('start', 'Start')}.`,
      sc: 'An open drawer switch blocks the start.',
      cool: ['key', 'drawer', 'start', 'controls'], view: 'cabinet',
      s: 'The drawer switch must be closed.',
    },
    {
      t: `The ${t('motor', 'motor')} starts with help from the ${t('capacitor', 'capacitor')} and drives the ${t('chain', 'chain')}.`,
      sc: 'A slack chain lets the motor hum alone.',
      glow: ['motor'], cool: ['capacitor', 'chain', 'sprockets', 'tensioner'], flows: ['fChain'], view: 'drive',
      s: 'One chain turns both screws together.',
    },
    {
      t: `Both ${t('screws', 'power screws')} turn and pull the ${t('ram', 'ram')} down.`,
      sc: 'Gunked threads make the ram tilt.',
      cool: ['screws', 'ram'], flows: ['fScrew'], view: 'cabinet',
      s: 'The ram stays level.',
    },
    {
      t: `The ram presses the trash into the ${t('bag', 'bag')}.`,
      cool: ['ram', 'bag', 'basket'], flows: ['fRam'], view: 'front',
      s: 'Full pressure at the bottom.',
    },
    {
      t: `The ${t('dirswitch', 'directional switch')} reverses the motor and the ram goes back up.`,
      sc: 'A failed switch leaves the ram down.',
      cool: ['dirswitch', 'harness'], view: 'drive',
      s: 'It stops at the top.',
    },
  ],
  steam: [
    {
      t: `First the ${t('cord', 'power')}, the ${t('key', 'key')} and the ${t('drawer', 'drawer switch')}.`,
      glow: ['cord', 'key', 'drawer'], view: 'front',
      s: 'Most no-start calls end here.',
    },
    {
      t: `Then the ${t('controls', 'start switch')}.`,
      glow: ['controls'], view: 'cabinet',
      s: '$145 to $185.',
    },
    {
      t: `Then the ${t('chain', 'chain')} and ${t('sprockets', 'sprockets')}.`,
      glow: ['chain', 'sprockets'], view: 'drive',
      s: 'Motor hums, ram stays: $185 to $285.',
    },
    {
      t: `Last the ${t('motor', 'motor')}.`,
      glow: ['motor'], view: 'drive',
      s: '$345 to $525.',
    },
  ],
  done: {
    brew: 'Key, drawer, start, motor, chain, screws, ram, back up. Tap any part, or see the order we check a Whirlpool compactor that won\'t start.',
    brewsc: 'That is a Whirlpool compactor after years of daily trash. Turn the mode off to compare.',
    steam: 'Power, key and drawer first, then the start switch, the chain, the motor. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Whirlpool compactor is doing. Red is what we check first, blue is next.',
    items: {
      nostart: {
        t: 'Won\'t start at all',
        s: ['key', 'drawer', 'controls'],
        u: 'Key off, drawer switch or start switch.',
        c: 'Key on, drawer shut, hold Start 3 seconds.',
      },
      hum: {
        t: 'Hums but the ram doesn\'t move',
        s: ['chain', 'sprockets', 'motor'],
        u: 'A chain off its sprocket.',
        c: 'Unplug it. Don\'t keep pressing Start.',
      },
      stuck: {
        t: 'Ram stuck at the bottom',
        s: ['dirswitch', 'screws'],
        u: 'The directional switch.',
        c: 'Unplug, then call. Don\'t pry the ram.',
      },
      tilt: {
        t: 'Ram tilts or jams',
        s: ['screws', 'chain'],
        u: 'Worn screws or a skipped chain.',
        c: 'Check for glass or cans wedged at a corner.',
      },
      weak: {
        t: 'Doesn\'t compact much',
        s: ['basket', 'ram', 'motor'],
        u: 'Overfilled, or a weak motor.',
        c: 'Run it with a half-full bag.',
      },
      drawer: {
        t: 'Drawer drags or won\'t close',
        s: ['slides', 'rails', 'drawer'],
        u: 'A bent slide or sticky track.',
        c: 'Clean the tracks; look for a split bag.',
      },
      trips: {
        t: 'Trips the breaker',
        s: ['motor', 'capacitor', 'harness'],
        u: 'The motor or a shorted wire.',
        c: 'Leave it unplugged until we look.',
      },
      smell: {
        t: 'Bad smell',
        s: ['cavity', 'bag', 'basket'],
        u: 'Spills under the bag and in the cavity.',
        c: 'Unplug, then wipe the basket and cavity.',
      },
    },
  },
};
