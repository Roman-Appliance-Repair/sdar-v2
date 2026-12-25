// Commercial boiler-type combi oven (steam generator + convection fan), the layout of most restaurant
// combis. Two generated pictures: the cooking cabinet with the door open (served x 360–1024, y 140–1000;
// the door glass on the left is cropped out) and the technical side compartment with the panel off (1200
// grid, served x 390–1200, y 120–860). Prices from our combi oven and Rational error code pages (higher
// range where they differ); $120 commercial diagnostic.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const combiOven: CutawayData = {
  slug: 'combi-oven',
  scope: 'cmb',
  imgPrefix: 'combi-oven',
  figLabel: 'FIG. 01 · Commercial combi oven: the cooking cabinet with the door open, and the technical compartment with the side panel off',
  views: [
    {
      key: 'cabinet', label: 'Door open',
      alt: 'The stainless cooking cabinet of a commercial combi oven with the door open: rack rails on both sides, a wire shelf with the core temperature probe coiled on it, the round perforated fan guard on the back wall, the black door gasket around the opening, the cabinet drain at the bottom, the hand shower hose, and the touchscreen and dial on the right.',
      baseImage: '/images/guides/combi-oven/cutaway-cabinet',
      baseSize: [996, 1290],
      viewBox: [360, 140, 664, 860],
      hidden: [
        { id: 'pSteam', d: 'M790,300 C740,330 700,360 700,430' },
        { id: 'pAir', d: 'M700,430 C620,430 520,460 520,560 C560,620 680,620 760,600' },
      ],
      flows: [
        { id: 'fSteam', cls: 'cold', href: 'pSteam' },
        { id: 'fAir', cls: 'hot', href: 'pAir' },
      ],
      shapes: [
        '<polygon data-part="gasket" points="395,190 830,190 830,735 395,735 395,190 410,205 410,720 815,720 815,205 410,205"/>',
        '<polygon data-part="racks" points="410,255 445,255 445,655 410,655"/>',
        '<polygon data-part="fanguard" points="640,365 765,365 765,490 640,490"/>',
        '<polygon data-part="probe" points="575,500 735,500 735,552 575,552"/>',
        '<polygon data-part="drain" points="578,728 630,728 630,778 578,778"/>',
        '<polygon data-part="shower" points="825,615 855,615 845,975 655,975 655,800 775,560"/>',
        '<polygon data-part="screen" points="930,265 1024,265 1024,445 930,445"/>',
        '<polygon data-part="dial" points="940,478 1024,478 1024,565 940,565"/>',
      ].join('\n'),
      anchor: {
        gasket: [400, 470], racks: [427, 455], fanguard: [703, 428], probe: [655, 526], drain: [604, 753], shower: [760, 880],
        screen: [977, 355], dial: [982, 521],
      },
    },
    {
      key: 'tech', label: 'Side panel off',
      alt: 'The technical compartment of a commercial combi oven with the side panel off: the stainless steam generator tank with its level sensor rod and element terminals, solenoid water inlet valves on brass fittings with braided hoses, the drain pump at the bottom, the back of the convection fan motor, contactors and two control boards with their wiring.',
      baseImage: '/images/guides/combi-oven/cutaway-tech',
      baseSize: [1215, 1110],
      viewBox: [390, 120, 810, 740],
      hidden: [
        { id: 'pWater', d: 'M880,650 C780,640 700,620 600,610 C560,600 540,580 540,560' },
        { id: 'pDrain', d: 'M600,720 C630,740 660,750 700,750 C800,770 900,780 990,780' },
      ],
      flows: [
        { id: 'fWater', cls: 'cold', href: 'pWater' },
        { id: 'fDrain', cls: 'vent', href: 'pDrain' },
      ],
      shapes: [
        '<polygon data-part="generator" points="510,230 660,230 660,690 510,690"/>',
        '<polygon data-part="level" points="472,192 506,192 506,780 472,780"/>',
        '<polygon data-part="element" points="615,272 700,272 700,335 615,335"/>',
        '<polygon data-part="fan" points="662,305 875,305 875,500 662,500"/>',
        '<polygon data-part="inlet" points="520,540 640,540 640,642 520,642"/>',
        '<polygon data-part="pump" points="590,678 742,678 742,812 590,812"/>',
        '<polygon data-part="contactors" points="925,295 1125,295 1125,400 925,400"/>',
        '<polygon data-part="board" points="958,470 1095,470 1095,662 958,662"/>',
      ].join('\n'),
      anchor: {
        generator: [585, 450], level: [489, 486], element: [657, 303], fan: [768, 402], inlet: [580, 591], pump: [666, 745],
        contactors: [1025, 347], board: [1026, 566],
      },
    },
  ],
  controls: { start: 'Cook', steam: 'Error or no steam', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Water and steam' },
    { cls: 'h', text: 'Hot air' },
    { cls: 'v', text: 'Drain' },
  ],
  idle: 'Tap any part on either picture, or run a cook and follow the water from the inlet valve to the steam generator and the hot air around the cabinet.',
  lead: 'Two walk-throughs: how a combi steams and roasts at once, and the order our techs check one that throws an error or stops making steam.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether staff can check it or it needs a technician. Turn on the years-later mode to see three parts after years of hard water and grease.',
  },
  scale: {
    part: 'generator',
    on: 'Years-later mode: tap the steam generator, the fan guard or the door gasket to see good next to years of service.',
    off: 'Back to a well-kept combi.',
  },
  negParts: ['generator', 'fanguard', 'gasket'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    generator: 'Limescale on the element. Slow steam, then a burned-out element.',
    fanguard: 'A fan caked in baked grease. Uneven cooking and strain on the motor.',
    gasket: 'A torn, hardened gasket. Steam escapes and humidity drops.',
  },
  parts: {
    gasket: {
      c: 'Seal · staff can check',
      n: 'Door gasket',
      b: 'Keeps steam and heat in the cabinet.',
      w: 'Torn or hardened: steam leaks, humidity drops. $320 to $480.',
    },
    racks: {
      c: 'Cabinet · staff can check',
      n: 'Rack rails',
      b: 'Hold the pans in the airflow.',
      w: 'Overloaded racks block the air and cook unevenly.',
    },
    fanguard: {
      c: 'Air · staff can check',
      n: 'Fan guard',
      b: 'The fan behind it moves air and steam around the food.',
      w: 'Baked grease on the fan: uneven cooking. Clean per the label.',
    },
    probe: {
      c: 'Controls · staff can check',
      n: 'Core temperature probe',
      b: 'Reads the food from inside so the oven can finish on time.',
      w: 'Damaged cable or tip: probe errors. $240 to $400.',
    },
    drain: {
      c: 'Drain · staff can check',
      n: 'Cabinet drain',
      b: 'Lets condensate and wash water out.',
      w: 'Grease clogs it; water pools in the cabinet.',
    },
    shower: {
      c: 'Water · staff can check',
      n: 'Hand shower',
      b: 'Rinses the cabinet after cleaning.',
      w: 'Never spray a hot cabinet, or the glass.',
    },
    screen: {
      c: 'Controls · technician',
      n: 'Touchscreen',
      b: 'Runs programs and shows error codes.',
      w: 'Dead or ghost-touching: panel $1,200 to $1,800.',
    },
    dial: {
      c: 'Controls · staff can check',
      n: 'Dial',
      b: 'Scrolls and confirms on the screen.',
      w: 'Write down any error code before calling.',
    },
    generator: {
      c: 'Steam · technician',
      n: 'Steam generator',
      b: 'A small boiler that makes steam for the cabinet.',
      w: 'Hard water scales it. Descaling $320 to $520.',
    },
    level: {
      c: 'Steam · technician',
      n: 'Level sensor',
      b: 'Tells the controls how much water is in the generator.',
      w: 'Scale gives false readings. $480 to $780.',
    },
    element: {
      c: 'Steam · technician',
      n: 'Generator element',
      b: 'Heats the water into steam.',
      w: 'Burns out under scale. $420 to $680.',
    },
    fan: {
      c: 'Air · technician',
      n: 'Fan motor',
      b: 'Drives the fan inside the cabinet.',
      w: 'Bearings wear; noise, then errors. $700 to $980.',
    },
    inlet: {
      c: 'Water · technician',
      n: 'Water inlet valves',
      b: 'Let water into the generator and the cabinet.',
      w: 'Clogged screens: fill errors. $300 to $480.',
    },
    pump: {
      c: 'Drain · technician',
      n: 'Drain pump',
      b: 'Empties the generator for descaling and cleaning.',
      w: 'Scale and debris jam it. $420 to $620.',
    },
    contactors: {
      c: 'Power · technician',
      n: 'Contactors',
      b: 'Switch the heavy current to the elements.',
      w: 'Pitted contacts: no heat on one circuit.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Control board',
      b: 'Reads the sensors and drives everything.',
      w: 'Water or heat damage. $850 to $1,500.',
    },
  },
  brew: [
    {
      t: `The ${t('inlet', 'inlet valve')} fills the ${t('generator', 'steam generator')} to the ${t('level', 'level sensor')}.`,
      glow: ['generator'], cool: ['inlet', 'level'], flows: ['fWater'], view: 'tech',
      s: 'Clean, softened water matters most.',
    },
    {
      t: `The ${t('element', 'element')} boils it; the ${t('contactors', 'contactors')} and ${t('board', 'board')} run the heat.`,
      sc: 'Scale on the element: slow steam.',
      glow: ['element'], cool: ['contactors', 'board'], view: 'tech',
      s: 'Steam rises into the cabinet.',
    },
    {
      t: `The ${t('fanguard', 'fan')} moves steam and hot air around the ${t('racks', 'racks')}.`,
      sc: 'A greasy fan cooks unevenly.',
      glow: ['fanguard'], cool: ['racks'], flows: ['fSteam', 'fAir'], view: 'cabinet',
      s: 'Even heat on every shelf.',
    },
    {
      t: `The ${t('probe', 'core probe')} tells the oven when the food is done; the ${t('gasket', 'gasket')} holds the steam.`,
      sc: 'A torn gasket lets the steam out.',
      cool: ['probe', 'gasket'], view: 'cabinet',
      s: 'Done to the degree.',
    },
  ],
  steam: [
    {
      t: `First the error on the ${t('screen', 'screen')}.`,
      glow: ['screen', 'dial'], view: 'cabinet',
      s: 'Write the code down.',
    },
    {
      t: `No steam: the ${t('inlet', 'inlet valves')} and the ${t('generator', 'generator')} scale.`,
      glow: ['inlet', 'generator', 'level'], view: 'tech',
      s: 'Most steam errors start with water.',
    },
    {
      t: `No heat or noise: the ${t('element', 'element')}, ${t('contactors', 'contactors')} and ${t('fan', 'fan motor')}.`,
      glow: ['element', 'contactors', 'fan'], view: 'tech',
      s: 'Measured, not guessed.',
    },
    {
      t: `Water on the floor: the ${t('pump', 'drain pump')}, the ${t('drain', 'drain')} and the ${t('gasket', 'gasket')}.`,
      glow: ['pump', 'drain', 'gasket'], view: 'tech',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Steam and hot air, done to the degree. Tap any part, or see how we check one that throws an error.',
    brewsc: 'That is a combi after years of hard water and grease. Turn the mode off to compare.',
    steam: 'Error code, water and generator, heat and fan, then the drain side. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your combi is doing. Red is what we check first, blue is next.',
    items: {
      nosteam: {
        t: 'No steam or low humidity',
        s: ['generator', 'inlet', 'level'],
        u: 'Scale in the generator, or water not getting in.',
        c: 'Is the water supply valve open?',
      },
      descale: {
        t: 'Descale warning won\'t clear',
        s: ['generator', 'pump'],
        u: 'Heavy scale, or a drain pump that can\'t empty it.',
        c: 'Run the descaling program per the manual.',
      },
      noheat: {
        t: 'Won\'t heat',
        s: ['element', 'contactors', 'board'],
        u: 'A heating circuit, contactor or the board.',
        c: 'Check the breakers.',
      },
      uneven: {
        t: 'Cooks unevenly or fan noise',
        s: ['fanguard', 'fan'],
        u: 'A greasy fan, or worn motor bearings.',
        c: 'Don\'t overload the racks.',
      },
      leak: {
        t: 'Water or steam leaking',
        s: ['gasket', 'drain', 'pump'],
        u: 'A torn gasket or a blocked drain.',
        c: 'Is the door closing fully on the gasket?',
      },
      probe: {
        t: 'Core probe error',
        s: ['probe', 'board'],
        u: 'A damaged probe cable or tip.',
        c: 'Look for a kink or burn on the cable.',
      },
    },
  },
};
