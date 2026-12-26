// Bosch 800 Series-style 30-inch microwave drawer under a double wall oven. Two generated pictures: the drawer
// open in white shaker cabinets (1024 grid, served x 90–910, y 180–960) and the unit on a bench with the top cover off
// (1200 grid, served x 60–1140, y 20–820). Prices from /brands/bosch-microwave-repair/; drawer mechanism as on our
// Bosch microwave drawer guide. $89 diagnostic.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const boschMicrowave: CutawayData = {
  slug: 'bosch-microwave',
  scope: 'bmw',
  imgPrefix: 'bosch-microwave',
  figLabel: 'FIG. 01 · Bosch 30-inch microwave drawer: drawer open, and the unit with the top cover off',
  views: [
    {
      key: 'front', label: 'Drawer open',
      alt: 'A 30-inch stainless microwave drawer under a double wall oven in white shaker cabinets, pulled fully open: the black glass touch panel above the opening, a stainless cavity with a flat floor and no turntable, the square waveguide cover on the right inside wall, full-extension slide rails on both sides and the drawer front with its handle.',
      baseImage: '/images/guides/bosch-microwave/cutaway-front',
      baseSize: [1230, 1170],
      viewBox: [90, 180, 820, 780],
      hidden: [
        { id: 'pWave', d: 'M720,480 C660,520 600,560 540,600' },
      ],
      flows: [
        { id: 'fWave', cls: 'hot', href: 'pWave' },
      ],
      shapes: [
        '<polygon data-part="drawer" points="98,640 880,640 880,945 98,945"/>',
        '<polygon data-part="cavity" points="410,380 805,380 805,610 410,610"/>',
        '<polygon data-part="panel" points="388,210 792,210 792,330 388,330"/>',
        '<polygon data-part="waveguide" points="668,412 778,412 778,545 668,545"/>',
        '<polygon data-part="rails" points="160,560 398,560 398,640 160,640"/>',
        '<polygon data-part="rails" points="618,655 852,655 852,800 618,800"/>',
        '<polygon data-part="seal" points="112,645 860,645 860,672 112,672"/>',
      ].join('\n'),
      anchor: {
        drawer: [480, 860], cavity: [520, 480], panel: [590, 270], waveguide: [723, 478], rails: [280, 600], seal: [480, 658],
      },
    },
    {
      key: 'inside', label: 'Cover off',
      alt: 'A microwave drawer on a workbench with the top cover removed: the finned magnetron on the left, the white high-voltage capacitor and black diode at the back, the high-voltage transformer, a square cooling fan, the green control board with relays, the drawer motor with its plastic gear on a white toothed rack, and white door interlock switches.',
      baseImage: '/images/guides/bosch-microwave/cutaway-inside',
      baseSize: [1620, 1200],
      viewBox: [60, 20, 1080, 800],
      hidden: [
        { id: 'pHv', d: 'M660,300 C560,300 460,310 330,320' },
      ],
      flows: [
        { id: 'fHv', cls: 'hot', href: 'pHv' },
      ],
      shapes: [
        '<polygon data-part="rack" points="805,255 1085,255 1085,365 845,765 805,765"/>',
        '<polygon data-part="magnetron" points="190,205 430,205 430,440 190,440"/>',
        '<polygon data-part="capacitor" points="452,100 590,100 590,238 452,238"/>',
        '<polygon data-part="diode" points="528,190 612,190 612,268 528,268"/>',
        '<polygon data-part="transformer" points="585,215 752,215 752,402 585,402"/>',
        '<polygon data-part="fan" points="672,105 842,105 842,282 672,282"/>',
        '<polygon data-part="board" points="735,265 1002,265 1002,500 735,500"/>',
        '<polygon data-part="actuator" points="735,482 892,482 892,682 735,682"/>',
        '<polygon data-part="interlock" points="410,470 532,470 532,562 410,562"/>',
        '<polygon data-part="interlock" points="660,620 752,620 752,722 660,722"/>',
        '<polygon data-part="interlock" points="130,322 222,322 222,398 130,398"/>',
      ].join('\n'),
      anchor: {
        magnetron: [310, 322], capacitor: [521, 169], diode: [570, 229], transformer: [668, 308], fan: [757, 193], board: [868, 382], actuator: [813, 582], rack: [940, 420], interlock: [471, 516],
      },
    },
  ],
  controls: { start: 'Open and heat', steam: 'Not heating', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'High voltage and microwaves' },
  ],
  idle: 'Tap any part on either picture, or open the drawer and heat to follow the drawer motor and the power.',
  lead: 'Two walk-throughs: how a Bosch microwave drawer opens and heats, and the order our techs check one that runs but won\'t heat.',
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
    capacitor: {
      c: 'High voltage · technician',
      n: 'High-voltage capacitor',
      b: 'Stores the charge that doubles the voltage.',
      w: 'Holds a charge unplugged: $120 to $180.',
    },
    diode: {
      c: 'High voltage · technician',
      n: 'High-voltage diode',
      b: 'Works with the capacitor to feed the magnetron.',
      w: 'Shorted: hum, no heat. $60 to $100.',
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
      n: 'Drawer motor',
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
      glow: ['transformer', 'capacitor', 'magnetron', 'fan'], flows: ['fHv'], view: 'inside',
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
      t: `Drawer won't move: the ${t('rails', 'rails')}, the ${t('rack', 'gear rack')} and the ${t('actuator', 'drawer motor')}.`,
      glow: ['rack', 'actuator'], view: 'inside',
      s: 'Often just binding, no part.',
    },
    {
      t: `Won't start: the ${t('interlock', 'interlock')} and the ${t('seal', 'seal edge')}.`,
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
    label: 'FIG. 02 · Pick what your Bosch microwave drawer is doing. Red is what we check first, blue is next.',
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
