// Frigidaire electric dryer (base FFRE / FFLE / GLER and Gallery). Three generated pictures with no brand
// marks: the front with the panel and door off (1024 grid, served x 140–900, y 120–1000), the back with
// the rear panel off (served x 130–910, y 90–970) and the dryer pulled out with its foil vent to the wall
// (served x 100–1000, y 60–960; wall plate blurred). Facts from brands/frigidaire-dryer-repair; prices at
// the higher of our dryer ranges (owner ruling 2026-12-23).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const frigidaireDryer: CutawayData = {
  slug: 'frigidaire-dryer',
  scope: 'frd',
  imgPrefix: 'frigidaire-dryer',
  figLabel: 'FIG. 01 · Frigidaire electric dryer: the front and back with the panels off, and the vent to the wall',
  views: [
    {
      key: 'front', label: 'Front · panel off',
      alt: 'White electric dryer with the front panel and door removed: the galvanized drum with a black drive belt looped around it, a door switch at the top right, the lint filter slot along the bottom of the drum opening, two metal moisture sensor bars below it, two white front drum rollers on the lower bulkhead, and below the drum the drive motor with a spring-loaded idler arm and the white blower housing.',
      baseImage: '/images/guides/frigidaire-dryer/cutaway-front',
      baseSize: [1140, 1320],
      viewBox: [140, 120, 760, 880],
      hidden: [
        { id: 'pAir', d: 'M512,640 C512,700 560,760 620,800 C680,830 700,850 710,870' },
      ],
      flows: [
        { id: 'fAir', cls: 'vent', href: 'pAir' },
      ],
      shapes: [
        '<polygon data-part="doorswitch" points="745,140 818,140 818,240 745,240"/>',
        '<polygon data-part="drum" points="300,220 740,220 740,600 300,600"/>',
        '<polygon data-part="belt" points="212,430 236,330 300,250 316,262 258,340 238,432 246,560 300,650 396,770 374,780 280,662 220,560"/>',
        '<polygon data-part="lint" points="330,636 698,636 698,668 330,668"/>',
        '<polygon data-part="sensor" points="375,698 652,698 652,728 375,728"/>',
        '<polygon data-part="frollers" points="218,690 288,690 288,756 218,756"/>',
        '<polygon data-part="frollers" points="744,690 812,690 812,756 744,756"/>',
        '<polygon data-part="motor" points="445,810 560,810 560,935 445,935"/>',
        '<polygon data-part="idler" points="540,808 612,808 612,862 540,862"/>',
        '<polygon data-part="blower" points="610,805 825,805 825,955 610,955"/>',
      ].join('\n'),
      anchor: {
        doorswitch: [781, 190], drum: [520, 400], belt: [250, 500], lint: [514, 652], sensor: [513, 713],
        frollers: [253, 723], motor: [502, 872], idler: [576, 835], blower: [718, 880],
      },
    },
    {
      key: 'back', label: 'Back · panel off',
      alt: 'Back of a white electric dryer with the rear panel removed: the back of the drum, the tall heater housing on the right with the coiled heating element behind a grille, a round thermostat on the duct beside it, a small thermal fuse on the duct below, the round exhaust outlet at the bottom center, the black power terminal block on the left, and two black drum support rollers at the bottom.',
      baseImage: '/images/guides/frigidaire-dryer/cutaway-back',
      baseSize: [1170, 1320],
      viewBox: [130, 90, 780, 880],
      hidden: [
        { id: 'pHeat', d: 'M772,600 C772,500 772,400 772,310' },
        { id: 'pOut', d: 'M520,700 C520,760 520,800 520,860' },
      ],
      flows: [
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
        { id: 'fOut', cls: 'vent', href: 'pOut' },
      ],
      shapes: [
        '<polygon data-part="element" points="705,295 845,295 845,635 705,635"/>',
        '<polygon data-part="thermostat" points="625,420 695,420 695,500 625,500"/>',
        '<polygon data-part="fuse" points="572,662 612,662 612,735 572,735"/>',
        '<polygon data-part="exhaust" points="465,795 575,795 575,915 465,915"/>',
        '<polygon data-part="terminal" points="175,610 312,610 312,705 175,705"/>',
        '<polygon data-part="rollers" points="252,750 368,750 368,880 252,880"/>',
        '<polygon data-part="rollers" points="665,750 790,750 790,880 665,880"/>',
      ].join('\n'),
      anchor: {
        element: [775, 460], thermostat: [660, 460], fuse: [592, 698], exhaust: [520, 855], terminal: [243, 657],
        rollers: [310, 815],
      },
    },
    {
      key: 'vent', label: 'Behind the dryer',
      alt: 'A white dryer pulled out from the laundry room wall: a crinkled foil vent duct runs from the round outlet on the back of the dryer in a sagging loop up to a ragged hole in the wall with gray lint caught at both ends, and a thick power cord runs to a 240-volt wall receptacle.',
      baseImage: '/images/guides/frigidaire-dryer/cutaway-vent',
      baseSize: [1350, 1350],
      viewBox: [100, 60, 900, 900],
      hidden: [
        { id: 'pVent', d: 'M400,560 C520,640 620,640 660,520 C690,420 700,320 760,230' },
      ],
      flows: [
        { id: 'fVent', cls: 'vent', href: 'pVent' },
      ],
      shapes: [
        '<polygon data-part="ventduct" points="430,500 560,560 620,500 620,330 720,250 790,290 720,420 700,560 640,670 500,690 420,640"/>',
        '<polygon data-part="walljoint" points="712,168 832,168 832,300 712,300"/>',
        '<polygon data-part="outlet" points="330,450 430,450 430,650 330,650"/>',
        '<polygon data-part="power" points="880,240 1005,240 1005,385 880,385"/>',
      ].join('\n'),
      anchor: {
        ventduct: [600, 600], walljoint: [772, 234], outlet: [380, 550], power: [942, 312],
      },
    },
  ],
  controls: { start: 'Run a dry cycle', steam: 'Runs but no heat', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'Heat' },
    { cls: 'v', text: 'Airflow out' },
  ],
  idle: 'Tap any part on any of the three pictures, or run a dry cycle and follow the air from the heater, through the drum and out to the wall.',
  lead: 'Two walk-throughs: how a Frigidaire dryer tumbles, heats and vents, and the order we check things when it runs but won\'t heat.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years of lint and loads.',
  },
  scale: {
    part: 'lint',
    on: 'Years-later mode: tap the lint filter, the vent duct, a front drum roller or the heating element to see good next to years of use.',
    off: 'Back to a well-kept dryer.',
  },
  negParts: ['lint', 'ventduct', 'frollers', 'element'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    lint: 'Felted with lint and dryer-sheet film. Air barely moves.',
    ventduct: 'Crushed and packed with lint. No heat, and a fire risk.',
    frollers: 'Front bearing pads worn through. The drum scrapes.',
    element: 'A coil burned open. It tumbles cold.',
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
    brewsc: 'That is a Frigidaire after years of lint and loads. Turn the mode off to compare.',
    steam: 'Vent, fuse, element: in that order, so a new part doesn\'t blow again. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Frigidaire dryer is doing. Red is what we check first, blue is next.',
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
