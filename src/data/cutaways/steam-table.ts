// Commercial electric steam table (open wells, element under each well, infinite controls, individual
// drains into a manifold). Two generated pictures: the steam table on the line (served x 0–1024, y 20–1000)
// and underneath with the bottom panel off (1200 grid, served x 40–1190, y 50–800). Prices match our other
// commercial pages for the same parts (element and infinite switch from cheese melter, drain valve from the
// fryer guide); $120 commercial diagnostic.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const steamTable: CutawayData = {
  slug: 'steam-table',
  scope: 'stb',
  imgPrefix: 'steam-table',
  figLabel: 'FIG. 01 · Commercial electric steam table: on the serving line, and underneath with the bottom panel off',
  views: [
    {
      key: 'line', label: 'On the line',
      alt: 'A stainless commercial electric steam table with four empty hot food wells on a serving line: the sneeze guard glass above, the white cutting board ledge in front, a control knob with an indicator light for each well on the front panel, and brass drain valves with yellow handles below.',
      baseImage: '/images/guides/steam-table/cutaway-line',
      baseSize: [1536, 1470],
      viewBox: [0, 20, 1024, 980],
      hidden: [
        { id: 'pSteam', d: 'M220,520 C230,470 240,430 250,380' },
        { id: 'pDrain', d: 'M220,560 C300,700 400,860 455,930' },
      ],
      flows: [
        { id: 'fSteam', cls: 'hot', href: 'pSteam' },
        { id: 'fDrain', cls: 'vent', href: 'pDrain' },
      ],
      shapes: [
        '<polygon data-part="guard" points="0,140 735,25 915,25 915,60 40,185 0,185"/>',
        '<polygon data-part="board" points="110,650 990,320 1024,335 1024,420 200,770 110,705"/>',
        '<polygon data-part="well" points="5,420 220,375 435,485 160,590 5,520"/>',
        '<polygon data-part="wells" points="220,365 600,245 915,245 915,295 640,400 435,480"/>',
        '<polygon data-part="knobs" points="395,755 990,435 1005,485 470,840"/>',
        '<polygon data-part="drain" points="405,912 505,912 505,978 405,978"/>',
      ].join('\n'),
      anchor: {
        guard: [460, 100], board: [560, 540], well: [220, 480], wells: [600, 340], knobs: [700, 640], drain: [455, 945],
      },
    },
    {
      key: 'under', label: 'Panel off',
      alt: 'Underneath a commercial steam table with the bottom panel off: flat heating elements clamped under each stainless well, a harness of high-temperature wires running to the row of control switches, a terminal block on the right, and brass drain valves from each well joining a common drain manifold.',
      baseImage: '/images/guides/steam-table/cutaway-under',
      baseSize: [1725, 1125],
      viewBox: [40, 50, 1150, 750],
      hidden: [
        { id: 'pPower', d: 'M1050,460 C1000,380 960,330 900,320 C700,340 500,380 320,320' },
        { id: 'pDrain', d: 'M190,600 C200,650 210,690 230,715 C400,690 600,660 900,610' },
      ],
      flows: [
        { id: 'fPower', cls: 'cold', href: 'pPower' },
        { id: 'fDrain', cls: 'vent', href: 'pDrain' },
      ],
      shapes: [
        '<polygon data-part="elements" points="150,330 950,370 950,490 430,530 150,530"/>',
        '<polygon data-part="wiring" points="300,290 840,285 1080,320 1060,465 700,470 340,330"/>',
        '<polygon data-part="switches" points="840,195 1140,195 1140,292 840,292"/>',
        '<polygon data-part="terminals" points="985,405 1120,405 1120,640 985,640"/>',
        '<polygon data-part="valves" points="165,560 810,540 810,620 640,650 170,690"/>',
        '<polygon data-part="manifold" points="190,690 560,640 960,580 960,640 600,695 230,732"/>',
      ].join('\n'),
      anchor: {
        elements: [300, 440], wiring: [680, 380], switches: [990, 243], terminals: [1052, 522], valves: [470, 600], manifold: [580, 670],
      },
    },
  ],
  controls: { start: 'Hold food', steam: 'Cold well or leak', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Power' },
    { cls: 'h', text: 'Heat and steam' },
    { cls: 'v', text: 'Drain' },
  ],
  idle: 'Tap any part on either picture, or hold food and follow the power from the switch to the element under each well.',
  lead: 'Two walk-throughs: how a steam table keeps food above 135 degrees, and the order our techs check a well that runs cold or a drain that drips.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether staff can check it or it needs a technician. Turn on the years-later mode to see three parts after years of hard water.',
  },
  scale: {
    part: 'well',
    on: 'Years-later mode: tap a well, the elements or the drain valves to see good next to years of service.',
    off: 'Back to a well-kept steam table.',
  },
  negParts: ['well', 'elements', 'valves'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    well: 'A well crusted with scale. Slower heat and hot spots.',
    elements: 'A burnt element and terminal. One well stays cold.',
    valves: 'A corroded, leaking drain valve. Water on the floor.',
  },
  parts: {
    guard: {
      c: 'Body · staff can check',
      n: 'Sneeze guard',
      b: 'Protects the food at the serving line.',
      w: 'Loose posts: tighten before the glass falls.',
    },
    board: {
      c: 'Body · staff can check',
      n: 'Cutting board ledge',
      b: 'Work surface in front of the wells.',
      w: 'Warped boards trap water and bacteria.',
    },
    well: {
      c: 'Heat · staff can check',
      n: 'Hot food well',
      b: 'Holds water and the food pan; heated from below.',
      w: 'Running it dry burns out the element. Descale regularly.',
    },
    wells: {
      c: 'Heat · staff can check',
      n: 'Other wells',
      b: 'Each well has its own element and control.',
      w: 'One cold, the rest fine: that well\'s element or switch.',
    },
    knobs: {
      c: 'Controls · technician',
      n: 'Control knobs',
      b: 'Infinite switches set each well\'s heat.',
      w: 'Worn switches stick on or off. $180 to $340.',
    },
    drain: {
      c: 'Drain · staff can check',
      n: 'Drain handle',
      b: 'Empties each well at close.',
      w: 'Must be fully closed while holding food.',
    },
    elements: {
      c: 'Heat · technician',
      n: 'Heating elements',
      b: 'Clamped under each well.',
      w: 'Burn out when a well runs dry. $385 to $625.',
    },
    wiring: {
      c: 'Power · technician',
      n: 'High-temperature wiring',
      b: 'Carries power from the switches to the elements.',
      w: 'Steam and heat cook the insulation over time.',
    },
    switches: {
      c: 'Controls · technician',
      n: 'Switch block',
      b: 'The back of the knobs and indicator lights.',
      w: 'Loose or burnt terminals: no heat on a well.',
    },
    terminals: {
      c: 'Power · technician',
      n: 'Terminal block',
      b: 'Where the incoming power is split to each well.',
      w: 'Loose screws heat up and burn.',
    },
    valves: {
      c: 'Drain · technician',
      n: 'Drain valves',
      b: 'One under each well.',
      w: 'Scale stops them sealing; they drip. $240 to $540.',
    },
    manifold: {
      c: 'Drain · technician',
      n: 'Drain manifold',
      b: 'Collects water from every well to one drain.',
      w: 'Clogs with food and scale; wells drain slowly.',
    },
  },
  brew: [
    {
      t: `Power comes through the ${t('terminals', 'terminal block')} to the ${t('switches', 'switches')}.`,
      cool: ['terminals', 'switches'], flows: ['fPower'], view: 'under',
      s: 'One circuit per well.',
    },
    {
      t: `The ${t('wiring', 'wiring')} feeds the ${t('elements', 'element')} under each well.`,
      sc: 'A burnt element leaves a cold well.',
      glow: ['elements'], cool: ['wiring'], view: 'under',
      s: 'Elements heat the well bottom.',
    },
    {
      t: `Water in the ${t('well', 'well')} turns to steam around the pan.`,
      sc: 'Scale slows the heat.',
      glow: ['well', 'wells'], flows: ['fSteam'], view: 'line',
      s: 'Food held above 135°F.',
    },
    {
      t: `The ${t('knobs', 'knobs')} set each well; the ${t('drain', 'drain')} stays closed.`,
      cool: ['knobs', 'drain'], view: 'line',
      s: 'Check food temps with a probe.',
    },
  ],
  steam: [
    {
      t: `One well cold: its ${t('knobs', 'switch')} first.`,
      glow: ['knobs'], view: 'line',
      s: 'Is the light on?',
    },
    {
      t: `Then its ${t('elements', 'element')} and ${t('wiring', 'wiring')}.`,
      glow: ['elements', 'wiring'], view: 'under',
      s: 'Measured, not guessed.',
    },
    {
      t: `Whole table dead: the ${t('terminals', 'terminal block')}.`,
      glow: ['terminals', 'switches'], view: 'under',
      s: 'After the breaker.',
    },
    {
      t: `Water on the floor: the ${t('valves', 'drain valves')} and ${t('manifold', 'manifold')}.`,
      glow: ['valves', 'manifold'], view: 'under',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Every well hot, food held safe. Tap any part, or see how we check a cold well.',
    brewsc: 'That is a steam table after years of hard water. Turn the mode off to compare.',
    steam: 'Switch, element and wiring, terminals, then the drain side. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your steam table is doing. Red is what we check first, blue is next.',
    items: {
      cold: {
        t: 'One well won\'t heat',
        s: ['elements', 'knobs'],
        u: 'A burnt element or a failed switch.',
        c: 'Is there water in the well, and is the light on?',
      },
      dead: {
        t: 'Whole table dead',
        s: ['terminals', 'switches'],
        u: 'Incoming power or the terminal block.',
        c: 'Check the breaker.',
      },
      hot: {
        t: 'Well won\'t turn down',
        s: ['knobs'],
        u: 'A switch stuck on.',
        c: 'Watch for boiling at a low setting.',
      },
      slow: {
        t: 'Heats slowly',
        s: ['well', 'elements'],
        u: 'Scale in the well, or a weak element.',
        c: 'Start with hot water, and descale.',
      },
      leak: {
        t: 'Water leaking underneath',
        s: ['valves', 'manifold'],
        u: 'A drain valve that won\'t seal.',
        c: 'Close every drain handle fully.',
      },
      drain: {
        t: 'Won\'t drain',
        s: ['manifold', 'valves'],
        u: 'A clogged manifold or valve.',
        c: 'Never pour food scraps down the wells.',
      },
    },
  },
};
