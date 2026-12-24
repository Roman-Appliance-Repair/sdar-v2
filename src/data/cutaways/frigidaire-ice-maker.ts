// Frigidaire side-by-side refrigerator ice maker. Three generated pictures with no brand marks (package print
// blurred): the freezer door open with the ice maker and the slim door bucket (served x 110–760, y 30–1000), the
// ice maker module out on a counter (x 30–970, y 190–810) and the lower back with the dual-solenoid inlet valve
// (x 60–1020, y 0–980). Facts from refrigerator-repair/frigidaire-ice-maker-not-working (dual-solenoid valve,
// 2022 ice-level arm and February 2024 slim ice bucket recalls); prices at the higher of our ice maker pages
// (owner ruling 2026-12-23).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const frigidaireIceMaker: CutawayData = {
  slug: 'frigidaire-ice-maker',
  scope: 'fim',
  imgPrefix: 'frigidaire-ice-maker',
  figLabel: 'FIG. 01 · Frigidaire ice maker: the freezer door open, the ice maker out of the freezer, and the water valve at the back',
  views: [
    {
      key: 'freezer', label: 'Freezer · door open',
      alt: 'The freezer side of a stainless side-by-side refrigerator with the door open: a white ice maker at the top of the cabinet with a thin wire ice-level arm hanging down, a tall slim ice bucket on the inside of the door with the auger at its bottom above the chute, and shelves and bins of frozen food.',
      baseImage: '/images/guides/frigidaire-ice-maker/cutaway-freezer',
      baseSize: [975, 1455],
      viewBox: [110, 30, 650, 970],
      hidden: [
        { id: 'pDrop', d: 'M515,240 C470,260 420,300 380,330' },
        { id: 'pIce', d: 'M290,250 C290,350 280,450 255,560' },
      ],
      flows: [
        { id: 'fDrop', cls: 'hot', href: 'pDrop' },
        { id: 'fIce', cls: 'hot', href: 'pIce' },
      ],
      shapes: [
        '<polygon data-part="icemaker" points="438,135 590,135 590,236 438,236"/>',
        '<polygon data-part="filltube" points="638,168 672,168 672,202 638,202"/>',
        '<polygon data-part="arm" points="470,238 492,232 642,332 630,346"/>',
        '<polygon data-part="freezer" points="435,420 700,420 700,650 435,650"/>',
        '<polygon data-part="bucket" points="175,150 400,150 400,492 175,492"/>',
        '<polygon data-part="chute" points="198,558 402,558 402,612 198,612"/>',
        '<polygon data-part="auger" points="215,494 292,494 292,590 215,590"/>',
      ].join('\n'),
      anchor: {
        icemaker: [514, 186], filltube: [655, 185], arm: [560, 290], freezer: [568, 535], bucket: [288, 320], chute: [340, 585],
        auger: [253, 540],
      },
    },
    {
      key: 'module', label: 'Ice maker · out of the freezer',
      alt: 'A refrigerator ice maker module lying on a towel on a counter: a gray crescent ice mold with a row of curved ejector fingers on a shaft, a black control housing at one end with a wire harness plug, a thin wire ice-level arm across the top and a white fill cup at the other end, a few ice cubes beside it.',
      baseImage: '/images/guides/frigidaire-ice-maker/cutaway-module',
      baseSize: [1410, 930],
      viewBox: [30, 190, 940, 620],
      hidden: [
        { id: 'pFill', d: 'M850,300 C780,320 700,360 620,420' },
      ],
      flows: [
        { id: 'fFill', cls: 'hot', href: 'pFill' },
      ],
      shapes: [
        '<polygon data-part="arm" points="220,195 720,195 720,240 232,396"/>',
        '<polygon data-part="mold" points="330,260 870,260 870,620 330,620"/>',
        '<polygon data-part="ejector" points="420,355 810,355 810,570 420,570"/>',
        '<polygon data-part="fillcup" points="745,205 955,205 955,440 745,440"/>',
        '<polygon data-part="housing" points="160,375 410,375 410,745 160,745"/>',
        '<polygon data-part="harness" points="40,500 165,500 165,680 40,680"/>',
      ].join('\n'),
      anchor: {
        arm: [470, 215], mold: [600, 590], ejector: [615, 462], fillcup: [850, 320], housing: [285, 560], harness: [100, 590],
      },
    },
    {
      key: 'back', label: 'Back · water in',
      alt: 'The lower back of a stainless refrigerator pulled from the wall with the rear panel off: a water inlet valve with two blue solenoid coils on a metal bracket, two thin plastic tubes running up the back, a braided supply line from a wall shutoff valve, the condenser fan and black compressor in the machine compartment and the condenser coil above.',
      baseImage: '/images/guides/frigidaire-ice-maker/cutaway-back',
      baseSize: [1446, 1470],
      viewBox: [60, 0, 964, 980],
      hidden: [
        { id: 'pWater', d: 'M130,700 C220,750 380,760 410,640 C430,560 440,520 440,500 C440,300 445,150 450,0' },
      ],
      flows: [
        { id: 'fWater', cls: 'hot', href: 'pWater' },
      ],
      shapes: [
        '<polygon data-part="condenser" points="655,20 1020,20 1020,345 655,345"/>',
        '<polygon data-part="tubes" points="400,0 500,0 500,488 400,488"/>',
        '<polygon data-part="valve" points="368,490 512,490 512,645 368,645"/>',
        '<polygon data-part="supply" points="175,642 430,642 430,770 175,770"/>',
        '<polygon data-part="shutoff" points="80,655 180,655 180,735 80,735"/>',
        '<polygon data-part="fan" points="625,470 740,470 740,760 625,760"/>',
        '<polygon data-part="compressor" points="742,510 1000,510 1000,830 742,830"/>',
      ].join('\n'),
      anchor: {
        condenser: [840, 180], tubes: [450, 250], valve: [440, 560], supply: [300, 720], shutoff: [130, 695], fan: [680, 615],
        compressor: [870, 670],
      },
    },
  ],
  controls: { start: 'Make ice', steam: 'No ice', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'Water and ice' },
  ],
  idle: 'Tap any part on any of the three pictures, or press Make ice and follow the water from the wall valve to the bucket in the door.',
  lead: 'Two walk-throughs: how a Frigidaire makes ice, and the order our techs check one that stopped.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years of use.',
  },
  scale: {
    part: 'bucket',
    on: 'Years-later mode: tap the ice bucket, the ice-level arm, the fill tube or the inlet valve to see good next to years of use.',
    off: 'Back to a well-kept ice maker.',
  },
  negParts: ['bucket', 'arm', 'filltube', 'valve'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    bucket: 'Cracked plastic and a fused clump. Check the 2024 bucket recall.',
    arm: 'The plastic arm snapped into the ice. Check the 2022 arm recall.',
    filltube: 'A plug of ice. Water can\'t reach the mold.',
    valve: 'Scale on the fittings. One solenoid quit.',
  },
  parts: {
    icemaker: {
      c: 'Ice · technician',
      n: 'Ice maker',
      b: 'Fills, freezes and drops one batch at a time.',
      w: 'Water reaches it, no harvest: module $280 to $440.',
    },
    arm: {
      c: 'Ice · you can check',
      n: 'Ice-level arm',
      b: 'Up means the bucket is full, or the maker is off.',
      w: 'Push it down. Broken plastic arm: check the 2022 recall.',
    },
    filltube: {
      c: 'Water · technician',
      n: 'Fill tube',
      b: 'Brings the water into the freezer.',
      w: 'Frozen solid: thaw it and fix why. $140 to $240.',
    },
    freezer: {
      c: 'Freezer · you can check',
      n: 'Freezer temperature',
      b: 'The ice maker needs about 0°F to cycle.',
      w: 'Warm freezer, little or no ice.',
    },
    bucket: {
      c: 'Door · you can check',
      n: 'Slim ice bucket',
      b: 'Holds the ice in the door and feeds the auger.',
      w: 'Cracked plastic: check the 2024 recall, a free replacement.',
    },
    auger: {
      c: 'Door · technician',
      n: 'Auger',
      b: 'Turns to push ice to the chute.',
      w: 'Grinds, nothing comes: a clump. Dead: motor $180 to $260.',
    },
    chute: {
      c: 'Door · you can check',
      n: 'Ice chute',
      b: 'Ice drops through it to your glass.',
      w: 'Frozen shut: chip it clear.',
    },
    mold: {
      c: 'Ice · technician',
      n: 'Ice mold',
      b: 'Freezes the cubes; a heater loosens them.',
      w: 'Part of the module, $280 to $440.',
    },
    ejector: {
      c: 'Ice · technician',
      n: 'Ejector fingers',
      b: 'Sweep the cubes out of the mold.',
      w: 'Stuck mid-turn: frozen or a failed motor.',
    },
    fillcup: {
      c: 'Ice',
      n: 'Fill cup',
      b: 'Catches the water from the fill tube.',
      w: 'Ice in it: the tube above is freezing.',
    },
    housing: {
      c: 'Ice · technician',
      n: 'Control housing',
      b: 'Motor, thermostat and timing.',
      w: 'Motor on its own $140 to $220.',
    },
    harness: {
      c: 'Wiring · technician',
      n: 'Harness plug',
      b: 'Connects the ice maker to the fridge.',
      w: 'A loose plug: no power to the maker.',
    },
    condenser: {
      c: 'Cooling · you can check',
      n: 'Condenser coil',
      b: 'Gets rid of the heat.',
      w: 'Dusty coil, warm freezer, slow ice.',
    },
    tubes: {
      c: 'Water · technician',
      n: 'Water tubes',
      b: 'One to the ice maker, one to the dispenser.',
      w: 'A kink in one starves only that side.',
    },
    valve: {
      c: 'Water · technician',
      n: 'Dual-solenoid inlet valve',
      b: 'One solenoid feeds the dispenser, the other the ice maker.',
      w: 'Water dispenses, no ice: the ice side failed. $240 to $380.',
    },
    supply: {
      c: 'Water · you can check',
      n: 'Supply line',
      b: 'Brings house water to the valve.',
      w: 'Kinked behind the fridge: small cubes.',
    },
    shutoff: {
      c: 'Water · you can check',
      n: 'Shutoff valve',
      b: 'Behind or under the fridge.',
      w: 'Make sure it\'s fully open after a move.',
    },
    fan: {
      c: 'Cooling · technician',
      n: 'Condenser fan',
      b: 'Pulls air over the coil and compressor.',
      w: 'Stopped: the freezer warms up.',
    },
    compressor: {
      c: 'Cooling · technician',
      n: 'Compressor',
      b: 'Drives the cooling.',
      w: 'If the freezer is warm too, this is a cooling call.',
    },
  },
  brew: [
    {
      t: `Water comes from the ${t('shutoff', 'shutoff')} through the ${t('supply', 'supply line')} to the ${t('valve', 'inlet valve')}.`,
      sc: 'Scale and a tired solenoid.',
      cool: ['shutoff', 'supply', 'valve'], flows: ['fWater'], view: 'back',
      s: 'The ice-side solenoid opens for a few seconds.',
    },
    {
      t: `It rises through the ${t('tubes', 'tube')} to the ${t('filltube', 'fill tube')} in the freezer.`,
      sc: 'A frozen tube stops it here.',
      cool: ['tubes', 'filltube'], view: 'freezer',
      s: 'The dispenser has its own tube.',
    },
    {
      t: `The ${t('fillcup', 'fill cup')} spills it into the ${t('mold', 'mold')}.`,
      cool: ['fillcup', 'mold'], flows: ['fFill'], view: 'module',
      s: 'The cubes freeze at about 0°F.',
    },
    {
      t: `The ${t('housing', 'control')} warms the mold and turns the ${t('ejector', 'ejector')}; the ${t('arm', 'arm')} checks the level.`,
      sc: 'A broken arm stops the cycle.',
      cool: ['housing', 'ejector', 'arm'], view: 'module',
      s: 'A batch every couple of hours.',
    },
    {
      t: `Cubes drop into the ${t('bucket', 'bucket')}; the ${t('auger', 'auger')} feeds the ${t('chute', 'chute')}.`,
      sc: 'Old ice fuses into a block.',
      cool: ['icemaker', 'bucket', 'auger', 'chute'], flows: ['fDrop', 'fIce'], view: 'freezer',
      s: 'Ice in your glass.',
    },
  ],
  steam: [
    {
      t: `First the ${t('arm', 'arm')} and the ${t('freezer', 'freezer temperature')}.`,
      glow: ['arm', 'freezer'], view: 'freezer',
      s: 'Arm down, freezer near 0°F.',
    },
    {
      t: `Then the ${t('shutoff', 'shutoff')} and ${t('supply', 'supply line')}.`,
      glow: ['shutoff', 'supply'], view: 'back',
      s: 'Open and not kinked.',
    },
    {
      t: `Then the ${t('filltube', 'fill tube')}.`,
      glow: ['filltube'], view: 'freezer',
      s: 'Frozen: $140 to $240.',
    },
    {
      t: `Then the ice side of the ${t('valve', 'valve')}.`,
      glow: ['valve'], view: 'back',
      s: '$240 to $380.',
    },
    {
      t: `Last the ${t('housing', 'ice maker')} itself.`,
      glow: ['housing', 'mold'], view: 'module',
      s: '$280 to $440.',
    },
  ],
  done: {
    brew: 'Valve, tube, mold, harvest, bucket. Tap any part, or see the order we check a Frigidaire that stopped making ice.',
    brewsc: 'That is a Frigidaire ice maker after years of use. Turn the mode off to compare.',
    steam: 'Arm and freezer first, then the water path, the valve, the maker. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Frigidaire ice maker is doing. Red is what we check first, blue is next.',
    items: {
      noice: {
        t: 'No ice at all',
        s: ['arm', 'freezer', 'filltube'],
        u: 'Arm up, warm freezer or a frozen fill tube.',
        c: 'Push the arm down; check the freezer is near 0°F.',
      },
      water: {
        t: 'Water dispenses, no ice',
        s: ['valve', 'filltube'],
        u: 'The ice side of the dual valve.',
        c: 'Rule out a frozen fill tube first.',
      },
      small: {
        t: 'Small or hollow cubes',
        s: ['supply', 'shutoff', 'valve'],
        u: 'Low water flow.',
        c: 'Open the shutoff fully; change an old filter.',
      },
      broken: {
        t: 'Plastic pieces in the ice',
        s: ['arm', 'bucket'],
        u: 'A recalled arm or bucket.',
        c: 'Stop using the ice; check the recall site.',
      },
      clump: {
        t: 'Ice in one solid block',
        s: ['bucket', 'auger', 'freezer'],
        u: 'Old ice, or the freezer warming up.',
        c: 'Empty the bucket; use ice more often.',
      },
      grind: {
        t: 'Grinds but nothing comes out',
        s: ['auger', 'chute'],
        u: 'A clump or a frozen chute.',
        c: 'Clear the bucket and the chute.',
      },
      leak: {
        t: 'Water on the freezer floor',
        s: ['filltube', 'valve', 'icemaker'],
        u: 'A tube or valve dripping.',
        c: 'Shut the water off until we look.',
      },
      slow: {
        t: 'Ice comes, but slowly',
        s: ['freezer', 'condenser', 'fan'],
        u: 'A warm freezer.',
        c: 'Vacuum the coil; keep the door shut.',
      },
    },
  },
};
