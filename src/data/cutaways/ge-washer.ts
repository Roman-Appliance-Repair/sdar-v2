// GE washer: a GTW-style top-loader from above with the lid open, the same kind of machine from underneath
// (motor, belt, drive pulley, drain pump, suspension), and a GFW-style front-loader with the door open and the
// filter panel down. Three generated pictures with no brand marks (a motor sticker blurred): top (served
// x 40–1020, y 20–920), under (x 40–1000, y 110–910), front (x 30–910, y 40–1000). Facts and prices from
// brands/ge-washer-repair and washer-repair/ge-error-codes at the higher of our pages (owner ruling 2026-12-23).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const geWasher: CutawayData = {
  slug: 'ge-washer',
  scope: 'gew',
  imgPrefix: 'ge-washer',
  figLabel: 'FIG. 01 · GE washer: a GTW top-loader from above and from underneath, and a GFW front-loader with the door open',
  views: [
    {
      key: 'top', label: 'Top-load · lid open',
      alt: 'A white top-load washer with the lid open: the stainless wash basket with a center agitator, the dispenser cup in the top deck, a bleach opening on the right, the lid lock area at the back corner of the lid opening, and the control console behind.',
      baseImage: '/images/guides/ge-washer/cutaway-top',
      baseSize: [1470, 1350],
      viewBox: [40, 20, 980, 900],
      hidden: [
        { id: 'pFill', d: 'M640,250 C620,330 580,400 540,470' },
      ],
      flows: [
        { id: 'fFill', cls: 'cold', href: 'pFill' },
      ],
      shapes: [
        '<polygon data-part="cabinet" points="60,330 1020,500 1020,920 440,920 160,820 60,450"/>',
        '<polygon data-part="lid" points="75,140 495,15 575,320 185,515"/>',
        '<polygon data-part="console" points="540,100 670,120 700,240 560,270"/>',
        '<polygon data-part="dispenser" points="595,262 722,268 702,322 608,322"/>',
        '<polygon data-part="bleach" points="758,498 838,498 832,582 762,578"/>',
        '<polygon data-part="basket" points="300,420 500,395 700,420 722,560 700,690 500,712 320,690 292,560"/>',
        '<polygon data-part="agitator" points="440,490 578,490 578,702 440,702"/>',
        '<polygon data-part="lidlock" points="545,282 600,282 600,345 545,345"/>',
      ].join('\n'),
      anchor: {
        cabinet: [800, 760], lid: [330, 260], console: [620, 180], dispenser: [658, 292], bleach: [798, 540], basket: [360, 600], agitator: [509, 560], lidlock: [572, 312],
      },
    },
    {
      key: 'under', label: 'Top-load · underneath',
      alt: 'The underside of a top-load washer tipped back: the round outer tub, an electric motor on the left with a small pulley, a drive belt to the large center pulley, a drain pump and hose at the bottom, and suspension springs at the corners.',
      baseImage: '/images/guides/ge-washer/cutaway-under',
      baseSize: [1440, 1200],
      viewBox: [40, 110, 960, 800],
      hidden: [
        { id: 'pBelt', d: 'M255,640 C300,560 380,470 470,430 C560,410 640,470 650,560' },
        { id: 'pOut', d: 'M520,760 C560,800 620,820 700,800' },
      ],
      flows: [
        { id: 'fBelt', cls: 'hot', href: 'pBelt' },
        { id: 'fOut', cls: 'cold', href: 'pOut' },
      ],
      shapes: [
        '<polygon data-part="frame" points="40,170 990,170 990,890 160,890 40,190"/>',
        '<polygon data-part="tub" points="300,230 700,220 815,420 790,640 640,770 380,770 230,620 215,420"/>',
        '<polygon data-part="pulley" points="380,415 655,415 655,670 380,670"/>',
        '<polygon data-part="motor" points="175,495 345,495 345,705 175,705"/>',
        '<polygon data-part="belt" points="250,612 392,442 418,462 272,680"/>',
        '<polygon data-part="pump" points="455,730 585,730 585,860 455,860"/>',
        '<polygon data-part="hose" points="560,670 715,670 715,830 590,840"/>',
        '<polygon data-part="suspension" points="135,210 275,210 275,305 135,305"/>',
      ].join('\n'),
      anchor: {
        frame: [880, 600], tub: [700, 330], pulley: [517, 542], motor: [260, 600], belt: [330, 560], pump: [520, 795], hose: [650, 760], suspension: [205, 258],
      },
    },
    {
      key: 'front', label: 'Front-load · door open',
      alt: 'A white front-load washer with the door open: the gray rubber door boot around the opening, the stainless drum, the door lock slot on the right of the opening and the latch hook on the door, the detergent drawer pulled out at the top, and the filter access panel open at the bottom.',
      baseImage: '/images/guides/ge-washer/cutaway-front',
      baseSize: [1320, 1440],
      viewBox: [30, 40, 880, 960],
      hidden: [
        { id: 'pDrawer', d: 'M380,170 C420,230 480,280 560,330' },
        { id: 'pDrain', d: 'M590,650 C560,720 480,770 420,820' },
      ],
      flows: [
        { id: 'fDrawer', cls: 'cold', href: 'pDrawer' },
        { id: 'fDrain', cls: 'cold', href: 'pDrain' },
      ],
      shapes: [
        '<polygon data-part="frontcab" points="265,70 900,70 900,925 265,925"/>',
        '<polygon data-part="door" points="40,245 395,245 395,800 40,800"/>',
        '<path data-part="boot" fill-rule="evenodd" d="M480,272 L695,272 L795,380 L800,560 L700,688 L480,690 L378,580 L375,380 Z M500,305 L680,305 L752,400 L752,570 L675,645 L505,645 L428,570 L428,400 Z"/>',
        '<polygon data-part="drum" points="505,305 680,305 752,400 752,570 675,645 505,645 428,570 428,400"/>',
        '<polygon data-part="drawer" points="190,45 500,45 500,195 190,195"/>',
        '<polygon data-part="console2" points="500,80 895,80 895,200 500,200"/>',
        '<polygon data-part="doorlock" points="800,452 838,452 838,498 800,498"/>',
        '<polygon data-part="hook" points="72,528 128,528 128,568 72,568"/>',
        '<polygon data-part="filter" points="310,778 495,778 495,990 310,990"/>',
      ].join('\n'),
      anchor: {
        frontcab: [840, 800], door: [220, 650], boot: [785, 470], drum: [590, 470], drawer: [345, 120], console2: [700, 140], doorlock: [819, 475], hook: [100, 548], filter: [402, 840],
      },
    },
  ],
  controls: { start: 'Run a cycle', steam: 'Why it won\'t spin', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Water' },
    { cls: 'h', text: 'Drive' },
  ],
  idle: 'Tap any part on any of the three pictures, or run a cycle and follow the water in and out of a GE washer.',
  lead: 'Two walk-throughs: how a GE washer runs a load, and the order our techs check one that won\'t spin or drain.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years without care.',
  },
  scale: {
    part: 'boot',
    on: 'Years-later mode: tap the door boot, the drain filter, the detergent drawer or the drive belt to see good next to years without care.',
    off: 'Back to a well-kept washer.',
  },
  negParts: ['boot', 'filter', 'drawer', 'belt'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    boot: 'Mildew, lint and a coin in the fold, and a tear. That is the door leak.',
    filter: 'A sock, coins and lint. No drain.',
    drawer: 'Caked detergent and mold. It smells.',
    belt: 'Glazed and cracked. The motor hums, the basket barely turns.',
  },
  parts: {
    cabinet: {
      c: 'Cabinet',
      n: 'Cabinet',
      b: 'Holds the tub on its suspension.',
      w: 'Level it; a rocking washer walks.',
    },
    lid: {
      c: 'Top-load · you can check',
      n: 'Lid',
      b: 'Must be shut and locked to spin.',
      w: 'A bent lid misses the switch.',
    },
    lidlock: {
      c: 'Top-load · technician',
      n: 'Lid switch and lock',
      b: 'Tells the board the lid is shut, then locks it.',
      w: 'Year 3 to 6: switch $145 to $245, lock motor $260 to $440. No spin by design.',
    },
    console: {
      c: 'Controls · technician',
      n: 'Console and control board',
      b: 'Runs every step of the cycle.',
      w: 'Solder-joint faults: $345 to $525, programming included.',
    },
    dispenser: {
      c: 'Top-load · you can check',
      n: 'Dispenser',
      b: 'Fabric softener and detergent.',
      w: 'Gummed up: rinse it in warm water.',
    },
    bleach: {
      c: 'Top-load · you can check',
      n: 'Bleach cup',
      b: 'Flushes bleach in at the right time.',
      w: 'Overfilled, it goes in early.',
    },
    basket: {
      c: 'Top-load',
      n: 'Wash basket',
      b: 'Spins the water out.',
      w: 'Won\'t spin: lid lock, belt, coupling.',
    },
    agitator: {
      c: 'Top-load · technician',
      n: 'Agitator',
      b: 'Rolls the clothes.',
      w: 'Turns freely by hand: worn coupling. Belt and agitator service $185 to $285.',
    },
    frame: {
      c: 'Cabinet',
      n: 'Cabinet frame',
      b: 'Seen from below.',
      w: 'Tip it back only with help.',
    },
    tub: {
      c: 'Top-load',
      n: 'Outer tub',
      b: 'Holds the water.',
      w: 'Leaks from below: seal or hose.',
    },
    pulley: {
      c: 'Drive · technician',
      n: 'Drive pulley',
      b: 'Turns the transmission.',
      w: 'Slipping here: motor runs, basket doesn\'t.',
    },
    motor: {
      c: 'Drive · technician',
      n: 'Drive motor',
      b: 'Powers agitate and spin.',
      w: 'Dead motor: $385 to $580.',
    },
    belt: {
      c: 'Drive · technician',
      n: 'Drive belt',
      b: 'Links motor to pulley.',
      w: 'Burning-rubber smell or slow spin: belt and agitator service $185 to $285.',
    },
    pump: {
      c: 'Drain · technician',
      n: 'Drain pump',
      b: 'Pumps the water out.',
      w: 'The most common no-drain repair: $380 to $540.',
    },
    hose: {
      c: 'Drain · you can check',
      n: 'Drain hose',
      b: 'Runs out the back to the standpipe.',
      w: 'Kinked behind the machine: check it first.',
    },
    suspension: {
      c: 'Suspension · technician',
      n: 'Suspension',
      b: 'Springs and rods that hang the tub.',
      w: 'Banging on spin: $440 to $640.',
    },
    frontcab: {
      c: 'Cabinet',
      n: 'Front-load cabinet',
      b: 'GFW and Profile front-loaders.',
      w: 'Shocks inside damp the drum.',
    },
    door: {
      c: 'Front-load · you can check',
      n: 'Door',
      b: 'Seals against the boot.',
      w: 'Leave it open after a wash.',
    },
    boot: {
      c: 'Front-load · you can check',
      n: 'Door boot',
      b: 'Rubber seal between door and drum.',
      w: 'Year 7 to 9: torn or moldy, $285 to $425. Sealant doesn\'t fix a tear.',
    },
    drum: {
      c: 'Front-load',
      n: 'Drum',
      b: 'Tumbles and spins the load.',
      w: 'Grinding on spin: shocks or bearings.',
    },
    drawer: {
      c: 'Front-load · you can check',
      n: 'Detergent drawer',
      b: 'Water flushes detergent in.',
      w: 'Pull it out and clean it monthly.',
    },
    console2: {
      c: 'Controls · technician',
      n: 'Control panel',
      b: 'Front-load controls and board.',
      w: 'All lights blinking: lock or board.',
    },
    doorlock: {
      c: 'Front-load · technician',
      n: 'Door lock',
      b: 'Must lock before any cycle starts.',
      w: 'The GFW490 blinking-lights pattern: $260 to $440.',
    },
    hook: {
      c: 'Front-load',
      n: 'Latch hook',
      b: 'Engages the door lock.',
      w: 'Bent hook, no lock.',
    },
    filter: {
      c: 'Drain · you can check',
      n: 'Drain filter',
      b: 'Behind the panel at the bottom-front.',
      w: 'Clear it first: four in ten no-drain calls end here.',
    },
  },
  brew: [
    {
      t: `The ${t('lidlock', 'lid lock')} or ${t('doorlock', 'door lock')} engages first.`,
      sc: 'A worn lock stops everything.',
      cool: ['lidlock', 'lid'], view: 'top',
      s: 'No lock, no cycle.',
    },
    {
      t: `Water fills through the ${t('dispenser', 'dispenser')} into the ${t('basket', 'basket')}.`,
      cool: ['dispenser', 'basket', 'console'], flows: ['fFill'], view: 'top',
      s: 'Inlet valve $260 to $380.',
    },
    {
      t: `The ${t('motor', 'motor')} turns the ${t('belt', 'belt')} and ${t('pulley', 'pulley')}.`,
      sc: 'A glazed belt slips.',
      cool: ['motor', 'belt', 'pulley'], flows: ['fBelt'], view: 'under',
      s: 'The agitator rolls the clothes.',
    },
    {
      t: `The ${t('pump', 'drain pump')} empties the tub through the ${t('hose', 'hose')}.`,
      cool: ['pump', 'hose', 'tub'], flows: ['fOut'], view: 'under',
      s: 'Then the spin.',
    },
    {
      t: `On a front-loader, water runs from the ${t('drawer', 'drawer')} into the ${t('drum', 'drum')}, sealed by the ${t('boot', 'boot')}.`,
      sc: 'Mildew in the boot, a clogged filter.',
      cool: ['drawer', 'drum', 'boot', 'doorlock', 'filter'], flows: ['fDrawer', 'fDrain'], view: 'front',
      s: 'It drains through the filter.',
    },
  ],
  steam: [
    {
      t: `First the ${t('filter', 'filter')} and ${t('hose', 'hose')}.`,
      glow: ['filter'], view: 'front',
      s: 'Four in ten end here, no parts.',
    },
    {
      t: `Then the ${t('lidlock', 'lid')} or ${t('doorlock', 'door')} lock.`,
      glow: ['lidlock'], view: 'top',
      s: '$260 to $440.',
    },
    {
      t: `Then the ${t('pump', 'drain pump')}.`,
      glow: ['pump'], view: 'under',
      s: '$380 to $540.',
    },
    {
      t: `Then the ${t('belt', 'belt')} and coupling.`,
      glow: ['belt', 'pulley'], view: 'under',
      s: '$185 to $285.',
    },
    {
      t: `Last the ${t('console', 'board')}.`,
      glow: ['console'], view: 'top',
      s: '$345 to $525.',
    },
  ],
  done: {
    brew: 'Lock, fill, drive, drain, spin. Tap any part, or see the order we check a GE that won\'t spin.',
    brewsc: 'That is a GE washer after years of heavy detergent and a closed door. Turn the mode off to compare.',
    steam: 'Filter, lock, pump, belt, then the board: cheapest and most likely first. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your GE washer is doing. Red is what we check first, blue is next.',
    items: {
      nospin: {
        t: 'Won\'t spin',
        s: ['lidlock', 'belt', 'pump'],
        u: 'Lock, belt, drain.',
        c: 'Shut the lid firmly; check for standing water.',
      },
      nodrain: {
        t: 'Won\'t drain',
        s: ['filter', 'hose', 'pump'],
        u: 'Filter, hose, then the pump.',
        c: 'Clear the filter; straighten the hose.',
      },
      blink: {
        t: 'All lights blinking',
        s: ['doorlock', 'console2'],
        u: 'Door lock or the board.',
        c: 'Cut power for a minute, then retry.',
      },
      leakdoor: {
        t: 'Leaks at the door',
        s: ['boot', 'door'],
        u: 'Torn or dirty boot.',
        c: 'Wipe the fold; look for a tear.',
      },
      noise: {
        t: 'Bangs or grinds on spin',
        s: ['suspension', 'drum'],
        u: 'Suspension, shocks or bearings.',
        c: 'Spread the load; level the washer.',
      },
      noagitate: {
        t: 'Motor hums, no agitation',
        s: ['agitator', 'belt', 'pulley'],
        u: 'Coupling or belt.',
        c: 'Note a burning-rubber smell.',
      },
      smell: {
        t: 'Smells musty',
        s: ['boot', 'drawer', 'filter'],
        u: 'Mildew in the boot and drawer.',
        c: 'Clean them; leave the door open.',
      },
      nostart: {
        t: 'Won\'t start',
        s: ['lidlock', 'console'],
        u: 'Lock, board, or a fuse on it.',
        c: 'Check the outlet and breaker.',
      },
    },
  },
};
