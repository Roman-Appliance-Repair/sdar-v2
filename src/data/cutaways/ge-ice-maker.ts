// GE side-by-side refrigerator ice maker (classic freezer-mounted module with a wire feeler arm and rotating
// ejector fingers). Three generated pictures with no brand marks (labels blurred): the freezer door open
// (served x 120–780, y 90–540), the ice maker on a bench (x 60–980, y 80–910) and the lower rear compartment
// with the panel off (x 140–1020, y 380–980). Facts from services/refrigerator-repair/ge-ice-maker-not-working
// (feeler arm, power switch / reset, Quick Ice is not a reset) and brands/ge-ice-maker-repair; prices at the
// higher of our ice maker pages (owner ruling 2026-12-23).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const geIceMaker: CutawayData = {
  slug: 'ge-ice-maker',
  scope: 'gim',
  imgPrefix: 'ge-ice-maker',
  figLabel: 'FIG. 01 · GE ice maker: the freezer with the door open, the ice maker out on the bench, and the water valve under the fridge',
  views: [
    {
      key: 'freezer', label: 'Freezer · door open',
      alt: 'The open freezer side of a stainless side-by-side refrigerator: a gray ice maker at the top with a thin wire feeler arm hanging down over a white ice bucket, the black auger behind the bucket, the dispenser chute opening in the door, and a black door gasket.',
      baseImage: '/images/guides/ge-ice-maker/cutaway-freezer',
      baseSize: [990, 675],
      viewBox: [120, 90, 660, 450],
      hidden: [
        { id: 'pDrop', d: 'M640,300 C630,320 600,340 590,370' },
        { id: 'pChute', d: 'M700,440 C600,470 480,490 380,500' },
      ],
      flows: [
        { id: 'fDrop', cls: 'hot', href: 'pDrop' },
        { id: 'fChute', cls: 'hot', href: 'pChute' },
      ],
      shapes: [
        '<polygon data-part="gasket" points="100,95 135,95 135,540 100,540"/>',
        '<polygon data-part="module" points="535,160 740,160 740,315 535,315"/>',
        '<polygon data-part="arm" points="505,215 520,205 680,215 690,345 670,345 660,235 530,235 522,345 505,345"/>',
        '<polygon data-part="bucket" points="492,345 688,345 688,495 492,495"/>',
        '<polygon data-part="auger" points="675,390 750,390 750,452 675,452"/>',
        '<polygon data-part="chute" points="270,480 470,480 470,532 270,532"/>',
      ].join('\n'),
      anchor: {
        gasket: [117, 320], module: [640, 238], arm: [512, 300], bucket: [590, 430], auger: [712, 421], chute: [370, 506],
      },
    },
    {
      key: 'module', label: 'Ice maker · on the bench',
      alt: 'A classic refrigerator ice maker on a workbench: a gray metal half-moon mold with curved cube cavities, black ejector fingers on a shaft, a curved metal stripper at the left end, a black control head on the right with a rocker power switch, a thin wire feeler arm, a fill cup behind the mold, a heater along the bottom edge and a wire harness with a plug.',
      baseImage: '/images/guides/ge-ice-maker/cutaway-module',
      baseSize: [1380, 1245],
      viewBox: [60, 80, 920, 830],
      hidden: [
        { id: 'pFill', d: 'M445,200 C430,240 400,280 380,320' },
      ],
      flows: [
        { id: 'fFill', cls: 'hot', href: 'pFill' },
      ],
      shapes: [
        '<polygon data-part="fillcup" points="325,80 565,80 565,265 325,265"/>',
        '<polygon data-part="mold" points="95,200 720,200 720,700 95,700"/>',
        '<polygon data-part="stripper" points="90,130 340,130 340,380 90,380"/>',
        '<polygon data-part="ejector" points="230,255 610,255 610,550 230,550"/>',
        '<polygon data-part="head" points="600,320 960,320 960,780 600,780"/>',
        '<polygon data-part="switch" points="752,570 828,570 828,700 752,700"/>',
        '<polygon data-part="arm" points="700,215 860,215 890,350 870,355 845,240 720,280 590,410 570,400"/>',
        '<polygon data-part="heater" points="120,505 160,505 510,790 480,815"/>',
        '<polygon data-part="harness" points="270,780 470,780 470,890 270,890"/>',
      ].join('\n'),
      anchor: {
        fillcup: [445, 172], mold: [420, 620], stripper: [215, 255], ejector: [420, 400], head: [880, 420], switch: [790, 635], arm: [800, 240], heater: [320, 660], harness: [370, 835],
      },
    },
    {
      key: 'back', label: 'Back · panel off',
      alt: 'The lower rear compartment of a refrigerator with the panel removed: a blue plastic water inlet valve with two coils, a brass shutoff with a copper line and a braided supply hose, a clear fill tube rising up the back, the black compressor, a condenser fan and a condenser coil.',
      baseImage: '/images/guides/ge-ice-maker/cutaway-back',
      baseSize: [1320, 900],
      viewBox: [140, 380, 880, 600],
      hidden: [
        { id: 'pWater', d: 'M250,520 C240,600 240,700 300,760 C350,700 420,640 450,560 C460,480 460,420 455,380' },
      ],
      flows: [
        { id: 'fWater', cls: 'hot', href: 'pWater' },
      ],
      shapes: [
        '<polygon data-part="supply" points="180,430 410,430 410,560 180,560"/>',
        '<polygon data-part="shutoff" points="205,568 275,568 275,652 205,652"/>',
        '<polygon data-part="valve" points="255,690 430,690 430,820 255,820"/>',
        '<polygon data-part="filltube" points="415,380 490,380 470,680 430,690"/>',
        '<polygon data-part="compressor" points="490,450 745,450 745,820 490,820"/>',
        '<polygon data-part="condfan" points="745,455 862,455 862,720 745,720"/>',
        '<polygon data-part="condenser" points="875,400 1018,400 1018,780 875,780"/>',
      ].join('\n'),
      anchor: {
        supply: [300, 495], shutoff: [240, 610], valve: [342, 755], filltube: [452, 540], compressor: [617, 635], condfan: [803, 588], condenser: [946, 590],
      },
    },
  ],
  controls: { start: 'Make ice', steam: 'No ice', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'Water and ice' },
  ],
  idle: 'Tap any part on any of the three pictures, or press Make ice and follow the water from the valve to the bucket.',
  lead: 'Two walk-throughs: how a GE ice maker fills, freezes and pushes the cubes out, and the order our techs check one that has stopped.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years of hard water.',
  },
  scale: {
    part: 'arm',
    on: 'Years-later mode: tap the feeler arm, the mold, the valve or the fill tube to see good next to years of use.',
    off: 'Back to a well-kept ice maker.',
  },
  negParts: ['arm', 'mold', 'valve', 'filltube'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    arm: 'Stuck up on a clump of ice. The ice maker thinks the bucket is full.',
    mold: 'Scale and half-pushed cubes. The fingers stall.',
    valve: 'Scale in the inlet screen. Little or no water.',
    filltube: 'Frozen solid. No water reaches the mold.',
  },
  parts: {
    gasket: {
      c: 'Door · you can check',
      n: 'Freezer door gasket',
      b: 'Seals the freezer door.',
      w: 'Torn: frost and soft ice. $180 to $260.',
    },
    module: {
      c: 'Ice maker · technician',
      n: 'Ice maker',
      b: 'Fills, freezes and pushes out the cubes.',
      w: 'Dead or stuck: $280 to $440.',
    },
    arm: {
      c: 'Ice maker · you can check',
      n: 'Feeler arm',
      b: 'A wire that rides on the ice. Up means full.',
      w: 'The most common GE no-ice cause.',
    },
    bucket: {
      c: 'Ice · you can check',
      n: 'Ice bucket',
      b: 'Holds the ice; slides out.',
      w: 'Clumped ice: empty it and break it up.',
    },
    auger: {
      c: 'Dispenser · technician',
      n: 'Auger',
      b: 'Turns to push ice to the chute.',
      w: 'Motor $180 to $260 if it won\'t turn.',
    },
    chute: {
      c: 'Dispenser · you can check',
      n: 'Dispenser chute',
      b: 'Where the ice drops into the door.',
      w: 'Frozen shut: thaw it, don\'t pry.',
    },
    fillcup: {
      c: 'Water',
      n: 'Fill cup',
      b: 'Catches water from the fill tube.',
      w: 'Ice in it: no fill.',
    },
    mold: {
      c: 'Ice maker',
      n: 'Ice mold',
      b: 'Half-moon cavities the cubes freeze in.',
      w: 'Scale makes cubes stick.',
    },
    stripper: {
      c: 'Ice maker',
      n: 'Stripper',
      b: 'Guides the cubes off the fingers into the bucket.',
      w: 'Cracked: cubes fall back in the mold.',
    },
    ejector: {
      c: 'Ice maker · technician',
      n: 'Ejector fingers',
      b: 'Rotate to push the cubes out of the mold.',
      w: 'Stalled mid-turn: motor or heater.',
    },
    head: {
      c: 'Ice maker · technician',
      n: 'Control head',
      b: 'Motor and timing for the whole cycle.',
      w: 'Ejector motor $180 to $280.',
    },
    switch: {
      c: 'Ice maker · you can check',
      n: 'Power switch',
      b: 'Turns the ice maker on and off.',
      w: 'Off 15 seconds, on again: a reset.',
    },
    heater: {
      c: 'Ice maker · technician',
      n: 'Mold heater',
      b: 'Warms the mold so the cubes let go.',
      w: 'Dead: cubes never release.',
    },
    harness: {
      c: 'Wiring · technician',
      n: 'Wire harness',
      b: 'Plugs the ice maker into the freezer wall.',
      w: 'A loose plug acts like a dead ice maker.',
    },
    supply: {
      c: 'Water · you can check',
      n: 'Supply line',
      b: 'Brings house water to the valve.',
      w: 'Kinked behind the fridge: no ice.',
    },
    shutoff: {
      c: 'Water · you can check',
      n: 'Supply shutoff',
      b: 'The valve feeding the fridge.',
      w: 'Partly closed: small cubes.',
    },
    valve: {
      c: 'Water · technician',
      n: 'Water inlet valve',
      b: 'Opens for a few seconds to fill the mold.',
      w: 'No water on a cycle: $240 to $380.',
    },
    filltube: {
      c: 'Water · technician',
      n: 'Fill tube',
      b: 'Carries water up into the freezer.',
      w: 'Frozen: $140 to $240.',
    },
    compressor: {
      c: 'Sealed system · technician only',
      n: 'Compressor',
      b: 'Makes the cold for the whole fridge.',
      w: 'Warm freezer: no ice anywhere.',
    },
    condfan: {
      c: 'Cooling · technician',
      n: 'Condenser fan',
      b: 'Cools the compressor.',
      w: 'Stopped: the whole fridge runs warm.',
    },
    condenser: {
      c: 'Cooling · you can check',
      n: 'Condenser coil',
      b: 'Gets rid of the heat.',
      w: 'Clogged with dust: vacuum it.',
    },
  },
  brew: [
    {
      t: `Water comes through the ${t('shutoff', 'shutoff')} to the ${t('valve', 'inlet valve')}.`,
      cool: ['supply', 'shutoff', 'valve'], flows: ['fWater'], view: 'back',
      s: 'The valve opens for a few seconds.',
    },
    {
      t: `It climbs the ${t('filltube', 'fill tube')} into the ${t('fillcup', 'fill cup')} and the ${t('mold', 'mold')}.`,
      sc: 'A frozen tube stops it here.',
      cool: ['filltube', 'fillcup', 'mold'], flows: ['fFill'], view: 'module',
      s: 'The cubes freeze.',
    },
    {
      t: `The ${t('heater', 'heater')} loosens the cubes; the ${t('ejector', 'fingers')} push them out over the ${t('stripper', 'stripper')}.`,
      sc: 'Scale makes them stick.',
      glow: ['heater'], cool: ['ejector', 'head', 'stripper'], view: 'module',
      s: 'A few minutes per cycle.',
    },
    {
      t: `The cubes drop into the ${t('bucket', 'bucket')}; the ${t('arm', 'feeler arm')} rises as it fills.`,
      cool: ['bucket', 'arm'], flows: ['fDrop'], view: 'freezer',
      s: 'Arm up means stop.',
    },
    {
      t: `At the door the ${t('auger', 'auger')} pushes ice out the ${t('chute', 'chute')}.`,
      cool: ['auger', 'chute'], flows: ['fChute'], view: 'freezer',
      s: 'Ice in the glass.',
    },
  ],
  steam: [
    {
      t: `First the ${t('arm', 'feeler arm')}.`,
      glow: ['arm'], view: 'freezer',
      s: 'Down means on.',
    },
    {
      t: `Then the ${t('shutoff', 'water')}.`,
      glow: ['shutoff', 'supply'], view: 'back',
      s: 'Open, not kinked, filter fresh.',
    },
    {
      t: `Then the ${t('filltube', 'fill tube')}.`,
      glow: ['filltube'], view: 'back',
      s: 'Frozen: $140 to $240.',
    },
    {
      t: `Last the ${t('valve', 'valve')} or the ${t('module', 'ice maker')}.`,
      glow: ['valve', 'module'], view: 'back',
      s: '$240 to $380 or $280 to $440.',
    },
  ],
  done: {
    brew: 'Water, the tube, the mold, the fingers, the bucket. Tap any part, or see the order we check a GE that makes no ice.',
    brewsc: 'That is a GE ice maker after years of hard water. Turn the mode off to compare.',
    steam: 'Feeler arm first, then the water, the fill tube, then the valve or the ice maker. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your GE ice maker is doing. Red is what we check first, blue is next.',
    items: {
      noice: {
        t: 'No ice, bucket empty',
        s: ['arm', 'switch', 'filltube'],
        u: 'The feeler arm is up, or no water.',
        c: 'Push the arm down; check the switch is on.',
      },
      water: {
        t: 'Water at the door, no ice',
        s: ['filltube', 'valve'],
        u: 'A frozen fill tube or the ice side of the valve.',
        c: 'Look for ice in the fill cup.',
      },
      stuck: {
        t: 'Cubes stuck in the mold',
        s: ['heater', 'ejector', 'head'],
        u: 'The heater or the motor.',
        c: 'Don\'t pry the fingers. Call.',
      },
      small: {
        t: 'Small or hollow cubes',
        s: ['shutoff', 'valve'],
        u: 'Low water flow.',
        c: 'Change the filter; open the supply fully.',
      },
      clump: {
        t: 'Ice clumped into a block',
        s: ['bucket', 'gasket'],
        u: 'Warm air or rare dispensing.',
        c: 'Empty the bucket and break it up.',
      },
      nodisp: {
        t: 'Makes ice, won\'t dispense',
        s: ['auger', 'chute'],
        u: 'A frozen chute or the auger.',
        c: 'Check the chute flap isn\'t frozen.',
      },
      slow: {
        t: 'Slow ice',
        s: ['gasket', 'compressor', 'condenser'],
        u: 'A freezer that runs warm.',
        c: 'Freezer near 0°F, coil clean.',
      },
      leak: {
        t: 'Water on the freezer floor',
        s: ['valve', 'fillcup'],
        u: 'Overfill: a valve that won\'t fully close.',
        c: 'Shut the supply off until we look.',
      },
    },
  },
};
