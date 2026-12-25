// Magic Chef compact (mini) refrigerator: manual-defrost, freezer compartment wrapped by the evaporator,
// thermostat dial inside, static wire condenser on the back, compressor with a start relay/overload.
// Two generated pictures: the fridge with the door open (served x 160–880, y 150–960) and the back
// (1200 grid, served x 220–980, y 30–740; cropped above the power plug). Prices: residential
// refrigerator ranges from /services/refrigerator-repair/ and its sub-pages (higher range where pages
// differ); $89 diagnostic. No ownership or manufacturer claims (unverified).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const magicChefFridge: CutawayData = {
  slug: 'magic-chef-fridge',
  scope: 'mcf',
  imgPrefix: 'magic-chef-fridge',
  figLabel: 'FIG. 01 · Magic Chef compact refrigerator: the door open, and the back with the condenser and compressor',
  views: [
    {
      key: 'inside', label: 'Door open',
      alt: 'A black compact mini refrigerator with the door open: a small freezer compartment at the top with a clear flip door, a white drip tray under it, a thermostat dial on the side wall, two shelves with drinks and food, a crisper drawer, a gray door gasket and door bins with bottles.',
      baseImage: '/images/guides/magic-chef-fridge/cutaway-inside',
      baseSize: [1080, 1215],
      viewBox: [160, 150, 720, 810],
      hidden: [
        { id: 'pCold', d: 'M420,390 C420,470 420,560 420,690' },
      ],
      flows: [
        { id: 'fCold', cls: 'cold', href: 'pCold' },
      ],
      shapes: [
        '<polygon data-part="freezer" points="282,230 556,230 556,350 282,350"/>',
        '<polygon data-part="tray" points="282,350 556,350 556,390 282,390"/>',
        '<polygon data-part="thermostat" points="488,400 558,400 558,450 488,450"/>',
        '<polygon data-part="shelves" points="282,566 554,566 554,594 282,594"/>',
        '<polygon data-part="crisper" points="284,704 556,704 556,850 284,850"/>',
        '<polygon data-part="gasket" points="588,205 606,205 606,900 588,890"/>',
        '<polygon data-part="bins" points="570,550 766,550 766,630 570,630"/>',
        '<polygon data-part="door" points="606,180 856,170 856,948 606,900"/>',
      ].join('\n'),
      anchor: {
        freezer: [419, 290], tray: [419, 370], thermostat: [523, 425], shelves: [418, 580], crisper: [420, 777],
        gasket: [597, 550], bins: [668, 590], door: [790, 420],
      },
    },
    {
      key: 'back', label: 'The back',
      alt: 'The back of a black compact mini refrigerator pulled away from the wall: a black wire condenser coil across the upper back, a black compressor in the bottom recess, a gray start relay and overload cover on its side with wires, and thin copper refrigerant lines.',
      baseImage: '/images/guides/magic-chef-fridge/cutaway-back',
      baseSize: [1140, 1065],
      viewBox: [220, 30, 760, 710],
      hidden: [
        { id: 'pHeat', d: 'M600,520 C620,430 600,330 600,170' },
      ],
      flows: [
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
      ],
      shapes: [
        '<polygon data-part="condenser" points="300,150 912,150 912,500 300,500"/>',
        '<polygon data-part="compressor" points="510,545 690,545 690,700 510,700"/>',
        '<polygon data-part="relay" points="404,566 502,566 502,672 404,672"/>',
        '<polygon data-part="lines" points="690,520 842,520 842,690 690,690"/>',
      ].join('\n'),
      anchor: {
        condenser: [606, 325], compressor: [600, 622], relay: [453, 619], lines: [766, 605],
      },
    },
  ],
  controls: { start: 'Run it', steam: 'Not cooling', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Cold' },
    { cls: 'h', text: 'Heat out' },
  ],
  idle: 'Tap any part on either picture, or run it and follow the cold down from the freezer box and the heat out the back.',
  lead: 'Two walk-throughs: how a mini fridge keeps cold without a single fan, and the order our techs check one that stops cooling.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see three parts after years of use.',
  },
  scale: {
    part: 'freezer',
    on: 'Years-later mode: tap the freezer compartment, the gasket or the condenser to see good next to years of use.',
    off: 'Back to a well-kept mini fridge.',
  },
  negParts: ['freezer', 'gasket', 'condenser'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    freezer: 'A freezer box buried in ice. The cold can\'t reach the shelves below.',
    gasket: 'A torn, flattened gasket. Warm air gets in and ice builds fast.',
    condenser: 'A coil full of dust. Heat can\'t leave and it runs nonstop.',
  },
  parts: {
    freezer: {
      c: 'Cold · you can check',
      n: 'Freezer compartment (evaporator)',
      b: 'The aluminum box is the evaporator. It makes all the cold in the fridge.',
      w: 'Manual defrost: ice builds until the fridge warms. Defrost it when the ice gets about a quarter inch thick.',
    },
    tray: {
      c: 'Defrost · you can check',
      n: 'Drip tray',
      b: 'Catches water when you defrost.',
      w: 'Leave it in: without it, meltwater runs onto the food.',
    },
    thermostat: {
      c: 'Controls · you can check',
      n: 'Thermostat dial',
      b: 'Starts and stops the compressor.',
      w: 'Check it wasn\'t bumped to 0. A failed thermostat $260 to $400.',
    },
    shelves: {
      c: 'Load · you can check',
      n: 'Shelves',
      b: 'Hold the food. Cold air falls past them.',
      w: 'Packed solid, the bottom stays warm.',
    },
    crisper: {
      c: 'Load · you can check',
      n: 'Crisper',
      b: 'The warmest spot in a mini fridge.',
      w: 'Warm crisper, cold top is normal; warm everywhere is not.',
    },
    gasket: {
      c: 'Seal · you can check',
      n: 'Door gasket',
      b: 'Magnetic seal around the door.',
      w: 'Torn or flattened: fast ice and a warm fridge. Gasket $200 to $380.',
    },
    bins: {
      c: 'Load · you can check',
      n: 'Door bins',
      b: 'Hold bottles in the door.',
      w: 'Heavy bottles sag the door and break the seal.',
    },
    door: {
      c: 'Seal · you can check',
      n: 'Door',
      b: 'Insulated door.',
      w: 'A door that drops on its hinge no longer seals.',
    },
    condenser: {
      c: 'Heat · you can check',
      n: 'Condenser coil',
      b: 'Gets rid of the heat; no fan, just air moving past it.',
      w: 'Needs a few inches of space. Pushed against a wall or full of dust, it runs nonstop.',
    },
    compressor: {
      c: 'Sealed system · technician',
      n: 'Compressor',
      b: 'Pumps refrigerant through the coils.',
      w: 'Checked last. Refrigerant leak repair $700 to $1,400; on a mini fridge that is usually more than a new one.',
    },
    relay: {
      c: 'Starting · technician',
      n: 'Start relay and overload',
      b: 'Helps the compressor start and protects it.',
      w: 'Click, hum, click every few minutes and no cold. $260 to $400.',
    },
    lines: {
      c: 'Sealed system · technician',
      n: 'Refrigerant lines',
      b: 'Carry refrigerant between the coils.',
      w: 'A kinked or rubbed line leaks. EPA 608 work.',
    },
  },
  brew: [
    {
      t: `The ${t('thermostat', 'thermostat')} calls for cold; the ${t('relay', 'relay')} starts the ${t('compressor', 'compressor')}.`,
      cool: ['thermostat'], glow: ['relay', 'compressor'], view: 'back',
      s: 'No fans in a mini fridge.',
    },
    {
      t: `The ${t('freezer', 'freezer box')} gets cold; cold air falls past the ${t('shelves', 'shelves')}.`,
      sc: 'An iced freezer box: the cold stays trapped.',
      cool: ['freezer', 'shelves', 'crisper'], flows: ['fCold'], view: 'inside',
      s: 'Top coldest, crisper warmest.',
    },
    {
      t: `Heat leaves through the ${t('condenser', 'condenser')} on the back.`,
      sc: 'A dusty coil against the wall: it never shuts off.',
      glow: ['condenser'], flows: ['fHeat'], view: 'back',
      s: 'It needs air around it.',
    },
    {
      t: `The ${t('gasket', 'gasket')} and ${t('door', 'door')} keep it in.`,
      cool: ['gasket', 'door', 'bins'], view: 'inside',
      s: 'Then the compressor rests.',
    },
  ],
  steam: [
    {
      t: `First the ${t('thermostat', 'dial')} and the ice on the ${t('freezer', 'freezer box')}.`,
      glow: ['thermostat', 'freezer'], view: 'inside',
      s: 'Most mini fridge calls end here.',
    },
    {
      t: `Then the ${t('gasket', 'gasket')} and space around the ${t('condenser', 'condenser')}.`,
      glow: ['gasket'], view: 'inside',
      s: 'Air in, heat stuck: both warm it.',
    },
    {
      t: `Then the ${t('relay', 'start relay')} and whether the ${t('compressor', 'compressor')} runs.`,
      glow: ['relay', 'compressor'], view: 'back',
      s: 'Click, hum, click points here.',
    },
    {
      t: `Last the ${t('lines', 'sealed system')}, and an honest repair-or-replace call.`,
      glow: ['lines', 'compressor'], view: 'back',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Cold drinks, no fans. Tap any part, or see how we check one that stops cooling.',
    brewsc: 'That is a mini fridge after years of use. Turn the mode off to compare.',
    steam: 'Dial, ice, gasket, relay, then the sealed system. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Magic Chef is doing. Red is what we check first, blue is next.',
    items: {
      warm: {
        t: 'Not cooling at all',
        s: ['thermostat', 'relay', 'compressor'],
        u: 'A dial at 0, a failed relay or a compressor that won\'t start.',
        c: 'Feel the back coil: warm means it\'s running.',
      },
      ice: {
        t: 'Freezer box full of ice',
        s: ['freezer', 'gasket'],
        u: 'Normal build-up, faster with a bad seal.',
        c: 'Unplug, defrost with the tray in, dry the gasket.',
      },
      click: {
        t: 'Clicks every few minutes',
        s: ['relay', 'compressor'],
        u: 'The compressor tries to start and trips.',
        c: 'Plug it straight into the wall, no extension cord.',
      },
      running: {
        t: 'Runs nonstop',
        s: ['condenser', 'gasket', 'freezer'],
        u: 'Heat can\'t leave, or warm air gets in.',
        c: 'Pull it a few inches from the wall.',
      },
      frozen: {
        t: 'Freezing the food',
        s: ['thermostat'],
        u: 'Dial too high, or a stuck thermostat.',
        c: 'Turn the dial down a step and wait a day.',
      },
      water: {
        t: 'Water on the floor',
        s: ['tray', 'freezer'],
        u: 'Meltwater from the freezer box.',
        c: 'Is the drip tray in place?',
      },
    },
  },
};
