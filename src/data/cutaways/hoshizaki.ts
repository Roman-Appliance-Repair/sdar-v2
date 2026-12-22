// Hoshizaki KM modular crescent cuber (KM-340/515/650 MAJ class, air-cooled head).
// Layout from the Hoshizaki KM-515M_H parts list 71274 (main assembly, water circuit, control box)
// and the KM-340/515/650MAJ service manual 73220 (construction p. 7, water/refrigeration circuit
// p. 10, sequence flow chart p. 13, LED and audible alarms p. 38, bin control p. 26, float switch
// p. 28, maintenance schedule p. 50). Prices from our hoshizaki-error-codes / troubleshooting pages,
// pump from pricing.ts, diagnostic $150 per pricing.ts. Two generated pictures, no brand marks:
// the ice-making compartment with the front and top off (1024 grid, served x 100–940, y 55–1015)
// and the refrigeration compartment with the right side off (served x 40–1000, y 45–985).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const hoshizaki: CutawayData = {
  slug: 'hoshizaki',
  scope: 'hz',
  imgPrefix: 'hoshizaki',
  figLabel: 'FIG. 01 · Crescent cuber cutaway, ice compartment and refrigeration',
  views: [
    {
      key: 'ice', label: 'Ice compartment · front off',
      alt: 'Commercial crescent cube ice machine with the front and top off: two vertical evaporator plates back to back covered with crescent cubes, spray tubes along the top, the sloped cube guide below, the water tank with the float switch, the water pump, and the bin control paddle at the ice opening',
      baseImage: '/images/guides/hoshizaki/cutaway-ice',
      baseSize: [1260, 1440],
      viewBox: [100, 55, 840, 960],
      hidden: [
        { id: 'pRise', d: 'M330,790 C350,720 380,690 390,630 C405,420 400,260 385,160' },
        { id: 'pDownL', d: 'M285,185 L285,585' },
        { id: 'pDownR', d: 'M485,185 L485,600' },
        { id: 'pDrop', d: 'M380,605 C430,650 500,690 525,790' },
        { id: 'pOut', d: 'M250,840 C220,890 170,920 120,945' },
      ],
      flows: [
        { id: 'fRise', cls: 'cold', href: 'pRise' },
        { id: 'fDownL', cls: 'cold', href: 'pDownL' },
        { id: 'fDownR', cls: 'cold', href: 'pDownR' },
        { id: 'fDrop', cls: 'vent', href: 'pDrop' },
        { id: 'fOut', cls: 'vent', href: 'pOut' },
      ],
      shapes: [
        '<polygon data-part="evaporator" points="165,185 560,185 560,612 165,590"/>',
        '<polygon data-part="spraytube" points="188,132 566,132 566,182 188,182"/>',
        '<polygon data-part="cubeguide" points="195,585 570,598 580,700 440,722 200,642"/>',
        '<polygon data-part="tank" points="185,680 500,690 500,882 190,872"/>',
        '<polygon data-part="floatswitch" points="163,684 207,684 207,828 163,828"/>',
        '<polygon data-part="pump" points="228,758 392,758 392,874 228,874"/>',
        '<polygon data-part="bincontrol" points="480,714 586,714 586,872 480,872"/>',
      ].join('\n'),
      anchor: {
        evaporator: [380, 390], spraytube: [380, 158], cubeguide: [390, 640], tank: [440, 800], floatswitch: [185, 760],
        pump: [310, 820], bincontrol: [530, 800],
      },
    },
    {
      key: 'machine', label: 'Refrigeration · side off',
      alt: 'Refrigeration compartment of a commercial crescent cuber with the side off: inlet water valve with braided supply line, expansion valve with insulated bulb, cleaning valve, control box with board and ice-off-wash switch, compressor, condenser and fan, liquid line valve, hot gas valve, high-pressure switch and filter drier',
      baseImage: '/images/guides/hoshizaki/cutaway-machine',
      baseSize: [1440, 1410],
      viewBox: [40, 45, 960, 940],
      hidden: [
        { id: 'pHot', d: 'M700,700 C770,650 835,570 846,480 C852,380 790,250 560,170 L330,165' },
        { id: 'pLiq', d: 'M900,820 C860,790 835,760 832,735 L832,600 C840,500 870,420 895,360 C760,320 560,330 420,390' },
        { id: 'pFill', d: 'M470,240 C400,232 330,222 240,205' },
      ],
      flows: [
        { id: 'fHot', cls: 'hot hidden', href: 'pHot' },
        { id: 'fLiq', cls: 'hot hidden', href: 'pLiq' },
        { id: 'fFill', cls: 'cold', href: 'pFill' },
      ],
      shapes: [
        '<polygon data-part="condenser" points="690,145 945,145 945,845 690,845"/>',
        '<polygon data-part="fan" points="660,270 836,270 836,548 660,548"/>',
        '<polygon data-part="llv" points="848,318 942,318 942,396 848,396"/>',
        '<polygon data-part="hotgasvalve" points="812,420 880,420 880,528 812,528"/>',
        '<polygon data-part="hpswitch" points="868,528 936,528 936,600 868,600"/>',
        '<polygon data-part="drier" points="802,600 862,600 862,736 802,736"/>',
        '<polygon data-part="inletvalve" points="340,180 476,180 476,306 340,306"/>',
        '<polygon data-part="txv" points="388,358 446,358 446,626 394,626"/>',
        '<polygon data-part="cleaningvalve" points="294,568 378,568 378,676 294,676"/>',
        '<polygon data-part="controlbox" points="294,690 492,690 492,940 294,940"/>',
        '<polygon data-part="compressor" points="470,515 726,515 726,852 470,852"/>',
      ].join('\n'),
      anchor: {
        condenser: [918, 700], fan: [748, 410], llv: [895, 357], hotgasvalve: [846, 474], hpswitch: [902, 564],
        drier: [832, 668], inletvalve: [408, 243], txv: [420, 492], cleaningvalve: [336, 622], controlbox: [393, 815],
        compressor: [598, 684],
      },
    },
  ],
  controls: { start: 'Make a batch of ice', steam: 'Why it makes less ice', scale: 'A year of scale', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Water' },
    { cls: 'h', text: 'Refrigerant' },
    { cls: 'v', text: 'Ice and drain water out' },
  ],
  idle: 'Tap any part on either picture, or run a cycle and follow the water and the refrigerant.',
  lead: 'Two walk-throughs: how a crescent cuber freezes and drops a batch, and the chain behind most "it makes less ice than it used to" calls.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether it is something your staff can check or a technician job. Turn on the scale mode to see four parts after a year without a cleaning.',
  },
  scale: {
    part: 'evaporator',
    on: 'Scale mode: tap the evaporator, the spray tubes, the float switch or the condenser to see clean next to a year later.',
    off: 'Back to a clean machine.',
  },
  negParts: ['evaporator', 'spraytube', 'floatswitch', 'condenser'],
  negLbl: { a: 'Clean', b: 'A year later' },
  negCap: {
    evaporator: 'Scale in the cube cells. Cubes freeze cloudy and slow, and at harvest they cling to the plate instead of dropping.',
    spraytube: 'Nozzles crusted shut. Parts of the plate get no water, and those rows come out small or missing.',
    floatswitch: 'Scale on the float. It sticks, and the board either thinks the tank never fills or never empties: no start, or a freeze that never ends.',
    condenser: 'Lint, flour and grease in the fins. The machine cannot shed heat, freeze cycles stretch out, and the high-pressure switch starts tripping.',
  },
  parts: {
    evaporator: {
      c: 'Ice making',
      n: 'Evaporator plates',
      b: 'Two vertical plates mounted back to back with refrigerant tubing between them. Water sprayed over the outside freezes into rows of crescent cubes, flat side against the plate.',
      w: 'Scale on the plates is the classic low-production and slow-harvest cause. Descale with an approved ice machine cleaner. Never pry cubes off with a tool; a gouge or puncture is a refrigerant leak.',
    },
    spraytube: {
      c: 'Water',
      n: 'Spray tubes',
      b: 'Run along the top of the plates and spray the circulating water down their outside faces during the freeze.',
      w: 'Blocked nozzles leave dry spots: whole columns of small or missing cubes. They pull off for cleaning.',
    },
    cubeguide: {
      c: 'Water',
      n: 'Cube guide',
      b: 'A sloped plastic grid under the plates. Water falls through it back to the tank; falling cubes slide over it and out the opening into the bin.',
      w: 'Cracked or out of place, cubes drop into the tank and jam things up. Slime grows on it, so it is cleaned with the machine.',
    },
    tank: {
      c: 'Water',
      n: 'Water tank',
      b: 'Holds the water the pump recirculates. As the water turns to ice on the plates, the level in the tank drops.',
      w: 'Slime and scale settle here first. Cloudy water and white flakes mean it is overdue for a cleaning.',
    },
    floatswitch: {
      c: 'Controls',
      n: 'Float switch',
      b: 'A float in a small cylinder in the tank. It confirms the tank filled before the compressor starts, and it ends the freeze cycle when the water level drops far enough.',
      w: 'Stuck by scale it causes no-start, short freezes or a freeze that runs to the timer (3-beep alarm). It comes out for cleaning; the manual covers it step by step for techs.',
    },
    pump: {
      c: 'Water · technician',
      n: 'Water pump',
      b: 'Runs forward in the freeze to send water to the spray tubes. During pump-out it stops, then runs in reverse for a few seconds to push the tank water down the drain.',
      w: 'A weak pump or a worn seal means thin, uneven batches and long freezes. Replacement usually runs $400 to $700.',
    },
    bincontrol: {
      c: 'Controls · staff check',
      n: 'Bin control',
      b: 'A paddle on a lever hanging in the ice opening, with a magnet and a proximity switch. When ice in the bin pushes the paddle, the machine stops at the end of the cycle.',
      w: 'Scale can make the paddle stick: the machine stops with an empty bin, or keeps going with a full one. Keep scoops and bags clear of it.',
    },
    inletvalve: {
      c: 'Water · technician',
      n: 'Inlet water valve',
      b: 'Fills the tank at start-up and opens again during every harvest: that water runs over the inside of the plates to help the cubes let go, then refills the tank.',
      w: 'Clogged inlet screen: slow fill and long harvests. Leaking through during the freeze: the float never drops and freezes run long. Usually $260 to $420.',
    },
    txv: {
      c: 'Refrigeration · technician',
      n: 'Expansion valve',
      b: 'Meters liquid refrigerant into the evaporator. Its bulb under the black insulation reads the outlet temperature.',
      w: 'A bad valve starves or floods the plates: uneven batches, long freezes. Sealed-system diagnosis, technician only.',
    },
    cleaningvalve: {
      c: 'Water · staff check',
      n: 'Cleaning valve',
      b: 'Opened only during cleaning so the cleaner and sanitizer also flow over the inside of the evaporator plates.',
      w: 'Left open after cleaning, the machine will not restart. Close it before switching back to ice.',
    },
    controlbox: {
      c: 'Controls · technician',
      n: 'Control box',
      b: 'The control board with its LEDs, alarm buzzer and reset button, plus the ICE / OFF / WASH switch used for cleaning.',
      w: 'Count the beeps before you reset: 1 beep is high evaporator temperature, 2 beeps a harvest over 20 minutes twice in a row, 3 beeps a freeze over the timer twice in a row. Board replacement usually $480 to $820.',
    },
    compressor: {
      c: 'Refrigeration · technician',
      n: 'Compressor',
      b: 'Pumps refrigerant for the freeze and supplies the hot gas for the harvest.',
      w: 'Usually the last thing to suspect. Our techs check the condenser, the charge, the valves and the start parts first. EPA 608 certified work.',
    },
    condenser: {
      c: 'Refrigeration · staff check',
      n: 'Air-cooled condenser',
      b: 'Sheds the heat pulled out of the water. Air comes in through the filters behind the front louvers.',
      w: 'Hoshizaki calls for checking the front air filters every two weeks and the condenser every year, more often in a kitchen. Dirty, it is the most common cause of long freezes. Condenser cleaning usually $245 to $385.',
    },
    fan: {
      c: 'Refrigeration',
      n: 'Condenser fan',
      b: 'Pulls air through the condenser during the freeze.',
      w: 'Not turning: head pressure climbs, the high-pressure switch trips. Fan motor usually $300 to $520.',
    },
    llv: {
      c: 'Refrigeration · technician',
      n: 'Liquid line valve',
      b: 'Opens during the freeze to feed liquid refrigerant to the expansion valve, and closes for the harvest.',
      w: 'Not opening: no cooling in the freeze. Leaking through: long harvests and the 2-beep alarm.',
    },
    hotgasvalve: {
      c: 'Refrigeration · technician',
      n: 'Hot gas valve',
      b: 'Opens during the harvest and sends hot refrigerant gas from the compressor into the evaporator to warm the plates.',
      w: 'Not opening: cubes never drop (2-beep alarm). Leaking through: long freezes (3-beep alarm). Usually $340 to $540.',
    },
    hpswitch: {
      c: 'Safety',
      n: 'High-pressure switch',
      b: 'Cuts the machine off if the refrigerant pressure gets too high, usually from a dirty condenser or a dead fan.',
      w: 'Trips over and over: fix the cause before it costs a compressor.',
    },
    drier: {
      c: 'Refrigeration · technician',
      n: 'Filter drier',
      b: 'Catches moisture and debris in the liquid line. Replaced any time the sealed system is opened.',
      w: 'Part of every leak repair.',
    },
  },
  brew: [
    {
      t: `Start-up: the ${t('inletvalve', 'inlet water valve')} fills the ${t('tank', 'tank')} for one minute, then the board checks the ${t('floatswitch', 'float switch')}.`,
      sc: 'A float stuck with scale reads "empty", and the machine goes back to fill again and again.',
      cool: ['inletvalve', 'tank', 'floatswitch'], flows: ['fFill'], view: 'machine',
      s: '1-minute fill. No water, no compressor.',
    },
    {
      t: `First harvest: the ${t('compressor', 'compressor')} starts with the ${t('hotgasvalve', 'hot gas valve')} open, warming the ${t('evaporator', 'evaporator')} until its thermistor reads 48°F.`,
      glow: ['compressor', 'hotgasvalve'], flows: ['fHot'], view: 'machine',
      s: 'The cycle always starts with a harvest, so the plates are clear.',
    },
    {
      t: `Freeze: the ${t('llv', 'liquid line valve')} opens and refrigerant runs through the ${t('drier', 'drier')} and the ${t('txv', 'expansion valve')} into the plates. The ${t('fan', 'fan')} pushes the heat out of the ${t('condenser', 'condenser')}.`,
      sc: 'A greasy condenser: pressures climb and the freeze stretches out.',
      glow: ['compressor', 'condenser'], cool: ['llv', 'txv', 'drier'], flows: ['fLiq'], view: 'machine',
      s: 'Refrigeration. Heat out the condenser.',
    },
    {
      t: `The ${t('pump', 'pump')} sends tank water to the ${t('spraytube', 'spray tubes')}, and it runs down the outside of the ${t('evaporator', 'plates')}, freezing into crescent cubes.`,
      sc: 'Half the nozzles are crusted shut: some columns of cubes never grow.',
      cool: ['pump', 'spraytube', 'evaporator'], flows: ['fRise', 'fDownL', 'fDownR'], view: 'ice',
      s: 'Freeze. Water keeps circulating; the cold plates turn it into cubes.',
      ssc: 'Scaled plates freeze slower. Every batch takes longer.',
    },
    {
      t: `As water becomes ice, the ${t('tank', 'tank')} level drops until the ${t('floatswitch', 'float switch')} opens. That ends the freeze.`,
      sc: 'A stuck float never opens: the freeze runs to the timer, twice, and the 3-beep alarm sounds.',
      cool: ['floatswitch', 'tank'], view: 'ice',
      s: 'The float decides when the batch is done. Minimum freeze is 5 minutes.',
    },
    {
      t: `Harvest: the ${t('hotgasvalve', 'hot gas valve')} warms the plates while the ${t('inletvalve', 'inlet valve')} runs fresh water over their inside to help the cubes let go and to refill the tank.`,
      glow: ['hotgasvalve'], cool: ['inletvalve'], flows: ['fHot', 'fFill'], view: 'machine',
      s: 'Hot gas plus water assist.',
    },
    {
      t: `The cubes slide off, over the ${t('cubeguide', 'cube guide')} and into the bin past the ${t('bincontrol', 'bin control')} paddle.`,
      sc: 'Scale holds the cubes: harvests run long, and past 20 minutes twice the 2-beep alarm sounds.',
      cool: ['cubeguide', 'bincontrol'], flows: ['fDrop'], view: 'ice',
      s: 'Ice drops. When the bin is full, the ice pushes the paddle and the machine stops after the cycle.',
    },
    {
      t: `Every tenth cycle by default, the ${t('pump', 'pump')} stops, then runs in reverse to push the ${t('tank', 'tank')} water down the drain.`,
      cool: ['pump', 'tank'], flows: ['fOut'], view: 'ice',
      s: 'Pump-out. Minerals leave with the old water.',
    },
  ],
  steam: [
    {
      t: `Hard water leaves minerals in the ${t('tank', 'tank')} between pump-outs, and they start to coat everything wet.`,
      cool: ['tank'], flows: ['fRise'], view: 'ice',
      s: 'Hard water is the norm across most of Southern California.',
    },
    {
      t: `The ${t('spraytube', 'spray tube')} nozzles clog and the ${t('evaporator', 'plates')} scale up. Cubes come out small, cloudy and slow, and they cling at harvest.`,
      cool: ['spraytube', 'evaporator'], flows: ['fDownL', 'fDownR'], view: 'ice',
      s: 'Smaller batches, longer cycles.',
    },
    {
      t: `The ${t('floatswitch', 'float switch')} and the ${t('bincontrol', 'bin control')} paddle stick. Freezes run to the timer, or the machine stops with an empty bin.`,
      cool: ['floatswitch', 'bincontrol'], view: 'ice',
      s: '3-beep alarms and mystery shutdowns.',
    },
    {
      t: `Meanwhile the ${t('condenser', 'condenser')} loads up with lint and grease. The ${t('compressor', 'compressor')} works harder and the ${t('hpswitch', 'high-pressure switch')} trips.`,
      glow: ['condenser', 'compressor', 'hpswitch'], view: 'machine',
      s: 'Long freezes and high-pressure trips.',
    },
    {
      t: `Our fix: descale and sanitize the water side, clean the ${t('condenser', 'condenser')}, then check the ${t('hotgasvalve', 'hot gas valve')}, the ${t('inletvalve', 'inlet valve')} and the ${t('pump', 'pump')} against the alarm the board shows.`,
      cool: ['condenser', 'hotgasvalve', 'inletvalve'], view: 'machine',
      s: 'Cleaning first, parts second.',
    },
  ],
  done: {
    brew: 'Batch done. Tap any part, or see why crescent cubers make less ice over time.',
    brewsc: 'That is a year of scale. Turn the mode off to compare.',
    steam: 'Scale and a dirty condenser cause most low-production calls. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your ice machine is doing. Red is what we check first, blue is next.',
    items: {
      noice: {
        t: 'No ice at all',
        s: ['floatswitch', 'inletvalve', 'bincontrol', 'pump', 'compressor'],
        u: 'No water, a stuck float, a bin control that thinks the bin is full, or a pump or refrigeration fault.',
        c: 'Check the water valve and filter, that the switch is on ICE and the cleaning valve is closed, and count any beeps before resetting.',
      },
      low: {
        t: 'Makes less ice than it used to',
        s: ['condenser', 'evaporator', 'spraytube', 'inletvalve'],
        u: 'A dirty condenser or air filters, and scale.',
        c: 'Wash the front air filters first. Then a full cleaning and condenser service fixes most of these.',
      },
      small: {
        t: 'Small, cloudy or missing cubes',
        s: ['spraytube', 'pump', 'evaporator', 'txv'],
        u: 'Clogged spray nozzles, a weak pump, scale, or a refrigerant feed problem.',
        c: 'Look at which cubes are missing. Whole columns point at the spray tubes; the whole plate thin points at water or refrigerant.',
      },
      stuck: {
        t: 'Ice won\'t drop / 2 beeps',
        s: ['hotgasvalve', 'evaporator', 'inletvalve', 'llv'],
        u: 'Harvest running over 20 minutes: hot gas valve, scale, harvest water, or a leaking liquid line valve.',
        c: 'Do not pry cubes off the plates. Note the beeps, power it off and call us.',
      },
      beeps: {
        t: '3 beeps / freezes too long',
        s: ['floatswitch', 'inletvalve', 'hotgasvalve', 'pump', 'condenser'],
        u: 'A float stuck closed, an inlet or hot gas valve leaking through, a weak pump, or a dirty condenser.',
        c: 'Clean the air filters and check the float moves freely. Then it is a technician diagnosis.',
      },
      leak: {
        t: 'Water on the floor or constant drain',
        s: ['inletvalve', 'tank', 'cubeguide', 'cleaningvalve'],
        u: 'An inlet valve leaking through, a cracked tank, a cube guide out of place, or a clogged bin drain.',
        c: 'Check the bin drain and that the cube guide sits right. Constant water to the drain is usually the inlet valve.',
      },
      shutoff: {
        t: 'Stops with the bin not full',
        s: ['bincontrol'],
        u: 'The bin control paddle is stuck or blocked.',
        c: 'Make sure nothing leans on the paddle and that it swings freely. Scale on it is cleaned off with the machine.',
      },
    },
  },
};
