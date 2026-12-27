// Wolf dual fuel range (DF family, 36-inch six-burner shown). Layout: six dual-stacked sealed burners
// under continuous cast-iron grates, a brass upper ring for high heat and a separate lower simmer ring,
// each with its own orifice, a spark electrode at each burner. Under the rangetop: the gas valves on a
// manifold behind the red knobs, an ignition switch on each valve stem, spark modules behind the
// manifold, and the pressure regulator at the gas inlet. Electric convection oven below: cobalt blue
// porcelain cavity, two full-height convection fans in the back corners, broil element on the ceiling,
// bake element hidden under the floor, temperature probe (RTD) on the rear wall, self-clean latch at the
// top of the opening, door gasket and hinges, oven knob on the right, model/serial label behind the kick
// panel. Prices, codes and part numbers from brands/wolf-range-repair, wolf-oven-repair and
// wolf-cooktop-repair.
// Three generated studio pictures with no brand marks: the range with the oven door open (1024 grid,
// served x 40–985, y 35–1000), the rangetop box with the burners lifted out (served x 40–990,
// y 150–880) and one burner exploded (served x 140–885, y 55–950).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const wolfRange: CutawayData = {
  slug: 'wolf-range',
  scope: 'wr',
  imgPrefix: 'wolf-range',
  figLabel: 'FIG. 01 · Wolf dual fuel range: the oven open, the rangetop opened up, and one burner taken apart',
  views: [
    {
      key: 'front', label: 'Range · oven open',
      alt: 'Professional 36-inch stainless dual fuel range with six burners under black cast-iron continuous grates, seven red knobs across the front panel, the oven door lowered flat, a cobalt blue porcelain oven cavity with two racks, a tall convection fan cover in each back corner, a coiled broil element across the ceiling, a thin temperature probe on the rear wall, a latch slot at the top of the opening, a gray woven gasket on the door and a stainless kick panel at the bottom.',
      baseImage: '/images/guides/wolf-range/cutaway-front',
      baseSize: [1418, 1448],
      viewBox: [40, 35, 945, 965],
      hidden: [
        { id: 'pFan', d: 'M325,460 C380,520 440,560 512,565 C590,560 640,520 680,460' },
        { id: 'pBake', d: 'M230,705 C380,700 640,700 800,705' },
      ],
      flows: [
        { id: 'fFan', cls: 'hot', href: 'pFan' },
        { id: 'fBake', cls: 'hot', href: 'pBake' },
      ],
      shapes: [
        '<polygon data-part="grates" points="40,72 880,62 880,165 40,185"/>',
        '<polygon data-part="knobs" points="170,258 765,258 765,332 170,332"/>',
        '<polygon data-part="ovenknob" points="786,242 870,242 870,328 786,328"/>',
        '<polygon data-part="board" points="130,198 912,198 912,248 130,248"/>',
        '<polygon data-part="latch" points="462,342 552,342 552,368 462,368"/>',
        '<polygon data-part="broil" points="298,385 725,385 725,420 298,420"/>',
        '<polygon data-part="convfan" points="260,422 388,422 388,582 260,582"/>',
        '<polygon data-part="convfan" points="614,422 744,422 744,582 614,582"/>',
        '<polygon data-part="probe" points="488,395 534,395 534,500 488,500"/>',
        '<polygon data-part="bake" points="215,680 815,680 815,728 215,728"/>',
        '<polygon data-part="gasket" points="150,815 890,815 885,865 155,865"/>',
        '<polygon data-part="hinges" points="150,712 182,712 182,770 150,770"/>',
        '<polygon data-part="hinges" points="846,712 878,712 878,770 846,770"/>',
        '<polygon data-part="kickpanel" points="70,885 975,885 975,925 70,925"/>',
      ].join('\n'),
      anchor: {
        grates: [460, 120], knobs: [460, 295], ovenknob: [828, 285], board: [520, 222], latch: [507, 355],
        broil: [512, 402], convfan: [324, 502], probe: [511, 448], bake: [515, 704], gasket: [520, 850],
        hinges: [166, 741], kickpanel: [520, 905],
      },
    },
    {
      key: 'top', label: 'Rangetop · burners out',
      alt: 'Box of a gas rangetop seen from above with the grates, burners and pans lifted out: six round burner bases with brass orifices connected by bent aluminum tubes, a steel manifold pipe running along the front with six brass gas valves, a small white ignition switch on each valve stem, red knobs on the front, four small black spark modules on a plate at the back with white wires, and a black gas pressure regulator on the inlet pipe at the rear right.',
      baseImage: '/images/guides/wolf-range/cutaway-top',
      baseSize: [1425, 1095],
      viewBox: [40, 150, 950, 730],
      hidden: [
        { id: 'pGas', d: 'M905,380 C915,500 880,620 800,635 C620,600 420,545 200,470' },
        { id: 'pTube', d: 'M520,592 C500,560 510,530 515,515' },
      ],
      flows: [
        { id: 'fGas', cls: 'cold', href: 'pGas' },
        { id: 'fTube', cls: 'cold', href: 'pTube' },
      ],
      shapes: [
        '<polygon data-part="regulator" points="818,300 890,300 890,380 818,380"/>',
        '<polygon data-part="module" points="455,240 790,240 790,350 455,350"/>',
        '<polygon data-part="manifold" points="185,455 230,455 830,610 820,655 780,650 200,500"/>',
        '<polygon data-part="valve" points="150,470 235,470 235,520 150,520"/>',
        '<polygon data-part="valve" points="255,505 330,505 330,550 255,550"/>',
        '<polygon data-part="valve" points="365,535 440,535 440,590 365,590"/>',
        '<polygon data-part="valve" points="485,565 560,565 560,620 485,620"/>',
        '<polygon data-part="valve" points="595,605 675,605 675,660 595,660"/>',
        '<polygon data-part="valve" points="720,640 795,640 795,695 720,695"/>',
        '<polygon data-part="switch" points="195,505 235,505 235,545 195,545"/>',
        '<polygon data-part="switch" points="296,535 336,535 336,575 296,575"/>',
        '<polygon data-part="switch" points="410,565 450,565 450,605 410,605"/>',
        '<polygon data-part="switch" points="525,600 565,600 565,640 525,640"/>',
        '<polygon data-part="switch" points="640,640 680,640 680,680 640,680"/>',
        '<polygon data-part="switch" points="765,680 805,680 805,720 765,720"/>',
        '<polygon data-part="orifice" points="345,300 415,300 415,355 345,355"/>',
        '<polygon data-part="orifice" points="270,415 340,415 340,475 270,475"/>',
        '<polygon data-part="orifice" points="480,475 555,475 555,535 480,535"/>',
        '<polygon data-part="orifice" points="552,345 625,345 625,405 552,405"/>',
        '<polygon data-part="orifice" points="765,405 840,405 840,465 765,465"/>',
        '<polygon data-part="orifice" points="705,535 785,535 785,595 705,595"/>',
        '<polygon data-part="knobs" points="100,590 760,780 745,850 95,650"/>',
      ].join('\n'),
      anchor: {
        regulator: [854, 340], module: [622, 295], manifold: [505, 548], valve: [522, 592],
        switch: [545, 620], orifice: [517, 505], knobs: [430, 720],
      },
    },
    {
      key: 'burner', label: 'One burner · taken apart',
      alt: 'One dual-stacked sealed gas burner taken apart in a vertical stack: a black cast-iron grate section on top, a round black porcelain burner cap, a wide brass upper burner ring with a circle of flame ports, a smaller brass lower simmer ring, the burner base on a round stainless burner pan with a white ceramic spark electrode beside it, and at the bottom two small brass gas orifices on a short tube.',
      baseImage: '/images/guides/wolf-range/cutaway-burner',
      baseSize: [1118, 1343],
      viewBox: [140, 55, 745, 895],
      hidden: [
        { id: 'pUp', d: 'M455,880 C455,800 470,640 505,520' },
        { id: 'pLow', d: 'M512,880 C515,780 512,700 512,610' },
      ],
      flows: [
        { id: 'fUp', cls: 'cold', href: 'pUp' },
        { id: 'fLow', cls: 'cold', href: 'pLow' },
      ],
      shapes: [
        '<polygon data-part="grates" points="152,72 872,72 872,250 152,250"/>',
        '<polygon data-part="cap" points="325,268 698,268 698,362 325,362"/>',
        '<polygon data-part="upper" points="322,385 702,385 702,525 322,525"/>',
        '<polygon data-part="simmer" points="405,545 618,545 618,628 405,628"/>',
        '<polygon data-part="base" points="258,650 605,650 605,700 760,700 760,822 258,822"/>',
        '<polygon data-part="electrode" points="608,670 652,670 652,872 608,872"/>',
        '<polygon data-part="orifice" points="425,835 650,835 650,932 425,932"/>',
      ].join('\n'),
      anchor: {
        grates: [512, 160], cap: [512, 315], upper: [512, 455], simmer: [512, 586], base: [420, 760],
        electrode: [630, 760], orifice: [480, 880],
      },
    },
  ],
  controls: { start: 'Light a burner', steam: 'Keeps clicking', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Gas' },
    { cls: 'h', text: 'Oven heat' },
  ],
  idle: 'Tap any part on any of the three pictures, or light a burner and follow the gas from the regulator to the flame.',
  lead: 'Two walk-throughs: how a Wolf burner lights and holds a simmer, and the chain behind the burner that keeps clicking after it lights.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years of hard cooking.',
  },
  scale: {
    part: 'upper',
    on: 'Years-later mode: tap the burner ring, the electrode, the door gasket or the grates to see good next to years of hard cooking.',
    off: 'Back to a well-kept range.',
  },
  negParts: ['upper', 'electrode', 'gasket', 'grates'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    upper: 'Ports packed with boiled-over sauce and grease, and a cap sitting crooked. The flame comes out lopsided, yellow, or not at all on one side.',
    electrode: 'Grease baked onto the ceramic and a hairline crack. The spark jumps to the crack instead of the burner, so it clicks and clicks.',
    gasket: 'A door gasket flattened, frayed and torn at the corner. Heat leaks out the top of the door and the oven runs long.',
    grates: 'Porcelain chipped off the fingers with rust starting underneath. Still safe to cook on, but it keeps flaking and holds grease.',
  },
  parts: {
    grates: {
      c: 'Cooktop · you can check',
      n: 'Continuous cast-iron grates',
      b: 'Heavy porcelain-coated iron grates that run edge to edge, so a pot slides from one burner to the next.',
      w: 'Soak and scrub them; skip the self-clean oven, the heat can craze the porcelain. A grate that rocks may be sitting on a cap.',
    },
    cap: {
      c: 'Burner · you can check',
      n: 'Burner cap',
      b: 'The black porcelain disc on top of the burner. It spreads the flame out through the ports underneath.',
      w: 'A cap sitting a few millimeters off its seat is the most common cause of a burner that clicks but won\'t light. Lift it and set it back flat.',
    },
    upper: {
      c: 'Burner · you can check',
      n: 'Upper burner ring',
      b: 'The wide brass ring with the high-heat ports. On full flame both tiers burn; the upper one does the heavy lifting.',
      w: 'Boil-overs clog the ports and the flame goes yellow or patchy. Clean the ports with a straightened paper clip, never a toothpick.',
    },
    simmer: {
      c: 'Burner · technician',
      n: 'Lower simmer ring',
      b: 'A separate small ring underneath with its own orifice. Turned all the way down, only this tier burns, at a very low flame.',
      w: 'A simmer that dies or won\'t hold low usually means this tier\'s orifice or ports are partly blocked, or the valve has drifted. The high flame can still look perfect.',
    },
    base: {
      c: 'Burner',
      n: 'Burner base and pan',
      b: 'The base the rings sit on, set into a stainless pan that keeps spills out of the rangetop box.',
      w: 'Water left in the base after cleaning is the most common reason for clicking that won\'t stop. Give it a few hours with the caps off.',
    },
    electrode: {
      c: 'Ignition · technician',
      n: 'Spark electrode',
      b: 'A white ceramic post with a metal tip next to each burner. It sparks to the burner and also senses when the flame has caught.',
      w: 'Wet, greasy or cracked, it can\'t tell the flame is lit and keeps sparking. An igniter on a range typically runs $150 to $240.',
    },
    orifice: {
      c: 'Gas · technician',
      n: 'Burner orifices',
      b: 'Small brass jets that meter the gas into each burner, one for the upper ring and one for the simmer ring.',
      w: 'Sized for natural gas or propane, never both. A blocked one shows as a weak high flame or a simmer that won\'t stay lit. We clean or swap, never drill them out.',
    },
    knobs: {
      c: 'Controls',
      n: 'Burner knobs',
      b: 'The red knobs turn the gas valves. Push and turn to light; the valve opens and the ignition switch on its stem starts the spark.',
      w: 'A knob that sparks in every position, or all the burners sparking from one knob, points at that knob\'s ignition switch.',
    },
    ovenknob: {
      c: 'Controls',
      n: 'Oven knob',
      b: 'The larger red knob on the right that sets the oven mode and temperature on the electric oven.',
      w: 'The knob also shows codes. Err 00 is service mode, not a failure; Err 01 and 0E are real faults, covered below.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Oven control board',
      b: 'Behind the front panel. Reads the probe and switches the bake, broil and convection elements and the fans through relays.',
      w: 'Err 0E means a relay reads closed when it should be open: the oven heats when it shouldn\'t, or won\'t switch an element off. Quoted after the diagnostic.',
    },
    latch: {
      c: 'Oven · technician',
      n: 'Self-clean door latch',
      b: 'A motorized latch in the slot at the top of the oven opening. It locks the door for self-clean and unlocks when the oven cools.',
      w: 'Err 01: the control didn\'t sense the lock or unlock switch in time, often a stuck or heat-warped latch after a cleaning cycle.',
    },
    broil: {
      c: 'Oven heat · technician',
      n: 'Broil element',
      b: 'The coiled element across the oven ceiling, for broiling and for top heat during preheat.',
      w: 'An open spot on the coil, a blister, or no glow at all on broil. Tested with a meter before we quote it.',
    },
    convfan: {
      c: 'Oven heat · technician',
      n: 'Convection fans',
      b: 'Two tall fans in the back corners with their own elements, moving hot air across every rack.',
      w: 'If plain bake is even and convection browns one side, one fan or its element is out. Tell us which side; it narrows the fault.',
    },
    probe: {
      c: 'Oven · technician',
      n: 'Oven temperature probe (RTD)',
      b: 'The thin sensor on the rear wall that tells the board how hot the oven is.',
      w: 'A drifting probe makes the oven run hot or cold. We check it with our own thermocouple first. A Wolf probe typically runs $180 to $280.',
    },
    bake: {
      c: 'Oven heat · technician',
      n: 'Bake element',
      b: 'Hidden under the oven floor, so spills don\'t land on it. It does the bottom heat for bake.',
      w: 'An oven that takes forever to preheat or won\'t reach temperature on bake. Reached from inside the cavity, without pulling the range out.',
    },
    gasket: {
      c: 'Oven · you can check',
      n: 'Door gasket',
      b: 'The woven fiberglass seal that keeps the heat in when the door is shut.',
      w: 'Flattened, torn or missing at a corner, the oven leaks heat and runs long. Don\'t scrub it; it frays.',
    },
    hinges: {
      c: 'Oven · technician',
      n: 'Door hinges',
      b: 'Heavy spring hinges that hold the door at any angle and pull it shut against the gasket.',
      w: 'A door that drops open, won\'t sit flush or leaves a gap at the top usually has a tired hinge spring.',
    },
    kickpanel: {
      c: 'Model and serial',
      n: 'Kick panel',
      b: 'The panel at the bottom front. The model and serial label is usually behind it, or on the frame with the oven door open.',
      w: 'Send us the serial when you call. Wolf revised parts across serial ranges, so it matters as much as the model.',
    },
    valve: {
      c: 'Gas · technician',
      n: 'Burner gas valves',
      b: 'One brass valve behind each knob, on the manifold. The knob sets how much gas reaches the upper and simmer rings.',
      w: 'A valve that has drifted won\'t hold the lowest simmer. Gas work stays with a technician.',
    },
    switch: {
      c: 'Ignition · technician',
      n: 'Ignition switches',
      b: 'A small switch on each valve stem. Turning the knob to light closes it and tells the spark module to fire.',
      w: 'A shorted switch sparks nonstop even with the knob off. Wolf has revised that switch over the years, so we order it by model and serial.',
    },
    manifold: {
      c: 'Gas',
      n: 'Gas manifold',
      b: 'The steel pipe along the front that feeds gas to every valve.',
      w: 'Smell gas with every knob off? Leave the range off, open a window, and call the gas company from outside.',
    },
    module: {
      c: 'Ignition · technician',
      n: 'Spark modules',
      b: 'Behind the manifold, under the rangetop. They make the high-voltage spark for the electrodes when a switch closes.',
      w: 'Every burner dead and silent, or one module stuck sparking. Typically $285 to $425 on a Wolf gas rangetop.',
    },
    regulator: {
      c: 'Gas · technician',
      n: 'Gas pressure regulator',
      b: 'At the gas inlet at the back. Holds the gas at a steady pressure, set for natural gas or propane.',
      w: 'Weak, lazy flames on every burner at once point here or at the supply, not at the burners. Typically $220 to $290 on Wolf gas rangetops.',
    },
  },
  brew: [
    {
      t: `Gas comes in through the ${t('regulator', 'regulator')} and fills the ${t('manifold', 'manifold')} behind the knobs.`,
      cool: ['regulator', 'manifold'], flows: ['fGas'], view: 'top',
      s: 'Steady pressure for every burner.',
    },
    {
      t: `Push and turn a ${t('knobs', 'knob')}: the ${t('valve', 'valve')} opens and its ${t('switch', 'ignition switch')} closes.`,
      cool: ['knobs', 'valve', 'switch'], flows: ['fTube'], view: 'top',
      s: 'The switch wakes the spark module.',
    },
    {
      t: `The ${t('module', 'spark module')} fires and the ${t('electrode', 'electrode')} clicks against the burner.`,
      glow: ['module', 'electrode'], view: 'top',
      s: 'Click, click, click: that is normal for a second or two.',
    },
    {
      t: `Gas leaves the ${t('orifice', 'orifices')} and lights at the ${t('upper', 'upper ring')} and the ${t('simmer', 'simmer ring')}, spread by the ${t('cap', 'cap')}.`,
      sc: 'Clogged ports: a lopsided, yellow flame.',
      glow: ['upper', 'simmer', 'cap'], flows: ['fUp', 'fLow'], view: 'burner',
      s: 'The electrode senses the flame and the clicking stops.',
      ssc: 'A greasy electrode can\'t sense it and keeps clicking.',
    },
    {
      t: `Turn the knob all the way down: the upper ring goes out and only the ${t('simmer', 'simmer ring')} burns.`,
      cool: ['simmer'], flows: ['fLow'], view: 'burner',
      s: 'That is how a Wolf holds chocolate without scorching it.',
    },
    {
      t: `Below, the oven heats with the ${t('bake', 'bake element')}, the ${t('broil', 'broil element')} and the ${t('convfan', 'convection fans')}, watched by the ${t('probe', 'probe')}.`,
      sc: 'A tired gasket: heat escapes and the elements run longer.',
      glow: ['bake', 'broil', 'convfan'], cool: ['probe', 'board'], flows: ['fFan', 'fBake'], view: 'front',
      s: 'The board switches the elements to hold the set temperature.',
    },
  ],
  steam: [
    {
      t: `A pot boils over, or the burner gets wiped down and water sits in the ${t('base', 'burner base')}.`,
      glow: ['base', 'cap'], view: 'burner',
      s: 'Very common right after a deep clean.',
    },
    {
      t: `The ${t('electrode', 'electrode')} is wet or greasy, so it can\'t sense the flame and keeps sparking.`,
      glow: ['electrode'], view: 'burner',
      s: 'The burner is lit, but it clicks anyway.',
    },
    {
      t: `First check: caps off, let it dry a few hours, and make sure each ${t('cap', 'cap')} sits flat.`,
      cool: ['cap', 'base'], view: 'burner',
      s: 'That fixes most of these calls.',
    },
    {
      t: `Still clicking with the knob off? The ${t('switch', 'ignition switch')} on that valve has shorted.`,
      glow: ['switch'], cool: ['valve'], view: 'top',
      s: 'We order the switch by model and serial.',
    },
    {
      t: `If every switch tests good, the ${t('module', 'spark module')} is next.`,
      glow: ['module'], view: 'top',
      s: 'Spark module typically $285 to $425.',
    },
  ],
  done: {
    brew: 'Lit and holding. Tap any part, or see why a Wolf burner keeps clicking.',
    brewsc: 'That is a range after years of hard cooking. Turn the mode off to compare.',
    steam: 'Water, a crooked cap, a switch, then the module, in that order. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your range is doing. Red is what we check first, blue is next.',
    items: {
      clicking: {
        t: 'Keeps clicking after it lights',
        s: ['electrode', 'base', 'switch', 'module'],
        u: 'Moisture or grease at the electrode, a shorted ignition switch, then the spark module.',
        c: 'Caps off, dry it out for a few hours, and check the caps sit flat.',
      },
      nolight: {
        t: 'Clicks but won\'t light',
        s: ['cap', 'upper', 'electrode', 'orifice'],
        u: 'A cap off its seat, wet or dirty electrode, blocked ports, then the electrode itself.',
        c: 'Reseat the cap and clean the ports with a straightened paper clip.',
      },
      nospark: {
        t: 'No click at all',
        s: ['module', 'switch', 'knobs'],
        u: 'Power to the range, then the spark module that feeds every burner, then the switches.',
        c: 'Check the breaker and that the range is plugged in; the gas side needs power to spark.',
      },
      simmer: {
        t: 'Won\'t hold a low simmer',
        s: ['simmer', 'orifice', 'valve'],
        u: 'A clogged simmer orifice or ports on that burner, or a valve drifted out of calibration.',
        c: 'Try another burner on low. If only one fails, it\'s that burner\'s simmer tier.',
      },
      weak: {
        t: 'Weak flame on every burner',
        s: ['regulator', 'manifold'],
        u: 'Supply pressure or the regulator, not six burners at once.',
        c: 'Check that the gas shutoff behind the range is fully open.',
      },
      oventemp: {
        t: 'Oven runs hot or cold',
        s: ['probe', 'bake', 'gasket', 'board'],
        u: 'The temperature probe (RTD), a bake element, the door gasket, then the control.',
        c: 'Look for a torn gasket corner and test with an oven thermometer on bake.',
      },
      convection: {
        t: 'Convection browns one side',
        s: ['convfan', 'probe'],
        u: 'One of the two convection fans or its element is out.',
        c: 'Compare plain bake with convection; if bake is even, it\'s one fan.',
      },
      err01: {
        t: 'Err 01 or locked after self-clean',
        s: ['latch', 'board'],
        u: 'The latch switch wasn\'t sensed in time, often a stuck or heat-warped latch.',
        c: 'Let the oven cool fully before trying the door. Don\'t force it.',
      },
    },
  },
};
