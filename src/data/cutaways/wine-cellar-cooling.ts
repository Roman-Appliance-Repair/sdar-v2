// Self-contained through-wall wine cellar cooling unit (WhisperKOOL / CellarPro / Breezaire class).
// Two generated pictures: the cellar with the unit on the wall (served x 0–1024, y 40–1024) and the
// unit on the bench with its cover off (1200 grid, served x 0–1200, y 80–780). Prices from
// /services/wine-cellar-cooling-repair/ and /services/wine-cellar-repair/, the higher range where two
// pages differ (owner ruling 2026-12-23); $199 diagnostic.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const wineCellarCooling: CutawayData = {
  slug: 'wine-cellar-cooling',
  scope: 'wcc',
  imgPrefix: 'wine-cellar-cooling',
  figLabel: 'FIG. 01 · Through-wall wine cellar cooling: the unit on the cellar wall, and the unit on the bench with the cover off',
  views: [
    {
      key: 'cellar', label: 'In the cellar',
      alt: 'A residential wine cellar with dark wood racks full of bottles: a through-wall cooling unit with a black louvered grille high on the stone wall, a clear condensate drain tube running down to a floor drain, a digital temperature and humidity display, and the glass cellar door.',
      baseImage: '/images/guides/wine-cellar-cooling/cutaway-cellar',
      baseSize: [1536, 1476],
      viewBox: [0, 40, 1024, 984],
      hidden: [
        { id: 'pCold', d: 'M650,350 C620,450 560,560 500,700' },
      ],
      flows: [
        { id: 'fCold', cls: 'cold', href: 'pCold' },
      ],
      shapes: [
        '<polygon data-part="unit" points="552,204 762,204 762,356 552,356"/>',
        '<polygon data-part="drain" points="688,330 760,330 760,520 700,860 640,860 690,520"/>',
        '<polygon data-part="display" points="278,270 342,270 342,332 278,332"/>',
        '<polygon data-part="racks" points="376,96 504,200 504,480 376,480"/>',
        '<polygon data-part="walls" points="512,380 690,380 690,820 512,820"/>',
        '<polygon data-part="door" points="50,130 160,170 160,880 50,900"/>',
        '<polygon data-part="sweep" points="110,906 218,906 218,1000 110,1000"/>',
      ].join('\n'),
      anchor: {
        unit: [657, 280], drain: [710, 600], display: [310, 301], racks: [440, 300], walls: [600, 600],
        door: [105, 520], sweep: [164, 953],
      },
    },
    {
      key: 'unit', label: 'The unit · cover off',
      alt: 'A through-wall wine cellar cooling unit on a workbench with its cover off: a blower and an evaporator coil on the cellar side above a white condensate pan with a drain fitting, a divider, an electronic control board, a black compressor with a start relay box, a copper filter drier, and a condenser coil with a large fan on the exhaust side.',
      baseImage: '/images/guides/wine-cellar-cooling/cutaway-unit',
      baseSize: [1800, 1050],
      viewBox: [0, 80, 1200, 700],
      hidden: [
        { id: 'pIn', d: 'M60,450 C120,450 170,460 200,460' },
        { id: 'pHot', d: 'M900,420 C1000,420 1100,400 1190,380' },
      ],
      flows: [
        { id: 'fIn', cls: 'cold', href: 'pIn' },
        { id: 'fHot', cls: 'hot', href: 'pHot' },
      ],
      shapes: [
        '<polygon data-part="blower" points="306,214 520,214 520,350 306,350"/>',
        '<polygon data-part="evap" points="170,342 546,342 546,580 170,580"/>',
        '<polygon data-part="pan" points="166,580 576,580 576,720 166,720"/>',
        '<polygon data-part="board" points="680,206 850,206 850,300 680,300"/>',
        '<polygon data-part="compressor" points="678,326 856,326 856,498 678,498"/>',
        '<polygon data-part="relay" points="728,498 832,498 832,592 728,592"/>',
        '<polygon data-part="drier" points="776,614 950,614 950,672 776,672"/>',
        '<polygon data-part="confan" points="870,300 1046,300 1046,560 870,560"/>',
        '<polygon data-part="condenser" points="1046,210 1172,250 1172,640 1046,650"/>',
      ].join('\n'),
      anchor: {
        blower: [413, 282], evap: [358, 461], pan: [371, 650], board: [765, 253], compressor: [767, 412], relay: [780, 545],
        drier: [863, 643], confan: [958, 430], condenser: [1109, 440],
      },
    },
  ],
  controls: { start: 'Run it', steam: 'Cellar too warm', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Cold air' },
    { cls: 'h', text: 'Heat out' },
  ],
  idle: 'Tap any part on either picture, or run it and follow the cold air into the cellar and the heat out the back.',
  lead: 'Two walk-throughs: how a cellar unit holds 55°F and the right humidity, and the order our techs check a cellar that runs warm.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see two parts after years of nonstop running.',
  },
  scale: {
    part: 'evap',
    on: 'Years-later mode: tap the evaporator coil or the condensate pan to see good next to years of use.',
    off: 'Back to a healthy cellar unit.',
  },
  negParts: ['evap', 'pan'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    evap: 'An evaporator buried in ice. No air gets through and the cellar warms.',
    pan: 'A pan full of slime with a clogged drain. Water ends up on the cellar floor.',
  },
  parts: {
    unit: {
      c: 'Cooling · technician',
      n: 'Through-wall cooling unit',
      b: 'A self-contained refrigeration unit: cold side in the cellar, hot side in the room behind.',
      w: 'Through-wall unit work typically $250 to $650.',
    },
    drain: {
      c: 'Drain · you can check',
      n: 'Condensate drain',
      b: 'Carries the water the unit pulls out of the air.',
      w: 'Clogged or kinked, the water backs up and drips. Condensate pump $220 to $380.',
    },
    display: {
      c: 'Controls · you can check',
      n: 'Temperature and humidity display',
      b: 'Shows what the cellar is actually doing.',
      w: 'Aim for about 55°F and 50 to 70 percent humidity. A drifting sensor $260 to $420.',
    },
    racks: {
      c: 'Load · you can check',
      n: 'Racks',
      b: 'Hold the collection.',
      w: 'Keep bottles from blocking the unit\'s supply and return grilles.',
    },
    walls: {
      c: 'Envelope · you can check',
      n: 'Walls and insulation',
      b: 'Insulation and a vapor barrier keep heat and moisture out.',
      w: 'A cellar without them makes any unit run nonstop. We check the room as well as the machine.',
    },
    door: {
      c: 'Envelope · you can check',
      n: 'Cellar door',
      b: 'An exterior-grade, gasketed door.',
      w: 'A door left ajar or with a worn gasket lets warm, humid air in.',
    },
    sweep: {
      c: 'Envelope · you can check',
      n: 'Door sweep and gasket',
      b: 'Seals the gap at the bottom and sides of the door.',
      w: 'Missing or torn: the unit runs longer and humidity swings.',
    },
    blower: {
      c: 'Cold · technician',
      n: 'Evaporator blower',
      b: 'Pushes cellar air across the cold coil.',
      w: 'Worn bearings or a stalled motor: the coil ices and the cellar warms. Fan motor $280 to $520.',
    },
    evap: {
      c: 'Cold · technician',
      n: 'Evaporator coil',
      b: 'The cold coil on the cellar side; it also pulls moisture out of the air.',
      w: 'Iced over: airflow, low refrigerant or a defrost problem. Never chip the ice.',
    },
    pan: {
      c: 'Drain · you can check',
      n: 'Condensate pan',
      b: 'Catches the water off the evaporator.',
      w: 'Slime clogs the drain fitting and the pan overflows.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Control board',
      b: 'Reads the sensors and runs the compressor, fans and defrost.',
      w: 'Wrong readings or nothing running after a power event. Board replacement $320 to $640.',
    },
    compressor: {
      c: 'Sealed system · technician',
      n: 'Compressor',
      b: 'Pumps refrigerant between the two coils.',
      w: 'Checked last. Compressor replacement $900 to $2,500; leak detection $180 to $280, recovery and recharge $400 to $900. EPA 608 work.',
    },
    relay: {
      c: 'Starting · technician',
      n: 'Start relay',
      b: 'Helps the compressor start.',
      w: 'Clicking and no cooling: tested before the compressor.',
    },
    drier: {
      c: 'Sealed system · technician',
      n: 'Filter drier',
      b: 'Catches moisture in the refrigerant.',
      w: 'Replaced any time the sealed system is opened.',
    },
    confan: {
      c: 'Heat · technician',
      n: 'Condenser fan',
      b: 'Pushes the heat out of the back of the unit.',
      w: 'Stopped, the compressor overheats and trips. Fan motor $280 to $520.',
    },
    condenser: {
      c: 'Heat · you can check',
      n: 'Condenser coil',
      b: 'Dumps the heat into the room behind the cellar.',
      w: 'Dust on the coil or a hot, closed room behind it: long run times. Cleaning $185 to $250.',
    },
  },
  brew: [
    {
      t: `The ${t('board', 'board')} sees the cellar warm and starts the ${t('compressor', 'compressor')} with the ${t('relay', 'relay')}.`,
      cool: ['board', 'relay', 'compressor'], view: 'unit',
      s: 'A healthy cellar runs in short cycles.',
    },
    {
      t: `The ${t('blower', 'blower')} pushes cellar air across the ${t('evap', 'evaporator')}, which cools it and pulls out moisture.`,
      sc: 'An iced coil: no air, warm cellar.',
      cool: ['blower', 'evap'], flows: ['fIn'], view: 'unit',
      s: 'The water drips into the pan.',
    },
    {
      t: `The heat goes out through the ${t('condenser', 'condenser')} and the ${t('confan', 'fan')} into the room behind.`,
      glow: ['condenser', 'confan'], flows: ['fHot'], view: 'unit',
      s: 'That room has to be able to take it.',
    },
    {
      t: `Cold air comes out of the ${t('unit', 'unit')}; the ${t('door', 'door')}, ${t('sweep', 'sweep')} and ${t('walls', 'walls')} hold it in.`,
      sc: 'A clogged drain: water on the floor.',
      cool: ['unit', 'door', 'sweep', 'walls', 'display', 'drain'], flows: ['fCold'], view: 'cellar',
      s: 'About 55°F, steady humidity.',
    },
  ],
  steam: [
    {
      t: `First the ${t('display', 'display')} against a separate thermometer, and the ${t('door', 'door')} and ${t('sweep', 'sweep')}.`,
      glow: ['display', 'door', 'sweep'], view: 'cellar',
      s: 'Equipment or envelope? We check both.',
    },
    {
      t: `Then the ${t('condenser', 'condenser')} and the room behind the unit.`,
      glow: ['condenser', 'confan'], view: 'unit',
      s: 'A hot, closed room behind kills capacity.',
    },
    {
      t: `Then the ${t('blower', 'blower')}, the ${t('evap', 'evaporator')} and the ${t('pan', 'drain')}.`,
      glow: ['blower', 'evap', 'pan'], view: 'unit',
      s: 'Ice on the coil points here.',
    },
    {
      t: `Last the ${t('board', 'board')}, the ${t('relay', 'relay')} and the ${t('compressor', 'sealed system')}.`,
      glow: ['board', 'relay', 'compressor'], view: 'unit',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Cellar at 55°F. Tap any part, or see how we check one that runs warm.',
    brewsc: 'That is a cellar unit after years of nonstop running. Turn the mode off to compare.',
    steam: 'Envelope, condenser, airflow and drain, then the sealed system. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your cellar is doing. Red is what we check first, blue is next.',
    items: {
      warm: {
        t: 'Cellar too warm',
        s: ['condenser', 'confan', 'blower', 'compressor'],
        u: 'Heat not leaving, air not moving, or the sealed system.',
        c: 'Feel the air from the back of the unit; it should be warm.',
      },
      nonstop: {
        t: 'Unit runs nonstop',
        s: ['door', 'sweep', 'walls', 'condenser'],
        u: 'Warm air getting in, or heat not leaving.',
        c: 'Check the door closes tight and the sweep touches the floor.',
      },
      humid: {
        t: 'Humidity too high or too low',
        s: ['evap', 'display', 'walls'],
        u: 'A unit running too long or too short, a sensor, or the envelope.',
        c: 'Compare the display with a separate hygrometer.',
      },
      water: {
        t: 'Water dripping',
        s: ['pan', 'drain'],
        u: 'A clogged drain or a failed condensate pump.',
        c: 'Look at the drain tube for kinks.',
      },
      ice: {
        t: 'Ice on the unit',
        s: ['evap', 'blower'],
        u: 'Airflow problem or low refrigerant.',
        c: 'Turn the unit off and let it melt; don\'t chip it.',
      },
      noise: {
        t: 'Loud or rattling',
        s: ['blower', 'confan', 'compressor'],
        u: 'Worn fan bearings or a loose mount.',
        c: 'Note whether the noise is on the cellar side or the back.',
      },
    },
  },
};
