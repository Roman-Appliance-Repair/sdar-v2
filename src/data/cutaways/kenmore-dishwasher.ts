// Kenmore dishwasher. Kenmore is a Sears house brand; dishwashers come from other makers by model
// prefix (665 and 587 Whirlpool, 630 Bosch; dishwasher prefixes differ from laundry). Three generated
// pictures with no brand marks: the tub with the door open (served x 170–860, y 70–970), the underside
// of a pulled unit (x 40–1000, y 30–930; motor label blurred) and the cabinet under the sink
// (x 10–1010, y 10–1000). Facts from dishwasher-repair/kenmore-not-draining; prices from the
// Whirlpool, KitchenAid and Maytag dishwasher guides (owner ruling 2026-12-23: the higher range).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const kenmoreDishwasher: CutawayData = {
  slug: 'kenmore-dishwasher',
  scope: 'kmdw',
  imgPrefix: 'kenmore-dishwasher',
  figLabel: 'FIG. 01 · Kenmore dishwasher: the tub with the door open, the underside, and the cabinet under the sink',
  views: [
    {
      key: 'tub', label: 'Tub · door open',
      alt: 'A built-in dishwasher with the door open flat and the lower rack out: the upper rack, the feed tube up the back wall with the middle spray arm, the lower spray arm over the round filter in the tub floor, the bare heating element loop around it, the rubber gasket around the tub opening, and on the door the detergent cup and the rinse aid cap.',
      baseImage: '/images/guides/kenmore-dishwasher/cutaway-tub',
      baseSize: [1035, 1350],
      viewBox: [170, 70, 690, 900],
      hidden: [
        { id: 'pSpray', d: 'M510,560 C510,450 508,350 505,180' },
      ],
      flows: [
        { id: 'fSpray', cls: 'cold', href: 'pSpray' },
      ],
      shapes: [
        '<polygon data-part="door" points="180,615 845,615 845,960 180,960"/>',
        '<path data-part="gasket" fill-rule="evenodd" d="M240,95 L780,95 L780,615 L240,615 Z M264,112 L758,112 L758,600 L264,600 Z"/>',
        '<polygon data-part="heater" points="345,478 672,478 672,592 345,592"/>',
        '<polygon data-part="rack" points="268,140 750,140 750,305 268,305"/>',
        '<polygon data-part="tube" points="490,112 526,112 526,470 490,470"/>',
        '<polygon data-part="midarm" points="370,300 560,282 565,318 375,330"/>',
        '<polygon data-part="lowarm" points="385,540 610,470 624,494 398,562"/>',
        '<polygon data-part="filter" points="476,528 544,528 544,598 476,598"/>',
        '<polygon data-part="latch" points="488,88 532,88 532,110 488,110"/>',
        '<polygon data-part="dispenser" points="295,736 478,736 478,802 295,802"/>',
        '<polygon data-part="rinseaid" points="298,818 380,818 380,870 298,870"/>',
      ].join('\n'),
      anchor: {
        door: [600, 880], gasket: [252, 360], heater: [640, 540], rack: [330, 220], tube: [508, 400], midarm: [440, 305], lowarm: [420, 540], filter: [510, 562], latch: [510, 99], dispenser: [386, 768], rinseaid: [339, 844],
      },
    },
    {
      key: 'under', label: 'Underneath',
      alt: 'A dishwasher pulled out and tipped back on a workshop floor, seen from below: the gray sump under the tub, the drain pump on its left side with the corrugated drain hose, the diverter motor on the sump, the circulation pump and motor in the middle, the water inlet valve at the front corner with its braided fill line, and the wire harness on the right.',
      baseImage: '/images/guides/kenmore-dishwasher/cutaway-under',
      baseSize: [1440, 1350],
      viewBox: [40, 30, 960, 900],
      hidden: [
        { id: 'pDrain', d: 'M255,420 C220,380 190,350 180,330' },
        { id: 'pFill', d: 'M240,740 C330,760 430,790 530,800' },
      ],
      flows: [
        { id: 'fDrain', cls: 'cold', href: 'pDrain' },
        { id: 'fFill', cls: 'cold', href: 'pFill' },
      ],
      shapes: [
        '<polygon data-part="sump" points="322,255 845,255 845,500 322,500"/>',
        '<polygon data-part="hose" points="158,320 230,305 330,300 330,345 215,345 262,700 232,712 160,560"/>',
        '<polygon data-part="drainpump" points="205,345 322,345 322,495 205,495"/>',
        '<polygon data-part="diverter" points="570,365 728,365 728,472 570,472"/>',
        '<polygon data-part="washpump" points="440,500 665,500 665,725 440,725"/>',
        '<polygon data-part="valve" points="178,700 302,700 302,785 178,785"/>',
        '<polygon data-part="wiring" points="610,474 862,474 862,800 610,800"/>',
      ].join('\n'),
      anchor: {
        sump: [500, 300], hose: [190, 420], drainpump: [262, 420], diverter: [648, 418], washpump: [552, 612], valve: [240, 742], wiring: [800, 640],
      },
    },
    {
      key: 'sink', label: 'Under the sink',
      alt: 'The open cabinet under a kitchen sink: the garbage disposal on the left with the dishwasher drain hose on its side inlet, the gray drain hose rising in a high loop under the counter, the air gap body under the sink deck with its two hoses, and the hot water supply line down to a shut-off valve.',
      baseImage: '/images/guides/kenmore-dishwasher/cutaway-sink',
      baseSize: [1500, 1485],
      viewBox: [10, 10, 1000, 990],
      hidden: [
        { id: 'pOut', d: 'M175,420 C180,280 260,190 380,200 C470,215 520,300 450,430' },
      ],
      flows: [
        { id: 'fOut', cls: 'cold', href: 'pOut' },
      ],
      shapes: [
        '<polygon data-part="disposal" points="270,360 425,360 425,655 270,655"/>',
        '<polygon data-part="loop" points="165,180 520,180 520,300 470,260 330,200 230,220 200,350 178,430 165,350"/>',
        '<polygon data-part="inlet" points="405,418 476,418 476,456 405,456"/>',
        '<polygon data-part="airgap" points="660,186 724,186 724,300 660,300"/>',
        '<polygon data-part="supply" points="640,330 702,330 702,532 640,532"/>',
        '<polygon data-part="shutoff" points="645,532 708,532 708,598 645,598"/>',
      ].join('\n'),
      anchor: {
        disposal: [348, 560], loop: [330, 205], inlet: [440, 437], airgap: [692, 240], supply: [671, 430], shutoff: [676, 565],
      },
    },
  ],
  controls: { start: 'Run a cycle', steam: 'Won\'t drain', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Water' },
  ],
  idle: 'Tap any part on any of the three pictures, or press Run a cycle and follow the water.',
  lead: 'Two walk-throughs: how a Kenmore dishwasher runs a cycle, and the order our techs check one that won\'t drain.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years of use.',
  },
  scale: {
    part: 'filter',
    on: 'Years-later mode: tap the filter, the lower spray arm, the tub gasket or the detergent cup to see good next to years of use.',
    off: 'Back to a well-kept dishwasher.',
  },
  negParts: ['filter', 'lowarm', 'gasket', 'dispenser'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    filter: 'Grease, seeds and glass in the mesh. Dirty dishes, slow drain.',
    lowarm: 'Holes plugged with scale. Weak spray on the bottom rack.',
    gasket: 'Mold and a split corner. Leaks at the door.',
    dispenser: 'Caked with detergent, a pod stuck. Soap never gets out.',
  },
  parts: {
    door: {
      c: 'Door · you can check',
      n: 'Door',
      b: 'Holds the dispenser and the rinse aid.',
      w: 'Drops open hard: a door spring or cable.',
    },
    gasket: {
      c: 'Door · you can check',
      n: 'Tub gasket',
      b: 'Seals the door to the tub.',
      w: 'Wipe off the film. A torn one leaks at the door: $240 to $400.',
    },
    heater: {
      c: 'Tub · technician',
      n: 'Heating element',
      b: 'Heats water and dries the dishes.',
      w: 'Cold, wet dishes. F4E2, F4E3 or F7E1 on Whirlpool-built: $180 to $460.',
    },
    rack: {
      c: 'Tub · you can check',
      n: 'Upper rack',
      b: 'Docks onto the feed tube.',
      w: 'Push it all the way in or the middle arm gets no water.',
    },
    tube: {
      c: 'Tub',
      n: 'Feed tube',
      b: 'Carries water to the upper arms.',
      w: 'A cracked tube: dirty top rack.',
    },
    midarm: {
      c: 'Tub · you can check',
      n: 'Middle spray arm',
      b: 'Washes the upper rack.',
      w: 'Spin it by hand; clear the holes. Arm $140 to $240.',
    },
    lowarm: {
      c: 'Tub · you can check',
      n: 'Lower spray arm',
      b: 'Washes the bottom rack.',
      w: 'Plugged holes or a crack: $140 to $240.',
    },
    filter: {
      c: 'Tub · you can check',
      n: 'Filter',
      b: 'Catches food before the pumps.',
      w: 'Twist it out monthly and rinse. The first stop for any drain fault.',
    },
    latch: {
      c: 'Door · technician',
      n: 'Door latch and switch',
      b: 'Tells the control the door is shut.',
      w: 'Won\'t start, or stops mid-cycle: $260 to $440.',
    },
    dispenser: {
      c: 'Door · you can check',
      n: 'Detergent dispenser',
      b: 'Opens mid-wash.',
      w: 'Soap left in the cup: clear buildup; a failed one $240 to $360.',
    },
    rinseaid: {
      c: 'Door · you can check',
      n: 'Rinse aid cap',
      b: 'Feeds rinse aid in the last rinse.',
      w: 'Keep it filled for dry, spot-free dishes.',
    },
    sump: {
      c: 'Underneath',
      n: 'Sump',
      b: 'Collects the water under the filter.',
      w: 'Holds the pumps and the diverter.',
    },
    hose: {
      c: 'Drain · you can check',
      n: 'Drain hose',
      b: 'Runs to the sink.',
      w: 'Kinked behind the unit: slow drain.',
    },
    drainpump: {
      c: 'Drain · technician',
      n: 'Drain pump',
      b: 'Pumps the water out.',
      w: 'Standing water with the filter, hose and air gap clear: $260 to $440.',
    },
    diverter: {
      c: 'Underneath · technician',
      n: 'Diverter motor',
      b: 'Switches water between the arms.',
      w: 'One rack always dirty: $300 to $560.',
    },
    washpump: {
      c: 'Underneath · technician',
      n: 'Circulation pump and motor',
      b: 'Drives the spray arms.',
      w: 'Weak spray on both racks with clean arms: $420 to $620.',
    },
    valve: {
      c: 'Underneath · technician',
      n: 'Water inlet valve',
      b: 'Lets water in.',
      w: 'No fill: check the shut-off first; valve $240 to $380.',
    },
    wiring: {
      c: 'Underneath · technician',
      n: 'Wiring and control',
      b: 'Runs the cycle.',
      w: 'The last thing we reach for: $480 to $820.',
    },
    disposal: {
      c: 'Sink · you can check',
      n: 'Garbage disposal',
      b: 'The dishwasher drains through it.',
      w: 'Run it before the dishwasher.',
    },
    loop: {
      c: 'Sink · you can check',
      n: 'High loop',
      b: 'Keeps sink water out of the tub.',
      w: 'A hose that sagged off its hook: dirty water backs in.',
    },
    inlet: {
      c: 'Sink · you can check',
      n: 'Disposal inlet',
      b: 'Where the drain hose connects.',
      w: 'New disposal, no drain: the knockout plug is still in.',
    },
    airgap: {
      c: 'Sink · you can check',
      n: 'Air gap',
      b: 'Stops back-siphoning.',
      w: 'Water out of the cap: pull it off and clear it.',
    },
    supply: {
      c: 'Sink',
      n: 'Supply line',
      b: 'Hot water to the dishwasher.',
      w: 'Check for drips at the fittings.',
    },
    shutoff: {
      c: 'Sink · you can check',
      n: 'Shut-off valve',
      b: 'Turns the water off.',
      w: 'No fill after plumbing work: it is still closed.',
    },
  },
  brew: [
    {
      t: `The ${t('latch', 'latch')} closes and the ${t('valve', 'inlet valve')} fills the tub from the ${t('shutoff', 'shut-off')}.`,
      cool: ['latch', 'valve', 'supply', 'shutoff'], flows: ['fFill'], view: 'under',
      s: 'No fill: open the valve.',
    },
    {
      t: `The ${t('washpump', 'circulation pump')} pushes water to the ${t('lowarm', 'lower arm')} and up the ${t('tube', 'feed tube')}.`,
      sc: 'Plugged arms: weak spray.',
      cool: ['washpump', 'diverter', 'lowarm', 'midarm', 'tube', 'rack', 'dispenser'], flows: ['fSpray'], view: 'tub',
      s: 'The diverter switches arms.',
    },
    {
      t: `The ${t('heater', 'heater')} warms the water; the ${t('filter', 'filter')} catches food.`,
      sc: 'A packed filter.',
      cool: ['heater', 'filter', 'rinseaid'], view: 'tub',
      s: 'Clean the filter monthly.',
    },
    {
      t: `The ${t('drainpump', 'drain pump')} pushes the water out the ${t('hose', 'hose')}.`,
      cool: ['drainpump', 'hose', 'sump'], flows: ['fDrain'], view: 'under',
      s: 'Then up to the sink.',
    },
    {
      t: `Up the ${t('loop', 'high loop')} or the ${t('airgap', 'air gap')} and into the ${t('disposal', 'disposal')}.`,
      sc: 'A clogged air gap spills on the counter.',
      cool: ['loop', 'airgap', 'inlet', 'disposal'], flows: ['fOut'], view: 'sink',
      s: 'Dishes done.',
    },
  ],
  steam: [
    {
      t: `First the ${t('filter', 'filter')}.`,
      glow: ['filter'], view: 'tub',
      s: 'Most drain calls end here.',
    },
    {
      t: `Then the ${t('disposal', 'disposal')}, its ${t('inlet', 'inlet')} and the ${t('airgap', 'air gap')}.`,
      glow: ['disposal', 'inlet', 'airgap', 'loop'], view: 'sink',
      s: 'Knockout plug, clogged cap.',
    },
    {
      t: `Then the ${t('hose', 'drain hose')}.`,
      glow: ['hose'], view: 'under',
      s: 'Kinks behind the unit.',
    },
    {
      t: `Then the ${t('drainpump', 'drain pump')}.`,
      glow: ['drainpump'], view: 'under',
      s: '$260 to $440.',
    },
  ],
  done: {
    brew: 'Fill, wash, heat, drain. Tap any part, or see the order we check a Kenmore that won\'t drain.',
    brewsc: 'That is a Kenmore after years of use. Turn the mode off to compare.',
    steam: 'Filter, sink side, hose, then the pump. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Kenmore dishwasher is doing. Red is what we check first, blue is next.',
    items: {
      drain: {
        t: 'Won\'t drain',
        s: ['filter', 'airgap', 'drainpump'],
        u: 'Filter, sink side, then the pump.',
        c: 'Clean the filter; run the disposal.',
      },
      dirty: {
        t: 'Dishes come out dirty',
        s: ['filter', 'lowarm', 'washpump'],
        u: 'Filter, arms, then the pump.',
        c: 'Clean the filter and arms.',
      },
      wet: {
        t: 'Dishes come out wet',
        s: ['heater', 'rinseaid'],
        u: 'Element or no rinse aid.',
        c: 'Fill the rinse aid.',
      },
      leak: {
        t: 'Leaks',
        s: ['gasket', 'hose', 'valve'],
        u: 'Gasket, hose or valve.',
        c: 'Wipe the gasket; use dishwasher detergent only.',
      },
      start: {
        t: 'Won\'t start',
        s: ['latch', 'wiring'],
        u: 'Latch, then the control.',
        c: 'Close the door firmly; check the breaker.',
      },
      fill: {
        t: 'Won\'t fill',
        s: ['shutoff', 'valve'],
        u: 'Shut-off, then the valve.',
        c: 'Open the valve under the sink.',
      },
      soap: {
        t: 'Soap left in the cup',
        s: ['dispenser', 'rack'],
        u: 'Dispenser or a blocking dish.',
        c: 'Keep tall items away from the cup.',
      },
      toprack: {
        t: 'Top rack dirty',
        s: ['midarm', 'tube', 'diverter'],
        u: 'Middle arm, tube or diverter.',
        c: 'Push the rack all the way in.',
      },
    },
  },
};
