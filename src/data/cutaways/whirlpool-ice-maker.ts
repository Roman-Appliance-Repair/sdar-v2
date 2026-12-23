// Whirlpool refrigerator ice maker: the modular crescent-cube unit, the in-door compartment of an optical
// (infrared) model, and the water path at the back. Three generated pictures with no brand marks: the module
// out of the freezer (served x 80–1140, y 120–820), the in-door compartment with its cover off (x 170–790,
// y 60–760) and the lower back with the inlet valve (x 60–1020, y 60–950). Facts from
// refrigerator-repair/whirlpool-ice-maker-not-working; prices from brands/whirlpool-ice-maker-repair at the
// higher of our pages (owner ruling 2026-12-23).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const whirlpoolIceMaker: CutawayData = {
  slug: 'whirlpool-ice-maker',
  scope: 'wim',
  imgPrefix: 'whirlpool-ice-maker',
  figLabel: 'FIG. 01 · Whirlpool refrigerator ice maker: the crescent module, the in-door optical compartment, and the water valve at the back',
  views: [
    {
      key: 'module', label: 'Modular · out of the freezer',
      alt: 'A crescent-cube ice maker taken out of the freezer: an aluminum mold with crescent cubes, black ejector fingers on a shaft above it, a black control housing with the motor at the front end, a bent wire feeler arm hanging in front of the mold, and a white fill cup at the back end.',
      baseImage: '/images/guides/whirlpool-ice-maker/cutaway-module',
      baseSize: [1590, 1050],
      viewBox: [80, 120, 1060, 700],
      hidden: [
        { id: 'pFill', d: 'M1080,300 C1000,320 900,360 800,400 C650,450 500,500 380,540' },
      ],
      flows: [
        { id: 'fFill', cls: 'cold', href: 'pFill' },
      ],
      shapes: [
        '<polygon data-part="mold" points="345,425 1025,300 1025,450 360,738 345,600"/>',
        '<polygon data-part="ejector" points="290,195 840,195 840,300 470,420 290,420"/>',
        '<polygon data-part="fillcup" points="870,150 1110,150 1110,470 870,470"/>',
        '<polygon data-part="housing" points="100,335 355,335 355,745 100,745"/>',
        '<polygon data-part="arm" points="330,460 500,700 500,790 420,790 300,470"/>',
      ].join('\n'),
      anchor: {
        mold: [700, 470], ejector: [560, 300], fillcup: [990, 220], housing: [200, 450], arm: [460, 760],
      },
    },
    {
      key: 'door', label: 'In the door · optical',
      alt: 'The ice compartment in the left door of a refrigerator with its cover off: a white ice maker unit at the top, two small round infrared sensor windows below it, a clear ice bin with a steel auger spiral, a black coupling at the back of the bin and the chute opening at the bottom.',
      baseImage: '/images/guides/whirlpool-ice-maker/cutaway-door',
      baseSize: [930, 1050],
      viewBox: [170, 60, 620, 700],
      hidden: [
        { id: 'pIce', d: 'M530,400 C530,460 520,520 510,580 C540,640 580,680 600,710' },
      ],
      flows: [
        { id: 'fIce', cls: 'cold', href: 'pIce' },
      ],
      shapes: [
        '<polygon data-part="compartment" points="195,150 770,150 770,760 195,760"/>',
        '<polygon data-part="bin" points="315,485 740,485 740,672 315,672"/>',
        '<polygon data-part="auger" points="355,575 505,575 505,660 355,660"/>',
        '<polygon data-part="chute" points="505,612 692,612 692,722 505,722"/>',
        '<polygon data-part="augermotor" points="532,512 602,512 602,578 532,578"/>',
        '<polygon data-part="doormaker" points="345,195 712,195 712,405 345,405"/>',
        '<polygon data-part="sensors" points="392,412 562,412 562,458 392,458"/>',
      ].join('\n'),
      anchor: {
        compartment: [740, 260], bin: [700, 520], auger: [430, 620], chute: [600, 690], augermotor: [567, 545], doormaker: [520, 280], sensors: [478, 435],
      },
    },
    {
      key: 'back', label: 'Back · water in',
      alt: 'The lower back of a refrigerator pulled from the wall: a braided supply line from a quarter-turn shutoff on the wall to a black water inlet valve on the back panel, a thin white tube from the valve up the back into a hole near the top, and the black condenser coil below.',
      baseImage: '/images/guides/whirlpool-ice-maker/cutaway-back',
      baseSize: [1440, 1335],
      viewBox: [60, 60, 960, 890],
      hidden: [
        { id: 'pWater', d: 'M160,700 C300,690 420,660 560,650 C610,600 620,400 625,110' },
      ],
      flows: [
        { id: 'fWater', cls: 'cold', href: 'pWater' },
      ],
      shapes: [
        '<polygon data-part="cabinet" points="400,60 1020,60 1020,750 400,750"/>',
        '<polygon data-part="condenser" points="400,750 1020,750 1020,945 400,945"/>',
        '<polygon data-part="shutoff" points="88,652 218,652 218,742 88,742"/>',
        '<polygon data-part="supply" points="205,638 522,638 522,722 205,722"/>',
        '<polygon data-part="valve" points="518,572 652,572 652,712 518,712"/>',
        '<polygon data-part="filltube" points="598,90 652,90 652,575 598,575"/>',
      ].join('\n'),
      anchor: {
        cabinet: [850, 400], condenser: [800, 860], shutoff: [150, 697], supply: [360, 680], valve: [585, 640], filltube: [625, 330],
      },
    },
  ],
  controls: { start: 'Make ice', steam: 'No ice', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Water and ice' },
  ],
  idle: 'Tap any part on any of the three pictures, or make a batch of ice and follow the water from the shutoff on the wall to the bin.',
  lead: 'Two walk-throughs: how a Whirlpool makes a batch of ice, and the order our techs check one that stopped.',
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
      w: 'The most common Whirlpool ice fault: $240 to $380.',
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
    brew: 'Valve, fill tube, mold, harvest, bin. Tap any part, or see the order we check a Whirlpool that stopped making ice.',
    brewsc: 'That is a Whirlpool ice maker after years of hard water and no filter changes. Turn the mode off to compare.',
    steam: 'Switch, water, fill tube, valve, then the module: cheapest and most likely first. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Whirlpool ice maker is doing. Red is what we check first, blue is next.',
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
