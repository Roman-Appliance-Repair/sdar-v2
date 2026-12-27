// Whirlpool electric dryer, standard 29-inch top-console cabinet (the same platform sold as
// Maytag, Amana and many Kenmore 110-series). Sources: our own pages whirlpool-not-heating,
// not-heating, not-tumbling, squeaking, error-codes, takes-too-long; Whirlpool producthelp for
// AF (restricted airflow) and PF (power failure). Gas models swap the element box for a burner
// (igniter, gas-valve coils, flame sensor); that is covered in the text, not on the picture.
// The base picture is a generated studio cutaway with no brand marks, laid out after iFixit's
// Whirlpool teardown photos (lint screen and sensor strips in the door opening, two front drum rollers,
// motor and idler on the floor, blower housing with the thermal fuse, heater duct at the rear); coordinates are in its
// 1024 × 1024 grid, served cropped to x 110–950, y 40–1000 (hence the viewBox offset).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const whirlpoolDryer: CutawayData = {
  slug: 'whirlpool-dryer',
  alt: 'Cutaway of a Whirlpool-style electric dryer: drum and belt, heater box with the element, lint screen, blower wheel, thermal fuse and thermostat, drive motor with idler, drum rollers and the exhaust duct',
  scope: 'dr',
  imgPrefix: 'whirlpool-dryer',
  baseImage: '/images/guides/whirlpool-dryer/cutaway',
  baseSize: [1260, 1440],
  figLabel: 'FIG. 01 · Whirlpool and Maytag electric dryer cutaway',
  viewBox: [110, 40, 840, 960],
  svgDefs: '<filter id="blur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3"/></filter>',
  hoses: [],
  hidden: [
    { id: 'pIn', d: 'M805,665 L805,505' },
    { id: 'pHeat', d: 'M795,500 L795,300 C765,262 728,282 705,322' },
    { id: 'pDrum', d: 'M700,332 C600,332 480,336 420,400 C382,458 362,520 360,600' },
    { id: 'pLint', d: 'M360,612 C382,700 480,760 600,788 C640,798 680,780 720,760' },
    { id: 'pExh', d: 'M742,752 C800,722 862,712 940,702' },
  ],
  flows: [
    { id: 'fIn', cls: 'cold hidden', href: 'pIn' },
    { id: 'fHeat', cls: 'hot hidden', href: 'pHeat' },
    { id: 'fDrum', cls: 'hot hidden', href: 'pDrum' },
    { id: 'fLint', cls: 'vent', href: 'pLint' },
    { id: 'fExh', cls: 'vent', href: 'pExh' },
  ],
  svgExtras: '',
  shapes: [
    '<polygon data-part="drum" points="200,420 220,330 270,265 350,232 450,232 540,190 680,200 755,300 765,420 745,560 690,640 560,650 530,560 490,600 420,595 350,600 260,575 215,510"/>',
    '<polygon data-part="control" points="395,58 880,52 905,95 905,125 395,125"/>',
    '<polygon data-part="doorswitch" points="528,335 556,335 556,362 528,362"/>',
    '<polygon data-part="element" points="725,160 862,160 862,497 725,497"/>',
    '<polygon data-part="belt" points="640,195 668,195 690,420 690,640 662,790 640,790 655,640 645,420"/>',
    '<polygon data-part="belt" points="505,698 645,640 652,652 512,712"/>',
    '<polygon data-part="lint" points="228,588 240,552 300,580 350,605 420,600 480,588 497,618 490,670 470,712 400,760 345,772 275,740 238,690 226,640"/>',
    '<polygon data-part="sensor" points="224,630 238,626 302,726 292,740"/>',
    '<polygon data-part="sensor" points="468,666 480,672 402,760 388,752"/>',
    '<polygon data-part="rollers" points="160,560 222,560 222,640 160,640"/>',
    '<polygon data-part="rollers" points="500,606 568,606 568,684 500,684"/>',
    '<polygon data-part="blower" points="690,680 760,665 845,665 860,700 860,810 830,840 760,845 720,820 700,760"/>',
    '<polygon data-part="motor" points="610,730 700,718 748,740 752,840 735,878 640,878 606,830"/>',
    '<polygon data-part="idler" points="472,720 510,700 552,725 556,770 602,830 602,876 574,882 540,822 508,800 474,786"/>',
    '<polygon data-part="exhaust" points="860,660 905,640 935,650 942,745 912,766 860,770"/>',
    '<polygon data-part="fuse" points="818,682 850,682 850,726 818,726"/>',
    '<polygon data-part="thermostat" points="784,704 814,704 814,736 784,736"/>',
  ].join('\n'),
  controls: { start: 'Run a dry cycle', steam: 'Why it stops heating', scale: '6 months without cleaning', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Room air in' },
    { cls: 'h', text: 'Heated air' },
    { cls: 'v', text: 'Moist air out' },
  ],
  idle: 'Tap any part on the picture, or run a cycle and follow the air.',
  lead: 'Two walk-throughs: a normal dry cycle, and the chain of events that ends with a dryer that tumbles but will not heat.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether it is a homeowner check or a technician job. Turn on the 6-month mode to see the lint path after half a year of skipped cleaning.',
  },
  scale: {
    part: 'lint',
    on: '6-month mode: tap the lint screen, the blower, the exhaust duct or the sensor bars to see clean next to neglected.',
    off: 'Back to a clean dryer.',
  },
  negParts: ['lint', 'blower', 'exhaust', 'sensor'],
  negLbl: { a: 'Clean', b: 'After 6 months' },
  negCap: {
    lint: 'Lint plus a waxy dryer-sheet film. Even a screen you empty every load can blind over with film: wash it with warm soapy water now and then.',
    blower: 'Lint that got past the screen packs the blower wheel. Airflow drops and the dryer runs hot.',
    exhaust: 'A crushed foil duct packed with lint. This is the number one reason a Whirlpool blows its thermal fuse, and a real fire risk.',
    sensor: 'Fabric-softener film on the moisture bars. The dryer thinks wet clothes are dry and shuts off early, or runs long.',
  },
  parts: {
    control: {
      c: 'Control',
      n: 'Console and control',
      b: 'Cycle selection and the timer or electronic control. On sensor-dry cycles it reads the moisture bars and decides when to stop.',
      w: 'Shows AF when airflow is restricted and PF after a power cut. Control boards fail less often than people think: check the vent and the fuse first.',
    },
    lint: {
      c: 'Airflow · owner check',
      n: 'Lint screen',
      b: 'Every bit of air that leaves the drum passes through this screen before it reaches the blower. On current Whirlpools it sits in the bottom of the door opening; air leaves the drum through it and drops down to the blower. Older cabinets put it on top, in front of the console.',
      w: 'Empty it every load. Wash it with warm soapy water every few months: dryer-sheet film blinds the mesh even when it looks clean. A blocked screen is the cheapest no-heat fix there is.',
    },
    doorswitch: {
      c: 'Start',
      n: 'Door switch',
      b: 'Tells the dryer the door is shut. It sits behind the front panel, beside the door opening. No signal, no start.',
      w: 'Fails as: the drum light works but the dryer will not start, or it starts only when you push on the door. Technician part, a short repair.',
    },
    drum: {
      c: 'Drum',
      n: 'Drum',
      b: 'Galvanized on the outside, painted white inside, with baffles that lift and drop the load. It has no motor of its own: the belt turns it, and it rides on rubber rollers. A felt seal at each end keeps air from leaking around it.',
      w: 'Watch for: a scraped sound at the front (worn front glides or felt seal), or clothes catching on a lifted baffle.',
    },
    belt: {
      c: 'Drive · technician',
      n: 'Drive belt',
      b: 'A long flat ribbed belt that wraps the whole drum and runs down to the motor pulley.',
      w: 'Breaks with age, usually year 5 to 10, or when a seized idler or roller drags it. Signature: the motor hums, the drum does not turn, and the drum spins freely by hand.',
    },
    rollers: {
      c: 'Drive · technician',
      n: 'Drum support rollers',
      b: 'Rubber-tired wheels that carry the weight of the drum and the wet load. On this design two of them sit on the front bulkhead, just under the drum lip.',
      w: 'Wear flat with age, typically year 7 to 12. The sound is a rhythmic thump or a squeal every turn. We replace them as a pair, usually with the belt and idler.',
    },
    idler: {
      c: 'Drive · technician',
      n: 'Idler pulley',
      b: 'A spring-loaded pulley that keeps the belt tight against the motor pulley.',
      w: 'A dry bearing squeals at high pitch, and a seized one can snap the belt. Belt plus idler is the most common no-tumble repair we do.',
    },
    motor: {
      c: 'Drive',
      n: 'Drive motor',
      b: 'One motor does two jobs: one end turns the belt, the other end spins the blower wheel.',
      w: 'Motor failures are much rarer than belt or roller failures. A motor that hums and will not start, with the belt intact, is the case where we look at it.',
    },
    blower: {
      c: 'Airflow',
      n: 'Blower wheel and housing',
      b: 'A plastic wheel on the other end of the motor shaft, inside a galvanized housing on the floor. It pulls air through the heater, the drum and the lint screen, then pushes it out the exhaust.',
      w: 'Lint that slips past the screen packs the wheel, and socks occasionally end up here. Less air means a hotter dryer and longer cycles.',
    },
    fuse: {
      c: 'Safety · technician',
      n: 'Thermal fuse',
      b: 'A small one-time safety device screwed to the blower housing. If the exhaust air gets too hot, it opens. Depending on the model, that either kills the heat or stops the dryer from starting at all.',
      w: 'The signature Whirlpool no-heat part. It blows for a reason, almost always a restricted vent. Replace the fuse without clearing the vent and it blows again.',
    },
    thermostat: {
      c: 'Heat',
      n: 'Cycling thermostat',
      b: 'Turns the heat off and on during the cycle to hold the exhaust temperature in range.',
      w: 'Sticks open (no heat) or closed (overheating, then the fuse blows). Technician test with a meter.',
    },
    element: {
      c: 'Heat · technician',
      n: 'Heater box and element',
      b: 'A sheet-metal duct on the rear wall with a coiled heating element inside. Air comes up from below, gets heated on the way, and enters the drum through the perforated grille in its back wall. The thermal cut-off and high-limit thermostat sit on this box.',
      w: 'The coil burns through with age, or after running hot against a blocked vent. On gas models a burner sits here instead: igniter, gas-valve coils and flame sensor.',
    },
    sensor: {
      c: 'Sensing · owner check',
      n: 'Moisture sensor bars',
      b: 'Two thin metal strips on the lint filter housing, at the bottom of the door opening. Wet clothes touching both bars close a tiny circuit; when the contact stops, the control knows the load is dry.',
      w: 'Fabric softener and dryer sheets leave a film. Wipe them with rubbing alcohol on a cloth every few months, or the dryer stops early or runs long.',
    },
    exhaust: {
      c: 'Airflow · owner check',
      n: 'Exhaust duct',
      b: 'The 4-inch round outlet at the back, connected to the vent line that runs outside.',
      w: 'Crushed foil hose behind the dryer, a long run with too many elbows, or a stuck outside flap. Clean it end to end once a year. Rigid or semi-rigid metal duct is the safe choice.',
    },
  },
  anchor: {
    control: [480, 90], lint: [360, 690], doorswitch: [542, 348], drum: [620, 400], belt: [668, 520],
    rollers: [534, 645], idler: [512, 750], motor: [680, 800], blower: [780, 790], fuse: [834, 704],
    thermostat: [799, 720], element: [792, 330], sensor: [262, 684], exhaust: [902, 705],
  },
  brew: [
    {
      t: `Close the door: the ${t('doorswitch', 'door switch')} closes. Press start and the ${t('motor', 'motor')} turns the ${t('belt', 'belt')}, which turns the drum on its ${t('rollers', 'rollers')}.`,
      sc: 'Same in 6 months. The drive side does not care about lint.',
      cool: ['doorswitch', 'motor', 'belt', 'rollers', 'idler'],
      s: 'Tumbling. One motor, one belt, a spring-loaded idler to keep it tight.',
    },
    {
      t: `The other end of the motor spins the ${t('blower', 'blower wheel')}. Room air is pulled in at the back of the cabinet, under the heater box.`,
      sc: 'The blower wheel has lint on it. It moves less air than it did.',
      cool: ['blower', 'motor'], flows: ['fIn'],
      s: 'Air in. The blower is the engine of the whole dryer, not the heater.',
    },
    {
      t: `The air rises through the ${t('element', 'heater box')} and the element heats it. The ${t('thermostat', 'cycling thermostat')} switches the heat on and off to hold temperature.`,
      sc: 'Less air through the heater means hotter air. The thermostat cycles off more often.',
      glow: ['element', 'thermostat'], flows: ['fIn', 'fHeat'],
      s: 'Heating. The element only works well when plenty of air moves past it.',
    },
    {
      t: `Hot air goes into the back of the ${t('drum', 'drum')} and through the tumbling clothes, picking up water.`,
      sc: 'Same heat, less air. Clothes take longer to dry.',
      glow: ['drum', 'element'], flows: ['fHeat', 'fDrum'],
      s: 'Drying. The air leaves the drum warm and full of moisture.',
      ssc: 'A load that took 45 minutes now takes over an hour. This is the early warning.',
    },
    {
      t: `The moist air leaves through the ${t('lint', 'lint screen')} and is pulled down to the ${t('blower', 'blower')}.`,
      sc: 'The screen is matted with lint and sheet film. The blower is fighting it.',
      cool: ['lint', 'blower'], flows: ['fDrum', 'fLint'],
      s: 'Filtering. Everything that leaves the drum goes through the screen first.',
    },
    {
      t: `The blower pushes it out the ${t('exhaust', 'exhaust duct')} to the outside. The ${t('fuse', 'thermal fuse')} on the blower housing watches that air.`,
      sc: 'The duct is half full of lint. The exhaust air is running hot and the dryer may show AF.',
      cool: ['exhaust', 'fuse'], flows: ['fLint', 'fExh'],
      s: 'Exhaust. If the air cannot get out, the heat stays inside the dryer.',
      ssc: 'This is how a Whirlpool works its way to a blown thermal fuse.',
    },
    {
      t: `On sensor cycles the ${t('sensor', 'moisture bars')} feel the clothes. When they stop reading wet, the ${t('control', 'control')} shuts the heat off and tumbles a few minutes to cool down.`,
      sc: 'Softener film on the bars: the dryer stops early with damp clothes, or never decides they are dry.',
      cool: ['sensor', 'control'], flows: ['fExh'],
      s: 'Cool-down and end of cycle.',
    },
  ],
  steam: [
    {
      t: `It starts with lint: a matted ${t('lint', 'lint screen')}, a packed ${t('blower', 'blower')} or a crushed ${t('exhaust', 'exhaust duct')}.`,
      cool: ['lint', 'blower', 'exhaust'], flows: ['fExh'],
      s: 'Airflow drops. Nothing has failed yet, and the dryer still heats.',
    },
    {
      t: `Less air means hotter air. The ${t('thermostat', 'cycling thermostat')} cuts the heat more often and drying takes longer.`,
      glow: ['thermostat', 'element'], flows: ['fHeat'],
      s: 'Long dry times. Many electric Whirlpools with a display show AF, a restricted-airflow warning.',
    },
    {
      t: `The exhaust gets too hot and the ${t('fuse', 'thermal fuse')} opens. It is a one-time part: it does not reset.`,
      glow: ['fuse'],
      s: 'The fuse has blown. Depending on the model the dryer now tumbles cold, or will not start at all.',
    },
    {
      t: `The thermal cut-off on the ${t('element', 'heater box')} can trip too: then the drum turns but there is no heat. Or the element itself burns through.`,
      glow: ['element'],
      s: 'That is why we replace the fuse and cut-off as a kit, and test the element before we leave.',
    },
    {
      t: `The fix is the cause first: clear the ${t('lint', 'screen')}, the ${t('blower', 'blower')} and the ${t('exhaust', 'vent')} all the way outside, then replace the parts that blew.`,
      cool: ['lint', 'blower', 'exhaust'], flows: ['fIn', 'fHeat', 'fDrum', 'fLint', 'fExh'],
      s: 'A new fuse on a blocked vent lasts a few loads. A clear vent and a new fuse last years.',
    },
  ],
  done: {
    brew: 'Cycle done. Tap any part, or see why a dryer stops heating.',
    brewsc: 'That is six months of skipped lint cleaning. Turn the mode off to compare.',
    steam: 'Lint, heat, fuse, no heat. Tap a symptom below to see which parts we check first.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Whirlpool is doing. Red is what we check first, blue is next.',
    items: {
      noheat: {
        t: 'Tumbles but no heat',
        s: ['fuse', 'exhaust', 'element', 'thermostat'],
        u: 'Usually a blown thermal fuse or thermal cut-off, and a clogged vent that blew it.',
        c: 'Check the breaker (an electric dryer needs both halves of a 240V breaker for heat), clean the screen and the vent. If still cold, the fuse, cut-off or element is next: technician job.',
      },
      af: {
        t: 'AF on the display',
        s: ['exhaust', 'lint', 'blower'],
        u: 'Restricted airflow. The dryer is telling you the air cannot get out.',
        c: 'Clean the lint screen and the whole vent run, including the outside flap. If AF comes back on a clear vent, the blower or the airflow sensing needs a look.',
      },
      slow: {
        t: 'Takes two cycles to dry',
        s: ['exhaust', 'lint', 'sensor', 'blower'],
        u: 'Weak airflow, or the moisture bars are misreading the load.',
        c: 'Vent first, then wash the lint screen and wipe the sensor bars with rubbing alcohol. Long, crushed or kinked vent runs are the classic cause.',
      },
      thump: {
        t: 'Thumping or squealing',
        s: ['rollers', 'idler', 'drum'],
        u: 'Worn drum rollers thump, a dry idler squeals.',
        c: 'Both are wear parts and a short repair. We usually do rollers, idler and belt together because they wear out together.',
      },
      hums: {
        t: 'Hums, drum does not turn',
        s: ['belt', 'idler', 'motor'],
        u: 'Almost always a broken belt, sometimes snapped by a seized idler.',
        c: 'If the drum spins freely by hand, the belt is off. Belt plus idler is the fix. A motor that hums with a good belt is the rarer case.',
      },
      nostart: {
        t: 'Will not start at all',
        s: ['doorswitch', 'fuse', 'control'],
        u: 'Door switch, a blown thermal fuse (on many Whirlpool models it is wired into the start circuit), or the control.',
        c: 'Check the breaker and that the door latches. If the light works but nothing starts, the fuse and door switch are tested first.',
      },
    },
  },
};
