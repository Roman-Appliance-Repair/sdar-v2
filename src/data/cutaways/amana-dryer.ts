// Amana electric dryer (NED rear-console models; the gas NGD swaps the element for a burner, covered in the
// text and in the gas dryer guide). Three generated pictures with no brand marks: the back with the lower
// access panel off (served x 180–850, y 30–990: heater housing and element, two thermostats, blower with
// thermal fuse, exhaust outlet, terminal block and cord), the cabinet with the top up and drum out (served
// x 60–960, y 150–930: drum rollers, heater duct, motor, idler and belt, blower, lint chute; motor label
// blurred) and the vent behind the machine (served x 90–910, y 100–980; a sticker blurred). Facts and prices
// from dryer-repair/amana-not-heating and brands/amana-laundry-repair at the higher of our pages
// (owner ruling 2026-12-23). AF code from Whirlpool producthelp (Amana is a Whirlpool brand).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const amanaDryer: CutawayData = {
  slug: 'amana-dryer',
  scope: 'adr',
  imgPrefix: 'amana-dryer',
  figLabel: 'FIG. 01 · Amana electric dryer: the back, the cabinet with the drum out, and the vent',
  views: [
    {
      key: 'back', label: 'Back panel off',
      alt: 'The back of a white rear-console electric dryer with the lower access panel removed: the rear of the drum in the upper half, a metal crossbar with a black terminal block and the power cord running down, the round blower housing with a small white thermal fuse and the round exhaust outlet at the lower left, and a heater housing with a glowing coiled element and two round thermostats at the lower right.',
      baseImage: '/images/guides/amana-dryer/cutaway-back',
      baseSize: [1005, 1440],
      viewBox: [180, 30, 670, 960],
      hidden: [
        { id: 'pHeat', d: 'M690,880 C690,760 690,690 660,640 C620,600 560,560 520,450' },
        { id: 'pAir', d: 'M340,640 C310,700 330,780 390,860 C395,890 395,920 395,945' },
      ],
      flows: [
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
        { id: 'fAir', cls: 'vent', href: 'pAir' },
      ],
      shapes: [
        '<polygon data-part="drum" points="230,230 800,230 800,505 230,505"/>',
        '<polygon data-part="terminal" points="450,523 556,523 556,600 450,600"/>',
        '<polygon data-part="cord" points="485,605 530,605 530,955 485,955"/>',
        '<polygon data-part="blower" points="228,618 452,618 452,860 228,860"/>',
        '<polygon data-part="tfuse" points="393,708 428,708 428,758 393,758"/>',
        '<polygon data-part="outlet" points="343,860 442,860 442,950 343,950"/>',
        '<polygon data-part="element" points="618,662 768,662 768,902 618,902"/>',
        '<polygon data-part="cutoff" points="556,696 614,696 614,748 556,748"/>',
        '<polygon data-part="highlimit" points="556,796 614,796 614,852 556,852"/>',
      ].join('\n'),
      anchor: {
        drum: [320, 330], terminal: [503, 561], cord: [507, 780], blower: [290, 720], tfuse: [410, 733], outlet: [392, 905], element: [700, 780], cutoff: [585, 722], highlimit: [585, 824],
      },
    },
    {
      key: 'inside', label: 'Cabinet · drum out',
      alt: 'A white rear-console dryer with the top raised and the front panel and drum removed: two black drum support rollers on the rear bulkhead, the round heater duct opening below them, the drive motor on the cabinet floor with a spring-loaded idler pulley and the drive belt, the round white blower housing beside it, and the white lint filter chute at the front left.',
      baseImage: '/images/guides/amana-dryer/cutaway-inside',
      baseSize: [1350, 1170],
      viewBox: [60, 150, 900, 780],
      hidden: [
        { id: 'pDuct', d: 'M515,600 C515,560 515,530 515,500' },
        { id: 'pLint', d: 'M240,760 C350,820 520,830 700,780' },
      ],
      flows: [
        { id: 'fDuct', cls: 'hot', href: 'pDuct' },
        { id: 'fLint', cls: 'vent', href: 'pLint' },
      ],
      shapes: [
        '<polygon data-part="rollers" points="300,280 395,280 395,365 300,365"/>',
        '<polygon data-part="rollers" points="630,280 725,280 725,365 630,365"/>',
        '<polygon data-part="duct" points="450,460 585,460 585,570 450,570"/>',
        '<polygon data-part="lint" points="165,515 305,515 305,780 165,780"/>',
        '<polygon data-part="idler" points="415,680 515,680 600,720 640,720 640,845 418,845"/>',
        '<polygon data-part="motor" points="560,628 670,628 670,740 560,740"/>',
        '<polygon data-part="blower2" points="672,560 810,560 810,830 672,830"/>',
      ].join('\n'),
      anchor: {
        rollers: [347, 322], duct: [517, 515], lint: [235, 650], idler: [460, 715], motor: [615, 684], blower2: [740, 690],
      },
    },
    {
      key: 'vent', label: 'Vent · behind the dryer',
      alt: 'Behind a white dryer pulled out from a laundry room wall: a rigid aluminum elbow runs from the round outlet on the back of the dryer into a square wall vent box, and an old crushed silver foil duct lies coiled on the floor, split open and spilling gray lint.',
      baseImage: '/images/guides/amana-dryer/cutaway-vent',
      baseSize: [1230, 1320],
      viewBox: [90, 100, 820, 880],
      hidden: [
        { id: 'pVent', d: 'M600,330 C500,330 420,320 360,290 C320,270 290,260 260,280' },
      ],
      flows: [
        { id: 'fVent', cls: 'vent', href: 'pVent' },
      ],
      shapes: [
        '<polygon data-part="wallbox" points="175,130 400,130 400,410 175,410"/>',
        '<polygon data-part="elbow" points="215,200 580,200 580,395 215,395"/>',
        '<polygon data-part="collar" points="580,260 628,260 628,395 580,395"/>',
        '<polygon data-part="foil" points="105,555 520,555 550,860 380,940 110,930"/>',
      ].join('\n'),
      anchor: {
        wallbox: [200, 180], elbow: [420, 300], collar: [604, 330], foil: [250, 800],
      },
    },
  ],
  controls: { start: 'Run a load', steam: 'No heat', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'Heat' },
    { cls: 'v', text: 'Moist air out' },
  ],
  idle: 'Tap any part on any of the three pictures, or run a load and follow the air from the element through the drum and out the vent.',
  lead: 'Two walk-throughs: how an Amana heats and dries, and the order our techs check when it tumbles but stays cold.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years of loads.',
  },
  scale: {
    part: 'lint',
    on: 'Years-later mode: tap the lint chute, the foil duct, the element or the idler to see good next to years of use.',
    off: 'Back to a well-kept dryer.',
  },
  negParts: ['lint', 'foil', 'element', 'idler'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    lint: 'A screen felted with lint and dryer-sheet film, and lint packed down the chute. Long dry times, then a blown fuse.',
    foil: 'A foil duct crushed against the wall and split. The dryer overheats and the vent becomes a fire risk.',
    element: 'A coil that broke and burned through. The drum turns but the clothes come out cold.',
    idler: 'A frayed belt and a worn idler. Squealing first, then a drum that won\'t turn.',
  },
  parts: {
    drum: {
      c: 'Drum · technician',
      n: 'Drum',
      b: 'Tumbles the load; heated air enters at the back.',
      w: 'Rumbling at year 10 and up is often the bearing or rollers, $245 to $385.',
    },
    element: {
      c: 'Heat · technician',
      n: 'Heating element',
      b: 'A coiled wire in the heater housing that heats the incoming air.',
      w: 'On electric NED models it burns open with age or after running hot. Replacement $285 to $425.',
    },
    cutoff: {
      c: 'Heat · technician',
      n: 'Thermal cut-off',
      b: 'A one-time safety on the heater housing that kills the element if it overheats.',
      w: 'Usually replaced together with the thermal fuse as a kit, and only after the vent is cleared.',
    },
    highlimit: {
      c: 'Heat · technician',
      n: 'High-limit thermostat',
      b: 'Cycles the element off if the housing runs too hot.',
      w: 'Part of the same overheat kit. A clogged vent makes it trip constantly.',
    },
    blower: {
      c: 'Air · technician',
      n: 'Blower housing',
      b: 'Pulls air through the drum and pushes it out the back.',
      w: 'Lint packed in here chokes the airflow just like a clogged vent.',
    },
    tfuse: {
      c: 'Heat · technician',
      n: 'Thermal fuse',
      b: 'A one-time fuse on the blower housing. When it opens, the heat stops.',
      w: 'The most common Amana no-heat repair, $145 to $245. It blew because the dryer ran hot: the vent gets checked first, or the new fuse blows too.',
    },
    outlet: {
      c: 'Air · you can check',
      n: 'Exhaust outlet',
      b: 'Where the hot, moist air leaves the dryer.',
      w: 'The duct clamps on here. Pull the dryer out and look for a crushed connection.',
    },
    terminal: {
      c: 'Power · technician',
      n: 'Terminal block',
      b: 'Where the 240-volt cord connects.',
      w: 'An electric dryer that tumbles with no heat can be one leg of the breaker tripped. Reset the double breaker before anything else.',
    },
    cord: {
      c: 'Power · you can check',
      n: 'Power cord',
      b: 'The 240-volt cord to the wall outlet.',
      w: 'Pushed hard against the wall, it gets pinched. Look, don\'t open the block.',
    },
    rollers: {
      c: 'Drum · technician',
      n: 'Drum rollers',
      b: 'Carry the back of the drum.',
      w: 'A rumble or thump that grows over years: rollers or bearing, $245 to $385.',
    },
    duct: {
      c: 'Heat',
      n: 'Heater duct',
      b: 'Carries the heated air from the element into the drum.',
      w: 'The element sits behind it; reached from the back.',
    },
    idler: {
      c: 'Drive · technician',
      n: 'Idler pulley and belt',
      b: 'The spring-loaded idler keeps the belt tight around the drum.',
      w: 'Squealing or a thump at every turn: the belt and idler kit, $185 to $285. A snapped belt and the drum won\'t turn at all.',
    },
    motor: {
      c: 'Drive · technician',
      n: 'Drive motor',
      b: 'Turns the drum through the belt and spins the blower.',
      w: 'Hums but won\'t turn: check the belt first.',
    },
    blower2: {
      c: 'Air · technician',
      n: 'Blower wheel',
      b: 'On the motor shaft; moves the air out through the vent.',
      w: 'A sock or lint wrapped around it makes the dryer loud and slow.',
    },
    lint: {
      c: 'Air · you can check',
      n: 'Lint screen and chute',
      b: 'Catches lint before the blower.',
      w: 'Clean it every load. Dryer sheets leave a film: wash the screen with soap and water now and then.',
    },
    collar: {
      c: 'Vent · you can check',
      n: 'Dryer outlet',
      b: 'Where the vent connects to the back of the dryer.',
      w: 'Keep a short, smooth path from here to the wall.',
    },
    elbow: {
      c: 'Vent · you can check',
      n: 'Rigid elbow',
      b: 'Smooth metal duct, the right way to vent a dryer.',
      w: 'Fewer bends and no foil means faster drying and less lint buildup.',
    },
    wallbox: {
      c: 'Vent · you can check',
      n: 'Wall vent',
      b: 'Takes the air out through the wall to the hood outside.',
      w: 'Check the flap outside opens when the dryer runs; a bird nest or lint plug stops it.',
    },
    foil: {
      c: 'Vent · you can check',
      n: 'Foil duct',
      b: 'Crushable foil, the kind that causes most of our no-heat calls.',
      w: 'Crushed, split and full of lint: the dryer overheats, blows the fuse and becomes a fire risk. Replace it with rigid duct.',
    },
  },
  brew: [
    {
      t: `Power comes in at the ${t('terminal', 'terminal block')}; the ${t('element', 'element')} heats the air.`,
      glow: ['element'], cool: ['terminal'], flows: ['fHeat'], view: 'back',
      s: 'Electric dryers need both legs of a 240-volt breaker.',
    },
    {
      t: `The ${t('cutoff', 'cut-off')} and ${t('highlimit', 'high-limit')} watch the heater; the ${t('tfuse', 'thermal fuse')} watches the blower.`,
      sc: 'A clogged vent: they trip one after another.',
      cool: ['cutoff', 'highlimit', 'tfuse'], view: 'back',
      s: 'Each one exists to stop an overheat.',
    },
    {
      t: `The ${t('motor', 'motor')} turns the drum through the ${t('idler', 'belt and idler')} and spins the ${t('blower2', 'blower')}.`,
      sc: 'A frayed belt: squealing, then nothing.',
      cool: ['motor', 'idler', 'blower2', 'rollers'], flows: ['fDuct'], view: 'inside',
      s: 'The drum rides on the rollers at the back.',
    },
    {
      t: `Air leaves the drum through the ${t('lint', 'lint screen')}, then the ${t('blower', 'blower')} and the ${t('outlet', 'outlet')}.`,
      sc: 'A felted screen: long dry times.',
      cool: ['lint', 'blower', 'outlet'], flows: ['fLint', 'fAir'], view: 'inside',
      s: 'Clean the screen every load.',
    },
    {
      t: `Out through the ${t('elbow', 'duct')} and the ${t('wallbox', 'wall vent')} to the outside.`,
      sc: 'A crushed foil duct: the heat stays in the dryer.',
      cool: ['collar', 'elbow', 'wallbox'], flows: ['fVent'], view: 'vent',
      s: 'AF on the display means restricted airflow.',
    },
  ],
  steam: [
    {
      t: `Tumbles but cold: reset the double breaker first; the heat needs both legs at the ${t('terminal', 'terminal block')}.`,
      glow: ['terminal'], view: 'back',
      s: 'One leg tripped runs the motor but not the heat.',
    },
    {
      t: `Check the vent: no ${t('foil', 'crushed foil')}, a clear ${t('wallbox', 'wall vent')} and a flap that opens outside.`,
      glow: ['foil', 'wallbox'], view: 'vent',
      s: 'A lint-clogged vent is also a leading cause of house fires.',
    },
    {
      t: `Vent clear and still cold: the ${t('tfuse', 'thermal fuse')} has almost always blown.`,
      glow: ['tfuse'], view: 'back',
      s: '$145 to $245, usually with the cut-off as a kit.',
    },
    {
      t: `Fuse fine: the ${t('element', 'element')} itself, or the ${t('cutoff', 'cut-off')}.`,
      glow: ['element', 'cutoff'], view: 'back',
      s: 'Element $285 to $425.',
    },
    {
      t: `Gas NGD model? The igniter or the gas valve coils instead of an element.`,
      glow: ['duct'], view: 'inside',
      s: 'Don\'t open the gas side yourself.',
    },
  ],
  done: {
    brew: 'Heated, tumbled and vented. Tap any part, or see the order we check a dryer that stays cold.',
    brewsc: 'That is an Amana after years of loads and a vent nobody looked at. Turn the mode off to compare.',
    steam: 'Breaker, vent, fuse, element: and the vent first, or a new fuse blows again. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Amana is doing. Red is what we check first, blue is next.',
    items: {
      noheat: {
        t: 'Tumbles, no heat',
        s: ['foil', 'tfuse', 'cutoff', 'element'],
        u: 'The vent, then the thermal fuse and cut-off, then the element.',
        c: 'Reset the double breaker and clear the vent.',
      },
      slow: {
        t: 'Takes too long',
        s: ['lint', 'foil', 'wallbox', 'highlimit'],
        u: 'A clogged screen or vent.',
        c: 'Clean the screen and check the outside flap.',
      },
      af: {
        t: 'AF on display',
        s: ['lint', 'foil', 'wallbox'],
        u: 'Restricted airflow.',
        c: 'Clean the screen and clear the vent.',
      },
      squeal: {
        t: 'Squeals',
        s: ['idler', 'rollers'],
        u: 'The belt and idler, then the rollers.',
        c: 'Nothing to do yourself; book the kit.',
      },
      noturn: {
        t: 'Runs, drum won\'t turn',
        s: ['idler', 'motor'],
        u: 'A snapped belt.',
        c: 'Listen: a motor humming with a still drum is the belt.',
      },
      rumble: {
        t: 'Rumbles',
        s: ['rollers', 'drum'],
        u: 'Worn rollers or the drum bearing.',
        c: 'Usually year 10 and up.',
      },
      hot: {
        t: 'Very hot outside',
        s: ['foil', 'elbow', 'highlimit'],
        u: 'Heat can\'t get out: the vent.',
        c: 'Stop using it until the vent is clear.',
      },
      dead: {
        t: 'Won\'t start',
        s: ['terminal', 'cord'],
        u: 'The breaker, the cord, then the door switch or control.',
        c: 'Check the breaker.',
      },
    },
  },
};
