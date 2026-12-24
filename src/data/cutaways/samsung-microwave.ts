// Samsung over-the-range microwave (ME series, fingerprint-resistant black stainless). Three generated
// pictures with no brand marks: front with the door open (1024 grid, served x 20–990, y 180–860; keypad
// blank), the chassis with the wrapper off (x 0–1000, y 40–1000; capacitor and magnetron labels blurred)
// and the underside above a gas cooktop (x 0–1024, y 60–480). Facts from brands/samsung-microwave-repair
// and microwave-repair/samsung-not-heating; prices at the higher of our microwave pages (owner ruling
// 2026-12-23).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const samsungMicrowave: CutawayData = {
  slug: 'samsung-microwave',
  scope: 'smw',
  imgPrefix: 'samsung-microwave',
  figLabel: 'FIG. 01 · Samsung over-the-range microwave: the front with the door open, the chassis with the wrapper off, and the underside above the cooktop',
  views: [
    {
      key: 'front', label: 'Front · door open',
      alt: 'A black stainless over-the-range microwave between light oak cabinets above a gas cooktop, door swung open: the gray cavity with a glass turntable on its roller ring, the waveguide cover on the right inner wall, two latch hooks on the door edge and their slots in the frame, the blank touch keypad on the right, and the vent grille across the top.',
      baseImage: '/images/guides/samsung-microwave/cutaway-front',
      baseSize: [1455, 1020],
      viewBox: [20, 180, 970, 680],
      hidden: [
        { id: 'pWave', d: 'M712,460 C650,480 590,510 530,540' },
        { id: 'pVent', d: 'M470,620 C480,480 500,360 540,250' },
      ],
      flows: [
        { id: 'fWave', cls: 'hot', href: 'pWave' },
        { id: 'fVent', cls: 'vent', href: 'pVent' },
      ],
      shapes: [
        '<polygon data-part="cavity" points="295,330 655,330 655,545 295,545"/>',
        '<polygon data-part="door" points="70,215 275,290 275,690 100,835 70,830"/>',
        '<polygon data-part="latch" points="135,362 197,362 197,402 135,402"/>',
        '<polygon data-part="latch" points="135,628 197,628 197,668 135,668"/>',
        '<polygon data-part="turntable" points="325,550 685,550 685,606 325,606"/>',
        '<polygon data-part="waveguide" points="690,400 742,400 742,520 690,520"/>',
        '<polygon data-part="slots" points="803,358 827,358 827,405 803,405"/>',
        '<polygon data-part="slots" points="803,513 827,513 827,560 803,560"/>',
        '<polygon data-part="keypad" points="850,290 975,290 975,600 850,600"/>',
        '<polygon data-part="charcoal" points="230,200 850,200 850,280 230,280"/>',
      ].join('\n'),
      anchor: {
        cavity: [470, 430], door: [170, 560], latch: [166, 382], turntable: [505, 578], waveguide: [716, 460], slots: [815, 382], keypad: [912, 445], charcoal: [540, 240],
      },
    },
    {
      key: 'inside', label: 'Inside · wrapper off',
      alt: 'An over-the-range microwave chassis on a workbench with its outer wrapper off: door switches stacked by the latch opening, the green control board, the black high-voltage capacitor and the diode beside it, the transformer on the chassis floor, the magnetron with cooling fins on the waveguide, a cooling fan and a small thermal fuse on the cavity wall.',
      baseImage: '/images/guides/samsung-microwave/cutaway-inside',
      baseSize: [1500, 1440],
      viewBox: [0, 40, 1000, 960],
      hidden: [
        { id: 'pHv', d: 'M565,755 C540,680 520,600 510,560 C560,520 600,540 650,580 C690,600 740,610 800,620' },
        { id: 'pAir', d: 'M632,215 C680,300 740,420 800,520' },
      ],
      flows: [
        { id: 'fHv', cls: 'hot', href: 'pHv' },
        { id: 'fAir', cls: 'vent', href: 'pAir' },
      ],
      shapes: [
        '<polygon data-part="switches" points="280,400 385,400 385,780 280,780"/>',
        '<polygon data-part="board" points="625,235 910,235 910,520 625,520"/>',
        '<polygon data-part="capacitor" points="450,410 552,410 552,615 450,615"/>',
        '<polygon data-part="diode" points="558,380 592,380 592,532 558,532"/>',
        '<polygon data-part="transformer" points="440,620 690,620 690,890 440,890"/>',
        '<polygon data-part="magnetron" points="712,488 965,488 965,752 712,752"/>',
        '<polygon data-part="waveguide2" points="655,540 712,540 712,645 655,645"/>',
        '<polygon data-part="fan" points="540,130 725,130 725,300 540,300"/>',
        '<polygon data-part="fuse" points="470,158 516,158 516,226 470,226"/>',
      ].join('\n'),
      anchor: {
        switches: [332, 590], board: [768, 378], capacitor: [500, 512], diode: [575, 456], transformer: [565, 755], magnetron: [840, 620], waveguide2: [683, 592], fan: [632, 215], fuse: [493, 192],
      },
    },
    {
      key: 'under', label: 'Underside · above the stove',
      alt: 'The underside of a black stainless over-the-range microwave above a gas cooktop: two mesh grease filters side by side, a round LED cooktop light at each end, and the vent opening behind the front edge.',
      baseImage: '/images/guides/samsung-microwave/cutaway-under',
      baseSize: [1536, 630],
      viewBox: [0, 60, 1024, 420],
      hidden: [
        { id: 'pDraw', d: 'M512,470 C512,440 512,410 512,380 C512,340 512,310 512,290' },
      ],
      flows: [
        { id: 'fDraw', cls: 'vent', href: 'pDraw' },
      ],
      shapes: [
        '<polygon data-part="grease" points="165,320 858,320 840,455 185,455"/>',
        '<polygon data-part="lights" points="70,333 150,333 150,370 70,370"/>',
        '<polygon data-part="lights2" points="875,333 952,333 952,370 875,370"/>',
        '<polygon data-part="ventfan" points="160,268 860,268 860,312 160,312"/>',
      ].join('\n'),
      anchor: {
        grease: [512, 390], lights: [110, 351], lights2: [913, 351], ventfan: [512, 290],
      },
    },
  ],
  controls: { start: 'Heat it', steam: 'Won\'t heat', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'Microwave energy and high voltage' },
    { cls: 'v', text: 'Air' },
  ],
  idle: 'Tap any part on any of the three pictures, or press Heat it and follow the power from the door to the food.',
  lead: 'Two walk-throughs: how a Samsung microwave heats food, and the order our techs check one that runs but won\'t heat.',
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
    brew: 'Door, high voltage, magnetron, cavity, vent. Tap any part, or see the order we check a Samsung that won\'t heat.',
    brewsc: 'That is a Samsung after years over a busy stove. Turn the mode off to compare.',
    steam: 'Capacitor, diode, magnetron, then the board. Most no-heat calls end at step one or two. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Samsung microwave is doing. Red is what we check first, blue is next.',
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
