// Asko 24-inch built-in dishwasher. Two generated pictures: the front with the door down (1024 grid, served
// x 110–910, y 90–990) and the base with the kick plate off (1200 grid, served x 60–1150, y 250–720). Prices from
// brands/asko-dishwasher-repair; filter cleaning is part of the visit. $89 diagnostic.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const askoDishwasher: CutawayData = {
  slug: 'asko-dishwasher',
  scope: 'akw',
  imgPrefix: 'asko-dishwasher',
  figLabel: 'FIG. 01 · Asko 24-inch dishwasher with the door down, and the base with the kick plate off',
  views: [
    {
      key: 'front', label: 'Door down',
      alt: 'A stainless built-in dishwasher in sage green cabinets, door folded down: a slim cutlery tray at the top, the upper rack with red folding tines and glasses, a steel spray arm under it, the central supply tube on the back wall, the lower rack with grey plates, the lower spray arm over a round filter in the tub floor, the door gasket, two dispensers on the inner door, the latch and a row of buttons on the door edge.',
      baseImage: '/images/guides/asko-dishwasher/cutaway-front',
      baseSize: [1200, 1350],
      viewBox: [110, 90, 800, 900],
      hidden: [
        { id: 'pUp', d: 'M511,630 C511,550 511,450 511,370' },
        { id: 'pDown', d: 'M511,370 C511,440 511,540 511,640' },
      ],
      flows: [
        { id: 'fUp', cls: 'cold', href: 'pUp' },
        { id: 'fDown', cls: 'hot', href: 'pDown' },
      ],
      shapes: [
        '<polygon data-part="door" points="242,672 788,672 900,900 122,900"/>',
        '<polygon data-part="lowrack" points="284,445 742,445 742,610 284,610"/>',
        '<polygon data-part="uprack" points="282,215 740,215 740,366 282,366"/>',
        '<polygon data-part="third" points="300,150 722,150 722,204 300,204"/>',
        '<polygon data-part="tube" points="494,204 528,204 528,600 494,600"/>',
        '<polygon data-part="uparm" points="380,356 595,356 595,394 380,394"/>',
        '<polygon data-part="filter" points="402,612 622,612 622,668 402,668"/>',
        '<polygon data-part="lowarm" points="380,622 500,608 500,626 384,640"/>',
        '<polygon data-part="gasket" points="256,150 274,150 274,662 256,662"/>',
        '<polygon data-part="gasket" points="750,150 768,150 768,662 750,662"/>',
        '<polygon data-part="dispenser" points="446,800 578,800 578,852 446,852"/>',
        '<polygon data-part="dispenser" points="266,754 434,754 434,800 266,800"/>',
        '<polygon data-part="latch" points="472,870 552,870 552,898 472,898"/>',
        '<polygon data-part="panel" points="122,902 900,902 900,970 122,970"/>',
      ].join('\n'),
      anchor: {
        door: [350, 840], lowrack: [450, 530], uprack: [380, 300], third: [512, 184], uparm: [440, 378], tube: [511, 430],
        lowarm: [430, 625], filter: [570, 640], gasket: [265, 420], dispenser: [512, 826], latch: [512, 884], panel: [700, 930],
      },
    },
    {
      key: 'base', label: 'Kick plate off',
      alt: 'The base of a stainless dishwasher with the kick plate off: a white water inlet valve with a braided line on the left, a silver cylindrical wash pump in the middle, a round white float in the stainless base tray, a wiring loom, and a round white drain pump with a grey corrugated drain hose looping up on the right.',
      baseImage: '/images/guides/asko-dishwasher/cutaway-base',
      baseSize: [1635, 705],
      viewBox: [60, 250, 1090, 470],
      hidden: [
        { id: 'pFill', d: 'M270,445 C360,430 440,460 520,480' },
        { id: 'pDrain', d: 'M845,500 C900,570 1010,600 1045,520 C1060,450 1055,380 1053,300' },
      ],
      flows: [
        { id: 'fFill', cls: 'cold', href: 'pFill' },
        { id: 'fDrain', cls: 'cold', href: 'pDrain' },
      ],
      shapes: [
        '<polygon data-part="pan" points="172,600 1048,600 1048,688 172,688"/>',
        '<polygon data-part="drainhose" points="790,294 1084,294 1084,586 930,586 930,470 1000,440 930,350 790,316"/>',
        '<polygon data-part="drainpump" points="766,410 920,410 920,602 766,602"/>',
        '<polygon data-part="pump" points="490,294 720,294 720,548 490,548"/>',
        '<polygon data-part="valve" points="142,392 324,392 324,590 142,590"/>',
        '<polygon data-part="junction" points="540,550 874,550 874,640 540,640"/>',
        '<polygon data-part="float" points="336,566 460,566 460,634 336,634"/>',
      ].join('\n'),
      anchor: {
        pan: [300, 668], pump: [606, 430], drainpump: [842, 500], valve: [222, 440], drainhose: [1052, 440],
        float: [398, 600], junction: [700, 598],
      },
    },
  ],
  controls: { start: 'Run a cycle', steam: 'Dirty dishes', scale: 'Six months in', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Water' },
    { cls: 'h', text: 'Heated wash water' },
  ],
  idle: 'Tap any part on either picture, or run a cycle to follow the water from the valve to the drain.',
  lead: 'Two walk-throughs: how an Asko dishwasher washes, and the order our techs check one that leaves dishes dirty.',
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
      w: 'Out of line, it won\'t latch: adjustment $120 to $180.',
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
      w: 'Rail and roller service: $160 to $280.',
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
      w: 'Cracked arm: $180 to $300.',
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
      w: 'Clear the jets; arm $180 to $300.',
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
      w: 'Cracked or flat: $280 to $460.',
    },
    dispenser: {
      c: 'Door · you can check',
      n: 'Detergent dispenser',
      b: 'Pops open mid-wash.',
      w: 'Pod still there: clogged or a worn catch.',
    },
    latch: {
      c: 'Door · technician',
      n: 'Door latch',
      b: 'Tells the control the door is shut.',
      w: 'Won\'t start: latch and interlock $220 to $360.',
    },
    panel: {
      c: 'Controls · technician',
      n: 'Control panel',
      b: 'Buttons on the top edge of the door.',
      w: 'Interface panel $360 to $540; main board $440 to $680.',
    },
    pan: {
      c: 'Base · you can check',
      n: 'Base pan',
      b: 'Steel tray that catches any leak under the tub.',
      w: 'Water here means a leak somewhere.',
    },
    pump: {
      c: 'Wash · technician',
      n: 'Wash pump and heater',
      b: 'Pushes and heats the wash water.',
      w: 'Heating element $280 to $440; circulation pump $440 to $620.',
    },
    drainpump: {
      c: 'Drain · technician',
      n: 'Drain pump',
      b: 'Empties the tub.',
      w: 'Hums, no drain: $220 to $360.',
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
      n: 'Wiring harness',
      b: 'Connects the pumps, valve and float to the control.',
      w: 'Chafed or loose wire: intermittent faults.',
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
    label: 'FIG. 02 · Pick what your Asko dishwasher is doing. Red is what we check first, blue is next.',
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
