// Electrolux front-load washer (EFLS / EFLW, belt drive, Perfect Steam on many models). Three generated
// pictures with no brand marks: the front with the door open and the kickplate open (1024 grid, served
// x 30–950, y 40–1000), the side with the panel removed (served x 50–970, y 40–1000; steam box lettering
// and motor label blurred) and the back with the rear panel off (served x 100–920, y 20–1000; board
// label and pulley lettering blurred). Facts and codes from brands/electrolux-washer-repair; prices at
// the higher of our front-load washer ranges (owner ruling 2026-12-23).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const electroluxWasher: CutawayData = {
  slug: 'electrolux-washer',
  scope: 'elw',
  imgPrefix: 'electrolux-washer',
  figLabel: 'FIG. 01 · Electrolux front-load washer: the front with the door open, the side with the panel off, and the back',
  views: [
    {
      key: 'front', label: 'Front · door open',
      alt: 'A titanium gray front-load washer from the front with the round glass door swung open: the gray rubber door boot around the opening, the stainless drum inside, the latch hook on the door, the door lock in the frame to the right, the detergent drawer at the top left, the control panel with a round knob at the top right, and the small kickplate door open on the round drain pump filter cap.',
      baseImage: '/images/guides/electrolux-washer/cutaway-front',
      baseSize: [1380, 1440],
      viewBox: [30, 40, 920, 960],
      hidden: [
        { id: 'pFill', d: 'M360,170 C420,240 500,320 600,400' },
      ],
      flows: [
        { id: 'fFill', cls: 'cold', href: 'pFill' },
      ],
      shapes: [
        '<polygon data-part="console" points="515,62 925,62 925,195 515,195"/>',
        '<polygon data-part="dispenser" points="232,50 478,50 478,198 232,198"/>',
        '<polygon data-part="door" points="45,230 300,220 400,420 390,700 300,800 120,780 45,560"/>',
        '<polygon data-part="hook" points="380,395 410,395 410,440 380,440"/>',
        '<polygon data-part="drum" points="470,320 760,320 760,630 470,630"/>',
        '<polygon data-part="boot" points="420,290 810,290 810,330 795,650 600,690 420,640 410,330"/>',
        '<polygon data-part="lock" points="815,460 860,460 860,510 815,510"/>',
        '<polygon data-part="filter" points="700,835 890,835 890,995 700,995"/>',
      ].join('\n'),
      anchor: {
        console: [720, 128], dispenser: [355, 124], door: [200, 520], hook: [395, 418], drum: [615, 470], boot: [612, 665], lock: [837, 485], filter: [790, 890],
      },
    },
    {
      key: 'side', label: 'Side · panel off',
      alt: 'A front-load washer from the side with the panel removed: the white outer tub hanging from two springs at the top, two shock absorbers underneath, the three-arm drum spider and pulley at the back with the belt down to the motor, the drain pump and hoses at the bottom front, the inlet valves and hoses at the top rear, and the steam generator box at the top.',
      baseImage: '/images/guides/electrolux-washer/cutaway-side',
      baseSize: [1380, 1440],
      viewBox: [50, 40, 920, 960],
      hidden: [
        { id: 'pSpin', d: 'M765,820 C760,700 770,560 770,470' },
        { id: 'pOut', d: 'M260,700 C240,760 250,820 290,850' },
      ],
      flows: [
        { id: 'fSpin', cls: 'hot', href: 'pSpin' },
        { id: 'fOut', cls: 'vent', href: 'pOut' },
      ],
      shapes: [
        '<polygon data-part="springs" points="268,80 305,80 305,300 268,300"/>',
        '<polygon data-part="springs" points="468,80 505,80 505,300 468,300"/>',
        '<polygon data-part="steam" points="530,65 685,65 685,165 530,165"/>',
        '<polygon data-part="inlet" points="760,80 880,80 880,150 760,150"/>',
        '<polygon data-part="tub" points="200,200 620,200 620,740 200,740"/>',
        '<polygon data-part="spider" points="615,270 700,270 700,640 615,640"/>',
        '<polygon data-part="pulley" points="700,330 845,330 845,610 700,610"/>',
        '<polygon data-part="belt" points="700,610 740,610 755,800 725,800"/>',
        '<polygon data-part="shock" points="480,650 530,650 530,945 480,945"/>',
        '<polygon data-part="shock" points="630,685 675,685 675,945 630,945"/>',
        '<polygon data-part="motor" points="545,750 785,750 785,880 545,880"/>',
        '<polygon data-part="pump" points="208,805 385,805 385,945 208,945"/>',
      ].join('\n'),
      anchor: {
        springs: [287, 190], steam: [607, 115], inlet: [820, 115], tub: [380, 470], spider: [657, 455], pulley: [772, 470], belt: [740, 705], shock: [505, 800], motor: [640, 815], pump: [296, 875],
      },
    },
    {
      key: 'back', label: 'Back · panel off',
      alt: 'The back of a front-load washer with the rear panel removed: the round back of the outer tub, a large aluminum drum pulley in the middle with a ribbed belt down to the motor at the bottom, the control board in a plastic box at the top left, the inlet valve with blue and red hose connections at the top right, and the corrugated drain hose running down the right side.',
      baseImage: '/images/guides/electrolux-washer/cutaway-back',
      baseSize: [1230, 1470],
      viewBox: [100, 20, 820, 980],
      hidden: [
        { id: 'pIn', d: 'M745,170 C720,230 680,260 620,290' },
        { id: 'pHose', d: 'M680,870 C780,820 850,700 850,500 C850,330 840,230 840,150' },
      ],
      flows: [
        { id: 'fIn', cls: 'cold', href: 'pIn' },
        { id: 'fHose', cls: 'vent', href: 'pHose' },
      ],
      shapes: [
        '<polygon data-part="board" points="150,55 405,55 405,195 150,195"/>',
        '<polygon data-part="inlet" points="690,70 815,70 815,175 690,175"/>',
        '<polygon data-part="tubback" points="170,160 640,160 640,330 330,330 330,680 640,680 640,800 170,800"/>',
        '<polygon data-part="pulley" points="330,330 690,330 690,690 330,690"/>',
        '<polygon data-part="belt" points="370,690 410,690 440,780 395,790"/>',
        '<polygon data-part="motor" points="410,780 615,780 615,990 410,990"/>',
        '<polygon data-part="hose" points="815,200 875,200 875,780 700,900 650,880 820,750"/>',
      ].join('\n'),
      anchor: {
        board: [278, 125], inlet: [752, 122], tubback: [240, 480], pulley: [510, 510], belt: [405, 740], motor: [512, 885], hose: [850, 500],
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
  lead: 'Two walk-throughs: how an Electrolux front-loader fills, washes and spins, and the order our techs check when it stops with water in the drum.',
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
    steam: {
      c: 'Steam · technician',
      n: 'Steam generator',
      b: 'Makes steam for the steam cycles.',
      w: 'Steam stops, washing works: heater $260 to $460.',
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
      w: 'Several codes at once on an older washer: $580 to $880.',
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
      cool: ['motor', 'belt', 'pulley', 'spider', 'shock', 'springs', 'steam'], flows: ['fSpin'], view: 'side',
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
    label: 'FIG. 02 · Pick what your Electrolux is doing. Red is what we check first, blue is next.',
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
      nosteam: {
        t: 'No steam',
        s: ['steam', 'inlet'],
        u: 'The steam heater or its valve.',
        c: 'Run a normal cycle: if it washes, it\'s the steam side.',
      },
    },
  },
};
