// Frigidaire front-load washer (Affinity FAFW / Gallery FFFW, belt drive). Three generated pictures: the
// front with the door and kickplate open (1024 grid, served x 20–960, y 40–1000), the side with the panel
// removed (served x 100–1000, y 50–990) and the back with the rear panel off (served x 150–870, y 70–980).
// Codes from brands/frigidaire-washer-repair and washer-repair/error-codes (E10 fill, E20 drain, E40 lock,
// E50 motor, E70 sensor); prices at the higher of our front-load washer ranges (owner ruling 2026-12-23).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const frigidaireWasher: CutawayData = {
  slug: 'frigidaire-washer',
  scope: 'frw',
  imgPrefix: 'frigidaire-washer',
  figLabel: 'FIG. 01 · Frigidaire front-load washer: the front with the door open, the side with the panel off, and the back',
  views: [
    {
      key: 'front', label: 'Front · door open',
      alt: 'A white front-load washer from the front with the round glass door swung open: the gray rubber door boot around the opening, the stainless drum inside, the latch hook on the door edge, the door lock beside the opening, the detergent drawer pulled half open at the top left, a knob and display on the top panel, and the small kickplate door open at the bottom right showing the round drain pump filter cap.',
      baseImage: '/images/guides/frigidaire-washer/cutaway-front',
      baseSize: [1410, 1440],
      viewBox: [20, 40, 940, 960],
      hidden: [
        { id: 'pFill', d: 'M400,130 C460,210 540,310 626,420' },
      ],
      flows: [
        { id: 'fFill', cls: 'cold', href: 'pFill' },
      ],
      shapes: [
        '<polygon data-part="console" points="536,58 935,58 935,196 536,196"/>',
        '<polygon data-part="dispenser" points="262,48 535,48 535,196 262,196"/>',
        '<polygon data-part="door" points="40,300 120,240 300,228 410,330 410,700 300,795 120,770 40,680"/>',
        '<polygon data-part="hook" points="68,505 122,505 122,568 68,568"/>',
        '<polygon data-part="boot" points="434,272 812,272 812,668 434,668"/>',
        '<polygon data-part="drum" points="478,305 775,305 775,628 478,628"/>',
        '<polygon data-part="lock" points="816,452 850,452 850,488 816,488"/>',
        '<polygon data-part="filter" points="752,836 848,836 848,918 752,918"/>',
      ].join('\n'),
      anchor: {
        console: [735, 128], dispenser: [398, 122], door: [230, 420], hook: [95, 536], boot: [452, 470], drum: [626, 466], lock: [833, 470], filter: [800, 877],
      },
    },
    {
      key: 'side', label: 'Side · panel off',
      alt: 'A white front-load washer from the side with the panel removed: the white outer tub hanging from two springs at the top, two gray shock absorbers underneath it, the large drum pulley at the back with a ribbed belt down to the motor at the bottom rear, the water inlet valve with red and blue hoses at the top back, and the drain pump with its gray hose at the bottom front.',
      baseImage: '/images/guides/frigidaire-washer/cutaway-side',
      baseSize: [1350, 1410],
      viewBox: [100, 50, 900, 940],
      hidden: [
        { id: 'pSpin', d: 'M720,800 C722,700 716,600 712,430' },
        { id: 'pOut', d: 'M262,830 C300,866 380,884 470,882' },
      ],
      flows: [
        { id: 'fSpin', cls: 'hot', href: 'pSpin' },
        { id: 'fOut', cls: 'vent', href: 'pOut' },
      ],
      shapes: [
        '<polygon data-part="springs" points="248,138 288,138 288,278 248,278"/>',
        '<polygon data-part="springs" points="472,132 512,132 512,278 472,278"/>',
        '<polygon data-part="inlet" points="744,124 852,124 852,202 744,202"/>',
        '<polygon data-part="tub" points="226,160 620,160 620,680 226,680"/>',
        '<polygon data-part="pulley" points="624,298 796,298 796,556 624,556"/>',
        '<polygon data-part="motor" points="598,694 722,694 722,842 598,842"/>',
        '<polygon data-part="belt" points="652,556 792,556 792,800 652,800"/>',
        '<polygon data-part="shock" points="408,606 466,606 466,882 408,882"/>',
        '<polygon data-part="shock" points="468,598 528,598 528,882 468,882"/>',
        '<polygon data-part="pump" points="192,738 332,738 332,852 192,852"/>',
      ].join('\n'),
      anchor: {
        springs: [268, 205], inlet: [798, 162], tub: [410, 420], pulley: [710, 427], motor: [660, 770], belt: [740, 680], shock: [440, 745], pump: [262, 795],
      },
    },
    {
      key: 'back', label: 'Back · panel off',
      alt: 'The back of a white front-load washer with the rear panel removed: the round gray back of the outer tub, a large aluminum drum pulley in the middle with a ribbed belt down to the motor at the bottom, a green control board at the upper left, the inlet valve with braided hot and cold hoses at the top right, and the gray corrugated drain hose looping down the right side.',
      baseImage: '/images/guides/frigidaire-washer/cutaway-back',
      baseSize: [1080, 1365],
      viewBox: [150, 70, 720, 910],
      hidden: [
        { id: 'pIn', d: 'M760,182 C720,250 620,280 520,320' },
        { id: 'pHose', d: 'M690,800 C760,780 900,760 930,640 C900,500 820,400 790,220' },
      ],
      flows: [
        { id: 'fIn', cls: 'cold', href: 'pIn' },
        { id: 'fHose', cls: 'vent', href: 'pHose' },
      ],
      shapes: [
        '<polygon data-part="tubback" points="205,300 300,240 700,240 780,330 780,700 700,780 300,780 205,700"/>',
        '<polygon data-part="pulley" points="326,348 690,348 690,690 326,690"/>',
        '<polygon data-part="spider" points="466,476 554,476 554,560 466,560"/>',
        '<polygon data-part="belt" points="400,690 610,690 560,800 460,800"/>',
        '<polygon data-part="motor" points="420,780 600,780 600,900 420,900"/>',
        '<polygon data-part="board" points="204,134 366,134 366,236 204,236"/>',
        '<polygon data-part="inlet" points="650,134 796,134 796,182 650,182"/>',
        '<polygon data-part="hose" points="720,200 822,200 960,620 960,860 860,860 720,500"/>',
      ].join('\n'),
      anchor: {
        tubback: [260, 520], pulley: [600, 420], spider: [510, 518], belt: [510, 745], motor: [510, 840], board: [285, 185], inlet: [723, 158], hose: [880, 700],
      },
    },
  ],
  controls: { start: 'Run a wash', steam: 'Won\'t drain', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Water in' },
    { cls: 'h', text: 'Drive' },
    { cls: 'v', text: 'Water going out' },
  ],
  idle: 'Tap any part on any of the three pictures, or run a wash and follow the water from the valve through the drum and out the drain hose.',
  lead: 'Two walk-throughs: how a Frigidaire front-loader fills, washes and spins, and the order our techs check when it stops with water in the drum.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years of loads.',
  },
  scale: {
    part: 'boot',
    on: 'Years-later mode: tap the door boot, the pump filter, the drum spider or the shocks to see good next to years of use.',
    off: 'Back to a well-kept washer.',
  },
  negParts: ['boot', 'filter', 'spider', 'shock'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    boot: 'Mildew, a coin and a tear in the bottom fold. Smell first, then a leak.',
    filter: 'Lint, hair, coins and a hair tie. The usual reason for E20.',
    spider: 'Corroded through and cracked. Grinding, then a drum that wobbles.',
    shock: 'Leaking and bent. The tub bangs the cabinet on spin.',
  },
  parts: {
    console: {
      c: 'Controls',
      n: 'Control panel',
      b: 'Cycle choice; shows the E-codes.',
      w: 'Unplug for a minute before reading a code twice.',
    },
    dispenser: {
      c: 'Water · you can check',
      n: 'Detergent drawer',
      b: 'Water flushes detergent in from here.',
      w: 'HE detergent, a small dose. Too much clogs it and makes suds.',
    },
    door: {
      c: 'Door',
      n: 'Door',
      b: 'Seals against the boot.',
      w: 'A sagging hinge keeps the hook from the lock.',
    },
    hook: {
      c: 'Door · you can check',
      n: 'Latch hook',
      b: 'Engages the lock.',
      w: 'Bent or broken: won\'t lock, won\'t start.',
    },
    drum: {
      c: 'Drum',
      n: 'Drum',
      b: 'Turns on the spider and bearing at the back.',
      w: 'Turn it by hand: grinding means the bearing.',
    },
    boot: {
      c: 'Door · you can check',
      n: 'Door boot',
      b: 'Seals the door to the tub.',
      w: 'Torn or moldy: a leak at the door. $285 to $425.',
    },
    lock: {
      c: 'Door · technician',
      n: 'Door lock',
      b: 'Locks the door before water goes in.',
      w: 'E40: lock fault. $260 to $440.',
    },
    filter: {
      c: 'Drain · you can check',
      n: 'Drain pump filter',
      b: 'Catches coins and lint before the pump.',
      w: 'E20 with water in the drum: clean it first.',
    },
    springs: {
      c: 'Tub · technician',
      n: 'Tub springs',
      b: 'Hang the tub from the top.',
      w: 'Stretched or unhooked: the tub sags and bangs.',
    },
    inlet: {
      c: 'Water · technician',
      n: 'Inlet valve',
      b: 'Lets hot and cold water in.',
      w: 'E10 or E11 (slow fill): taps and hose screens first, then the valve $260 to $380.',
    },
    tub: {
      c: 'Tub',
      n: 'Outer tub',
      b: 'Holds the water around the drum.',
      w: 'A crack or a bad seal: water under the washer.',
    },
    spider: {
      c: 'Drive · technician',
      n: 'Drum spider and bearing',
      b: 'Carries the drum at the back.',
      w: 'Grinding or roaring on spin: bearing and seal $585 to $880.',
    },
    pulley: {
      c: 'Drive · technician',
      n: 'Drum pulley',
      b: 'The belt turns the drum through it.',
      w: 'Loose or wobbling: the bearing behind it.',
    },
    belt: {
      c: 'Drive · technician',
      n: 'Drive belt',
      b: 'Runs from the motor to the pulley.',
      w: 'Came off: the motor hums, the drum doesn\'t turn.',
    },
    shock: {
      c: 'Tub · technician',
      n: 'Shock absorbers',
      b: 'Damp the tub on spin.',
      w: 'Banging on spin with a balanced load: $440 to $640.',
    },
    motor: {
      c: 'Drive · technician',
      n: 'Drive motor',
      b: 'Turns the drum through the belt.',
      w: 'E50 or no movement: motor or its sensor, $340 to $620.',
    },
    pump: {
      c: 'Drain · technician',
      n: 'Drain pump',
      b: 'Pumps the water out.',
      w: 'Clean filter, clear hose, still E20: $380 to $540.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Control board',
      b: 'Runs the cycle, reads the lock and the motor.',
      w: 'E70 or several codes at once: a sensor or the board, up to $580 to $880.',
    },
    tubback: {
      c: 'Tub',
      n: 'Back of the tub',
      b: 'The bearing housing is in the middle.',
      w: 'Rust streaks here: water got to the bearing.',
    },
    hose: {
      c: 'Drain · you can check',
      n: 'Drain hose',
      b: 'Carries the water to the standpipe.',
      w: 'Kinked behind the washer: slow drain.',
    },
  },
  brew: [
    {
      t: `Close the door: the ${t('hook', 'hook')} meets the ${t('lock', 'lock')}.`,
      cool: ['hook', 'lock', 'door'], view: 'front',
      s: 'No lock, no water. E40 means a lock fault.',
    },
    {
      t: `The ${t('inlet', 'inlet valve')} opens; the ${t('board', 'board')} counts the water in.`,
      sc: 'Clogged hose screens: slow fill, E10.',
      cool: ['inlet', 'board'], flows: ['fIn'], view: 'back',
      s: 'Both taps have to be open.',
    },
    {
      t: `Water runs through the ${t('dispenser', 'drawer')} into the drum behind the ${t('boot', 'boot')}.`,
      sc: 'A moldy boot: the smell.',
      cool: ['dispenser', 'boot', 'drum'], flows: ['fFill'], view: 'front',
      s: 'HE detergent, a small dose.',
    },
    {
      t: `The ${t('motor', 'motor')} turns the drum through the ${t('belt', 'belt')} and ${t('pulley', 'pulley')}.`,
      sc: 'A worn bearing: grinding on every spin.',
      cool: ['motor', 'belt', 'pulley', 'spider', 'shock', 'springs'], flows: ['fSpin'], view: 'side',
      s: 'Springs and shocks hold the tub steady.',
    },
    {
      t: `The ${t('pump', 'drain pump')} empties the tub out the ${t('hose', 'drain hose')}, then it spins.`,
      sc: 'A clogged filter: water stays in, E20.',
      cool: ['pump', 'hose'], flows: ['fOut', 'fHose'], view: 'back',
      s: 'No drain, no spin.',
    },
  ],
  steam: [
    {
      t: `Water in the drum: open the kickplate and clean the ${t('filter', 'pump filter')}.`,
      glow: ['filter'], view: 'front',
      s: 'Towel and a shallow pan first.',
    },
    {
      t: `Check the ${t('hose', 'drain hose')} isn't kinked.`,
      glow: ['hose'], view: 'back',
      s: 'And not pushed too far into the standpipe.',
    },
    {
      t: `Still E20 and the pump hums: the ${t('pump', 'drain pump')}.`,
      glow: ['pump'], view: 'side',
      s: '$380 to $540.',
    },
    {
      t: `Door still won't open after it drains: the ${t('lock', 'door lock')}.`,
      glow: ['lock'], view: 'front',
      s: '$260 to $440.',
    },
  ],
  done: {
    brew: 'Locked, filled, washed, drained and spun. Tap any part, or see the order we check a washer that won\'t drain.',
    brewsc: 'That is a front-loader after years of loads with nobody wiping the boot or the filter. Turn the mode off to compare.',
    steam: 'Filter, hose, pump, lock: in that order, and the first one is free. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Frigidaire is doing. Red is what we check first, blue is next.',
    items: {
      drain: {
        t: 'Won\'t drain (E20)',
        s: ['filter', 'hose', 'pump'],
        u: 'Filter, hose, then the pump.',
        c: 'Clean the filter behind the kickplate.',
      },
      lockc: {
        t: 'E40 / door won\'t lock',
        s: ['lock', 'hook'],
        u: 'The lock or the hook.',
        c: 'Close the door firmly; check the hook.',
      },
      fill: {
        t: 'E10 / won\'t fill',
        s: ['inlet', 'dispenser'],
        u: 'Taps, hose screens, then the valve.',
        c: 'Open both taps all the way.',
      },
      leakc: {
        t: 'Leaks at the door',
        s: ['boot', 'dispenser'],
        u: 'A torn or dirty door boot.',
        c: 'Check the bottom fold for a tear.',
      },
      smell: {
        t: 'Smells',
        s: ['boot', 'filter'],
        u: 'Mold in the boot, a dirty filter.',
        c: 'Wipe the boot, leave the door open.',
      },
      grind: {
        t: 'Grinds on spin',
        s: ['spider', 'tubback'],
        u: 'The bearing and seal.',
        c: 'Turn the empty drum by hand and listen.',
      },
      bang: {
        t: 'Bangs on spin',
        s: ['shock', 'springs'],
        u: 'Shocks and springs, or a lopsided load.',
        c: 'Redistribute the load; level the feet.',
      },
    },
  },
};
