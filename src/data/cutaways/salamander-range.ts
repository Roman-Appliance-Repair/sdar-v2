// Commercial six-burner gas restaurant range with a standard oven and a gas infrared salamander broiler on
// the shelf above (the classic line setup). Two generated pictures: the range and salamander on the line
// (served x 0–1024, y 0–1000) and the range with grates off and the valve panel open (1200 grid, served
// x 80–1200, y 290–880). Prices from our salamander page (higher range where the stove hub differs);
// $120 commercial diagnostic.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const salamanderRange: CutawayData = {
  slug: 'salamander-range',
  scope: 'srg',
  imgPrefix: 'salamander-range',
  figLabel: 'FIG. 01 · Commercial gas range with salamander: on the line, and the burner side with the grates off and the panel open',
  views: [
    {
      key: 'line', label: 'On the line',
      alt: 'A stainless six-burner commercial gas range on a kitchen line with a salamander broiler on the shelf above: the salamander burner glowing orange over its rack with a control knob at the side, cast iron grates with one burner lit blue, the flue riser along the back, a row of burner knobs and an oven thermostat dial on the front, and the oven door below.',
      baseImage: '/images/guides/salamander-range/cutaway-line',
      baseSize: [1536, 1500],
      viewBox: [0, 0, 1024, 1000],
      hidden: [
        { id: 'pBroil', d: 'M385,45 C385,70 385,90 385,115' },
        { id: 'pFlame', d: 'M280,600 C280,570 280,550 280,520' },
      ],
      flows: [
        { id: 'fBroil', cls: 'hot', href: 'pBroil' },
        { id: 'fFlame', cls: 'hot', href: 'pFlame' },
      ],
      shapes: [
        '<polygon data-part="salamander" points="100,0 700,0 700,250 100,250"/>',
        '<polygon data-part="salburner" points="130,12 640,12 640,62 130,62"/>',
        '<polygon data-part="salrack" points="132,102 638,102 638,148 132,148"/>',
        '<polygon data-part="salvalve" points="650,142 702,142 702,200 650,200"/>',
        '<polygon data-part="flue" points="10,410 632,365 636,392 30,450"/>',
        '<polygon data-part="grates" points="25,490 600,410 960,470 960,500 600,575 170,650"/>',
        '<polygon data-part="knobs" points="292,750 990,595 990,650 362,832 292,832"/>',
        '<polygon data-part="ovendial" points="752,612 832,612 832,700 752,700"/>',
        '<polygon data-part="oven" points="350,770 915,700 915,1000 350,1000"/>',
      ].join('\n'),
      anchor: {
        salamander: [400, 190], salburner: [385, 37], salrack: [385, 125], salvalve: [676, 171], flue: [320, 405], grates: [500, 520],
        knobs: [620, 720], ovendial: [792, 656], oven: [630, 860],
      },
    },
    {
      key: 'burners', label: 'Grates off',
      alt: 'A commercial gas range with the grates off and the front valve panel open: four cast iron burner heads in a row, copper pilot tubes with small pilot flames between them, the brass gas manifold across the front with a valve for each burner, and below it the oven thermostat with its coiled capillary and the oven safety valve.',
      baseImage: '/images/guides/salamander-range/cutaway-burners',
      baseSize: [1680, 885],
      viewBox: [80, 290, 1120, 590],
      hidden: [
        { id: 'pGas', d: 'M1180,510 C1000,510 700,510 470,510 C460,480 460,460 460,440' },
        { id: 'pOven', d: 'M600,690 C680,710 740,715 780,715' },
      ],
      flows: [
        { id: 'fGas', cls: 'cold', href: 'pGas' },
        { id: 'fOven', cls: 'cold', href: 'pOven' },
      ],
      shapes: [
        '<polygon data-part="heads" points="175,370 1030,370 1030,470 175,470"/>',
        '<polygon data-part="pilots" points="112,335 232,335 232,478 112,478"/>',
        '<polygon data-part="manifold" points="85,470 1165,470 1165,548 85,548"/>',
        '<polygon data-part="valves" points="425,468 502,468 502,552 425,552"/>',
        '<polygon data-part="thermostat" points="372,638 622,638 622,850 372,850"/>',
        '<polygon data-part="safety" points="772,640 915,640 915,768 772,768"/>',
      ].join('\n'),
      anchor: {
        heads: [600, 420], pilots: [172, 406], manifold: [800, 509], valves: [463, 510], thermostat: [497, 744], safety: [843, 704],
      },
    },
  ],
  controls: { start: 'Fire the line', steam: 'Won\'t light or heats weak', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Gas' },
    { cls: 'h', text: 'Flame and heat' },
  ],
  idle: 'Tap any part on either picture, or fire the line and follow the gas from the manifold to the burners, the oven and the salamander.',
  lead: 'Two walk-throughs: how a range, its oven and the salamander above share one gas line, and the order our techs check a burner that won\'t light or a salamander that browns unevenly.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether staff can check it or it needs a technician. Turn on the years-later mode to see three parts after years on a busy line.',
  },
  scale: {
    part: 'heads',
    on: 'Years-later mode: tap the burner heads, the grates or the salamander burner to see good next to years of service.',
    off: 'Back to a well-kept line.',
  },
  negParts: ['heads', 'grates', 'salburner'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    heads: 'Ports clogged with grease and carbon. Lazy yellow flame, slow boils.',
    grates: 'A cracked, warped grate. Pans rock and sit off the flame.',
    salburner: 'Cracked, darkened infrared tiles. Uneven browning.',
  },
  parts: {
    salamander: {
      c: 'Broiler · staff can check',
      n: 'Salamander',
      b: 'A high-heat overhead broiler for finishing and browning.',
      w: 'Mounted high: its burner, valve and pilot are technician work.',
    },
    salburner: {
      c: 'Broiler · technician',
      n: 'Infrared burner',
      b: 'Ceramic tiles glow and throw heat down onto the plate.',
      w: 'Cracked tiles or deformation: uneven browning. $480 to $720.',
    },
    salrack: {
      c: 'Broiler · staff can check',
      n: 'Broiler rack',
      b: 'Sets how close the food sits to the burner.',
      w: 'Bent or warped grates: $290 to $540.',
    },
    salvalve: {
      c: 'Broiler · technician',
      n: 'Salamander valve',
      b: 'Controls the gas to the broiler burner.',
      w: 'Sticks or leaks with age. $580 to $880.',
    },
    flue: {
      c: 'Exhaust · staff can check',
      n: 'Flue riser',
      b: 'Lets the oven\'s combustion gases out at the back.',
      w: 'Never block it with pans or foil.',
    },
    grates: {
      c: 'Top · staff can check',
      n: 'Grates',
      b: 'Heavy cast iron that holds the pans over the flame.',
      w: 'Crack and warp from heat and water. $290 to $540.',
    },
    knobs: {
      c: 'Controls · staff can check',
      n: 'Burner knobs',
      b: 'Each opens one burner valve.',
      w: 'Loose or stripped knobs don\'t turn the valve.',
    },
    ovendial: {
      c: 'Controls · staff can check',
      n: 'Oven dial',
      b: 'Sets the oven thermostat.',
      w: 'Off by 25 degrees or more: recalibration.',
    },
    oven: {
      c: 'Oven · staff can check',
      n: 'Oven',
      b: 'Its own burner, pilot, thermostat and safety valve.',
      w: 'A door that won\'t close leaks heat.',
    },
    heads: {
      c: 'Heat · technician',
      n: 'Burner heads',
      b: 'Cast iron heads that spread the flame under the pan.',
      w: 'Clogged ports: lazy, uneven flame. $480 to $720.',
    },
    pilots: {
      c: 'Ignition · technician',
      n: 'Pilots',
      b: 'Small standing flames that light the open burners.',
      w: 'Grease clogs them; burners won\'t light. $260 to $440.',
    },
    manifold: {
      c: 'Gas · technician',
      n: 'Gas manifold',
      b: 'Feeds every burner valve along the front.',
      w: 'Leak-tested after any work.',
    },
    valves: {
      c: 'Gas · technician',
      n: 'Burner valves',
      b: 'One per burner, turned by the knob.',
      w: 'Stiff, leaking or won\'t shut off.',
    },
    thermostat: {
      c: 'Controls · technician',
      n: 'Oven thermostat',
      b: 'Reads the oven through its capillary and meters gas.',
      w: 'Drift or no heat. Recalibration $290 to $540.',
    },
    safety: {
      c: 'Safety · technician',
      n: 'Oven safety valve',
      b: 'Shuts the oven gas if the pilot goes out.',
      w: 'Worn thermocouple or valve: the oven won\'t stay lit. Thermocouple $220 to $340.',
    },
  },
  brew: [
    {
      t: `Gas fills the ${t('manifold', 'manifold')}; the ${t('pilots', 'pilots')} burn.`,
      glow: ['pilots'], cool: ['manifold'], flows: ['fGas'], view: 'burners',
      s: 'One gas line feeds the whole range.',
    },
    {
      t: `A ${t('knobs', 'knob')} opens its ${t('valves', 'valve')}; the ${t('heads', 'burner head')} lights.`,
      sc: 'Clogged ports: lazy yellow flame.',
      glow: ['heads'], cool: ['valves'], view: 'burners',
      s: 'Blue, even flame all around.',
    },
    {
      t: `The ${t('thermostat', 'oven thermostat')} and ${t('safety', 'safety valve')} run the oven.`,
      glow: ['thermostat'], cool: ['safety'], flows: ['fOven'], view: 'burners',
      s: 'No pilot, no oven gas.',
    },
    {
      t: `Up top, the ${t('salvalve', 'salamander valve')} lights the ${t('salburner', 'infrared burner')} over the ${t('salrack', 'rack')}.`,
      sc: 'Cracked tiles: patchy browning.',
      glow: ['salburner'], cool: ['salvalve', 'salrack'], flows: ['fBroil', 'fFlame'], view: 'line',
      s: 'Finish under the salamander.',
    },
  ],
  steam: [
    {
      t: `Burner won't light: its ${t('pilots', 'pilot')} first.`,
      glow: ['pilots'], view: 'burners',
      s: 'Most no-light calls start here.',
    },
    {
      t: `Weak or yellow flame: the ${t('heads', 'burner head')} and ${t('valves', 'valve')}.`,
      glow: ['heads', 'valves'], view: 'burners',
      s: 'Cleaned and checked for gas pressure.',
    },
    {
      t: `Oven cold: the ${t('safety', 'safety valve')} and ${t('thermostat', 'thermostat')}.`,
      glow: ['safety', 'thermostat'], view: 'burners',
      s: 'Thermocouple, then the valve.',
    },
    {
      t: `Salamander uneven: the ${t('salburner', 'infrared burner')} and ${t('salvalve', 'valve')}.`,
      glow: ['salburner', 'salvalve'], view: 'line',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Burners, oven and salamander on one line. Tap any part, or see how we check one that won\'t light.',
    brewsc: 'That is a range after years on a busy line. Turn the mode off to compare.',
    steam: 'Pilot, burner and valve, oven safety, then the salamander. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your range is doing. Red is what we check first, blue is next.',
    items: {
      nolight: {
        t: 'Burner won\'t light',
        s: ['pilots', 'heads'],
        u: 'A clogged or out pilot, or blocked ports.',
        c: 'Check the pilot is lit; relight per the label.',
      },
      weak: {
        t: 'Weak or yellow flame',
        s: ['heads', 'valves', 'manifold'],
        u: 'Grease in the burner head or low gas pressure.',
        c: 'Is the drip tray full and the head seated?',
      },
      oven: {
        t: 'Oven won\'t stay lit',
        s: ['safety', 'thermostat'],
        u: 'A worn thermocouple or the safety valve.',
        c: 'Relight the oven pilot per the label.',
      },
      ovtemp: {
        t: 'Oven temperature off',
        s: ['thermostat', 'ovendial'],
        u: 'Thermostat drift.',
        c: 'Check with an oven thermometer.',
      },
      sal: {
        t: 'Salamander uneven or dark',
        s: ['salburner', 'salvalve'],
        u: 'Cracked tiles, a deformed burner or the valve.',
        c: 'Is the rack level and clean?',
      },
      gas: {
        t: 'Smell gas',
        s: ['manifold', 'valves', 'salvalve'],
        u: 'A leak at a valve or joint.',
        c: 'Shut the gas and call. No flame near it.',
      },
    },
  },
};
