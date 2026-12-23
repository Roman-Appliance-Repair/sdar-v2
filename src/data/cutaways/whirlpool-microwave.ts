// Whirlpool over-the-range microwave (WMH): the front with the door open, the chassis with the wrapper off,
// and the underside above the cooktop. Three generated pictures with no brand marks (labels blurred): front
// (served x 10–1000, y 95–830), inside (x 40–990, y 30–970), underside (x 0–1200, y 200–890). Facts from
// brands/whirlpool-microwave-repair and the generic microwave guide; prices at the higher of our pages
// (owner ruling 2026-12-23).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const whirlpoolMicrowave: CutawayData = {
  slug: 'whirlpool-microwave',
  scope: 'wmw',
  imgPrefix: 'whirlpool-microwave',
  figLabel: 'FIG. 01 · Whirlpool over-the-range microwave: the front with the door open, the chassis with the wrapper off, and the underside above the cooktop',
  views: [
    {
      key: 'front', label: 'Front · door open',
      alt: 'A stainless over-the-range microwave between wood cabinets above a gas range, door swung open: the white cavity with a glass turntable on its roller ring, the waveguide cover on the right inner wall, two latch hooks on the door edge and their slots in the frame, the keypad on the right, and the vent grille across the top.',
      baseImage: '/images/guides/whirlpool-microwave/cutaway-front',
      baseSize: [1485, 1103],
      viewBox: [10, 95, 990, 735],
      hidden: [
        { id: 'pWave', d: 'M705,410 C640,420 560,450 490,500' },
        { id: 'pVent', d: 'M300,820 C330,600 400,300 560,150' },
      ],
      flows: [
        { id: 'fWave', cls: 'hot', href: 'pWave' },
        { id: 'fVent', cls: 'vent', href: 'pVent' },
      ],
      shapes: [
        '<polygon data-part="cavity" points="250,265 735,265 735,595 250,595"/>',
        '<polygon data-part="door" points="20,170 235,215 235,625 85,815 20,815"/>',
        '<polygon data-part="latch" points="80,310 150,310 150,650 80,650"/>',
        '<polygon data-part="turntable" points="310,500 680,500 680,575 310,575"/>',
        '<polygon data-part="waveguide" points="690,330 722,330 722,485 690,485"/>',
        '<polygon data-part="slots" points="762,305 790,305 790,525 762,525"/>',
        '<polygon data-part="keypad" points="822,255 965,255 965,580 822,580"/>',
        '<polygon data-part="charcoal" points="175,105 985,105 985,200 175,200"/>',
      ].join('\n'),
      anchor: {
        cavity: [480, 380], door: [60, 560], latch: [115, 340], turntable: [495, 540], waveguide: [706, 408], slots: [776, 415], keypad: [893, 420], charcoal: [580, 152],
      },
    },
    {
      key: 'inside', label: 'Inside · wrapper off',
      alt: 'An over-the-range microwave chassis on a workbench with its outer wrapper off: three door switches stacked by the latch opening, the green control board, the high-voltage capacitor and diode, the transformer on the chassis floor, the magnetron with cooling fins bolted to the waveguide, a cooling fan and a thermal fuse on the cavity wall.',
      baseImage: '/images/guides/whirlpool-microwave/cutaway-inside',
      baseSize: [1425, 1410],
      viewBox: [40, 30, 950, 940],
      hidden: [
        { id: 'pHv', d: 'M480,760 C560,720 620,660 690,600 C720,520 720,450 700,400' },
        { id: 'pAir', d: 'M900,360 C820,420 760,500 740,560' },
      ],
      flows: [
        { id: 'fHv', cls: 'hot', href: 'pHv' },
        { id: 'fAir', cls: 'vent', href: 'pAir' },
      ],
      shapes: [
        '<polygon data-part="switches" points="145,250 228,250 228,440 145,440"/>',
        '<polygon data-part="board" points="322,288 522,330 520,618 322,600"/>',
        '<polygon data-part="capacitor" points="210,585 302,585 302,815 210,815"/>',
        '<polygon data-part="diode" points="302,672 345,672 345,745 302,745"/>',
        '<polygon data-part="transformer" points="352,622 608,622 608,910 352,910"/>',
        '<polygon data-part="magnetron" points="612,450 892,450 892,668 612,668"/>',
        '<polygon data-part="waveguide2" points="612,320 790,320 790,450 612,450"/>',
        '<polygon data-part="fan" points="808,255 968,255 968,478 808,478"/>',
        '<polygon data-part="fuse" points="525,460 565,460 565,528 525,528"/>',
      ].join('\n'),
      anchor: {
        switches: [186, 345], board: [420, 450], capacitor: [255, 700], diode: [323, 708], transformer: [480, 765], magnetron: [750, 560], waveguide2: [700, 385], fan: [888, 365], fuse: [545, 494],
      },
    },
    {
      key: 'under', label: 'Underside · above the stove',
      alt: 'The underside of a stainless over-the-range microwave above a gas cooktop: two mesh grease filters side by side, a round cooktop light at each end, and the vent fan opening behind the front edge.',
      baseImage: '/images/guides/whirlpool-microwave/cutaway-under',
      baseSize: [1800, 1035],
      viewBox: [0, 200, 1200, 690],
      hidden: [
        { id: 'pDraw', d: 'M600,850 C600,720 600,600 600,420 C600,340 600,300 600,260' },
      ],
      flows: [
        { id: 'fDraw', cls: 'vent', href: 'pDraw' },
      ],
      shapes: [
        '<polygon data-part="grease" points="245,355 955,355 955,548 245,548"/>',
        '<polygon data-part="lights" points="145,420 270,420 270,495 145,495"/>',
        '<polygon data-part="lights2" points="932,415 1055,415 1055,495 932,495"/>',
        '<polygon data-part="ventfan" points="440,225 770,225 770,305 440,305"/>',
        '<polygon data-part="cooktop" points="150,655 1050,655 1050,890 150,890"/>',
      ].join('\n'),
      anchor: {
        grease: [600, 450], lights: [207, 457], lights2: [993, 455], ventfan: [605, 265], cooktop: [600, 760],
      },
    },
  ],
  controls: { start: 'Heat it', steam: 'Won\'t heat', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'Microwave energy and high voltage' },
    { cls: 'v', text: 'Air' },
  ],
  idle: 'Tap any part on any of the three pictures, or press Heat it and follow the power from the door to the food.',
  lead: 'Two walk-throughs: how a Whirlpool microwave heats food, and the order our techs check one that runs but won\'t heat.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years over a busy stove.',
  },
  scale: {
    part: 'grease',
    on: 'Years-later mode: tap the waveguide cover, the turntable, the vent grille or the grease filters to see good next to years over a busy stove.',
    off: 'Back to a well-kept microwave.',
  },
  negParts: ['waveguide', 'turntable', 'charcoal', 'grease'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    waveguide: 'Grease-soaked, then burned through. Sparks.',
    turntable: 'Crusted ring and a cracked wheel. The tray stalls.',
    charcoal: 'Matted with grease. Odors stay in the kitchen.',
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
      b: 'Sensor Cook, Steam Clean, settings.',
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
    cooktop: {
      c: 'Below',
      n: 'The stove below',
      b: 'Heat and grease rise into the microwave.',
      w: 'Run the vent fan when you cook.',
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
    brew: 'Door, high voltage, magnetron, cavity, vent. Tap any part, or see the order we check a Whirlpool that won\'t heat.',
    brewsc: 'That is a Whirlpool after years over a busy stove. Turn the mode off to compare.',
    steam: 'Capacitor, diode, magnetron, then the board. Most no-heat calls end at step one or two. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Whirlpool microwave is doing. Red is what we check first, blue is next.',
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
        u: 'Humidity sensor drift at 5 to 8 years.',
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
