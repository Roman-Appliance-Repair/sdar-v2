// Whirlpool front-load washer (Duet / WFW family, belt-drive layout; the top-load Cabrio is the same
// platform as the Maytag top-load guide, so this one shows the front-loader). Three generated pictures
// with no brand marks: the front with the door open and the lower panel off (served x 30–930, y 30–990;
// console text blurred), the side with the panel removed (served x 190–850, y 80–950) and the back with
// the rear panel off (served x 190–850, y 50–970). Some newer Whirlpool front-loaders drive the drum
// directly from the back of the tub; that is covered in the text. Codes and prices from our
// whirlpool-error-codes page (FxEy codes, part costs); door boot and bearing from brands/whirlpool-washer-repair.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

const ring = (cx: number, cy: number, r1: number, r2: number) =>
  `M${cx - r1},${cy} a${r1},${r1} 0 1,0 ${2 * r1},0 a${r1},${r1} 0 1,0 ${-2 * r1},0 Z M${cx - r2},${cy} a${r2},${r2} 0 1,1 ${2 * r2},0 a${r2},${r2} 0 1,1 ${-2 * r2},0 Z`;

export const whirlpoolWasher: CutawayData = {
  slug: 'whirlpool-washer',
  scope: 'wwf',
  imgPrefix: 'whirlpool-washer',
  figLabel: 'FIG. 01 · Whirlpool front-load washer: the front, the side with the panel off, and the back',
  views: [
    {
      key: 'front', label: 'Front · door open',
      alt: 'A white front-load washer from the front with the round glass door swung open: the gray rubber door boot around the opening, the stainless drum inside, the latch hook on the door and the lock in the frame to the right, the detergent drawer pulled out at the top left, and the small lower access panel open on the round drain pump filter cap.',
      baseImage: '/images/guides/whirlpool-washer/cutaway-front',
      baseSize: [1350, 1440],
      viewBox: [30, 30, 900, 960],
      hidden: [
        { id: 'pFill', d: 'M340,180 C380,240 450,300 520,360' },
      ],
      flows: [
        { id: 'fFill', cls: 'cold', href: 'pFill' },
      ],
      shapes: [
        '<polygon data-part="console" points="470,45 905,45 905,180 470,180"/>',
        '<polygon data-part="dispenser" points="220,40 465,40 465,190 220,190"/>',
        '<polygon data-part="door" points="40,210 330,210 395,330 395,640 330,760 40,760"/>',
        '<polygon data-part="hook" points="62,465 115,465 115,525 62,525"/>',
        '<circle data-part="drum" cx="592" cy="460" r="168"/>',
        `<path data-part="boot" fill-rule="evenodd" d="${ring(592, 460, 205, 170)}"/>`,
        '<polygon data-part="lock" points="790,420 840,420 840,500 790,500"/>',
        '<polygon data-part="filter" points="285,828 490,828 490,975 285,975"/>',
      ].join('\n'),
      anchor: {
        console: [690, 110], dispenser: [340, 115], door: [120, 600], hook: [88, 495], drum: [592, 470], boot: [592, 270], lock: [815, 460], filter: [400, 900],
      },
    },
    {
      key: 'side', label: 'Side · panel off',
      alt: 'A front-load washer from the side with the side panel removed: the outer tub hanging on two springs from the top and held by two shock absorbers underneath, the perforated drum inside, the three-arm drum spider and bearing hub at the back of the tub, the motor under the tub with the belt up to the rear pulley, the drain pump at the bottom front and the inlet valve at the top rear.',
      baseImage: '/images/guides/whirlpool-washer/cutaway-side',
      baseSize: [990, 1305],
      viewBox: [190, 80, 660, 870],
      hidden: [
        { id: 'pSpin', d: 'M640,860 C700,800 730,700 720,560' },
        { id: 'pOut', d: 'M420,690 C400,740 380,780 360,800' },
      ],
      flows: [
        { id: 'fSpin', cls: 'hot', href: 'pSpin' },
        { id: 'fOut', cls: 'vent', href: 'pOut' },
      ],
      shapes: [
        '<polygon data-part="tub" points="430,245 700,245 700,690 430,690"/>',
        '<polygon data-part="springs" points="478,132 535,132 535,300 478,300"/>',
        '<polygon data-part="springs" points="605,165 665,165 665,255 605,255"/>',
        '<polygon data-part="spider" points="585,310 700,310 700,680 585,680"/>',
        '<polygon data-part="shock" points="445,630 595,630 595,895 445,895"/>',
        '<polygon data-part="motor" points="568,705 705,705 705,885 568,885"/>',
        '<polygon data-part="pump" points="282,745 445,745 445,895 282,895"/>',
      ].join('\n'),
      anchor: {
        tub: [480, 450], springs: [505, 210], spider: [640, 480], shock: [510, 790], motor: [640, 800], pump: [360, 820],
      },
    },
    {
      key: 'back', label: 'Back · panel off',
      alt: 'The back of a front-load washer with the rear panel removed: the round back of the outer tub, a large aluminum pulley in the middle with a ribbed belt down to the motor at the bottom, the control board box at the top left, the water inlet valve with two hose connections at the top right and the drain hose running down the right side.',
      baseImage: '/images/guides/whirlpool-washer/cutaway-back',
      baseSize: [990, 1380],
      viewBox: [190, 50, 660, 920],
      hidden: [
        { id: 'pIn', d: 'M710,190 C700,240 650,260 600,280' },
        { id: 'pHose', d: 'M720,880 C770,800 790,600 790,420 C790,330 760,270 750,220' },
      ],
      flows: [
        { id: 'fIn', cls: 'cold', href: 'pIn' },
        { id: 'fHose', cls: 'vent', href: 'pHose' },
      ],
      shapes: [
        '<polygon data-part="tubback" points="240,205 790,205 790,735 240,735"/>',
        '<polygon data-part="belt" points="378,600 660,600 575,800 465,800"/>',
        '<circle data-part="pulley" cx="512" cy="472" r="140"/>',
        '<polygon data-part="drivemotor" points="420,752 595,752 595,892 420,892"/>',
        '<polygon data-part="board" points="248,92 438,92 438,205 248,205"/>',
        '<polygon data-part="inlet" points="640,90 790,90 790,200 640,200"/>',
        '<polygon data-part="hose" points="740,215 805,215 805,880 700,900 690,850 760,820"/>',
      ].join('\n'),
      anchor: {
        tubback: [300, 300], belt: [600, 640], pulley: [512, 472], drivemotor: [505, 820], board: [340, 150], inlet: [715, 145], hose: [780, 600],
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
  lead: 'Two walk-throughs: how a Whirlpool front-loader fills, washes and spins, and the order our techs check when it stops with water in the drum.',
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
    boot: 'Mold, a hair tie and a coin in the bottom fold, and a small tear. Smell first, then a leak at the door.',
    filter: 'Lint, hair, coins and a sock. The most common reason a Whirlpool front-loader shows F9E1.',
    spider: 'The rear seal let water reach the bearing: white corrosion and rust streaks. Grinding on spin.',
    shock: 'A leaking shock and a cracked bushing. The tub bangs the cabinet on spin.',
  },
  parts: {
    console: {
      c: 'Controls · technician',
      n: 'Control panel',
      b: 'The knob, buttons and display; the main control board sits behind the back panel.',
      w: 'Several codes at once on a year-8-plus washer often means a failing board, $580 to $880. Unplug for a minute first.',
    },
    dispenser: {
      c: 'Water · you can check',
      n: 'Detergent drawer',
      b: 'Water from the inlet valve washes detergent through here into the tub.',
      w: 'F8E2 means the dispenser motor or a clog, $220 to $360. Too much or non-HE soap shows as Sud.',
    },
    door: {
      c: 'Door',
      n: 'Door',
      b: 'Glass bowl and hinge; it presses against the boot to seal.',
      w: 'A sagging hinge can keep the hook from reaching the lock.',
    },
    hook: {
      c: 'Door · you can check',
      n: 'Latch hook',
      b: 'Engages the lock when you close the door.',
      w: 'Bent or broken, the washer won\'t lock and won\'t start.',
    },
    drum: {
      c: 'Drum',
      n: 'Drum',
      b: 'The stainless basket that turns inside the outer tub.',
      w: 'Check it for coins and bra wires before you blame the pump.',
    },
    boot: {
      c: 'Door · technician',
      n: 'Door boot',
      b: 'The rubber bellows between the tub and the door opening.',
      w: 'Tears or traps debris around year 8 to 10; a leak at the door almost always means a new boot, $285 to $425. Wipe the bottom fold and leave the door open between loads.',
    },
    lock: {
      c: 'Door · technician',
      n: 'Door lock',
      b: 'Locks the door before water goes in and keeps it locked until the drum stops.',
      w: 'F5E2 is a lock fault, F5E3 a door that won\'t unlock: door interlock $260 to $440.',
    },
    filter: {
      c: 'Drain · you can check',
      n: 'Drain pump filter',
      b: 'Behind the small panel at the bottom front; it catches what the drum lets through.',
      w: 'The first stop for F9E1: it clears about half of drain faults without a part. Put a towel and a shallow pan down first, the water comes out fast.',
    },
    tub: {
      c: 'Tub · technician',
      n: 'Outer tub',
      b: 'Holds the water; the drum turns inside it.',
      w: 'Hangs on the springs and rides on the shocks. The rear seal and bearing are built into its back.',
    },
    springs: {
      c: 'Suspension · technician',
      n: 'Tub springs',
      b: 'Hang the tub from the top of the cabinet.',
      w: 'A stretched or unhooked spring lets the tub sag and bang.',
    },
    spider: {
      c: 'Drum · technician',
      n: 'Drum spider and bearing',
      b: 'The three-arm bracket on the back of the drum; its shaft turns in the bearing.',
      w: 'Grinding or rumbling on spin is the bearing; on a Duet it shows around year 8 to 12. Bearing and seal are replaced together, $585 to $880.',
    },
    shock: {
      c: 'Suspension · technician',
      n: 'Shock absorbers',
      b: 'Damp the tub from below as it spins.',
      w: 'Banging and a persistent uL (load out of balance) after you redistribute the load: shocks or suspension, $440 to $640.',
    },
    motor: {
      c: 'Drive · technician',
      n: 'Drive motor',
      b: 'Under the tub; turns the drum through the belt.',
      w: 'F7E1 (old F51) is a motor or speed fault, $340 to $620.',
    },
    pump: {
      c: 'Drain · technician',
      n: 'Drain pump',
      b: 'Pumps the water out; the filter sits in its front.',
      w: 'If the filter is clean and the hose is clear and it still shows F9E1, it is the pump, $380 to $540.',
    },
    tubback: {
      c: 'Tub',
      n: 'Back of the tub',
      b: 'The bearing housing is cast into the middle.',
      w: 'Rust streaks down the back mean water got past the seal.',
    },
    pulley: {
      c: 'Drive · technician',
      n: 'Drum pulley',
      b: 'Bolted to the spider shaft; the belt turns it.',
      w: 'Some newer Whirlpool front-loaders have no belt: the motor sits on the back of the tub and turns the drum directly.',
    },
    belt: {
      c: 'Drive · technician',
      n: 'Drive belt',
      b: 'Connects the motor to the drum pulley.',
      w: 'A belt that came off: the motor hums and the drum doesn\'t turn.',
    },
    drivemotor: {
      c: 'Drive · technician',
      n: 'Motor from the back',
      b: 'The same motor seen from behind, with its small pulley.',
      w: 'F7E1 or a burning smell: book a diagnostic.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Control board',
      b: 'Runs the cycle, reads the lock, the pressure sensor and the motor.',
      w: 'Replace it only after the lock, pump and wiring test good, $580 to $880.',
    },
    inlet: {
      c: 'Water · technician',
      n: 'Inlet valve',
      b: 'Hot and cold hoses connect here; it lets water in.',
      w: 'F8E1 or LF (long fill): check that both taps are open and the hose screens are clean; then the valve, $260 to $380.',
    },
    hose: {
      c: 'Drain · you can check',
      n: 'Drain hose',
      b: 'Carries the pumped water to the standpipe.',
      w: 'Kinked behind the machine or pushed too far into the standpipe: slow drain or siphoning.',
    },
  },
  brew: [
    {
      t: `Close the door: the ${t('hook', 'hook')} meets the ${t('lock', 'lock')} and the washer locks.`,
      cool: ['hook', 'lock', 'door'], view: 'front',
      s: 'No lock, no water. F5E2 means it never confirmed.',
    },
    {
      t: `The ${t('inlet', 'inlet valve')} opens; the ${t('board', 'board')} counts the water in.`,
      sc: 'Clogged hose screens: F8E1, long fill.',
      cool: ['inlet', 'board'], flows: ['fIn'], view: 'back',
      s: 'Both taps have to be open.',
    },
    {
      t: `Water runs through the ${t('dispenser', 'detergent drawer')} into the drum behind the ${t('boot', 'boot')}.`,
      sc: 'A boot full of mold and lint: the smell.',
      cool: ['dispenser', 'boot', 'drum'], flows: ['fFill'], view: 'front',
      s: 'HE detergent only, a small dose.',
    },
    {
      t: `The ${t('motor', 'motor')} turns the drum through the ${t('belt', 'belt')} and ${t('pulley', 'pulley')}.`,
      sc: 'A worn bearing: grinding on every spin.',
      cool: ['motor', 'belt', 'pulley', 'spider'], flows: ['fSpin'], view: 'side',
      s: 'The springs and shocks hold the tub steady.',
    },
    {
      t: `The ${t('pump', 'drain pump')} empties the tub out the ${t('hose', 'drain hose')}, then it spins.`,
      sc: 'A clogged pump filter: water stays in, F9E1.',
      cool: ['pump', 'hose'], flows: ['fOut', 'fHose'], view: 'back',
      s: 'No drain, no spin: the washer won\'t spin a full tub.',
    },
  ],
  steam: [
    {
      t: `Water in the drum, door locked: open the panel and clean the ${t('filter', 'pump filter')}.`,
      glow: ['filter'], view: 'front',
      s: 'Towel and a shallow pan first. This fixes about half of drain faults.',
    },
    {
      t: `Check the ${t('hose', 'drain hose')} isn't kinked behind the washer.`,
      glow: ['hose'], view: 'back',
      s: 'And not pushed too far into the standpipe.',
    },
    {
      t: `Run Drain & Spin. Hums but no water moves: the ${t('pump', 'drain pump')}.`,
      glow: ['pump'], view: 'side',
      s: '$380 to $540.',
    },
    {
      t: `Door still won't open after it drains: the ${t('lock', 'door lock')}, F5E3.`,
      glow: ['lock'], view: 'front',
      s: 'Interlock $260 to $440.',
    },
  ],
  done: {
    brew: 'Locked, filled, washed, drained and spun. Tap any part, or see the order we check a washer that won\'t drain.',
    brewsc: 'That is a front-loader after years of loads with nobody wiping the boot or the filter. Turn the mode off to compare.',
    steam: 'Filter, hose, pump, lock: in that order, and the first one is free. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Whirlpool is doing. Red is what we check first, blue is next.',
    items: {
      drain: {
        t: 'Won\'t drain (F9E1)',
        s: ['filter', 'hose', 'pump'],
        u: 'The pump filter, the drain hose, then the pump.',
        c: 'Clean the filter behind the lower panel.',
      },
      lockc: {
        t: 'F5E2 / F5E3',
        s: ['lock', 'hook', 'board'],
        u: 'The door lock or the hook.',
        c: 'Close the door firmly; check the hook isn\'t bent.',
      },
      fill: {
        t: 'F8E1 / won\'t fill',
        s: ['inlet', 'dispenser'],
        u: 'Taps, hose screens, then the inlet valve.',
        c: 'Open both taps all the way.',
      },
      leakc: {
        t: 'Leaks at the door',
        s: ['boot', 'dispenser'],
        u: 'A torn or dirty door boot.',
        c: 'Look in the bottom fold for a tear or debris.',
      },
      smell: {
        t: 'Smells',
        s: ['boot', 'filter'],
        u: 'Mold in the boot and a dirty pump filter.',
        c: 'Wipe the boot, clean the filter, leave the door open.',
      },
      grind: {
        t: 'Grinds on spin',
        s: ['spider', 'tubback'],
        u: 'The bearing and seal.',
        c: 'Turn the empty drum by hand and listen.',
      },
      bang: {
        t: 'Bangs, uL',
        s: ['shock', 'springs'],
        u: 'Shocks and springs, or a lopsided load.',
        c: 'Redistribute the load and level the feet.',
      },
      nospin: {
        t: 'Won\'t spin',
        s: ['filter', 'belt', 'motor'],
        u: 'Water still in it, then the belt or motor.',
        c: 'Make sure it drained first.',
      },
    },
  },
};
