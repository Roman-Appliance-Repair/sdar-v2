// Frigidaire top-freezer refrigerator (FFTR / FFHT family: freezer on top, fresh food below, one
// evaporator, mechanical cold control). Layout: the evaporator lies across the freezer back wall with
// the fan at its upper right, the defrost heater along its bottom edge and the drain trough under it;
// an optional add-on ice maker on the freezer side wall; cold air enters the fresh-food section through
// the control housing in its ceiling (cold control dial + damper dial). Machine compartment at the lower
// back: compressor with start relay and overload, a condenser fan in a metal bracket, a flat condenser
// coil running under the cabinet, the drain pan on top and the water inlet valve on ice-maker models.
// Prices from our frigidaire-refrigerator-repair page.
// Two generated studio pictures with no brand marks: the front with both doors off (1024 grid, served
// x 230–800, y 60–1000) and the lower back with the cover off (served x 40–990, y 280–770).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const frigidaireRefrigerator: CutawayData = {
  slug: 'frigidaire-refrigerator',
  scope: 'fr',
  imgPrefix: 'frigidaire-refrigerator',
  figLabel: 'FIG. 01 · Frigidaire top-freezer refrigerator cutaway and the machine compartment',
  views: [
    {
      key: 'front', label: 'Front · doors off',
      alt: 'Top-freezer refrigerator with both doors removed: in the freezer an ice maker and bin on the left, the finned evaporator coil exposed behind the back panel with a small fan at its upper right, the defrost heater along its bottom and a white drain trough with a round hole under it; in the fresh-food section below a control housing with two dials and an air opening in the ceiling, shelves, two crisper drawers and a toe grille at the bottom',
      baseImage: '/images/guides/frigidaire-refrigerator/cutaway-fridge',
      baseSize: [855, 1410],
      viewBox: [230, 60, 570, 940],
      hidden: [
        { id: 'pCold', d: 'M680,200 C745,260 765,430 690,470 C620,500 560,520 517,545' },
        { id: 'pWater', d: 'M300,250 C312,280 330,300 346,318' },
        { id: 'pMelt', d: 'M560,384 C545,395 525,402 512,412' },
      ],
      flows: [
        { id: 'fCold', cls: 'cold', href: 'pCold' },
        { id: 'fWater', cls: 'cold', href: 'pWater' },
        { id: 'fMelt', cls: 'hot', href: 'pMelt' },
      ],
      shapes: [
        '<polygon data-part="icemaker" points="292,305 406,305 406,442 292,442"/>',
        '<polygon data-part="fan" points="638,126 722,126 722,202 638,202"/>',
        '<polygon data-part="evaporator" points="424,204 712,204 712,368 424,368"/>',
        '<polygon data-part="heater" points="420,368 712,368 712,392 420,392"/>',
        '<polygon data-part="drain" points="398,393 730,393 730,442 398,442"/>',
        '<polygon data-part="gasket" points="248,446 784,446 784,490 248,490"/>',
        '<polygon data-part="controls" points="436,494 592,494 592,532 436,532"/>',
        '<polygon data-part="vent" points="478,532 556,532 556,568 478,568"/>',
        '<polygon data-part="crisper" points="292,728 734,728 734,892 292,892"/>',
        '<polygon data-part="grille" points="288,934 736,934 736,978 288,978"/>',
      ].join('\n'),
      anchor: {
        icemaker: [349, 372], fan: [680, 164], evaporator: [568, 286], heater: [566, 380], drain: [512, 418],
        gasket: [400, 468], controls: [512, 513], vent: [517, 550], crisper: [512, 810], grille: [512, 956],
      },
    },
    {
      key: 'machine', label: 'Back · machine compartment',
      alt: 'Lower back of a top-freezer refrigerator with the cover off: a white drain pan at the top left with a black drain tube coming down into it, the black compressor below it with the start relay and overload on its side, a black condenser fan in a galvanized metal bracket in the middle, a flat black condenser coil running along the floor on the right and a water inlet valve in the right corner',
      baseImage: '/images/guides/frigidaire-refrigerator/cutaway-machine',
      baseSize: [1425, 735],
      viewBox: [40, 280, 950, 490],
      hidden: [
        { id: 'pHot', d: 'M355,540 C420,520 420,700 500,712 C580,722 640,700 900,690' },
        { id: 'pAir', d: 'M900,660 C800,640 700,600 600,570 C560,565 520,565 470,566' },
        { id: 'pSupply', d: 'M925,590 C900,520 880,450 840,425' },
        { id: 'pDrop', d: 'M342,290 C342,340 342,390 345,428' },
      ],
      flows: [
        { id: 'fHot', cls: 'hot', href: 'pHot' },
        { id: 'fAir', cls: 'vent', href: 'pAir' },
        { id: 'fSupply', cls: 'cold', href: 'pSupply' },
        { id: 'fDrop', cls: 'hot', href: 'pDrop' },
      ],
      shapes: [
        '<polygon data-part="drainpan" points="80,414 432,414 432,470 80,470"/>',
        '<polygon data-part="compressor" points="158,482 358,482 358,702 158,702"/>',
        '<polygon data-part="relay" points="200,596 296,596 296,668 200,668"/>',
        '<polygon data-part="condfan" points="444,476 632,476 632,656 444,656"/>',
        '<polygon data-part="condenser" points="638,638 916,638 916,724 638,724"/>',
        '<polygon data-part="valve" points="884,584 956,584 956,662 884,662"/>',
      ].join('\n'),
      anchor: {
        drainpan: [256, 442], compressor: [255, 545], relay: [248, 632], condfan: [538, 566],
        condenser: [776, 681], valve: [920, 622],
      },
    },
  ],
  controls: { start: 'Run it', steam: 'Water under the crispers', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Cold air and water' },
    { cls: 'h', text: 'Heat and melt water' },
    { cls: 'v', text: 'Airflow at the back' },
  ],
  idle: 'Tap any part on either picture, or run it and follow the cold from the coil in the freezer down to the fresh-food section.',
  lead: 'Two walk-throughs: how a top-freezer cools both sections with one coil and two dials, and the frozen drain behind most "water under the crisper drawers" calls.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years without care.',
  },
  scale: {
    part: 'evaporator',
    on: 'Years-later mode: tap the condenser, the evaporator, the drain or the door gasket to see good next to years without care.',
    off: 'Back to a well-kept refrigerator.',
  },
  negParts: ['condenser', 'evaporator', 'drain', 'gasket'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    condenser: 'A condenser and fan under the cabinet buried in dust and pet hair. The heat can\'t get out, the compressor runs nonstop and cooling fades.',
    evaporator: 'An evaporator locked in ice. No air passes, the fan jams, and the fresh-food section warms first.',
    drain: 'A drain trough frozen solid over its hole. The next defrost has nowhere to go, so the water spreads across the freezer floor or runs down to the crispers.',
    gasket: 'A gasket torn at the corner, flattened and spotted with mold. Warm, damp air leaks in, frost builds up and the compressor never rests.',
  },
  parts: {
    icemaker: {
      c: 'Ice · technician',
      n: 'Ice maker',
      b: 'Many Frigidaire top-freezers ship ice-maker ready. The add-on module mounts on the freezer side wall and gets water through a line from the inlet valve at the back.',
      w: 'No ice: check that the freezer is near 0°F and the supply valve behind the fridge is open. A module swap usually runs $260 to $380.',
    },
    fan: {
      c: 'Airflow · technician',
      n: 'Evaporator fan',
      b: 'Pulls air across the cold coil and pushes it around the freezer and down into the fresh-food section.',
      w: 'Freezer cold, fridge warm, often with a freezer that has gone quiet. Replacement usually $260 to $420.',
    },
    evaporator: {
      c: 'Cooling',
      n: 'Evaporator',
      b: 'The one cold coil in the refrigerator, behind the freezer back panel. Refrigerant boils off inside it and pulls heat out of the air.',
      w: 'A solid block of ice on it means the defrost is not working. A light even frost is normal.',
    },
    heater: {
      c: 'Defrost · technician',
      n: 'Defrost heater and thermostat',
      b: 'The heater warms the coil a few times a day to melt the frost. A small thermostat clipped to the coil cuts it off once the frost is gone.',
      w: 'If either one fails, ice builds up on the coil. Replacing both usually runs $300 to $460.',
    },
    drain: {
      c: 'Drain · technician',
      n: 'Defrost drain',
      b: 'A trough under the coil with a hole in the middle. Melt water runs through it and down a tube to the pan at the bottom of the fridge.',
      w: 'When it freezes shut, water ends up on the freezer floor or under the crisper drawers. Clearing it along with the defrost service usually $220 to $360.',
    },
    gasket: {
      c: 'Seal · you can check',
      n: 'Door gaskets',
      b: 'The magnetic rubber seals on both doors. They press against this middle strip and the cabinet edges to keep warm, damp air out.',
      w: 'Close the door on a dollar bill: if it slides out with no pull, the seal is weak there. Replacement usually $200 to $340.',
    },
    controls: {
      c: 'Controls · you can check',
      n: 'Temperature controls',
      b: 'Two dials in the fresh-food ceiling. One is the cold control, a thermostat that turns the compressor on and off. The other sets a damper that splits the cold air between the two sections.',
      w: 'A cold control that drifts makes the fridge warmer than the dial says. Usually $180 to $280; a damper control $240 to $380.',
    },
    vent: {
      c: 'Airflow · you can check',
      n: 'Air inlet',
      b: 'The opening where cold air from the freezer comes down into the fresh-food section.',
      w: 'A tall box or a bag pushed against it starves the fridge of cold. Keep the space in front of it clear.',
    },
    crisper: {
      c: 'Storage · you can check',
      n: 'Crisper drawers',
      b: 'The drawers at the bottom of the fresh-food section.',
      w: 'Water pooling under them is the usual first sign of a frozen defrost drain. Lift them out and look.',
    },
    grille: {
      c: 'Airflow · you can check',
      n: 'Toe grille',
      b: 'The vent at the bottom front. On these models the condenser coil runs under the cabinet, and you reach it from here.',
      w: 'Pull the grille and vacuum the coil once or twice a year with the fridge unplugged. Keep rugs away from it.',
    },
    compressor: {
      c: 'Sealed system · technician',
      n: 'Compressor',
      b: 'Pumps refrigerant through the sealed system. It is the heart of the refrigerator.',
      w: 'Actual compressor failure is rare. Replacement after warranty runs $900 to $1,400, so on an older fridge we do the repair-or-replace math with you first.',
    },
    relay: {
      c: 'Starting · technician',
      n: 'Start relay and overload',
      b: 'Help the compressor start and cut it off if it draws too much current.',
      w: 'A click every few minutes and no cooling: the compressor tries to start and the overload trips. Usually $180 to $280.',
    },
    condfan: {
      c: 'Airflow · technician',
      n: 'Condenser fan',
      b: 'Pulls air across the condenser under the cabinet and pushes it out the back.',
      w: 'Stopped or slow, the compressor overheats and cooling fades. Replacement usually $240 to $400.',
    },
    condenser: {
      c: 'Heat · you can check',
      n: 'Condenser coil',
      b: 'A flat coil under the cabinet where the heat pulled out of the inside leaves the refrigerator.',
      w: 'Dust and pet hair keep it from shedding heat. A cleaning with a diagnostic usually runs $160 to $260, or vacuum it yourself, unplugged.',
    },
    drainpan: {
      c: 'Drain · you can check',
      n: 'Drain pan',
      b: 'Catches the defrost water coming down the tube. Warm air from the compressor and the condenser fan dries it.',
      w: 'It should be nearly dry. If it is bone dry and there is water inside the fridge, the drain upstream is blocked.',
    },
    valve: {
      c: 'Water · technician',
      n: 'Water inlet valve',
      b: 'On ice-maker models, opens to send water up to the ice maker.',
      w: 'No water to the ice maker or a drip under the fridge. Replacement usually $240 to $380.',
    },
  },
  brew: [
    {
      t: `The ${t('controls', 'cold control')} senses the fridge is warm and starts the ${t('compressor', 'compressor')}, with help from the ${t('relay', 'start relay')}.`,
      cool: ['controls', 'relay', 'compressor'], view: 'machine',
      s: 'No circuit board on most of these. The dial is a simple thermostat.',
    },
    {
      t: `Hot refrigerant runs through the ${t('condenser', 'condenser')} under the cabinet. The ${t('condfan', 'condenser fan')} carries the heat out.`,
      sc: 'Dusty coils: the heat stays, the compressor runs nonstop.',
      glow: ['condenser', 'condfan'], flows: ['fHot', 'fAir'], view: 'machine',
      s: 'That is the warm air you feel at the bottom of the fridge.',
      ssc: 'The air coming out is hot, and cooling fades.',
    },
    {
      t: `In the freezer the refrigerant boils off in the ${t('evaporator', 'evaporator')} and the coil gets very cold.`,
      cool: ['evaporator'], view: 'front',
      s: 'One coil cools both sections.',
    },
    {
      t: `The ${t('fan', 'evaporator fan')} blows that cold air around the freezer and down through the ${t('vent', 'air inlet')} into the fridge.`,
      sc: 'An iced coil: almost no air gets through.',
      cool: ['fan', 'vent'], flows: ['fCold'], view: 'front',
      s: 'The damper dial sets how much goes down.',
    },
    {
      t: `The ${t('gasket', 'door gaskets')} keep the cold in and the warm, damp kitchen air out.`,
      sc: 'A torn gasket: frost builds up fast and the compressor never rests.',
      cool: ['gasket'], view: 'front',
      s: 'Around 37°F in the fridge and 0°F in the freezer is the usual target.',
    },
    {
      t: `A few times a day the ${t('heater', 'defrost heater')} melts the frost. The water runs into the ${t('drain', 'drain')} and down to the ${t('drainpan', 'drain pan')}.`,
      sc: 'No defrost: the coil ices over a little more each day.',
      glow: ['heater', 'drain'], flows: ['fMelt'], view: 'front',
      s: 'The heat from the compressor dries the pan.',
    },
    {
      t: `On ice-maker models the ${t('valve', 'inlet valve')} sends water up to the ${t('icemaker', 'ice maker')}.`,
      cool: ['valve', 'icemaker'], flows: ['fWater'], view: 'front',
      s: 'The freezer needs to be near 0°F for it to cycle.',
    },
  ],
  steam: [
    {
      t: `Every defrost, melt water runs off the coil into the ${t('drain', 'drain trough')} and down a small hole.`,
      cool: ['drain'], flows: ['fMelt'], view: 'front',
      s: 'That is a few ounces of water a day.',
    },
    {
      t: `Food crumbs, or a defrost that stops a little early, leave ice in the trough. The hole freezes shut.`,
      glow: ['drain', 'heater'], view: 'front',
      s: 'Nothing shows from the outside yet.',
    },
    {
      t: `The next defrost has nowhere to go. Water spreads over the freezer floor or runs down behind the back wall and pools under the ${t('crisper', 'crispers')}.`,
      glow: ['drain', 'crisper'], view: 'front',
      s: 'The drain pan at the back stays dry. That is the giveaway.',
    },
    {
      t: `Our tech takes off the freezer back panel, clears the trough with steam and flushes the tube down to the ${t('drainpan', 'pan')}.`,
      cool: ['drain', 'drainpan'], flows: ['fDrop'], view: 'machine',
      s: 'Clearing the ice alone often buys only a few weeks.',
    },
    {
      t: `Then we find why it froze: a weak ${t('heater', 'heater')}, a failing defrost thermostat, or a ${t('gasket', 'gasket')} letting damp air in, and fix that.`,
      cool: ['heater', 'gasket', 'evaporator'], view: 'front',
      s: 'Drain clear with defrost service usually $220 to $360.',
    },
  ],
  done: {
    brew: 'Cold in both sections. Tap any part, or see why water ends up under the crisper drawers.',
    brewsc: 'That is a refrigerator after years without care. Turn the mode off to compare.',
    steam: 'A frozen drain, a defrost fault and a dusty condenser cause most top-freezer calls. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your refrigerator is doing. Red is what we check first, blue is next.',
    items: {
      warmfridge: {
        t: 'Freezer cold, fridge warm',
        s: ['fan', 'evaporator', 'heater', 'controls'],
        u: 'A defrost fault icing the coil, a failed fan or a damper control stuck closed.',
        c: 'Look for frost on the freezer back panel and listen for the fan with the freezer door open.',
      },
      bothwarm: {
        t: 'Both sections warm',
        s: ['condenser', 'condfan', 'relay', 'compressor'],
        u: 'A dusty condenser, a failed condenser fan, or a compressor that won\'t start.',
        c: 'Vacuum the coil behind the toe grille with the fridge unplugged. Listen for the compressor.',
      },
      water: {
        t: 'Water under the crispers',
        s: ['drain', 'heater', 'drainpan'],
        u: 'A frozen defrost drain sending the melt water inside instead of to the pan.',
        c: 'Lift out the crispers and check for ice on the freezer floor. Look at whether the pan at the back is dry.',
      },
      frost: {
        t: 'Frost or ice in the freezer',
        s: ['gasket', 'drain', 'heater'],
        u: 'A leaking door gasket, a door left ajar, or melt water refreezing from a blocked drain.',
        c: 'Do the dollar-bill test on the freezer door and make sure nothing keeps it from closing.',
      },
      click: {
        t: 'Clicks every few minutes',
        s: ['relay', 'compressor'],
        u: 'The compressor tries to start and the overload trips.',
        c: 'Write down how often it clicks. Leave the relay to us.',
      },
      frozen: {
        t: 'Food freezing in the fridge',
        s: ['controls', 'vent'],
        u: 'A cold control set too low or drifting, or food sitting right in front of the air inlet.',
        c: 'Turn the fresh-food dial one step warmer and move food away from the opening in the ceiling.',
      },
      noice: {
        t: 'No ice',
        s: ['valve', 'icemaker'],
        u: 'A closed supply, a frozen fill tube, a warm freezer or the ice maker itself.',
        c: 'Check the supply valve behind the fridge and that the ice maker arm is down.',
      },
      noise: {
        t: 'Buzzing or rattling',
        s: ['fan', 'condfan', 'compressor'],
        u: 'A fan hitting ice, a worn fan motor or a loose part in the back.',
        c: 'Note whether the noise is in the freezer or at the bottom back.',
      },
    },
  },
};
