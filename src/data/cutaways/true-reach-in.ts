// True two-door reach-in refrigerator (T-series class, top-mounted refrigeration). Two generated
// pictures: the cabinet with both doors open (served x 90–950, y 30–1010) and the top machine
// compartment with the grille off (1200 grid, served x 60–1180, y 80–760). Prices are labor ranges
// from our True / reach-in cooler / reach-in freezer pages, the higher range where two pages differ
// (owner ruling 2026-12-23); $120 commercial diagnostic. Logos left as generated (photo-pipeline §6).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const trueReachIn: CutawayData = {
  slug: 'true-reach-in',
  scope: 'tri',
  imgPrefix: 'true-reach-in',
  figLabel: 'FIG. 01 · True two-door reach-in: the cabinet with the doors open, and the machine compartment on top with the grille off',
  views: [
    {
      key: 'cabinet', label: 'Doors open',
      alt: 'A stainless two-door commercial reach-in refrigerator with both doors open: a louvered grille across the top, an evaporator housing with two fans inside at the top, a dial thermometer, wire shelves holding food containers, and white magnetic gaskets on the door edges.',
      baseImage: '/images/guides/true-reach-in/cutaway-cabinet',
      baseSize: [1290, 1470],
      viewBox: [90, 30, 860, 980],
      hidden: [
        { id: 'pAir', d: 'M460,320 C440,420 420,560 420,760' },
        { id: 'pRet', d: 'M650,760 C660,560 660,420 640,320' },
      ],
      flows: [
        { id: 'fAir', cls: 'cold', href: 'pAir' },
        { id: 'fRet', cls: 'cold', href: 'pRet' },
      ],
      shapes: [
        '<polygon data-part="grille" points="250,46 790,46 790,190 250,190"/>',
        '<polygon data-part="evap" points="364,222 684,222 684,264 364,264"/>',
        '<polygon data-part="evapfan" points="416,264 632,264 632,318 416,318"/>',
        '<polygon data-part="thermo" points="686,304 730,304 730,348 686,348"/>',
        '<polygon data-part="shelves" points="284,538 756,538 756,564 284,564"/>',
        '<polygon data-part="gasket" points="252,200 280,200 280,880 252,880"/>',
        '<polygon data-part="gasket" points="764,200 800,200 800,890 764,890"/>',
        '<polygon data-part="door" points="800,150 934,140 934,996 800,900"/>',
      ].join('\n'),
      anchor: {
        grille: [520, 118], evap: [524, 243], evapfan: [524, 291], thermo: [708, 326], shelves: [520, 551],
        gasket: [266, 540], door: [868, 560],
      },
    },
    {
      key: 'machine', label: 'Top compartment · grille off',
      alt: 'The top machine compartment of a stainless reach-in refrigerator with the grille removed: a finned condenser coil and a fan at the left, a small filter drier on the copper lines, a black compressor with a start relay on its side in the middle, a shallow condensate pan under the compressor, and a digital temperature controller at the upper right.',
      baseImage: '/images/guides/true-reach-in/cutaway-machine',
      baseSize: [1680, 1020],
      viewBox: [60, 80, 1120, 680],
      hidden: [
        { id: 'pHeat', d: 'M700,470 C560,500 420,480 300,440' },
      ],
      flows: [
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
      ],
      shapes: [
        '<polygon data-part="condenser" points="184,254 302,254 302,632 184,632"/>',
        '<polygon data-part="confan" points="302,294 418,294 418,562 302,562"/>',
        '<polygon data-part="drier" points="466,378 516,378 516,482 466,482"/>',
        '<polygon data-part="compressor" points="606,354 822,354 822,590 606,590"/>',
        '<polygon data-part="relay" points="538,468 612,468 612,566 538,566"/>',
        '<polygon data-part="pan" points="488,560 1062,560 1062,642 488,642"/>',
        '<polygon data-part="controller" points="850,164 1066,164 1066,282 850,282"/>',
      ].join('\n'),
      anchor: {
        condenser: [243, 443], confan: [360, 428], drier: [491, 430], compressor: [714, 472], relay: [575, 517],
        pan: [775, 601], controller: [958, 223],
      },
    },
  ],
  controls: { start: 'Run it', steam: 'Not cooling', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Cold air' },
    { cls: 'h', text: 'Heat out' },
  ],
  idle: 'Tap any part on either picture, or run it and follow the cold air down through the shelves and the heat out through the top.',
  lead: 'Two walk-throughs: how a reach-in keeps the box at temperature, and the order our techs check one that is running warm.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether your staff can check it or it needs a technician. Turn on the years-later mode to see three parts after years of kitchen grease and skipped cleaning.',
  },
  scale: {
    part: 'condenser',
    on: 'Years-later mode: tap the condenser coil, a door gasket or the evaporator to see good next to years of kitchen use.',
    off: 'Back to a well-kept reach-in.',
  },
  negParts: ['condenser', 'gasket', 'evap'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    condenser: 'A condenser matted with grease and dust. The compressor runs hot and the box drifts warm.',
    gasket: 'A torn, moldy gasket. Warm, wet air gets in every time the door closes.',
    evap: 'An evaporator coil buried in ice. The fans can\'t push air through it.',
  },
  parts: {
    grille: {
      c: 'Airflow · staff can check',
      n: 'Top grille',
      b: 'Covers the machine compartment and lets the condenser breathe.',
      w: 'Keep boxes and pans off the top. A blocked grille starves the condenser.',
    },
    evap: {
      c: 'Cold · technician',
      n: 'Evaporator coil',
      b: 'The cold coil inside the box, behind the top housing.',
      w: 'Iced solid: a defrost problem, a fan, or a gasket letting wet air in. Defrost repair labor $325 to $610.',
    },
    evapfan: {
      c: 'Cold · technician',
      n: 'Evaporator fans',
      b: 'Blow air across the cold coil and down through the shelves.',
      w: 'Silent or rattling, the box warms from the bottom up. Labor $300 to $580.',
    },
    thermo: {
      c: 'Controls · staff can check',
      n: 'Thermometer',
      b: 'Shows the air temperature in the box.',
      w: 'Log it every shift. Cold-holding at 41°F or below is the health-code line.',
    },
    shelves: {
      c: 'Load · staff can check',
      n: 'Shelves',
      b: 'Hold the product. Air has to move around it.',
      w: 'Packed tight to the back wall or the fans, the air can\'t circulate.',
    },
    gasket: {
      c: 'Seal · staff can check',
      n: 'Door gaskets',
      b: 'Magnetic seals around each door.',
      w: 'Torn, flat or moldy: replace. Labor $225 to $465 per door.',
    },
    door: {
      c: 'Seal · technician',
      n: 'Doors and hinges',
      b: 'Self-closing doors with spring hinges and a door switch for the light and fans.',
      w: 'A door that doesn\'t swing shut on its own leaks cold. Door switch labor $250 to $520.',
    },
    condenser: {
      c: 'Heat · staff can check',
      n: 'Condenser coil',
      b: 'Gets rid of the heat pulled out of the box.',
      w: 'The most common fix: grease and dust on the coil. Cleaning labor $300 to $640; many kitchens clean it monthly.',
    },
    confan: {
      c: 'Heat · technician',
      n: 'Condenser fan',
      b: 'Pulls air through the condenser coil.',
      w: 'Stopped, the compressor overheats and trips. One of the most common True service items, labor $300 to $580.',
    },
    drier: {
      c: 'Sealed system · technician',
      n: 'Filter drier',
      b: 'Catches moisture in the refrigerant.',
      w: 'Replaced any time the sealed system is opened.',
    },
    compressor: {
      c: 'Sealed system · technician',
      n: 'Compressor',
      b: 'Pumps refrigerant between the two coils.',
      w: 'Checked last. Replacement labor $450 to $750; leak repair and recharge $350 to $640. EPA 608 work.',
    },
    relay: {
      c: 'Starting · technician',
      n: 'Start relay and capacitor',
      b: 'Help the compressor start.',
      w: 'Clicking and no cooling: tested before the compressor. Labor $250 to $520.',
    },
    pan: {
      c: 'Drain · staff can check',
      n: 'Condensate pan',
      b: 'Collects defrost water and evaporates it with heat.',
      w: 'Overflowing or smelly: the drain line or the pan heater.',
    },
    controller: {
      c: 'Controls · technician',
      n: 'Temperature controller',
      b: 'Reads the box temperature and runs the compressor and defrost.',
      w: 'Wrong setpoint or a dead sensor. Labor $275 to $520.',
    },
  },
  brew: [
    {
      t: `The ${t('controller', 'controller')} calls for cold and the ${t('compressor', 'compressor')} starts, helped by the ${t('relay', 'start relay')}.`,
      cool: ['controller', 'relay', 'compressor'], view: 'machine',
      s: 'The condenser fan starts with it.',
    },
    {
      t: `The ${t('evapfan', 'evaporator fans')} push air across the ${t('evap', 'cold coil')} and down past the ${t('shelves', 'shelves')}.`,
      sc: 'An iced coil: the air stops moving.',
      cool: ['evap', 'evapfan', 'shelves', 'thermo'], flows: ['fAir', 'fRet'], view: 'cabinet',
      s: 'Air comes back up the other side.',
      ssc: 'The bottom shelves warm first.',
    },
    {
      t: `The heat leaves through the ${t('condenser', 'condenser')} and the ${t('confan', 'fan')}, out the ${t('grille', 'top grille')}.`,
      sc: 'A greasy condenser: long run times, a warm box.',
      glow: ['condenser', 'confan'], flows: ['fHeat'], view: 'machine',
      s: 'Clean coil, short run times.',
    },
    {
      t: `The ${t('gasket', 'gaskets')} hold the cold in, and defrost water drains to the ${t('pan', 'pan')}.`,
      sc: 'Torn gaskets: frost and condensation.',
      cool: ['gasket', 'door', 'pan'], view: 'cabinet',
      s: 'Every door swing lets some warm air in.',
    },
  ],
  steam: [
    {
      t: `First the ${t('thermo', 'thermometer')} and the setpoint on the ${t('controller', 'controller')}.`,
      glow: ['thermo', 'controller'], view: 'cabinet',
      s: 'Write down what it reads.',
    },
    {
      t: `Then the ${t('condenser', 'condenser coil')} and the ${t('confan', 'fan')}.`,
      glow: ['condenser', 'confan'], view: 'machine',
      s: 'Most warm reach-ins end here.',
    },
    {
      t: `Then the ${t('evapfan', 'evaporator fans')}, the ${t('evap', 'coil')} and the ${t('gasket', 'gaskets')}.`,
      glow: ['evapfan', 'evap', 'gasket'], view: 'cabinet',
      s: 'Ice on the coil points to defrost.',
    },
    {
      t: `Last the ${t('relay', 'start parts')} and the ${t('compressor', 'sealed system')}.`,
      glow: ['relay', 'compressor', 'drier'], view: 'machine',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Box holding temperature. Tap any part, or see how we check one that is running warm.',
    brewsc: 'That is a reach-in after years of kitchen use. Turn the mode off to compare.',
    steam: 'Temperature, condenser, fans and gaskets, then the sealed system. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your True reach-in is doing. Red is what we check first, blue is next.',
    items: {
      warm: {
        t: 'Running warm',
        s: ['condenser', 'confan', 'evapfan', 'compressor'],
        u: 'A dirty condenser, a stopped fan, or the sealed system.',
        c: 'Check the top grille is clear and the fans are turning.',
      },
      runs: {
        t: 'Runs all the time',
        s: ['condenser', 'gasket', 'door'],
        u: 'Heat not leaving, or warm air getting in.',
        c: 'Check every door closes on its own.',
      },
      ice: {
        t: 'Ice on the coil',
        s: ['evap', 'gasket', 'controller'],
        u: 'Defrost not working, or a torn gasket.',
        c: 'Look behind the top housing; note the ice.',
      },
      click: {
        t: 'Clicks, won\'t cool',
        s: ['relay', 'compressor'],
        u: 'The compressor tries to start and trips.',
        c: 'Note how often it clicks.',
      },
      water: {
        t: 'Water inside or on the floor',
        s: ['pan', 'evap', 'gasket'],
        u: 'A blocked drain, an overflowing pan, or condensation.',
        c: 'Check the pan in the top compartment.',
      },
      noise: {
        t: 'Loud or rattling',
        s: ['confan', 'evapfan', 'compressor'],
        u: 'A fan blade hitting ice or a worn motor.',
        c: 'Note whether the noise is inside the box or on top.',
      },
    },
  },
};
