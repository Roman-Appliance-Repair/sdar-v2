// LG French-door refrigerator ice maker (in-door ice compartment). Three generated pictures with no brand marks
// (labels blurred): the left door open with the compartment cover off (served x 110–710, y 120–730), the ice
// maker module on a bench (x 40–1000, y 150–990) and the lower machine compartment with the panel off
// (x 110–920, y 615–965). Facts from services/refrigerator-repair/lg-ice-maker-not-working (19°F / -4°F,
// Test button, reset) and brands/lg-ice-maker-repair; prices at the higher of our ice maker pages (owner
// ruling 2026-12-23).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const lgIceMaker: CutawayData = {
  slug: 'lg-ice-maker',
  scope: 'lim',
  imgPrefix: 'lg-ice-maker',
  figLabel: 'FIG. 01 · LG ice maker: the ice compartment in the left door, the ice maker module out on the bench, and the lower machine compartment',
  views: [
    {
      key: 'door', label: 'Door · compartment open',
      alt: 'The open left door of a stainless French-door refrigerator with the ice compartment cover removed: a white ice maker with a twisting tray at the top, a clear ice bucket with a black auger, a round fan grille and a square air duct opening on the right of the compartment, and black gaskets around the door and the compartment.',
      baseImage: '/images/guides/lg-ice-maker/cutaway-door',
      baseSize: [900, 915],
      viewBox: [110, 120, 600, 610],
      hidden: [
        { id: 'pAir', d: 'M600,470 C560,420 560,360 598,316' },
        { id: 'pIce', d: 'M400,372 C400,420 400,470 400,520' },
      ],
      flows: [
        { id: 'fAir', cls: 'vent', href: 'pAir' },
        { id: 'fIce', cls: 'vent', href: 'pIce' },
      ],
      shapes: [
        '<polygon data-part="gasket" points="118,130 150,130 150,728 118,728"/>',
        '<polygon data-part="module" points="282,230 500,230 500,342 282,342"/>',
        '<polygon data-part="tray" points="338,345 462,345 462,400 338,400"/>',
        '<polygon data-part="bucket" points="282,440 510,440 510,640 282,640"/>',
        '<polygon data-part="auger" points="330,430 405,430 405,535 330,535"/>',
        '<polygon data-part="fan" points="548,248 650,248 650,385 548,385"/>',
        '<polygon data-part="duct" points="530,415 668,415 668,535 530,535"/>',
        '<polygon data-part="cgasket" points="182,690 682,690 682,716 182,716"/>',
      ].join('\n'),
      anchor: {
        gasket: [134, 430], module: [391, 286], tray: [400, 372], bucket: [460, 600], auger: [367, 482], fan: [599, 316], duct: [599, 475], cgasket: [432, 703],
      },
    },
    {
      key: 'module', label: 'Ice maker · on the bench',
      alt: 'An ice maker module on a workbench: a white plastic twisting ice tray in a metal frame, a gray motor housing on the right end with a small round test button, a white ice-full sensor arm hanging below, a wire harness with a connector and a plastic water fill cup behind it.',
      baseImage: '/images/guides/lg-ice-maker/cutaway-module',
      baseSize: [1440, 1260],
      viewBox: [40, 150, 960, 840],
      hidden: [
        { id: 'pFill', d: 'M420,230 C420,280 380,320 360,360' },
      ],
      flows: [
        { id: 'fFill', cls: 'hot', href: 'pFill' },
      ],
      shapes: [
        '<polygon data-part="fillcup" points="300,150 530,150 530,300 300,300"/>',
        '<polygon data-part="tray" points="165,250 735,250 735,560 165,560"/>',
        '<polygon data-part="motor" points="625,330 965,330 965,800 625,800"/>',
        '<polygon data-part="testbtn" points="762,478 838,478 838,542 762,542"/>',
        '<polygon data-part="arm" points="300,530 440,530 440,760 300,760"/>',
        '<polygon data-part="harness" points="540,580 610,580 720,960 600,960"/>',
      ].join('\n'),
      anchor: {
        fillcup: [415, 230], tray: [450, 405], motor: [880, 680], testbtn: [800, 510], arm: [370, 645], harness: [640, 850],
      },
    },
    {
      key: 'lower', label: 'Lower panel off',
      alt: 'The lower machine compartment of a French-door refrigerator with the panel removed: a plastic water inlet valve with two coils and red and blue outlet tubes, a brass shutoff with a braided supply hose and a coil of copper line, a white water tube running up to the doors, the black compressor, a condenser fan and a condenser coil.',
      baseImage: '/images/guides/lg-ice-maker/cutaway-lower',
      baseSize: [1215, 525],
      viewBox: [110, 615, 810, 350],
      hidden: [
        { id: 'pWater', d: 'M230,860 C220,800 230,730 270,700 C330,690 380,700 386,630' },
      ],
      flows: [
        { id: 'fWater', cls: 'hot', href: 'pWater' },
      ],
      shapes: [
        '<polygon data-part="valve" points="200,638 360,638 360,742 200,742"/>',
        '<polygon data-part="shutoff" points="162,742 216,742 216,804 162,804"/>',
        '<polygon data-part="supply" points="185,820 300,820 300,930 185,930"/>',
        '<polygon data-part="doortube" points="360,615 414,615 414,800 360,800"/>',
        '<polygon data-part="compressor" points="450,650 665,650 665,915 450,915"/>',
        '<polygon data-part="condfan" points="700,640 790,640 790,860 700,860"/>',
        '<polygon data-part="condenser" points="795,650 890,650 890,920 795,920"/>',
      ].join('\n'),
      anchor: {
        valve: [280, 690], shutoff: [189, 773], supply: [242, 875], doortube: [387, 700], compressor: [557, 782], condfan: [745, 750], condenser: [842, 785],
      },
    },
  ],
  controls: { start: 'Make ice', steam: 'No ice', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'Water' },
    { cls: 'v', text: 'Cold air' },
  ],
  idle: 'Tap any part on any of the three pictures, or press Make ice and follow the water from the valve up into the door.',
  lead: 'Two walk-throughs: how an LG in-door ice maker makes ice, and the order our techs check one that has stopped.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see three parts after years of hard water and door openings.',
  },
  scale: {
    part: 'bucket',
    on: 'Years-later mode: tap the ice bucket, the water valve or the compartment gasket to see good next to years of use.',
    off: 'Back to a well-kept ice maker.',
  },
  negParts: ['bucket', 'valve', 'cgasket'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    bucket: 'Frost and a fused block of ice. The auger can\'t turn it.',
    valve: 'Scale in the inlet screen. Little or no water.',
    cgasket: 'Torn seal. Warm air gets in, frost builds up.',
  },
  parts: {
    gasket: {
      c: 'Door · you can check',
      n: 'Door gasket',
      b: 'Seals the left door against the cabinet.',
      w: 'Torn or flat: $180 to $260.',
    },
    module: {
      c: 'Ice maker · technician',
      n: 'Ice maker module',
      b: 'Fills, freezes and dumps the cubes.',
      w: 'Dead or stuck: $280 to $440.',
    },
    tray: {
      c: 'Ice maker',
      n: 'Twisting ice tray',
      b: 'Twists to drop the cubes into the bucket.',
      w: 'Cracked: part of the module repair.',
    },
    bucket: {
      c: 'Ice · you can check',
      n: 'Ice bucket',
      b: 'Holds the ice in the door.',
      w: 'Fused into a block: empty it, then find why.',
    },
    auger: {
      c: 'Dispenser · technician',
      n: 'Auger',
      b: 'Turns to push ice out to the chute.',
      w: 'Motor $180 to $280 if it won\'t turn.',
    },
    fan: {
      c: 'Cold air · technician',
      n: 'Ice compartment fan',
      b: 'Blows freezer air into the door.',
      w: 'Stopped: soft ice, no ice. $260 to $380.',
    },
    duct: {
      c: 'Cold air · you can check',
      n: 'Air duct',
      b: 'Where cold air meets the door.',
      w: 'Iced over: the compartment warms up.',
    },
    cgasket: {
      c: 'Door · you can check',
      n: 'Compartment gasket',
      b: 'Seals the ice compartment.',
      w: 'Torn: frost and fused ice. $180 to $260.',
    },
    fillcup: {
      c: 'Water',
      n: 'Fill cup',
      b: 'Where the water enters the tray.',
      w: 'Ice in it: no fill. Check the fill tube.',
    },
    motor: {
      c: 'Ice maker · technician',
      n: 'Ice maker motor',
      b: 'Drives the tray twist.',
      w: 'No turn on Test: $180 to $280.',
    },
    testbtn: {
      c: 'Ice maker · you can check',
      n: 'Test button',
      b: 'Hold about 3 seconds to force a cycle.',
      w: 'It turns, no water: the valve.',
    },
    arm: {
      c: 'Ice maker · you can check',
      n: 'Ice-full sensor arm',
      b: 'Stops the ice maker when the bucket is full.',
      w: 'Stuck up: the ice maker thinks it\'s full.',
    },
    harness: {
      c: 'Wiring · technician',
      n: 'Wire harness',
      b: 'Feeds power through the door hinge.',
      w: 'A loose plug acts like a dead module.',
    },
    valve: {
      c: 'Water · technician',
      n: 'Water inlet valve',
      b: 'Two coils: one for the ice maker, one for the dispenser.',
      w: 'Water at the door, no ice: $240 to $380.',
    },
    shutoff: {
      c: 'Water · you can check',
      n: 'Supply shutoff',
      b: 'The house valve feeding the fridge.',
      w: 'Partly closed: slow fill, small cubes.',
    },
    supply: {
      c: 'Water · you can check',
      n: 'Supply line',
      b: 'Brings house water to the valve.',
      w: 'Kinked behind the fridge: no ice.',
    },
    doortube: {
      c: 'Water · technician',
      n: 'Water tube to the door',
      b: 'Runs up through the hinge to the ice maker.',
      w: 'Frozen fill tube: $140 to $240.',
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
      t: `House water comes through the ${t('shutoff', 'shutoff')} and ${t('supply', 'supply line')} to the ${t('valve', 'inlet valve')}.`,
      cool: ['shutoff', 'supply', 'valve'], flows: ['fWater'], view: 'lower',
      s: 'The valve opens for a few seconds.',
    },
    {
      t: `Water climbs the ${t('doortube', 'tube')} into the door and drops into the ${t('fillcup', 'fill cup')}.`,
      sc: 'Scale slows the fill.',
      cool: ['doortube', 'fillcup', 'tray'], flows: ['fFill'], view: 'module',
      s: 'The tray fills.',
    },
    {
      t: `The ${t('fan', 'compartment fan')} pushes freezer air through the ${t('duct', 'duct')} into the door.`,
      sc: 'A torn seal lets frost in.',
      cool: ['fan', 'duct', 'cgasket'], flows: ['fAir'], view: 'door',
      s: 'The cubes freeze.',
    },
    {
      t: `The ${t('motor', 'motor')} twists the ${t('tray', 'tray')} and the cubes drop into the ${t('bucket', 'bucket')}.`,
      cool: ['motor', 'tray', 'bucket'], flows: ['fIce'], view: 'door',
      s: 'It repeats until the arm says full.',
    },
    {
      t: `The ${t('arm', 'sensor arm')} stops the ice maker when the ${t('bucket', 'bucket')} is full.`,
      cool: ['arm', 'bucket', 'auger'], view: 'module',
      s: 'The auger feeds the dispenser.',
    },
  ],
  steam: [
    {
      t: `First the ${t('shutoff', 'water supply')}.`,
      glow: ['shutoff', 'supply'], view: 'lower',
      s: 'Open, not kinked.',
    },
    {
      t: `Then the ${t('fan', 'cold air')}.`,
      glow: ['fan', 'duct'], view: 'door',
      s: 'Freezer below about 19°F.',
    },
    {
      t: `Then the ${t('testbtn', 'Test button')}.`,
      glow: ['testbtn', 'motor'], view: 'module',
      s: 'Turns, no water: the valve.',
    },
    {
      t: `Last the ${t('valve', 'valve')} or ${t('module', 'module')}.`,
      glow: ['valve', 'module'], view: 'lower',
      s: '$240 to $380 or $280 to $440.',
    },
  ],
  done: {
    brew: 'Water, the tube, cold air, the twist, full. Tap any part, or see the order we check an LG that makes no ice.',
    brewsc: 'That is an LG ice maker after years of hard water and door openings. Turn the mode off to compare.',
    steam: 'Supply first, then the cold air, then the Test button, then the valve or the module. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your LG ice maker is doing. Red is what we check first, blue is next.',
    items: {
      noice: {
        t: 'No ice at all',
        s: ['shutoff', 'doortube', 'valve'],
        u: 'The water isn\'t getting there.',
        c: 'Check the supply valve and the filter date.',
      },
      water: {
        t: 'Water at the door, but no ice',
        s: ['valve', 'doortube'],
        u: 'The ice side of the valve, or a frozen tube.',
        c: 'Press Test for 3 seconds and listen.',
      },
      frost: {
        t: 'Frost and fused ice in the door',
        s: ['cgasket', 'gasket', 'fan'],
        u: 'Warm air leaking into the compartment.',
        c: 'Empty the bucket; check the door closes.',
      },
      small: {
        t: 'Small or hollow cubes',
        s: ['shutoff', 'valve'],
        u: 'Low water flow.',
        c: 'Change the filter; open the supply fully.',
      },
      soft: {
        t: 'Soft ice, slow ice',
        s: ['fan', 'duct', 'compressor'],
        u: 'Not enough cold air in the door.',
        c: 'Freezer near -4°F, vents clear.',
      },
      full: {
        t: 'Stops with the bucket half empty',
        s: ['arm', 'module'],
        u: 'The full sensor thinks it\'s full.',
        c: 'Make sure nothing holds the arm up.',
      },
      nodisp: {
        t: 'Makes ice, won\'t dispense',
        s: ['auger', 'bucket'],
        u: 'A jammed or stuck auger.',
        c: 'Break up a fused block; reseat the bucket.',
      },
      dead: {
        t: 'Tray never turns',
        s: ['motor', 'harness', 'module'],
        u: 'The motor, or power through the hinge.',
        c: 'Hold Ice On/Off 3 to 5 seconds to check it\'s on.',
      },
    },
  },
};
