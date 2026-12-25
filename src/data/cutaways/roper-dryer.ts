// Roper electric dryer (a Whirlpool Corporation value brand, built on the Whirlpool top-lint-screen
// platform; the generated picture carries a Whirlpool badge, left as generated per photo-pipeline §6).
// Two pictures: the front with the top lifted and the front panel off (served x 50–950, y 0–1000) and
// the inside back with the drum out (1200 grid, served x 200–1100, y 0–880). Prices are our own dryer
// ranges, the same as the Hotpoint and GE diagrams (owner ruling 2026-12-23).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const roperDryer: CutawayData = {
  slug: 'roper-dryer',
  scope: 'rpd',
  imgPrefix: 'roper-dryer',
  figLabel: 'FIG. 01 · Roper electric dryer with the top up and the front panel off, and the inside back with the drum out',
  views: [
    {
      key: 'front', label: 'Top up · front off',
      alt: 'A white electric dryer with the top lifted on its prop rod and the front panel removed: the metal drum with a thin drive belt around it, the drive motor and idler at the lower left, two white drum support rollers at the front bottom, the lint screen in the top of the cabinet, the door switch at the top right of the opening, and the console with a timer knob and two small knobs.',
      baseImage: '/images/guides/roper-dryer/cutaway-front',
      baseSize: [1350, 1500],
      viewBox: [50, 0, 900, 1000],
      hidden: [
        { id: 'pAir', d: 'M540,560 C600,480 680,400 720,330' },
      ],
      flows: [
        { id: 'fAir', cls: 'vent', href: 'pAir' },
      ],
      shapes: [
        '<polygon data-part="drum" points="268,640 300,520 420,440 640,440 780,520 800,680 760,820 600,880 420,880 290,800"/>',
        '<polygon data-part="belt" points="300,505 380,412 520,392 700,410 782,512 760,524 690,428 520,410 384,430 316,520"/>',
        '<polygon data-part="motor" points="328,810 392,810 392,962 228,962 228,830"/>',
        '<polygon data-part="idler" points="262,836 336,836 336,906 262,906"/>',
        '<polygon data-part="rollers" points="378,856 442,856 442,962 378,962"/>',
        '<polygon data-part="rollers" points="666,840 732,840 732,964 666,964"/>',
        '<polygon data-part="lint" points="640,302 800,302 800,336 640,336"/>',
        '<polygon data-part="doorsw" points="808,508 902,508 902,542 808,542"/>',
        '<polygon data-part="timer" points="470,160 770,160 770,252 470,252"/>',
      ].join('\n'),
      anchor: {
        drum: [540, 700], belt: [540, 410], motor: [320, 900], idler: [299, 871], rollers: [410, 909],
        lint: [720, 319], doorsw: [855, 525], timer: [620, 206],
      },
    },
    {
      key: 'back', label: 'Drum out',
      alt: 'Inside the back of a white electric dryer with the drum removed: a rectangular metal heater box with a coiled heating element on the right, the gray blower housing on the left with a small white thermal fuse and a round cycling thermostat on it, a duct from the blower toward the back, the drive motor at the bottom and the round exhaust opening at the top of the rear wall.',
      baseImage: '/images/guides/roper-dryer/cutaway-back',
      baseSize: [1350, 1320],
      viewBox: [200, 0, 900, 880],
      hidden: [
        { id: 'pHeat', d: 'M900,620 C860,560 820,480 760,420' },
        { id: 'pOut', d: 'M400,520 C500,470 620,440 700,90' },
      ],
      flows: [
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
        { id: 'fOut', cls: 'vent', href: 'pOut' },
      ],
      shapes: [
        '<polygon data-part="housing" points="712,196 930,196 930,664 712,600"/>',
        '<polygon data-part="element" points="920,320 1074,320 1074,654 920,654"/>',
        '<polygon data-part="fuse" points="264,500 336,500 336,600 264,600"/>',
        '<polygon data-part="cycling" points="392,582 452,582 452,666 392,666"/>',
        '<polygon data-part="blowerb" points="218,420 470,420 470,860 218,860"/>',
        '<polygon data-part="duct" points="480,440 640,380 712,400 712,470 560,560 480,570"/>',
        '<polygon data-part="drivemotor" points="494,688 692,688 692,880 494,880"/>',
        '<polygon data-part="vent" points="656,0 782,0 782,94 656,94"/>',
      ].join('\n'),
      anchor: {
        housing: [820, 400], element: [997, 487], fuse: [300, 550], cycling: [422, 624], blowerb: [340, 760],
        duct: [600, 470], drivemotor: [593, 784], vent: [719, 47],
      },
    },
  ],
  controls: { start: 'Run a load', steam: 'No heat', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'Heat' },
    { cls: 'v', text: 'Airflow out' },
  ],
  idle: 'Tap any part on either picture, or run a load and follow the air from the heater, through the drum and out the back.',
  lead: 'Two walk-throughs: how a Roper dries a load, and the order our techs check one that runs but stays cold.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see three parts after years without care.',
  },
  scale: {
    part: 'belt',
    on: 'Years-later mode: tap the belt, the blower housing or the rollers to see good next to years without care.',
    off: 'Back to a well-kept dryer.',
  },
  negParts: ['belt', 'blowerb', 'rollers'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    belt: 'A belt worn through and snapped. The motor runs, the drum sits still.',
    blowerb: 'A blower packed with lint and a lost sock. Weak air, long dry times, a hot dryer.',
    rollers: 'A roller worn flat and cracked. A thump on every turn of the drum.',
  },
  parts: {
    drum: {
      c: 'Drum · you can check',
      n: 'Drum',
      b: 'Hot air comes in at the back and goes through the clothes.',
      w: 'A scrape or a squeak as it turns: the front glides or the rollers.',
    },
    lint: {
      c: 'Airflow · you can check',
      n: 'Lint screen',
      b: 'Slides into the top of the cabinet. All the air passes through it.',
      w: 'Clean it every load and wash it with soap a few times a year: dryer sheets leave a film you can\'t see.',
    },
    doorsw: {
      c: 'Safety · technician',
      n: 'Door switch',
      b: 'Tells the dryer the door is shut.',
      w: 'Light off and nothing happens when you push Start: often this switch. $145 to $215.',
    },
    drivemotor: {
      c: 'Drive · technician',
      n: 'Motor and blower',
      b: 'The motor turns the drum belt on one end and the blower wheel on the other.',
      w: 'Hums and won\'t start: the motor or its start switch. $385 to $580.',
    },
    duct: {
      c: 'Airflow · technician',
      n: 'Exhaust duct',
      b: 'Carries air from the blower to the back of the dryer.',
      w: 'Lint inside means the vent outside has been blocked.',
    },
    belt: {
      c: 'Drive · technician',
      n: 'Drive belt',
      b: 'Wraps the drum and turns it from the motor.',
      w: 'Motor hums, drum doesn\'t turn: a broken belt. Belt and idler together $195 to $295.',
    },
    motor: {
      c: 'Drive · technician',
      n: 'Drive motor',
      b: 'Turns the belt on one end and the blower on the other.',
      w: 'Hums and won\'t start, or stops when hot. Usually a year-10-plus failure, $385 to $580.',
    },
    idler: {
      c: 'Drive · technician',
      n: 'Idler pulley',
      b: 'A spring-loaded wheel that keeps the belt tight.',
      w: 'A squeal that rises with the drum: the idler bearing. Belt and idler $195 to $295.',
    },
    rollers: {
      c: 'Drive · technician',
      n: 'Rollers and glides',
      b: 'Carry the drum at the back and the front.',
      w: 'A rumble or thump every turn. Rollers and bearings $245 to $385.',
    },
    timer: {
      c: 'Controls · technician',
      n: 'Timer and knobs',
      b: 'A mechanical timer, no circuit board.',
      w: 'Timer won\'t advance, or the dryer won\'t stop: the timer motor or contacts. Quoted on the visit.',
    },
    element: {
      c: 'Heat · technician',
      n: 'Heating element',
      b: 'The coil that heats the air going into the drum.',
      w: 'Burned open, the dryer tumbles cold. Faster with a choked vent. $285 to $425.',
    },
    housing: {
      c: 'Heat · technician',
      n: 'Heater box',
      b: 'The metal box the element sits in, behind the drum.',
      w: 'Scorch marks or lint inside: the vent gets checked first.',
    },
    fuse: {
      c: 'Safety · technician',
      n: 'Thermal fuse',
      b: 'A one-time safety. It blows when the dryer overheats.',
      w: 'Vent cleaning plus a fuse is a very common no-heat repair, $145 to $245. A fuse blows for a reason.',
    },
    cycling: {
      c: 'Heat · technician',
      n: 'Cycling thermostat',
      b: 'Turns the element on and off to hold the temperature.',
      w: 'Clothes come out too hot or never dry: this one. Priced with the fuse.',
    },
    vent: {
      c: 'Airflow · you can check',
      n: 'Exhaust outlet and vent',
      b: 'Where the hot, wet air leaves the dryer for the wall vent.',
      w: 'A choked vent is behind most no-heat calls and is a fire risk. Clean the run to the outside; replace crushed foil duct with metal.',
    },
    blowerb: {
      c: 'Airflow · technician',
      n: 'Blower housing',
      b: 'The fan housing the thermal fuse and the cycling thermostat sit on.',
      w: 'Lint packed around it shows the vent has been blocked.',
    },
  },
  brew: [
    {
      t: `The ${t('timer', 'timer')} starts the ${t('motor', 'motor')}, which turns the ${t('belt', 'belt')} and the ${t('drum', 'drum')}.`,
      glow: ['timer', 'doorsw', 'motor', 'belt', 'idler', 'rollers', 'drum'], view: 'front',
      s: 'The idler keeps the belt tight.',
    },
    {
      t: `The ${t('element', 'element')} heats the air in the ${t('housing', 'housing')}.`,
      sc: 'A burned coil: tumbling, no heat.',
      glow: ['element', 'housing'], flows: ['fHeat'], view: 'back',
      s: 'It needs both legs of the 240-volt supply.',
      ssc: 'Clothes come out damp and cold.',
    },
    {
      t: `The ${t('cycling', 'cycling thermostat')} holds the heat, and the ${t('fuse', 'thermal fuse')} stands guard.`,
      glow: ['cycling', 'fuse'], view: 'back',
      s: 'If the air backs up, they cut the heat.',
    },
    {
      t: `Air comes through the ${t('lint', 'lint screen')}, the ${t('blowerb', 'blower')} and the ${t('duct', 'duct')} to the ${t('vent', 'exhaust')}.`,
      sc: 'A packed blower: the fuse blows.',
      glow: ['lint', 'blowerb', 'duct', 'vent'], flows: ['fOut'], view: 'back',
      s: 'That run to the outside wall matters most.',
    },
  ],
  steam: [
    {
      t: `First both breakers for the 240-volt circuit.`,
      glow: ['element'], view: 'back',
      s: 'One leg off: tumbles, no heat.',
    },
    {
      t: `Then the ${t('vent', 'vent')} and the ${t('lint', 'lint screen')}.`,
      glow: ['vent', 'lint'], flows: ['fAir'], view: 'front',
      s: 'A blocked vent caused it; parts come after.',
    },
    {
      t: `Then the ${t('fuse', 'thermal fuse')} and the ${t('element', 'element')}, with a meter.`,
      glow: ['fuse', 'element'], view: 'back',
      s: 'The most common pair.',
    },
    {
      t: `Last the ${t('cycling', 'thermostat')} and the ${t('timer', 'timer')}.`,
      glow: ['cycling', 'timer'], view: 'back',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Load dry. Tap any part, or see how we check one that stays cold.',
    brewsc: 'That is a dryer after years without care. Turn the mode off to compare.',
    steam: 'Power, vent, fuse and element, then the rest. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Roper dryer is doing. Red is what we check first, blue is next.',
    items: {
      noheat: {
        t: 'Runs, no heat',
        s: ['fuse', 'element', 'vent'],
        u: 'A blown fuse from a blocked vent, a burned element, or one breaker off.',
        c: 'Check both breakers and the vent.',
      },
      nostart: {
        t: 'Won\'t start',
        s: ['doorsw', 'motor', 'fuse'],
        u: 'The door switch, the motor, or the thermal fuse (on Whirlpool-built dryers a blown fuse can stop the motor too).',
        c: 'Push the door closed firmly and hold Start.',
      },
      hums: {
        t: 'Hums, drum won\'t turn',
        s: ['belt', 'idler', 'motor'],
        u: 'A broken belt or a stuck motor.',
        c: 'Turn the drum by hand: if it spins freely, the belt is gone.',
      },
      noise: {
        t: 'Squeals or thumps',
        s: ['idler', 'rollers'],
        u: 'The idler bearing or worn rollers.',
        c: 'Squeal: idler. Thump every turn: rollers.',
      },
      long: {
        t: 'Takes forever to dry',
        s: ['vent', 'lint', 'blowerb'],
        u: 'A blocked vent or lint screen, or a weak thermostat.',
        c: 'Wash the lint screen and clean the vent run.',
      },
      hot: {
        t: 'Runs too hot',
        s: ['cycling', 'vent'],
        u: 'A stuck cycling thermostat or a blocked vent.',
        c: 'Stop using it and call us: this one is a fire risk.',
      },
    },
  },
};
