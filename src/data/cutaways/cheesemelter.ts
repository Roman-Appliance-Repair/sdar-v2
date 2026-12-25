// Commercial gas cheese melter (range- or wall-mounted infrared finishing broiler). Two generated
// pictures: the unit above a range, lit (served x 80–940, y 170–730) and the burner box on the bench with
// the top and the control side off (1200 grid, served x 40–1160, y 30–840). Prices from our commercial
// salamander page (same burner, igniter, thermocouple and valve family) and commercial element pages for
// electric models; $120 commercial diagnostic.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const cheesemelter: CutawayData = {
  slug: 'cheesemelter',
  scope: 'chm',
  imgPrefix: 'cheesemelter',
  figLabel: 'FIG. 01 · Gas cheese melter: lit above the range, and the burner box with the cover and control side off',
  views: [
    {
      key: 'front', label: 'Lit, above the range',
      alt: 'A stainless gas cheese melter mounted above a restaurant range: four glowing infrared ceramic burner panels across the top inside, side rack slots, a chrome wire rack holding a cast iron skillet of melted cheese, a crumb tray underneath and two control knobs on the right side panel.',
      baseImage: '/images/guides/cheesemelter/cutaway-front',
      baseSize: [1290, 840],
      viewBox: [80, 170, 860, 560],
      hidden: [
        { id: 'pHeat', d: 'M480,380 C480,410 480,440 480,470' },
      ],
      flows: [
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
      ],
      shapes: [
        '<polygon data-part="burners" points="282,302 692,302 692,458 282,458"/>',
        '<polygon data-part="slots" points="186,312 256,312 256,520 186,520"/>',
        '<polygon data-part="rack" points="192,452 780,452 780,536 192,536"/>',
        '<polygon data-part="tray" points="196,538 778,538 778,610 196,610"/>',
        '<polygon data-part="knobs" points="818,378 890,378 890,552 818,552"/>',
        '<polygon data-part="shell" points="110,196 916,196 916,268 110,268"/>',
      ].join('\n'),
      anchor: {
        burners: [487, 380], slots: [221, 416], rack: [486, 494], tray: [487, 574], knobs: [854, 465], shell: [513, 232],
      },
    },
    {
      key: 'inside', label: 'Cover off',
      alt: 'The burner box of a commercial gas cheese melter on a workbench with the top cover and control side removed: two rectangular infrared ceramic burners with perforated tiles, a gas manifold pipe, brass valve fittings behind the knob stems, a pilot burner with a copper thermocouple lead, and a gas pressure regulator at the inlet.',
      baseImage: '/images/guides/cheesemelter/cutaway-inside',
      baseSize: [1680, 1215],
      viewBox: [40, 30, 1120, 810],
      hidden: [
        { id: 'pGas', d: 'M1040,270 C960,240 860,220 760,220 C700,300 640,400 600,560' },
      ],
      flows: [
        { id: 'fGas', cls: 'cold', href: 'pGas' },
      ],
      shapes: [
        '<polygon data-part="iburner" points="312,198 560,160 668,214 470,400 312,330"/>',
        '<polygon data-part="iburner2" points="600,452 790,250 978,330 800,566 600,520"/>',
        '<polygon data-part="manifold" points="620,180 900,180 900,250 770,250 570,470 520,450 740,222 620,222"/>',
        '<polygon data-part="pilot" points="424,450 484,450 484,528 424,528"/>',
        '<polygon data-part="thermocouple" points="484,500 600,560 600,600 560,600 484,540"/>',
        '<polygon data-part="valve" points="572,552 732,552 732,640 572,640"/>',
        '<polygon data-part="stem" points="500,668 580,668 580,752 500,752"/>',
        '<polygon data-part="regulator" points="904,184 1048,184 1048,292 904,292"/>',
      ].join('\n'),
      anchor: {
        iburner: [480, 280], iburner2: [790, 410], manifold: [700, 300], pilot: [454, 489], thermocouple: [550, 560],
        valve: [652, 596], stem: [540, 710], regulator: [976, 238],
      },
    },
  ],
  controls: { start: 'Fire it', steam: 'Won\'t light or heat', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Gas' },
    { cls: 'h', text: 'Infrared heat' },
  ],
  idle: 'Tap any part on either picture, or fire it and follow the gas from the regulator to the glowing burners.',
  lead: 'Two walk-throughs: how a cheese melter finishes a plate in seconds, and the order our techs check one that won\'t light or heat evenly.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether a line cook can check it or it needs a technician. Turn on the years-later mode to see three parts after years of service.',
  },
  scale: {
    part: 'burners',
    on: 'Years-later mode: tap the burners, the thermocouple or the crumb tray to see good next to years of service.',
    off: 'Back to a well-kept cheese melter.',
  },
  negParts: ['burners', 'iburner', 'iburner2', 'thermocouple', 'tray'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    burners: 'Cracked ceramic tiles. Cold spots, and flame where it should glow.',
    iburner: 'Cracked ceramic tiles. Cold spots, and flame where it should glow.',
    iburner2: 'Cracked ceramic tiles. Cold spots, and flame where it should glow.',
    thermocouple: 'A burnt thermocouple. The pilot won\'t hold and the burners won\'t open.',
    tray: 'A tray full of burnt cheese and grease. Smoke, and a fire risk under the burners.',
  },
  parts: {
    burners: {
      c: 'Heat · technician',
      n: 'Infrared burners',
      b: 'Ceramic tiles glow orange and throw heat straight down.',
      w: 'Cracked tiles from cleaning spray or knocks make cold spots. Burner replacement $480 to $720.',
    },
    slots: {
      c: 'Body · you can check',
      n: 'Rack slots',
      b: 'Set how close the food sits to the burners.',
      w: 'Bent slots let the rack tip and drop food.',
    },
    rack: {
      c: 'Body · you can check',
      n: 'Wire rack',
      b: 'Holds plates and skillets under the heat.',
      w: 'Grate or rack replacement $290 to $540.',
    },
    tray: {
      c: 'Cleaning · you can check',
      n: 'Crumb tray',
      b: 'Catches drips and cheese.',
      w: 'Empty it every shift. A full tray smokes and can catch.',
    },
    knobs: {
      c: 'Controls · you can check',
      n: 'Control knobs',
      b: 'One per burner; open the gas valves.',
      w: 'A loose knob can spin without turning the valve.',
    },
    shell: {
      c: 'Body · you can check',
      n: 'Cabinet and mount',
      b: 'Holds the burners above the range or on the wall.',
      w: 'Loose wall or riser bolts: tell us, don\'t keep cooking under it.',
    },
    iburner: {
      c: 'Heat · technician',
      n: 'Infrared burner',
      b: 'Ceramic burner fed from its own valve.',
      w: '$480 to $720 to replace.',
    },
    iburner2: {
      c: 'Heat · technician',
      n: 'Infrared burner',
      b: 'The second burner, its own valve and knob.',
      w: 'One side cold, the other fine: start with this burner and its valve.',
    },
    manifold: {
      c: 'Gas · technician',
      n: 'Gas manifold',
      b: 'Carries gas to both burners.',
      w: 'Leaks at the joints. Always leak-tested after work.',
    },
    pilot: {
      c: 'Ignition · technician',
      n: 'Pilot burner',
      b: 'A small standing flame that lights the main burners.',
      w: 'Clogged by grease: weak pilot, slow light. Pilot service $260 to $440.',
    },
    thermocouple: {
      c: 'Safety · technician',
      n: 'Thermocouple',
      b: 'Proves the pilot is lit so gas can flow.',
      w: 'Pilot won\'t stay lit when you let go. $220 to $340.',
    },
    valve: {
      c: 'Gas · technician',
      n: 'Gas valve',
      b: 'Meters gas to one burner.',
      w: 'Sticks or leaks with age. $580 to $880.',
    },
    stem: {
      c: 'Controls · technician',
      n: 'Valve stem',
      b: 'Where the knob connects.',
      w: 'Grease makes it stiff; forcing it breaks it.',
    },
    regulator: {
      c: 'Gas · technician',
      n: 'Pressure regulator',
      b: 'Holds gas pressure steady for the burners.',
      w: 'Wrong pressure: weak glow or lazy yellow flame.',
    },
  },
  brew: [
    {
      t: `Gas comes through the ${t('regulator', 'regulator')} into the ${t('manifold', 'manifold')}.`,
      cool: ['regulator', 'manifold'], flows: ['fGas'], view: 'inside',
      s: 'Steady pressure, no leaks.',
    },
    {
      t: `The ${t('pilot', 'pilot')} burns; the ${t('thermocouple', 'thermocouple')} proves it.`,
      sc: 'A burnt thermocouple: the pilot won\'t hold.',
      glow: ['pilot', 'thermocouple'], view: 'inside',
      s: 'No pilot, no gas to the burners.',
    },
    {
      t: `Turn a ${t('knobs', 'knob')}: the ${t('valve', 'valve')} opens and the ${t('iburner', 'burner')} lights off the pilot.`,
      glow: ['valve', 'iburner', 'iburner2'], view: 'inside',
      s: 'A minute or two to full glow.',
    },
    {
      t: `The ${t('burners', 'burners')} glow and melt the cheese on the ${t('rack', 'rack')}.`,
      sc: 'Cracked tiles and a full tray: cold spots and smoke.',
      glow: ['burners'], cool: ['rack', 'tray'], flows: ['fHeat'], view: 'front',
      s: 'Seconds per plate.',
    },
  ],
  steam: [
    {
      t: `First the ${t('pilot', 'pilot')}: lit, and does it stay lit?`,
      glow: ['pilot', 'thermocouple'], view: 'inside',
      s: 'Most no-heat calls start here.',
    },
    {
      t: `Then each ${t('valve', 'valve')} and ${t('iburner', 'burner')}, one side at a time.`,
      glow: ['valve', 'iburner', 'iburner2'], view: 'inside',
      s: 'One cold side points here.',
    },
    {
      t: `Then the ${t('burners', 'tiles')} and the ${t('tray', 'crumb tray')}.`,
      glow: ['burners', 'tray'], view: 'front',
      s: 'Cracks and grease.',
    },
    {
      t: `Last the ${t('regulator', 'regulator')} and a full leak check.`,
      glow: ['regulator', 'manifold'], view: 'inside',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Cheese melted in seconds. Tap any part, or see how we check one that won\'t light.',
    brewsc: 'That is a cheese melter after years on the line. Turn the mode off to compare.',
    steam: 'Pilot, valves and burners, tiles and tray, then gas pressure. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your cheese melter is doing. Red is what we check first, blue is next.',
    items: {
      nolight: {
        t: 'Won\'t light at all',
        s: ['pilot', 'thermocouple', 'regulator'],
        u: 'No pilot, or the pilot isn\'t proven.',
        c: 'Check the gas shutoff behind the line is open.',
      },
      pilotout: {
        t: 'Pilot goes out',
        s: ['thermocouple', 'pilot'],
        u: 'A worn thermocouple or a dirty pilot.',
        c: 'Note whether it goes out right away or mid-service.',
      },
      oneside: {
        t: 'One side cold',
        s: ['iburner2', 'valve', 'iburner'],
        u: 'That burner\'s valve, or the burner itself.',
        c: 'Try both knobs and note which side stays dark.',
      },
      spots: {
        t: 'Patchy, uneven melt',
        s: ['burners', 'rack'],
        u: 'Cracked tiles or a rack set too low.',
        c: 'Look for dark patches on the glowing tiles.',
      },
      yellow: {
        t: 'Yellow, lazy flame',
        s: ['regulator', 'burners'],
        u: 'Wrong pressure or air, or grease in the burner.',
        c: 'The tiles should glow orange, not flame.',
      },
      smell: {
        t: 'Smell gas',
        s: ['manifold', 'valve'],
        u: 'A leak at a joint or a valve.',
        c: 'Shut the gas to the line and call. No flame near it.',
      },
    },
  },
};
