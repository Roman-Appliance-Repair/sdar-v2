// KitchenAid 30-inch slide-in gas convection range. Two generated pictures: the range with the oven door open
// (served x 90–945, y 95–1000) and the cooktop propped open showing the valve manifold, spark wiring and module
// (1200 grid, served x 20–1060, y 180–860). Oven prices from /brands/kitchenaid-oven-repair/, cooktop prices
// from /brands/kitchenaid-cooktop-repair/ (higher range where both list one); $89 diagnostic.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const kitchenaidRange: CutawayData = {
  slug: 'kitchenaid-range',
  scope: 'kar',
  imgPrefix: 'kitchenaid-range',
  figLabel: 'FIG. 01 · KitchenAid slide-in gas range: oven door open, and the cooktop propped open',
  views: [
    {
      key: 'oven', label: 'Oven open',
      alt: 'A stainless 30-inch slide-in gas range with the oven door open: five burners under cast iron grates, front knobs and a digital control panel, a dark enamel oven with two racks, a convection fan cover on the back wall, the oven temperature sensor at the upper right, the broil burner at the top, the bake burner cover on the floor, the door gasket and the door hinges.',
      baseImage: '/images/guides/kitchenaid-range/cutaway-oven',
      baseSize: [1283, 1358],
      viewBox: [90, 95, 855, 905],
      hidden: [
        { id: 'pHeat', d: 'M520,690 C420,640 320,560 330,460 C360,420 440,440 520,475' },
      ],
      flows: [
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
      ],
      shapes: [
        '<polygon data-part="door" points="95,782 940,782 940,952 95,952"/>',
        '<polygon data-part="cavity" points="245,400 800,400 800,680 245,680"/>',
        '<polygon data-part="grates" points="182,105 852,105 852,170 182,170"/>',
        '<polygon data-part="knobs" points="188,170 362,170 362,216 188,216"/>',
        '<polygon data-part="knobs" points="662,170 845,170 845,216 662,216"/>',
        '<polygon data-part="panel" points="384,190 648,190 648,224 384,224"/>',
        '<polygon data-part="fan" points="428,388 612,388 612,562 428,562"/>',
        '<polygon data-part="sensor" points="636,382 668,382 668,462 636,462"/>',
        '<polygon data-part="broil" points="318,354 764,354 764,396 318,396"/>',
        '<polygon data-part="bake" points="318,680 712,680 712,716 318,716"/>',
        '<polygon data-part="gasket" points="212,352 244,352 244,772 212,772"/>',
        '<polygon data-part="hinge" points="188,748 214,748 214,804 188,804"/>',
        '<polygon data-part="hinge" points="822,748 848,748 848,804 822,804"/>',
      ].join('\n'),
      anchor: {
        door: [520, 870], cavity: [300, 620], grates: [520, 138], knobs: [275, 193], panel: [516, 207], fan: [520, 475],
        sensor: [652, 422], broil: [400, 375], bake: [515, 698], gasket: [228, 560], hinge: [201, 776],
      },
    },
    {
      key: 'top', label: 'Cooktop open',
      alt: 'A gas range cooktop propped open with the grates off: brass burner valves on a gas manifold pipe behind the knobs, white spark ignition wires running to the ceramic igniter bases at each burner, the black spark ignition module, the brass burner bases and the wiring harness.',
      baseImage: '/images/guides/kitchenaid-range/cutaway-top',
      baseSize: [1560, 1020],
      viewBox: [20, 180, 1040, 680],
      hidden: [
        { id: 'pGas', d: 'M860,685 C700,640 500,580 230,480' },
        { id: 'pSpark', d: 'M715,465 C650,420 620,380 610,355' },
      ],
      flows: [
        { id: 'fGas', cls: 'hot', href: 'pGas' },
        { id: 'fSpark', cls: 'cold', href: 'pSpark' },
      ],
      shapes: [
        '<polygon data-part="manifold" points="205,455 260,455 880,665 880,700 840,705 205,505"/>',
        '<polygon data-part="valves" points="205,470 338,470 338,548 205,548"/>',
        '<polygon data-part="valves" points="448,552 578,552 578,642 448,642"/>',
        '<polygon data-part="valves" points="735,650 830,650 830,745 735,745"/>',
        '<polygon data-part="burners" points="402,282 492,282 492,342 402,342"/>',
        '<polygon data-part="burners" points="588,326 668,326 668,384 588,384"/>',
        '<polygon data-part="burners" points="282,398 382,398 382,460 282,460"/>',
        '<polygon data-part="burners" points="810,382 908,382 908,448 810,448"/>',
        '<polygon data-part="burners" points="498,440 600,440 600,520 498,520"/>',
        '<polygon data-part="burners" points="735,525 862,525 862,612 735,612"/>',
        '<polygon data-part="module" points="652,418 778,418 778,518 652,518"/>',
        '<polygon data-part="harness" points="898,332 990,332 990,480 898,480"/>',
      ].join('\n'),
      anchor: {
        manifold: [540, 580], valves: [513, 597], burners: [447, 312], module: [715, 468], harness: [944, 406],
      },
    },
  ],
  controls: { start: 'Light a burner and bake', steam: 'Won\'t light or heat', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'Gas and heat' },
    { cls: 'c', text: 'Spark' },
  ],
  idle: 'Tap any part on either picture, or light a burner and bake to follow the gas and the spark.',
  lead: 'Two walk-throughs: how a KitchenAid gas range lights and bakes, and the order our techs check one that won\'t light or won\'t heat.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see the oven sensor and the door gasket after years of use.',
  },
  scale: {
    part: 'sensor',
    on: 'Years-later mode: tap the oven sensor or the door gasket to see good next to years of use.',
    off: 'Back to a well-kept range.',
  },
  negParts: ['sensor', 'gasket'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    sensor: 'A heat-worn oven sensor. It reads wrong and the oven runs hot or cold.',
    gasket: 'A torn door gasket. Heat escapes at the door and bakes come out uneven.',
  },
  parts: {
    grates: {
      c: 'Cooktop · you can check',
      n: 'Grates and burner caps',
      b: 'Caps must sit flat on the burner heads.',
      w: 'A crooked cap makes a lazy, uneven flame.',
    },
    knobs: {
      c: 'Controls · technician',
      n: 'Knobs and ignition switches',
      b: 'Turning a knob closes a switch that fires the spark.',
      w: 'Clicks nonstop or not at all: $145 to $285.',
    },
    panel: {
      c: 'Controls · technician',
      n: 'Oven control',
      b: 'Runs bake, broil, convection and self-clean.',
      w: 'Main board, checked last: $440 to $720.',
    },
    cavity: {
      c: 'Oven · you can check',
      n: 'Oven cavity',
      b: 'Enamel cavity and racks.',
      w: 'Keep the bottom cover clear of foil.',
    },
    fan: {
      c: 'Oven · technician',
      n: 'Convection fan',
      b: 'Moves hot air for even baking.',
      w: 'Noisy or stopped: $285 to $480.',
    },
    sensor: {
      c: 'Oven · technician',
      n: 'Oven temperature sensor',
      b: 'Tells the control how hot the oven is.',
      w: 'Drifts: $200 to $340.',
    },
    broil: {
      c: 'Oven · technician',
      n: 'Broil burner',
      b: 'Top burner for broiling.',
      w: 'Same igniter checks as bake.',
    },
    bake: {
      c: 'Oven · technician',
      n: 'Bake burner and igniter',
      b: 'Under the floor cover; the igniter opens the gas valve.',
      w: 'Glows but no flame: weak igniter, $240 to $340.',
    },
    gasket: {
      c: 'Door · technician',
      n: 'Door gasket',
      b: 'Seals the oven door.',
      w: 'Torn or flat: $195 to $340.',
    },
    hinge: {
      c: 'Door · technician',
      n: 'Door hinges',
      b: 'Hold the heavy door.',
      w: 'Door won\'t close flush: $295 to $435 with gasket.',
    },
    door: {
      c: 'Door · you can check',
      n: 'Oven door',
      b: 'Holds the window glass.',
      w: 'Self-clean lock motor: $440 to $640.',
    },
    manifold: {
      c: 'Gas · technician',
      n: 'Gas manifold',
      b: 'Feeds every burner valve.',
      w: 'Smell gas: shut it off and call the gas company.',
    },
    valves: {
      c: 'Gas · technician',
      n: 'Burner valves',
      b: 'Meter gas to each burner.',
      w: 'Stiff or leaking: $280 to $440.',
    },
    burners: {
      c: 'Cooktop · technician',
      n: 'Burner bases and igniters',
      b: 'The ceramic electrode sparks the gas.',
      w: 'Cracked electrode: $145 to $285.',
    },
    module: {
      c: 'Ignition · technician',
      n: 'Spark module',
      b: 'Makes the spark for all burners.',
      w: 'Tested after the switches and electrodes.',
    },
    harness: {
      c: 'Electrical · technician',
      n: 'Wiring harness',
      b: 'Carries the switch and spark wiring.',
      w: 'Spill damage here causes constant clicking.',
    },
  },
  brew: [
    {
      t: `Turning a ${t('knobs', 'knob')} opens its ${t('valves', 'valve')} on the ${t('manifold', 'manifold')}.`,
      glow: ['valves', 'manifold'], flows: ['fGas'], view: 'top',
      s: 'And closes the ignition switch.',
    },
    {
      t: `The ${t('module', 'spark module')} sparks at the ${t('burners', 'burner')} until the gas lights.`,
      glow: ['module', 'burners'], flows: ['fSpark'], view: 'top',
      s: 'Click, click, whoosh.',
    },
    {
      t: `In the oven, the ${t('bake', 'bake igniter')} glows hot enough to open the gas and light the burner.`,
      glow: ['bake'], view: 'oven',
      s: 'It takes up to a minute.',
    },
    {
      t: `The ${t('fan', 'convection fan')} spreads the heat; the ${t('sensor', 'sensor')} tells the ${t('panel', 'control')} when to cycle.`,
      sc: 'A drifted sensor: the oven runs off temperature.',
      glow: ['fan'], cool: ['sensor'], flows: ['fHeat'], view: 'oven',
      s: 'Even heat on both racks.',
    },
  ],
  steam: [
    {
      t: `Burner won't light: the ${t('grates', 'cap')} and the ${t('burners', 'electrode')}.`,
      glow: ['grates', 'burners'], view: 'top',
      s: 'A wet or crooked cap is the free fix.',
    },
    {
      t: `Clicks and won't stop: the ${t('knobs', 'ignition switch')} or the ${t('harness', 'wiring')}.`,
      glow: ['knobs', 'harness'], view: 'top',
      s: 'Usually after a spill.',
    },
    {
      t: `Oven won't heat: the ${t('bake', 'igniter')}, then the gas valve.`,
      glow: ['bake'], view: 'oven',
      s: 'A weak igniter glows but never lights.',
    },
    {
      t: `Wrong temperature: the ${t('sensor', 'sensor')}, then the ${t('panel', 'control')}.`,
      glow: ['sensor', 'panel'], view: 'oven',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Valve, spark, bake igniter, convection and sensor. Tap any part, or see how we check a range that won\'t light.',
    brewsc: 'That is a range after years of use. Turn the mode off to compare.',
    steam: 'Caps and electrodes, switches, igniter, sensor. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your KitchenAid range is doing. Red is what we check first, blue is next.',
    items: {
      nolight: {
        t: 'Burner won\'t light',
        s: ['burners', 'grates', 'module'],
        u: 'A wet or cracked electrode, a crooked cap, or the module.',
        c: 'Dry the burner and seat the cap flat.',
      },
      click: {
        t: 'Clicks nonstop',
        s: ['knobs', 'harness'],
        u: 'A wet or failed ignition switch.',
        c: 'Let a spill dry out for a day.',
      },
      noheat: {
        t: 'Oven won\'t heat',
        s: ['bake'],
        u: 'A weak bake igniter.',
        c: 'Look through the floor slots: glow but no flame?',
      },
      temp: {
        t: 'Bakes too hot or cold',
        s: ['sensor', 'gasket'],
        u: 'A drifted sensor or a leaking gasket.',
        c: 'Check with an oven thermometer.',
      },
      conv: {
        t: 'Convection noisy or uneven',
        s: ['fan'],
        u: 'The convection fan motor.',
        c: 'Note if bake and broil still work.',
      },
      door: {
        t: 'Door won\'t close or unlock',
        s: ['hinge', 'door'],
        u: 'Worn hinges or the self-clean lock.',
        c: 'Don\'t force a locked door after self-clean.',
      },
    },
  },
};
