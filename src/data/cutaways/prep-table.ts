// Two-door sandwich prep table refrigerator (True TSSU / Turbo Air / Delfield class, side-mounted
// refrigeration). Two generated pictures: the table with the lid up and the doors open (served
// x 0–1024, y 110–1000) and the machine compartment with the grille off (1200 grid, served x 100–1160,
// y 160–880). Prices are labor ranges from our prep table and reach-in pages, the higher range where
// two pages differ (owner ruling 2026-12-23); $120 commercial diagnostic. Logos left as generated.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const prepTable: CutawayData = {
  slug: 'prep-table',
  scope: 'ptb',
  imgPrefix: 'prep-table',
  figLabel: 'FIG. 01 · Sandwich prep table: the lid up and the doors open, and the machine compartment with the grille off',
  views: [
    {
      key: 'table', label: 'Lid up · doors open',
      alt: 'A stainless two-door sandwich prep table with the insulated lid raised over a row of food pans with tomatoes, lettuce, onions and cheese in the cold rail, a white cutting board along the front, the lower doors open showing wire shelves with food containers, and a louvered grille at the lower left.',
      baseImage: '/images/guides/prep-table/cutaway-table',
      baseSize: [1536, 1335],
      viewBox: [0, 110, 1024, 890],
      hidden: [
        { id: 'pRail', d: 'M120,420 C300,400 520,380 760,360' },
        { id: 'pBase', d: 'M700,560 C700,640 690,720 680,780' },
      ],
      flows: [
        { id: 'fRail', cls: 'cold', href: 'pRail' },
        { id: 'fBase', cls: 'cold', href: 'pBase' },
      ],
      shapes: [
        '<polygon data-part="lid" points="10,140 760,144 700,300 30,340"/>',
        '<polygon data-part="rail" points="62,330 790,312 792,368 76,452"/>',
        '<polygon data-part="board" points="46,470 906,386 910,424 62,546"/>',
        '<polygon data-part="shelf" points="470,580 800,572 800,664 470,664"/>',
        '<polygon data-part="gasket" points="820,450 856,450 856,786 820,770"/>',
        '<polygon data-part="door" points="352,532 512,700 512,1000 352,900"/>',
        '<polygon data-part="grille" points="150,806 364,806 364,996 150,996"/>',
      ].join('\n'),
      anchor: {
        lid: [380, 230], rail: [430, 390], board: [480, 470], shelf: [635, 618], gasket: [838, 618], door: [432, 800],
        grille: [257, 901],
      },
    },
    {
      key: 'machine', label: 'Machine compartment · grille off',
      alt: 'The machine compartment of a stainless prep table with the grille off: a black compressor with a small start relay box on a slide-out tray, a condenser fan and finned condenser coil, a blue filter drier on the copper lines, a digital temperature controller at the top right, and a ribbed plastic drain hose running to a floor drain.',
      baseImage: '/images/guides/prep-table/cutaway-machine',
      baseSize: [1590, 1080],
      viewBox: [100, 160, 1060, 720],
      hidden: [
        { id: 'pHeat', d: 'M560,420 C640,380 720,340 860,330' },
        { id: 'pDrain', d: 'M960,560 C940,680 900,780 860,860' },
      ],
      flows: [
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
        { id: 'fDrain', cls: 'vent', href: 'pDrain' },
      ],
      shapes: [
        '<polygon data-part="compressor" points="340,294 566,294 566,542 340,542"/>',
        '<polygon data-part="relay" points="278,432 346,432 346,502 278,502"/>',
        '<polygon data-part="tray" points="146,560 770,560 770,742 146,742"/>',
        '<polygon data-part="confan" points="654,194 802,194 802,472 654,472"/>',
        '<polygon data-part="condenser" points="802,200 916,200 916,556 802,556"/>',
        '<polygon data-part="drier" points="900,364 976,364 976,492 900,492"/>',
        '<polygon data-part="controller" points="980,194 1112,194 1112,276 980,276"/>',
        '<polygon data-part="drain" points="930,520 996,540 900,760 790,880 760,860 880,700"/>',
      ].join('\n'),
      anchor: {
        compressor: [453, 418], relay: [312, 467], tray: [458, 651], confan: [728, 333], condenser: [859, 378],
        drier: [938, 428], controller: [1046, 235], drain: [880, 720],
      },
    },
  ],
  controls: { start: 'Run it', steam: 'Rail running warm', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Cold air' },
    { cls: 'h', text: 'Heat out' },
    { cls: 'v', text: 'Drain' },
  ],
  idle: 'Tap any part on either picture, or run it and follow the cold air to the rail and the base, and the heat out the side.',
  lead: 'Two walk-throughs: how a prep table keeps the pans and the base cold, and the order our techs check a cold rail running warm.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether your staff can check it or it needs a technician. Turn on the years-later mode to see three parts after years of kitchen use.',
  },
  scale: {
    part: 'rail',
    on: 'Years-later mode: tap the cold rail, the drain or the condenser to see good next to years of kitchen use.',
    off: 'Back to a well-kept prep table.',
  },
  negParts: ['rail', 'drain', 'condenser'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    rail: 'Food and sauce in the rail\'s air slot. The cold air can\'t reach the pans.',
    drain: 'A drain line full of slime. Water backs up under the pans and onto the floor.',
    condenser: 'A condenser matted with grease and flour. The compressor runs hot and the whole unit drifts warm.',
  },
  parts: {
    lid: {
      c: 'Seal · staff can check',
      n: 'Lid',
      b: 'Insulated lid over the pans. Closed, it holds the cold in the rail.',
      w: 'Left open through a rush, the pans warm up. A lid that won\'t sit flat: hinges or alignment, labor $120 to $280.',
    },
    rail: {
      c: 'Cold · staff can check',
      n: 'Cold rail and pans',
      b: 'Cold air from the evaporator flows around the pans in the top rail.',
      w: 'Pans full to the brim or sauce in the air slot block the cold. Pans should sit level and full-size, with no gaps. Deep evaporator clean: labor $300 to $640.',
    },
    board: {
      c: 'Work surface · staff can check',
      n: 'Cutting board',
      b: 'The work surface in front of the rail.',
      w: 'A warped board lets warm air into the rail.',
    },
    shelf: {
      c: 'Load · staff can check',
      n: 'Base and shelves',
      b: 'The refrigerated base under the board.',
      w: 'Packed tight to the back, air can\'t circulate.',
    },
    gasket: {
      c: 'Seal · staff can check',
      n: 'Door gaskets',
      b: 'Magnetic seals on the base doors.',
      w: 'Torn, flat or moldy: replace. Labor $225 to $465 per door.',
    },
    door: {
      c: 'Seal · technician',
      n: 'Doors and hinges',
      b: 'Self-closing doors on the base.',
      w: 'A door that sags or won\'t close on its own: hinge repair, labor $225 to $465.',
    },
    grille: {
      c: 'Airflow · staff can check',
      n: 'Front grille',
      b: 'Where the condenser takes in air.',
      w: 'Keep boxes, mats and trash cans away from it.',
    },
    compressor: {
      c: 'Sealed system · technician',
      n: 'Compressor',
      b: 'Pumps refrigerant to the evaporator.',
      w: 'Checked last. Replacement labor $450 to $750; leak repair and recharge $350 to $640. EPA 608 work.',
    },
    relay: {
      c: 'Starting · technician',
      n: 'Start relay',
      b: 'Helps the compressor start.',
      w: 'Clicking and no cooling: tested before the compressor. Labor $250 to $520.',
    },
    tray: {
      c: 'Access · technician',
      n: 'Slide-out tray',
      b: 'The whole machine slides out on rails for service.',
      w: 'Lets us reach everything without moving the table.',
    },
    confan: {
      c: 'Heat · technician',
      n: 'Condenser fan',
      b: 'Pulls air through the condenser coil.',
      w: 'Stopped or slow, the compressor overheats. Labor $300 to $580.',
    },
    condenser: {
      c: 'Heat · staff can check',
      n: 'Condenser coil',
      b: 'Gets rid of the heat pulled out of the rail and the base.',
      w: 'Grease and flour clog it fast near a line. Many kitchens brush it monthly with the unit off. Cleaning labor $300 to $640.',
    },
    drier: {
      c: 'Sealed system · technician',
      n: 'Filter drier',
      b: 'Catches moisture in the refrigerant.',
      w: 'Replaced any time the sealed system is opened.',
    },
    controller: {
      c: 'Controls · technician',
      n: 'Temperature controller',
      b: 'Reads the temperature and runs the compressor and defrost.',
      w: 'Wrong setpoint or a dead sensor. Thermostat or controller labor $250 to $520.',
    },
    drain: {
      c: 'Drain · staff can check',
      n: 'Drain line',
      b: 'Carries defrost water to the floor drain.',
      w: 'Water under the pans or on the floor: a clogged or badly pitched line. Clearing plus repitch labor $250 to $520.',
    },
  },
  brew: [
    {
      t: `The ${t('controller', 'controller')} calls for cold and the ${t('compressor', 'compressor')} starts on its ${t('tray', 'tray')}.`,
      cool: ['controller', 'relay', 'compressor', 'tray'], view: 'machine',
      s: 'The condenser fan starts with it.',
    },
    {
      t: `Cold air flows up around the pans in the ${t('rail', 'cold rail')}, under the ${t('lid', 'lid')}.`,
      sc: 'Food in the air slot: the pans run warm.',
      cool: ['rail', 'lid', 'board'], flows: ['fRail'], view: 'table',
      s: 'Close the lid between rushes.',
      ssc: 'The top pans drift first.',
    },
    {
      t: `The base below stays cold too, behind the ${t('gasket', 'gaskets')}.`,
      cool: ['shelf', 'gasket', 'door'], flows: ['fBase'], view: 'table',
      s: 'Every door swing lets warm air in.',
    },
    {
      t: `The heat leaves through the ${t('condenser', 'condenser')} and the ${t('confan', 'fan')}, and defrost water goes down the ${t('drain', 'drain')}.`,
      sc: 'A greasy condenser and a slimy drain.',
      glow: ['condenser', 'confan', 'drain'], flows: ['fHeat', 'fDrain'], view: 'machine',
      s: 'Clean coil, clear drain.',
    },
  ],
  steam: [
    {
      t: `First the ${t('rail', 'rail')}: pans level and not overfilled, the air slot clean, the ${t('lid', 'lid')} closed between rushes.`,
      glow: ['rail', 'lid'], view: 'table',
      s: 'Most warm-rail calls start here.',
    },
    {
      t: `Then the ${t('condenser', 'condenser')} and the ${t('grille', 'grille')}.`,
      glow: ['condenser', 'confan'], view: 'machine',
      s: 'Grease and flour clog it fast.',
    },
    {
      t: `Then the evaporator, the ${t('drain', 'drain')} and the ${t('gasket', 'gaskets')}.`,
      glow: ['drain', 'gasket'], view: 'table',
      s: 'A deep clean often fixes the rail.',
    },
    {
      t: `Last the ${t('controller', 'controller')}, the ${t('relay', 'relay')} and the ${t('compressor', 'sealed system')}.`,
      glow: ['controller', 'relay', 'compressor'], view: 'machine',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Rail and base holding temperature. Tap any part, or see how we check a rail running warm.',
    brewsc: 'That is a prep table after years of kitchen use. Turn the mode off to compare.',
    steam: 'Rail, condenser, drain and gaskets, then the controls. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your prep table is doing. Red is what we check first, blue is next.',
    items: {
      rail: {
        t: 'Cold rail warm, base fine',
        s: ['rail', 'lid', 'board'],
        u: 'Overfilled pans, a blocked air slot, or an iced evaporator.',
        c: 'Check the pans sit level and the lid closes.',
      },
      both: {
        t: 'Everything warm',
        s: ['condenser', 'confan', 'compressor'],
        u: 'A dirty condenser, a stopped fan, or the sealed system.',
        c: 'Check the grille is clear and the fan is turning.',
      },
      water: {
        t: 'Water under the pans or on the floor',
        s: ['drain'],
        u: 'A clogged or badly pitched drain line.',
        c: 'Look at the drain hose for kinks and slime.',
      },
      runs: {
        t: 'Runs all the time',
        s: ['condenser', 'gasket', 'lid'],
        u: 'Heat not leaving, or warm air getting in.',
        c: 'Close the lid and the doors; watch the run time.',
      },
      click: {
        t: 'Clicks, won\'t cool',
        s: ['relay', 'compressor'],
        u: 'The compressor tries to start and trips.',
        c: 'Note how often it clicks.',
      },
      door: {
        t: 'Door won\'t close',
        s: ['door', 'gasket'],
        u: 'A sagging hinge or a torn gasket.',
        c: 'Lift the door slightly and see if it seals.',
      },
    },
  },
};
