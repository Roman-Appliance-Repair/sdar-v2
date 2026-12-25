// Commercial gas flat-top griddle with snap-action thermostat valves and a standing pilot (the common
// restaurant griddle layout). Two generated pictures: the griddle on the line (served x 20–1010, y 170–1000)
// and underneath with the front panel off (1200 grid, served x 60–1170, y 80–760). Prices from
// /commercial/griddle-repair/ (hub price table); $120 commercial diagnostic.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const griddle: CutawayData = {
  slug: 'griddle',
  scope: 'grd',
  imgPrefix: 'griddle',
  figLabel: 'FIG. 01 · Commercial gas griddle: on the line, and underneath with the front panel off',
  views: [
    {
      key: 'top', label: 'On the line',
      alt: 'A stainless commercial gas flat-top griddle on a restaurant line: the polished steel cooking plate, back and side splash guards, the grease drain hole at the front of the plate, the grease drawer pulled out at the left, and three thermostat knobs with a pilot access hole on the front panel.',
      baseImage: '/images/guides/griddle/cutaway-top',
      baseSize: [1485, 1245],
      viewBox: [20, 170, 990, 830],
      hidden: [
        { id: 'pHeat', d: 'M500,560 C520,500 540,450 560,400' },
        { id: 'pGrease', d: 'M650,615 C500,600 350,590 230,600' },
      ],
      flows: [
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
        { id: 'fGrease', cls: 'vent', href: 'pGrease' },
      ],
      shapes: [
        '<polygon data-part="splash" points="110,250 390,185 1000,250 1000,330 862,378 398,298 175,428 110,420"/>',
        '<polygon data-part="plate" points="175,428 398,298 862,378 800,600"/>',
        '<polygon data-part="trough" points="620,598 700,598 700,640 620,640"/>',
        '<polygon data-part="drawer" points="30,530 320,560 320,660 230,730 30,640"/>',
        '<polygon data-part="knobs" points="362,612 662,690 662,778 362,690"/>',
        '<polygon data-part="pilothole" points="548,688 584,688 584,726 548,726"/>',
      ].join('\n'),
      anchor: {
        splash: [700, 270], plate: [520, 460], trough: [660, 619], drawer: [150, 610], knobs: [500, 690], pilothole: [566, 707],
      },
    },
    {
      key: 'under', label: 'Panel off',
      alt: 'Underneath a commercial gas griddle with the front panel off: three straight burners with blue flames under the steel plate, a pilot flame with its thermocouple, the brass gas manifold along the front with a shutoff, two thermostat valves with dials, their copper capillary tubes running back to the plate, and the gas regulator at the left.',
      baseImage: '/images/guides/griddle/cutaway-under',
      baseSize: [1665, 1020],
      viewBox: [60, 80, 1110, 680],
      hidden: [
        { id: 'pGas', d: 'M110,615 C300,615 600,615 820,615 C850,600 860,560 860,520' },
        { id: 'pFlame', d: 'M380,500 C400,440 420,400 440,360' },
      ],
      flows: [
        { id: 'fGas', cls: 'cold', href: 'pGas' },
        { id: 'fFlame', cls: 'hot', href: 'pFlame' },
      ],
      shapes: [
        '<polygon data-part="burners" points="320,350 920,350 920,520 320,520"/>',
        '<polygon data-part="capillary" points="850,330 1045,330 1045,575 850,575"/>',
        '<polygon data-part="pilot" points="505,480 548,480 548,585 505,585"/>',
        '<polygon data-part="thermocouple" points="448,500 500,500 500,600 448,600"/>',
        '<polygon data-part="manifold" points="240,592 810,592 810,650 240,650"/>',
        '<polygon data-part="tvalves" points="812,572 1045,572 1045,685 812,685"/>',
        '<polygon data-part="regulator" points="95,448 255,448 255,565 95,565"/>',
        '<polygon data-part="shutoff" points="255,645 352,645 352,685 255,685"/>',
      ].join('\n'),
      anchor: {
        burners: [620, 435], capillary: [948, 450], pilot: [526, 532], thermocouple: [474, 550], manifold: [525, 621], tvalves: [928, 628],
        regulator: [175, 506], shutoff: [303, 665],
      },
    },
  ],
  controls: { start: 'Fire it', steam: 'Cold spots or won\'t heat', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Gas' },
    { cls: 'h', text: 'Heat' },
    { cls: 'v', text: 'Grease' },
  ],
  idle: 'Tap any part on either picture, or fire it and follow the gas from the regulator to the burners and the heat up into the plate.',
  lead: 'Two walk-throughs: how a griddle holds an even 350 degrees across the plate, and the order our techs check one with cold spots or a dead zone.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether staff can check it or it needs a technician. Turn on the years-later mode to see three parts after years on a busy line.',
  },
  scale: {
    part: 'plate',
    on: 'Years-later mode: tap the plate, the grease drawer or the thermocouple to see good next to years of service.',
    off: 'Back to a well-kept griddle.',
  },
  negParts: ['plate', 'drawer', 'thermocouple'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    plate: 'Carbon, pitting and a heat-warped zone. Food sticks and cooks unevenly.',
    drawer: 'An overflowing grease drawer. Smoke, flare-ups and a fire risk.',
    thermocouple: 'A worn thermocouple. The pilot drops out mid-service.',
  },
  parts: {
    plate: {
      c: 'Cooking · staff can check',
      n: 'Griddle plate',
      b: 'Thick steel that stores and spreads the burner heat.',
      w: 'Carbon and warping make cold and hot spots.',
    },
    splash: {
      c: 'Body · staff can check',
      n: 'Splash guards',
      b: 'Keep grease off the wall and the next station.',
      w: 'Loose guards let grease run behind the griddle.',
    },
    trough: {
      c: 'Grease · staff can check',
      n: 'Grease drain',
      b: 'Scraped grease goes down here to the drawer.',
      w: 'Clogged: grease pools on the plate. Clearing $200 to $340.',
    },
    drawer: {
      c: 'Grease · staff can check',
      n: 'Grease drawer',
      b: 'Collects the grease from the trough.',
      w: 'Empty it every shift. Full drawers smoke and flare.',
    },
    knobs: {
      c: 'Controls · staff can check',
      n: 'Thermostat knobs',
      b: 'One per zone; each sets that burner\'s temperature.',
      w: 'Zone off by 25 degrees or more: calibration, $290 to $440.',
    },
    pilothole: {
      c: 'Ignition · staff can check',
      n: 'Pilot access',
      b: 'Where the pilot is lit and checked.',
      w: 'Relight per the label inside the panel.',
    },
    burners: {
      c: 'Heat · technician',
      n: 'Burners',
      b: 'One per zone, front to back under the plate.',
      w: 'Grease and carbon clog the ports. Cleaning $180 to $290 each.',
    },
    capillary: {
      c: 'Controls · technician',
      n: 'Capillary bulbs',
      b: 'Sense the plate temperature for each thermostat.',
      w: 'Loose from the plate: the zone overheats.',
    },
    pilot: {
      c: 'Ignition · technician',
      n: 'Pilot',
      b: 'A standing flame that lights the burners.',
      w: 'Grease clogs it; the flame goes weak. Igniter on spark models $260 to $440.',
    },
    thermocouple: {
      c: 'Safety · technician',
      n: 'Thermocouple',
      b: 'Proves the pilot is lit so gas can flow.',
      w: 'Worn: the pilot won\'t hold. $220 to $340.',
    },
    manifold: {
      c: 'Gas · technician',
      n: 'Gas manifold',
      b: 'Feeds gas to every zone\'s valve.',
      w: 'Leak-tested after any work.',
    },
    tvalves: {
      c: 'Controls · technician',
      n: 'Thermostat valves',
      b: 'Open and throttle the gas to hold each zone.',
      w: 'Stuck or drifting. Replacement $440 to $720 per zone.',
    },
    regulator: {
      c: 'Gas · technician',
      n: 'Gas regulator',
      b: 'Holds the gas at the right pressure.',
      w: 'Low pressure: every zone runs weak.',
    },
    shutoff: {
      c: 'Gas · staff can check',
      n: 'Gas shutoff',
      b: 'Closes the gas to the griddle.',
      w: 'Handle in line with the pipe means open.',
    },
  },
  brew: [
    {
      t: `Gas through the ${t('shutoff', 'shutoff')} and ${t('regulator', 'regulator')} fills the ${t('manifold', 'manifold')}; the ${t('pilot', 'pilot')} burns.`,
      glow: ['pilot'], cool: ['shutoff', 'regulator', 'manifold'], flows: ['fGas'], view: 'under',
      s: 'The thermocouple keeps it safe.',
    },
    {
      t: `Each ${t('tvalves', 'thermostat valve')} sends gas to its ${t('burners', 'burner')}.`,
      sc: 'Clogged ports leave a cold stripe.',
      glow: ['burners'], cool: ['tvalves'], flows: ['fFlame'], view: 'under',
      s: 'One burner per zone.',
    },
    {
      t: `The ${t('plate', 'plate')} soaks up the heat; the ${t('knobs', 'knobs')} set each zone.`,
      sc: 'Carbon and warping: uneven plate.',
      glow: ['plate'], cool: ['knobs'], flows: ['fHeat'], view: 'top',
      s: 'Hot zone, cooler zone, holding zone.',
    },
    {
      t: `Grease goes down the ${t('trough', 'drain')} to the ${t('drawer', 'drawer')}.`,
      sc: 'An overflowing drawer smokes.',
      cool: ['trough', 'drawer'], flows: ['fGrease'], view: 'top',
      s: 'Empty it every shift.',
    },
  ],
  steam: [
    {
      t: `Dead zone: first the ${t('pilot', 'pilot')} and ${t('thermocouple', 'thermocouple')}.`,
      glow: ['pilot', 'thermocouple'], view: 'under',
      s: 'All zones dead usually means the pilot.',
    },
    {
      t: `One zone cold: its ${t('burners', 'burner')} and ${t('tvalves', 'valve')}.`,
      glow: ['burners', 'tvalves'], view: 'under',
      s: 'Clogged ports or a stuck valve.',
    },
    {
      t: `Zone too hot: the ${t('capillary', 'capillary bulb')} and calibration.`,
      glow: ['capillary', 'tvalves'], view: 'under',
      s: 'Checked with a surface thermometer.',
    },
    {
      t: `Last the ${t('plate', 'plate')} itself.`,
      glow: ['plate'], view: 'top',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Even heat zone by zone. Tap any part, or see how we check one with cold spots.',
    brewsc: 'That is a griddle after years on the line. Turn the mode off to compare.',
    steam: 'Pilot, burner and valve, capillary, then the plate. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your griddle is doing. Red is what we check first, blue is next.',
    items: {
      dead: {
        t: 'Whole griddle won\'t light',
        s: ['pilot', 'thermocouple'],
        u: 'The pilot is out or won\'t hold.',
        c: 'Check the shutoff is open and relight per the label.',
      },
      cold: {
        t: 'One zone cold',
        s: ['burners', 'tvalves'],
        u: 'Clogged burner ports or a stuck valve.',
        c: 'Turn that knob up and look under for flame.',
      },
      hot: {
        t: 'One zone too hot',
        s: ['capillary', 'tvalves'],
        u: 'A capillary bulb loose from the plate, or drift.',
        c: 'Compare zones with a surface thermometer.',
      },
      uneven: {
        t: 'Hot and cold spots',
        s: ['plate', 'burners'],
        u: 'Carbon, a warped plate or weak burners.',
        c: 'Scrape and season the plate, then retest.',
      },
      smoke: {
        t: 'Smoking, grease on the plate',
        s: ['trough', 'drawer'],
        u: 'A clogged drain or a full drawer.',
        c: 'Empty the drawer and clear the drain hole.',
      },
      gas: {
        t: 'Smell gas',
        s: ['manifold', 'regulator', 'tvalves'],
        u: 'A leak at a joint, the regulator or a valve.',
        c: 'Shut the gas and call. No flame near it.',
      },
    },
  },
};
