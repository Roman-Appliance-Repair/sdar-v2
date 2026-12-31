// Split wine cellar cooling system (WhisperKOOL Platinum / CellarPro split / Wine Guardian split class).
// Two generated pictures: the evaporator inside the cellar and the condensing unit outside, housings off.
// Pump-down sequence, 26°F frost protection and five-minute restart delay: WhisperKOOL Platinum Split
// technician manuals. Oil-return slope, insulated suction line, yearly drain cleaning: Wine Guardian split
// manuals. Prices from /services/wine-cellar-cooling-repair/ and /services/wine-cellar-repair/; $199 diagnostic.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const wineCellarSplit: CutawayData = {
  slug: 'wine-cellar-split',
  scope: 'wcs',
  imgPrefix: 'wine-cellar-split',
  figLabel: 'FIG. 01 · Split wine cellar cooling: the quiet half in the cellar and the loud half outside, covers off',
  views: [
    {
      key: 'cellar', label: 'In the cellar',
      alt: 'A residential wine cellar with a ductless split evaporator high on the wall, its cover off: two black fans in front of a finned coil, a brass expansion valve, a drain pan with a white drain pipe, a black solenoid valve on the thin copper pipe, a thick black insulated pipe, a thermostat and a hanging temperature probe.',
      baseImage: '/images/guides/wine-cellar-split/cutaway-cellar',
      baseSize: [1380, 1302],
      viewBox: [40, 60, 920, 868],
      hidden: [
        { id: 'pCold', d: 'M560,330 C540,430 480,520 420,640' },
      ],
      flows: [
        { id: 'fCold', cls: 'cold', href: 'pCold' },
      ],
      shapes: [
        '<polygon data-part="evap" points="340,146 806,146 806,322 340,322"/>',
        '<polygon data-part="evfan" points="382,156 540,156 540,314 382,314"/>',
        '<polygon data-part="evfan" points="582,156 740,156 740,314 582,314"/>',
        '<polygon data-part="txv" points="748,188 846,188 846,316 748,316"/>',
        '<polygon data-part="drip" points="310,324 856,336 856,362 310,362"/>',
        '<polygon data-part="drain" points="560,364 590,364 610,910 544,910"/>',
        '<polygon data-part="solenoid" points="804,522 886,522 886,592 804,592"/>',
        '<polygon data-part="liquid" points="852,230 878,230 878,520 852,520"/>',
        '<polygon data-part="liquid" points="854,594 880,594 880,800 854,800"/>',
        '<polygon data-part="suction" points="850,312 918,312 918,820 888,820 888,342 850,342"/>',
        '<polygon data-part="stat" points="176,400 218,400 218,460 176,460"/>',
        '<polygon data-part="probe" points="284,340 336,340 336,490 284,490"/>',
        '<polygon data-part="door" points="40,60 154,120 154,928 40,928"/>',
      ].join('\n'),
      anchor: {
        evap: [561, 235], evfan: [461, 235], txv: [797, 250], drip: [440, 346], drain: [576, 640], solenoid: [842, 557],
        liquid: [866, 420], suction: [904, 600], stat: [197, 430], probe: [316, 440], door: [110, 520],
      },
    },
    {
      key: 'outside', label: 'Outside · cover off',
      alt: 'The outdoor condensing unit of a split wine cellar system with its housing off: a black compressor, a black receiver tank, an open electrical box with a contactor and capacitor, a round pressure switch, a finned condenser coil with a fan, a copper filter drier, a brass sight glass, service valves and an insulated pipe going into a stucco wall.',
      baseImage: '/images/guides/wine-cellar-split/cutaway-outside',
      baseSize: [1560, 1245],
      viewBox: [80, 60, 1040, 830],
      hidden: [
        { id: 'pHot', d: 'M690,380 C640,300 600,200 560,90' },
      ],
      flows: [
        { id: 'fHot', cls: 'hot', href: 'pHot' },
      ],
      shapes: [
        '<polygon data-part="condenser" points="678,92 916,92 916,680 844,684 676,640"/>',
        '<polygon data-part="confan" points="678,144 726,186 700,290 792,286 802,440 762,470 734,556 676,586"/>',
        '<polygon data-part="ebox" points="214,84 432,84 432,272 214,268"/>',
        '<polygon data-part="pswitch" points="482,122 560,122 560,212 482,212"/>',
        '<polygon data-part="compressor" points="196,416 280,416 284,310 462,310 468,690 288,690 280,544 196,540"/>',
        '<polygon data-part="receiver" points="530,342 662,342 662,762 530,762"/>',
        '<polygon data-part="drier" points="394,708 556,730 550,808 394,772"/>',
        '<polygon data-part="glass" points="660,706 736,706 736,786 660,786"/>',
        '<polygon data-part="valves" points="138,606 258,606 258,690 138,690"/>',
        '<polygon data-part="suction" points="932,540 1064,416 1102,450 966,586"/>',
        '<polygon data-part="liquid" points="736,714 936,610 950,570 966,590 948,632 740,736"/>',
      ].join('\n'),
      anchor: {
        condenser: [850, 260], confan: [745, 390], ebox: [323, 178], pswitch: [521, 167], compressor: [376, 500], receiver: [596, 560],
        drier: [474, 756], glass: [698, 746], valves: [198, 648], suction: [1015, 505], liquid: [840, 672],
      },
    },
  ],
  controls: { start: 'Run it', steam: 'Cellar too warm', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Cold air' },
    { cls: 'h', text: 'Heat out' },
  ],
  idle: 'Tap any part on either picture, or run it and follow the refrigerant from the outside unit to the cellar and back.',
  lead: 'Two walk-throughs: how a split system cools the cellar and then shuts itself down, and the order our techs check one that runs warm.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see two parts after years outdoors.',
  },
  scale: {
    part: 'condenser',
    on: 'Years-later mode: tap the condenser coil or the insulated pipe to see good next to years outdoors.',
    off: 'Back to a healthy split system.',
  },
  negParts: ['condenser', 'suction'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    condenser: 'Dust and leaves packed into the fins. The heat has nowhere to go and the cellar warms.',
    suction: 'Insulation rotted by the sun. The cold pipe sweats, drips and picks up heat on the way.',
  },
  parts: {
    evfan: {
      c: 'Cold · technician',
      n: 'Evaporator fans',
      b: 'Pull cellar air through the cold coil and push it back into the room.',
      w: 'A slow or stopped fan: the coil ices and the cellar warms. Fan motor $280 to $520.',
    },
    evap: {
      c: 'Cold · technician',
      n: 'Evaporator coil',
      b: 'Refrigerant boils inside it and takes heat and moisture out of the air.',
      w: 'Ice means weak airflow or low refrigerant. Turn the system off and let it melt. Never chip it.',
    },
    txv: {
      c: 'Sealed system · technician',
      n: 'Expansion valve',
      b: 'Meters liquid refrigerant into the coil.',
      w: 'Stuck or clogged, the coil gets too little and cooling fades. Part of split system work, $450 to $1,400.',
    },
    solenoid: {
      c: 'Sealed system · technician',
      n: 'Liquid line solenoid valve',
      b: 'Opens when the thermostat wants cooling, closes when the cellar is cold enough.',
      w: 'Stuck shut: the outside unit never starts. Leaking: it starts and stops for no reason. In the $450 to $1,400 range.',
    },
    drip: {
      c: 'Drain · you can look',
      n: 'Drain pan',
      b: 'Catches the water that drips off the coil.',
      w: 'Slime plugs the outlet and water comes over the edge, onto the racks below.',
    },
    drain: {
      c: 'Drain · you can check',
      n: 'Drain line',
      b: 'Takes the water out of the cellar by gravity, or through a small pump.',
      w: 'Kinked or plugged, it backs up into the unit. Condensate pump $220 to $380.',
    },
    stat: {
      c: 'Controls · you can check',
      n: 'Thermostat',
      b: 'Holds the setting, usually about 55°F.',
      w: 'Check the setting and the display first. A blank one can be power or the board. Board $320 to $640.',
    },
    probe: {
      c: 'Controls · you can check',
      n: 'Temperature probe',
      b: 'Tells the control how warm the cellar air is.',
      w: 'Buried behind bottles or drifting, it lies to the thermostat. Sensor $260 to $420.',
    },
    suction: {
      c: 'Pipes · you can look',
      n: 'Suction line',
      b: 'The thick pipe. Carries cold gas from the cellar back to the compressor.',
      w: 'It has to stay wrapped the whole way. Bare spots sweat and drip inside walls.',
    },
    liquid: {
      c: 'Pipes · technician',
      n: 'Liquid line',
      b: 'The thin pipe. Brings liquid refrigerant to the cellar.',
      w: 'Oily spots on a joint point to a leak. Leak detection $180 to $280, recovery and recharge $400 to $900.',
    },
    door: {
      c: 'Envelope · you can check',
      n: 'Cellar door',
      b: 'Keeps warm, damp air out.',
      w: 'A gap or a flat gasket makes a healthy system run all day.',
    },
    compressor: {
      c: 'Sealed system · technician',
      n: 'Compressor',
      b: 'Pumps the refrigerant around the whole loop.',
      w: 'Checked last. Compressor replacement $900 to $2,500. EPA 608 work.',
    },
    receiver: {
      c: 'Sealed system · technician',
      n: 'Receiver',
      b: 'A tank that stores liquid refrigerant while the system rests.',
      w: 'Rarely fails by itself. We look for rust and oil at its joints.',
    },
    condenser: {
      c: 'Heat · you can check',
      n: 'Condenser coil',
      b: 'Lets the heat from the cellar go into the outside air.',
      w: 'Dust, leaves or a storage box in front of it: long run times, then a shutdown. Cleaning $185 to $250.',
    },
    confan: {
      c: 'Heat · technician',
      n: 'Condenser fan',
      b: 'Pulls air through the condenser.',
      w: 'Stopped, the pressure climbs and the system trips. Fan motor $280 to $520.',
    },
    drier: {
      c: 'Sealed system · technician',
      n: 'Filter drier',
      b: 'Catches moisture and dirt in the refrigerant.',
      w: 'Replaced whenever the sealed system is opened.',
    },
    glass: {
      c: 'Sealed system · you can look',
      n: 'Sight glass',
      b: 'A small window into the liquid line.',
      w: 'Steady bubbles while it runs can mean low refrigerant. It is a clue, so we confirm it with gauges.',
    },
    pswitch: {
      c: 'Controls · technician',
      n: 'Pressure switch',
      b: 'Starts and stops the compressor by pressure, and shuts it down when pressure is unsafe.',
      w: 'If it keeps tripping, something else is wrong. We look for the cause before touching the switch.',
    },
    ebox: {
      c: 'Electrical · technician',
      n: 'Electrical box',
      b: 'Contactor and capacitor: they switch the compressor on and help it start.',
      w: 'Humming, clicking or a dead unit outside. Holds a charge with the power off, so leave it closed.',
    },
    valves: {
      c: 'Sealed system · technician',
      n: 'Service valves',
      b: 'Where our techs connect gauges.',
      w: 'Leave the caps on and tight. They help keep refrigerant in.',
    },
  },
  brew: [
    {
      t: `The ${t('probe', 'probe')} feels the cellar warm up and the ${t('stat', 'thermostat')} opens the ${t('solenoid', 'solenoid valve')}.`,
      cool: ['probe', 'stat', 'solenoid'], view: 'cellar',
      s: 'Nothing has started outside yet.',
    },
    {
      t: `Pressure rises in the ${t('suction', 'thick pipe')}, the ${t('pswitch', 'pressure switch')} notices and starts the ${t('compressor', 'compressor')}.`,
      sc: 'Bad insulation: the cold pipe warms up on the way.',
      glow: ['pswitch', 'compressor', 'suction'], view: 'outside',
      s: 'On many cellar splits this is the only link between the two halves.',
    },
    {
      t: `The ${t('condenser', 'condenser')} and its ${t('confan', 'fan')} throw the heat outside.`,
      sc: 'Packed fins: the heat stays in.',
      glow: ['condenser', 'confan'], flows: ['fHot'], view: 'outside',
      s: 'This half needs open air around it.',
    },
    {
      t: `Liquid goes through the ${t('drier', 'drier')} and the ${t('liquid', 'thin pipe')} to the ${t('txv', 'expansion valve')} and turns cold in the ${t('evap', 'coil')}.`,
      cool: ['liquid', 'txv', 'evap', 'evfan'], flows: ['fCold'], view: 'cellar',
      s: 'The fans push cold air over the racks.',
    },
    {
      t: `At about 55°F the ${t('solenoid', 'solenoid')} closes. The ${t('compressor', 'compressor')} runs a little longer and packs the refrigerant into the ${t('receiver', 'receiver')}, then stops.`,
      cool: ['compressor', 'receiver', 'pswitch'], view: 'outside',
      s: 'So the outside half stopping later than the cellar half is normal.',
    },
  ],
  steam: [
    {
      t: `First the ${t('stat', 'thermostat')}, the ${t('probe', 'probe')} and the ${t('door', 'door')}.`,
      glow: ['stat', 'probe', 'door'], view: 'cellar',
      s: 'A separate thermometer settles a lot of arguments.',
    },
    {
      t: `Then outside: is it running, and is the ${t('condenser', 'coil')} clean with the ${t('confan', 'fan')} turning?`,
      glow: ['condenser', 'confan', 'ebox'], view: 'outside',
      s: 'You can do this one before we arrive.',
    },
    {
      t: `Then the ${t('evfan', 'fans')}, the ${t('evap', 'coil')} and the ${t('drip', 'drain pan')} in the cellar.`,
      glow: ['evfan', 'evap', 'drip'], view: 'cellar',
      s: 'Ice tells us to look at airflow and refrigerant.',
    },
    {
      t: `Last, gauges on the ${t('valves', 'service valves')}: charge, ${t('txv', 'expansion valve')}, ${t('solenoid', 'solenoid')}, ${t('compressor', 'compressor')}.`,
      glow: ['valves', 'glass', 'compressor', 'pswitch'], view: 'outside',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Cellar at 55°F and both halves resting. Tap any part, or see how we check one that runs warm.',
    brewsc: 'That is a split system after years outdoors. Turn the mode off to compare.',
    steam: 'Settings and door, the outside unit, the cellar unit, then gauges. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your cellar is doing. Red is what we check first, blue is next.',
    items: {
      warm: {
        t: 'Both halves run, cellar warm',
        s: ['condenser', 'confan', 'evap', 'liquid', 'txv'],
        u: 'Heat not leaving outside, ice inside, or low refrigerant.',
        c: 'Look at the outside coil. Clear leaves and anything stored against it.',
      },
      dead: {
        t: 'Fans run inside, nothing outside',
        s: ['ebox', 'pswitch', 'solenoid', 'compressor'],
        u: 'No power to the outside half, a tripped switch, or a valve that did not open.',
        c: 'Check the breaker and the shutoff box next to the outside unit.',
      },
      short: {
        t: 'Outside unit starts and stops',
        s: ['solenoid', 'pswitch', 'condenser', 'glass'],
        u: 'A valve that leaks, a dirty condenser, or low charge.',
        c: 'Time it: how long on, how long off. That helps us a lot.',
      },
      ice: {
        t: 'Ice on the cellar unit',
        s: ['evap', 'evfan', 'txv', 'glass'],
        u: 'Weak airflow or low refrigerant.',
        c: 'Turn it off and let it melt onto towels. Do not chip it.',
      },
      water: {
        t: 'Water on the racks or wall',
        s: ['drip', 'drain', 'suction'],
        u: 'A plugged drain, or a cold pipe that lost its insulation.',
        c: 'See where it starts: under the unit, or along the pipe.',
      },
      noise: {
        t: 'Loud outside',
        s: ['confan', 'compressor', 'ebox'],
        u: 'A worn fan motor, a loose mount, or a compressor that struggles to start.',
        c: 'Record it on your phone. Our tech will want to hear it.',
      },
    },
  },
};
