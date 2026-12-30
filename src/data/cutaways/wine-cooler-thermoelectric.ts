// Freestanding thermoelectric (Peltier) wine cooler, Wine Enthusiast Silent class.
// Two generated pictures: the front with the door open and the back with the cover and the hot-side
// heat sink off. Prices from /brands/wine-enthusiast-wine-cooler/ and the compressor wine cooler guide;
// module labor as on /price-list/wine-cooler-repair-cost/; the power supply has no published range. $89 diagnostic.
// Room limit: Wine Enthusiast 12- and 18-bottle manuals (77°F maximum, below 75°F recommended).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const wineCoolerThermoelectric: CutawayData = {
  slug: 'wine-cooler-thermoelectric',
  scope: 'wct',
  imgPrefix: 'wine-cooler-thermoelectric',
  figLabel: 'FIG. 01 · Thermoelectric wine cooler: the front with the door open, and the back with the cover off',
  views: [
    {
      key: 'front', label: 'Front · door open',
      alt: 'A small black freestanding thermoelectric wine cooler with its glass door open: a touch panel and an LED light at the top, a small black fan on a finned aluminum cold plate on the back wall, a temperature sensor on a wire, chrome shelves with wine bottles, a drip tray and adjustable feet.',
      baseImage: '/images/guides/wine-cooler-thermoelectric/cutaway-front',
      baseSize: [990, 1545],
      viewBox: [80, 76, 660, 1030],
      hidden: [{ id: 'pCold', d: 'M490,400 C480,500 490,620 490,840' }],
      flows: [{ id: 'fCold', cls: 'cold', href: 'pCold' }],
      shapes: [
        '<polygon data-part="door" points="92,88 128,90 130,1086 92,1086"/>',
        '<polygon data-part="door" points="150,136 246,176 246,950 150,1004"/>',
        '<polygon data-part="gasket" points="250,150 284,160 284,975 250,985"/>',
        '<polygon data-part="panel" points="298,194 690,194 690,234 298,234"/>',
        '<polygon data-part="light" points="388,238 598,238 598,252 388,252"/>',
        '<polygon data-part="coldsink" points="404,296 576,296 576,412 404,412"/>',
        '<polygon data-part="infan" points="452,316 526,316 526,392 452,392"/>',
        '<polygon data-part="sensor" points="604,276 636,276 636,334 604,334"/>',
        '<polygon data-part="racks" points="306,498 678,498 678,572 306,572"/>',
        '<polygon data-part="racks" points="306,588 678,588 678,672 306,672"/>',
        '<polygon data-part="racks" points="306,680 678,680 678,774 306,774"/>',
        '<polygon data-part="tray" points="302,874 686,874 686,940 302,940"/>',
        '<polygon data-part="feet" points="266,984 306,984 306,1018 266,1018"/>',
        '<polygon data-part="feet" points="680,984 716,984 716,1018 680,1018"/>',
      ].join('\n'),
      anchor: {
        door: [198, 560], gasket: [267, 560], panel: [494, 214], light: [493, 245], coldsink: [425, 354], infan: [489, 354],
        sensor: [620, 304], racks: [492, 630], tray: [494, 908], feet: [286, 1001],
      },
    },
    {
      key: 'back', label: 'Back · cover off',
      alt: 'The back of a thermoelectric wine cooler with its cover off: white foam insulation with a square white Peltier module on an aluminum block, a finned heat sink with copper heat pipes and a black fan pulled aside, a power supply board in a metal tray, a small control board and the power cord.',
      baseImage: '/images/guides/wine-cooler-thermoelectric/cutaway-back',
      baseSize: [1170, 1395],
      viewBox: [128, 100, 780, 930],
      hidden: [{ id: 'pHot', d: 'M745,600 C800,500 830,380 840,200' }],
      flows: [{ id: 'fHot', cls: 'hot', href: 'pHot' }],
      shapes: [
        '<polygon data-part="foam" points="190,158 684,158 684,250 190,250"/>',
        '<polygon data-part="foam" points="190,250 300,250 300,700 190,700"/>',
        '<polygon data-part="block" points="302,252 554,252 554,506 302,506"/>',
        '<polygon data-part="module" points="368,318 488,318 488,434 368,434"/>',
        '<polygon data-part="hotsink" points="660,352 896,474 860,600 736,782 506,662"/>',
        '<polygon data-part="outfan" points="690,472 878,566 780,758 596,656"/>',
        '<polygon data-part="supply" points="190,708 414,708 414,984 190,984"/>',
        '<polygon data-part="board" points="508,768 688,768 688,868 508,868"/>',
        '<polygon data-part="cord" points="534,938 642,938 642,1030 534,1030"/>',
      ].join('\n'),
      anchor: {
        foam: [240, 420], block: [330, 480], module: [428, 376], hotsink: [610, 520], outfan: [742, 604], supply: [302, 846],
        board: [598, 818], cord: [588, 975],
      },
    },
  ],
  controls: { start: 'Run it', steam: 'Wine too warm', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Cold air' },
    { cls: 'h', text: 'Heat out' },
  ],
  idle: 'Tap any part on either picture, or run it and watch the heat go from the bottles to the back of the cooler.',
  lead: 'Two walk-throughs: how a cooler with no compressor makes cold, and the order our techs check one with warm wine.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see two parts after years of dust and heat.',
  },
  scale: {
    part: 'hotsink',
    on: 'Years-later mode: tap the hot-side heat sink or the cooling module to see good next to worn out.',
    off: 'Back to a healthy cooler.',
  },
  negParts: ['hotsink', 'module'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    hotsink: 'Dust and pet hair in the fins. The heat stays at the back, and the wine gets warmer.',
    module: 'Dried-out paste and a cracked module. It still draws power, but it barely cools.',
  },
  parts: {
    door: {
      c: 'Seal · you can check',
      n: 'Glass door',
      b: 'Keeps the cold in and lets you see the labels.',
      w: 'It should close by itself from a small gap. If it doesn\'t, level the cooler first.',
    },
    gasket: {
      c: 'Seal · you can check',
      n: 'Door gasket',
      b: 'The soft magnetic strip around the door.',
      w: 'This cooler has little power to spare, so even a small gap shows. Gasket $340 to $480.',
    },
    panel: {
      c: 'Controls · you can check',
      n: 'Touch panel',
      b: 'Sets the temperature and shows it.',
      w: 'Many lock themselves; look for a key symbol. Dead with the light still working: display board, $320 to $480.',
    },
    light: {
      c: 'Light · you can check',
      n: 'LED light',
      b: 'Lights the bottles.',
      w: 'If the light works, the cooler has power. That is a useful clue.',
    },
    coldsink: {
      c: 'Cold · technician',
      n: 'Cold plate',
      b: 'Metal fins that get cold and cool the air inside.',
      w: 'Covered in frost: the inside fan has stopped, or damp air is getting in. Don\'t scrape it.',
    },
    infan: {
      c: 'Cold · you can listen',
      n: 'Inside fan',
      b: 'Blows air over the cold plate and down to the bottles.',
      w: 'Stopped: cold at the top, warm at the bottom. Fan motor $320 to $480.',
    },
    sensor: {
      c: 'Controls · technician',
      n: 'Temperature sensor',
      b: 'Tells the control how cold the air is.',
      w: 'If the display and your own thermometer disagree by a lot, we test it. Sensor $260 to $340.',
    },
    racks: {
      c: 'Load · you can check',
      n: 'Shelves and bottles',
      b: 'Air has to pass between the bottles.',
      w: 'Eighteen warm bottles at once can take a day or more to cool. Add a few at a time.',
    },
    tray: {
      c: 'Water · you can check',
      n: 'Drip tray',
      b: 'Catches water that drips off the cold plate.',
      w: 'Empty it. If it fills fast, look at the door gasket.',
    },
    feet: {
      c: 'Setup · you can check',
      n: 'Leveling feet',
      b: 'Turn them so the cooler stands level.',
      w: 'A crooked cooler can hum against the floor, and its door may not close.',
    },
    module: {
      c: 'Cold · technician',
      n: 'Cooling module (Peltier)',
      b: 'A thin square. Run power through it and one side gets cold while the other gets hot.',
      w: 'Weak or cracked: fans run, wine stays warm. Labor $150 to $300 plus the module. On a small cooler we may tell you to buy a new one.',
    },
    block: {
      c: 'Cold · technician',
      n: 'Cold block',
      b: 'Carries the cold from the module through the wall to the plate inside.',
      w: 'It has to sit tight against the module, with fresh paste. A gap ruins the cooling.',
    },
    foam: {
      c: 'Cabinet · no service',
      n: 'Insulation',
      b: 'Foam in the walls keeps the room\'s heat out.',
      w: 'Nothing to service. Wet foam around the module tells us damp air got in.',
    },
    hotsink: {
      c: 'Heat · you can check',
      n: 'Hot-side heat sink',
      b: 'Fins that let the heat go into the room.',
      w: 'Dust here is the first thing to look for. Vacuum the back vents with the plug out. Cleaning inside $145 to $185.',
    },
    outfan: {
      c: 'Heat · you can listen',
      n: 'Outside fan',
      b: 'Cools the hot fins.',
      w: 'If it stops, unplug the cooler. The module can overheat. Fan motor $320 to $480.',
    },
    supply: {
      c: 'Electrical · technician',
      n: 'Power supply',
      b: 'Turns wall power into the low voltage the module and fans need.',
      w: 'Everything dead, or cooling that comes and goes. It can hold a charge after unplugging. Priced by model.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Control board',
      b: 'Decides how hard the module works.',
      w: 'Good power coming in, nothing going out to the module. Main board $460 to $680.',
    },
    cord: {
      c: 'Electrical · you can check',
      n: 'Power cord',
      b: 'Brings power in from the outlet.',
      w: 'Try another outlet, with no extension cord. If the plug is hot or brown, stop using it.',
    },
  },
  brew: [
    {
      t: `The ${t('sensor', 'sensor')} says it is too warm, and the ${t('board', 'control board')} sends power to the ${t('module', 'module')}.`,
      cool: ['board', 'module', 'supply'], view: 'back',
      s: 'There is no compressor to start, so you hear no click and no hum.',
    },
    {
      t: `One side of the module gets cold. The ${t('block', 'block')} carries that cold through the wall.`,
      sc: 'Dried paste: the cold gets lost on the way.',
      cool: ['module', 'block'], view: 'back',
      s: 'The other side gets hot at the same time.',
    },
    {
      t: `The ${t('infan', 'inside fan')} blows air over the ${t('coldsink', 'cold plate')} and down to the bottles.`,
      cool: ['coldsink', 'infan', 'racks'], flows: ['fCold'], view: 'front',
      s: 'It is a gentle breeze, so give it time.',
    },
    {
      t: `The heat goes into the ${t('hotsink', 'fins')} at the back, and the ${t('outfan', 'outside fan')} blows it into the room.`,
      sc: 'Dusty fins: the heat stays, and the wine warms up.',
      glow: ['hotsink', 'outfan'], flows: ['fHot'], view: 'back',
      s: 'The warmer the room, the harder this gets.',
    },
  ],
  steam: [
    {
      t: `First the room. Then the ${t('door', 'door')}, the ${t('gasket', 'gasket')} and the setting on the ${t('panel', 'panel')}.`,
      glow: ['door', 'gasket', 'panel'], view: 'front',
      s: 'In an 85-degree room this cooler cannot reach 55.',
    },
    {
      t: `Then both fans: ${t('infan', 'inside')} and ${t('outfan', 'outside')}.`,
      glow: ['infan', 'coldsink'], view: 'front',
      s: 'You should hear two soft fans.',
    },
    {
      t: `Then the ${t('hotsink', 'fins')} at the back.`,
      glow: ['hotsink', 'outfan'], view: 'back',
      s: 'Warm air coming out is good news. It means the module works.',
    },
    {
      t: `Last, a meter on the ${t('supply', 'power supply')}, the ${t('board', 'board')} and the ${t('module', 'module')}.`,
      glow: ['supply', 'board', 'module'], view: 'back',
      s: 'Then we tell you honestly if it is worth fixing.',
    },
  ],
  done: {
    brew: 'Cold bottles in front, warm air at the back. Tap any part, or see how we check one with warm wine.',
    brewsc: 'That is a cooler after years of dust and heat. Turn the mode off to compare.',
    steam: 'Room and door, fans, fins, then the electronics. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your cooler is doing. Red is what we check first, blue is next.',
    items: {
      warm: {
        t: 'Fans run, wine is warm',
        s: ['hotsink', 'module', 'gasket', 'supply'],
        u: 'A hot room, dusty fins, or a tired module.',
        c: 'Measure the room next to the cooler. Take off 20 to 25 degrees. That is its best.',
      },
      nofan: {
        t: 'Light works, no fan sound',
        s: ['outfan', 'infan', 'board'],
        u: 'A stopped fan.',
        c: 'Unplug it until it is fixed. Without the outside fan the module can overheat.',
      },
      dead: {
        t: 'Completely dead',
        s: ['cord', 'supply', 'board'],
        u: 'The outlet, the cord, or the power supply.',
        c: 'Plug a lamp into the same outlet.',
      },
      noise: {
        t: 'It used to be silent',
        s: ['outfan', 'infan', 'feet'],
        u: 'Dust on a fan, a worn fan, or a cooler that is not level.',
        c: 'Listen at the back, then with the door open. That tells you which fan.',
      },
      frost: {
        t: 'Frost or water inside',
        s: ['gasket', 'infan', 'coldsink', 'tray'],
        u: 'Damp air getting in, or the inside fan stopped.',
        c: 'Unplug it, leave the door open overnight and dry it with a towel.',
      },
      off: {
        t: 'Display says 55, feels warmer',
        s: ['sensor', 'infan', 'racks'],
        u: 'The sensor, or air that does not reach the bottom.',
        c: 'Leave a thermometer in a glass of water on the middle shelf overnight.',
      },
    },
  },
};
