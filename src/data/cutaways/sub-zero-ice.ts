// Sub-Zero UC-15I-style 15-inch undercounter clear-ice maker. Two generated pictures: the unit under a marble
// counter with the door open (served x 120–990, y 100–990) and the lower machine compartment with the side panel
// off (1200 grid, served x 330–960, y 240–760). Prices from /brands/sub-zero-ice-maker-repair/; $89 diagnostic.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const subZeroIce: CutawayData = {
  slug: 'sub-zero-ice',
  scope: 'szi',
  imgPrefix: 'sub-zero-ice',
  figLabel: 'FIG. 01 · Sub-Zero 15-inch undercounter ice maker: door open, and the machine compartment',
  views: [
    {
      key: 'front', label: 'Door open',
      alt: 'A 15-inch stainless undercounter ice maker under a marble counter with the door open: the evaporator plate with its water distribution tube across the top, the water trough below it, a bin level sensor on the right wall, a bin of clear cubes with a scoop, the door gasket and the louvered kickplate grille.',
      baseImage: '/images/guides/sub-zero-ice/cutaway-front',
      baseSize: [1305, 1335],
      viewBox: [120, 100, 870, 890],
      hidden: [
        { id: 'pWater', d: 'M400,190 C400,250 400,300 400,360' },
        { id: 'pIce', d: 'M400,400 C400,450 400,500 400,550' },
      ],
      flows: [
        { id: 'fWater', cls: 'cold', href: 'pWater' },
        { id: 'fIce', cls: 'cold', href: 'pIce' },
      ],
      shapes: [
        '<polygon data-part="door" points="695,120 955,120 955,985 695,985"/>',
        '<polygon data-part="bin" points="175,480 645,480 645,640 175,640"/>',
        '<polygon data-part="evaporator" points="185,232 615,232 615,350 185,350"/>',
        '<polygon data-part="dist" points="185,168 615,168 615,232 185,232"/>',
        '<polygon data-part="trough" points="175,350 630,350 630,415 175,415"/>',
        '<polygon data-part="binsensor" points="555,395 632,395 632,468 555,468"/>',
        '<polygon data-part="kick" points="135,830 700,830 700,962 135,962"/>',
        '<polygon data-part="gasket" points="668,160 695,160 695,950 668,950"/>',
      ].join('\n'),
      anchor: {
        door: [825, 550], bin: [300, 560], evaporator: [400, 290], dist: [400, 200], trough: [300, 382], binsensor: [593, 431],
        kick: [417, 896], gasket: [681, 600],
      },
    },
    {
      key: 'machine', label: 'Machine compartment',
      alt: 'The lower machine compartment of an undercounter ice maker with the side panel off: a brass water inlet valve with blue tubing, a hot gas valve on copper lines, a control board in a clear housing, a condenser coil and fan, a black compressor, a white water pump and a grey drain pump with its hose.',
      baseImage: '/images/guides/sub-zero-ice/cutaway-machine',
      baseSize: [945, 780],
      viewBox: [330, 240, 630, 520],
      hidden: [
        { id: 'pGas', d: 'M600,520 C640,470 650,420 648,370' },
      ],
      flows: [
        { id: 'fGas', cls: 'hot', href: 'pGas' },
      ],
      shapes: [
        '<polygon data-part="board" points="690,290 925,290 925,465 690,465"/>',
        '<polygon data-part="compressor" points="525,455 685,455 685,620 525,620"/>',
        '<polygon data-part="condenser" points="360,380 525,380 525,590 360,590"/>',
        '<polygon data-part="valve" points="345,280 440,280 440,345 345,345"/>',
        '<polygon data-part="hotgas" points="605,310 690,310 690,425 605,425"/>',
        '<polygon data-part="pump" points="695,555 830,555 830,700 695,700"/>',
        '<polygon data-part="drain" points="830,590 935,590 935,740 830,740"/>',
      ].join('\n'),
      anchor: {
        board: [807, 377], compressor: [605, 537], condenser: [440, 485], valve: [392, 312], hotgas: [647, 367], pump: [762, 627], drain: [882, 665],
      },
    },
  ],
  controls: { start: 'Make a batch of ice', steam: 'Not making ice', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Water and ice' },
    { cls: 'h', text: 'Hot gas' },
  ],
  idle: 'Tap any part on either picture, or make a batch to follow the water, the freeze and the harvest.',
  lead: 'Two walk-throughs: how a Sub-Zero undercounter ice maker makes clear cubes, and the order our techs check one that stopped.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see the evaporator plate and the condenser after years of use.',
  },
  scale: {
    part: 'evaporator',
    on: 'Years-later mode: tap the evaporator plate or the condenser to see good next to years of use.',
    off: 'Back to a well-kept ice maker.',
  },
  negParts: ['evaporator', 'condenser'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    evaporator: 'Scale on the evaporator plate. Cubes freeze slow and cloudy and cling at harvest.',
    condenser: 'A condenser matted with dust. Freeze cycles run long and the bin fills slowly.',
  },
  parts: {
    door: {
      c: 'Door · you can check',
      n: 'Door',
      b: 'Stainless or panel-ready.',
      w: 'Must close fully or the bin melts.',
    },
    bin: {
      c: 'Bin · you can check',
      n: 'Ice bin',
      b: 'Insulated, not refrigerated.',
      w: 'Ice slowly melts and drains away; that is normal.',
    },
    evaporator: {
      c: 'Ice · technician',
      n: 'Evaporator plate',
      b: 'The cold plate where cubes freeze.',
      w: 'Scale makes cloudy, slow ice.',
    },
    dist: {
      c: 'Ice · technician',
      n: 'Water distribution tube',
      b: 'Runs water slowly over the plate.',
      w: 'Clogged holes: thin, hollow cubes.',
    },
    trough: {
      c: 'Ice · you can check',
      n: 'Water trough',
      b: 'Catches water for the pump to recirculate.',
      w: 'Slime here needs a cleaning cycle.',
    },
    binsensor: {
      c: 'Controls · technician',
      n: 'Bin level sensor',
      b: 'Stops ice making when the bin is full.',
      w: 'Stuck: bin overfills or stops early.',
    },
    kick: {
      c: 'Airflow · you can check',
      n: 'Kickplate grille',
      b: 'Air in and out for the condenser.',
      w: 'Never block it with a rug or toe kick.',
    },
    gasket: {
      c: 'Door · you can check',
      n: 'Door gasket',
      b: 'Seals the bin.',
      w: 'A gap lets warm air melt the ice.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Control board',
      b: 'Times freeze and harvest.',
      w: 'Checked last: $580 to $820.',
    },
    compressor: {
      c: 'Sealed system · technician',
      n: 'Compressor',
      b: 'Cools the evaporator plate.',
      w: 'Start relay first: $95 to $155.',
    },
    condenser: {
      c: 'Cooling · you can check',
      n: 'Condenser coil and fan',
      b: 'Shed heat out the kickplate.',
      w: 'Fan motor: $320 to $425.',
    },
    valve: {
      c: 'Water · technician',
      n: 'Water inlet valve',
      b: 'Lets water in each cycle.',
      w: 'Failed or scaled: $175 to $265.',
    },
    hotgas: {
      c: 'Harvest · technician',
      n: 'Hot gas valve',
      b: 'Warms the plate to drop the ice.',
      w: 'Stuck: $245 to $340.',
    },
    pump: {
      c: 'Water · technician',
      n: 'Water pump',
      b: 'Circulates water over the plate.',
      w: 'Weak pump: thin or white cubes.',
    },
    drain: {
      c: 'Water · technician',
      n: 'Drain pump',
      b: 'On pump models, lifts melt water out.',
      w: 'Failed: $285 to $385.',
    },
  },
  brew: [
    {
      t: `The ${t('valve', 'inlet valve')} fills the ${t('trough', 'trough')}.`,
      glow: ['valve', 'trough'], view: 'machine',
      s: 'Filtered water, 20 to 80 psi.',
    },
    {
      t: `The ${t('pump', 'pump')} sends water through the ${t('dist', 'tube')} over the cold ${t('evaporator', 'plate')}.`,
      sc: 'Scale on the plate: slow, cloudy ice.',
      glow: ['pump', 'dist'], cool: ['evaporator'], flows: ['fWater'], view: 'front',
      s: 'Minerals run off, so the cube is clear.',
    },
    {
      t: `After about half an hour the ${t('hotgas', 'hot gas valve')} warms the plate and the sheet drops into the ${t('bin', 'bin')}.`,
      glow: ['hotgas'], flows: ['fGas'], view: 'machine',
      s: 'That is harvest.',
    },
    {
      t: `The ${t('binsensor', 'bin sensor')} stops the cycle when the ${t('bin', 'bin')} is full.`,
      glow: ['binsensor', 'bin'], flows: ['fIce'], view: 'front',
      s: 'Up to about 50 pounds a day.',
    },
  ],
  steam: [
    {
      t: `Start simple: the ${t('kick', 'kickplate')} and the water filter.`,
      glow: ['kick'], view: 'front',
      s: 'A blocked grille or old filter is the free fix.',
    },
    {
      t: `No water in the trough: the ${t('valve', 'inlet valve')}.`,
      glow: ['valve'], view: 'machine',
      s: 'Or a frozen fill line.',
    },
    {
      t: `Ice won't drop: the ${t('hotgas', 'hot gas valve')} or the ${t('board', 'board')}.`,
      glow: ['hotgas', 'board'], view: 'machine',
      s: 'The safety shutoff trips after missed harvests.',
    },
    {
      t: `Water on the floor: the ${t('drain', 'drain pump')}.`,
      glow: ['drain'], view: 'machine',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Fill, wet the plate, freeze, harvest, stop when full. Tap any part, or see how we check one that stopped.',
    brewsc: 'That is an ice maker after years of use. Turn the mode off to compare.',
    steam: 'Grille, inlet valve, harvest, drain. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Sub-Zero ice maker is doing. Red is what we check first, blue is next.',
    items: {
      noice: {
        t: 'No ice at all',
        s: ['valve', 'board'],
        u: 'No water in, or the safety shutoff tripped.',
        c: 'Is there water in the trough?',
      },
      nodrop: {
        t: 'Ice won\'t drop',
        s: ['hotgas', 'evaporator'],
        u: 'The hot gas valve or a scaled plate.',
        c: 'Look for a thick sheet stuck on the plate.',
      },
      cloudy: {
        t: 'Cloudy or thin cubes',
        s: ['evaporator', 'pump', 'dist'],
        u: 'Scale, a weak pump or low water pressure.',
        c: 'Check the filter date.',
      },
      slow: {
        t: 'Bin fills slowly',
        s: ['condenser', 'kick'],
        u: 'A dusty condenser or a blocked grille.',
        c: 'Clear anything in front of the kickplate.',
      },
      leak: {
        t: 'Water on the floor',
        s: ['drain', 'trough'],
        u: 'The drain pump or a blocked drain.',
        c: 'Note if it leaks after harvest.',
      },
      full: {
        t: 'Overfills or stops early',
        s: ['binsensor'],
        u: 'The bin level sensor.',
        c: 'Note how full the bin gets.',
      },
    },
  },
};
