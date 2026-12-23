// Miele built-in dishwasher (G 5000 / G 7000). Three generated pictures with no brand marks: the tub
// with the door open (served x 120–910, y 70–960), the base with the side panel and toe-kick off
// (served x 80–940, y 0–940) and the sink cabinet with the supply valve, Waterproof valve box, drain
// hose and disposer (served x 190–870, y 150–650). Codes, the Waterproof system, owner checks and
// what fails per series from brands/miele-dishwasher-repair (OEM meanings: F11 drain, F12–F14 inlet,
// F24 heating, F70 Waterproof); part prices from the Miele section of dishwasher-repair/error-codes.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const mieleDishwasher: CutawayData = {
  slug: 'miele-dishwasher',
  scope: 'mdw',
  imgPrefix: 'miele-dishwasher',
  figLabel: 'FIG. 01 · Miele dishwasher: the tub, the base with the pumps, and the sink cabinet',
  views: [
    {
      key: 'tub', label: 'Tub · door open',
      alt: 'A stainless built-in dishwasher with the door open flat: a cutlery tray along the top, the upper basket with a middle spray arm under it, the lower spray arm near the floor, a cylindrical filter in a flat mesh plate in the center of the tub floor, a round salt reservoir cap to its left, and a detergent dispenser on the inside of the door.',
      baseImage: '/images/guides/miele-dishwasher/cutaway-tub',
      baseSize: [1185, 1335],
      viewBox: [120, 70, 790, 890],
      hidden: [
        { id: 'pSpray', d: 'M512,600 C512,520 512,440 512,380' },
      ],
      flows: [
        { id: 'fSpray', cls: 'hot', href: 'pSpray' },
      ],
      shapes: [
        '<polygon data-part="tub" points="238,92 790,92 790,690 238,690"/>',
        '<polygon data-part="tray" points="268,108 752,108 752,172 268,172"/>',
        '<polygon data-part="basket" points="258,182 768,182 768,378 258,378"/>',
        '<polygon data-part="midarm" points="342,350 672,350 672,396 342,396"/>',
        '<polygon data-part="lowerarm" points="338,580 684,580 684,610 338,610"/>',
        '<polygon data-part="plate" points="385,606 640,606 640,668 385,668"/>',
        '<circle data-part="filter" cx="515" cy="635" r="38"/>',
        '<circle data-part="salt" cx="340" cy="638" r="40"/>',
        '<polygon data-part="door" points="125,680 900,680 900,950 125,950"/>',
        '<polygon data-part="dispenser" points="252,762 472,762 472,822 252,822"/>',
      ].join('\n'),
      anchor: {
        tub: [270, 480], tray: [510, 140], basket: [700, 280], midarm: [450, 372], lowerarm: [630, 594], plate: [600, 640], filter: [515, 635], salt: [340, 638], door: [700, 900], dispenser: [362, 792],
      },
    },
    {
      key: 'base', label: 'Base · panel off',
      alt: 'The base of a built-in dishwasher with the side panel and toe-kick removed: the stainless tub above with a flat plastic water softener container on its side wall, the sump under the tub floor, a circulation pump with a round stainless heater housing, a small drain pump at the left with a clear inline non-return valve on its hose, a braided inlet hose to a brass valve, and a shallow gray base pan underneath with a white float in it.',
      baseImage: '/images/guides/miele-dishwasher/cutaway-base',
      baseSize: [1290, 1410],
      viewBox: [80, 0, 860, 940],
      hidden: [
        { id: 'pIn', d: 'M485,760 C440,720 380,640 372,520' },
        { id: 'pOut', d: 'M260,700 C230,660 200,600 170,520' },
      ],
      flows: [
        { id: 'fIn', cls: 'cold', href: 'pIn' },
        { id: 'fOut', cls: 'vent', href: 'pOut' },
      ],
      shapes: [
        '<polygon data-part="tubside" points="120,0 870,0 870,495 120,495"/>',
        '<polygon data-part="softener" points="508,78 792,78 792,428 508,428"/>',
        '<polygon data-part="sump" points="270,498 700,498 700,562 270,562"/>',
        '<polygon data-part="pan" points="135,752 850,752 850,930 135,930"/>',
        '<circle data-part="float" cx="458" cy="860" r="40"/>',
        '<polygon data-part="heatpump" points="452,562 748,562 748,802 452,802"/>',
        '<polygon data-part="drainpump" points="185,662 352,662 352,808 185,808"/>',
        '<polygon data-part="nrv" points="148,538 245,538 245,632 148,632"/>',
        '<polygon data-part="inlet" points="350,515 452,515 452,700 528,722 528,800 440,800 350,700"/>',
      ].join('\n'),
      anchor: {
        tubside: [250, 250], softener: [650, 250], sump: [600, 530], pan: [700, 880], float: [458, 860], heatpump: [600, 680], drainpump: [268, 735], nrv: [196, 585], inlet: [485, 760],
      },
    },
    {
      key: 'sink', label: 'Under the sink',
      alt: 'The cabinet under a kitchen sink: a chrome supply valve on the left wall feeding a black inlet hose through a small white safety valve box, a gray corrugated drain hose looped up and connected to the side inlet of a garbage disposer, and the white sink drain trap.',
      baseImage: '/images/guides/miele-dishwasher/cutaway-sink',
      baseSize: [1020, 750],
      viewBox: [190, 150, 680, 500],
      hidden: [
        { id: 'pDrain', d: 'M410,380 C400,260 520,220 660,262' },
      ],
      flows: [
        { id: 'fDrain', cls: 'vent', href: 'pDrain' },
      ],
      shapes: [
        '<polygon data-part="disposer" points="668,160 838,160 838,498 668,498"/>',
        '<polygon data-part="drainhose" points="395,215 690,215 690,290 570,290 560,440 395,440"/>',
        '<polygon data-part="knockout" points="652,238 708,238 708,288 652,288"/>',
        '<polygon data-part="trap" points="530,418 655,418 655,600 530,600"/>',
        '<circle data-part="supply" cx="267" cy="410" r="40"/>',
        '<polygon data-part="wpvalve" points="368,422 448,422 448,512 368,512"/>',
        '<polygon data-part="inhose" points="245,448 420,448 420,628 245,628"/>',
      ].join('\n'),
      anchor: {
        disposer: [760, 420], drainhose: [470, 300], knockout: [680, 263], trap: [590, 540], supply: [267, 410], wpvalve: [408, 467], inhose: [330, 600],
      },
    },
  ],
  controls: { start: 'Run a cycle', steam: 'F11 · won\'t drain', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Water in' },
    { cls: 'h', text: 'Wash water' },
    { cls: 'v', text: 'Water going out' },
  ],
  idle: 'Tap any part on any of the three pictures, or run a cycle and follow the water from the valve under the sink, through the spray arms and out to the disposer.',
  lead: 'Two walk-throughs: how a Miele fills, heats, washes and drains, and the order our techs check an F11 drainage fault.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years of loads.',
  },
  scale: {
    part: 'filter',
    on: 'Years-later mode: tap the filter, the lower spray arm, the non-return valve or the base pan to see good next to years of use.',
    off: 'Back to a well-kept Miele.',
  },
  negParts: ['filter', 'lowerarm', 'nrv', 'pan'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    filter: 'Food, seeds, a glass shard and grease film. The first stop for F11.',
    lowerarm: 'Scale and a seed in the holes. Gritty or cloudy dishes.',
    nrv: 'A fruit pit jammed in the flap. F11, with a perfectly good pump.',
    pan: 'Water in the base pan lifts the float: Waterproof shuts the machine off.',
  },
  parts: {
    tub: {
      c: 'Tub',
      n: 'Stainless tub',
      b: 'Holds the wash water and the baskets.',
      w: 'Water left in the bottom after a cycle: F11 territory.',
    },
    tray: {
      c: 'Baskets · you can check',
      n: 'Cutlery tray',
      b: 'The flat tray along the top; it has its own spray from above.',
      w: 'Long utensils hanging down can block the middle arm.',
    },
    basket: {
      c: 'Baskets · you can check',
      n: 'Upper basket',
      b: 'Glasses and cups; the middle spray arm feeds from under it.',
      w: 'Pushed in off its track, it can starve the middle arm.',
    },
    midarm: {
      c: 'Spray · you can check',
      n: 'Middle spray arm',
      b: 'Washes the upper basket from below.',
      w: 'Spin it by hand: it should turn freely and clear the dishes.',
    },
    lowerarm: {
      c: 'Spray · you can check',
      n: 'Lower spray arm',
      b: 'Washes the lower basket.',
      w: 'Holes blocked by scale or seeds: gritty dishes. Rinse the arm and clear the holes.',
    },
    plate: {
      c: 'Drain · you can check',
      n: 'Flat filter',
      b: 'The fine mesh plate around the cylinder filter.',
      w: 'Check it for glass and seeds when you rinse the filter.',
    },
    filter: {
      c: 'Drain · you can check',
      n: 'Filter combination',
      b: 'The cylinder in the floor that keeps food out of the pumps.',
      w: 'Machine off, twist it out, rinse it under the tap. The first thing to check on F11 and on dirty dishes.',
    },
    salt: {
      c: 'Water · you can check',
      n: 'Salt reservoir',
      b: 'On models with a softener: salt that keeps the softener working.',
      w: 'Cloudy dishes in hard-water Los Angeles: check the salt level and the hardness setting.',
    },
    door: {
      c: 'Door',
      n: 'Door',
      b: 'On integrated models it carries a heavy custom panel and the controls on its top edge.',
      w: 'Falls open or slams shut: door springs set for the weight of the panel.',
    },
    dispenser: {
      c: 'Detergent · you can check',
      n: 'Detergent and rinse aid',
      b: 'Hand-filled on G 5000; G 7000 with AutoDos doses from a PowerDisk instead.',
      w: 'AutoDos message: take the PowerDisk out, wipe the holder and the outlet, put it back.',
    },
    tubside: {
      c: 'Tub',
      n: 'Side of the tub',
      b: 'The softener and the hoses are mounted on it.',
      w: 'Stains running down it mark a slow leak.',
    },
    softener: {
      c: 'Water · technician',
      n: 'Water softener',
      b: 'Softens the incoming water using the salt from the reservoir.',
      w: 'Hard-water film on everything: setting, salt, then the softener.',
    },
    sump: {
      c: 'Water · technician',
      n: 'Sump',
      b: 'Where the water collects under the filter before the pumps.',
      w: 'A leak here trips the Waterproof system.',
    },
    heatpump: {
      c: 'Wash · technician',
      n: 'Circulation pump and heater',
      b: 'Pushes the water to the spray arms and heats it on the way.',
      w: 'F24 and cold dishes: the heating circuit, heater $260 to $480. Wash pump failures run $580 to $980.',
    },
    drainpump: {
      c: 'Drain · technician',
      n: 'Drain pump',
      b: 'Empties the tub at the end of each stage.',
      w: 'Replace it only after the filter and the non-return valve are cleared. Drain pump or hose $260 to $440.',
    },
    nrv: {
      c: 'Drain · technician',
      n: 'Non-return valve',
      b: 'A flap that stops dirty water flowing back into the tub.',
      w: 'Jammed with a pit or glass: F11. Swapping the pump on the code alone is the most common wasted repair we see on Miele.',
    },
    inlet: {
      c: 'Water · technician',
      n: 'Inlet valve and hose',
      b: 'Lets water in from the supply.',
      w: 'F12 to F14 with the water on and the hose clear: the inlet valve, $200 to $340.',
    },
    pan: {
      c: 'Waterproof · technician',
      n: 'Base pan',
      b: 'Catches any water that escapes inside the machine.',
      w: 'F70 or a Waterproof message: there is water here. We find the leak before resetting.',
    },
    float: {
      c: 'Waterproof · technician',
      n: 'Float switch',
      b: 'Rises with water in the pan and tells the machine to shut off.',
      w: 'Doing its job when it trips. Don\'t keep restarting the machine.',
    },
    supply: {
      c: 'Water · you can check',
      n: 'Supply valve',
      b: 'The shutoff under the sink.',
      w: 'Easy to close by accident when you store things in the cabinet. Water inlet fault? Check it first.',
    },
    wpvalve: {
      c: 'Waterproof',
      n: 'Waterproof safety valve',
      b: 'At the tap end of the inlet hose; it shuts the water off when the machine sees a leak.',
      w: 'It shuts off on purpose. The leak is the problem, not the valve.',
    },
    inhose: {
      c: 'Water · you can check',
      n: 'Inlet hose',
      b: 'From the supply valve to the dishwasher.',
      w: 'A kink or a clogged mesh filter at the hose connection: slow fill or an inlet fault.',
    },
    drainhose: {
      c: 'Drain · you can check',
      n: 'Drain hose',
      b: 'Loops up under the counter and runs to the disposer.',
      w: 'A kink or a sag here: F11.',
    },
    knockout: {
      c: 'Drain · you can check',
      n: 'Disposer inlet',
      b: 'Where the drain hose joins the disposer.',
      w: 'New disposer? The knockout plug inside this inlet may still be in place: F11 on the very first cycle.',
    },
    disposer: {
      c: 'Drain',
      n: 'Garbage disposer',
      b: 'Takes the dishwasher drain water.',
      w: 'A clogged disposer backs the water up into the dishwasher.',
    },
    trap: {
      c: 'Drain',
      n: 'Sink trap',
      b: 'The sink and disposer drain through it.',
      w: 'A slow sink drain slows the dishwasher drain too.',
    },
  },
  brew: [
    {
      t: `Water comes from the ${t('supply', 'supply valve')} through the ${t('wpvalve', 'Waterproof valve')} and ${t('inhose', 'hose')}.`,
      cool: ['supply', 'wpvalve', 'inhose'], view: 'sink',
      s: 'The supply valve must be open.',
    },
    {
      t: `The ${t('inlet', 'inlet valve')} fills the tub; the ${t('softener', 'softener')} treats the water.`,
      sc: 'Low salt: hard-water film.',
      cool: ['inlet', 'softener', 'sump'], flows: ['fIn'], view: 'base',
      s: 'F12 to F14 if it can\'t fill.',
    },
    {
      t: `The ${t('heatpump', 'circulation pump')} heats the water and drives the ${t('lowerarm', 'lower')} and ${t('midarm', 'middle')} arms.`,
      sc: 'Blocked holes: gritty dishes.',
      cool: ['heatpump', 'lowerarm', 'midarm', 'tray'], flows: ['fSpray'], view: 'tub',
      s: 'F24 if the water won\'t heat.',
    },
    {
      t: `Water falls through the ${t('filter', 'filter')} and ${t('plate', 'flat filter')} back to the pump.`,
      sc: 'A clogged filter: dirty water, then F11.',
      cool: ['filter', 'plate'], view: 'tub',
      s: 'Rinse it every few weeks.',
    },
    {
      t: `The ${t('drainpump', 'drain pump')} pushes it past the ${t('nrv', 'non-return valve')} to the ${t('drainhose', 'drain hose')}.`,
      sc: 'A jammed flap: F11.',
      cool: ['drainpump', 'nrv', 'drainhose', 'disposer'], flows: ['fOut'], view: 'base',
      s: 'Out to the disposer.',
    },
  ],
  steam: [
    {
      t: `F11: rinse the ${t('filter', 'filter combination')} and check the ${t('plate', 'flat filter')}.`,
      glow: ['filter', 'plate'], view: 'tub',
      s: 'Machine off first.',
    },
    {
      t: `Check the ${t('drainhose', 'drain hose')} and the ${t('knockout', 'disposer inlet')}.`,
      glow: ['drainhose', 'knockout'], view: 'sink',
      s: 'A new disposer? The knockout plug.',
    },
    {
      t: `Our tech clears the ${t('nrv', 'non-return valve')}.`,
      glow: ['nrv', 'sump'], view: 'base',
      s: 'More often the cause than the pump.',
    },
    {
      t: `Only then the ${t('drainpump', 'drain pump')}.`,
      glow: ['drainpump'], view: 'base',
      s: 'Pump or hose $260 to $440.',
    },
  ],
  done: {
    brew: 'Filled, softened, heated, washed, filtered and drained. Tap any part, or see the order we check an F11.',
    brewsc: 'That is a Miele after years of hard water, skipped filter rinses and a pit in the drain line. Turn the mode off to compare.',
    steam: 'Filter, hose, non-return valve, then the pump. Most F11s end before the pump. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Miele is doing. Red is what we check first, blue is next.',
    items: {
      f11: {
        t: 'F11 / drainage fault',
        s: ['filter', 'nrv', 'drainhose'],
        u: 'Filter, non-return valve, hose, then pump.',
        c: 'Rinse the filter; check the hose.',
      },
      fill: {
        t: 'F12–F14 / no fill',
        s: ['supply', 'inhose', 'inlet'],
        u: 'Supply valve, hose, then inlet valve.',
        c: 'Make sure the water is on.',
      },
      leak: {
        t: 'F70 / Waterproof',
        s: ['pan', 'float', 'sump'],
        u: 'A real leak into the base pan.',
        c: 'Turn it off; don\'t keep restarting it.',
      },
      cold: {
        t: 'F24 / cold dishes',
        s: ['heatpump'],
        u: 'The heating circuit.',
        c: 'Write the code down for our tech.',
      },
      dirty: {
        t: 'Gritty or cloudy',
        s: ['filter', 'lowerarm', 'salt'],
        u: 'Filters, arms, rinse aid and salt.',
        c: 'Rinse the filter and the arms.',
      },
      wet: {
        t: 'Dishes wet',
        s: ['dispenser', 'heatpump'],
        u: 'Rinse aid, AutoOpen, then heating.',
        c: 'Check the rinse aid level.',
      },
      autodos: {
        t: 'AutoDos message',
        s: ['dispenser'],
        u: 'PowerDisk seating, then the unit.',
        c: 'Reseat the PowerDisk; wipe the outlet.',
      },
      door: {
        t: 'Door falls open',
        s: ['door'],
        u: 'Door springs for the panel weight.',
        c: 'Note if it drops or slams.',
      },
    },
  },
};
