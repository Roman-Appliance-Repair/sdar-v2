// Viking Professional-style 24-inch built-in dishwasher. Two generated pictures: the front with the door down
// (1024 grid, served x 55–960, y 100–1000) and the base with the kick plate off (1200 grid, served x 170–900,
// y 0–800). No error codes listed: we don't publish Viking dishwasher codes we can't verify. Prices at the
// higher figures of our premium dishwasher guides (Thermador); $89 diagnostic. Viking is a Composition Brands
// brand since February 2026 (factual-accuracy 1.1).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const vikingDishwasher: CutawayData = {
  slug: 'viking-dishwasher',
  scope: 'vkd',
  imgPrefix: 'viking-dishwasher',
  figLabel: 'FIG. 01 · Viking 24-inch dishwasher with the door down, and the base with the kick plate off',
  views: [
    {
      key: 'front', label: 'Door down',
      alt: 'A stainless professional-style dishwasher with a tubular bar handle in walnut cabinets, door folded down: a cutlery tray at the top, the upper rack with its spray arm under it, the central supply tube on the back wall, the lower rack, the lower spray arm and a round filter in the tub floor, the door gasket, the detergent dispenser on the inner door, the latch and the control strip on the door edge.',
      baseImage: '/images/guides/viking-dishwasher/cutaway-front',
      baseSize: [1358, 1350],
      viewBox: [55, 100, 905, 900],
      hidden: [
        { id: 'pUp', d: 'M508,640 C508,560 508,480 508,400' },
        { id: 'pDown', d: 'M508,400 C508,450 508,520 508,640' },
      ],
      flows: [
        { id: 'fUp', cls: 'cold', href: 'pUp' },
        { id: 'fDown', cls: 'hot', href: 'pDown' },
      ],
      shapes: [
        '<polygon data-part="door" points="60,680 955,680 955,950 60,950"/>',
        '<polygon data-part="lowrack" points="255,470 765,470 765,605 255,605"/>',
        '<polygon data-part="uprack" points="255,235 770,235 770,368 255,368"/>',
        '<polygon data-part="third" points="268,148 782,148 782,205 268,205"/>',
        '<polygon data-part="uparm" points="370,370 652,370 652,405 370,405"/>',
        '<polygon data-part="tube" points="486,205 530,205 530,468 486,468"/>',
        '<polygon data-part="lowarm" points="372,606 640,606 640,640 372,640"/>',
        '<polygon data-part="filter" points="398,632 620,632 620,674 398,674"/>',
        '<polygon data-part="gasket" points="230,122 250,122 250,680 230,680"/>',
        '<polygon data-part="gasket" points="772,122 792,122 792,680 772,680"/>',
        '<polygon data-part="dispenser" points="232,744 420,744 420,800 232,800"/>',
        '<polygon data-part="latch" points="492,852 528,852 528,895 492,895"/>',
        '<polygon data-part="panel" points="65,902 955,902 955,948 65,948"/>',
      ].join('\n'),
      anchor: {
        door: [500, 780], lowrack: [510, 540], uprack: [510, 300], third: [525, 176], uparm: [510, 388], tube: [508, 336],
        lowarm: [506, 623], filter: [509, 653], gasket: [240, 400], dispenser: [326, 772], latch: [510, 873], panel: [510, 925],
      },
    },
    {
      key: 'base', label: 'Kick plate off',
      alt: 'The base of a built-in dishwasher with the kick plate off: a black circulation wash pump with its heater housing, a grey drain pump with the corrugated drain hose rising behind it, a brass water inlet valve on a braided supply line, a white float switch in the grey base pan and the wiring harness.',
      baseImage: '/images/guides/viking-dishwasher/cutaway-base',
      baseSize: [1095, 1200],
      viewBox: [170, 0, 730, 800],
      hidden: [
        { id: 'pFill', d: 'M300,470 C360,420 420,400 480,400' },
        { id: 'pDrain', d: 'M730,460 C760,360 800,240 820,80' },
      ],
      flows: [
        { id: 'fFill', cls: 'cold', href: 'pFill' },
        { id: 'fDrain', cls: 'cold', href: 'pDrain' },
      ],
      shapes: [
        '<polygon data-part="pan" points="180,470 895,470 895,790 180,790"/>',
        '<polygon data-part="pump" points="365,312 642,312 642,502 365,502"/>',
        '<polygon data-part="drainpump" points="640,395 815,395 815,528 640,528"/>',
        '<polygon data-part="valve" points="190,408 358,408 358,525 190,525"/>',
        '<polygon data-part="drainhose" points="705,0 875,0 875,395 705,395"/>',
        '<polygon data-part="float" points="503,540 618,540 618,618 503,618"/>',
      ].join('\n'),
      anchor: {
        pan: [400, 690], pump: [500, 405], drainpump: [727, 460], valve: [272, 465], drainhose: [790, 200], float: [560, 578],
      },
    },
  ],
  controls: { start: 'Run a cycle', steam: 'Dirty dishes', scale: 'Six months in', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Water' },
    { cls: 'h', text: 'Heated wash water' },
  ],
  idle: 'Tap any part on either picture, or run a cycle to follow the water from the valve to the drain.',
  lead: 'Two walk-throughs: how a Viking dishwasher washes, and the order our techs check one that leaves dishes dirty.',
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
      b: 'Heavy stainless door on springs.',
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
      w: 'Clean it monthly. Our cleaning visit: $125.',
    },
    gasket: {
      c: 'Door · you can check',
      n: 'Door gasket',
      b: 'Seals the tub.',
      w: 'Cracked: $145 to $215.',
    },
    dispenser: {
      c: 'Door · you can check',
      n: 'Detergent dispenser',
      b: 'Pops open mid-wash.',
      w: 'Pod still there: blocked or worn latch.',
    },
    latch: {
      c: 'Door · technician',
      n: 'Door latch',
      b: 'Tells the control the door is shut.',
      w: 'Won\'t start: $215 to $295.',
    },
    panel: {
      c: 'Controls · technician',
      n: 'Control panel',
      b: 'Hidden on the top edge of the door.',
      w: 'Touch panel $380 to $540; board $485 to $680.',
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
      w: 'Heater $220 to $310; pump $385 to $525.',
    },
    drainpump: {
      c: 'Drain · technician',
      n: 'Drain pump',
      b: 'Empties the tub.',
      w: 'Hums, no drain: $245 to $325.',
    },
    valve: {
      c: 'Water · technician',
      n: 'Water inlet valve',
      b: 'Lets hot water in.',
      w: 'No fill or a slow leak: $165 to $240.',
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
    label: 'FIG. 02 · Pick what your Viking dishwasher is doing. Red is what we check first, blue is next.',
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
        s: ['latch', 'panel'],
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
