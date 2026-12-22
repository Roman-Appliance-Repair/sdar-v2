// Built-in stainless gas grill (generic across Lynx, DCS, Twin Eagles, Fire Magic, Alfresco and
// similar 30–54 in. heads). Gas train and ignition as on our grill-repair pages (regulator bypass,
// spider webs in venturis, electrode and module failures, valve seizure, infrared burners) and the
// standard anatomy of a tube-burner grill: regulator → manifold → valve → orifice → venturi with air
// shutter → burner ports, spark ignition, flame tamers, grates, rear infrared rotisserie burner, grease
// tray. Prices from /outdoor/grill-repair/ and its sub-pages; $89 outdoor diagnostic (factual-accuracy §9).
// Two generated pictures, no brand marks: the whole grill head cut open (1024 grid, served
// x 40–960, y 40–990) and the gas train close-up (served x 100–1024, y 0–960).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const gasGrill: CutawayData = {
  slug: 'gas-grill',
  scope: 'gg',
  imgPrefix: 'gas-grill',
  figLabel: 'FIG. 01 · Built-in gas grill cutaway and the gas train close up',
  views: [
    {
      key: 'grill', label: 'Whole grill · cutaway',
      alt: 'Built-in stainless gas grill in a stone island, cut open: control knobs on gas valves along a manifold, a pressure regulator at the gas inlet, spark igniters and an ignition module, tube burners under flame tamers, cooking grates, a rear infrared rotisserie burner and the grease tray',
      baseImage: '/images/guides/gas-grill/cutaway-grill',
      baseSize: [1380, 1425],
      viewBox: [40, 40, 920, 950],
      hidden: [
        { id: 'pGas', d: 'M900,750 L820,718 C640,676 430,628 240,585' },
        { id: 'pHeat', d: 'M640,560 C620,500 580,450 520,420' },
        { id: 'pGrease', d: 'M560,600 C540,680 480,760 400,830' },
      ],
      flows: [
        { id: 'fGas', cls: 'cold', href: 'pGas' },
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
        { id: 'fGrease', cls: 'vent', href: 'pGrease' },
      ],
      shapes: [
        '<polygon data-part="thermometer" points="478,78 560,78 560,124 478,124"/>',
        '<polygon data-part="irburner" points="440,290 762,290 762,412 440,412"/>',
        '<polygon data-part="grates" points="105,462 235,368 592,400 470,522"/>',
        '<polygon data-part="tamers" points="430,522 572,452 712,468 650,590 530,566"/>',
        '<polygon data-part="burner" points="690,540 822,496 836,524 720,604"/>',
        '<polygon data-part="electrode" points="246,528 292,528 292,582 246,582"/>',
        '<polygon data-part="ignition" points="550,596 620,596 620,654 550,654"/>',
        '<polygon data-part="manifold" points="300,592 530,640 530,668 300,622"/>',
        '<polygon data-part="valves" points="120,588 620,676 620,770 120,672"/>',
        '<polygon data-part="regulator" points="776,672 920,672 920,772 776,772"/>',
        '<polygon data-part="driptray" points="80,724 750,792 740,946 90,862"/>',
      ].join('\n'),
      anchor: {
        thermometer: [518, 100], irburner: [600, 350], grates: [350, 440], tamers: [580, 520], burner: [760, 545],
        electrode: [268, 554], ignition: [585, 625], manifold: [415, 630], valves: [380, 700], regulator: [830, 720], driptray: [420, 840],
      },
    },
    {
      key: 'gas', label: 'Gas train · close up',
      alt: 'Close-up of a grill gas train with the control panel cut away: the manifold, a gas valve with its stem, a brass orifice feeding the bell of a venturi tube with an air shutter, a tube burner with small blue flames, a spark electrode beside the burner ports and the pressure regulator on the gas line',
      baseImage: '/images/guides/gas-grill/cutaway-gas',
      baseSize: [1386, 1440],
      viewBox: [100, 0, 924, 960],
      hidden: [
        { id: 'pTrain', d: 'M980,450 C900,470 830,540 760,600 L560,640 L440,520' },
        { id: 'pMix', d: 'M440,510 C530,450 650,380 890,250' },
      ],
      flows: [
        { id: 'fTrain', cls: 'cold', href: 'pTrain' },
        { id: 'fMix', cls: 'hot', href: 'pMix' },
      ],
      shapes: [
        '<polygon data-part="burner" points="540,330 900,196 926,252 572,420"/>',
        '<polygon data-part="electrode" points="716,356 806,356 806,412 716,412"/>',
        '<polygon data-part="venturi" points="370,388 566,388 566,560 370,560"/>',
        '<polygon data-part="orifice" points="356,488 446,488 446,546 356,546"/>',
        '<polygon data-part="valves" points="490,560 800,560 800,724 490,724"/>',
        '<polygon data-part="regulator" points="760,416 924,416 924,652 760,652"/>',
        '<polygon data-part="manifold" points="110,452 516,560 500,660 110,560"/>',
      ].join('\n'),
      anchor: {
        burner: [730, 310], electrode: [760, 384], venturi: [470, 440], orifice: [400, 516], valves: [640, 650], regulator: [842, 534], manifold: [300, 560],
      },
    },
  ],
  controls: { start: 'Light it', steam: 'Why the flame is low', scale: 'Years outside, no care', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Gas' },
    { cls: 'h', text: 'Flame and heat' },
    { cls: 'v', text: 'Grease' },
  ],
  idle: 'Tap any part on either picture, or light the grill and follow the gas from the regulator to the flame.',
  lead: 'Two walk-throughs: how a built-in gas grill lights and cooks, and the chain behind most "the flame is tiny and it won\'t get hot" calls.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the neglect mode to see four parts after years outside without care.',
  },
  scale: {
    part: 'burner',
    on: 'Neglect mode: tap the burner, the igniter, the flame tamers or the venturi to see good next to years outside with no care.',
    off: 'Back to a well-kept grill.',
  },
  negParts: ['burner', 'electrode', 'tamers', 'venturi'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    burner: 'A corroded burner. Grease and salt air eat the tube until a port rusts through and throws a big yellow flame while the rest go dark.',
    electrode: 'A cracked, greasy igniter. The spark jumps to the grease instead of the burner, so that zone clicks and never lights.',
    tamers: 'Grease-caked, rusted flame tamers. Drippings pool instead of vaporizing, and that is how a grease fire starts.',
    venturi: 'A spider web in the venturi. Gas and air can\'t mix, the flame goes lazy and yellow, or burns back behind the knobs.',
  },
  parts: {
    regulator: {
      c: 'Gas · technician',
      n: 'Pressure regulator',
      b: 'Drops the supply pressure to what the burners are built for. Natural gas and propane grills use different regulators and orifices.',
      w: 'Propane regulators have a safety that drops to a trickle if a valve was open when the tank was turned on. Reset: all knobs off, tank off, wait, tank on slowly, then light. Inline regulator replacement usually $120 to $240.',
    },
    manifold: {
      c: 'Gas',
      n: 'Gas manifold',
      b: 'The pipe behind the control panel that feeds every valve.',
      w: 'A leak here or at any fitting is a gas leak. Soapy water on the joints shows bubbles. Smell gas: shut it off at the supply and call.',
    },
    valves: {
      c: 'Gas · technician',
      n: 'Gas valves and knobs',
      b: 'One valve per burner, push-and-turn. Each one meters gas into its burner.',
      w: 'A stiff or seized valve, or one that won\'t turn down, is a replacement. Single-zone valve replacement usually $280 to $520.',
    },
    orifice: {
      c: 'Gas · technician',
      n: 'Orifice',
      b: 'A small brass jet on each valve outlet. Its hole is sized for natural gas or propane.',
      w: 'The wrong orifice for the fuel means a dangerous or useless flame. Conversion between gases is a technician job, never a drill bit.',
    },
    venturi: {
      c: 'Gas · you can check',
      n: 'Venturi and air shutter',
      b: 'The bell-shaped tube slid over the orifice. Gas rushing in pulls air through the shutter and mixes on the way to the burner.',
      w: 'Spiders love it. A web or nest here gives lazy yellow flames or a flame burning back at the knobs. Clean it with a venturi brush.',
    },
    burner: {
      c: 'Flame · you can check',
      n: 'Burner',
      b: 'The stainless tube under the grates, with a row of small ports along each side.',
      w: 'Clogged ports give gaps in the flame; a rusted-through tube gives one big flame. Brush the ports; burner replacement usually $220 to $420.',
    },
    electrode: {
      c: 'Ignition · you can check',
      n: 'Spark igniter',
      b: 'A ceramic electrode at each burner. The spark jumps a small gap to the burner and lights the gas.',
      w: 'Clicks but no light: grease, a cracked ceramic or a wrong gap. Electrode replacement usually $200 to $340 installed.',
    },
    ignition: {
      c: 'Ignition · technician',
      n: 'Ignition module',
      b: 'Makes the spark. Battery or 120-volt powered, depending on the grill.',
      w: 'No click at any burner: the battery first, then the module. Module replacement usually $240 to $340.',
    },
    tamers: {
      c: 'Heat · you can check',
      n: 'Flame tamers',
      b: 'Inverted-V plates over each burner. They spread the heat, protect the burner from drippings and vaporize juices into smoke.',
      w: 'Caked with grease, they cause flare-ups. Rusted through, they let grease drip onto the burner. Replace them before they fail.',
    },
    grates: {
      c: 'Heat',
      n: 'Cooking grates',
      b: 'Heavy stainless or cast grates that hold the food and make the sear marks.',
      w: 'Brush them hot after every cook. Buildup here drips straight onto the tamers.',
    },
    irburner: {
      c: 'Flame · technician',
      n: 'Infrared rotisserie burner',
      b: 'A ceramic tile burner high on the back wall that glows orange for rotisserie cooking. Has its own valve and igniter.',
      w: 'Won\'t glow, or glows in patches: cracked tile, clogged face or ignition. Infrared burner replacement usually $380 to $680.',
    },
    thermometer: {
      c: 'Heat',
      n: 'Lid thermometer',
      b: 'Reads the air temperature under the lid, near the top.',
      w: 'It often reads lower than the grate surface. A stuck needle is cosmetic, not a burner problem.',
    },
    driptray: {
      c: 'Grease · you can check',
      n: 'Grease tray',
      b: 'Pulls out under the firebox and catches drippings that run off the tamers and the firebox floor.',
      w: 'Empty it often. A full tray under a hot grill is a fire risk and draws pests into the burners.',
    },
  },
  brew: [
    {
      t: `Gas comes in from the supply line or tank through the ${t('regulator', 'regulator')}, which brings it down to burner pressure.`,
      sc: 'Turn the tank on with a knob open and the safety drops to a trickle: low flame on every burner.',
      cool: ['regulator'], flows: ['fGas'], view: 'grill',
      s: 'Natural gas and propane are not interchangeable.',
    },
    {
      t: `The ${t('manifold', 'manifold')} carries it to every ${t('valves', 'valve')}. Push and turn a knob to open one.`,
      cool: ['manifold', 'valves'], flows: ['fGas'], view: 'grill',
      s: 'One valve per burner.',
    },
    {
      t: `Gas leaves the valve through the ${t('orifice', 'orifice')} and shoots into the ${t('venturi', 'venturi')}, pulling air in through the shutter.`,
      sc: 'A spider web in there: not enough air, a lazy yellow flame.',
      cool: ['orifice', 'venturi'], flows: ['fTrain'], view: 'gas',
      s: 'Gas and air mix on the way.',
      ssc: 'The venturi has a web in it and the orifice is dusty.',
    },
    {
      t: `The mix reaches the ${t('burner', 'burner')} and comes out of every port. The ${t('electrode', 'igniter')} sparks next to the ports and it lights.`,
      sc: 'Greasy igniter: clicks, no light.',
      glow: ['burner', 'electrode'], flows: ['fMix'], view: 'gas',
      s: 'Blue flames with small yellow tips are right.',
    },
    {
      t: `The spark comes from the ${t('ignition', 'ignition module')} behind the panel.`,
      cool: ['ignition'], view: 'grill',
      s: 'Battery or 120 volts, depending on the grill.',
    },
    {
      t: `The ${t('tamers', 'flame tamers')} over each burner spread the heat across the ${t('grates', 'grates')}.`,
      sc: 'Caked tamers: grease pools, then flares up.',
      glow: ['tamers', 'grates', 'burner'], flows: ['fHeat'], view: 'grill',
      s: 'Drippings hit the tamers and turn into smoke and flavor.',
    },
    {
      t: `For a roast on the spit, the ${t('irburner', 'infrared burner')} on the back wall lights on its own valve and glows.`,
      glow: ['irburner'], view: 'grill',
      s: 'Main burners usually stay off for rotisserie.',
    },
    {
      t: `What runs off goes down to the ${t('driptray', 'grease tray')}. The ${t('thermometer', 'lid thermometer')} shows the air temperature under the lid.`,
      cool: ['driptray', 'thermometer'], flows: ['fGrease'], view: 'grill',
      s: 'Empty the tray before it is full.',
    },
  ],
  steam: [
    {
      t: `It usually starts at the tank: a knob was left open when the tank was turned on, and the ${t('regulator', 'regulator')} safety cut the flow to a trickle.`,
      cool: ['regulator', 'valves'], flows: ['fGas'], view: 'grill',
      s: 'The most common low-flame call on propane grills.',
    },
    {
      t: `Reset: all knobs off, tank off, wait a minute, tank on slowly, then light one burner. If the flame comes back, that was it.`,
      cool: ['regulator'], view: 'grill',
      s: 'On natural gas there is no tank to reset; a weak regulator gets tested with a gauge.',
    },
    {
      t: `If one burner is weak or yellow, look at its ${t('venturi', 'venturi')}: spiders and dust block the air.`,
      cool: ['venturi', 'orifice'], flows: ['fTrain'], view: 'gas',
      s: 'Yellow, lazy, sooty: air problem.',
    },
    {
      t: `Then the ${t('burner', 'burner')} ports: grease and rust close them one by one, and the flame gets patchy.`,
      glow: ['burner'], flows: ['fMix'], view: 'gas',
      s: 'Gaps in the flame line: clogged ports.',
    },
    {
      t: `Our fix: leak check, regulator test, clean venturis and burners, check every ${t('electrode', 'igniter')} and ${t('valves', 'valve')}, and replace what's worn.`,
      cool: ['electrode', 'valves', 'burner'], view: 'gas',
      s: 'A full service and clean usually runs $320 to $520.',
    },
  ],
  done: {
    brew: 'Lit and cooking. Tap any part, or see why the flame goes low.',
    brewsc: 'That is a grill left outside for years with no care. Turn the mode off to compare.',
    steam: 'The regulator safety, spiders and clogged ports cause most low-flame calls. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your grill is doing. Red is what we check first, blue is next.',
    items: {
      nolight: {
        t: 'Clicks but won\'t light',
        s: ['electrode', 'venturi', 'burner', 'valves'],
        u: 'A greasy or cracked igniter, a wrong spark gap, or no gas reaching that burner.',
        c: 'Watch for a spark in the dark. Spark but no flame: gas side. No spark: igniter or module.',
      },
      noclick: {
        t: 'No click at all',
        s: ['ignition', 'electrode'],
        u: 'A dead battery or no power to the module, then the module itself.',
        c: 'Replace the battery first. You can light a burner with a long match through the side hole until it is fixed.',
      },
      lowflame: {
        t: 'Tiny flame, won\'t get hot',
        s: ['regulator', 'valves', 'venturi'],
        u: 'The regulator safety on propane, a weak regulator, or blocked venturis.',
        c: 'Do the reset: knobs off, tank off, wait, tank on slowly, light one burner.',
      },
      yellow: {
        t: 'Big yellow, sooty flames',
        s: ['venturi', 'orifice', 'burner'],
        u: 'Not enough air: spider webs, a shutter out of adjustment, or the wrong orifice for the gas.',
        c: 'Clean the venturis. A grill converted between gases without new orifices needs a technician.',
      },
      uneven: {
        t: 'Hot and cold spots',
        s: ['burner', 'tamers', 'grates'],
        u: 'Clogged or rusted burner ports, or caked flame tamers.',
        c: 'Brush the ports and scrape the tamers. A rusted-through burner gets replaced.',
      },
      flare: {
        t: 'Flare-ups and grease fires',
        s: ['tamers', 'driptray', 'grates'],
        u: 'Grease built up on the tamers and in the firebox, or a full grease tray.',
        c: 'Close the lid and turn the gas off to starve a flare-up. Never use water on a grease fire.',
      },
      gassmell: {
        t: 'Smells like gas',
        s: ['regulator', 'manifold', 'valves'],
        u: 'A leaking fitting, hose, regulator or valve.',
        c: 'Turn it off at the supply and don\'t light anything. Soapy water on joints shows the leak; then call.',
      },
    },
  },
};
