// GE Monogram 36-inch panel-ready built-in French door refrigerator, machine compartment on top. Two generated
// pictures: the fridge with both doors open and the freezer drawer out (served x 150–870, y 40–990) and the top
// machine compartment with the grille off (1200 grid, served x 235–1065, y 240–660; the hand with a flashlight
// at the far left is cropped out). Prices from /brands/ge-monogram-built-in-refrigerator-repair/ and
// /brands/ge-monogram-ice-maker-repair/ (higher range where both list one); $89 diagnostic.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const geMonogramRefrigerator: CutawayData = {
  slug: 'ge-monogram-refrigerator',
  scope: 'gmr',
  imgPrefix: 'ge-monogram-refrigerator',
  figLabel: 'FIG. 01 · GE Monogram 36-inch built-in French door: doors open, and the machine compartment on top',
  views: [
    {
      key: 'front', label: 'Doors open',
      alt: 'A 36-inch panel-ready built-in French door refrigerator in white shaker cabinetry with both doors open and the freezer drawer pulled out: the stainless top grille, a perforated back panel over the evaporator fan, a temperature sensor housing on the right wall, glass shelves, two crisper drawers and a full-width drawer, door bins, door gaskets and hinges, and the ice maker at the top of the freezer drawer.',
      baseImage: '/images/guides/ge-monogram-refrigerator/cutaway-front',
      baseSize: [1080, 1425],
      viewBox: [150, 40, 720, 950],
      hidden: [
        { id: 'pCold', d: 'M512,450 C512,520 512,600 512,690' },
      ],
      flows: [
        { id: 'fCold', cls: 'cold', href: 'pCold' },
      ],
      shapes: [
        '<polygon data-part="ldoor" points="160,125 300,125 300,700 160,700"/>',
        '<polygon data-part="rdoor" points="722,125 862,125 862,700 722,700"/>',
        '<polygon data-part="drawer" points="283,705 745,705 745,985 283,985"/>',
        '<polygon data-part="evap" points="365,200 630,200 630,450 365,450"/>',
        '<polygon data-part="grille" points="305,50 720,50 720,145 305,145"/>',
        '<polygon data-part="crispers" points="345,455 685,455 685,548 345,548"/>',
        '<polygon data-part="deli" points="345,556 680,556 680,618 345,618"/>',
        '<polygon data-part="sensor" points="632,312 662,312 662,368 632,368"/>',
        '<polygon data-part="icemaker" points="338,660 470,660 470,705 338,705"/>',
        '<polygon data-part="gasket" points="300,170 322,170 322,680 300,680"/>',
        '<polygon data-part="gasket" points="700,170 722,170 722,680 700,680"/>',
        '<polygon data-part="hinge" points="280,146 365,146 365,170 280,170"/>',
        '<polygon data-part="hinge" points="655,146 745,146 745,170 655,170"/>',
      ].join('\n'),
      anchor: {
        ldoor: [225, 420], rdoor: [790, 420], drawer: [512, 850], evap: [450, 330], grille: [512, 97], crispers: [430, 500],
        deli: [512, 587], sensor: [647, 340], icemaker: [404, 682], gasket: [311, 430], hinge: [322, 158],
      },
    },
    {
      key: 'top', label: 'Grille off',
      alt: 'The machine compartment on top of a built-in refrigerator with the grille removed: the black compressor with its start capacitor, the black condenser fan, the condenser coil, the main control board in a clear housing with a ribbon cable, and the brass water inlet valve with water lines.',
      baseImage: '/images/guides/ge-monogram-refrigerator/cutaway-top',
      baseSize: [1245, 630],
      viewBox: [235, 240, 830, 420],
      hidden: [
        { id: 'pAir', d: 'M820,430 C760,425 700,420 610,415' },
        { id: 'pWater', d: 'M960,525 C930,520 900,515 860,512' },
      ],
      flows: [
        { id: 'fAir', cls: 'vent', href: 'pAir' },
        { id: 'fWater', cls: 'cold', href: 'pWater' },
      ],
      shapes: [
        '<polygon data-part="coil" points="695,315 830,315 830,550 695,550"/>',
        '<polygon data-part="compressor" points="340,355 465,355 465,545 340,545"/>',
        '<polygon data-part="relay" points="465,405 518,405 518,515 465,515"/>',
        '<polygon data-part="condfan" points="520,330 695,330 695,500 520,500"/>',
        '<polygon data-part="board" points="805,275 990,275 990,425 805,425"/>',
        '<polygon data-part="valve" points="855,470 965,470 965,580 855,580"/>',
      ].join('\n'),
      anchor: {
        coil: [740, 500], compressor: [400, 450], relay: [491, 460], condfan: [607, 415], board: [897, 350], valve: [910, 525],
      },
    },
  ],
  controls: { start: 'Run a cooling cycle', steam: 'Not cooling', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Cold air and water' },
    { cls: 'v', text: 'Condenser air' },
  ],
  idle: 'Tap any part on either picture, or run a cooling cycle to follow the cold air and the heat.',
  lead: 'Two walk-throughs: how a Monogram built-in keeps cold, and the order our techs check one that is warming up.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see the condenser coil and the door gasket after years of use.',
  },
  scale: {
    part: 'coil',
    on: 'Years-later mode: tap the condenser coil or a door gasket to see good next to years of use.',
    off: 'Back to a well-kept fridge.',
  },
  negParts: ['coil', 'gasket'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    coil: 'A condenser coil matted with dust. On a top-mount built-in, kitchen grease and dust settle here fast.',
    gasket: 'A torn, mildewed gasket. Warm air leaks in, frost builds.',
  },
  parts: {
    ldoor: {
      c: 'Door · you can check',
      n: 'Left French door',
      b: 'Carries a custom cabinet panel.',
      w: 'Heavy panels make doors sag over time.',
    },
    rdoor: {
      c: 'Door · you can check',
      n: 'Right French door',
      b: 'Door bins and the panel.',
      w: 'Must close flush on both sides.',
    },
    drawer: {
      c: 'Freezer · you can check',
      n: 'Freezer drawer',
      b: 'Bottom-mount freezer on slides.',
      w: 'Overfilled, it won\'t seal.',
    },
    grille: {
      c: 'Access · technician',
      n: 'Top grille',
      b: 'Lets the machine compartment breathe.',
      w: 'Never block it with cabinetry or boxes.',
    },
    evap: {
      c: 'Cooling · technician',
      n: 'Evaporator fan cover',
      b: 'Behind it: evaporator, fan and defrost heater.',
      w: 'Fan motor: $300 to $440.',
    },
    crispers: {
      c: 'Cabinet · you can check',
      n: 'Crisper drawers',
      b: 'Humidity-controlled produce drawers.',
      w: 'Ice behind them points to defrost trouble.',
    },
    deli: {
      c: 'Cabinet · you can check',
      n: 'Full-width drawer',
      b: 'Temperature-set deli drawer.',
      w: 'Don\'t block the air vent behind it.',
    },
    sensor: {
      c: 'Controls · technician',
      n: 'Temperature sensor',
      b: 'Tells the board how cold each section is.',
      w: 'Drifts after years: $240 to $320.',
    },
    icemaker: {
      c: 'Ice · technician',
      n: 'Ice maker',
      b: 'Makes ice at the top of the freezer.',
      w: 'Module failed: $320 to $460.',
    },
    gasket: {
      c: 'Door · you can check',
      n: 'Door gaskets',
      b: 'Seal the doors and drawer.',
      w: 'Torn or flat: $260 to $400.',
    },
    hinge: {
      c: 'Door · technician',
      n: 'Door hinges',
      b: 'Carry the doors and their panels.',
      w: 'Adjusted or replaced when a door sags.',
    },
    coil: {
      c: 'Cooling · you can check',
      n: 'Condenser coil',
      b: 'Sheds the heat on top of the unit.',
      w: 'Deep clean: $120 to $180.',
    },
    compressor: {
      c: 'Sealed system · technician',
      n: 'Compressor',
      b: 'Pumps refrigerant through the system.',
      w: 'Out of warranty: $880 to $1,350.',
    },
    relay: {
      c: 'Sealed system · technician',
      n: 'Start relay and capacitor',
      b: 'Help the compressor start.',
      w: 'Clicks, won\'t start: $260 to $380.',
    },
    condfan: {
      c: 'Cooling · technician',
      n: 'Condenser fan',
      b: 'Pulls air over the coil.',
      w: 'Stopped or noisy: $280 to $420.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Main control board',
      b: 'Runs compressor, fans and defrost.',
      w: 'Checked last: $420 to $640.',
    },
    valve: {
      c: 'Water · technician',
      n: 'Water inlet valve',
      b: 'Feeds the ice maker and dispenser.',
      w: 'Failed or scaled: $260 to $400.',
    },
  },
  brew: [
    {
      t: `The ${t('board', 'control board')} starts the ${t('compressor', 'compressor')} through the ${t('relay', 'relay')}.`,
      glow: ['board', 'compressor'], cool: ['relay'], view: 'top',
      s: 'All the machinery sits on top.',
    },
    {
      t: `Behind the ${t('evap', 'back panel')} the evaporator gets cold and a fan pushes air down to the ${t('crispers', 'drawers')}.`,
      glow: ['evap'], flows: ['fCold'], view: 'front',
      s: 'A sensor watches the temperature.',
    },
    {
      t: `The ${t('condfan', 'condenser fan')} pulls air through the ${t('grille', 'grille')} and over the ${t('coil', 'coil')}.`,
      sc: 'A dusty coil: long, hot runs.',
      glow: ['condfan'], cool: ['coil'], flows: ['fAir'], view: 'top',
      s: 'The heat leaves at the top of the kitchen.',
    },
    {
      t: `The ${t('valve', 'inlet valve')} fills the ${t('icemaker', 'ice maker')} with water.`,
      glow: ['valve', 'icemaker'], flows: ['fWater'], view: 'top',
      s: 'Change the water filter on schedule.',
    },
  ],
  steam: [
    {
      t: `Start simple: the ${t('gasket', 'gaskets')} and the ${t('grille', 'grille')}.`,
      glow: ['gasket', 'grille'], view: 'front',
      s: 'A leaking seal or blocked grille is the free fix.',
    },
    {
      t: `Warm everywhere: the ${t('coil', 'coil')} and the ${t('condfan', 'condenser fan')}.`,
      glow: ['coil', 'condfan'], view: 'top',
      s: 'Dust on top of a built-in builds fast.',
    },
    {
      t: `Freezer cold, fridge warm: the ${t('evap', 'evaporator fan')} or defrost.`,
      glow: ['evap'], view: 'front',
      s: 'Frost behind the panel blocks the air.',
    },
    {
      t: `Compressor clicks but won't run: the ${t('relay', 'relay')}, then the ${t('compressor', 'compressor')}.`,
      glow: ['relay', 'compressor'], view: 'top',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Compressor, evaporator, condenser, water. Tap any part, or see how we check a warm fridge.',
    brewsc: 'That is a fridge after years of use. Turn the mode off to compare.',
    steam: 'Gaskets, coil, evaporator fan, relay. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Monogram is doing. Red is what we check first, blue is next.',
    items: {
      warm: {
        t: 'Both sections warm',
        s: ['coil', 'condfan', 'relay'],
        u: 'A dirty coil, the condenser fan, or the start relay.',
        c: 'Listen at the top grille: is the fan running?',
      },
      fridge: {
        t: 'Freezer cold, fridge warm',
        s: ['evap', 'sensor'],
        u: 'The evaporator fan or a defrost problem.',
        c: 'Look for frost on the back panel.',
      },
      ice: {
        t: 'No ice',
        s: ['icemaker', 'valve'],
        u: 'The inlet valve or the ice maker module.',
        c: 'Check the water filter date first.',
      },
      click: {
        t: 'Clicks, won\'t cool',
        s: ['relay', 'compressor'],
        u: 'The start relay and capacitor.',
        c: 'Note how often it clicks.',
      },
      door: {
        t: 'Door sags or won\'t seal',
        s: ['hinge', 'gasket'],
        u: 'Hinges carrying a heavy panel, or a torn gasket.',
        c: 'Close a dollar bill in the door: does it slide out?',
      },
      noise: {
        t: 'Loud from the top',
        s: ['condfan', 'compressor'],
        u: 'The condenser fan motor.',
        c: 'Note when the noise starts and stops.',
      },
    },
  },
};
