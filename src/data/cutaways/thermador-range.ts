// Thermador Pro Harmony 36-inch dual-fuel range (PRD366 family): gas Star Burner rangetop, electric
// convection oven. Three generated pictures with no brand marks: the rangetop with the grates off
// (served x 0–1024, y 90–920), the oven open (served x 60–980, y 70–980; blue porcelain cavity,
// broil element, temperature sensor, convection fan cover, gasket, hinges) and the chassis with the
// top panel off (served x 0–1024, y 120–820: manifold and valves, regulator, spark module, simmer
// board, XLO solenoid valve, oven lock motor, harness; two small stickers blurred). Facts and prices
// from brands/thermador-range-repair, brands/thermador and brands/thermador-oven-repair.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const thermadorRange: CutawayData = {
  slug: 'thermador-range',
  scope: 'thr',
  imgPrefix: 'thermador-range',
  figLabel: 'FIG. 01 · Thermador Pro Harmony dual-fuel range: the rangetop, the oven, and under the top panel',
  views: [
    {
      key: 'top', label: 'Rangetop · grates off',
      alt: 'Overhead view of a 36-inch stainless professional rangetop with the grates removed: six five-pointed star-shaped burner heads with rows of small flame ports along their edges, a round dark cap in the middle of each star, a small white spark electrode beside each burner, and six stainless knobs along the front.',
      baseImage: '/images/guides/thermador-range/cutaway-top',
      baseSize: [1536, 1245],
      viewBox: [0, 90, 1024, 830],
      hidden: [
        { id: 'pFlame', d: 'M510,230 C600,280 610,380 560,420 C500,450 420,420 410,320 C405,270 450,230 510,230' },
        { id: 'pGasT', d: 'M510,860 C510,780 510,700 510,620' },
      ],
      flows: [
        { id: 'fFlame', cls: 'hot', href: 'pFlame' },
        { id: 'fGasT', cls: 'cold', href: 'pGasT' },
      ],
      shapes: [
        '<polygon data-part="burner" points="210,220 315,295 278,420 142,420 105,295"/>',
        '<polygon data-part="burner" points="510,220 615,295 578,420 442,420 405,295"/>',
        '<polygon data-part="burner" points="812,220 917,295 880,420 744,420 707,295"/>',
        '<polygon data-part="burner" points="210,495 315,570 278,695 142,695 105,570"/>',
        '<polygon data-part="burner" points="510,495 615,570 578,695 442,695 405,570"/>',
        '<polygon data-part="burner" points="812,495 917,570 880,695 744,695 707,570"/>',
        '<polygon data-part="cap" points="184,294 236,294 236,346 184,346"/>',
        '<polygon data-part="cap" points="484,294 536,294 536,346 484,346"/>',
        '<polygon data-part="cap" points="786,294 838,294 838,346 786,346"/>',
        '<polygon data-part="cap" points="184,569 236,569 236,621 184,621"/>',
        '<polygon data-part="cap" points="484,569 536,569 536,621 484,621"/>',
        '<polygon data-part="cap" points="786,569 838,569 838,621 786,621"/>',
        '<polygon data-part="electrode" points="272,342 302,342 302,376 272,376"/>',
        '<polygon data-part="electrode" points="572,342 602,342 602,376 572,376"/>',
        '<polygon data-part="electrode" points="874,342 904,342 904,376 874,376"/>',
        '<polygon data-part="electrode" points="272,617 302,617 302,651 272,651"/>',
        '<polygon data-part="electrode" points="572,617 602,617 602,651 572,651"/>',
        '<polygon data-part="electrode" points="874,617 904,617 904,651 874,651"/>',
        '<polygon data-part="knobs" points="100,820 925,820 925,900 100,900"/>',
      ].join('\n'),
      anchor: {
        burner: [510, 360], cap: [510, 320], electrode: [587, 359], knobs: [512, 860],
      },
    },
    {
      key: 'oven', label: 'Oven · door open',
      alt: 'A professional range oven with the door open and racks out: a deep blue porcelain cavity, a zig-zag broil element along the ceiling, a thin temperature sensor probe in the upper right corner, a round convection fan cover in the middle of the back wall, a black woven gasket around the opening, and the door hinges at both sides of the open door.',
      baseImage: '/images/guides/thermador-range/cutaway-oven',
      baseSize: [1380, 1365],
      viewBox: [60, 70, 920, 910],
      hidden: [
        { id: 'pConv', d: 'M515,300 C620,320 640,470 515,500 C400,480 400,320 515,300' },
        { id: 'pBroil', d: 'M260,200 C400,190 640,190 780,200' },
      ],
      flows: [
        { id: 'fConv', cls: 'vent', href: 'pConv' },
        { id: 'fBroil', cls: 'hot', href: 'pBroil' },
      ],
      shapes: [
        '<polygon data-part="gasket" points="145,145 180,145 180,700 145,700"/>',
        '<polygon data-part="gasket" points="145,660 878,660 878,700 145,700"/>',
        '<polygon data-part="broil" points="240,165 790,165 790,245 240,245"/>',
        '<polygon data-part="sensor" points="740,205 845,205 845,240 700,335 680,320"/>',
        '<polygon data-part="convection" points="395,285 635,285 635,520 395,520"/>',
        '<polygon data-part="hinges" points="122,655 158,655 158,728 122,728"/>',
        '<polygon data-part="hinges" points="866,655 902,655 902,728 866,728"/>',
        '<polygon data-part="door" points="200,705 830,705 830,790 200,790"/>',
      ].join('\n'),
      anchor: {
        gasket: [160, 420], broil: [515, 205], sensor: [760, 260], convection: [515, 402], hinges: [884, 690], door: [515, 748],
      },
    },
    {
      key: 'under', label: 'Top panel off',
      alt: 'Inside a professional range with the top panel and burners removed: a gas manifold pipe across the front with brass burner valves, an aluminum gas pressure regulator at the back, a small black spark ignition module, a green simmer control board in a clear tray, a black cylindrical solenoid valve on the gas line, an oven door lock motor with its latch arm on the right, and bundles of wire harness.',
      baseImage: '/images/guides/thermador-range/cutaway-under',
      baseSize: [1536, 1050],
      viewBox: [0, 120, 1024, 700],
      hidden: [
        { id: 'pGas', d: 'M330,280 C300,330 260,380 160,420 C300,470 500,540 700,620' },
        { id: 'pSpark', d: 'M500,450 C480,500 450,540 400,560' },
      ],
      flows: [
        { id: 'fGas', cls: 'cold', href: 'pGas' },
        { id: 'fSpark', cls: 'hot', href: 'pSpark' },
      ],
      shapes: [
        '<polygon data-part="harness" points="230,265 750,265 750,335 230,335"/>',
        '<polygon data-part="regulator" points="285,140 445,140 445,300 285,300"/>',
        '<polygon data-part="valves" points="30,430 95,400 800,640 790,700 720,705 30,520"/>',
        '<polygon data-part="module" points="420,345 580,345 580,465 420,465"/>',
        '<polygon data-part="simmer" points="575,355 785,355 785,490 575,490"/>',
        '<polygon data-part="xlo" points="640,495 778,495 778,585 640,585"/>',
        '<polygon data-part="lock" points="840,400 1010,400 1010,630 800,630"/>',
      ].join('\n'),
      anchor: {
        harness: [490, 300], regulator: [365, 220], valves: [400, 560], module: [500, 405], simmer: [680, 422], xlo: [709, 540], lock: [905, 515],
      },
    },
  ],
  controls: { start: 'Light and bake', steam: 'Won\'t light', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Gas' },
    { cls: 'h', text: 'Spark and heat' },
    { cls: 'v', text: 'Convection air' },
  ],
  idle: 'Tap any part on any of the three pictures, or light a burner and bake, and follow the gas and the heat.',
  lead: 'Two walk-throughs: how a Pro Harmony lights, simmers and bakes, and what to check when a Star Burner just clicks.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can deal with it yourself or it needs a technician. Turn on the years-later mode to see four parts after years of cooking.',
  },
  scale: {
    part: 'burner',
    on: 'Years-later mode: tap a Star Burner, the gasket, the simmer board or the broil element to see good next to years of use.',
    off: 'Back to a well-kept range.',
  },
  negParts: ['burner', 'gasket', 'simmer', 'broil'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    burner: 'Grease and spill-over in the star ports: lazy orange flame and gaps. Cleaning is often the whole fix.',
    gasket: 'A frayed, flattened gasket leaks heat. The oven bakes unevenly and runs long.',
    simmer: 'Water from cleaning the top reached the simmer board: corrosion and a burned spot.',
    broil: 'A broil element blistered and burned through. Broil goes cold.',
  },
  parts: {
    burner: {
      c: 'Rangetop · you can check',
      n: 'Star Burner',
      b: 'The five-pointed burner head. The extra edge gives more flame ports around the pan than a round burner.',
      w: 'The star ports clog from spill-over faster than round ones. Orange flame or gaps: clean the ports first.',
    },
    cap: {
      c: 'Rangetop · you can check',
      n: 'Burner cap',
      b: 'Sits in the middle of the star and spreads the gas to the ports.',
      w: 'Seat it flat after cleaning. A cap that sits crooked gives a lopsided or orange flame.',
    },
    electrode: {
      c: 'Ignition · technician',
      n: 'Spark electrode',
      b: 'The small ceramic tip beside each burner that throws the spark.',
      w: 'One burner clicks but won\'t light: usually this electrode or a clogged port at that burner.',
    },
    knobs: {
      c: 'Rangetop · you can check',
      n: 'Burner knobs',
      b: 'Open the burner valves and signal the spark module.',
      w: 'Water from wiping the top runs down behind the knobs; wipe with a damp cloth, not a wet one.',
    },
    gasket: {
      c: 'Oven · you can check',
      n: 'Door gasket',
      b: 'The woven seal around the oven opening.',
      w: 'Close the door on a strip of paper: if it slides out freely, the gasket or the hinges are letting heat out.',
    },
    broil: {
      c: 'Oven · technician',
      n: 'Broil element',
      b: 'The zig-zag element in the ceiling of the electric oven.',
      w: 'Blisters and burns through with age. Bake and broil elements are among the parts we replace most.',
    },
    sensor: {
      c: 'Oven · technician',
      n: 'Temperature sensor',
      b: 'The probe the control reads to hold the set temperature.',
      w: 'After years of cycling it drifts and the oven runs hot or cold. We check it with our own thermocouple before replacing it; the part is $165.',
    },
    convection: {
      c: 'Oven · technician',
      n: 'Convection fan and element',
      b: 'A fan behind the back-wall cover with its own heating element around it.',
      w: 'Grinding, buzzing or a whine on every bake: the fan motor bearings have dried out. We check the mount and the hub too.',
    },
    hinges: {
      c: 'Oven · technician',
      n: 'Door hinges',
      b: 'Carry the heavy door and hold it tight to the gasket.',
      w: 'A sagging door leaks heat. Hinges are replaced as a pair.',
    },
    door: {
      c: 'Oven · technician',
      n: 'Door and latch',
      b: 'The latch locks the door for self-clean.',
      w: 'Door won\'t latch or self-clean won\'t start: the latch mechanism, $210 to $310.',
    },
    regulator: {
      c: 'Gas · technician',
      n: 'Gas pressure regulator',
      b: 'Holds the gas pressure the burners are built for.',
      w: 'Off-spec pressure throws orange flame, on the inboard burners first. A new regulator is a $240 part and a 30-minute job.',
    },
    valves: {
      c: 'Gas · technician',
      n: 'Manifold and burner valves',
      b: 'The pipe that feeds every burner valve behind the knobs.',
      w: 'A full manifold replacement is the big job, $750 to $1,100. Never work on the gas line yourself.',
    },
    module: {
      c: 'Ignition · technician',
      n: 'Spark ignition module',
      b: 'Sends the spark to the electrodes when a knob is turned.',
      w: 'No burner sparks at all, or clicking on every burner with none lighting: the module. $320 to $450.',
    },
    simmer: {
      c: 'Controls · technician',
      n: 'Simmer control board',
      b: 'Runs ExtraLow: the burner cycles on and off to hold a very low heat.',
      w: 'ExtraLow dead on several burners: this board, $340 to $490. It sits under the top panel, where water from cleaning can reach it.',
    },
    xlo: {
      c: 'Controls · technician',
      n: 'ExtraLow solenoid valve',
      b: 'A dedicated valve the simmer board opens and closes, separate from the regular burner valves.',
      w: 'ExtraLow won\'t hold on one burner: the valve or its wiring before the board.',
    },
    lock: {
      c: 'Oven · technician',
      n: 'Oven lock motor',
      b: 'Locks the door during self-clean.',
      w: 'Door locked after self-clean and won\'t open: the lock motor, about $225, a same-day repair.',
    },
    harness: {
      c: 'Controls · technician',
      n: 'Wire harness',
      b: 'Connects the main oven control with the simmer and broiler boards.',
      w: 'A code on the display: write it down with the model and serial. A loose or chafed harness comes before any board.',
    },
  },
  brew: [
    {
      t: `Turn a ${t('knobs', 'knob')}: the ${t('valves', 'valve')} opens and the ${t('module', 'spark module')} fires the ${t('electrode', 'electrodes')}.`,
      cool: ['knobs', 'valves'], glow: ['module'], flows: ['fGas', 'fSpark'], view: 'under',
      s: 'The regulator sets the gas pressure.',
    },
    {
      t: `Gas spreads under the ${t('cap', 'cap')} and lights along every edge of the ${t('burner', 'Star Burner')}.`,
      sc: 'Clogged ports: orange flame and gaps.',
      glow: ['burner'], cool: ['cap', 'electrode'], flows: ['fFlame', 'fGasT'], view: 'top',
      s: 'A clean star burns blue all the way around.',
    },
    {
      t: `ExtraLow: the ${t('simmer', 'simmer board')} cycles the ${t('xlo', 'ExtraLow valve')} on and off.`,
      sc: 'Water damage under the top: ExtraLow dies.',
      glow: ['simmer'], cool: ['xlo'], view: 'under',
      s: 'That is how it holds a heat lower than a flame can burn steady.',
    },
    {
      t: `In the oven the ${t('broil', 'elements')} heat, the ${t('convection', 'convection fan')} moves the air, the ${t('sensor', 'sensor')} reports back.`,
      sc: 'A burned element or a drifting sensor: it bakes off.',
      glow: ['broil', 'convection'], cool: ['sensor'], flows: ['fConv', 'fBroil'], view: 'oven',
      s: 'Electric oven on a dual-fuel range.',
    },
    {
      t: `The ${t('gasket', 'gasket')} and ${t('hinges', 'hinges')} keep the heat in; the ${t('lock', 'lock motor')} holds the door for self-clean.`,
      sc: 'A frayed gasket leaks heat.',
      cool: ['gasket', 'hinges', 'lock'], view: 'oven',
      s: 'Close the door on a strip of paper to test the seal.',
    },
  ],
  steam: [
    {
      t: `One ${t('burner', 'burner')} clicks but won't light: lift the ${t('cap', 'cap')} and look at the ports.`,
      glow: ['burner', 'cap'], view: 'top',
      s: 'Grease or spill-over in a star port is the most common cause, and often no part is needed.',
    },
    {
      t: `Clean, dry, cap seated flat. Still nothing at that burner: the ${t('electrode', 'electrode')}.`,
      glow: ['electrode'], view: 'top',
      s: 'Never light a cooktop wet from cleaning.',
    },
    {
      t: `No spark anywhere, or clicking everywhere with no flame: the ${t('module', 'spark module')}.`,
      glow: ['module'], view: 'under',
      s: 'Module $320 to $450.',
    },
    {
      t: `Lit but orange on several burners after cleaning: the ${t('regulator', 'regulator')} or an orifice.`,
      glow: ['regulator', 'valves'], view: 'under',
      s: 'If you smell gas, turn the knobs off, leave and call the gas company.',
    },
    {
      t: `ExtraLow dead on several burners: the ${t('simmer', 'simmer board')}; on one: its ${t('xlo', 'valve')}.`,
      glow: ['simmer', 'xlo'], view: 'under',
      s: 'Board $340 to $490.',
    },
  ],
  done: {
    brew: 'Lit, simmered and baked. Tap any part, or see what to check when a burner only clicks.',
    brewsc: 'That is a Pro Harmony after years of cooking and cleaning. Turn the mode off to compare.',
    steam: 'Ports first, then the electrode, the module, the gas pressure and the simmer parts: cleaning before parts. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Thermador is doing. Red is what we check first, blue is next.',
    items: {
      click: {
        t: 'Clicks, won\'t light',
        s: ['burner', 'cap', 'electrode', 'module'],
        u: 'A clogged port or the electrode on one burner; the module if it\'s all of them.',
        c: 'Let it dry, clean the ports, seat the cap flat.',
      },
      orange: {
        t: 'Orange flame',
        s: ['burner', 'cap', 'regulator', 'valves'],
        u: 'Clogged ports or a crooked cap, then gas pressure or an orifice.',
        c: 'Clean the burner head and the cap.',
      },
      xlo: {
        t: 'ExtraLow won\'t hold',
        s: ['xlo', 'simmer'],
        u: 'The ExtraLow valve on one burner, the simmer board on several.',
        c: 'Nothing to check yourself beyond a clean, dry burner.',
      },
      comm: {
        t: 'A code on the display',
        s: ['harness', 'simmer'],
        u: 'Thermador treats an E with a number as a fault code. Write it down; we read it against your model before naming a part.',
        c: 'Power off at the breaker a few minutes, then call.',
      },
      temp: {
        t: 'Bakes off temperature',
        s: ['sensor', 'gasket', 'convection'],
        u: 'A drifting sensor, a leaking gasket, or the convection fan or its element.',
        c: 'Do the paper test on the door.',
      },
      noise: {
        t: 'Grinding from the back',
        s: ['convection'],
        u: 'Convection fan motor bearings.',
        c: 'Not dangerous, but it gets worse.',
      },
      locked: {
        t: 'Door locked after self-clean',
        s: ['lock', 'door'],
        u: 'The oven lock motor or the latch.',
        c: 'Let it cool fully; don\'t force the door.',
      },
      broil: {
        t: 'Broil or bake cold',
        s: ['broil', 'sensor'],
        u: 'A burned-out element, then the sensor or control.',
        c: 'Look for a blister or break on the element.',
      },
    },
  },
};
