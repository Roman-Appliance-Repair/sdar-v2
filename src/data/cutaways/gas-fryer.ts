// Commercial gas tube-type floor fryer with a standing pilot and millivolt combination valve (the most
// common restaurant fryer layout). Two generated pictures: the drained fry pot from above (served
// x 0–1000, y 30–1000) and the lower cabinet with the door open (1200 grid, served x 110–1190, y 60–880).
// Prices from our commercial fryer pages (tube-fired and open-pot price tables; higher range where they
// differ). $120 commercial diagnostic.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const gasFryer: CutawayData = {
  slug: 'gas-fryer',
  scope: 'gfr',
  imgPrefix: 'gas-fryer',
  figLabel: 'FIG. 01 · Commercial gas tube-type fryer: the drained fry pot from above, and the cabinet with the door open',
  views: [
    {
      key: 'pot', label: 'Fry pot, drained',
      alt: 'A drained, clean stainless commercial gas floor fryer from above: the deep fry pot with three round heat tubes across the bottom, a temperature probe and a high-limit bulb on the back wall of the pot, the flue at the back, two fry baskets hanging on the left, and a thermostat dial on the front panel.',
      baseImage: '/images/guides/gas-fryer/cutaway-pot',
      baseSize: [1500, 1455],
      viewBox: [0, 30, 1000, 970],
      hidden: [
        { id: 'pHeat', d: 'M480,690 C520,600 580,500 640,420' },
        { id: 'pFlue', d: 'M672,330 C672,260 672,200 672,150' },
      ],
      flows: [
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
        { id: 'fFlue', cls: 'vent', href: 'pFlue' },
      ],
      shapes: [
        '<polygon data-part="tubes" points="372,440 545,420 745,470 640,700 488,660 372,620"/>',
        '<polygon data-part="probe" points="660,398 730,398 730,440 612,636 592,624 680,440"/>',
        '<polygon data-part="hilimit" points="596,388 642,388 642,470 596,470"/>',
        '<polygon data-part="pot" points="96,600 470,252 880,340 720,780 96,640"/>',
        '<polygon data-part="flue" points="600,140 746,140 746,356 600,356"/>',
        '<polygon data-part="baskets" points="0,50 390,50 390,356 0,356"/>',
        '<polygon data-part="dial" points="404,866 532,866 532,978 404,978"/>',
      ].join('\n'),
      anchor: {
        tubes: [560, 560], probe: [660, 520], hilimit: [619, 429], pot: [260, 560], flue: [673, 248], baskets: [195, 200],
        dial: [468, 922],
      },
    },
    {
      key: 'cabinet', label: 'Door open',
      alt: 'The lower cabinet of a commercial gas fryer with the door open: four burners firing blue flame into the heat tubes, a gas manifold with brass orifices, a standing pilot flame beside a thermopile, a black combination gas valve with a red knob, the coiled thermostat capillary, a gray high-limit wire, and a drain valve with a yellow handle under the pot.',
      baseImage: '/images/guides/gas-fryer/cutaway-cabinet',
      baseSize: [1620, 1230],
      viewBox: [110, 60, 1080, 820],
      hidden: [
        { id: 'pGas', d: 'M1000,540 C900,530 700,530 560,530 C500,530 470,540 440,560' },
        { id: 'pDrain', d: 'M640,690 C640,740 640,780 640,830' },
      ],
      flows: [
        { id: 'fGas', cls: 'cold', href: 'pGas' },
        { id: 'fDrain', cls: 'vent', href: 'pDrain' },
      ],
      shapes: [
        '<polygon data-part="burners" points="398,322 912,322 912,440 398,440"/>',
        '<polygon data-part="manifold" points="482,504 970,504 970,562 482,562"/>',
        '<polygon data-part="orifices" points="572,466 912,466 912,504 572,504"/>',
        '<polygon data-part="pilot" points="262,396 350,384 350,500 262,500"/>',
        '<polygon data-part="valve" points="354,494 482,494 482,624 354,624"/>',
        '<polygon data-part="capillary" points="194,470 310,470 310,642 194,642"/>',
        '<polygon data-part="drain" points="480,668 672,668 672,822 480,822"/>',
      ].join('\n'),
      anchor: {
        burners: [655, 381], manifold: [726, 533], orifices: [742, 485], pilot: [306, 442], valve: [418, 559], capillary: [252, 556],
        drain: [600, 745],
      },
    },
  ],
  controls: { start: 'Fire it', steam: 'Won\'t heat or light', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Gas' },
    { cls: 'h', text: 'Heat' },
    { cls: 'v', text: 'Flue and drain' },
  ],
  idle: 'Tap any part on either picture, or fire it and follow the gas from the valve to the burners and the heat through the tubes into the oil.',
  lead: 'Two walk-throughs: how a tube fryer heats 50 pounds of oil, and the order our techs check one that won\'t light or recovers slowly.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether staff can check it or it needs a technician. Turn on the years-later mode to see three parts after years on a busy line.',
  },
  scale: {
    part: 'tubes',
    on: 'Years-later mode: tap the heat tubes, the pilot or the drain valve to see good next to years of service.',
    off: 'Back to a well-kept fryer.',
  },
  negParts: ['tubes', 'pilot', 'drain'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    tubes: 'Heat tubes crusted with carbon. Slow recovery, darker oil.',
    pilot: 'A sooty, worn pilot generator. The fryer goes cold mid-shift.',
    drain: 'A weeping drain valve. Oil on the floor, and a slip hazard.',
  },
  parts: {
    tubes: {
      c: 'Heat · staff can check',
      n: 'Heat tubes',
      b: 'Burner flame runs through them; the oil around them heats.',
      w: 'Carbon on the tubes slows recovery. Boil-out keeps them clean. A cracked tube is a technician job: $680 to $1,200 per tube.',
    },
    probe: {
      c: 'Controls · technician',
      n: 'Temperature probe',
      b: 'Tells the controller or thermostat how hot the oil is.',
      w: 'Drift means oil too hot or too cold. Thermostat or controller $240 to $540.',
    },
    hilimit: {
      c: 'Safety · technician',
      n: 'High-limit',
      b: 'Shuts the gas off if the oil gets dangerously hot.',
      w: 'Trips if the oil is low or the thermostat sticks. Never bypass it. $180 to $340.',
    },
    pot: {
      c: 'Body · staff can check',
      n: 'Fry pot',
      b: 'Holds the oil.',
      w: 'Weld cracks weep oil into the cabinet. Keep the oil at the fill line.',
    },
    flue: {
      c: 'Exhaust · staff can check',
      n: 'Flue',
      b: 'Lets combustion gases out behind the pot.',
      w: 'Never set pans or towels on it. A blocked flue starves the burners.',
    },
    baskets: {
      c: 'Load · staff can check',
      n: 'Baskets',
      b: 'Overloaded baskets drop the oil temperature.',
      w: 'Slow recovery is sometimes just too much product.',
    },
    dial: {
      c: 'Controls · staff can check',
      n: 'Thermostat dial',
      b: 'Sets the oil temperature.',
      w: 'Check the oil with a separate thermometer before calling.',
    },
    burners: {
      c: 'Heat · technician',
      n: 'Burners',
      b: 'Fire into the front of each heat tube.',
      w: 'Lint and grease clog them: lazy yellow flame, slow heat.',
    },
    manifold: {
      c: 'Gas · technician',
      n: 'Gas manifold',
      b: 'Feeds gas to every burner.',
      w: 'Leak-tested after any work.',
    },
    orifices: {
      c: 'Gas · technician',
      n: 'Orifices',
      b: 'Meter gas into each burner.',
      w: 'Partly blocked: one tube cooler than the others.',
    },
    pilot: {
      c: 'Ignition · technician',
      n: 'Pilot and thermopile',
      b: 'A standing flame lights the burners and powers the valve.',
      w: 'Weak pilot or worn thermopile: the fryer goes cold. $180 to $290.',
    },
    valve: {
      c: 'Gas · technician',
      n: 'Combination gas valve',
      b: 'Pilot, on-off and the main gas the thermostat calls for.',
      w: 'Sticks open or closed with age. $420 to $720.',
    },
    capillary: {
      c: 'Controls · technician',
      n: 'Thermostat capillary',
      b: 'Connects the probe bulb to the valve.',
      w: 'Kinked or crushed: no temperature control.',
    },
    drain: {
      c: 'Drain · staff can check',
      n: 'Drain valve',
      b: 'Lets the oil out for filtering and boil-out.',
      w: 'Breading in the seat makes it weep. $240 to $540 to clean or replace.',
    },
  },
  brew: [
    {
      t: `The ${t('pilot', 'pilot')} burns and powers the ${t('valve', 'gas valve')}.`,
      glow: ['pilot'], cool: ['valve'], view: 'cabinet',
      s: 'No pilot, no fryer.',
    },
    {
      t: `The ${t('dial', 'thermostat')} calls for heat; gas runs through the ${t('manifold', 'manifold')} and ${t('orifices', 'orifices')} to the ${t('burners', 'burners')}.`,
      glow: ['burners'], cool: ['manifold', 'orifices'], flows: ['fGas'], view: 'cabinet',
      s: 'All tubes should light evenly.',
    },
    {
      t: `Flame runs through the ${t('tubes', 'heat tubes')} and out the ${t('flue', 'flue')}; the oil heats.`,
      sc: 'Carbon on the tubes: slow recovery.',
      glow: ['tubes'], flows: ['fHeat', 'fFlue'], view: 'pot',
      s: 'Recovery between loads matters most.',
    },
    {
      t: `The ${t('probe', 'probe')} holds the setpoint; the ${t('hilimit', 'high-limit')} stands guard.`,
      sc: 'A weeping drain: oil under the fryer.',
      cool: ['probe', 'hilimit'], view: 'pot',
      s: 'Steady oil, crisp food.',
    },
  ],
  steam: [
    {
      t: `First the ${t('pilot', 'pilot')}: lit, strong, and holding?`,
      glow: ['pilot', 'valve'], view: 'cabinet',
      s: 'Most no-heat calls start here.',
    },
    {
      t: `Then the ${t('hilimit', 'high-limit')}: tripped, and why?`,
      glow: ['hilimit', 'probe'], view: 'pot',
      s: 'Low oil or a stuck thermostat trips it.',
    },
    {
      t: `Then the ${t('burners', 'burners')} and ${t('orifices', 'orifices')}.`,
      glow: ['burners', 'orifices'], view: 'cabinet',
      s: 'Lazy, yellow or uneven flame.',
    },
    {
      t: `Last the ${t('valve', 'gas valve')} and the ${t('tubes', 'tubes')}.`,
      glow: ['valve', 'tubes'], view: 'cabinet',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Hot oil, fast recovery. Tap any part, or see how we check one that won\'t heat.',
    brewsc: 'That is a fryer after years on the line. Turn the mode off to compare.',
    steam: 'Pilot, high-limit, burners, then the valve and tubes. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your fryer is doing. Red is what we check first, blue is next.',
    items: {
      nolight: {
        t: 'Pilot won\'t light or stay lit',
        s: ['pilot', 'valve'],
        u: 'A clogged pilot, a worn thermopile, or the valve.',
        c: 'Check the gas shutoff and the quick-disconnect hose.',
      },
      noheat: {
        t: 'Pilot lit, no heat',
        s: ['hilimit', 'valve', 'probe'],
        u: 'A tripped high-limit, or the valve isn\'t opening.',
        c: 'Is the oil at the fill line?',
      },
      slow: {
        t: 'Slow recovery',
        s: ['burners', 'orifices', 'tubes'],
        u: 'Weak flame, blocked orifices or carbon on the tubes.',
        c: 'Try smaller loads and check the oil age.',
      },
      hot: {
        t: 'Oil too hot or smoking',
        s: ['probe', 'valve', 'hilimit'],
        u: 'A thermostat or probe that won\'t shut off.',
        c: 'Turn it off. Check with a separate thermometer.',
      },
      leak: {
        t: 'Oil leaking underneath',
        s: ['drain', 'pot'],
        u: 'A weeping drain valve, or a cracked pot weld.',
        c: 'Is the drain handle fully closed?',
      },
      gas: {
        t: 'Smell gas',
        s: ['manifold', 'valve'],
        u: 'A leak at a joint, the hose or the valve.',
        c: 'Shut the gas and call. No flame near it.',
      },
    },
  },
};
