// Wolf 36-inch induction cooktop (ICBCT / Freedom-style transitional). Two generated pictures: the cooktop
// in a quartz counter with a pan on one zone (1024 grid, served x 10–1010, y 240–800) and the chassis with the
// glass lifted off (1200 grid, served x 20–1110, y 30–830). Prices from /brands/wolf-cooktop-repair/;
// $89 diagnostic. Wolf is a Sub-Zero Group brand, cooking only.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const wolfInduction: CutawayData = {
  slug: 'wolf-induction',
  scope: 'wfi',
  imgPrefix: 'wolf-induction',
  figLabel: 'FIG. 01 · Wolf 36-inch induction cooktop: installed with a pan on, and the chassis with the glass lifted off',
  views: [
    {
      key: 'top', label: 'Installed',
      alt: 'A 36-inch black glass induction cooktop set into a white quartz counter: five printed cooking zone rings, a stainless pan on the front left zone, and a touch control strip with small white digits and slider bars along the front edge.',
      baseImage: '/images/guides/wolf-induction/cutaway-top',
      baseSize: [1500, 840],
      viewBox: [10, 240, 1000, 560],
      hidden: [
        { id: 'pHeat', d: 'M260,460 C260,430 260,400 260,370' },
      ],
      flows: [
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
      ],
      shapes: [
        '<polygon data-part="glass" points="40,465 345,262 1000,458 775,772"/>',
        '<polygon data-part="zone" points="430,365 660,365 660,495 430,495"/>',
        '<polygon data-part="zone" points="585,502 818,502 818,648 585,648"/>',
        '<polygon data-part="zone" points="740,428 895,428 895,518 740,518"/>',
        '<polygon data-part="pan" points="15,300 352,300 352,470 15,470"/>',
        '<polygon data-part="touch" points="228,505 300,505 548,622 542,652 470,652 228,538"/>',
      ].join('\n'),
      anchor: {
        glass: [700, 560], zone: [545, 430], pan: [255, 390], touch: [390, 575],
      },
    },
    {
      key: 'inside', label: 'Glass off',
      alt: 'The inside of an induction cooktop with the black glass top lifted off: flat round copper coils on grey pads in white holders with a small temperature sensor at each centre, two green inverter power boards with heatsinks and capacitors, a black cooling fan at the back, a flat ribbon cable to the front touch control board, and a terminal block with the power wires.',
      baseImage: '/images/guides/wolf-induction/cutaway-inside',
      baseSize: [1635, 1200],
      viewBox: [20, 30, 1090, 800],
      hidden: [
        { id: 'pAir', d: 'M755,240 C800,280 860,320 900,360' },
        { id: 'pPow', d: 'M880,740 C900,650 920,560 920,470' },
      ],
      flows: [
        { id: 'fAir', cls: 'vent', href: 'pAir' },
        { id: 'fPow', cls: 'hot', href: 'pPow' },
      ],
      shapes: [
        '<polygon data-part="glasstop" points="25,40 515,30 515,580 25,580"/>',
        '<polygon data-part="inverter" points="790,280 1058,280 1058,470 790,470"/>',
        '<polygon data-part="inverter" points="710,420 1040,420 1040,650 710,650"/>',
        '<polygon data-part="coil" points="435,240 628,240 628,368 435,368"/>',
        '<polygon data-part="coil" points="575,325 778,325 778,478 575,478"/>',
        '<polygon data-part="coil" points="272,385 508,385 508,552 272,552"/>',
        '<polygon data-part="coil" points="495,460 698,460 698,638 495,638"/>',
        '<polygon data-part="sensor" points="648,365 688,365 688,398 648,398"/>',
        '<polygon data-part="fan" points="680,168 832,168 832,302 680,302"/>',
        '<polygon data-part="ribbon" points="478,585 800,585 800,700 560,700 545,760 478,760"/>',
        '<polygon data-part="board" points="232,650 470,650 560,780 560,830 232,830"/>',
        '<polygon data-part="terminal" points="800,688 960,688 960,792 800,792"/>',
      ].join('\n'),
      anchor: {
        glasstop: [270, 300], inverter: [910, 380], coil: [530, 300], sensor: [668, 382], fan: [756, 235],
        ribbon: [640, 640], board: [380, 740], terminal: [880, 740],
      },
    },
  ],
  controls: { start: 'Boil water', steam: 'Zone won\'t heat', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'Power and heat' },
    { cls: 'v', text: 'Cooling air' },
  ],
  idle: 'Tap any part on either picture, or boil water to follow the power from the terminal block to the pan.',
  lead: 'Two walk-throughs: how a Wolf induction cooktop heats the pan, and the order our techs check a zone that won\'t.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see the cooling fan after years of kitchen grease.',
  },
  scale: {
    part: 'fan',
    on: 'Years-later mode: tap the cooling fan to see clean next to years of kitchen grease and dust.',
    off: 'Back to a clean cooktop.',
  },
  negParts: ['fan'],
  negLbl: { a: 'Clean', b: 'Years later' },
  negCap: {
    fan: 'A fan choked with greasy dust. The boards overheat and the zones cut out.',
  },
  parts: {
    glass: {
      c: 'Surface · you can check',
      n: 'Ceramic glass top',
      b: 'Stays cool; the pan itself heats.',
      w: 'Cracked: $780 to $1,150 with sensor.',
    },
    zone: {
      c: 'Surface · you can check',
      n: 'Cooking zones',
      b: 'A coil sits under each ring.',
      w: 'Center the pan on the ring.',
    },
    pan: {
      c: 'Cookware · you can check',
      n: 'Pan',
      b: 'Must be magnetic to heat.',
      w: 'No magnet stick, no heat.',
    },
    touch: {
      c: 'Controls · you can check',
      n: 'Touch controls',
      b: 'Sliders and a lock key.',
      w: 'Wet or locked, they ignore you.',
    },
    glasstop: {
      c: 'Surface · technician',
      n: 'Glass assembly',
      b: 'Lifts off for service.',
      w: 'Replaced as one piece with its sensors.',
    },
    inverter: {
      c: 'Power · technician',
      n: 'Inverter boards',
      b: 'Turn house power into high-frequency current.',
      w: 'End of life: $720 to $1,050 per board.',
    },
    coil: {
      c: 'Heat · technician',
      n: 'Induction coils',
      b: 'A magnetic field heats the pan.',
      w: 'Rarely fail; we test resistance.',
    },
    sensor: {
      c: 'Controls · technician',
      n: 'Temperature sensor',
      b: 'Watches the glass under each zone.',
      w: 'Sensor module: $560 to $820.',
    },
    fan: {
      c: 'Cooling · you can check',
      n: 'Cooling fan',
      b: 'Keeps the inverters cool.',
      w: 'Clean intake first; motor $240 to $340.',
    },
    ribbon: {
      c: 'Controls · technician',
      n: 'Ribbon cable',
      b: 'Links the touch board to the inverters.',
      w: 'Replacement: $285 to $380.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Touch control board',
      b: 'Reads your fingers on the glass.',
      w: 'Dead strip: board or ribbon.',
    },
    terminal: {
      c: 'Power · technician',
      n: 'Terminal block',
      b: 'Where the 240-volt supply connects.',
      w: 'Burned or loose: power off at the breaker.',
    },
  },
  brew: [
    {
      t: `Power arrives at the ${t('terminal', 'terminal block')} and feeds the ${t('inverter', 'inverters')}.`,
      glow: ['terminal', 'inverter'], flows: ['fPow'], view: 'inside',
      s: '240 volts, technician-only.',
    },
    {
      t: `You slide a ${t('touch', 'control')}; the ${t('board', 'touch board')} tells the inverter through the ${t('ribbon', 'ribbon')}.`,
      glow: ['board', 'ribbon'], view: 'inside',
      s: 'The board checks a pan is present first.',
    },
    {
      t: `The ${t('coil', 'coil')} makes a magnetic field that heats the ${t('pan', 'pan')}.`,
      glow: ['coil', 'pan'], flows: ['fHeat'], view: 'top',
      s: 'The glass only warms from the pan.',
    },
    {
      t: `The ${t('fan', 'fan')} cools the inverters while the ${t('sensor', 'sensor')} watches the glass.`,
      glow: ['sensor'], cool: ['fan'], flows: ['fAir'], view: 'inside',
      s: 'Too hot, and the zone cuts back or shuts off.',
    },
  ],
  steam: [
    {
      t: `Start with the ${t('pan', 'pan')}: does a magnet stick?`,
      glow: ['pan'], view: 'top',
      s: 'The cheapest fix there is.',
    },
    {
      t: `Cuts out on high: the ${t('fan', 'cooling fan')} and its intake.`,
      glow: ['fan'], view: 'inside',
      s: 'Often just greasy dust.',
    },
    {
      t: `One zone dead: its ${t('sensor', 'sensor')} or ${t('inverter', 'inverter')}.`,
      glow: ['sensor', 'inverter'], view: 'inside',
      s: 'Many codes clear without an inverter.',
    },
    {
      t: `Controls dead: the ${t('ribbon', 'ribbon')} or ${t('board', 'touch board')}.`,
      glow: ['ribbon', 'board'], view: 'inside',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Terminal, inverter, coil, fan. Tap any part, or see how we check a zone that won\'t heat.',
    brewsc: 'That is a cooktop after years of use. Turn the mode off to compare.',
    steam: 'Pan, fan, sensor and inverter, ribbon and board. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Wolf induction is doing. Red is what we check first, blue is next.',
    items: {
      nopan: {
        t: 'Says no pan',
        s: ['pan', 'sensor'],
        u: 'Non-magnetic or warped cookware, or a sensor fault.',
        c: 'Try a cast-iron pan centered on the ring.',
      },
      cutout: {
        t: 'Cuts out on Boost',
        s: ['fan'],
        u: 'Overheating from a clogged fan intake.',
        c: 'Check the vent under the counter is clear.',
      },
      zone: {
        t: 'One zone dead',
        s: ['inverter', 'sensor', 'coil'],
        u: 'That zone\'s inverter channel or sensor.',
        c: 'Note any code on the display.',
      },
      controls: {
        t: 'Controls won\'t respond',
        s: ['ribbon', 'board', 'touch'],
        u: 'The control lock, the ribbon, or the touch board.',
        c: 'Dry the glass and check the lock key.',
      },
      dead: {
        t: 'Whole cooktop dead',
        s: ['terminal', 'inverter'],
        u: 'The breaker, the supply, or the inverters.',
        c: 'Check the breaker first.',
      },
      crack: {
        t: 'Cracked glass',
        s: ['glass', 'glasstop'],
        u: 'Replace the glass assembly. Stop using it.',
        c: 'Don\'t cook on cracked glass.',
      },
    },
  },
};
