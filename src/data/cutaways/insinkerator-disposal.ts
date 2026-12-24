// InSinkErator garbage disposal (continuous-feed, under-sink; Badger and Evolution families). Three generated
// pictures: the unit under a farmhouse sink (served x 110–910, y 290–950), the same kind of unit cut in half
// (served x 230–810, y 40–1000: splash guard, mounting clamps, flywheel with two lugs, grind ring, discharge,
// seal, motor windings, capacitor, bearings, reset button) and the underside (served x 120–1000, y 20–1010:
// reset button, hex socket, electrical cover, the hex wrench). Facts and prices from
// services/garbage-disposal-repair and its jammed / leaking / not-working sub pages. Logos left as generated
// (owner ruling 2026-12-24).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const insinkeratorDisposal: CutawayData = {
  slug: 'insinkerator-disposal',
  scope: 'isd',
  imgPrefix: 'insinkerator-disposal',
  figLabel: 'FIG. 01 · InSinkErator disposal: under the sink, cut in half, and from below',
  views: [
    {
      key: 'under', label: 'Under the sink',
      alt: 'Open white sink base cabinet under a farmhouse sink: a black and silver garbage disposal hanging from a silver mounting ring, a ribbed black dishwasher hose clamped to the inlet near its top, a black discharge elbow from its side into a white PVC P-trap and the wall drain, a red reset button on its lower body, and its cord plugged into an outlet on the cabinet wall.',
      baseImage: '/images/guides/insinkerator-disposal/cutaway-under',
      baseSize: [1200, 990],
      viewBox: [110, 290, 800, 660],
      hidden: [
        { id: 'pWater', d: 'M615,300 C615,330 615,360 615,400' },
        { id: 'pOut', d: 'M505,545 C470,545 455,560 455,600 C455,700 400,760 330,700 C310,660 320,610 330,600' },
        { id: 'pDish', d: 'M340,540 C330,470 380,425 500,428' },
      ],
      flows: [
        { id: 'fWater', cls: 'cold', href: 'pWater' },
        { id: 'fOut', cls: 'vent', href: 'pOut' },
        { id: 'fDish', cls: 'vent', href: 'pDish' },
      ],
      shapes: [
        '<polygon data-part="mount" points="530,330 702,330 702,402 530,402"/>',
        '<polygon data-part="housing" points="505,405 722,405 722,720 505,720"/>',
        '<polygon data-part="dwhose" points="330,410 512,410 512,448 382,448 365,560 330,560"/>',
        '<polygon data-part="discharge" points="432,500 512,500 512,592 432,592"/>',
        '<polygon data-part="ptrap" points="295,560 495,560 495,765 295,765"/>',
        '<polygon data-part="power" points="722,405 798,405 798,525 722,525"/>',
        '<polygon data-part="reset" points="600,668 642,668 642,702 600,702"/>',
      ].join('\n'),
      anchor: {
        mount: [615, 366], housing: [612, 600], dwhose: [350, 470], discharge: [470, 545], ptrap: [400, 700], power: [760, 465], reset: [621, 685],
      },
    },
    {
      key: 'inside', label: 'Inside',
      alt: 'A black and silver garbage disposal cut in half: a black rubber splash guard and metal mounting clamps at the top, a grinding chamber with a round stainless flywheel carrying two swiveling lugs inside a toothed grind ring, a side discharge port, a seal under the chamber, the motor with copper windings, the shaft bearings, a cylindrical start capacitor and a red reset button in the bottom plate.',
      baseImage: '/images/guides/insinkerator-disposal/cutaway-inside',
      baseSize: [870, 1440],
      viewBox: [230, 40, 580, 960],
      hidden: [
        { id: 'pIn', d: 'M512,80 C512,200 512,300 512,400' },
        { id: 'pOutI', d: 'M640,520 C690,520 730,520 790,520' },
        { id: 'pDrive', d: 'M512,890 C512,760 512,620 512,470' },
      ],
      flows: [
        { id: 'fIn', cls: 'cold', href: 'pIn' },
        { id: 'fOutI', cls: 'vent', href: 'pOutI' },
        { id: 'fDrive', cls: 'hot', href: 'pDrive' },
      ],
      shapes: [
        '<polygon data-part="splash" points="375,60 655,60 640,230 430,230"/>',
        '<polygon data-part="mount" points="320,100 430,100 430,245 320,245"/>',
        '<polygon data-part="mount" points="590,100 702,100 702,245 590,245"/>',
        '<polygon data-part="flywheel" points="385,400 665,400 665,515 385,515"/>',
        '<polygon data-part="lugs" points="398,398 478,398 478,440 398,440"/>',
        '<polygon data-part="lugs" points="552,440 642,440 642,482 552,482"/>',
        '<polygon data-part="grindring" points="365,515 672,515 672,585 365,585"/>',
        '<polygon data-part="discharge" points="672,440 772,440 772,600 672,600"/>',
        '<polygon data-part="seal" points="355,585 690,585 690,628 355,628"/>',
        '<polygon data-part="motor" points="400,630 650,630 650,780 400,780"/>',
        '<polygon data-part="bearing" points="470,780 560,780 560,898 470,898"/>',
        '<polygon data-part="capacitor" points="570,800 652,800 652,885 570,885"/>',
        '<polygon data-part="reset" points="478,898 546,898 546,942 478,942"/>',
      ].join('\n'),
      anchor: {
        splash: [515, 140], mount: [370, 170], flywheel: [520, 470], lugs: [438, 418], grindring: [520, 552], discharge: [722, 520], seal: [520, 606], motor: [525, 705], bearing: [515, 840], capacitor: [611, 842], reset: [512, 920],
      },
    },
    {
      key: 'bottom', label: 'From below',
      alt: 'The underside of a black garbage disposal under a sink: a red square reset button near the edge, a hex socket in the center, a black electrical cover plate where the cord enters, and a silver L-shaped hex wrench lying on the cabinet floor below.',
      baseImage: '/images/guides/insinkerator-disposal/cutaway-bottom',
      baseSize: [1320, 1455],
      viewBox: [120, 20, 880, 970],
      hidden: [
        { id: 'pTurn', d: 'M555,443 C555,410 530,398 505,400 C475,405 465,440 475,465' },
      ],
      flows: [
        { id: 'fTurn', cls: 'hot', href: 'pTurn' },
      ],
      shapes: [
        '<polygon data-part="housing" points="180,110 840,110 840,760 180,760"/>',
        '<polygon data-part="reset" points="592,222 702,222 702,322 592,322"/>',
        '<polygon data-part="hex" points="460,395 560,395 560,492 460,492"/>',
        '<polygon data-part="elec" points="500,440 768,440 768,706 500,706"/>',
        '<polygon data-part="wrench" points="255,882 528,882 528,978 255,978"/>',
      ].join('\n'),
      anchor: {
        housing: [300, 600], reset: [647, 272], hex: [510, 443], elec: [640, 600], wrench: [390, 930],
      },
    },
  ],
  controls: { start: 'Run it', steam: 'Hums or dead', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Water and food in' },
    { cls: 'v', text: 'Waste out to the drain' },
    { cls: 'h', text: 'Motor drive' },
  ],
  idle: 'Tap any part on any of the three pictures, or run it and follow the food from the sink, past the lugs and out to the drain.',
  lead: 'Two walk-throughs: how an InSinkErator grinds and drains, and what to do when it hums or does nothing at all.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can deal with it yourself or it needs a technician. Turn on the years-later mode to see four parts after years of use.',
  },
  scale: {
    part: 'lugs',
    on: 'Years-later mode: tap the impeller lugs, the mounting ring, the housing or the dishwasher hose to see good next to years of use.',
    off: 'Back to a well-kept disposal.',
  },
  negParts: ['lugs', 'mount', 'housing', 'dwhose'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    lugs: 'A lug snapped off by a spoon, a pit wedged in the ring, scale on the plate. It rattles and grinds slowly.',
    mount: 'The flange seal gone: water runs down the body from the top. A re-seal, not a new disposal.',
    housing: 'A cracked bottom housing dripping onto the cabinet floor. There is no repair for this one.',
    dwhose: 'A hardened hose and a rusted clamp at the dishwasher inlet. Usually the cheapest leak to fix.',
  },
  parts: {
    splash: {
      c: 'Inlet · you can check',
      n: 'Splash guard',
      b: 'The rubber baffle in the sink opening. Keeps food in and water from spraying back.',
      w: 'A dropped spoon hides right under it. Pull things out with tongs, never your hand.',
    },
    mount: {
      c: 'Mounting · technician',
      n: 'Sink flange and mounting ring',
      b: 'Holds the disposal to the sink and seals the joint with putty or a rubber gasket.',
      w: 'Water running down from the top: the seal, typically at 5 to 10 years. Re-seal $145 to $245.',
    },
    housing: {
      c: 'Body · technician',
      n: 'Housing',
      b: 'The body around the grinding chamber and the motor.',
      w: 'A drip from the bottom of the body is a cracked housing, typically year 7+. Replacement only, $345 to $785 installed.',
    },
    dwhose: {
      c: 'Plumbing · you can check',
      n: 'Dishwasher drain hose',
      b: 'The dishwasher drains into a small port on the side of the disposal.',
      w: 'The clamp loosens or the rubber hardens. Usually around $125 to fix.',
    },
    discharge: {
      c: 'Plumbing · you can check',
      n: 'Discharge outlet',
      b: 'Where the ground-up waste leaves the side of the disposal.',
      w: 'A drip at this joint is a dried gasket, one of the cheapest leaks.',
    },
    ptrap: {
      c: 'Plumbing · plumber',
      n: 'P-trap and drain',
      b: 'The pipe that carries the waste into the wall drain.',
      w: 'A slip-joint drip we fix, $125 to $185. A clogged drain line in the wall is a plumber\'s job, and we\'ll say so before charging anything.',
    },
    power: {
      c: 'Power · you can check',
      n: 'Outlet or hard wiring',
      b: 'Most disposals plug in under the sink, switched from the wall.',
      w: 'Dead disposal: check the breaker. A failed wall switch is rare but happens.',
    },
    flywheel: {
      c: 'Grinding · technician',
      n: 'Flywheel turntable',
      b: 'The plate the motor spins. Food sits on it and gets thrown outward.',
      w: 'Humming without spinning means it\'s locked by a jam. A damaged flywheel runs $245 to $345.',
    },
    lugs: {
      c: 'Grinding · technician',
      n: 'Impeller lugs',
      b: 'Two swiveling lugs on the plate that fling food against the grind ring. They aren\'t blades.',
      w: 'They snap off on silverware or pits; then it rattles and drains slowly. Replacement $185 to $285.',
    },
    grindring: {
      c: 'Grinding · technician',
      n: 'Grind ring',
      b: 'The toothed ring around the plate that shreds what the lugs throw at it.',
      w: 'Hard-water scale and grease build up here and slow the grinding. Run cold water, never hot.',
    },
    seal: {
      c: 'Body · technician',
      n: 'Motor seal',
      b: 'Keeps the water in the chamber away from the motor below.',
      w: 'When it lets go, water reaches the motor and the housing; that\'s usually the end of the unit.',
    },
    motor: {
      c: 'Motor · technician',
      n: 'Motor',
      b: 'Spins the flywheel. 1/2 HP is the most common size in Southern California homes.',
      w: 'Shorted windings, often year 8+ on cheaper units: silent, trips at once, sometimes a burning smell. At that age replacement beats repair.',
    },
    capacitor: {
      c: 'Motor · technician',
      n: 'Start capacitor',
      b: 'Gives the motor the kick it needs to start against the load of the flywheel.',
      w: 'Flywheel turns freely but it still hums: the capacitor, typically at 5 to 8 years. $145 to $185.',
    },
    bearing: {
      c: 'Motor · technician',
      n: 'Motor bearings',
      b: 'Carry the motor shaft.',
      w: 'Worn bearings add friction, so the overload keeps tripping.',
    },
    reset: {
      c: 'Controls · you can check',
      n: 'Reset button',
      b: 'A small red button on the bottom. A thermal overload that cuts power when the motor strains.',
      w: 'Dead disposal: press it first. About 40% of our not-working calls end here. If it keeps tripping, stop resetting and call.',
    },
    hex: {
      c: 'Controls · you can check',
      n: 'Hex socket',
      b: 'Dead center on the bottom. It turns the flywheel by hand.',
      w: 'Power off, 1/4-inch hex wrench in, work it back and forth. Clears about 90% of jams.',
    },
    elec: {
      c: 'Power · technician',
      n: 'Electrical cover plate',
      b: 'Where the cord or the house wiring connects.',
      w: 'Leave it closed. Wiring work belongs to a technician.',
    },
    wrench: {
      c: 'Tool · you can use',
      n: 'Hex wrench',
      b: 'The 1/4-inch wrench that came with the disposal. Any 1/4-inch Allen wrench fits.',
      w: 'Keep it taped inside the cabinet so it\'s there when you need it.',
    },
  },
  brew: [
    {
      t: `Cold water on, switch on: food drops past the ${t('splash', 'splash guard')} into the chamber.`,
      cool: ['power', 'mount'], flows: ['fWater'], view: 'under',
      s: 'Cold, not hot: hot water melts grease into the trap.',
    },
    {
      t: `The ${t('motor', 'motor')} spins the ${t('flywheel', 'flywheel')}; the ${t('lugs', 'lugs')} fling food against the ${t('grindring', 'grind ring')}.`,
      sc: 'A lug gone: it rattles and grinds slowly.',
      glow: ['motor'], cool: ['flywheel', 'lugs', 'grindring'], flows: ['fDrive', 'fIn'], view: 'inside',
      s: 'The start capacitor gives it the kick to get going.',
    },
    {
      t: `If it strains, the ${t('reset', 'reset button')} pops and cuts power.`,
      cool: ['reset'], view: 'bottom',
      s: 'A safety, not a fault.',
    },
    {
      t: `The slurry leaves through the ${t('discharge', 'discharge')} into the ${t('ptrap', 'P-trap')}; the dishwasher drains in through its ${t('dwhose', 'hose')}.`,
      sc: 'A hardened hose or dried gasket: a drip under the sink.',
      cool: ['discharge', 'ptrap', 'dwhose'], flows: ['fOut', 'fDish'], view: 'under',
      s: 'Keep the water running a few seconds after the grinding stops.',
    },
    {
      t: `The ${t('seal', 'seal')} keeps water off the motor and the ${t('mount', 'mounting ring')} keeps it on the sink.`,
      sc: 'A failed flange seal: water down the body.',
      cool: ['seal', 'mount'], flows: ['fOutI'], view: 'inside',
      s: 'Where it leaks tells us almost everything.',
    },
  ],
  steam: [
    {
      t: `Hums but won't spin: the ${t('flywheel', 'flywheel')} is jammed. Switch it off right away.`,
      glow: ['flywheel', 'lugs'], view: 'inside',
      s: 'Running it locked burns out the motor.',
    },
    {
      t: `Power off. Put the ${t('wrench', 'hex wrench')} in the ${t('hex', 'socket')} and work it back and forth.`,
      cool: ['wrench', 'hex'], flows: ['fTurn'], view: 'bottom',
      s: 'About 90% of jams free up here. Fish out loose objects with tongs.',
    },
    {
      t: `Press the ${t('reset', 'reset button')}, power back on, run cold water.`,
      cool: ['reset'], view: 'bottom',
      s: 'Dead and silent? Reset, then the breaker, then the wall switch.',
    },
    {
      t: `Flywheel free but still humming: the ${t('capacitor', 'start capacitor')} or the ${t('motor', 'windings')}.`,
      glow: ['capacitor', 'motor'], view: 'inside',
      s: 'A capacitor is $145 to $185; a dead motor at year 8+ means a new disposal.',
    },
    {
      t: `Rattles after the jam clears? A ${t('lugs', 'lug')} broke off.`,
      glow: ['lugs'], view: 'inside',
      s: 'Lug replacement $185 to $285.',
    },
  ],
  done: {
    brew: 'Ground, drained and sealed. Tap any part, or see what to do when it hums.',
    brewsc: 'That is a disposal after years of pits, spoons and hard water. Turn the mode off to compare.',
    steam: 'Wrench, reset, breaker, then the capacitor and motor: the free checks first. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your InSinkErator is doing. Red is what we check first, blue is next.',
    items: {
      hums: {
        t: 'Hums, won\'t spin',
        s: ['flywheel', 'hex', 'capacitor', 'motor'],
        u: 'A jam most of the time. With a free flywheel: the start capacitor.',
        c: 'Power off, hex wrench in the bottom socket, then reset.',
      },
      dead: {
        t: 'Completely dead',
        s: ['reset', 'power', 'motor', 'capacitor'],
        u: 'The reset button, the breaker, the wall switch, then the motor.',
        c: 'Press reset and check the breaker.',
      },
      trips: {
        t: 'Keeps tripping',
        s: ['reset', 'motor', 'bearing'],
        u: 'A motor or bearings straining.',
        c: 'Stop resetting it over and over; it burns the motor out faster.',
      },
      leaktop: {
        t: 'Leaks from the top',
        s: ['mount'],
        u: 'The sink flange seal.',
        c: 'Put a pan under it and don\'t use the sink.',
      },
      leakside: {
        t: 'Leaks from the side',
        s: ['dwhose', 'discharge', 'ptrap'],
        u: 'The dishwasher hose, the discharge gasket or the P-trap joint.',
        c: 'Run water and watch which joint drips.',
      },
      leakbottom: {
        t: 'Drips from the bottom',
        s: ['housing', 'seal'],
        u: 'A cracked housing. Replacement only.',
        c: 'Unplug it and keep the cabinet floor dry.',
      },
      rattle: {
        t: 'Rattles or grinds slowly',
        s: ['lugs', 'grindring', 'splash'],
        u: 'Something still inside, or a broken lug.',
        c: 'Power off, look in with a flashlight, use tongs.',
      },
      smell: {
        t: 'Smells or drains slowly',
        s: ['grindring', 'ptrap'],
        u: 'Grease and scale in the chamber, or a slow trap.',
        c: 'Grind with cold water and let it run after.',
      },
    },
  },
};
