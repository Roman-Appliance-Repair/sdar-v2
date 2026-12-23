// Over-the-range microwave. Three generated pictures with no brand marks: the front with the door open
// (served x 60–960, y 240–790), the electronics bay with the outer cabinet off (served x 40–990,
// y 100–940) and the underside turned up (served x 0–1010, y 40–980). Facts and prices from our
// microwave-repair hub and its not-heating, no-power, sparking-arcing and plate-not-rotating pages.
// High voltage: every inside part is marked technician only, and the capacitor warning is repeated.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const microwave: CutawayData = {
  slug: 'microwave',
  scope: 'mwo',
  imgPrefix: 'microwave',
  figLabel: 'FIG. 01 · Over-the-range microwave: the front with the door open, the high-voltage bay with the cabinet off, and the underside',
  views: [
    {
      key: 'front', label: 'Front · door open',
      alt: 'A stainless over-the-range microwave from the front with the door swung open to the left: the cooking cavity with a glass turntable, a small gray mica waveguide cover on the right inner wall, two latch hooks on the door and two latch slots in the frame, the keypad on the right, the vent grille across the top, and two mesh grease filters with a cooktop light along the bottom.',
      baseImage: '/images/guides/microwave/cutaway-front',
      baseSize: [1350, 825],
      viewBox: [60, 240, 900, 550],
      hidden: [
        { id: 'pWave', d: 'M760,500 C720,505 690,506 670,506' },
      ],
      flows: [
        { id: 'fWave', cls: 'hot', href: 'pWave' },
      ],
      shapes: [
        '<polygon data-part="cavity" points="282,372 755,372 755,600 282,600"/>',
        '<polygon data-part="vent" points="232,255 945,255 945,332 232,332"/>',
        '<polygon data-part="door" points="70,262 275,282 275,770 70,775"/>',
        '<polygon data-part="hooks" points="118,375 182,375 182,425 118,425"/>',
        '<polygon data-part="hooks" points="118,610 182,610 182,650 118,650"/>',
        '<polygon data-part="slots" points="778,405 806,405 806,448 778,448"/>',
        '<polygon data-part="slots" points="778,566 806,566 806,610 778,610"/>',
        '<polygon data-part="waveguide" points="598,463 672,463 672,550 598,550"/>',
        '<polygon data-part="turntable" points="318,600 702,600 702,655 318,655"/>',
        '<polygon data-part="keypad" points="822,335 948,335 948,690 822,690"/>',
        '<polygon data-part="filters" points="283,705 472,705 472,748 283,748"/>',
        '<polygon data-part="filters" points="688,705 882,705 882,748 688,748"/>',
        '<polygon data-part="light" points="492,708 658,708 658,745 492,745"/>',
      ].join('\n'),
      anchor: {
        cavity: [440, 470], vent: [590, 293], door: [100, 700], hooks: [150, 400], slots: [792, 426], waveguide: [635, 506], turntable: [510, 628], keypad: [885, 512], filters: [378, 727], light: [575, 727],
      },
    },
    {
      key: 'inside', label: 'Inside · cabinet off',
      alt: 'A microwave with its outer cabinet removed, seen from the right side: a finned magnetron on the side of the cavity, a large high-voltage transformer on the base below it, a cylindrical high-voltage capacitor with a small black diode, a cooling fan, three black door-switch blocks stacked beside the latch, a glass line fuse in a holder, a thermal cutoff on top of the cavity, and the control board along the right edge.',
      baseImage: '/images/guides/microwave/cutaway-inside',
      baseSize: [1425, 1260],
      viewBox: [40, 100, 950, 840],
      hidden: [
        { id: 'pHv', d: 'M530,720 C600,700 680,650 700,600 C690,560 620,560 560,540' },
        { id: 'pAir', d: 'M820,620 C760,600 700,560 640,520' },
      ],
      flows: [
        { id: 'fHv', cls: 'hot', href: 'pHv' },
        { id: 'fAir', cls: 'cold', href: 'pAir' },
      ],
      shapes: [
        '<polygon data-part="panel" points="285,300 420,300 420,918 285,918"/>',
        '<polygon data-part="magnetron" points="420,345 682,345 682,562 420,562"/>',
        '<polygon data-part="transformer" points="420,585 640,585 640,862 420,862"/>',
        '<polygon data-part="capacitor" points="655,575 760,575 760,812 655,812"/>',
        '<polygon data-part="diode" points="742,640 772,640 772,770 742,770"/>',
        '<polygon data-part="fan" points="760,520 880,520 880,722 760,722"/>',
        '<polygon data-part="switches" points="672,258 772,258 772,482 672,482"/>',
        '<polygon data-part="fuse" points="785,305 862,305 862,445 785,445"/>',
        '<polygon data-part="cutoff" points="375,215 452,215 452,265 375,265"/>',
        '<polygon data-part="board" points="850,240 948,240 948,558 850,558"/>',
        '<polygon data-part="latch" points="595,228 662,228 662,345 595,345"/>',
      ].join('\n'),
      anchor: {
        panel: [350, 650], magnetron: [520, 450], transformer: [570, 720], capacitor: [700, 700], diode: [757, 705], fan: [815, 620], switches: [720, 370], fuse: [823, 375], cutoff: [413, 240], board: [900, 400], latch: [628, 285],
      },
    },
    {
      key: 'under', label: 'Underside',
      alt: 'The underside of an over-the-range microwave turned up: the bottom of the cavity floor with a small round turntable motor and the hexagonal plastic drive coupler next to it, the vent fan intake behind its grille, a round cooktop light lens in the middle front, and a mesh grease filter at each front corner.',
      baseImage: '/images/guides/microwave/cutaway-under',
      baseSize: [1515, 1410],
      viewBox: [0, 40, 1010, 940],
      hidden: [
        { id: 'pFume', d: 'M470,690 C540,560 620,420 690,300' },
      ],
      flows: [
        { id: 'fFume', cls: 'vent', href: 'pFume' },
      ],
      shapes: [
        '<polygon data-part="floor" points="245,410 1000,410 1000,690 245,690"/>',
        '<polygon data-part="intake" points="482,148 918,148 918,420 482,420"/>',
        '<circle data-part="tmotor" cx="515" cy="492" r="48"/>',
        '<circle data-part="coupler" cx="612" cy="540" r="40"/>',
        '<circle data-part="lamp" cx="468" cy="690" r="82"/>',
        '<polygon data-part="filters2" points="40,475 278,545 278,705 40,640"/>',
        '<polygon data-part="filters2" points="688,692 922,762 922,920 688,850"/>',
      ].join('\n'),
      anchor: {
        floor: [850, 600], intake: [700, 280], tmotor: [515, 492], coupler: [612, 540], lamp: [468, 690], filters2: [160, 590],
      },
    },
  ],
  controls: { start: 'Heat a cup', steam: 'No heat', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Cooling air' },
    { cls: 'h', text: 'High voltage / microwaves' },
    { cls: 'v', text: 'Cooktop fumes' },
  ],
  idle: 'Tap any part on any of the three pictures, or heat a cup and follow the power from the door switches to the magnetron and into the cavity.',
  lead: 'Two walk-throughs: how a microwave turns wall power into heat, and the order our techs check one that runs but doesn\'t heat.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Inside the cabinet the answer is always a technician: the capacitor holds a lethal charge even unplugged.',
  },
  scale: {
    part: 'waveguide',
    on: 'Years-later mode: tap the waveguide cover, the coupler, the grease filters or the magnetron to see good next to years of use.',
    off: 'Back to a well-kept microwave.',
  },
  negParts: ['waveguide', 'coupler', 'filters', 'magnetron'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    waveguide: 'Grease baked into the mica until it burns through. Sparks, then worse.',
    coupler: 'Edges rounded and split. The motor turns, the plate doesn\'t.',
    filters: 'Packed with grease. The vent fan moves little and the cabinet runs hot.',
    magnetron: 'Burnt antenna cap and dusty fins. Runs, hums, no heat.',
  },
  parts: {
    door: {
      c: 'Door',
      n: 'Door',
      b: 'Metal mesh in the glass keeps the microwaves in.',
      w: 'A bent door or broken hinge is a stop-using-it fault: it can leak.',
    },
    hooks: {
      c: 'Door · you can check',
      n: 'Latch hooks',
      b: 'Push into the slots and press the door switches.',
      w: 'A cracked hook: the microwave acts dead or stops when you lean on the door.',
    },
    slots: {
      c: 'Door',
      n: 'Latch slots',
      b: 'Behind them sit the door switches.',
      w: 'Keep food and grease out of them.',
    },
    cavity: {
      c: 'Cavity · you can check',
      n: 'Cooking cavity',
      b: 'Painted metal box the microwaves bounce around in.',
      w: 'Chipped paint that sparks: coating repair $120 to $280 on small areas.',
    },
    waveguide: {
      c: 'Cavity · you can check',
      n: 'Waveguide cover',
      b: 'A mica panel over the opening where microwaves enter the cavity.',
      w: 'The usual cause of sparking. Brown or black burn: replace it, typically $169 to $209 total. Keep it clean.',
    },
    turntable: {
      c: 'Turntable · you can check',
      n: 'Turntable and roller ring',
      b: 'The glass plate rides on a three-wheel ring.',
      w: 'A cracked ring or broken wheel stops it: $40 to $90 part.',
    },
    keypad: {
      c: 'Controls · technician',
      n: 'Keypad',
      b: 'The touch panel; the control board sits behind it.',
      w: 'Some keys dead: the membrane or the board.',
    },
    vent: {
      c: 'Vent',
      n: 'Vent grille',
      b: 'Where the cooktop fumes come out when the vent fan runs.',
      w: 'Kept clear, the cabinet stays cool.',
    },
    filters: {
      c: 'Vent · you can check',
      n: 'Grease filters',
      b: 'Catch grease from the cooktop below.',
      w: 'Soak them in hot soapy water every month or two.',
    },
    light: {
      c: 'Vent · you can check',
      n: 'Cooktop light',
      b: 'Lights the range below.',
      w: 'A bulb you can change; a dead socket is a wiring call.',
    },
    panel: {
      c: 'Controls · technician',
      n: 'Control panel',
      b: 'The keypad and display seen from the side.',
      w: 'Display dead but power at the outlet: fuse, door switches, then the board.',
    },
    magnetron: {
      c: 'High voltage · technician',
      n: 'Magnetron',
      b: 'Makes the microwaves and sends them down the waveguide.',
      w: 'Year 7 to 10 typical: $260 to $440 mid-tier, $440 to $680 pro-style. Runs and hums, no heat.',
    },
    transformer: {
      c: 'High voltage · technician',
      n: 'High-voltage transformer',
      b: 'Steps wall power up to thousands of volts.',
      w: 'A loud buzz or a burnt smell when you start it.',
    },
    capacitor: {
      c: 'High voltage · technician only',
      n: 'High-voltage capacitor',
      b: 'Stores the charge that feeds the magnetron.',
      w: 'Holds a lethal charge even unplugged. Never open the cabinet. On inverter models the capacitor and diode are one board, $440 to $680.',
    },
    diode: {
      c: 'High voltage · technician',
      n: 'High-voltage diode',
      b: 'Turns the AC into the DC the magnetron needs.',
      w: 'The most common cause of no heat, and the cheapest: $200 to $320.',
    },
    fan: {
      c: 'Cooling · technician',
      n: 'Cooling fan',
      b: 'Blows air over the magnetron and transformer.',
      w: 'A dead fan cooks the cabinet and blows the thermal fuse. $200 to $340.',
    },
    switches: {
      c: 'Safety · technician',
      n: 'Door switches',
      b: 'Three switches that must agree the door is shut.',
      w: 'One worn switch: no heat, or a dead microwave and a blown fuse. $200 to $340 per switch.',
    },
    fuse: {
      c: 'Power · technician',
      n: 'Line fuse',
      b: 'Cuts power when something inside shorts.',
      w: 'Dead display: often the fuse, a common $169 fix with the diagnostic. We find why it blew before we leave.',
    },
    cutoff: {
      c: 'Safety · technician',
      n: 'Thermal cutoff',
      b: 'Shuts the microwave off if the cavity or magnetron overheats.',
      w: 'Opens when the fan or the vent stops doing its job.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Control board',
      b: 'Runs the timer, the relays and the turntable.',
      w: 'Relay that won\'t click or a plate that won\'t turn with a good motor: the board, $440 to $680.',
    },
    latch: {
      c: 'Safety · technician',
      n: 'Latch actuator',
      b: 'The hooks press this to work the switches in order.',
      w: 'Out of line, the switches see a door that isn\'t shut.',
    },
    floor: {
      c: 'Cavity',
      n: 'Cavity floor',
      b: 'Underneath it sit the turntable motor and the light.',
      w: 'Spills that run under the plate end up near the motor.',
    },
    intake: {
      c: 'Vent · technician',
      n: 'Vent fan intake',
      b: 'Pulls fumes from the cooktop up through the filters.',
      w: 'A grinding vent fan: the motor or a blade rubbing.',
    },
    tmotor: {
      c: 'Turntable · technician',
      n: 'Turntable motor',
      b: 'A small slow motor under the floor.',
      w: 'Plate won\'t turn with a good coupler: $200 to $340.',
    },
    coupler: {
      c: 'Turntable · you can check',
      n: 'Drive coupler',
      b: 'The plastic piece the glass plate sits on.',
      w: 'The cheapest fix: a $20 to $60 part, about $129 with the visit.',
    },
    lamp: {
      c: 'Vent · you can check',
      n: 'Cooktop light',
      b: 'Lights the range below.',
      w: 'Change the bulb first.',
    },
    filters2: {
      c: 'Vent · you can check',
      n: 'Grease filters',
      b: 'Slide out from underneath.',
      w: 'Clogged filters starve the vent and the cooling.',
    },
  },
  brew: [
    {
      t: `Close the door: the ${t('hooks', 'hooks')} press the ${t('switches', 'door switches')}.`,
      cool: ['hooks', 'slots', 'switches', 'latch'], view: 'inside',
      s: 'All three must agree.',
    },
    {
      t: `Press start: the ${t('board', 'board')} turns on the ${t('fan', 'fan')} and the light.`,
      cool: ['board', 'fan', 'panel'], flows: ['fAir'], view: 'inside',
      s: 'The fan runs first.',
    },
    {
      t: `The ${t('transformer', 'transformer')}, ${t('capacitor', 'capacitor')} and ${t('diode', 'diode')} feed the ${t('magnetron', 'magnetron')}.`,
      sc: 'A burnt magnetron: runs, no heat.',
      cool: ['transformer', 'capacitor', 'diode', 'magnetron'], flows: ['fHv'], view: 'inside',
      s: 'Thousands of volts: technician only.',
    },
    {
      t: `Microwaves enter through the ${t('waveguide', 'waveguide cover')} and the ${t('turntable', 'turntable')} turns the food.`,
      sc: 'A burnt cover: sparks.',
      cool: ['waveguide', 'cavity', 'turntable'], flows: ['fWave'], view: 'front',
      s: 'Keep the cover clean.',
    },
    {
      t: `Under it, the ${t('tmotor', 'motor')} turns the ${t('coupler', 'coupler')}; the vent pulls fumes through the ${t('filters2', 'filters')}.`,
      sc: 'Greasy filters starve the vent.',
      cool: ['tmotor', 'coupler', 'filters2', 'intake'], flows: ['fFume'], view: 'under',
      s: 'Clean the filters monthly.',
    },
  ],
  steam: [
    {
      t: `Runs, no heat: the ${t('diode', 'diode')} first.`,
      glow: ['diode'], view: 'inside',
      s: 'Most common and cheapest: $200 to $320.',
    },
    {
      t: `Then the ${t('magnetron', 'magnetron')}.`,
      glow: ['magnetron'], view: 'inside',
      s: '$260 to $440 mid-tier.',
    },
    {
      t: `A worn ${t('switches', 'door switch')} can cut the high voltage too.`,
      glow: ['switches', 'latch'], view: 'inside',
      s: '$200 to $340 per switch.',
    },
    {
      t: `The ${t('capacitor', 'capacitor')} is tested last, after it is discharged.`,
      glow: ['capacitor', 'transformer'], view: 'inside',
      s: 'Never by the owner.',
    },
  ],
  done: {
    brew: 'Switches, fan, high voltage, magnetron, cavity. Tap any part, or see the order we check one that runs but doesn\'t heat.',
    brewsc: 'That is a microwave after years over a busy cooktop with nobody cleaning the filters or the cover. Turn the mode off to compare.',
    steam: 'Diode, magnetron, door switch, capacitor: all inside the cabinet, all technician work. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your microwave is doing. Red is what we check first, blue is next.',
    items: {
      heat: {
        t: 'Runs, no heat',
        s: ['diode', 'magnetron', 'switches'],
        u: 'Diode, magnetron, door switch.',
        c: 'Stop using it; it is not something to open.',
      },
      dead: {
        t: 'Dead, no display',
        s: ['fuse', 'switches', 'board'],
        u: 'Line fuse, door switches, board.',
        c: 'Check the breaker, the GFCI and the outlet.',
      },
      spark: {
        t: 'Sparks inside',
        s: ['waveguide', 'cavity'],
        u: 'The waveguide cover or the paint.',
        c: 'Stop and unplug. No metal inside.',
      },
      plate: {
        t: 'Plate won\'t turn',
        s: ['coupler', 'turntable', 'tmotor'],
        u: 'Coupler, roller ring, then the motor.',
        c: 'Reseat the plate and the ring.',
      },
      stops: {
        t: 'Stops mid-cook',
        s: ['cutoff', 'fan', 'filters'],
        u: 'Overheating: fan, vent, thermal cutoff.',
        c: 'Clean the grease filters.',
      },
      door: {
        t: 'Door won\'t latch',
        s: ['hooks', 'latch', 'switches'],
        u: 'Hooks or the latch actuator.',
        c: 'Don\'t run it with a bad door.',
      },
      noise: {
        t: 'Loud buzz or hum',
        s: ['transformer', 'magnetron', 'intake'],
        u: 'High-voltage side or the vent fan.',
        c: 'Stop if it smells burnt.',
      },
      keys: {
        t: 'Keys don\'t respond',
        s: ['keypad', 'panel'],
        u: 'Keypad membrane or the board.',
        c: 'Unplug for a minute to reset.',
      },
    },
  },
};
