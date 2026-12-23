// Kenmore front-loading dryer. Kenmore is a Sears house brand built by other makers (model prefix: 110/106
// Whirlpool, 796/795 LG, 592 Samsung, 417/253 Frigidaire, 363 GE). Three generated pictures with no brand
// marks: the front with the door open (served x 30–920, y 90–930; console labels blurred), the lower
// cabinet with the front panels off (x 70–960, y 0–800) and the gas burner assembly (x 0–1160,
// y 210–630). Facts from our dryer-repair/kenmore-not-heating page; prices from dryer-repair/not-heating,
// not-tumbling, wont-start and takes-too-long.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const kenmoreDryer: CutawayData = {
  slug: 'kenmore-dryer',
  scope: 'kmd',
  imgPrefix: 'kenmore-dryer',
  figLabel: 'FIG. 01 · Kenmore dryer: the front with the door open, the drive under the drum, and the gas burner',
  views: [
    {
      key: 'front', label: 'Front · door open',
      alt: 'A white front-loading dryer with the round door swung open to the left: the stainless drum with plastic baffles, the lint screen slot at the top of the drum opening, the moisture sensor bars at the lower lip, a small door switch on the cabinet to the right of the opening, and the control console with two knobs on top.',
      baseImage: '/images/guides/kenmore-dryer/cutaway-front',
      baseSize: [1335, 1260],
      viewBox: [30, 90, 890, 840],
      hidden: [
        { id: 'pAirF', d: 'M612,560 C612,480 620,400 625,330' },
      ],
      flows: [
        { id: 'fAirF', cls: 'hot', href: 'pAirF' },
      ],
      shapes: [
        '<polygon data-part="cabinet" points="315,190 905,190 905,925 315,925"/>',
        '<polygon data-part="door" points="40,330 120,230 260,210 380,330 400,500 380,680 260,770 120,760 40,640"/>',
        '<polygon data-part="console" points="380,98 852,98 852,190 380,190"/>',
        '<polygon data-part="drum" points="425,280 800,280 800,660 425,660"/>',
        '<polygon data-part="baffles" points="690,505 800,505 800,585 690,585"/>',
        '<polygon data-part="lint" points="528,288 722,288 722,358 528,358"/>',
        '<polygon data-part="sensor" points="520,612 760,612 760,658 520,658"/>',
        '<polygon data-part="doorswitch" points="818,445 862,445 862,495 818,495"/>',
      ].join('\n'),
      anchor: {
        cabinet: [860, 800], door: [215, 490], console: [616, 140], drum: [520, 420], baffles: [745, 545], lint: [625, 322], sensor: [640, 635], doorswitch: [840, 470],
      },
    },
    {
      key: 'under', label: 'Under the drum · panels off',
      alt: 'The lower cabinet of a dryer with the front panels removed: the bottom of the stainless drum resting on two white support rollers, a black drum belt running from the drum to the motor pulley, a spring-loaded idler pulley pressing on the belt, a black drive motor in the middle and a round gray blower housing with the blower wheel on the right.',
      baseImage: '/images/guides/kenmore-dryer/cutaway-under',
      baseSize: [1335, 1200],
      viewBox: [70, 0, 890, 800],
      hidden: [
        { id: 'pDrive', d: 'M510,525 C450,480 300,460 180,450' },
        { id: 'pBlow', d: 'M760,610 C820,560 870,520 900,470' },
      ],
      flows: [
        { id: 'fDrive', cls: 'hot', href: 'pDrive' },
        { id: 'fBlow', cls: 'vent', href: 'pBlow' },
      ],
      shapes: [
        '<polygon data-part="drumb" points="100,0 920,0 920,330 100,330"/>',
        '<polygon data-part="rollers" points="146,328 242,328 242,422 146,422"/>',
        '<polygon data-part="rollers" points="784,328 882,328 882,422 784,422"/>',
        '<polygon data-part="belt" points="150,428 555,470 555,505 150,465"/>',
        '<polygon data-part="idler" points="328,486 412,486 412,722 328,722"/>',
        '<polygon data-part="motor" points="440,520 588,520 588,738 440,738"/>',
        '<polygon data-part="blower" points="620,450 905,450 905,745 620,745"/>',
      ].join('\n'),
      anchor: {
        drumb: [510, 160], rollers: [194, 375], belt: [300, 455], idler: [370, 520], motor: [514, 630], blower: [760, 600],
      },
    },
    {
      key: 'gas', label: 'Gas models · burner',
      alt: 'The burner assembly of a gas dryer on its bracket: the gas pipe with a red shutoff valve on the left, the gas valve with two black solenoid coils on top, a brass orifice, a steel burner tube with air slots, a round flame sensor clipped on the tube, and a flat gray glow-bar igniter in a white holder under the mouth of the tube.',
      baseImage: '/images/guides/kenmore-dryer/cutaway-gas',
      baseSize: [1740, 630],
      viewBox: [0, 210, 1160, 420],
      hidden: [
        { id: 'pGas', d: 'M10,440 C200,440 350,440 560,440 C700,440 900,445 1100,445' },
      ],
      flows: [
        { id: 'fGas', cls: 'vent', href: 'pGas' },
      ],
      shapes: [
        '<polygon data-part="bracket" points="470,540 1160,540 1160,610 470,610"/>',
        '<polygon data-part="gasline" points="0,395 245,395 245,490 0,490"/>',
        '<polygon data-part="shutoff" points="88,362 196,362 196,425 88,425"/>',
        '<polygon data-part="valve" points="270,350 482,350 482,515 270,515"/>',
        '<polygon data-part="coils" points="255,255 502,255 502,360 255,360"/>',
        '<polygon data-part="orifice" points="472,408 576,408 576,482 472,482"/>',
        '<polygon data-part="burner" points="576,398 1118,398 1118,492 576,492"/>',
        '<polygon data-part="flamesensor" points="902,392 1002,392 1002,492 902,492"/>',
        '<polygon data-part="igniter" points="755,495 1058,495 1058,578 755,578"/>',
      ].join('\n'),
      anchor: {
        bracket: [600, 585], gasline: [60, 445], shutoff: [142, 392], valve: [376, 435], coils: [378, 305], orifice: [524, 445], burner: [700, 445], flamesensor: [952, 442], igniter: [900, 537],
      },
    },
  ],
  controls: { start: 'Run a load', steam: 'Won\'t heat', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'Heat and drive' },
    { cls: 'v', text: 'Air and gas' },
  ],
  idle: 'Tap any part on any of the three pictures, or run a load and follow it from the door switch through the drive and the burner to the lint screen.',
  lead: 'Two walk-throughs: what a Kenmore dryer does in one load, and the order our techs check one that won\'t heat.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years of use.',
  },
  scale: {
    part: 'lint',
    on: 'Years-later mode: tap the lint screen, the belt, the drum rollers or the igniter to see good next to years of use.',
    off: 'Back to a well-kept dryer.',
  },
  negParts: ['lint', 'belt', 'rollers', 'igniter'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    lint: 'Felted lint and a waxy film from dryer sheets. Air stops moving, the dryer overheats.',
    belt: 'A cracked belt and an idler worn flat. Squeal, then no tumble.',
    rollers: 'Rollers worn flat and caked with lint. Thumping on every turn.',
    igniter: 'A cracked, sooty igniter. It glows weakly or not at all.',
  },
  parts: {
    cabinet: {
      c: 'Cabinet',
      n: 'Cabinet',
      b: 'Holds the drum, the drive and the heat source.',
      w: 'Model sticker: inside the door frame or on the back. The first three digits say who built it.',
    },
    door: {
      c: 'Door · you can check',
      n: 'Door',
      b: 'Presses the door switch when it closes.',
      w: 'A sagging hinge can stop it pressing the switch.',
    },
    console: {
      c: 'Controls · you can check',
      n: 'Control console',
      b: 'Cycle and temperature knobs.',
      w: 'Lights on but no start: usually the door switch, not the console.',
    },
    drum: {
      c: 'Drum',
      n: 'Drum',
      b: 'Turns the clothes through warm air.',
      w: 'Won\'t turn with the motor running: belt or idler.',
    },
    baffles: {
      c: 'Drum',
      n: 'Baffles',
      b: 'Lift and drop the clothes.',
      w: 'A loose baffle clunks; it bolts back on.',
    },
    lint: {
      c: 'Airflow · you can check',
      n: 'Lint screen',
      b: 'Catches lint before it reaches the blower and the vent.',
      w: 'Clean it every load. Wash it if dryer sheets left a film.',
    },
    sensor: {
      c: 'Sensing · technician',
      n: 'Moisture sensor bars',
      b: 'Feel the wet clothes to end the cycle.',
      w: 'Stops too early or runs forever: wipe them; replacement $145 to $245.',
    },
    doorswitch: {
      c: 'Safety · technician',
      n: 'Door switch',
      b: 'Tells the dryer the door is shut.',
      w: 'The most common won\'t-start part, year 4 to 8. $125 to $185.',
    },
    drumb: {
      c: 'Drum',
      n: 'Drum (from below)',
      b: 'Rides on the rollers, turned by the belt.',
      w: 'Scraping: worn glides or rollers.',
    },
    rollers: {
      c: 'Drive · technician',
      n: 'Drum rollers',
      b: 'Carry the weight of the drum.',
      w: 'Thumping or rumbling: a roller kit, $145 to $245.',
    },
    belt: {
      c: 'Drive · technician',
      n: 'Drum belt',
      b: 'Wraps the drum and the motor pulley.',
      w: 'Snapped: motor runs, drum doesn\'t. Belt and idler $185 to $325.',
    },
    idler: {
      c: 'Drive · technician',
      n: 'Idler pulley',
      b: 'Keeps the belt tight with a spring.',
      w: 'Squeal on start: a worn idler. Replaced with the belt.',
    },
    motor: {
      c: 'Drive · technician',
      n: 'Drive motor',
      b: 'Turns the belt and the blower.',
      w: 'Hums but won\'t start: the motor, $345 to $525.',
    },
    blower: {
      c: 'Airflow · technician',
      n: 'Blower',
      b: 'Pulls air through the drum and out the vent.',
      w: 'A sock in the blower wheel: rattle and weak airflow.',
    },
    bracket: {
      c: 'Gas',
      n: 'Burner bracket',
      b: 'Holds the burner under the heat duct.',
      w: 'Smell gas: stop, open a window, call the gas company.',
    },
    gasline: {
      c: 'Gas · technician',
      n: 'Gas line',
      b: 'Feeds the dryer from the house supply.',
      w: 'Never loosen a fitting yourself.',
    },
    shutoff: {
      c: 'Gas · you can check',
      n: 'Shutoff valve',
      b: 'Turns the gas to the dryer on and off.',
      w: 'Moved the dryer? Check it\'s open.',
    },
    valve: {
      c: 'Gas · technician',
      n: 'Gas valve',
      b: 'Opens the gas once the igniter is hot.',
      w: 'Never DIY the gas valve.',
    },
    coils: {
      c: 'Gas · technician',
      n: 'Gas valve coils',
      b: 'Two solenoids that open the valve.',
      w: 'Lights, then goes out and won\'t relight: coils $185 to $285.',
    },
    orifice: {
      c: 'Gas · technician',
      n: 'Orifice',
      b: 'Meters the gas into the burner.',
      w: 'Sized for natural gas or propane; not a DIY swap.',
    },
    burner: {
      c: 'Gas · technician',
      n: 'Burner tube',
      b: 'Mixes gas and air and carries the flame.',
      w: 'Yellow, lazy flame: air shutter or dirt.',
    },
    flamesensor: {
      c: 'Gas · technician',
      n: 'Flame sensor',
      b: 'Tells the circuit the burner lit.',
      w: 'Igniter glows, never lights: often the sensor, $125 to $185.',
    },
    igniter: {
      c: 'Gas · technician',
      n: 'Igniter',
      b: 'Glows hot enough to light the gas.',
      w: 'No glow at all: igniter $145 to $245.',
    },
  },
  brew: [
    {
      t: `Close the ${t('door', 'door')}: the ${t('doorswitch', 'door switch')} lets the cycle start.`,
      cool: ['door', 'doorswitch', 'console'], view: 'front',
      s: 'No switch, no start.',
    },
    {
      t: `The ${t('motor', 'motor')} turns the ${t('belt', 'belt')} and the ${t('blower', 'blower')}.`,
      sc: 'A worn idler squeals.',
      cool: ['motor', 'belt', 'idler', 'rollers', 'blower', 'drumb'], flows: ['fDrive', 'fBlow'], view: 'under',
      s: 'The drum rides on the rollers.',
    },
    {
      t: `Gas: the ${t('igniter', 'igniter')} glows, the ${t('coils', 'coils')} open the ${t('valve', 'valve')}, the ${t('burner', 'burner')} lights.`,
      sc: 'A cracked igniter: no heat.',
      cool: ['igniter', 'coils', 'valve', 'burner', 'flamesensor', 'orifice'], flows: ['fGas'], view: 'gas',
      s: 'Electric models use a heating element instead.',
    },
    {
      t: `Warm air crosses the ${t('drum', 'drum')} and leaves through the ${t('lint', 'lint screen')}.`,
      sc: 'A felted screen chokes the air.',
      cool: ['drum', 'baffles', 'lint', 'sensor'], flows: ['fAirF'], view: 'front',
      s: 'The sensor bars end the cycle.',
    },
  ],
  steam: [
    {
      t: `First the airflow: ${t('lint', 'lint screen')} and the whole vent.`,
      glow: ['lint'], view: 'front',
      s: 'A clogged vent blows the thermal fuse. Fuse and vent $145 to $245.',
    },
    {
      t: `Gas: does the ${t('igniter', 'igniter')} glow?`,
      glow: ['igniter'], view: 'gas',
      s: 'No glow: $145 to $245.',
    },
    {
      t: `Glows, no flame: ${t('coils', 'valve coils')} or ${t('flamesensor', 'flame sensor')}.`,
      glow: ['coils', 'flamesensor'], view: 'gas',
      s: 'Coils $185 to $285; sensor $125 to $185.',
    },
    {
      t: `Electric: fuse, then the element behind the drum.`,
      glow: ['drum'], view: 'front',
      s: 'Element $285 to $425.',
    },
  ],
  done: {
    brew: 'Door switch, drive, heat, airflow. Tap any part, or see the order we check a dryer that won\'t heat.',
    brewsc: 'That is a Kenmore after years of lint, dryer sheets and heavy loads. Turn the mode off to compare.',
    steam: 'Vent, igniter, coils, element: cheapest and most likely first. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Kenmore dryer is doing. Red is what we check first, blue is next.',
    items: {
      cold: {
        t: 'Won\'t heat (gas)',
        s: ['igniter', 'coils', 'flamesensor'],
        u: 'Igniter, coils, flame sensor.',
        c: 'Clean the vent; check the gas shutoff.',
      },
      coldel: {
        t: 'Won\'t heat (electric)',
        s: ['lint', 'drum'],
        u: 'Thermal fuse, then the element.',
        c: 'Clean the vent; check both breakers.',
      },
      start: {
        t: 'Won\'t start',
        s: ['doorswitch', 'door'],
        u: 'Door switch, then the thermal fuse.',
        c: 'Close the door firmly.',
      },
      tumble: {
        t: 'Runs, drum won\'t turn',
        s: ['belt', 'idler'],
        u: 'Snapped belt or the idler.',
        c: 'Turn the drum by hand: no drag means the belt.',
      },
      squeal: {
        t: 'Squeals or thumps',
        s: ['idler', 'rollers'],
        u: 'Idler or rollers.',
        c: 'Note when: start, or every turn.',
      },
      slow: {
        t: 'Takes too long',
        s: ['lint', 'sensor', 'blower'],
        u: 'Vent, sensor bars, blower.',
        c: 'Clean the screen and the vent.',
      },
      hum: {
        t: 'Hums, won\'t run',
        s: ['motor'],
        u: 'The drive motor.',
        c: 'Unplug it before it overheats.',
      },
      gas: {
        t: 'Smells like gas',
        s: ['valve', 'gasline'],
        u: 'A leak at the valve or line.',
        c: 'Gas off, window open, call the gas company.',
      },
    },
  },
};
