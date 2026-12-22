// Manitowoc Indigo / Indigo NXT self-contained air-cooled cube ice machine head (I0450–I0600 class).
// Layout from the Manitowoc I0450 parts catalog (evaporator compartment, refrigeration compartment,
// air-cooled condenser exploded views: evaporator, water pump, water level probe, ice thickness probe,
// water curtain, distribution tube, water trough; compressor, harvest valve, water inlet valve, water
// dump valve, expansion valve, drier, magnetic bin switch, condenser, fan). Sequence of operation,
// event codes and the six-month cleaning minimum from the Indigo Technician's Handbook, part number
// 000014794 (pp. 37–39, 86–88, 101–104, 170). Prices from our manitowoc-error-codes and
// troubleshooting pages; diagnostic from pricing.ts ($150 ice machines). Two generated pictures, no
// brand marks: the food zone with the front off and the curtain unhooked (1024 grid, served x 60–970,
// y 40–1000), and the refrigeration compartment with the right side off (served x 55–955, y 65–945).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const manitowoc: CutawayData = {
  slug: 'manitowoc',
  scope: 'mw',
  imgPrefix: 'manitowoc',
  figLabel: 'FIG. 01 · Cube ice machine cutaway, food zone and refrigeration',
  views: [
    {
      key: 'ice', label: 'Food zone · front off',
      alt: 'Commercial cube ice machine head with the front panel off: vertical evaporator grid with a sheet of ice, water distribution tube across the top, ice thickness probe on the right, water pump and water level probe in the trough, and the water curtain unhooked and leaning against the ice bin',
      baseImage: '/images/guides/manitowoc/cutaway-ice',
      baseSize: [1365, 1440],
      viewBox: [60, 40, 910, 960],
      hidden: [
        { id: 'pRise', d: 'M232,640 C218,520 206,330 214,210 C222,150 250,128 300,128 L630,128' },
        { id: 'pDown', d: 'M470,160 L470,735' },
        { id: 'pDrop', d: 'M560,560 C565,700 575,820 590,960' },
      ],
      flows: [
        { id: 'fRise', cls: 'cold', href: 'pRise' },
        { id: 'fDown', cls: 'cold', href: 'pDown' },
        { id: 'fDrop', cls: 'vent', href: 'pDrop' },
      ],
      shapes: [
        '<polygon data-part="evaporator" points="300,152 652,152 652,748 300,748"/>',
        '<polygon data-part="dist" points="280,100 640,100 640,152 280,152"/>',
        '<polygon data-part="probe" points="636,98 702,98 702,335 636,335"/>',
        '<polygon data-part="trough" points="112,722 300,748 445,760 445,885 120,862"/>',
        '<polygon data-part="pump" points="190,636 268,636 268,755 190,755"/>',
        '<polygon data-part="levelprobe" points="138,600 172,600 172,755 138,755"/>',
        '<polygon data-part="curtain" points="442,612 748,568 806,582 808,848 476,930 446,884"/>',
        '<polygon data-part="binswitch" points="762,806 798,806 798,846 762,846"/>',
        '<polygon data-part="display" points="826,250 920,250 920,334 826,334"/>',
        '<polygon data-part="bin" points="70,880 440,968 600,960 960,830 960,1000 70,1000"/>',
      ].join('\n'),
      anchor: {
        evaporator: [470, 450], dist: [460, 126], probe: [668, 300], trough: [270, 810], pump: [228, 700],
        levelprobe: [155, 680], curtain: [620, 750], binswitch: [780, 826], display: [872, 292], bin: [700, 960],
      },
    },
    {
      key: 'machine', label: 'Refrigeration · side off',
      alt: 'Refrigeration compartment of a commercial cube ice machine with the side panel off: control box with board, contactor and capacitor, hot gas harvest valve, expansion valve with insulated bulb, filter drier, white water inlet and water dump valves, compressor, and the air-cooled condenser with its fan',
      baseImage: '/images/guides/manitowoc/cutaway-machine',
      baseSize: [1350, 1320],
      viewBox: [55, 65, 900, 880],
      hidden: [
        { id: 'pHot', d: 'M640,700 C620,640 560,560 480,470 L420,430 L380,415' },
        { id: 'pLiq', d: 'M860,540 C860,600 830,610 780,610 L520,610 C470,610 440,640 430,600 L428,560 L360,520' },
        { id: 'pFill', d: 'M120,720 C180,720 220,700 258,690' },
        { id: 'pDump', d: 'M262,790 C320,830 420,860 520,870' },
      ],
      flows: [
        { id: 'fHot', cls: 'hot hidden', href: 'pHot' },
        { id: 'fLiq', cls: 'hot hidden', href: 'pLiq' },
        { id: 'fFill', cls: 'cold', href: 'pFill' },
        { id: 'fDump', cls: 'vent', href: 'pDump' },
      ],
      shapes: [
        '<polygon data-part="controlbox" points="196,192 360,192 360,392 196,392"/>',
        '<polygon data-part="harvestvalve" points="352,376 432,376 432,472 352,472"/>',
        '<polygon data-part="txv" points="294,448 376,448 376,684 308,684 294,560"/>',
        '<polygon data-part="drier" points="402,536 452,536 452,648 402,648"/>',
        '<polygon data-part="inletvalve" points="222,638 312,638 312,722 222,722"/>',
        '<polygon data-part="dumpvalve" points="222,724 302,724 302,804 222,804"/>',
        '<polygon data-part="condenser" points="505,148 885,148 885,560 505,560"/>',
        '<polygon data-part="fan" points="522,228 792,228 792,516 522,516"/>',
        '<polygon data-part="compressor" points="528,606 752,606 752,842 528,842"/>',
      ].join('\n'),
      anchor: {
        controlbox: [278, 292], harvestvalve: [392, 424], txv: [338, 560], drier: [428, 592], inletvalve: [266, 680],
        dumpvalve: [262, 764], condenser: [850, 360], fan: [656, 372], compressor: [640, 724],
      },
    },
  ],
  controls: { start: 'Make a batch of ice', steam: 'Why it makes less ice', scale: 'Six months of scale', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Water' },
    { cls: 'h', text: 'Refrigerant' },
    { cls: 'v', text: 'Ice and drain water out' },
  ],
  idle: 'Tap any part on either picture, or run a cycle and follow the water and the refrigerant.',
  lead: 'Two walk-throughs: how a cube machine makes and drops a sheet of ice, and the chain behind most "it makes less ice than it used to" calls.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether it is something your staff can check or a technician job. Turn on the scale mode to see four parts after six months without a cleaning.',
  },
  scale: {
    part: 'evaporator',
    on: 'Scale mode: tap the evaporator, the distribution tube, the ice thickness probe or the condenser to see clean next to six months later.',
    off: 'Back to a clean machine.',
  },
  negParts: ['evaporator', 'dist', 'probe', 'condenser'],
  negLbl: { a: 'Clean', b: 'Six months later' },
  negCap: {
    evaporator: 'Mineral scale in the cell corners. Cubes freeze slower and cling during harvest, so the sheet comes off late or in pieces.',
    dist: 'Holes crusted shut with scale and slime. Water runs only down part of the plate, and the rest freezes thin or not at all.',
    probe: 'Scale and slime on the probe. It reads the ice wrong, so the machine harvests early (thin, hollow cubes) or late (a slab).',
    condenser: 'Kitchen grease and lint matted on the fins. The machine cannot shed heat, freeze cycles run long, and the high-pressure safety starts tripping.',
  },
  parts: {
    evaporator: {
      c: 'Ice making',
      n: 'Evaporator',
      b: 'A nickel-plated grid of cube cells with refrigerant tubing bonded to the back. Water runs down the front and freezes cell by cell into one sheet of cubes.',
      w: 'Scale on the plate is the classic slow-harvest and low-production cause. Descaling with nickel-safe ice machine cleaner every six months keeps it in check. Damaged plating or a refrigerant leak at the plate is a technician job.',
    },
    dist: {
      c: 'Water',
      n: 'Water distribution tube',
      b: 'The pipe across the top of the evaporator. It spreads the water from the pump into an even film down the whole grid.',
      w: 'Blocked holes give a partial sheet: one side full, the other side thin or empty. It comes apart by hand for cleaning.',
    },
    probe: {
      c: 'Controls',
      n: 'Ice thickness probe',
      b: 'Hangs a set distance in front of the grid and tells the control board when the ice sheet is thick enough to harvest. It is adjustable and factory-set for the right bridge thickness.',
      w: 'Dirty or out of adjustment: thin, hollow cubes or a thick slab. A failed probe shows as an E19 event. Clean it with the machine; adjustment is a technician step.',
    },
    trough: {
      c: 'Water',
      n: 'Water trough',
      b: 'Holds the water the pump recirculates over the evaporator. Water that does not freeze runs back into it.',
      w: 'Slime and scale collect here first. It comes out for cleaning. Ice or water spilling over the edge usually means the curtain is off or the water level probe is dirty.',
    },
    pump: {
      c: 'Water · technician',
      n: 'Water pump',
      b: 'Pumps water from the trough up to the distribution tube for the whole freeze cycle, and keeps running while the dump valve purges the trough at harvest.',
      w: 'A pump that hums but moves little water, or a cracked impeller from scale, means no ice or a thin partial sheet. Replacement usually runs $400 to $700.',
    },
    levelprobe: {
      c: 'Controls',
      n: 'Water level probe',
      b: 'Two pins that tell the board when the trough is full. The inlet valve fills until water touches the probe and tops up during the freeze.',
      w: 'Coated with scale, it misreads: the trough overfills or never fills, and the board logs a water system fault (E20). Cleaned with the machine.',
    },
    curtain: {
      c: 'Controls · staff check',
      n: 'Water curtain',
      b: 'A plastic flap that hangs in front of the evaporator. It keeps water in, and when the ice sheet drops it swings open and closes again, which tells the board harvest is done. Here it is unhooked, as it is for cleaning.',
      w: 'The machine will not start with the curtain off. Left off or stuck open, the board logs a curtain switch fault (E12). Hook it back on both pins after cleaning.',
    },
    binswitch: {
      c: 'Controls',
      n: 'Bin switch and magnet',
      b: 'A magnet on the lower corner of the curtain and a magnetic reed switch on the frame. Curtain open, switch open.',
      w: 'When the bin is full, the falling sheet holds the curtain open; after 30 seconds the machine shuts off and waits until ice is used. A missing magnet or bad switch looks like a full bin that never empties. Switch replacement usually $185 to $285.',
    },
    display: {
      c: 'Controls',
      n: 'Touch display',
      b: 'Start, stop, the clean cycle, and the alert and event log. The log is the first thing our techs read.',
      w: 'Write down any alert before you power-cycle the machine, it helps us find intermittent faults.',
    },
    bin: {
      c: 'Storage',
      n: 'Ice storage bin',
      b: 'The insulated bin the head sits on. It is not refrigerated: ice slowly melts and drains, which is why the machine keeps topping it up.',
      w: 'Clean and sanitize the bin with the machine. A clogged bin drain floods the bin floor and grows slime.',
    },
    controlbox: {
      c: 'Controls · technician',
      n: 'Control board, contactor, capacitor',
      b: 'The board runs the sequence; the contactor switches the compressor and condenser fan; the run capacitor helps the compressor start and run.',
      w: 'Clicks but the compressor will not start: often the contactor or capacitor. Board work is a technician job, and the board keeps the event log we read on arrival.',
    },
    harvestvalve: {
      c: 'Refrigeration · technician',
      n: 'Harvest (hot gas) valve',
      b: 'A solenoid valve that sends hot refrigerant gas from the compressor straight into the evaporator, warming the plate so the ice sheet lets go.',
      w: 'Stuck closed: the sheet never drops (long harvest, E02). Leaking open: long freeze and small cubes. Replacement usually $340 to $540, EPA 608 work.',
    },
    txv: {
      c: 'Refrigeration · technician',
      n: 'Expansion valve',
      b: 'Meters liquid refrigerant into the evaporator. Its insulated bulb on the suction line tells it how much.',
      w: 'Starving or flooding the evaporator shows up as uneven freeze and TXV events (E07–E09). Sealed-system diagnosis, technician only.',
    },
    drier: {
      c: 'Refrigeration · technician',
      n: 'Filter drier',
      b: 'Catches moisture and debris in the liquid line. It is replaced any time the sealed system is opened.',
      w: 'A restricted drier starves the evaporator. Part of any leak repair.',
    },
    inletvalve: {
      c: 'Water · technician',
      n: 'Water inlet valve',
      b: 'Opens to fill the trough during prechill and tops it up in the freeze cycle, under the water level probe.',
      w: 'Weak fill (clogged screen, low pressure, old filter) means thin ice and low production. Leaking through, it keeps running water down the drain. Usually $260 to $420.',
    },
    dumpvalve: {
      c: 'Water · technician',
      n: 'Water dump valve',
      b: 'Opens at the start of every harvest to flush the trough water, with its minerals, down the drain, so each batch starts with fresh water.',
      w: 'Leaking: the trough drains during the freeze and the machine fills constantly. Stuck: minerals concentrate and scale builds fast. It comes apart for cleaning.',
    },
    condenser: {
      c: 'Refrigeration · staff check',
      n: 'Air-cooled condenser',
      b: 'Sheds the heat the machine pulled out of the water. Kitchen air is pulled through it by the fan.',
      w: 'The number one cause of long freeze cycles in restaurants: grease and lint on the fins. Keep the clearances open and have it cleaned with every service. High condenser temperature (E04) and high pressure trips (E05) usually start here.',
    },
    fan: {
      c: 'Refrigeration',
      n: 'Condenser fan',
      b: 'Pulls air through the condenser. A pressure control cycles it on and off in a cool room.',
      w: 'Fan not turning: the machine overheats and trips. Motor replacement usually $300 to $520.',
    },
    compressor: {
      c: 'Refrigeration · technician',
      n: 'Compressor',
      b: 'Pumps the refrigerant through the condenser and evaporator during the freeze, and supplies the hot gas for harvest.',
      w: 'The most expensive repair on the machine. Before condemning it our techs check the capacitor, contactor, condenser and charge. EPA 608 certified work.',
    },
  },
  brew: [
    {
      t: `The ${t('pump', 'water pump')} and the ${t('dumpvalve', 'dump valve')} run first to flush old water out of the ${t('trough', 'trough')}.`,
      cool: ['pump', 'trough'], flows: ['fRise'], view: 'ice',
      s: 'Water purge. Every start begins with fresh water.',
    },
    {
      t: `The ${t('harvestvalve', 'harvest valve')} opens for a few seconds to even out the pressures, then the ${t('compressor', 'compressor')} and the ${t('fan', 'condenser fan')} start.`,
      glow: ['compressor', 'harvestvalve'], view: 'machine',
      s: 'Start-up. Pressures equalize, then the refrigeration starts.',
    },
    {
      t: `Prechill: the ${t('evaporator', 'evaporator')} cools for about 30 seconds while the ${t('inletvalve', 'inlet valve')} fills the trough up to the ${t('levelprobe', 'water level probe')}.`,
      sc: 'Scale on the probe: the board misreads the level and the trough over- or under-fills.',
      cool: ['inletvalve'], flows: ['fFill'], view: 'machine',
      s: 'Prechill and fill.',
    },
    {
      t: `Freeze: the ${t('pump', 'pump')} sends water up to the ${t('dist', 'distribution tube')}. It runs down the ${t('evaporator', 'evaporator')} and freezes, cell by cell, into a sheet.`,
      sc: 'Half the holes are blocked: one side of the plate gets water, the other side freezes thin.',
      cool: ['pump', 'dist', 'evaporator'], flows: ['fRise', 'fDown'], view: 'ice',
      s: 'Freeze. Water keeps circulating; only the cold plate turns it to ice.',
      ssc: 'Scaled plate: freezing slows and the cycle runs long.',
    },
    {
      t: `Behind the plate, the ${t('compressor', 'compressor')} pushes refrigerant through the ${t('condenser', 'condenser')}, the ${t('drier', 'drier')} and the ${t('txv', 'expansion valve')} into the evaporator.`,
      sc: 'A greasy condenser cannot shed the heat. Pressures climb, freeze cycles stretch out, and production falls.',
      glow: ['compressor', 'condenser'], cool: ['txv', 'drier'], flows: ['fLiq'], view: 'machine',
      s: 'Refrigeration. The heat goes out the condenser.',
    },
    {
      t: `When the sheet is thick enough the ${t('probe', 'ice thickness probe')} signals the board to harvest.`,
      sc: 'A scaled probe reads wrong: early harvest gives hollow cubes, late harvest gives a slab.',
      cool: ['probe', 'evaporator'], view: 'ice',
      s: 'Ice thick enough. Time to harvest.',
    },
    {
      t: `Harvest: the ${t('dumpvalve', 'dump valve')} flushes the trough and the ${t('harvestvalve', 'harvest valve')} sends hot gas into the evaporator to loosen the sheet.`,
      glow: ['harvestvalve'], cool: ['dumpvalve'], flows: ['fHot', 'fDump'], view: 'machine',
      s: 'Hot gas harvest. Minerals go down the drain with the old water.',
    },
    {
      t: `The sheet slides off, pushes the ${t('curtain', 'curtain')} open and falls into the ${t('bin', 'bin')}. The ${t('binswitch', 'bin switch')} opens and closes, and the machine goes back to freeze.`,
      sc: 'Scale holds the sheet: it drops late or in pieces, and long harvests (E02) get logged.',
      cool: ['curtain', 'binswitch', 'bin'], flows: ['fDrop'], view: 'ice',
      s: 'Ice drops. If the bin is full the curtain stays open, and after 30 seconds the machine shuts off until ice is used.',
    },
  ],
  steam: [
    {
      t: `It starts with water hardness. Minerals the ${t('dumpvalve', 'dump valve')} does not flush build up as scale.`,
      cool: ['dumpvalve'], flows: ['fDump'], view: 'machine',
      s: 'Hard water is the norm across most of Southern California.',
    },
    {
      t: `The ${t('dist', 'distribution tube')} holes crust over and the ${t('evaporator', 'evaporator')} scales up. Freezing slows and the sheet sticks at harvest.`,
      cool: ['dist', 'evaporator'], flows: ['fRise', 'fDown'], view: 'ice',
      s: 'Smaller, uneven batches.',
    },
    {
      t: `The ${t('probe', 'ice thickness probe')} and the ${t('levelprobe', 'water level probe')} get coated and start reading wrong.`,
      cool: ['probe', 'levelprobe'], view: 'ice',
      s: 'Hollow cubes, slabs, or water problems.',
    },
    {
      t: `In a hot kitchen the ${t('condenser', 'condenser')} picks up grease. Freeze cycles run long, and the ${t('compressor', 'compressor')} works harder.`,
      glow: ['condenser', 'compressor'], view: 'machine',
      s: 'Long freeze alerts and high pressure trips.',
    },
    {
      t: `Our fix: descale and sanitize the food zone, clean the ${t('condenser', 'condenser')}, then check the ${t('harvestvalve', 'harvest valve')}, ${t('inletvalve', 'inlet valve')} and ${t('pump', 'pump')} against what the event log shows.`,
      cool: ['condenser', 'harvestvalve', 'inletvalve'], view: 'machine',
      s: 'Cleaning first, parts second. Most low-production calls end at cleaning.',
    },
  ],
  done: {
    brew: 'Batch done. Tap any part, or see why cube machines make less ice over time.',
    brewsc: 'That is six months of scale. Turn the mode off to compare.',
    steam: 'Scale and a dirty condenser cause most low-production calls. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your ice machine is doing. Red is what we check first, blue is next.',
    items: {
      noice: {
        t: 'No ice at all',
        s: ['curtain', 'inletvalve', 'pump', 'harvestvalve', 'compressor'],
        u: 'Curtain off or stuck open, no water, a dead pump, a stuck harvest valve, or the compressor.',
        c: 'Check the curtain is hooked on both pins, the water valve is open and the filter is not overdue. Then read the alert on the display before power-cycling.',
      },
      low: {
        t: 'Makes less ice than it used to',
        s: ['condenser', 'evaporator', 'dist', 'inletvalve'],
        u: 'A dirty condenser and scale, by a wide margin.',
        c: 'Production falls with room heat too, so compare on a normal day. A cleaning and condenser service fixes most of these.',
      },
      thin: {
        t: 'Thin, hollow or partial batches',
        s: ['dist', 'probe', 'inletvalve', 'pump'],
        u: 'Blocked distribution holes, a dirty or misadjusted thickness probe, weak water fill.',
        c: 'Look at the sheet: one empty side points at the distribution tube, hollow cubes everywhere at the probe or water fill.',
      },
      stuck: {
        t: 'Ice will not drop / one big slab',
        s: ['evaporator', 'harvestvalve', 'probe'],
        u: 'Scale holding the sheet, a harvest valve not opening, a probe harvesting late.',
        c: 'Do not chip ice off the plate with tools, the plating is soft. Turn it off and call us.',
      },
      leak: {
        t: 'Water on the floor or running nonstop',
        s: ['curtain', 'trough', 'dumpvalve', 'inletvalve'],
        u: 'Curtain off, a cracked trough, a leaking dump or inlet valve, or a clogged bin drain.',
        c: 'Check the curtain and the bin drain first. Constant water to the drain is usually a valve.',
      },
      shutoff: {
        t: 'Shuts off with ice not up to the top',
        s: ['binswitch', 'curtain'],
        u: 'The board thinks the bin is full: a curtain held open or a bad bin switch or magnet.',
        c: 'Make sure nothing holds the curtain open. If it still stops, it is the switch.',
      },
      hot: {
        t: 'Loud, hot or tripping',
        s: ['condenser', 'fan', 'compressor', 'controlbox'],
        u: 'A clogged condenser, a dead fan, or compressor start parts.',
        c: 'Keep the air clearances open and the condenser clean. Repeated high pressure trips need a technician before they cost a compressor.',
      },
    },
  },
};
