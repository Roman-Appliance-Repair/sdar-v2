// Samsung electric front-load dryer (DV / DVE family). Layout: stainless drum on two rear support
// rollers, flat drive belt around the drum to the motor at the bottom with a spring-loaded idler
// pulley, the blower housing on the front of the motor shaft, the lint filter slot at the bottom of the
// door opening with the moisture sensor bars just inside, the door switch at the top of the opening and
// the main board behind the control panel. At the back: the heater duct with the coil element, the
// heater thermostat and thermal fuse on the duct, the thermistor on the exhaust duct, the exhaust outlet
// and vent hose, and the power terminal block. Prices and codes from brands/samsung-dryer-repair and
// services/dryer-repair/error-codes.
// Two generated studio pictures with no brand marks: the front with the front panel off (1024 grid,
// served x 150–860, y 50–980) and the back with the rear panel off (served x 125–900, y 65–985).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const samsungDryer: CutawayData = {
  slug: 'samsung-dryer',
  scope: 'sd',
  imgPrefix: 'samsung-dryer',
  figLabel: 'FIG. 01 · Samsung electric dryer cutaway from the front and from the back',
  views: [
    {
      key: 'front', label: 'Front · panel off',
      alt: 'Front-load electric dryer with the front panel and sides removed: the stainless drum with a black belt around it running down to the motor at the bottom, a spring-loaded idler pulley beside the motor, a round black blower housing on the front of the motor, a mesh lint filter pulled out at the bottom of the drum opening, two metal sensor plates on the lower rim, a small door switch at the top of the opening and an open control panel with a green circuit board on top',
      baseImage: '/images/guides/samsung-dryer/cutaway-front',
      baseSize: [1065, 1395],
      viewBox: [150, 50, 710, 930],
      hidden: [
        { id: 'pAir', d: 'M420,520 C400,620 380,700 372,745 C420,800 470,812 520,815' },
        { id: 'pTurn', d: 'M700,835 C722,720 742,560 738,380 C730,300 700,240 660,200' },
      ],
      flows: [
        { id: 'fAir', cls: 'hot', href: 'pAir' },
        { id: 'fTurn', cls: 'vent', href: 'pTurn' },
      ],
      shapes: [
        '<polygon data-part="board" points="538,62 828,62 828,152 538,152"/>',
        '<polygon data-part="doorswitch" points="362,182 418,182 418,218 362,218"/>',
        '<polygon data-part="drum" points="590,190 700,180 790,230 835,400 815,600 750,670 640,690 600,600 600,260"/>',
        '<polygon data-part="sensor" points="196,560 246,560 246,628 196,628"/>',
        '<polygon data-part="sensor" points="548,590 600,590 600,662 548,662"/>',
        '<polygon data-part="lint" points="272,698 476,698 470,792 266,792"/>',
        '<polygon data-part="belt" points="704,190 728,196 768,400 742,700 706,842 684,842 714,700 742,400"/>',
        '<polygon data-part="idler" points="632,688 748,684 748,732 632,748"/>',
        '<polygon data-part="motor" points="602,752 700,752 700,882 602,882"/>',
        '<polygon data-part="blower" points="458,728 600,728 600,902 458,902"/>',
      ].join('\n'),
      anchor: {
        board: [682, 107], doorswitch: [390, 200], drum: [720, 430], sensor: [221, 594], lint: [370, 745],
        belt: [737, 520], idler: [658, 714], motor: [651, 817], blower: [524, 815],
      },
    },
    {
      key: 'back', label: 'Back · panel off',
      alt: 'Back of a front-load electric dryer with the rear panel removed: the round back of the drum resting on two black support rollers, a tall heater duct on the right cut open to show the coiled heating element, a round thermostat and a small white oval thermal fuse on the duct below it, a power terminal block with three wires at the lower left, a round exhaust outlet in the middle of the base, a silver foil vent hose on the right and a small black thermistor on the exhaust duct',
      baseImage: '/images/guides/samsung-dryer/cutaway-back',
      baseSize: [1163, 1380],
      viewBox: [125, 65, 775, 920],
      hidden: [
        { id: 'pHeat', d: 'M772,700 C772,600 772,460 772,300 C760,210 700,180 610,210' },
        { id: 'pExh', d: 'M470,842 C560,862 620,885 700,882 C765,865 792,810 800,772' },
      ],
      flows: [
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
        { id: 'fExh', cls: 'cold', href: 'pExh' },
      ],
      shapes: [
        '<polygon data-part="rollers" points="183,656 268,656 268,738 183,738"/>',
        '<polygon data-part="rollers" points="588,656 672,656 672,738 588,738"/>',
        '<polygon data-part="element" points="710,248 836,248 836,472 710,472"/>',
        '<polygon data-part="thermostat" points="708,518 788,518 788,578 708,578"/>',
        '<polygon data-part="fuse" points="796,516 828,516 828,584 796,584"/>',
        '<polygon data-part="thermistor" points="608,758 654,758 654,808 608,808"/>',
        '<polygon data-part="exhaust" points="400,762 558,762 558,922 400,922"/>',
        '<polygon data-part="exhaust" points="574,756 826,756 826,942 574,942"/>',
        '<polygon data-part="terminal" points="198,758 326,758 326,834 198,834"/>',
      ].join('\n'),
      anchor: {
        rollers: [628, 697], element: [773, 360], thermostat: [746, 547], fuse: [812, 550],
        thermistor: [631, 783], exhaust: [700, 860], terminal: [262, 796],
      },
    },
  ],
  controls: { start: 'Run a dry cycle', steam: 'Runs but no heat', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'Hot air' },
    { cls: 'c', text: 'Moist air out' },
    { cls: 'v', text: 'Belt and drum turning' },
  ],
  idle: 'Tap any part on either picture, or run a cycle and follow the air from the heater, through the clothes and out the vent.',
  lead: 'Two walk-throughs: how a Samsung electric dryer heats and senses a load, and the chain behind most "it tumbles but the clothes stay wet" calls.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years without care.',
  },
  scale: {
    part: 'lint',
    on: 'Years-later mode: tap the lint filter, the vent, the sensor bars or the rollers to see good next to years without care.',
    off: 'Back to a well-kept dryer.',
  },
  negParts: ['lint', 'exhaust', 'sensor', 'rollers'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    lint: 'A filter matted with lint and a waxy film from dryer sheets. Air barely gets through, even right after you peel the lint off.',
    exhaust: 'A crushed foil hose packed with lint. The hot air can\'t leave, the heater overheats, and the fuse or a heating code ends the cycle.',
    sensor: 'Sensor bars clouded with fabric softener. The dryer can\'t feel the moisture and stops the cycle with the clothes still damp.',
    rollers: 'A roller worn flat and cracked, with black rubber dust around it. That is the thumping and rumbling you hear.',
  },
  parts: {
    board: {
      c: 'Controls · technician',
      n: 'Main control board',
      b: 'Reads the door switch, the thermistor and the sensor bars, and switches the motor and the heater.',
      w: 'Rarely the first suspect. We test everything it controls before quoting one. Replacement usually $345 to $525.',
    },
    doorswitch: {
      c: 'Safety · technician',
      n: 'Door switch',
      b: 'Tells the board the door is closed. No signal, no start.',
      w: 'A dE or dC code, or a dryer that beeps but won\'t start with the door shut. Switch or latch usually $145 to $215.',
    },
    drum: {
      c: 'Drum',
      n: 'Drum',
      b: 'The stainless drum the clothes tumble in. It sits on two rollers at the back and turns on the belt.',
      w: 'A drum that won\'t turn while the motor hums points at the belt. Scraping at the front edge points at worn glides or seals.',
    },
    sensor: {
      c: 'Sensing · you can check',
      n: 'Moisture sensor bars',
      b: 'Two metal strips the wet clothes brush against. The board reads how damp the load is and ends the cycle when it is dry.',
      w: 'A film of softener makes the board think the load is dry. Wipe them with a little rubbing alcohol on a cloth every few months.',
    },
    lint: {
      c: 'Airflow · you can check',
      n: 'Lint filter',
      b: 'Catches lint before the air reaches the blower and the vent.',
      w: 'Clean it every load. If water beads on it instead of running through, wash it with dish soap and a soft brush.',
    },
    belt: {
      c: 'Drive · technician',
      n: 'Drive belt',
      b: 'A thin flat belt around the drum that the motor pulls to turn it.',
      w: 'Broken, the motor runs and the drum doesn\'t move. We replace it with the idler as a pair, usually $195 to $295.',
    },
    idler: {
      c: 'Drive · technician',
      n: 'Idler pulley',
      b: 'A spring-loaded wheel that keeps the belt tight on the motor pulley.',
      w: 'The usual source of a high squeak. Changed together with the belt, usually $195 to $295.',
    },
    motor: {
      c: 'Drive · technician',
      n: 'Drive motor',
      b: 'Turns the belt on one end of its shaft and the blower wheel on the other.',
      w: 'Hums without turning, or trips the breaker. Replacement usually $385 to $580, so on an older dryer we do the math with you.',
    },
    blower: {
      c: 'Airflow · technician',
      n: 'Blower',
      b: 'A wheel in the round housing that pulls air through the drum and pushes it out the vent.',
      w: 'Lint and socks that get past the filter can jam it, which slows the air and drying with it.',
    },
    rollers: {
      c: 'Drive · technician',
      n: 'Drum support rollers',
      b: 'Two rubber wheels at the back that carry the weight of the drum and the load.',
      w: 'Worn flat, they rumble or thump. Usually replaced as a pair, $245 to $385.',
    },
    element: {
      c: 'Heat · technician',
      n: 'Heating element',
      b: 'A coil of resistance wire in the heater duct at the back. Air drawn past it goes into the drum hot.',
      w: 'An open coil gives no heat at all. Often burned out by a blocked vent first. Replacement usually $245 to $425.',
    },
    thermostat: {
      c: 'Heat · technician',
      n: 'Heater thermostat',
      b: 'A safety switch on the heater duct that cuts the heat if the duct gets too hot.',
      w: 'It trips over and over behind a clogged vent. Thermostat or thermistor usually $145 to $215.',
    },
    fuse: {
      c: 'Heat · technician',
      n: 'Thermal fuse',
      b: 'A one-time fuse on the heater duct. It blows if the air overheats and the dryer stops heating.',
      w: 'It blows for a reason, almost always the vent. Fuse with a full vent inspection usually $145 to $245.',
    },
    thermistor: {
      c: 'Sensing · technician',
      n: 'Thermistor',
      b: 'A sensor on the exhaust duct that tells the board how hot the outgoing air is.',
      w: 'A tS or tO code, or heat that comes and goes. Usually $145 to $215, after the vent is cleared.',
    },
    exhaust: {
      c: 'Airflow · you can check',
      n: 'Exhaust and vent hose',
      b: 'Where the wet hot air leaves the dryer, through the hose behind it to the cap on the outside wall.',
      w: 'The number one cause of slow drying, heating codes and blown fuses. Clear it end to end and make sure the outside flap opens.',
    },
    terminal: {
      c: 'Power · technician',
      n: 'Power terminal block',
      b: 'Where the 240-volt cord connects. The motor runs on one leg of it; the heater needs both.',
      w: 'One leg tripped at the breaker: the drum turns, nothing heats. Check both handles of the double breaker. Leave the block to us.',
    },
  },
  brew: [
    {
      t: `The ${t('doorswitch', 'door switch')} says the door is shut, and the ${t('board', 'board')} starts the ${t('motor', 'motor')}.`,
      cool: ['doorswitch', 'board', 'motor'], view: 'front',
      s: 'No door signal, no start.',
    },
    {
      t: `The motor pulls the ${t('belt', 'belt')} around the ${t('drum', 'drum')}, kept tight by the ${t('idler', 'idler')}.`,
      cool: ['belt', 'idler', 'drum'], flows: ['fTurn'], view: 'front',
      s: 'At the back the drum rides on two rollers.',
    },
    {
      t: `Air drawn past the ${t('element', 'heating element')} goes into the drum hot.`,
      sc: 'Clogged vent: the duct overheats and the thermostat keeps cutting the heat.',
      glow: ['element'], flows: ['fHeat'], view: 'back',
      s: 'The heater needs both legs of the 240-volt supply.',
      ssc: 'The cycle drags on and the fuse is next.',
    },
    {
      t: `The ${t('blower', 'blower')} pulls the wet air through the ${t('lint', 'lint filter')}.`,
      sc: 'A matted filter: half the air it should move.',
      glow: ['blower', 'lint'], flows: ['fAir'], view: 'front',
      s: 'Clean the filter every load.',
    },
    {
      t: `The air leaves through the ${t('exhaust', 'vent')}, past the ${t('thermistor', 'thermistor')} that reports its temperature.`,
      sc: 'A crushed hose: heat backs up and the codes start.',
      cool: ['exhaust', 'thermistor'], flows: ['fExh'], view: 'back',
      s: 'The thermostat and the fuse stand by in case it gets too hot.',
    },
    {
      t: `The clothes brush the ${t('sensor', 'sensor bars')}. When they read dry, the board ends the cycle with a cool-down.`,
      sc: 'Coated bars: the cycle stops early and the clothes are damp.',
      cool: ['sensor', 'board'], view: 'front',
      s: 'That is how a sensor dry cycle knows when to stop.',
    },
  ],
  steam: [
    {
      t: `Lint builds up in the ${t('exhaust', 'vent hose')}, or the hose gets crushed behind the dryer.`,
      glow: ['exhaust'], view: 'back',
      s: 'Loads take a little longer each week. Nobody notices yet.',
    },
    {
      t: `The hot air can't leave fast enough. The ${t('thermostat', 'heater thermostat')} cycles the heat off again and again.`,
      glow: ['thermostat', 'element'], view: 'back',
      s: 'Samsung may show a heating code like hE here.',
    },
    {
      t: `One cycle the duct gets hot enough to blow the ${t('fuse', 'thermal fuse')}. The drum still turns, but no heat.`,
      glow: ['fuse'], view: 'back',
      s: 'Or the element burns open from running hot for months.',
    },
    {
      t: `Our tech checks both legs at the ${t('terminal', 'terminal block')} first, then tests the fuse, the ${t('element', 'element')} and the thermostat.`,
      cool: ['terminal', 'fuse', 'element', 'thermostat'], view: 'back',
      s: 'A half-tripped breaker looks exactly like a dead heater.',
    },
    {
      t: `Then we clear the ${t('exhaust', 'vent')} to the outside wall. A new fuse behind the same clogged vent blows again within weeks.`,
      cool: ['exhaust', 'lint'], flows: ['fExh'], view: 'back',
      s: 'Fuse with vent inspection usually $145 to $245.',
    },
  ],
  done: {
    brew: 'Dry and done. Tap any part, or see why a Samsung tumbles but stops heating.',
    brewsc: 'That is a dryer after years without care. Turn the mode off to compare.',
    steam: 'A clogged vent, a blown fuse and a burned element cause most no-heat calls. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your dryer is doing. Red is what we check first, blue is next.',
    items: {
      noheat: {
        t: 'Runs but no heat',
        s: ['exhaust', 'fuse', 'element', 'terminal'],
        u: 'A blown thermal fuse behind a clogged vent, a burned element, or one leg of the breaker tripped.',
        c: 'Check both handles of the double breaker and clear the vent hose.',
      },
      slow: {
        t: 'Takes two cycles to dry',
        s: ['lint', 'exhaust', 'blower'],
        u: 'Restricted airflow: a matted filter, a clogged or crushed vent, or a jammed blower.',
        c: 'Wash the lint filter and check that the outside flap opens wide while it runs.',
      },
      damp: {
        t: 'Stops early, clothes damp',
        s: ['sensor', 'thermistor', 'board'],
        u: 'Sensor bars coated with softener, or a thermistor reading wrong.',
        c: 'Wipe the sensor bars with rubbing alcohol and try a timed dry.',
      },
      hecode: {
        t: 'Heating code (hE / HC)',
        s: ['exhaust', 'thermostat', 'element'],
        u: 'An overheat, almost always the vent first.',
        c: 'Clean the filter and the vent end to end, then run it again.',
      },
      tscode: {
        t: 'Thermistor code (tS / tO)',
        s: ['thermistor', 'exhaust'],
        u: 'The temperature sensor reading out of range.',
        c: 'Clear the vent first. If it comes back, the sensor or its wiring needs testing.',
      },
      nostart: {
        t: 'Won\'t start (dE / dC)',
        s: ['doorswitch', 'board', 'motor'],
        u: 'A door switch or latch not signaling, or the motor not starting.',
        c: 'Make sure the door clicks shut and nothing is caught in it.',
      },
      noturn: {
        t: 'Hums, drum doesn\'t turn',
        s: ['belt', 'idler', 'motor'],
        u: 'A broken belt, or a motor that can\'t start.',
        c: 'Spin the drum by hand with the dryer unplugged. If it spins freely, the belt is likely broken.',
      },
      noise: {
        t: 'Squeaks or thumps',
        s: ['idler', 'rollers', 'belt'],
        u: 'A high squeak is usually the idler. A rumble or thump is the rollers.',
        c: 'Note the sound and whether it changes with a light or heavy load.',
      },
    },
  },
};
