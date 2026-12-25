// Electrolux counter-depth French door refrigerator with Perfect Temp full-width drawer. Two generated
// pictures: the fridge with both doors open and the drawer half out (served x 90–945, y 45–1000) and the
// lower back with the access panel off (1200 grid, served x 205–1010, y 150–800). Prices from
// /brands/electrolux-refrigerator-repair/; $89 diagnostic.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const electroluxRefrigerator: CutawayData = {
  slug: 'electrolux-refrigerator',
  scope: 'efr',
  imgPrefix: 'electrolux-refrigerator',
  figLabel: 'FIG. 01 · Electrolux French door refrigerator: doors open, and the lower back with the panel off',
  views: [
    {
      key: 'front', label: 'Doors open',
      alt: 'A stainless counter-depth French door refrigerator with both doors open: LED light at the top, glass shelves, a vented evaporator fan cover on the back wall, two crisper drawers, the ice maker compartment inside the left door, door bins and grey gaskets, a full-width middle drawer half pulled out with a small control on its front, and the bottom freezer drawer.',
      baseImage: '/images/guides/electrolux-refrigerator/cutaway-front',
      baseSize: [1283, 1433],
      viewBox: [90, 45, 855, 955],
      hidden: [
        { id: 'pCold', d: 'M512,300 C512,380 512,480 512,640' },
      ],
      flows: [
        { id: 'fCold', cls: 'cold', href: 'pCold' },
      ],
      shapes: [
        '<polygon data-part="freezer" points="285,732 745,732 745,998 285,998"/>',
        '<polygon data-part="ldoor" points="100,52 330,52 330,600 100,600"/>',
        '<polygon data-part="rdoor" points="718,52 932,52 932,600 718,600"/>',
        '<polygon data-part="shelves" points="332,245 700,245 700,392 332,392"/>',
        '<polygon data-part="crisper" points="322,440 705,440 705,542 322,542"/>',
        '<polygon data-part="evap" points="415,158 610,158 610,442 415,442"/>',
        '<polygon data-part="icemaker" points="205,148 330,148 330,247 205,247"/>',
        '<polygon data-part="gasket" points="140,92 166,92 166,582 140,582"/>',
        '<polygon data-part="gasket" points="878,92 906,92 906,582 878,582"/>',
        '<polygon data-part="drawer" points="265,598 762,598 762,730 265,730"/>',
      ].join('\n'),
      anchor: {
        freezer: [515, 865], ldoor: [180, 400], rdoor: [790, 420], shelves: [380, 320], crisper: [420, 490], evap: [512, 300],
        icemaker: [268, 198], gasket: [153, 340], drawer: [512, 664],
      },
    },
    {
      key: 'back', label: 'Back panel off',
      alt: 'The lower back of a stainless French door refrigerator with the access panel off: the control board in a plastic housing at the top, a white drain pan over a black compressor with its start relay and capacitor, a black condenser fan, the folded condenser coil below it, and the water inlet valve with two solenoids and water lines in the corner.',
      baseImage: '/images/guides/electrolux-refrigerator/cutaway-back',
      baseSize: [1208, 975],
      viewBox: [205, 150, 805, 650],
      hidden: [
        { id: 'pAir', d: 'M760,470 C700,520 650,580 600,640' },
        { id: 'pWater', d: 'M880,700 C900,600 910,450 900,330' },
      ],
      flows: [
        { id: 'fAir', cls: 'vent', href: 'pAir' },
        { id: 'fWater', cls: 'cold', href: 'pWater' },
      ],
      shapes: [
        '<polygon data-part="board" points="588,218 900,218 900,346 588,346"/>',
        '<polygon data-part="pan" points="310,335 612,335 612,438 310,438"/>',
        '<polygon data-part="compressor" points="328,438 532,438 532,616 328,616"/>',
        '<polygon data-part="relay" points="532,448 594,448 594,576 532,576"/>',
        '<polygon data-part="condfan" points="598,378 815,378 815,560 598,560"/>',
        '<polygon data-part="coil" points="520,556 760,556 760,702 520,702"/>',
        '<polygon data-part="valve" points="760,640 902,640 902,752 760,752"/>',
      ].join('\n'),
      anchor: {
        board: [744, 282], pan: [461, 386], compressor: [430, 527], relay: [563, 512], condfan: [706, 469], coil: [640, 629], valve: [831, 696],
      },
    },
  ],
  controls: { start: 'Run a cooling cycle', steam: 'Not cooling', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Cold air and water' },
    { cls: 'v', text: 'Condenser air' },
  ],
  idle: 'Tap any part on either picture, or run a cooling cycle and follow the heat from the cabinet to the condenser.',
  lead: 'Two walk-throughs: how an Electrolux French door fridge cools, and the order our techs check one that runs warm.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see two parts after years of use.',
  },
  scale: {
    part: 'coil',
    on: 'Years-later mode: tap the condenser coil or a door gasket to see good next to years of use.',
    off: 'Back to a well-kept fridge.',
  },
  negParts: ['coil', 'gasket'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    coil: 'A condenser coil matted with dust and pet hair. The compressor runs hot and long.',
    gasket: 'A torn, mildewed gasket. Warm air leaks in, frost builds.',
  },
  parts: {
    ldoor: {
      c: 'Door · you can check',
      n: 'Left door',
      b: 'Carries the ice maker and dispenser.',
      w: 'Ice or water problems start here.',
    },
    rdoor: {
      c: 'Door · you can check',
      n: 'Right door',
      b: 'Door bins; closes against the center flap.',
      w: 'Check it closes fully.',
    },
    shelves: {
      c: 'Cabinet · you can check',
      n: 'Shelves',
      b: 'Glass shelves on the back rails.',
      w: 'Keep the air vents clear.',
    },
    crisper: {
      c: 'Cabinet · you can check',
      n: 'Crispers',
      b: 'Humidity-controlled drawers.',
      w: 'Water under them: a blocked defrost drain.',
    },
    evap: {
      c: 'Cooling · technician',
      n: 'Evaporator fan cover',
      b: 'Behind it: evaporator, fan and defrost heater.',
      w: 'Fan $240 to $400; defrost $280 to $480.',
    },
    icemaker: {
      c: 'Ice · technician',
      n: 'Ice maker',
      b: 'Makes ice in the left door.',
      w: 'Slow ice: valve and descale $280 to $440.',
    },
    gasket: {
      c: 'Door · you can check',
      n: 'Door gaskets',
      b: 'Seal the doors magnetically.',
      w: 'Torn or flat: $220 to $400.',
    },
    drawer: {
      c: 'Perfect Temp · technician',
      n: 'Perfect Temp drawer',
      b: 'Full-width drawer with its own sensor and airflow.',
      w: 'Freezes meat or wilts produce: $180 to $320.',
    },
    freezer: {
      c: 'Cabinet · you can check',
      n: 'Freezer drawer',
      b: 'The bottom freezer.',
      w: 'Frost on the back: defrost or gasket.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Control board',
      b: 'Runs the compressor, fans, defrost and dispenser.',
      w: 'Checked last. $440 to $720.',
    },
    pan: {
      c: 'Water · you can check',
      n: 'Drain pan',
      b: 'Catches defrost water; the compressor heat dries it.',
      w: 'Overflowing: drain or defrost fault.',
    },
    compressor: {
      c: 'Sealed system · technician',
      n: 'Compressor',
      b: 'Pumps refrigerant through the system.',
      w: 'Post-warranty: $900 to $1,600.',
    },
    relay: {
      c: 'Sealed system · technician',
      n: 'Start relay and capacitor',
      b: 'Help the compressor start.',
      w: 'Clicks, won\'t start: $180 to $280.',
    },
    condfan: {
      c: 'Cooling · technician',
      n: 'Condenser fan',
      b: 'Pulls air over the condenser coil.',
      w: 'Stopped: runs warm. $260 to $440.',
    },
    coil: {
      c: 'Cooling · you can check',
      n: 'Condenser coil',
      b: 'Sheds the heat taken out of the cabinet.',
      w: 'Dust it once or twice a year.',
    },
    valve: {
      c: 'Water · technician',
      n: 'Water inlet valve',
      b: 'Feeds the ice maker and dispenser.',
      w: 'No water or slow ice: $240 to $360.',
    },
  },
  brew: [
    {
      t: `The ${t('board', 'board')} starts the ${t('compressor', 'compressor')} through the ${t('relay', 'start relay')}.`,
      glow: ['board', 'compressor'], cool: ['relay'], view: 'back',
      s: 'Refrigerant starts moving.',
    },
    {
      t: `Behind the ${t('evap', 'back cover')} the evaporator gets cold and a fan blows the air into the cabinet.`,
      glow: ['evap'], flows: ['fCold'], view: 'front',
      s: 'Down past the shelves to the drawers.',
    },
    {
      t: `The ${t('drawer', 'Perfect Temp drawer')} gets its own measured share of that air.`,
      sc: 'A worn sensor: frozen meat or wilted produce.',
      cool: ['drawer'], view: 'front',
      s: 'Set from the control on its front.',
    },
    {
      t: `The ${t('condfan', 'condenser fan')} pulls air over the ${t('coil', 'coil')} to shed the heat.`,
      sc: 'A dusty coil: long, hot runs.',
      glow: ['condfan'], cool: ['coil'], flows: ['fAir'], view: 'back',
      s: 'The heat also dries the drain pan.',
    },
    {
      t: `The ${t('valve', 'inlet valve')} feeds the ${t('icemaker', 'ice maker')}.`,
      cool: ['valve', 'icemaker'], flows: ['fWater'], view: 'back',
      s: 'Hard water scales the valve over time.',
    },
  ],
  steam: [
    {
      t: `Doors and ${t('gasket', 'gaskets')} first.`,
      glow: ['gasket'], view: 'front',
      s: 'A door left ajar is the cheapest fix.',
    },
    {
      t: `Then the ${t('coil', 'condenser coil')} and ${t('condfan', 'fan')}.`,
      glow: ['coil', 'condfan'], view: 'back',
      s: 'Dust and a stopped fan cause most warm calls.',
    },
    {
      t: `Frost on the back wall: the ${t('evap', 'evaporator fan and defrost')}.`,
      glow: ['evap'], view: 'front',
      s: 'Panel off to see it.',
    },
    {
      t: `Then the ${t('relay', 'start parts')}, the ${t('compressor', 'compressor')} and the ${t('board', 'board')}.`,
      glow: ['relay', 'compressor', 'board'], view: 'back',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Compressor, evaporator, drawer, condenser, ice maker. Tap any part, or see how we check a fridge that runs warm.',
    brewsc: 'That is a fridge after years of use. Turn the mode off to compare.',
    steam: 'Gaskets, condenser, defrost, then the sealed system. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Electrolux is doing. Red is what we check first, blue is next.',
    items: {
      warm: {
        t: 'Fridge runs warm',
        s: ['coil', 'condfan', 'evap'],
        u: 'A dusty coil, a stopped fan, or a defrost fault.',
        c: 'Check the doors seal and the vents are clear.',
      },
      drawer: {
        t: 'Drawer freezes or wilts',
        s: ['drawer'],
        u: 'The Perfect Temp sensor or airflow.',
        c: 'Check the drawer setting matches what\'s inside.',
      },
      ice: {
        t: 'Little or no ice',
        s: ['valve', 'icemaker'],
        u: 'A scaled valve or the ice maker.',
        c: 'Replace an old filter; check the water line.',
      },
      frost: {
        t: 'Frost or water inside',
        s: ['evap', 'gasket', 'pan'],
        u: 'A defrost fault, a blocked drain or a gasket.',
        c: 'Look for a torn gasket.',
      },
      click: {
        t: 'Clicks, won\'t cool',
        s: ['relay', 'compressor'],
        u: 'The start relay or capacitor, then the compressor.',
        c: 'Note how often it clicks.',
      },
      noise: {
        t: 'Loud fan noise',
        s: ['condfan', 'evap'],
        u: 'A failing condenser or evaporator fan.',
        c: 'Note whether it comes from the back or inside.',
      },
    },
  },
};
