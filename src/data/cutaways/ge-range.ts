// GE freestanding range: the gas cooktop with one grate lifted, a gas oven with the floor panel out, and an
// electric True Convection oven cavity. Three generated pictures with no brand marks: cooktop (served
// x 10–1010, y 10–1000), gas oven (x 20–1010, y 40–1000), electric (x 20–1010, y 30–990). Facts from
// brands/ge-range-repair, ge-stove-repair and ge-oven-repair; prices at the higher of our pages (owner
// ruling 2026-12-23).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const geRange: CutawayData = {
  slug: 'ge-range',
  scope: 'ger',
  imgPrefix: 'ge-range',
  figLabel: 'FIG. 01 · GE range: the gas cooktop, a gas oven with the floor panel out, and an electric True Convection oven',
  views: [
    {
      key: 'cooktop', label: 'Gas cooktop',
      alt: 'A stainless 30-inch gas range with one cast-iron grate lifted: four round sealed burners with black caps, an oval center burner, white spark igniters beside the rear-left burner, five control knobs, the back-guard display and the oven door below.',
      baseImage: '/images/guides/ge-range/cutaway-cooktop',
      baseSize: [1500, 1485],
      viewBox: [10, 10, 1000, 990],
      hidden: [
        { id: 'pGas', d: 'M330,760 C330,700 330,640 330,590' },
      ],
      flows: [
        { id: 'fGas', cls: 'hot', href: 'pGas' },
      ],
      shapes: [
        '<polygon data-part="body" points="140,260 990,520 960,1000 230,1000"/>',
        '<polygon data-part="grate" points="15,90 380,15 435,320 145,430"/>',
        '<polygon data-part="console" points="378,85 512,85 512,168 378,168"/>',
        '<polygon data-part="burner" points="255,495 412,495 412,612 255,612"/>',
        '<polygon data-part="oval" points="430,355 600,355 600,512 430,512"/>',
        '<polygon data-part="rearburner" points="228,372 342,372 342,458 228,458"/>',
        '<polygon data-part="igniter" points="240,418 305,418 305,452 240,452"/>',
        '<polygon data-part="cap" points="688,408 812,408 812,500 688,500"/>',
        '<polygon data-part="knobs" points="290,705 900,570 918,642 340,800"/>',
        '<polygon data-part="door" points="262,842 962,700 942,1000 282,1000"/>',
      ].join('\n'),
      anchor: {
        body: [880, 560], grate: [220, 230], console: [445, 125], burner: [333, 553], oval: [515, 433], rearburner: [285, 395], igniter: [272, 435], cap: [750, 454], knobs: [600, 680], door: [600, 900],
      },
    },
    {
      key: 'gasoven', label: 'Gas oven · floor out',
      alt: 'A gas oven with the door open and the floor panel removed: the oven burner tube across the bottom with its flame ports, a gray glow-bar igniter on a bracket below it, the broil burner at the top of the cavity, the temperature sensor probe on the back wall, and the door hinges.',
      baseImage: '/images/guides/ge-range/cutaway-gasoven',
      baseSize: [1485, 1440],
      viewBox: [20, 40, 990, 960],
      hidden: [
        { id: 'pFlame', d: 'M260,720 C400,690 560,690 800,720' },
        { id: 'pHeat', d: 'M500,700 C500,600 510,480 520,360' },
      ],
      flows: [
        { id: 'fFlame', cls: 'hot', href: 'pFlame' },
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
      ],
      shapes: [
        '<polygon data-part="cavity" points="130,290 890,290 890,850 130,850"/>',
        '<polygon data-part="broil" points="292,302 738,302 738,338 292,338"/>',
        '<polygon data-part="sensor" points="528,358 618,358 618,512 528,512"/>',
        '<polygon data-part="tube" points="232,702 822,702 822,752 232,752"/>',
        '<polygon data-part="glowbar" points="538,758 772,758 772,832 538,832"/>',
        '<polygon data-part="valves" points="162,105 862,105 862,165 162,165"/>',
        '<polygon data-part="hinge" points="78,828 118,828 118,912 78,912"/>',
      ].join('\n'),
      anchor: {
        cavity: [210, 560], broil: [515, 320], sensor: [573, 435], tube: [400, 727], glowbar: [655, 795], valves: [512, 135], hinge: [98, 870],
      },
    },
    {
      key: 'electric', label: 'Electric · True Convection',
      alt: 'An electric convection oven cavity with the door open: the looped bake element along the bottom, the broil element at the top, the round convection fan cover on the back wall, the temperature sensor probe at the upper left, one rack, the woven door gasket and the self-clean latch slot above the opening.',
      baseImage: '/images/guides/ge-range/cutaway-electric',
      baseSize: [1485, 1440],
      viewBox: [20, 30, 990, 960],
      hidden: [
        { id: 'pConv', d: 'M520,450 C420,420 300,520 260,640 C380,700 640,700 780,620' },
      ],
      flows: [
        { id: 'fConv', cls: 'hot', href: 'pConv' },
      ],
      shapes: [
        '<path data-part="gasket" fill-rule="evenodd" d="M45,110 L985,110 L985,905 L45,905 Z M78,145 L950,145 L950,892 L78,892 Z"/>',
        '<polygon data-part="cavity2" points="78,145 950,145 950,892 78,892"/>',
        '<polygon data-part="broil2" points="235,158 792,158 792,208 235,208"/>',
        '<polygon data-part="convfan" points="355,298 682,298 682,612 355,612"/>',
        '<polygon data-part="sensor2" points="128,242 332,242 332,348 128,348"/>',
        '<polygon data-part="rack" points="98,452 932,452 932,532 98,532"/>',
        '<polygon data-part="bake" points="198,698 832,698 832,852 198,852"/>',
        '<polygon data-part="latch" points="408,38 616,38 616,82 408,82"/>',
      ].join('\n'),
      anchor: {
        gasket: [965, 500], cavity2: [180, 640], broil2: [512, 182], convfan: [518, 400], sensor2: [230, 295], rack: [800, 492], bake: [515, 800], latch: [512, 60],
      },
    },
  ],
  controls: { start: 'Light it', steam: 'Won\'t heat', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'Gas, flame and heat' },
  ],
  idle: 'Tap any part on any of the three pictures, or press Light it and follow a burner, then the gas and electric ovens.',
  lead: 'Two walk-throughs: how a GE range lights and heats, and the order our techs check one whose oven won\'t heat.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years of hard cooking.',
  },
  scale: {
    part: 'burner',
    on: 'Years-later mode: tap the front burner, the spark igniter, the glow-bar igniter or the door gasket to see good next to years of hard cooking.',
    off: 'Back to a well-kept range.',
  },
  negParts: ['burner', 'igniter', 'glowbar', 'gasket'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    burner: 'Ports clogged with burnt-on food. Uneven, yellow flame.',
    igniter: 'Caked with grease and cracked. Clicks, no light.',
    glowbar: 'Dull, ashy, a hairline crack. Glows but the oven won\'t fire.',
    gasket: 'Flattened and torn. Heat escapes; the oven runs long.',
  },
  parts: {
    body: {
      c: 'Cooktop',
      n: 'Cooktop',
      b: 'Sealed burners in a one-piece top.',
      w: 'Spills stay on top, out of the burner box.',
    },
    grate: {
      c: 'Cooktop · you can check',
      n: 'Grate',
      b: 'Cast iron that holds the pans.',
      w: 'Seat it flat; a rocking grate tips pots.',
    },
    console: {
      c: 'Controls · technician',
      n: 'Oven controls',
      b: 'Display, clock and F-codes.',
      w: 'Board $440 to $720.',
    },
    burner: {
      c: 'Cooktop · you can check',
      n: 'Burner and cap',
      b: 'Spreads the flame evenly.',
      w: 'Clean the ports; a cap that isn\'t seated lights poorly. Cap $80 to $160.',
    },
    oval: {
      c: 'Cooktop',
      n: 'Center oval burner',
      b: 'For a griddle on many models.',
      w: 'Same checks as the round burners.',
    },
    rearburner: {
      c: 'Cooktop · you can check',
      n: 'Rear burner',
      b: 'Sealed burner with its cap off.',
      w: 'Look straight down at the ports.',
    },
    igniter: {
      c: 'Cooktop · technician',
      n: 'Spark igniter',
      b: 'Sparks to light the burner.',
      w: 'Clean or replace $140 to $220; the spark module behind it $180 to $280.',
    },
    cap: {
      c: 'Cooktop · you can check',
      n: 'Burner cap',
      b: 'Sits on the burner head.',
      w: 'Clicks and won\'t catch: reseat it.',
    },
    knobs: {
      c: 'Controls · you can check',
      n: 'Knobs',
      b: 'Each turns a gas valve and a spark switch.',
      w: 'Knob $80 to $140; a valve $240 to $380.',
    },
    door: {
      c: 'Oven',
      n: 'Oven door',
      b: 'Seals the cavity.',
      w: 'Sags at 8 to 12 years: hinges $295 to $435.',
    },
    cavity: {
      c: 'Gas oven',
      n: 'Oven cavity',
      b: 'Floor panel lifted out.',
      w: 'Never cover the floor with foil.',
    },
    broil: {
      c: 'Gas oven · technician',
      n: 'Broil burner',
      b: 'Flame at the top for broiling.',
      w: 'Has its own igniter.',
    },
    sensor: {
      c: 'Oven · technician',
      n: 'Temperature sensor',
      b: 'Tells the board how hot it is.',
      w: 'Drifted: runs hot or cold, or an F-code. $200 to $340.',
    },
    tube: {
      c: 'Gas oven · technician',
      n: 'Oven burner',
      b: 'The bake flame.',
      w: 'Won\'t light: the igniter first.',
    },
    glowbar: {
      c: 'Gas oven · technician',
      n: 'Glow-bar igniter',
      b: 'Glows hot enough to open the gas valve.',
      w: 'The usual gas no-heat part: $240 to $340.',
    },
    valves: {
      c: 'Gas · technician',
      n: 'Burner valves',
      b: 'Behind the knobs.',
      w: 'Never take the manifold apart.',
    },
    hinge: {
      c: 'Oven · technician',
      n: 'Door hinge',
      b: 'Holds the door square.',
      w: 'A pair runs $295 to $435.',
    },
    cavity2: {
      c: 'Electric oven',
      n: 'Electric oven cavity',
      b: 'Bake, broil and convection.',
      w: 'Profile, Café and Monogram add True Convection.',
    },
    broil2: {
      c: 'Electric oven · technician',
      n: 'Broil element',
      b: 'Top heat.',
      w: 'Broken loop: $265 to $385.',
    },
    convfan: {
      c: 'Convection · technician',
      n: 'Convection fan and third element',
      b: 'True Convection heats the air at the fan.',
      w: 'Fan motor $285 to $440; third element $285 to $425.',
    },
    sensor2: {
      c: 'Oven · technician',
      n: 'Oven sensor',
      b: 'Same job in the electric oven.',
      w: '$200 to $340.',
    },
    rack: {
      c: 'Oven · you can check',
      n: 'Rack',
      b: 'Holds the pans.',
      w: 'Pull racks out before self-clean.',
    },
    bake: {
      c: 'Electric oven · technician',
      n: 'Bake element',
      b: 'Bottom heat.',
      w: 'Burned out: the usual electric no-heat part, $245 to $360.',
    },
    latch: {
      c: 'Self-clean · technician',
      n: 'Door lock',
      b: 'Locks the door for self-clean.',
      w: 'Stuck locked: lock motor $440 to $640.',
    },
    gasket: {
      c: 'Oven · you can check',
      n: 'Door gasket',
      b: 'Seals heat in.',
      w: 'Torn or flat: $195 to $340.',
    },
  },
  brew: [
    {
      t: `A ${t('knobs', 'knob')} opens a valve and the ${t('igniter', 'igniter')} sparks.`,
      sc: 'A greasy igniter clicks without lighting.',
      cool: ['knobs', 'igniter'], flows: ['fGas'], view: 'cooktop',
      s: 'Clicking stops when it lights.',
    },
    {
      t: `The flame spreads under the ${t('cap', 'cap')} and around the ${t('burner', 'burner')}.`,
      sc: 'Clogged ports, uneven flame.',
      cool: ['burner', 'cap', 'rearburner'], view: 'cooktop',
      s: 'Blue and even is right.',
    },
    {
      t: `In a gas oven the ${t('glowbar', 'glow-bar')} heats until the valve opens to the ${t('tube', 'oven burner')}.`,
      sc: 'A weak glow-bar never opens it.',
      cool: ['glowbar', 'tube'], flows: ['fFlame', 'fHeat'], view: 'gasoven',
      s: 'It takes a minute or so.',
    },
    {
      t: `The ${t('sensor', 'sensor')} reports to the board, which cycles the flame.`,
      cool: ['sensor', 'broil'], view: 'gasoven',
      s: 'Drift means wrong temperatures.',
    },
    {
      t: `In an electric oven the ${t('bake', 'bake element')} and ${t('convfan', 'convection fan')} share the work.`,
      sc: 'A torn gasket lets the heat out.',
      cool: ['bake', 'convfan', 'broil2', 'sensor2', 'gasket'], flows: ['fConv'], view: 'electric',
      s: 'True Convection heats the moving air.',
    },
  ],
  steam: [
    {
      t: `Gas: the ${t('glowbar', 'glow-bar igniter')}.`,
      glow: ['glowbar'], view: 'gasoven',
      s: '$240 to $340.',
    },
    {
      t: `Electric: the ${t('bake', 'bake element')}.`,
      glow: ['bake'], view: 'electric',
      s: '$245 to $360.',
    },
    {
      t: `Then the ${t('sensor2', 'sensor')}.`,
      glow: ['sensor2'], view: 'electric',
      s: '$200 to $340.',
    },
    {
      t: `Last the ${t('console', 'control board')}.`,
      glow: ['console'], view: 'cooktop',
      s: '$440 to $720.',
    },
  ],
  done: {
    brew: 'Valve, spark, flame, then the ovens. Tap any part, or see the order we check a GE oven that won\'t heat.',
    brewsc: 'That is a GE range after years of hard cooking. Turn the mode off to compare.',
    steam: 'Igniter or element first, then the sensor, then the board. If you smell gas, stop. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your GE range is doing. Red is what we check first, blue is next.',
    items: {
      click: {
        t: 'Burner clicks but won\'t light',
        s: ['igniter', 'cap', 'burner'],
        u: 'Cap, wet or dirty igniter, then the module.',
        c: 'Reseat the cap; let a wet burner dry.',
      },
      keepclick: {
        t: 'Keeps clicking after it lights',
        s: ['igniter', 'knobs'],
        u: 'Moisture or a shorting switch.',
        c: 'Dry the cooktop; note which burner.',
      },
      gasoven: {
        t: 'Gas oven won\'t heat',
        s: ['glowbar', 'tube'],
        u: 'Weak glow-bar igniter.',
        c: 'Look through the floor: glow, no flame?',
      },
      electric: {
        t: 'Electric oven won\'t heat',
        s: ['bake', 'console'],
        u: 'Bake element, then the board.',
        c: 'Look for a break or blister on the element.',
      },
      temp: {
        t: 'Runs hot or cold',
        s: ['sensor', 'sensor2', 'gasket'],
        u: 'Drifted sensor or a leaky gasket.',
        c: 'Check the gasket for gaps.',
      },
      uneven: {
        t: 'Bakes unevenly',
        s: ['convfan', 'bake'],
        u: 'Third element or a failing bake element.',
        c: 'Try one rack in the middle.',
      },
      locked: {
        t: 'Door stuck after self-clean',
        s: ['latch'],
        u: 'Lock motor or switch.',
        c: 'Let it cool fully first.',
      },
      fcode: {
        t: 'F-code on the display',
        s: ['console', 'sensor'],
        u: 'Often a sensor or a loose connector.',
        c: 'Write the code down; cut power a minute.',
      },
    },
  },
};
