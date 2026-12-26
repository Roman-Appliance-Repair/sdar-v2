// Dacor 36-inch dual-fuel range (Contemporary / Modernist type: gas cooktop, electric convection oven). Two
// generated pictures: the front with the oven door open (1024 grid, served x 10–1015, y 30–995) and the cooktop box
// with the top lifted off (1200 grid, served x 100–1200, y 40–860; five burner bases shown, models run four to six).
// Dacor pages give only the igniter price; the rest are the GE Café dual-fuel guide figures, spark module raised to
// the higher Thermador figure (owner rule). $89 diagnostic. Dacor: owned by Samsung since 2016.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const dacorRange: CutawayData = {
  slug: 'dacor-range',
  scope: 'dcg',
  imgPrefix: 'dacor-range',
  figLabel: 'FIG. 01 · Dacor dual-fuel range: the front with the oven open, and the cooktop with the top lifted off',
  views: [
    {
      key: 'front', label: 'Front · oven open',
      alt: 'A 36-inch stainless professional dual-fuel range: six sealed burners under black cast-iron grates, a row of knobs with a small display in the middle, and the oven door open showing two racks, a round convection fan on the back wall, the broil element glowing at the top, a thin temperature sensor at the upper left, the door gasket and the hinges.',
      baseImage: '/images/guides/dacor-range/cutaway-front',
      baseSize: [1508, 1448],
      viewBox: [10, 30, 1005, 965],
      hidden: [
        { id: 'pConv', d: 'M515,505 C420,520 300,560 250,640 M515,505 C610,520 730,560 780,640' },
      ],
      flows: [
        { id: 'fConv', cls: 'hot', href: 'pConv' },
      ],
      shapes: [
        '<polygon data-part="burners" points="105,120 920,120 920,205 105,205"/>',
        '<polygon data-part="knobs" points="130,262 440,262 440,330 130,330"/>',
        '<polygon data-part="knobs" points="588,262 895,262 895,330 588,330"/>',
        '<polygon data-part="display" points="455,264 572,264 572,328 455,328"/>',
        '<polygon data-part="racks" points="155,485 870,485 870,690 155,690"/>',
        '<polygon data-part="broil" points="285,393 742,393 742,414 285,414"/>',
        '<polygon data-part="sensor" points="226,424 292,424 292,560 226,560"/>',
        '<polygon data-part="convfan" points="435,428 597,428 597,582 435,582"/>',
        '<polygon data-part="gasket" points="130,380 900,380 900,398 150,398 150,752 130,752"/>',
        '<polygon data-part="gasket" points="880,398 900,398 900,752 880,752"/>',
        '<polygon data-part="hinge" points="106,736 126,736 126,792 106,792"/>',
        '<polygon data-part="hinge" points="898,736 918,736 918,792 898,792"/>',
      ].join('\n'),
      anchor: {
        burners: [512, 162], knobs: [285, 296], display: [513, 296], broil: [513, 403], sensor: [259, 492],
        convfan: [516, 505], racks: [512, 588], gasket: [140, 570], hinge: [116, 764],
      },
    },
    {
      key: 'top', label: 'Cooktop · top off',
      alt: 'A dual-fuel range cooktop with the grates and top panel lifted off on a workbench: sealed burner bases with white ceramic spark igniters, a brass gas manifold along the front with a valve at each knob, aluminium burner tubes, a black spark module box in the middle and a gas pressure regulator at the back.',
      baseImage: '/images/guides/dacor-range/cutaway-top',
      baseSize: [1650, 1230],
      viewBox: [100, 40, 1100, 820],
      hidden: [
        { id: 'pGas', d: 'M745,150 C690,190 640,200 610,230 M400,705 C600,620 820,520 1040,420' },
      ],
      flows: [
        { id: 'fGas', cls: 'cold', href: 'pGas' },
      ],
      shapes: [
        '<polygon data-part="burnerbase" points="250,315 422,315 422,442 250,442"/>',
        '<polygon data-part="burnerbase" points="505,295 662,295 662,405 505,405"/>',
        '<polygon data-part="burnerbase" points="668,195 812,195 812,292 668,292"/>',
        '<polygon data-part="burnerbase" points="780,310 955,310 955,432 780,432"/>',
        '<polygon data-part="burnerbase" points="312,475 522,475 522,648 312,648"/>',
        '<polygon data-part="tubes" points="595,190 705,190 720,330 802,458 762,470 690,342 600,222"/>',
        '<polygon data-part="igniter" points="402,532 442,532 442,602 402,602"/>',
        '<polygon data-part="manifold" points="392,690 1040,405 1048,442 400,728"/>',
        '<polygon data-part="valves" points="455,760 1105,478 1108,532 522,832 455,820"/>',
        '<polygon data-part="module" points="598,432 762,432 762,557 598,557"/>',
        '<polygon data-part="regulator" points="698,102 797,102 797,192 698,192"/>',
      ].join('\n'),
      anchor: {
        burnerbase: [336, 378], igniter: [422, 567], manifold: [720, 566], valves: [780, 655], module: [680, 495],
        regulator: [747, 147], tubes: [700, 330],
      },
    },
  ],
  controls: { start: 'Cook', steam: 'Oven won\'t heat', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Gas' },
    { cls: 'h', text: 'Heat' },
  ],
  idle: 'Tap any part on either picture, or cook and follow the gas to the burners and the heat around the oven.',
  lead: 'Two walk-throughs: how a dual-fuel Dacor cooks, and the order our techs check an oven that won\'t heat.',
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
      b: 'The bake element sits hidden under the oven floor on most Dacor ovens.',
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
      w: 'No burner sparks, or they click nonstop after a spill dries: $320 to $450.',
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
    label: 'FIG. 02 · Pick what your Dacor range is doing. Red is what we check first, blue is next.',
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
