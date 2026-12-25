// KitchenAid 30-inch over-the-range convection microwave. Two generated pictures: the unit under cabinets with
// the door open (served x 20–990, y 75–875) and the inside with the wrapper off on a bench (1200 grid, served
// x 180–1080, y 90–850). Prices from /brands/kitchenaid-microwave-repair/ (higher range where two are listed);
// $89 diagnostic.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const kitchenaidMicrowave: CutawayData = {
  slug: 'kitchenaid-microwave',
  scope: 'kam',
  imgPrefix: 'kitchenaid-microwave',
  figLabel: 'FIG. 01 · KitchenAid over-the-range convection microwave: door open, and the inside with the wrapper off',
  views: [
    {
      key: 'front', label: 'Door open',
      alt: 'A stainless over-the-range convection microwave under dark wood cabinets with the door open: the door with two latch hooks, a stainless cavity with a glass turntable, the convection fan and element cover on the back wall, the waveguide cover on the right wall, the door interlock slots in the frame, the keypad, the top vent grille, and on the underside two grease filters and the cooktop light.',
      baseImage: '/images/guides/kitchenaid-microwave/cutaway-front',
      baseSize: [1455, 1200],
      viewBox: [20, 75, 970, 800],
      hidden: [
        { id: 'pAir', d: 'M480,420 C560,400 640,410 740,440' },
      ],
      flows: [
        { id: 'fAir', cls: 'hot', href: 'pAir' },
      ],
      shapes: [
        '<polygon data-part="door" points="25,80 300,80 300,860 25,860"/>',
        '<polygon data-part="cavity" points="310,305 800,305 800,528 310,528"/>',
        '<polygon data-part="vent" points="265,165 975,165 975,262 265,262"/>',
        '<polygon data-part="convection" points="405,355 555,355 555,485 405,485"/>',
        '<polygon data-part="waveguide" points="685,395 755,395 755,495 685,495"/>',
        '<polygon data-part="turntable" points="375,528 690,528 690,578 375,578"/>',
        '<polygon data-part="keypad" points="875,320 965,320 965,555 875,555"/>',
        '<polygon data-part="latch" points="135,292 212,292 212,348 135,348"/>',
        '<polygon data-part="latch" points="135,572 212,572 212,638 135,638"/>',
        '<polygon data-part="interlock" points="815,340 840,340 840,375 815,375"/>',
        '<polygon data-part="interlock" points="815,488 840,488 840,532 815,532"/>',
        '<polygon data-part="grease" points="290,638 480,638 480,688 290,688"/>',
        '<polygon data-part="grease" points="690,622 885,622 885,662 690,662"/>',
        '<polygon data-part="light" points="505,630 695,630 695,656 505,656"/>',
      ].join('\n'),
      anchor: {
        door: [80, 470], cavity: [620, 330], vent: [620, 213], convection: [480, 420], waveguide: [720, 445], turntable: [532, 553],
        keypad: [920, 437], latch: [173, 320], interlock: [827, 357], grease: [385, 663], light: [600, 643],
      },
    },
    {
      key: 'inside', label: 'Wrapper off',
      alt: 'An over-the-range microwave on a workbench with the outer wrapper off: the control board behind the keypad on the left, the finned magnetron in the middle, the vent blower at the back, the high-voltage transformer on the right, a white cooling fan, the high-voltage capacitor with its diode, and the door interlock switches on a bracket behind the keypad.',
      baseImage: '/images/guides/kitchenaid-microwave/cutaway-inside',
      baseSize: [1350, 1140],
      viewBox: [180, 90, 900, 760],
      hidden: [
        { id: 'pHv', d: 'M860,370 C820,420 790,460 775,520' },
        { id: 'pWave', d: 'M555,330 C500,360 460,400 430,430' },
      ],
      flows: [
        { id: 'fHv', cls: 'hot', href: 'pHv' },
        { id: 'fWave', cls: 'hot', href: 'pWave' },
      ],
      shapes: [
        '<polygon data-part="board" points="235,150 470,150 470,410 235,410"/>',
        '<polygon data-part="blower" points="595,130 810,130 810,330 595,330"/>',
        '<polygon data-part="magnetron" points="460,230 650,230 650,430 460,430"/>',
        '<polygon data-part="transformer" points="765,265 960,265 960,470 765,470"/>',
        '<polygon data-part="coolfan" points="545,415 725,415 725,500 545,500"/>',
        '<polygon data-part="capacitor" points="720,455 830,455 830,625 720,625"/>',
        '<polygon data-part="switches" points="555,500 705,500 705,615 555,615"/>',
      ].join('\n'),
      anchor: {
        board: [350, 280], blower: [700, 230], magnetron: [555, 330], transformer: [860, 370], coolfan: [635, 458], capacitor: [775, 540], switches: [630, 557],
      },
    },
  ],
  controls: { start: 'Heat a cup of water', steam: 'Not heating', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'High voltage and microwaves' },
  ],
  idle: 'Tap any part on either picture, or heat a cup of water to follow the power from the door to the cavity.',
  lead: 'Two walk-throughs: how a KitchenAid over-the-range microwave heats, and the order our techs check one that runs but doesn\'t heat.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see the waveguide cover and the grease filters after years over a stove.',
  },
  scale: {
    part: 'waveguide',
    on: 'Years-later mode: tap the waveguide cover or a grease filter to see good next to years over a stove.',
    off: 'Back to a well-kept microwave.',
  },
  negParts: ['waveguide', 'grease'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    waveguide: 'Grease-soaked, then burned through. Sparks inside the cavity.',
    grease: 'Clogged. The vent fan works hard and moves little air.',
  },
  parts: {
    door: {
      c: 'Door · you can check',
      n: 'Door',
      b: 'The mesh window keeps microwaves in.',
      w: 'Hinge spring: $120 to $200.',
    },
    latch: {
      c: 'Door · technician',
      n: 'Latch hooks',
      b: 'Press the interlock switches when closed.',
      w: 'Broken hook: won\'t start.',
    },
    interlock: {
      c: 'Safety · technician',
      n: 'Interlock slots',
      b: 'Where the hooks reach the switches.',
      w: 'Never wedge anything in here.',
    },
    cavity: {
      c: 'Cavity · you can check',
      n: 'Cavity',
      b: 'Stainless, wipe it after spills.',
      w: 'Burn marks or arcing: call before using.',
    },
    convection: {
      c: 'Convection · technician',
      n: 'Convection fan and element',
      b: 'Bake and roast mode.',
      w: 'Element $180 to $300; fan $220 to $380.',
    },
    waveguide: {
      c: 'Cavity · technician',
      n: 'Waveguide cover',
      b: 'Covers the opening the microwaves come through.',
      w: 'Burned or greasy: sparks.',
    },
    turntable: {
      c: 'Cavity · you can check',
      n: 'Turntable',
      b: 'Tray, roller ring and motor below.',
      w: 'Motor: $200 to $340.',
    },
    keypad: {
      c: 'Controls · technician',
      n: 'Keypad and display',
      b: 'Sends commands to the board.',
      w: 'Dead keys: board or keypad.',
    },
    vent: {
      c: 'Vent · you can check',
      n: 'Vent grille',
      b: 'Where the range hood air goes out.',
      w: 'Keep it clear of cabinet clutter.',
    },
    grease: {
      c: 'Vent · you can check',
      n: 'Grease filters',
      b: 'Catch grease from the stove.',
      w: 'Wash them monthly; no part needed.',
    },
    light: {
      c: 'Vent · you can check',
      n: 'Cooktop light',
      b: 'Lights the range below.',
      w: 'Usually just a bulb.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Main control board',
      b: 'Runs heating, convection and the vent fan.',
      w: 'Checked last: $440 to $680.',
    },
    blower: {
      c: 'Vent · technician',
      n: 'Vent fan motor',
      b: 'The range hood fan.',
      w: 'Noisy or weak: $200 to $340.',
    },
    magnetron: {
      c: 'High voltage · technician',
      n: 'Magnetron',
      b: 'Makes the microwaves.',
      w: 'Runs, no heat: $260 to $440.',
    },
    transformer: {
      c: 'High voltage · technician',
      n: 'High-voltage transformer',
      b: 'Steps the power up for the magnetron.',
      w: 'Tested only with the power off.',
    },
    capacitor: {
      c: 'High voltage · technician',
      n: 'Capacitor and diode',
      b: 'Doubles the voltage to the magnetron.',
      w: 'Holds a deadly charge even unplugged.',
    },
    coolfan: {
      c: 'Cooling · technician',
      n: 'Cooling fan',
      b: 'Keeps the magnetron cool.',
      w: 'Stopped: the unit overheats and shuts off.',
    },
    switches: {
      c: 'Safety · technician',
      n: 'Door interlock switches',
      b: 'Cut power the moment the door opens.',
      w: 'Assembly: $200 to $340.',
    },
  },
  brew: [
    {
      t: `Closing the door pushes the ${t('latch', 'latch hooks')} onto the ${t('switches', 'interlock switches')}.`,
      glow: ['latch'], cool: ['switches'], view: 'front',
      s: 'Open door, no power. Always.',
    },
    {
      t: `The ${t('board', 'board')} powers the ${t('transformer', 'transformer')}; the ${t('capacitor', 'capacitor and diode')} double the voltage.`,
      glow: ['board', 'transformer', 'capacitor'], flows: ['fHv'], view: 'inside',
      s: 'Thousands of volts.',
    },
    {
      t: `The ${t('magnetron', 'magnetron')} makes microwaves, cooled by the ${t('coolfan', 'fan')}.`,
      glow: ['magnetron', 'coolfan'], flows: ['fWave'], view: 'inside',
      s: 'They travel to the cavity.',
    },
    {
      t: `They enter behind the ${t('waveguide', 'waveguide cover')}; the ${t('turntable', 'turntable')} turns the food.`,
      sc: 'A burned cover: sparks.',
      glow: ['turntable'], cool: ['waveguide'], view: 'front',
      s: 'Convection mode adds the fan and element.',
    },
  ],
  steam: [
    {
      t: `Won't start: the ${t('latch', 'latch hooks')} and ${t('switches', 'interlock switches')}.`,
      glow: ['latch', 'switches'], view: 'front',
      s: 'Most dead microwaves start here.',
    },
    {
      t: `Runs, no heat: the ${t('magnetron', 'magnetron')}, ${t('capacitor', 'capacitor and diode')}, ${t('transformer', 'transformer')}.`,
      glow: ['magnetron', 'capacitor', 'transformer'], view: 'inside',
      s: 'High voltage: technician only.',
    },
    {
      t: `Sparks inside: the ${t('waveguide', 'waveguide cover')}.`,
      glow: ['waveguide'], view: 'front',
      s: 'Stop using it until it is checked.',
    },
    {
      t: `Keys dead: the ${t('keypad', 'keypad')} or the ${t('board', 'board')}.`,
      glow: ['keypad', 'board'], view: 'front',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Door, high voltage, magnetron, cavity. Tap any part, or see how we check one that doesn\'t heat.',
    brewsc: 'That is a microwave after years over a stove. Turn the mode off to compare.',
    steam: 'Door switches, magnetron circuit, waveguide, controls. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your KitchenAid microwave is doing. Red is what we check first, blue is next.',
    items: {
      noheat: {
        t: 'Runs but doesn\'t heat',
        s: ['magnetron', 'capacitor', 'transformer'],
        u: 'The magnetron or its high-voltage parts.',
        c: 'Heat a cup of water for one minute.',
      },
      nostart: {
        t: 'Won\'t start',
        s: ['switches', 'latch'],
        u: 'A door interlock switch or latch hook.',
        c: 'Open and close the door firmly once.',
      },
      spark: {
        t: 'Sparks inside',
        s: ['waveguide'],
        u: 'A greasy or burned waveguide cover.',
        c: 'Stop using it; no metal inside.',
      },
      turn: {
        t: 'Turntable won\'t turn',
        s: ['turntable'],
        u: 'The roller ring or the turntable motor.',
        c: 'Clean and reseat the ring.',
      },
      fan: {
        t: 'Vent fan loud or weak',
        s: ['blower', 'grease'],
        u: 'Clogged filters or the vent fan motor.',
        c: 'Wash the grease filters first.',
      },
      keys: {
        t: 'Keypad dead',
        s: ['keypad', 'board'],
        u: 'The keypad or the control board.',
        c: 'Turn the breaker off for a minute.',
      },
    },
  },
};
