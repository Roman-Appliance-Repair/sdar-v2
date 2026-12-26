// Electrolux 24-inch built-in dishwasher. Two generated pictures: the front with the door down (1024 grid, served
// x 140–885, y 100–990) and the base with the kick plate off (1200 grid, served x 100–1120, y 90–670). Prices from
// brands/electrolux-dishwasher-repair; spray arm and rack wheels from the premium dishwasher guides (the brand page
// gives none). $89 diagnostic.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const electroluxDishwasher: CutawayData = {
  slug: 'electrolux-dishwasher',
  scope: 'exw',
  imgPrefix: 'electrolux-dishwasher',
  figLabel: 'FIG. 01 · Electrolux 24-inch dishwasher with the door down, and the base with the kick plate off',
  views: [
    {
      key: 'front', label: 'Door down',
      alt: 'A stainless built-in dishwasher in light oak cabinets, door folded down: a blue-grey cutlery tray at the top, the upper rack with glasses and its spray arm underneath, the central supply tube on the back wall, the lower rack with white plates, the lower spray arm and a round filter in the tub floor, the door gasket, the detergent dispenser on the inner door and the latch.',
      baseImage: '/images/guides/electrolux-dishwasher/cutaway-front',
      baseSize: [1118, 1335],
      viewBox: [140, 100, 745, 890],
      hidden: [
        { id: 'pUp', d: 'M513,660 C513,580 513,490 513,410' },
        { id: 'pDown', d: 'M513,410 C513,470 513,560 513,670' },
      ],
      flows: [
        { id: 'fUp', cls: 'cold', href: 'pUp' },
        { id: 'fDown', cls: 'hot', href: 'pDown' },
      ],
      shapes: [
        '<polygon data-part="door" points="245,708 780,708 876,928 148,928"/>',
        '<polygon data-part="lowrack" points="290,480 740,480 740,664 290,664"/>',
        '<polygon data-part="uprack" points="295,262 735,262 735,410 295,410"/>',
        '<polygon data-part="third" points="300,204 728,204 728,260 300,260"/>',
        '<polygon data-part="tube" points="495,260 531,260 531,620 495,620"/>',
        '<polygon data-part="uparm" points="378,384 602,384 602,434 378,434"/>',
        '<polygon data-part="filter" points="410,666 616,666 616,710 410,710"/>',
        '<polygon data-part="lowarm" points="522,640 660,664 660,686 522,668"/>',
        '<polygon data-part="gasket" points="262,190 282,190 282,700 262,700"/>',
        '<polygon data-part="gasket" points="744,190 764,190 764,700 744,700"/>',
        '<polygon data-part="dispenser" points="440,820 592,820 592,870 440,870"/>',
        '<polygon data-part="latch" points="492,170 532,170 532,190 492,190"/>',
        '<polygon data-part="latch" points="474,884 550,884 550,910 474,910"/>',
        '<polygon data-part="panel" points="148,928 876,928 876,972 148,972"/>',
      ].join('\n'),
      anchor: {
        door: [330, 800], lowrack: [390, 575], uprack: [370, 340], third: [512, 232], uparm: [430, 420], tube: [513, 470],
        lowarm: [600, 666], filter: [460, 690], gasket: [272, 440], dispenser: [516, 845], latch: [512, 897], panel: [512, 950],
      },
    },
    {
      key: 'base', label: 'Kick plate off',
      alt: 'The base of a built-in dishwasher with the kick plate off: a brass water inlet valve with blue fittings and braided lines on the left, a metal junction box with wiring, a round black wash pump in the middle, a white float switch, and a grey drain pump inside a coil of corrugated drain hose on the right, all in a white base pan.',
      baseImage: '/images/guides/electrolux-dishwasher/cutaway-base',
      baseSize: [1530, 870],
      viewBox: [100, 90, 1020, 580],
      hidden: [
        { id: 'pFill', d: 'M240,320 C330,290 430,330 500,320' },
        { id: 'pDrain', d: 'M842,410 C900,560 1090,480 1090,340 C1080,190 920,160 830,220' },
      ],
      flows: [
        { id: 'fFill', cls: 'cold', href: 'pFill' },
        { id: 'fDrain', cls: 'cold', href: 'pDrain' },
      ],
      shapes: [
        '<polygon data-part="pan" points="130,540 1118,540 1118,636 130,636"/>',
        '<polygon data-part="drainhose" points="735,160 1115,160 1115,575 735,575"/>',
        '<polygon data-part="drainpump" points="776,325 906,325 906,492 776,492"/>',
        '<polygon data-part="pump" points="512,178 752,178 752,430 512,430"/>',
        '<polygon data-part="valve" points="156,250 320,250 320,394 156,394"/>',
        '<polygon data-part="junction" points="345,438 562,438 562,538 345,538"/>',
        '<polygon data-part="float" points="622,478 744,478 744,576 622,576"/>',
      ].join('\n'),
      anchor: {
        pan: [420, 600], pump: [630, 318], drainpump: [842, 408], valve: [226, 318], drainhose: [1010, 240],
        float: [683, 520], junction: [452, 502],
      },
    },
  ],
  controls: { start: 'Run a cycle', steam: 'Dirty dishes', scale: 'Six months in', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Water' },
    { cls: 'h', text: 'Heated wash water' },
  ],
  idle: 'Tap any part on either picture, or run a cycle to follow the water from the valve to the drain.',
  lead: 'Two walk-throughs: how an Electrolux dishwasher washes, and the order our techs check one that leaves dishes dirty.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the six-months mode to see the filter and the lower spray arm after months without cleaning.',
  },
  scale: {
    part: 'filter',
    on: 'Six-months mode: tap the filter or the lower spray arm to see clean next to neglected.',
    off: 'Back to a clean machine.',
  },
  negParts: ['filter', 'lowarm'],
  negLbl: { a: 'Clean', b: 'Six months in' },
  negCap: {
    filter: 'Grease and food packed in the mesh. Water drains slowly and sprays dirty.',
    lowarm: 'Scale and seeds in the jets. The bottom rack stops getting clean.',
  },
  parts: {
    door: {
      c: 'Door · you can check',
      n: 'Door',
      b: 'Stainless door on balanced springs.',
      w: 'Drops hard: door springs or cables.',
    },
    lowrack: {
      c: 'Racks · you can check',
      n: 'Lower rack',
      b: 'Plates and pans.',
      w: 'Tall pans block the lower arm.',
    },
    uprack: {
      c: 'Racks · you can check',
      n: 'Upper rack',
      b: 'Glasses and bowls.',
      w: 'Wheel set: $85 to $125.',
    },
    third: {
      c: 'Racks · you can check',
      n: 'Cutlery tray',
      b: 'Flat tray at the top.',
      w: 'Keep utensils from hanging through.',
    },
    uparm: {
      c: 'Wash · you can check',
      n: 'Upper spray arm',
      b: 'Washes the upper rack.',
      w: 'Cracked arm: $125 to $195.',
    },
    tube: {
      c: 'Wash · you can check',
      n: 'Supply tube',
      b: 'Carries water up to the top arm.',
      w: 'A worn seal: a poor top-rack wash.',
    },
    lowarm: {
      c: 'Wash · you can check',
      n: 'Lower spray arm',
      b: 'Washes the lower rack.',
      w: 'Clear the jets; arm $125 to $195.',
    },
    filter: {
      c: 'Filter · you can check',
      n: 'Filter',
      b: 'Catches food so water can recirculate.',
      w: 'Clean it monthly. The first thing we check on dirty dishes.',
    },
    gasket: {
      c: 'Door · you can check',
      n: 'Door gasket',
      b: 'Seals the tub.',
      w: 'Cracked or flat: $260 to $440.',
    },
    dispenser: {
      c: 'Door · you can check',
      n: 'Detergent dispenser',
      b: 'Pops open mid-wash.',
      w: 'Pod still there: clogged or worn, $140 to $220.',
    },
    latch: {
      c: 'Door · technician',
      n: 'Door latch',
      b: 'Tells the control the door is shut.',
      w: 'Won\'t start: latch and switch $220 to $340.',
    },
    panel: {
      c: 'Controls · technician',
      n: 'Control panel',
      b: 'Hidden on the top edge of the door.',
      w: 'Touch panel $280 to $440; control board $440 to $620.',
    },
    pan: {
      c: 'Base · you can check',
      n: 'Base pan',
      b: 'Catches any leak under the tub.',
      w: 'Water here means a leak somewhere.',
    },
    pump: {
      c: 'Wash · technician',
      n: 'Wash pump and heater',
      b: 'Pushes and heats the wash water.',
      w: 'Heating element $280 to $440; wash pump $440 to $620.',
    },
    drainpump: {
      c: 'Drain · technician',
      n: 'Drain pump',
      b: 'Empties the tub.',
      w: 'Hums, no drain: $240 to $380.',
    },
    valve: {
      c: 'Water · technician',
      n: 'Water inlet valve',
      b: 'Lets hot water in.',
      w: 'No fill or a slow leak: $240 to $380.',
    },
    drainhose: {
      c: 'Drain · you can check',
      n: 'Drain hose',
      b: 'Runs to the disposal or air gap.',
      w: 'Kinked or a new disposal plug: no drain.',
    },
    float: {
      c: 'Safety · technician',
      n: 'Float switch',
      b: 'Stops the fill if water rises too high.',
      w: 'Lifted by a leak: find the leak first.',
    },
    junction: {
      c: 'Power · technician',
      n: 'Junction box',
      b: 'Where house power meets the dishwasher wiring.',
      w: 'Dead machine: check the breaker, then leave this to us.',
    },
  },
  brew: [
    {
      t: `The ${t('latch', 'latch')} closes and the ${t('valve', 'inlet valve')} lets hot water in.`,
      glow: ['latch', 'valve'], flows: ['fFill'], view: 'base',
      s: 'The float stands guard against an overfill.',
    },
    {
      t: `The ${t('pump', 'wash pump')} heats the water and sends it up the ${t('tube', 'supply tube')} to the ${t('uparm', 'upper arm')} and ${t('lowarm', 'lower arm')}.`,
      glow: ['tube', 'uparm', 'lowarm'], flows: ['fUp'], view: 'front',
      s: 'The detergent drops in early in the wash.',
    },
    {
      t: `Water falls back through the ${t('filter', 'filter')} and goes round again.`,
      sc: 'A packed filter: dirty water sprays back on the dishes.',
      glow: ['filter'], flows: ['fDown'], view: 'front',
      s: 'Food stays in the filter.',
    },
    {
      t: `The ${t('drainpump', 'drain pump')} empties the tub through the ${t('drainhose', 'drain hose')}.`,
      glow: ['drainpump', 'drainhose'], flows: ['fDrain'], view: 'base',
      s: 'Then fresh water rinses, and the dishes dry.',
    },
  ],
  steam: [
    {
      t: `Start with the ${t('filter', 'filter')}: twist it out and rinse it.`,
      glow: ['filter'], view: 'front',
      s: 'The most common cause, and free.',
    },
    {
      t: `Then the arms: spin the ${t('lowarm', 'lower')} and ${t('uparm', 'upper')} arms by hand.`,
      glow: ['lowarm', 'uparm'], view: 'front',
      s: 'Plugged jets: clear them with a toothpick.',
    },
    {
      t: `Still dirty and cool: the ${t('pump', 'heater or wash pump')}.`,
      glow: ['pump'], view: 'base',
      s: 'Cold water doesn\'t dissolve detergent.',
    },
    {
      t: `Water left in the bottom: the ${t('drainhose', 'drain hose')} and ${t('drainpump', 'drain pump')}.`,
      glow: ['drainhose', 'drainpump'], view: 'base',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Fill, wash, filter, drain. Tap any part, or see how we check dirty dishes.',
    brewsc: 'That is a machine six months without cleaning. Turn the mode off to compare.',
    steam: 'Filter, arms, heater, drain. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Electrolux dishwasher is doing. Red is what we check first, blue is next.',
    items: {
      dirty: {
        t: 'Dishes come out dirty',
        s: ['filter', 'lowarm', 'uparm'],
        u: 'A packed filter or plugged spray arms.',
        c: 'Rinse the filter and spin both arms.',
      },
      water: {
        t: 'Water left in the bottom',
        s: ['drainhose', 'drainpump', 'filter'],
        u: 'A blocked filter, a kinked hose or the drain pump.',
        c: 'Check the disposal and air gap.',
      },
      wet: {
        t: 'Dishes cold and wet',
        s: ['pump'],
        u: 'The heater, or the wash pump.',
        c: 'Run the kitchen tap hot before starting.',
      },
      nostart: {
        t: 'Won\'t start',
        s: ['latch', 'panel', 'junction'],
        u: 'The door latch or the controls.',
        c: 'Close the door firmly; check the breaker.',
      },
      leak: {
        t: 'Leaks on the floor',
        s: ['gasket', 'valve', 'float'],
        u: 'The door gasket or the inlet valve.',
        c: 'Look for water at the bottom corners.',
      },
      nofill: {
        t: 'Doesn\'t fill',
        s: ['valve'],
        u: 'The inlet valve or the supply.',
        c: 'Check the shutoff under the sink.',
      },
    },
  },
};
