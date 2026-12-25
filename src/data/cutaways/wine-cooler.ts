// Built-in undercounter dual-zone wine cooler (compressor type). Two generated pictures: the cabinet
// with the glass door open (served x 100–1000, y 60–1000) and the machine compartment with the back
// panel off (1200 grid, served x 30–1180, y 180–780). Prices are parts-and-labor ranges from our wine
// cooler pages, the higher range where two pages differ (owner ruling 2026-12-23); $89 diagnostic.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const wineCooler: CutawayData = {
  slug: 'wine-cooler',
  scope: 'wcl',
  imgPrefix: 'wine-cooler',
  figLabel: 'FIG. 01 · Built-in dual-zone wine cooler: the cabinet with the door open, and the machine compartment with the back panel off',
  views: [
    {
      key: 'cabinet', label: 'Door open',
      alt: 'A built-in undercounter dual-zone wine cooler with the glass door open: a digital touch panel with two temperature readouts at the top, a round fan grille on the back wall, wooden-front pull-out racks holding wine bottles with one rack slid out, a divider between the zones, a black gasket around the glass door, and a louvered toe-kick grille at the bottom.',
      baseImage: '/images/guides/wine-cooler/cutaway-cabinet',
      baseSize: [1350, 1410],
      viewBox: [100, 60, 900, 940],
      hidden: [
        { id: 'pAir', d: 'M270,280 C330,380 380,520 400,760' },
        { id: 'pVent', d: 'M260,940 C330,900 450,890 560,920' },
      ],
      flows: [
        { id: 'fAir', cls: 'cold', href: 'pAir' },
        { id: 'fVent', cls: 'hot', href: 'pVent' },
      ],
      shapes: [
        '<polygon data-part="panel" points="300,160 460,160 460,196 300,196"/>',
        '<polygon data-part="fan" points="234,224 306,224 306,288 234,288"/>',
        '<polygon data-part="racks" points="150,548 690,550 690,580 150,582"/>',
        '<polygon data-part="divider" points="150,412 580,412 580,446 150,446"/>',
        '<polygon data-part="gasket" points="604,140 640,130 640,846 604,800"/>',
        '<polygon data-part="door" points="640,130 940,74 940,980 640,846"/>',
        '<polygon data-part="grille" points="150,830 590,830 590,940 150,940"/>',
        '<polygon data-part="light" points="200,182 512,182 512,222 200,222"/>',
      ].join('\n'),
      anchor: {
        panel: [380, 178], fan: [270, 256], racks: [420, 565], divider: [365, 429], gasket: [622, 480],
        door: [790, 520], grille: [370, 885], light: [356, 202],
      },
    },
    {
      key: 'machine', label: 'Machine compartment · back off',
      alt: 'The machine compartment of an undercounter wine cooler with the back panel off: a control board box at the left, a copper capillary coil and filter drier, a black compressor with a start relay box on its side, a condenser coil with a small fan at the right, and a white drain pan under the compressor.',
      baseImage: '/images/guides/wine-cooler/cutaway-machine',
      baseSize: [1725, 900],
      viewBox: [30, 180, 1150, 600],
      hidden: [
        { id: 'pHeat', d: 'M640,440 C720,420 780,400 880,400' },
      ],
      flows: [
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
      ],
      shapes: [
        '<polygon data-part="board" points="156,300 274,300 274,552 156,552"/>',
        '<polygon data-part="drier" points="334,236 390,236 390,396 334,396"/>',
        '<polygon data-part="relay" points="416,388 534,388 534,556 416,556"/>',
        '<polygon data-part="compressor" points="500,318 732,318 732,582 500,582"/>',
        '<polygon data-part="confan" points="752,286 870,286 870,480 752,480"/>',
        '<polygon data-part="condenser" points="870,236 992,236 992,566 870,566"/>',
        '<polygon data-part="pan" points="470,560 1006,560 1006,666 470,666"/>',
      ].join('\n'),
      anchor: {
        board: [215, 426], drier: [362, 316], relay: [475, 472], compressor: [616, 450], confan: [811, 383],
        condenser: [931, 401], pan: [738, 613],
      },
    },
  ],
  controls: { start: 'Run it', steam: 'Not cooling', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Cold air' },
    { cls: 'h', text: 'Heat out' },
  ],
  idle: 'Tap any part on either picture, or run it and follow the cold air past the bottles and the heat out through the toe-kick.',
  lead: 'Two walk-throughs: how a wine cooler holds a steady temperature, and the order our techs check one that is running warm.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see three parts after years of use.',
  },
  scale: {
    part: 'gasket',
    on: 'Years-later mode: tap the door gasket, the fan or the condenser to see good next to years of use.',
    off: 'Back to a healthy wine cooler.',
  },
  negParts: ['gasket', 'fan', 'condenser'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    gasket: 'A cracked, flattened gasket. Warm, humid air gets in all day.',
    fan: 'Frost around the evaporator fan. Air stops moving and the zones drift.',
    condenser: 'A condenser packed with dust and pet hair. The compressor runs hot and long.',
  },
  parts: {
    panel: {
      c: 'Controls · you can check',
      n: 'Touch panel and display',
      b: 'Sets each zone and shows its temperature.',
      w: 'Blank or unresponsive: the display board, $320 to $480. Check the setpoint first.',
    },
    fan: {
      c: 'Cold · technician',
      n: 'Evaporator fan',
      b: 'Moves cold air from the evaporator past the bottles.',
      w: 'Silent, ticking or iced: the zone warms and the temperature swings. $320 to $480.',
    },
    racks: {
      c: 'Load · you can check',
      n: 'Racks',
      b: 'Hold the bottles. Air has to pass between them.',
      w: 'Bottles jammed against the back wall block the fan.',
    },
    divider: {
      c: 'Zones · technician',
      n: 'Zone divider',
      b: 'Separates the two zones; a damper or second fan sets each.',
      w: 'One zone right, the other wrong: the damper or a zone sensor. Damper $280 to $420, NTC sensor $260 to $340.',
    },
    gasket: {
      c: 'Seal · you can check',
      n: 'Door gasket',
      b: 'Magnetic seal around the glass door.',
      w: 'Cracked or flat: warm air, frost and swings. $340 to $480.',
    },
    door: {
      c: 'Seal · you can check',
      n: 'Glass door',
      b: 'Insulated, often UV-filtered glass.',
      w: 'Fog or condensation between the panes means the seal failed.',
    },
    grille: {
      c: 'Airflow · you can check',
      n: 'Toe-kick grille',
      b: 'A built-in model breathes through the front.',
      w: 'Blocked by a rug or dust, the condenser can\'t shed heat. Built-ins need a clear grille.',
    },
    light: {
      c: 'Light · you can check',
      n: 'LED light',
      b: 'Low-heat lighting for the bottles.',
      w: 'Left on all the time it adds a little heat.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Control board',
      b: 'Reads the zone sensors and runs the compressor and fans.',
      w: 'No cooling, no fan, odd behavior after a power surge. Main board $460 to $680.',
    },
    drier: {
      c: 'Sealed system · technician',
      n: 'Filter drier and capillary',
      b: 'Clean the refrigerant and meter it into the evaporator.',
      w: 'Replaced any time the sealed system is opened. Leak repair $385 to $785.',
    },
    relay: {
      c: 'Starting · technician',
      n: 'Start relay and capacitor',
      b: 'Help the compressor start.',
      w: 'Clicking every few minutes and no cooling. Tested before the compressor, $280 to $400.',
    },
    compressor: {
      c: 'Sealed system · technician',
      n: 'Compressor',
      b: 'Pumps refrigerant through the system.',
      w: 'Checked last. Replacement $900 to $1,400; on an older unit we talk repair versus replace. EPA 608 work.',
    },
    confan: {
      c: 'Heat · technician',
      n: 'Condenser fan',
      b: 'Pulls air through the condenser coil and out the front.',
      w: 'Stopped, the compressor overheats and the cabinet warms. Fan motor $320 to $480.',
    },
    condenser: {
      c: 'Heat · you can check',
      n: 'Condenser coil',
      b: 'Gets rid of the heat pulled out of the cabinet.',
      w: 'Dust and pet hair are the usual cause of a warm unit. Cleaning $120 to $180.',
    },
    pan: {
      c: 'Drain · you can check',
      n: 'Drain pan',
      b: 'Catches defrost water so it can evaporate.',
      w: 'Water on the floor: a blocked drain tube or a cracked pan.',
    },
  },
  brew: [
    {
      t: `The ${t('board', 'board')} calls for cold and the ${t('compressor', 'compressor')} starts with the ${t('relay', 'start relay')}.`,
      cool: ['board', 'relay', 'compressor'], view: 'machine',
      s: 'The condenser fan starts with it.',
    },
    {
      t: `The ${t('fan', 'evaporator fan')} moves cold air past the ${t('racks', 'racks')}, and the ${t('divider', 'divider')} splits the zones.`,
      sc: 'An iced fan: one zone drifts warm.',
      cool: ['fan', 'racks', 'divider', 'panel'], flows: ['fAir'], view: 'cabinet',
      s: 'Slow, gentle air. Wine hates swings.',
      ssc: 'The bottom racks warm first.',
    },
    {
      t: `The heat leaves through the ${t('condenser', 'condenser')} and the ${t('confan', 'fan')}, out the ${t('grille', 'toe-kick')}.`,
      sc: 'A dusty condenser: long run times.',
      glow: ['condenser', 'confan'], flows: ['fHeat'], view: 'machine',
      s: 'Clean coil, short run times.',
    },
    {
      t: `The ${t('gasket', 'gasket')} and the ${t('door', 'glass door')} hold the cold and the humidity in.`,
      sc: 'A cracked gasket: frost and swings.',
      cool: ['gasket', 'door', 'grille'], flows: ['fVent'], view: 'cabinet',
      s: 'Steady temperature, steady humidity.',
    },
  ],
  steam: [
    {
      t: `First the ${t('panel', 'setpoint')} and a thermometer on a middle ${t('racks', 'rack')}.`,
      glow: ['panel', 'racks'], view: 'cabinet',
      s: 'Write down what it reads.',
    },
    {
      t: `Then the ${t('grille', 'toe-kick')} and the ${t('condenser', 'condenser')}.`,
      glow: ['condenser', 'confan'], view: 'machine',
      s: 'Most warm wine coolers end here.',
    },
    {
      t: `Then the ${t('fan', 'evaporator fan')} and the ${t('gasket', 'gasket')}.`,
      glow: ['fan', 'gasket', 'divider'], view: 'cabinet',
      s: 'Frost on the back wall points here.',
    },
    {
      t: `Last the ${t('relay', 'relay')}, the ${t('board', 'board')} and the ${t('compressor', 'sealed system')}.`,
      glow: ['relay', 'board', 'compressor'], view: 'machine',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Both zones holding. Tap any part, or see how we check one that is running warm.',
    brewsc: 'That is a wine cooler after years of use. Turn the mode off to compare.',
    steam: 'Setpoint, condenser, fan and gasket, then the sealed system. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your wine cooler is doing. Red is what we check first, blue is next.',
    items: {
      warm: {
        t: 'Running warm',
        s: ['condenser', 'confan', 'fan', 'compressor'],
        u: 'A dusty condenser, a stopped fan, or the sealed system.',
        c: 'Check the toe-kick grille is clear.',
      },
      zone: {
        t: 'One zone wrong',
        s: ['divider', 'fan', 'board'],
        u: 'A zone sensor, the damper or that zone\'s fan.',
        c: 'Compare a thermometer in each zone.',
      },
      swing: {
        t: 'Temperature swings',
        s: ['gasket', 'fan', 'board'],
        u: 'Warm air getting in, or air not moving.',
        c: 'Close the door on a dollar bill; it should hold.',
      },
      click: {
        t: 'Clicks, won\'t cool',
        s: ['relay', 'compressor'],
        u: 'The compressor tries to start and trips.',
        c: 'Note how often it clicks.',
      },
      noise: {
        t: 'Loud or rattling',
        s: ['confan', 'fan', 'compressor'],
        u: 'A worn fan motor or a blade hitting ice.',
        c: 'Note whether the noise is inside or at the bottom.',
      },
      frost: {
        t: 'Frost or water inside',
        s: ['gasket', 'fan', 'pan'],
        u: 'Humid air getting in, or a blocked drain.',
        c: 'Look at the gasket and the back wall.',
      },
    },
  },
};
