// Viking Professional all-gas range (VGR family, 36-inch six-burner shown). Sealed burners lit by spark
// ignition: a gas valve behind each knob on a manifold, an ignition switch on each valve stem, a spark
// module that sparks every burner at once, a pressure regulator at the inlet. Gas oven below: a bake
// burner under the removable oven floor, lit by a glow-bar hot-surface igniter wired in series with the
// gas safety valve, an infrared broiler on the oven ceiling with its own igniter and valve, a convection
// fan on the back wall, door gasket and hinges. Prices from brands/viking-range-repair and
// viking-cooktop-repair. Ownership per factual-accuracy 1.1 (Composition Brands since February 2026).
// Three generated studio pictures with no brand marks: the range with the oven open (1024 grid,
// served x 130–900, y 70–1000), the oven bottom with the floor panel out (served x 15–1010, y 55–935)
// and the rangetop box with the burners out (served x 0–1024, y 40–1000).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const vikingRange: CutawayData = {
  slug: 'viking-range',
  scope: 'vk',
  imgPrefix: 'viking-range',
  figLabel: 'FIG. 01 · Viking all-gas range: the oven open, the oven floor out, and the rangetop opened up',
  views: [
    {
      key: 'front', label: 'Range · oven open',
      alt: 'Professional 36-inch all-gas range in brushed stainless steel with a tall backguard, six sealed burners under black cast-iron grates, six large round brushed stainless knobs, the oven door lowered flat, a black porcelain oven with two racks, a rectangular infrared broiler glowing orange on the ceiling, a round convection fan cover on the back wall and a removable oven floor.',
      baseImage: '/images/guides/viking-range/cutaway-front',
      baseSize: [1155, 1395],
      viewBox: [130, 70, 770, 930],
      hidden: [
        { id: 'pFan', d: 'M515,560 C430,600 330,640 300,700 M515,560 C600,600 700,640 730,700' },
        { id: 'pBroil', d: 'M520,500 C520,540 520,580 520,620' },
      ],
      flows: [
        { id: 'fFan', cls: 'hot', href: 'pFan' },
        { id: 'fBroil', cls: 'hot', href: 'pBroil' },
      ],
      shapes: [
        '<polygon data-part="grates" points="215,240 805,240 805,305 215,305"/>',
        '<polygon data-part="knobs" points="240,360 785,360 785,428 240,428"/>',
        '<polygon data-part="broiler" points="345,466 695,466 695,497 345,497"/>',
        '<polygon data-part="convfan" points="440,498 592,498 592,628 440,628"/>',
        '<polygon data-part="floor" points="255,690 770,690 770,762 255,762"/>',
        '<polygon data-part="gasket" points="200,778 830,778 830,802 200,802"/>',
        '<polygon data-part="hinges" points="212,738 238,738 238,798 212,798"/>',
        '<polygon data-part="hinges" points="788,738 814,738 814,798 788,798"/>',
      ].join('\n'),
      anchor: {
        grates: [510, 272], knobs: [512, 394], broiler: [520, 482], convfan: [516, 563], floor: [512, 726],
        gasket: [515, 790], hinges: [225, 768],
      },
    },
    {
      key: 'oven', label: 'Oven floor out',
      alt: 'Bottom of a gas oven with the floor panel removed: a long steel bake burner tube with a row of small ports running front to back, a gray ceramic glow-bar igniter mounted beside it, a brass orifice and a black gas safety valve with two wires at the front, and a thin temperature sensor rod running down the right side of the cavity.',
      baseImage: '/images/guides/viking-range/cutaway-oven',
      baseSize: [1493, 1320],
      viewBox: [15, 55, 995, 880],
      hidden: [
        { id: 'pGas', d: 'M455,805 C490,800 505,780 508,740 C510,600 508,400 506,170' },
        { id: 'pWire', d: 'M680,815 C760,800 830,740 840,620 C845,560 835,540 830,520' },
      ],
      flows: [
        { id: 'fGas', cls: 'cold', href: 'pGas' },
        { id: 'fWire', cls: 'vent', href: 'pWire' },
      ],
      shapes: [
        '<polygon data-part="bake" points="468,142 548,142 548,745 468,745"/>',
        '<polygon data-part="igniter" points="562,238 636,238 636,690 562,690"/>',
        '<polygon data-part="safety" points="535,748 670,748 670,842 535,842"/>',
        '<polygon data-part="ovenorifice" points="438,772 535,772 535,832 438,832"/>',
        '<polygon data-part="sensor" points="770,120 850,120 850,570 770,570"/>',
      ].join('\n'),
      anchor: {
        bake: [507, 440], igniter: [598, 465], safety: [602, 795], ovenorifice: [486, 802], sensor: [810, 345],
      },
    },
    {
      key: 'top', label: 'Rangetop · burners out',
      alt: 'Box of a gas rangetop seen from above with the grates, burners and pans lifted out: six round burner bases with brass orifices on bent aluminum tubes, a steel manifold pipe along the front with a brass valve and a small white ignition switch behind each knob, one black spark module box at the back with white wires running to every burner, and a gas pressure regulator on the inlet pipe at the rear.',
      baseImage: '/images/guides/viking-range/cutaway-top',
      baseSize: [1536, 1440],
      viewBox: [0, 40, 1024, 960],
      hidden: [
        { id: 'pIn', d: 'M980,300 C900,280 760,230 660,215 C600,230 560,300 520,360' },
        { id: 'pMan', d: 'M140,430 C330,500 520,570 740,650' },
      ],
      flows: [
        { id: 'fIn', cls: 'cold', href: 'pIn' },
        { id: 'fMan', cls: 'cold', href: 'pMan' },
      ],
      shapes: [
        '<polygon data-part="regulator" points="620,160 702,160 702,240 620,240"/>',
        '<polygon data-part="module" points="540,262 722,262 722,380 540,380"/>',
        '<polygon data-part="manifold" points="140,404 760,620 740,700 120,470"/>',
        '<polygon data-part="valve" points="92,462 150,462 150,522 92,522"/>',
        '<polygon data-part="valve" points="172,488 232,488 232,548 172,548"/>',
        '<polygon data-part="valve" points="258,522 318,522 318,582 258,582"/>',
        '<polygon data-part="valve" points="348,560 408,560 408,620 348,620"/>',
        '<polygon data-part="valve" points="440,598 500,598 500,658 440,658"/>',
        '<polygon data-part="valve" points="532,634 592,634 592,694 532,694"/>',
        '<polygon data-part="valve" points="632,672 700,672 700,732 632,732"/>',
        '<polygon data-part="switch" points="128,430 176,430 176,472 128,472"/>',
        '<polygon data-part="switch" points="204,456 252,456 252,498 204,498"/>',
        '<polygon data-part="switch" points="292,494 336,494 336,534 292,534"/>',
        '<polygon data-part="switch" points="386,530 430,530 430,570 386,570"/>',
        '<polygon data-part="switch" points="472,566 512,566 512,604 472,604"/>',
        '<polygon data-part="switch" points="556,604 598,604 598,642 556,642"/>',
        '<polygon data-part="switch" points="650,644 694,644 694,684 650,684"/>',
        '<polygon data-part="burnerbase" points="325,285 455,285 455,355 325,355"/>',
        '<polygon data-part="burnerbase" points="236,396 366,396 366,470 236,470"/>',
        '<polygon data-part="burnerbase" points="446,462 576,462 576,540 446,540"/>',
        '<polygon data-part="burnerbase" points="527,355 660,355 660,440 527,440"/>',
        '<polygon data-part="burnerbase" points="756,430 896,430 896,516 756,516"/>',
        '<polygon data-part="burnerbase" points="670,545 822,545 822,630 670,630"/>',
        '<polygon data-part="knobs" points="45,585 710,815 700,905 38,650"/>',
      ].join('\n'),
      anchor: {
        regulator: [661, 200], module: [631, 321], manifold: [440, 552], valve: [470, 628], switch: [492, 585],
        burnerbase: [511, 500], knobs: [370, 740],
      },
    },
  ],
  controls: { start: 'Light it up', steam: 'Oven won\'t heat', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Gas' },
    { cls: 'h', text: 'Oven heat' },
    { cls: 'v', text: 'Igniter current' },
  ],
  idle: 'Tap any part on any of the three pictures, or light it up and follow the gas from the regulator to a burner, then to the oven.',
  lead: 'Two walk-throughs: how a Viking gas range lights its burners and its oven, and the chain behind the most common gas-oven call, an oven that won\'t heat.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years of hard cooking.',
  },
  scale: {
    part: 'igniter',
    on: 'Years-later mode: tap the oven igniter, a burner, the broiler or the door gasket to see good next to years of hard cooking.',
    off: 'Back to a well-kept range.',
  },
  negParts: ['igniter', 'burnerbase', 'broiler', 'gasket'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    igniter: 'An old glow-bar igniter: dull, cracked, glowing faintly in one spot. It still glows, but it no longer draws enough current to open the gas valve.',
    burnerbase: 'Ports packed with burnt grease, a cap sitting crooked and a grimy electrode. It clicks and clicks, or lights on one side only.',
    broiler: 'An infrared broiler with cracked tiles and grease baked on. It glows in patches and the broil runs weak and uneven.',
    gasket: 'A door gasket flattened and torn at the corner. Heat escapes and the oven struggles to hold temperature.',
  },
  parts: {
    grates: {
      c: 'Cooktop · you can check',
      n: 'Cast-iron grates',
      b: 'Heavy black cast-iron grates over the burners, continuous so pots slide across.',
      w: 'Soak and scrub them. A grate set back crooked can hold a burner cap off its seat.',
    },
    knobs: {
      c: 'Controls',
      n: 'Burner and oven knobs',
      b: 'Each burner knob turns a gas valve and closes an ignition switch on its stem. The oven knob runs the oven thermostat.',
      w: 'If clicking starts when you touch one particular knob, tell us which. It points at that knob\'s switch.',
    },
    broiler: {
      c: 'Oven heat · technician',
      n: 'Infrared broiler',
      b: 'A flat ceramic burner on the oven ceiling that glows orange and broils with radiant heat. It has its own igniter and valve.',
      w: 'Broil won\'t light while bake works: the broiler igniter or its valve. Cracked or grease-clogged tiles glow in patches.',
    },
    convfan: {
      c: 'Oven heat · technician',
      n: 'Convection fan',
      b: 'A fan behind the round cover on the back wall that moves the hot air around the racks.',
      w: 'Convection browning one way while plain bake is even, or a grinding sound in convection, points at the fan.',
    },
    floor: {
      c: 'Oven · you can check',
      n: 'Removable oven floor',
      b: 'A porcelain panel that covers the bake burner and spreads its heat. The slot at the back lets the flame breathe.',
      w: 'Never cover it with foil. Foil blocks the flame and the heat, and can make the oven heat unevenly or not at all.',
    },
    gasket: {
      c: 'Oven · you can check',
      n: 'Door gasket',
      b: 'The woven seal around the oven opening that keeps the heat in.',
      w: 'Flattened or torn at a corner, the oven leaks heat and runs long. Don\'t scrub it; it frays.',
    },
    hinges: {
      c: 'Oven · technician',
      n: 'Door hinges',
      b: 'Spring hinges that carry the door. Viking range doors are heavy.',
      w: 'A door that sags or won\'t close flush has a worn hinge. We replace them as a pair.',
    },
    bake: {
      c: 'Oven heat · technician',
      n: 'Bake burner',
      b: 'A steel tube under the oven floor with a row of small ports. This is the oven\'s main heat.',
      w: 'Rarely fails itself. A weak, yellow or lifting flame usually means the orifice or the air shutter, not the tube.',
    },
    igniter: {
      c: 'Oven ignition · technician',
      n: 'Oven igniter (glow bar)',
      b: 'A ceramic bar beside the burner. It glows white-hot, and the current it draws is what opens the gas safety valve.',
      w: 'The most common gas-oven failure. As it ages it still glows but can\'t draw enough to open the valve, so the oven heats slowly or not at all. Igniter typically $150 to $240.',
    },
    safety: {
      c: 'Oven gas · technician',
      n: 'Gas safety valve',
      b: 'Wired in series with the igniter. It only opens once the igniter is hot enough, so gas never flows without a flame to light it.',
      w: 'If a new igniter doesn\'t fix it, the valve is next. Gas work stays with a technician.',
    },
    ovenorifice: {
      c: 'Oven gas · technician',
      n: 'Oven orifice',
      b: 'The brass jet that meters gas into the bake burner. Sized for natural gas or propane.',
      w: 'The wrong size after a conversion, or a partly blocked one, gives a lazy yellow flame and a slow oven.',
    },
    sensor: {
      c: 'Oven · technician',
      n: 'Temperature sensor',
      b: 'The rod in the cavity that tells the oven how hot it is, so it can cycle the burner on and off.',
      w: 'Sensor drift makes the oven run hot or cold against the dial. We check it with our own thermometer before changing anything.',
    },
    regulator: {
      c: 'Gas · technician',
      n: 'Gas pressure regulator',
      b: 'At the inlet at the back. Holds a steady pressure for every burner and the oven.',
      w: 'Weak flames on every burner at once point at the supply or the regulator, not at six burners.',
    },
    module: {
      c: 'Ignition · technician',
      n: 'Spark module',
      b: 'Makes the high-voltage spark. Turning any one knob tells it to spark at every burner, which is why they all click together.',
      w: 'No spark anywhere, or sparking that won\'t stop with every knob off. Typically $285 to $425 on Viking gas tops, but test the switches first: replacing the module first is the common, expensive mistake.',
    },
    manifold: {
      c: 'Gas',
      n: 'Gas manifold',
      b: 'The pipe along the front that feeds gas to every valve.',
      w: 'Smell gas with the knobs off? Leave the range alone, get everyone out, and call the gas company from outside.',
    },
    valve: {
      c: 'Gas · technician',
      n: 'Burner valves',
      b: 'One brass valve behind each knob. The knob sets how much gas goes to that burner.',
      w: 'One burner that won\'t open, or a flame that stays weak on one burner only: that burner\'s valve and orifice.',
    },
    switch: {
      c: 'Ignition · technician',
      n: 'Ignition switches',
      b: 'A small switch on each valve stem. Turn a knob to light and its switch tells the module to fire.',
      w: 'A switch wetted by a spill or cleaning, or one that has failed, keeps the module sparking. Typically $95 to $145.',
    },
    burnerbase: {
      c: 'Burner · you can check',
      n: 'Burners and electrodes',
      b: 'Each burner base with its orifice, cap and white spark electrode. The cap\'s notch lines up with the electrode.',
      w: 'Clicks but won\'t light: reseat the cap with the notch on the electrode, dry a wet burner, clear the ports. Electrode typically $85 to $135.',
    },
  },
  brew: [
    {
      t: `Gas enters through the ${t('regulator', 'regulator')} and fills the ${t('manifold', 'manifold')} behind the knobs.`,
      cool: ['regulator', 'manifold'], flows: ['fIn', 'fMan'], view: 'top',
      s: 'Steady pressure for six burners and the oven.',
    },
    {
      t: `Turn a ${t('knobs', 'knob')}: its ${t('valve', 'valve')} opens and its ${t('switch', 'switch')} wakes the ${t('module', 'spark module')}.`,
      glow: ['module'], cool: ['knobs', 'valve', 'switch'], view: 'top',
      s: 'Every burner clicks at once. That is normal.',
    },
    {
      t: `Gas reaches the ${t('burnerbase', 'burner')} and lights off the electrode.`,
      sc: 'Clogged ports and a crooked cap: one side lights, or nothing does.',
      glow: ['burnerbase'], view: 'top',
      s: 'Clicking that won\'t stop once it\'s lit points at a wet burner or one knob\'s switch.',
    },
    {
      t: `Set the oven: the ${t('igniter', 'glow-bar igniter')} heats up under the floor.`,
      sc: 'An old igniter glows, but faintly.',
      glow: ['igniter'], flows: ['fWire'], view: 'oven',
      s: 'It takes a minute or so to get hot enough.',
      ssc: 'Not enough current: the valve never opens.',
    },
    {
      t: `Its current opens the ${t('safety', 'safety valve')}, gas flows through the ${t('ovenorifice', 'orifice')} and the ${t('bake', 'bake burner')} lights off the igniter.`,
      glow: ['bake', 'safety'], flows: ['fGas'], view: 'oven',
      s: 'The sensor cycles it on and off to hold the temperature.',
    },
    {
      t: `Up top the ${t('broiler', 'infrared broiler')} glows for broiling, and the ${t('convfan', 'convection fan')} moves the heat around.`,
      sc: 'Cracked broiler tiles and a flat gasket: uneven heat that leaks out.',
      glow: ['broiler'], cool: ['convfan', 'gasket'], flows: ['fFan', 'fBroil'], view: 'front',
      s: 'Don\'t line the oven floor with foil.',
    },
  ],
  steam: [
    {
      t: `Years of cycles wear the ${t('igniter', 'oven igniter')}. It still glows orange.`,
      glow: ['igniter'], view: 'oven',
      s: 'Everything looks fine through the floor slot.',
    },
    {
      t: `But it now draws too little current to fully open the ${t('safety', 'safety valve')}.`,
      glow: ['igniter', 'safety'], view: 'oven',
      s: 'The valve stays shut, or opens late.',
    },
    {
      t: `The oven takes forever to preheat, or never lights. The ${t('broiler', 'broiler')} may still work on its own igniter.`,
      glow: ['broiler'], cool: ['bake'], view: 'front',
      s: 'The cooktop is fine too. It uses spark, not a glow bar.',
    },
    {
      t: `Our tech pulls the ${t('floor', 'oven floor')} and measures the igniter\'s current against the valve\'s spec.`,
      cool: ['floor', 'igniter'], view: 'oven',
      s: 'A glow test alone doesn\'t prove an igniter is good.',
    },
    {
      t: `New ${t('igniter', 'igniter')} in, and the ${t('bake', 'bake burner')} lights within a minute. If it doesn\'t, the safety valve is next.`,
      glow: ['bake'], cool: ['igniter', 'safety'], flows: ['fGas'], view: 'oven',
      s: 'Igniter typically $150 to $240.',
    },
  ],
  done: {
    brew: 'Burners lit, oven at temperature. Tap any part, or see why a Viking gas oven stops heating.',
    brewsc: 'That is a range after years of hard cooking. Turn the mode off to compare.',
    steam: 'A worn igniter is behind most gas-oven no-heat calls, then the safety valve. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your range is doing. Red is what we check first, blue is next.',
    items: {
      noheat: {
        t: 'Oven heats slowly or not at all',
        s: ['igniter', 'safety', 'ovenorifice'],
        u: 'An aging igniter that glows but can\'t open the gas safety valve, then the valve itself.',
        c: 'Check that the range has power: a gas Viking still needs electricity for the igniter.',
      },
      broil: {
        t: 'Broiler won\'t light',
        s: ['broiler', 'safety'],
        u: 'The broiler\'s own igniter and valve.',
        c: 'If bake works and broil doesn\'t, it\'s the broiler circuit, not the gas supply.',
      },
      clicking: {
        t: 'Keeps clicking after lighting',
        s: ['burnerbase', 'switch', 'module'],
        u: 'Moisture at the burner, a shorted ignition switch on one valve, then the spark module.',
        c: 'Lift the caps and give the burners a few hours to dry. Note which knob starts it.',
      },
      nolight: {
        t: 'Clicks but won\'t light',
        s: ['burnerbase', 'valve'],
        u: 'Cap not seated with its notch on the electrode, a wet or greasy burner, a blocked port, then the electrode.',
        c: 'Reseat each cap flat and lined up with its electrode.',
      },
      nospark: {
        t: 'No click on any burner',
        s: ['module', 'switch'],
        u: 'No power to the range, then the spark module.',
        c: 'Check the breaker and the outlet behind the range.',
      },
      weak: {
        t: 'Weak flame',
        s: ['valve', 'regulator', 'burnerbase'],
        u: 'On one burner: its valve and orifice. On every burner: the supply or the regulator.',
        c: 'Make sure the gas shutoff behind the range is fully open.',
      },
      temp: {
        t: 'Oven runs hot or cold',
        s: ['sensor', 'gasket', 'hinges'],
        u: 'Sensor drift, the convection fan, the door gasket and hinges letting heat out.',
        c: 'Test with an oven thermometer on plain bake and look at the gasket corners.',
      },
      door: {
        t: 'Door sags or won\'t close',
        s: ['hinges', 'gasket'],
        u: 'Worn door hinges; Viking doors are heavy.',
        c: 'Don\'t lean on the open door; it speeds up hinge wear.',
      },
    },
  },
};
