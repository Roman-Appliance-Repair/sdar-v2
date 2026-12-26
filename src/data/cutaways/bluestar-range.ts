// BlueStar 36-inch all-gas range (RNB / Culinary type, six open star burners). Open burners lit by spark
// ignition: a brass valve behind each knob on a manifold, an ignition switch on each valve stem, one spark
// module, a pressure regulator at the inlet. Gas oven: a bake burner under the floor lit by a glow-bar
// igniter, an infrared broiler on the ceiling, a convection fan, and a thermostat whose sensing bulb is
// clipped inside the oven. Two generated pictures: the range with the oven open (1024 grid, served x 80–945,
// y 70–965) and the cooktop box with the grates and burner heads off (1200 grid, served x 150–1150,
// y 200–800). Prices from /brands/bluestar-stove-repair/ and /brands/bluestar-wall-oven-repair/ (the higher
// BlueStar oven figures); spark parts as on our other pro-style gas ranges. $89 diagnostic.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const bluestarRange: CutawayData = {
  slug: 'bluestar-range',
  scope: 'bsr',
  imgPrefix: 'bluestar-range',
  figLabel: 'FIG. 01 · BlueStar 36-inch all-gas range: the oven open, and the cooktop box with the burners out',
  views: [
    {
      key: 'front', label: 'Oven open',
      alt: 'A 36-inch professional all-gas range in cobalt blue enamel, six open star burners lit under black cast-iron grates, six chrome knobs, the oven door lowered: a glowing infrared broiler on the oven ceiling, a round convection fan cover on the back wall, a thermostat sensing bulb clipped on the left wall, two racks, the oven floor and the door hinges.',
      baseImage: '/images/guides/bluestar-range/cutaway-front',
      baseSize: [1298, 1343],
      viewBox: [80, 70, 865, 895],
      hidden: [
        { id: 'pFan', d: 'M512,510 C430,550 330,590 300,640 M512,510 C600,550 700,590 730,640' },
        { id: 'pBroil', d: 'M512,450 C512,480 512,510 512,540' },
      ],
      flows: [
        { id: 'fFan', cls: 'hot', href: 'pFan' },
        { id: 'fBroil', cls: 'hot', href: 'pBroil' },
      ],
      shapes: [
        '<polygon data-part="door" points="85,750 940,750 940,915 85,915"/>',
        '<polygon data-part="grates" points="150,135 875,135 875,245 150,245"/>',
        '<polygon data-part="knobs" points="185,300 840,300 840,370 185,370"/>',
        '<polygon data-part="racks" points="205,530 830,530 830,655 205,655"/>',
        '<polygon data-part="floor" points="210,660 830,660 830,740 210,740"/>',
        '<polygon data-part="broiler" points="355,415 672,415 672,450 355,450"/>',
        '<polygon data-part="convfan" points="435,450 592,450 592,575 435,575"/>',
        '<polygon data-part="bulb" points="258,418 342,418 342,508 258,508"/>',
        '<polygon data-part="gasket" points="150,768 875,768 875,790 150,790"/>',
        '<polygon data-part="hinge" points="158,705 182,705 182,768 158,768"/>',
        '<polygon data-part="hinge" points="843,705 867,705 867,768 843,768"/>',
      ].join('\n'),
      anchor: {
        door: [512, 870], grates: [512, 190], knobs: [512, 335], racks: [512, 592], floor: [520, 700], broiler: [512, 432],
        convfan: [512, 512], bulb: [300, 462], gasket: [512, 779], hinge: [170, 736],
      },
    },
    {
      key: 'top', label: 'Burners out',
      alt: 'Looking down into the cooktop box of a professional gas range with the grates and burner heads removed: six open star burner bases with white spark electrodes, a brass gas manifold across the front with six burner valves, a small ignition switch on each valve stem, wires to a black spark module on the right, and a gas pressure regulator on a yellow gas line at the back right.',
      baseImage: '/images/guides/bluestar-range/cutaway-top',
      baseSize: [1500, 900],
      viewBox: [150, 200, 1000, 600],
      hidden: [
        { id: 'pIn', d: 'M945,330 C990,420 1030,520 1050,630' },
        { id: 'pMan', d: 'M1030,630 C800,632 500,632 190,632' },
      ],
      flows: [
        { id: 'fIn', cls: 'cold', href: 'pIn' },
        { id: 'fMan', cls: 'cold', href: 'pMan' },
      ],
      shapes: [
        '<polygon data-part="burners" points="195,280 955,280 955,598 195,598"/>',
        '<polygon data-part="manifold" points="182,612 1045,612 1045,652 182,652"/>',
        '<polygon data-part="valve" points="158,652 1015,652 1015,778 158,778"/>',
        '<polygon data-part="electrode" points="318,508 348,508 348,550 318,550"/>',
        '<polygon data-part="switch" points="198,688 248,688 248,748 198,748"/>',
        '<polygon data-part="switch" points="328,688 378,688 378,748 328,748"/>',
        '<polygon data-part="switch" points="535,688 575,688 575,748 535,748"/>',
        '<polygon data-part="switch" points="662,688 702,688 702,748 662,748"/>',
        '<polygon data-part="switch" points="868,688 912,688 912,748 868,748"/>',
        '<polygon data-part="switch" points="998,688 1042,688 1042,748 998,748"/>',
        '<polygon data-part="module" points="1008,428 1142,428 1142,565 1008,565"/>',
        '<polygon data-part="regulator" points="900,280 995,280 995,395 900,395"/>',
      ].join('\n'),
      anchor: {
        burners: [575, 440], manifold: [610, 632], valve: [480, 740], electrode: [333, 529], switch: [223, 718],
        module: [1075, 496], regulator: [947, 337],
      },
    },
  ],
  controls: { start: 'Light it up', steam: 'Oven won\'t heat', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Gas' },
    { cls: 'h', text: 'Heat' },
  ],
  idle: 'Tap any part on either picture, or light it up to follow the gas from the regulator to the burners and the oven.',
  lead: 'Two walk-throughs: how a BlueStar lights and heats, and the order our techs check an oven that won\'t heat.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see the oven door gasket after years of hard cooking.',
  },
  scale: {
    part: 'gasket',
    on: 'Years-later mode: tap the door gasket to see good next to years of use.',
    off: 'Back to a well-kept range.',
  },
  negParts: ['gasket'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    gasket: 'A flattened, frayed gasket. The oven leaks heat and runs long.',
  },
  parts: {
    door: {
      c: 'Oven · you can check',
      n: 'Oven door',
      b: 'Heavy, with a spring-loaded hinge on each side.',
      w: 'Must close flush and stay shut.',
    },
    grates: {
      c: 'Cooktop · you can check',
      n: 'Cast-iron grates',
      b: 'Sit over the open burners.',
      w: 'Spills fall into the drip tray below.',
    },
    knobs: {
      c: 'Cooktop · you can check',
      n: 'Burner and oven knobs',
      b: 'Each turns a valve; the oven knob sets the thermostat.',
      w: 'Clicking from one knob points to its switch.',
    },
    racks: {
      c: 'Oven · you can check',
      n: 'Oven racks',
      b: 'Roller or flat racks.',
      w: 'Keep them off the bulb and the fan.',
    },
    floor: {
      c: 'Oven · you can check',
      n: 'Oven floor',
      b: 'Covers the bake burner.',
      w: 'Never line it with foil.',
    },
    broiler: {
      c: 'Oven · technician',
      n: 'Infrared broiler',
      b: 'Ceramic tiles glow orange to broil.',
      w: 'Won\'t light: its igniter or valve.',
    },
    convfan: {
      c: 'Oven · technician',
      n: 'Convection fan',
      b: 'Moves heat around the oven.',
      w: 'Fan motor: $420 to $680.',
    },
    bulb: {
      c: 'Controls · technician',
      n: 'Thermostat bulb',
      b: 'Senses the oven heat for the thermostat.',
      w: 'Thermostat: $340 to $540.',
    },
    gasket: {
      c: 'Oven · you can check',
      n: 'Door gasket',
      b: 'Seals the oven door.',
      w: 'Flattened or torn: heat leaks out.',
    },
    hinge: {
      c: 'Oven · technician',
      n: 'Door hinges',
      b: 'Springs hold the heavy door.',
      w: 'Sagging door: $320 to $520.',
    },
    burners: {
      c: 'Cooktop · you can check',
      n: 'Open burners',
      b: 'Star-shaped, open to the drip tray.',
      w: 'Clogged ports: a patchy flame.',
    },
    electrode: {
      c: 'Cooktop · technician',
      n: 'Spark electrode',
      b: 'Sparks to light its burner.',
      w: 'Cracked or wet: $85 to $135.',
    },
    manifold: {
      c: 'Gas · technician',
      n: 'Gas manifold',
      b: 'Carries gas to every valve.',
      w: 'Smell gas? Leave and call the gas company.',
    },
    valve: {
      c: 'Gas · technician',
      n: 'Burner valves',
      b: 'One behind each knob.',
      w: 'One weak burner: its valve or orifice.',
    },
    switch: {
      c: 'Ignition · technician',
      n: 'Ignition switches',
      b: 'Tell the module to spark.',
      w: 'Stuck clicking: $95 to $145.',
    },
    module: {
      c: 'Ignition · technician',
      n: 'Spark module',
      b: 'Sparks every burner at once.',
      w: 'No spark anywhere: $285 to $425.',
    },
    regulator: {
      c: 'Gas · technician',
      n: 'Pressure regulator',
      b: 'Holds the gas pressure steady.',
      w: 'Weak flames everywhere: $220 to $290.',
    },
  },
  brew: [
    {
      t: `Gas comes through the ${t('regulator', 'regulator')} into the ${t('manifold', 'manifold')}.`,
      cool: ['regulator', 'manifold'], flows: ['fIn', 'fMan'], view: 'top',
      s: 'Steady pressure for every burner.',
    },
    {
      t: `Turn a ${t('knobs', 'knob')}: its ${t('switch', 'switch')} wakes the ${t('module', 'spark module')}.`,
      glow: ['module'], cool: ['switch', 'valve'], view: 'top',
      s: 'Every electrode sparks; only the open burner lights.',
    },
    {
      t: `The ${t('electrode', 'electrode')} lights the ${t('burners', 'open burner')}.`,
      glow: ['burners', 'electrode'], view: 'top',
      s: 'Open burners run hotter than sealed ones.',
    },
    {
      t: `In the oven the ${t('bulb', 'thermostat bulb')} reads the heat, the ${t('broiler', 'broiler')} glows and the ${t('convfan', 'fan')} spreads it.`,
      glow: ['broiler', 'bulb'], cool: ['convfan'], flows: ['fFan', 'fBroil'], view: 'front',
      s: 'The bake burner sits under the floor.',
    },
  ],
  steam: [
    {
      t: `Start with the ${t('floor', 'oven floor')}: no foil, seated flat.`,
      cool: ['floor'], view: 'front',
      s: 'Foil on the floor smothers the bake burner.',
    },
    {
      t: `Slow or no heat: the bake igniter under the floor.`,
      glow: ['floor'], view: 'front',
      s: 'The most common gas-oven failure. Igniter $150 to $240.',
    },
    {
      t: `Heats, but wrong temperature: the ${t('bulb', 'thermostat')}.`,
      glow: ['bulb'], view: 'front',
      s: 'We check it with our own thermometer first.',
    },
    {
      t: `Broil won't light: the ${t('broiler', 'broiler')} igniter or valve.`,
      glow: ['broiler'], view: 'front',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Regulator, valves, spark, burners, oven. Tap any part, or see why a BlueStar oven stops heating.',
    brewsc: 'That is a range after years of use. Turn the mode off to compare.',
    steam: 'Floor, igniter, thermostat, broiler. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your BlueStar is doing. Red is what we check first, blue is next.',
    items: {
      click: {
        t: 'Clicks but won\'t light',
        s: ['electrode', 'burners'],
        u: 'A wet or cracked electrode, or clogged burner ports.',
        c: 'Let a wet burner dry; clear the ports.',
      },
      nonstop: {
        t: 'Keeps clicking',
        s: ['switch', 'module'],
        u: 'A wet or failed ignition switch.',
        c: 'Tell us which knob starts it.',
      },
      noheat: {
        t: 'Oven won\'t heat',
        s: ['floor'],
        u: 'The bake igniter, then the safety valve.',
        c: 'Make sure there is no foil on the floor.',
      },
      temp: {
        t: 'Oven runs hot or cold',
        s: ['bulb', 'gasket'],
        u: 'The thermostat, or heat leaking at the door.',
        c: 'Check with an oven thermometer.',
      },
      broil: {
        t: 'Broiler won\'t light',
        s: ['broiler'],
        u: 'The broiler igniter or its valve.',
        c: 'Note whether bake still works.',
      },
      weak: {
        t: 'Weak flames everywhere',
        s: ['regulator', 'manifold'],
        u: 'The supply or the regulator, not six burners.',
        c: 'Smell gas? Leave and call the gas company.',
      },
    },
  },
};
