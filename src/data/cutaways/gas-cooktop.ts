// Gas cooktop (sealed burners, spark ignition: Bosch, Thermador, Wolf, GE, Whirlpool class). Two generated
// pictures: a five-burner cooktop in the counter (served x 0–1024, y 130–980) and the underside of a
// four-burner top lifted out on a bench (1200 grid, served x 160–1080, y 160–770). Prices from
// cooktop-repair/burner-not-igniting (higher pro-style ranges where the page gives two); $89 diagnostic.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const gasCooktop: CutawayData = {
  slug: 'gas-cooktop',
  scope: 'gct',
  imgPrefix: 'gas-cooktop',
  figLabel: 'FIG. 01 · Gas cooktop: in the counter, and the underside lifted out on the bench',
  views: [
    {
      key: 'top', label: 'In the counter',
      alt: 'A stainless five-burner gas cooktop set into a stone countertop: continuous cast iron grates, black burner caps on round burner heads, the center burner lit with an even blue flame, and five metal control knobs along the front right edge.',
      baseImage: '/images/guides/gas-cooktop/cutaway-top',
      baseSize: [1536, 1275],
      viewBox: [0, 130, 1024, 850],
      hidden: [
        { id: 'pFlame', d: 'M495,520 C495,490 495,460 495,430' },
      ],
      flows: [
        { id: 'fFlame', cls: 'hot', href: 'pFlame' },
      ],
      shapes: [
        '<polygon data-part="grates" points="0,420 570,140 1024,285 1024,470 600,625 600,840 370,915 0,690"/>',
        '<polygon data-part="top" points="40,780 360,930 600,860 1000,700 1024,760 600,980 330,980 20,820"/>',
        '<polygon data-part="heads" points="375,395 595,395 595,525 375,525"/>',
        '<polygon data-part="caps" points="270,640 440,640 440,775 270,775"/>',
        '<polygon data-part="knobs" points="630,625 870,460 935,460 935,520 700,705 630,705"/>',
      ].join('\n'),
      anchor: {
        grates: [230, 470], top: [500, 900], heads: [485, 460], caps: [355, 708], knobs: [780, 580],
      },
    },
    {
      key: 'under', label: 'Underside',
      alt: 'The underside of a four-burner gas cooktop upside down on a workbench: the gas manifold pipe across the middle with a brass valve for each knob, braided tubes from the valves to each burner, white ceramic spark electrodes at the burners, a black spark module wired to each electrode, a round gas pressure regulator at the inlet, and the coiled power cord.',
      baseImage: '/images/guides/gas-cooktop/cutaway-under',
      baseSize: [1380, 915],
      viewBox: [160, 160, 920, 610],
      hidden: [
        { id: 'pGas', d: 'M800,630 C820,560 880,470 880,410 C700,405 500,405 300,405' },
        { id: 'pSpark', d: 'M610,560 C520,480 420,380 370,310' },
      ],
      flows: [
        { id: 'fGas', cls: 'cold', href: 'pGas' },
        { id: 'fSpark', cls: 'hot', href: 'pSpark' },
      ],
      shapes: [
        '<polygon data-part="tubes" points="400,240 860,240 860,560 400,560 400,450 560,450 560,300 400,300"/>',
        '<polygon data-part="manifold" points="245,388 995,388 995,425 245,425"/>',
        '<polygon data-part="valves" points="430,325 760,325 760,392 430,392"/>',
        '<polygon data-part="electrodes" points="345,275 380,275 380,335 345,335"/>',
        '<polygon data-part="module" points="555,525 675,525 675,610 555,610"/>',
        '<polygon data-part="regulator" points="750,585 845,585 845,675 750,675"/>',
        '<polygon data-part="cord" points="870,430 1060,430 1060,720 870,720"/>',
      ].join('\n'),
      anchor: {
        tubes: [610, 270], manifold: [700, 406], valves: [600, 358], electrodes: [362, 305], module: [615, 568], regulator: [797, 630], cord: [960, 620],
      },
    },
  ],
  controls: { start: 'Light a burner', steam: 'Won\'t light', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Gas' },
    { cls: 'h', text: 'Spark and flame' },
  ],
  idle: 'Tap any part on either picture, or light a burner and follow the gas from the regulator to the flame.',
  lead: 'Two walk-throughs: what happens between turning a knob and a blue flame, and the order our techs check a burner that clicks but won\'t light.',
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
      b: 'The stainless top that seals the burners.',
      w: 'Wipe spills so they don\'t bake into the burners.',
    },
    heads: {
      c: 'Burner · you can check',
      n: 'Burner head and cap',
      b: 'Spreads the gas into a ring of small flames.',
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
    cord: {
      c: 'Power · you can check',
      n: 'Power cord',
      b: 'Powers the spark module only; the gas works without it.',
      w: 'No power, no click: check the outlet and breaker.',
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
      t: `The ${t('heads', 'burner head')} spreads an even blue ring under the ${t('grates', 'grates')}.`,
      sc: 'Clogged ports: a broken, yellow ring.',
      glow: ['heads'], cool: ['grates'], flows: ['fFlame'], view: 'top',
      s: 'Blue and even, all the way round.',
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
      t: `No click anywhere: the ${t('module', 'spark module')} and ${t('cord', 'power')}.`,
      glow: ['module', 'cord'], view: 'under',
      s: 'After the breaker.',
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
    label: 'FIG. 02 · Pick what your cooktop is doing. Red is what we check first, blue is next.',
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
        s: ['module', 'cord'],
        u: 'No power or a dead spark module.',
        c: 'Check the outlet and breaker.',
      },
      uneven: {
        t: 'Uneven or yellow flame',
        s: ['heads', 'regulator'],
        u: 'Clogged ports, a cap off-center, or the regulator.',
        c: 'Clean the ports with a pin, not a toothpick.',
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
