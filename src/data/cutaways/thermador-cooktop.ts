// Thermador 36-inch gas cooktop with Star Burners. Two generated pictures: the cooktop in the counter with one grate
// off and a burner lit (1024 grid, served x 0–1024, y 110–940) and the burner box with the top lifted off (1200 grid,
// served x 50–1150, y 100–740). Prices: the higher of brands/thermador-cooktop-repair and the gas cooktop guide
// (owner rule), brand page raised to match; $89 diagnostic.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const thermadorCooktop: CutawayData = {
  slug: 'thermador-cooktop',
  scope: 'tck',
  imgPrefix: 'thermador-cooktop',
  figLabel: 'FIG. 01 · Thermador gas cooktop: in the counter with one grate off, and the burner box with the top lifted off',
  views: [
    {
      key: 'top', label: 'In the counter',
      alt: 'A stainless gas cooktop in a black soapstone counter: two uncovered star-shaped burners on the left, the front one lit with blue flame along its points, a round center burner and two more star burners under black cast-iron grates, and five stainless knobs along the front right edge.',
      baseImage: '/images/guides/thermador-cooktop/cutaway-top',
      baseSize: [1536, 1245],
      viewBox: [0, 110, 1024, 830],
      hidden: [
        { id: 'pFlame', d: 'M385,720 C385,690 385,650 385,590' },
      ],
      flows: [
        { id: 'fFlame', cls: 'hot', href: 'pFlame' },
      ],
      shapes: [
        '<polygon data-part="top" points="0,475 240,370 565,612 690,690 385,918 330,918 0,535"/>',
        '<polygon data-part="grates" points="246,330 670,146 1024,275 1024,380 950,438 830,430 592,600 556,590"/>',
        '<polygon data-part="caps" points="118,430 290,430 290,558 118,558"/>',
        '<polygon data-part="caps" points="455,342 645,342 645,470 455,470"/>',
        '<polygon data-part="heads" points="292,576 480,576 480,735 292,735"/>',
        '<polygon data-part="knobs" points="622,590 845,428 900,428 900,490 700,640 622,640"/>',
      ].join('\n'),
      anchor: {
        top: [200, 640], grates: [700, 300], caps: [205, 490], heads: [385, 655], knobs: [775, 520],
      },
    },
    {
      key: 'under', label: 'Top off',
      alt: 'The open burner box of a gas cooktop on a workbench: a brass manifold along the front with five brass burner valves, aluminum gas tubes to five round burner bases, white ceramic spark electrodes, a white spark module in the middle with orange high-voltage wires, and a round gas pressure regulator at the right.',
      baseImage: '/images/guides/thermador-cooktop/cutaway-under',
      baseSize: [1650, 960],
      viewBox: [50, 100, 1100, 640],
      hidden: [
        { id: 'pGas', d: 'M955,320 C990,440 1050,560 990,586 C780,586 420,586 250,586' },
        { id: 'pSpark', d: 'M600,460 C540,440 480,440 420,440' },
      ],
      flows: [
        { id: 'fGas', cls: 'cold', href: 'pGas' },
        { id: 'fSpark', cls: 'hot', href: 'pSpark' },
      ],
      shapes: [
        '<polygon data-part="tubes" points="150,540 205,322 485,318 498,180 915,178 945,268 915,268 892,200 512,206 502,335 222,342 176,540 590,556 590,572 160,572"/>',
        '<polygon data-part="tubes" points="952,362 980,362 1036,565 1005,594 982,582 1012,556"/>',
        '<polygon data-part="manifold" points="200,572 998,572 998,602 200,602"/>',
        '<polygon data-part="valves" points="185,606 998,606 998,716 185,716"/>',
        '<polygon data-part="electrodes" points="400,226 470,226 470,280 400,280"/>',
        '<polygon data-part="electrodes" points="728,226 798,226 798,280 728,280"/>',
        '<polygon data-part="electrodes" points="372,428 446,428 446,484 372,484"/>',
        '<polygon data-part="electrodes" points="750,430 826,430 826,484 750,484"/>',
        '<polygon data-part="module" points="514,408 692,408 692,525 514,525"/>',
        '<polygon data-part="regulator" points="890,256 1006,256 1006,382 890,382"/>',
      ].join('\n'),
      anchor: {
        tubes: [640, 190], manifold: [500, 587], valves: [600, 655], electrodes: [410, 445], module: [603, 466], regulator: [950, 315],
      },
    },
  ],
  controls: { start: 'Light a burner', steam: 'Won\'t light', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Gas' },
    { cls: 'h', text: 'Spark and flame' },
  ],
  idle: 'Tap any part on either picture, or light a burner and follow the gas from the regulator to the flame.',
  lead: 'Two walk-throughs: what happens between turning a knob and a lit Star Burner, and the order our techs check a burner that clicks but won\'t light.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see two parts after years of cooking.',
  },
  scale: {
    part: 'heads',
    on: 'Years-later mode: tap a burner head or the electrodes to see good next to years of cooking.',
    off: 'Back to a well-kept cooktop.',
  },
  negParts: ['heads', 'electrodes'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    heads: 'Ports clogged with burnt food and a cap off-center. Uneven or no flame.',
    electrodes: 'A cracked, greasy electrode. Clicks, but no spark at the burner.',
  },
  parts: {
    grates: {
      c: 'Top · you can check',
      n: 'Grates',
      b: 'Cast iron that holds the pans over the flame.',
      w: 'Must sit flat; a rocking grate tips pans.',
    },
    top: {
      c: 'Top · you can check',
      n: 'Cooktop surface',
      b: 'The stainless top the burners seal against.',
      w: 'Wipe spills so they don\'t bake into the burners.',
    },
    heads: {
      c: 'Burner · you can check',
      n: 'Star Burner head and cap',
      b: 'Five points spread the flame across the pan, not just around its edge.',
      w: 'Clogged ports or an off-center cap: uneven flame. $200 to $440 if it needs replacing.',
    },
    caps: {
      c: 'Burner · you can check',
      n: 'Other burners',
      b: 'Each has its own valve, tube and electrode.',
      w: 'One burner bad, the rest fine: that burner\'s parts.',
    },
    knobs: {
      c: 'Controls · you can check',
      n: 'Knobs',
      b: 'Push and turn: opens the valve and closes the spark switch.',
      w: 'Spills under a knob make the switch click nonstop.',
    },
    tubes: {
      c: 'Gas · technician',
      n: 'Burner tubes',
      b: 'Carry gas from each valve to its burner.',
      w: 'Disturbed during cleaning, a fitting can leak.',
    },
    manifold: {
      c: 'Gas · technician',
      n: 'Gas manifold',
      b: 'Feeds all the valves.',
      w: 'Leak-tested after any work.',
    },
    valves: {
      c: 'Gas · technician',
      n: 'Burner valves',
      b: 'One per knob, meters the gas.',
      w: 'Stiff or won\'t hold low. $440 to $680.',
    },
    electrodes: {
      c: 'Ignition · technician',
      n: 'Spark electrodes',
      b: 'A white ceramic tip that sparks across to the burner.',
      w: 'Cracked or greasy: clicks but no light. $260 to $440 per zone.',
    },
    module: {
      c: 'Ignition · technician',
      n: 'Spark module',
      b: 'Makes the high-voltage pulses for every electrode.',
      w: 'Weak or dead: no click, or clicking nonstop. $380 to $580.',
    },
    regulator: {
      c: 'Gas · technician',
      n: 'Pressure regulator',
      b: 'Holds the gas pressure steady; set for natural gas or propane.',
      w: 'Wrong setting: tall yellow flames or weak ones.',
    },
  },
  brew: [
    {
      t: `Gas comes through the ${t('regulator', 'regulator')} into the ${t('manifold', 'manifold')}.`,
      cool: ['regulator', 'manifold'], flows: ['fGas'], view: 'under',
      s: 'Steady pressure first.',
    },
    {
      t: `Turning a ${t('knobs', 'knob')} opens its ${t('valves', 'valve')} and starts the ${t('module', 'spark module')}.`,
      glow: ['module'], cool: ['valves', 'knobs'], view: 'under',
      s: 'That is the clicking.',
    },
    {
      t: `The ${t('electrodes', 'electrode')} sparks; gas flows up the ${t('tubes', 'tube')}.`,
      sc: 'Cracked ceramic: the spark goes to ground.',
      glow: ['electrodes'], cool: ['tubes'], flows: ['fSpark'], view: 'under',
      s: 'Spark meets gas at the burner.',
    },
    {
      t: `The ${t('heads', 'burner head')} spreads blue flame along all five points under the ${t('grates', 'grates')}.`,
      sc: 'Clogged ports: a dead point, or yellow flame.',
      glow: ['heads'], cool: ['grates'], flows: ['fFlame'], view: 'top',
      s: 'Blue and even at every point.',
    },
  ],
  steam: [
    {
      t: `Clicks but won't light: the ${t('heads', 'burner head and cap')} first.`,
      glow: ['heads'], view: 'top',
      s: 'Dry, clean, cap seated.',
    },
    {
      t: `Then the ${t('electrodes', 'electrode')}.`,
      glow: ['electrodes'], view: 'under',
      s: 'Cracks and grease.',
    },
    {
      t: `No click anywhere: the breaker, then the ${t('module', 'spark module')}.`,
      glow: ['module'], view: 'under',
      s: 'The gas still works without power.',
    },
    {
      t: `Weak flame or won't turn down: the ${t('valves', 'valve')} and ${t('regulator', 'regulator')}.`,
      glow: ['valves', 'regulator'], view: 'under',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Regulator, valve, spark, flame. Tap any part, or see how we check a burner that won\'t light.',
    brewsc: 'That is a cooktop after years of cooking. Turn the mode off to compare.',
    steam: 'Burner head, electrode, module, then valve and regulator. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Thermador cooktop is doing. Red is what we check first, blue is next.',
    items: {
      nolight: {
        t: 'Clicks but won\'t light',
        s: ['heads', 'electrodes'],
        u: 'A wet or clogged burner, or a cracked electrode.',
        c: 'Let it dry, clean the ports, seat the cap.',
      },
      click: {
        t: 'Clicks nonstop',
        s: ['knobs', 'module'],
        u: 'Moisture in a knob switch, or the module.',
        c: 'After a spill, let it dry for a day.',
      },
      noclick: {
        t: 'No click at all',
        s: ['module'],
        u: 'No power or a dead spark module.',
        c: 'Check the outlet and breaker.',
      },
      uneven: {
        t: 'Uneven or yellow flame',
        s: ['heads', 'regulator'],
        u: 'Clogged ports, a cap off-center, or the regulator.',
        c: 'Clean the ports with a pin, never anything that can snap off inside.',
      },
      low: {
        t: 'Won\'t simmer or turn down',
        s: ['valves'],
        u: 'A worn valve.',
        c: 'Try another burner to compare.',
      },
      gas: {
        t: 'Smell gas',
        s: ['valves', 'tubes', 'manifold'],
        u: 'A leak at a valve or fitting.',
        c: 'Knobs off, no flame or switches, leave and call the gas company.',
      },
    },
  },
};
