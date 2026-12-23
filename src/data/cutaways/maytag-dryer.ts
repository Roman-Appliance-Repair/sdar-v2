// Maytag electric dryer (MED top-console, Whirlpool platform; the gas MGD swaps the element for a
// burner, covered in the text and in the gas dryer guide). Three generated pictures with no brand marks:
// the back with the access panel off (served x 150–880, y 60–980: heater housing and element, cycling
// and high-limit thermostats, blower with thermal fuse, exhaust outlet, terminal block and cord), the
// cabinet with the top up and drum out (served x 130–910, y 30–1000: drum rollers, motor, idler and
// belt, blower, heater duct, lint chute; stickers blurred) and the vent behind the machine (served
// x 180–980, y 180–980). Facts and prices from dryer-repair/maytag-not-heating and
// brands/maytag-dryer-repair; AF from Whirlpool producthelp (as in the Whirlpool dryer guide).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const maytagDryer: CutawayData = {
  slug: 'maytag-dryer',
  scope: 'mdr',
  imgPrefix: 'maytag-dryer',
  figLabel: 'FIG. 01 · Maytag electric dryer: the back, the cabinet with the drum out, and the vent',
  views: [
    {
      key: 'back', label: 'Back panel off',
      alt: 'The back of a white electric dryer with the access panel removed: the rear of the drum in the upper half, a rectangular heater housing with a glowing coiled element and two round thermostats on it at the lower right, the round blower housing with the exhaust outlet and a small white thermal fuse at the lower left, a terminal block with the power cord in the middle and wiring along the side.',
      baseImage: '/images/guides/maytag-dryer/cutaway-back',
      baseSize: [1095, 1380],
      viewBox: [150, 60, 730, 920],
      hidden: [
        { id: 'pHeat', d: 'M800,640 C700,630 600,630 470,640' },
        { id: 'pAir', d: 'M430,690 C400,720 350,760 310,810' },
      ],
      flows: [
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
        { id: 'fAir', cls: 'vent', href: 'pAir' },
      ],
      shapes: [
        '<polygon data-part="drum" points="210,140 830,140 830,540 210,540"/>',
        '<polygon data-part="element" points="445,555 815,555 815,680 445,680"/>',
        '<polygon data-part="cutoff" points="618,682 675,682 675,740 618,740"/>',
        '<polygon data-part="highlimit" points="698,682 758,682 758,740 698,740"/>',
        '<polygon data-part="blower" points="205,645 430,645 430,895 205,895"/>',
        '<polygon data-part="tfuse" points="280,700 345,700 345,735 280,735"/>',
        '<polygon data-part="outlet" points="255,755 360,755 360,865 255,865"/>',
        '<polygon data-part="terminal" points="476,772 564,772 564,852 476,852"/>',
        '<polygon data-part="cord" points="485,858 760,858 770,942 485,942"/>',
      ].join('\n'),
      anchor: {
        drum: [300, 300], element: [520, 620], cutoff: [646, 711], highlimit: [728, 711], blower: [230, 790], tfuse: [312, 717], outlet: [307, 810], terminal: [520, 812], cord: [620, 920],
      },
    },
    {
      key: 'inside', label: 'Cabinet · drum out',
      alt: 'A white top-console dryer with the top raised and the front panel and drum removed: two drum support rollers on the rear bulkhead, the heater duct opening behind, the drive motor on the cabinet floor with a spring-loaded idler pulley and the drive belt, the round blower housing beside it, and the lint filter chute at the front.',
      baseImage: '/images/guides/maytag-dryer/cutaway-inside',
      baseSize: [1170, 1455],
      viewBox: [130, 30, 780, 970],
      hidden: [
        { id: 'pDuct', d: 'M600,520 C600,450 600,400 600,350' },
        { id: 'pLint', d: 'M450,860 C500,830 560,800 600,760' },
      ],
      flows: [
        { id: 'fDuct', cls: 'hot', href: 'pDuct' },
        { id: 'fLint', cls: 'vent', href: 'pLint' },
      ],
      shapes: [
        '<polygon data-part="rollers" points="448,238 532,238 532,322 448,322"/>',
        '<polygon data-part="rollers" points="683,262 772,262 772,348 683,348"/>',
        '<polygon data-part="duct" points="505,528 692,528 692,602 505,602"/>',
        '<polygon data-part="idler" points="345,612 432,612 432,778 345,778"/>',
        '<polygon data-part="motor" points="432,605 505,605 505,805 432,805"/>',
        '<polygon data-part="blower2" points="505,602 702,602 702,842 505,842"/>',
        '<polygon data-part="lint" points="298,798 602,798 602,918 298,918"/>',
      ].join('\n'),
      anchor: {
        rollers: [490, 280], duct: [598, 565], idler: [388, 700], motor: [468, 705], blower2: [600, 722], lint: [400, 858],
      },
    },
    {
      key: 'vent', label: 'Vent · behind the dryer',
      alt: 'Behind a white dryer pulled out from the wall: a rigid aluminum elbow runs from the dryer outlet into a round wall vent box, and an old crushed silver foil duct lies on the floor beside it, packed with gray lint spilling out of its end.',
      baseImage: '/images/guides/maytag-dryer/cutaway-vent',
      baseSize: [1200, 1200],
      viewBox: [180, 180, 800, 800],
      hidden: [
        { id: 'pVent', d: 'M300,480 C380,470 420,420 470,360 C520,320 580,320 660,350' },
      ],
      flows: [
        { id: 'fVent', cls: 'vent', href: 'pVent' },
      ],
      shapes: [
        '<polygon data-part="collar" points="268,385 345,385 345,585 268,585"/>',
        '<polygon data-part="elbow" points="345,258 610,258 610,580 345,580"/>',
        '<polygon data-part="wallbox" points="600,228 715,228 715,472 600,472"/>',
        '<polygon data-part="foil" points="525,480 690,480 800,640 800,920 545,920 525,700"/>',
      ].join('\n'),
      anchor: {
        collar: [306, 485], elbow: [460, 420], wallbox: [658, 350], foil: [665, 760],
      },
    },
  ],
  controls: { start: 'Run a load', steam: 'No heat', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'Heat' },
    { cls: 'v', text: 'Moist air out' },
  ],
  idle: 'Tap any part on any of the three pictures, or run a load and follow the air from the element through the drum and out the vent.',
  lead: 'Two walk-throughs: how a Maytag heats and dries, and the order our techs check when it tumbles but stays cold.',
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
      w: 'The drum is one of the two parts the 10-year Maytag warranty covers. Rumbling at year 10 and up is often the bearing or rollers, $245 to $385.',
    },
    element: {
      c: 'Heat · technician',
      n: 'Heating element',
      b: 'A coiled wire in the heater housing that heats the incoming air.',
      w: 'On electric MED models it wears out around year 8 to 12. Replacement $285 to $425. Not covered by the 10-year warranty.',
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
      w: 'The most common Maytag no-heat repair, $145 to $245. It blew because the dryer ran hot: the vent gets checked first, or the new fuse blows too.',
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
      w: 'The other part the 10-year Maytag warranty covers. Hums but won\'t turn: check the belt first.',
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
      s: 'Element $285 to $425. Not under the 10-year warranty.',
    },
    {
      t: `Gas MGD model? The igniter or the gas valve coils instead of an element.`,
      glow: ['duct'], view: 'inside',
      s: 'Don\'t open the gas side yourself.',
    },
  ],
  done: {
    brew: 'Heated, tumbled and vented. Tap any part, or see the order we check a dryer that stays cold.',
    brewsc: 'That is a Maytag after years of loads and a vent nobody looked at. Turn the mode off to compare.',
    steam: 'Breaker, vent, fuse, element: and the vent first, or a new fuse blows again. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Maytag is doing. Red is what we check first, blue is next.',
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
