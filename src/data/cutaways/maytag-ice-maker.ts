// Maytag refrigerator ice maker: the modular crescent-cube unit, the in-door compartment of a French-door
// model with infrared bin sensors, and the water path at the back. Three generated pictures with no brand
// marks: the module out of the freezer (served x 20–1010, y 110–800), the in-door compartment with its cover
// off (x 180–840, y 50–950) and the lower back with the inlet valve (x 100–1024, y 0–920). Facts from
// brands/maytag-ice-maker-repair; prices at the higher of our Maytag and Maytag ice maker pages (owner
// ruling 2026-12-23).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const maytagIceMaker: CutawayData = {
  slug: 'maytag-ice-maker',
  scope: 'mim',
  imgPrefix: 'maytag-ice-maker',
  figLabel: 'FIG. 01 · Maytag refrigerator ice maker: the crescent module, the in-door optical compartment, and the water valve at the back',
  views: [
    {
      key: 'module', label: 'Modular · out of the freezer',
      alt: 'A crescent-cube ice maker taken out of the freezer and set on a gray towel: an aluminum mold with crescent cubes, black ejector fingers on a shaft above it, a black control housing with the motor at the left end, a bent wire feeler arm hanging in front of the mold, and a white fill cup at the right end.',
      baseImage: '/images/guides/maytag-ice-maker/cutaway-module',
      baseSize: [1485, 1035],
      viewBox: [20, 110, 990, 690],
      hidden: [
        { id: 'pFill', d: 'M900,360 C820,400 700,420 560,440 C430,460 330,470 250,480' },
      ],
      flows: [
        { id: 'fFill', cls: 'cold', href: 'pFill' },
      ],
      shapes: [
        '<polygon data-part="mold" points="200,400 330,335 830,420 830,550 760,640 200,560"/>',
        '<polygon data-part="ejector" points="330,240 790,310 790,420 340,360"/>',
        '<polygon data-part="fillcup" points="800,305 1000,305 1000,612 800,612"/>',
        '<polygon data-part="housing" points="35,125 340,125 340,540 35,540"/>',
        '<polygon data-part="arm" points="430,620 450,385 472,385 462,600 750,735 760,655 795,700 760,762"/>',
      ].join('\n'),
      anchor: {
        mold: [520, 480], ejector: [560, 320], fillcup: [900, 460], housing: [190, 330], arm: [740, 730],
      },
    },
    {
      key: 'door', label: 'In the door · optical',
      alt: 'The ice compartment in the left door of a French-door refrigerator with its cover off: a white ice maker unit with its gears at the top, two small round infrared sensor windows on the side walls, a clear ice bin of crescent cubes with a steel auger spiral, a black coupling at the back of the bin and the chute at the bottom.',
      baseImage: '/images/guides/maytag-ice-maker/cutaway-door',
      baseSize: [990, 1350],
      viewBox: [180, 50, 660, 900],
      hidden: [
        { id: 'pIce', d: 'M440,330 C440,420 400,520 420,640 C440,760 500,820 518,900' },
      ],
      flows: [
        { id: 'fIce', cls: 'cold', href: 'pIce' },
      ],
      shapes: [
        '<polygon data-part="compartment" points="722,60 830,60 830,940 722,940"/>',
        '<polygon data-part="bin" points="295,395 725,395 725,790 295,790"/>',
        '<polygon data-part="auger" points="470,345 555,345 555,762 470,762"/>',
        '<polygon data-part="chute" points="345,790 692,790 692,922 345,922"/>',
        '<polygon data-part="augermotor" points="455,410 565,410 565,490 455,490"/>',
        '<polygon data-part="doormaker" points="295,70 690,70 690,350 295,350"/>',
        '<polygon data-part="sensors" points="218,372 278,372 278,432 218,432"/>',
        '<polygon data-part="sensors" points="750,372 802,372 802,432 750,432"/>',
      ].join('\n'),
      anchor: {
        compartment: [776, 860], bin: [380, 640], auger: [512, 640], chute: [518, 870], augermotor: [510, 450], doormaker: [440, 220], sensors: [248, 402],
      },
    },
    {
      key: 'back', label: 'Back · water in',
      alt: 'The lower back of a refrigerator pulled from the wall: a braided supply line from a quarter-turn shutoff on the wall to a black water inlet valve on the back panel, a thin white tube from the valve up the back, and the dusty black condenser coil below.',
      baseImage: '/images/guides/maytag-ice-maker/cutaway-back',
      baseSize: [1386, 1380],
      viewBox: [100, 0, 924, 920],
      hidden: [
        { id: 'pWater', d: 'M190,720 C300,740 420,740 430,600 C440,500 470,470 550,465 C570,350 545,180 505,10' },
      ],
      flows: [
        { id: 'fWater', cls: 'cold', href: 'pWater' },
      ],
      shapes: [
        '<polygon data-part="cabinet" points="620,0 1024,0 1024,575 620,575"/>',
        '<polygon data-part="condenser" points="400,595 1024,595 1024,895 400,895"/>',
        '<polygon data-part="shutoff" points="130,668 250,668 250,775 130,775"/>',
        '<polygon data-part="supply" points="255,708 400,700 395,560 430,470 500,452 505,488 448,502 432,580 442,742 260,752"/>',
        '<polygon data-part="valve" points="490,400 612,400 612,530 490,530"/>',
        '<polygon data-part="filltube" points="485,0 518,0 592,400 566,400"/>',
      ].join('\n'),
      anchor: {
        cabinet: [820, 300], condenser: [700, 800], shutoff: [190, 720], supply: [415, 640], valve: [550, 465], filltube: [540, 200],
      },
    },
  ],
  controls: { start: 'Make ice', steam: 'No ice', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Water and ice' },
  ],
  idle: 'Tap any part on any of the three pictures, or make a batch of ice and follow the water from the shutoff on the wall to the bin.',
  lead: 'Two walk-throughs: how a Maytag makes a batch of ice, and the order our techs check one that stopped.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years without care.',
  },
  scale: {
    part: 'mold',
    on: 'Years-later mode: tap the mold, the fill tube, the ice bin or the inlet valve to see good next to years without care.',
    off: 'Back to a well-kept ice maker.',
  },
  negParts: ['mold', 'filltube', 'bin', 'valve'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    mold: 'Crusted with scale. Small, cloudy, hollow cubes.',
    filltube: 'Plugged with ice. No water reaches the mold.',
    bin: 'Fused into one block around the auger. Nothing dispenses.',
    valve: 'The inlet screen clogged with sediment. A trickle, then nothing.',
  },
  parts: {
    mold: {
      c: 'Module · technician',
      n: 'Ice mold',
      b: 'Freezes the water into crescents; a heater frees them.',
      w: 'Module swap $280 to $440 when the heater or thermostat fails.',
    },
    ejector: {
      c: 'Module · technician',
      n: 'Ejector fingers',
      b: 'Sweep the cubes out of the mold.',
      w: 'Stuck mid-turn: frozen in place, often cleared at the diagnostic.',
    },
    fillcup: {
      c: 'Water · you can check',
      n: 'Fill cup',
      b: 'Where the fill tube pours into the mold.',
      w: 'Ice in the cup: a frozen fill tube upstream.',
    },
    housing: {
      c: 'Module · technician',
      n: 'Control housing',
      b: 'Motor and controls for each harvest.',
      w: 'Ejector motor $140 to $220 if serviced on its own.',
    },
    arm: {
      c: 'Module · you can check',
      n: 'Feeler arm',
      b: 'Shuts the ice maker off when the bin is full.',
      w: 'Arm up means off. Push it down first.',
    },
    compartment: {
      c: 'Door',
      n: 'Ice compartment',
      b: 'Insulated box in the left door.',
      w: 'Frost inside: the cover or door isn\'t sealing.',
    },
    doormaker: {
      c: 'Door · technician',
      n: 'In-door ice maker',
      b: 'Optical models make ice right in the door.',
      w: 'No harvest with water reaching it: module $280 to $440.',
    },
    sensors: {
      c: 'Door · you can check',
      n: 'Infrared bin sensors',
      b: 'Sense the ice level instead of a feeler arm.',
      w: 'Wipe the windows; frost or a smudge reads as "bin full".',
    },
    bin: {
      c: 'Door · you can check',
      n: 'Ice bin',
      b: 'Holds the ice for the dispenser.',
      w: 'Clumped solid: empty it and check the door seal.',
    },
    auger: {
      c: 'Dispenser',
      n: 'Auger',
      b: 'Turns to push ice to the chute.',
      w: 'Grinds but no ice: a clump, not a broken auger.',
    },
    augermotor: {
      c: 'Dispenser · technician',
      n: 'Auger drive',
      b: 'Couples the auger to its motor.',
      w: 'Dead auger: motor $180 to $260.',
    },
    chute: {
      c: 'Dispenser · you can check',
      n: 'Ice chute',
      b: 'Opens to the dispenser on the door.',
      w: 'Jammed shut: chip out the ice, check the flap.',
    },
    cabinet: {
      c: 'Cabinet',
      n: 'Back panel',
      b: 'The fill tube enters near the top.',
      w: 'Leave the panel on; the tube is behind it.',
    },
    condenser: {
      c: 'Cooling · you can check',
      n: 'Condenser coil',
      b: 'Sheds the heat.',
      w: 'Dusty coil, warm freezer, slow ice. Vacuum it.',
    },
    shutoff: {
      c: 'Water · you can check',
      n: 'Shutoff valve',
      b: 'Water to the fridge from the house.',
      w: 'Moved the fridge? Make sure it\'s fully open.',
    },
    supply: {
      c: 'Water · you can check',
      n: 'Supply line',
      b: 'Braided hose to the valve.',
      w: 'Kinked behind the fridge: low fill, small cubes.',
    },
    valve: {
      c: 'Water · technician',
      n: 'Water inlet valve',
      b: 'Opens to fill the ice maker and the dispenser.',
      w: 'The most common Maytag ice fault: $240 to $380.',
    },
    filltube: {
      c: 'Water · technician',
      n: 'Fill tube',
      b: 'Carries water up into the freezer.',
      w: 'Frozen solid: thaw and fix the cause; reroute $140 to $240.',
    },
  },
  brew: [
    {
      t: `Water leaves the ${t('shutoff', 'shutoff')} and the ${t('valve', 'valve')} opens for a few seconds.`,
      sc: 'A clogged screen lets only a trickle through.',
      cool: ['shutoff', 'supply', 'valve'], flows: ['fWater'], view: 'back',
      s: 'The filter sits in that path too.',
    },
    {
      t: `It runs up the ${t('filltube', 'fill tube')} into the freezer.`,
      sc: 'A frozen tube stops everything.',
      cool: ['filltube', 'cabinet'], flows: ['fWater'], view: 'back',
      s: 'Freezer about 0°F.',
    },
    {
      t: `It pours through the ${t('fillcup', 'fill cup')} into the ${t('mold', 'mold')}.`,
      sc: 'Scale makes cloudy, hollow cubes.',
      cool: ['fillcup', 'mold'], flows: ['fFill'], view: 'module',
      s: 'It freezes, then a heater frees the cubes.',
    },
    {
      t: `The ${t('ejector', 'fingers')} sweep the cubes out; the ${t('arm', 'arm')} checks the bin.`,
      cool: ['ejector', 'housing', 'arm'], view: 'module',
      s: 'Arm up: bin full, stop.',
    },
    {
      t: `In the door, the ${t('sensors', 'sensors')} watch the level and the ${t('auger', 'auger')} feeds the ${t('chute', 'chute')}.`,
      sc: 'Clumped ice stalls the auger.',
      cool: ['doormaker', 'sensors', 'bin', 'auger', 'augermotor', 'chute'], flows: ['fIce'], view: 'door',
      s: 'Optical models skip the arm.',
    },
  ],
  steam: [
    {
      t: `First the ${t('arm', 'arm')} or the ${t('sensors', 'sensors')}.`,
      glow: ['arm'], view: 'module',
      s: 'Off by mistake is the most common call.',
    },
    {
      t: `Then the water: ${t('shutoff', 'shutoff')}, ${t('supply', 'line')}, filter.`,
      glow: ['shutoff', 'supply'], view: 'back',
      s: 'A filter older than six months.',
    },
    {
      t: `A frozen ${t('filltube', 'fill tube')}.`,
      glow: ['filltube'], view: 'back',
      s: 'Thaw it, then find out why it froze.',
    },
    {
      t: `The ${t('valve', 'inlet valve')}.`,
      glow: ['valve'], view: 'back',
      s: '$240 to $380.',
    },
    {
      t: `Last the ${t('mold', 'module')} itself.`,
      glow: ['mold', 'housing'], view: 'module',
      s: '$280 to $440.',
    },
  ],
  done: {
    brew: 'Valve, fill tube, mold, harvest, bin. Tap any part, or see the order we check a Maytag that stopped making ice.',
    brewsc: 'That is a Maytag ice maker after years of hard water and no filter changes. Turn the mode off to compare.',
    steam: 'Switch, water, fill tube, valve, then the module: cheapest and most likely first. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Maytag ice maker is doing. Red is what we check first, blue is next.',
    items: {
      none: {
        t: 'No ice at all',
        s: ['arm', 'valve', 'filltube'],
        u: 'Switch, water, fill tube.',
        c: 'Push the arm down; check the shutoff.',
      },
      small: {
        t: 'Small or hollow cubes',
        s: ['valve', 'supply', 'mold'],
        u: 'Low water: filter, line, valve.',
        c: 'Change the filter.',
      },
      clump: {
        t: 'Ice clumped together',
        s: ['bin', 'compartment'],
        u: 'Door seal or freezer temperature.',
        c: 'Empty the bin; check the door closes.',
      },
      nodispense: {
        t: 'Ice but won\'t dispense',
        s: ['auger', 'augermotor', 'chute'],
        u: 'Clump, chute flap, auger motor.',
        c: 'Break up the ice in the bin.',
      },
      stuck: {
        t: 'Cubes stuck in the mold',
        s: ['ejector', 'housing', 'mold'],
        u: 'Heater, motor or the module.',
        c: 'Note if the fingers are mid-turn.',
      },
      leak: {
        t: 'Water in the bin or on the floor',
        s: ['valve', 'fillcup'],
        u: 'Valve not closing, overflow.',
        c: 'Shut the water if it keeps running.',
      },
      full: {
        t: 'Stops before the bin is full',
        s: ['sensors', 'arm'],
        u: 'Dirty sensors or a stuck arm.',
        c: 'Wipe the sensor windows.',
      },
      slow: {
        t: 'Makes ice slowly',
        s: ['condenser', 'filltube'],
        u: 'Warm freezer or weak fill.',
        c: 'Check the freezer is near 0°F.',
      },
    },
  },
};
