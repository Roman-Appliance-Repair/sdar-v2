// Commercial gas deck pizza oven with a standing pilot, thermocouple, safety valve and snap-action
// thermostat (the common pizzeria deck layout). Two generated pictures: a two-deck oven with the upper door
// open (served x 140–920, y 0–1000) and the burner compartment with its access panel off (1200 grid,
// served x 100–1200, y 180–880). Prices from /commercial/pizza-oven-repair/ (hub price table, deck rows);
// $120 commercial diagnostic.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const deckPizzaOven: CutawayData = {
  slug: 'deck-pizza-oven',
  scope: 'dpo',
  imgPrefix: 'deck-pizza-oven',
  figLabel: 'FIG. 01 · Commercial gas deck pizza oven: the deck with its door open, and the burner compartment under it',
  views: [
    {
      key: 'front', label: 'Deck open',
      alt: 'A two-deck stainless commercial gas pizza oven in a pizzeria: the upper door folded down, a pizza on the baking stone inside the dark chamber, the closed lower deck below, a thermostat dial and temperature gauge for each deck on the right, and the flue pipe rising from the top.',
      baseImage: '/images/guides/deck-pizza-oven/cutaway-front',
      baseSize: [1170, 1500],
      viewBox: [140, 0, 780, 1000],
      hidden: [
        { id: 'pHeat', d: 'M500,520 C500,490 500,470 500,440' },
        { id: 'pFlue', d: 'M505,300 C505,240 505,180 505,40' },
      ],
      flows: [
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
        { id: 'fFlue', cls: 'vent', href: 'pFlue' },
      ],
      shapes: [
        '<polygon data-part="chamber" points="265,260 750,260 750,430 265,430"/>',
        '<polygon data-part="stone" points="290,430 730,430 735,505 275,505"/>',
        '<polygon data-part="door" points="160,505 860,505 860,650 160,650"/>',
        '<polygon data-part="lower" points="250,655 760,655 760,915 250,915"/>',
        '<polygon data-part="flue" points="440,0 580,0 580,205 440,205"/>',
        '<polygon data-part="gauge" points="800,315 870,315 870,385 800,385"/>',
        '<polygon data-part="dial" points="795,468 868,468 868,540 795,540"/>',
      ].join('\n'),
      anchor: {
        chamber: [400, 340], stone: [600, 470], door: [300, 580], lower: [505, 800], flue: [510, 120], gauge: [835, 350],
        dial: [831, 504],
      },
    },
    {
      key: 'burner', label: 'Panel off',
      alt: 'The burner compartment under a commercial deck pizza oven with the access panel off: a long tube burner with a row of blue flames under the deck stone, a pilot flame at its left end with the thermocouple lead, the gas manifold pipe, a black gas safety valve with a red button, the thermostat with its coiled capillary, and a yellow-handled gas shutoff on the flexible supply hose.',
      baseImage: '/images/guides/deck-pizza-oven/cutaway-burner',
      baseSize: [1650, 1050],
      viewBox: [100, 180, 1100, 700],
      hidden: [
        { id: 'pGas', d: 'M1100,520 C1000,515 900,560 760,580 C640,590 540,590 480,560 C440,520 420,460 420,430' },
        { id: 'pFlame', d: 'M320,360 C500,360 700,345 950,335' },
      ],
      flows: [
        { id: 'fGas', cls: 'cold', href: 'pGas' },
        { id: 'fFlame', cls: 'hot', href: 'pFlame' },
      ],
      shapes: [
        '<polygon data-part="burner" points="300,315 970,315 1000,450 230,450 230,400"/>',
        '<polygon data-part="pilot" points="150,375 220,375 220,500 150,500"/>',
        '<polygon data-part="thermocouple" points="180,490 385,490 385,645 180,645"/>',
        '<polygon data-part="manifold" points="460,550 715,550 715,655 460,655"/>',
        '<polygon data-part="valve" points="715,525 935,525 935,640 715,640"/>',
        '<polygon data-part="thermostat" points="775,368 930,368 930,528 775,528"/>',
        '<polygon data-part="shutoff" points="940,450 1105,450 1105,545 940,545"/>',
        '<polygon data-part="hose" points="1040,545 1200,545 1200,880 1110,880"/>',
      ].join('\n'),
      anchor: {
        burner: [620, 380], pilot: [185, 437], thermocouple: [300, 590], manifold: [590, 600], valve: [825, 582], thermostat: [852, 448],
        shutoff: [1020, 497], hose: [1150, 700],
      },
    },
  ],
  controls: { start: 'Bake', steam: 'Won\'t heat or bakes unevenly', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Gas' },
    { cls: 'h', text: 'Heat' },
    { cls: 'v', text: 'Flue' },
  ],
  idle: 'Tap any part on either picture, or bake and follow the gas from the shutoff to the burner and the heat up through the stone.',
  lead: 'Two walk-throughs: how a deck oven bakes a pie on hot stone, and the order our techs check one that won\'t heat or burns one side.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether staff can check it or it needs a technician. Turn on the years-later mode to see three parts after years in a busy pizzeria.',
  },
  scale: {
    part: 'stone',
    on: 'Years-later mode: tap the stone, the burner or the thermocouple to see good next to years of service.',
    off: 'Back to a well-kept oven.',
  },
  negParts: ['stone', 'burner', 'thermocouple'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    stone: 'A cracked, broken deck stone. Uneven bottoms, crumbs in the burner.',
    burner: 'Rusted, clogged burner ports. Weak flame, cold spots.',
    thermocouple: 'A worn thermocouple. The pilot drops out, the oven goes cold.',
  },
  parts: {
    stone: {
      c: 'Baking · technician',
      n: 'Deck stone',
      b: 'The pie bakes directly on it; it stores and spreads heat.',
      w: 'Cracks from thermal shock or water. Stone or door service $250 to $520.',
    },
    chamber: {
      c: 'Baking · staff can check',
      n: 'Baking chamber',
      b: 'Hot air over the pie browns the top.',
      w: 'Heavy carbon buildup inside smokes and drips.',
    },
    door: {
      c: 'Body · staff can check',
      n: 'Door',
      b: 'Holds the heat in between pies.',
      w: 'Sagging hinges and springs leak heat. Door service $250 to $520.',
    },
    lower: {
      c: 'Body · staff can check',
      n: 'Lower deck',
      b: 'Each deck has its own burner and thermostat.',
      w: 'One deck cold, the other fine: that deck\'s pilot or valve.',
    },
    flue: {
      c: 'Exhaust · staff can check',
      n: 'Flue',
      b: 'Carries combustion gases out.',
      w: 'Must stay clear. A blocked flue smothers the burners.',
    },
    gauge: {
      c: 'Controls · staff can check',
      n: 'Temperature gauge',
      b: 'Shows the chamber temperature.',
      w: 'Check the deck with an infrared thermometer too.',
    },
    dial: {
      c: 'Controls · staff can check',
      n: 'Thermostat dial',
      b: 'Sets the deck temperature.',
      w: 'Off by 50 degrees: calibration, $250 to $465.',
    },
    burner: {
      c: 'Heat · technician',
      n: 'Tube burner',
      b: 'Runs the length of the deck under the stone.',
      w: 'Clogged ports leave cold spots across the deck.',
    },
    pilot: {
      c: 'Ignition · technician',
      n: 'Pilot',
      b: 'A standing flame that lights the burner.',
      w: 'Flour and crumbs clog it; the flame goes weak.',
    },
    thermocouple: {
      c: 'Safety · technician',
      n: 'Thermocouple',
      b: 'Proves the pilot is lit so the safety valve opens.',
      w: 'Worn: the pilot won\'t hold. $325 to $640 with the valve.',
    },
    manifold: {
      c: 'Gas · technician',
      n: 'Gas manifold',
      b: 'Carries gas from the valve to the burner.',
      w: 'Leak-tested after any work.',
    },
    valve: {
      c: 'Gas · technician',
      n: 'Safety valve',
      b: 'Opens only while the thermocouple proves a flame.',
      w: 'Sticks with age. $325 to $640.',
    },
    thermostat: {
      c: 'Controls · technician',
      n: 'Thermostat',
      b: 'Opens and throttles the gas to hold temperature.',
      w: 'Overshoots or won\'t reach temp. $300 to $610.',
    },
    shutoff: {
      c: 'Gas · staff can check',
      n: 'Gas shutoff',
      b: 'Closes the gas to the oven.',
      w: 'Handle in line with the pipe means open.',
    },
    hose: {
      c: 'Gas · staff can check',
      n: 'Gas supply hose',
      b: 'The flexible connector from the wall.',
      w: 'Kinked or crushed behind the oven: low flame.',
    },
  },
  brew: [
    {
      t: `Gas through the ${t('shutoff', 'shutoff')} reaches the ${t('valve', 'safety valve')}, held open by the ${t('thermocouple', 'thermocouple')} in the ${t('pilot', 'pilot')}.`,
      glow: ['pilot', 'thermocouple'], cool: ['shutoff', 'valve'], view: 'burner',
      s: 'No pilot, no gas.',
    },
    {
      t: `The ${t('thermostat', 'thermostat')} calls; the ${t('manifold', 'manifold')} feeds the ${t('burner', 'burner')}.`,
      sc: 'Clogged ports: weak flame and cold spots.',
      glow: ['burner'], cool: ['thermostat', 'manifold'], flows: ['fGas', 'fFlame'], view: 'burner',
      s: 'An even blue line of flame.',
    },
    {
      t: `Heat soaks the ${t('stone', 'deck stone')} and fills the ${t('chamber', 'chamber')}.`,
      sc: 'A cracked stone bakes uneven bottoms.',
      glow: ['stone', 'chamber'], flows: ['fHeat', 'fFlue'], view: 'front',
      s: 'Stone heat crisps the bottom.',
    },
    {
      t: `The ${t('dial', 'dial')} and ${t('gauge', 'gauge')} keep the deck where the pies need it.`,
      cool: ['dial', 'gauge'], view: 'front',
      s: 'Close the door between pies.',
    },
  ],
  steam: [
    {
      t: `Won't heat: first the ${t('pilot', 'pilot')} and ${t('thermocouple', 'thermocouple')}.`,
      glow: ['pilot', 'thermocouple'], view: 'burner',
      s: 'Most cold-oven calls start here.',
    },
    {
      t: `Then the ${t('valve', 'safety valve')} and ${t('thermostat', 'thermostat')}.`,
      glow: ['valve', 'thermostat'], view: 'burner',
      s: 'Pilot fine, burner won\'t come on.',
    },
    {
      t: `Uneven bake: the ${t('burner', 'burner')} ports.`,
      glow: ['burner'], view: 'burner',
      s: 'One end cold usually means clogged ports.',
    },
    {
      t: `Last the ${t('stone', 'stone')} and the ${t('door', 'door')}.`,
      glow: ['stone', 'door'], view: 'front',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Crisp bottoms, even tops. Tap any part, or see how we check a deck that won\'t heat.',
    brewsc: 'That is a deck oven after years in a busy pizzeria. Turn the mode off to compare.',
    steam: 'Pilot and thermocouple, valve and thermostat, burner, then stone and door. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your deck oven is doing. Red is what we check first, blue is next.',
    items: {
      cold: {
        t: 'Pilot won\'t stay lit',
        s: ['pilot', 'thermocouple'],
        u: 'A clogged pilot or a worn thermocouple.',
        c: 'Check the shutoff is open and relight per the label.',
      },
      noburn: {
        t: 'Pilot lit, no burner',
        s: ['valve', 'thermostat'],
        u: 'The safety valve or thermostat isn\'t opening.',
        c: 'Is the dial turned up?',
      },
      uneven: {
        t: 'One side burns, one stays pale',
        s: ['burner', 'stone'],
        u: 'Clogged burner ports, or a cracked stone.',
        c: 'Rotate pies and check the stone for cracks.',
      },
      temp: {
        t: 'Won\'t reach temperature',
        s: ['thermostat', 'hose', 'burner'],
        u: 'Thermostat, low gas supply or weak flame.',
        c: 'Check the deck with an infrared thermometer.',
      },
      slow: {
        t: 'Slow recovery between pies',
        s: ['door', 'burner'],
        u: 'A door losing heat, or a weak burner.',
        c: 'Is the door closing fully?',
      },
      gas: {
        t: 'Smell gas',
        s: ['manifold', 'valve', 'hose'],
        u: 'A leak at a joint, the valve or the hose.',
        c: 'Shut the gas and call. No flame near it.',
      },
    },
  },
};
