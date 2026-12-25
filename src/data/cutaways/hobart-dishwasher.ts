// Hobart door-type commercial dishwasher (AM-class, high-temp with booster). Two generated pictures:
// the wash chamber with the hood up (served x 160–860, y 250–870) and the lower cabinet with the front
// panel off (1200 grid, served x 60–1180, y 200–820). Prices are labor ranges from our commercial
// dishwasher pages, pro-tier where the pages give one (owner ruling 2026-12-23); $120 commercial
// diagnostic. Logos left as generated (photo-pipeline §6).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const hobartDishwasher: CutawayData = {
  slug: 'hobart-dishwasher',
  scope: 'hbd',
  imgPrefix: 'hobart-dishwasher',
  figLabel: 'FIG. 01 · Hobart door-type dishwasher: the wash chamber with the hood up, and the lower cabinet with the panel off',
  views: [
    {
      key: 'chamber', label: 'Hood up',
      alt: 'A stainless door-type commercial dishwasher with the hood raised: an upper and a lower rotating wash arm, a blue dish rack on stainless rails between them, perforated scrap screens and a mesh scrap basket over the wash tank at the bottom, and a temperature gauge and a small control panel on the front top.',
      baseImage: '/images/guides/hobart-dishwasher/cutaway-chamber',
      baseSize: [1050, 930],
      viewBox: [160, 250, 700, 620],
      hidden: [
        { id: 'pWash', d: 'M500,780 C470,700 480,560 500,450' },
      ],
      flows: [
        { id: 'fWash', cls: 'cold', href: 'pWash' },
      ],
      shapes: [
        '<polygon data-part="upperarm" points="352,378 642,378 642,458 352,458"/>',
        '<polygon data-part="lowerarm" points="388,648 658,648 658,738 388,738"/>',
        '<polygon data-part="rack" points="368,528 658,528 658,612 368,612"/>',
        '<polygon data-part="rails" points="244,560 368,560 368,630 244,630"/>',
        '<polygon data-part="screens" points="250,720 456,720 452,842 250,842"/>',
        '<polygon data-part="basket" points="560,712 768,712 768,842 560,842"/>',
        '<polygon data-part="tank" points="456,736 560,736 560,842 456,842"/>',
        '<polygon data-part="gauge" points="568,282 620,282 620,332 568,332"/>',
        '<polygon data-part="controls" points="640,278 774,278 774,336 640,336"/>',
      ].join('\n'),
      anchor: {
        upperarm: [497, 418], lowerarm: [523, 693], rack: [513, 570], rails: [306, 595], screens: [353, 781],
        basket: [664, 777], tank: [508, 789], gauge: [594, 307], controls: [707, 307],
      },
    },
    {
      key: 'cabinet', label: 'Lower cabinet · panel off',
      alt: 'The lower cabinet of a stainless commercial dishwasher with the front panel off: a fill valve with a pressure gauge and two small chemical pumps marked detergent and rinse aid at the left, the black wash pump motor with its stainless pump housing in the middle, a drain pipe beside it, the bottom of the wash tank above, a tall stainless booster heater tank with a thermostat dial at the right, and an electrical contactor at the far right.',
      baseImage: '/images/guides/hobart-dishwasher/cutaway-cabinet',
      baseSize: [1680, 930],
      viewBox: [60, 200, 1120, 620],
      hidden: [
        { id: 'pBoost', d: 'M800,560 C760,420 700,320 620,260' },
        { id: 'pDrain', d: 'M330,520 C330,580 330,620 330,660' },
      ],
      flows: [
        { id: 'fBoost', cls: 'hot', href: 'pBoost' },
        { id: 'fDrain', cls: 'vent', href: 'pDrain' },
      ],
      shapes: [
        '<polygon data-part="fill" points="156,262 292,262 292,366 156,366"/>',
        '<polygon data-part="chem" points="148,370 362,370 362,500 148,500"/>',
        '<polygon data-part="pump" points="372,364 640,364 640,632 372,632"/>',
        '<polygon data-part="drain" points="292,494 372,494 372,652 292,652"/>',
        '<polygon data-part="tankb" points="270,214 616,214 616,334 270,334"/>',
        '<polygon data-part="booster" points="694,244 918,244 918,664 694,664"/>',
        '<polygon data-part="thermo" points="772,318 856,318 856,410 772,410"/>',
        '<polygon data-part="contactor" points="952,356 1062,356 1062,484 952,484"/>',
      ].join('\n'),
      anchor: {
        fill: [224, 314], chem: [255, 435], pump: [506, 498], drain: [332, 573], tankb: [443, 274],
        booster: [806, 520], thermo: [814, 364], contactor: [1007, 420],
      },
    },
  ],
  controls: { start: 'Run a rack', steam: 'Dishes not clean', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Wash water' },
    { cls: 'h', text: 'Rinse heat' },
    { cls: 'v', text: 'Drain' },
  ],
  idle: 'Tap any part on either picture, or run a rack and follow the water from the tank through the arms, and the rinse through the booster.',
  lead: 'Two walk-throughs: how a door-type machine washes and sanitizes a rack, and the order our techs check one that leaves dishes dirty.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether your staff can check it or it needs a technician. Turn on the years-later mode to see three parts after months of skipped cleaning.',
  },
  scale: {
    part: 'screens',
    on: 'Years-later mode: tap the scrap screens, the wash arms or the booster heater to see good next to skipped cleaning.',
    off: 'Back to a well-kept machine.',
  },
  negParts: ['screens', 'upperarm', 'booster'],
  negLbl: { a: 'Good', b: 'Skipped cleaning' },
  negCap: {
    screens: 'Screens packed with food, lemons and napkins. The pump starves and the wash water turns to soup.',
    upperarm: 'Nozzles crusted with lime scale and food. Spray gets weak and racks come out dirty.',
    booster: 'An element caked in scale. The rinse can\'t reach sanitizing temperature.',
  },
  parts: {
    upperarm: {
      c: 'Wash · staff can check',
      n: 'Wash and rinse arms',
      b: 'Rotating arms above and below the rack spray recirculated wash water; separate rinse nozzles spray fresh hot water at the end.',
      w: 'Pull and flush them at the end of every shift. An arm that won\'t spin or a plugged nozzle leaves streaks. Wash arm service: labor $300 to $640.',
    },
    lowerarm: {
      c: 'Wash · staff can check',
      n: 'Lower wash arm',
      b: 'Sprays up through the rack from below.',
      w: 'Check that it spins freely by hand and the end caps are on.',
    },
    rack: {
      c: 'Load · staff can check',
      n: 'Rack',
      b: 'Holds the ware in the spray. One rack per cycle.',
      w: 'Overloaded or nested plates block the spray.',
    },
    rails: {
      c: 'Load · staff can check',
      n: 'Rack rails',
      b: 'Guide the rack in and out of the chamber.',
      w: 'Bent rails let the rack sit crooked and catch the arms.',
    },
    screens: {
      c: 'Wash · staff can check',
      n: 'Scrap screens',
      b: 'Catch food before it reaches the wash pump.',
      w: 'Empty them through the shift and at close. Clogged screens are the most common reason for dirty dishes.',
    },
    basket: {
      c: 'Wash · staff can check',
      n: 'Scrap basket',
      b: 'Collects larger scraps over the pump intake.',
      w: 'Never run without it: debris goes straight into the pump.',
    },
    tank: {
      c: 'Wash · technician',
      n: 'Wash tank',
      b: 'Holds the wash water and a heater that keeps it hot.',
      w: 'Drain and refill it at least once a shift. Wash water not getting hot: the tank heater or its thermostat, labor $375 to $750.',
    },
    gauge: {
      c: 'Controls · staff can check',
      n: 'Temperature gauge',
      b: 'Shows the wash or rinse temperature.',
      w: 'Write the rinse temperature in your log every shift. High-temp machines rinse at about 180°F; the data plate gives the exact number.',
    },
    controls: {
      c: 'Controls · technician',
      n: 'Control panel',
      b: 'Starts the cycle and runs fill, wash, rinse and drain.',
      w: 'Won\'t start with the hood closed: often the door switch. Quoted on the visit.',
    },
    fill: {
      c: 'Water · technician',
      n: 'Fill valve and gauge',
      b: 'Lets fresh water into the machine for the fill and the final rinse.',
      w: 'Slow fill or weak rinse: low pressure, a clogged strainer or the valve.',
    },
    chem: {
      c: 'Chemicals · staff can check',
      n: 'Detergent and rinse aid pumps',
      b: 'Small pumps feed detergent and rinse aid through thin tubes.',
      w: 'Empty jugs or a dry tube mean dirty or spotted ware. Most kitchens\' chemical supplier services these; pump replacement labor $250 to $520.',
    },
    pump: {
      c: 'Wash · technician',
      n: 'Wash pump and motor',
      b: 'Drives the wash water from the tank to the arms.',
      w: 'Weak spray, a hum, or water under the machine at the pump seal. Labor $375 to $750.',
    },
    drain: {
      c: 'Drain · technician',
      n: 'Drain',
      b: 'Empties the wash tank to the floor drain.',
      w: 'Tank won\'t empty: debris in the drain or the drain valve.',
    },
    tankb: {
      c: 'Wash · technician',
      n: 'Tank bottom',
      b: 'The wash tank seen from below, with its heater connections.',
      w: 'Drips here mean a leaking heater gasket or a tank weld.',
    },
    booster: {
      c: 'Rinse · technician',
      n: 'Booster heater',
      b: 'Raises the incoming hot water to sanitizing rinse temperature.',
      w: 'Rinse temperature low on the gauge: scale on the element or a failed element. Element plus descale: labor $375 to $750.',
    },
    thermo: {
      c: 'Rinse · technician',
      n: 'Booster thermostat',
      b: 'Holds the booster at its set temperature.',
      w: 'Rinse too cold or too hot: thermostat replacement, labor $300 to $640.',
    },
    contactor: {
      c: 'Power · technician',
      n: 'Contactor',
      b: 'Switches the heavy current to the heaters.',
      w: 'Burned contacts leave the booster or the tank cold. Labor $300 to $640.',
    },
  },
  brew: [
    {
      t: `The ${t('fill', 'fill valve')} fills the ${t('tank', 'wash tank')}, and its heater keeps the water hot.`,
      cool: ['fill', 'tank', 'tankb'], view: 'cabinet',
      s: 'Detergent comes in through the chemical pump.',
    },
    {
      t: `The ${t('pump', 'wash pump')} drives the water through the ${t('upperarm', 'upper')} and ${t('lowerarm', 'lower arms')} over the ${t('rack', 'rack')}.`,
      sc: 'Plugged nozzles: weak spray, dirty racks.',
      cool: ['upperarm', 'lowerarm', 'rack'], flows: ['fWash'], view: 'chamber',
      s: 'Food falls onto the screens.',
      ssc: 'Staff start re-running racks.',
    },
    {
      t: `The ${t('screens', 'scrap screens')} and the ${t('basket', 'basket')} keep food out of the pump.`,
      sc: 'Packed screens: the pump starves.',
      glow: ['screens', 'basket'], view: 'chamber',
      s: 'Empty them through the shift.',
    },
    {
      t: `The ${t('booster', 'booster heater')} brings fresh water up to rinse temperature for the final rinse.`,
      sc: 'A scaled element: the rinse runs cold.',
      glow: ['booster', 'thermo', 'contactor'], flows: ['fBoost'], view: 'cabinet',
      s: 'Watch the gauge during the rinse.',
    },
  ],
  steam: [
    {
      t: `First the ${t('screens', 'screens')}, the ${t('basket', 'basket')} and the ${t('upperarm', 'arms')}.`,
      glow: ['screens', 'basket', 'upperarm', 'lowerarm'], view: 'chamber',
      s: 'Most dirty-dish calls end here.',
    },
    {
      t: `Then the ${t('chem', 'chemicals')}: jugs full, tubes primed.`,
      glow: ['chem'], view: 'cabinet',
      s: 'An empty detergent jug looks like a broken machine.',
    },
    {
      t: `Then the temperatures on the ${t('gauge', 'gauge')}: wash and rinse.`,
      glow: ['gauge', 'tank'], view: 'chamber',
      s: 'Cold water doesn\'t clean or sanitize.',
    },
    {
      t: `Last the ${t('pump', 'pump')}, the ${t('booster', 'booster')} and the ${t('contactor', 'contactor')}.`,
      glow: ['pump', 'booster', 'contactor'], view: 'cabinet',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Rack washed and sanitized. Tap any part, or see how we check a machine that leaves dishes dirty.',
    brewsc: 'That is a machine after months of skipped cleaning. Turn the mode off to compare.',
    steam: 'Screens and arms, chemicals, temperatures, then the parts. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Hobart is doing. Red is what we check first, blue is next.',
    items: {
      dirty: {
        t: 'Dishes not clean',
        s: ['screens', 'upperarm', 'chem', 'pump'],
        u: 'Clogged screens or nozzles, no detergent, or weak wash pressure.',
        c: 'Empty the screens and flush the arms, then check the detergent jug.',
      },
      rinse: {
        t: 'Rinse temp low',
        s: ['booster', 'thermo', 'contactor'],
        u: 'Scale on the booster element, the thermostat, or the contactor.',
        c: 'Log the gauge reading and call before the health inspector does.',
      },
      washtemp: {
        t: 'Wash water cold',
        s: ['tank', 'contactor'],
        u: 'The tank heater, its thermostat, or a low water level.',
        c: 'Drain, refill and let it heat before testing again.',
      },
      nostart: {
        t: 'Won\'t start',
        s: ['controls', 'fill'],
        u: 'The door switch, no fill, or a tripped breaker.',
        c: 'Close the hood fully and check the water supply valve.',
      },
      leak: {
        t: 'Water on the floor',
        s: ['pump', 'tankb', 'drain'],
        u: 'The pump seal, a heater gasket, or the drain.',
        c: 'Note where it drips first: under the pump or under the tank.',
      },
      spots: {
        t: 'Spots and film',
        s: ['chem', 'booster'],
        u: 'Rinse aid empty, hard water, or a cold rinse.',
        c: 'Check the rinse aid jug and tube.',
      },
    },
  },
};
