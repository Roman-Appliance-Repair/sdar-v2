// Bosch 24-inch compact ventless condenser dryer (300/500/800 Series condenser style; heat-pump models
// share the front and swap the heater for a refrigerant loop). Two generated pictures: the front with the
// door and the bottom flap open (served x 140–1000, y 60–1000) and the back with the panel off (served
// x 130–940, y 50–990). Prices from brands/bosch-dryer-repair (owner ruling 2026-12-23). No code table:
// we publish no code we can't source. Logos left as generated (photo-pipeline §6).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const boschDryer: CutawayData = {
  slug: 'bosch-dryer',
  scope: 'bdr',
  imgPrefix: 'bosch-dryer',
  figLabel: 'FIG. 01 · Bosch compact condenser dryer: the front with the door and bottom flap open, and the back with the panel off',
  views: [
    {
      key: 'front', label: 'Front · door open',
      alt: 'A white 24-inch compact dryer in a laundry closet with its round door swung open: a pull-out water tank drawer at the top left beside a dial and display, the stainless drum with a lifter, a lint filter in the bottom of the door opening, a gray door seal on the door, the latch hook on the door and its catch on the cabinet, and the bottom flap folded down showing the condenser block with a fine filter in front.',
      baseImage: '/images/guides/bosch-dryer/cutaway-front',
      baseSize: [1290, 1410],
      viewBox: [140, 60, 860, 940],
      hidden: [
        { id: 'pAir', d: 'M410,460 C420,560 410,650 400,760' },
        { id: 'pWater', d: 'M520,800 C600,600 500,300 300,160' },
      ],
      flows: [
        { id: 'fAir', cls: 'hot', href: 'pAir' },
        { id: 'fWater', cls: 'cold', href: 'pWater' },
      ],
      shapes: [
        '<polygon data-part="tank" points="206,80 400,80 400,220 206,220"/>',
        '<polygon data-part="controls" points="416,108 624,108 624,192 416,192"/>',
        '<polygon data-part="drum" points="290,300 550,300 556,540 470,560 300,560"/>',
        '<polygon data-part="lint" points="318,560 520,560 500,630 340,630"/>',
        '<polygon data-part="seal" points="604,250 960,250 976,720 604,720 640,560 680,330"/>',
        '<polygon data-part="latch" points="226,456 254,456 254,490 226,490"/>',
        '<polygon data-part="latch" points="920,488 950,488 950,516 920,516"/>',
        '<polygon data-part="condenser" points="250,724 556,724 556,890 250,890"/>',
        '<polygon data-part="hinge" points="566,386 612,386 612,526 566,526"/>',
      ].join('\n'),
      anchor: {
        tank: [303, 150], controls: [520, 150], drum: [420, 430], lint: [420, 595], seal: [790, 480],
        latch: [240, 473], condenser: [403, 807], hinge: [589, 456],
      },
    },
    {
      key: 'back', label: 'Back · panel off',
      alt: 'The back of a compact dryer with the rear panel removed: a control board with wiring at the top, the rear of the drum with a flat drive belt looped around it and down to a small drive motor, a black blower housing around the motor, a belt idler pulley at the lower left, a coiled heating element in a metal channel at the right with a high-limit thermostat and thermal fuse on it, and a small white condensate pump with a clear hose at the bottom left.',
      baseImage: '/images/guides/bosch-dryer/cutaway-back',
      baseSize: [1215, 1410],
      viewBox: [130, 50, 810, 940],
      hidden: [
        { id: 'pHeat', d: 'M760,620 C760,520 760,420 760,340' },
        { id: 'pPump', d: 'M300,860 C260,800 240,760 220,720' },
      ],
      flows: [
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
        { id: 'fPump', cls: 'cold', href: 'pPump' },
      ],
      shapes: [
        '<polygon data-part="board" points="460,72 662,72 662,180 460,180"/>',
        '<polygon data-part="belt" points="490,290 560,290 650,700 600,700 520,360 300,720 270,700"/>',
        '<polygon data-part="drumback" points="200,250 650,250 650,600 360,600 210,560"/>',
        '<polygon data-part="motor" points="464,700 590,700 590,846 464,846"/>',
        '<polygon data-part="blower" points="384,600 660,600 660,700 590,700 464,700 464,860 384,820"/>',
        '<polygon data-part="idler" points="274,710 362,710 362,796 274,796"/>',
        '<polygon data-part="heater" points="680,340 840,340 840,640 680,640"/>',
        '<polygon data-part="thermo" points="760,286 812,286 812,322 760,322"/>',
        '<polygon data-part="thermo" points="764,392 806,392 806,440 764,440"/>',
        '<polygon data-part="pump" points="222,820 378,820 378,904 222,904"/>',
      ].join('\n'),
      anchor: {
        board: [561, 126], belt: [400, 520], drumback: [400, 400], motor: [527, 773], blower: [420, 700],
        idler: [318, 753], heater: [720, 490], thermo: [786, 304], pump: [300, 862],
      },
    },
  ],
  controls: { start: 'Run a load', steam: 'Takes forever', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'Warm air' },
    { cls: 'c', text: 'Condensed water' },
  ],
  idle: 'Tap any part on either picture, or run a load and follow the air through the condenser and the water up to the tank.',
  lead: 'Two walk-throughs: how a ventless dryer dries with no duct, and the order our techs check one that takes forever.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see two parts after years without care.',
  },
  scale: {
    part: 'condenser',
    on: 'Years-later mode: tap the condenser or the lint filter to see good next to years without care.',
    off: 'Back to a well-kept dryer.',
  },
  negParts: ['condenser', 'lint'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    condenser: 'A condenser block packed with lint between the fins. Air can\'t pass, so it can\'t cool, and loads take hours.',
    lint: 'A lint filter with a thick felt of lint and a softener film. Air stops, the dryer runs hot and the overheat protection trips.',
  },
  parts: {
    tank: {
      c: 'Water · you can check',
      n: 'Water tank',
      b: 'The drawer at the top left. The water the dryer pulls out of your clothes ends up here.',
      w: 'Empty it after every load. A full tank stops the dryer with a light on. A cracked tank is $95 to $155.',
    },
    controls: {
      c: 'Controls · technician',
      n: 'Controls',
      b: 'The dial and display. They read the sensors and run the motor and heater.',
      w: 'A dead or jumbled display: user interface $285 to $425, main board $385 to $580.',
    },
    drum: {
      c: 'Drum · technician',
      n: 'Drum',
      b: 'Turns on rollers at the back. Two metal sensor bars at its front lip tell the board when clothes are dry.',
      w: 'Wipe the sensor bars with a damp cloth now and then: softener film makes the dryer stop early or run long. Sensor $125 to $185.',
    },
    lint: {
      c: 'Airflow · you can check',
      n: 'Lint filter',
      b: 'In the bottom of the door opening. Every bit of air passes through it.',
      w: 'Clean it every load. On a ventless dryer it is not optional: a clogged one is behind a lot of slow and overheating calls.',
    },
    seal: {
      c: 'Seal · you can check',
      n: 'Door seal',
      b: 'The gray seal on the door. Keeps the warm, damp air inside the loop.',
      w: 'A torn seal lets lint past and the air out. Replacement $125 to $185.',
    },
    latch: {
      c: 'Door · technician',
      n: 'Door latch',
      b: 'The hook on the door and the catch on the cabinet.',
      w: 'A dryer that won\'t start with the door shut is often a snapped plastic latch: $125 to $185.',
    },
    hinge: {
      c: 'Door · technician',
      n: 'Door hinge',
      b: 'Carries the door and lines up the latch with its catch.',
      w: 'A sagging door misses the catch. Realignment $85 to $145.',
    },
    condenser: {
      c: 'Airflow · you can check',
      n: 'Condenser',
      b: 'Behind the bottom flap. Warm, damp air from the drum passes through it, cools, and drops its water.',
      w: 'Pull it out and rinse it in the sink every few months. A lint-packed condenser makes loads take hours.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Control board',
      b: 'Runs the motor, the heater, the pump and the sensors.',
      w: 'The last check after the simple parts: $385 to $580.',
    },
    belt: {
      c: 'Drive · technician',
      n: 'Drum belt',
      b: 'A flat belt around the drum, driven by the motor.',
      w: 'The motor runs and the drum doesn\'t turn: a snapped belt, $125 to $185.',
    },
    drumback: {
      c: 'Drive · technician',
      n: 'Drum rollers',
      b: 'The back of the drum rides on support rollers.',
      w: 'A rumble or thump that grows: worn rollers, $145 to $215 a pair.',
    },
    motor: {
      c: 'Drive · technician',
      n: 'Drive motor',
      b: 'Turns the drum through the belt and spins the blower.',
      w: 'Hums and won\'t turn, or stops when warm: $385 to $540.',
    },
    blower: {
      c: 'Airflow · technician',
      n: 'Blower',
      b: 'Moves air through the drum, the lint filter and the condenser.',
      w: 'A broken blower wheel: weak air and long dry times. $245 to $345.',
    },
    idler: {
      c: 'Drive · technician',
      n: 'Idler pulley',
      b: 'Keeps tension on the belt.',
      w: 'A squeal as the drum turns. Caught early, $125 to $185; left, it throws the belt.',
    },
    heater: {
      c: 'Heat · technician',
      n: 'Heating element',
      b: 'Heats the air on condenser models. Heat-pump models use a small refrigerant loop instead.',
      w: 'The drum turns but the air stays cold: element $185 to $285.',
    },
    thermo: {
      c: 'Safety · technician',
      n: 'Thermal fuse and high limit',
      b: 'Cut the heat if the air gets too hot.',
      w: 'A blown fuse means the air stopped somewhere. We fix the cause first. Fuse $95 to $155, high limit $125 to $185.',
    },
    pump: {
      c: 'Water · technician',
      n: 'Condensate pump',
      b: 'Pumps the water up to the tank, or to a drain if it is plumbed in.',
      w: 'The tank stays empty and the dryer stops with a water light: $185 to $265.',
    },
  },
  brew: [
    {
      t: `Close the door on the ${t('latch', 'latch')} and press start on the ${t('controls', 'controls')}.`,
      cool: ['latch', 'controls'], view: 'front',
      s: 'A snapped latch means nothing starts.',
    },
    {
      t: `The ${t('motor', 'motor')} turns the drum through the ${t('belt', 'belt')} and spins the ${t('blower', 'blower')}. The ${t('heater', 'heater')} warms the air.`,
      glow: ['motor', 'heater'], cool: ['belt', 'blower'], flows: ['fHeat'], view: 'back',
      s: 'The thermal fuse watches the heat.',
    },
    {
      t: `Warm air passes through the clothes, then the ${t('lint', 'lint filter')}.`,
      sc: 'A felted filter: the air stops and it runs hot.',
      glow: ['drum'], cool: ['lint'], flows: ['fAir'], view: 'front',
      s: 'The sensor bars feel how damp the clothes are.',
      ssc: 'Loads take twice as long.',
    },
    {
      t: `The damp air cools in the ${t('condenser', 'condenser')} and drops its water. Then it is heated again: no duct, no outside air.`,
      sc: 'A lint-packed condenser: the air can\'t cool.',
      cool: ['condenser'], view: 'front',
      s: 'That loop is why it fits in a closet.',
    },
    {
      t: `The ${t('pump', 'condensate pump')} sends the water up to the ${t('tank', 'water tank')}.`,
      cool: ['pump', 'tank'], flows: ['fPump', 'fWater'], view: 'back',
      s: 'Empty the tank after every load.',
    },
  ],
  steam: [
    {
      t: `First the ${t('lint', 'lint filter')} and the ${t('condenser', 'condenser')}. Most slow ventless dryers are just clogged.`,
      glow: ['lint', 'condenser'], view: 'front',
      s: 'Both are yours to clean.',
    },
    {
      t: `Then the ${t('drum', 'sensor bars')}: softener film makes the dryer misread the load.`,
      glow: ['drum'], view: 'front',
      s: 'A damp cloth and a little dish soap.',
    },
    {
      t: `If the air is cold, the ${t('heater', 'heater')} and the ${t('thermo', 'thermal fuse')}.`,
      glow: ['heater', 'thermo'], view: 'back',
      s: 'A blown fuse points back at airflow.',
    },
    {
      t: `Weak air with a clean path: the ${t('blower', 'blower')}. Then the ${t('board', 'board')}.`,
      glow: ['blower', 'board'], view: 'back',
      s: 'Board last, always.',
    },
  ],
  done: {
    brew: 'Dry clothes, water in the tank. Tap any part, or see how we check one that takes forever.',
    brewsc: 'That is a dryer after years without care. Turn the mode off to compare.',
    steam: 'Filters, sensors, heat, airflow: that is the order. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Bosch dryer is doing. Red is what we check first, blue is next.',
    items: {
      slow: {
        t: 'Takes forever to dry',
        s: ['lint', 'condenser', 'blower'],
        u: 'A clogged lint filter or condenser, or a weak blower.',
        c: 'Clean the filter and rinse the condenser, then run a load.',
      },
      cold: {
        t: 'Runs, no heat',
        s: ['heater', 'thermo'],
        u: 'The heating element or a blown thermal fuse.',
        c: 'Clean the filters: a blown fuse usually means the air stopped.',
      },
      nostart: {
        t: 'Won\'t start',
        s: ['latch', 'controls', 'tank'],
        u: 'A broken door latch, a full tank, or the controls.',
        c: 'Empty the tank and press the door shut firmly.',
      },
      water: {
        t: 'Water light, tank empty',
        s: ['pump', 'tank'],
        u: 'The condensate pump, or a tank not seated.',
        c: 'Push the tank all the way in.',
      },
      early: {
        t: 'Stops with clothes damp',
        s: ['drum', 'lint'],
        u: 'Dirty sensor bars or a clogged filter.',
        c: 'Wipe the sensor bars at the front of the drum.',
      },
      noise: {
        t: 'Squeal or thump',
        s: ['idler', 'drumback', 'belt'],
        u: 'The idler pulley, the drum rollers or the belt.',
        c: 'Note when it starts: at once, or as it warms up.',
      },
      noturn: {
        t: 'Hums, drum won\'t turn',
        s: ['belt', 'motor'],
        u: 'A snapped belt, or the motor.',
        c: 'Turn the drum by hand: if it spins freely, the belt is gone.',
      },
    },
  },
};
