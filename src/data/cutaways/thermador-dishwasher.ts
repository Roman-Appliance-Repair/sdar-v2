// Thermador built-in dishwasher (Sapphire / Topaz / Emerald / Star family, 24-inch). Two generated
// pictures: the front with the door down and the racks in (served x 140–880, y 50–960) and the base
// with the kick plate off (1200 grid, served x 70–1150, y 60–620). Codes are the owner-facing BSH-family
// ones Thermador documents (E15 base-pan leak, E22 filter, E24 drain hose, E25 drain pump). Prices from
// brands/thermador-dishwasher-repair (the only Thermador dishwasher price source). Logos left as
// generated (owner ruling 2026-12-24).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const thermadorDishwasher: CutawayData = {
  slug: 'thermador-dishwasher',
  scope: 'thd',
  imgPrefix: 'thermador-dishwasher',
  figLabel: 'FIG. 01 · Thermador dishwasher with the door down, and the base with the kick plate off',
  views: [
    {
      key: 'front', label: 'Front · door down',
      alt: 'A stainless built-in dishwasher in white cabinets with its door folded down: a third cutlery rack at the top, the upper rack with an upper spray arm under it, a central supply tube on the back wall, the lower rack, the lower spray arm and a round filter in the tub floor, a dark door gasket around the tub opening, the detergent dispenser on the inner door, the door latch and a control strip on the door edge.',
      baseImage: '/images/guides/thermador-dishwasher/cutaway-front',
      baseSize: [1110, 1365],
      viewBox: [140, 50, 740, 910],
      hidden: [
        { id: 'pSpray', d: 'M510,600 C510,500 510,420 510,350 C470,340 430,340 400,345' },
      ],
      flows: [
        { id: 'fSpray', cls: 'hot', href: 'pSpray' },
      ],
      shapes: [
        '<polygon data-part="tray" points="290,108 742,108 742,160 290,160"/>',
        '<polygon data-part="upperrack" points="284,168 752,168 752,318 284,318"/>',
        '<polygon data-part="upperarm" points="372,320 658,320 658,364 372,364"/>',
        '<polygon data-part="riser" points="490,364 532,364 532,420 490,420"/>',
        '<polygon data-part="lowerrack" points="278,420 752,420 752,566 278,566"/>',
        '<polygon data-part="lowerarm" points="300,568 470,568 470,604 300,604"/>',
        '<polygon data-part="filter" points="472,586 550,586 550,638 472,638"/>',
        '<polygon data-part="gasket" points="228,62 272,62 272,650 228,650"/>',
        '<polygon data-part="gasket" points="748,62 792,62 792,650 748,650"/>',
        '<polygon data-part="dispenser" points="444,774 582,774 582,832 444,832"/>',
        '<polygon data-part="latch" points="488,850 540,850 540,874 488,874"/>',
        '<polygon data-part="controls" points="648,906 828,906 828,938 648,938"/>',
      ].join('\n'),
      anchor: {
        tray: [516, 134], upperrack: [518, 243], upperarm: [515, 342], riser: [511, 392], lowerrack: [515, 493],
        lowerarm: [385, 586], filter: [511, 612], gasket: [250, 356], dispenser: [513, 803], latch: [514, 862],
        controls: [738, 922],
      },
    },
    {
      key: 'base', label: 'Base · kick plate off',
      alt: 'The base of a built-in dishwasher under a wood cabinet with the stainless kick plate removed and lying on the floor: a brass water inlet valve with a braided supply line at the left, a gray corrugated drain hose, a large black circulation pump with its heater housing in the middle, a small gray drain pump at the right, and a white base pan with a foam float and its wire.',
      baseImage: '/images/guides/thermador-dishwasher/cutaway-base',
      baseSize: [1620, 840],
      viewBox: [70, 60, 1080, 560],
      hidden: [
        { id: 'pFill', d: 'M230,330 C280,330 330,320 380,300' },
        { id: 'pDrain', d: 'M955,420 C990,380 1000,300 980,240 C950,200 880,190 820,190' },
      ],
      flows: [
        { id: 'fFill', cls: 'cold', href: 'pFill' },
        { id: 'fDrain', cls: 'vent', href: 'pDrain' },
      ],
      shapes: [
        '<polygon data-part="inlet" points="158,280 292,280 292,392 158,392"/>',
        '<polygon data-part="drainhose" points="350,168 462,168 610,450 704,452 704,500 570,500 350,246"/>',
        '<polygon data-part="heatpump" points="572,200 892,200 892,498 572,498"/>',
        '<polygon data-part="drainpump" points="892,360 1028,360 1028,482 892,482"/>',
        '<polygon data-part="basepan" points="236,452 936,452 936,606 236,606"/>',
        '<polygon data-part="float" points="334,462 432,462 432,542 334,542"/>',
        '<polygon data-part="kickplate" points="140,520 236,520 236,620 140,620"/>',
      ].join('\n'),
      anchor: {
        inlet: [225, 336], drainhose: [500, 340], heatpump: [732, 349], drainpump: [960, 421], basepan: [700, 560],
        float: [383, 502], kickplate: [188, 590],
      },
    },
  ],
  controls: { start: 'Run a wash', steam: 'Leak and drain codes', scale: 'Six months later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Fresh water in' },
    { cls: 'h', text: 'Heated wash water' },
    { cls: 'v', text: 'Drain water out' },
  ],
  idle: 'Tap any part on either picture, or run a wash and follow the water from the valve to the spray arms and out the drain.',
  lead: 'Two walk-throughs: a normal wash, and what the machine is telling you with E15, E22, E24 and E25.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the six-months-later mode to see four parts after half a year without cleaning.',
  },
  scale: {
    part: 'filter',
    on: 'Six-months mode: tap the filter, the lower spray arm, the gasket or the base pan to see clean next to neglected.',
    off: 'Back to a clean machine.',
  },
  negParts: ['filter', 'lowerarm', 'gasket', 'basepan'],
  negLbl: { a: 'Clean', b: 'Six months later' },
  negCap: {
    filter: 'Grease, seeds, a fruit sticker and a glass chip. This is what most E22 calls look like when we pull the filter.',
    lowerarm: 'Hard-water scale and food plugging the jets. On Southern California water it builds faster than people expect.',
    gasket: 'A flattened, cracked gasket with grease and mold. Water weeps past it at the bottom corners.',
    basepan: 'Water in the base pan lifts the float. The machine stops and shows E15 until the pan is dry.',
  },
  parts: {
    tray: {
      c: 'Racks · you can check',
      n: 'Third rack',
      b: 'The shallow top tray for cutlery and utensils, with its own spray.',
      w: 'A broken end stop lets it roll out. It clips back on.',
    },
    upperrack: {
      c: 'Racks · you can check',
      n: 'Upper rack',
      b: 'Glasses and bowls. Height adjusts on the side clips.',
      w: 'A rack that drops on one side: the adjuster or the wheels. Rack wheel set $85 to $125.',
    },
    upperarm: {
      c: 'Wash · you can check',
      n: 'Upper spray arm',
      b: 'Fed from the supply tube on the back wall.',
      w: 'Spin it by hand. Plugged jets: clear them with a toothpick. A cracked arm $125 to $195.',
    },
    riser: {
      c: 'Wash · technician',
      n: 'Supply tube',
      b: 'Carries wash water from the pump up to the upper arm and the third rack.',
      w: 'A worn seal at the rack connection shows up as a poor top-rack wash.',
    },
    lowerrack: {
      c: 'Racks · you can check',
      n: 'Lower rack',
      b: 'Plates and pots.',
      w: 'Tall pans that block the lower arm are the usual cause of a dirty top rack.',
    },
    lowerarm: {
      c: 'Wash · you can check',
      n: 'Lower spray arm',
      b: 'Spins on the sump and washes the lower rack.',
      w: 'It unclips. Rinse it and poke the scale out of the jets. Replacement $125 to $195.',
    },
    filter: {
      c: 'Filter · you can check',
      n: 'Filter assembly',
      b: 'The round filter in the tub floor. Every drop of wash water passes through it.',
      w: 'Gritty dishes, water left in the bottom, E22: twist it a quarter turn, lift out and rinse it. Watch for glass. Our cleaning visit is $125 flat.',
    },
    gasket: {
      c: 'Seal · you can check',
      n: 'Door gasket',
      b: 'The seal around the tub opening.',
      w: 'Wipe it with a damp cloth. Cracked or flattened, water weeps at the bottom corners. Replacement $145 to $215.',
    },
    dispenser: {
      c: 'Door · you can check',
      n: 'Detergent and rinse aid',
      b: 'Opens mid-cycle to release detergent. The rinse aid cap feeds the final rinse.',
      w: 'Pods stuck in the cup after a cycle: a rack item blocked the lid, or the dispenser latch is worn.',
    },
    latch: {
      c: 'Door · technician',
      n: 'Door latch',
      b: 'Holds the door shut and tells the control it is closed.',
      w: 'Won\'t start, or stops when you lean on the door: the latch assembly, $215 to $295.',
    },
    controls: {
      c: 'Controls · technician',
      n: 'Touch panel and control board',
      b: 'The controls on the door edge run every cycle through the main board inside the door.',
      w: 'Dead or skipping keys: our tech checks the ribbon cable first. Touch panel $380 to $540, main board $485 to $680.',
    },
    inlet: {
      c: 'Water · technician',
      n: 'Water inlet valve',
      b: 'Opens to let fresh water in from the supply line.',
      w: 'No fill or a low fill, or a valve that weeps into the base pan and trips E15. Replacement $165 to $240.',
    },
    drainhose: {
      c: 'Drain · you can check',
      n: 'Drain hose',
      b: 'Runs from the drain pump up and over to the disposal or air gap.',
      w: 'Kinked behind the machine, or blocked at the disposal or air gap: E24. A new disposal with its knockout plug still in is a classic.',
    },
    heatpump: {
      c: 'Wash · technician',
      n: 'Circulation pump and heater',
      b: 'Pumps wash water up to the arms and heats it on the way.',
      w: 'Cold, wet dishes or a pump that hums and doesn\'t wash. Heating element $220 to $310; the wash pump $385 to $525.',
    },
    drainpump: {
      c: 'Drain · technician',
      n: 'Drain pump',
      b: 'Pushes the dirty water out at the end of each phase.',
      w: 'E25: glass, a bone chip or a sticker jammed the impeller. If it turns freely and E25 comes back, the pump has failed: $245 to $325.',
    },
    basepan: {
      c: 'Leak · technician',
      n: 'Base pan',
      b: 'Catches any leak inside the machine before it reaches your floor.',
      w: 'Once water is in the pan the machine shows E15 until it dries. Finding the leak is the real repair.',
    },
    float: {
      c: 'Leak · technician',
      n: 'Float switch',
      b: 'Rises with water in the base pan and stops the machine.',
      w: 'The float rarely fails. When E15 keeps coming back, the leak that lifts it is the problem: a gasket, the inlet valve, a hose clamp or the sump gasket ($85 to $145).',
    },
    kickplate: {
      c: 'Access · technician',
      n: 'Kick plate',
      b: 'Covers the base. Removed here.',
      w: 'It goes back on with its screws. Water stains behind it mean an old leak.',
    },
  },
  brew: [
    {
      t: `The ${t('latch', 'latch')} closes and the ${t('controls', 'control')} opens the ${t('inlet', 'inlet valve')}. Fresh water fills the sump.`,
      cool: ['latch', 'controls', 'inlet'], flows: ['fFill'], view: 'base',
      s: 'Only a gallon or two per fill.',
    },
    {
      t: `The ${t('heatpump', 'circulation pump')} heats the water and pushes it up through the ${t('riser', 'supply tube')}.`,
      glow: ['heatpump', 'riser'], view: 'base',
      s: 'Heat is what makes the detergent work.',
    },
    {
      t: `The ${t('lowerarm', 'lower arm')}, the ${t('upperarm', 'upper arm')} and the ${t('tray', 'third rack')} spray the dishes.`,
      sc: 'Scaled jets: some dishes never get hit.',
      glow: ['lowerarm', 'upperarm', 'tray'], flows: ['fSpray'], view: 'front',
      s: 'The detergent dispenser opens partway through.',
    },
    {
      t: `Everything runs back through the ${t('filter', 'filter')} before the pump sends it round again.`,
      sc: 'A clogged filter: grit stays on the dishes and water stays in the bottom.',
      glow: ['filter'], view: 'front',
      s: 'Rinse it every month or two.',
    },
    {
      t: `Between phases the ${t('drainpump', 'drain pump')} pushes the water out through the ${t('drainhose', 'drain hose')}.`,
      glow: ['drainpump', 'drainhose'], flows: ['fDrain'], view: 'base',
      s: 'Then a fresh fill for the rinse.',
    },
    {
      t: `The ${t('gasket', 'gasket')} keeps the water in. Anything that gets past it lands in the ${t('basepan', 'base pan')}.`,
      sc: 'A cracked gasket weeps at the bottom corners.',
      cool: ['gasket', 'basepan', 'float'], view: 'base',
      s: 'The float is the last line of defense.',
    },
  ],
  steam: [
    {
      t: `E22: the ${t('filter', 'filter')} is clogged. Twist it out and rinse it.`,
      glow: ['filter'], view: 'front',
      s: 'Watch for broken glass.',
    },
    {
      t: `E24: the water can't leave. Check the ${t('drainhose', 'drain hose')} for a kink and the disposal or air gap for a blockage.`,
      glow: ['drainhose'], flows: ['fDrain'], view: 'base',
      s: 'New disposal? The knockout plug.',
    },
    {
      t: `E25: something is in the ${t('drainpump', 'drain pump')}. Glass and bone chips are the usual ones.`,
      glow: ['drainpump'], view: 'base',
      s: 'If it comes back after clearing, the pump has failed.',
    },
    {
      t: `E15: water in the ${t('basepan', 'base pan')} lifted the ${t('float', 'float')}. The machine stops until it dries.`,
      glow: ['basepan', 'float'], view: 'base',
      s: 'Too many suds can do it once. Repeat E15 is a leak.',
    },
    {
      t: `Our tech finds the leak: the ${t('gasket', 'gasket')}, the ${t('inlet', 'inlet valve')}, a hose clamp or the pump seal, and fixes that.`,
      cool: ['gasket', 'inlet', 'heatpump'], view: 'base',
      s: 'Drying the pan clears the code, not the cause.',
    },
  ],
  done: {
    brew: 'Clean and dry. Tap any part, or see what the E-codes mean.',
    brewsc: 'That is a dishwasher after six months without cleaning. Turn the mode off to compare.',
    steam: 'A clogged filter, a blocked drain and a small leak cause most Thermador dishwasher calls. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Thermador dishwasher is doing. Red is what we check first, blue is next.',
    items: {
      nodrain: {
        t: 'Water left in the bottom, E24',
        s: ['filter', 'drainhose', 'drainpump'],
        u: 'A clogged filter, a kinked hose or a blocked disposal connection.',
        c: 'Rinse the filter, then check the hose under the sink and the disposal knockout.',
      },
      e25: {
        t: 'E25, pump won\'t drain',
        s: ['drainpump'],
        u: 'Debris jammed the drain pump impeller, or the pump failed.',
        c: 'Leave the pump to us: there is often glass in it.',
      },
      e15: {
        t: 'E15, won\'t run',
        s: ['basepan', 'float', 'gasket', 'inlet'],
        u: 'Water in the base pan from a leak or a sudsy cycle.',
        c: 'Use only dishwasher detergent. If E15 returns, call.',
      },
      dirty: {
        t: 'Dishes not clean',
        s: ['filter', 'lowerarm', 'upperarm', 'heatpump'],
        u: 'A clogged filter, scaled spray arms or water that doesn\'t heat.',
        c: 'Clean the filter and both arms, and run the kitchen tap hot before starting.',
      },
      wet: {
        t: 'Dishes wet at the end',
        s: ['dispenser', 'heatpump', 'controls'],
        u: 'An empty rinse aid, a heater fault, or a drying system problem on StarDry models.',
        c: 'Fill the rinse aid. Plastic stays wet on any dishwasher; check glass and china.',
      },
      leak: {
        t: 'Water on the floor',
        s: ['gasket', 'inlet', 'drainhose', 'basepan'],
        u: 'A gasket, a valve, a hose clamp, or the wrong detergent.',
        c: 'Look at the gasket corners and under the sink at the hose connections.',
      },
      nostart: {
        t: 'Won\'t start',
        s: ['latch', 'controls'],
        u: 'A latch that doesn\'t register, or the controls.',
        c: 'Close the door firmly and check whether child lock or a delay start is on.',
      },
    },
  },
};
