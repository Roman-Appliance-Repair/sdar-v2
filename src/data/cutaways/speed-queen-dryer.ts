// Speed Queen dryer (rear-console, mechanical controls; electric and gas). Three generated pictures: the back
// with the lower access panel off (served x 170–860, y 20–990: terminal block and cord, blower with thermal
// fuse, exhaust outlet, heater box with element and two thermostats), the cabinet with the front and drum out
// (served x 50–980, y 90–1000: drum rollers, heat inlet, motor, idler and belt, blower, lint duct, gas valve)
// and the gas burner close-up (served x 30–990, y 40–880: valve with two coils, burner tube, igniter, flame
// sensor, supply pipe and shutoff). Facts and prices from dryer-repair/speed-queen-not-heating and
// brands/speed-queen at the higher of our pages (owner ruling 2026-12-23). Logos left as generated (owner
// ruling 2026-12-24).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const speedQueenDryer: CutawayData = {
  slug: 'speed-queen-dryer',
  scope: 'sqd',
  imgPrefix: 'speed-queen-dryer',
  figLabel: 'FIG. 01 · Speed Queen dryer: the back, the cabinet with the drum out, and the gas burner',
  views: [
    {
      key: 'back', label: 'Back panel off',
      alt: 'The back of a white rear-console dryer with the lower access panel removed: the rear of the drum in the upper half, a black terminal block with the power cord running down, the round exhaust outlet at the lower left, the blower housing with a small white thermal fuse on it, and at the lower right a heater box with a glowing coiled element and two round thermostats below it.',
      baseImage: '/images/guides/speed-queen-dryer/cutaway-back',
      baseSize: [1035, 1455],
      viewBox: [170, 20, 690, 970],
      hidden: [
        { id: 'pHeat', d: 'M720,745 C720,650 650,520 560,390' },
        { id: 'pAir', d: 'M520,800 C470,780 420,765 330,760' },
      ],
      flows: [
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
        { id: 'fAir', cls: 'vent', href: 'pAir' },
      ],
      shapes: [
        '<polygon data-part="console" points="245,25 780,25 780,120 245,120"/>',
        '<polygon data-part="drum" points="240,170 800,170 800,405 240,405"/>',
        '<polygon data-part="terminal" points="448,425 582,425 582,500 448,500"/>',
        '<polygon data-part="cord" points="440,505 500,505 470,960 400,960"/>',
        '<polygon data-part="outlet" points="235,670 420,670 420,850 235,850"/>',
        '<polygon data-part="blower" points="430,655 600,655 600,950 430,950"/>',
        '<polygon data-part="tfuse" points="495,690 550,690 550,735 495,735"/>',
        '<polygon data-part="element" points="628,675 808,675 808,812 628,812"/>',
        '<polygon data-part="cutoff" points="648,822 702,822 702,878 648,878"/>',
        '<polygon data-part="highlimit" points="728,822 782,822 782,878 728,878"/>',
      ].join('\n'),
      anchor: {
        console: [512, 70], drum: [400, 290], terminal: [515, 462], cord: [450, 880], outlet: [320, 760], blower: [515, 860], tfuse: [522, 712], element: [718, 745], cutoff: [675, 850], highlimit: [755, 850],
      },
    },
    {
      key: 'inside', label: 'Cabinet · drum out',
      alt: 'A white dryer cabinet with the front panel and drum removed: two black drum support rollers on the rear bulkhead with the round grilled heat inlet between them, the drive motor with a spring-loaded idler pulley and the belt, a large blower housing beside it, the white lint duct on the floor at the front and a brass gas valve at the lower right.',
      baseImage: '/images/guides/speed-queen-dryer/cutaway-inside',
      baseSize: [1395, 1365],
      viewBox: [50, 90, 930, 910],
      hidden: [
        { id: 'pDuct', d: 'M510,470 C510,420 510,350 510,280' },
        { id: 'pLint', d: 'M260,880 C400,850 560,760 660,690' },
      ],
      flows: [
        { id: 'fDuct', cls: 'hot', href: 'pDuct' },
        { id: 'fLint', cls: 'vent', href: 'pLint' },
      ],
      shapes: [
        '<polygon data-part="rollers" points="185,245 322,245 322,410 185,410"/>',
        '<polygon data-part="rollers" points="680,245 838,245 838,410 680,410"/>',
        '<polygon data-part="duct" points="385,155 638,155 638,402 385,402"/>',
        '<polygon data-part="idler" points="256,525 332,525 332,745 256,745"/>',
        '<polygon data-part="motor" points="335,520 466,520 466,722 335,722"/>',
        '<polygon data-part="blower2" points="525,425 802,425 802,728 525,728"/>',
        '<polygon data-part="lint" points="85,790 442,790 442,980 85,980"/>',
        '<polygon data-part="valve2" points="758,790 922,790 922,970 758,970"/>',
      ].join('\n'),
      anchor: {
        rollers: [254, 328], duct: [512, 280], idler: [294, 640], motor: [400, 620], blower2: [663, 576], lint: [260, 885], valve2: [840, 900],
      },
    },
    {
      key: 'gas', label: 'Gas burner · close-up',
      alt: 'Close-up of a gas dryer burner: a gas valve with two black solenoid coils stacked on top at the upper left, the black iron supply pipe running right to a red-handled shutoff valve, the steel burner tube below with a flat igniter glowing orange at its mouth, and a small flame sensor with two wires clipped beside the burner.',
      baseImage: '/images/guides/speed-queen-dryer/cutaway-gas',
      baseSize: [1440, 1260],
      viewBox: [30, 40, 960, 840],
      hidden: [
        { id: 'pGas', d: 'M930,620 C930,430 880,340 700,340 C560,340 470,335 400,335' },
        { id: 'pFlame', d: 'M520,745 C520,650 520,540 520,430' },
      ],
      flows: [
        { id: 'fGas', cls: 'vent', href: 'pGas' },
        { id: 'fFlame', cls: 'hot', href: 'pFlame' },
      ],
      shapes: [
        '<polygon data-part="coils" points="228,88 422,88 422,305 228,305"/>',
        '<polygon data-part="valve" points="88,252 432,252 432,462 88,462"/>',
        '<polygon data-part="gasline" points="432,305 830,305 830,382 432,382"/>',
        '<polygon data-part="shutoff" points="830,300 965,300 965,750 830,750"/>',
        '<polygon data-part="burner" points="400,400 640,400 640,860 400,860"/>',
        '<polygon data-part="sensor" points="232,568 425,568 425,688 232,688"/>',
        '<polygon data-part="igniter" points="440,688 600,688 600,800 440,800"/>',
      ].join('\n'),
      anchor: {
        coils: [325, 195], valve: [180, 360], gasline: [630, 342], shutoff: [910, 530], burner: [520, 500], sensor: [330, 625], igniter: [520, 744],
      },
    },
  ],
  controls: { start: 'Run a load', steam: 'No heat', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'Heat and flame' },
    { cls: 'v', text: 'Air and gas' },
  ],
  idle: 'Tap any part on any of the three pictures, or run a load and follow the heat from the element or the burner through the drum and out the back.',
  lead: 'Two walk-throughs: how a Speed Queen heats and dries, electric and gas, and the order our techs check when it tumbles but stays cold.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years of loads.',
  },
  scale: {
    part: 'lint',
    on: 'Years-later mode: tap the lint duct, the element, the idler or the igniter to see good next to years of use.',
    off: 'Back to a well-kept dryer.',
  },
  negParts: ['lint', 'element', 'idler', 'igniter'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    lint: 'A screen felted with lint and dryer-sheet film, and lint packed down the slot. Long dry times, then a blown fuse.',
    element: 'A coil that broke, sagged and burned through. The drum turns but the clothes come out cold.',
    idler: 'A frayed belt and a worn idler. Squealing first, then a drum that won\'t turn.',
    igniter: 'A cracked igniter. It may glow weakly or not at all, and the burner never lights.',
  },
  parts: {
    console: {
      c: 'Controls · you can check',
      n: 'Control console',
      b: 'Most Speed Queen dryers run on mechanical dials, not a circuit board.',
      w: 'That is why a no-heat call is almost always one hard part, not a control fault. Electronic models add a board, $345 to $525.',
    },
    drum: {
      c: 'Drum · technician',
      n: 'Drum',
      b: 'Tumbles the load; heated air enters at the back.',
      w: 'Rumbling after many years is usually the rollers or bearing, $245 to $385.',
    },
    element: {
      c: 'Heat · technician',
      n: 'Heating element',
      b: 'A coiled wire in the heater box that heats the incoming air on electric models.',
      w: 'Burns open with age or after running hot, usually around year 8 to 12. Replacement $285 to $425.',
    },
    cutoff: {
      c: 'Heat · technician',
      n: 'Cycling thermostat',
      b: 'Switches the heat on and off to hold the drying temperature.',
      w: 'A failed one leaves the dryer cold or running too hot. Tested, not guessed.',
    },
    highlimit: {
      c: 'Heat · technician',
      n: 'High-limit thermostat',
      b: 'Cuts the heat if the heater box runs too hot.',
      w: 'A clogged vent makes it trip again and again. Fix the vent before the part.',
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
      w: 'Thermal fuse plus a vent inspection, $145 to $245. It blew because the dryer ran hot: the whole vent run gets checked, or the new fuse blows within weeks.',
    },
    outlet: {
      c: 'Air · you can check',
      n: 'Exhaust outlet',
      b: 'Where the hot, moist air leaves the dryer for the vent.',
      w: 'Pull the dryer out and look for a crushed or kinked duct right here.',
    },
    terminal: {
      c: 'Power · technician',
      n: 'Terminal block',
      b: 'Where the 240-volt cord connects on an electric model.',
      w: 'Tumbles but no heat can be one leg of the double breaker tripped. Reset it before anything else.',
    },
    cord: {
      c: 'Power · you can check',
      n: 'Power cord',
      b: 'The cord to the wall outlet.',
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
      n: 'Heat inlet',
      b: 'Where the heated air enters the drum from the heater box or the burner.',
      w: 'Behind it sits the element on electric models.',
    },
    idler: {
      c: 'Drive · technician',
      n: 'Idler pulley and belt',
      b: 'The spring-loaded idler keeps the belt tight around the drum.',
      w: 'Squealing or a thump every turn: the belt, $185 to $285, usually around year 7 to 10. A snapped belt and the drum won\'t turn at all.',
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
      b: 'Moves the air out through the vent.',
      w: 'A sock or lint wrapped around it makes the dryer loud and slow. Usually a year 10 to 15 item.',
    },
    lint: {
      c: 'Air · you can check',
      n: 'Lint screen and duct',
      b: 'Catches lint before the blower.',
      w: 'Clean it every load. Dryer sheets leave a film: wash the screen with soap and water now and then.',
    },
    valve2: {
      c: 'Gas · technician',
      n: 'Gas valve',
      b: 'On a gas model, sits under the front where the element would be.',
      w: 'Shown up close in the third picture. Never adjust it yourself.',
    },
    coils: {
      c: 'Gas · technician',
      n: 'Gas valve coils',
      b: 'Two solenoid coils that open the valve once the igniter is hot.',
      w: 'The igniter glows, goes out, and no flame: the coils. $245 to $385, usually year 8 to 12.',
    },
    valve: {
      c: 'Gas · technician',
      n: 'Gas valve body',
      b: 'Meters the gas into the burner.',
      w: 'Never take it apart. If you smell gas, leave and call the gas company from outside.',
    },
    gasline: {
      c: 'Gas · technician',
      n: 'Gas supply pipe',
      b: 'Brings gas from the house line to the valve.',
      w: 'Any work on gas connections is ours or a plumber\'s, not a DIY job.',
    },
    shutoff: {
      c: 'Gas · you can check',
      n: 'Shutoff valve',
      b: 'The handle on the line behind the dryer.',
      w: 'Handle in line with the pipe is open. After a move, check it was turned back on.',
    },
    burner: {
      c: 'Gas · technician',
      n: 'Burner tube',
      b: 'Mixes gas and air and carries the flame toward the drum.',
      w: 'Lint around it is a fire risk. We clean it on every gas visit.',
    },
    sensor: {
      c: 'Gas · technician',
      n: 'Flame sensor',
      b: 'Tells the circuit the burner lit, so the igniter turns off.',
      w: 'Flame lights, then keeps going out: the sensor or the valve coils, tested with a meter. Sensor $185 to $285.',
    },
    igniter: {
      c: 'Gas · technician',
      n: 'Igniter',
      b: 'Glows hot enough to light the gas.',
      w: 'Doesn\'t glow at all: usually a cracked igniter, $245 to $385. Fragile; we don\'t touch it with bare fingers.',
    },
  },
  brew: [
    {
      t: `Power comes in at the ${t('terminal', 'terminal block')}; on an electric model the ${t('element', 'element')} heats the air.`,
      glow: ['element'], cool: ['terminal'], flows: ['fHeat'], view: 'back',
      s: 'Electric dryers need both legs of a 240-volt breaker.',
    },
    {
      t: `On a gas model the ${t('igniter', 'igniter')} glows, the ${t('coils', 'coils')} open the valve and the ${t('burner', 'burner')} lights.`,
      sc: 'A cracked igniter: no glow, no flame.',
      glow: ['igniter'], cool: ['coils', 'sensor'], flows: ['fGas', 'fFlame'], view: 'gas',
      s: 'The flame sensor confirms the flame.',
    },
    {
      t: `The ${t('cutoff', 'cycling thermostat')} holds the temperature; the ${t('highlimit', 'high-limit')} and ${t('tfuse', 'thermal fuse')} stop an overheat.`,
      sc: 'A clogged vent: they trip one after another.',
      cool: ['cutoff', 'highlimit', 'tfuse'], view: 'back',
      s: 'Each one exists to stop a fire.',
    },
    {
      t: `The ${t('motor', 'motor')} turns the drum through the ${t('idler', 'belt and idler')} and spins the ${t('blower2', 'blower')}.`,
      sc: 'A frayed belt: squealing, then nothing.',
      cool: ['motor', 'idler', 'blower2', 'rollers'], flows: ['fDuct'], view: 'inside',
      s: 'The drum rides on the rollers at the back.',
    },
    {
      t: `Air leaves through the ${t('lint', 'lint screen')}, the ${t('blower', 'blower')} and the ${t('outlet', 'outlet')} to the vent.`,
      sc: 'A felted screen: long dry times.',
      cool: ['lint', 'blower', 'outlet'], flows: ['fLint', 'fAir'], view: 'back',
      s: 'Clean the screen every load.',
    },
  ],
  steam: [
    {
      t: `Tumbles but cold: reset the double breaker first; the heat needs both legs at the ${t('terminal', 'terminal block')}.`,
      glow: ['terminal'], view: 'back',
      s: 'One leg tripped runs the motor but not the heat.',
    },
    {
      t: `Check the vent from the ${t('outlet', 'outlet')} to the outside hood, and clean the ${t('lint', 'lint screen')}.`,
      glow: ['outlet', 'lint'], view: 'back',
      s: 'A clogged vent is the leading cause, and a fire risk.',
    },
    {
      t: `Vent clear and still cold: the ${t('tfuse', 'thermal fuse')} or the ${t('highlimit', 'high-limit')} has tripped.`,
      glow: ['tfuse', 'highlimit'], view: 'back',
      s: '$145 to $245 with the vent inspection.',
    },
    {
      t: `Electric: the ${t('element', 'element')} itself, or the ${t('cutoff', 'cycling thermostat')}.`,
      glow: ['element', 'cutoff'], view: 'back',
      s: 'Element $285 to $425.',
    },
    {
      t: `Gas: no glow is the ${t('igniter', 'igniter')}; glow, then nothing is the ${t('coils', 'valve coils')}; flame that keeps dying is the coils or the ${t('sensor', 'flame sensor')}.`,
      glow: ['igniter', 'coils', 'sensor'], view: 'gas',
      s: 'Don\'t open the gas side yourself.',
    },
  ],
  done: {
    brew: 'Heated, tumbled and vented. Tap any part, or see the order we check a Speed Queen that stays cold.',
    brewsc: 'That is a Speed Queen after years of loads and a vent nobody looked at. Turn the mode off to compare.',
    steam: 'Breaker, vent, fuse, then the element or the burner parts. The vent first, or a new fuse blows again. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Speed Queen is doing. Red is what we check first, blue is next.',
    items: {
      noheat: {
        t: 'Electric: tumbles, no heat',
        s: ['outlet', 'tfuse', 'highlimit', 'element'],
        u: 'The vent, then the thermal fuse and high-limit, then the element.',
        c: 'Reset the double breaker and clear the vent.',
      },
      gasnoheat: {
        t: 'Gas: no heat',
        s: ['igniter', 'coils', 'sensor'],
        u: 'The igniter, the valve coils, then the flame sensor.',
        c: 'Check the shutoff handle is open.',
      },
      slow: {
        t: 'Takes too long',
        s: ['lint', 'outlet', 'blower', 'cutoff'],
        u: 'A clogged screen or vent.',
        c: 'Clean the screen and check the outside flap.',
      },
      squeal: {
        t: 'Squeals',
        s: ['idler', 'rollers'],
        u: 'The belt and idler, then the rollers.',
        c: 'Nothing to do yourself; book the repair.',
      },
      noturn: {
        t: 'Runs, drum won\'t turn',
        s: ['idler', 'motor'],
        u: 'A snapped belt.',
        c: 'A motor humming with a still drum is the belt.',
      },
      rumble: {
        t: 'Rumbles',
        s: ['rollers', 'drum'],
        u: 'Worn rollers or the drum bearing.',
        c: 'Usually after many years of loads.',
      },
      hot: {
        t: 'Very hot outside',
        s: ['outlet', 'highlimit', 'blower'],
        u: 'Heat can\'t get out: the vent.',
        c: 'Stop using it until the vent is clear.',
      },
      dead: {
        t: 'Won\'t start',
        s: ['terminal', 'cord', 'console'],
        u: 'The breaker, the cord, then the door switch or timer.',
        c: 'Check the breaker.',
      },
    },
  },
};
