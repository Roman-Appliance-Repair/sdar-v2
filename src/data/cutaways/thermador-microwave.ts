// Thermador MD30-style 30-inch microwave drawer in an island base cabinet. Two generated pictures: the drawer
// open under a quartz counter (served x 120–1000, y 300–1000) and the unit on a bench with the top cover off
// (1200 grid, served x 100–1100, y 60–820). Prices from /brands/thermador-microwave-repair/; $89 diagnostic.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const thermadorMicrowave: CutawayData = {
  slug: 'thermador-microwave',
  scope: 'tmw',
  imgPrefix: 'thermador-microwave',
  figLabel: 'FIG. 01 · Thermador 30-inch microwave drawer: drawer open, and the unit with the top cover off',
  views: [
    {
      key: 'front', label: 'Drawer open',
      alt: 'A 30-inch stainless microwave drawer in a light oak kitchen island under a white quartz counter, pulled fully open: the black glass touch panel at the top, a stainless cavity with a flat floor and no turntable, the waveguide cover on the right inside wall, the drawer slide rails on both sides, and the drawer front with its window and handle.',
      baseImage: '/images/guides/thermador-microwave/cutaway-front',
      baseSize: [1320, 1050],
      viewBox: [120, 300, 880, 700],
      hidden: [
        { id: 'pWave', d: 'M600,500 C540,540 480,580 440,620' },
      ],
      flows: [
        { id: 'fWave', cls: 'hot', href: 'pWave' },
      ],
      shapes: [
        '<polygon data-part="drawer" points="150,650 990,650 990,985 150,985"/>',
        '<polygon data-part="cavity" points="235,415 555,415 555,690 235,690"/>',
        '<polygon data-part="panel" points="362,318 668,318 668,395 362,395"/>',
        '<polygon data-part="waveguide" points="555,435 648,435 648,562 555,562"/>',
        '<polygon data-part="rails" points="165,600 340,600 340,760 165,760"/>',
        '<polygon data-part="rails" points="730,515 965,515 965,640 730,640"/>',
        '<polygon data-part="seal" points="230,652 965,652 965,705 230,705"/>',
      ].join('\n'),
      anchor: {
        drawer: [600, 830], cavity: [400, 600], panel: [515, 356], waveguide: [601, 498], rails: [252, 680], seal: [600, 678],
      },
    },
    {
      key: 'inside', label: 'Cover off',
      alt: 'A microwave drawer on a workbench with the top cover removed: the finned magnetron on the left, the inverter power board beside it, a square cooling fan at the back, the drawer actuator motor driving a gear rack, the control board behind the black glass front, the roller guide rail on the right side and a door interlock switch at the front.',
      baseImage: '/images/guides/thermador-microwave/cutaway-inside',
      baseSize: [1500, 1140],
      viewBox: [100, 60, 1000, 760],
      hidden: [
        { id: 'pHv', d: 'M510,255 C450,280 400,300 335,330' },
      ],
      flows: [
        { id: 'fHv', cls: 'hot', href: 'pHv' },
      ],
      shapes: [
        '<polygon data-part="magnetron" points="210,215 460,215 460,440 210,440"/>',
        '<polygon data-part="inverter" points="385,125 640,125 640,385 385,385"/>',
        '<polygon data-part="fan" points="535,80 670,80 670,235 535,235"/>',
        '<polygon data-part="actuator" points="575,330 752,330 752,440 575,440"/>',
        '<polygon data-part="rack" points="500,440 835,375 835,420 520,575 500,575"/>',
        '<polygon data-part="board" points="630,420 870,420 870,590 630,590"/>',
        '<polygon data-part="guide" points="670,120 720,120 1060,340 1060,390 1000,390 670,165"/>',
        '<polygon data-part="interlock" points="488,598 580,598 580,662 488,662"/>',
      ].join('\n'),
      anchor: {
        magnetron: [335, 330], inverter: [510, 255], fan: [602, 157], actuator: [663, 385], rack: [600, 500], board: [750, 505], guide: [865, 255], interlock: [534, 630],
      },
    },
  ],
  controls: { start: 'Open and heat', steam: 'Not heating', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'High voltage and microwaves' },
  ],
  idle: 'Tap any part on either picture, or open the drawer and heat to follow the actuator and the power.',
  lead: 'Two walk-throughs: how a Thermador microwave drawer opens and heats, and the order our techs check one that runs but won\'t heat.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see the waveguide cover after years of use.',
  },
  scale: {
    part: 'waveguide',
    on: 'Years-later mode: tap the waveguide cover to see good next to years of use.',
    off: 'Back to a well-kept drawer.',
  },
  negParts: ['waveguide'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    waveguide: 'Grease-soaked, then burned through. Sparks inside the cavity.',
  },
  parts: {
    drawer: {
      c: 'Drawer · you can check',
      n: 'Drawer front',
      b: 'The window mesh keeps microwaves in.',
      w: 'Don\'t lean on an open drawer.',
    },
    cavity: {
      c: 'Cavity · you can check',
      n: 'Cavity',
      b: 'Flat floor, no turntable.',
      w: 'Wipe spills before they bake on.',
    },
    panel: {
      c: 'Controls · technician',
      n: 'Touch panel',
      b: 'Opens the drawer and sets cooking.',
      w: 'Dead or ghost touches: $380 to $560.',
    },
    waveguide: {
      c: 'Cavity · technician',
      n: 'Waveguide cover',
      b: 'Covers the opening the microwaves come through.',
      w: 'Burned or greasy: sparks.',
    },
    rails: {
      c: 'Drawer · you can check',
      n: 'Drawer slide rails',
      b: 'Carry the drawer in and out.',
      w: 'Binding: clean and realign, $140 to $220.',
    },
    seal: {
      c: 'Drawer · you can check',
      n: 'Door seal edge',
      b: 'Where the drawer meets the frame.',
      w: 'Crumbs here stop it closing fully.',
    },
    magnetron: {
      c: 'High voltage · technician',
      n: 'Magnetron',
      b: 'Makes the microwaves.',
      w: 'Runs, no heat: $260 to $400.',
    },
    inverter: {
      c: 'High voltage · technician',
      n: 'Inverter power board',
      b: 'Drives the magnetron in place of a transformer.',
      w: 'High voltage: technician only.',
    },
    fan: {
      c: 'Cooling · technician',
      n: 'Cooling fan',
      b: 'Keeps the magnetron and inverter cool.',
      w: 'Stopped: shuts off mid-cook.',
    },
    actuator: {
      c: 'Drawer · technician',
      n: 'Drawer actuator',
      b: 'The motor that opens and closes the drawer.',
      w: 'Won\'t move: $240 to $380.',
    },
    rack: {
      c: 'Drawer · technician',
      n: 'Gear rack',
      b: 'Turns the motor into drawer travel.',
      w: 'Stripped teeth: grinding, stalls.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Control board',
      b: 'Runs the drawer and the heating.',
      w: 'Checked last: $380 to $560.',
    },
    guide: {
      c: 'Drawer · technician',
      n: 'Roller guide',
      b: 'Rollers that keep the drawer straight.',
      w: 'Clean and realign: $140 to $220.',
    },
    interlock: {
      c: 'Safety · technician',
      n: 'Door interlock',
      b: 'Cuts power when the drawer is open.',
      w: 'Won\'t start: $120 to $200.',
    },
  },
  brew: [
    {
      t: `A tap on the ${t('panel', 'panel')} runs the ${t('actuator', 'actuator')}; the ${t('rack', 'gear rack')} pushes the drawer out on its ${t('rails', 'rails')}.`,
      glow: ['actuator', 'rack'], view: 'inside',
      s: 'Closing works the same in reverse.',
    },
    {
      t: `Closed, the drawer presses the ${t('interlock', 'interlock')}; only then can it heat.`,
      glow: ['interlock'], view: 'inside',
      s: 'Open drawer, no power. Always.',
    },
    {
      t: `The ${t('inverter', 'inverter board')} drives the ${t('magnetron', 'magnetron')}, cooled by the ${t('fan', 'fan')}.`,
      glow: ['inverter', 'magnetron', 'fan'], flows: ['fHv'], view: 'inside',
      s: 'Thousands of volts.',
    },
    {
      t: `Microwaves enter behind the ${t('waveguide', 'waveguide cover')} into the ${t('cavity', 'cavity')}.`,
      sc: 'A burned cover: sparks.',
      glow: ['cavity'], cool: ['waveguide'], flows: ['fWave'], view: 'front',
      s: 'No turntable needed.',
    },
  ],
  steam: [
    {
      t: `Drawer won't move: the ${t('rails', 'rails')}, ${t('guide', 'roller guide')} and ${t('actuator', 'actuator')}.`,
      glow: ['rails', 'guide', 'actuator'], view: 'inside',
      s: 'Often just binding, no part.',
    },
    {
      t: `Won't start: the ${t('interlock', 'interlock')} and the ${t('seal', 'seal edge')}.`,
      glow: ['interlock', 'seal'], view: 'front',
      s: 'A drawer that is not fully shut won\'t heat.',
    },
    {
      t: `Runs, no heat: the ${t('inverter', 'inverter')} and the ${t('magnetron', 'magnetron')}.`,
      glow: ['inverter', 'magnetron'], view: 'inside',
      s: 'High voltage: technician only.',
    },
    {
      t: `Panel dead: the ${t('panel', 'touch panel')} or the ${t('board', 'board')}.`,
      glow: ['panel', 'board'], view: 'front',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Actuator, interlock, inverter, magnetron. Tap any part, or see how we check one that doesn\'t heat.',
    brewsc: 'That is a drawer after years of use. Turn the mode off to compare.',
    steam: 'Rails, interlock, high voltage, controls. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Thermador microwave drawer is doing. Red is what we check first, blue is next.',
    items: {
      nomove: {
        t: 'Drawer won\'t open or close',
        s: ['actuator', 'guide', 'rails'],
        u: 'Binding rails or the actuator motor.',
        c: 'Look for anything stuck in the rails.',
      },
      noheat: {
        t: 'Runs but doesn\'t heat',
        s: ['magnetron', 'inverter'],
        u: 'The magnetron or the inverter board.',
        c: 'Heat a cup of water for one minute.',
      },
      nostart: {
        t: 'Won\'t start',
        s: ['interlock', 'seal'],
        u: 'The door interlock or a drawer not fully shut.',
        c: 'Clean the seal edge and close it again.',
      },
      spark: {
        t: 'Sparks inside',
        s: ['waveguide'],
        u: 'A greasy or burned waveguide cover.',
        c: 'Stop using it; no metal inside.',
      },
      grind: {
        t: 'Grinds when it moves',
        s: ['rack', 'actuator'],
        u: 'Worn gear rack teeth or the actuator.',
        c: 'Don\'t force the drawer by hand.',
      },
      panel: {
        t: 'Touch panel dead',
        s: ['panel', 'board'],
        u: 'The touch panel or the control board.',
        c: 'Turn the breaker off for a minute.',
      },
    },
  },
};
