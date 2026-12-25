// Commercial full-size gas convection oven on a stand (belt-drive blower layout like a Blodgett Mark V).
// Two generated pictures: the oven with both doors open (served x 20–1000, y 165–1000) and the right-hand
// control compartment with the side panel off (1200 grid, served x 290–960, y 30–870). Prices from the table
// on /commercial/oven-repair/convection-oven-repair/; $120 diagnostic.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const convectionOven: CutawayData = {
  slug: 'convection-oven',
  scope: 'cvo',
  imgPrefix: 'convection-oven',
  figLabel: 'FIG. 01 · Commercial gas convection oven: doors open, and the control compartment with the side panel off',
  views: [
    {
      key: 'front', label: 'Doors open',
      alt: 'A full-size stainless commercial convection oven on a stand with both glass doors open: wire racks on side rails, a round fan baffle on the back wall, an interior light, the door gasket around the opening, a door switch plunger on top, and the control panel with temperature dial, cook timer, fan switch and power switch.',
      baseImage: '/images/guides/convection-oven/cutaway-front',
      baseSize: [1470, 1253],
      viewBox: [20, 165, 980, 835],
      hidden: [
        { id: 'pAir', d: 'M590,485 C470,470 360,430 330,360 C380,560 470,630 590,560' },
      ],
      flows: [
        { id: 'fAir', cls: 'hot', href: 'pAir' },
      ],
      shapes: [
        '<polygon data-part="ldoor" points="45,225 265,225 265,840 45,840"/>',
        '<polygon data-part="rdoor" points="752,215 892,215 892,895 752,895"/>',
        '<polygon data-part="racks" points="300,335 745,335 745,655 300,655"/>',
        '<polygon data-part="baffle" points="495,388 688,388 688,582 495,582"/>',
        '<polygon data-part="light" points="712,298 752,298 752,348 712,348"/>',
        '<polygon data-part="gasket" points="268,262 296,262 296,780 268,780"/>',
        '<polygon data-part="gasket" points="296,752 760,752 760,782 296,782"/>',
        '<polygon data-part="dial" points="893,336 958,336 958,402 893,402"/>',
        '<polygon data-part="timer" points="893,422 955,422 955,490 893,490"/>',
        '<polygon data-part="fanswitch" points="902,520 945,520 945,568 902,568"/>',
        '<polygon data-part="power" points="902,598 945,598 945,648 902,648"/>',
        '<polygon data-part="doorswitch" points="805,168 838,168 838,215 805,215"/>',
      ].join('\n'),
      anchor: {
        ldoor: [130, 520], rdoor: [810, 600], racks: [360, 600], baffle: [590, 485], light: [732, 323], gasket: [282, 520],
        dial: [925, 369], timer: [924, 456], fanswitch: [923, 544], power: [923, 623], doorswitch: [821, 191],
      },
    },
    {
      key: 'side', label: 'Side panel off',
      alt: 'The control compartment of a commercial gas convection oven with the side panel off: the blower wheel and motor with a drive belt and pulleys at the back, a coiled copper thermostat capillary, a wiring terminal block, the gas combination valve on its flex line, a spark ignition module with an orange high-voltage lead, and the burner tube with the spark igniter below.',
      baseImage: '/images/guides/convection-oven/cutaway-side',
      baseSize: [1005, 1260],
      viewBox: [290, 30, 670, 840],
      hidden: [
        { id: 'pGas', d: 'M850,540 C780,560 700,590 620,640 C560,660 500,670 450,670' },
        { id: 'pSpark', d: 'M650,620 C600,560 560,590 570,650 C575,680 540,690 510,680' },
      ],
      flows: [
        { id: 'fGas', cls: 'hot', href: 'pGas' },
        { id: 'fSpark', cls: 'cold', href: 'pSpark' },
      ],
      shapes: [
        '<polygon data-part="blower" points="465,170 775,170 775,455 465,455"/>',
        '<polygon data-part="belt" points="545,250 722,250 722,470 545,470"/>',
        '<polygon data-part="tstat" points="455,382 552,382 552,482 455,482"/>',
        '<polygon data-part="terminal" points="405,470 492,470 492,572 405,572"/>',
        '<polygon data-part="valve" points="688,492 800,492 800,605 688,605"/>',
        '<polygon data-part="module" points="605,572 700,572 700,690 605,690"/>',
        '<polygon data-part="burner" points="435,612 605,612 605,712 435,712"/>',
      ].join('\n'),
      anchor: {
        blower: [520, 230], belt: [640, 330], tstat: [503, 432], terminal: [448, 521], valve: [744, 548], module: [652, 631], burner: [500, 662],
      },
    },
  ],
  controls: { start: 'Run a bake', steam: 'Uneven or no heat', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'Gas and hot air' },
    { cls: 'c', text: 'Spark' },
  ],
  idle: 'Tap any part on either picture, or run a bake and follow the gas from the valve to the fan in the back wall.',
  lead: 'Two walk-throughs: how a commercial gas convection oven bakes, and the order our techs check one that bakes unevenly or won\'t light.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether your staff can check it or it needs a technician. Turn on the years-later mode to see the drive belt after years of service.',
  },
  scale: {
    part: 'belt',
    on: 'Years-later mode: tap the drive belt to see new next to years of service.',
    off: 'Back to a well-kept oven.',
  },
  negParts: ['belt'],
  negLbl: { a: 'New', b: 'Years later' },
  negCap: {
    belt: 'A glazed, cracked belt hanging slack. The fan turns slow and the oven bakes unevenly.',
  },
  parts: {
    ldoor: {
      c: 'Door · staff can check',
      n: 'Left door',
      b: 'Glass door; opens with the right one on a chain or linkage.',
      w: 'Sagging doors leak heat.',
    },
    rdoor: {
      c: 'Door · staff can check',
      n: 'Right door',
      b: 'Closes onto the door switch.',
      w: 'Must close fully or the oven won\'t fire.',
    },
    racks: {
      c: 'Cavity · staff can check',
      n: 'Racks',
      b: 'Five rack positions on side rails.',
      w: 'Overloaded pans block the airflow.',
    },
    baffle: {
      c: 'Airflow · technician',
      n: 'Fan baffle',
      b: 'Covers the convection fan wheel.',
      w: 'Behind it: the fan the motor drives.',
    },
    light: {
      c: 'Cavity · staff can check',
      n: 'Oven light',
      b: 'High-temperature bulb.',
      w: 'Routine bulb swap.',
    },
    gasket: {
      c: 'Door · technician',
      n: 'Door gasket',
      b: 'Seals the door against the cavity.',
      w: 'Compressed: heat loss on the door side. $320 to $480.',
    },
    dial: {
      c: 'Controls · technician',
      n: 'Thermostat dial',
      b: 'Sets the bake temperature.',
      w: 'Drifts hot or cold: $320 to $480 with calibration.',
    },
    timer: {
      c: 'Controls · staff can check',
      n: 'Cook timer',
      b: 'Counts the bake down.',
      w: 'Doesn\'t control heat on most ovens.',
    },
    fanswitch: {
      c: 'Controls · staff can check',
      n: 'Fan switch',
      b: 'High and low fan speed.',
      w: 'Low speed for delicate bakes.',
    },
    power: {
      c: 'Controls · staff can check',
      n: 'Power switch',
      b: 'Turns the oven on.',
      w: 'Check the oven is plugged in first.',
    },
    doorswitch: {
      c: 'Safety · technician',
      n: 'Door switch',
      b: 'Stops fan and burner when a door opens.',
      w: 'Worn: oven won\'t fire. $240 to $380.',
    },
    blower: {
      c: 'Airflow · technician',
      n: 'Blower motor and wheel',
      b: 'Moves the hot air around the cavity.',
      w: 'Worn bearings: uneven bake, noise. $580 to $850.',
    },
    belt: {
      c: 'Airflow · technician',
      n: 'Drive belt and pulleys',
      b: 'Turn the fan on belt-drive ovens.',
      w: 'Slips or stretches: $180 to $280.',
    },
    tstat: {
      c: 'Controls · technician',
      n: 'Thermostat bulb and capillary',
      b: 'Senses cavity temperature for the dial.',
      w: 'A kinked capillary reads wrong.',
    },
    terminal: {
      c: 'Electrical · technician',
      n: 'Terminal block',
      b: 'Where the control wiring meets.',
      w: 'Loose or burned terminals: dead controls.',
    },
    valve: {
      c: 'Gas · technician',
      n: 'Gas valve',
      b: 'Opens gas to the burner when called.',
      w: 'Coil or valve fault: no flame.',
    },
    module: {
      c: 'Ignition · technician',
      n: 'Ignition module',
      b: 'Sparks the igniter and proves the flame.',
      w: 'Sparks but no flame: valve or sensing.',
    },
    burner: {
      c: 'Gas · technician',
      n: 'Burner and igniter',
      b: 'Heats the air under the cavity.',
      w: 'Pitted igniter: $280 to $440.',
    },
  },
  brew: [
    {
      t: `With the ${t('power', 'power')} on and both doors closed on the ${t('doorswitch', 'door switch')}, the ${t('dial', 'thermostat')} calls for heat.`,
      glow: ['power', 'dial'], cool: ['doorswitch'], view: 'front',
      s: 'No closed doors, no flame.',
    },
    {
      t: `The ${t('module', 'ignition module')} sparks and opens the ${t('valve', 'gas valve')}; the ${t('burner', 'burner')} lights.`,
      glow: ['module', 'valve', 'burner'], flows: ['fGas', 'fSpark'], view: 'side',
      s: 'It proves the flame or shuts the gas off.',
    },
    {
      t: `The ${t('blower', 'blower')} turns through the ${t('belt', 'belt')} and pushes air out past the ${t('baffle', 'baffle')}.`,
      sc: 'A slipping belt: the fan turns slow.',
      glow: ['blower'], cool: ['belt'], view: 'side',
      s: 'That airflow is the convection.',
    },
    {
      t: `Hot air sweeps the ${t('racks', 'racks')} and back to the fan.`,
      sc: 'Slow air: back pans brown, front pans pale.',
      glow: ['racks', 'baffle'], flows: ['fAir'], view: 'front',
      s: 'Even air, even bake.',
    },
    {
      t: `The ${t('tstat', 'thermostat bulb')} reads the cavity and cycles the burner.`,
      glow: ['tstat'], view: 'side',
      s: 'The fan keeps running between burns.',
    },
  ],
  steam: [
    {
      t: `Doors and ${t('gasket', 'gasket')} first.`,
      glow: ['gasket', 'doorswitch'], view: 'front',
      s: 'A door that doesn\'t close stops everything.',
    },
    {
      t: `Uneven bake: the ${t('belt', 'belt')} and the ${t('blower', 'blower motor')}.`,
      glow: ['belt', 'blower'], view: 'side',
      s: 'Belt tension before we condemn the motor.',
    },
    {
      t: `No flame: the ${t('burner', 'igniter')}, ${t('module', 'module')} and ${t('valve', 'valve')}.`,
      glow: ['burner', 'module', 'valve'], view: 'side',
      s: 'Tested with a meter.',
    },
    {
      t: `Wrong temperature: the ${t('dial', 'thermostat')}, checked against a probe.`,
      glow: ['dial', 'tstat'], view: 'front',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Door switch, ignition, belt and blower, airflow, thermostat. Tap any part, or see how we check an oven that bakes unevenly.',
    brewsc: 'That is an oven after years of service. Turn the mode off to compare.',
    steam: 'Doors, belt and blower, ignition, thermostat. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your convection oven is doing. Red is what we check first, blue is next.',
    items: {
      uneven: {
        t: 'Bakes unevenly',
        s: ['belt', 'blower', 'gasket'],
        u: 'A slipping belt, worn fan motor or leaking gasket.',
        c: 'Check you are not overloading the racks.',
      },
      nofire: {
        t: 'Won\'t light',
        s: ['burner', 'module', 'valve'],
        u: 'A pitted igniter, the module, or the gas valve.',
        c: 'Check the gas supply valve is open.',
      },
      door: {
        t: 'Fires only with door pushed',
        s: ['doorswitch'],
        u: 'A worn door switch.',
        c: 'Note which door you have to push.',
      },
      temp: {
        t: 'Runs hot or cold',
        s: ['dial', 'tstat'],
        u: 'Thermostat drift or a damaged capillary.',
        c: 'Check with an oven thermometer.',
      },
      noise: {
        t: 'Loud noise from the back',
        s: ['blower', 'belt'],
        u: 'Worn blower bearings or a loose belt.',
        c: 'Note if it changes with fan speed.',
      },
      dead: {
        t: 'No power at all',
        s: ['power', 'terminal'],
        u: 'Power, the switch or a loose terminal.',
        c: 'Check the plug and the breaker.',
      },
    },
  },
};
