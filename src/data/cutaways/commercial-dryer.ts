// Commercial coin-op gas tumble dryer (laundromat class: ADC, Speed Queen, Dexter, Continental Girbau,
// Huebsch). Two generated pictures: the dryer in a bank with the door open and the lint drawer out (served
// x 190–990, y 40–1000) and the back with the rear panel off (1200 grid, served x 220–1040, y 95–895).
// Prices from the ADC commercial dryer page (higher range where pages differ); $120 commercial diagnostic.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const commercialDryer: CutawayData = {
  slug: 'commercial-dryer',
  scope: 'cdr',
  imgPrefix: 'commercial-dryer',
  figLabel: 'FIG. 01 · Commercial gas dryer: in the bank with the door open, and the back with the panel off',
  views: [
    {
      key: 'front', label: 'Door open',
      alt: 'A stainless commercial coin-op gas dryer in a laundromat bank: the large round glass door open showing the perforated stainless drum, the door switch strip on the right of the opening, the lint drawer pulled out below with grey lint on the screen, and a coin slot, display and card reader on the panel above.',
      baseImage: '/images/guides/commercial-dryer/cutaway-front',
      baseSize: [1200, 1440],
      viewBox: [190, 40, 800, 960],
      hidden: [
        { id: 'pAir', d: 'M520,620 C520,690 515,730 510,790' },
      ],
      flows: [
        { id: 'fAir', cls: 'vent', href: 'pAir' },
      ],
      shapes: [
        '<polygon data-part="door" points="705,255 975,255 975,720 705,720"/>',
        '<polygon data-part="drum" points="345,310 690,310 690,660 345,660"/>',
        '<polygon data-part="lint" points="225,745 795,745 795,990 225,990"/>',
        '<polygon data-part="payment" points="545,108 778,108 778,215 545,215"/>',
        '<polygon data-part="doorswitch" points="706,350 730,350 730,595 706,595"/>',
      ].join('\n'),
      anchor: {
        door: [840, 490], drum: [517, 485], lint: [510, 860], payment: [661, 161], doorswitch: [718, 472],
      },
    },
    {
      key: 'back', label: 'Panel off',
      alt: 'The back of a commercial gas dryer with the rear panel off: the burner box at the upper left with the brass gas valve and its coils, a glowing igniter and a flame sensor rod, a round high-limit thermostat beside it, the exhaust duct collar at the upper right with a small air-flow switch below it, and the large blower housing at the bottom with the drive motor at its center and a belt up to an idler pulley.',
      baseImage: '/images/guides/commercial-dryer/cutaway-back',
      baseSize: [1230, 1200],
      viewBox: [220, 95, 820, 800],
      hidden: [
        { id: 'pGas', d: 'M290,240 C340,240 400,240 450,240 C460,260 460,280 460,300' },
        { id: 'pExhaust', d: 'M620,520 C700,450 780,360 850,260' },
      ],
      flows: [
        { id: 'fGas', cls: 'cold', href: 'pGas' },
        { id: 'fExhaust', cls: 'vent', href: 'pExhaust' },
      ],
      shapes: [
        '<polygon data-part="blower" points="370,440 870,440 870,820 370,820"/>',
        '<polygon data-part="belt" points="575,615 785,485 805,520 695,720 655,705 760,540 590,640"/>',
        '<polygon data-part="motor" points="550,612 690,612 690,760 550,760"/>',
        '<polygon data-part="idler" points="780,470 880,470 880,565 780,565"/>',
        '<polygon data-part="burner" points="300,165 555,165 555,398 300,398"/>',
        '<polygon data-part="valve" points="322,182 535,182 535,272 322,272"/>',
        '<polygon data-part="igniter" points="440,272 478,272 478,318 440,318"/>',
        '<polygon data-part="sensor" points="498,238 522,238 522,395 498,395"/>',
        '<polygon data-part="limit" points="568,245 660,245 660,325 568,325"/>',
        '<polygon data-part="exhaust" points="788,172 928,172 928,338 788,338"/>',
        '<polygon data-part="sail" points="800,352 900,352 900,425 800,425"/>',
      ].join('\n'),
      anchor: {
        blower: [450, 520], belt: [740, 560], motor: [620, 686], idler: [830, 517], burner: [380, 350], valve: [428, 227], igniter: [459, 295],
        sensor: [510, 340], limit: [614, 285], exhaust: [858, 255], sail: [850, 388],
      },
    },
  ],
  controls: { start: 'Run a load', steam: 'No heat or slow drying', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Gas' },
    { cls: 'v', text: 'Air and exhaust' },
  ],
  idle: 'Tap any part on either picture, or run a load and follow the air from the lint drawer to the burner and out the exhaust.',
  lead: 'Two walk-throughs: how a coin-op gas dryer heats, and the order our techs check one that runs cold or takes two cycles to dry.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether staff can check it or it needs a technician. Turn on the years-later mode to see two parts after years of loads.',
  },
  scale: {
    part: 'lint',
    on: 'Years-later mode: tap the lint drawer or the igniter to see good next to years of loads.',
    off: 'Back to a well-kept dryer.',
  },
  negParts: ['lint', 'igniter'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    lint: 'A lint screen caked solid and torn. Slow drying, and a fire risk.',
    igniter: 'A cracked, sooted igniter. The burner never lights.',
  },
  parts: {
    door: {
      c: 'Body · staff can check',
      n: 'Door',
      b: 'Heavy glass door on a strong hinge.',
      w: 'A sagging door won\'t close the switch.',
    },
    drum: {
      c: 'Drum · staff can check',
      n: 'Drum',
      b: 'Tumbles the load through the hot air.',
      w: 'Squeals or thumps: rollers or bearings.',
    },
    lint: {
      c: 'Air · staff can check',
      n: 'Lint drawer',
      b: 'Catches lint before the blower.',
      w: 'Clean it every shift. Caked lint: slow drying and fire risk.',
    },
    payment: {
      c: 'Controls · staff can check',
      n: 'Coin slot and card reader',
      b: 'Takes payment and starts the timer.',
      w: 'Jammed coins or a reader fault: no start.',
    },
    doorswitch: {
      c: 'Controls · technician',
      n: 'Door switch',
      b: 'Stops the dryer when the door opens.',
      w: 'Worn switch: won\'t start or stops mid-cycle.',
    },
    blower: {
      c: 'Air · technician',
      n: 'Blower',
      b: 'Pulls air through the drum and pushes it out the exhaust.',
      w: 'Lint-packed wheel: weak airflow. Motor $420 to $720.',
    },
    belt: {
      c: 'Drive · technician',
      n: 'Drive belt',
      b: 'Turns the drum.',
      w: 'Slips or breaks: heat but no tumble. $240 to $400.',
    },
    motor: {
      c: 'Drive · technician',
      n: 'Drive motor',
      b: 'Runs the blower and the drum.',
      w: 'Hums or trips: bearings or windings.',
    },
    idler: {
      c: 'Drive · technician',
      n: 'Idler pulley',
      b: 'Keeps the belt tight.',
      w: 'A squeal that grows: worn idler bearing.',
    },
    burner: {
      c: 'Heat · technician',
      n: 'Burner box',
      b: 'Where gas and air mix and burn.',
      w: 'Lint in the burner: rough, yellow flame.',
    },
    valve: {
      c: 'Gas · technician',
      n: 'Gas valve and coils',
      b: 'Opens in two stages once the igniter is hot.',
      w: 'Lights then goes out: the coils. Valve $320 to $540.',
    },
    igniter: {
      c: 'Ignition · technician',
      n: 'Igniter',
      b: 'Glows hot enough to light the gas.',
      w: 'Cracks with age: no heat. With flame sensor $280 to $460.',
    },
    sensor: {
      c: 'Ignition · technician',
      n: 'Flame sensor',
      b: 'Confirms the flame or the valve shuts.',
      w: 'Weak sensor: flame drops after a few seconds.',
    },
    limit: {
      c: 'Safety · technician',
      n: 'High-limit thermostat',
      b: 'Cuts the burner if the dryer overheats.',
      w: 'Trips from a blocked exhaust. Find why first.',
    },
    exhaust: {
      c: 'Air · technician',
      n: 'Exhaust collar',
      b: 'Where hot, wet air leaves the building.',
      w: 'A clogged duct is the number one cause of slow drying.',
    },
    sail: {
      c: 'Safety · technician',
      n: 'Air-flow switch',
      b: 'Proves air is moving before the burner lights.',
      w: 'Weak airflow: no heat. $220 to $380.',
    },
  },
  brew: [
    {
      t: `The ${t('payment', 'reader')} starts the ${t('motor', 'motor')}; the ${t('belt', 'belt')} turns the ${t('drum', 'drum')}.`,
      glow: ['motor'], cool: ['payment', 'belt', 'drum'], view: 'back',
      s: 'Door closed, switch made.',
    },
    {
      t: `The ${t('blower', 'blower')} pulls air through the ${t('lint', 'lint drawer')}; the ${t('sail', 'air-flow switch')} closes.`,
      sc: 'Caked lint: the switch never closes.',
      cool: ['blower', 'sail', 'lint'], flows: ['fAir', 'fExhaust'], view: 'back',
      s: 'No air, no flame.',
    },
    {
      t: `The ${t('igniter', 'igniter')} glows; the ${t('valve', 'gas valve')} opens.`,
      sc: 'A cracked igniter never gets hot.',
      glow: ['igniter'], cool: ['valve'], flows: ['fGas'], view: 'back',
      s: 'Then the flame catches.',
    },
    {
      t: `The ${t('sensor', 'flame sensor')} proves it; the ${t('limit', 'high-limit')} stands guard.`,
      glow: ['burner'], cool: ['sensor', 'limit'], view: 'back',
      s: 'Hot air down through the drum.',
    },
  ],
  steam: [
    {
      t: `Slow drying: the ${t('lint', 'lint drawer')} and ${t('exhaust', 'exhaust')} first.`,
      glow: ['lint', 'exhaust'], view: 'back',
      s: 'Most often it is the airflow.',
    },
    {
      t: `No heat: the ${t('sail', 'air-flow switch')} and ${t('igniter', 'igniter')}.`,
      glow: ['sail', 'igniter'], view: 'back',
      s: 'Does it glow?',
    },
    {
      t: `Lights then quits: the ${t('valve', 'valve coils')} and ${t('sensor', 'flame sensor')}.`,
      glow: ['valve', 'sensor'], view: 'back',
      s: 'Measured, not guessed.',
    },
    {
      t: `Heat but no tumble: the ${t('belt', 'belt')} and ${t('idler', 'idler')}.`,
      glow: ['belt', 'idler'], view: 'back',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Payment, drive, airflow, ignition, flame. Tap any part, or see how we check a dryer that runs cold.',
    brewsc: 'That is a dryer after years of loads. Turn the mode off to compare.',
    steam: 'Airflow first, then igniter, valve and sensor, then the drive. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your dryer is doing. Red is what we check first, blue is next.',
    items: {
      slow: {
        t: 'Takes two cycles to dry',
        s: ['lint', 'exhaust', 'blower'],
        u: 'Restricted airflow: lint screen, duct or blower.',
        c: 'Clean the lint drawer and check the outside vent flap.',
      },
      cold: {
        t: 'No heat',
        s: ['sail', 'igniter', 'valve'],
        u: 'Air-flow switch, igniter or gas valve.',
        c: 'Is the gas on, and the lint drawer closed tight?',
      },
      quits: {
        t: 'Heats, then goes cold',
        s: ['valve', 'sensor', 'limit'],
        u: 'Valve coils, flame sensor or an overheating trip.',
        c: 'Feel the exhaust: weak airflow trips the limit.',
      },
      tumble: {
        t: 'Runs but won\'t tumble',
        s: ['belt', 'idler'],
        u: 'A broken belt or a seized idler.',
        c: 'Listen for the motor running alone.',
      },
      start: {
        t: 'Won\'t start',
        s: ['doorswitch', 'payment'],
        u: 'The door switch or payment.',
        c: 'Close the door firmly; check for jammed coins.',
      },
      noise: {
        t: 'Squealing or thumping',
        s: ['idler', 'drum', 'motor'],
        u: 'Idler, rollers or motor bearings.',
        c: 'Take it out of service if it grinds.',
      },
    },
  },
};
