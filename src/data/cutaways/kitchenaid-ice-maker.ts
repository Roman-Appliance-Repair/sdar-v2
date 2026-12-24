// KitchenAid refrigerator ice maker: the modular crescent-cube unit, the in-door compartment of a built-in
// French-door model with infrared bin sensors, and the water path at the back. Three generated pictures: the
// module on a countertop (served x 0–1024, y 200–760), the in-door compartment with its cover off (x 170–770,
// y 90–890) and the lower back with the inlet valve (x 60–1000, y 0–940). Facts from
// brands/kitchenaid-refrigerator-repair; prices at the higher of our KitchenAid and ice maker pages (owner
// ruling 2026-12-23). Logos left as generated (owner ruling 2026-12-24).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const kitchenaidIceMaker: CutawayData = {
  slug: 'kitchenaid-ice-maker',
  scope: 'kim',
  imgPrefix: 'kitchenaid-ice-maker',
  figLabel: 'FIG. 01 · KitchenAid refrigerator ice maker: the crescent module, the in-door optical compartment, and the water valve at the back',
  views: [
    {
      key: 'module', label: 'Modular · out of the freezer',
      alt: 'A crescent-cube ice maker module out of the refrigerator on a granite counter: an aluminum mold full of half-moon cubes, black ejector fingers on a shaft above it, a black control housing with the motor at the left end, a bent wire feeler arm hanging in front, and a white fill cup at the right end.',
      baseImage: '/images/guides/kitchenaid-ice-maker/cutaway-module',
      baseSize: [1536, 840],
      viewBox: [0, 200, 1024, 560],
      hidden: [
        { id: 'pFill', d: 'M900,330 C820,380 700,420 560,450 C430,470 330,480 250,490' },
      ],
      flows: [
        { id: 'fFill', cls: 'cold', href: 'pFill' },
      ],
      shapes: [
        '<polygon data-part="mold" points="150,440 900,440 900,612 150,612"/>',
        '<polygon data-part="ejector" points="300,345 830,345 830,440 300,440"/>',
        '<polygon data-part="fillcup" points="755,272 1008,272 1008,640 840,640 840,440 755,340"/>',
        '<polygon data-part="housing" points="20,228 240,228 240,630 20,630"/>',
        '<polygon data-part="arm" points="245,340 300,340 272,690 435,728 540,600 553,600 442,744 255,712"/>',
      ].join('\n'),
      anchor: {
        mold: [520, 525], ejector: [560, 392], fillcup: [920, 400], housing: [130, 430], arm: [350, 715],
      },
    },
    {
      key: 'door', label: 'In the door · optical',
      alt: 'The ice compartment in the left door of a stainless built-in French-door refrigerator with its cover off: a white ice maker with its gears at the top, a clear bin of crescent cubes with a steel auger spiral, a black drive coupling behind it, a small round infrared sensor window on each side wall and the chute opening below.',
      baseImage: '/images/guides/kitchenaid-ice-maker/cutaway-door',
      baseSize: [900, 1200],
      viewBox: [170, 90, 600, 800],
      hidden: [
        { id: 'pIce', d: 'M470,340 C470,450 460,560 470,700 C478,760 470,800 470,820' },
      ],
      flows: [
        { id: 'fIce', cls: 'cold', href: 'pIce' },
      ],
      shapes: [
        '<polygon data-part="compartment" points="185,110 282,110 282,860 185,860"/>',
        '<polygon data-part="bin" points="290,355 655,355 655,755 290,755"/>',
        '<polygon data-part="doormaker" points="298,150 655,150 655,330 298,330"/>',
        '<polygon data-part="auger" points="432,330 515,330 515,700 432,700"/>',
        '<polygon data-part="augermotor" points="528,362 615,362 615,462 528,462"/>',
        '<polygon data-part="chute" points="350,775 590,775 590,850 350,850"/>',
        '<polygon data-part="sensors" points="212,455 260,455 260,500 212,500"/>',
        '<polygon data-part="sensors" points="682,455 732,455 732,500 682,500"/>',
      ].join('\n'),
      anchor: {
        compartment: [232, 780], bin: [360, 640], doormaker: [400, 240], auger: [473, 420], augermotor: [571, 412], chute: [470, 812], sensors: [236, 478],
      },
    },
    {
      key: 'back', label: 'Back · water in',
      alt: 'The lower back of a stainless refrigerator pulled from the wall: a braided supply line from a quarter-turn shutoff on the wall to a black inlet valve on the back panel, a thin white tube from the valve up the back, and the dusty condenser coil and fan below.',
      baseImage: '/images/guides/kitchenaid-ice-maker/cutaway-back',
      baseSize: [1410, 1410],
      viewBox: [60, 0, 940, 940],
      hidden: [
        { id: 'pWater', d: 'M112,652 C200,650 300,600 420,555 C470,540 500,535 518,522 C500,350 470,150 432,0' },
      ],
      flows: [
        { id: 'fWater', cls: 'cold', href: 'pWater' },
      ],
      shapes: [
        '<polygon data-part="cabinet" points="570,0 950,0 950,670 570,670"/>',
        '<polygon data-part="condenser" points="385,690 900,690 900,920 385,920"/>',
        '<polygon data-part="shutoff" points="70,615 155,615 155,690 70,690"/>',
        '<polygon data-part="supply" points="150,640 230,612 330,578 420,546 440,560 330,610 230,650 155,668"/>',
        '<polygon data-part="valve" points="438,528 560,528 560,622 438,622"/>',
        '<polygon data-part="filltube" points="415,0 447,0 532,522 505,522"/>',
      ].join('\n'),
      anchor: {
        cabinet: [760, 330], condenser: [640, 805], shutoff: [112, 652], supply: [300, 610], valve: [499, 575], filltube: [470, 250],
      },
    },
  ],
  controls: { start: 'Make ice', steam: 'No ice', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Water and ice' },
  ],
  idle: 'Tap any part on any of the three pictures, or make a batch of ice and follow the water from the shutoff on the wall to the bin.',
  lead: 'Two walk-throughs: how a KitchenAid makes a batch of ice, and the order our techs check one that stopped.',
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
      w: 'Module swap $300 to $520 when the heater or thermostat fails.',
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
      b: 'Insulated box in the left door of a French-door model.',
      w: 'Frost inside: the cover or door isn\'t sealing.',
    },
    doormaker: {
      c: 'Door · technician',
      n: 'In-door ice maker',
      b: 'Optical models make ice right in the door.',
      w: 'No harvest with water reaching it: module $300 to $520.',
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
      w: 'The most common KitchenAid ice fault after the filter: $290 to $520.',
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
      s: '$290 to $520.',
    },
    {
      t: `Last the ${t('mold', 'module')} itself.`,
      glow: ['mold', 'housing'], view: 'module',
      s: '$300 to $520.',
    },
  ],
  done: {
    brew: 'Valve, fill tube, mold, harvest, bin. Tap any part, or see the order we check a KitchenAid that stopped making ice.',
    brewsc: 'That is a KitchenAid ice maker after years of hard water and no filter changes. Turn the mode off to compare.',
    steam: 'Switch, water, fill tube, valve, then the module: cheapest and most likely first. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your KitchenAid ice maker is doing. Red is what we check first, blue is next.',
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
