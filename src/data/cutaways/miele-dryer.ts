// Miele T1-class heat-pump dryer (ventless; honeycomb drum, door-opening lint filters, plinth filter,
// condensate container). Two generated pictures: the dryer with the door open and the bottom flap down
// (served x 40–940, y 60–980) and a heat-pump dryer on the bench with the side panel off (1200 grid,
// served x 255–985, y 15–875). Facts from /brands/miele-dryer-repair/; prices from our dryer pages (higher
// range where pages differ); $89 diagnostic.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const mieleDryer: CutawayData = {
  slug: 'miele-dryer',
  scope: 'mdr',
  imgPrefix: 'miele-dryer',
  figLabel: 'FIG. 01 · Miele T1 heat-pump dryer: door and bottom flap open, and the inside with the side panel off',
  views: [
    {
      key: 'front', label: 'Door open',
      alt: 'A white European heat-pump dryer in a laundry room: the door open showing a stainless honeycomb-pattern drum, two white lint filters in the door opening, the condensate water container drawer pulled out at the top left, the control dial and display, and the bottom flap folded down with the grey foam plinth filter pulled half out.',
      baseImage: '/images/guides/miele-dryer/cutaway-front',
      baseSize: [1350, 1380],
      viewBox: [40, 60, 900, 920],
      hidden: [
        { id: 'pAir', d: 'M530,560 C500,650 440,740 410,800' },
      ],
      flows: [
        { id: 'fAir', cls: 'vent', href: 'pAir' },
      ],
      shapes: [
        '<polygon data-part="door" points="45,280 345,280 345,745 45,745"/>',
        '<polygon data-part="drum" points="360,268 705,268 705,600 360,600"/>',
        '<polygon data-part="filters" points="390,465 660,465 660,602 390,602"/>',
        '<polygon data-part="container" points="172,128 442,128 442,276 172,276"/>',
        '<polygon data-part="controls" points="455,140 772,140 772,236 455,236"/>',
        '<polygon data-part="plinth" points="282,752 542,752 542,872 282,872"/>',
      ].join('\n'),
      anchor: {
        door: [195, 512], drum: [530, 360], filters: [525, 533], container: [307, 202], controls: [613, 188], plinth: [412, 812],
      },
    },
    {
      key: 'inside', label: 'Side panel off',
      alt: 'A heat-pump dryer on a workbench with the side panel off: the stainless drum with a drive belt around its pulley, the drive motor and fan below it, a finned aluminum heat exchanger with copper tubes in the lower right, a small black compressor beneath the exchanger, a condensate pump with a clear hose at the bottom, and the control board at the top right.',
      baseImage: '/images/guides/miele-dryer/cutaway-inside',
      baseSize: [1095, 1290],
      viewBox: [255, 15, 730, 860],
      hidden: [
        { id: 'pLoop', d: 'M560,640 C620,600 680,560 760,400' },
        { id: 'pWater', d: 'M700,560 C690,620 690,680 690,730' },
      ],
      flows: [
        { id: 'fLoop', cls: 'hot', href: 'pLoop' },
        { id: 'fWater', cls: 'cold', href: 'pWater' },
      ],
      shapes: [
        '<polygon data-part="tumbler" points="330,90 580,90 580,560 330,560"/>',
        '<polygon data-part="exchanger" points="635,235 902,235 902,560 635,560"/>',
        '<polygon data-part="belt" points="395,280 520,280 562,700 500,700"/>',
        '<polygon data-part="motor" points="485,580 640,580 640,742 485,742"/>',
        '<polygon data-part="compressor" points="705,525 862,525 862,692 705,692"/>',
        '<polygon data-part="pump" points="625,692 747,692 747,797 625,797"/>',
        '<polygon data-part="board" points="790,80 937,80 937,197 790,197"/>',
      ].join('\n'),
      anchor: {
        tumbler: [400, 180], exchanger: [770, 330], belt: [480, 450], motor: [560, 660], compressor: [783, 608], pump: [686, 745], board: [863, 138],
      },
    },
  ],
  controls: { start: 'Run a load', steam: 'Dries slowly', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'Warm air loop' },
    { cls: 'c', text: 'Condensed water' },
    { cls: 'v', text: 'Lint path' },
  ],
  idle: 'Tap any part on either picture, or run a load and follow the air round the loop and the water to the container.',
  lead: 'Two walk-throughs: how a heat-pump dryer dries without a vent, and the order our techs check one that takes longer every week.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see two parts after years of loads.',
  },
  scale: {
    part: 'plinth',
    on: 'Years-later mode: tap the plinth filter or the heat exchanger to see good next to years of loads.',
    off: 'Back to a well-kept dryer.',
  },
  negParts: ['plinth', 'exchanger'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    plinth: 'A plinth filter matted solid with lint. Longer cycles every week.',
    exchanger: 'Lint felted over the heat exchanger fins. "Clean airways" comes back with clean filters.',
  },
  parts: {
    door: {
      c: 'Body · you can check',
      n: 'Door',
      b: 'Seals the drum; its switch stops the dryer when opened.',
      w: 'Won\'t start: door not latching.',
    },
    drum: {
      c: 'Drum · you can check',
      n: 'Honeycomb drum',
      b: 'Tumbles the load through the warm air.',
      w: 'Thumps or squeaks: rollers. $245 to $385.',
    },
    filters: {
      c: 'Air · you can check',
      n: 'Lint filters',
      b: 'Two filters in the door opening catch lint first.',
      w: 'Clean after every load.',
    },
    container: {
      c: 'Water · you can check',
      n: 'Condensate container',
      b: 'Collects the water taken out of the clothes.',
      w: 'Empty it every load unless plumbed to a drain.',
    },
    controls: {
      c: 'Controls · you can check',
      n: 'Dial and display',
      b: 'Programs and messages like "Clean airways".',
      w: 'Note the exact message before you call.',
    },
    plinth: {
      c: 'Air · you can check',
      n: 'Plinth filter',
      b: 'Foam filter behind the bottom flap; protects the heat exchanger.',
      w: 'Rinse it, squeeze it out, put it back.',
    },
    tumbler: {
      c: 'Drum · technician',
      n: 'Drum and rollers',
      b: 'The drum rides on rollers and seals.',
      w: 'Rollers wear flat: thumping. $245 to $385.',
    },
    exchanger: {
      c: 'Air · technician',
      n: 'Heat exchanger',
      b: 'Warms the air and condenses the moisture out of it.',
      w: 'Lint past the filters felts over the fins.',
    },
    belt: {
      c: 'Drive · technician',
      n: 'Drive belt',
      b: 'Turns the drum.',
      w: 'Snaps: drum won\'t turn. With idler $195 to $325.',
    },
    motor: {
      c: 'Drive · technician',
      n: 'Motor and fan',
      b: 'Turns the drum and moves the air round the loop.',
      w: 'Hums or stops. $385 to $580.',
    },
    compressor: {
      c: 'Heat pump · technician',
      n: 'Compressor',
      b: 'Runs the small sealed heat-pump circuit.',
      w: 'Rarely fails; confirmed with temperature readings. $685 to $985.',
    },
    pump: {
      c: 'Water · technician',
      n: 'Condensate pump',
      b: 'Lifts water to the container or the drain hose.',
      w: 'Container message keeps coming back. $185 to $265.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Control board',
      b: 'Runs the program, motor, pump and compressor.',
      w: 'Checked last. $345 to $525.',
    },
  },
  brew: [
    {
      t: `The ${t('motor', 'motor')} turns the ${t('tumbler', 'drum')} through the ${t('belt', 'belt')}.`,
      glow: ['motor'], cool: ['tumbler', 'belt'], view: 'inside',
      s: 'The fan starts the air loop.',
    },
    {
      t: `Air leaves the drum through the ${t('filters', 'lint filters')} and ${t('plinth', 'plinth filter')}.`,
      sc: 'Matted filters choke the loop.',
      cool: ['filters', 'plinth'], flows: ['fAir'], view: 'front',
      s: 'Lint stops here, or it reaches the exchanger.',
    },
    {
      t: `The ${t('compressor', 'compressor')} and ${t('exchanger', 'heat exchanger')} condense the water out and rewarm the air.`,
      sc: 'Lint on the fins: slow, damp loads.',
      glow: ['exchanger'], cool: ['compressor'], flows: ['fLoop'], view: 'inside',
      s: 'No vent: the air goes round again.',
    },
    {
      t: `The ${t('pump', 'pump')} sends the water to the ${t('container', 'container')}.`,
      cool: ['pump', 'container'], flows: ['fWater'], view: 'inside',
      s: 'Or down a drain hose.',
    },
  ],
  steam: [
    {
      t: `Slow drying: the ${t('filters', 'lint filters')} and ${t('plinth', 'plinth filter')} first.`,
      glow: ['filters', 'plinth'], view: 'front',
      s: 'And air around the machine.',
    },
    {
      t: `Still slow: the ${t('exchanger', 'heat exchanger')}.`,
      glow: ['exchanger'], view: 'inside',
      s: 'Cleaned with the panel off.',
    },
    {
      t: `Water messages: the ${t('container', 'container')} and ${t('pump', 'pump')}.`,
      glow: ['container', 'pump'], view: 'inside',
      s: 'Seated, hose not kinked.',
    },
    {
      t: `Only then the ${t('compressor', 'heat pump')}.`,
      glow: ['compressor'], view: 'inside',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Drum, filters, heat exchanger, container. Tap any part, or see how we check a dryer that dries slowly.',
    brewsc: 'That is a dryer after years of loads. Turn the mode off to compare.',
    steam: 'Filters, heat exchanger, water side, then the heat pump. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Miele dryer is doing. Red is what we check first, blue is next.',
    items: {
      slow: {
        t: 'Dries slowly',
        s: ['filters', 'plinth', 'exchanger'],
        u: 'Lint in the filters or on the heat exchanger.',
        c: 'Clean both filters and the plinth filter.',
      },
      airways: {
        t: '"Clean airways" message',
        s: ['plinth', 'exchanger'],
        u: 'Blocked filters, or lint further in.',
        c: 'If it returns with clean filters, call.',
      },
      water: {
        t: 'Container message keeps coming',
        s: ['container', 'pump'],
        u: 'Container not seated, a kinked hose, or the pump.',
        c: 'Push the container fully home.',
      },
      leak: {
        t: 'Water on the floor',
        s: ['pump', 'container'],
        u: 'Drain hose connection or the condensate pump.',
        c: 'Check the drain hose on plumbed installs.',
      },
      turn: {
        t: 'Won\'t turn',
        s: ['belt', 'motor', 'door'],
        u: 'A broken belt, the motor, or the door switch.',
        c: 'Close the door firmly; check the breaker.',
      },
      noise: {
        t: 'Thumping or squeaking',
        s: ['tumbler', 'belt'],
        u: 'Worn rollers or the belt and idler.',
        c: 'Check pockets for coins first.',
      },
    },
  },
};
