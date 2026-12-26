// Wolf 24-inch microwave drawer (MD24TE class). Two generated pictures: the drawer open in a charcoal island, seen from
// above (1024 grid, served x 0–960, y 50–1010) and the unit on a bench with the cover off (1200 grid, served x 40–1120,
// y 70–870). Prices from /brands/wolf-microwave-repair/, controls raised to one range; $89 diagnostic.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const wolfMicrowave: CutawayData = {
  slug: 'wolf-microwave',
  scope: 'wmw',
  imgPrefix: 'wolf-microwave',
  figLabel: 'FIG. 01 · Wolf 24-inch microwave drawer: drawer open, and the unit with the cover off',
  views: [
    {
      key: 'front', label: 'Drawer open',
      alt: 'A stainless microwave drawer pulled out of a charcoal island, seen from above: an open-top steel cavity with a flat ceramic floor and a bowl of soup, the square waveguide cover on the inner wall, a dark seal around the rim, a slide rail on the right side, and a black glass touch panel in the cabinet above.',
      baseImage: '/images/guides/wolf-microwave/cutaway-front',
      baseSize: [1440, 1440],
      viewBox: [0, 50, 960, 960],
      hidden: [
        { id: 'pWave', d: 'M600,418 C570,440 540,460 500,490' },
      ],
      flows: [
        { id: 'fWave', cls: 'hot', href: 'pWave' },
      ],
      shapes: [
        '<polygon data-part="drawer" points="15,385 65,380 525,700 525,1010 480,1010 88,705"/>',
        '<polygon data-part="seal" points="142,405 430,250 822,415 826,450 535,664 480,652 142,430"/>',
        '<polygon data-part="cavity" points="178,410 440,272 795,425 795,450 525,642 495,632"/>',
        '<polygon data-part="panel" points="443,80 744,197 738,300 443,180"/>',
        '<polygon data-part="waveguide" points="552,350 655,396 653,482 552,440"/>',
        '<polygon data-part="rails" points="530,825 836,580 836,672 530,912"/>',
      ].join('\n'),
      anchor: {
        drawer: [280, 720], cavity: [360, 440], panel: [592, 190], waveguide: [603, 418], rails: [690, 745], seal: [320, 545],
      },
    },
    {
      key: 'inside', label: 'Cover off',
      alt: 'A microwave drawer on a workbench with the cover removed: the finned magnetron with its metal waveguide, the high-voltage transformer, a tall silver capacitor with a black diode, a cooling fan at the back, the green control board, and the round drawer motor driving a gear rack above the long slide rail.',
      baseImage: '/images/guides/wolf-microwave/cutaway-inside',
      baseSize: [1620, 1200],
      viewBox: [40, 70, 1080, 800],
      hidden: [
        { id: 'pHv', d: 'M960,360 C880,350 700,400 420,350' },
        { id: 'pDuct', d: 'M500,335 L640,325' },
      ],
      flows: [
        { id: 'fHv', cls: 'hot', href: 'pHv' },
        { id: 'fDuct', cls: 'hot', href: 'pDuct' },
      ],
      shapes: [
        '<polygon data-part="fan" points="865,185 1062,215 1035,435 1016,435 1016,275 940,265 925,410 865,375"/>',
        '<polygon data-part="duct" points="488,300 640,285 640,250 697,250 697,325 488,372"/>',
        '<polygon data-part="magnetron" points="298,260 487,260 487,432 298,418"/>',
        '<polygon data-part="transformer" points="698,298 884,298 884,482 698,470"/>',
        '<polygon data-part="capacitor" points="915,266 1017,266 1012,458 915,455"/>',
        '<polygon data-part="diode" points="958,348 1008,348 1008,388 958,388"/>',
        '<polygon data-part="board" points="296,498 565,450 622,515 318,598"/>',
        '<polygon data-part="rack" points="500,682 760,615 768,636 500,714"/>',
        '<polygon data-part="rails" points="285,775 1040,552 1062,600 285,835"/>',
        '<polygon data-part="actuator" points="318,625 440,622 508,645 508,705 440,756 318,745"/>',
        '<polygon data-part="interlock" points="762,203 850,203 850,268 762,268"/>',
      ].join('\n'),
      anchor: {
        duct: [590, 325], magnetron: [430, 345], capacitor: [945, 420], diode: [982, 368], transformer: [790, 390], fan: [1035, 240], board: [460, 525], actuator: [395, 690], rack: [640, 665], rails: [800, 650], interlock: [815, 235],
      },
    },
  ],
  controls: { start: 'Open and heat', steam: 'Not heating', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'High voltage and microwaves' },
  ],
  idle: 'Tap any part on either picture, or open the drawer and heat to follow the drawer motor and the power.',
  lead: 'Two walk-throughs: how a Wolf microwave drawer opens and heats, and the order our techs check one that runs but won\'t heat.',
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
      b: 'Carries the whole cavity out with it.',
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
      n: 'Rim seal',
      b: 'Closes the gap around the top of the cavity.',
      w: 'Crumbs here stop it closing fully.',
    },
    duct: {
      c: 'Heating · technician',
      n: 'Waveguide',
      b: 'A metal channel from the magnetron to the cavity.',
      w: 'Rarely fails; dents and arcing marks matter.',
    },
    magnetron: {
      c: 'High voltage · technician',
      n: 'Magnetron',
      b: 'Makes the microwaves.',
      w: 'Runs, no heat: $260 to $420.',
    },
    capacitor: {
      c: 'High voltage · technician',
      n: 'High-voltage capacitor',
      b: 'Stores the charge that doubles the voltage.',
      w: 'Holds a charge even unplugged. Never touch it.',
    },
    diode: {
      c: 'High voltage · technician',
      n: 'High-voltage diode',
      b: 'Works with the capacitor to feed the magnetron.',
      w: 'Shorted: a loud hum and no heat.',
    },
    transformer: {
      c: 'High voltage · technician',
      n: 'High-voltage transformer',
      b: 'Steps house power up to thousands of volts.',
      w: 'Burnt smell or a loud hum.',
    },
    fan: {
      c: 'Cooling · technician',
      n: 'Cooling fan',
      b: 'Keeps the magnetron and transformer cool.',
      w: 'Stopped: shuts off mid-cook.',
    },
    actuator: {
      c: 'Drawer · technician',
      n: 'Drawer motor (linear actuator)',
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
    interlock: {
      c: 'Safety · technician',
      n: 'Door interlock',
      b: 'Cuts power when the drawer is open.',
      w: 'Won\'t start: $120 to $200.',
    },
  },
  brew: [
    {
      t: `A tap on the ${t('panel', 'panel')} runs the ${t('actuator', 'drawer motor')}; the ${t('rack', 'gear rack')} pushes the drawer out on its ${t('rails', 'rails')}.`,
      glow: ['actuator', 'rack'], view: 'inside',
      s: 'Closing works the same in reverse.',
    },
    {
      t: `Closed, the drawer presses the ${t('interlock', 'interlock')}; only then can it heat.`,
      glow: ['interlock'], view: 'inside',
      s: 'Open drawer, no power. Always.',
    },
    {
      t: `The ${t('transformer', 'transformer')}, ${t('capacitor', 'capacitor')} and ${t('diode', 'diode')} feed the ${t('magnetron', 'magnetron')}, cooled by the ${t('fan', 'fan')}.`,
      glow: ['transformer', 'capacitor', 'magnetron', 'fan'], flows: ['fHv', 'fDuct'], view: 'inside',
      s: 'Thousands of volts.',
    },
    {
      t: `Microwaves travel down the ${t('duct', 'waveguide')} and enter behind the ${t('waveguide', 'waveguide cover')} into the ${t('cavity', 'cavity')}.`,
      sc: 'A burned cover: sparks.',
      glow: ['cavity'], cool: ['waveguide'], flows: ['fWave'], view: 'front',
      s: 'No turntable needed.',
    },
  ],
  steam: [
    {
      t: `Drawer won't move: the ${t('rails', 'rails')}, the ${t('rack', 'gear rack')} and the ${t('actuator', 'drawer motor')}.`,
      glow: ['rack', 'actuator'], view: 'inside',
      s: 'Often just binding, no part.',
    },
    {
      t: `Won't start: the ${t('interlock', 'interlock')} and the ${t('seal', 'rim seal')}.`,
      glow: ['interlock', 'seal'], view: 'front',
      s: 'A drawer that is not fully shut won\'t heat.',
    },
    {
      t: `Runs, no heat: the ${t('diode', 'diode')}, the ${t('capacitor', 'capacitor')}, then the ${t('magnetron', 'magnetron')}.`,
      glow: ['diode', 'capacitor', 'magnetron'], view: 'inside',
      s: 'High voltage: technician only.',
    },
    {
      t: `Panel dead: the ${t('panel', 'touch panel')} or the ${t('board', 'board')}.`,
      glow: ['panel', 'board'], view: 'front',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Drawer motor, interlock, high voltage, magnetron. Tap any part, or see how we check one that doesn\'t heat.',
    brewsc: 'That is a drawer after years of use. Turn the mode off to compare.',
    steam: 'Rails, interlock, high voltage, controls. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Wolf microwave drawer is doing. Red is what we check first, blue is next.',
    items: {
      nomove: {
        t: 'Drawer won\'t open or close',
        s: ['actuator', 'rack', 'rails'],
        u: 'Binding rails or the drawer motor.',
        c: 'Look for anything stuck in the rails.',
      },
      noheat: {
        t: 'Runs but doesn\'t heat',
        s: ['diode', 'capacitor', 'magnetron'],
        u: 'The diode or capacitor first, then the magnetron.',
        c: 'Heat a cup of water for one minute.',
      },
      nostart: {
        t: 'Won\'t start',
        s: ['interlock', 'seal'],
        u: 'The door interlock or a drawer not fully shut.',
        c: 'Wipe the rim seal and close it again.',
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
        u: 'Worn gear rack teeth or the drawer motor.',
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
