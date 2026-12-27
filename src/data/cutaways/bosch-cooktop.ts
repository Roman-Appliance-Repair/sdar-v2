// Bosch 36-inch induction cooktop (NIT 800 Series class). Two generated pictures: in the counter with a pot and a griddle
// (1024 grid, served x 0–1024, y 150–830) and the chassis with the glass lifted off (1200 grid, served x 0–1190,
// y 130–820). Prices: the highest of brands/bosch-cooktop-repair and the induction guides (owner rule), brand page raised
// to match; $89 diagnostic. Error codes: only those confirmed on Bosch US support pages.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const boschCooktop: CutawayData = {
  slug: 'bosch-cooktop',
  scope: 'bck',
  imgPrefix: 'bosch-cooktop',
  figLabel: 'FIG. 01 · Bosch 36-inch induction cooktop: in the counter, and the chassis with the glass lifted off',
  views: [
    {
      key: 'top', label: 'In the counter',
      alt: 'A 36-inch black glass induction cooktop with steel side trims in a pale stone counter: a flexible rectangular zone on the left with a cast-iron griddle on its front half, a steaming steel pot on the large center zone, two round zones on the right and red-lit touch controls along the front edge.',
      baseImage: '/images/guides/bosch-cooktop/cutaway-top',
      baseSize: [1536, 1020],
      viewBox: [0, 150, 1024, 680],
      hidden: [
        { id: 'pHeat', d: 'M520,455 C520,430 520,400 520,375' },
      ],
      flows: [
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
      ],
      shapes: [
        '<polygon data-part="glass" points="62,452 262,366 670,178 688,180 990,408 325,788 225,650"/>',
        '<polygon data-part="flex" points="98,456 263,383 365,490 270,505 215,560 205,575"/>',
        '<polygon data-part="zone" points="390,395 405,350 440,322 445,420 600,425 655,365 658,405 620,455 540,484 450,470 400,430"/>',
        '<polygon data-part="zone" points="592,262 640,234 700,240 734,275 720,305 670,320 615,308"/>',
        '<polygon data-part="zone" points="704,360 740,325 800,320 850,350 855,385 810,416 750,412 712,390"/>',
        '<polygon data-part="pot" points="440,300 500,262 560,264 612,300 605,425 540,435 450,415"/>',
        '<polygon data-part="griddle" points="213,560 260,505 370,488 485,595 480,620 385,672 315,690"/>',
        '<polygon data-part="touch" points="558,590 720,492 755,500 750,518 585,612 562,606"/>',
        '<polygon data-part="trim" points="18,460 42,452 322,792 302,802"/>',
      ].join('\n'),
      anchor: {
        glass: [800, 460], flex: [210, 440], zone: [780, 370], pot: [525, 350], griddle: [345, 590], touch: [660, 552], trim: [160, 625],
      },
    },
    {
      key: 'inside', label: 'Glass off',
      alt: 'The inside of an induction cooktop with the glass lifted off: two oval copper coils on the left, one large round coil in the middle and two small ones on the right, a long green touch board along the front, two green power boards with heatsinks and a pair of black fans at the back, and a supply board with thick power wires on the right.',
      baseImage: '/images/guides/bosch-cooktop/cutaway-inside',
      baseSize: [1785, 1035],
      viewBox: [0, 130, 1190, 690],
      hidden: [
        { id: 'pPow', d: 'M1105,335 L1050,375 C960,390 860,380 740,350 L640,320' },
        { id: 'pAir', d: 'M860,310 C800,290 740,300 560,290' },
        { id: 'pSig', d: 'M715,630 C740,580 830,480 825,390 L700,355' },
      ],
      flows: [
        { id: 'fPow', cls: 'hot', href: 'pPow' },
        { id: 'fAir', cls: 'vent', href: 'pAir' },
        { id: 'fSig', cls: 'cold', href: 'pSig' },
      ],
      shapes: [
        '<polygon data-part="coil" points="160,430 215,335 290,318 350,330 352,385 300,450 215,468 165,455"/>',
        '<polygon data-part="coil" points="308,460 365,365 430,348 500,360 502,415 450,490 375,508 315,495"/>',
        '<polygon data-part="coil" points="480,480 520,410 610,382 700,395 762,460 755,530 690,570 590,578 510,550"/>',
        '<polygon data-part="coil" points="858,485 890,445 940,436 1000,450 1015,490 985,530 930,544 880,530"/>',
        '<polygon data-part="coil" points="798,600 825,555 880,538 945,550 968,592 940,640 880,660 820,645"/>',
        '<polygon data-part="sensor" points="248,372 272,372 272,398 248,398"/>',
        '<polygon data-part="sensor" points="396,405 420,405 420,432 396,432"/>',
        '<polygon data-part="sensor" points="606,458 632,458 632,490 606,490"/>',
        '<polygon data-part="sensor" points="924,472 948,472 948,500 924,500"/>',
        '<polygon data-part="sensor" points="870,580 894,580 894,608 870,608"/>',
        '<polygon data-part="power" points="410,305 428,240 480,232 660,250 678,285 625,358 415,322"/>',
        '<polygon data-part="power" points="645,355 700,268 762,262 768,300 722,380"/>',
        '<polygon data-part="fan" points="768,250 868,260 868,358 768,345"/>',
        '<polygon data-part="fan" points="870,268 978,282 974,384 866,368"/>',
        '<polygon data-part="touchb" points="188,540 215,505 840,665 832,718 740,695"/>',
        '<polygon data-part="ribbon" points="690,345 760,365 990,382 980,398 845,395 740,625 705,622 822,395 700,365"/>',
        '<polygon data-part="supply" points="975,435 1010,362 1112,375 1105,455"/>',
        '<polygon data-part="wires" points="1010,312 1060,325 1068,360 1050,360 1040,335 1010,325"/>',
        '<polygon data-part="wires" points="1090,328 1118,328 1122,400 1040,700 990,732 850,690 850,672 990,712 1022,690 1105,440"/>',
      ].join('\n'),
      anchor: {
        coil: [560, 520], sensor: [619, 474], power: [540, 300], fan: [820, 305], touchb: [480, 600], ribbon: [780, 520], supply: [1050, 420], wires: [1085, 560],
      },
    },
  ],
  controls: { start: 'Boil water', steam: 'Zone won\'t heat', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'Power and heat' },
    { cls: 'v', text: 'Cooling air' },
    { cls: 'c', text: 'Control signal' },
  ],
  idle: 'Tap any part on either picture, or boil water and follow the power from the house wiring to the pot.',
  lead: 'Two walk-throughs: how a Bosch induction cooktop heats a pot, and the order our techs check a zone that won\'t.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see worn parts next to good ones.',
  },
  scale: {
    part: 'fan',
    on: 'Years-later mode: tap a fan or the touch controls to see good next to years of kitchen use.',
    off: 'Back to a clean cooktop.',
  },
  negParts: ['fan', 'touch'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    fan: 'Greasy dust on the blades and the heatsink. The electronics run hot and the zones shut off.',
    touch: 'Dried sugar and water over the controls. They ignore your finger, or press themselves.',
  },
  parts: {
    glass: {
      c: 'Surface · you can check',
      n: 'Glass top',
      b: 'Carries the pots. It only gets hot from the pot itself.',
      w: 'Cracked: breaker off, don\'t cook on it. $685 to $1,400.',
    },
    flex: {
      c: 'Zones · you can check',
      n: 'FlexInduction zone',
      b: 'Two halves that work apart or as one long zone.',
      w: 'Only one half heats: check the mode, then its coil or power board.',
    },
    zone: {
      c: 'Zones · you can check',
      n: 'Cooking zones',
      b: 'Each circle has a copper coil under it.',
      w: 'A pan much smaller than the circle may not be detected.',
    },
    pot: {
      c: 'Cookware · you can check',
      n: 'Pot',
      b: 'The magnetic field heats the steel in its base.',
      w: 'If a magnet won\'t stick to the base, it won\'t heat.',
    },
    griddle: {
      c: 'Cookware · you can check',
      n: 'Cast-iron griddle',
      b: 'Magnetic, so it works. The long zone fits it.',
      w: 'Lift it. Sliding cast iron scratches the glass.',
    },
    touch: {
      c: 'Controls · you can check',
      n: 'Touch controls',
      b: 'Read your finger through the glass.',
      w: 'Wet, greasy or locked, they do nothing. Wipe, dry, unlock.',
    },
    trim: {
      c: 'Surface · you can check',
      n: 'Side trim',
      b: 'Protects the edge of the glass.',
      w: 'A pot knocked on a bare edge is how many tops crack.',
    },
    coil: {
      c: 'Heat · technician',
      n: 'Induction coils',
      b: 'Copper windings that make the magnetic field.',
      w: 'They seldom fail. We test one before we blame it.',
    },
    sensor: {
      c: 'Safety · technician',
      n: 'Temperature sensors',
      b: 'One in each coil, pressed to the glass.',
      w: 'A false overheat shuts one zone: $200 to $340.',
    },
    power: {
      c: 'Power · technician',
      n: 'Power boards',
      b: 'Turn 240 volts into the fast current the coils need.',
      w: 'One zone or one side dead: $600 to $1,200.',
    },
    fan: {
      c: 'Cooling · technician',
      n: 'Cooling fans',
      b: 'Pull air over the power boards.',
      w: 'Dusty, blocked or stuck: $245 to $345.',
    },
    touchb: {
      c: 'Controls · technician',
      n: 'Touch control board',
      b: 'Sits right under the glass and sends your settings on.',
      w: 'Dead or pressing itself when dry: $385 to $545.',
    },
    ribbon: {
      c: 'Controls · technician',
      n: 'Data cable',
      b: 'Links the touch board to the power boards.',
      w: 'Loose, it looks like a dead board. We reseat it first.',
    },
    supply: {
      c: 'Power · technician',
      n: 'Supply board',
      b: 'House power comes in here and gets filtered.',
      w: 'No lights at all, breaker on: we start here.',
    },
    wires: {
      c: 'Power · technician',
      n: 'Power wiring',
      b: 'Brings 240 volts to the boards.',
      w: 'Loose or burned joints: burnt smell, zones cut out.',
    },
  },
  brew: [
    {
      t: `240 volts come in at the ${t('supply', 'supply board')} and go to the ${t('power', 'power boards')}.`,
      glow: ['supply', 'power'], flows: ['fPow'], view: 'inside',
      s: 'It has its own breaker.',
    },
    {
      t: `You touch the ${t('touch', 'controls')} and pick a level.`,
      sc: 'A film of grease: it takes three tries.',
      cool: ['touch'], view: 'top',
      s: 'The glass must be dry.',
    },
    {
      t: `The ${t('touchb', 'touch board')} passes it on through the ${t('ribbon', 'data cable')}.`,
      cool: ['touchb', 'ribbon'], flows: ['fSig'], view: 'inside',
      s: 'No pot on the zone, no power to the coil.',
    },
    {
      t: `The ${t('coil', 'coil')} makes a magnetic field, and the ${t('pot', 'pot')} heats itself.`,
      glow: ['pot'], flows: ['fHeat'], view: 'top',
      s: 'A light hum or tick is normal.',
    },
    {
      t: `The ${t('fan', 'fans')} cool the boards while the ${t('sensor', 'sensors')} watch the glass.`,
      sc: 'Dusty fans: zones cut out halfway through dinner.',
      glow: ['sensor'], cool: ['fan'], flows: ['fAir'], view: 'inside',
      s: 'The fans may run on after you switch off.',
    },
  ],
  steam: [
    {
      t: `Does a magnet stick to the ${t('pot', 'pot')}, and is it big enough for the ${t('zone', 'zone')}?`,
      glow: ['pot', 'zone'], view: 'top',
      s: 'Costs nothing, so it goes first.',
    },
    {
      t: `Do the ${t('touch', 'controls')} answer? Dry the glass and check the lock.`,
      glow: ['touch'], view: 'top',
      s: 'A key symbol means it is locked.',
    },
    {
      t: `Zones quit when it gets hot: the ${t('fan', 'fans')} and the air space under the cooktop.`,
      glow: ['fan'], view: 'inside',
      s: 'A drawer stuffed full blocks the air.',
    },
    {
      t: `Just one zone dead: its ${t('sensor', 'sensor')}, ${t('coil', 'coil')}, then the ${t('power', 'power board')}.`,
      glow: ['sensor', 'coil', 'power'], view: 'inside',
      s: 'We measure each one. No guessing.',
    },
    {
      t: `No lights at all: the breaker, the ${t('supply', 'supply board')}, the ${t('touchb', 'touch board')}.`,
      glow: ['supply', 'touchb'], view: 'inside',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Boiling. Tap any part, or see how we check a zone that won\'t heat.',
    brewsc: 'That is a cooktop after years of cooking. Turn the mode off to compare.',
    steam: 'Pot, controls, air, one zone, power. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Bosch is doing. Red is what we check first, blue is next.',
    items: {
      nopan: {
        t: 'Won\'t detect the pan',
        s: ['pot', 'zone'],
        u: 'The pan is not magnetic, too small or warped.',
        c: 'Try a cast-iron pan in the middle of the zone.',
      },
      zone: {
        t: 'One zone dead',
        s: ['power', 'coil', 'sensor'],
        u: 'That zone\'s power board, coil or sensor.',
        c: 'Test the same pan on another zone.',
      },
      hot: {
        t: 'Shuts off mid-cooking',
        s: ['fan', 'power'],
        u: 'The electronics overheat: F2, F4, E7015, E8207 or E8208.',
        c: 'Let it cool. Clear the drawer under it.',
      },
      touch: {
        t: 'Controls don\'t respond',
        s: ['touch', 'touchb', 'ribbon'],
        u: 'Moisture, the lock, then the touch board.',
        c: 'Dry the glass, then hold the key symbol.',
      },
      volt: {
        t: 'Shows E9000 or E9010',
        s: ['supply', 'wires'],
        u: 'Supply voltage out of range.',
        c: 'Breaker off for a minute. If it returns, call.',
      },
      dead: {
        t: 'Completely dead',
        s: ['supply', 'touchb'],
        u: 'The breaker or the supply board.',
        c: 'Switch the breaker fully off, then on.',
      },
      crack: {
        t: 'Cracked glass',
        s: ['glass'],
        u: 'The glass top needs replacing.',
        c: 'Breaker off. Don\'t cook on it.',
      },
    },
  },
};
