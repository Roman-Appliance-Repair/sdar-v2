// Kenmore washer. Kenmore is a Sears house brand built by other makers (model prefix: 110 Whirlpool,
// 796/795 LG, 592 Samsung, 417 Frigidaire, 363 GE). Three generated pictures with no brand marks: a
// 110-style top-loader with the lid open (served x 40–1010, y 20–1000), the same kind of washer tipped back
// to show the drive (x 100–940, y 100–940; motor label blurred) and a 796-style front-loader with the door
// open (x 20–950, y 15–1005). Facts and prices from the Whirlpool, Maytag and LG washer guides (owner
// ruling 2026-12-23: the higher of our ranges).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const kenmoreWasher: CutawayData = {
  slug: 'kenmore-washer',
  scope: 'kmw',
  imgPrefix: 'kenmore-washer',
  figLabel: 'FIG. 01 · Kenmore washer: a top-loader with the lid open, its drive from underneath, and a front-loader with the door open',
  views: [
    {
      key: 'top', label: 'Top-load · lid open',
      alt: 'A white top-loading washer with the lid raised: the stainless wash basket with a tall center agitator and a blue fabric softener cup on top, the lid lock on the deck at the back edge of the opening, the bleach dispenser in the deck, and the console with a large dial and three small knobs.',
      baseImage: '/images/guides/kenmore-washer/cutaway-top',
      baseSize: [1455, 1470],
      viewBox: [40, 20, 970, 980],
      hidden: [
        { id: 'pFill', d: 'M800,440 C740,470 680,510 620,560' },
      ],
      flows: [
        { id: 'fFill', cls: 'cold', href: 'pFill' },
      ],
      shapes: [
        '<polygon data-part="basket" points="282,452 718,452 718,728 282,728"/>',
        '<polygon data-part="lid" points="58,165 488,30 545,360 182,595"/>',
        '<polygon data-part="console" points="508,150 1005,280 1005,442 540,330"/>',
        '<polygon data-part="agitator" points="432,575 568,575 568,735 432,735"/>',
        '<polygon data-part="cup" points="448,505 558,505 558,568 448,568"/>',
        '<polygon data-part="lidlock" points="598,398 662,398 662,438 598,438"/>',
        '<polygon data-part="bleach" points="702,392 908,450 900,495 700,440"/>',
      ].join('\n'),
      anchor: {
        basket: [340, 650], lid: [300, 300], console: [780, 320], agitator: [500, 660], cup: [503, 535], lidlock: [630, 418], bleach: [800, 445],
      },
    },
    {
      key: 'under', label: 'Top-load · from underneath',
      alt: 'A top-loading washer tipped back in a repair shop with the bottom open: the white outer tub, two suspension rods running up to the top corners, the gearcase in the center with a shift actuator above it, the drive motor and its pulley on the right, the belt to the gearcase pulley, and the drain pump with its hoses on the lower left.',
      baseImage: '/images/guides/kenmore-washer/cutaway-under',
      baseSize: [1260, 1260],
      viewBox: [100, 100, 840, 840],
      hidden: [
        { id: 'pBelt', d: 'M720,690 C760,620 800,560 808,525 C700,640 620,740 555,810' },
        { id: 'pDrain', d: 'M290,740 C250,700 230,650 205,600' },
      ],
      flows: [
        { id: 'fBelt', cls: 'hot', href: 'pBelt' },
        { id: 'fDrain', cls: 'cold', href: 'pDrain' },
      ],
      shapes: [
        '<polygon data-part="tub" points="270,150 760,150 760,420 270,420"/>',
        '<polygon data-part="rods" points="300,148 332,158 248,385 222,372"/>',
        '<polygon data-part="rods2" points="708,150 735,142 812,375 788,388"/>',
        '<polygon data-part="gearcase" points="392,548 642,548 642,770 392,770"/>',
        '<polygon data-part="shifter" points="476,432 586,432 586,526 476,526"/>',
        '<polygon data-part="motor" points="652,602 782,602 782,752 652,752"/>',
        '<polygon data-part="belt" points="768,488 848,488 848,565 768,565"/>',
        '<polygon data-part="pulley" points="492,752 616,752 616,862 492,862"/>',
        '<polygon data-part="pump" points="222,668 358,668 358,818 222,818"/>',
        '<polygon data-part="hose" points="172,588 262,588 262,742 172,742"/>',
      ].join('\n'),
      anchor: {
        tub: [515, 270], rods: [270, 270], rods2: [765, 270], gearcase: [515, 660], shifter: [530, 478], motor: [716, 678], belt: [808, 526], pulley: [554, 806], pump: [290, 743], hose: [215, 665],
      },
    },
    {
      key: 'front', label: 'Front-load · door open',
      alt: 'A white front-loading washer with the round door swung open: the gray rubber door boot around the opening, the stainless drum with lifters, the door hook on the door and the lock beside the opening, the detergent drawer pulled out at the top left, the control panel with a dial and display, and the small access door at the bottom right opened to show the drain pump filter cap.',
      baseImage: '/images/guides/kenmore-washer/cutaway-front',
      baseSize: [1395, 1485],
      viewBox: [20, 15, 930, 990],
      hidden: [
        { id: 'pWater', d: 'M330,120 C420,200 520,300 590,420' },
        { id: 'pOut', d: 'M600,650 C660,740 740,820 810,880' },
      ],
      flows: [
        { id: 'fWater', cls: 'cold', href: 'pWater' },
        { id: 'fOut', cls: 'cold', href: 'pOut' },
      ],
      shapes: [
        '<path data-part="boot" fill-rule="evenodd" d="M385,465 a210,210 0 1,0 420,0 a210,210 0 1,0 -420,0 Z M425,465 a170,170 0 1,0 340,0 a170,170 0 1,0 -340,0 Z"/>',
        '<path data-part="drum" d="M425,465 a170,170 0 1,0 340,0 a170,170 0 1,0 -340,0 Z"/>',
        '<polygon data-part="door" points="40,230 230,205 390,380 390,560 300,730 230,800 40,760"/>',
        '<polygon data-part="hook" points="55,512 112,512 112,572 55,572"/>',
        '<polygon data-part="lock" points="806,448 846,448 846,488 806,488"/>',
        '<polygon data-part="drawer" points="195,20 455,20 455,185 195,185"/>',
        '<polygon data-part="panel" points="500,35 940,35 940,190 500,190"/>',
        '<polygon data-part="filter" points="728,828 900,828 900,1000 728,1000"/>',
      ].join('\n'),
      anchor: {
        boot: [792, 470], drum: [595, 465], door: [210, 500], hook: [83, 542], lock: [826, 468], drawer: [325, 102], panel: [720, 112], filter: [812, 885],
      },
    },
  ],
  controls: { start: 'Run a load', steam: 'Won\'t drain', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Water' },
    { cls: 'h', text: 'Drive' },
  ],
  idle: 'Tap any part on any of the three pictures, or press Run a load and follow a top-loader, then a front-loader.',
  lead: 'Two walk-throughs: how a Kenmore washer runs a load, and the order our techs check one that won\'t drain or spin.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years of use.',
  },
  scale: {
    part: 'boot',
    on: 'Years-later mode: tap the door boot, the drain filter, the detergent drawer or the drain pump to see good next to years of use.',
    off: 'Back to a well-kept washer.',
  },
  negParts: ['boot', 'filter', 'drawer', 'pump'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    boot: 'Mold and lint in the bottom fold, then a tear. Leaks at the door.',
    filter: 'Packed with lint, coins and a hair tie. Won\'t drain.',
    drawer: 'Caked with detergent gel and mold. Smell and poor rinsing.',
    pump: 'A sock wrapped around the impeller. Hums, no drain.',
  },
  parts: {
    basket: {
      c: 'Top-load · you can check',
      n: 'Wash basket',
      b: 'Holds the clothes.',
      w: 'Turns freely by hand but not in spin: the drive, not the basket.',
    },
    lid: {
      c: 'Top-load',
      n: 'Lid',
      b: 'Closes onto the lid lock.',
      w: 'A bent lid keeps it from locking.',
    },
    console: {
      c: 'Controls · technician',
      n: 'Console and board',
      b: 'Cycles and codes.',
      w: 'Several codes on a washer 8 or more years old: board $580 to $880.',
    },
    agitator: {
      c: 'Top-load · you can check',
      n: 'Agitator',
      b: 'Moves the clothes through the water.',
      w: 'Turns freely but the basket doesn\'t: a worn drive or coupler.',
    },
    cup: {
      c: 'Top-load · you can check',
      n: 'Softener cup',
      b: 'Releases softener in the rinse.',
      w: 'Rinse it out; buildup clogs it.',
    },
    lidlock: {
      c: 'Top-load · technician',
      n: 'Lid lock',
      b: 'Locks the lid before spin.',
      w: 'The most common top-load call: F5E1 to F5E3. $260 to $440.',
    },
    bleach: {
      c: 'Top-load · you can check',
      n: 'Bleach dispenser',
      b: 'Feeds bleach with the fill water.',
      w: 'Don\'t overfill it.',
    },
    tub: {
      c: 'Top-load',
      n: 'Outer tub',
      b: 'Holds the water around the basket.',
      w: 'Water under the washer: check the hoses first.',
    },
    rods: {
      c: 'Top-load · technician',
      n: 'Suspension rods',
      b: 'Hold the tub level in spin.',
      w: 'Banging or uL with a balanced load: set $440 to $640.',
    },
    rods2: {
      c: 'Top-load · technician',
      n: 'Suspension rods',
      b: 'One at each corner.',
      w: 'Replaced as a set.',
    },
    gearcase: {
      c: 'Top-load · technician',
      n: 'Gearcase',
      b: 'Turns the agitator and spins the basket.',
      w: 'Grinding, or a basket that won\'t spin.',
    },
    shifter: {
      c: 'Top-load · technician',
      n: 'Shift actuator',
      b: 'Switches the gearcase between wash and spin.',
      w: 'Stuck in one mode: washes but won\'t spin.',
    },
    motor: {
      c: 'Top-load · technician',
      n: 'Drive motor',
      b: 'Runs the belt.',
      w: 'F7E1, no movement or a burnt smell: $340 to $620.',
    },
    belt: {
      c: 'Top-load · technician',
      n: 'Belt and motor pulley',
      b: 'Carries the motor to the gearcase.',
      w: 'Glazed or off: motor hums, basket barely moves.',
    },
    pulley: {
      c: 'Top-load · technician',
      n: 'Drive pulley',
      b: 'On the gearcase.',
      w: 'A cracked hub slips under load.',
    },
    pump: {
      c: 'Drain · technician',
      n: 'Drain pump',
      b: 'Pumps the water out.',
      w: 'Socks and coins jam it. F9E1 with a clear hose: $380 to $540.',
    },
    hose: {
      c: 'Drain · you can check',
      n: 'Drain hose',
      b: 'Runs to the standpipe.',
      w: 'Kinked or pushed too deep: slow drain or siphoning.',
    },
    boot: {
      c: 'Front-load · you can check',
      n: 'Door boot',
      b: 'Seals the door to the tub.',
      w: 'Wipe the fold; a torn boot leaks at the door, $285 to $425.',
    },
    drum: {
      c: 'Front-load',
      n: 'Drum and bearing',
      b: 'Spins on a bearing at the back.',
      w: 'A roar that rises with spin: bearing and seal $585 to $880.',
    },
    door: {
      c: 'Front-load · you can check',
      n: 'Door',
      b: 'Its hook engages the lock.',
      w: 'Leave it ajar between loads.',
    },
    hook: {
      c: 'Front-load',
      n: 'Door hook',
      b: 'Reaches the lock.',
      w: 'Bent: the washer won\'t lock or start.',
    },
    lock: {
      c: 'Front-load · technician',
      n: 'Door lock',
      b: 'Locks the door for the cycle.',
      w: 'Won\'t lock or won\'t release: $260 to $440.',
    },
    drawer: {
      c: 'Front-load · you can check',
      n: 'Detergent drawer',
      b: 'Water flushes the detergent in.',
      w: 'Rinse it monthly; HE detergent only.',
    },
    panel: {
      c: 'Controls · technician',
      n: 'Control panel',
      b: 'Cycles and codes.',
      w: 'Write down the code before you call.',
    },
    filter: {
      c: 'Drain · you can check',
      n: 'Drain pump filter',
      b: 'Catches coins and lint before the pump.',
      w: 'Clears about half of drain faults. Towels down first.',
    },
  },
  brew: [
    {
      t: `Top-load: the ${t('lidlock', 'lid lock')} locks and water fills the ${t('basket', 'basket')}.`,
      sc: 'A failed lock: the washer just sits.',
      cool: ['lidlock', 'basket', 'lid', 'bleach', 'cup'], flows: ['fFill'], view: 'top',
      s: 'Slow fill: check the taps and hose screens.',
    },
    {
      t: `The ${t('motor', 'motor')} drives the ${t('gearcase', 'gearcase')} through the ${t('belt', 'belt')}; the ${t('agitator', 'agitator')} moves the clothes.`,
      cool: ['motor', 'belt', 'pulley', 'gearcase', 'shifter'], flows: ['fBelt'], view: 'under',
      s: 'The shifter flips it to spin.',
    },
    {
      t: `The ${t('pump', 'drain pump')} empties the tub, then the basket spins on the ${t('rods', 'suspension')}.`,
      sc: 'A sock in the pump stops the drain.',
      cool: ['pump', 'hose', 'rods', 'rods2', 'tub'], flows: ['fDrain'], view: 'under',
      s: 'Banging in spin points at the rods.',
    },
    {
      t: `Front-load: the ${t('lock', 'door lock')} closes, water flushes the ${t('drawer', 'drawer')} into the ${t('drum', 'drum')}.`,
      sc: 'Mold in the drawer and the boot.',
      cool: ['lock', 'hook', 'drawer', 'drum', 'boot', 'door'], flows: ['fWater'], view: 'front',
      s: 'The boot seals the door.',
    },
    {
      t: `Water drains through the ${t('filter', 'pump filter')} on its way out.`,
      sc: 'A packed filter: won\'t drain.',
      cool: ['filter'], flows: ['fOut'], view: 'front',
      s: 'Clean it every few months.',
    },
  ],
  steam: [
    {
      t: `Front-load: the ${t('filter', 'drain filter')}.`,
      glow: ['filter'], view: 'front',
      s: 'Clears about half of drain faults.',
    },
    {
      t: `Then the ${t('hose', 'drain hose')}.`,
      glow: ['hose'], view: 'under',
      s: 'Kinks and clogs.',
    },
    {
      t: `Then the ${t('pump', 'drain pump')}.`,
      glow: ['pump'], view: 'under',
      s: '$380 to $540.',
    },
    {
      t: `Top-load that won't spin: the ${t('lidlock', 'lid lock')}.`,
      glow: ['lidlock'], view: 'top',
      s: '$260 to $440.',
    },
  ],
  done: {
    brew: 'Lock, fill, wash, drain, spin. Tap any part, or see the order we check a Kenmore that won\'t drain.',
    brewsc: 'That is a Kenmore after years of use. Turn the mode off to compare.',
    steam: 'Filter, hose, pump, then the lid lock. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Kenmore washer is doing. Red is what we check first, blue is next.',
    items: {
      drain: {
        t: 'Won\'t drain',
        s: ['filter', 'hose', 'pump'],
        u: 'Filter, hose, then the pump.',
        c: 'Front-load: clean the filter.',
      },
      spin: {
        t: 'Won\'t spin',
        s: ['lidlock', 'shifter', 'belt'],
        u: 'Lid lock, then the drive.',
        c: 'Redistribute the load and retry.',
      },
      sits: {
        t: 'Just sits there',
        s: ['lidlock', 'lock', 'console'],
        u: 'Lid or door lock.',
        c: 'Close the lid firmly; check the breaker.',
      },
      bang: {
        t: 'Bangs in spin',
        s: ['rods', 'rods2', 'drum'],
        u: 'Suspension or a bearing.',
        c: 'Level the feet; smaller load.',
      },
      leak: {
        t: 'Leaks',
        s: ['boot', 'hose', 'filter'],
        u: 'Boot, hoses or the filter cap.',
        c: 'Tighten the filter cap.',
      },
      smell: {
        t: 'Smells',
        s: ['boot', 'drawer'],
        u: 'Mold in the boot and drawer.',
        c: 'Wipe the fold; door ajar.',
      },
      agitator: {
        t: 'Agitator turns, clothes don\'t move',
        s: ['agitator', 'gearcase'],
        u: 'Worn drive parts.',
        c: 'Don\'t overload.',
      },
      noise: {
        t: 'Grinding or roaring',
        s: ['gearcase', 'drum'],
        u: 'Gearcase or bearing.',
        c: 'Note when it happens.',
      },
    },
  },
};
