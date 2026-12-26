// Marvel 24-inch undercounter refrigerator (glass door, front-vented, built into a kitchen island). Two generated
// pictures: the cabinet with the door open (1024 grid, served x 150–1000, y 130–980) and the front machine
// compartment with the toe grille off (1200 grid, served x 100–1150, y 120–720). Prices: the higher of
// brands/marvel-refrigerator-repair and the outdoor-refrigerator guide (owner rule). $89 diagnostic.
// Marvel: Composition Brands since February 2026.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const marvelRefrigerator: CutawayData = {
  slug: 'marvel-refrigerator',
  scope: 'mvr',
  imgPrefix: 'marvel-refrigerator',
  figLabel: 'FIG. 01 · Marvel undercounter refrigerator: the cabinet with the door open, and the machine compartment with the grille off',
  views: [
    {
      key: 'cabinet', label: 'Door open',
      alt: 'A stainless 24-inch glass-door undercounter refrigerator built into a white kitchen island under a marble top, door open: a small digital temperature display at the top, a round evaporator fan grille on the upper left wall, glass shelves with bottles and cans, a black door gasket around the glass door and a louvered ventilation grille at the toe kick.',
      baseImage: '/images/guides/marvel-refrigerator/cutaway-cabinet',
      baseSize: [1275, 1275],
      viewBox: [150, 130, 850, 850],
      hidden: [
        { id: 'pAir', d: 'M330,400 C360,480 400,600 420,780' },
        { id: 'pVent', d: 'M300,880 C380,860 480,860 620,880' },
      ],
      flows: [
        { id: 'fAir', cls: 'cold', href: 'pAir' },
        { id: 'fVent', cls: 'hot', href: 'pVent' },
      ],
      shapes: [
        '<polygon data-part="evapfan" points="280,286 376,286 376,396 280,396"/>',
        '<polygon data-part="display" points="416,244 494,244 494,272 416,272"/>',
        '<polygon data-part="shelves" points="276,456 584,456 584,478 276,478"/>',
        '<polygon data-part="shelves" points="276,596 574,596 574,616 276,616"/>',
        '<polygon data-part="door" points="660,190 915,170 915,880 660,830"/>',
        '<polygon data-part="gasket" points="628,226 660,214 660,860 628,840"/>',
        '<polygon data-part="grille" points="266,830 648,822 648,940 266,946"/>',
      ].join('\n'),
      anchor: {
        evapfan: [328, 341], display: [455, 258], shelves: [430, 467], door: [790, 520], gasket: [644, 540],
        grille: [457, 884],
      },
    },
    {
      key: 'machine', label: 'Machine compartment · grille off',
      alt: 'The front machine compartment of an undercounter refrigerator with the toe grille off, lit by a flashlight: a black compressor with a start relay box on its side, a condenser coil across the back with a black condenser fan in front of it, copper lines, a white drain pan and wiring.',
      baseImage: '/images/guides/marvel-refrigerator/cutaway-machine',
      baseSize: [1575, 900],
      viewBox: [100, 120, 1050, 600],
      hidden: [
        { id: 'pHeat', d: 'M710,330 C710,420 700,560 700,700' },
        { id: 'pDrain', d: 'M880,470 C840,520 790,560 760,600' },
      ],
      flows: [
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
        { id: 'fDrain', cls: 'vent', href: 'pDrain' },
      ],
      shapes: [
        '<polygon data-part="condenser" points="330,205 600,205 600,460 330,460"/>',
        '<polygon data-part="condenser" points="815,205 895,205 895,455 815,455"/>',
        '<polygon data-part="confan" points="603,222 815,222 815,422 603,422"/>',
        '<polygon data-part="compressor" points="298,282 515,282 515,415 455,415 455,560 298,560"/>',
        '<polygon data-part="relay" points="305,415 455,415 455,540 305,540"/>',
        '<polygon data-part="pan" points="548,462 1005,462 1005,598 548,598"/>',
      ].join('\n'),
      anchor: {
        condenser: [465, 240], confan: [709, 322], compressor: [405, 340], relay: [380, 478], pan: [776, 530],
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
  lead: 'Two walk-throughs: how an undercounter refrigerator keeps cold with no room to breathe, and the order our techs check one that runs warm.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see three parts after years without care.',
  },
  scale: {
    part: 'condenser',
    on: 'Years-later mode: tap the condenser, the condenser fan or the door gasket to see good next to years without care.',
    off: 'Back to a well-kept refrigerator.',
  },
  negParts: ['condenser', 'confan', 'gasket'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    condenser: 'A condenser packed with dust and pet hair. Heat can\'t get out, and the compressor runs nonstop.',
    confan: 'A condenser fan caked in dust. It turns slowly or not at all.',
    gasket: 'A flattened, split gasket. Warm air gets in every time the door closes.',
  },
  parts: {
    evapfan: {
      n: 'Evaporator fan',
      c: 'Cold · technician',
      b: 'Moves cold air from the coil behind the wall around the cabinet.',
      w: 'Silent or iced: the cabinet warms from the bottom up. Fan motor $245 to $400.',
    },
    display: {
      n: 'Temperature display',
      c: 'Controls · you can check',
      b: 'Shows and sets the temperature; the board behind it reads a sensor.',
      w: 'Check it wasn\'t changed or left in a showroom mode. Sensor $180 to $340, control board $480 to $720.',
    },
    shelves: {
      n: 'Shelves',
      c: 'Cabinet · you can check',
      b: 'Glass shelves with room for air to move.',
      w: 'Cans packed against the back wall block the fan.',
    },
    door: {
      n: 'Glass door',
      c: 'Cabinet · you can check',
      b: 'Insulated glass on a self-closing hinge.',
      w: 'A door that sags or doesn\'t swing shut no longer seals.',
    },
    gasket: {
      n: 'Door gasket',
      c: 'Seal · you can check',
      b: 'The magnetic seal around the door.',
      w: 'Torn or flat: frost, sweating and long run times. Replacement $220 to $400.',
    },
    grille: {
      n: 'Toe grille',
      c: 'Airflow · you can check',
      b: 'Where the refrigerator breathes: air in one side, heat out the other.',
      w: 'Blocked by a rug, a trash can or toe-kick trim: the unit runs warm.',
    },
    condenser: {
      n: 'Condenser coil',
      c: 'Heat · you can clean the front',
      b: 'Gets rid of the heat taken out of the cabinet.',
      w: 'Dust and pet hair clog it. Cleaning $120 to $180; once a year keeps it working.',
    },
    confan: {
      n: 'Condenser fan',
      c: 'Heat · technician',
      b: 'Pulls air through the condenser and out the front.',
      w: 'Stopped or noisy: the unit runs warm and hot underneath. Motor $260 to $440.',
    },
    compressor: {
      n: 'Compressor',
      c: 'Sealed system · technician',
      b: 'Pumps refrigerant through the coils.',
      w: 'Checked last. Replacement $900 to $1,600. EPA 608 work.',
    },
    relay: {
      n: 'Start relay and capacitor',
      c: 'Power · technician',
      b: 'Gets the compressor started.',
      w: 'Clicking every few minutes and no cooling: tested before the compressor. $180 to $280.',
    },
    pan: {
      n: 'Drain pan',
      c: 'Defrost · technician',
      b: 'Catches defrost water, which the warm compressor evaporates.',
      w: 'A clogged drain tube backs water into the cabinet. Clearing $145 to $215.',
    },
  },
  brew: [
    {
      t: `Power reaches the ${t('relay', 'start relay')}, which starts the ${t('compressor', 'compressor')}.`,
      cool: ['relay', 'compressor'], view: 'machine',
      s: 'The quiet hum you hear.',
    },
    {
      t: `The ${t('evapfan', 'evaporator fan')} moves cold air past the ${t('shelves', 'shelves')}, held at the ${t('display', 'set temperature')}.`,
      cool: ['evapfan', 'shelves', 'display'], flows: ['fAir'], view: 'cabinet',
      s: 'Even cold, top to bottom.',
    },
    {
      t: `The heat leaves through the ${t('condenser', 'condenser')} and the ${t('confan', 'fan')}, out the front.`,
      sc: 'A clogged condenser: the cabinet runs warm.',
      glow: ['condenser', 'confan'], flows: ['fHeat', 'fDrain'], view: 'machine',
      s: 'Defrost water goes to the pan.',
    },
    {
      t: `The ${t('gasket', 'gasket')} and the ${t('door', 'door')} hold the cold; the ${t('grille', 'toe grille')} lets it breathe.`,
      sc: 'A split gasket: frost and sweating.',
      cool: ['gasket', 'door', 'grille'], flows: ['fVent'], view: 'cabinet',
      s: 'Short run times, cold drinks.',
    },
  ],
  steam: [
    {
      t: `First the ${t('display', 'temperature setting')} and the ${t('grille', 'toe grille')}.`,
      glow: ['display', 'grille'], view: 'cabinet',
      s: 'A changed setting or a blocked grille.',
    },
    {
      t: `Then the ${t('condenser', 'condenser')} and the ${t('confan', 'condenser fan')}.`,
      glow: ['condenser', 'confan'], view: 'machine',
      s: 'The most common cause.',
    },
    {
      t: `Then the ${t('evapfan', 'evaporator fan')} and the ${t('gasket', 'gasket')}.`,
      glow: ['evapfan', 'gasket'], view: 'cabinet',
      s: 'Ice on the back wall points here.',
    },
    {
      t: `Last the ${t('relay', 'relay')} and the ${t('compressor', 'sealed system')}.`,
      glow: ['relay', 'compressor'], view: 'machine',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Cold under the counter. Tap any part, or see how we check one that runs warm.',
    brewsc: 'That is an undercounter refrigerator after years without care. Turn the mode off to compare.',
    steam: 'Setting, grille, condenser, fans, then the sealed system. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Marvel refrigerator is doing. Red is what we check first, blue is next.',
    items: {
      warm: {
        t: 'Running warm',
        s: ['condenser', 'confan', 'evapfan', 'compressor'],
        u: 'A clogged condenser, or a stopped fan.',
        c: 'Check the toe grille is clear.',
      },
      dead: {
        t: 'Dark and silent',
        s: ['display', 'relay'],
        u: 'Power, the control board or the start circuit.',
        c: 'Check the breaker and the outlet.',
      },
      click: {
        t: 'Clicks, won\'t cool',
        s: ['relay', 'compressor'],
        u: 'The compressor tries to start and trips.',
        c: 'Note how often it clicks.',
      },
      noise: {
        t: 'Loud buzzing or rattling',
        s: ['confan', 'evapfan'],
        u: 'A fan blade hitting ice or dust.',
        c: 'Does it stop when you open the door?',
      },
      water: {
        t: 'Water inside or underneath',
        s: ['pan', 'gasket'],
        u: 'A clogged drain or a leaky seal.',
        c: 'Wipe it up and see where it returns.',
      },
      frost: {
        t: 'Frost or sweating on the glass',
        s: ['gasket', 'door', 'evapfan'],
        u: 'Humid air getting in.',
        c: 'Close the door on a dollar bill.',
      },
    },
  },
};
