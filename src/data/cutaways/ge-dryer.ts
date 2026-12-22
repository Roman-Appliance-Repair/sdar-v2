// GE electric dryer (GTD standard and GFD Profile families). Front with the front panel and door off:
// drum and its drive belt, front glides on the lower bulkhead, the lint filter slot at the bottom of the
// opening with the moisture-sensor bars just below, the lint duct, motor with the spring-loaded idler
// pulley and the blower housing on the motor shaft, door switch at the top right, control board in the
// console. Back with the rear panel off: the two drum support rollers, the heater housing on the right
// with the coil element and two thermostats on it, the 4-inch exhaust outlet and the power terminal
// block. Third view: the dryer pulled out with a sagging foil vent to the wall. Facts from
// services/dryer-repair/ge-not-heating (GE is mostly symptom-diagnosed; vent first; element, cycling and
// high-limit thermostats, thermal fuse; gas igniter/coils/flame sensor) and prices from
// brands/ge-dryer-repair. Three generated pictures with no brand marks: front (1024 grid, served
// x 170–870, y 40–980; board marks blurred), back (served x 145–895, y 80–980) and the vent (served
// x 150–950, y 250–950; rating sticker blurred).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const geDryer: CutawayData = {
  slug: 'ge-dryer',
  scope: 'gdr',
  imgPrefix: 'ge-dryer',
  figLabel: 'FIG. 01 · GE electric dryer: the front and back with the panels off, and the vent to the wall',
  views: [
    {
      key: 'front', label: 'Front · panel off',
      alt: 'White electric dryer with the front panel and door removed: a galvanized drum with a black drive belt around it, two worn plastic glide pads on the lower front bulkhead, a slot for the lint filter at the bottom of the drum opening with two metal sensor bars below it, a lint duct, a motor with a spring-loaded idler pulley and a white blower housing at the bottom, a door switch at the top right and a control board in the console.',
      baseImage: '/images/guides/ge-dryer/cutaway-front',
      baseSize: [1050, 1410],
      viewBox: [170, 40, 700, 940],
      hidden: [
        { id: 'pAir', d: 'M510,620 C510,680 520,720 560,770 C600,810 640,830 660,830' },
      ],
      flows: [
        { id: 'fAir', cls: 'vent', href: 'pAir' },
      ],
      shapes: [
        '<polygon data-part="board" points="428,58 592,58 592,146 428,146"/>',
        '<polygon data-part="belt" points="362,180 420,148 520,136 620,146 700,178 690,192 610,162 520,152 420,164 372,194"/>',
        '<polygon data-part="doorswitch" points="732,232 802,232 802,298 732,298"/>',
        '<polygon data-part="drum" points="240,280 520,250 520,600 250,590"/>',
        '<polygon data-part="glides" points="222,600 312,600 312,672 222,672"/>',
        '<polygon data-part="glides" points="708,600 800,600 800,672 708,672"/>',
        '<polygon data-part="lint" points="340,612 692,612 692,642 340,642"/>',
        '<polygon data-part="sensor" points="356,648 462,648 462,674 356,674"/>',
        '<polygon data-part="sensor" points="560,648 664,648 664,674 560,674"/>',
        '<polygon data-part="lintduct" points="334,698 692,698 692,760 334,760"/>',
        '<polygon data-part="idler" points="388,750 456,750 456,856 388,856"/>',
        '<polygon data-part="motor" points="456,776 560,776 560,902 456,902"/>',
        '<polygon data-part="blower" points="556,738 748,738 748,912 556,912"/>',
      ].join('\n'),
      anchor: {
        board: [510, 102], belt: [530, 160], doorswitch: [767, 265], drum: [390, 430], glides: [267, 636],
        lint: [516, 627], sensor: [409, 661], lintduct: [513, 729], idler: [422, 803], motor: [508, 839],
        blower: [652, 825],
      },
    },
    {
      key: 'back', label: 'Back · panel off',
      alt: 'Back of a white electric dryer with the rear panel removed: the back of the drum resting on two black rubber support rollers, a tall heater housing on the right with a coiled heating element showing through an opening and a round thermostat above and below it, a round exhaust outlet at the bottom center, and a black three-screw power terminal block at the lower left.',
      baseImage: '/images/guides/ge-dryer/cutaway-back',
      baseSize: [1125, 1350],
      viewBox: [145, 80, 750, 900],
      hidden: [
        { id: 'pHeat', d: 'M797,660 C797,560 797,470 797,400' },
        { id: 'pOut', d: 'M516,700 C516,760 516,820 516,880' },
      ],
      flows: [
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
        { id: 'fOut', cls: 'vent', href: 'pOut' },
      ],
      shapes: [
        '<polygon data-part="rollers" points="208,662 300,662 300,748 208,748"/>',
        '<polygon data-part="rollers" points="598,662 692,662 692,748 598,748"/>',
        '<polygon data-part="element" points="758,382 836,382 836,668 758,668"/>',
        '<polygon data-part="highlimit" points="764,302 830,302 830,362 764,362"/>',
        '<polygon data-part="fuse" points="764,686 830,686 830,738 764,738"/>',
        '<polygon data-part="exhaust" points="452,804 580,804 580,918 452,918"/>',
        '<polygon data-part="terminal" points="216,822 352,822 352,894 216,894"/>',
      ].join('\n'),
      anchor: {
        rollers: [254, 705], element: [797, 525], highlimit: [797, 332], fuse: [797, 712], exhaust: [516, 861],
        terminal: [284, 858],
      },
    },
    {
      key: 'vent', label: 'Behind the dryer',
      alt: 'A white dryer pulled out from the laundry room wall: a crinkled foil vent duct from the round outlet on the back of the dryer, sagging in an S-curve to a duct opening in the wall with gray lint caught at the joint, and the power cord plugged into a wall outlet.',
      baseImage: '/images/guides/ge-dryer/cutaway-vent',
      baseSize: [1200, 1050],
      viewBox: [150, 250, 800, 700],
      hidden: [
        { id: 'pVent', d: 'M640,450 C560,470 540,560 500,640 C440,700 380,620 330,500 C300,440 260,410 220,410' },
      ],
      flows: [
        { id: 'fVent', cls: 'vent', href: 'pVent' },
      ],
      shapes: [
        '<polygon data-part="ventduct" points="250,340 420,380 520,560 560,420 690,390 690,520 610,620 500,710 420,700 330,560 250,470"/>',
        '<polygon data-part="walljoint" points="168,318 262,318 262,520 168,520"/>',
        '<polygon data-part="outlet" points="620,382 700,382 700,528 620,528"/>',
        '<polygon data-part="power" points="188,612 292,612 292,746 188,746"/>',
      ].join('\n'),
      anchor: {
        ventduct: [450, 600], walljoint: [215, 420], outlet: [660, 455], power: [240, 680],
      },
    },
  ],
  controls: { start: 'Run a dry cycle', steam: 'Runs but no heat', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'Heat' },
    { cls: 'v', text: 'Airflow out' },
  ],
  idle: 'Tap any part on any of the three pictures, or run a dry cycle and follow the air from the heater, through the drum and out to the wall.',
  lead: 'Two walk-throughs: how a GE dryer tumbles, heats and vents, and the order we check things when it runs but won\'t heat.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years of lint and loads.',
  },
  scale: {
    part: 'lint',
    on: 'Years-later mode: tap the lint filter, the vent duct, a drum roller or the heating element to see good next to years of use.',
    off: 'Back to a well-kept dryer.',
  },
  negParts: ['lint', 'ventduct', 'rollers', 'element'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    lint: 'A screen felted with lint and dryer-sheet film. Air barely moves, the loads take two cycles.',
    ventduct: 'A foil duct crushed at the kink and packed with lint. The most common cause of no heat, and a fire risk.',
    rollers: 'A roller worn flat and cracked. The rumble and thump you hear on every turn of the drum.',
    element: 'A coil burned through. The dryer tumbles but never gets warm.',
  },
  parts: {
    board: {
      c: 'Controls · technician',
      n: 'Control board',
      b: 'Runs the cycle and switches the heater and the motor through relays.',
      w: 'Relay solder joints on GE boards fail at 5 to 9 years, and a relay stuck closed can over-stress the element. Board $345 to $525.',
    },
    belt: {
      c: 'Drive · technician',
      n: 'Drum belt',
      b: 'A thin ribbed belt that wraps the drum and runs down to the motor pulley.',
      w: 'A broken belt: the motor hums, the drum doesn\'t turn. Belt and idler kit typically $195 to $295.',
    },
    doorswitch: {
      c: 'Controls · technician',
      n: 'Door switch',
      b: 'Tells the board the door is shut.',
      w: 'About 40% of our won\'t-start GE calls trace here. Switch or latch $145 to $215.',
    },
    drum: {
      c: 'Drum',
      n: 'Drum',
      b: 'Turns on rollers at the back and glides at the front.',
      w: 'Clothes snagging or black marks on them point at worn glides, not the drum.',
    },
    glides: {
      c: 'Drive · technician',
      n: 'Front glides',
      b: 'Plastic pads on the front bulkhead that the drum rim slides on.',
      w: 'Worn through, the drum scrapes metal on metal. Usually done with the rollers.',
    },
    lint: {
      c: 'Air · you can check',
      n: 'Lint filter',
      b: 'Slides into a slot at the bottom of the door opening. All the air leaves through it.',
      w: 'Clean it every load. Dryer-sheet film blocks the mesh even when it looks clean: wash it with warm soapy water.',
    },
    sensor: {
      c: 'Controls · you can check',
      n: 'Moisture sensor bars',
      b: 'Two metal bars the wet clothes touch. They tell the board when the load is dry.',
      w: 'Sensor Dry ending too early leaves clothes damp. Wiping the bars with rubbing alcohol fixes a lot of these with no parts.',
    },
    lintduct: {
      c: 'Air · you can check',
      n: 'Lint duct',
      b: 'The passage under the filter slot that carries air down to the blower.',
      w: 'Lint that gets past the screen piles up here. A long vacuum crevice tool reaches part of it.',
    },
    idler: {
      c: 'Drive · technician',
      n: 'Idler pulley',
      b: 'A spring-loaded pulley that keeps tension on the belt.',
      w: 'A squeal that rises with the drum, years 5 to 9: the idler bearing. Belt and idler together $195 to $295.',
    },
    motor: {
      c: 'Drive · technician',
      n: 'Drive motor',
      b: 'Turns the drum through the belt and the blower on the same shaft.',
      w: 'Usually a year-10-plus failure, $385 to $580; at that age we\'ll talk repair versus replace.',
    },
    blower: {
      c: 'Air · technician',
      n: 'Blower',
      b: 'A fan wheel on the motor shaft that pulls air through the drum and pushes it out the back.',
      w: 'A sock in the wheel makes a loud rattle and cuts the airflow.',
    },
    rollers: {
      c: 'Drive · technician',
      n: 'Drum support rollers',
      b: 'Two rubber wheels at the back that carry the weight of the drum.',
      w: 'A rumble or a thump every turn, years 7 to 11. Rollers and bearings typically $245 to $385.',
    },
    element: {
      c: 'Heat · technician',
      n: 'Heating element',
      b: 'A nichrome coil inside the heater housing. A good coil reads roughly 8 to 15 ohms.',
      w: 'When a coil burns open, the dryer tumbles cold. Typically wears out at 8 to 12 years, faster with a choked vent. $285 to $425.',
    },
    highlimit: {
      c: 'Heat · technician',
      n: 'High-limit thermostat',
      b: 'A safety cut-off on the heater: it opens if the heater runs too hot.',
      w: 'It trips on a blocked vent and will keep tripping until the airflow is fixed.',
    },
    fuse: {
      c: 'Heat · technician',
      n: 'Thermal fuse and cycling thermostat',
      b: 'The one-time fuse that blows on overheat, and the thermostat that switches the heat on and off to hold temperature. Their exact spot varies by model.',
      w: 'Vent cleaning plus a thermal fuse is our most common GE no-heat repair, $145 to $245. A fuse blows for a reason: the vent gets checked first.',
    },
    exhaust: {
      c: 'Air · you can check',
      n: 'Exhaust outlet',
      b: 'The 4-inch outlet where the hot, damp air leaves the dryer.',
      w: 'Look in with a flashlight: lint packed here is the start of a blocked vent.',
    },
    terminal: {
      c: 'Power · technician',
      n: 'Power terminal block',
      b: 'Where the 240-volt cord connects on an electric dryer.',
      w: 'Tumbles but no heat on an electric dryer can be one leg of the 240 V supply: check both breakers.',
    },
    ventduct: {
      c: 'Air · you can check',
      n: 'Vent duct',
      b: 'Carries the exhaust to the wall and out of the house.',
      w: 'The number-one cause of no heat and of long dry times. About 40% of our running-but-not-drying calls end at vent cleaning alone.',
    },
    walljoint: {
      c: 'Air · you can check',
      n: 'Wall connection',
      b: 'Where the duct joins the vent in the wall, which runs to a cap outside.',
      w: 'Lint at the joint means the run beyond it is packed too. Check the outside flap opens when the dryer runs.',
    },
    outlet: {
      c: 'Air · you can check',
      n: 'Dryer outlet connection',
      b: 'Where the duct clamps onto the back of the dryer.',
      w: 'Pushing the dryer back crushes the duct right here. Short and as straight as you can.',
    },
    power: {
      c: 'Power · you can check',
      n: '240-volt outlet',
      b: 'Electric dryers run on a double breaker.',
      w: 'One tripped half of the breaker: the drum turns, no heat. Reset both halves.',
    },
  },
  brew: [
    {
      t: `Door shut: the ${t('doorswitch', 'door switch')} closes, and the ${t('board', 'board')} starts the ${t('motor', 'motor')}.`,
      cool: ['doorswitch', 'board', 'motor'], view: 'front',
      s: 'No start? The door switch is the first suspect.',
    },
    {
      t: `The ${t('belt', 'belt')} turns the drum on its ${t('glides', 'glides')} and ${t('rollers', 'rollers')}, held tight by the ${t('idler', 'idler')}.`,
      sc: 'Worn rollers rumble; a dry idler squeals.',
      glow: ['motor'], cool: ['belt', 'glides', 'idler'], view: 'front',
      s: 'The blower spins on the same shaft.',
    },
    {
      t: `The ${t('element', 'heating element')} heats the air; the ${t('highlimit', 'thermostats')} and ${t('fuse', 'fuse')} keep it in range.`,
      sc: 'A coil burned open: it tumbles cold.',
      glow: ['element'], cool: ['highlimit', 'fuse'], flows: ['fHeat'], view: 'back',
      s: 'Gas models use an igniter and a gas valve instead.',
    },
    {
      t: `The ${t('blower', 'blower')} pulls the hot air through the drum, the ${t('lint', 'lint filter')} and the ${t('lintduct', 'duct')}.`,
      sc: 'A felted screen: half the air, twice the time.',
      glow: ['blower'], cool: ['lint', 'lintduct'], flows: ['fAir'], view: 'front',
      s: 'The sensor bars read the load as it dries.',
    },
    {
      t: `Out the ${t('exhaust', 'outlet')}, along the ${t('ventduct', 'vent duct')} and through the ${t('walljoint', 'wall')}.`,
      sc: 'A crushed, packed duct: the heat has nowhere to go.',
      cool: ['exhaust', 'ventduct', 'walljoint'], flows: ['fVent', 'fOut'], view: 'vent',
      s: 'A clogged vent is also a leading cause of house fires.',
    },
  ],
  steam: [
    {
      t: `Tumbles cold. Most GE dryers show no code for this, and that is normal for GE, not a dead board.`,
      glow: ['ventduct'], view: 'vent',
      s: 'The order is the same with or without a code.',
    },
    {
      t: `First the airflow: the ${t('lint', 'lint filter')}, the ${t('ventduct', 'duct')} and the ${t('walljoint', 'wall run')}. And both halves of the ${t('power', 'breaker')}.`,
      cool: ['ventduct', 'walljoint', 'power'], flows: ['fVent'], view: 'vent',
      s: 'Heat back after a vent cleaning means it was airflow.',
    },
    {
      t: `Still cold on a clear vent: the ${t('fuse', 'thermal fuse')} and ${t('highlimit', 'thermostats')}.`,
      glow: ['fuse', 'highlimit'], view: 'back',
      s: 'Vent plus fuse: $145 to $245.',
    },
    {
      t: `Then the ${t('element', 'heating element')}, tested for continuity.`,
      glow: ['element'], view: 'back',
      s: 'Element typically $285 to $425.',
    },
    {
      t: `Last, the relay on the ${t('board', 'control board')}.`,
      glow: ['board'], view: 'front',
      s: 'A stuck relay can take out the next element too.',
    },
  ],
  done: {
    brew: 'Tumbled, heated and vented. Tap any part, or see what we check when it won\'t heat.',
    brewsc: 'That is a GE after years of lint and loads. Turn the mode off to compare.',
    steam: 'Vent and power, fuse and thermostats, element, board: in that order, so you never pay for an element that was fighting a blocked vent. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your GE is doing. Red is what we check first, blue is next.',
    items: {
      noheat: {
        t: 'Runs but no heat',
        s: ['ventduct', 'power', 'fuse', 'element'],
        u: 'A blocked vent, one tripped half of the breaker, a blown fuse or thermostat, a burned element.',
        c: 'Clean the filter and the full vent, reset both breaker halves.',
      },
      slow: {
        t: 'Takes two cycles to dry',
        s: ['lint', 'ventduct', 'walljoint'],
        u: 'Airflow: a felted screen or a packed vent.',
        c: 'Wash the lint screen and check the outside flap opens.',
      },
      damp: {
        t: 'Sensor Dry ends with damp clothes',
        s: ['sensor', 'lint'],
        u: 'Film on the moisture sensor bars, then the sensor or the board.',
        c: 'Wipe the bars with rubbing alcohol.',
      },
      nostart: {
        t: 'Won\'t start',
        s: ['doorswitch', 'belt', 'board'],
        u: 'The door switch first, then a broken belt, then the board.',
        c: 'Check the breaker and the door closes fully.',
      },
      squeal: {
        t: 'Squeals',
        s: ['idler', 'belt'],
        u: 'The idler pulley bearing, years 5 to 9.',
        c: 'Not urgent, but it ends with a broken belt.',
      },
      rumble: {
        t: 'Rumbles or thumps',
        s: ['rollers', 'glides'],
        u: 'Drum rollers worn flat, or front glides worn through.',
        c: 'Check nothing is caught between drum and front.',
      },
      hot: {
        t: 'Shuts off hot, or the top feels very hot',
        s: ['ventduct', 'highlimit', 'exhaust'],
        u: 'A blocked vent tripping the high-limit.',
        c: 'Stop using it until the vent is cleared.',
      },
      gas: {
        t: 'Gas GE, no heat',
        s: ['ventduct'],
        u: 'After the vent: a weak igniter, gas-valve coils ($245 to $385) or the flame sensor.',
        c: 'Never touch the gas line or valve. If you smell gas, leave and call the gas company.',
      },
    },
  },
};
