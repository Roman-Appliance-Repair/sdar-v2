// LG microwave: an over-the-range model (LMV / LMHM) from the front and from below, and a NeoChef
// inverter countertop with the wrapper off, where a flat inverter board takes the place of the heavy
// transformer and capacitor. Three generated pictures with no brand marks: front (1024 grid, served
// x 10–1010, y 210–890; keypad blurred), inside (x 30–1000, y 70–950; magnetron label and keypad
// blurred), underside (x 0–1020, y 120–1000). Facts from brands/lg-microwave-repair and
// microwave-repair/lg-not-heating; prices at the higher of our microwave pages (owner ruling 2026-12-23).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const lgMicrowave: CutawayData = {
  slug: 'lg-microwave',
  scope: 'lgm',
  imgPrefix: 'lg-microwave',
  figLabel: 'FIG. 01 · LG microwave: an over-the-range model with the door open, a NeoChef inverter with the wrapper off, and the underside above the stove',
  views: [
    {
      key: 'front', label: 'Front · door open',
      alt: 'A black stainless over-the-range microwave under white cabinets with the door swung open: the gray cavity with a glass turntable, a square waveguide cover on the right inner wall, two latch hooks on the door, two latch slots in the frame, the keypad on the right and the vent grille across the top.',
      baseImage: '/images/guides/lg-microwave/cutaway-front',
      baseSize: [1500, 1020],
      viewBox: [10, 210, 1000, 680],
      hidden: [
        { id: 'pWave', d: 'M718,530 C640,560 560,590 480,620' },
        { id: 'pVent', d: 'M300,280 C450,270 600,270 800,280' },
      ],
      flows: [
        { id: 'fWave', cls: 'hot', href: 'pWave' },
        { id: 'fVent', cls: 'vent', href: 'pVent' },
      ],
      shapes: [
        '<polygon data-part="vent" points="210,235 835,235 835,325 210,325"/>',
        '<polygon data-part="cavity" points="245,380 690,380 690,620 245,620"/>',
        '<polygon data-part="door" points="20,285 100,285 225,345 225,750 100,865 20,800"/>',
        '<polygon data-part="hooks" points="130,420 195,420 195,455 130,455"/>',
        '<polygon data-part="hooks" points="130,665 195,665 195,700 130,700"/>',
        '<polygon data-part="turntable" points="272,625 692,625 692,690 272,690"/>',
        '<polygon data-part="waveguide" points="690,468 745,468 745,602 690,602"/>',
        '<polygon data-part="slots" points="802,412 828,412 828,462 802,462"/>',
        '<polygon data-part="slots" points="802,582 828,582 828,632 802,632"/>',
        '<polygon data-part="keypad" points="850,355 972,355 972,650 850,650"/>',
      ].join('\n'),
      anchor: {
        vent: [520, 280], cavity: [470, 500], door: [110, 600], hooks: [162, 437], turntable: [480, 660], waveguide: [718, 535], slots: [815, 437], keypad: [910, 500],
      },
    },
    {
      key: 'inside', label: 'NeoChef · wrapper off',
      alt: 'A countertop inverter microwave with the outer wrapper removed: the round finned magnetron on the cavity wall, a flat green inverter board with a heat sink and a small coil in place of a heavy transformer, a cooling fan below the magnetron, three door interlock switches in a bracket at the front, a ceramic fuse, and the control board behind the keypad.',
      baseImage: '/images/guides/lg-microwave/cutaway-inside',
      baseSize: [1455, 1320],
      viewBox: [30, 70, 970, 880],
      hidden: [
        { id: 'pHv', d: 'M760,460 C700,440 650,420 610,410' },
        { id: 'pAir', d: 'M550,700 C560,620 580,540 600,480' },
      ],
      flows: [
        { id: 'fHv', cls: 'hot', href: 'pHv' },
        { id: 'fAir', cls: 'vent', href: 'pAir' },
      ],
      shapes: [
        '<polygon data-part="board" points="362,330 412,330 412,735 362,735"/>',
        '<polygon data-part="magnetron" points="420,240 692,240 692,490 420,490"/>',
        '<polygon data-part="inverter" points="700,285 948,285 948,642 700,642"/>',
        '<polygon data-part="fan" points="445,520 660,520 660,730 445,730"/>',
        '<polygon data-part="switches" points="490,748 662,748 662,862 490,862"/>',
        '<polygon data-part="fuse" points="676,705 735,705 735,822 676,822"/>',
      ].join('\n'),
      anchor: {
        board: [387, 530], magnetron: [590, 370], inverter: [820, 460], fan: [552, 625], switches: [576, 805], fuse: [705, 763],
      },
    },
    {
      key: 'under', label: 'Underside · above the stove',
      alt: 'The underside of a black stainless over-the-range microwave above a gas range: two metal mesh grease filters, two round cooktop lights, and the slots of the vent fan intake along the front.',
      baseImage: '/images/guides/lg-microwave/cutaway-under',
      baseSize: [1530, 1320],
      viewBox: [0, 120, 1020, 880],
      hidden: [
        { id: 'pDraw', d: 'M500,880 C500,760 520,620 560,470' },
      ],
      flows: [
        { id: 'fDraw', cls: 'vent', href: 'pDraw' },
      ],
      shapes: [
        '<polygon data-part="intake" points="120,470 700,240 720,290 150,500"/>',
        '<polygon data-part="grease" points="128,545 280,490 455,595 300,630"/>',
        '<polygon data-part="grease" points="595,370 830,275 975,460 770,512"/>',
        '<polygon data-part="light" points="378,608 448,608 448,645 378,645"/>',
        '<polygon data-part="light" points="842,488 928,488 928,530 842,530"/>',
        '<polygon data-part="stove" points="0,835 1020,835 1020,1000 0,1000"/>',
      ].join('\n'),
      anchor: {
        intake: [420, 370], grease: [290, 565], light: [413, 626], stove: [510, 920],
      },
    },
  ],
  controls: { start: 'Heat it', steam: 'Won\'t heat', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'Microwave energy and high voltage' },
    { cls: 'v', text: 'Air' },
  ],
  idle: 'Tap any part on any of the three pictures, or press Heat it and follow the power from the door to the food.',
  lead: 'Two walk-throughs: how an LG microwave heats food, and the order our techs check one that runs but won\'t heat.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years of cooking.',
  },
  scale: {
    part: 'grease',
    on: 'Years-later mode: tap the waveguide cover, the turntable, the door or the grease filters to see good next to years of cooking.',
    off: 'Back to a well-kept microwave.',
  },
  negParts: ['waveguide', 'turntable', 'door', 'grease'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    waveguide: 'Grease-soaked, then burned through. Sparks.',
    turntable: 'Crusted plate and ring. The tray drags.',
    door: 'Burnt spatter along the seal. Sparks at the door edge.',
    grease: 'Clogged. The vent fan works hard and moves little air.',
  },
  parts: {
    vent: {
      c: 'Air · you can check',
      n: 'Vent grille',
      b: 'Exhaust from the range hood fan.',
      w: 'F1 over-temperature: often a clogged vent path.',
    },
    cavity: {
      c: 'Cavity',
      n: 'Cavity',
      b: 'Where the food heats.',
      w: 'Chipped paint that sparks: stop using it.',
    },
    door: {
      c: 'Door · you can check',
      n: 'Door',
      b: 'Its mesh window keeps the microwaves in.',
      w: 'Keep the seal edge clean; burnt food there sparks.',
    },
    hooks: {
      c: 'Door · technician',
      n: 'Latch hooks',
      b: 'Press the door switches when you close it.',
      w: 'A cracked hook: it won\'t start.',
    },
    turntable: {
      c: 'Cavity · you can check',
      n: 'Turntable and roller ring',
      b: 'Turns the food for even heating.',
      w: 'Clean the ring; a dead motor runs $200 to $340.',
    },
    waveguide: {
      c: 'Cavity · you can check',
      n: 'Waveguide cover',
      b: 'Covers the opening where microwaves enter.',
      w: 'Greasy or burned: the usual spark. Wipe it; replace if burned.',
    },
    slots: {
      c: 'Door',
      n: 'Latch slots',
      b: 'Where the hooks go in.',
      w: 'Keep them free of crumbs.',
    },
    keypad: {
      c: 'Controls · technician',
      n: 'Keypad',
      b: 'Membrane keys under the panel.',
      w: 'F3 or keys that don\'t respond: keypad $180 to $280.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Control board',
      b: 'Runs the cycle and the sensors.',
      w: 'Checked last, after the high-voltage parts.',
    },
    magnetron: {
      c: 'High voltage · technician',
      n: 'Magnetron',
      b: 'Makes the microwaves.',
      w: 'Runs, turns, no heat: $260 to $440.',
    },
    inverter: {
      c: 'High voltage · technician',
      n: 'Inverter board',
      b: 'On NeoChef models it powers the magnetron instead of a transformer.',
      w: 'A common no-heat part on inverter models: $440 to $680. It can hold a dangerous charge.',
    },
    fan: {
      c: 'Air · technician',
      n: 'Cooling fan',
      b: 'Cools the magnetron and the board.',
      w: 'A dead fan cooks the parts.',
    },
    switches: {
      c: 'Door · technician',
      n: 'Door switches',
      b: 'Confirm the door is shut before it heats.',
      w: 'A worn switch: no heat or a blown fuse. $200 to $340.',
    },
    fuse: {
      c: 'Power · technician',
      n: 'Fuse',
      b: 'Protects the circuit.',
      w: 'Completely dead: often the fuse, then why it blew.',
    },
    intake: {
      c: 'Air',
      n: 'Vent fan intake',
      b: 'The range hood fan pulls air in here.',
      w: 'Noisy or dead fan: $200 to $340.',
    },
    grease: {
      c: 'Air · you can check',
      n: 'Grease filters',
      b: 'Catch grease from the stove below.',
      w: 'Wash them monthly in hot soapy water.',
    },
    light: {
      c: 'Light · you can check',
      n: 'Cooktop light',
      b: 'Lights the range.',
      w: 'Out: the bulb first.',
    },
    stove: {
      c: 'Below',
      n: 'The stove below',
      b: 'Heat and grease rise into the microwave.',
      w: 'Run the vent fan when you cook.',
    },
  },
  brew: [
    {
      t: `Close the door: the ${t('hooks', 'hooks')} press the ${t('switches', 'door switches')}.`,
      cool: ['hooks', 'slots', 'switches', 'door'], view: 'front',
      s: 'No switch, no heat.',
    },
    {
      t: `The ${t('board', 'board')} tells the ${t('inverter', 'inverter board')} to power the ${t('magnetron', 'magnetron')}.`,
      glow: ['inverter', 'magnetron'], cool: ['board', 'fuse'], flows: ['fHv'], view: 'inside',
      s: 'Inverter: steady power at every level.',
    },
    {
      t: `The ${t('fan', 'fan')} keeps the magnetron and board cool.`,
      cool: ['fan'], flows: ['fAir'], view: 'inside',
      s: 'Leave space around a countertop unit.',
    },
    {
      t: `Microwaves enter through the ${t('waveguide', 'waveguide cover')}; the ${t('turntable', 'turntable')} turns the food.`,
      sc: 'A greasy cover: sparks.',
      glow: ['waveguide'], cool: ['cavity', 'turntable'], flows: ['fWave'], view: 'front',
      s: 'Wipe the cover after spills.',
    },
    {
      t: `Above a stove, the vent fan pulls air through the ${t('grease', 'filters')}.`,
      sc: 'Clogged filters: weak vent.',
      cool: ['grease', 'intake', 'light', 'stove'], flows: ['fDraw', 'fVent'], view: 'under',
      s: 'Wash the filters monthly.',
    },
  ],
  steam: [
    {
      t: `First: the door. A worn ${t('hooks', 'hook')} or ${t('switches', 'switch')} stops the heat.`,
      glow: ['hooks', 'switches'], view: 'front',
      s: 'Door switch: $200 to $340.',
    },
    {
      t: `Then the ${t('magnetron', 'magnetron')}.`,
      glow: ['magnetron'], view: 'inside',
      s: 'Magnetron: $260 to $440.',
    },
    {
      t: `On a NeoChef: the ${t('inverter', 'inverter board')}.`,
      glow: ['inverter'], view: 'inside',
      s: '$440 to $680. Never open it yourself.',
    },
    {
      t: `Last, the ${t('board', 'control board')}.`,
      glow: ['board'], view: 'inside',
      s: 'Then the repair-or-replace math.',
    },
  ],
  done: {
    brew: 'Door, inverter, magnetron, cavity, vent. Tap any part, or see the order we check an LG that won\'t heat.',
    brewsc: 'That is an LG after years of cooking. Turn the mode off to compare.',
    steam: 'Door, magnetron, inverter, board. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your LG microwave is doing. Red is what we check first, blue is next.',
    items: {
      noheat: {
        t: 'Runs but no heat',
        s: ['switches', 'magnetron', 'inverter'],
        u: 'Door switch, magnetron, inverter board.',
        c: 'Check the power level is full.',
      },
      spark: {
        t: 'Sparks inside',
        s: ['waveguide', 'cavity', 'door'],
        u: 'A greasy or burned waveguide cover.',
        c: 'Stop using it; wipe the cover.',
      },
      dead: {
        t: 'Completely dead',
        s: ['fuse', 'switches', 'board'],
        u: 'Fuse, door switch, then the board.',
        c: 'Check the breaker.',
      },
      plate: {
        t: 'Plate won\'t turn',
        s: ['turntable'],
        u: 'Dirty ring or the motor.',
        c: 'Clean the plate and ring.',
      },
      f1: {
        t: 'F1 code',
        s: ['vent', 'grease', 'fan'],
        u: 'Over-temperature: blocked venting.',
        c: 'Wash the filters; clear the vent.',
      },
      f3: {
        t: 'F3 / keys don\'t work',
        s: ['keypad', 'board'],
        u: 'The keypad membrane.',
        c: 'Unplug for a minute.',
      },
      noise: {
        t: 'Loud vent fan',
        s: ['intake', 'grease'],
        u: 'The vent fan motor.',
        c: 'Clean the filters first.',
      },
      light: {
        t: 'Cooktop light out',
        s: ['light'],
        u: 'The bulb.',
        c: 'Replace the bulb.',
      },
    },
  },
};
