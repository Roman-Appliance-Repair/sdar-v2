// Lynx-class premium built-in gas grill (ProSear infrared sear zone, cast brass burners, rear infrared
// rotisserie burner, hot-surface ignition, lit knobs). Two generated pictures: the grill with the hood
// open (served x 0–1024, y 0–1024) and the gas train under the grill with the access doors open (1200
// grid, served x 100–1120, y 230–800). Prices from our Lynx page (outdoor $89 diagnostic).
// Logos left as generated (photo-pipeline §6).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const lynxGrill: CutawayData = {
  slug: 'lynx-grill',
  scope: 'lxg',
  imgPrefix: 'lynx-grill',
  figLabel: 'FIG. 01 · Premium built-in gas grill: the hood open, and the gas train under the grill with the doors open',
  views: [
    {
      key: 'grill', label: 'Hood open',
      alt: 'A premium stainless built-in gas grill in a stone outdoor kitchen island with the hood open: a glowing infrared sear zone under the left grates, U-shaped cast brass burners in the middle, grates on the right, a rotisserie spit with forks and a glowing infrared rotisserie burner on the back wall, hood lights, a rotisserie motor on the side, blue-lit control knobs and a pull-out drip tray.',
      baseImage: '/images/guides/lynx-grill/cutaway-grill',
      baseSize: [1536, 1536],
      viewBox: [0, 0, 1024, 1024],
      hidden: [
        { id: 'pGas', d: 'M300,770 C450,700 600,640 760,620' },
        { id: 'pHeat', d: 'M330,470 C380,380 450,320 520,280' },
      ],
      flows: [
        { id: 'fGas', cls: 'cold', href: 'pGas' },
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
      ],
      shapes: [
        '<polygon data-part="rotburner" points="300,214 594,214 594,312 300,312"/>',
        '<polygon data-part="lights" points="96,200 196,200 196,240 96,240"/>',
        '<polygon data-part="lights" points="686,132 762,132 762,164 686,164"/>',
        '<polygon data-part="spit" points="60,376 836,244 842,262 66,396"/>',
        '<polygon data-part="rotmotor" points="836,208 920,208 920,332 836,332"/>',
        '<polygon data-part="sear" points="150,410 300,384 420,600 200,646"/>',
        '<polygon data-part="burner" points="318,380 690,370 690,570 318,580"/>',
        '<polygon data-part="grates" points="540,292 860,288 942,446 690,500"/>',
        '<polygon data-part="knobs" points="270,730 950,540 960,620 280,830"/>',
        '<polygon data-part="driptray" points="280,840 980,690 985,760 300,920"/>',
      ].join('\n'),
      anchor: {
        rotburner: [447, 263], lights: [146, 220], spit: [450, 320], rotmotor: [878, 270], sear: [280, 510],
        burner: [504, 475], grates: [740, 400], knobs: [615, 680], driptray: [630, 800],
      },
    },
    {
      key: 'gas', label: 'Under the grill · doors open',
      alt: 'The gas train under a built-in gas grill with the access doors open: a flexible gas hose to a pressure regulator and a red shutoff valve, a brass manifold with the valve bodies hanging below it, the venturi tubes rising to the burners, and a black transformer box with wiring for the lights and ignition.',
      baseImage: '/images/guides/lynx-grill/cutaway-gas',
      baseSize: [1530, 855],
      viewBox: [100, 230, 1020, 570],
      hidden: [
        { id: 'pLine', d: 'M260,560 C300,440 400,440 480,440 C620,440 760,440 900,440' },
      ],
      flows: [
        { id: 'fLine', cls: 'cold', href: 'pLine' },
      ],
      shapes: [
        '<polygon data-part="hose" points="240,428 460,428 460,600 240,600"/>',
        '<polygon data-part="regulator" points="398,520 486,520 486,602 398,602"/>',
        '<polygon data-part="shutoff" points="484,566 534,566 534,632 484,632"/>',
        '<polygon data-part="manifold" points="462,424 942,424 942,462 462,462"/>',
        '<polygon data-part="valves" points="586,470 872,470 872,530 586,530"/>',
        '<polygon data-part="venturi" points="596,306 870,306 870,424 596,424"/>',
        '<polygon data-part="transformer" points="764,620 884,620 884,756 764,756"/>',
      ].join('\n'),
      anchor: {
        hose: [330, 520], regulator: [442, 561], shutoff: [509, 599], manifold: [700, 443], valves: [729, 500],
        venturi: [733, 365], transformer: [824, 688],
      },
    },
  ],
  controls: { start: 'Light it', steam: 'Won\'t light', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Gas' },
    { cls: 'h', text: 'Heat' },
  ],
  idle: 'Tap any part on either picture, or light it and follow the gas from the shutoff to the burners.',
  lead: 'Two walk-throughs: how a premium built-in grill lights and heats, and the order our techs check one that won\'t light or won\'t get hot.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see two parts after years of salt air and grease.',
  },
  scale: {
    part: 'burner',
    on: 'Years-later mode: tap the brass burner or the infrared sear zone to see good next to years outdoors.',
    off: 'Back to a well-kept grill.',
  },
  negParts: ['burner', 'sear'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    burner: 'A corroded burner with clogged ports. Gaps in the flame, uneven heat.',
    sear: 'A cracked infrared burner. Glows in patches, or not at all.',
  },
  parts: {
    rotburner: {
      c: 'Heat · technician',
      n: 'Rotisserie infrared burner',
      b: 'A rear ceramic burner that roasts the meat on the spit.',
      w: 'Won\'t light or glows in patches: igniter, cracked ceramic, or grease on the face.',
    },
    lights: {
      c: 'Lighting · you can check',
      n: 'Hood lights',
      b: 'Halogen or LED lights inside the hood, on a transformer.',
      w: 'All out at once: the transformer, the switch or the harness. Light switch harness $130 to $220.',
    },
    spit: {
      c: 'Rotisserie · you can check',
      n: 'Rotisserie spit',
      b: 'Carries the roast in front of the rear burner.',
      w: 'Balance the load; a lopsided roast strains the motor.',
    },
    rotmotor: {
      c: 'Rotisserie · technician',
      n: 'Rotisserie motor',
      b: 'Turns the spit.',
      w: 'Hums but won\'t turn, or stalls under load. Replacement $290 to $420.',
    },
    sear: {
      c: 'Heat · technician',
      n: 'ProSear infrared zone',
      b: 'A ceramic infrared burner for very high searing heat.',
      w: 'Cracked tiles or grease on the face: patchy glow. ProSear burner $480 to $620; Trident infrared burner $750 to $1,200.',
    },
    burner: {
      c: 'Heat · technician',
      n: 'Cast brass burners',
      b: 'Heavy brass burners that spread an even flame. Current Lynx Professional grills use ceramic main burners instead.',
      w: 'Clogged ports, spiders in the venturi or corrosion near the coast. Burner replacement $450 to $700 per zone.',
    },
    grates: {
      c: 'Cooking · you can check',
      n: 'Grates',
      b: 'Heavy stainless grates over the burners.',
      w: 'Brush them hot after every cook; buildup drips onto the burners and causes flare-ups.',
    },
    knobs: {
      c: 'Controls · technician',
      n: 'Knobs and ignition',
      b: 'Each knob turns a gas valve; pushing it fires the igniter. The blue light shows a burner is on.',
      w: 'Won\'t light: the hot surface igniter ($200 to $340) or the spark module ($300 to $500).',
    },
    driptray: {
      c: 'Cleaning · you can check',
      n: 'Drip tray',
      b: 'Catches grease from the cooking area.',
      w: 'Empty it often. A full tray under a hot grill is a fire risk. Replacement tray $520 to $780.',
    },
    hose: {
      c: 'Gas · technician',
      n: 'Gas supply line',
      b: 'Brings natural gas or propane to the grill.',
      w: 'Kinked, cracked or rubbing on a sharp edge: replace. Leak check with soapy water, never a flame.',
    },
    regulator: {
      c: 'Gas · technician',
      n: 'Pressure regulator',
      b: 'Drops the supply pressure to what the burners need.',
      w: 'Low, lazy flames on every burner point here. Inline regulator $180 to $360.',
    },
    shutoff: {
      c: 'Gas · you can check',
      n: 'Shutoff valve',
      b: 'Turns the gas to the grill on and off.',
      w: 'Smell gas: turn this off, don\'t light anything, and call. Know where it is before you need it.',
    },
    manifold: {
      c: 'Gas · technician',
      n: 'Manifold',
      b: 'The brass pipe that feeds every valve.',
      w: 'A leak or a damaged fitting is a replacement. Manifold $400 to $650.',
    },
    valves: {
      c: 'Gas · technician',
      n: 'Burner valves',
      b: 'One per burner, behind each knob.',
      w: 'Stiff, sticky or won\'t turn down: cleaning or repair $200 to $380.',
    },
    venturi: {
      c: 'Gas · technician',
      n: 'Orifices and venturi tubes',
      b: 'Mix gas with air on the way to each burner.',
      w: 'Spider webs here give yellow, lazy flames. Gas conversion is a technician job, never a drill bit.',
    },
    transformer: {
      c: 'Electrical · technician',
      n: 'Transformer',
      b: 'Powers the lights, the lit knobs and the ignition.',
      w: 'Nothing lights up and nothing sparks: the GFCI outlet first, then the transformer.',
    },
  },
  brew: [
    {
      t: `Gas comes in through the ${t('shutoff', 'shutoff')} and the ${t('regulator', 'regulator')} into the ${t('manifold', 'manifold')}.`,
      cool: ['hose', 'shutoff', 'regulator', 'manifold'], flows: ['fLine'], view: 'gas',
      s: 'Steady, low pressure.',
    },
    {
      t: `A ${t('knobs', 'knob')} opens its ${t('valves', 'valve')}; gas and air mix in the ${t('venturi', 'venturi')}.`,
      cool: ['valves', 'venturi'], view: 'gas',
      s: 'The igniter heats as you push.',
    },
    {
      t: `The ${t('burner', 'brass burners')} and the ${t('sear', 'infrared sear zone')} light under the ${t('grates', 'grates')}.`,
      sc: 'Clogged ports: gaps and cold spots.',
      glow: ['burner', 'sear', 'grates', 'knobs'], flows: ['fGas', 'fHeat'], view: 'grill',
      s: 'Even blue flame, even heat.',
      ssc: 'A cracked sear zone glows in patches.',
    },
    {
      t: `For roasts, the ${t('rotburner', 'rear burner')} and the ${t('rotmotor', 'motor')} turn the ${t('spit', 'spit')}.`,
      glow: ['rotburner', 'rotmotor', 'spit', 'lights'], view: 'grill',
      s: 'Grease runs down to the drip tray.',
    },
  ],
  steam: [
    {
      t: `First the ${t('shutoff', 'shutoff')} and, on propane, the tank. Then the GFCI for the ${t('transformer', 'transformer')}.`,
      glow: ['shutoff', 'transformer'], view: 'gas',
      s: 'No power means no ignition on most premium grills.',
    },
    {
      t: `Then the ${t('knobs', 'igniter')}: does it glow or spark at the burner?`,
      glow: ['knobs', 'burner'], view: 'grill',
      s: 'Glowing but no flame points to gas.',
    },
    {
      t: `Then the ${t('regulator', 'regulator')}, the ${t('venturi', 'venturi tubes')} and the ${t('valves', 'valves')}.`,
      glow: ['regulator', 'venturi', 'valves'], view: 'gas',
      s: 'Low flame everywhere: the regulator.',
    },
    {
      t: `Last the ${t('burner', 'burners')} and the ${t('sear', 'infrared zones')} themselves.`,
      glow: ['burner', 'sear', 'rotburner'], view: 'grill',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Lit and even. Tap any part, or see how we check one that won\'t light.',
    brewsc: 'That is a grill after years of salt air and grease. Turn the mode off to compare.',
    steam: 'Gas, power, ignition, then the burners. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your grill is doing. Red is what we check first, blue is next.',
    items: {
      nolight: {
        t: 'Won\'t light',
        s: ['knobs', 'transformer', 'shutoff'],
        u: 'No power to the ignition, a dead igniter, or no gas.',
        c: 'Check the GFCI outlet and the shutoff.',
      },
      cold: {
        t: 'Won\'t get hot',
        s: ['regulator', 'venturi', 'burner'],
        u: 'Low pressure, a blocked venturi or clogged ports.',
        c: 'Look at the flame: blue and even, or yellow and low?',
      },
      uneven: {
        t: 'Hot and cold spots',
        s: ['burner', 'grates'],
        u: 'Clogged or corroded burner ports.',
        c: 'Light one burner at a time and watch the flame.',
      },
      sear: {
        t: 'Sear zone won\'t glow',
        s: ['sear', 'knobs'],
        u: 'A cracked ceramic or the igniter.',
        c: 'Note whether it lights at all or only in patches.',
      },
      rot: {
        t: 'Rotisserie won\'t turn or light',
        s: ['rotmotor', 'rotburner', 'spit'],
        u: 'The motor, the rear burner igniter, or an unbalanced load.',
        c: 'Try the motor with the spit off.',
      },
      lights: {
        t: 'Lights and knobs dark',
        s: ['transformer', 'lights'],
        u: 'The GFCI, the transformer or the harness.',
        c: 'Reset the GFCI outlet.',
      },
    },
  },
};
