// Bertazzoni 36-inch dual-fuel range. Two generated pictures: the front with the oven open (1024 grid, served
// x 20–1014, y 20–1000) and the back with the service panel off (1200 grid, served x 70–1156, y 30–890).
// Prices from /brands/bertazzoni-stove-repair/. $89 diagnostic. The all-gas oven valve is shown and labeled as such.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const bertazzoniRange: CutawayData = {
  slug: 'bertazzoni-range',
  scope: 'btz',
  imgPrefix: 'bertazzoni-range',
  figLabel: 'FIG. 01 · Bertazzoni 36-inch range: the front with the oven open, and the back with the service panel off',
  views: [
    {
      key: 'front', label: 'Oven open',
      alt: 'A glossy red 36-inch range between cream cabinets: brass burners under black cast-iron grates with one lit, a red panel with black knobs and a round temperature gauge, and the oven door down showing two racks, the broil element, a convection fan on the back wall and the woven door seal.',
      baseImage: '/images/guides/bertazzoni-range/cutaway-front',
      baseSize: [1491, 1470],
      viewBox: [20, 20, 994, 980],
      hidden: [
        { id: 'pAir', d: 'M395,435 C500,440 620,470 700,500 M395,435 C400,520 480,580 560,590' },
      ],
      flows: [
        { id: 'fAir', cls: 'hot', href: 'pAir' },
      ],
      shapes: [
        '<polygon data-part="grates" points="50,78 620,42 850,100 848,132 245,180"/>',
        '<polygon data-part="burners" points="235,112 352,112 352,166 235,166"/>',
        '<polygon data-part="burners" points="398,88 508,88 508,134 398,134"/>',
        '<polygon data-part="burners" points="655,90 748,90 748,128 655,128"/>',
        '<polygon data-part="knobs" points="296,236 546,212 546,272 296,296"/>',
        '<polygon data-part="knobs" points="628,198 790,184 790,242 628,258"/>',
        '<polygon data-part="gauge" points="554,202 612,202 612,266 554,266"/>',
        '<polygon data-part="gasket" points="280,378 300,360 770,305 790,325 790,615 770,630 310,712 282,692"/>',
        '<polygon data-part="racks" points="290,482 748,425 748,552 292,630"/>',
        '<polygon data-part="convfan" points="326,376 462,376 462,498 326,498"/>',
        '<polygon data-part="broil" points="352,366 500,348 668,338 668,366 480,392 355,392"/>',
        '<polygon data-part="door" points="300,745 800,642 1000,722 945,788 440,862"/>',
        '<polygon data-part="hinge" points="266,698 298,698 298,748 266,748"/>',
        '<polygon data-part="hinge" points="778,608 806,608 806,644 778,644"/>',
      ].join('\n'),
      anchor: {
        grates: [600, 80], burners: [290, 140], knobs: [420, 254], gauge: [583, 234], gasket: [290, 540], racks: [560, 520], convfan: [394, 440], broil: [600, 360], door: [640, 760], hinge: [282, 723],
      },
    },
    {
      key: 'back', label: 'Back panel off',
      alt: 'The back of a 36-inch range with the service panel off: foil insulation around the oven box, a cooling blower at the top, a round convection fan motor inside a ring element, a green control board, thin sensor wires, a gas pipe with a pressure regulator on the right, an oven gas valve and a white terminal block.',
      baseImage: '/images/guides/bertazzoni-range/cutaway-back',
      baseSize: [1629, 1290],
      viewBox: [70, 30, 1086, 860],
      hidden: [
        { id: 'pGas', d: 'M1015,340 L1025,530 L1010,710 L930,718' },
      ],
      flows: [
        { id: 'fGas', cls: 'cold', href: 'pGas' },
      ],
      shapes: [
        '<polygon data-part="insul" points="193,128 470,128 483,690 205,690"/>',
        '<polygon data-part="insul" points="740,140 830,140 830,268 950,268 935,680 745,685"/>',
        '<polygon data-part="blower" points="508,138 730,138 730,246 508,246"/>',
        '<polygon data-part="board" points="832,120 996,120 996,263 832,263"/>',
        '<polygon data-part="convel" points="462,332 748,332 748,606 628,612 628,692 582,692 582,612 462,606"/>',
        '<polygon data-part="convmotor" points="534,398 682,398 682,556 534,556"/>',
        '<polygon data-part="sensor" points="812,580 890,400 905,285 925,285 912,430 902,540 846,590 905,660 870,665"/>',
        '<polygon data-part="pipe" points="985,318 1044,318 1044,735 925,738 925,704 1000,704 1000,362"/>',
        '<polygon data-part="regulator" points="980,484 1066,484 1066,582 980,582"/>',
        '<polygon data-part="gasvalve" points="820,672 924,672 924,762 820,762"/>',
        '<polygon data-part="flame" points="664,680 820,680 820,730 664,730"/>',
        '<polygon data-part="terminal" points="276,698 334,698 334,826 276,826"/>',
        '<polygon data-part="harness" points="336,730 600,728 745,800 735,862 580,840 592,772 480,818 336,768"/>',
      ].join('\n'),
      anchor: {
        insul: [330, 450], blower: [600, 190], board: [914, 190], convel: [480, 470], convmotor: [607, 480], sensor: [905, 420], pipe: [1020, 660], regulator: [1022, 532], gasvalve: [870, 725], flame: [720, 705], terminal: [305, 762], harness: [500, 780],
      },
    },
  ],
  controls: { start: 'Cook', steam: 'Oven won\'t heat', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Gas' },
    { cls: 'h', text: 'Hot air' },
  ],
  idle: 'Tap any part on either picture, or cook and follow the gas to the burner and the hot air round the oven.',
  lead: 'Two walk-throughs: how a Bertazzoni range cooks, and the order our techs check an oven that won\'t heat.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see worn parts next to good ones.',
  },
  scale: {
    part: 'burners',
    on: 'Years-later mode: tap a burner, the convection fan or the door seal to see good next to years without care.',
    off: 'Back to a well-kept range.',
  },
  negParts: ['burners', 'convfan', 'gasket'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    burners: 'Ports crusted with burned-on food and the cap off its seat. It clicks and won\'t light.',
    convfan: 'A fan cover coated in baked-on grease. Bakes come out uneven.',
    gasket: 'A flattened, torn seal. Heat leaks out and the knobs get hot.',
  },
  parts: {
    grates: {
      c: 'Cooktop · you can check',
      n: 'Grates',
      b: 'Cast iron that holds pans over the flame.',
      w: 'Seat them flat; a rocking grate tips pans.',
    },
    burners: {
      c: 'Cooktop · you can check',
      n: 'Brass burners and caps',
      b: 'Brass heads spread the gas into a ring of flame.',
      w: 'Clogged ports or a crooked cap: clicks, no flame. A new cap is $140 to $220.',
    },
    knobs: {
      c: 'Controls · you can check',
      n: 'Knobs',
      b: 'Push and turn. Hold a few seconds so the flame sensor warms up.',
      w: 'Let go too early and the flame goes out. That is normal.',
    },
    gauge: {
      c: 'Controls · you can check',
      n: 'Temperature gauge',
      b: 'Shows the heat inside the oven while it warms up.',
      w: 'A needle that never moves: gauge or oven, we test which.',
    },
    gasket: {
      c: 'Seal · you can check',
      n: 'Door seal',
      b: 'Woven seal around the oven opening.',
      w: 'Flat or torn, it leaks heat. $180 to $280.',
    },
    racks: {
      c: 'Oven · you can check',
      n: 'Racks and bake element',
      b: 'On dual-fuel models the bake element sits under the floor.',
      w: 'Broil works, bake doesn\'t: bake element, $320 to $460.',
    },
    convfan: {
      c: 'Heat · technician',
      n: 'Convection fan',
      b: 'Moves hot air around the food.',
      w: 'Grinds or stands still: motor $340 to $500.',
    },
    broil: {
      c: 'Heat · technician',
      n: 'Broil element',
      b: 'Heats from the ceiling of the oven.',
      w: 'No glow, or a blister on it: needs replacing.',
    },
    door: {
      c: 'Door · you can check',
      n: 'Oven door',
      b: 'Two or more panes of glass hold the heat in.',
      w: 'Never lean or stand on an open door.',
    },
    hinge: {
      c: 'Door · technician',
      n: 'Door hinges',
      b: 'Carry the door and press it to the seal.',
      w: 'Door drops or won\'t close flat: hinges.',
    },
    insul: {
      c: 'Oven · technician',
      n: 'Insulation',
      b: 'Keeps the oven\'s heat out of your cabinets.',
      w: 'Hot cabinet sides: it has shifted or settled.',
    },
    blower: {
      c: 'Cooling · technician',
      n: 'Cooling fan',
      b: 'Pulls hot air away from the controls. Runs on after cooking.',
      w: 'Silent with a hot panel: stop using the oven.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Control board',
      b: 'Reads the sensor and switches the heat.',
      w: 'Checked last: $460 to $660.',
    },
    convel: {
      c: 'Heat · technician',
      n: 'Convection element',
      b: 'A ring around the fan heats the moving air.',
      w: 'Cold air on convection: $320 to $460.',
    },
    convmotor: {
      c: 'Heat · technician',
      n: 'Convection motor',
      b: 'Turns the fan inside the oven.',
      w: 'Hums, squeals or won\'t spin: $340 to $500.',
    },
    sensor: {
      c: 'Control · technician',
      n: 'Temperature sensor wires',
      b: 'Run from the probe in the oven to the board.',
      w: 'Oven runs hot or cold: sensor $220 to $320.',
    },
    pipe: {
      c: 'Gas · technician',
      n: 'Gas pipe',
      b: 'Brings gas from the wall to the burners.',
      w: 'Smell gas? Leave and call the gas company from outside.',
    },
    regulator: {
      c: 'Gas · technician',
      n: 'Pressure regulator',
      b: 'Holds the gas pressure steady.',
      w: 'Every flame weak at once: $220 to $320.',
    },
    gasvalve: {
      c: 'Gas · technician',
      n: 'Oven gas valve',
      b: 'All-gas models only: feeds the oven burner.',
      w: 'No oven flame with a good igniter: $300 to $440.',
    },
    flame: {
      c: 'Gas safety · technician',
      n: 'Flame sensor line',
      b: 'Shuts the gas off if the flame goes out.',
      w: 'Flame dies when you let go: $220 to $320.',
    },
    terminal: {
      c: 'Power · technician',
      n: 'Terminal block',
      b: 'Where the house wiring meets the range.',
      w: 'Loose or burned: dead oven, burnt smell.',
    },
    harness: {
      c: 'Power · technician',
      n: 'Wiring',
      b: 'Connects the board to every part.',
      w: 'Brittle near heat after many years.',
    },
  },
  brew: [
    {
      t: `Gas comes up the ${t('pipe', 'gas pipe')}; the ${t('regulator', 'regulator')} holds the pressure steady.`,
      cool: ['pipe', 'regulator'], flows: ['fGas'], view: 'back',
      s: 'Natural gas or propane, but only the one it is set up for.',
    },
    {
      t: `Push and turn a ${t('knobs', 'knob')}: the igniter clicks and the ${t('burners', 'brass burner')} lights.`,
      sc: 'Crusted ports: it clicks and won\'t catch.',
      glow: ['burners'], cool: ['knobs'], view: 'front',
      s: 'Hold it a few seconds, then let go.',
    },
    {
      t: `The ${t('board', 'board')} heats the oven and reads the ${t('sensor', 'sensor')}.`,
      glow: ['board'], cool: ['sensor'], view: 'back',
      s: 'On a dual-fuel model the oven is electric.',
    },
    {
      t: `On convection the ${t('convfan', 'fan')} pushes hot air round the ${t('racks', 'racks')}.`,
      sc: 'A greasy cover: one tray browns, the other stays pale.',
      glow: ['convfan'], flows: ['fAir'], view: 'front',
      s: 'Two trays at once is what it is for.',
    },
    {
      t: `The ${t('gasket', 'seal')} keeps the heat in, and the ${t('blower', 'cooling fan')} keeps the controls cool.`,
      sc: 'A torn seal: hot knobs.',
      cool: ['blower'], view: 'back',
      s: 'The fan runs on after you switch off. That is normal.',
    },
  ],
  steam: [
    {
      t: `Does the ${t('broil', 'broil element')} glow? Broil fine but no bake points at the ${t('racks', 'bake element')}.`,
      glow: ['broil', 'racks'], view: 'front',
      s: 'All-gas models: we watch the igniter instead.',
    },
    {
      t: `Oven fully dead: power at the ${t('terminal', 'terminal block')}, then the thermal fuse.`,
      glow: ['terminal'], view: 'back',
      s: 'Check your breaker before you call.',
    },
    {
      t: `Heats but misses the setting: the ${t('sensor', 'sensor')}.`,
      glow: ['sensor'], view: 'back',
      s: 'We measure the real oven temperature.',
    },
    {
      t: `Only convection is cold: the ${t('convel', 'ring element')} or the ${t('convmotor', 'fan motor')}.`,
      glow: ['convel', 'convmotor'], view: 'back',
      s: 'The other modes still work.',
    },
    {
      t: `Last, the ${t('board', 'control board')}.`,
      glow: ['board'], view: 'back',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Burners lit, oven at temperature. Tap any part, or see how we check an oven that won\'t heat.',
    brewsc: 'That is a range after years without care. Turn the mode off to compare.',
    steam: 'Elements, power, sensor, fan, board. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Bertazzoni is doing. Red is what we check first, blue is next.',
    items: {
      nolight: {
        t: 'Burner clicks, won\'t light',
        s: ['burners'],
        u: 'Clogged ports or a cap off its seat, then the igniter.',
        c: 'Clean and dry it, with the burner cold.',
      },
      out: {
        t: 'Flame dies when I let go',
        s: ['flame', 'knobs'],
        u: 'The flame sensor, or the knob released too early.',
        c: 'Hold the knob down for a few seconds more.',
      },
      noheat: {
        t: 'Oven won\'t heat',
        s: ['racks', 'broil', 'terminal'],
        u: 'An element, or no power at the back.',
        c: 'Check the breaker. Try broil.',
      },
      temp: {
        t: 'Runs hot or cold',
        s: ['sensor', 'gasket'],
        u: 'The temperature sensor or a leaking seal.',
        c: 'Compare with an oven thermometer.',
      },
      conv: {
        t: 'Bakes unevenly',
        s: ['convfan', 'convel'],
        u: 'The convection fan or its ring element.',
        c: 'Listen for the fan with the door shut.',
      },
      gas: {
        t: 'Smell gas',
        s: ['pipe', 'regulator', 'gasvalve'],
        u: 'A leak at a joint or valve.',
        c: 'Knobs off, touch no switches, leave and call the gas company.',
      },
    },
  },
};
