// Built-in / countertop gas pizza oven (Alfresco, Lynx, Wolf outdoor class). Two generated pictures:
// the oven on the island burning (served x 0–1024, y 120–1000) and the oven on the bench with the side
// and bottom panels off (1200 grid, served x 100–1200, y 20–880). Prices from /outdoor/pizza-oven-repair/
// built-in rows; $89 outdoor diagnostic. No wood-fired ovens (SCAQMD; we don't service them).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const gasPizzaOven: CutawayData = {
  slug: 'gas-pizza-oven',
  scope: 'gpz',
  imgPrefix: 'gas-pizza-oven',
  figLabel: 'FIG. 01 · Gas pizza oven: lit on the island, and on the bench with the side and bottom panels off',
  views: [
    {
      key: 'front', label: 'Lit, from the front',
      alt: 'A stainless built-in gas pizza oven on an outdoor kitchen island at dusk: a blue gas flame rolling along the back under the dome, a pizza stone hearth, a landing shelf, a dial thermometer above the mouth, a control knob and an igniter button on the front panel, and a chimney flue on top.',
      baseImage: '/images/guides/gas-pizza-oven/cutaway-front',
      baseSize: [1536, 1320],
      viewBox: [0, 120, 1024, 880],
      hidden: [
        { id: 'pFlame', d: 'M330,560 C420,460 600,400 760,420' },
        { id: 'pFlue', d: 'M550,360 C550,300 550,230 550,140' },
      ],
      flows: [
        { id: 'fFlame', cls: 'hot', href: 'pFlame' },
        { id: 'fFlue', cls: 'vent', href: 'pFlue' },
      ],
      shapes: [
        '<polygon data-part="flue" points="476,120 626,120 626,190 476,190"/>',
        '<polygon data-part="thermometer" points="444,222 540,222 540,320 444,320"/>',
        '<polygon data-part="flame" points="310,380 835,380 835,572 310,590"/>',
        '<polygon data-part="stone" points="220,578 838,572 838,672 220,640"/>',
        '<polygon data-part="shelf" points="130,644 850,672 850,748 130,706"/>',
        '<polygon data-part="knob" points="626,768 718,768 718,858 626,858"/>',
        '<polygon data-part="button" points="746,798 790,798 790,842 746,842"/>',
      ].join('\n'),
      anchor: {
        flue: [551, 155], thermometer: [492, 271], flame: [572, 480], stone: [529, 622], shelf: [490, 696],
        knob: [672, 813], button: [768, 820],
      },
    },
    {
      key: 'inside', label: 'Panels off',
      alt: 'A stainless gas pizza oven on a workbench with the side and bottom panels removed: white ceramic fiber insulation packed over the dome, the pizza stone, a perforated burner tube burning blue under the back of the hearth, a thermocouple rod and a white ceramic igniter electrode with an orange wire, a brass gas valve behind the control knob, and a black hose running down to a propane regulator on the tank.',
      baseImage: '/images/guides/gas-pizza-oven/cutaway-inside',
      baseSize: [1650, 1290],
      viewBox: [100, 20, 1100, 860],
      hidden: [
        { id: 'pGas', d: 'M1020,820 C1120,700 1100,560 930,515 C800,500 500,470 300,460' },
      ],
      flows: [
        { id: 'fGas', cls: 'cold', href: 'pGas' },
      ],
      shapes: [
        '<polygon data-part="insulation" points="140,140 520,96 960,110 960,350 140,350"/>',
        '<polygon data-part="istone" points="518,360 972,360 972,410 518,410"/>',
        '<polygon data-part="burner" points="236,410 462,410 462,512 236,512"/>',
        '<polygon data-part="thermocouple" points="600,458 716,458 716,538 674,538 600,486"/>',
        '<polygon data-part="igniter" points="612,494 674,494 674,556 612,556"/>',
        '<polygon data-part="valve" points="786,452 862,452 862,536 786,536"/>',
        '<polygon data-part="iknob" points="846,474 930,474 930,556 846,556"/>',
        '<polygon data-part="regulator" points="976,780 1070,780 1070,860 976,860"/>',
      ].join('\n'),
      anchor: {
        insulation: [550, 230], istone: [745, 385], burner: [349, 461], thermocouple: [658, 474], igniter: [643, 525],
        valve: [824, 494], iknob: [888, 515], regulator: [1023, 820],
      },
    },
  ],
  controls: { start: 'Light it', steam: 'Won\'t light or stay lit', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Gas' },
    { cls: 'h', text: 'Flame and heat' },
    { cls: 'v', text: 'Exhaust' },
  ],
  idle: 'Tap any part on either picture, or light it and follow the gas from the tank to the flame under the dome.',
  lead: 'Two walk-throughs: how a gas pizza oven lights and heats the stone, and the order our techs check one that won\'t light or stay lit.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see two parts after years of high heat.',
  },
  scale: {
    part: 'thermocouple',
    on: 'Years-later mode: tap the thermocouple or the stone to see good next to years of use.',
    off: 'Back to a well-kept oven.',
  },
  negParts: ['thermocouple', 'stone', 'istone'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    thermocouple: 'A burnt, scaled thermocouple. The flame lights, then dies when you let go of the knob.',
    stone: 'A cracked, scorched stone. Usually moisture and a fast heat-up.',
    istone: 'A cracked, scorched stone. Usually moisture and a fast heat-up.',
  },
  parts: {
    flue: {
      c: 'Exhaust · you can check',
      n: 'Chimney flue',
      b: 'Lets combustion gases out of the dome.',
      w: 'Blocked by a cover, nests or soot: weak, yellow, smoky flame.',
    },
    thermometer: {
      c: 'Gauge · you can check',
      n: 'Dome thermometer',
      b: 'Shows air temperature under the dome.',
      w: 'It reads the air, not the stone. An infrared thermometer on the stone tells the truth.',
    },
    flame: {
      c: 'Heat · technician',
      n: 'Flame',
      b: 'Rolls from the back burner up under the dome and down onto the pizza.',
      w: 'Should be mostly blue. Lazy and yellow points to air, gas pressure or a dirty burner.',
    },
    stone: {
      c: 'Hearth · you can check',
      n: 'Pizza stone',
      b: 'Stores heat and cooks the base.',
      w: 'Cracks from moisture and fast heat-ups. Built-in hearth replacement $260 to $560.',
    },
    shelf: {
      c: 'Body · you can check',
      n: 'Landing shelf',
      b: 'Where the peel rests going in and out.',
      w: 'Gets hot. Keep covers and towels off it while firing.',
    },
    knob: {
      c: 'Controls · you can check',
      n: 'Control knob',
      b: 'Opens the gas valve; pushed in, it holds the safety valve open while lighting.',
      w: 'Hold it in 20 to 30 seconds after lighting so the thermocouple heats.',
    },
    button: {
      c: 'Ignition · you can check',
      n: 'Igniter button',
      b: 'Fires the spark at the burner.',
      w: 'Many use a battery: try a fresh one first. Built-in ignition repair $200 to $440.',
    },
    insulation: {
      c: 'Insulation · technician',
      n: 'Ceramic fiber insulation',
      b: 'Holds the heat in the dome so the stone gets hot.',
      w: 'Wet, crushed or shifted: long heat-ups and a hot outer shell. Refractory rebuild $440 to $780 plus materials.',
    },
    istone: {
      c: 'Hearth · you can check',
      n: 'Pizza stone',
      b: 'Stores heat and cooks the base.',
      w: 'Built-in hearth replacement $260 to $560.',
    },
    burner: {
      c: 'Heat · technician',
      n: 'Burner tube',
      b: 'Spreads the flame under the back of the hearth.',
      w: 'Spiders, grease and rust block ports: uneven or weak flame.',
    },
    thermocouple: {
      c: 'Safety · technician',
      n: 'Thermocouple',
      b: 'Tells the safety valve a flame is there.',
      w: 'Burnt or out of the flame: the oven goes out when you let go of the knob.',
    },
    igniter: {
      c: 'Ignition · technician',
      n: 'Igniter electrode',
      b: 'Throws the spark at the burner.',
      w: 'Cracked ceramic, wrong gap or a broken wire: no spark. Built-in ignition $200 to $440.',
    },
    valve: {
      c: 'Gas · technician',
      n: 'Gas valve',
      b: 'Meters gas to the burner and holds the flame-safety magnet.',
      w: 'Sticks or leaks with age. Built-in valve assembly $260 to $440. Always leak-tested after.',
    },
    iknob: {
      c: 'Controls · you can check',
      n: 'Control knob',
      b: 'Turns the valve stem.',
      w: 'A loose or cracked knob can strip the stem.',
    },
    regulator: {
      c: 'Gas · you can check',
      n: 'Propane regulator',
      b: 'Drops tank pressure to what the burner wants.',
      w: 'Gone into bypass: a tiny flame that never gets hot. Reset it with every valve closed.',
    },
  },
  brew: [
    {
      t: `Gas comes from the ${t('regulator', 'regulator')} to the ${t('valve', 'valve')} behind the ${t('iknob', 'knob')}.`,
      cool: ['regulator', 'valve', 'iknob'], flows: ['fGas'], view: 'inside',
      s: 'No leaks, steady pressure.',
    },
    {
      t: `The ${t('igniter', 'igniter')} sparks the ${t('burner', 'burner')}; the ${t('thermocouple', 'thermocouple')} heats and holds the valve open.`,
      sc: 'A burnt thermocouple: it goes out when you let go.',
      glow: ['igniter', 'burner', 'thermocouple'], view: 'inside',
      s: 'Hold the knob in while it heats.',
    },
    {
      t: `The ${t('flame', 'flame')} rolls under the dome and the ${t('stone', 'stone')} soaks up heat.`,
      sc: 'A cracked stone: cold spots and burnt bases.',
      glow: ['flame', 'stone'], cool: ['thermometer'], flows: ['fFlame'], view: 'front',
      s: 'Stone heat takes longer than air heat.',
    },
    {
      t: `Exhaust leaves through the ${t('flue', 'flue')}; the ${t('insulation', 'insulation')} keeps the heat inside.`,
      cool: ['insulation', 'istone'], view: 'inside',
      s: 'Hot stone, cool shell.',
    },
  ],
  steam: [
    {
      t: `First the tank, the ${t('regulator', 'regulator')} reset and the ${t('button', 'igniter button')} battery.`,
      glow: ['regulator'], view: 'inside',
      s: 'Most no-light calls end here.',
    },
    {
      t: `Then the ${t('igniter', 'igniter')} and the ${t('burner', 'burner ports')}.`,
      glow: ['igniter', 'burner'], view: 'inside',
      s: 'Spark gap, wire, spiders.',
    },
    {
      t: `Then the ${t('thermocouple', 'thermocouple')} and the ${t('valve', 'valve')}.`,
      glow: ['thermocouple', 'valve'], view: 'inside',
      s: 'Lights but won\'t stay lit points here.',
    },
    {
      t: `Last the ${t('stone', 'stone')}, the ${t('flue', 'flue')} and the ${t('insulation', 'insulation')}.`,
      glow: ['stone', 'flue'], view: 'front',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Stone hot, shell cool. Tap any part, or see how we check one that won\'t light.',
    brewsc: 'That is a gas pizza oven after years of high heat. Turn the mode off to compare.',
    steam: 'Gas supply, spark, flame safety, then stone and insulation. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your pizza oven is doing. Red is what we check first, blue is next.',
    items: {
      nospark: {
        t: 'No click, no spark',
        s: ['button', 'igniter'],
        u: 'A dead battery, a broken wire or a cracked electrode.',
        c: 'Try a fresh battery in the igniter.',
      },
      nolight: {
        t: 'Sparks but won\'t light',
        s: ['regulator', 'burner', 'valve'],
        u: 'No gas reaching the burner, or blocked ports.',
        c: 'Check the tank isn\'t empty and the hose isn\'t kinked.',
      },
      goesout: {
        t: 'Goes out when I let go',
        s: ['thermocouple', 'valve'],
        u: 'The thermocouple isn\'t proving the flame.',
        c: 'Hold the knob in 30 seconds after it lights.',
      },
      weak: {
        t: 'Small flame, never gets hot',
        s: ['regulator', 'burner', 'insulation'],
        u: 'A regulator in bypass, or heat escaping.',
        c: 'Close everything, disconnect, reconnect, open the tank slowly.',
      },
      burnt: {
        t: 'Burnt tops, pale bases',
        s: ['stone', 'istone', 'flame'],
        u: 'The stone isn\'t up to temperature yet.',
        c: 'Measure the stone with an infrared thermometer, not the dial.',
      },
      smell: {
        t: 'Smell gas',
        s: ['valve', 'regulator'],
        u: 'A leak at a fitting, the hose or the valve.',
        c: 'Close the tank. No flame near it. Soapy water on the fittings, then call.',
      },
    },
  },
};
