// Scotsman modular cube ice machine head (Prodigy-class, air-cooled, self-contained). Two generated
// pictures: the food zone with the front off (served x 180–850, y 90–800) and the refrigeration
// compartment with the side off (1200 grid, served x 160–1000, y 90–850). Prices from our Scotsman
// troubleshooting and not-making-ice pages, harvest valve from the Manitowoc diagram (owner ruling
// 2026-12-23); diagnostic $150 per pricing.ts. No code table: we point to the troubleshooting page.
// Logos left as generated (photo-pipeline §6).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const scotsman: CutawayData = {
  slug: 'scotsman',
  scope: 'sct',
  imgPrefix: 'scotsman',
  figLabel: 'FIG. 01 · Scotsman cube ice machine: the food zone with the front off, and the refrigeration side with the panel off',
  views: [
    {
      key: 'ice', label: 'Food zone · front off',
      alt: 'A stainless commercial cube ice machine head on a bin with the front panel off: a white water distributor tube across the top, a vertical evaporator with a sheet of cubes, a clear plastic curtain hanging over the lower half, a black sensor on a bracket at the right, a plastic water reservoir at the bottom with a white pump, and a small panel of indicator lights at the lower right.',
      baseImage: '/images/guides/scotsman/cutaway-ice',
      baseSize: [1005, 1065],
      viewBox: [180, 90, 670, 710],
      hidden: [
        { id: 'pRise', d: 'M575,660 C590,500 640,300 660,190 L320,190' },
        { id: 'pDown', d: 'M460,215 L460,640' },
        { id: 'pDrop', d: 'M500,560 C505,640 510,700 515,790' },
      ],
      flows: [
        { id: 'fRise', cls: 'cold', href: 'pRise' },
        { id: 'fDown', cls: 'cold', href: 'pDown' },
        { id: 'fDrop', cls: 'vent', href: 'pDrop' },
      ],
      shapes: [
        '<polygon data-part="dist" points="290,160 690,160 690,218 290,218"/>',
        '<polygon data-part="evaporator" points="268,220 652,220 652,430 268,430"/>',
        '<polygon data-part="curtain" points="210,432 794,432 790,650 214,656"/>',
        '<polygon data-part="thickness" points="716,256 756,256 756,330 716,330"/>',
        '<polygon data-part="reservoir" points="214,656 540,656 540,760 214,760"/>',
        '<polygon data-part="pump" points="540,636 676,636 676,758 540,758"/>',
        '<polygon data-part="lights" points="678,690 790,690 790,750 678,750"/>',
      ].join('\n'),
      anchor: {
        dist: [490, 189], evaporator: [460, 325], curtain: [500, 540], thickness: [736, 293], reservoir: [377, 708],
        pump: [608, 697], lights: [734, 720],
      },
    },
    {
      key: 'fridge', label: 'Refrigeration · side off',
      alt: 'The refrigeration compartment of a commercial cube ice machine with the side panel removed: a control board in a plastic box at the top right, a black fan in front of a finned condenser coil, a black compressor below it, a filter drier on the copper line at the left, a solenoid valve with a coil on the upper left copper line, and a brass water inlet valve with clear tubing at the right.',
      baseImage: '/images/guides/scotsman/cutaway-fridge',
      baseSize: [1260, 1140],
      viewBox: [160, 90, 840, 760],
      hidden: [
        { id: 'pGas', d: 'M620,560 C560,480 440,420 380,340' },
        { id: 'pAir', d: 'M600,330 C600,420 600,500 600,580' },
        { id: 'pWater', d: 'M940,430 C920,550 900,650 880,740' },
      ],
      flows: [
        { id: 'fGas', cls: 'hot', href: 'pGas' },
        { id: 'fAir', cls: 'vent', href: 'pAir' },
        { id: 'fWater', cls: 'cold', href: 'pWater' },
      ],
      shapes: [
        '<polygon data-part="board" points="692,110 902,110 902,252 692,252"/>',
        '<polygon data-part="condenser" points="396,292 460,292 460,670 396,670"/>',
        '<polygon data-part="condenser" points="752,292 810,292 810,670 752,670"/>',
        '<polygon data-part="fan" points="458,326 752,326 752,580 458,580"/>',
        '<polygon data-part="compressor" points="482,542 748,542 748,820 482,820"/>',
        '<polygon data-part="harvest" points="334,302 402,302 402,388 334,388"/>',
        '<polygon data-part="drier" points="262,498 332,498 332,604 262,604"/>',
        '<polygon data-part="inlet" points="846,384 966,384 966,478 846,478"/>',
      ].join('\n'),
      anchor: {
        board: [797, 181], condenser: [428, 480], fan: [605, 453], compressor: [615, 681], harvest: [368, 345],
        drier: [297, 551], inlet: [906, 431],
      },
    },
  ],
  controls: { start: 'Make a batch', steam: 'Six months of scale', scale: 'Low ice', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Water' },
    { cls: 'h', text: 'Hot gas' },
    { cls: 'v', text: 'Ice and air' },
  ],
  idle: 'Tap any part on either picture, or make a batch and follow the water over the evaporator and the ice into the bin.',
  lead: 'Two walk-throughs: how a batch freezes and drops, and what six months without cleaning do to it.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether your staff can check it or it needs a technician. Turn on the low-ice mode to see three parts clean next to six months later.',
  },
  scale: {
    part: 'evaporator',
    on: 'Low-ice mode: tap the evaporator, the distributor or the condenser to see clean next to six months later.',
    off: 'Back to a clean machine.',
  },
  negParts: ['evaporator', 'dist', 'condenser'],
  negLbl: { a: 'Clean', b: 'Six months later' },
  negCap: {
    evaporator: 'Scale in the cell corners. Freezing slows and the sheet sticks at harvest, so it drops late or in pieces.',
    dist: 'Distributor holes crusted with scale and slime. Water stops covering the whole plate and cubes come out thin on one side.',
    condenser: 'A condenser matted with kitchen grease. Freeze cycles run long and production drops.',
  },
  parts: {
    dist: {
      c: 'Water · staff can clean',
      n: 'Water distributor',
      b: 'The tube across the top. The pump fills it and water runs out its holes down the evaporator.',
      w: 'Clogged holes give uneven batches. It comes off for cleaning; descaling with the machine cleaner clears it.',
    },
    evaporator: {
      c: 'Ice · technician',
      n: 'Evaporator',
      b: 'The cold, gridded plate where the water freezes cell by cell into a sheet of cubes.',
      w: 'Never chip ice off it: a gouge starts corrosion and a puncture is a refrigerant leak. Cleaning and descaling $200 to $300.',
    },
    curtain: {
      c: 'Bin control · staff can check',
      n: 'Curtain',
      b: 'Hangs in front of the evaporator. The dropping sheet swings it open; if ice holds it open, the machine knows the bin is full.',
      w: 'Hooked on wrong or stuck open, the machine stops early. A bad bin sensor is $180 to $280.',
    },
    thickness: {
      c: 'Control · technician',
      n: 'Ice thickness sensor',
      b: 'Tells the controller the sheet is thick enough to harvest.',
      w: 'Scale on it makes the machine harvest at the wrong time. Cleaning first; replacement $200 to $340.',
    },
    reservoir: {
      c: 'Water · staff can check',
      n: 'Water reservoir',
      b: 'Holds the water the pump circulates. A level sensor tells the controller when to fill.',
      w: 'Scale and slime build here first. A reservoir that won\'t fill: water supply, filter, inlet valve.',
    },
    pump: {
      c: 'Water · technician',
      n: 'Water pump',
      b: 'Sends water from the reservoir up to the distributor through the whole freeze.',
      w: 'A hum with no water over the plate. Replacement $380 to $540.',
    },
    lights: {
      c: 'Controls · staff can check',
      n: 'Indicator lights',
      b: 'Show power, status, water and when it is time to clean.',
      w: 'Write down what is lit before anyone switches the machine off. It tells our tech where to start.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Controller',
      b: 'Runs the freeze and harvest and watches every sensor.',
      w: 'The last check after sensors, valves and water. Replacement $480 to $820.',
    },
    condenser: {
      c: 'Heat · technician',
      n: 'Condenser',
      b: 'Where the heat from the ice leaves. The fan pulls room air through it.',
      w: 'In a kitchen it pulls in grease. Freeze cycles run long. Condenser cleaning $245 to $385.',
    },
    fan: {
      c: 'Airflow · technician',
      n: 'Condenser fan',
      b: 'Pulls air through the condenser on air-cooled models.',
      w: 'Stopped, the high pressure safety trips. Fan motor $300 to $520.',
    },
    compressor: {
      c: 'Sealed system · technician',
      n: 'Compressor',
      b: 'Pumps refrigerant through the evaporator and the condenser.',
      w: 'Checked last, after everything else. Replacement $1,400 to $2,200 on most heads, more on large ones. EPA 608 work.',
    },
    harvest: {
      c: 'Harvest · technician',
      n: 'Harvest valve',
      b: 'Sends hot gas into the evaporator so the sheet lets go.',
      w: 'Long harvests or a sheet that won\'t drop on a clean plate. Replacement $340 to $540.',
    },
    drier: {
      c: 'Sealed system · technician',
      n: 'Filter drier',
      b: 'Catches moisture and debris in the refrigerant.',
      w: 'Replaced any time the sealed system is opened.',
    },
    inlet: {
      c: 'Water · technician',
      n: 'Water inlet valve',
      b: 'Opens to fill the reservoir with fresh water.',
      w: 'No fill with the water on and the filter fresh: $260 to $420.',
    },
  },
  brew: [
    {
      t: `The ${t('inlet', 'inlet valve')} fills the ${t('reservoir', 'reservoir')}. The ${t('compressor', 'compressor')} and the ${t('fan', 'fan')} start.`,
      cool: ['inlet', 'reservoir', 'compressor', 'fan'], flows: ['fWater'], view: 'fridge',
      s: 'The controller runs every step.',
    },
    {
      t: `The ${t('pump', 'pump')} sends water up to the ${t('dist', 'distributor')}, and it runs down the cold ${t('evaporator', 'evaporator')}.`,
      sc: 'Clogged distributor holes: half the plate stays dry.',
      cool: ['pump', 'dist', 'evaporator'], flows: ['fRise', 'fDown'], view: 'ice',
      s: 'Water that doesn\'t freeze runs back to the reservoir.',
      ssc: 'Thin cubes on one side.',
    },
    {
      t: `Heat from the freeze leaves through the ${t('condenser', 'condenser')}.`,
      sc: 'A greasy condenser: freeze cycles run long.',
      glow: ['condenser'], flows: ['fAir'], view: 'fridge',
      s: 'Room temperature matters too.',
    },
    {
      t: `When the ${t('thickness', 'thickness sensor')} says the sheet is ready, the ${t('harvest', 'harvest valve')} sends hot gas in.`,
      sc: 'Scale on the sensor: harvest at the wrong time.',
      glow: ['harvest'], cool: ['thickness'], flows: ['fGas'], view: 'fridge',
      s: 'The old water is flushed to drain.',
    },
    {
      t: `The sheet drops through the ${t('curtain', 'curtain')} into the bin. If ice holds the curtain open, the machine stops.`,
      sc: 'A sticky sheet drops late or in pieces.',
      cool: ['curtain', 'evaporator'], flows: ['fDrop'], view: 'ice',
      s: 'Then the next freeze starts.',
    },
  ],
  steam: [
    {
      t: `Scale builds on the ${t('evaporator', 'evaporator')}: freezing slows and the sheet clings.`,
      glow: ['evaporator'], view: 'ice',
      s: 'Hard water speeds it up.',
    },
    {
      t: `The ${t('dist', 'distributor')} holes crust over. Water stops covering the plate.`,
      glow: ['dist'], view: 'ice',
      s: 'Slime grows inside too.',
    },
    {
      t: `Scale on the ${t('thickness', 'thickness sensor')} and in the ${t('reservoir', 'reservoir')}.`,
      glow: ['thickness', 'reservoir'], view: 'ice',
      s: 'Harvest timing goes off.',
    },
    {
      t: `And the ${t('condenser', 'condenser')} fills with grease. The answer to all four is a cleaning every six months.`,
      glow: ['condenser', 'fan'], view: 'fridge',
      s: 'More often with hard water or a busy fryer line.',
    },
  ],
  done: {
    brew: 'A full sheet in the bin. Tap any part, or see what six months without cleaning do.',
    brewsc: 'That is a machine overdue for cleaning. Turn the mode off to compare.',
    steam: 'Scale, slime and grease cover most low-ice calls. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Scotsman is doing. Red is what we check first, blue is next.',
    items: {
      lowice: {
        t: 'Making less ice',
        s: ['condenser', 'evaporator', 'dist'],
        u: 'A greasy condenser or scale on the evaporator and distributor.',
        c: 'Check that nothing blocks the air vents and when it was last cleaned.',
      },
      noice: {
        t: 'No ice at all',
        s: ['inlet', 'reservoir', 'pump', 'board'],
        u: 'No water, a pump that stopped, or the controller.',
        c: 'Check the water valve and the filter date, and note the lights.',
      },
      thin: {
        t: 'Thin or uneven cubes',
        s: ['dist', 'pump', 'reservoir'],
        u: 'Clogged distributor holes, low water, or a weak pump.',
        c: 'Look at which side of the sheet is thin.',
      },
      stuck: {
        t: 'Sheet won\'t drop',
        s: ['evaporator', 'harvest', 'thickness'],
        u: 'Scale on the evaporator, or the harvest valve.',
        c: 'Don\'t chip it. Switch off and let it melt.',
      },
      stops: {
        t: 'Stops with bin not full',
        s: ['curtain', 'lights'],
        u: 'The curtain held open or hooked on wrong.',
        c: 'Make sure the curtain swings freely and hangs on both pins.',
      },
      leak: {
        t: 'Water on the floor',
        s: ['reservoir', 'dist', 'inlet'],
        u: 'A clogged drain, a distributor off its seat, or a valve that won\'t close.',
        c: 'Check the bin drain and the floor drain are clear.',
      },
    },
  },
};
