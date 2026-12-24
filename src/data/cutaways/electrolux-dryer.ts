// Electrolux electric dryer (EFME front-load; the gas EFMG swaps the element for a burner, covered in the
// gas dryer guide). Three generated pictures with no brand marks: the front with the panel and door off
// (1024 grid, served x 160–860, y 135–1005; console with labels cropped out), the back with the rear panel
// off (served x 60–970, y 20–990; fuse and thermostat labels blurred) and the stacked pair pulled out with
// the vent to the wall (served x 400–1010, y 320–1000; cord tag blurred). Facts from
// brands/electrolux-dryer-repair; prices at the higher of our dryer ranges (owner ruling 2026-12-23).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const electroluxDryer: CutawayData = {
  slug: 'electrolux-dryer',
  scope: 'eld',
  imgPrefix: 'electrolux-dryer',
  figLabel: 'FIG. 01 · Electrolux electric dryer: the front and back with the panels off, and the vent to the wall',
  views: [
    {
      key: 'front', label: 'Front · panel off',
      alt: 'Titanium gray front-load electric dryer with the front panel and door removed: the stainless drum with a black drive belt looped around it, a door switch at the top right, the white lint filter housing at the bottom of the drum opening, two white front glides on the lower bulkhead, and below the drum the drive motor, a spring-loaded idler pulley and the round white blower housing.',
      baseImage: '/images/guides/electrolux-dryer/cutaway-front',
      baseSize: [1050, 1305],
      viewBox: [160, 135, 700, 870],
      hidden: [
        { id: 'pAir', d: 'M512,660 C512,720 560,780 640,830 C680,850 700,860 710,870' },
      ],
      flows: [
        { id: 'fAir', cls: 'vent', href: 'pAir' },
      ],
      shapes: [
        '<polygon data-part="drum" points="300,185 790,185 790,600 300,600"/>',
        '<polygon data-part="doorswitch" points="745,195 832,195 832,298 745,298"/>',
        '<polygon data-part="belt" points="208,460 245,460 300,720 470,870 450,892 280,742"/>',
        '<polygon data-part="lint" points="365,644 662,644 662,690 365,690"/>',
        '<polygon data-part="sensor" points="440,690 592,690 592,712 440,712"/>',
        '<polygon data-part="frollers" points="233,658 287,658 287,710 233,710"/>',
        '<polygon data-part="frollers" points="740,658 794,658 794,710 740,710"/>',
        '<polygon data-part="motor" points="255,800 415,800 415,940 255,940"/>',
        '<polygon data-part="idler" points="445,780 580,780 580,915 445,915"/>',
        '<polygon data-part="blower" points="610,765 808,765 808,942 610,942"/>',
      ].join('\n'),
      anchor: {
        doorswitch: [788, 246], drum: [520, 400], belt: [240, 560], lint: [514, 667], sensor: [516, 701],
        frollers: [260, 684], motor: [335, 870], idler: [512, 850], blower: [710, 855],
      },
    },
    {
      key: 'back', label: 'Back · panel off',
      alt: 'Back of a titanium gray electric dryer with the rear panel removed: the back of the stainless drum on two black support rollers, the tall heater housing on the right with the coiled heating element behind a window, a round thermostat on the housing below it, a small thermal fuse on the exhaust duct, the round exhaust outlet at the bottom center and a black terminal block with three screws at the lower left.',
      baseImage: '/images/guides/electrolux-dryer/cutaway-back',
      baseSize: [1365, 1425],
      viewBox: [60, 20, 910, 950],
      hidden: [
        { id: 'pHeat', d: 'M842,560 C842,460 842,360 842,260' },
        { id: 'pOut', d: 'M540,760 C540,820 540,870 540,950' },
      ],
      flows: [
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
        { id: 'fOut', cls: 'vent', href: 'pOut' },
      ],
      shapes: [
        '<polygon data-part="drum" points="120,85 725,85 725,612 120,612"/>',
        '<polygon data-part="element" points="760,75 925,75 925,600 760,600"/>',
        '<polygon data-part="thermostat" points="806,612 894,612 894,694 806,694"/>',
        '<polygon data-part="fuse" points="735,802 818,802 818,862 735,862"/>',
        '<polygon data-part="exhaust" points="445,785 635,785 635,970 445,970"/>',
        '<polygon data-part="terminal" points="148,795 302,795 302,895 148,895"/>',
        '<polygon data-part="rollers" points="112,618 250,618 250,740 112,740"/>',
        '<polygon data-part="rollers" points="590,618 728,618 728,740 590,740"/>',
      ].join('\n'),
      anchor: {
        element: [842, 330], thermostat: [850, 653], fuse: [776, 832], exhaust: [540, 878], terminal: [225, 845],
        rollers: [180, 680],
      },
    },
    {
      key: 'vent', label: 'Behind the dryer',
      alt: 'A titanium gray dryer stacked on a matching washer, pulled a little out from the laundry room wall: a semi-rigid aluminum vent duct runs from the outlet on the side of the dryer in a sagging loop to a round wall vent with gray lint caught at both joints, and a black power cord runs to a wall outlet.',
      baseImage: '/images/guides/electrolux-dryer/cutaway-vent',
      baseSize: [915, 1020],
      viewBox: [400, 320, 610, 680],
      hidden: [
        { id: 'pVent', d: 'M580,440 C640,470 690,520 700,600 C700,520 700,460 700,430' },
      ],
      flows: [
        { id: 'fVent', cls: 'vent', href: 'pVent' },
      ],
      shapes: [
        '<polygon data-part="ventduct" points="555,400 640,410 720,480 725,700 700,860 650,950 615,940 625,520 560,470"/>',
        '<polygon data-part="walljoint" points="650,370 748,370 748,498 650,498"/>',
        '<polygon data-part="outlet" points="518,385 572,385 572,492 518,492"/>',
        '<polygon data-part="power" points="895,570 1005,570 1005,700 895,700"/>',
      ].join('\n'),
      anchor: {
        ventduct: [680, 700], walljoint: [700, 434], outlet: [545, 440], power: [950, 635],
      },
    },
  ],
  controls: { start: 'Run a dry cycle', steam: 'Runs but no heat', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'Heat' },
    { cls: 'v', text: 'Airflow out' },
  ],
  idle: 'Tap any part on any of the three pictures, or run a dry cycle and follow the air from the heater, through the drum and out to the wall.',
  lead: 'Two walk-throughs: how an Electrolux dryer tumbles, heats and vents, and the order we check things when it runs but won\'t heat.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years of lint and loads.',
  },
  scale: {
    part: 'lint',
    on: 'Years-later mode: tap the lint filter, the vent duct, a rear drum roller or the moisture sensor bars to see good next to years of use.',
    off: 'Back to a well-kept dryer.',
  },
  negParts: ['lint', 'ventduct', 'rollers', 'sensor'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    lint: 'Felted with lint and dryer-sheet film. Air barely moves.',
    ventduct: 'Crushed and packed with lint. No heat, and a fire risk.',
    rollers: 'Rubber flattened and cracked, shafts worn. A rumble, then a thump.',
    sensor: 'Coated with fabric-softener film. Cycles end early, clothes come out damp.',
  },
  parts: {
    doorswitch: {
      c: 'Controls · technician',
      n: 'Door switch',
      b: 'Tells the dryer the door is shut.',
      w: 'Won\'t start with the door closed: $145 to $245.',
    },
    drum: {
      c: 'Drum',
      n: 'Drum',
      b: 'Turns on rollers at the front and back.',
      w: 'Scraping or squeaking: check the rollers and glides.',
    },
    belt: {
      c: 'Drive · technician',
      n: 'Drum belt',
      b: 'Runs from the motor around the drum.',
      w: 'Squeal, thump, or a drum that won\'t turn. Belt and idler $195 to $295.',
    },
    lint: {
      c: 'Air · you can check',
      n: 'Lint filter',
      b: 'Catches lint before the blower.',
      w: 'Clean it every load; wash off dryer-sheet film.',
    },
    sensor: {
      c: 'Controls · you can check',
      n: 'Moisture sensor bars',
      b: 'Read how wet the load is.',
      w: 'Stops early or runs forever: wipe them. Replacement $145 to $245.',
    },
    frollers: {
      c: 'Drive · technician',
      n: 'Front drum rollers',
      b: 'Carry the front of the drum.',
      w: 'Squeak or scrape: rollers and bearings $245 to $385.',
    },
    motor: {
      c: 'Drive · technician',
      n: 'Drive motor',
      b: 'Turns the belt and the blower.',
      w: 'Hums but won\'t turn: $385 to $580.',
    },
    idler: {
      c: 'Drive · technician',
      n: 'Idler pulley',
      b: 'Keeps the belt tight.',
      w: 'A squeal that rises with the drum. Replaced with the belt.',
    },
    blower: {
      c: 'Air · technician',
      n: 'Blower',
      b: 'Pulls air through the drum and out.',
      w: 'A sock in the wheel: loud rattle, slow drying.',
    },
    element: {
      c: 'Heat · technician',
      n: 'Heating element',
      b: 'Heats the air on electric models.',
      w: 'Wears out around year 8 to 12, sooner with a blocked vent. $285 to $425.',
    },
    thermostat: {
      c: 'Heat · technician',
      n: 'Thermostats',
      b: 'Cycle the heat and cut it if it runs hot.',
      w: 'Checked with the fuse on every no-heat call.',
    },
    fuse: {
      c: 'Heat · technician',
      n: 'Thermal fuse',
      b: 'Breaks the heat circuit if the dryer overheats.',
      w: 'Blows from a blocked vent. Fuse and vent check $145 to $245.',
    },
    exhaust: {
      c: 'Air · you can check',
      n: 'Exhaust outlet',
      b: 'Where hot air leaves the dryer.',
      w: 'Lint builds up right at the collar.',
    },
    terminal: {
      c: 'Power · technician',
      n: 'Power terminal block',
      b: 'Where the 240-volt cord connects.',
      w: 'A burned terminal: no heat or no power.',
    },
    rollers: {
      c: 'Drive · technician',
      n: 'Rear drum rollers',
      b: 'Carry the back of the drum.',
      w: 'Rumble or thump on every turn: $245 to $385.',
    },
    ventduct: {
      c: 'Air · you can check',
      n: 'Vent duct',
      b: 'Carries hot air outside.',
      w: 'Crushed or packed with lint: the top cause of no heat, and a fire risk.',
    },
    walljoint: {
      c: 'Air · you can check',
      n: 'Wall connection',
      b: 'Where the duct enters the wall run.',
      w: 'Lint packs here. Clean the full run once a year.',
    },
    outlet: {
      c: 'Air · you can check',
      n: 'Dryer outlet connection',
      b: 'Where the duct clamps to the dryer.',
      w: 'Pushing the dryer back crushes the duct here.',
    },
    power: {
      c: 'Power · you can check',
      n: '240-volt outlet',
      b: 'Electric dryers run on a double breaker.',
      w: 'One tripped half: the drum turns, no heat. Reset both halves.',
    },
  },
  brew: [
    {
      t: `Door shut: the ${t('doorswitch', 'door switch')} closes and the ${t('motor', 'motor')} starts.`,
      cool: ['doorswitch', 'motor'], view: 'front',
      s: 'No start? The door switch first.',
    },
    {
      t: `The ${t('belt', 'belt')} turns the drum on its ${t('frollers', 'rollers')}, kept tight by the ${t('idler', 'idler')}.`,
      sc: 'Worn rollers scrape; a dry idler squeals.',
      glow: ['motor'], cool: ['belt', 'frollers', 'idler'], view: 'front',
      s: 'The blower spins on the same shaft.',
    },
    {
      t: `The ${t('element', 'element')} heats the air; the ${t('thermostat', 'thermostats')} and ${t('fuse', 'fuse')} keep it in range.`,
      sc: 'A coil burned open: it tumbles cold.',
      glow: ['element'], cool: ['thermostat', 'fuse', 'rollers'], flows: ['fHeat'], view: 'back',
      s: 'Gas models use an igniter and a gas valve instead.',
    },
    {
      t: `The ${t('blower', 'blower')} pulls the air through the drum and the ${t('lint', 'lint filter')}.`,
      sc: 'A felted screen: twice the drying time.',
      glow: ['blower'], cool: ['lint', 'sensor'], flows: ['fAir'], view: 'front',
      s: 'The sensor bars read the load.',
    },
    {
      t: `Out the ${t('exhaust', 'outlet')}, along the ${t('ventduct', 'duct')} and through the ${t('walljoint', 'wall')}.`,
      sc: 'A crushed duct: the heat has nowhere to go.',
      cool: ['exhaust', 'ventduct', 'walljoint', 'outlet'], flows: ['fVent', 'fOut'], view: 'vent',
      s: 'A clogged vent is a leading cause of dryer fires.',
    },
  ],
  steam: [
    {
      t: `First the airflow: the ${t('lint', 'lint filter')}, the ${t('ventduct', 'duct')}, the ${t('walljoint', 'wall run')}, and both halves of the ${t('power', 'breaker')}.`,
      glow: ['ventduct', 'walljoint', 'power'], flows: ['fVent'], view: 'vent',
      s: 'Cheapest fix, and a fire hazard cleared.',
    },
    {
      t: `Then the ${t('fuse', 'thermal fuse')} and ${t('thermostat', 'thermostats')}.`,
      glow: ['fuse', 'thermostat'], view: 'back',
      s: 'Fuse and vent check: $145 to $245.',
    },
    {
      t: `Then the ${t('element', 'heating element')}.`,
      glow: ['element'], view: 'back',
      s: 'Element: $285 to $425.',
    },
  ],
  done: {
    brew: 'Tumbled, heated and vented. Tap any part, or see what we check when it won\'t heat.',
    brewsc: 'That is an Electrolux after years of lint and loads. Turn the mode off to compare.',
    steam: 'Vent, fuse, element: in that order, so a new part doesn\'t blow again. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Electrolux dryer is doing. Red is what we check first, blue is next.',
    items: {
      noheat: {
        t: 'Runs but no heat',
        s: ['ventduct', 'power', 'fuse', 'element'],
        u: 'Vent, breaker, fuse, element.',
        c: 'Clean the filter and vent; reset both breaker halves.',
      },
      slow: {
        t: 'Takes two cycles',
        s: ['lint', 'ventduct', 'sensor'],
        u: 'Airflow or the sensor bars.',
        c: 'Wash the lint screen; clean the vent.',
      },
      squeal: {
        t: 'Squealing',
        s: ['idler', 'belt', 'frollers'],
        u: 'Idler pulley or front rollers.',
        c: 'Note when it squeals: start or all cycle.',
      },
      thump: {
        t: 'Thumping or rumbling',
        s: ['rollers', 'frollers'],
        u: 'Worn drum rollers.',
        c: 'Turn the drum by hand: it should be smooth.',
      },
      nostart: {
        t: 'Won\'t start',
        s: ['doorswitch', 'fuse', 'motor'],
        u: 'Door switch, fuse or motor.',
        c: 'Check the breaker and that the door latches.',
      },
      noturn: {
        t: 'Runs, drum doesn\'t turn',
        s: ['belt', 'idler'],
        u: 'A broken belt.',
        c: 'Turn the drum by hand: no resistance means the belt.',
      },
      hot: {
        t: 'Outside gets very hot',
        s: ['ventduct', 'exhaust', 'thermostat'],
        u: 'A blocked vent. Stop using it.',
        c: 'Unplug it and clear the vent first.',
      },
      stops: {
        t: 'Stops too early',
        s: ['sensor', 'lint'],
        u: 'Dirty sensor bars.',
        c: 'Wipe the bars with rubbing alcohol.',
      },
    },
  },
};
