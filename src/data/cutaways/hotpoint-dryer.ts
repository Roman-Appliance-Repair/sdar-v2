// Hotpoint electric dryer (GE Appliances' value line, mechanical timer and knobs). Two generated
// pictures: the front with the front panel off (served x 110–960, y 0–990) and the back with the lower
// rear panel off (1200 grid, served x 200–1020, y 0–880). Prices from the GE dryer diagram and
// services/dryer-repair (owner ruling 2026-12-23: the higher existing ranges). Logos left as
// generated (photo-pipeline §6).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const hotpointDryer: CutawayData = {
  slug: 'hotpoint-dryer',
  scope: 'hpd',
  imgPrefix: 'hotpoint-dryer',
  figLabel: 'FIG. 01 · Hotpoint electric dryer with the front panel off, and the back with the rear panel off',
  views: [
    {
      key: 'front', label: 'Front · panel off',
      alt: 'A basic white electric dryer with the front panel removed: the large white drum with a flat black drive belt around it, the drive motor at the lower left, a spring-loaded idler pulley at the lower right tensioning the belt, a blower wheel housing at the right, drum glides and rollers at the top and bottom, and a control panel with two small knobs and a large timer knob on top.',
      baseImage: '/images/guides/hotpoint-dryer/cutaway-front',
      baseSize: [1275, 1485],
      viewBox: [110, 0, 850, 990],
      hidden: [
        { id: 'pAir', d: 'M480,400 C560,380 640,400 740,420' },
      ],
      flows: [
        { id: 'fAir', cls: 'vent', href: 'pAir' },
      ],
      shapes: [
        '<polygon data-part="drum" points="232,250 620,180 770,420 770,640 600,760 320,770 222,600"/>',
        '<polygon data-part="belt" points="440,540 650,520 700,800 620,820 500,640 470,700"/>',
        '<polygon data-part="motor" points="296,770 440,770 440,920 296,920"/>',
        '<polygon data-part="idler" points="596,742 702,742 702,890 596,890"/>',
        '<polygon data-part="rollers" points="588,122 646,122 646,180 588,180"/>',
        '<polygon data-part="rollers" points="700,266 776,266 776,322 700,322"/>',
        '<polygon data-part="rollers" points="282,718 332,718 332,772 282,772"/>',
        '<polygon data-part="rollers" points="678,690 724,690 724,736 678,736"/>',
        '<polygon data-part="blower" points="650,350 846,350 846,502 650,502"/>',
        '<polygon data-part="timer" points="632,12 942,140 900,312 800,312 632,230"/>',
      ].join('\n'),
      anchor: {
        drum: [400, 420], belt: [590, 700], motor: [368, 845], idler: [649, 816], rollers: [617, 151],
        blower: [748, 426], timer: [790, 160],
      },
    },
    {
      key: 'back', label: 'Back · panel off',
      alt: 'The back of a white electric dryer with the lower rear panel off: a tall sheet-metal heater housing with a coiled heating element beside it, the blower housing below with a small white thermal fuse and a round thermostat on it, a round thermostat on the tall exhaust duct, the round exhaust outlet, and the terminal block with a power cord.',
      baseImage: '/images/guides/hotpoint-dryer/cutaway-back',
      baseSize: [1230, 1320],
      viewBox: [200, 0, 820, 880],
      hidden: [
        { id: 'pHeat', d: 'M450,460 C470,520 520,560 560,600' },
        { id: 'pOut', d: 'M720,660 C780,620 840,540 870,460' },
      ],
      flows: [
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
        { id: 'fOut', cls: 'vent', href: 'pOut' },
      ],
      shapes: [
        '<polygon data-part="element" points="396,80 492,80 492,486 396,486"/>',
        '<polygon data-part="housing" points="486,28 702,28 702,548 486,548"/>',
        '<polygon data-part="fuse" points="410,590 484,590 484,644 410,644"/>',
        '<polygon data-part="limit" points="604,656 684,656 684,724 604,724"/>',
        '<polygon data-part="cycling" points="808,212 904,212 904,302 808,302"/>',
        '<polygon data-part="vent" points="784,384 956,384 956,536 784,536"/>',
        '<polygon data-part="blowerb" points="408,578 730,578 730,804 408,804"/>',
        '<polygon data-part="terminal" points="810,584 914,584 914,634 810,634"/>',
      ].join('\n'),
      anchor: {
        element: [444, 280], housing: [594, 300], fuse: [447, 617], limit: [644, 690], cycling: [856, 257],
        vent: [870, 460], blowerb: [560, 760], terminal: [862, 609],
      },
    },
  ],
  controls: { start: 'Run a load', steam: 'No heat', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'Heat' },
    { cls: 'v', text: 'Airflow out' },
  ],
  idle: 'Tap any part on either picture, or run a load and follow the air from the heater, through the drum and out to the wall.',
  lead: 'Two walk-throughs: how a Hotpoint dries a load, and the order our techs check one that runs but stays cold.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see three parts after years without care.',
  },
  scale: {
    part: 'vent',
    on: 'Years-later mode: tap the exhaust, the heating element or the drum to see good next to years without care.',
    off: 'Back to a well-kept dryer.',
  },
  negParts: ['vent', 'element', 'drum'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    vent: 'A duct packed with lint. The dryer overheats, blows the fuse, and is a fire risk.',
    element: 'A coil burned open. The dryer tumbles but stays cold.',
    drum: 'A lint screen caked with lint and dryer-sheet film. Air can\'t get through the drum.',
  },
  parts: {
    drum: {
      c: 'Drum · you can check',
      n: 'Drum and lint screen',
      b: 'Hot air goes through the clothes and out through the lint screen.',
      w: 'Clean the screen every load and wash it with soap a few times a year: dryer sheets leave a film you can\'t see.',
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
    blower: {
      c: 'Airflow · technician',
      n: 'Blower wheel',
      b: 'Pulls air through the drum and pushes it out the back.',
      w: 'A sock or lint in the wheel: weak airflow and a loud rattle.',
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
      n: 'Heater housing',
      b: 'Sheet-metal duct that carries the heated air into the drum.',
      w: 'Scorch marks or lint inside: the vent gets checked first.',
    },
    fuse: {
      c: 'Safety · technician',
      n: 'Thermal fuse',
      b: 'A one-time safety. It blows when the dryer overheats.',
      w: 'Vent cleaning plus a fuse is a very common no-heat repair, $145 to $245. A fuse blows for a reason.',
    },
    limit: {
      c: 'Safety · technician',
      n: 'Safety thermostat',
      b: 'Cuts the heat if the air gets too hot, and resets.',
      w: 'Weak or stuck, the dryer runs too hot or too cold. Priced with the fuse.',
    },
    cycling: {
      c: 'Heat · technician',
      n: 'Cycling thermostat',
      b: 'Turns the element on and off to hold the temperature.',
      w: 'Clothes come out too hot or never dry: this one. Priced with the fuse.',
    },
    vent: {
      c: 'Airflow · you can check',
      n: 'Exhaust and vent',
      b: 'Where the hot, wet air leaves the dryer.',
      w: 'A choked vent is behind most no-heat calls and is a fire risk. Clean the run to the outside; replace crushed foil duct with metal.',
    },
    blowerb: {
      c: 'Airflow · technician',
      n: 'Blower housing',
      b: 'The fan housing the fuse and the safety thermostat sit on.',
      w: 'Lint packed around it shows the vent has been blocked.',
    },
    terminal: {
      c: 'Power · technician',
      n: 'Terminal block',
      b: 'Where the 240-volt cord connects.',
      w: 'Tumbles but no heat on an electric dryer: one of the two breakers may be off. Check both.',
    },
  },
  brew: [
    {
      t: `The ${t('timer', 'timer')} starts the ${t('motor', 'motor')}, which turns the ${t('belt', 'belt')}, the ${t('drum', 'drum')} and the ${t('blower', 'blower')}.`,
      glow: ['timer', 'motor', 'belt', 'idler', 'rollers', 'drum'], flows: ['fAir'], view: 'front',
      s: 'The idler keeps the belt tight.',
    },
    {
      t: `The ${t('element', 'element')} heats the air in the ${t('housing', 'housing')}.`,
      sc: 'A burned coil: tumbling, no heat.',
      glow: ['element', 'housing', 'terminal'], flows: ['fHeat'], view: 'back',
      s: 'It needs both legs of the 240-volt supply.',
      ssc: 'Clothes come out damp and cold.',
    },
    {
      t: `The ${t('cycling', 'cycling thermostat')} holds the heat, and the ${t('fuse', 'fuse')} and ${t('limit', 'safety thermostat')} stand guard.`,
      glow: ['cycling', 'fuse', 'limit'], view: 'back',
      s: 'If the air backs up, they cut the heat.',
    },
    {
      t: `The air leaves through the ${t('blowerb', 'blower')} and the ${t('vent', 'exhaust')}.`,
      sc: 'A packed vent: the fuse blows.',
      glow: ['blowerb', 'vent'], flows: ['fOut'], view: 'back',
      s: 'That run to the outside wall matters most.',
    },
  ],
  steam: [
    {
      t: `First both breakers and the ${t('terminal', 'cord')}.`,
      glow: ['terminal'], view: 'back',
      s: 'One leg off: tumbles, no heat.',
    },
    {
      t: `Then the ${t('vent', 'vent')} and the lint screen.`,
      glow: ['vent', 'drum'], view: 'back',
      s: 'A blocked vent caused it; parts come after.',
    },
    {
      t: `Then the ${t('fuse', 'thermal fuse')} and the ${t('element', 'element')}, with a meter.`,
      glow: ['fuse', 'element'], view: 'back',
      s: 'The most common pair.',
    },
    {
      t: `Last the ${t('cycling', 'thermostats')} and the ${t('timer', 'timer')}.`,
      glow: ['cycling', 'limit', 'timer'], view: 'back',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Load dry. Tap any part, or see how we check one that stays cold.',
    brewsc: 'That is a dryer after years without care. Turn the mode off to compare.',
    steam: 'Power, vent, fuse and element, then the rest. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Hotpoint dryer is doing. Red is what we check first, blue is next.',
    items: {
      noheat: {
        t: 'Runs, no heat',
        s: ['fuse', 'element', 'vent', 'terminal'],
        u: 'A blown fuse from a blocked vent, a burned element, or one breaker off.',
        c: 'Check both breakers and the vent.',
      },
      nostart: {
        t: 'Won\'t start',
        s: ['motor', 'fuse', 'timer'],
        u: 'The door switch, the motor, or the timer.',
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
        s: ['vent', 'drum', 'cycling'],
        u: 'A blocked vent or lint screen, or a weak thermostat.',
        c: 'Wash the lint screen and clean the vent run.',
      },
      hot: {
        t: 'Runs too hot',
        s: ['cycling', 'limit', 'vent'],
        u: 'A stuck cycling thermostat or a blocked vent.',
        c: 'Stop using it and call us: this one is a fire risk.',
      },
    },
  },
};
