// Frigidaire upright frost-free freezer (FFFU / FFUE stand-up family; chest FFFH models are manual
// defrost and covered in the page text). Two generated pictures: the front with the door open and the
// back interior cover off (served x 230–965, y 70–1000) showing the electronic control at the top, the
// evaporator fan above the coil, the defrost thermostat clipped to the tubing, the evaporator, the
// defrost heater along its bottom and the drain trough; and the lower back with the cover off (served
// x 90–900, y 300–830): drain pan, compressor with start relay, condenser fan and coil, power cord.
// Prices at the higher of our freezer-repair hub and frigidaire-freezer-repair pages (owner ruling
// 2026-12-23). Logos left as generated (owner ruling 2026-12-24).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const frigidaireFreezer: CutawayData = {
  slug: 'frigidaire-freezer',
  scope: 'ffz',
  imgPrefix: 'frigidaire-freezer',
  figLabel: 'FIG. 01 · Frigidaire upright freezer with the back cover off, and the machine compartment',
  views: [
    {
      key: 'front', label: 'Front · back cover off',
      alt: 'A white upright freezer in a garage with the door open and the rear interior cover removed: a small digital control panel reading 0°F at the top, a round black evaporator fan above a lightly frosted aluminum evaporator coil, a defrost thermostat clipped to the tubing at the upper right, a heater tube along the bottom of the coil and a white drain trough under it, wire shelf racks on both sides, the door with its gasket at the right and a vent grille at the bottom.',
      baseImage: '/images/guides/frigidaire-freezer/cutaway-front',
      baseSize: [1103, 1395],
      viewBox: [230, 70, 735, 930],
      hidden: [
        { id: 'pCold', d: 'M474,270 C400,240 330,250 320,330 C310,430 330,560 420,690' },
        { id: 'pMelt', d: 'M474,628 C476,645 478,656 478,670' },
      ],
      flows: [
        { id: 'fCold', cls: 'cold', href: 'pCold' },
        { id: 'fMelt', cls: 'hot', href: 'pMelt' },
      ],
      shapes: [
        '<polygon data-part="controls" points="374,84 526,84 526,114 374,114"/>',
        '<polygon data-part="fan" points="398,200 550,200 550,340 398,340"/>',
        '<polygon data-part="dthermo" points="574,210 616,210 616,348 574,348"/>',
        '<polygon data-part="evaporator" points="340,360 606,360 606,612 340,612"/>',
        '<polygon data-part="heater" points="340,612 608,612 608,640 340,640"/>',
        '<polygon data-part="drain" points="330,642 626,642 626,684 330,684"/>',
        '<polygon data-part="shelves" points="282,262 330,262 330,702 282,702"/>',
        '<polygon data-part="shelves" points="620,262 652,262 652,702 620,702"/>',
        '<polygon data-part="gasket" points="652,96 692,96 692,890 652,890"/>',
        '<polygon data-part="door" points="694,110 910,110 910,990 694,990"/>',
        '<polygon data-part="grille" points="278,876 650,876 650,910 278,910"/>',
      ].join('\n'),
      anchor: {
        controls: [450, 99], fan: [474, 270], dthermo: [595, 280], evaporator: [473, 486], heater: [474, 626],
        drain: [478, 663], shelves: [306, 480], gasket: [672, 500], door: [800, 560], grille: [464, 893],
      },
    },
    {
      key: 'machine', label: 'Back · machine compartment',
      alt: 'The lower back of a white upright freezer pulled from a garage wall with the cover off: a white plastic drain pan with a drain tube coming down into it, a black compressor below it with a start relay on its side, a condenser fan in a metal guard, a black wire condenser coil at the right, copper tubing and a coiled power cord.',
      baseImage: '/images/guides/frigidaire-freezer/cutaway-machine',
      baseSize: [1215, 795],
      viewBox: [90, 300, 810, 530],
      hidden: [
        { id: 'pHot', d: 'M560,560 C600,590 690,640 790,560 C810,520 800,450 790,400' },
        { id: 'pAir', d: 'M800,530 C760,530 720,530 680,530 C650,530 620,530 600,530' },
        { id: 'pDrop', d: 'M562,330 C562,345 562,360 562,378' },
      ],
      flows: [
        { id: 'fHot', cls: 'hot', href: 'pHot' },
        { id: 'fAir', cls: 'vent', href: 'pAir' },
        { id: 'fDrop', cls: 'hot', href: 'pDrop' },
      ],
      shapes: [
        '<polygon data-part="drainpan" points="296,366 622,366 622,502 296,502"/>',
        '<polygon data-part="compressor" points="358,502 562,502 562,690 358,690"/>',
        '<polygon data-part="relay" points="462,590 542,590 542,664 462,664"/>',
        '<polygon data-part="condfan" points="596,426 762,426 762,632 596,632"/>',
        '<polygon data-part="condenser" points="762,348 832,348 832,676 762,676"/>',
        '<polygon data-part="cord" points="440,668 664,668 664,758 440,758"/>',
      ].join('\n'),
      anchor: {
        drainpan: [459, 434], compressor: [420, 560], relay: [502, 627], condfan: [679, 529],
        condenser: [797, 512], cord: [552, 713],
      },
    },
  ],
  controls: { start: 'Run it', steam: 'Ice on the freezer floor', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Cold air' },
    { cls: 'h', text: 'Heat and melt water' },
    { cls: 'v', text: 'Airflow at the back' },
  ],
  idle: 'Tap any part on either picture, or run it and follow the cold from the coil behind the back cover out to the shelves.',
  lead: 'Two walk-throughs: how a frost-free upright freezer stays at 0°F and clears its own frost, and the frozen drain behind most "ice on the freezer floor" calls.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years in a hot garage.',
  },
  scale: {
    part: 'evaporator',
    on: 'Years-later mode: tap the condenser, the evaporator, the drain or the door gasket to see good next to years without care.',
    off: 'Back to a well-kept freezer.',
  },
  negParts: ['condenser', 'evaporator', 'drain', 'gasket'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    condenser: 'A condenser and fan buried in garage dust and lint. The heat can\'t get out, the compressor runs nonstop and the freezer warms.',
    evaporator: 'An evaporator locked in solid ice. No air passes, the fan stalls, and the top shelves warm first.',
    drain: 'A drain trough frozen over its hole. The next defrost has nowhere to go, so the water freezes on the floor of the freezer.',
    gasket: 'A gasket torn at the corner, flattened and spotted with mold. Damp air leaks in, frost grows on the shelves and the compressor never rests.',
  },
  parts: {
    controls: {
      c: 'Controls · technician',
      n: 'Electronic control',
      b: 'The display at the top sets the temperature and runs the compressor, the fans and the defrost. It also sounds the door and high-temperature alarms.',
      w: 'Blank display, alarm that won\'t clear with the door shut, or wrong temperatures on a clean coil: the control board, $345 to $525.',
    },
    fan: {
      c: 'Airflow · technician',
      n: 'Evaporator fan',
      b: 'Pulls air across the cold coil and pushes it out over the shelves.',
      w: 'A buzz that gets louder over weeks, then silence and a warming freezer. Replacement usually $260 to $460.',
    },
    dthermo: {
      c: 'Defrost · technician',
      n: 'Defrost thermostat',
      b: 'A small sensor clipped to the coil tubing. It lets the heater run until the frost is gone, then cuts it off.',
      w: 'If it fails open the heater never runs and the coil ices over. Usually $260 to $400.',
    },
    evaporator: {
      c: 'Cooling',
      n: 'Evaporator coil',
      b: 'The cold coil behind the back cover. Refrigerant boils off inside it and pulls the heat out of the air.',
      w: 'A light even frost is normal. A solid block of ice means the defrost is not working.',
    },
    heater: {
      c: 'Defrost · technician',
      n: 'Defrost heater',
      b: 'A heater along the bottom of the coil. A few times a day it warms the coil to melt the frost.',
      w: 'Frost on the back cover and a warm top shelf, often in a freezer that has been running fine for years. Replacement usually $440 to $680.',
    },
    drain: {
      c: 'Drain · technician',
      n: 'Defrost drain',
      b: 'A trough under the coil with a hole in the middle. Melt water runs through it and down a tube to the pan at the back.',
      w: 'When it freezes shut, ice builds on the freezer floor under the bottom basket. Clearing it usually $200 to $300.',
    },
    shelves: {
      c: 'Storage · you can check',
      n: 'Shelves and air path',
      b: 'Wire shelves let the cold air move from the back to the front.',
      w: 'Bags packed tight against the back cover block the air outlets. Leave a finger of space.',
    },
    gasket: {
      c: 'Seal · you can check',
      n: 'Door gasket',
      b: 'The magnetic seal around the door. It keeps warm, damp garage air out.',
      w: 'Frost growing on the front of the shelves and a door that sweats: close the door on a dollar bill. If it slides out with no pull, the seal is weak. Replacement usually $200 to $380.',
    },
    door: {
      c: 'Door · you can check',
      n: 'Door, switch and alarm',
      b: 'A switch in the frame tells the control the door is shut and turns the light off.',
      w: 'A door that won\'t sit flat or a switch that sticks keeps the alarm on. Switch or alarm repair usually $145 to $215.',
    },
    grille: {
      c: 'Airflow · you can check',
      n: 'Front grille',
      b: 'The vent at the bottom front. Room air for the machine compartment comes in here.',
      w: 'Keep boxes and rugs away from it. In a garage, vacuum it with the coil.',
    },
    compressor: {
      c: 'Sealed system · technician',
      n: 'Compressor',
      b: 'Pumps refrigerant through the sealed system. Garage heat works it hardest.',
      w: 'Sealed-system work, a compressor or a leak with a recharge, runs $700 to $1,400. On an older freezer we do the repair-or-replace math with you first.',
    },
    relay: {
      c: 'Starting · technician',
      n: 'Start relay and overload',
      b: 'Help the compressor start and cut it off if it draws too much current.',
      w: 'A click every few minutes and no cooling: the compressor tries to start and the overload trips. Usually $180 to $280.',
    },
    condfan: {
      c: 'Airflow · technician',
      n: 'Condenser fan',
      b: 'Pulls air across the condenser and out the back.',
      w: 'Stopped or slow, the compressor overheats and the freezer warms on hot days first. Replacement usually $290 to $520.',
    },
    condenser: {
      c: 'Heat · you can check',
      n: 'Condenser coil',
      b: 'Where the heat pulled out of the freezer leaves the cabinet.',
      w: 'Garage dust and lint keep it from shedding heat. Vacuum it unplugged twice a year, or a cleaning with a diagnostic usually runs $160 to $260.',
    },
    drainpan: {
      c: 'Drain · you can check',
      n: 'Drain pan',
      b: 'Catches the defrost water. Warm air from the compressor and the fan dries it.',
      w: 'Bone dry with ice inside the freezer means the drain upstream is blocked.',
    },
    cord: {
      c: 'Power · you can check',
      n: 'Power cord and outlet',
      b: 'Plug it straight into a wall outlet, not an extension cord.',
      w: 'Garage outlets are often GFCI. One trip and the freezer is off for days: check the reset button first.',
    },
  },
  brew: [
    {
      t: `The ${t('controls', 'control')} reads the freezer is warm and starts the ${t('compressor', 'compressor')}, with help from the ${t('relay', 'start relay')}.`,
      cool: ['controls', 'relay', 'compressor'], view: 'machine',
      s: 'The target is 0°F.',
    },
    {
      t: `Hot refrigerant runs through the ${t('condenser', 'condenser')}. The ${t('condfan', 'condenser fan')} carries the heat out.`,
      sc: 'Dusty coil: the heat stays and the compressor runs nonstop.',
      glow: ['condenser', 'condfan'], flows: ['fHot', 'fAir'], view: 'machine',
      s: 'That is the warm air at the bottom back.',
      ssc: 'The air coming out is hot, and the freezer warms.',
    },
    {
      t: `Behind the back cover the refrigerant boils off in the ${t('evaporator', 'evaporator')} and the coil gets very cold.`,
      cool: ['evaporator'], view: 'front',
      s: 'A light frost on it is normal.',
    },
    {
      t: `The ${t('fan', 'evaporator fan')} blows that cold air out over the ${t('shelves', 'shelves')}.`,
      sc: 'An iced coil: almost no air gets through.',
      cool: ['fan', 'shelves'], flows: ['fCold'], view: 'front',
      s: 'Packed bags against the back cover block it.',
    },
    {
      t: `The ${t('gasket', 'door gasket')} keeps the cold in and the damp garage air out.`,
      sc: 'A torn gasket: frost grows on the shelves.',
      cool: ['gasket', 'door'], view: 'front',
      s: 'The door switch tells the control it is shut.',
    },
    {
      t: `A few times a day the ${t('heater', 'defrost heater')} melts the frost until the ${t('dthermo', 'defrost thermostat')} cuts it off. The water runs into the ${t('drain', 'drain')}.`,
      sc: 'No defrost: the coil ices over a little more each day.',
      glow: ['heater', 'dthermo', 'drain'], flows: ['fMelt'], view: 'front',
      s: 'Then down a tube to the pan at the back.',
    },
    {
      t: `The water lands in the ${t('drainpan', 'drain pan')} and the compressor heat dries it.`,
      cool: ['drainpan'], flows: ['fDrop'], view: 'machine',
      s: 'Chest freezers skip all this: you defrost them by hand.',
    },
  ],
  steam: [
    {
      t: `Every defrost, melt water runs off the coil into the ${t('drain', 'drain trough')} and down a small hole.`,
      cool: ['drain'], flows: ['fMelt'], view: 'front',
      s: 'A few ounces a day.',
    },
    {
      t: `A defrost that stops a little early, or crumbs in the trough, leave ice behind. The hole freezes shut.`,
      glow: ['drain', 'heater', 'dthermo'], view: 'front',
      s: 'Nothing shows from the outside yet.',
    },
    {
      t: `The next defrost has nowhere to go. Water spills onto the freezer floor and freezes under the bottom basket.`,
      glow: ['drain', 'shelves'], view: 'front',
      s: 'The drain pan at the back stays dry. That is the giveaway.',
    },
    {
      t: `Our tech takes off the back cover, melts the trough clear with steam and flushes the tube down to the ${t('drainpan', 'pan')}.`,
      cool: ['drain', 'drainpan'], flows: ['fDrop'], view: 'machine',
      s: 'Clearing the ice alone often buys only a few weeks.',
    },
    {
      t: `Then we find why it froze: a weak ${t('heater', 'heater')}, a failing ${t('dthermo', 'defrost thermostat')}, or a ${t('gasket', 'gasket')} letting damp air in, and fix that.`,
      cool: ['heater', 'dthermo', 'gasket'], view: 'front',
      s: 'Drain clearing usually $200 to $300.',
    },
  ],
  done: {
    brew: 'Holding 0°F. Tap any part, or see why ice ends up on the freezer floor.',
    brewsc: 'That is a freezer after years in a hot garage. Turn the mode off to compare.',
    steam: 'A defrost fault, a frozen drain and a dusty condenser cause most upright freezer calls. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your freezer is doing. Red is what we check first, blue is next.',
    items: {
      warm: {
        t: 'Not freezing, running all the time',
        s: ['condenser', 'condfan', 'relay', 'compressor'],
        u: 'A dusty condenser, a stopped condenser fan, or a compressor that won\'t start.',
        c: 'Vacuum the coil at the back with the freezer unplugged, and feel for warm air at the bottom.',
      },
      backfrost: {
        t: 'Frost on the back wall, top shelf soft',
        s: ['heater', 'dthermo', 'fan', 'evaporator'],
        u: 'A defrost heater or thermostat that quit and let the coil ice over, or a fan stalled in the ice.',
        c: 'Open the door and listen for the fan. Look for a thick frost band on the back cover.',
      },
      floorice: {
        t: 'Ice on the freezer floor',
        s: ['drain', 'heater', 'drainpan'],
        u: 'A frozen defrost drain sending the melt water inside instead of to the pan.',
        c: 'Pull the bottom basket and look for a sheet of ice. Check whether the pan at the back is dry.',
      },
      shelffrost: {
        t: 'Frost on the food and shelves',
        s: ['gasket', 'door'],
        u: 'A leaking door gasket or a door that doesn\'t close all the way.',
        c: 'Do the dollar-bill test around the door and make sure nothing inside keeps it from closing.',
      },
      click: {
        t: 'Clicks every few minutes',
        s: ['relay', 'compressor'],
        u: 'The compressor tries to start and the overload trips.',
        c: 'Write down how often it clicks. Leave the relay to us.',
      },
      alarm: {
        t: 'Alarm keeps beeping',
        s: ['door', 'gasket', 'controls'],
        u: 'A door switch or a door that won\'t seal, or a real high-temperature reading.',
        c: 'Press the alarm button, shut the door firmly and watch the display for an hour.',
      },
      dead: {
        t: 'Completely dead',
        s: ['cord', 'controls'],
        u: 'A tripped garage GFCI or breaker first, then the control.',
        c: 'Press the reset on the garage outlet and check the breaker before you call.',
      },
      noise: {
        t: 'Buzzing or rattling',
        s: ['fan', 'condfan', 'compressor'],
        u: 'A fan blade hitting ice, a worn fan motor or a loose part at the back.',
        c: 'Note whether the noise is inside behind the back cover or at the bottom back.',
      },
    },
  },
};
