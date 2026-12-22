// Samsung built-in dishwasher (DW80 family). Dark tub with a third rack, upper and middle spray arms, a
// lower arm, a row of rear jets at floor level (StormWash / WaterWall on the models that have them), a
// twist-out filter, AutoRelease door opener at the top of the opening; under the tub the circulation pump
// with its heater housing, drain pump, inlet valve, leak-sensor float and a small diverter motor; under the
// sink a high-loop drain hose to the sink drain. Codes from services/dishwasher-repair/samsung-not-draining
// and error-codes (5C = 5E = SC = SE can't drain, OC over-level, 4C water supply, LC/LE leak, HE heater,
// 3C wash motor). Prices from brands/samsung-dishwasher-repair. Three generated pictures with no brand
// marks: the tub (1024 grid, served x 150–880, y 90–1024), the base from below (served x 80–1024,
// y 150–890) and the sink cabinet (served x 80–950, y 40–900).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const samsungDishwasher: CutawayData = {
  slug: 'samsung-dishwasher',
  scope: 'sd',
  imgPrefix: 'samsung-dishwasher',
  figLabel: 'FIG. 01 · Samsung built-in dishwasher: the tub, the base from below, and the drain under the sink',
  views: [
    {
      key: 'tub', label: 'Tub · racks out',
      alt: 'Built-in dishwasher with a dark gray tub between white cabinets, door open and racks out: a third rack tray at the top, a small spray arm under it, a middle spray arm on the center tower, a row of round spray jets along the back of the tub floor, a long lower spray arm, a twist-out filter in front of it, a round cap in the left front corner, a door opener at the top of the opening, and a detergent dispenser and rinse aid cap on the door.',
      baseImage: '/images/guides/samsung-dishwasher/cutaway-tub',
      baseSize: [1095, 1401],
      viewBox: [150, 90, 730, 934],
      hidden: [
        { id: 'pJets', d: 'M510,612 C510,560 470,480 420,420' },
        { id: 'pMid', d: 'M512,330 C470,290 430,250 400,220' },
      ],
      flows: [
        { id: 'fJets', cls: 'cold', href: 'pJets' },
        { id: 'fMid', cls: 'cold', href: 'pMid' },
      ],
      shapes: [
        '<polygon data-part="opener" points="488,100 530,100 530,132 488,132"/>',
        '<polygon data-part="thirdrack" points="240,148 800,148 800,208 240,208"/>',
        '<polygon data-part="upperarm" points="442,215 572,215 572,282 442,282"/>',
        '<polygon data-part="midarm" points="350,300 680,300 680,362 350,362"/>',
        '<polygon data-part="jets" points="302,592 722,592 722,628 302,628"/>',
        '<polygon data-part="lowerarm" points="288,640 752,670 750,705 288,662"/>',
        '<polygon data-part="filter" points="466,700 558,700 558,772 466,772"/>',
        '<polygon data-part="float" points="268,726 348,726 348,770 268,770"/>',
        '<polygon data-part="gasket" points="178,140 206,140 206,720 178,720"/>',
        '<polygon data-part="dispenser" points="222,904 342,904 342,996 222,996"/>',
        '<polygon data-part="rinseaid" points="346,904 470,904 470,968 346,968"/>',
      ].join('\n'),
      anchor: {
        opener: [509, 116], thirdrack: [520, 178], upperarm: [507, 248], midarm: [515, 330], jets: [512, 610],
        lowerarm: [520, 672], filter: [512, 736], float: [308, 748], gasket: [192, 430], dispenser: [282, 950],
        rinseaid: [408, 936],
      },
    },
    {
      key: 'base', label: 'Under the tub',
      alt: 'Built-in dishwasher lying on its back with its white base pan exposed: a black circulation pump with a round silver heater housing in the middle, a smaller black drain pump with a gray ribbed drain hose at the lower right, a gray inlet valve with a brass elbow at the lower left corner, a white leak-sensor float in a pocket of the base pan, and a small black motor near the top, with a wiring harness running around.',
      baseImage: '/images/guides/samsung-dishwasher/cutaway-base',
      baseSize: [1416, 1110],
      viewBox: [80, 150, 944, 740],
      hidden: [
        { id: 'pIn', d: 'M255,735 C330,700 420,620 500,520' },
        { id: 'pDrain', d: 'M740,665 C790,720 860,780 1010,850' },
      ],
      flows: [
        { id: 'fIn', cls: 'cold', href: 'pIn' },
        { id: 'fDrain', cls: 'vent', href: 'pDrain' },
      ],
      shapes: [
        '<polygon data-part="circpump" points="482,398 752,398 752,592 482,592"/>',
        '<polygon data-part="drainpump" points="652,590 822,590 822,738 652,738"/>',
        '<polygon data-part="drainhose" points="700,710 760,700 1024,820 1024,880 900,860 700,760"/>',
        '<polygon data-part="inlet" points="202,682 308,682 308,784 202,784"/>',
        '<polygon data-part="leakfloat" points="492,660 578,660 578,734 492,734"/>',
        '<polygon data-part="diverter" points="542,212 658,212 658,302 542,302"/>',
      ].join('\n'),
      anchor: {
        circpump: [617, 495], drainpump: [737, 664], drainhose: [880, 810], inlet: [255, 733], leakfloat: [535, 697],
        diverter: [600, 257],
      },
    },
    {
      key: 'sink', label: 'Under the sink',
      alt: 'Open white sink cabinet: a white ribbed dishwasher drain hose coming in through the right cabinet wall, rising in a tall high loop clipped up under the counter, and running down to a branch fitting on the left sink drain; a black garbage disposer under the right bowl, a white P-trap, and hot and cold shutoff valves with a braided supply line running to the right.',
      baseImage: '/images/guides/samsung-dishwasher/cutaway-sink',
      baseSize: [1305, 1290],
      viewBox: [80, 40, 870, 860],
      hidden: [
        { id: 'pLoop', d: 'M850,620 C850,450 840,300 800,200 C720,120 480,110 380,150 C340,180 330,240 330,290' },
      ],
      flows: [
        { id: 'fLoop', cls: 'vent', href: 'pLoop' },
      ],
      shapes: [
        '<polygon data-part="highloop" points="330,118 720,108 800,170 800,215 700,150 400,160 345,215"/>',
        '<polygon data-part="drainhose" points="812,250 872,250 872,630 812,630"/>',
        '<polygon data-part="tailpiece" points="288,258 400,258 400,340 288,340"/>',
        '<polygon data-part="disposer" points="595,282 748,282 748,578 595,578"/>',
        '<polygon data-part="trap" points="314,340 448,340 448,582 314,582"/>',
        '<polygon data-part="supply" points="405,360 462,360 462,422 405,422"/>',
      ].join('\n'),
      anchor: {
        highloop: [560, 140], drainhose: [842, 440], tailpiece: [344, 300], disposer: [671, 430], trap: [380, 520],
        supply: [433, 392],
      },
    },
  ],
  controls: { start: 'Run a wash cycle', steam: 'Won\'t drain (5C)', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Clean water' },
    { cls: 'v', text: 'Drain water' },
  ],
  idle: 'Tap any part on any of the three pictures, or run a wash cycle and follow the water in, around and out to the sink.',
  lead: 'Two walk-throughs: how a Samsung dishwasher fills, washes, dries and drains, and the chain behind a 5C, 5E, SC or SE code.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years of hard water and food.',
  },
  scale: {
    part: 'filter',
    on: 'Years-later mode: tap the filter, the rear jets, the door gasket or the drain hose to see good next to years of use.',
    off: 'Back to a well-kept dishwasher.',
  },
  negParts: ['filter', 'jets', 'gasket', 'drainhose'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    filter: 'A filter nobody has twisted out: grease, seeds and a label. Water stands in the bottom and 5C shows up.',
    jets: 'Rear jets crusted with scale. The back of the bottom rack comes out dirty.',
    gasket: 'A gasket split and grown over with mildew. Water finds the base pan and LC or LE shuts the cycle down.',
    drainhose: 'A hose crushed under cleaning bottles with no loop. Slow drains, 5C, and dirty water creeping back.',
  },
  parts: {
    opener: {
      c: 'Door · technician',
      n: 'AutoRelease door opener',
      b: 'On models that have it, pops the door open at the end of the cycle so the steam escapes and the dishes dry.',
      w: 'Door no longer pops open and dishes come out wetter: actuator $240 to $360, or the latch $180 to $280.',
    },
    thirdrack: {
      c: 'Tub · you can check',
      n: 'Third rack',
      b: 'The shallow tray for cutlery and utensils at the top.',
      w: 'A utensil hanging through it can stop the top spray arm from spinning.',
    },
    upperarm: {
      c: 'Wash · you can check',
      n: 'Top spray arm',
      b: 'Spins under the third rack and sprays down into the upper rack.',
      w: 'Spin it by hand; rinse the holes if it drags.',
    },
    midarm: {
      c: 'Wash · you can check',
      n: 'Middle spray arm',
      b: 'Sits under the upper rack on the center tower.',
      w: 'Top rack dirty while the bottom is clean: this arm is clogged or blocked by a tall item.',
    },
    jets: {
      c: 'Wash · you can check',
      n: 'Rear jets (StormWash, WaterWall)',
      b: 'A row of fixed jets along the back of the tub floor. On WaterWall models they fire at a bar that sweeps the water across the rack.',
      w: 'Scale in the jets weakens the back of the lower rack. WaterWall drive, rail and sensor work runs $180 to $520 depending on the part.',
    },
    lowerarm: {
      c: 'Wash · you can check',
      n: 'Lower spray arm',
      b: 'The long arm on the tub floor that sprays the bottom rack.',
      w: 'It should spin freely. Clear seeds and scale from the holes with a toothpick.',
    },
    filter: {
      c: 'Wash · you can check',
      n: 'Filter',
      b: 'A twist-out filter in the tub floor in front of the lower arm. Everything that drains passes through it.',
      w: 'The most common reason water stands in the bottom. Twist it out, rinse it, clear the sump below it and lock it back flat. Watch for broken glass.',
    },
    float: {
      c: 'Fill · you can check',
      n: 'Float cap',
      b: 'A cap in the front corner over the float that tells the dishwasher how much water is in the tub.',
      w: 'A float stuck up stops the fill; stuck down, the tub overfills and OC shows.',
    },
    gasket: {
      c: 'Door · technician',
      n: 'Door gasket',
      b: 'The rubber seal around the tub opening.',
      w: 'A split or flattened gasket leaks into the base and trips the leak sensor. Gasket service typically $240 to $380.',
    },
    dispenser: {
      c: 'Wash · you can check',
      n: 'Detergent dispenser',
      b: 'Opens mid-cycle to drop the detergent into the main wash.',
      w: 'A pod still in the cup after a cycle: the lid was blocked by a tall item, or the latch has failed.',
    },
    rinseaid: {
      c: 'Dry · you can check',
      n: 'Rinse aid',
      b: 'Doses rinse aid into the final rinse so water sheets off.',
      w: 'Wet dishes? Fill it before anything else.',
    },
    circpump: {
      c: 'Wash · technician',
      n: 'Circulation pump and heater',
      b: 'Pushes the water from the sump to the spray arms and jets. On most of these models the heater sits in the round housing on the pump.',
      w: '3C is the wash motor, not the drain pump. HE or HC is the heater not reaching temperature: element $260 to $420. A main circulation pump runs $420 to $620.',
    },
    drainpump: {
      c: 'Drain · technician',
      n: 'Drain pump',
      b: 'Pumps the water out through the drain hose.',
      w: 'Only when the filter and hose are clear and the pump has a fault do we replace it. Typically $220 to $340.',
    },
    drainhose: {
      c: 'Drain · you can check',
      n: 'Drain hose',
      b: 'Runs from the drain pump through the cabinet wall to the sink.',
      w: 'Crushed behind the dishwasher or under stored bottles, it chokes the drain. Look along its whole run.',
    },
    inlet: {
      c: 'Fill · technician',
      n: 'Water inlet valve',
      b: 'Opens to let water in from the supply line.',
      w: '4C or 4E: no water. Check the shutoff first; a valve runs $240 to $380.',
    },
    leakfloat: {
      c: 'Leak · technician',
      n: 'Leak sensor',
      b: 'A float in the base pan. Water in the pan lifts it and the dishwasher shuts down and shows LC or LE.',
      w: 'Don\'t just dry it and restart: find where the water came from. Leak repair typically $180 to $380.',
    },
    diverter: {
      c: 'Wash · technician',
      n: 'Diverter motor',
      b: 'Switches the water between the spray zones during the cycle.',
      w: 'One zone never gets water, or the cycle stalls with a clicking from the base.',
    },
    highloop: {
      c: 'Drain · you can check',
      n: 'High loop',
      b: 'The drain hose clipped up under the counter before it drops to the sink drain. It keeps sink water from flowing back into the dishwasher.',
      w: 'If the clip lets go and the loop sags, dirty sink water can creep back into the tub.',
    },
    tailpiece: {
      c: 'Drain · you can check',
      n: 'Sink drain connection',
      b: 'Where the dishwasher hose joins the drain: here a branch fitting on the sink tailpiece. In many homes it goes into the side of the disposer instead.',
      w: 'Draining into a new disposer? Make sure the knockout plug in its inlet was knocked out.',
    },
    disposer: {
      c: 'Drain · you can check',
      n: 'Garbage disposer',
      b: 'Shares the drain with the dishwasher.',
      w: 'Run it before starting the dishwasher. A disposer full of scraps blocks the shared drain.',
    },
    trap: {
      c: 'Drain',
      n: 'Sink drain and P-trap',
      b: 'The shared drain under the sink.',
      w: 'If the sink is slow too, the clog is in the house drain, not the dishwasher.',
    },
    supply: {
      c: 'Fill',
      n: 'Water shutoff',
      b: 'The angle stop that feeds the dishwasher through a braided line.',
      w: 'Make sure it is fully open, and turn it off before anyone pulls the dishwasher out.',
    },
  },
  brew: [
    {
      t: `The ${t('inlet', 'inlet valve')} opens and water fills the tub until the ${t('float', 'float')} says it is full.`,
      cool: ['inlet', 'float'], flows: ['fIn'], view: 'base',
      s: '4C or 4E if no water arrives.',
    },
    {
      t: `The ${t('circpump', 'circulation pump')} heats it and sends it to the ${t('jets', 'rear jets')} and ${t('midarm', 'spray arms')}; the ${t('diverter', 'diverter')} switches zones.`,
      sc: 'Scale in the jets: the back of the rack stays dirty.',
      glow: ['circpump'], cool: ['jets', 'midarm', 'diverter'], flows: ['fJets', 'fMid'], view: 'tub',
      s: 'The detergent cup opens for the main wash.',
    },
    {
      t: `Water runs back through the ${t('filter', 'filter')} into the sump.`,
      sc: 'A packed filter: water drains back slowly and stands.',
      cool: ['filter'], view: 'tub',
      s: 'Twist it out and rinse it monthly.',
    },
    {
      t: `The ${t('drainpump', 'drain pump')} pushes it out the ${t('drainhose', 'drain hose')}.`,
      glow: ['drainpump'], cool: ['drainhose'], flows: ['fDrain'], view: 'base',
      s: 'If it can\'t, the panel shows 5C, 5E, SC or SE.',
    },
    {
      t: `Up the ${t('highloop', 'high loop')} under the counter and down into the ${t('tailpiece', 'sink drain')}.`,
      sc: 'A crushed hose or a sagging loop: slow drains and backflow.',
      cool: ['highloop', 'tailpiece'], flows: ['fLoop'], view: 'sink',
      s: 'The same drain the sink uses.',
    },
    {
      t: `Final rinse with ${t('rinseaid', 'rinse aid')}, then the ${t('opener', 'door opener')} pops the door so the steam escapes.`,
      cool: ['rinseaid', 'opener'], view: 'tub',
      s: 'On AutoRelease models.',
    },
  ],
  steam: [
    {
      t: `Water in the bottom and 5C on the panel. 5E, SC and SE are the same code in another display font.`,
      glow: ['filter'], view: 'tub',
      s: 'OC is different: too much water, not too little drain.',
    },
    {
      t: `Twist out the ${t('filter', 'filter')}, rinse it, clear the sump and lock it back flat.`,
      cool: ['filter'], view: 'tub',
      s: 'Mind the glass. This fixes a lot of them.',
    },
    {
      t: `Look along the ${t('drainhose', 'drain hose')} for a kink, and check the ${t('highloop', 'high loop')} hasn\'t dropped.`,
      cool: ['drainhose', 'highloop'], flows: ['fLoop'], view: 'sink',
      s: 'Pushing the dishwasher back in is the usual culprit.',
    },
    {
      t: `Run the ${t('disposer', 'disposer')}. New disposer? Check for the knockout plug.`,
      cool: ['disposer', 'tailpiece'], view: 'sink',
      s: 'Then a 30-second power cycle at the breaker.',
    },
    {
      t: `Everything clear and 5C comes back? The ${t('drainpump', 'drain pump')} or its check valve.`,
      glow: ['drainpump'], view: 'base',
      s: 'Pump typically $220 to $340.',
    },
  ],
  done: {
    brew: 'Washed, drained, dried. Tap any part, or see what is behind 5C.',
    brewsc: 'That is a dishwasher after years of hard water and food. Turn the mode off to compare.',
    steam: 'Filter, hose, sink, then the pump: in that order, so you never pay for a good pump that was fighting a clog. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Samsung is doing. Red is what we check first, blue is next.',
    items: {
      drain: {
        t: '5C, 5E, SC or SE, won\'t drain',
        s: ['filter', 'drainhose', 'tailpiece', 'drainpump'],
        u: 'A clogged filter and sump, a kinked hose, the disposer or knockout plug, then the drain pump.',
        c: 'Rinse the filter and check the hose behind the unit.',
      },
      oc: {
        t: 'OC, too much water',
        s: ['float', 'inlet', 'filter'],
        u: 'A slow drain, a stuck float, or an inlet valve that won\'t close.',
        c: 'Confirm the drain isn\'t just running slow.',
      },
      leak: {
        t: 'LC or LE, leak',
        s: ['leakfloat', 'gasket', 'inlet'],
        u: 'Water in the base pan: door gasket, inlet valve, sump or pump.',
        c: 'Use dishwasher detergent only; dish soap suds push out the door.',
      },
      nofill: {
        t: '4C or 4E, no water',
        s: ['supply', 'inlet'],
        u: 'Shutoff closed or low pressure, then the inlet valve.',
        c: 'Make sure the shutoff under the sink is fully open.',
      },
      heat: {
        t: 'HE or HC, not heating',
        s: ['circpump', 'rinseaid'],
        u: 'The heater not reaching temperature.',
        c: 'Run the kitchen tap hot before starting.',
      },
      dirty: {
        t: 'Dishes come out dirty',
        s: ['jets', 'lowerarm', 'midarm', 'filter'],
        u: 'Scaled jets or arms, a clogged filter, or a diverter not switching zones.',
        c: 'Rinse the arms and filter, and don\'t block the rear jets with big pans.',
      },
      wet: {
        t: 'Dishes come out wet',
        s: ['rinseaid', 'opener'],
        u: 'Rinse aid empty, or the AutoRelease door no longer opens.',
        c: 'Fill the rinse aid.',
      },
      motor: {
        t: '3C, wash motor',
        s: ['circpump'],
        u: 'The pump that drives the spray, not the drain pump.',
        c: 'A 30-second power cycle at the breaker, then call us if it returns.',
      },
    },
  },
};
