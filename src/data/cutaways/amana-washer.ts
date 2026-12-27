// Amana top-load washer (NTW series: entry-tier Whirlpool-platform machine with a center agitator).
// Three generated pictures with no brand marks: the top with the lid open (served x 40–990, y 60–1020),
// the back with the console cover off (x 200–820, y 70–960) and the underside with the machine tipped
// back (x 120–960, y 120–940; the motor label blurred). Facts, codes and prices from our
// brands/amana-laundry-repair and brands/amana pages.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const amanaWasher: CutawayData = {
  slug: 'amana-washer',
  scope: 'amw',
  imgPrefix: 'amana-washer',
  figLabel: 'FIG. 01 · Amana top-load washer: the tub with the lid open, the back with the console cover off, and the drive underneath',
  views: [
    {
      key: 'top', label: 'Top · lid open',
      alt: 'A white top-load washer seen from above with the lid raised: the control console with three knobs at the back, a stainless perforated wash basket with a tall white center agitator, a small lid switch slot at the front right corner of the opening and a bleach dispenser at the front left.',
      baseImage: '/images/guides/amana-washer/cutaway-top',
      baseSize: [1425, 1440],
      viewBox: [40, 60, 950, 960],
      hidden: [
        { id: 'pFill', d: 'M600,420 C580,480 545,520 510,560' },
      ],
      flows: [
        { id: 'fFill', cls: 'cold', href: 'pFill' },
      ],
      shapes: [
        '<polygon data-part="console" points="60,280 110,90 520,70 640,160 230,350 200,490 70,480"/>',
        '<polygon data-part="basket" points="300,440 760,440 760,800 300,800"/>',
        '<polygon data-part="lid" points="190,560 215,380 800,110 835,130 690,345 605,400 225,560"/>',
        '<polygon data-part="agitator" points="440,540 572,540 572,770 440,770"/>',
        '<polygon data-part="lidswitch" points="752,645 812,645 812,695 752,695"/>',
        '<polygon data-part="bleach" points="355,760 500,760 500,855 355,855"/>',
      ].join('\n'),
      anchor: {
        console: [130, 400], basket: [700, 520], lid: [520, 270], agitator: [506, 655], lidswitch: [782, 670], bleach: [428, 808],
      },
    },
    {
      key: 'back', label: 'Back · console open',
      alt: 'The back of a top-load washer with the console cover removed: a small green control board at the top left, a round pressure switch with a clear tube running down the back at the top right, a brass water inlet valve with two filter screens and hot and cold hoses in the middle, a gray corrugated drain hose hooked over the top on the right, and the power cord at the bottom.',
      baseImage: '/images/guides/amana-washer/cutaway-back',
      baseSize: [930, 1335],
      viewBox: [200, 70, 620, 890],
      hidden: [
        { id: 'pIn', d: 'M395,420 C395,330 380,280 380,250' },
        { id: 'pAirT', d: 'M600,880 C600,600 600,400 600,262' },
        { id: 'pOut', d: 'M718,900 C718,600 718,300 705,140' },
      ],
      flows: [
        { id: 'fIn', cls: 'cold', href: 'pIn' },
        { id: 'fAirT', cls: 'cold', href: 'pAirT' },
        { id: 'fOut', cls: 'vent', href: 'pOut' },
      ],
      shapes: [
        '<polygon data-part="cabinet" points="220,250 790,250 790,940 220,940"/>',
        '<polygon data-part="board" points="365,128 495,128 495,242 365,242"/>',
        '<polygon data-part="pswitch" points="546,122 654,122 654,262 546,262"/>',
        '<polygon data-part="ptube" points="582,262 618,262 618,880 582,880"/>',
        '<polygon data-part="valve" points="300,368 480,368 480,488 300,488"/>',
        '<polygon data-part="drainhose" points="688,120 748,120 748,930 688,930"/>',
      ].join('\n'),
      anchor: {
        cabinet: [400, 700], board: [430, 185], pswitch: [600, 192], ptube: [600, 600], valve: [390, 428], drainhose: [718, 520],
      },
    },
    {
      key: 'under', label: 'Underneath · drive',
      alt: 'The underside of a top-load washer tipped back on its side: the outer tub, a round electric motor at the lower left, a black drive belt running from the motor pulley up to a large pulley on the gearcase transmission in the middle, a black drain pump with hoses at the lower right, and the four leveling legs at the corners.',
      baseImage: '/images/guides/amana-washer/cutaway-under',
      baseSize: [1260, 1230],
      viewBox: [120, 120, 840, 820],
      hidden: [
        { id: 'pDrive', d: 'M440,700 C500,600 560,480 640,430' },
        { id: 'pDrain', d: 'M715,740 C650,800 550,820 450,830' },
      ],
      flows: [
        { id: 'fDrive', cls: 'hot', href: 'pDrive' },
        { id: 'fDrain', cls: 'vent', href: 'pDrain' },
      ],
      shapes: [
        '<polygon data-part="tub" points="340,368 795,368 795,825 340,825"/>',
        '<polygon data-part="trans" points="490,380 740,380 740,665 490,665"/>',
        '<polygon data-part="belt" points="380,690 520,430 560,395 470,560 420,720"/>',
        '<polygon data-part="motor" points="372,625 502,625 502,785 372,785"/>',
        '<polygon data-part="pump" points="648,690 782,690 782,795 648,795"/>',
        '<polygon data-part="legs" points="312,860 392,860 392,945 312,945"/>',
      ].join('\n'),
      anchor: {
        tub: [740, 720], trans: [640, 470], belt: [470, 580], motor: [437, 705], pump: [715, 742], legs: [352, 902],
      },
    },
  ],
  controls: { start: 'Run a load', steam: 'Won\'t spin', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Water in' },
    { cls: 'h', text: 'Drive' },
    { cls: 'v', text: 'Water out' },
  ],
  idle: 'Tap any part on any of the three pictures, or run a load and follow it from the inlet valve through the agitator and the drive to the drain hose.',
  lead: 'Two walk-throughs: what an Amana does in one load, and the order our techs check one that won\'t agitate or spin.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years of use.',
  },
  scale: {
    part: 'belt',
    on: 'Years-later mode: tap the inlet valve, the drive belt, the drain pump or the basket to see good next to years of use.',
    off: 'Back to a well-kept washer.',
  },
  negParts: ['valve', 'belt', 'pump', 'basket'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    valve: 'Screens choked with scale and sand. Slow fill, and the washer stalls on a fill error.',
    belt: 'Glazed and cracked. The motor hums, the basket barely turns.',
    pump: 'A sock and coins in the impeller. F9E1, water left in the tub.',
    basket: 'Scum and mildew. The smell comes from here, not the clothes.',
  },
  parts: {
    console: {
      c: 'Controls · you can check',
      n: 'Control console',
      b: 'Cycle and temperature knobs.',
      w: 'Write down any F-code before you unplug it.',
    },
    basket: {
      c: 'Tub',
      n: 'Wash basket',
      b: 'Holds the clothes and spins to throw the water out.',
      w: 'Run an empty hot cycle with cleaner once a month.',
    },
    lid: {
      c: 'Lid · you can check',
      n: 'Lid',
      b: 'Must be closed for the washer to agitate or spin.',
      w: 'A bent hinge can stop it pressing the switch.',
    },
    agitator: {
      c: 'Tub',
      n: 'Center agitator',
      b: 'Rolls the clothes through the water.',
      w: 'Turns freely by hand but not on its own: drive coupler or belt.',
    },
    lidswitch: {
      c: 'Safety · technician',
      n: 'Lid switch',
      b: 'Tells the control the lid is shut.',
      w: 'The usual cause of "won\'t agitate or spin" on an Amana. F5E1. $145 to $245.',
    },
    bleach: {
      c: 'Tub · you can check',
      n: 'Bleach dispenser',
      b: 'Feeds bleach in with the rinse water.',
      w: 'Rinse it out if bleach spots the clothes.',
    },
    cabinet: {
      c: 'Cabinet',
      n: 'Cabinet back',
      b: 'Where water, power and drain all connect.',
      w: 'Pull the washer out gently: the hoses are short.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Control unit (CCU)',
      b: 'Runs the cycle and reads the switches.',
      w: 'F1E1 points here. $345 to $525, after the cheaper parts are ruled out.',
    },
    pswitch: {
      c: 'Water level · technician',
      n: 'Pressure switch',
      b: 'Reads the water level through a tube from the tub.',
      w: 'Overfills or won\'t start washing: $185 to $285.',
    },
    ptube: {
      c: 'Water level · technician',
      n: 'Pressure tube',
      b: 'Air in this tube tells the switch how full the tub is.',
      w: 'A kink or a crack throws the level off.',
    },
    valve: {
      c: 'Water in · you can check',
      n: 'Water inlet valve',
      b: 'Opens hot and cold to fill the tub.',
      w: 'Clean the screens yourself. Slow or no fill after that: $185 to $285.',
    },
    drainhose: {
      c: 'Water out · you can check',
      n: 'Drain hose',
      b: 'Carries water from the pump to the standpipe.',
      w: 'Kinked behind the washer: slow drain and F9E1.',
    },
    tub: {
      c: 'Tub',
      n: 'Outer tub',
      b: 'Holds the water around the basket.',
      w: 'A leak under the machine: tub seal or hose.',
    },
    trans: {
      c: 'Drive · technician',
      n: 'Transmission',
      b: 'Turns the motor into agitation or spin.',
      w: 'Grinding on agitate: often near the repair-or-replace line on a value-tier washer.',
    },
    belt: {
      c: 'Drive · technician',
      n: 'Drive belt',
      b: 'Carries the motor to the transmission pulley.',
      w: 'Slips, squeals or snapped: belt or motor coupling $185 to $285.',
    },
    motor: {
      c: 'Drive · technician',
      n: 'Drive motor',
      b: 'Turns the belt.',
      w: 'Hums but won\'t turn with the belt fine: the motor or its capacitor.',
    },
    pump: {
      c: 'Water out · technician',
      n: 'Drain pump',
      b: 'Pumps the water out before the spin.',
      w: 'F9E1 long drain, usually year 6 to 9. Often clears at the diagnostic; replacement $145 to $245.',
    },
    legs: {
      c: 'Cabinet · you can check',
      n: 'Leveling legs',
      b: 'Keep the washer flat on the floor.',
      w: 'A washer that walks on spin is usually off level or loaded to one side.',
    },
  },
  brew: [
    {
      t: `The ${t('valve', 'inlet valve')} fills; the ${t('pswitch', 'pressure switch')} says when it's full.`,
      sc: 'Clogged screens: slow fill.',
      cool: ['valve', 'pswitch', 'ptube', 'board'], flows: ['fIn', 'fAirT'], view: 'back',
      s: 'Hot and cold mixed to the knob setting.',
    },
    {
      t: `Water lands in the ${t('basket', 'basket')}; the ${t('lidswitch', 'lid switch')} confirms the ${t('lid', 'lid')} is shut.`,
      sc: 'Scum on the basket.',
      cool: ['basket', 'lid', 'lidswitch', 'bleach'], flows: ['fFill'], view: 'top',
      s: 'No lid signal, no motion.',
    },
    {
      t: `The ${t('motor', 'motor')} drives the ${t('belt', 'belt')} and the ${t('trans', 'transmission')} works the ${t('agitator', 'agitator')}.`,
      sc: 'A glazed belt slips.',
      cool: ['motor', 'belt', 'trans', 'tub'], flows: ['fDrive'], view: 'under',
      s: 'Agitate, then spin.',
    },
    {
      t: `The ${t('pump', 'drain pump')} empties the tub out the ${t('drainhose', 'drain hose')}, then it spins.`,
      sc: 'A jammed pump: F9E1.',
      cool: ['pump', 'drainhose'], flows: ['fDrain', 'fOut'], view: 'under',
      s: 'Drain first, then spin.',
    },
  ],
  steam: [
    {
      t: `First the ${t('lidswitch', 'lid switch')}: F5E1, or no motion with the lid shut.`,
      glow: ['lidswitch', 'lid'], view: 'top',
      s: 'The usual part here. $145 to $245.',
    },
    {
      t: `Water still in the tub: the ${t('pump', 'drain pump')} and ${t('drainhose', 'hose')}.`,
      glow: ['pump', 'drainhose'], view: 'under',
      s: 'F9E1. Pump $145 to $245.',
    },
    {
      t: `Motor hums, basket doesn't turn: the ${t('belt', 'belt')} or coupling.`,
      glow: ['belt', 'motor'], view: 'under',
      s: '$185 to $285.',
    },
    {
      t: `Nothing responds at all: the ${t('board', 'control')}.`,
      glow: ['board'], view: 'back',
      s: 'F1E1. $345 to $525.',
    },
  ],
  done: {
    brew: 'Fill, lid switch, drive, drain, spin. Tap any part, or see the order we check a washer that won\'t spin.',
    brewsc: 'That is an Amana after years of hard water, pocket change and heavy loads. Turn the mode off to compare.',
    steam: 'Lid switch, drain, belt, control: cheapest and most likely first. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Amana is doing. Red is what we check first, blue is next.',
    items: {
      spin: {
        t: 'Won\'t spin or agitate',
        s: ['lidswitch', 'belt'],
        u: 'Lid switch, then the belt.',
        c: 'Close the lid firmly; note any F-code.',
      },
      drain: {
        t: 'Won\'t drain (F9E1)',
        s: ['pump', 'drainhose'],
        u: 'Pump jammed or the hose kinked.',
        c: 'Check the hose behind the washer.',
      },
      fill: {
        t: 'Slow or no fill',
        s: ['valve', 'pswitch'],
        u: 'Inlet screens or valve.',
        c: 'Taps open? Clean the screens.',
      },
      overfill: {
        t: 'Overfills',
        s: ['pswitch', 'ptube', 'valve'],
        u: 'Pressure switch or tube.',
        c: 'Turn the taps off if it won\'t stop.',
      },
      hum: {
        t: 'Hums, won\'t move',
        s: ['motor', 'belt', 'trans'],
        u: 'Belt, coupling or motor.',
        c: 'Unplug before it overheats.',
      },
      dead: {
        t: 'Dead / F1E1',
        s: ['board'],
        u: 'The control unit.',
        c: 'Check the outlet and breaker.',
      },
      leak: {
        t: 'Leaks under',
        s: ['tub', 'pump', 'drainhose'],
        u: 'Pump, hose or tub seal.',
        c: 'Towels down, note where it drips.',
      },
      smell: {
        t: 'Smells',
        s: ['basket'],
        u: 'Scum on the basket.',
        c: 'Hot empty cycle with cleaner.',
      },
    },
  },
};
