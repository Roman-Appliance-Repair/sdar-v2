// Maytag French-door refrigerator (MFI / MFF families, Whirlpool Corporation platform). Three generated
// pictures with no brand marks: the front with both doors open and the in-door ice maker (served x 100–930,
// y 60–960), the freezer with the drawer out and the back panel off (x 60–960, y 85–965; a wall marking
// blurred) and the machine compartment (x 180–1020, y 230–700). Facts and prices from
// brands/maytag-refrigerator-repair (10-year limited compressor parts warranty, PowerCold, EveryDrop).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const maytagRefrigerator: CutawayData = {
  slug: 'maytag-refrigerator',
  scope: 'mtr',
  imgPrefix: 'maytag-refrigerator',
  figLabel: 'FIG. 01 · Maytag French-door refrigerator: the front with the in-door ice maker, the freezer with the back panel off, and the machine compartment',
  views: [
    {
      key: 'front', label: 'Front · doors open',
      alt: 'A stainless French-door refrigerator with both upper doors open: an ice-maker compartment with its cover open on the inside of the left door and an ice bin below it, a white water filter housing in the top right corner of the ceiling, an air vent on the back wall, glass shelves, crisper drawers, the gasket on the right door, and the freezer drawer closed below.',
      baseImage: '/images/guides/maytag-refrigerator/cutaway-front',
      baseSize: [1245, 1350],
      viewBox: [100, 60, 830, 900],
      hidden: [
        { id: 'pColdF', d: 'M520,240 C520,300 515,360 510,440' },
      ],
      flows: [
        { id: 'fColdF', cls: 'cold', href: 'pColdF' },
      ],
      shapes: [
        '<polygon data-part="cabinet" points="105,90 920,90 920,945 105,945"/>',
        '<polygon data-part="freezerdrawer" points="290,635 735,635 735,940 290,940"/>',
        '<polygon data-part="door" points="105,330 185,330 185,655 105,655"/>',
        '<path data-part="gasket" fill-rule="evenodd" d="M712,112 L890,112 L890,652 L712,652 Z M730,130 L872,130 L872,634 L730,634 Z"/>',
        '<polygon data-part="shelves" points="335,262 695,262 695,420 335,420"/>',
        '<polygon data-part="crispers" points="330,452 695,452 695,605 330,605"/>',
        '<polygon data-part="icemaker" points="190,62 330,62 330,330 190,330"/>',
        '<polygon data-part="icebin" points="195,440 330,440 330,552 195,552"/>',
        '<polygon data-part="damper" points="450,186 592,186 592,242 450,242"/>',
        '<polygon data-part="filter" points="636,162 692,162 692,262 636,262"/>',
      ].join('\n'),
      anchor: {
        cabinet: [820, 900], freezerdrawer: [510, 800], door: [145, 490], gasket: [880, 380], shelves: [420, 320], crispers: [600, 530], icemaker: [270, 210], icebin: [262, 500], damper: [520, 214], filter: [664, 212],
      },
    },
    {
      key: 'freezer', label: 'Freezer · back panel off',
      alt: 'The freezer of a French-door refrigerator with the drawer out and the back panel removed: an evaporator fan with a white blade at the top, a wide finned evaporator coil, a small round defrost thermostat clipped to a coil tube at the upper left, a black defrost heater along the bottom of the coil and a white drain trough below.',
      baseImage: '/images/guides/maytag-refrigerator/cutaway-freezer',
      baseSize: [1350, 1320],
      viewBox: [60, 85, 900, 880],
      hidden: [
        { id: 'pColdZ', d: 'M500,560 C500,450 500,330 505,170' },
        { id: 'pDrain', d: 'M520,700 C515,740 510,770 505,790' },
      ],
      flows: [
        { id: 'fColdZ', cls: 'cold', href: 'pColdZ' },
        { id: 'fDrain', cls: 'vent', href: 'pDrain' },
      ],
      shapes: [
        '<polygon data-part="freezer" points="105,95 920,95 920,890 105,890"/>',
        '<polygon data-part="trough" points="165,700 865,700 865,842 165,842"/>',
        '<polygon data-part="evaporator" points="240,310 800,310 800,628 240,628"/>',
        '<polygon data-part="defrost" points="240,638 812,638 812,698 240,698"/>',
        '<polygon data-part="evapfan" points="405,155 600,155 600,300 405,300"/>',
        '<polygon data-part="defrostthermo" points="312,322 362,322 362,382 312,382"/>',
      ].join('\n'),
      anchor: {
        freezer: [870, 250], trough: [700, 780], evaporator: [600, 470], defrost: [700, 668], evapfan: [520, 228], defrostthermo: [337, 352],
      },
    },
    {
      key: 'machine', label: 'Back · machine compartment',
      alt: 'The machine compartment at the bottom back of a refrigerator with the cover off: a black compressor with a start relay box on its front, a black condenser coil with a condenser fan and clear blade in front of it, a white drain pan below, and a dual water inlet valve with two white water lines on the right.',
      baseImage: '/images/guides/maytag-refrigerator/cutaway-machine',
      baseSize: [1260, 705],
      viewBox: [180, 230, 840, 470],
      hidden: [
        { id: 'pHeat', d: 'M860,470 C780,470 700,470 560,470 C500,470 470,470 430,470' },
        { id: 'pWater', d: 'M960,640 C950,560 940,470 915,380' },
      ],
      flows: [
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
        { id: 'fWater', cls: 'cold', href: 'pWater' },
      ],
      shapes: [
        '<polygon data-part="condenser" points="540,328 862,328 862,600 540,600"/>',
        '<polygon data-part="compressor" points="288,385 508,385 508,672 288,672"/>',
        '<polygon data-part="drainpan" points="525,592 915,592 915,670 525,670"/>',
        '<polygon data-part="condfan" points="580,345 760,345 760,560 580,560"/>',
        '<polygon data-part="relay" points="335,478 448,478 448,572 335,572"/>',
        '<polygon data-part="waterline" points="900,412 978,412 978,640 900,640"/>',
        '<polygon data-part="valve" points="868,312 962,312 962,412 868,412"/>',
      ].join('\n'),
      anchor: {
        condenser: [820, 400], compressor: [400, 430], drainpan: [720, 640], condfan: [670, 455], relay: [390, 525], waterline: [940, 560], valve: [915, 362],
      },
    },
  ],
  controls: { start: 'Run it', steam: 'Not cooling', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Cold air and water' },
    { cls: 'h', text: 'Heat' },
    { cls: 'v', text: 'Defrost water' },
  ],
  idle: 'Tap any part on any of the three pictures, or run it and follow the cold from the coil in the freezer to the fresh-food side and the water to the ice maker.',
  lead: 'Two walk-throughs: how a Maytag French door cools and makes ice, and the order our techs check one that stopped cooling.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years without care.',
  },
  scale: {
    part: 'condenser',
    on: 'Years-later mode: tap the door gasket, the condenser, the ice maker or the water filter to see good next to years without care.',
    off: 'Back to a well-kept refrigerator.',
  },
  negParts: ['gasket', 'condenser', 'icemaker', 'filter'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    gasket: 'Torn at the corner and mildewed. Warm air gets in, the compressor never rests.',
    condenser: 'Blanketed in dust and pet hair. The heat can\'t get out and cooling fades.',
    icemaker: 'Frosted over with the fill tube frozen. No water reaches the tray, no ice.',
    filter: 'Months past due and scaled up. The dispenser slows to a trickle.',
  },
  parts: {
    cabinet: {
      c: 'Cabinet',
      n: 'Cabinet',
      b: 'Fresh food on top, freezer drawer below.',
      w: 'Model sticker inside the fresh-food section: read it before you call.',
    },
    freezerdrawer: {
      c: 'Freezer · you can check',
      n: 'Freezer drawer',
      b: 'Holds the freezer; the coil is behind its back panel.',
      w: 'A drawer left ajar frosts the coil within a day.',
    },
    door: {
      c: 'Doors · you can check',
      n: 'Left door',
      b: 'Carries the ice maker and the dispenser.',
      w: 'Sagging door: the seal stops closing on the cabinet.',
    },
    gasket: {
      c: 'Doors · you can check',
      n: 'Door gasket',
      b: 'Seals the door to the cabinet.',
      w: 'Torn or flat: French-door gasket $220 to $380.',
    },
    shelves: {
      c: 'Fresh food',
      n: 'Shelves',
      b: 'Keep them off the back vent.',
      w: 'A crowded back wall starves the fresh-food side of air.',
    },
    crispers: {
      c: 'Fresh food',
      n: 'Crisper drawers',
      b: 'Humidity drawers at the bottom.',
      w: 'Ice on the produce: the damper is stuck open.',
    },
    icemaker: {
      c: 'Ice · technician',
      n: 'Ice maker',
      b: 'Fills, freezes and ejects ice in the left door.',
      w: 'No ice: check the filter and the valve first. Module $280 to $440.',
    },
    icebin: {
      c: 'Ice · you can check',
      n: 'Ice bin',
      b: 'Catches the ice and feeds the dispenser.',
      w: 'Clumped ice: the door isn\'t sealing or the bin was left out.',
    },
    damper: {
      c: 'Airflow · technician',
      n: 'Air vent and damper',
      b: 'Lets freezer air into the fresh-food side.',
      w: 'Stuck closed: fridge warm, freezer fine. Damper $240 to $380.',
    },
    filter: {
      c: 'Water · you can check',
      n: 'Water filter',
      b: 'EveryDrop cartridge in the ceiling corner.',
      w: 'Change it every six months. Filter and housing service $160 to $260.',
    },
    freezer: {
      c: 'Freezer',
      n: 'Freezer compartment',
      b: 'One coil cools both sections from here.',
      w: 'Frost on the back panel: a defrost fault.',
    },
    trough: {
      c: 'Defrost · technician',
      n: 'Drain trough',
      b: 'Carries defrost water to the pan.',
      w: 'Frozen drain: ice under the drawer, water on the floor.',
    },
    evaporator: {
      c: 'Cooling · technician',
      n: 'Evaporator coil',
      b: 'Gets cold; the fan blows air across it.',
      w: 'Solid with ice: the defrost system failed.',
    },
    defrost: {
      c: 'Defrost · technician',
      n: 'Defrost heater',
      b: 'Melts the frost off the coil a few times a day.',
      w: 'Heater and thermostat together $320 to $480.',
    },
    evapfan: {
      c: 'Cooling · technician',
      n: 'Evaporator fan',
      b: 'Pushes cold air to the freezer and up to the fridge.',
      w: 'Quiet fan, warm fridge: fan motor $280 to $440.',
    },
    defrostthermo: {
      c: 'Defrost · technician',
      n: 'Defrost thermostat',
      b: 'Lets the heater run only while the coil is cold.',
      w: 'Replaced with the heater, $320 to $480.',
    },
    condenser: {
      c: 'Cooling · you can check',
      n: 'Condenser coil',
      b: 'Sheds the heat taken out of the cabinet.',
      w: 'Dusty: coil clean with diagnostic $160 to $260.',
    },
    compressor: {
      c: 'Cooling · technician',
      n: 'Compressor',
      b: 'Pumps the refrigerant.',
      w: 'Parts covered 10 years; you pay labor, $400 to $650. Past warranty $900 to $1,500.',
    },
    drainpan: {
      c: 'Defrost',
      n: 'Drain pan',
      b: 'Defrost water evaporates here.',
      w: 'Smell from the back: clean the pan.',
    },
    condfan: {
      c: 'Cooling · technician',
      n: 'Condenser fan',
      b: 'Pulls air through the coil.',
      w: 'Stopped fan: warm and noisy. Motor $260 to $420.',
    },
    relay: {
      c: 'Cooling · technician',
      n: 'Start relay',
      b: 'Kicks the compressor on.',
      w: 'Clicks, won\'t start: relay and capacitor $180 to $280, years 8 to 12.',
    },
    waterline: {
      c: 'Water · technician',
      n: 'Water lines',
      b: 'Carry water to the filter, dispenser and ice maker.',
      w: 'A cracked line leaks under the fridge.',
    },
    valve: {
      c: 'Water · technician',
      n: 'Water inlet valve',
      b: 'Opens for the dispenser and the ice maker.',
      w: 'Dripping or no water at all: $240 to $380.',
    },
  },
  brew: [
    {
      t: `The ${t('compressor', 'compressor')} runs; the ${t('condfan', 'fan')} pulls heat out of the ${t('condenser', 'condenser')}.`,
      sc: 'A dusty coil runs hot.',
      cool: ['compressor', 'relay', 'condenser', 'condfan'], flows: ['fHeat'], view: 'machine',
      s: 'The relay starts it.',
    },
    {
      t: `The ${t('evaporator', 'coil')} gets cold and the ${t('evapfan', 'fan')} pushes the air out.`,
      cool: ['evaporator', 'evapfan', 'freezer'], flows: ['fColdZ'], view: 'freezer',
      s: 'One coil cools both sections.',
    },
    {
      t: `The ${t('damper', 'damper')} lets cold air into the fresh-food side.`,
      cool: ['damper', 'shelves', 'crispers'], flows: ['fColdF'], view: 'front',
      s: 'Keep the vent clear.',
    },
    {
      t: `The ${t('valve', 'valve')} sends water through the ${t('filter', 'filter')} to the ${t('icemaker', 'ice maker')}.`,
      sc: 'A scaled filter starves it.',
      cool: ['valve', 'waterline', 'filter', 'icemaker', 'icebin'], flows: ['fWater'], view: 'machine',
      s: 'The ice drops into the bin.',
    },
    {
      t: `The ${t('defrost', 'heater')} melts the frost; water runs down the ${t('trough', 'trough')}.`,
      cool: ['defrost', 'defrostthermo', 'trough'], flows: ['fDrain'], view: 'freezer',
      s: 'It evaporates in the drain pan.',
    },
  ],
  steam: [
    {
      t: `First the ${t('condenser', 'condenser')} and its ${t('condfan', 'fan')}.`,
      glow: ['condenser', 'condfan'], view: 'machine',
      s: 'Coil clean $160 to $260; fan motor $260 to $420.',
    },
    {
      t: `Then the ${t('evapfan', 'evaporator fan')}.`,
      glow: ['evapfan'], view: 'freezer',
      s: 'Freezer cold, fridge warm: $280 to $440.',
    },
    {
      t: `Ice on the ${t('evaporator', 'coil')}: the ${t('defrost', 'defrost heater')}.`,
      glow: ['evaporator', 'defrost', 'defrostthermo'], view: 'freezer',
      s: '$320 to $480.',
    },
    {
      t: `Coil clear: the ${t('damper', 'damper')}.`,
      glow: ['damper'], view: 'front',
      s: '$240 to $380.',
    },
    {
      t: `Last the ${t('relay', 'start relay')} and the ${t('compressor', 'compressor')}.`,
      glow: ['relay', 'compressor'], view: 'machine',
      s: 'Check the 10-year parts warranty first.',
    },
  ],
  done: {
    brew: 'Heat out, cold in, water to the ice maker, frost off the coil. Tap any part, or see the order we check a Maytag that stopped cooling.',
    brewsc: 'That is a Maytag after years without a coil clean or a new filter. Turn the mode off to compare.',
    steam: 'Condenser, fans, defrost, damper, then the compressor: cheapest and most likely first. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Maytag is doing. Red is what we check first, blue is next.',
    items: {
      warm: {
        t: 'Fridge warm, freezer cold',
        s: ['evapfan', 'damper', 'evaporator'],
        u: 'Fan, damper, frosted coil.',
        c: 'Clear the back vent.',
      },
      both: {
        t: 'Both sections warm',
        s: ['condenser', 'condfan', 'relay', 'compressor'],
        u: 'Condenser, fan, relay, compressor.',
        c: 'Clean the coil; listen for clicking.',
      },
      noice: {
        t: 'No ice',
        s: ['icemaker', 'filter', 'valve'],
        u: 'Ice maker, filter, inlet valve.',
        c: 'Change a filter older than six months.',
      },
      slow: {
        t: 'Water dispenser slow',
        s: ['filter', 'valve'],
        u: 'Filter or the valve.',
        c: 'Replace the filter first.',
      },
      frost: {
        t: 'Frost or ice in the freezer',
        s: ['defrost', 'defrostthermo', 'gasket'],
        u: 'Defrost heater or the seal.',
        c: 'Check the drawer closes fully.',
      },
      leak: {
        t: 'Water on the floor',
        s: ['trough', 'valve', 'waterline'],
        u: 'Frozen drain, valve or a line.',
        c: 'Shut the water supply if it\'s dripping.',
      },
      click: {
        t: 'Clicks, won\'t run',
        s: ['relay', 'compressor'],
        u: 'Start relay, then the compressor.',
        c: 'Note how often it clicks.',
      },
      noise: {
        t: 'Loud buzz or rattle',
        s: ['condfan', 'evapfan'],
        u: 'One of the two fans.',
        c: 'Note whether it\'s from the back or the freezer.',
      },
    },
  },
};
