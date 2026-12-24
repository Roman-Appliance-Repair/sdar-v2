// Frigidaire over-the-range microwave (FFMV / FGMV): the front with the door open, the chassis with the wrapper
// off, and the underside above the cooktop. Three generated pictures with no brand marks (labels blurred):
// front (served x 20–960, y 140–800), inside (x 170–1010, y 30–910), underside (x 20–1010, y 200–700). Facts
// from brands/frigidaire-microwave-repair and the generic microwave guide; prices at the higher of our pages
// (owner ruling 2026-12-23).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const frigidaireMicrowave: CutawayData = {
  slug: 'frigidaire-microwave',
  scope: 'fmw',
  imgPrefix: 'frigidaire-microwave',
  figLabel: 'FIG. 01 · Frigidaire over-the-range microwave: the front with the door open, the chassis with the wrapper off, and the underside above the cooktop',
  views: [
    {
      key: 'front', label: 'Front · door open',
      alt: 'A black stainless over-the-range microwave between white shaker cabinets above a glass cooktop, door swung open: the cavity with a glass turntable on its roller ring, the waveguide cover on the right inner wall, two latch hooks on the door edge and their slots in the frame, the keypad on the right, and the vent grille across the top.',
      baseImage: '/images/guides/frigidaire-microwave/cutaway-front',
      baseSize: [1410, 990],
      viewBox: [20, 140, 940, 660],
      hidden: [
        { id: 'pWave', d: 'M700,445 C640,460 580,490 530,520' },
        { id: 'pVent', d: 'M400,600 C420,450 480,320 560,250' },
      ],
      flows: [
        { id: 'fWave', cls: 'hot', href: 'pWave' },
        { id: 'fVent', cls: 'vent', href: 'pVent' },
      ],
      shapes: [
        '<polygon data-part="cavity" points="345,325 780,325 780,580 345,580"/>',
        '<polygon data-part="door" points="35,155 335,295 330,610 140,785 35,700"/>',
        '<polygon data-part="latch" points="140,375 200,375 200,640 140,640"/>',
        '<polygon data-part="turntable" points="395,495 670,495 670,560 395,560"/>',
        '<polygon data-part="waveguide" points="680,400 742,400 742,490 680,490"/>',
        '<polygon data-part="slots" points="796,350 816,350 816,520 796,520"/>',
        '<polygon data-part="keypad" points="822,228 952,228 952,592 822,592"/>',
        '<polygon data-part="charcoal" points="350,218 790,218 790,285 350,285"/>',
      ].join('\n'),
      anchor: {
        cavity: [520, 420], door: [90, 520], latch: [170, 400], turntable: [532, 528], waveguide: [711, 445], slots: [806, 435], keypad: [887, 410], charcoal: [570, 252],
      },
    },
    {
      key: 'inside', label: 'Inside · wrapper off',
      alt: 'An over-the-range microwave chassis on a workbench with its outer wrapper off: door switches stacked by the latch opening, the green control board, the high-voltage capacitor and diode, the transformer on the chassis floor, the magnetron with cooling fins bolted to the waveguide, a cooling fan and a thermal fuse on the cavity wall.',
      baseImage: '/images/guides/frigidaire-microwave/cutaway-inside',
      baseSize: [1260, 1320],
      viewBox: [170, 30, 840, 880],
      hidden: [
        { id: 'pHv', d: 'M420,700 C500,690 560,690 620,640 C650,600 660,560 660,520' },
        { id: 'pAir', d: 'M770,350 C740,400 720,440 700,480' },
      ],
      flows: [
        { id: 'fHv', cls: 'hot', href: 'pHv' },
        { id: 'fAir', cls: 'vent', href: 'pAir' },
      ],
      shapes: [
        '<polygon data-part="switches" points="195,295 295,295 295,600 195,600"/>',
        '<polygon data-part="board" points="375,405 560,405 560,585 375,585"/>',
        '<polygon data-part="capacitor" points="362,600 478,600 478,800 362,800"/>',
        '<polygon data-part="diode" points="492,700 532,700 532,805 492,805"/>',
        '<polygon data-part="transformer" points="550,640 760,640 760,825 550,825"/>',
        '<polygon data-part="magnetron" points="560,405 690,405 690,615 560,615"/>',
        '<polygon data-part="waveguide2" points="690,485 860,485 860,600 690,600"/>',
        '<polygon data-part="fan" points="715,215 825,215 825,480 715,480"/>',
        '<polygon data-part="fuse" points="608,225 648,225 648,290 608,290"/>',
      ].join('\n'),
      anchor: {
        switches: [245, 445], board: [467, 495], capacitor: [420, 700], diode: [512, 752], transformer: [655, 732], magnetron: [625, 510], waveguide2: [775, 542], fan: [770, 347], fuse: [628, 257],
      },
    },
    {
      key: 'under', label: 'Underside · above the stove',
      alt: 'The underside of a black stainless over-the-range microwave above a glass cooktop: two mesh grease filters side by side, a round cooktop light at each end, and the vent opening behind the front edge.',
      baseImage: '/images/guides/frigidaire-microwave/cutaway-under',
      baseSize: [1455, 750],
      viewBox: [20, 200, 970, 500],
      hidden: [
        { id: 'pDraw', d: 'M525,690 C525,600 525,480 525,400 C525,360 525,340 525,320' },
      ],
      flows: [
        { id: 'fDraw', cls: 'vent', href: 'pDraw' },
      ],
      shapes: [
        '<polygon data-part="grease" points="240,400 810,400 810,615 240,615"/>',
        '<polygon data-part="lights" points="138,470 225,470 225,548 138,548"/>',
        '<polygon data-part="lights2" points="805,480 878,480 878,548 805,548"/>',
        '<polygon data-part="ventfan" points="355,306 755,306 755,354 355,354"/>',
      ].join('\n'),
      anchor: {
        grease: [525, 507], lights: [181, 509], lights2: [841, 514], ventfan: [555, 330],
      },
    },
  ],
  controls: { start: 'Heat it', steam: 'Won\'t heat', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'Microwave energy and high voltage' },
    { cls: 'v', text: 'Air' },
  ],
  idle: 'Tap any part on any of the three pictures, or press Heat it and follow the power from the door to the food.',
  lead: 'Two walk-throughs: how a Frigidaire microwave heats food, and the order our techs check one that runs but won\'t heat.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years over a busy stove.',
  },
  scale: {
    part: 'grease',
    on: 'Years-later mode: tap the waveguide cover, the turntable, the magnetron or the grease filters to see good next to years over a busy stove.',
    off: 'Back to a well-kept microwave.',
  },
  negParts: ['waveguide', 'turntable', 'magnetron', 'grease'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    waveguide: 'Grease-soaked, then burned through. Sparks.',
    turntable: 'Crusted ring and a cracked wheel. The tray stalls.',
    magnetron: 'Scorched dome and greasy fins. Hums, no heat.',
    grease: 'Clogged. The vent fan works hard and moves little air.',
  },
  parts: {
    cavity: {
      c: 'Cavity',
      n: 'Cavity',
      b: 'Where the food heats.',
      w: 'Chipped paint that sparks: coating repair $120 to $280 on small areas.',
    },
    door: {
      c: 'Door · you can check',
      n: 'Door',
      b: 'Mesh window keeps the energy in.',
      w: 'A bent door or broken hook stops it starting.',
    },
    latch: {
      c: 'Door',
      n: 'Latch hooks',
      b: 'Press the door switches when closed.',
      w: 'A cracked hook: dead or intermittent start.',
    },
    turntable: {
      c: 'Cavity · you can check',
      n: 'Turntable and roller ring',
      b: 'Turns the food for even heat.',
      w: 'Clean the ring; a dead motor runs $200 to $340.',
    },
    waveguide: {
      c: 'Cavity · you can check',
      n: 'Waveguide cover',
      b: 'Lets the energy into the cavity.',
      w: 'Burned: the usual spark. $169 to $209 total.',
    },
    slots: {
      c: 'Door switches',
      n: 'Latch slots',
      b: 'The hooks reach the switches here.',
      w: 'Keep them free of crumbs.',
    },
    keypad: {
      c: 'Controls · technician',
      n: 'Keypad and display',
      b: 'Sensor cooking, settings and the clock.',
      w: 'Keys act up: the board, $440 to $680.',
    },
    charcoal: {
      c: 'Vent · you can check',
      n: 'Vent grille and charcoal filter',
      b: 'Recirculating installs clean the air here.',
      w: 'Replace the charcoal filter; set with the grease filters $80 to $160.',
    },
    switches: {
      c: 'Safety · technician',
      n: 'Door switches',
      b: 'Three switches confirm the door is shut.',
      w: 'One worn switch: no heat, or a blown fuse. $200 to $340.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Control board',
      b: 'Runs the keypad and the high-voltage side.',
      w: 'Last check after the high-voltage parts: $440 to $680.',
    },
    capacitor: {
      c: 'High voltage · technician',
      n: 'HV capacitor',
      b: 'Doubles the voltage for the magnetron.',
      w: 'Holds a lethal charge even unplugged. $100 to $160.',
    },
    diode: {
      c: 'High voltage · technician',
      n: 'HV diode',
      b: 'Works with the capacitor.',
      w: 'The most common no-heat part: $200 to $320.',
    },
    transformer: {
      c: 'High voltage · technician',
      n: 'HV transformer',
      b: 'Steps the wall power up to thousands of volts.',
      w: 'Never touch it. Rarely the cause.',
    },
    magnetron: {
      c: 'High voltage · technician',
      n: 'Magnetron',
      b: 'Makes the microwaves.',
      w: 'Hums, no heat: $260 to $440.',
    },
    waveguide2: {
      c: 'Cavity',
      n: 'Waveguide',
      b: 'Channels the energy to the cover inside.',
      w: 'Grease at the cover end causes sparks.',
    },
    fan: {
      c: 'Cooling · technician',
      n: 'Cooling fan',
      b: 'Keeps the magnetron cool.',
      w: 'A dead fan cooks the parts and blows the fuse.',
    },
    fuse: {
      c: 'Safety · technician',
      n: 'Thermal fuse',
      b: 'Cuts power if it overheats.',
      w: 'Dead display: often this, about $169.',
    },
    grease: {
      c: 'Vent · you can check',
      n: 'Grease filters',
      b: 'Catch grease from the stove.',
      w: 'Wash monthly; set $80 to $160.',
    },
    lights: {
      c: 'Vent · you can check',
      n: 'Cooktop light',
      b: 'Lights the stove.',
      w: 'Out: the bulb first.',
    },
    lights2: {
      c: 'Vent · you can check',
      n: 'Cooktop light',
      b: 'Lights the stove.',
      w: 'Out: the bulb first.',
    },
    ventfan: {
      c: 'Vent · technician',
      n: 'Vent fan motor',
      b: 'Pulls smoke and steam off the stove.',
      w: 'Noisy or dead: $200 to $340.',
    },
  },
  brew: [
    {
      t: `Close the ${t('door', 'door')}: the ${t('latch', 'hooks')} press the ${t('switches', 'door switches')}.`,
      sc: 'A worn switch means no heat or a blown fuse.',
      cool: ['door', 'latch', 'slots', 'switches'], view: 'front',
      s: 'Nothing runs until all three agree.',
    },
    {
      t: `The ${t('board', 'board')} feeds the ${t('transformer', 'transformer')}, ${t('capacitor', 'capacitor')} and ${t('diode', 'diode')}.`,
      cool: ['board', 'transformer', 'capacitor', 'diode'], flows: ['fHv'], view: 'inside',
      s: 'Thousands of volts. Never open the cabinet.',
    },
    {
      t: `The ${t('magnetron', 'magnetron')} makes microwaves; the ${t('fan', 'fan')} keeps it cool.`,
      cool: ['magnetron', 'fan', 'waveguide2'], flows: ['fAir'], view: 'inside',
      s: 'Hums but no heat points here.',
    },
    {
      t: `Energy enters through the ${t('waveguide', 'waveguide cover')}; the ${t('turntable', 'turntable')} turns the food.`,
      sc: 'A greasy cover burns and sparks.',
      cool: ['waveguide', 'turntable', 'cavity'], flows: ['fWave'], view: 'front',
      s: 'Keep the cover clean.',
    },
    {
      t: `Underneath, the ${t('ventfan', 'vent fan')} pulls stove smoke through the ${t('grease', 'grease filters')}.`,
      sc: 'Clogged filters choke the airflow.',
      cool: ['ventfan', 'grease', 'lights', 'lights2'], flows: ['fDraw'], view: 'under',
      s: 'Wash the filters monthly.',
    },
  ],
  steam: [
    {
      t: `First the ${t('capacitor', 'HV capacitor')}.`,
      glow: ['capacitor'], view: 'inside',
      s: '$100 to $160.',
    },
    {
      t: `Then the ${t('diode', 'HV diode')}.`,
      glow: ['diode'], view: 'inside',
      s: '$200 to $320.',
    },
    {
      t: `Then the ${t('magnetron', 'magnetron')}.`,
      glow: ['magnetron'], view: 'inside',
      s: '$260 to $440.',
    },
    {
      t: `Last the ${t('board', 'control board')}.`,
      glow: ['board'], view: 'inside',
      s: '$440 to $680.',
    },
  ],
  done: {
    brew: 'Door, high voltage, magnetron, cavity, vent. Tap any part, or see the order we check a Frigidaire that won\'t heat.',
    brewsc: 'That is a Frigidaire after years over a busy stove. Turn the mode off to compare.',
    steam: 'Capacitor, diode, magnetron, then the board. Most no-heat calls end at step one or two. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Frigidaire microwave is doing. Red is what we check first, blue is next.',
    items: {
      noheat: {
        t: 'Runs but won\'t heat',
        s: ['capacitor', 'diode', 'magnetron'],
        u: 'High-voltage parts, in that order.',
        c: 'Heat a cup of water one minute.',
      },
      dead: {
        t: 'Dead display',
        s: ['fuse', 'switches'],
        u: 'Thermal fuse, often after a worn switch.',
        c: 'Check the breaker first.',
      },
      spark: {
        t: 'Sparks inside',
        s: ['waveguide', 'cavity'],
        u: 'Burned waveguide cover or chipped paint.',
        c: 'Stop using it; no metal inside.',
      },
      tray: {
        t: 'Tray won\'t turn',
        s: ['turntable'],
        u: 'Dirty ring or the motor.',
        c: 'Clean and reseat the ring.',
      },
      start: {
        t: 'Won\'t start with the door shut',
        s: ['latch', 'switches'],
        u: 'Door hook or switch.',
        c: 'Look for a cracked hook.',
      },
      sensor: {
        t: 'Sensor Cook stops early',
        s: ['keypad', 'board'],
        u: 'Humidity sensor drift.',
        c: 'Cover food loosely; try manual time.',
      },
      vent: {
        t: 'Vent fan loud or weak',
        s: ['ventfan', 'grease'],
        u: 'Clogged filters, then the motor.',
        c: 'Wash the grease filters.',
      },
      light: {
        t: 'Cooktop light out',
        s: ['lights', 'lights2'],
        u: 'Usually the bulb.',
        c: 'Let it cool, then change the bulb.',
      },
    },
  },
};
