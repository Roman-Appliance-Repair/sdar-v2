// GE built-in top-control dishwasher (GDT family; GE Profile PDT is the same platform). Stainless tub with
// upper and lower spray arms, a round filter over the sump with the Piranha hard-food disposer under it, a
// tubular heating element on the tub floor (Dry Boost), a float in the front corner; under the tub the wash
// motor, drain pump, inlet valve and float switch; under the sink the drain hose, air gap and disposer inlet,
// where a new disposer's knockout plug blocks the drain. C2 = drain timeout (services/dishwasher-repair/
// ge-not-draining). Prices from brands/ge-dishwasher-repair and ge-not-draining. Three generated pictures with
// no brand marks: the tub with the door open (1024 grid, served x 110–920, y 40–1000), the base from below
// (served x 80–980, y 110–880) and the sink cabinet (mirrored left to right, served x 0–1024, y 40–1000).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const geDishwasher: CutawayData = {
  slug: 'ge-dishwasher',
  scope: 'ge',
  imgPrefix: 'ge-dishwasher',
  figLabel: 'FIG. 01 · GE top-control dishwasher: the tub, the base from below, and the drain under the sink',
  views: [
    {
      key: 'tub', label: 'Tub · door open',
      alt: 'Built-in stainless dishwasher between wood cabinets with the door lowered flat: an upper rack with a small spray arm under it, a central black spray tower, a long black lower spray arm, a round mesh filter in the center of the tub floor, a bent tubular heating element around the floor, a small round float in the front left corner, and a detergent cup and rinse aid cap on the inside of the door.',
      baseImage: '/images/guides/ge-dishwasher/cutaway-tub',
      baseSize: [1215, 1440],
      viewBox: [110, 40, 810, 960],
      hidden: [
        { id: 'pSprayL', d: 'M515,560 C470,500 430,440 410,380' },
        { id: 'pSprayU', d: 'M510,305 C470,250 430,200 400,160' },
      ],
      flows: [
        { id: 'fSprayL', cls: 'cold', href: 'pSprayL' },
        { id: 'fSprayU', cls: 'cold', href: 'pSprayU' },
      ],
      shapes: [
        '<polygon data-part="racks" points="258,122 770,122 770,272 258,272"/>',
        '<polygon data-part="upperarm" points="352,295 520,282 662,300 662,322 520,312 352,342"/>',
        '<polygon data-part="lowerarm" points="372,502 430,500 672,580 668,602 610,600 372,522"/>',
        '<polygon data-part="filter" points="400,560 632,560 632,636 400,636"/>',
        '<polygon data-part="heater" points="318,530 378,524 378,612 318,630"/>',
        '<polygon data-part="heater" points="660,530 708,540 708,612 640,612"/>',
        '<polygon data-part="float" points="284,606 358,606 358,650 284,650"/>',
        '<polygon data-part="gasket" points="226,86 250,86 250,640 226,640"/>',
        '<polygon data-part="dispenser" points="260,748 372,748 372,822 260,822"/>',
        '<polygon data-part="rinseaid" points="392,750 472,750 472,800 392,800"/>',
        '<polygon data-part="controls" points="130,922 906,922 906,990 130,990"/>',
      ].join('\n'),
      anchor: {
        racks: [514, 196], upperarm: [508, 312], lowerarm: [520, 550], filter: [516, 598], heater: [345, 575],
        float: [320, 628], gasket: [238, 360], dispenser: [316, 785], rinseaid: [432, 775], controls: [518, 956],
      },
    },
    {
      key: 'base', label: 'Under the tub',
      alt: 'Built-in dishwasher lying on its back with the black plastic base exposed: a large round black wash motor in the middle, a smaller drain pump below it with a gray ribbed drain hose looping out of it, a black water inlet valve with a brass elbow at the front corner, and a white float switch near the top of the base, with a gray wiring harness running around.',
      baseImage: '/images/guides/ge-dishwasher/cutaway-base',
      baseSize: [1350, 1155],
      viewBox: [80, 110, 900, 770],
      hidden: [
        { id: 'pIn', d: 'M205,700 C250,690 300,640 350,600' },
        { id: 'pDrain', d: 'M585,680 C540,760 470,760 440,690 C430,650 520,600 700,580' },
      ],
      flows: [
        { id: 'fIn', cls: 'cold', href: 'pIn' },
        { id: 'fDrain', cls: 'vent', href: 'pDrain' },
      ],
      shapes: [
        '<polygon data-part="washmotor" points="330,395 530,395 530,622 330,622"/>',
        '<polygon data-part="drainpump" points="515,592 650,592 650,748 515,748"/>',
        '<polygon data-part="drainhose" points="420,630 452,622 492,712 600,758 688,742 688,600 722,580 726,760 610,790 480,748"/>',
        '<polygon data-part="inlet" points="158,618 250,618 250,732 158,732"/>',
        '<polygon data-part="flood" points="318,322 468,322 468,390 318,390"/>',
      ].join('\n'),
      anchor: {
        washmotor: [430, 505], drainpump: [582, 670], drainhose: [640, 770], inlet: [204, 676], flood: [393, 356],
      },
    },
    {
      key: 'sink', label: 'Under the sink',
      alt: 'Open sink base cabinet: a white ribbed dishwasher drain hose rising up the right side toward a chrome air gap cap on the sink deck, a black garbage disposer under the left bowl with a short black hose into its side inlet, a white plastic P-trap, and hot and cold shutoff valves with a braided supply line running toward the dishwasher.',
      baseImage: '/images/guides/ge-dishwasher/cutaway-sink',
      baseSize: [-512, 1440],
      viewBox: [0, 40, 1024, 960],
      hidden: [
        { id: 'pHose', d: 'M874,880 C894,700 894,400 874,200 C869,150 864,110 864,95' },
        { id: 'pDisp', d: 'M584,620 C554,520 484,430 384,398 C364,394 344,395 324,398' },
      ],
      flows: [
        { id: 'fHose', cls: 'vent', href: 'pHose' },
        { id: 'fDisp', cls: 'vent', href: 'pDisp' },
      ],
      shapes: [
        '<polygon data-part="airgap" points="896,62 832,62 832,118 896,118"/>',
        '<polygon data-part="drainhose" points="920,200 838,200 838,890 920,890"/>',
        '<polygon data-part="knockout" points="384,372 312,372 312,422 384,422"/>',
        '<polygon data-part="disposer" points="356,300 176,300 176,645 356,645"/>',
        '<polygon data-part="trap" points="698,355 632,355 632,520 698,520"/>',
        '<polygon data-part="trap" points="524,540 362,540 362,700 524,700"/>',
        '<polygon data-part="supply" points="634,425 562,425 562,495 634,495"/>',
      ].join('\n'),
      anchor: {
        airgap: [864, 90], drainhose: [879, 560], knockout: [348, 397], disposer: [266, 520], trap: [444, 640],
        supply: [598, 460],
      },
    },
  ],
  controls: { start: 'Run a wash cycle', steam: 'Won\'t drain (C2)', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Clean water' },
    { cls: 'v', text: 'Drain water' },
  ],
  idle: 'Tap any part on any of the three pictures, or run a wash cycle and follow the water in, around and out to the sink.',
  lead: 'Two walk-throughs: how a GE dishwasher fills, washes, dries and drains, and the chain behind a C2 code and standing water.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years of hard water and food.',
  },
  scale: {
    part: 'filter',
    on: 'Years-later mode: tap the filter, the lower spray arm, the heating element or the air gap to see good next to years of use.',
    off: 'Back to a well-kept dishwasher.',
  },
  negParts: ['filter', 'lowerarm', 'heater', 'airgap'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    filter: 'A filter nobody has twisted out in a year: grease, seeds and a glass chip. Water drains slowly or stands in the bottom.',
    lowerarm: 'Spray holes plugged with hard-water scale and food. The bottom rack comes out gritty.',
    heater: 'A heating element crusted in scale with a burnt spot. Dry Boost stops drying and the wash runs cooler.',
    airgap: 'An air gap packed with sludge. Water spits out on the counter and backs up into the dishwasher.',
  },
  parts: {
    racks: {
      c: 'Tub · you can check',
      n: 'Racks and Bottle Jets',
      b: 'The upper rack. On models with Bottle Jets, a row of small nozzles at the back of the rack aims up into tall glasses and bottles.',
      w: 'A rack that rolls in crooked can stop the upper arm docking with its water feed.',
    },
    upperarm: {
      c: 'Wash · you can check',
      n: 'Upper spray arm',
      b: 'Spins under the upper rack, fed through the center tower.',
      w: 'Top rack dirty while the bottom is clean: a clogged or stuck upper arm. It unscrews or unclips for rinsing.',
    },
    lowerarm: {
      c: 'Wash · you can check',
      n: 'Lower spray arm',
      b: 'The big arm on the tub floor. Water pressure spins it and sprays the lower rack.',
      w: 'Spin it by hand: it should turn freely. Rinse the holes; a toothpick clears scale and seeds.',
    },
    filter: {
      c: 'Wash · you can check',
      n: 'Filter and Piranha disposer',
      b: 'A round filter over the sump catches food. Under it, GE\'s Piranha blade chops hard bits before they reach the drain pump.',
      w: 'Twist it out and rinse it monthly. A clogged filter is the most common reason water stands in the bottom, and we often clear it at the $89 diagnostic with no parts. A jammed Piranha clear is often free too; a full Piranha assembly runs $240 to $340.',
    },
    heater: {
      c: 'Dry · technician',
      n: 'Heating element (Dry Boost)',
      b: 'Heats the wash water and, with Dry Boost on, the air in the dry phase.',
      w: 'Wet dishes are the first sign it has failed. We check rinse aid and the cycle setting before quoting. Element typically $260 to $420.',
    },
    float: {
      c: 'Fill · you can check',
      n: 'Float',
      b: 'A cup in the front corner that rises with the water and lifts the float switch under the tub.',
      w: 'If it is stuck up, the dishwasher thinks it is full and won\'t fill. It should lift and drop freely.',
    },
    gasket: {
      c: 'Door · technician',
      n: 'Door gasket',
      b: 'The rubber seal around the tub opening.',
      w: 'A torn or flattened gasket leaks at the bottom corners. Door gasket service typically $220 to $360.',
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
      b: 'Doses rinse aid into the final rinse so water sheets off instead of beading.',
      w: 'Wet dishes, especially plastics? Fill it first. Without it, drying suffers on every machine.',
    },
    controls: {
      c: 'Controls · technician',
      n: 'Top controls and door latch',
      b: 'The buttons on the top edge of the door, the control board behind them, and the latch that tells it the door is shut.',
      w: 'Won\'t start or buttons dead: try the breaker for 30 seconds first. The control board is the repair we reach last ($380 to $580); a membrane switch $240 to $360.',
    },
    washmotor: {
      c: 'Wash · technician',
      n: 'Wash motor',
      b: 'Pumps water from the sump up through the spray arms. It runs for most of the cycle.',
      w: 'Humming with no spray, or a grinding sound through the wash: motor or its bearings.',
    },
    drainpump: {
      c: 'Drain · technician',
      n: 'Drain pump',
      b: 'Pumps the dirty water out through the drain hose at the end of each wash and rinse.',
      w: 'Only after the filter, Piranha and hose are clear and the pump has a confirmed fault do we replace it. Typically $220 to $340.',
    },
    drainhose: {
      c: 'Drain · you can check',
      n: 'Drain hose',
      b: 'Carries the water from the pump to the sink: to the air gap, or up in a high loop, then to the disposer.',
      w: 'Pushing the dishwasher back after a cleaning can kink it. Look behind the toe kick and under the sink.',
    },
    inlet: {
      c: 'Fill · technician',
      n: 'Water inlet valve',
      b: 'Opens to let hot water in from the supply line.',
      w: 'No fill, a slow fill, or water creeping in while it is off. Typically $240 to $380.',
    },
    flood: {
      c: 'Fill · technician',
      n: 'Float switch',
      b: 'Under the tub, lifted by the float. It tells the control the tub is full and stops the fill.',
      w: 'A failed switch can stop the fill or let it overfill. We test it before blaming the valve.',
    },
    airgap: {
      c: 'Drain · you can check',
      n: 'Air gap',
      b: 'The chrome cap on the sink deck. It keeps sink water from siphoning back into the dishwasher.',
      w: 'Water spitting out of it means a clog right there or below it. Pull the cap and clear it.',
    },
    knockout: {
      c: 'Drain · you can check',
      n: 'Disposer inlet and knockout plug',
      b: 'Where the dishwasher drain enters the garbage disposer.',
      w: 'New disposers ship with a solid plug sealing this inlet. Dishwasher stopped draining right after a new disposer went in? That is the answer.',
    },
    disposer: {
      c: 'Drain · you can check',
      n: 'Garbage disposer',
      b: 'The dishwasher drains through it in most homes.',
      w: 'Run the disposer before starting the dishwasher. A disposer full of scraps blocks the shared drain.',
    },
    trap: {
      c: 'Drain',
      n: 'Sink drain and P-trap',
      b: 'The shared drain under the sink.',
      w: 'If the sink is slow too, the clog is in the house drain, not the dishwasher.',
    },
    supply: {
      c: 'Fill',
      n: 'Hot water shutoff',
      b: 'The angle stop that feeds hot water to the dishwasher through a braided line.',
      w: 'Make sure it is fully open, and turn it off before anyone pulls the dishwasher out.',
    },
  },
  brew: [
    {
      t: `The ${t('inlet', 'inlet valve')} opens and hot water fills the tub until the ${t('float', 'float')} lifts the ${t('flood', 'float switch')}.`,
      cool: ['inlet', 'float', 'flood'], flows: ['fIn'], view: 'base',
      s: 'Hot water from the kitchen supply line.',
    },
    {
      t: `The ${t('washmotor', 'wash motor')} pushes it through the ${t('lowerarm', 'lower')} and ${t('upperarm', 'upper spray arms')}.`,
      sc: 'Scale in the spray holes: weak jets, gritty dishes.',
      glow: ['washmotor'], cool: ['lowerarm', 'upperarm'], flows: ['fSprayL', 'fSprayU'], view: 'tub',
      s: 'The detergent cup opens for the main wash.',
    },
    {
      t: `Water runs back through the ${t('filter', 'filter')}; the Piranha chops what gets under it.`,
      sc: 'A clogged filter: the water drains back slowly and starts to stand.',
      cool: ['filter'], view: 'tub',
      s: 'Rinse the filter monthly.',
    },
    {
      t: `The ${t('drainpump', 'drain pump')} sends it out the ${t('drainhose', 'drain hose')}.`,
      glow: ['drainpump'], cool: ['drainhose'], flows: ['fDrain'], view: 'base',
      s: 'It has about seven minutes before it gives up with C2.',
    },
    {
      t: `Up through the ${t('airgap', 'air gap')} and into the ${t('disposer', 'disposer')}.`,
      sc: 'A packed air gap: water spits out on the counter.',
      cool: ['airgap', 'disposer', 'knockout'], flows: ['fHose', 'fDisp'], view: 'sink',
      s: 'The same drain the sink uses.',
    },
    {
      t: `Final rinse with ${t('rinseaid', 'rinse aid')}, then the ${t('heater', 'heating element')} dries.`,
      sc: 'A scaled element dries poorly; Dry Boost can\'t help.',
      glow: ['heater'], cool: ['rinseaid'], view: 'tub',
      s: 'Plastics dry last on any dishwasher.',
    },
  ],
  steam: [
    {
      t: `The cycle ends with water standing in the bottom and a C2 on the panel.`,
      glow: ['controls'], view: 'tub',
      s: 'C2 is a drain timeout, not a diagnosis of which part failed.',
    },
    {
      t: `First the ${t('filter', 'filter')}: twist it out, rinse it, clear the sump below it. Mind the glass.`,
      cool: ['filter'], view: 'tub',
      s: 'This fixes a lot of them.',
    },
    {
      t: `Then the sink: run the ${t('disposer', 'disposer')}, clear the ${t('airgap', 'air gap')}. New disposer? Check the ${t('knockout', 'knockout plug')}.`,
      cool: ['disposer', 'airgap', 'knockout'], flows: ['fDisp'], view: 'sink',
      s: 'Most "GE won\'t drain" calls end at the sink.',
    },
    {
      t: `Check the ${t('drainhose', 'drain hose')} for a kink behind the toe kick and under the sink.`,
      cool: ['drainhose'], view: 'base',
      s: 'Pushing the dishwasher back in is the usual culprit.',
    },
    {
      t: `All clear and still standing water? The ${t('drainpump', 'drain pump')} has failed or its check valve is stuck.`,
      glow: ['drainpump'], view: 'base',
      s: 'Pump typically $220 to $340, usually a one-visit fix.',
    },
  ],
  done: {
    brew: 'Washed, drained, dried. Tap any part, or see what is behind a C2.',
    brewsc: 'That is a dishwasher after years of hard water and food. Turn the mode off to compare.',
    steam: 'Filter, sink, hose, then the pump: in that order, so you don\'t pay for a pump you don\'t need. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your dishwasher is doing. Red is what we check first, blue is next.',
    items: {
      drain: {
        t: 'Won\'t drain, C2 code',
        s: ['filter', 'airgap', 'knockout', 'drainpump'],
        u: 'A clogged filter, a blockage at the disposer, air gap or hose, then the drain pump.',
        c: 'Rinse the filter, run the disposer, clear the air gap.',
      },
      dirty: {
        t: 'Dishes come out dirty',
        s: ['lowerarm', 'upperarm', 'filter', 'inlet'],
        u: 'Clogged spray arms or filter, a slow fill, or water that is not hot enough.',
        c: 'Run the kitchen tap hot before starting a cycle.',
      },
      wet: {
        t: 'Dishes come out wet',
        s: ['rinseaid', 'heater'],
        u: 'Rinse aid empty or Dry Boost off, then the heating element.',
        c: 'Fill the rinse aid and select Dry Boost.',
      },
      nofill: {
        t: 'Won\'t fill',
        s: ['supply', 'float', 'inlet', 'flood'],
        u: 'Shutoff closed, a stuck float, then the inlet valve or float switch.',
        c: 'Make sure the hot water shutoff under the sink is open.',
      },
      leak: {
        t: 'Leaks on the floor',
        s: ['gasket', 'drainhose', 'inlet'],
        u: 'A worn door gasket, a hose connection, or the inlet valve.',
        c: 'Use dishwasher detergent only. Dish soap makes suds that push out the door.',
      },
      start: {
        t: 'Won\'t start',
        s: ['controls'],
        u: 'Door latch, then the control board or membrane switch.',
        c: 'Breaker off for 30 seconds, then back on.',
      },
      noise: {
        t: 'Grinding noise',
        s: ['filter', 'washmotor'],
        u: 'Something hard in the Piranha or under the filter, then motor bearings.',
        c: 'Pull the filter and look for glass, pits or bones.',
      },
      spit: {
        t: 'Water spits from the air gap',
        s: ['airgap', 'disposer', 'drainhose'],
        u: 'A clog in the air gap itself or below it toward the disposer.',
        c: 'Pull the cap and clear the air gap.',
      },
    },
  },
};
