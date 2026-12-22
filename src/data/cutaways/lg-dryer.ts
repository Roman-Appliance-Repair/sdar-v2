// LG electric front-load dryer (DLE / DLEX, TurboSteam on DLEX). Front with the front panel and door
// off: stainless drum, lint filter slot at the bottom of the door opening, moisture-sensor bars on the
// lower bulkhead, door switch on the right, drive belt, spring-loaded idler pulley, motor with the
// blower housing at the lower left, control board in the console. Back with the rear panel off: steam
// generator and water inlet valve at the upper left (TurboSteam models), heater duct on the right with
// the coil element, a thermistor and two thermostats on it, the exhaust outlet with the Flow Sense
// sensor, the power terminal block and the drum support rollers. Third view: the dryer pulled out with
// a long flexible duct to the wall. Facts from services/dryer-repair/lg-d80-error and lg-not-heating
// (thermal fuse #1 no-heat part, tE thermistor, gas igniter/coils/flame sensor) and prices from
// brands/lg-dryer-repair. Three generated pictures with no brand marks: front (1024 grid, served
// x 160–860, y 40–990; small stickers blurred), back (served x 150–870, y 90–960) and the vent
// (mirrored, served x 24–884, y 80–1000; stickers blurred).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const lgDryer: CutawayData = {
  slug: 'lg-dryer',
  scope: 'ldr',
  imgPrefix: 'lg-dryer',
  figLabel: 'FIG. 01 · LG front-load dryer: the front and back with the panels off, and the vent to the wall',
  views: [
    {
      key: 'front', label: 'Front · panel off',
      alt: 'Graphite front-load electric dryer with the front panel and door removed: a stainless drum behind a round opening, a lint filter grille at the bottom of the opening, two metal sensor bars on the lower bulkhead, a door switch on the right side, a black belt around the drum running down to a motor with a spring-loaded idler pulley and a black blower housing at the lower left, and a green control board in the console.',
      baseImage: '/images/guides/lg-dryer/cutaway-front',
      baseSize: [1050, 1425],
      viewBox: [160, 40, 700, 950],
      hidden: [
        { id: 'pAir', d: 'M515,620 C470,700 380,760 300,840' },
      ],
      flows: [
        { id: 'fAir', cls: 'vent', href: 'pAir' },
      ],
      shapes: [
        '<polygon data-part="board" points="448,64 788,64 788,162 448,162"/>',
        '<polygon data-part="drum" points="300,300 520,250 520,560 310,560"/>',
        '<polygon data-part="doorswitch" points="752,392 808,392 808,532 752,532"/>',
        '<polygon data-part="lint" points="350,592 682,592 682,650 350,650"/>',
        '<polygon data-part="sensor" points="398,688 472,688 472,732 398,732"/>',
        '<polygon data-part="sensor" points="542,688 618,688 618,732 542,732"/>',
        '<polygon data-part="belt" points="240,650 292,650 292,800 240,800"/>',
        '<polygon data-part="idler" points="392,758 452,758 452,818 392,818"/>',
        '<polygon data-part="motor" points="292,800 432,800 432,920 292,920"/>',
        '<polygon data-part="blower" points="218,810 292,810 292,946 218,946"/>',
      ].join('\n'),
      anchor: {
        board: [618, 113], drum: [410, 420], doorswitch: [780, 462], lint: [516, 621], sensor: [435, 710],
        belt: [266, 725], idler: [422, 788], motor: [362, 860], blower: [255, 878],
      },
    },
    {
      key: 'back', label: 'Back · panel off',
      alt: 'Back of a front-load dryer with the rear panel removed: a white steam generator box and a brass water inlet valve at the upper left, the back of the drum on two support rollers, a tall galvanized heater duct on the right with a coiled element showing and a round sensor and two thermostats on it, a round exhaust outlet at the bottom center with a small probe in it, and a black power terminal block at the lower right.',
      baseImage: '/images/guides/lg-dryer/cutaway-back',
      baseSize: [1080, 1305],
      viewBox: [150, 90, 720, 870],
      hidden: [
        { id: 'pHeat', d: 'M770,430 C770,360 770,300 770,250' },
        { id: 'pOut', d: 'M512,760 C512,820 512,860 512,900' },
        { id: 'pSteam', d: 'M240,230 C240,300 300,330 360,340' },
      ],
      flows: [
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
        { id: 'fOut', cls: 'vent', href: 'pOut' },
        { id: 'fSteam', cls: 'cold', href: 'pSteam' },
      ],
      shapes: [
        '<polygon data-part="steamgen" points="194,114 322,114 322,228 194,228"/>',
        '<polygon data-part="inlet" points="326,118 428,118 428,216 326,216"/>',
        '<polygon data-part="element" points="720,278 824,278 824,428 720,428"/>',
        '<polygon data-part="thermistor" points="660,436 700,436 700,476 660,476"/>',
        '<polygon data-part="highlimit" points="750,476 802,476 802,528 750,528"/>',
        '<polygon data-part="fuse" points="750,596 802,596 802,648 750,648"/>',
        '<polygon data-part="rollers" points="312,778 388,778 388,852 312,852"/>',
        '<polygon data-part="rollers" points="626,778 692,778 692,852 626,852"/>',
        '<polygon data-part="exhaust" points="440,790 588,790 588,920 440,920"/>',
        '<polygon data-part="flowsense" points="512,828 582,828 582,862 512,862"/>',
        '<polygon data-part="terminal" points="722,796 828,796 828,862 722,862"/>',
      ].join('\n'),
      anchor: {
        steamgen: [258, 171], inlet: [377, 167], element: [772, 353], thermistor: [680, 456], highlimit: [776, 502],
        fuse: [776, 622], rollers: [350, 815], exhaust: [470, 890], flowsense: [547, 845], terminal: [775, 829],
      },
    },
    {
      key: 'vent', label: 'Behind the dryer',
      alt: 'A graphite dryer pulled out in a laundry closet: a long white flexible vent hose from the outlet on its back loops across the tile floor and climbs the wall to a duct opening near the ceiling with gray lint at the joint, and the power cord runs to a wall outlet.',
      baseImage: '/images/guides/lg-dryer/cutaway-vent',
      baseSize: [1290, 1380],
      viewBox: [24, 80, 860, 920],
      hidden: [
        { id: 'pVent', d: 'M390,820 C560,820 760,800 830,860 C870,900 820,940 760,930 C720,860 710,700 712,500 C714,330 740,200 770,150' },
      ],
      flows: [
        { id: 'fVent', cls: 'vent', href: 'pVent' },
      ],
      shapes: [
        '<polygon data-part="ventduct" points="629,200 794,200 794,690 874,770 874,900 740,950 440,950 400,860 440,790 640,790 640,500"/>',
        '<polygon data-part="walljoint" points="722,92 822,92 822,206 722,206"/>',
        '<polygon data-part="outlet" points="318,756 412,756 412,866 318,866"/>',
        '<polygon data-part="power" points="590,140 648,140 648,204 590,204"/>',
      ].join('\n'),
      anchor: {
        ventduct: [700, 600], walljoint: [772, 150], outlet: [365, 810], power: [619, 172],
      },
    },
  ],
  controls: { start: 'Run a dry cycle', steam: 'd80 or no heat', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'Heat' },
    { cls: 'c', text: 'Water for steam' },
    { cls: 'v', text: 'Airflow out' },
  ],
  idle: 'Tap any part on any of the three pictures, or run a dry cycle and follow the air from the heater, through the drum and out to the wall.',
  lead: 'Two walk-throughs: how an LG dryer tumbles, heats, steams and vents, and what d80, d90 and d95 are telling you.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years of lint and hard water.',
  },
  scale: {
    part: 'lint',
    on: 'Years-later mode: tap the lint filter, the vent duct, the heating element or the steam generator to see good next to years of use.',
    off: 'Back to a well-kept dryer.',
  },
  negParts: ['lint', 'ventduct', 'element', 'steamgen'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    lint: 'A filter felted over. The air can\'t get out, dry times stretch, and Flow Sense starts to warn.',
    ventduct: 'A long flexible hose packed with lint and squashed at a bend: the d80, d90 or d95 on your panel.',
    element: 'A coil burned through, often after months of running hot behind a choked vent. It tumbles cold.',
    steamgen: 'A steam generator crusted with hard-water scale. Steam cycles weaken or stop.',
  },
  parts: {
    board: {
      c: 'Controls · technician',
      n: 'Control board',
      b: 'Runs the cycle, reads the sensors and shows the codes.',
      w: 'Last on the list: tested after the sensors and wiring check out. $345 to $525.',
    },
    drum: {
      c: 'Drum',
      n: 'Drum',
      b: 'Stainless drum turning on rollers at the back.',
      w: 'A rumble or grind as it turns points at the rollers, not the drum.',
    },
    doorswitch: {
      c: 'Controls · technician',
      n: 'Door switch',
      b: 'Tells the board the door is shut.',
      w: 'dE on the panel, or no start at all: the switch or latch, typically at 3 to 7 years. $145 to $215.',
    },
    lint: {
      c: 'Air · you can check',
      n: 'Lint filter',
      b: 'Sits in a slot at the bottom of the door opening. All the air leaves through it.',
      w: 'Clean it every load, and wash dryer-sheet film off the mesh now and then.',
    },
    sensor: {
      c: 'Controls · you can check',
      n: 'Moisture sensor bars',
      b: 'Two metal bars the wet clothes touch. They tell the board when the load is dry.',
      w: 'Clothes damp at the end of a sensor cycle: wipe the bars with rubbing alcohol. That fixes a lot of these with no parts.',
    },
    belt: {
      c: 'Drive · technician',
      n: 'Drive belt',
      b: 'Wraps the drum and runs down to the motor pulley.',
      w: 'Motor runs but the drum doesn\'t turn: a broken belt, usually at 8 to 12 years.',
    },
    idler: {
      c: 'Drive · technician',
      n: 'Idler pulley',
      b: 'A spring-loaded pulley that keeps tension on the belt.',
      w: 'About 70% of our squeaking-LG calls trace here, typically at 5 to 9 years. Belt and idler $195 to $295.',
    },
    motor: {
      c: 'Drive · technician',
      n: 'Drive motor',
      b: 'Turns the drum through the belt and the blower on the same shaft.',
      w: 'Usually a year-10-plus failure, $385 to $580. At that age we\'ll talk repair versus replace.',
    },
    blower: {
      c: 'Air · technician',
      n: 'Blower',
      b: 'A fan wheel that pulls the air through the drum and pushes it out the back.',
      w: 'A sock in the wheel rattles and cuts the airflow.',
    },
    steamgen: {
      c: 'Steam · technician',
      n: 'Steam generator',
      b: 'On TurboSteam models, a small heater box that turns water into steam for the steam cycles.',
      w: 'Southern California hard water scales it up. Steam component repair typically $245 to $385.',
    },
    inlet: {
      c: 'Steam · technician',
      n: 'Water inlet valve',
      b: 'On steam models, lets water from a hose connection into the steam generator.',
      w: 'No steam: the valve, the generator element or the steam line. Make sure the water is on and the hose isn\'t kinked.',
    },
    element: {
      c: 'Heat · technician',
      n: 'Heating element',
      b: 'A coil in the heater duct on the right side of the cabinet.',
      w: 'Burns out at 8 to 12 years, sooner behind a choked vent; the dryer tumbles cold. $285 to $425.',
    },
    thermistor: {
      c: 'Heat · technician',
      n: 'Thermistor',
      b: 'A temperature sensor the board reads to control the heat.',
      w: 'tE on the panel: the thermistor, its wiring or, less often, the board. Thermistor $145 to $215, a harness repair $125 to $185.',
    },
    highlimit: {
      c: 'Heat · technician',
      n: 'High-limit thermostat',
      b: 'A safety cut-off that opens if the heater runs too hot.',
      w: 'It trips on a blocked vent. A weak one can also give false Flow Sense readings.',
    },
    fuse: {
      c: 'Heat · technician',
      n: 'Thermal fuse',
      b: 'A one-time fuse that blows if the dryer overheats. Its exact spot varies by model.',
      w: 'The single most common LG no-heat part, and it blows because of the vent. Vent plus fuse typically $145 to $245.',
    },
    rollers: {
      c: 'Drive · technician',
      n: 'Drum support rollers',
      b: 'Two rubber wheels at the back that carry the drum.',
      w: 'A rumble or grind every turn, typically at 7 to 11 years. Both rollers $245 to $385.',
    },
    exhaust: {
      c: 'Air · you can check',
      n: 'Exhaust outlet',
      b: 'Where the hot, damp air leaves the dryer.',
      w: 'Look in with a flashlight. Lint packed here is the start of a d80.',
    },
    flowsense: {
      c: 'Air · technician',
      n: 'Flow Sense sensor',
      b: 'A sensor in the exhaust that measures how freely air leaves the machine.',
      w: 'd80, d90 and d95 come from here. Nine times out of ten the vent is the fix; only if the code stays with a clear vent is the sensor the fault.',
    },
    terminal: {
      c: 'Power · technician',
      n: 'Power terminal block',
      b: 'Where the 240-volt cord connects on an electric dryer.',
      w: 'Drum turns, no heat: check both halves of the breaker before anything else.',
    },
    ventduct: {
      c: 'Air · you can check',
      n: 'Vent duct',
      b: 'Carries the exhaust to the wall and out of the house.',
      w: 'Long runs, sharp bends and flexible hose fill with lint. d80 means roughly 80% blocked, rising to d90 and d95.',
    },
    walljoint: {
      c: 'Air · you can check',
      n: 'Wall connection',
      b: 'Where the hose joins the vent in the wall, which runs to a cap outside.',
      w: 'Lint at the joint means the run beyond is packed too. Check the outside flap opens, and look for a bird or rodent nest.',
    },
    outlet: {
      c: 'Air · you can check',
      n: 'Dryer outlet connection',
      b: 'Where the hose clamps onto the back of the dryer.',
      w: 'Pushing the dryer back crushes the hose right here.',
    },
    power: {
      c: 'Power · you can check',
      n: '240-volt outlet',
      b: 'Electric dryers run on a double breaker.',
      w: 'One tripped half: the drum turns, no heat. Reset both halves.',
    },
  },
  brew: [
    {
      t: `Door shut: the ${t('doorswitch', 'door switch')} closes and the ${t('board', 'board')} starts the ${t('motor', 'motor')}.`,
      cool: ['doorswitch', 'board', 'motor'], view: 'front',
      s: 'dE if the switch disagrees.',
    },
    {
      t: `The ${t('belt', 'belt')} turns the drum on its ${t('rollers', 'rollers')}, held tight by the ${t('idler', 'idler')}.`,
      sc: 'A dry idler squeals; worn rollers rumble.',
      glow: ['motor'], cool: ['belt', 'idler'], view: 'front',
      s: 'The blower spins on the same shaft.',
    },
    {
      t: `The ${t('element', 'element')} heats the air; the ${t('thermistor', 'thermistor')} reports the temperature and the ${t('highlimit', 'thermostats')} cap it.`,
      sc: 'A choked vent: it runs hot until the fuse blows.',
      glow: ['element'], cool: ['thermistor', 'highlimit', 'fuse'], flows: ['fHeat'], view: 'back',
      s: 'tE if the thermistor reads wrong.',
    },
    {
      t: `On steam cycles the ${t('inlet', 'inlet valve')} feeds the ${t('steamgen', 'steam generator')}.`,
      sc: 'Scale in the generator: weak or no steam.',
      glow: ['steamgen'], cool: ['inlet'], flows: ['fSteam'], view: 'back',
      s: 'TurboSteam models only.',
    },
    {
      t: `The ${t('blower', 'blower')} pulls the air through the drum and the ${t('lint', 'lint filter')}, past the ${t('flowsense', 'Flow Sense sensor')} and out the ${t('ventduct', 'vent')}.`,
      sc: 'A packed hose: d80, then d90, then d95.',
      cool: ['lint', 'flowsense', 'ventduct', 'walljoint'], flows: ['fVent', 'fOut', 'fAir'], view: 'vent',
      s: 'A clogged vent is also a leading cause of house fires.',
    },
  ],
  steam: [
    {
      t: `d80, d90 or d95 on the panel: Flow Sense says the exhaust is choked. Most no-heat LGs have the same root cause.`,
      glow: ['ventduct'], view: 'vent',
      s: 'At d95 the dryer cools down to protect itself, so clothes come out cold.',
    },
    {
      t: `Clean the ${t('lint', 'lint filter')}, then the whole ${t('ventduct', 'vent run')} to the ${t('walljoint', 'outside cap')}.`,
      cool: ['lint', 'ventduct', 'walljoint'], flows: ['fVent'], view: 'vent',
      s: 'Unplug a minute and restart; the code clears once airflow is back.',
    },
    {
      t: `Clear vent, still cold? The ${t('fuse', 'thermal fuse')}, the most common LG no-heat part.`,
      glow: ['fuse'], view: 'back',
      s: 'It blew because of the vent: that is why the vent comes first.',
    },
    {
      t: `Then the ${t('element', 'heating element')} and the ${t('thermistor', 'thermistor')}.`,
      glow: ['element', 'thermistor'], view: 'back',
      s: 'tE points at the thermistor or its wiring.',
    },
    {
      t: `Code stays with a clear vent? Then the ${t('flowsense', 'Flow Sense sensor')} or a weak ${t('highlimit', 'high-limit')} is reading falsely.`,
      glow: ['flowsense', 'highlimit'], view: 'back',
      s: 'A technician tests both against spec.',
    },
  ],
  done: {
    brew: 'Tumbled, heated, steamed and vented. Tap any part, or see what d80 and no heat mean.',
    brewsc: 'That is an LG after years of lint and hard water. Turn the mode off to compare.',
    steam: 'Vent first, then fuse, element and thermistor, then the sensor: so you never pay for a part that was reading a real blockage. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your LG is doing. Red is what we check first, blue is next.',
    items: {
      d80: {
        t: 'd80, d90 or d95',
        s: ['ventduct', 'walljoint', 'lint', 'flowsense'],
        u: 'A restricted vent. Only if it stays with a clear vent: the sensor or a high-limit.',
        c: 'Clean the filter and the full vent, check the outside flap.',
      },
      noheat: {
        t: 'Runs but no heat',
        s: ['ventduct', 'power', 'fuse', 'element', 'thermistor'],
        u: 'A blocked vent and a blown fuse, one tripped breaker half, then the element or thermistor.',
        c: 'Clear the vent and reset both breaker halves.',
      },
      te: {
        t: 'tE on the panel',
        s: ['thermistor', 'board'],
        u: 'The thermistor, its wiring, or less often the board.',
        c: 'Power off at the breaker for a minute; if it returns, call us.',
      },
      de: {
        t: 'dE or won\'t start',
        s: ['doorswitch', 'belt', 'board'],
        u: 'The door switch or latch, then a broken belt.',
        c: 'Make sure the door shuts fully and nothing is caught in it.',
      },
      damp: {
        t: 'Damp at the end of a sensor cycle',
        s: ['sensor', 'lint'],
        u: 'Film on the moisture sensor bars, or weak airflow.',
        c: 'Wipe the bars with rubbing alcohol.',
      },
      squeal: {
        t: 'Squeals or rumbles',
        s: ['idler', 'rollers', 'belt'],
        u: 'The idler pulley most of the time, the drum rollers next.',
        c: 'Not urgent, but a squeal ends with a broken belt.',
      },
      nosteam: {
        t: 'No steam',
        s: ['inlet', 'steamgen'],
        u: 'The water supply, the inlet valve, the steam generator element or the steam line.',
        c: 'Check the water is on to the dryer.',
      },
      cl: {
        t: 'CL on the panel',
        s: ['board'],
        u: 'Child lock, not a fault.',
        c: 'Hold the child lock button a few seconds.',
      },
    },
  },
};
