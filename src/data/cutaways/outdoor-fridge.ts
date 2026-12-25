// Outdoor-rated undercounter refrigerator (front-vented, built into an outdoor kitchen island). Two
// generated pictures: the cabinet with the door open (served x 0–1024, y 150–910) and the front machine
// compartment with the toe grille off, plus the weatherproof GFCI outlet (1200 grid, served x 40–1190,
// y 200–830). Prices from /services/outdoor-refrigerator-repair/ ($89 outdoor diagnostic).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const outdoorFridge: CutawayData = {
  slug: 'outdoor-fridge',
  scope: 'odf',
  imgPrefix: 'outdoor-fridge',
  figLabel: 'FIG. 01 · Outdoor undercounter refrigerator: the door open, and the front machine compartment with the grille off',
  views: [
    {
      key: 'cabinet', label: 'Door open',
      alt: 'A stainless outdoor undercounter refrigerator built into a stone outdoor kitchen island with the door open: an evaporator fan cover with a round grille on the upper back wall, a temperature dial, glass shelves with drinks, a door bin, a gray door gasket, a door lock and a louvered toe grille at the bottom.',
      baseImage: '/images/guides/outdoor-fridge/cutaway-cabinet',
      baseSize: [1536, 1140],
      viewBox: [0, 150, 1024, 760],
      hidden: [
        { id: 'pAir', d: 'M280,390 C300,460 320,560 330,700' },
        { id: 'pVent', d: 'M200,860 C300,830 420,830 540,850' },
      ],
      flows: [
        { id: 'fAir', cls: 'cold', href: 'pAir' },
        { id: 'fVent', cls: 'hot', href: 'pVent' },
      ],
      shapes: [
        '<polygon data-part="evapfan" points="212,276 340,276 340,388 212,388"/>',
        '<polygon data-part="thermostat" points="446,298 512,298 512,342 446,342"/>',
        '<polygon data-part="shelves" points="186,588 498,588 498,612 186,612"/>',
        '<polygon data-part="bin" points="538,300 832,300 832,382 538,382"/>',
        '<polygon data-part="gasket" points="548,240 566,232 566,772 548,756"/>',
        '<polygon data-part="door" points="566,232 900,176 916,846 566,772"/>',
        '<polygon data-part="lock" points="898,286 942,286 942,332 898,332"/>',
        '<polygon data-part="grille" points="164,782 576,770 576,884 164,890"/>',
      ].join('\n'),
      anchor: {
        evapfan: [276, 332], thermostat: [479, 320], shelves: [342, 600], bin: [685, 341], gasket: [557, 500],
        door: [740, 560], lock: [920, 309], grille: [370, 830],
      },
    },
    {
      key: 'machine', label: 'Machine compartment · grille off',
      alt: 'The front machine compartment at the bottom of an outdoor undercounter refrigerator with the toe grille off: a condenser coil across the front with white salt corrosion, a condenser fan motor and blade behind it, a black compressor with a start relay box, copper lines, a white drain pan with a clear drain tube, and a weatherproof GFCI outlet on the island beside it.',
      baseImage: '/images/guides/outdoor-fridge/cutaway-machine',
      baseSize: [1725, 945],
      viewBox: [40, 200, 1150, 630],
      hidden: [
        { id: 'pHeat', d: 'M560,470 C560,560 560,640 560,780' },
        { id: 'pDrain', d: 'M290,520 C220,560 150,640 90,800' },
      ],
      flows: [
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
        { id: 'fDrain', cls: 'vent', href: 'pDrain' },
      ],
      shapes: [
        '<polygon data-part="condenser" points="304,488 802,488 802,672 304,672"/>',
        '<polygon data-part="confan" points="418,344 626,344 626,488 418,488"/>',
        '<polygon data-part="compressor" points="682,262 734,262 734,470 682,470"/>',
        '<polygon data-part="relay" points="734,330 812,330 812,420 734,420"/>',
        '<polygon data-part="pan" points="142,452 362,452 362,680 142,680"/>',
        '<polygon data-part="gfci" points="994,272 1180,272 1180,506 994,506"/>',
        '<polygon data-part="tgrille" points="104,742 926,742 926,826 104,826"/>',
      ].join('\n'),
      anchor: {
        condenser: [553, 580], confan: [522, 416], compressor: [708, 366], relay: [773, 375], pan: [252, 566],
        gfci: [1087, 389], tgrille: [515, 784],
      },
    },
  ],
  controls: { start: 'Run it', steam: 'Not cooling', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Cold air' },
    { cls: 'h', text: 'Heat out' },
    { cls: 'v', text: 'Drain' },
  ],
  idle: 'Tap any part on either picture, or run it and follow the cold air past the drinks and the heat out the front.',
  lead: 'Two walk-throughs: how an outdoor refrigerator keeps cold in the sun, and the order our techs check one that quits.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see three parts after years of salt air, sun and sprinklers.',
  },
  scale: {
    part: 'condenser',
    on: 'Years-later mode: tap the condenser, the GFCI outlet or the door gasket to see good next to years outdoors.',
    off: 'Back to a well-kept outdoor refrigerator.',
  },
  negParts: ['condenser', 'gfci', 'gasket'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    condenser: 'A condenser eaten by salt air. The fins crumble and heat can\'t get out.',
    gfci: 'A wet, corroded GFCI outlet. It trips, and the refrigerator goes dark.',
    gasket: 'A sun-cracked gasket. Hot air gets in every time the door closes.',
  },
  parts: {
    evapfan: {
      c: 'Cold · technician',
      n: 'Evaporator fan',
      b: 'Moves cold air from the evaporator around the shelves.',
      w: 'Silent or iced: the cabinet warms from the bottom up. Fan motor $245 to $385.',
    },
    thermostat: {
      c: 'Controls · you can check',
      n: 'Temperature dial',
      b: 'Sets how cold the cabinet runs.',
      w: 'Check it wasn\'t bumped. A failed sensor or thermostat runs $145 to $225; a control board on premium models $480 to $680.',
    },
    shelves: {
      c: 'Load · you can check',
      n: 'Shelves',
      b: 'Hold the drinks. Air has to move around them.',
      w: 'Cans packed against the back wall block the fan.',
    },
    bin: {
      c: 'Load · you can check',
      n: 'Door bin',
      b: 'Holds bottles in the door.',
      w: 'Overloaded bins sag the door and break the seal.',
    },
    gasket: {
      c: 'Seal · you can check',
      n: 'Door gasket',
      b: 'Magnetic seal around the door.',
      w: 'Sun and heat crack it. Replacement $180 to $280.',
    },
    door: {
      c: 'Seal · you can check',
      n: 'Door',
      b: 'Insulated stainless door, outdoor-rated.',
      w: 'A door that drops on its hinges no longer seals.',
    },
    lock: {
      c: 'Hardware · you can check',
      n: 'Door lock',
      b: 'Keeps guests and kids out.',
      w: 'A stuck lock can hold the door slightly open.',
    },
    grille: {
      c: 'Airflow · you can check',
      n: 'Toe grille',
      b: 'The unit breathes through the front.',
      w: 'Keep leaves, mulch and planters away from it.',
    },
    condenser: {
      c: 'Heat · you can check',
      n: 'Condenser coil',
      b: 'Gets rid of the heat pulled out of the cabinet.',
      w: 'Dust, pollen and salt air clog and corrode it. Cleaning $120 to $180; near the coast, every few months.',
    },
    confan: {
      c: 'Heat · technician',
      n: 'Condenser fan',
      b: 'Pulls air through the condenser coil.',
      w: 'Salt and moisture wear the motor. Replacement $245 to $385.',
    },
    compressor: {
      c: 'Sealed system · technician',
      n: 'Compressor',
      b: 'Pumps refrigerant through the system.',
      w: 'Checked last. Sealed-system work $580 to $980. EPA 608 work.',
    },
    relay: {
      c: 'Starting · technician',
      n: 'Start relay',
      b: 'Helps the compressor start.',
      w: 'Clicking and no cooling: tested before the compressor. $180 to $280.',
    },
    pan: {
      c: 'Drain · you can check',
      n: 'Drain pan and tube',
      b: 'Carry defrost water out of the unit.',
      w: 'A clogged tube backs water into the cabinet. Clearing $145 to $215.',
    },
    gfci: {
      c: 'Power · you can check',
      n: 'GFCI outlet',
      b: 'The weatherproof outlet that powers the refrigerator.',
      w: 'The first thing we check when an outdoor fridge is dead. Rain, sprinklers or a cracked cover trip it.',
    },
    tgrille: {
      c: 'Airflow · you can check',
      n: 'Toe grille',
      b: 'Covers the machine compartment.',
      w: 'Comes off for cleaning the condenser behind it.',
    },
  },
  brew: [
    {
      t: `Power comes from the ${t('gfci', 'GFCI outlet')}; the ${t('relay', 'start relay')} starts the ${t('compressor', 'compressor')}.`,
      cool: ['gfci', 'relay', 'compressor'], view: 'machine',
      s: 'No power, no cold.',
    },
    {
      t: `The ${t('evapfan', 'evaporator fan')} moves cold air past the ${t('shelves', 'shelves')}, set by the ${t('thermostat', 'dial')}.`,
      cool: ['evapfan', 'shelves', 'thermostat', 'bin'], flows: ['fAir'], view: 'cabinet',
      s: 'Even cold, top to bottom.',
    },
    {
      t: `The heat leaves through the ${t('condenser', 'condenser')} and the ${t('confan', 'fan')}, out the ${t('tgrille', 'front')}.`,
      sc: 'A corroded condenser: the cabinet warms in the sun.',
      glow: ['condenser', 'confan'], flows: ['fHeat', 'fDrain'], view: 'machine',
      s: 'Defrost water goes down the drain.',
    },
    {
      t: `The ${t('gasket', 'gasket')} and the ${t('door', 'door')} hold the cold against the heat outside.`,
      sc: 'A cracked gasket: frost and sweating.',
      cool: ['gasket', 'door', 'grille'], flows: ['fVent'], view: 'cabinet',
      s: 'Short run times, cold drinks.',
    },
  ],
  steam: [
    {
      t: `First the ${t('gfci', 'GFCI outlet')}: tripped, wet or corroded?`,
      glow: ['gfci'], view: 'machine',
      s: 'The most common outdoor fridge call.',
    },
    {
      t: `Then the ${t('thermostat', 'dial')} and the ${t('grille', 'toe grille')}.`,
      glow: ['thermostat', 'grille'], view: 'cabinet',
      s: 'Bumped dials and blocked grilles.',
    },
    {
      t: `Then the ${t('condenser', 'condenser')}, the ${t('confan', 'fan')} and the ${t('pan', 'drain')}.`,
      glow: ['condenser', 'confan', 'pan'], view: 'machine',
      s: 'Salt air shows here first.',
    },
    {
      t: `Last the ${t('relay', 'relay')} and the ${t('compressor', 'sealed system')}.`,
      glow: ['relay', 'compressor'], view: 'machine',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Cold in the sun. Tap any part, or see how we check one that quits.',
    brewsc: 'That is an outdoor refrigerator after years of salt air and sun. Turn the mode off to compare.',
    steam: 'Outlet, dial, condenser, drain, then the sealed system. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your outdoor refrigerator is doing. Red is what we check first, blue is next.',
    items: {
      dead: {
        t: 'Completely dead',
        s: ['gfci'],
        u: 'A tripped or wet GFCI outlet.',
        c: 'Press reset on the outlet; if it trips again, stop.',
      },
      warm: {
        t: 'Running warm',
        s: ['condenser', 'confan', 'evapfan', 'compressor'],
        u: 'A dirty or corroded condenser, or a stopped fan.',
        c: 'Check the toe grille is clear.',
      },
      hot: {
        t: 'Warm only on hot afternoons',
        s: ['condenser', 'gasket'],
        u: 'Heat not leaving fast enough, or a leaky seal.',
        c: 'Is the unit in direct afternoon sun?',
      },
      click: {
        t: 'Clicks, won\'t cool',
        s: ['relay', 'compressor'],
        u: 'The compressor tries to start and trips.',
        c: 'Note how often it clicks.',
      },
      water: {
        t: 'Water inside or underneath',
        s: ['pan', 'gasket'],
        u: 'A clogged drain or a leaky seal.',
        c: 'Look at the drain tube for kinks.',
      },
      frost: {
        t: 'Frost or sweating',
        s: ['gasket', 'door', 'evapfan'],
        u: 'Humid air getting in.',
        c: 'Close the door on a dollar bill.',
      },
    },
  },
};
