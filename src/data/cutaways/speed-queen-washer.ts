// Speed Queen top-load washer (TR / AWN series, belt and transmission). Three generated pictures with
// no brand marks: the front with the cabinet panel off (served x 130–890, y 30–995), the underside with
// the transmission, belt and motor (served x 50–980, y 0–950) and the back of the console with the
// timer, switches, level switch and inlet valve (served x 50–980, y 10–1000). Facts and prices from
// brands/speed-queen (lid switch, transmission seal, drain pump, inlet valve, board, 5-year warranty)
// and brands/speed-queen-washer-dryer-repair (drive belt).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const speedQueenWasher: CutawayData = {
  slug: 'speed-queen-washer',
  scope: 'sqw',
  imgPrefix: 'speed-queen-washer',
  figLabel: 'FIG. 01 · Speed Queen top-load washer: the front with the panel off, the drive underneath, and the back of the console',
  views: [
    {
      key: 'front', label: 'Front · panel off',
      alt: 'A white top-load washer with three round dials on the console and the lid raised, the front cabinet panel removed: a stainless wash basket with a tall center agitator, hoses down the right side, a steel frame under the tub, and below it a cast transmission gearbox driven by a belt from an electric motor, with a small drain pump next to the motor.',
      baseImage: '/images/guides/speed-queen-washer/cutaway-front',
      baseSize: [1140, 1448],
      viewBox: [130, 30, 760, 965],
      hidden: [
        { id: 'pFill', d: 'M700,300 C690,350 620,390 540,430' },
        { id: 'pOut', d: 'M520,670 C600,760 680,820 710,880' },
      ],
      flows: [
        { id: 'fFill', cls: 'cold', href: 'pFill' },
        { id: 'fOut', cls: 'vent', href: 'pOut' },
      ],
      shapes: [
        '<polygon data-part="frame" points="190,650 750,650 750,960 190,960"/>',
        '<polygon data-part="basket" points="242,395 628,395 628,685 242,685"/>',
        '<polygon data-part="agitator" points="410,410 470,410 470,520 530,615 335,615 410,520"/>',
        '<polygon data-part="lid" points="288,35 622,35 610,318 296,318"/>',
        '<polygon data-part="lidlock" points="430,312 466,312 466,338 430,338"/>',
        '<polygon data-part="dials" points="605,170 880,170 880,305 605,305"/>',
        '<polygon data-part="hoses" points="650,405 748,405 748,700 650,700"/>',
        '<polygon data-part="trans" points="362,700 512,700 512,885 362,885"/>',
        '<polygon data-part="belt" points="515,765 720,775 720,800 515,812"/>',
        '<polygon data-part="motor" points="585,735 742,735 742,850 585,850"/>',
        '<polygon data-part="pump" points="668,850 748,850 748,928 668,928"/>',
      ].join('\n'),
      anchor: {
        frame: [260, 930], basket: [300, 470], agitator: [435, 560], lid: [455, 150], lidlock: [448, 325], dials: [742, 237], hoses: [700, 550], trans: [437, 830], belt: [620, 790], motor: [660, 790], pump: [708, 890],
      },
    },
    {
      key: 'under', label: 'Underneath · drive',
      alt: 'The underside of a top-load washer tipped back: the bottom of the outer tub with the basket shaft coming down out of it into a large cast transmission gearbox, a big pulley on the gearbox driven by a V-belt from a smaller pulley on the electric motor at the right, the motor on a spring-loaded mount, the drain pump with its hoses at the left, and the steel base plate.',
      baseImage: '/images/guides/speed-queen-washer/cutaway-under',
      baseSize: [1395, 1425],
      viewBox: [50, 0, 930, 950],
      hidden: [
        { id: 'pBelt', d: 'M600,640 C680,640 760,660 820,690' },
        { id: 'pDrain', d: 'M350,300 C340,400 280,460 200,520' },
      ],
      flows: [
        { id: 'fBelt', cls: 'hot', href: 'pBelt' },
        { id: 'fDrain', cls: 'vent', href: 'pDrain' },
      ],
      shapes: [
        '<polygon data-part="base" points="55,780 970,780 970,945 55,945"/>',
        '<polygon data-part="tub" points="190,0 835,0 835,365 190,365"/>',
        '<polygon data-part="seal" points="455,360 575,360 575,445 455,445"/>',
        '<polygon data-part="gearbox" points="345,445 685,445 685,780 345,780"/>',
        '<circle data-part="pulley" cx="515" cy="660" r="100"/>',
        '<polygon data-part="drivebelt" points="600,590 840,640 840,735 600,740"/>',
        '<polygon data-part="drivemotor" points="725,470 915,470 915,725 725,725"/>',
        '<polygon data-part="mount" points="680,530 742,530 742,790 680,790"/>',
        '<polygon data-part="drainpump" points="120,480 272,480 272,725 120,725"/>',
        '<polygon data-part="tubhose" points="235,280 380,280 380,560 235,560"/>',
      ].join('\n'),
      anchor: {
        base: [200, 880], tub: [300, 200], seal: [515, 402], gearbox: [400, 520], pulley: [515, 660], drivebelt: [700, 690], drivemotor: [820, 560], mount: [711, 760], drainpump: [196, 640], tubhose: [330, 420],
      },
    },
    {
      key: 'back', label: 'Console · back',
      alt: 'The back of a top-load washer console with the cover removed: a round mechanical cycle timer with a stack of cam contacts in the middle, two rotary switches on either side, a round water-level pressure switch with a clear air hose running down, the wiring harness, and the water inlet valve with two solenoids and two brass hose connections at the bottom.',
      baseImage: '/images/guides/speed-queen-washer/cutaway-back',
      baseSize: [1395, 1485],
      viewBox: [50, 10, 930, 990],
      hidden: [
        { id: 'pIn', d: 'M450,990 C470,940 500,900 510,860' },
      ],
      flows: [
        { id: 'fIn', cls: 'cold', href: 'pIn' },
      ],
      shapes: [
        '<polygon data-part="timer" points="345,160 680,160 680,460 345,460"/>',
        '<polygon data-part="selectors" points="195,245 290,245 290,390 195,390"/>',
        '<polygon data-part="selectors" points="712,245 815,245 815,395 712,395"/>',
        '<circle data-part="level" cx="515" cy="560" r="62"/>',
        '<polygon data-part="airhose" points="495,620 560,620 560,880 495,880"/>',
        '<polygon data-part="valve" points="355,815 675,815 675,1000 355,1000"/>',
        '<polygon data-part="harness" points="575,470 700,470 700,800 575,800"/>',
      ].join('\n'),
      anchor: {
        timer: [512, 310], selectors: [242, 318], level: [515, 560], airhose: [527, 740], valve: [515, 940], harness: [640, 640],
      },
    },
  ],
  controls: { start: 'Run a wash', steam: 'Won\'t spin', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Water in' },
    { cls: 'h', text: 'Drive' },
    { cls: 'v', text: 'Water going out' },
  ],
  idle: 'Tap any part on any of the three pictures, or run a wash and follow it from the dials through the valve, the belt and the transmission.',
  lead: 'Two walk-throughs: how a Speed Queen top-loader fills, agitates and spins, and the order our techs check when it fills but won\'t spin.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years of loads.',
  },
  scale: {
    part: 'trans',
    on: 'Years-later mode: tap the belt, the transmission, the inlet valve or the drain pump to see good next to years of use.',
    off: 'Back to a well-kept washer.',
  },
  negParts: ['belt', 'trans', 'valve', 'pump'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    belt: 'Glazed, cracked and shedding rubber dust. Slips on a full load, then spin goes weak.',
    trans: 'Oil from the shaft seal down the gearbox and on the base. The seal gives first.',
    valve: 'Scale and grit in the hose screen. Slow fill on hard water.',
    pump: 'Lint, a sock and a coin in the inlet. Water stays in the tub.',
  },
  parts: {
    dials: {
      c: 'Controls · you can check',
      n: 'Console dials',
      b: 'Mechanical knobs on most Speed Queen top-loaders; the timer behind them runs the cycle.',
      w: 'No screen means no error codes: a mechanical Speed Queen is diagnosed by what it does.',
    },
    lid: {
      c: 'Lid',
      n: 'Lid',
      b: 'Closing it tells the washer it is safe to spin.',
      w: 'A bent hinge can stop the lid reaching the lock.',
    },
    lidlock: {
      c: 'Safety · technician',
      n: 'Lid switch and lock',
      b: 'Proves the lid is shut and locks it for spin.',
      w: 'The most common Speed Queen top-load repair: fills and agitates but won\'t spin. $145 to $245.',
    },
    basket: {
      c: 'Tub',
      n: 'Wash basket',
      b: 'The stainless basket; it spins for the water to fly out through the holes.',
      w: 'Stays put on spin when the belt slips or the lid switch is open.',
    },
    agitator: {
      c: 'Tub',
      n: 'Agitator',
      b: 'Rocks back and forth to move the clothes on wash.',
      w: 'Doesn\'t move but the motor runs: the belt or the transmission.',
    },
    hoses: {
      c: 'Water · technician',
      n: 'Fill and drain hoses',
      b: 'Bring water from the valve to the tub and take it from the pump to the back.',
      w: 'A cracked hose or loose clamp drips under the machine.',
    },
    frame: {
      c: 'Frame',
      n: 'Steel frame',
      b: 'A heavy steel base carries the tub and the drive.',
      w: 'Rust here in a garage laundry room is slow, but check it.',
    },
    trans: {
      c: 'Drive · technician',
      n: 'Transmission',
      b: 'The gearbox under the tub: agitates on wash, locks and spins on spin.',
      w: 'Oil under the washer is the shaft seal. On 2015 to 2020 TR models we see it at year 8 to 10: $385 to $580.',
    },
    belt: {
      c: 'Drive · technician',
      n: 'Drive belt',
      b: 'Runs from the motor pulley to the transmission.',
      w: 'A slipping belt smells of hot rubber and spins weak. $80 to $140.',
    },
    motor: {
      c: 'Drive · technician',
      n: 'Motor',
      b: 'Drives the belt; reverses for wash and spin.',
      w: 'Hums but won\'t turn: stuck load, start switch or the motor itself.',
    },
    pump: {
      c: 'Drain · technician',
      n: 'Drain pump',
      b: 'Pumps the water out before the spin.',
      w: 'Debris in it: water stays in the tub. $245 to $385.',
    },
    base: {
      c: 'Frame',
      n: 'Base plate',
      b: 'Holds the gearbox, the motor and the pump.',
      w: 'Oil on it means the transmission seal.',
    },
    tub: {
      c: 'Tub',
      n: 'Outer tub',
      b: 'Holds the water; the basket shaft comes out of its bottom.',
      w: 'Water dripping from the center points at the tub seal.',
    },
    seal: {
      c: 'Drive · technician',
      n: 'Shaft seal',
      b: 'Keeps the oil in the transmission and the water out.',
      w: 'The first part of the transmission to wear. Oil stains below it are the sign.',
    },
    gearbox: {
      c: 'Drive · technician',
      n: 'Transmission case',
      b: 'Cast gearbox, filled with oil.',
      w: 'Grinding on agitate after years of loads: the gears inside.',
    },
    pulley: {
      c: 'Drive · technician',
      n: 'Transmission pulley',
      b: 'The belt turns the transmission through this pulley.',
      w: 'Black rubber dust around it means a slipping belt.',
    },
    drivebelt: {
      c: 'Drive · technician',
      n: 'Drive belt',
      b: 'A plain V-belt between the two pulleys.',
      w: 'Glazed or cracked: replace it. $80 to $140.',
    },
    drivemotor: {
      c: 'Drive · technician',
      n: 'Motor',
      b: 'A full-size motor on its own mount.',
      w: 'Overloaded on every cycle, it shuts off on its thermal protector.',
    },
    mount: {
      c: 'Drive · technician',
      n: 'Motor mount',
      b: 'Springs hold tension on the belt.',
      w: 'A weak spring lets the belt slip.',
    },
    drainpump: {
      c: 'Drain · technician',
      n: 'Drain pump',
      b: 'Takes water from the tub hose and sends it out.',
      w: 'Hums but water stays in: something is caught in it. $245 to $385.',
    },
    tubhose: {
      c: 'Drain · technician',
      n: 'Tub-to-pump hose',
      b: 'From the bottom of the tub to the pump.',
      w: 'Small items stop here before the pump.',
    },
    timer: {
      c: 'Controls · technician',
      n: 'Cycle timer',
      b: 'A motor-driven cam stack that switches each stage in turn.',
      w: 'Stuck in one stage or skips a step: the timer contacts.',
    },
    selectors: {
      c: 'Controls · technician',
      n: 'Selector switches',
      b: 'Temperature and load-size switches behind the side dials.',
      w: 'Only hot or only cold whatever you pick: one of these.',
    },
    level: {
      c: 'Water · technician',
      n: 'Water-level switch',
      b: 'Reads the air pressure in the hose to know when the tub is full.',
      w: 'Overfills or never stops filling: the switch or its hose.',
    },
    airhose: {
      c: 'Water · technician',
      n: 'Air hose',
      b: 'Runs from the tub up to the level switch.',
      w: 'A kink or crack gives a false level.',
    },
    valve: {
      c: 'Water · you can check',
      n: 'Water inlet valve',
      b: 'Two solenoids, hot and cold; screens sit in the brass inlets.',
      w: 'Slow fill: taps fully open and screens clear first. The valve itself $185 to $285.',
    },
    harness: {
      c: 'Controls · technician',
      n: 'Wiring harness',
      b: 'Connects the console to the motor, valve and lid switch.',
      w: 'A loose plug can make the washer stop dead.',
    },
  },
  brew: [
    {
      t: `Set the ${t('dials', 'dials')}: the ${t('timer', 'timer')} starts and opens the ${t('valve', 'inlet valve')}.`,
      cool: ['dials', 'timer', 'valve', 'selectors'], flows: ['fIn'], view: 'back',
      s: 'No codes on a mechanical Speed Queen.',
    },
    {
      t: `Water fills the ${t('basket', 'tub')} until the ${t('level', 'level switch')} says full.`,
      sc: 'Screens full of scale: slow fill.',
      cool: ['basket', 'hoses', 'level', 'airhose'], flows: ['fFill'], view: 'front',
      s: 'Then the valve closes.',
    },
    {
      t: `The ${t('motor', 'motor')} turns the ${t('belt', 'belt')}; the ${t('trans', 'transmission')} rocks the ${t('agitator', 'agitator')}.`,
      sc: 'A glazed belt slips on a full load.',
      cool: ['motor', 'belt', 'trans', 'agitator'], view: 'front',
      s: 'Back and forth, not round.',
    },
    {
      t: `The ${t('drainpump', 'pump')} empties the tub; the ${t('drivebelt', 'belt')} spins the ${t('gearbox', 'transmission')}.`,
      sc: 'Oil under the gearbox: the seal.',
      cool: ['drainpump', 'tubhose', 'drivebelt', 'gearbox', 'pulley'], flows: ['fDrain', 'fBelt'], view: 'under',
      s: 'Spin only with the lid locked.',
    },
    {
      t: `The ${t('lidlock', 'lid lock')} holds the lid while the ${t('basket', 'basket')} spins the water out.`,
      cool: ['lidlock', 'basket'], flows: ['fOut'], view: 'front',
      s: 'Then rinse and spin again.',
    },
  ],
  steam: [
    {
      t: `Fills and agitates, no spin: the ${t('lidlock', 'lid switch')} first.`,
      glow: ['lidlock', 'lid'], view: 'front',
      s: '$145 to $245, the most common repair.',
    },
    {
      t: `Water still in the tub: the ${t('drainpump', 'drain pump')} and its hose.`,
      glow: ['drainpump', 'tubhose'], view: 'under',
      s: 'No drain, no spin.',
    },
    {
      t: `Motor runs, basket doesn't: the ${t('drivebelt', 'belt')} and the ${t('mount', 'mount')}.`,
      glow: ['drivebelt', 'mount', 'pulley'], view: 'under',
      s: 'Belt $80 to $140.',
    },
    {
      t: `Oil on the floor or grinding: the ${t('trans', 'transmission')}.`,
      glow: ['trans', 'seal'], view: 'front',
      s: 'Seal $385 to $580.',
    },
  ],
  done: {
    brew: 'Filled, agitated, drained and spun, all on a timer and a belt. Tap any part, or see the order we check one that won\'t spin.',
    brewsc: 'That is a Speed Queen after a decade of loads with hard water and a stretched belt. Turn the mode off to compare.',
    steam: 'Lid switch, pump, belt, transmission: cheapest first. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Speed Queen is doing. Red is what we check first, blue is next.',
    items: {
      spin: {
        t: 'Won\'t spin',
        s: ['lidlock', 'pump', 'belt'],
        u: 'Lid switch, then pump, then belt.',
        c: 'Close the lid firmly; check for water left in.',
      },
      drain: {
        t: 'Won\'t drain',
        s: ['drainpump', 'tubhose'],
        u: 'The drain pump or the hose to it.',
        c: 'Check the drain hose isn\'t kinked.',
      },
      oil: {
        t: 'Oil or leak underneath',
        s: ['seal', 'gearbox', 'hoses'],
        u: 'The transmission seal or a hose.',
        c: 'Dark oil is the transmission; water is a hose.',
      },
      fill: {
        t: 'Slow fill',
        s: ['valve'],
        u: 'Screens, then the inlet valve.',
        c: 'Open both taps fully; clean the screens.',
      },
      agitate: {
        t: 'Won\'t agitate',
        s: ['belt', 'trans', 'motor'],
        u: 'The belt or the transmission.',
        c: 'Listen: motor running with no movement.',
      },
      over: {
        t: 'Overfills',
        s: ['level', 'airhose', 'valve'],
        u: 'Level switch or its air hose.',
        c: 'Turn the washer off at the dial.',
      },
      temp: {
        t: 'Wrong water temp',
        s: ['selectors', 'valve'],
        u: 'Temperature switch or one valve side.',
        c: 'Check both taps are on.',
      },
      stops: {
        t: 'Stops mid-cycle',
        s: ['timer', 'harness'],
        u: 'Timer contacts or a loose plug.',
        c: 'Note which stage it stops in.',
      },
    },
  },
};
