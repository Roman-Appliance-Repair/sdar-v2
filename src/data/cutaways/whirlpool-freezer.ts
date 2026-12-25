// Whirlpool chest freezer (manual defrost, condenser tubing in the cabinet walls). Two generated
// pictures: the cabinet with the lid open (served x 20–1000, y 0–1010) and the compressor compartment
// at the lower corner with its cover off (1200 grid, served x 220–1060, y 160–720). Upright Whirlpool
// freezers share the sealed system idea but add a fan and defrost; the Frigidaire diagram shows that
// layout. Prices from services/freezer-repair and the higher relay range on our refrigerator pages
// (owner ruling 2026-12-23). Logos left as generated (photo-pipeline §6).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const whirlpoolFreezer: CutawayData = {
  slug: 'whirlpool-freezer',
  scope: 'wfz',
  imgPrefix: 'whirlpool-freezer',
  figLabel: 'FIG. 01 · Whirlpool chest freezer with the lid open, and the compressor compartment with its cover off',
  views: [
    {
      key: 'cabinet', label: 'Lid open',
      alt: 'A white chest freezer in a garage with its lid open: a gray magnetic gasket on the underside of the lid, two lid hinges at the back, a gray plastic rim around the opening, frost on the inside walls, a white wire basket hanging at the top, a temperature knob with a green power light low on the front, a drain plug below it and a louvered vent grille on the side for the compressor compartment.',
      baseImage: '/images/guides/whirlpool-freezer/cutaway-cabinet',
      baseSize: [1470, 1515],
      viewBox: [20, 0, 980, 1010],
      hidden: [
        { id: 'pCold', d: 'M300,200 C280,300 300,380 360,420' },
        { id: 'pHeat', d: 'M120,420 C110,560 130,700 200,780' },
      ],
      flows: [
        { id: 'fCold', cls: 'cold', href: 'pCold' },
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
      ],
      shapes: [
        '<polygon data-part="gasket" points="424,0 1000,0 1000,236 930,240 424,60"/>',
        '<polygon data-part="hinge" points="476,78 536,78 536,128 476,128"/>',
        '<polygon data-part="hinge" points="806,196 874,196 874,248 806,248"/>',
        '<polygon data-part="rim" points="28,280 410,90 935,280 930,330 560,640 30,330"/>',
        '<polygon data-part="walls" points="150,300 400,150 620,170 600,400 400,430 150,300"/>',
        '<polygon data-part="basket" points="350,220 830,220 830,310 560,550 350,430"/>',
        '<polygon data-part="walls2" points="80,340 560,640 600,1000 220,880 100,720"/>',
        '<polygon data-part="knob" points="440,860 526,860 526,948 440,948"/>',
        '<polygon data-part="drain" points="440,960 486,960 486,1002 440,1002"/>',
        '<polygon data-part="vent" points="604,640 822,640 820,760 620,980 604,970"/>',
      ].join('\n'),
      anchor: {
        gasket: [700, 20], hinge: [506, 103], rim: [200, 300], walls: [380, 280], basket: [600, 380],
        walls2: [300, 700], knob: [483, 904], drain: [463, 981], vent: [712, 800],
      },
    },
    {
      key: 'comp', label: 'Compressor · cover off',
      alt: 'The compressor compartment at the lower corner of a white chest freezer with the access cover off: a small fan on the left, a black compressor in the middle with a start relay and overload clipped on its side and a wiring connector below, copper lines and a filter drier at the upper right.',
      baseImage: '/images/guides/whirlpool-freezer/cutaway-comp',
      baseSize: [1260, 840],
      viewBox: [220, 160, 840, 560],
      hidden: [
        { id: 'pAir', d: 'M430,340 C520,350 620,360 760,380' },
        { id: 'pRef', d: 'M780,320 C820,260 880,240 920,250' },
      ],
      flows: [
        { id: 'fAir', cls: 'vent', href: 'pAir' },
        { id: 'fRef', cls: 'hot', href: 'pRef' },
      ],
      shapes: [
        '<polygon data-part="fan" points="320,228 542,228 542,452 320,452"/>',
        '<polygon data-part="compressor" points="590,260 792,260 792,552 590,552"/>',
        '<polygon data-part="relay" points="454,410 590,410 590,540 454,540"/>',
        '<polygon data-part="drier" points="808,206 924,206 924,284 808,284"/>',
        '<polygon data-part="wiring" points="286,470 452,470 470,612 300,612"/>',
      ].join('\n'),
      anchor: {
        fan: [431, 340], compressor: [691, 406], relay: [522, 475], drier: [866, 245], wiring: [378, 541],
      },
    },
  ],
  controls: { start: 'Run it', steam: 'Not freezing', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Cold' },
    { cls: 'h', text: 'Heat' },
    { cls: 'v', text: 'Airflow' },
  ],
  idle: 'Tap any part on either picture, or run it and follow the cold through the walls and the heat out the sides.',
  lead: 'Two walk-throughs: how a chest freezer cools with no fan inside, and the order our techs check one that isn\'t freezing.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see three parts after years without care.',
  },
  scale: {
    part: 'walls',
    on: 'Years-later mode: tap the inside walls, the lid gasket or the compressor fan to see good next to years without care.',
    off: 'Back to a well-kept freezer.',
  },
  negParts: ['walls', 'gasket', 'fan'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    walls: 'An inch of frost on the walls. It insulates the cold coils, so the freezer runs warmer and longer.',
    gasket: 'A torn, flattened lid gasket. Damp air leaks in and frost builds fast.',
    fan: 'A compressor compartment packed with garage dust and lint. The compressor runs hot and trips.',
  },
  parts: {
    gasket: {
      c: 'Seal · you can check',
      n: 'Lid gasket',
      b: 'The magnetic seal on the underside of the lid.',
      w: 'Close the lid on a dollar bill all around. Weak spots mean fast frost. Replacement $200 to $380.',
    },
    hinge: {
      c: 'Lid · technician',
      n: 'Lid hinges',
      b: 'Spring hinges that hold the lid open and let it close flat on the gasket.',
      w: 'A lid that drops or won\'t sit flat: hinges, quoted on the visit.',
    },
    rim: {
      c: 'Seal · you can check',
      n: 'Rim',
      b: 'The plastic rim around the opening. The gasket seals on it.',
      w: 'Keep it clean and dry so the gasket can grip. A cracked rim lets moisture into the insulation.',
    },
    walls: {
      c: 'Cold · you can check',
      n: 'Inside walls',
      b: 'The cold coil is wrapped behind the liner. There is no fan inside: the walls do the cooling.',
      w: 'Frost over a quarter inch means it is time to defrost by hand. Never chip it with anything sharp: one nick through the liner is a leak.',
    },
    walls2: {
      c: 'Heat · you can check',
      n: 'Outer walls',
      b: 'On most chest freezers the condenser tubing runs inside the outer walls. That is where the heat leaves.',
      w: 'Warm sides are normal. Leave a few inches of space around it so the heat can get away.',
    },
    basket: {
      c: 'Storage · you can check',
      n: 'Basket',
      b: 'Hangs on the rim for small items.',
      w: 'Overloaded, it can lift the lid off the gasket.',
    },
    knob: {
      c: 'Controls · technician',
      n: 'Thermostat and power light',
      b: 'The knob sets the temperature; the light shows power.',
      w: 'Light on and the compressor never starts or never stops: thermostat $200 to $360.',
    },
    drain: {
      c: 'Defrost · you can check',
      n: 'Drain plug',
      b: 'Pull it when you defrost to let the melt water out.',
      w: 'Push it back in firmly afterwards, or warm air gets in.',
    },
    vent: {
      c: 'Airflow · you can check',
      n: 'Compressor vent',
      b: 'The grille in front of the compressor compartment.',
      w: 'Keep boxes and walls away from it, and vacuum it a few times a year.',
    },
    fan: {
      c: 'Airflow · technician',
      n: 'Compressor fan',
      b: 'Cools the compressor and pushes heat out the vent.',
      w: 'Stopped or packed with dust, the compressor overheats. Fan motor $290 to $520.',
    },
    compressor: {
      c: 'Sealed system · technician',
      n: 'Compressor',
      b: 'Pumps refrigerant through the wall coils.',
      w: 'Checked last. On a chest freezer a compressor or a leak often costs close to a new unit, and we say so. Leak repair $700 to $1,400.',
    },
    relay: {
      c: 'Starting · technician',
      n: 'Start relay and overload',
      b: 'Clipped on the side of the compressor. They help it start and protect it.',
      w: 'A click every few minutes and no cooling. We test them before anything else: $260 to $400.',
    },
    drier: {
      c: 'Sealed system · technician',
      n: 'Filter drier',
      b: 'Catches moisture in the refrigerant.',
      w: 'Replaced any time the sealed system is opened.',
    },
    wiring: {
      c: 'Power · technician',
      n: 'Wiring',
      b: 'Power from the cord and the thermostat to the compressor and fan.',
      w: 'A garage outlet on a tripped GFCI is a common no-power call. Check it first.',
    },
  },
  brew: [
    {
      t: `The ${t('knob', 'thermostat')} calls for cold and the ${t('compressor', 'compressor')} starts, with help from the ${t('relay', 'start relay')}.`,
      cool: ['knob', 'relay', 'compressor'], view: 'comp',
      s: 'The fan starts with it.',
    },
    {
      t: `Cold refrigerant runs through the coil behind the ${t('walls', 'inside walls')}. No fan inside: the walls cool the food.`,
      sc: 'Thick frost: the walls can\'t reach the food.',
      cool: ['walls', 'basket'], flows: ['fCold'], view: 'cabinet',
      s: 'That is why chest freezers hold cold so well.',
      ssc: 'It runs longer every week.',
    },
    {
      t: `The heat leaves through the ${t('walls2', 'outer walls')}, and the ${t('fan', 'fan')} cools the compressor.`,
      sc: 'A dusty compartment: the compressor runs hot.',
      glow: ['walls2', 'fan'], flows: ['fHeat', 'fAir'], view: 'cabinet',
      s: 'Warm sides are normal.',
    },
    {
      t: `The ${t('gasket', 'lid gasket')} seals on the ${t('rim', 'rim')}.`,
      sc: 'A torn gasket: damp air and fast frost.',
      cool: ['gasket', 'rim', 'hinge'], view: 'cabinet',
      s: 'Do the dollar-bill test all around.',
    },
  ],
  steam: [
    {
      t: `First the power: the ${t('knob', 'light')}, the outlet and any GFCI in the garage.`,
      glow: ['knob', 'wiring'], view: 'cabinet',
      s: 'A tripped GFCI is a common one.',
    },
    {
      t: `Then the ${t('gasket', 'gasket')} and the frost on the ${t('walls', 'walls')}.`,
      glow: ['gasket', 'walls'], view: 'cabinet',
      s: 'Defrost if it is over a quarter inch.',
    },
    {
      t: `Then the compartment: is the ${t('fan', 'fan')} running, is it clean, does the ${t('relay', 'relay')} click?`,
      glow: ['fan', 'relay'], view: 'comp',
      s: 'Relay before compressor, always.',
    },
    {
      t: `Last the ${t('compressor', 'sealed system')}. We give you the repair-or-replace numbers before quoting it.`,
      glow: ['compressor', 'drier'], view: 'comp',
      s: 'On a small chest freezer, replacement can be the better call.',
    },
  ],
  done: {
    brew: 'Food frozen hard. Tap any part, or see how we check one that isn\'t freezing.',
    brewsc: 'That is a freezer after years without care. Turn the mode off to compare.',
    steam: 'Power, seal, frost, then the compartment. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Whirlpool freezer is doing. Red is what we check first, blue is next.',
    items: {
      warm: {
        t: 'Not freezing',
        s: ['relay', 'fan', 'compressor', 'knob'],
        u: 'A start relay, a stopped fan, the thermostat, or the sealed system.',
        c: 'Listen at the vent: is the compressor running at all?',
      },
      nopower: {
        t: 'No light, no sound',
        s: ['wiring', 'knob'],
        u: 'The outlet, a tripped GFCI, or the cord.',
        c: 'Reset the GFCI and try another outlet.',
      },
      frost: {
        t: 'Heavy frost',
        s: ['gasket', 'rim', 'walls'],
        u: 'A leaking lid gasket, or it is time to defrost.',
        c: 'Dollar-bill test, then defrost by hand.',
      },
      runs: {
        t: 'Runs all the time',
        s: ['fan', 'vent', 'gasket'],
        u: 'A dusty compartment, a blocked vent or a leaking gasket.',
        c: 'Clear space around the vent and the sides.',
      },
      click: {
        t: 'Clicks, won\'t cool',
        s: ['relay', 'compressor'],
        u: 'The compressor tries to start and the overload trips.',
        c: 'Note how often it clicks. Leave the relay to us.',
      },
      water: {
        t: 'Water on the floor',
        s: ['drain', 'gasket'],
        u: 'A drain plug not pushed in, or melting frost.',
        c: 'Push the drain plug in firmly.',
      },
    },
  },
};
