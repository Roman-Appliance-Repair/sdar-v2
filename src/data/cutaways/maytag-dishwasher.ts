// Maytag dishwasher (Whirlpool Corporation platform): the parts that make it a Maytag, the chopper
// (hard-food disposer) under the filters, the bottle-wash jets and the control console in the door.
// Three generated pictures with no brand marks: the front with the racks out (served x 60–900, y 50–950),
// the tub floor with the filters out (x 20–1000, y 40–820) and the top of the door with the inner panel off
// (x 40–1160, y 70–896). Facts from brands/maytag-dishwasher-repair and dishwasher-repair/maytag-not-draining;
// shared-platform prices at the higher of our two pages (owner ruling 2026-12-23).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const maytagDishwasher: CutawayData = {
  slug: 'maytag-dishwasher',
  scope: 'mtd',
  imgPrefix: 'maytag-dishwasher',
  figLabel: 'FIG. 01 · Maytag dishwasher: the tub with the racks out, the chopper under the filters, and the console in the door',
  views: [
    {
      key: 'front', label: 'Front · racks out',
      alt: 'A stainless built-in dishwasher with the door open flat: the upper rack with the upper spray arm under it, the lower rack pulled out with a row of blue bottle-wash jets at its left corner, the lower spray arm on the tub floor, the gasket around the tub opening, and the detergent dispenser and rinse-aid cap on the inside of the door.',
      baseImage: '/images/guides/maytag-dishwasher/cutaway-front',
      baseSize: [1260, 1350],
      viewBox: [60, 50, 840, 900],
      hidden: [
        { id: 'pSpray', d: 'M590,600 C585,520 560,430 540,350' },
      ],
      flows: [
        { id: 'fSpray', cls: 'cold', href: 'pSpray' },
      ],
      shapes: [
        '<polygon data-part="cabinet" points="295,60 890,60 890,800 295,800"/>',
        '<polygon data-part="door" points="70,825 160,740 790,700 800,760 780,920 650,940 70,860"/>',
        '<path data-part="gasket" fill-rule="evenodd" d="M295,72 L822,72 L822,640 L295,640 Z M320,98 L798,98 L798,618 L320,618 Z"/>',
        '<polygon data-part="upperrack" points="310,180 800,180 800,322 310,322"/>',
        '<polygon data-part="lowerrack" points="405,470 800,470 800,720 250,720 250,580 405,580"/>',
        '<polygon data-part="upperarm" points="400,325 670,325 670,368 400,368"/>',
        '<polygon data-part="lowarm" points="470,555 720,555 720,622 470,622"/>',
        '<polygon data-part="jets" points="278,468 405,468 405,578 278,578"/>',
        '<polygon data-part="dispenser" points="205,712 365,712 365,778 205,778"/>',
        '<polygon data-part="rinseaid" points="366,735 434,735 434,778 366,778"/>',
      ].join('\n'),
      anchor: {
        cabinet: [860, 420], door: [560, 860], gasket: [810, 400], upperrack: [740, 230], lowerrack: [700, 680], upperarm: [535, 346], lowarm: [600, 590], jets: [340, 520], dispenser: [285, 745], rinseaid: [400, 757],
      },
    },
    {
      key: 'sump', label: 'Tub floor · filters out',
      alt: 'Looking down into the floor of a stainless dishwasher tub with the filters lifted out: the round sump in the middle with a perforated stainless chopper plate and a small four-blade chopper on its shaft, a gray cylindrical filter and a flat round mesh filter lying beside it, and a white float dome in the back corner.',
      baseImage: '/images/guides/maytag-dishwasher/cutaway-sump',
      baseSize: [1470, 1170],
      viewBox: [20, 40, 980, 780],
      hidden: [
        { id: 'pDrain', d: 'M500,515 C520,560 540,610 520,660' },
      ],
      flows: [
        { id: 'fDrain', cls: 'vent', href: 'pDrain' },
      ],
      shapes: [
        '<polygon data-part="tub" points="30,50 1000,50 1000,815 30,815"/>',
        '<polygon data-part="sump" points="295,315 720,315 720,680 295,680"/>',
        '<polygon data-part="chopper" points="430,440 585,440 585,585 430,585"/>',
        '<polygon data-part="filter" points="720,315 945,315 945,560 720,560"/>',
        '<polygon data-part="meshfilter" points="555,562 835,562 835,808 555,808"/>',
        '<polygon data-part="float" points="735,120 910,120 910,282 735,282"/>',
      ].join('\n'),
      anchor: {
        tub: [150, 200], sump: [340, 600], chopper: [508, 512], filter: [832, 438], meshfilter: [695, 685], float: [822, 200],
      },
    },
    {
      key: 'door', label: 'Door · console open',
      alt: 'The top of a dishwasher door with the inner panel removed: a green control board in a clear plastic housing at the left, a flat ribbon cable to the keypad, a black door latch with a small switch in the middle of the top edge, a wiring harness running down the door, and gray insulation inside the door.',
      baseImage: '/images/guides/maytag-dishwasher/cutaway-door',
      baseSize: [1680, 1239],
      viewBox: [40, 70, 1120, 826],
      hidden: [
        { id: 'pPower', d: 'M760,880 C760,700 770,520 700,380 C600,360 450,400 330,430' },
      ],
      flows: [
        { id: 'fPower', cls: 'hot', href: 'pPower' },
      ],
      shapes: [
        '<polygon data-part="innerdoor" points="45,85 1110,85 1110,890 45,890"/>',
        '<polygon data-part="insulation" points="300,330 1040,320 1040,690 300,690"/>',
        '<polygon data-part="harness" points="700,380 835,380 805,890 700,890"/>',
        '<polygon data-part="keypad" points="490,262 945,198 962,250 505,412"/>',
        '<polygon data-part="board" points="128,305 500,305 500,572 128,572"/>',
        '<polygon data-part="latch" points="560,212 722,212 722,402 560,402"/>',
        '<polygon data-part="doorswitch" points="752,222 820,222 820,285 752,285"/>',
      ].join('\n'),
      anchor: {
        innerdoor: [1000, 780], insulation: [450, 560], harness: [760, 700], keypad: [850, 245], board: [310, 440], latch: [640, 310], doorswitch: [786, 254],
      },
    },
  ],
  controls: { start: 'Run a cycle', steam: 'Won\'t drain', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Wash water' },
    { cls: 'h', text: 'Power' },
    { cls: 'v', text: 'Drain' },
  ],
  idle: 'Tap any part on any of the three pictures, or run a cycle and follow it from the latch to the spray arms and down through the chopper to the drain.',
  lead: 'Two walk-throughs: what a Maytag does in one cycle, and the order our techs check one that won\'t drain.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years without care.',
  },
  scale: {
    part: 'filter',
    on: 'Years-later mode: tap the filter, the chopper, the lower spray arm or the gasket to see good next to years without care.',
    off: 'Back to a well-kept dishwasher.',
  },
  negParts: ['filter', 'chopper', 'lowarm', 'gasket'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    filter: 'Packed with grease and food. Water drains slowly and dishes come out gritty.',
    chopper: 'Jammed with glass, a pit and a label. The pump hums and the water stays.',
    lowarm: 'Nozzles plugged with scale and seeds. The bottom rack stays dirty.',
    gasket: 'Hard, split and mildewed. Water seeps out at the door.',
  },
  parts: {
    cabinet: {
      c: 'Cabinet',
      n: 'Tub and cabinet',
      b: 'Stainless tub inside the frame.',
      w: 'The tub is among the parts Maytag covers for 10 years.',
    },
    door: {
      c: 'Door · you can check',
      n: 'Door',
      b: 'Holds the dispensers, latch and controls.',
      w: 'Drops open hard: door springs or cables.',
    },
    gasket: {
      c: 'Door · you can check',
      n: 'Tub gasket',
      b: 'Seals the door against the tub.',
      w: 'Water at the door bottom: $220 to $380.',
    },
    upperrack: {
      c: 'Racks · you can check',
      n: 'Upper rack',
      b: 'Rides on rollers; the upper arm sits under it.',
      w: 'Racks are covered by the 10-year parts warranty.',
    },
    lowerrack: {
      c: 'Racks · you can check',
      n: 'Lower rack',
      b: 'Rolls out onto the door.',
      w: 'Tall pans here block the upper arm.',
    },
    upperarm: {
      c: 'Wash · you can check',
      n: 'Upper spray arm',
      b: 'Washes the upper rack from below.',
      w: 'Should spin freely by hand. Replacement $140 to $240.',
    },
    lowarm: {
      c: 'Wash · you can check',
      n: 'Lower spray arm',
      b: 'Main wash for the lower rack.',
      w: 'Plugged nozzles: rinse them. Replacement $140 to $240.',
    },
    jets: {
      c: 'Wash · technician',
      n: 'Bottle-wash jets',
      b: 'High-pressure jets for tall items (PowerBlast).',
      w: 'Clogged jets: service $140 to $240.',
    },
    dispenser: {
      c: 'Dispenser · you can check',
      n: 'Detergent dispenser',
      b: 'Opens during the main wash.',
      w: 'Detergent left in the cup: check the latch spring.',
    },
    rinseaid: {
      c: 'Dispenser · you can check',
      n: 'Rinse-aid cap',
      b: 'Refills the rinse aid for drying.',
      w: 'Wet dishes: fill it before blaming the heater.',
    },
    tub: {
      c: 'Wash',
      n: 'Tub floor',
      b: 'Water collects here and runs to the sump.',
      w: 'Standing water after a cycle: a drain fault, F9E1 on current models.',
    },
    sump: {
      c: 'Wash · technician',
      n: 'Sump and chopper plate',
      b: 'Water drops through the plate to the pumps.',
      w: 'A clogged plate starves the wash pump.',
    },
    chopper: {
      c: 'Drain · technician',
      n: 'Chopper blade',
      b: 'Grinds food so it can go down the drain.',
      w: 'Jam-clear often free at the diagnostic. Blade and bearing $180 to $260.',
    },
    filter: {
      c: 'Drain · you can check',
      n: 'Upper filter',
      b: 'Catches the bigger debris.',
      w: 'Twist out and rinse monthly.',
    },
    meshfilter: {
      c: 'Drain · you can check',
      n: 'Fine filter',
      b: 'Flat mesh under the cylinder.',
      w: 'Greasy mesh: hot water and a soft brush.',
    },
    float: {
      c: 'Safety · you can check',
      n: 'Float',
      b: 'Stops the fill if water rises too high.',
      w: 'Stuck up: no fill. Lift it to check it moves.',
    },
    innerdoor: {
      c: 'Door',
      n: 'Inner door',
      b: 'Houses the controls and wiring.',
      w: 'Water inside the door: a leaking dispenser seal.',
    },
    insulation: {
      c: 'Door',
      n: 'Insulation',
      b: 'Keeps it quiet and the heat in.',
      w: 'Wet insulation means a leak from above.',
    },
    harness: {
      c: 'Controls · technician',
      n: 'Wire harness',
      b: 'Runs down the door hinge to the base.',
      w: 'Chafed at the hinge: dead buttons or random stops.',
    },
    keypad: {
      c: 'Controls · technician',
      n: 'Keypad ribbon',
      b: 'Connects the buttons to the board.',
      w: 'Buttons dead: membrane switch $240 to $360.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Control board',
      b: 'Runs the cycle and reads the sensors.',
      w: '$480 to $820; labor only $200 to $350 if it\'s still under warranty.',
    },
    latch: {
      c: 'Door · technician',
      n: 'Door latch',
      b: 'Locks the door and tells the board it\'s shut.',
      w: 'Won\'t start or stops mid-cycle: latch and switch $260 to $440.',
    },
    doorswitch: {
      c: 'Door · technician',
      n: 'Door switch',
      b: 'Part of the latch assembly.',
      w: 'Replaced with the latch.',
    },
  },
  brew: [
    {
      t: `Close the door: the ${t('latch', 'latch')} tells the ${t('board', 'board')} it\'s shut.`,
      cool: ['latch', 'doorswitch', 'board', 'keypad', 'harness'], flows: ['fPower'], view: 'door',
      s: 'No latch signal, no cycle.',
    },
    {
      t: `Water fills the ${t('tub', 'tub')}; the ${t('float', 'float')} stops it at the right level.`,
      cool: ['tub', 'float', 'sump'], view: 'sump',
      s: 'A stuck float stops the fill.',
    },
    {
      t: `The pump sends it through the ${t('lowarm', 'lower arm')}, the ${t('upperarm', 'upper arm')} and the ${t('jets', 'jets')}.`,
      sc: 'Plugged nozzles leave dirty dishes.',
      cool: ['lowarm', 'upperarm', 'jets', 'lowerrack', 'upperrack', 'dispenser'], flows: ['fSpray'], view: 'front',
      s: 'The dispenser opens for the main wash.',
    },
    {
      t: `The ${t('filter', 'filters')} catch debris; the ${t('chopper', 'chopper')} grinds it.`,
      sc: 'A jammed chopper stops the drain.',
      cool: ['filter', 'meshfilter', 'chopper', 'sump'], flows: ['fDrain'], view: 'sump',
      s: 'Then it all pumps out to the sink.',
    },
  ],
  steam: [
    {
      t: `First the ${t('filter', 'filters')}.`,
      glow: ['filter', 'meshfilter'], view: 'sump',
      s: 'Often cleared at the diagnostic.',
    },
    {
      t: `Then the ${t('chopper', 'chopper')}.`,
      glow: ['chopper'], view: 'sump',
      s: 'Glass, pits, labels. Jam-clear often free.',
    },
    {
      t: `Then the drain hose, the high loop and the disposal plug under the sink.`,
      glow: ['tub'], view: 'sump',
      s: 'A new disposal with its plug still in is a classic.',
    },
    {
      t: `Last the drain pump.`,
      glow: ['sump'], view: 'sump',
      s: 'Only with a confirmed fault: $260 to $440.',
    },
  ],
  done: {
    brew: 'Latch, fill, wash, chop, drain. Tap any part, or see the order we check a Maytag that won\'t drain.',
    brewsc: 'That is a Maytag after years without a filter rinse. Turn the mode off to compare.',
    steam: 'Filters, chopper, hose, then the pump: cheapest and most likely first. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Maytag dishwasher is doing. Red is what we check first, blue is next.',
    items: {
      drain: {
        t: 'Won\'t drain (F9E1)',
        s: ['filter', 'meshfilter', 'chopper'],
        u: 'Filters, chopper, then the pump.',
        c: 'Rinse the filters; check the disposal plug.',
      },
      dirty: {
        t: 'Dishes come out dirty',
        s: ['lowarm', 'upperarm', 'filter'],
        u: 'Spray arms, filters.',
        c: 'Spin the arms by hand.',
      },
      start: {
        t: 'Won\'t start',
        s: ['latch', 'doorswitch', 'board'],
        u: 'Latch, then the board.',
        c: 'Check the door clicks shut.',
      },
      stops: {
        t: 'Stops mid-cycle',
        s: ['latch', 'board'],
        u: 'Latch, element, board.',
        c: 'Note the code on the display.',
      },
      buttons: {
        t: 'Buttons don\'t work',
        s: ['keypad', 'board', 'harness'],
        u: 'Keypad, board, wiring.',
        c: 'Turn the breaker off for a minute.',
      },
      grind: {
        t: 'Grinding or humming',
        s: ['chopper', 'sump'],
        u: 'Something in the chopper.',
        c: 'Stop it; don\'t run it again.',
      },
      leak: {
        t: 'Water on the floor',
        s: ['gasket', 'float'],
        u: 'Gasket or overfill.',
        c: 'Use dishwasher detergent only.',
      },
      wet: {
        t: 'Dishes stay wet',
        s: ['rinseaid'],
        u: 'Rinse aid, then the heating element.',
        c: 'Fill the rinse aid.',
      },
    },
  },
};
