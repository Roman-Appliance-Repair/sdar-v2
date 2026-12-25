// Commercial electric conveyor toaster (quartz or sheathed elements, chain-driven wire belt, speed board).
// Two generated pictures: the toaster on the counter (served x 90–940, y 120–950) and the side compartment
// with the panel off (1200 grid, served x 60–1160, y 60–860). Prices match our other commercial pages for the
// same parts (conveyor drive from the conveyor pizza oven table, element and switch from cheese melter);
// $120 commercial diagnostic.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const conveyorToaster: CutawayData = {
  slug: 'conveyor-toaster',
  scope: 'cvt',
  imgPrefix: 'conveyor-toaster',
  figLabel: 'FIG. 01 · Commercial conveyor toaster: on the counter, and the side compartment with the panel off',
  views: [
    {
      key: 'front', label: 'On the counter',
      alt: 'A stainless commercial conveyor toaster on a counter: bread on the loading rack on top, the wire belt carrying slices into the tunnel lit orange by the heating elements, toast landing in the front chute, the crumb tray at the bottom, and the control panel with belt speed and heat knobs and a power switch.',
      baseImage: '/images/guides/conveyor-toaster/cutaway-front',
      baseSize: [1275, 1245],
      viewBox: [90, 120, 850, 830],
      hidden: [
        { id: 'pBelt', d: 'M760,415 C650,415 520,415 400,420' },
        { id: 'pHeat', d: 'M590,330 C590,360 590,380 590,405' },
      ],
      flows: [
        { id: 'fBelt', cls: 'cold', href: 'pBelt' },
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
      ],
      shapes: [
        '<polygon data-part="rack" points="170,150 915,150 915,175 760,240 175,225"/>',
        '<polygon data-part="elements" points="385,310 790,310 790,385 385,385"/>',
        '<polygon data-part="belt" points="385,392 775,392 775,450 385,450"/>',
        '<polygon data-part="chute" points="390,520 805,520 805,705 390,705"/>',
        '<polygon data-part="tray" points="392,712 880,830 860,935 450,935 392,800"/>',
        '<polygon data-part="speed" points="828,352 912,352 912,442 828,442"/>',
        '<polygon data-part="heat" points="828,476 908,476 908,562 828,562"/>',
        '<polygon data-part="power" points="842,662 892,662 892,728 842,728"/>',
      ].join('\n'),
      anchor: {
        rack: [500, 190], elements: [588, 348], belt: [580, 421], chute: [598, 612], tray: [640, 860], speed: [870, 397],
        heat: [868, 519], power: [867, 695],
      },
    },
    {
      key: 'side', label: 'Panel off',
      alt: 'The side compartment of a commercial conveyor toaster with the panel off: the gear motor at the top with its drive sprocket, a roller chain down to the conveyor shaft sprocket, the three heating element terminals with high-temperature wires, a contactor, the belt speed control board, and the switches from behind.',
      baseImage: '/images/guides/conveyor-toaster/cutaway-side',
      baseSize: [1650, 1200],
      viewBox: [60, 60, 1100, 800],
      hidden: [
        { id: 'pDrive', d: 'M735,255 C680,300 600,360 520,400 C500,410 480,420 465,425' },
        { id: 'pPower', d: 'M1030,470 C960,500 900,540 860,560 C800,580 760,580 710,590' },
      ],
      flows: [
        { id: 'fDrive', cls: 'hot', href: 'pDrive' },
        { id: 'fPower', cls: 'cold', href: 'pPower' },
      ],
      shapes: [
        '<polygon data-part="motor" points="805,135 1028,135 1028,322 805,322"/>',
        '<polygon data-part="sprocket" points="598,165 810,165 810,345 598,345"/>',
        '<polygon data-part="chain" points="545,330 600,250 640,280 560,380"/>',
        '<polygon data-part="shaft" points="380,345 548,345 548,505 380,505"/>',
        '<polygon data-part="terminals" points="282,535 528,535 528,625 282,625"/>',
        '<polygon data-part="contactor" points="628,488 788,488 788,692 628,692"/>',
        '<polygon data-part="board" points="795,462 930,462 930,642 795,642"/>',
        '<polygon data-part="switches" points="988,352 1078,352 1078,578 988,578"/>',
      ].join('\n'),
      anchor: {
        motor: [916, 228], sprocket: [704, 255], chain: [590, 315], shaft: [464, 425], terminals: [405, 580], contactor: [708, 590],
        board: [862, 552], switches: [1033, 465],
      },
    },
  ],
  controls: { start: 'Toast', steam: 'Pale toast or belt stopped', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Product and power' },
    { cls: 'h', text: 'Heat and drive' },
  ],
  idle: 'Tap any part on either picture, or toast a slice and follow it from the rack through the tunnel to the chute.',
  lead: 'Two walk-throughs: how a conveyor toaster browns hundreds of slices an hour, and the order our techs check one that toasts pale or stops moving.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether staff can check it or it needs a technician. Turn on the years-later mode to see three parts after years of breakfast rushes.',
  },
  scale: {
    part: 'elements',
    on: 'Years-later mode: tap the elements, the belt or the drive chain to see good next to years of service.',
    off: 'Back to a well-kept toaster.',
  },
  negParts: ['elements', 'belt', 'chain'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    elements: 'A cracked, burnt element. Pale stripes across the toast.',
    belt: 'A belt caked with crumbs and a broken wire. Slices snag and jam.',
    chain: 'A dry, stretched chain on worn teeth. The belt jerks and stops.',
  },
  parts: {
    rack: {
      c: 'Load · staff can check',
      n: 'Loading rack',
      b: 'Bread waits here before it goes on the belt.',
      w: 'Bent wires can drop slices crooked.',
    },
    elements: {
      c: 'Heat · technician',
      n: 'Heating elements',
      b: 'Quartz or sheathed elements above and below the belt.',
      w: 'One failed: a pale stripe or pale side. $385 to $625.',
    },
    belt: {
      c: 'Conveyor · staff can check',
      n: 'Wire belt',
      b: 'Carries slices through the tunnel at a set speed.',
      w: 'Crumbs and broken wires snag bread. Belt or drive $350 to $700.',
    },
    chute: {
      c: 'Exit · staff can check',
      n: 'Exit chute',
      b: 'Delivers the toast to the front.',
      w: 'A bent chute jams slices against the belt.',
    },
    tray: {
      c: 'Crumbs · staff can check',
      n: 'Crumb tray',
      b: 'Catches crumbs under the tunnel.',
      w: 'Empty it daily. Packed crumbs smoke and can catch.',
    },
    speed: {
      c: 'Controls · staff can check',
      n: 'Belt speed knob',
      b: 'Slower belt, darker toast.',
      w: 'Turning it does nothing: the speed board.',
    },
    heat: {
      c: 'Controls · technician',
      n: 'Heat knob',
      b: 'Sets how hard the elements run.',
      w: 'An infinite switch that wears out. $180 to $340.',
    },
    power: {
      c: 'Controls · staff can check',
      n: 'Power switch',
      b: 'Turns the toaster on.',
      w: 'Dead with power at the plug: switch or wiring.',
    },
    motor: {
      c: 'Drive · technician',
      n: 'Gear motor',
      b: 'Turns slowly with a lot of force to drive the belt.',
      w: 'Hums or stalls. Conveyor drive work $350 to $700.',
    },
    sprocket: {
      c: 'Drive · technician',
      n: 'Drive sprocket',
      b: 'On the motor shaft; pulls the chain.',
      w: 'Worn, hooked teeth throw the chain.',
    },
    chain: {
      c: 'Drive · technician',
      n: 'Drive chain',
      b: 'Links the motor to the conveyor shaft.',
      w: 'Dry or stretched: jerky belt, then a stop.',
    },
    shaft: {
      c: 'Drive · technician',
      n: 'Conveyor shaft sprocket',
      b: 'Turns the roller that moves the belt.',
      w: 'A loose set screw: motor runs, belt doesn\'t.',
    },
    terminals: {
      c: 'Heat · technician',
      n: 'Element terminals',
      b: 'Where power reaches the elements.',
      w: 'Heat loosens and burns them.',
    },
    contactor: {
      c: 'Power · technician',
      n: 'Contactor',
      b: 'Switches the heavy current to the elements.',
      w: 'Burnt contacts: no heat on one side.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Speed control board',
      b: 'Sets the motor speed from the knob.',
      w: 'Heat and crumbs kill it. $350 to $750.',
    },
    switches: {
      c: 'Controls · technician',
      n: 'Switches',
      b: 'The back of the knobs and power switch.',
      w: 'Loose or burnt spade terminals.',
    },
  },
  brew: [
    {
      t: `The ${t('power', 'power switch')} brings in power; the ${t('contactor', 'contactor')} feeds the ${t('terminals', 'elements')}.`,
      glow: ['contactor', 'terminals'], flows: ['fPower'], view: 'side',
      s: 'About ten minutes to heat up.',
    },
    {
      t: `The ${t('board', 'speed board')} runs the ${t('motor', 'gear motor')}; the ${t('chain', 'chain')} turns the ${t('shaft', 'conveyor')}.`,
      sc: 'A dry chain jerks and slips.',
      glow: ['motor', 'chain'], cool: ['board', 'shaft'], flows: ['fDrive'], view: 'side',
      s: 'Slow and steady.',
    },
    {
      t: `Bread leaves the ${t('rack', 'rack')} on the ${t('belt', 'belt')} under the ${t('elements', 'elements')}.`,
      sc: 'A burnt element: a pale stripe.',
      glow: ['elements', 'belt'], cool: ['rack'], flows: ['fBelt', 'fHeat'], view: 'front',
      s: 'Speed sets the color.',
    },
    {
      t: `Toast drops down the ${t('chute', 'chute')}; crumbs fall in the ${t('tray', 'tray')}.`,
      cool: ['chute', 'tray'], view: 'front',
      s: 'Empty the tray every day.',
    },
  ],
  steam: [
    {
      t: `Pale toast: first the ${t('elements', 'elements')} and the ${t('heat', 'heat knob')}.`,
      glow: ['elements', 'heat'], view: 'front',
      s: 'Look for a dark element.',
    },
    {
      t: `Then the ${t('contactor', 'contactor')} and ${t('terminals', 'terminals')}.`,
      glow: ['contactor', 'terminals'], view: 'side',
      s: 'Measured, not guessed.',
    },
    {
      t: `Belt stopped: the ${t('chain', 'chain')}, ${t('sprocket', 'sprockets')} and ${t('motor', 'motor')}.`,
      glow: ['chain', 'sprocket', 'motor', 'shaft'], view: 'side',
      s: 'A loose set screw is common.',
    },
    {
      t: `Speed knob dead: the ${t('board', 'speed board')}.`,
      glow: ['board'], view: 'side',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Even, golden toast at a steady pace. Tap any part, or see how we check one that toasts pale.',
    brewsc: 'That is a conveyor toaster after years of breakfast rushes. Turn the mode off to compare.',
    steam: 'Elements, contactor, drive, then the speed board. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your toaster is doing. Red is what we check first, blue is next.',
    items: {
      pale: {
        t: 'Toast too pale',
        s: ['elements', 'heat', 'contactor'],
        u: 'A failed element, switch or contactor.',
        c: 'Slow the belt a step and give it time to heat.',
      },
      stripe: {
        t: 'Pale stripe or one side pale',
        s: ['elements', 'terminals'],
        u: 'One element out, or a burnt terminal.',
        c: 'Look in the tunnel for a dark element.',
      },
      stop: {
        t: 'Belt not moving',
        s: ['chain', 'shaft', 'motor'],
        u: 'A thrown chain, loose sprocket or the motor.',
        c: 'Unplug and check for a jammed slice.',
      },
      jerk: {
        t: 'Belt jerks or speed wanders',
        s: ['chain', 'board'],
        u: 'A dry, stretched chain or the speed board.',
        c: 'Clear crumbs from the belt.',
      },
      dead: {
        t: 'Nothing comes on',
        s: ['power', 'switches'],
        u: 'The power switch or wiring.',
        c: 'Check the plug and breaker.',
      },
      smoke: {
        t: 'Smoke or burning smell',
        s: ['tray', 'belt'],
        u: 'Crumbs packed in the tray or on the belt.',
        c: 'Unplug, cool and empty the crumb tray.',
      },
    },
  },
};
