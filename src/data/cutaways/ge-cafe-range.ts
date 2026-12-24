// GE Café 36-inch professional dual-fuel range (gas cooktop, electric convection oven). Two generated
// pictures: the front with the oven door open (served x 110–920, y 190–1000) and the cooktop with the top
// lifted off on a bench (served x 20–1000, y 60–950). Prices from brands/ge-cafe-stove-repair (owner
// ruling 2026-12-23). The open cooktop picture shows five burner bases; models run four to six.
// Logos left as generated (photo-pipeline §6).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const geCafeRange: CutawayData = {
  slug: 'ge-cafe-range',
  scope: 'gcr',
  imgPrefix: 'ge-cafe-range',
  figLabel: 'FIG. 01 · GE Café dual-fuel range: the front with the oven open, and the cooktop with the top lifted off',
  views: [
    {
      key: 'front', label: 'Front · oven open',
      alt: 'A 36-inch stainless professional dual-fuel range with brass knobs and a brass handle in a white kitchen: six burners under black cast-iron grates, a row of knobs with a small display in the middle, and the oven door open showing two racks, a round convection fan on the back wall, a broil element glowing at the top, a thin temperature sensor at the upper left and the door gasket around the opening.',
      baseImage: '/images/guides/ge-cafe-range/cutaway-front',
      baseSize: [1215, 1215],
      viewBox: [110, 190, 810, 810],
      hidden: [
        { id: 'pConv', d: 'M512,580 C420,560 300,600 260,680 M512,580 C600,560 720,600 770,680' },
      ],
      flows: [
        { id: 'fConv', cls: 'hot', href: 'pConv' },
      ],
      shapes: [
        '<polygon data-part="burners" points="170,204 856,204 856,296 170,296"/>',
        '<polygon data-part="knobs" points="188,362 444,362 444,422 188,422"/>',
        '<polygon data-part="knobs" points="574,362 838,362 838,422 574,422"/>',
        '<polygon data-part="display" points="464,358 560,358 560,416 464,416"/>',
        '<polygon data-part="broil" points="286,490 740,490 740,512 286,512"/>',
        '<polygon data-part="sensor" points="244,516 436,516 436,560 244,560"/>',
        '<polygon data-part="convfan" points="440,514 586,514 586,654 440,654"/>',
        '<polygon data-part="racks" points="224,560 800,560 800,746 224,746"/>',
        '<polygon data-part="gasket" points="200,480 830,480 830,500 220,500 220,790 200,790"/>',
        '<polygon data-part="gasket" points="810,500 830,500 830,800 810,800"/>',
        '<polygon data-part="hinge" points="170,776 196,776 196,816 170,816"/>',
        '<polygon data-part="hinge" points="830,776 856,776 856,816 830,816"/>',
      ].join('\n'),
      anchor: {
        burners: [513, 250], knobs: [316, 392], display: [512, 387], broil: [513, 501], sensor: [340, 538],
        convfan: [513, 584], racks: [512, 653], gasket: [210, 640], hinge: [183, 796],
      },
    },
    {
      key: 'top', label: 'Cooktop · top off',
      alt: 'A professional gas range cooktop with the grates and top panel lifted off on a workbench: round aluminum burner bases with white ceramic spark igniters and wires, a steel gas manifold pipe across the front with a brass burner valve at each knob position, flexible gas tubes from the valves to the burners, a black spark module box in the middle and a gas pressure regulator at the back.',
      baseImage: '/images/guides/ge-cafe-range/cutaway-top',
      baseSize: [1470, 1335],
      viewBox: [20, 60, 980, 890],
      hidden: [
        { id: 'pGas', d: 'M640,280 C600,360 560,420 520,470 M80,440 C300,560 520,700 760,830' },
      ],
      flows: [
        { id: 'fGas', cls: 'cold', href: 'pGas' },
      ],
      shapes: [
        '<polygon data-part="burnerbase" points="340,192 486,192 486,302 340,302"/>',
        '<polygon data-part="burnerbase" points="190,322 356,322 356,444 190,444"/>',
        '<polygon data-part="burnerbase" points="740,366 910,366 910,504 740,504"/>',
        '<polygon data-part="burnerbase" points="626,536 804,536 804,694 626,694"/>',
        '<polygon data-part="igniter" points="466,396 548,396 548,454 466,454"/>',
        '<polygon data-part="manifold" points="40,396 92,396 800,808 790,850 30,430"/>',
        '<polygon data-part="valves" points="40,450 120,450 720,830 690,880 140,580 40,500"/>',
        '<polygon data-part="module" points="386,478 522,478 522,592 386,592"/>',
        '<polygon data-part="regulator" points="588,228 694,228 694,326 588,326"/>',
        '<polygon data-part="tubes" points="560,300 740,350 720,420 580,520 540,500 640,380"/>',
      ].join('\n'),
      anchor: {
        burnerbase: [413, 247], igniter: [507, 425], manifold: [420, 620], valves: [400, 680], module: [454, 535],
        regulator: [641, 277], tubes: [640, 410],
      },
    },
  ],
  controls: { start: 'Cook', steam: 'Oven won\'t heat', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Gas' },
    { cls: 'h', text: 'Heat' },
  ],
  idle: 'Tap any part on either picture, or cook and follow the gas to the burners and the heat around the oven.',
  lead: 'Two walk-throughs: how a dual-fuel Café cooks, and the order our techs check an oven that won\'t heat.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see three parts after years without care.',
  },
  scale: {
    part: 'burners',
    on: 'Years-later mode: tap a burner, the convection fan or the door gasket to see good next to years without care.',
    off: 'Back to a well-kept range.',
  },
  negParts: ['burners', 'convfan', 'gasket'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    burners: 'Ports crusted with burned-on food, the cap off its seat and a dirty igniter. The burner clicks and won\'t light, or lights uneven.',
    convfan: 'A fan cover coated in baked-on grease. Air moves less and convection bakes come out uneven.',
    gasket: 'A flattened, torn door gasket. Heat leaks out, the oven runs long and the knobs above get hot.',
  },
  parts: {
    burners: {
      c: 'Cooktop · you can check',
      n: 'Burners and caps',
      b: 'Sealed gas burners under the grates. Each cap sits on a base with a ring of ports.',
      w: 'Clicks and won\'t light: seat the cap and clean the ports with a pin. A new cap is $100 to $180.',
    },
    knobs: {
      c: 'Controls · you can check',
      n: 'Burner and oven knobs',
      b: 'Each burner knob turns a gas valve and fires the igniters. The oven knob sets the bake mode.',
      w: 'A knob that clicks after the burner is lit points at a wet or worn switch behind it.',
    },
    display: {
      c: 'Controls · technician',
      n: 'Display and board',
      b: 'Sets the oven temperature and runs the elements and the convection fan.',
      w: 'A blank or frozen display: control board $420 to $600. Wi-Fi module $260 to $400.',
    },
    broil: {
      c: 'Heat · technician',
      n: 'Broil element',
      b: 'Across the top of the oven. Used for broiling and to help preheat.',
      w: 'Doesn\'t glow, or has a blister or break: replacement in the same range as the bake element.',
    },
    sensor: {
      c: 'Control · technician',
      n: 'Temperature sensor',
      b: 'A thin probe at the upper back. Tells the board how hot the oven is.',
      w: 'An oven that runs hot or cold against a thermometer: $200 to $300.',
    },
    convfan: {
      c: 'Heat · technician',
      n: 'Convection fan and element',
      b: 'A fan behind the round cover moves hot air around the oven. A ring element behind it heats on convection modes.',
      w: 'A grind or no air on convection: fan motor $300 to $460, element $300 to $440.',
    },
    racks: {
      c: 'Oven · you can check',
      n: 'Racks and bake element',
      b: 'The bake element sits hidden under the oven floor on most Café ovens.',
      w: 'Bake doesn\'t heat but broil does: bake element $260 to $400.',
    },
    gasket: {
      c: 'Seal · you can check',
      n: 'Door gasket',
      b: 'The woven seal around the oven opening.',
      w: 'Torn or flattened, it leaks heat. Replacement $160 to $240.',
    },
    hinge: {
      c: 'Door · technician',
      n: 'Door hinges',
      b: 'Carry a heavy door and hold it against the gasket.',
      w: 'A door that drops open or won\'t close flat: hinges.',
    },
    burnerbase: {
      c: 'Gas · technician',
      n: 'Burner base and orifice',
      b: 'Gas enters each burner base through a small orifice and mixes with air.',
      w: 'A weak or lazy flame after a spill: the orifice. $140 to $220 per burner.',
    },
    igniter: {
      c: 'Ignition · technician',
      n: 'Spark igniters',
      b: 'A white ceramic igniter beside each burner sparks when any knob turns.',
      w: 'One burner won\'t spark, or a cracked ceramic: igniter $160 to $260.',
    },
    module: {
      c: 'Ignition · technician',
      n: 'Spark module',
      b: 'Sends the spark to every igniter.',
      w: 'No burner sparks, or they click nonstop after a spill dries: $220 to $340.',
    },
    manifold: {
      c: 'Gas · technician',
      n: 'Gas manifold',
      b: 'The pipe across the front that feeds every burner valve.',
      w: 'Smell gas? Leave the house and call the gas company from outside.',
    },
    valves: {
      c: 'Gas · technician',
      n: 'Burner valves',
      b: 'One behind each knob. Opens and meters the gas to its burner.',
      w: 'A knob that turns hard or a flame that won\'t turn down: valve $260 to $400.',
    },
    regulator: {
      c: 'Gas · technician',
      n: 'Pressure regulator',
      b: 'Holds the gas pressure steady for all the burners.',
      w: 'Every flame low at once points here, or at the supply.',
    },
    tubes: {
      c: 'Gas · technician',
      n: 'Burner tubes',
      b: 'Carry gas from each valve to its burner.',
      w: 'Left to us. Any gas work ends with a leak test.',
    },
  },
  brew: [
    {
      t: `Turn a ${t('knobs', 'knob')}: its ${t('valves', 'valve')} opens and gas runs from the ${t('manifold', 'manifold')}.`,
      cool: ['knobs', 'valves', 'manifold', 'regulator'], flows: ['fGas'], view: 'top',
      s: 'The regulator holds the pressure steady.',
    },
    {
      t: `The ${t('module', 'spark module')} fires the ${t('igniter', 'igniters')} and the gas lights at the ${t('burnerbase', 'burner')}.`,
      sc: 'Clogged ports: it clicks and won\'t catch.',
      glow: ['igniter', 'burnerbase'], cool: ['module'], view: 'top',
      s: 'All igniters click together. Only the open valve gets gas.',
      ssc: 'An uneven, yellow flame.',
    },
    {
      t: `On the oven, the ${t('display', 'board')} heats the hidden bake element and the ${t('broil', 'broil element')}.`,
      glow: ['broil', 'racks'], cool: ['display'], view: 'front',
      s: 'The oven runs on electricity.',
    },
    {
      t: `The ${t('sensor', 'sensor')} reads the heat, and on convection the ${t('convfan', 'fan')} moves it around.`,
      sc: 'A greasy fan cover: uneven bakes.',
      glow: ['convfan'], cool: ['sensor'], flows: ['fConv'], view: 'front',
      s: 'The board cycles the elements to hold the setting.',
    },
    {
      t: `The ${t('gasket', 'gasket')} holds the heat in.`,
      sc: 'A torn gasket: hot knobs and long preheats.',
      cool: ['gasket', 'hinge'], view: 'front',
      s: 'Wipe it gently; don\'t scrub it.',
    },
  ],
  steam: [
    {
      t: `First the elements: does the ${t('broil', 'broil')} glow? Does bake heat? Bake out but broil working points at the bake element under the floor.`,
      glow: ['broil', 'racks'], view: 'front',
      s: 'A quick look tells half the story.',
    },
    {
      t: `Then the ${t('sensor', 'sensor')}: an oven that heats but misses the setting.`,
      glow: ['sensor'], view: 'front',
      s: 'We check it against a thermometer.',
    },
    {
      t: `Convection only? The ${t('convfan', 'fan and its element')}.`,
      glow: ['convfan'], view: 'front',
      s: 'Listen for the fan with the door shut.',
    },
    {
      t: `Last, the ${t('display', 'board')}, after the parts it controls test good.`,
      glow: ['display'], view: 'front',
      s: 'Board last, always.',
    },
  ],
  done: {
    brew: 'Burners lit, oven at temperature. Tap any part, or see how we check an oven that won\'t heat.',
    brewsc: 'That is a range after years without care. Turn the mode off to compare.',
    steam: 'Elements, sensor, fan, board: that is the order. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Café range is doing. Red is what we check first, blue is next.',
    items: {
      nolight: {
        t: 'Burner clicks, won\'t light',
        s: ['burners', 'igniter', 'burnerbase'],
        u: 'A cap off its seat, clogged ports, or a dirty igniter.',
        c: 'Seat the cap and clean the ports, with the burner cool.',
      },
      click: {
        t: 'Keeps clicking',
        s: ['module', 'knobs'],
        u: 'Moisture after a spill, or a worn knob switch.',
        c: 'Let it dry a few hours, then try again.',
      },
      noheat: {
        t: 'Oven won\'t heat',
        s: ['racks', 'broil', 'display'],
        u: 'The bake element, the broil element, or the board.',
        c: 'Try broil: if it glows and bake doesn\'t, it is the bake element.',
      },
      temp: {
        t: 'Runs hot or cold',
        s: ['sensor', 'gasket'],
        u: 'The temperature sensor, or a leaking gasket.',
        c: 'Check with an oven thermometer before calling.',
      },
      conv: {
        t: 'Convection not working',
        s: ['convfan'],
        u: 'The convection fan or its element.',
        c: 'Listen for the fan on a convection mode.',
      },
      weak: {
        t: 'Weak or uneven flame',
        s: ['burnerbase', 'valves', 'regulator'],
        u: 'A partly blocked orifice, a valve, or low pressure.',
        c: 'If every burner is low, it may be the supply.',
      },
    },
  },
};
