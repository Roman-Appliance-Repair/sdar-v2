// GE over-the-range microwave: the front with the door open and the filters underneath, the chassis with the
// wrapper off, and the cavity of an Advantium speed-cook model with its halogen lamps. Three generated pictures
// with no brand marks (labels blurred): front (served x 10–1024, y 170–830), inside (x 80–1180, y 30–860),
// Advantium (x 20–930, y 150–1000). Facts from brands/ge-microwave-repair and the generic microwave guide;
// prices at the higher of our pages (owner ruling 2026-12-23).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const geMicrowave: CutawayData = {
  slug: 'ge-microwave',
  scope: 'gem',
  imgPrefix: 'ge-microwave',
  figLabel: 'FIG. 01 · GE over-the-range microwave: the front with the door open, the chassis with the wrapper off, and an Advantium cavity',
  views: [
    {
      key: 'front', label: 'Front · door open',
      alt: 'A stainless over-the-range microwave under a white cabinet with the door swung open: the cavity with a glass turntable, the waveguide cover on the right inner wall, two latch hooks on the door edge and their slots in the frame, the keypad on the right, and underneath two mesh grease filters and cooktop lights.',
      baseImage: '/images/guides/ge-microwave/cutaway-front',
      baseSize: [1521, 990],
      viewBox: [10, 170, 1014, 660],
      hidden: [
        { id: 'pWave', d: 'M800,470 C700,470 600,500 540,560' },
        { id: 'pVent', d: 'M470,790 C520,700 600,600 640,260' },
      ],
      flows: [
        { id: 'fWave', cls: 'hot', href: 'pWave' },
        { id: 'fVent', cls: 'vent', href: 'pVent' },
      ],
      shapes: [
        '<polygon data-part="cavity" points="300,305 855,305 855,650 300,650"/>',
        '<polygon data-part="door" points="60,180 300,240 300,720 135,830 60,830"/>',
        '<polygon data-part="screen" points="150,255 285,270 285,730 150,740"/>',
        '<polygon data-part="latch" points="132,352 205,352 205,665 132,665"/>',
        '<polygon data-part="turntable" points="335,580 760,580 760,642 335,642"/>',
        '<polygon data-part="waveguide" points="765,385 830,385 830,560 765,560"/>',
        '<polygon data-part="slots" points="888,358 916,358 916,588 888,588"/>',
        '<polygon data-part="keypad" points="958,310 1024,310 1024,645 958,645"/>',
        '<polygon data-part="grease" points="312,732 965,732 965,805 312,805"/>',
        '<polygon data-part="lights" points="240,752 302,752 302,792 240,792"/>',
      ].join('\n'),
      anchor: {
        cavity: [520, 420], door: [95, 560], screen: [220, 500], latch: [170, 380], turntable: [550, 612], waveguide: [798, 470], slots: [902, 470], keypad: [990, 470], grease: [640, 768], lights: [270, 772],
      },
    },
    {
      key: 'inside', label: 'Inside · wrapper off',
      alt: 'An over-the-range microwave on a workbench with its outer wrapper off: the long vent fan motor with two blower wheels across the top, the control board behind the keypad, a stack of three door switches, the magnetron with cooling fins, the high-voltage transformer, capacitor and diode on the chassis floor, and the line fuse.',
      baseImage: '/images/guides/ge-microwave/cutaway-inside',
      baseSize: [1650, 1245],
      viewBox: [80, 30, 1100, 830],
      hidden: [
        { id: 'pHv', d: 'M740,660 C800,640 850,600 890,560 C930,500 950,450 960,400' },
        { id: 'pAir', d: 'M300,110 C400,130 520,150 700,180' },
      ],
      flows: [
        { id: 'fHv', cls: 'hot', href: 'pHv' },
        { id: 'fAir', cls: 'vent', href: 'pAir' },
      ],
      shapes: [
        '<polygon data-part="ventfan" points="250,50 1000,55 1000,240 760,300 250,250"/>',
        '<polygon data-part="board" points="140,195 390,215 390,420 140,410"/>',
        '<polygon data-part="keypad2" points="385,245 600,290 600,850 395,830"/>',
        '<polygon data-part="switches" points="588,295 690,295 690,612 588,612"/>',
        '<polygon data-part="magnetron" points="850,265 1078,290 1078,495 850,495"/>',
        '<polygon data-part="transformer" points="650,552 842,552 842,768 650,768"/>',
        '<polygon data-part="capacitor" points="845,520 938,520 938,700 845,700"/>',
        '<polygon data-part="diode" points="612,612 662,612 662,782 612,782"/>',
        '<polygon data-part="fuse" points="1005,500 1068,500 1068,612 1005,612"/>',
      ].join('\n'),
      anchor: {
        ventfan: [520, 150], board: [260, 310], keypad2: [480, 560], switches: [640, 450], magnetron: [960, 380], transformer: [745, 660], capacitor: [890, 610], diode: [637, 700], fuse: [1036, 556],
      },
    },
    {
      key: 'advantium', label: 'Advantium · cavity',
      alt: 'The open cavity of a GE-style speed-cook microwave: two oval halogen lamps glowing in the ceiling, a lower halogen lamp under a black cooking tray, the waveguide panel on the right wall and the cavity vents.',
      baseImage: '/images/guides/ge-microwave/cutaway-advantium',
      baseSize: [1365, 1275],
      viewBox: [20, 150, 910, 850],
      hidden: [
        { id: 'pHeat', d: 'M270,300 C300,420 350,560 420,690' },
      ],
      flows: [
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
      ],
      shapes: [
        '<polygon data-part="cavity2" points="90,245 830,245 830,830 90,830"/>',
        '<polygon data-part="upperlamps" points="165,258 702,258 702,335 165,335"/>',
        '<polygon data-part="tray" points="118,640 755,640 755,738 118,738"/>',
        '<polygon data-part="lowerlamp" points="395,712 525,712 525,762 395,762"/>',
        '<polygon data-part="sidepanel" points="650,398 780,398 780,668 650,668"/>',
        '<polygon data-part="vents" points="795,318 830,318 830,472 795,472"/>',
        '<polygon data-part="doorglass" points="30,840 930,840 930,1000 30,1000"/>',
      ].join('\n'),
      anchor: {
        cavity2: [380, 500], upperlamps: [430, 296], tray: [430, 688], lowerlamp: [460, 737], sidepanel: [715, 530], vents: [812, 395], doorglass: [480, 930],
      },
    },
  ],
  controls: { start: 'Heat it', steam: 'No heat', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'Microwave energy and heat' },
    { cls: 'v', text: 'Air' },
  ],
  idle: 'Tap any part on any of the three pictures, or press Heat it and follow the power from the door switches to the food.',
  lead: 'Two walk-throughs: how a GE over-the-range microwave heats, and the order our techs check one that runs but stays cold.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years over a busy cooktop.',
  },
  scale: {
    part: 'grease',
    on: 'Years-later mode: tap the grease filters, the waveguide cover, the halogen lamps, or the charcoal filter by the vent fan to see good next to years without care.',
    off: 'Back to a well-kept microwave.',
  },
  negParts: ['grease', 'ventfan', 'waveguide', 'upperlamps'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    grease: 'Clogged with grease. The fan pulls hard and moves little.',
    ventfan: 'The charcoal filter in front of the fan, grimy. Smells come straight back.',
    waveguide: 'Burned through. That is the spark you saw.',
    upperlamps: 'A burned-out halogen behind a smoky cover. Speed-cook runs slow.',
  },
  parts: {
    cavity: {
      c: 'Cavity',
      n: 'Cooking cavity',
      b: 'Where the food sits.',
      w: 'Chipped paint that sparks: coating repair $120 to $280 on small areas.',
    },
    door: {
      c: 'Door',
      n: 'Door',
      b: 'Seals the energy in.',
      w: 'A door that won\'t close square: no start.',
    },
    screen: {
      c: 'Door',
      n: 'Door screen',
      b: 'Metal mesh you see through.',
      w: 'Damaged mesh: stop using it.',
    },
    latch: {
      c: 'Door · technician',
      n: 'Latch hooks',
      b: 'Press the door switches when it closes.',
      w: 'A broken hook leaves the switches open: no heat.',
    },
    slots: {
      c: 'Door · technician',
      n: 'Latch slots',
      b: 'The switches sit behind them.',
      w: 'Slams wear the switches out.',
    },
    turntable: {
      c: 'Plate · you can check',
      n: 'Turntable',
      b: 'Turns the food for even heat.',
      w: 'Coupler about $129; motor $200 to $340.',
    },
    waveguide: {
      c: 'Cavity · you can check',
      n: 'Waveguide cover',
      b: 'Mica sheet where the energy enters.',
      w: 'Burned: the usual spark. $169 to $209 total.',
    },
    keypad: {
      c: 'Controls',
      n: 'Keypad',
      b: 'Your commands to the board.',
      w: 'Dead keys: the membrane or the board.',
    },
    grease: {
      c: 'Vent · you can check',
      n: 'Grease filters',
      b: 'Catch cooking grease under the unit.',
      w: 'Wash them monthly in hot soapy water.',
    },
    lights: {
      c: 'Vent · you can check',
      n: 'Cooktop lights',
      b: 'Light the range below.',
      w: 'Out: usually just a bulb.',
    },
    ventfan: {
      c: 'Vent · technician',
      n: 'Vent fan',
      b: 'Pulls cooktop air out and cools the cabinet.',
      w: 'Noisy or dead: $200 to $340.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Control board',
      b: 'Runs the relays, timer and fan.',
      w: 'Relay that won\'t click: $440 to $680.',
    },
    keypad2: {
      c: 'Controls',
      n: 'Control panel',
      b: 'Keypad and display, from behind.',
      w: 'Ribbon cable to the board.',
    },
    switches: {
      c: 'Safety · technician',
      n: 'Door switches',
      b: 'Three switches confirm the door is shut.',
      w: 'One worn switch: no heat, or a blown fuse. $200 to $340.',
    },
    magnetron: {
      c: 'High voltage · technician',
      n: 'Magnetron',
      b: 'Makes the microwaves.',
      w: 'Year 7 to 10: $260 to $440. Hums, no heat.',
    },
    transformer: {
      c: 'High voltage · technician',
      n: 'HV transformer',
      b: 'Steps 120 volts up to thousands.',
      w: 'Never touch it. Technician only.',
    },
    capacitor: {
      c: 'High voltage · technician',
      n: 'HV capacitor',
      b: 'Doubles the voltage with the diode.',
      w: 'Holds a lethal charge even unplugged.',
    },
    diode: {
      c: 'High voltage · technician',
      n: 'HV diode',
      b: 'Works with the capacitor.',
      w: 'The most common no-heat part: $200 to $320.',
    },
    fuse: {
      c: 'Power · technician',
      n: 'Line fuse',
      b: 'Cuts power on a short.',
      w: 'Dead display: often this, about $169.',
    },
    cavity2: {
      c: 'Advantium',
      n: 'Speed-cook cavity',
      b: 'Halogen light plus microwaves.',
      w: 'Profile and Monogram models.',
    },
    upperlamps: {
      c: 'Advantium · technician',
      n: 'Upper halogen lamp',
      b: 'Brown and crisp from above.',
      w: 'A 1 to 3 year consumable: set $80 to $160.',
    },
    lowerlamp: {
      c: 'Advantium · technician',
      n: 'Lower halogen lamp',
      b: 'Heats from below the tray.',
      w: 'Out: food browns on top only.',
    },
    tray: {
      c: 'Advantium · you can check',
      n: 'Cooking tray',
      b: 'Sits under the food for speed-cook.',
      w: 'Use the right pan for the mode.',
    },
    sidepanel: {
      c: 'Cavity · you can check',
      n: 'Waveguide panel',
      b: 'Where the microwaves enter.',
      w: 'Keep it clean of spatter.',
    },
    vents: {
      c: 'Cavity',
      n: 'Cavity vents',
      b: 'Let steam and heat out.',
      w: 'Blocked vents trip the cutout.',
    },
    doorglass: {
      c: 'Door',
      n: 'Door glass',
      b: 'Inner window.',
      w: 'Cracked: replace before use.',
    },
  },
  brew: [
    {
      t: `The door closes; the ${t('latch', 'hooks')} press the ${t('switches', 'switches')}.`,
      sc: 'Worn switches mean no heat.',
      cool: ['latch', 'slots', 'switches'], view: 'front',
      s: 'All three must agree.',
    },
    {
      t: `The ${t('board', 'board')} closes a relay; the ${t('transformer', 'transformer')} steps up the voltage.`,
      cool: ['board', 'keypad2', 'transformer', 'fuse'], flows: ['fHv'], view: 'inside',
      s: 'Thousands of volts.',
    },
    {
      t: `The ${t('capacitor', 'capacitor')} and ${t('diode', 'diode')} feed the ${t('magnetron', 'magnetron')}.`,
      sc: 'The diode is the usual failure.',
      cool: ['capacitor', 'diode', 'magnetron'], flows: ['fHv'], view: 'inside',
      s: 'Energy goes into the cavity.',
    },
    {
      t: `It enters through the ${t('waveguide', 'waveguide cover')} and the ${t('turntable', 'plate')} turns the food.`,
      sc: 'Grease on the cover burns.',
      cool: ['waveguide', 'turntable', 'cavity'], flows: ['fWave'], view: 'front',
      s: 'The screen keeps it in.',
    },
    {
      t: `On Advantium, the ${t('upperlamps', 'upper halogen')} browns from above and the ${t('lowerlamp', 'lower lamp')} from below.`,
      cool: ['upperlamps', 'lowerlamp', 'tray'], flows: ['fHeat'], view: 'advantium',
      s: 'Light plus microwaves.',
    },
    {
      t: `The ${t('ventfan', 'vent fan')} pulls air through the ${t('grease', 'grease filters')}.`,
      sc: 'Clogged filters choke it.',
      cool: ['ventfan', 'grease'], flows: ['fAir', 'fVent'], view: 'inside',
      s: 'It also cools the cabinet.',
    },
  ],
  steam: [
    {
      t: `First the door: ${t('latch', 'hooks')} and ${t('switches', 'switches')}.`,
      glow: ['switches'], view: 'inside',
      s: '$200 to $340 per switch.',
    },
    {
      t: `Then the ${t('diode', 'diode')}.`,
      glow: ['diode'], view: 'inside',
      s: 'Most common and cheapest: $200 to $320.',
    },
    {
      t: `Then the ${t('magnetron', 'magnetron')}.`,
      glow: ['magnetron'], view: 'inside',
      s: '$260 to $440.',
    },
    {
      t: `Last the ${t('board', 'board')}.`,
      glow: ['board'], view: 'inside',
      s: '$440 to $680.',
    },
  ],
  done: {
    brew: 'Door, board, high voltage, waveguide, vent. Tap any part, or see the order we check a GE that runs but stays cold.',
    brewsc: 'That is a GE over a busy cooktop after years without cleaning the filters. Turn the mode off to compare.',
    steam: 'Switches, diode, magnetron, then the board: cheapest and most likely first. Never open the cabinet yourself. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your GE microwave is doing. Red is what we check first, blue is next.',
    items: {
      noheat: {
        t: 'Runs but doesn\'t heat',
        s: ['switches', 'diode', 'magnetron'],
        u: 'Switches, diode, magnetron.',
        c: 'Don\'t open the cabinet.',
      },
      dead: {
        t: 'Dead, no display',
        s: ['fuse', 'switches', 'board'],
        u: 'Fuse, often from a worn switch.',
        c: 'Check the breaker and outlet.',
      },
      spark: {
        t: 'Sparks inside',
        s: ['waveguide', 'cavity'],
        u: 'Waveguide cover or chipped paint.',
        c: 'Stop using it; look at the cover.',
      },
      plate: {
        t: 'Plate won\'t turn',
        s: ['turntable'],
        u: 'Coupler or motor.',
        c: 'Reseat the plate and ring.',
      },
      fan: {
        t: 'Vent fan loud or weak',
        s: ['ventfan', 'grease'],
        u: 'Clogged filters or a worn fan.',
        c: 'Wash the grease filters.',
      },
      speed: {
        t: 'Advantium slow or not browning',
        s: ['upperlamps', 'lowerlamp'],
        u: 'A halogen lamp out.',
        c: 'Look for a dark lamp in speed-cook.',
      },
      stops: {
        t: 'Stops mid-cook',
        s: ['ventfan', 'vents', 'switches'],
        u: 'Overheating or a door switch.',
        c: 'Clean the filters, clear the vents.',
      },
      keys: {
        t: 'Keys don\'t respond',
        s: ['keypad', 'board'],
        u: 'Membrane or the board.',
        c: 'Unplug for a minute, then try again.',
      },
    },
  },
};
