// Household garbage disposal (continuous-feed, under-sink). Three generated pictures with no brand
// marks: the unit installed under the sink (served x 130–920, y 10–840), the same kind of unit cut
// in half (served x 220–840, y 0–990: splash guard, mounting clamps, flywheel turntable with two
// impeller lugs, grind ring, side discharge, seal, motor windings, start capacitor, bearings, reset
// button and hex socket) and the underside (served x 100–980, y 40–1000: reset button, hex socket,
// electrical cover plate, the hex wrench). Facts and prices from services/garbage-disposal-repair
// and its jammed / leaking / not-working sub pages.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const garbageDisposal: CutawayData = {
  slug: 'garbage-disposal',
  scope: 'gds',
  imgPrefix: 'garbage-disposal',
  figLabel: 'FIG. 01 · Garbage disposal: under the sink, cut in half, and from below',
  views: [
    {
      key: 'under', label: 'Under the sink',
      alt: 'Open sink base cabinet with a dark gray garbage disposal hanging from a metal mounting ring under a stainless sink: a black dishwasher drain hose clamped to a small port on its upper side, a white PVC discharge elbow from its side into a P-trap and the wall drain, and its power cord plugged into an outlet inside the cabinet.',
      baseImage: '/images/guides/garbage-disposal/cutaway-under',
      baseSize: [1185, 1245],
      viewBox: [130, 10, 790, 830],
      hidden: [
        { id: 'pWater', d: 'M515,230 C515,300 515,400 515,470' },
        { id: 'pOut', d: 'M560,480 C640,470 690,480 690,560 C690,700 760,720 780,600 C800,540 860,530 890,530' },
        { id: 'pDish', d: 'M195,240 C195,330 260,370 430,370' },
      ],
      flows: [
        { id: 'fWater', cls: 'cold', href: 'pWater' },
        { id: 'fOut', cls: 'vent', href: 'pOut' },
        { id: 'fDish', cls: 'vent', href: 'pDish' },
      ],
      shapes: [
        '<polygon data-part="housing" points="410,330 618,330 618,675 410,675"/>',
        '<polygon data-part="mount" points="425,245 605,245 605,330 425,330"/>',
        '<polygon data-part="dwhose" points="175,225 212,225 225,342 445,342 448,398 210,398 175,360"/>',
        '<polygon data-part="discharge" points="600,445 722,445 722,560 600,560"/>',
        '<polygon data-part="ptrap" points="650,560 895,500 895,560 805,572 805,715 650,715"/>',
        '<polygon data-part="power" points="272,440 350,440 350,572 272,572"/>',
      ].join('\n'),
      anchor: {
        housing: [514, 560], mount: [515, 288], dwhose: [330, 370], discharge: [661, 502], ptrap: [730, 650], power: [311, 506],
      },
    },
    {
      key: 'inside', label: 'Inside',
      alt: 'A garbage disposal cut in half: a black rubber splash guard and metal mounting clamps at the top, a grinding chamber with a round metal turntable carrying two swiveling impeller lugs inside a toothed stainless grind ring, a side discharge port, a seal under the chamber, then the motor with copper windings, a cylindrical start capacitor beside it, the shaft bearings, and a red reset button and a hex socket in the bottom plate.',
      baseImage: '/images/guides/garbage-disposal/cutaway-inside',
      baseSize: [930, 1485],
      viewBox: [220, 0, 620, 990],
      hidden: [
        { id: 'pIn', d: 'M512,70 C512,200 512,300 512,370' },
        { id: 'pOutI', d: 'M640,440 C700,450 760,460 830,460' },
        { id: 'pDrive', d: 'M512,850 C512,700 512,560 512,420' },
      ],
      flows: [
        { id: 'fIn', cls: 'cold', href: 'pIn' },
        { id: 'fOutI', cls: 'vent', href: 'pOutI' },
        { id: 'fDrive', cls: 'hot', href: 'pDrive' },
      ],
      shapes: [
        '<polygon data-part="splash" points="345,48 665,48 650,200 400,200"/>',
        '<polygon data-part="mount" points="320,90 395,90 395,195 320,195"/>',
        '<polygon data-part="mount" points="615,90 700,90 700,200 615,200"/>',
        '<polygon data-part="flywheel" points="350,360 660,360 660,455 350,455"/>',
        '<polygon data-part="lugs" points="378,385 448,385 448,435 378,435"/>',
        '<polygon data-part="lugs" points="560,335 632,335 632,395 560,395"/>',
        '<polygon data-part="grindring" points="300,455 720,455 720,535 300,535"/>',
        '<polygon data-part="discharge" points="712,385 832,385 832,535 712,535"/>',
        '<polygon data-part="seal" points="270,545 770,545 770,598 270,598"/>',
        '<polygon data-part="motor" points="380,610 615,610 615,760 380,760"/>',
        '<polygon data-part="capacitor" points="622,612 722,612 722,835 622,835"/>',
        '<polygon data-part="bearing" points="465,760 565,760 565,850 465,850"/>',
        '<polygon data-part="reset" points="378,898 420,898 420,945 378,945"/>',
        '<polygon data-part="hex" points="475,885 545,885 545,955 475,955"/>',
      ].join('\n'),
      anchor: {
        splash: [505, 120], mount: [357, 142], flywheel: [505, 410], lugs: [596, 365], grindring: [510, 495],
        discharge: [772, 460], seal: [520, 571], motor: [497, 685], capacitor: [672, 723], bearing: [515, 805],
        reset: [399, 921], hex: [510, 920],
      },
    },
    {
      key: 'bottom', label: 'From below',
      alt: 'Underside of a dark gray garbage disposal under a sink: a small red reset button near the edge, a hex socket in the center, a metal electrical cover plate where the power cord enters, and a hex Allen wrench lying on the cabinet floor below.',
      baseImage: '/images/guides/garbage-disposal/cutaway-bottom',
      baseSize: [1320, 1440],
      viewBox: [100, 40, 880, 960],
      hidden: [
        { id: 'pTurn', d: 'M560,505 C560,470 530,450 500,455 C470,460 460,500 470,520' },
      ],
      flows: [
        { id: 'fTurn', cls: 'hot', href: 'pTurn' },
      ],
      shapes: [
        '<polygon data-part="housing" points="190,240 860,240 860,640 790,730 560,770 330,730 200,620"/>',
        '<polygon data-part="reset" points="322,330 425,330 425,428 322,428"/>',
        '<polygon data-part="hex" points="468,458 560,458 560,552 468,552"/>',
        '<polygon data-part="elec" points="545,515 735,515 735,680 545,680"/>',
        '<polygon data-part="wrench" points="410,875 700,875 700,968 410,968"/>',
      ].join('\n'),
      anchor: {
        housing: [300, 600], reset: [373, 379], hex: [514, 505], elec: [640, 597], wrench: [555, 921],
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
  lead: 'Two walk-throughs: how a disposal grinds and drains, and what to do when it hums or does nothing at all.',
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
      cool: ['splash', 'power'], flows: ['fWater'], view: 'under',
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
    label: 'FIG. 02 · Pick what your disposal is doing. Red is what we check first, blue is next.',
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
