// Miele MasterCool-style integrated column pair: 18-inch freezer column and 30-inch refrigerator column, panel-
// ready. Two generated pictures: both columns open in light grey cabinetry (served x 175–925, y 90–990) and the
// freezer column with its drawers out and the rear panel off (1200 grid, served x 300–940, y 100–740). Prices
// from /brands/miele-built-in-refrigerator-repair/; $89 diagnostic.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const mieleRefrigerator: CutawayData = {
  slug: 'miele-refrigerator',
  scope: 'mlr',
  imgPrefix: 'miele-refrigerator',
  figLabel: 'FIG. 01 · Miele integrated columns: both doors open, and the freezer with its back panel off',
  views: [
    {
      key: 'front', label: 'Columns open',
      alt: 'An 18-inch freezer column and a 30-inch refrigerator column side by side in flat light grey panel-ready cabinetry, both doors open: the ice maker and freezer drawers on the left, the digital display, a sensor housing, glass shelves, door shelves and two crisper drawers on the right, the door gaskets and the ventilation grilles in the toe kick.',
      baseImage: '/images/guides/miele-refrigerator/cutaway-front',
      baseSize: [1125, 1350],
      viewBox: [175, 90, 750, 900],
      hidden: [
        { id: 'pCold', d: 'M645,300 C645,400 645,500 645,620' },
      ],
      flows: [
        { id: 'fCold', cls: 'cold', href: 'pCold' },
      ],
      shapes: [
        '<polygon data-part="fzdoor" points="182,105 290,105 290,985 182,985"/>',
        '<polygon data-part="rfdoor" points="775,105 920,105 920,985 775,985"/>',
        '<polygon data-part="drawers" points="310,400 485,400 485,835 310,835"/>',
        '<polygon data-part="shelves" points="545,290 735,290 735,570 545,570"/>',
        '<polygon data-part="crispers" points="545,640 750,640 750,840 545,840"/>',
        '<polygon data-part="doorbins" points="735,190 865,190 865,650 735,650"/>',
        '<polygon data-part="icemaker" points="315,255 482,255 482,318 315,318"/>',
        '<polygon data-part="display" points="585,170 712,170 712,198 585,198"/>',
        '<polygon data-part="sensor" points="610,226 667,226 667,280 610,280"/>',
        '<polygon data-part="kick" points="285,876 505,876 505,924 285,924"/>',
        '<polygon data-part="kick" points="528,876 770,876 770,924 528,924"/>',
        '<polygon data-part="gasket" points="290,150 308,150 308,870 290,870"/>',
        '<polygon data-part="gasket" points="757,150 775,150 775,870 757,870"/>',
      ].join('\n'),
      anchor: {
        fzdoor: [236, 560], rfdoor: [890, 760], drawers: [398, 620], shelves: [600, 430], crispers: [648, 740], doorbins: [800, 420],
        icemaker: [398, 286], display: [648, 184], sensor: [638, 253], kick: [395, 900], gasket: [299, 520],
      },
    },
    {
      key: 'freezer', label: 'Back panel off',
      alt: 'The inside of a freezer column with the drawers out and the rear inner panel removed: a black evaporator fan at the top, the finned aluminum evaporator coil, a defrost heater along the bottom of the coil, a defrost thermostat clipped to a copper tube, a temperature sensor probe hanging on its wire, and the wiring harness on the right.',
      baseImage: '/images/guides/miele-refrigerator/cutaway-freezer',
      baseSize: [960, 960],
      viewBox: [300, 100, 640, 640],
      hidden: [
        { id: 'pAir', d: 'M610,300 C610,260 610,230 610,200' },
      ],
      flows: [
        { id: 'fAir', cls: 'cold', href: 'pAir' },
      ],
      shapes: [
        '<polygon data-part="evap" points="370,295 835,295 835,545 370,545"/>',
        '<polygon data-part="evapfan" points="505,135 715,135 715,270 505,270"/>',
        '<polygon data-part="heater" points="365,545 835,545 835,600 365,600"/>',
        '<polygon data-part="dthermo" points="705,400 792,400 792,472 705,472"/>',
        '<polygon data-part="probe" points="676,600 720,600 720,692 676,692"/>',
        '<polygon data-part="harness" points="805,190 905,190 905,560 805,560"/>',
      ].join('\n'),
      anchor: {
        evap: [520, 420], evapfan: [610, 202], heater: [520, 572], dthermo: [748, 436], probe: [698, 646], harness: [855, 375],
      },
    },
  ],
  controls: { start: 'Run a cooling cycle', steam: 'Not cooling', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Cold air' },
  ],
  idle: 'Tap any part on either picture, or run a cooling cycle to follow the cold air and the defrost.',
  lead: 'Two walk-throughs: how a Miele column keeps cold and defrosts, and the order our techs check one that is warming up.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see the evaporator and the door gasket after years of use.',
  },
  scale: {
    part: 'evap',
    on: 'Years-later mode: tap the evaporator or a door gasket to see good next to years of use.',
    off: 'Back to a well-kept fridge.',
  },
  negParts: ['evap', 'gasket'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    evap: 'An evaporator locked in ice. No air passes and the column warms from the top.',
    gasket: 'A torn, flattened gasket. Warm air leaks in and frost builds.',
  },
  parts: {
    fzdoor: {
      c: 'Door · you can check',
      n: 'Freezer column door',
      b: 'Carries a full cabinet panel.',
      w: 'A heavy panel pulls the door out of line.',
    },
    rfdoor: {
      c: 'Door · you can check',
      n: 'Refrigerator column door',
      b: 'Door shelves on the panel side.',
      w: 'Must close flush; check the hinges.',
    },
    drawers: {
      c: 'Freezer · you can check',
      n: 'Freezer drawers',
      b: 'Frost-free drawers on slides.',
      w: 'Frost on them points to a seal or defrost.',
    },
    shelves: {
      c: 'Cabinet · you can check',
      n: 'Shelves',
      b: 'Glass shelves under LED light strips.',
      w: 'Keep the rear air outlets clear.',
    },
    crispers: {
      c: 'Cabinet · you can check',
      n: 'Crisper drawers',
      b: 'Produce drawers at the bottom.',
      w: 'Water under them: a blocked defrost drain.',
    },
    doorbins: {
      c: 'Cabinet · you can check',
      n: 'Door shelves',
      b: 'Bottles and jars.',
      w: 'Overloaded, they make the door sag.',
    },
    icemaker: {
      c: 'Ice · technician',
      n: 'Ice maker',
      b: 'At the top of the freezer column.',
      w: 'Module failed: $340 to $480.',
    },
    display: {
      c: 'Controls · technician',
      n: 'Display',
      b: 'Set temperatures; shows F codes.',
      w: 'Display board: $340 to $500.',
    },
    sensor: {
      c: 'Controls · technician',
      n: 'Temperature sensor',
      b: 'Tells the control how cold the column is.',
      w: 'F code or drift: $240 to $320.',
    },
    kick: {
      c: 'Airflow · you can check',
      n: 'Toe-kick grilles',
      b: 'Air in and out for the compressor and condenser.',
      w: 'Never block them; vacuum them yearly.',
    },
    gasket: {
      c: 'Door · you can check',
      n: 'Door gaskets',
      b: 'Seal each column.',
      w: 'Torn or flat: $300 to $440 per section.',
    },
    evap: {
      c: 'Cooling · technician',
      n: 'Evaporator',
      b: 'The cold coil behind the back panel.',
      w: 'Iced solid: the defrost has stopped.',
    },
    evapfan: {
      c: 'Cooling · technician',
      n: 'Evaporator fan',
      b: 'Pushes cold air into the column.',
      w: 'Stopped or noisy: $320 to $480.',
    },
    heater: {
      c: 'Defrost · technician',
      n: 'Defrost heater',
      b: 'Melts the frost off the coil.',
      w: 'With thermostat: $320 to $460.',
    },
    dthermo: {
      c: 'Defrost · technician',
      n: 'Defrost thermostat',
      b: 'Ends defrost when the coil is clear.',
      w: 'Replaced with the heater.',
    },
    probe: {
      c: 'Controls · technician',
      n: 'Evaporator sensor',
      b: 'Tells the control when to defrost.',
      w: 'Drifted: $240 to $320.',
    },
    harness: {
      c: 'Electrical · technician',
      n: 'Wiring harness',
      b: 'Fan, heater and sensor wiring.',
      w: 'Checked before any board.',
    },
  },
  brew: [
    {
      t: `The ${t('display', 'control')} reads the ${t('sensor', 'sensor')} and calls for cold.`,
      glow: ['display', 'sensor'], view: 'front',
      s: 'Each column has its own cooling.',
    },
    {
      t: `The ${t('evapfan', 'fan')} pulls air over the cold ${t('evap', 'evaporator')} and into the column.`,
      sc: 'An iced coil: no air gets through.',
      glow: ['evapfan'], cool: ['evap'], flows: ['fAir'], view: 'freezer',
      s: 'The compressor sits behind the toe kick or on top.',
    },
    {
      t: `Cold air flows down past the ${t('shelves', 'shelves')} to the ${t('crispers', 'drawers')}.`,
      glow: ['shelves', 'crispers'], flows: ['fCold'], view: 'front',
      s: 'Keep the outlets at the back clear.',
    },
    {
      t: `Every few hours the ${t('heater', 'defrost heater')} clears the coil; the ${t('dthermo', 'thermostat')} ends it.`,
      glow: ['heater', 'dthermo'], view: 'freezer',
      s: 'Melt water drains away to evaporate.',
    },
  ],
  steam: [
    {
      t: `Start simple: the ${t('gasket', 'gaskets')} and the ${t('kick', 'toe-kick grilles')}.`,
      glow: ['gasket', 'kick'], view: 'front',
      s: 'A leaking seal or dusty grille is the free fix.',
    },
    {
      t: `F code on the ${t('display', 'display')}: usually a ${t('sensor', 'sensor')}.`,
      glow: ['display', 'sensor'], view: 'front',
      s: 'Clear the code after the repair.',
    },
    {
      t: `Frost behind the panel: the ${t('heater', 'defrost heater')}, ${t('dthermo', 'thermostat')} or ${t('probe', 'sensor')}.`,
      glow: ['heater', 'dthermo', 'probe'], view: 'freezer',
      s: 'An iced coil blocks the air.',
    },
    {
      t: `No air at all: the ${t('evapfan', 'evaporator fan')}.`,
      glow: ['evapfan'], view: 'freezer',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Sensor, fan, evaporator, defrost. Tap any part, or see how we check a warm column.',
    brewsc: 'That is a fridge after years of use. Turn the mode off to compare.',
    steam: 'Gaskets, sensor codes, defrost, fan. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Miele is doing. Red is what we check first, blue is next.',
    items: {
      warm: {
        t: 'Column warm',
        s: ['evapfan', 'kick', 'evap'],
        u: 'A stopped fan, a dusty grille, or an iced coil.',
        c: 'Listen inside: is the fan running?',
      },
      code: {
        t: 'F code on the display',
        s: ['sensor', 'probe'],
        u: 'A temperature sensor in most cases.',
        c: 'Write down the code.',
      },
      frost: {
        t: 'Frost or ice inside',
        s: ['heater', 'dthermo', 'gasket'],
        u: 'A defrost part or a leaking seal.',
        c: 'Check the gasket all the way round.',
      },
      ice: {
        t: 'No ice',
        s: ['icemaker'],
        u: 'The ice maker module or the water supply.',
        c: 'Check the filter and the supply valve.',
      },
      water: {
        t: 'Water under the drawers',
        s: ['crispers', 'heater'],
        u: 'A blocked defrost drain.',
        c: 'Note if it freezes into ice.',
      },
      door: {
        t: 'Door won\'t close flush',
        s: ['gasket', 'rfdoor'],
        u: 'A heavy panel or a worn hinge.',
        c: 'Close a dollar bill in the door.',
      },
    },
  },
};
