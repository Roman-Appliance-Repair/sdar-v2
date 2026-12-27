// Samsung front-load washer (WF series, direct-drive). Three generated pictures with no brand marks:
// the front with the door open and the lower cover off (served x 25–1005, y 50–1000), the side with
// the panel removed (served x 190–830, y 70–970) and the back with the rear panel off (served
// x 125–905, y 40–980; a label on the board box blurred). Codes and prices from our samsung-error-codes
// page; the WF bearing (not sold separately, full tub assembly) from brands/samsung-washer-repair.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

const ring = (cx: number, cy: number, r1: number, r2: number) =>
  `M${cx - r1},${cy} a${r1},${r1} 0 1,0 ${2 * r1},0 a${r1},${r1} 0 1,0 ${-2 * r1},0 Z M${cx - r2},${cy} a${r2},${r2} 0 1,1 ${2 * r2},0 a${r2},${r2} 0 1,1 ${-2 * r2},0 Z`;

export const samsungWasher: CutawayData = {
  slug: 'samsung-washer',
  scope: 'ssw',
  imgPrefix: 'samsung-washer',
  figLabel: 'FIG. 01 · Samsung front-load washer: the front, the side with the panel off, and the back with the motor',
  views: [
    {
      key: 'front', label: 'Front · door open',
      alt: 'A dark gray front-load washer from the front with the round glass door swung open: the gray rubber door boot around the opening, the stainless drum, the door hook and the door lock to the right of the opening, the detergent drawer pulled out at the top left, the control knob and screen, and the lower cover off showing the round drain filter cap and a small drain tube.',
      baseImage: '/images/guides/samsung-washer/cutaway-front',
      baseSize: [1470, 1425],
      viewBox: [25, 50, 980, 950],
      hidden: [
        { id: 'pFill', d: 'M420,170 C470,250 540,330 620,390' },
      ],
      flows: [
        { id: 'fFill', cls: 'cold', href: 'pFill' },
      ],
      shapes: [
        '<polygon data-part="console" points="580,60 1000,60 1000,200 580,200"/>',
        '<polygon data-part="dispenser" points="285,55 505,55 505,205 285,205"/>',
        '<polygon data-part="door" points="30,210 360,210 405,330 405,690 360,805 30,805"/>',
        '<polygon data-part="hook" points="62,498 112,498 112,548 62,548"/>',
        '<circle data-part="drum" cx="670" cy="470" r="175"/>',
        `<path data-part="boot" fill-rule="evenodd" d="${ring(670, 470, 212, 178)}"/>`,
        '<polygon data-part="lock" points="884,455 926,455 926,508 884,508"/>',
        '<polygon data-part="filter" points="405,848 582,848 582,990 405,990"/>',
      ].join('\n'),
      anchor: {
        console: [790, 130], dispenser: [395, 130], door: [130, 620], hook: [87, 523], drum: [670, 480], boot: [670, 268], lock: [905, 482], filter: [490, 915],
      },
    },
    {
      key: 'side', label: 'Side · panel off',
      alt: 'A front-load washer from the side with the panel removed: the plastic outer tub hanging on two springs, the inlet valves and detergent hopper at the top, a long heating element entering the bottom of the tub, a thin pressure hose up the side, the drain pump with its filter at the bottom joined to the tub by a rubber hose, and a shock absorber under the tub.',
      baseImage: '/images/guides/samsung-washer/cutaway-side',
      baseSize: [960, 1350],
      viewBox: [190, 70, 640, 900],
      hidden: [
        { id: 'pDrain', d: 'M560,730 C580,780 560,820 470,850' },
      ],
      flows: [
        { id: 'fDrain', cls: 'vent', href: 'pDrain' },
      ],
      shapes: [
        '<polygon data-part="tub" points="285,288 712,288 712,760 285,760"/>',
        '<polygon data-part="springs" points="358,172 408,172 408,292 358,292"/>',
        '<polygon data-part="springs" points="638,175 692,175 692,292 638,292"/>',
        '<polygon data-part="hopper" points="450,122 735,122 735,210 450,210"/>',
        '<polygon data-part="heater" points="305,455 352,440 475,700 572,702 572,752 462,752"/>',
        '<polygon data-part="presshose" points="690,185 732,185 682,695 640,695"/>',
        '<polygon data-part="sumphose" points="490,710 622,710 622,840 490,840"/>',
        '<polygon data-part="pump" points="318,788 472,788 472,932 318,932"/>',
        '<polygon data-part="shock" points="622,660 758,660 758,930 622,930"/>',
      ].join('\n'),
      anchor: {
        tub: [600, 340], springs: [383, 230], hopper: [600, 165], heater: [400, 560], presshose: [700, 400], sumphose: [555, 780], pump: [395, 860], shock: [690, 800],
      },
    },
    {
      key: 'back', label: 'Back · motor',
      alt: 'The back of a front-load washer with the rear panel removed: the white rear of the outer tub, a large black direct-drive motor rotor in the center with copper stator windings showing through its slots and the drum shaft nut in the middle, no belt, the control board box at the top left, the water inlet valves with two brass hose connections at the top right and the drain hose along the bottom.',
      baseImage: '/images/guides/samsung-washer/cutaway-back',
      baseSize: [1170, 1410],
      viewBox: [125, 40, 780, 940],
      hidden: [
        { id: 'pIn', d: 'M770,200 C760,240 720,260 680,280' },
        { id: 'pSpin', d: 'M510,280 A230,230 0 0,1 740,510' },
      ],
      flows: [
        { id: 'fIn', cls: 'cold', href: 'pIn' },
        { id: 'fSpin', cls: 'hot', href: 'pSpin' },
      ],
      shapes: [
        '<polygon data-part="tubback" points="160,200 865,200 865,860 160,860"/>',
        '<circle data-part="rotor" cx="510" cy="510" r="232"/>',
        '<circle data-part="bearing" cx="510" cy="510" r="48"/>',
        '<polygon data-part="board" points="178,78 408,78 408,222 178,222"/>',
        '<polygon data-part="inlet" points="698,78 842,78 842,218 698,218"/>',
        '<polygon data-part="hose" points="342,862 760,862 760,936 342,936"/>',
      ].join('\n'),
      anchor: {
        tubback: [230, 300], rotor: [380, 380], bearing: [510, 510], board: [292, 150], inlet: [770, 148], hose: [550, 900],
      },
    },
  ],
  controls: { start: 'Run a wash', steam: 'Won\'t drain', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Water in' },
    { cls: 'h', text: 'Drive' },
    { cls: 'v', text: 'Water going out' },
  ],
  idle: 'Tap any part on any of the three pictures, or run a wash and follow the water from the valve through the drum and out the pump.',
  lead: 'Two walk-throughs: how a Samsung front-loader fills, washes and spins, and the order our techs check when it stops with water in the drum.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years of loads.',
  },
  scale: {
    part: 'boot',
    on: 'Years-later mode: tap the door boot, the drain filter, the bearing or the inlet screens to see good next to years of use.',
    off: 'Back to a well-kept washer.',
  },
  negParts: ['boot', 'filter', 'bearing', 'inlet'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    boot: 'Mildew, a sock and coins in the bottom fold. Smell first, then LC or a drip at the door.',
    filter: 'Hair, lint, a hair tie and coins. The usual reason for 5C or SE.',
    bearing: 'Rust streaks down the back of the tub: water got past the seal into the bearing.',
    inlet: 'Sediment and scale in the hose screen. Slow fill and 4C.',
  },
  parts: {
    console: {
      c: 'Controls · you can check',
      n: 'Control panel',
      b: 'The knob and screen; the main board sits behind the back panel.',
      w: 'CL on the screen is Child Lock, not a fault: hold the two buttons under the padlock icon for about 3 seconds.',
    },
    dispenser: {
      c: 'Water · you can check',
      n: 'Detergent drawer',
      b: 'Water from the valves washes detergent through here into the tub.',
      w: 'Sud on the screen means too much or non-HE detergent. Cut the dose; no visit needed.',
    },
    door: {
      c: 'Door',
      n: 'Door',
      b: 'Glass bowl and hinge; it presses against the boot to seal.',
      w: 'A sagging hinge can keep the hook from reaching the lock.',
    },
    hook: {
      c: 'Door · you can check',
      n: 'Door hook',
      b: 'Catches in the lock when you close the door.',
      w: 'Bent or broken: dE or dL and the washer won\'t start.',
    },
    drum: {
      c: 'Drum',
      n: 'Drum',
      b: 'The stainless basket, turned directly by the motor at the back.',
      w: 'Turn it by hand when empty: a grinding feel points at the bearing.',
    },
    boot: {
      c: 'Door · technician',
      n: 'Door boot',
      b: 'The rubber bellows between the tub and the door opening.',
      w: 'Tears, traps debris or grows mildew over the years. A leaking boot $220 to $380. Wipe the bottom fold and leave the door open between loads.',
    },
    lock: {
      c: 'Door · technician',
      n: 'Door lock',
      b: 'Locks the door before water goes in; a front-loader won\'t spin unlocked.',
      w: 'dE or dL: the washer can\'t confirm the door is latched. Door interlock $260 to $440.',
    },
    filter: {
      c: 'Drain · you can check',
      n: 'Drain filter',
      b: 'Behind the lower cover; the small tube next to it lets the water out first.',
      w: 'Fixes a high share of 5C and SE codes. Pan underneath, drain with the tube, then twist the filter out counterclockwise.',
    },
    tub: {
      c: 'Tub · technician',
      n: 'Outer tub',
      b: 'Holds the water; the drum turns inside it.',
      w: 'On a Samsung WF the bearing is built into the tub: it is replaced as one assembly.',
    },
    springs: {
      c: 'Suspension · technician',
      n: 'Tub springs',
      b: 'Hang the tub from the top of the cabinet.',
      w: 'A stretched spring lets the tub sag and knock.',
    },
    hopper: {
      c: 'Water · technician',
      n: 'Inlet valves and hopper',
      b: 'The valves feed water into the detergent hopper and on to the tub.',
      w: 'A valve that won\'t open after the screens are clean: $260 to $380.',
    },
    heater: {
      c: 'Heat · technician',
      n: 'Heating element',
      b: 'Heats the water in the bottom of the tub on hot and sanitize cycles.',
      w: 'tE or HE: the heater or its thermistor, $260 to $460. Mains voltage; technician only.',
    },
    presshose: {
      c: 'Water · technician',
      n: 'Pressure hose',
      b: 'Runs from the tub up to the water-level switch.',
      w: 'OE or OC (overflow): the level switch or this hose, $260 to $380.',
    },
    sumphose: {
      c: 'Drain · technician',
      n: 'Tub-to-pump hose',
      b: 'Carries the water from the bottom of the tub to the pump.',
      w: 'A cracked hose or a loose clamp is a classic LC leak.',
    },
    pump: {
      c: 'Drain · technician',
      n: 'Drain pump',
      b: 'Pumps the water out; the filter sits in its front.',
      w: 'Clean filter, clear hose and still 5C or SE: the pump, $380 to $540.',
    },
    shock: {
      c: 'Suspension · technician',
      n: 'Shock absorbers',
      b: 'Damp the tub from below on spin.',
      w: 'UE that keeps coming back after you redistribute the load: shocks or suspension, $440 to $640.',
    },
    tubback: {
      c: 'Tub',
      n: 'Back of the tub',
      b: 'The motor and the bearing housing are mounted in its center.',
      w: 'Rust streaks down it mean water got past the seal.',
    },
    rotor: {
      c: 'Drive · technician',
      n: 'Direct-drive motor',
      b: 'A rotor bolted to the drum shaft spins around the stator; no belt.',
      w: 'Won\'t turn or stalls: the motor sensor, the wiring or the motor itself.',
    },
    bearing: {
      c: 'Drum · technician',
      n: 'Drum bearing',
      b: 'Carries the drum shaft behind the rotor.',
      w: 'Loud grinding or rumbling on spin. The bearing sits in the back of the tub: the repair we quote is a full tub assembly, $880 to $1,280. We have seen it as early as 16 to 24 months.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Main control board',
      b: 'Runs the cycle and reads the lock, the level switch and the motor.',
      w: 'A year-8-plus washer throwing a different code every week usually has a dying board, $580 to $880. We do the repair-or-replace math with you.',
    },
    inlet: {
      c: 'Water · you can check',
      n: 'Hose inlets',
      b: 'Hot and cold hoses screw on here; mesh screens sit inside.',
      w: '4C or 4E: both taps fully open, no kinks, screens clear of sediment. That resolves many of them.',
    },
    hose: {
      c: 'Drain · you can check',
      n: 'Drain hose',
      b: 'Carries the pumped water to the standpipe.',
      w: 'Kinked behind the machine: slow drain and 5C.',
    },
  },
  brew: [
    {
      t: `Close the door: the ${t('hook', 'hook')} catches and the ${t('lock', 'lock')} locks.`,
      cool: ['hook', 'lock', 'door'], view: 'front',
      s: 'No lock, no water: dE or dL.',
    },
    {
      t: `Water comes in at the ${t('inlet', 'hose inlets')} and through the ${t('hopper', 'valves and hopper')}.`,
      sc: 'Screens full of sediment: slow fill, 4C.',
      cool: ['inlet', 'hopper'], flows: ['fIn'], view: 'back',
      s: 'Both taps fully open.',
    },
    {
      t: `It washes detergent from the ${t('dispenser', 'drawer')} into the drum; the ${t('presshose', 'level switch')} counts it.`,
      cool: ['dispenser', 'drum', 'boot', 'presshose'], flows: ['fFill'], view: 'front',
      s: 'A small dose of HE detergent.',
    },
    {
      t: `The ${t('heater', 'heater')} warms the water; the ${t('rotor', 'motor')} turns the drum on its ${t('bearing', 'bearing')}.`,
      sc: 'A worn bearing: grinding on every spin.',
      cool: ['heater', 'rotor', 'bearing'], flows: ['fSpin'], view: 'back',
      s: 'Direct drive: no belt to slip.',
    },
    {
      t: `The ${t('pump', 'pump')} empties the tub through the ${t('filter', 'filter')}, then it spins on the ${t('shock', 'shocks')}.`,
      sc: 'A clogged filter: water stays in, 5C.',
      cool: ['pump', 'sumphose', 'shock', 'springs'], flows: ['fDrain'], view: 'side',
      s: 'No drain, no spin.',
    },
  ],
  steam: [
    {
      t: `Water in the drum: open the lower cover and clean the ${t('filter', 'drain filter')}.`,
      glow: ['filter'], view: 'front',
      s: 'Pan underneath, drain with the small tube first.',
    },
    {
      t: `Check the ${t('hose', 'drain hose')} isn't kinked behind the washer.`,
      glow: ['hose'], view: 'back',
      s: 'Then run Rinse + Spin.',
    },
    {
      t: `Hums but no water moves: the ${t('pump', 'drain pump')}.`,
      glow: ['pump', 'sumphose'], view: 'side',
      s: '$380 to $540.',
    },
    {
      t: `Drained but the door stays locked: the ${t('lock', 'door lock')}.`,
      glow: ['lock'], view: 'front',
      s: 'Interlock $260 to $440.',
    },
  ],
  done: {
    brew: 'Locked, filled, heated, washed, drained and spun. Tap any part, or see the order we check a washer that won\'t drain.',
    brewsc: 'That is a front-loader after years of loads with nobody wiping the boot or cleaning the filter. Turn the mode off to compare.',
    steam: 'Filter, hose, pump, lock: in that order, and the first one is free. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Samsung is doing. Red is what we check first, blue is next.',
    items: {
      drain: {
        t: '5C / SE / won\'t drain',
        s: ['filter', 'hose', 'pump'],
        u: 'The drain filter, the hose, then the pump.',
        c: 'Clean the filter behind the lower cover.',
      },
      fill: {
        t: '4C / 4E',
        s: ['inlet', 'hopper'],
        u: 'Taps and hose screens, then the inlet valve.',
        c: 'Open both taps fully; check the screens.',
      },
      door: {
        t: 'dE / dL',
        s: ['lock', 'hook'],
        u: 'The door lock or the hook.',
        c: 'Close the door firmly; look at the hook.',
      },
      ue: {
        t: 'UE / won\'t spin',
        s: ['shock', 'springs', 'filter'],
        u: 'Unbalanced load, then shocks.',
        c: 'Redistribute the load and level the feet.',
      },
      leak: {
        t: 'LC / leaks',
        s: ['boot', 'sumphose', 'pump'],
        u: 'The door boot or a hose under the tub.',
        c: 'Look in the bottom fold of the boot.',
      },
      grind: {
        t: 'Grinds on spin',
        s: ['bearing', 'tubback'],
        u: 'The bearing: a full tub assembly.',
        c: 'Turn the empty drum by hand and listen.',
      },
      cold: {
        t: 'tE / HE',
        s: ['heater'],
        u: 'The heater or its thermistor.',
        c: 'Technician only: mains voltage.',
      },
      cl: {
        t: 'CL on screen',
        s: ['console'],
        u: 'Child Lock, not a fault.',
        c: 'Hold the two padlock buttons for 3 seconds.',
      },
    },
  },
};
