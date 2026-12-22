// Walk-in cooler, split system: unit cooler inside the box, air-cooled condensing unit on the roof.
// Facts from Heatcraft (Bohn / Larkin / Climate Control) manuals: H-IM-UC unit cooler installation
// and operation (condensate drain lines, evaporator troubleshooting chart) and H-IM-81E PRO3
// packaged system (refrigeration/defrost sequence tables: cooler set point 34°F with a 2°F
// differential, 4-minute minimum compressor off time, 6-hour electric defrost terminated at 65°F
// coil, 2-minute drip, fan delay; high-temp models use air off-cycle defrost 4 times a day).
// Prices from our walk-in-cooler-repair / walk-in-door-repair pages; $199 walk-in diagnostic per
// pricing.ts. Two generated pictures, no brand marks: inside the box (1024 grid, served x 40–1000,
// y 20–1010) and the rooftop condensing unit, front panel off (served x 30–1010, y 120–1000).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const walkIn: CutawayData = {
  slug: 'walk-in',
  scope: 'wi',
  imgPrefix: 'walk-in',
  figLabel: 'FIG. 01 · Walk-in cooler, inside the box and the condensing unit on the roof',
  views: [
    {
      key: 'box', label: 'Inside the box',
      alt: 'Inside an empty walk-in cooler: the unit cooler on the ceiling with two fans, the coil behind it, the drain pan and copper drain line, the expansion valve on the refrigerant lines, the light, the insulated door with gasket, hinges, closer and inside safety release, a strip curtain and the temperature display',
      baseImage: '/images/guides/walk-in/cutaway-box',
      baseSize: [1440, 1485],
      viewBox: [40, 20, 960, 990],
      hidden: [
        { id: 'pLiqIn', d: 'M135,70 C140,130 160,190 178,232' },
        { id: 'pAir', d: 'M430,250 C560,330 690,430 850,560' },
        { id: 'pReturn', d: 'M330,600 C250,500 190,380 170,280' },
        { id: 'pDrain', d: 'M300,335 C330,360 365,345 378,390 C400,420 440,435 470,450' },
        { id: 'pLeak', d: 'M700,600 C620,520 520,420 430,300' },
      ],
      flows: [
        { id: 'fLiqIn', cls: 'hot hidden', href: 'pLiqIn' },
        { id: 'fAir', cls: 'cold', href: 'pAir' },
        { id: 'fReturn', cls: 'cold', href: 'pReturn' },
        { id: 'fDrain', cls: 'vent', href: 'pDrain' },
        { id: 'fLeak', cls: 'steam', href: 'pLeak' },
      ],
      shapes: [
        '<polygon data-part="evapcoil" points="100,158 230,158 230,292 100,292"/>',
        '<polygon data-part="unitcooler" points="228,60 342,60 342,352 228,352"/>',
        '<polygon data-part="fans" points="342,126 496,126 496,324 342,324"/>',
        '<polygon data-part="drainpan" points="100,286 416,300 416,388 100,322"/>',
        '<polygon data-part="drainline" points="262,330 380,318 482,418 482,462 446,448 262,388"/>',
        '<polygon data-part="txv" points="148,204 206,204 206,264 148,264"/>',
        '<polygon data-part="light" points="624,184 682,184 682,272 624,272"/>',
        '<polygon data-part="curtain" points="546,344 590,344 590,800 546,800"/>',
        '<polygon data-part="door" points="598,362 790,362 790,826 598,826"/>',
        '<polygon data-part="gasket" points="782,356 806,356 806,830 782,830"/>',
        '<polygon data-part="hinges" points="570,568 636,568 636,604 570,604"/>',
        '<polygon data-part="closer" points="702,346 742,346 742,400 702,400"/>',
        '<polygon data-part="release" points="720,574 792,574 792,606 720,606"/>',
        '<polygon data-part="thermostat" points="826,470 872,470 872,502 826,502"/>',
      ].join('\n'),
      anchor: {
        evapcoil: [165, 225], unitcooler: [285, 120], fans: [420, 225], drainpan: [250, 320], drainline: [420, 420],
        txv: [177, 234], light: [653, 228], curtain: [568, 700], door: [690, 700], gasket: [794, 480], hinges: [603, 586],
        closer: [722, 373], release: [756, 590], thermostat: [849, 486],
      },
    },
    {
      key: 'unit', label: 'Condensing unit · roof',
      alt: 'Air-cooled walk-in condensing unit on a restaurant roof with the front panel off: condenser coil and fan, scroll compressor, liquid receiver, filter drier, sight glass, pressure controls, electrical box with contactor, service valves and the insulated line set running to the box',
      baseImage: '/images/guides/walk-in/cutaway-unit',
      baseSize: [1470, 1320],
      viewBox: [30, 120, 980, 880],
      hidden: [
        { id: 'pHot', d: 'M470,360 C420,250 300,180 130,200' },
        { id: 'pLiq', d: 'M120,700 C160,770 260,770 320,740 C450,700 560,640 596,580 C640,620 760,640 1000,640' },
        { id: 'pSuc', d: 'M1000,600 C820,610 640,560 540,520' },
        { id: 'pHeat', d: 'M380,400 C330,300 260,220 190,150' },
      ],
      flows: [
        { id: 'fHot', cls: 'hot hidden', href: 'pHot' },
        { id: 'fLiq', cls: 'hot hidden', href: 'pLiq' },
        { id: 'fSuc', cls: 'hot hidden', href: 'pSuc' },
        { id: 'fHeat', cls: 'steam', href: 'pHeat' },
      ],
      shapes: [
        '<polygon data-part="condenser" points="78,150 582,166 582,210 214,210 214,704 78,704"/>',
        '<polygon data-part="condfan" points="214,210 562,210 562,592 214,592"/>',
        '<polygon data-part="receiver" points="314,628 656,628 656,806 314,806"/>',
        '<polygon data-part="compressor" points="394,344 558,344 562,646 394,646"/>',
        '<polygon data-part="drier" points="566,500 626,500 626,602 566,602"/>',
        '<polygon data-part="sightglass" points="152,712 218,712 218,778 152,778"/>',
        '<polygon data-part="pressurecontrols" points="164,542 302,542 302,618 164,618"/>',
        '<polygon data-part="elecbox" points="574,194 730,194 730,416 574,416"/>',
        '<polygon data-part="valves" points="648,628 712,628 712,688 648,688"/>',
        '<polygon data-part="lineset" points="714,580 1016,574 1016,672 714,684"/>',
      ].join('\n'),
      anchor: {
        condenser: [140, 420], condfan: [300, 400], receiver: [400, 740], compressor: [476, 500], drier: [596, 552],
        sightglass: [185, 745], pressurecontrols: [233, 580], elecbox: [652, 305], valves: [680, 658], lineset: [860, 628],
      },
    },
  ],
  controls: { start: 'Run a cooling cycle', steam: 'Why it stops holding temp', scale: 'Six months of neglect', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Cold air' },
    { cls: 'h', text: 'Refrigerant' },
    { cls: 'v', text: 'Melt water out' },
  ],
  idle: 'Tap any part on either picture, or run a cycle and follow the air, the refrigerant and the melt water.',
  lead: 'Two walk-throughs: how a split-system walk-in cooler pulls heat out of the box and dumps it on the roof, and the chain behind most "it won\'t hold temperature" calls.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether your staff can check it or it is a technician job. Turn on the neglect mode to see four parts after six months without attention.',
  },
  scale: {
    part: 'evapcoil',
    on: 'Neglect mode: tap the coil, the drain pan, the door gasket or the rooftop condenser to see good next to six months of neglect.',
    off: 'Back to a well-kept walk-in.',
  },
  negParts: ['evapcoil', 'drainpan', 'gasket', 'condenser'],
  negLbl: { a: 'Good', b: 'Six months later' },
  negCap: {
    evapcoil: 'An iced coil. Air cannot get through, the box warms up even though the condensing unit never stops.',
    drainpan: 'A frozen pan and drain. Melt water has nowhere to go, it refreezes and grows into the coil, or drips on the product.',
    gasket: 'A torn gasket. Warm, wet kitchen air leaks in all day, frosts the frame and loads the coil with ice.',
    condenser: 'Lint, leaves and exhaust grease on the roof. The unit cannot dump heat, runs hot and trips on high pressure in the afternoon.',
  },
  parts: {
    evapcoil: {
      c: 'Refrigeration',
      n: 'Evaporator coil',
      b: 'The finned coil inside the unit cooler. Refrigerant boils in its tubes and pulls heat out of the box air blown through it.',
      w: 'A light even frost is normal. A solid block of ice is not: defrost, airflow or door problems. Do not chip it, the fins and tubes puncture easily.',
    },
    unitcooler: {
      c: 'Refrigeration',
      n: 'Unit cooler',
      b: 'The evaporator housing hung from the ceiling: coil, fans, drain pan, and on freezers the defrost heaters and a defrost thermostat.',
      w: 'Keep product and boxes off the front and back of it. Blocked airflow is the easiest way to lose temperature.',
    },
    fans: {
      c: 'Refrigeration · technician',
      n: 'Evaporator fans',
      b: 'Pull box air through the coil and throw the cold air across the box. On a cooler they also keep running during the off-cycle defrost.',
      w: 'One fan out means a warm box and a coil that ices on one side. Fan motor usually $320 to $520.',
    },
    drainpan: {
      c: 'Drain',
      n: 'Drain pan',
      b: 'Catches the melt water from every defrost and sends it to the drain line. Freezers have a heater in it.',
      w: 'Ice in the pan means a dead pan or drain heater, a unit that is not pitched to the drain, or a plugged line.',
    },
    drainline: {
      c: 'Drain · staff check',
      n: 'Condensate drain line',
      b: 'Carries melt water out of the box. Heatcraft calls for at least 1/4 inch per foot of pitch, a trap in a warm space, and an open drain, never piped straight into the sewer.',
      w: 'Clogged or frozen: water on the floor under the unit, or ice building back into the coil. In freezers the line runs with a heater.',
    },
    txv: {
      c: 'Refrigeration · technician',
      n: 'Expansion valve',
      b: 'Meters liquid refrigerant into the coil. Its bulb on the suction line reads the coil outlet temperature and keeps the superheat in range.',
      w: 'Wrong superheat: a box that runs warm or a coil that floods. Field adjustment or replacement, usually $480 to $680.',
    },
    light: {
      c: 'Box',
      n: 'Vaporproof light',
      b: 'The sealed fixture inside the box, usually on a switch outside the door.',
      w: 'Left on all night it is a small heater. A light that stays on with the door closed usually means a bad switch.',
    },
    curtain: {
      c: 'Box · staff check',
      n: 'Strip curtain',
      b: 'Clear strips inside the door frame that hold back warm air while the door stands open for a delivery.',
      w: 'Tied back or missing strips: much more warm air and frost every time the door opens.',
    },
    door: {
      c: 'Box',
      n: 'Insulated door',
      b: 'An insulated panel door. In coolers and freezers it carries a heater wire in the frame to keep the gasket from freezing to it.',
      w: 'A door that does not shut by itself or sweats around the frame is costing you cold air all day.',
    },
    gasket: {
      c: 'Box · staff check',
      n: 'Door gasket',
      b: 'The magnetic rubber seal around the door. It is the only thing between your product and the kitchen.',
      w: 'Torn, flattened or frosted along the frame: replace it. A door gasket or hinge repair usually runs $200 to $400.',
    },
    hinges: {
      c: 'Box',
      n: 'Cam-lift hinges',
      b: 'Lift the door as it opens and drop it back onto the gasket as it closes.',
      w: 'Worn or sagging hinges leave a gap at the top or bottom of the door. Usually adjusted or replaced with the gasket.',
    },
    closer: {
      c: 'Box',
      n: 'Door closer',
      b: 'Pulls the door shut after each trip in and out.',
      w: 'Weak or broken, the door hangs open a few inches during service. That is where a lot of iced coils come from.',
    },
    release: {
      c: 'Safety',
      n: 'Inside safety release',
      b: 'The push knob on the inside of the latch. Anyone inside can always open the door.',
      w: 'Must always work. Never padlock a door in a way that blocks it.',
    },
    thermostat: {
      c: 'Controls · staff check',
      n: 'Temperature display / control',
      b: 'Reads the box sensor and calls for cooling. In Heatcraft\'s cooler example the set point is 34°F, with cooling restarting at 36°F.',
      w: 'Write the temperature down twice a day. A slow climb over a few days is the earliest warning you get.',
    },
    condenser: {
      c: 'Refrigeration · staff check',
      n: 'Condenser coil',
      b: 'On the roof. Dumps the heat taken out of the box into the outside air.',
      w: 'Lint, cottonwood fluff, leaves and kitchen exhaust grease clog it fast on a restaurant roof. Cleaning usually $200 to $280.',
    },
    condfan: {
      c: 'Refrigeration · technician',
      n: 'Condenser fan',
      b: 'Pushes outside air through the condenser while the compressor runs.',
      w: 'Not turning: pressure climbs and the high-pressure control trips. Fan motor usually $380 to $580.',
    },
    compressor: {
      c: 'Refrigeration · technician',
      n: 'Compressor',
      b: 'Pumps the refrigerant around the whole system. Cycles on and off with the box temperature.',
      w: 'The last thing to suspect and the most expensive part. Replacement usually $1,800 to $3,200. EPA 608 certified work.',
    },
    receiver: {
      c: 'Refrigeration',
      n: 'Liquid receiver',
      b: 'Holds the liquid refrigerant leaving the condenser, ready for the line set.',
      w: 'No service of its own, but a short charge shows up here first.',
    },
    drier: {
      c: 'Refrigeration · technician',
      n: 'Filter drier',
      b: 'Catches moisture and debris in the liquid line.',
      w: 'A restricted drier starves the coil. Replaced any time the system is opened.',
    },
    sightglass: {
      c: 'Refrigeration',
      n: 'Sight glass',
      b: 'A window in the liquid line. A steady stream of bubbles can mean low charge; the colored dot shows moisture.',
      w: 'Read by the technician with the system running. Leak repair and recharge usually $700 to $1,500.',
    },
    pressurecontrols: {
      c: 'Safety',
      n: 'Pressure controls',
      b: 'Low-pressure control cycles or protects the compressor; high-pressure control shuts it down when the head pressure gets too high.',
      w: 'High-pressure trips on hot afternoons almost always trace back to a dirty condenser or a dead fan.',
    },
    elecbox: {
      c: 'Controls · technician',
      n: 'Electrical box',
      b: 'Contactor, capacitors and the wiring that starts the compressor and the condenser fan.',
      w: 'Burned contactor points and failed capacitors are common, cheap fixes. Technician only.',
    },
    valves: {
      c: 'Refrigeration · technician',
      n: 'Service valves',
      b: 'Where the technician connects gauges and isolates the unit.',
      w: 'Caps on and tight. A missing cap is a slow leak.',
    },
    lineset: {
      c: 'Refrigeration',
      n: 'Line set',
      b: 'The insulated suction line and the liquid line between the roof and the unit cooler.',
      w: 'Sun-rotted insulation on the suction line adds heat and sweats. Worth rewrapping.',
    },
  },
  brew: [
    {
      t: `The box warms past the set point and the ${t('thermostat', 'control')} calls for cooling.`,
      cool: ['thermostat'], view: 'box',
      s: 'Heatcraft cooler example: 34°F set point, cooling restarts at 36°F.',
    },
    {
      t: `On the roof the ${t('compressor', 'compressor')} starts and the ${t('condfan', 'condenser fan')} pushes heat out through the ${t('condenser', 'condenser')}.`,
      sc: 'A condenser packed with lint and grease: the unit runs hot, and on a warm afternoon the high-pressure control trips.',
      glow: ['compressor', 'condenser', 'condfan'], flows: ['fHot', 'fHeat'], view: 'unit',
      s: 'Heat leaves the building on the roof.',
    },
    {
      t: `Liquid refrigerant collects in the ${t('receiver', 'receiver')}, passes the ${t('drier', 'drier')} and the ${t('sightglass', 'sight glass')}, and runs down the ${t('lineset', 'line set')} to the box.`,
      glow: ['receiver', 'drier', 'sightglass', 'lineset'], flows: ['fLiq'], view: 'unit',
      s: 'Liquid line to the box.',
    },
    {
      t: `The ${t('txv', 'expansion valve')} meters it into the ${t('evapcoil', 'coil')}, and the ${t('fans', 'fans')} pull box air through the coil and blow it back out cold.`,
      sc: 'An iced coil: the fans spin, the compressor runs, and almost no air gets through.',
      cool: ['txv', 'evapcoil', 'fans'], flows: ['fLiqIn', 'fAir', 'fReturn'], view: 'box',
      s: 'Cooling. Air in the back, cold air out the front.',
      ssc: 'A warm box with a unit that never stops.',
    },
    {
      t: `Cold refrigerant gas returns up the ${t('lineset', 'suction line')} to the ${t('compressor', 'compressor')}. When the box reaches set point, the compressor stops.`,
      glow: ['compressor', 'lineset'], flows: ['fSuc'], view: 'unit',
      s: 'Heatcraft holds a minimum 4-minute off time before a restart.',
    },
    {
      t: `Defrost: on most coolers the compressor stays off while the ${t('fans', 'fans')} keep moving box air, above freezing, over the ${t('evapcoil', 'coil')}. Freezers use heaters instead, and the fans wait until the coil refreezes.`,
      sc: 'Not enough defrosts for the door traffic: the frost never fully clears and builds into ice.',
      cool: ['fans', 'evapcoil'], view: 'box',
      s: 'Frost melts off the coil several times a day.',
    },
    {
      t: `The melt water runs into the ${t('drainpan', 'drain pan')} and out the ${t('drainline', 'drain line')} to an open drain.`,
      sc: 'A frozen or plugged drain: water on the floor, or a slab of ice growing back into the coil.',
      cool: ['drainpan', 'drainline'], flows: ['fDrain'], view: 'box',
      s: 'Every defrost makes water. It has to leave the box.',
    },
    {
      t: `All day long the ${t('door', 'door')}, its ${t('gasket', 'gasket')}, the ${t('closer', 'closer')} and the ${t('curtain', 'strip curtain')} keep the kitchen air out.`,
      sc: 'A torn gasket and a weak closer: warm wet air pours in and turns straight into frost on the coil.',
      cool: ['door', 'gasket', 'closer', 'curtain'], view: 'box',
      s: 'The door is part of the refrigeration system.',
    },
  ],
  steam: [
    {
      t: `It starts at the door: a torn ${t('gasket', 'gasket')}, a weak ${t('closer', 'closer')}, a ${t('curtain', 'strip curtain')} tied back for deliveries.`,
      cool: ['gasket', 'closer', 'curtain'], flows: ['fLeak'], view: 'box',
      s: 'Warm, wet kitchen air gets in.',
    },
    {
      t: `The moisture freezes on the ${t('evapcoil', 'coil')}. Defrost cannot keep up, and frost turns into ice.`,
      cool: ['evapcoil', 'fans'], view: 'box',
      s: 'Heatcraft lists door location and air infiltration as causes of a warm box.',
    },
    {
      t: `Ice reaches the ${t('drainpan', 'drain pan')} and the ${t('drainline', 'drain')}. The next defrost has nowhere to send its water.`,
      cool: ['drainpan', 'drainline'], view: 'box',
      s: 'Water on the floor, ice on the ceiling around the unit.',
    },
    {
      t: `Meanwhile on the roof the ${t('condenser', 'condenser')} clogs, the ${t('compressor', 'compressor')} runs hot, and the ${t('pressurecontrols', 'high-pressure control')} starts tripping in the afternoon.`,
      glow: ['condenser', 'compressor', 'pressurecontrols'], flows: ['fHeat'], view: 'unit',
      s: 'Long run times, a bigger power bill, and a box that climbs after lunch.',
    },
    {
      t: `Our fix: fix the door first, defrost the coil and clear the drain, clean the ${t('condenser', 'condenser')}, then check the ${t('fans', 'fans')}, defrost settings, ${t('txv', 'superheat')} and charge.`,
      cool: ['gasket', 'evapcoil', 'condenser'], view: 'unit',
      s: 'Air leaks and dirt first, refrigerant last.',
    },
  ],
  done: {
    brew: 'Cycle done. Tap any part, or see why walk-ins stop holding temperature.',
    brewsc: 'That is six months of neglect. Turn the mode off to compare.',
    steam: 'Door leaks, ice and a dirty condenser cause most walk-in calls. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your walk-in is doing. Red is what we check first, blue is next.',
    items: {
      warm: {
        t: 'Box too warm',
        s: ['gasket', 'evapcoil', 'condenser', 'fans', 'txv'],
        u: 'Door leaks, an iced coil, a dirty condenser, a dead fan, or the refrigerant side.',
        c: 'Check the door closes and seals, nothing blocks the unit cooler, and the fans are running. Move product that cannot wait.',
      },
      iced: {
        t: 'Coil iced up',
        s: ['gasket', 'closer', 'fans', 'drainpan'],
        u: 'Too much warm air from the door, a dead fan, defrost not clearing the coil, or a low charge.',
        c: 'Do not chip the ice. Keep the door shut and call us; we defrost it safely and find the cause.',
      },
      water: {
        t: 'Water or ice under the unit',
        s: ['drainline', 'drainpan'],
        u: 'A plugged or frozen drain line, a dead drain heater, or a unit not pitched to the drain.',
        c: 'Move product from under it and wipe the floor dry, it is a slip hazard. Then it is a service call.',
      },
      door: {
        t: 'Door won\'t seal or sweats',
        s: ['gasket', 'hinges', 'closer', 'door'],
        u: 'A torn gasket, sagging hinges, a weak closer, or a dead frame heater wire.',
        c: 'Close the door on a dollar bill around the edge. If it pulls out easily anywhere, the seal is gone there.',
      },
      runs: {
        t: 'Unit runs all the time',
        s: ['condenser', 'gasket', 'evapcoil', 'sightglass'],
        u: 'Heat getting in faster than it gets out: door leaks, a dirty condenser, ice, or a low charge.',
        c: 'Check the door and the box temperature log. If it keeps climbing, call before the product is at risk.',
      },
      trips: {
        t: 'Shuts off on hot afternoons',
        s: ['condenser', 'condfan', 'pressurecontrols'],
        u: 'High head pressure: a dirty condenser or a failed condenser fan.',
        c: 'Look at the roof unit if you can reach it safely: a fan that is not turning or a coil covered in lint is the answer.',
      },
      fans: {
        t: 'Fans not running',
        s: ['fans', 'thermostat'],
        u: 'Normal during and right after a freezer defrost. Otherwise a motor, a fuse, or the control.',
        c: 'Wait 15 minutes. If they are still off and the box is warming, call.',
      },
    },
  },
};
