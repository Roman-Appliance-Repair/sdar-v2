// GE built-in electric wall oven (30-inch single, convection, self-clean). Three generated pictures with no
// brand marks: the front with the door open (1024 grid, served x 100–930, y 60–940), the oven slid out of the
// cabinet with the top cover off (served x 80–980, y 100–930; labels on the fan motor, the limit and the board
// blurred) and the cavity with the floor panel out over the hidden bake element (served x 100–1020,
// y 40–990). Facts from brands/ge-wall-oven-repair and ge-oven-repair; prices at the higher of the two
// (owner ruling 2026-12-23).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const geWallOven: CutawayData = {
  slug: 'ge-wall-oven',
  scope: 'gwo',
  imgPrefix: 'ge-wall-oven',
  figLabel: 'FIG. 01 · GE built-in wall oven: the front with the door open, the top with the cover off, and the hidden bake element',
  views: [
    {
      key: 'front', label: 'Front · door open',
      alt: 'A stainless 30-inch built-in wall oven in white cabinetry with the door open flat: the control panel with a blank display on top, a broil element loop across the top of the dark cavity, a thin temperature sensor rod at the upper left, a round slotted convection fan cover on the back wall, two chrome racks, a smooth floor, the black door gasket around the opening, the lock latch slot at the top and the two hinge arms at the bottom corners.',
      baseImage: '/images/guides/ge-wall-oven/cutaway-front',
      baseSize: [1245, 1320],
      viewBox: [100, 60, 830, 880],
      hidden: [
        { id: 'pConv', d: 'M512,500 C420,520 330,560 300,640 C420,700 600,700 720,640 C700,560 600,520 512,500' },
      ],
      flows: [
        { id: 'fConv', cls: 'hot', href: 'pConv' },
      ],
      shapes: [
        '<polygon data-part="console" points="190,85 835,85 835,195 190,195"/>',
        '<polygon data-part="latch" points="488,232 532,232 532,262 488,262"/>',
        '<polygon data-part="broil" points="285,288 740,288 740,334 285,334"/>',
        '<polygon data-part="sensor" points="368,304 394,304 394,422 368,422"/>',
        '<polygon data-part="convfan" points="425,410 602,410 602,588 425,588"/>',
        '<polygon data-part="rack" points="210,594 820,594 820,640 210,640"/>',
        '<polygon data-part="floor" points="222,664 808,664 808,744 222,744"/>',
        '<polygon data-part="gasket" points="172,280 202,280 202,752 172,752"/>',
        '<polygon data-part="gasket" points="824,280 854,280 854,752 824,752"/>',
        '<polygon data-part="hinge" points="152,728 182,728 182,786 152,786"/>',
        '<polygon data-part="hinge" points="846,728 872,728 872,786 846,786"/>',
        '<polygon data-part="door" points="130,790 950,790 950,900 130,900"/>',
      ].join('\n'),
      anchor: {
        console: [512, 140], latch: [510, 247], broil: [600, 311], sensor: [381, 363], convfan: [513, 499],
        rack: [700, 617], floor: [515, 704], gasket: [187, 516], hinge: [167, 757], door: [540, 845],
      },
    },
    {
      key: 'top', label: 'Top · cover off',
      alt: 'A stainless wall oven slid halfway out of its cabinet onto a padded mat, top cover off: a gray insulation blanket over the cavity, a long cylindrical cooling fan blower with its motor at the left end, a small round thermal limit on the duct behind it, the green control board with a row of black relays at the front left, the door lock motor at the front center with its latch rod, and a flexible metal conduit coming in at the back.',
      baseImage: '/images/guides/ge-wall-oven/cutaway-top',
      baseSize: [1350, 1245],
      viewBox: [80, 100, 900, 830],
      hidden: [
        { id: 'pCool', d: 'M230,510 C400,510 600,510 780,510 C820,520 840,560 850,620' },
      ],
      flows: [
        { id: 'fCool', cls: 'vent', href: 'pCool' },
      ],
      shapes: [
        '<polygon data-part="conduit" points="535,118 765,118 872,250 872,342 838,342 828,262 748,152 535,152"/>',
        '<polygon data-part="insulation" points="190,152 795,152 795,345 190,345"/>',
        '<polygon data-part="limit" points="612,382 692,382 692,432 612,432"/>',
        '<polygon data-part="coolfan" points="198,440 792,440 792,578 198,578"/>',
        '<polygon data-part="board" points="138,580 432,580 432,706 138,706"/>',
        '<polygon data-part="lockmotor" points="465,632 600,632 600,656 890,652 890,688 600,690 600,702 465,702"/>',
      ].join('\n'),
      anchor: {
        conduit: [800, 220], insulation: [490, 248], limit: [652, 407], coolfan: [495, 509], board: [285, 643],
        lockmotor: [532, 667],
      },
    },
    {
      key: 'floor', label: 'Floor panel out',
      alt: 'The same kind of wall oven with the door open, the racks out and the removable floor panel lifted out onto the door: a flat bake element in a wide zigzag lies in the bottom of the dark cavity, with the hinge arms on both sides and the tinted inner door glass below.',
      baseImage: '/images/guides/ge-wall-oven/cutaway-floor',
      baseSize: [1380, 1425],
      viewBox: [100, 40, 920, 950],
      hidden: [
        { id: 'pHeat', d: 'M430,580 C430,520 430,440 430,340' },
      ],
      flows: [
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
      ],
      shapes: [
        '<polygon data-part="cavity" points="215,258 745,258 745,488 215,488"/>',
        '<polygon data-part="bake" points="215,500 655,500 655,642 215,642"/>',
        '<polygon data-part="floorpanel" points="480,752 560,642 975,668 982,712 905,822 480,762"/>',
        '<polygon data-part="glass" points="230,770 470,770 470,905 230,905"/>',
      ].join('\n'),
      anchor: {
        cavity: [480, 373], bake: [430, 571], floorpanel: [730, 735], glass: [350, 838],
      },
    },
  ],
  controls: { start: 'Bake', steam: 'Won\'t heat', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'Heat' },
    { cls: 'v', text: 'Cooling air' },
  ],
  idle: 'Tap any part on any of the three pictures, or press Bake and follow the heat from the hidden element to the fan, and the cooling air over the controls.',
  lead: 'Two walk-throughs: how a GE wall oven bakes and keeps its own controls cool, and the order our techs check one that won\'t heat.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years of baking and self-clean cycles.',
  },
  scale: {
    part: 'gasket',
    on: 'Years-later mode: tap the door gasket, the broil element, the convection fan or the hidden bake element to see good next to years of use.',
    off: 'Back to a well-kept oven.',
  },
  negParts: ['gasket', 'broil', 'convfan', 'bake'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    gasket: 'Flattened and torn. Heat escapes; preheat takes forever.',
    broil: 'Split open with a burned blister. No broil, slow preheat.',
    convfan: 'Caked with baked-on grease. Uneven baking, a rattle.',
    bake: 'Burned through under the floor. The oven stays cold.',
  },
  parts: {
    console: {
      c: 'Controls · technician',
      n: 'Control panel',
      b: 'The touch pad and display. Behind it, the board.',
      w: 'F0, F1 or F7 point at the touch pad or its board.',
    },
    latch: {
      c: 'Door · technician',
      n: 'Lock latch',
      b: 'The hook the lock motor drives into the door during self-clean.',
      w: 'Stays locked or won\'t lock: see the lock motor.',
    },
    broil: {
      c: 'Heat · technician',
      n: 'Broil element',
      b: 'The top element. It also helps preheat.',
      w: 'A split or blister: no broil, slow preheat. $265 to $385.',
    },
    sensor: {
      c: 'Heat · technician',
      n: 'Temperature sensor',
      b: 'Tells the board how hot the oven is.',
      w: 'F3 or temperatures that drift: $200 to $340.',
    },
    convfan: {
      c: 'Heat · technician',
      n: 'Convection fan',
      b: 'Moves hot air around the cavity on convection settings.',
      w: 'Rattles or stops: fan motor $300 to $480.',
    },
    rack: {
      c: 'Cavity · you can check',
      n: 'Racks',
      b: 'Chrome racks on side ladders.',
      w: 'Take them out before self-clean unless the manual says not to.',
    },
    floor: {
      c: 'Cavity · you can check',
      n: 'Oven floor',
      b: 'The bake element sits under it, out of sight.',
      w: 'Never line it with foil: it traps the heat and burns the element.',
    },
    gasket: {
      c: 'Door · you can check',
      n: 'Door gasket',
      b: 'Seals the door so heat stays in.',
      w: 'Torn or flat: $195 to $340.',
    },
    hinge: {
      c: 'Door · technician',
      n: 'Door hinges',
      b: 'Spring hinges hold the heavy door level.',
      w: 'A door that sags or won\'t close: a pair $295 to $435.',
    },
    door: {
      c: 'Door',
      n: 'Oven door',
      b: 'Layers of glass with air between them.',
      w: 'Hot to the touch on the outside: check the gasket and hinges.',
    },
    conduit: {
      c: 'Power · technician only',
      n: 'Power conduit',
      b: 'A wall oven is hard-wired to its own 240-volt circuit.',
      w: 'Never pull the oven out yourself: it is heavy and wired in.',
    },
    insulation: {
      c: 'Cavity',
      n: 'Insulation blanket',
      b: 'Keeps the heat in the cavity and off the cabinet.',
      w: 'Shifted insulation scorches the cabinet. We reseat it.',
    },
    limit: {
      c: 'Safety · technician',
      n: 'Thermal limit',
      b: 'Cuts the heat if the top of the oven runs too hot.',
      w: 'Trips from a dead cooling fan. $180 to $320.',
    },
    coolfan: {
      c: 'Cooling · technician',
      n: 'Cooling fan',
      b: 'Blows air over the controls and out the front vent.',
      w: 'Running after the oven is off is normal. A loud or dead fan we price after testing.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Control board',
      b: 'Relays switch the elements on and off.',
      w: 'F2, a runaway oven, often a stuck relay. Board $440 to $720.',
    },
    lockmotor: {
      c: 'Door · technician',
      n: 'Door lock motor',
      b: 'Locks the door for self-clean.',
      w: 'F9 or a door stuck locked: $440 to $640.',
    },
    cavity: {
      c: 'Cavity',
      n: 'Oven cavity',
      b: 'Enamel walls built to take self-clean heat.',
      w: 'Wipe spills before self-clean; heavy grease smokes.',
    },
    bake: {
      c: 'Heat · technician',
      n: 'Hidden bake element',
      b: 'Heats from under the floor, out of sight.',
      w: 'The usual no-heat part: $245 to $380.',
    },
    floorpanel: {
      c: 'Cavity',
      n: 'Floor panel',
      b: 'On some models it lifts out; on others it is welded in.',
      w: 'Welded in: the element comes out from the back.',
    },
    glass: {
      c: 'Door · technician',
      n: 'Inner door glass',
      b: 'Tinted glass that takes the cavity heat.',
      w: 'Cracked or shattered: $320 to $540.',
    },
  },
  brew: [
    {
      t: `You set Bake on the ${t('console', 'control panel')} and the ${t('board', 'board')} closes a relay.`,
      cool: ['console', 'board'], view: 'top',
      s: 'The display shows preheat.',
    },
    {
      t: `The ${t('bake', 'hidden bake element')} heats from under the floor, with help from the ${t('broil', 'broil element')}.`,
      sc: 'A burned-through element never gets there.',
      glow: ['bake', 'broil'], flows: ['fHeat'], view: 'floor',
      s: 'Preheat takes 15 to 20 minutes, 7 to 10 with fast preheat.',
    },
    {
      t: `The ${t('convfan', 'convection fan')} spreads the heat; the ${t('gasket', 'gasket')} keeps it in.`,
      sc: 'A greasy fan and a torn gasket: uneven and slow.',
      glow: ['convfan'], cool: ['gasket', 'rack'], flows: ['fConv'], view: 'front',
      s: 'Even heat on every rack.',
    },
    {
      t: `The ${t('sensor', 'sensor')} reports to the board, which cycles the elements.`,
      cool: ['sensor'], view: 'front',
      s: 'It holds the set temperature.',
    },
    {
      t: `The ${t('coolfan', 'cooling fan')} keeps the controls cool; the ${t('limit', 'limit')} stands guard.`,
      cool: ['coolfan', 'limit', 'insulation'], flows: ['fCool'], view: 'top',
      s: 'It may run after you turn the oven off.',
    },
  ],
  steam: [
    {
      t: `First the ${t('bake', 'bake element')}.`,
      glow: ['bake'], view: 'floor',
      s: '$245 to $380.',
    },
    {
      t: `Then the ${t('broil', 'broil element')}.`,
      glow: ['broil'], view: 'front',
      s: '$265 to $385.',
    },
    {
      t: `Then the ${t('sensor', 'sensor')}.`,
      glow: ['sensor'], view: 'front',
      s: '$200 to $340.',
    },
    {
      t: `Last the ${t('board', 'control board')}.`,
      glow: ['board'], view: 'top',
      s: '$440 to $720.',
    },
  ],
  done: {
    brew: 'Board, elements, fan, sensor, cooling air. Tap any part, or see the order we check a GE wall oven that won\'t heat.',
    brewsc: 'That is a GE wall oven after years of baking and self-clean. Turn the mode off to compare.',
    steam: 'Elements first, then the sensor, then the board. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your GE wall oven is doing. Red is what we check first, blue is next.',
    items: {
      noheat: {
        t: 'Won\'t heat',
        s: ['bake', 'broil', 'board'],
        u: 'An element, then a relay on the board.',
        c: 'Check the breaker; try broil to see if it glows.',
      },
      slow: {
        t: 'Takes forever to preheat',
        s: ['broil', 'gasket'],
        u: 'A dead broil element or a leaky gasket.',
        c: 'Look for a gap in the gasket.',
      },
      temp: {
        t: 'Runs hot or cold',
        s: ['sensor', 'gasket'],
        u: 'A drifted sensor.',
        c: 'Use an oven thermometer on the middle rack.',
      },
      uneven: {
        t: 'Bakes unevenly',
        s: ['convfan', 'bake'],
        u: 'The convection fan or a weak element.',
        c: 'Bake on one rack in the middle.',
      },
      fcode: {
        t: 'F-code on the display',
        s: ['board', 'sensor', 'lockmotor'],
        u: 'F2 runaway, F3 sensor, F9 door lock.',
        c: 'Write the code down; cut power at the breaker for a minute.',
      },
      locked: {
        t: 'Door stuck locked',
        s: ['lockmotor', 'latch'],
        u: 'The lock motor or its switch.',
        c: 'Let it cool completely first. Don\'t force it.',
      },
      fan: {
        t: 'Fan runs after it\'s off',
        s: ['coolfan'],
        u: 'Normal until the oven cools.',
        c: 'If it never stops or grinds, call us.',
      },
      door: {
        t: 'Door won\'t close right',
        s: ['hinge', 'gasket'],
        u: 'Worn hinges.',
        c: 'Look for a gap at the top of the door.',
      },
    },
  },
};
