// Fisher & Paykel DishDrawer (double drawer). Two generated pictures: the top drawer slid open
// (served x 40–1000, y 140–1010) and a drawer pulled fully out from the side, showing the motor and pump,
// the drain hose and the flat cable in its guide under the tub (served x 20–940, y 50–1000). Prices at
// the higher of brands/fisher-paykel-dishwasher-repair and brands/fisher-paykel (owner ruling 2026-12-23).
// No fault-code table: F&P codes vary by generation and we publish none we can't source. Logos left as
// generated (photo-pipeline §6).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const fisherPaykelDishwasher: CutawayData = {
  slug: 'fisher-paykel-dishwasher',
  scope: 'fpd',
  imgPrefix: 'fisher-paykel-dishwasher',
  figLabel: 'FIG. 01 · Fisher & Paykel DishDrawer with the top drawer open, and a drawer pulled all the way out from the side',
  views: [
    {
      key: 'drawer', label: 'Drawer open',
      alt: 'A stainless double drawer dishwasher under a white quartz counter with the top drawer slid out on its side rails: inside the shallow tub a wire dish rack with plates, a cutlery basket, a flat spray arm over a round mesh filter in the tub floor, and a gray rubber seal along the tub rim. The lower drawer is closed, with a row of control buttons on its top edge.',
      baseImage: '/images/guides/fisher-paykel-dishwasher/cutaway-drawer',
      baseSize: [1440, 1305],
      viewBox: [40, 140, 960, 870],
      hidden: [
        { id: 'pSpray', d: 'M490,480 C470,420 500,360 560,320' },
        { id: 'pDrain', d: 'M520,500 C560,560 620,600 700,640' },
      ],
      flows: [
        { id: 'fSpray', cls: 'cold', href: 'pSpray' },
        { id: 'fDrain', cls: 'hot', href: 'pDrain' },
      ],
      shapes: [
        '<polygon data-part="seal" points="128,290 300,182 450,140 470,172 320,230 152,330"/>',
        '<polygon data-part="seal" points="300,500 560,550 850,360 866,380 566,572 290,520"/>',
        '<polygon data-part="rack" points="440,196 760,190 770,320 650,330 640,450 470,400"/>',
        '<polygon data-part="cutlery" points="650,300 862,290 866,370 690,450 650,420"/>',
        '<polygon data-part="sprayarm" points="346,424 610,454 616,492 340,446"/>',
        '<polygon data-part="filter" points="414,470 500,436 610,452 630,492 560,540 460,530"/>',
        '<polygon data-part="rails" points="516,650 760,520 858,476 860,540 760,580 520,700"/>',
        '<polygon data-part="panel" points="664,654 850,700 850,776 640,720"/>',
        '<polygon data-part="tub" points="150,300 440,190 450,420 300,500"/>',
      ].join('\n'),
      anchor: {
        seal: [210, 260], rack: [560, 290], cutlery: [760, 360], sprayarm: [450, 446], filter: [520, 500],
        rails: [690, 560], panel: [745, 715], tub: [300, 360],
      },
    },
    {
      key: 'under', label: 'Drawer out · underside',
      alt: 'A dishwasher drawer pulled fully out of its cabinet, seen from the side: a stainless tub on full-extension rails, and under it a black motor and wash pump assembly beside a white heater housing, a gray ribbed drain hose looping back into the cabinet, a braided inlet hose, a black corrugated conduit and a flat gray ribbon cable running back in a loop.',
      baseImage: '/images/guides/fisher-paykel-dishwasher/cutaway-under',
      baseSize: [1380, 1425],
      viewBox: [20, 50, 920, 950],
      hidden: [
        { id: 'pOut', d: 'M520,560 C540,640 600,690 700,680 C780,670 800,600 820,560' },
        { id: 'pIn', d: 'M880,470 C850,520 820,560 790,600' },
      ],
      flows: [
        { id: 'fOut', cls: 'hot', href: 'pOut' },
        { id: 'fIn', cls: 'cold', href: 'pIn' },
      ],
      shapes: [
        '<polygon data-part="tub" points="140,104 810,104 770,550 180,560"/>',
        '<polygon data-part="motor" points="300,550 510,550 510,780 300,780"/>',
        '<polygon data-part="heater" points="200,560 296,560 296,790 200,790"/>',
        '<polygon data-part="drainhose" points="540,540 600,540 630,650 760,640 790,580 820,610 780,700 600,700 560,640"/>',
        '<polygon data-part="inlet" points="800,560 890,460 900,480 820,600 760,700 740,690"/>',
        '<polygon data-part="cable" points="540,690 870,700 870,770 540,770"/>',
        '<polygon data-part="rails" points="140,400 890,384 890,470 140,500"/>',
        '<polygon data-part="rails" points="190,800 860,744 860,830 190,890"/>',
      ].join('\n'),
      anchor: {
        tub: [470, 260], motor: [405, 665], heater: [248, 675], drainhose: [680, 660], inlet: [840, 540],
        cable: [705, 730], rails: [515, 440],
      },
    },
  ],
  controls: { start: 'Run a cycle', steam: 'Won\'t drain', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Clean water' },
    { cls: 'h', text: 'Drain water' },
  ],
  idle: 'Tap any part on either picture, or run a cycle and follow the water from the inlet hose to the drain.',
  lead: 'Two walk-throughs: how a drawer washes with its lid down, and the order our techs check one that won\'t drain.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see three parts after years without care.',
  },
  scale: {
    part: 'filter',
    on: 'Years-later mode: tap the filter, the seal or the spray arm to see good next to years without care.',
    off: 'Back to a well-kept drawer.',
  },
  negParts: ['filter', 'seal', 'sprayarm'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    filter: 'A filter packed with grease and seeds. Water sits in the bottom of the drawer after the cycle.',
    seal: 'A stretched, cracked tub seal with mold. Water weeps out the front when the lid comes down.',
    sprayarm: 'A spray arm crusted with scale. Dishes come out with food on them.',
  },
  parts: {
    tub: {
      c: 'Tub · technician',
      n: 'Drawer tub',
      b: 'The stainless tub slides out with the drawer. When it closes, a lid inside the cabinet comes down onto the seal.',
      w: 'If the lid doesn\'t come down, nothing washes. That is the latch and lid mechanism: $245 to $385 per drawer.',
    },
    seal: {
      c: 'Seal · you can check',
      n: 'Tub seal',
      b: 'The gray rubber seal around the tub rim. The lid presses down on it during a cycle.',
      w: 'Wipe it each week. Water out the front of the drawer usually means a worn seal: full seal service $320 to $460.',
    },
    rack: {
      c: 'Storage · you can check',
      n: 'Dish rack',
      b: 'One rack per drawer, sized for a shallow tub.',
      w: 'A tall pan in the middle blocks the spray arm under it.',
    },
    cutlery: {
      c: 'Storage · you can check',
      n: 'Cutlery basket',
      b: 'Holds the flatware along one side of the drawer.',
      w: 'A knife through the bottom can stop the spray arm.',
    },
    sprayarm: {
      c: 'Wash · you can check',
      n: 'Spray arm',
      b: 'Spins in the floor of the drawer and sprays water up through the rack.',
      w: 'Spin it by hand: it should turn freely. Clogged jets you can rinse; a cracked arm is $160 to $260.',
    },
    filter: {
      c: 'Drain · you can check',
      n: 'Filter',
      b: 'The round mesh filter in the tub floor under the spray arm. Everything drains through it.',
      w: 'The first thing to check when water sits in the drawer. Lift it out and rinse it weekly.',
    },
    rails: {
      c: 'Drawer · technician',
      n: 'Rails',
      b: 'Full-extension slides on both sides of each drawer.',
      w: 'A drawer that sticks, drags or won\'t close square: rail service $180 to $280.',
    },
    panel: {
      c: 'Controls · technician',
      n: 'Controls',
      b: 'Buttons on the top edge of each drawer. Each drawer runs on its own.',
      w: 'Dead buttons or a drawer that won\'t start: the control board, $440 to $620.',
    },
    motor: {
      c: 'Wash · technician',
      n: 'Motor and pump',
      b: 'Under each tub. It pushes water to the spray arm and pumps it out at the end.',
      w: 'Hums and won\'t wash, or won\'t drain with a clean filter: drain pump $280 to $420, wash motor $345 to $525.',
    },
    heater: {
      c: 'Heat · technician',
      n: 'Heater',
      b: 'Heats the water under the tub.',
      w: 'Cold water at the end and dishes that won\'t dry: $280 to $440.',
    },
    drainhose: {
      c: 'Drain · technician',
      n: 'Drain hose',
      b: 'A flexible hose that travels with the drawer and runs back to the sink drain.',
      w: 'It flexes every time the drawer opens. A kinked or split hose: $160 to $260.',
    },
    inlet: {
      c: 'Water · technician',
      n: 'Inlet hose',
      b: 'Brings clean water in. It travels with the drawer too.',
      w: 'A slow fill or no fill: check the shutoff under the sink first.',
    },
    cable: {
      c: 'Wiring · technician',
      n: 'Flat cable',
      b: 'A flat ribbon cable folded in a loop so it can follow the drawer in and out.',
      w: 'Years of opening wear it out. A drawer that cuts out when pushed in points here, or at the drawer-position sensor, $180 to $280.',
    },
  },
  brew: [
    {
      t: `Close the drawer and press start on the ${t('panel', 'controls')}. A lid inside the cabinet comes down onto the ${t('seal', 'tub seal')}.`,
      cool: ['panel', 'seal', 'tub'], view: 'drawer',
      s: 'Each drawer runs on its own.',
    },
    {
      t: `Water comes in through the ${t('inlet', 'inlet hose')}, which follows the drawer in and out.`,
      cool: ['inlet', 'tub'], flows: ['fIn'], view: 'under',
      s: 'It needs a little slack behind the cabinet.',
    },
    {
      t: `The ${t('heater', 'heater')} warms the water and the ${t('motor', 'motor')} pushes it up through the ${t('sprayarm', 'spray arm')}.`,
      sc: 'Scale in the spray arm: food stays on the dishes.',
      glow: ['heater', 'motor'], cool: ['sprayarm', 'rack'], flows: ['fSpray'], view: 'drawer',
      s: 'The flat cable carries power along the drawer.',
      ssc: 'Weak spray from clogged jets.',
    },
    {
      t: `Dirty water falls through the ${t('filter', 'filter')} and the pump sends it out the ${t('drainhose', 'drain hose')}.`,
      sc: 'A packed filter: water sits in the drawer.',
      cool: ['filter', 'drainhose'], flows: ['fDrain', 'fOut'], view: 'under',
      s: 'The hose bends each time the drawer opens.',
    },
    {
      t: `The lid lifts and the drawer slides out on its ${t('rails', 'rails')}.`,
      cool: ['rails', 'cable'], view: 'drawer',
      s: 'Clean the seal and the filter once a week.',
    },
  ],
  steam: [
    {
      t: `First the ${t('filter', 'filter')}. A clogged one is behind a lot of no-drain calls, and you can check it yourself.`,
      glow: ['filter', 'sprayarm'], view: 'drawer',
      s: 'Lift out, rinse under the tap, put back.',
    },
    {
      t: `Then the ${t('drainhose', 'drain hose')}. It travels with the drawer, so it can kink behind the cabinet.`,
      glow: ['drainhose'], view: 'under',
      s: 'And the sink drain it empties into.',
    },
    {
      t: `With a clean filter and a clear hose, the ${t('motor', 'drain pump')}. It sits under the tub of that drawer.`,
      glow: ['motor'], view: 'under',
      s: 'In a double drawer, each drawer has its own.',
    },
    {
      t: `Last, the ${t('panel', 'controls')} and the ${t('cable', 'flat cable')} if the drawer stops mid-cycle.`,
      glow: ['panel', 'cable'], view: 'drawer',
      s: 'A drawer that stops when pushed in points at the cable.',
    },
  ],
  done: {
    brew: 'Clean dishes, empty tub. Tap any part, or see how we check a drawer that won\'t drain.',
    brewsc: 'That is a drawer after years without care. Turn the mode off to compare.',
    steam: 'Filter, hose, pump, controls: that is the order. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your DishDrawer is doing. Red is what we check first, blue is next.',
    items: {
      drain: {
        t: 'Water left in the drawer',
        s: ['filter', 'drainhose', 'motor'],
        u: 'A packed filter, a kinked drain hose, or the drain pump.',
        c: 'Lift the filter and rinse it, then run a rinse.',
      },
      leak: {
        t: 'Water out the front',
        s: ['seal', 'tub'],
        u: 'A worn tub seal, or a lid that isn\'t coming all the way down.',
        c: 'Look at the seal for cracks and wipe it clean.',
      },
      dirty: {
        t: 'Dishes come out dirty',
        s: ['sprayarm', 'filter', 'motor'],
        u: 'A clogged spray arm, a dirty filter, or a weak wash pump.',
        c: 'Spin the spray arm by hand and rinse its jets.',
      },
      nostart: {
        t: 'Won\'t start',
        s: ['panel', 'cable', 'tub'],
        u: 'The controls, the flat cable, or a lid that won\'t close.',
        c: 'Check the breaker and that the drawer closes all the way.',
      },
      cold: {
        t: 'Cold, wet dishes',
        s: ['heater'],
        u: 'The heater.',
        c: 'Run the hot tap at the sink before starting.',
      },
      sticky: {
        t: 'Drawer sticks',
        s: ['rails', 'cable', 'drainhose'],
        u: 'Worn rails, or a hose or cable catching behind.',
        c: 'Pull it out slowly and listen for where it catches.',
      },
    },
  },
};
