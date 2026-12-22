// Gas clothes dryer, the standard American hot-surface-igniter burner (glow-bar igniter, radiant
// flame sensor, two-coil gas valve) used with small variations by Whirlpool, Maytag, Kenmore, GE,
// Samsung and LG gas dryers. Sources: the iFixit "Gas Dryer Not Heating" troubleshooting page
// (ignition sequence, the three no-flame patterns, thermal fuse and high-limit), the GE / Whirlpool
// burner, coil and igniter part pages on iFixit, and our own dryer-repair/not-heating page for the
// prices. Two generated studio pictures with no brand marks: the cabinet with the top, front and
// right side off (1024 grid, served x 150–910, y 30–990) and the burner assembly on its bracket
// (1024 grid, served x 30–980, y 150–880). The electric Whirlpool dryer has its own guide.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const gasDryer: CutawayData = {
  slug: 'gas-dryer',
  scope: 'gd',
  imgPrefix: 'gas-dryer',
  figLabel: 'FIG. 01 · Gas dryer cutaway, cabinet and burner',
  views: [
    {
      key: 'cabinet', label: 'Cabinet · panels off',
      alt: 'Cutaway of a gas clothes dryer with the top, front and side panels off: drum and belt, motor and idler, blower and exhaust duct, lint duct, gas line with shutoff, gas valve with two coils, burner tube and the heat duct up the back',
      baseImage: '/images/guides/gas-dryer/cutaway-cabinet',
      baseSize: [1140, 1440],
      viewBox: [150, 30, 760, 960],
      svgDefs: '<filter id="blur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3"/></filter>',
      hidden: [
        { id: 'pGas', d: 'M880,430 L880,715 C860,740 800,760 745,790' },
        { id: 'pHeat', d: 'M700,740 C735,700 745,640 745,560 L745,260 C700,250 640,300 590,380' },
        { id: 'pAir', d: 'M285,535 C285,590 288,630 300,680 C330,750 400,800 470,830 L600,838' },
      ],
      flows: [
        { id: 'fGas', cls: 'steam hidden', href: 'pGas' },
        { id: 'fHeat', cls: 'hot hidden', href: 'pHeat' },
        { id: 'fAir', cls: 'vent', href: 'pAir' },
      ],
      shapes: [
        '<polygon data-part="drum" points="450,252 690,190 700,560 560,612 450,560"/>',
        '<polygon data-part="belt" points="546,262 576,256 590,640 560,640"/>',
        '<polygon data-part="motor" points="495,615 585,615 585,738 495,738"/>',
        '<polygon data-part="idler" points="585,625 625,625 625,735 585,735"/>',
        '<polygon data-part="blower" points="305,655 470,655 470,800 430,880 305,880"/>',
        '<polygon data-part="thermalfuse" points="355,722 395,722 395,762 355,762"/>',
        '<polygon data-part="lintduct" points="255,598 332,598 332,700 255,700"/>',
        '<polygon data-part="lintscreen" points="258,518 310,518 310,552 258,552"/>',
        '<polygon data-part="exhaust" points="430,805 600,805 600,872 430,872"/>',
        '<polygon data-part="doorswitch" points="418,560 462,560 462,612 418,612"/>',
        '<polygon data-part="glides" points="198,508 228,508 228,538 198,538"/>',
        '<polygon data-part="glides" points="392,588 420,588 420,616 392,616"/>',
        '<polygon data-part="heatduct" points="690,205 800,205 800,690 760,700 690,690"/>',
        '<polygon data-part="gasline" points="850,270 868,270 868,405 900,405 900,460 885,460 885,740 760,775 752,750 860,712 860,460 850,460"/>',
        '<polygon data-part="shutoff" points="864,405 908,405 908,458 864,458"/>',
        '<polygon data-part="coils" points="655,740 742,740 742,795 655,795"/>',
        '<polygon data-part="gasvalve" points="600,795 748,795 748,852 600,852"/>',
        '<polygon data-part="burner" points="555,772 700,700 740,700 745,760 610,822 558,815"/>',
      ].join('\n'),
      anchor: {
        drum: [590, 400], belt: [565, 450], motor: [540, 675], idler: [605, 690], blower: [390, 800],
        thermalfuse: [375, 742], lintduct: [292, 650], lintscreen: [284, 535], exhaust: [515, 838],
        doorswitch: [440, 586], glides: [213, 523], heatduct: [745, 450], gasline: [880, 600], shutoff: [886, 432],
        coils: [698, 767], gasvalve: [674, 823], burner: [650, 760],
      },
    },
    {
      key: 'burner', label: 'Burner · close-up',
      alt: 'Gas dryer burner assembly on its bracket: gas inlet elbow, gas valve with two solenoid coils, brass orifice, burner tube with air shutter, hot-surface igniter at the burner mouth and the round flame sensor',
      baseImage: '/images/guides/gas-dryer/cutaway-burner',
      baseSize: [1425, 1095],
      viewBox: [30, 150, 950, 730],
      hidden: [
        { id: 'pGasB', d: 'M90,300 C95,380 120,440 190,470 L420,520' },
        { id: 'pFlame', d: 'M455,555 C580,585 700,615 785,655' },
      ],
      flows: [
        { id: 'fGasB', cls: 'steam hidden', href: 'pGasB' },
        { id: 'fFlame', cls: 'hot hidden', href: 'pFlame' },
      ],
      shapes: [
        '<polygon data-part="gasline" points="40,270 178,270 178,495 40,495"/>',
        '<polygon data-part="coils" points="200,252 462,252 462,440 200,440"/>',
        '<polygon data-part="gasvalve" points="170,440 465,440 465,622 170,622"/>',
        '<polygon data-part="orifice" points="378,478 450,478 450,565 378,565"/>',
        '<polygon data-part="burner" points="450,488 760,545 775,640 740,700 450,605"/>',
        '<polygon data-part="igniter" points="785,640 938,640 938,708 785,708"/>',
        '<polygon data-part="flamesensor" points="880,505 978,505 978,690 905,690 880,640"/>',
      ].join('\n'),
      anchor: {
        gasline: [100, 400], coils: [330, 340], gasvalve: [300, 530], orifice: [414, 520], burner: [610, 580],
        igniter: [860, 675], flamesensor: [935, 560],
      },
    },
  ],
  controls: { start: 'Run a dry cycle', steam: 'Why it stops heating', scale: 'A year of lint', reset: 'Reset' },
  legend: [
    { cls: 's', text: 'Gas' },
    { cls: 'h', text: 'Hot air' },
    { cls: 'v', text: 'Moist air out' },
  ],
  idle: 'Tap any part on either picture, or run a cycle and follow the gas and the air.',
  lead: 'Two walk-throughs: how a gas dryer lights and dries, and the chain behind most "it tumbles but no heat" calls.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether it is a homeowner check or a technician job. Turn on the lint mode to see four parts after a year of drying.',
  },
  scale: {
    part: 'lintscreen',
    on: 'Lint mode: tap the lint screen, the vent duct, the blower or the igniter to see clean next to a year later.',
    off: 'Back to a clean machine.',
  },
  negParts: ['lintscreen', 'exhaust', 'blower', 'igniter'],
  negLbl: { a: 'Clean', b: 'A year later' },
  negCap: {
    lintscreen: 'Lint on top, and under it a waxy film from dryer sheets. The screen looks emptied but the air still cannot get through.',
    exhaust: 'A foil flex duct, crushed behind the dryer and packed with lint. This is what we find on most no-heat and blown-fuse calls.',
    blower: 'Lint matted on the vanes and a sock around the hub. Less air out, more heat trapped inside.',
    igniter: 'A hairline crack with a burn mark. It may still glow for a while before it quits for good.',
  },
  parts: {
    drum: {
      c: 'Drum',
      n: 'Drum',
      b: 'The steel drum turns on the belt. Hot air comes in at the back, goes through the clothes, and leaves at the front through the lint screen.',
      w: 'Rarely fails. A scraping noise is usually the front glides or the rear rollers or bearing, not the drum itself.',
    },
    belt: {
      c: 'Drive',
      n: 'Drive belt',
      b: 'A long flat belt around the drum and over the motor pulley. On most dryers a broken belt also stops the motor through a switch on the idler.',
      w: 'Motor hums or runs but the drum does not turn: the belt. Technician job on most models, about an hour.',
    },
    motor: {
      c: 'Drive · technician',
      n: 'Drive motor',
      b: 'One motor turns both the drum (through the belt) and the blower wheel (on its other shaft end). It also has a switch inside that tells the burner the motor is running.',
      w: 'Hums and will not start, or starts only if you spin the drum by hand. On a gas dryer the burner will not light unless the motor is running.',
    },
    idler: {
      c: 'Drive',
      n: 'Idler pulley',
      b: 'A spring-loaded wheel that keeps the belt tight.',
      w: 'A high squeal that comes and goes is usually a dry idler bearing. Change it with the belt.',
    },
    blower: {
      c: 'Air',
      n: 'Blower wheel and housing',
      b: 'Pulls air through the drum, through the lint screen and out the exhaust. Moving air is what dries the clothes; heat only helps.',
      w: 'Lint on the vanes or a sock in the wheel cuts the airflow. Clothes take two cycles and the fuse can blow.',
    },
    thermalfuse: {
      c: 'Safety · technician',
      n: 'Thermal fuse and high-limit',
      b: 'Small heat switches on the blower housing and the burner housing. The high-limit cuts the burner when the air runs too hot; the thermal fuse is a one-time fuse that blows if it gets hotter still.',
      w: 'Drum tumbles, no heat (or on some models, nothing runs): the fuse. It blows for a reason, almost always a blocked vent. Replacing it without clearing the vent means it blows again.',
    },
    lintscreen: {
      c: 'Air · owner check',
      n: 'Lint screen',
      b: 'Catches lint before the air reaches the blower. It needs emptying every load.',
      w: 'Dryer sheets leave a film that blocks the mesh even when it looks clean. Every few months wash it with warm soapy water and a soft brush. If water beads on it, it is blocked.',
    },
    lintduct: {
      c: 'Air',
      n: 'Lint duct',
      b: 'Carries the air from under the lint screen down to the blower.',
      w: 'Lint and small items that slip past the screen pile up here. A long brush through the screen slot clears most of it.',
    },
    exhaust: {
      c: 'Air · owner check',
      n: 'Exhaust duct and house vent',
      b: 'Takes the hot, wet air out of the back of the dryer, through the wall or roof to the outside. On a gas dryer it also carries the combustion gases, so it must vent outside.',
      w: 'A crushed foil flex duct or a vent full of lint is the root cause on most no-heat calls. Use rigid or semi-rigid metal duct, keep it short, and clean it once a year. The outside flap should open when the dryer runs.',
    },
    doorswitch: {
      c: 'Controls',
      n: 'Door switch',
      b: 'Tells the control the door is closed. Nothing runs with it open.',
      w: 'Dryer will not start, drum light stays on or off: the door switch or the latch striker. Technician part, quick fix.',
    },
    glides: {
      c: 'Drive',
      n: 'Front glides and drum seal',
      b: 'The front of the drum rides on plastic or felt glides on the front bulkhead.',
      w: 'A scraping or squeaking noise and black marks on clothes: worn glides. Replace as a set.',
    },
    heatduct: {
      c: 'Heat',
      n: 'Combustion chamber and heat duct',
      b: 'The burner fires into this steel chamber, and the hot air rises up the back of the cabinet into the rear of the drum.',
      w: 'Rarely fails. Lint that falls behind the drum and collects here is a fire risk, which is one reason we vacuum the cabinet on service visits.',
    },
    gasline: {
      c: 'Gas · technician',
      n: 'Gas supply line',
      b: 'From the house shutoff through a flexible connector to the dryer, then a steel pipe inside to the gas valve.',
      w: 'Moving the dryer can kink or strain the flexible connector. Smell gas: leave the house and call the gas company from outside. Gas connections are a job for a technician or a plumber, never a guess.',
    },
    shutoff: {
      c: 'Gas · owner check',
      n: 'Gas shutoff',
      b: 'The quarter-turn valve on the gas line. Handle along the pipe is open, across the pipe is closed.',
      w: 'No heat after a move or a remodel: check the shutoff first. Some dryers also have a small shutoff inside, near the valve.',
    },
    gasvalve: {
      c: 'Gas · technician',
      n: 'Gas valve',
      b: 'Two valves in one body. Gas only reaches the burner when both are open, which is a safety design: one stuck coil cannot leak gas on its own.',
      w: 'The valve body itself seldom fails; the coils on top do. Valve work is gas work: technician only.',
    },
    coils: {
      c: 'Gas · technician',
      n: 'Gas valve coils',
      b: 'Two or three electric coils on top of the valve that open it when the igniter is hot enough. They get weaker as they heat up after years of use.',
      w: 'Igniter glows, goes out, and no flame lights; or the dryer heats for a few minutes, then stops heating halfway through: the coils. A shorted hold coil can also blow the thermal fuse. Usually $185 to $285.',
    },
    orifice: {
      c: 'Gas',
      n: 'Orifice',
      b: 'A small brass nozzle that meters the gas into the burner tube. It is sized for natural gas or for propane; the wrong one means a bad flame.',
      w: 'Converting between natural gas and propane needs a kit and a qualified technician.',
    },
    burner: {
      c: 'Gas',
      n: 'Burner tube',
      b: 'Gas from the orifice mixes with air (the shutter collar sets how much) and burns at the flared mouth, firing into the combustion chamber.',
      w: 'A healthy flame is mostly blue. Lazy yellow flame, soot, or a burner that rumbles needs a technician look.',
    },
    igniter: {
      c: 'Gas · technician',
      n: 'Igniter',
      b: 'A hot-surface igniter: a fragile gray element that glows orange-white and lights the gas. It turns off once the flame is on.',
      w: 'No glow at all: the igniter (or the thermal fuse or flame sensor). Do not touch the element, skin oil shortens its life. Usually $145 to $245.',
    },
    flamesensor: {
      c: 'Gas · technician',
      n: 'Flame sensor',
      b: 'A heat switch next to the burner that watches the igniter and then the flame. It lets the valve open when the igniter is hot and keeps it open as long as the flame burns.',
      w: 'Igniter glows and glows with no flame: the flame sensor. Cheap part, technician diagnosis.',
    },
  },
  brew: [
    {
      t: `The ${t('doorswitch', 'door switch')} tells the control the door is shut. The ${t('motor', 'motor')} starts and turns the ${t('drum', 'drum')} on the ${t('belt', 'belt')}.`,
      sc: 'Same in a year. The drive does not care about lint, yet.',
      cool: ['doorswitch', 'motor', 'belt', 'drum', 'idler'], view: 'cabinet',
      s: 'Start. Drum and blower turn together on one motor.',
    },
    {
      t: `The same motor spins the ${t('blower', 'blower')}. It pulls air through the drum, through the ${t('lintscreen', 'lint screen')} and out the ${t('exhaust', 'exhaust')}.`,
      sc: 'Lint on the screen and in the duct. The blower moves maybe half the air it should.',
      cool: ['blower', 'lintscreen', 'exhaust'], flows: ['fAir'], view: 'cabinet',
      s: 'Airflow. This is what actually dries clothes.',
      ssc: 'Less air out means hotter air inside. The safety switches start working harder.',
    },
    {
      t: `The control calls for heat. Current flows through the ${t('flamesensor', 'flame sensor')} to the ${t('igniter', 'igniter')}, which starts to glow.`,
      sc: 'A cracked igniter glows slower and dimmer, until one day it does not glow at all.',
      glow: ['igniter'], cool: ['flamesensor'], view: 'burner',
      s: 'Ignition. The igniter heats for up to a minute or so.',
    },
    {
      t: `Once the igniter is hot, the ${t('flamesensor', 'flame sensor')} lets the ${t('coils', 'coils')} open the ${t('gasvalve', 'gas valve')}. Gas runs through the ${t('orifice', 'orifice')} into the ${t('burner', 'burner tube')} and lights.`,
      sc: 'Coils that are getting weak open slower, or let go once they warm up.',
      glow: ['coils', 'gasvalve', 'burner'], flows: ['fGasB', 'fFlame'], view: 'burner',
      s: 'Flame. The igniter turns off; the sensor keeps the gas on while the flame burns.',
    },
    {
      t: `The flame fires into the ${t('heatduct', 'combustion chamber')}. Hot air rises up the back and into the drum.`,
      glow: ['burner', 'heatduct'], flows: ['fGas', 'fHeat'], view: 'cabinet',
      s: 'Heat. Gas comes in from the house line, hot air goes up the back.',
    },
    {
      t: `Hot, wet air leaves through the ${t('lintscreen', 'lint screen')}, the ${t('lintduct', 'lint duct')}, the ${t('blower', 'blower')} and out the ${t('exhaust', 'exhaust')}.`,
      sc: 'Blocked vent: the air cannot leave, the drum gets hotter, and the high-limit starts cutting the burner.',
      glow: ['heatduct'], cool: ['lintscreen', 'lintduct', 'blower', 'exhaust'], flows: ['fHeat', 'fAir'], view: 'cabinet',
      s: 'Drying. The burner cycles on and off to hold the temperature.',
    },
    {
      t: `If the air ever runs too hot, the high-limit cuts the burner. If it gets hotter still, the ${t('thermalfuse', 'thermal fuse')} blows for good.`,
      sc: 'This is the step a lint-packed vent ends on: a blown fuse and a dryer that tumbles cold.',
      glow: ['thermalfuse'], view: 'cabinet',
      s: 'Safety. The fuse is the last line before a fire, so it does not reset itself.',
    },
    {
      t: `Cool down: the burner stays off and the ${t('drum', 'drum')} tumbles a few minutes so the clothes are not hot when you open the door.`,
      cool: ['drum', 'blower'], flows: ['fAir'], view: 'cabinet',
      s: 'Done.',
    },
  ],
  steam: [
    {
      t: `It starts with the ${t('lintscreen', 'lint screen')} and the ${t('exhaust', 'vent')}: a dryer-sheet film, a crushed flex duct, a vent nobody has cleaned.`,
      cool: ['lintscreen', 'exhaust'], flows: ['fAir'], view: 'cabinet',
      s: 'Air slows down. Loads take longer, the outside of the dryer gets hot.',
    },
    {
      t: `The heat has nowhere to go. The high-limit cuts the burner again and again, and finally the ${t('thermalfuse', 'thermal fuse')} blows.`,
      glow: ['thermalfuse'], cool: ['exhaust'], view: 'cabinet',
      s: 'Drum tumbles, no heat. On many dryers this is the call.',
    },
    {
      t: `If the fuse is fine, watch the burner. No glow from the ${t('igniter', 'igniter')}: the igniter, the fuse, or the ${t('flamesensor', 'flame sensor')}.`,
      glow: ['igniter'], view: 'burner',
      s: 'Pattern one: nothing glows.',
    },
    {
      t: `The igniter glows for a long time and no flame ever lights: the ${t('flamesensor', 'flame sensor')} is not letting the gas on.`,
      glow: ['igniter', 'flamesensor'], view: 'burner',
      s: 'Pattern two: endless glow, no flame.',
    },
    {
      t: `The igniter glows, goes out, and there is no flame; or it lights, then quits once warm: the ${t('coils', 'gas valve coils')}.`,
      glow: ['coils'], cool: ['igniter'], view: 'burner',
      s: 'Pattern three: glow, then nothing. Classic weak coils.',
    },
    {
      t: `Our fix: clear the ${t('exhaust', 'vent')} first, then the fuse, then ${t('igniter', 'igniter')}, ${t('flamesensor', 'sensor')} or ${t('coils', 'coils')} by what the burner did.`,
      cool: ['exhaust', 'thermalfuse', 'igniter', 'flamesensor', 'coils'], view: 'burner',
      s: 'Replacing a fuse without the vent is a second visit waiting to happen.',
    },
  ],
  done: {
    brew: 'Cycle done. Tap any part, or see why gas dryers stop heating.',
    brewsc: 'That is a year of lint. Turn the mode off to compare.',
    steam: 'Vent first, then fuse, then read the burner: no glow, endless glow, or glow and quit. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your gas dryer is doing. Red is what we check first, blue is next.',
    items: {
      noheat: {
        t: 'Tumbles but no heat',
        s: ['exhaust', 'thermalfuse', 'igniter', 'coils', 'flamesensor'],
        u: 'Blocked vent and a blown fuse, or an ignition part.',
        c: 'Check the gas shutoff and the vent first. Then the fuse, then read the burner: no glow, endless glow, or glow and quit.',
      },
      heatsstops: {
        t: 'Heats, then goes cold mid-cycle',
        s: ['coils', 'exhaust', 'thermalfuse'],
        u: 'Weak gas valve coils, or a vent so blocked the high-limit keeps cutting the burner.',
        c: 'Clean the vent. If the burner still drops out once the dryer warms up, the coils are the part.',
      },
      slow: {
        t: 'Takes two cycles to dry',
        s: ['lintscreen', 'exhaust', 'blower', 'lintduct'],
        u: 'Airflow. Lint screen film, a crushed duct, a clogged house vent.',
        c: 'Wash the lint screen, straighten or replace the flex duct, clean the vent to the outside. Most "slow dryer" calls end here.',
      },
      gas: {
        t: 'Smells like gas',
        s: ['gasline', 'shutoff', 'gasvalve'],
        u: 'A connector or fitting leak, or a valve that is not closing.',
        c: 'Do not run it or flip switches. Leave the house and call the gas company or 911 from outside. A faint smell for a second at ignition can be normal; a smell that stays is not.',
      },
      nostart: {
        t: 'Won\'t start',
        s: ['doorswitch', 'thermalfuse', 'motor'],
        u: 'Door switch, a blown fuse on models where it kills the motor, or the motor.',
        c: 'Check the outlet and breaker. A gas dryer runs on a normal 120-volt plug; if the plug has power, it is the door switch, the fuse or the motor.',
      },
      noise: {
        t: 'Squeals, thumps or scrapes',
        s: ['idler', 'glides', 'belt', 'blower'],
        u: 'A dry idler, worn glides, a frayed belt, or something in the blower.',
        c: 'Empty the pockets. Then the idler, the drum glides and the belt are one visit.',
      },
      hot: {
        t: 'Outside gets very hot',
        s: ['exhaust', 'lintscreen', 'thermalfuse'],
        u: 'Hot air that cannot leave.',
        c: 'Stop using it until the vent is cleared. This is the step before a blown fuse, and a fire risk.',
      },
    },
  },
};
