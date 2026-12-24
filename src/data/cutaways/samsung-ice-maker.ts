// Samsung French door refrigerator ice maker: the ice room in the upper corner of the left door, the
// twisting-tray module out on the bench, and the water path at the back. Three generated pictures with no
// brand marks: the ice room with its cover off (served x 170–830, y 90–970), the module on a bench
// (x 20–1010, y 190–810) and the lower back with the inlet valve (x 210–980, y 20–960). Facts and codes from
// ice-maker-repair/samsung-ice-maker-not-working (Samsung support codes 39E/26E/40E/14E/33E); prices from
// brands/samsung-refrigerator-repair and brands/samsung-ice-maker-repair at the higher of our pages
// (owner ruling 2026-12-23).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const samsungIceMaker: CutawayData = {
  slug: 'samsung-ice-maker',
  scope: 'sim',
  imgPrefix: 'samsung-ice-maker',
  figLabel: 'FIG. 01 · Samsung refrigerator ice maker: the ice room in the door, the twisting-tray module, and the water valve at the back',
  views: [
    {
      key: 'room', label: 'Ice room · cover off',
      alt: 'The ice room in the upper corner of a stainless French door refrigerator door with its front cover removed: a white twisting-tray ice maker with a gray motor housing at the top, a small black fan in a round white shroud on the back wall, a clear ice bucket with a steel auger spiral below, and a black foam seal around the opening.',
      baseImage: '/images/guides/samsung-ice-maker/cutaway-room',
      baseSize: [990, 1320],
      viewBox: [170, 90, 660, 880],
      hidden: [
        { id: 'pIce', d: 'M440,370 C440,450 455,540 470,620 C490,690 510,740 520,780' },
        { id: 'pAir', d: 'M670,480 C620,460 540,430 450,330' },
      ],
      flows: [
        { id: 'fIce', cls: 'cold', href: 'pIce' },
        { id: 'fAir', cls: 'cold', href: 'pAir' },
      ],
      shapes: [
        '<polygon data-part="room" points="260,170 800,170 800,935 260,935"/>',
        '<polygon data-part="roommaker" points="285,225 725,225 725,380 285,380"/>',
        '<polygon data-part="roomfan" points="602,390 740,390 740,578 602,578"/>',
        '<polygon data-part="bucket" points="285,600 740,600 740,890 285,890"/>',
        '<polygon data-part="auger" points="330,700 670,700 670,820 330,820"/>',
      ].join('\n'),
      anchor: {
        room: [780, 560], roommaker: [450, 300], roomfan: [670, 480], bucket: [700, 640], auger: [500, 760],
      },
    },
    {
      key: 'module', label: 'Ice maker · on the bench',
      alt: 'A white twisting-tray refrigerator ice maker on a gray workbench: a white plastic tray with two rows of square cube pockets, a gray motor housing at the left end with a round push button, a small wire connector on top, a bent wire ice-full lever along the front, a black sensor clipped under the tray and a white fill cup at the right end.',
      baseImage: '/images/guides/samsung-ice-maker/cutaway-module',
      baseSize: [1485, 930],
      viewBox: [20, 190, 990, 620],
      hidden: [
        { id: 'pFill', d: 'M900,430 C820,450 720,470 600,480 C500,485 400,480 320,470' },
      ],
      flows: [
        { id: 'fFill', cls: 'cold', href: 'pFill' },
      ],
      shapes: [
        '<polygon data-part="housing" points="45,345 280,345 280,700 45,700"/>',
        '<polygon data-part="button" points="118,392 188,392 188,452 118,452"/>',
        '<polygon data-part="tray" points="262,400 868,400 868,648 262,648"/>',
        '<polygon data-part="fillcup" points="810,350 995,350 995,560 810,560"/>',
        '<polygon data-part="sensor" points="692,615 848,615 848,668 692,668"/>',
        '<polygon data-part="arm" points="255,656 862,656 868,560 898,560 898,694 255,694"/>',
      ].join('\n'),
      anchor: {
        housing: [100, 600], button: [153, 422], tray: [560, 520], fillcup: [905, 420], sensor: [770, 641], arm: [470, 680],
      },
    },
    {
      key: 'back', label: 'Back · water in',
      alt: 'The lower back of a stainless refrigerator pulled from the wall: a braided supply line looping from a quarter-turn shutoff on the wall, a black water inlet valve with two outlets on the back panel, two thin white tubes running up the back, one wrapped in black heater tape near the door hinge, and a black vented cover over the machine compartment at the bottom.',
      baseImage: '/images/guides/samsung-ice-maker/cutaway-back',
      baseSize: [1155, 1410],
      viewBox: [210, 20, 770, 940],
      hidden: [
        { id: 'pWater', d: 'M290,665 C380,610 470,580 540,610 C560,520 470,360 430,110' },
      ],
      flows: [
        { id: 'fWater', cls: 'cold', href: 'pWater' },
      ],
      shapes: [
        '<polygon data-part="condenser" points="412,690 985,690 985,872 412,872"/>',
        '<polygon data-part="shutoff" points="235,625 335,625 335,708 235,708"/>',
        '<polygon data-part="supply" points="280,495 468,495 468,688 280,688"/>',
        '<polygon data-part="valve" points="485,562 625,562 625,672 485,672"/>',
        '<polygon data-part="filltube" points="400,330 470,330 562,545 562,575 522,575 412,560"/>',
        '<polygon data-part="doorline" points="542,40 578,40 578,570 542,570"/>',
        '<polygon data-part="pipeheater" points="392,92 458,92 458,332 392,332"/>',
      ].join('\n'),
      anchor: {
        condenser: [700, 780], shutoff: [285, 667], supply: [374, 540], valve: [555, 617], filltube: [480, 450], doorline: [560, 250], pipeheater: [425, 210],
      },
    },
  ],
  controls: { start: 'Make ice', steam: 'No ice', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Water, cold air and ice' },
  ],
  idle: 'Tap any part on any of the three pictures, or make a batch of ice and follow the water from the shutoff on the wall to the bucket.',
  lead: 'Two walk-throughs: how a Samsung makes ice in the door, and the order our techs check one that iced over or stopped.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years of trouble.',
  },
  scale: {
    part: 'room',
    on: 'Years-later mode: tap the ice room, the tray, the ice bucket or the fill tube to see good next to years of trouble.',
    off: 'Back to a healthy ice maker.',
  },
  negParts: ['room', 'tray', 'bucket', 'filltube'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    room: 'Frost over the tray and the fan. The classic Samsung no-ice call.',
    tray: 'Crusted with scale. Small, cloudy, hollow cubes.',
    bucket: 'Fused into one block around the auger. Nothing dispenses.',
    filltube: 'Plugged with ice. No water reaches the tray.',
  },
  parts: {
    room: {
      c: 'Ice room · you can check',
      n: 'Ice room and seal',
      b: 'An insulated box in the fridge door, kept below freezing.',
      w: 'Warm, humid air past a worn seal or flap turns to frost. Re-seal and re-insulate $220 to $360.',
    },
    roommaker: {
      c: 'Ice room · technician',
      n: 'Ice maker',
      b: 'Fills, freezes and twists the tray to drop the cubes.',
      w: '39E or 39C: the harvest isn\'t finishing, usually frost or a jam. Module $340 to $520 if it has failed.',
    },
    roomfan: {
      c: 'Ice room · technician',
      n: 'Ice room fan',
      b: 'Pulls freezer air through a duct into the ice room.',
      w: '40E or 40C. Frost locks the blade or the motor fails: $280 to $440.',
    },
    bucket: {
      c: 'Dispenser · you can check',
      n: 'Ice bucket',
      b: 'Holds the ice for the dispenser.',
      w: 'Clumped solid: empty it, break up the ice, check its gasket.',
    },
    auger: {
      c: 'Dispenser',
      n: 'Auger',
      b: 'Turns to push ice to the chute.',
      w: 'Grinds but no ice: a clump. A dead motor is $200 to $320.',
    },
    housing: {
      c: 'Module · technician',
      n: 'Motor housing',
      b: 'Twists the tray at harvest; holds the control.',
      w: 'No twist with frozen cubes in the tray: the module, $340 to $520.',
    },
    button: {
      c: 'Module · you can check',
      n: 'Test button',
      b: 'Forces a fill and harvest cycle.',
      w: 'Press and hold after a defrost to see if it cycles.',
    },
    tray: {
      c: 'Module',
      n: 'Ice tray',
      b: 'Twists to flip the cubes out.',
      w: 'Scale and hollow cubes: hard water or a weak fill.',
    },
    fillcup: {
      c: 'Water · you can check',
      n: 'Fill cup',
      b: 'Where the fill tube pours into the tray.',
      w: 'Ice in the cup: a frozen fill tube upstream.',
    },
    sensor: {
      c: 'Module · technician',
      n: 'Ice maker sensor',
      b: 'Reads the tray temperature to time the harvest.',
      w: '14E or 8E. Sensor $180 to $280.',
    },
    arm: {
      c: 'Module · you can check',
      n: 'Ice-full lever',
      b: 'Stops ice making when the bucket is full.',
      w: 'Frozen in the up position reads as full.',
    },
    condenser: {
      c: 'Cooling · you can check',
      n: 'Condenser cover',
      b: 'The coil and fan behind it shed the heat.',
      w: 'Dusty coil, warm freezer, slow ice. Vacuum it unplugged.',
    },
    shutoff: {
      c: 'Water · you can check',
      n: 'Shutoff valve',
      b: 'Water to the fridge from the house.',
      w: 'Moved the fridge? Make sure it\'s fully open.',
    },
    supply: {
      c: 'Water · you can check',
      n: 'Supply line',
      b: 'Braided hose to the valve.',
      w: 'Kinked behind the fridge: low fill, small cubes.',
    },
    valve: {
      c: 'Water · technician',
      n: 'Water inlet valve',
      b: 'Opens to fill the ice maker and the dispenser.',
      w: 'Dry ice room but no ice: the valve, $240 to $380.',
    },
    filltube: {
      c: 'Water · technician',
      n: 'Ice maker water line',
      b: 'Carries water up into the door to the ice maker.',
      w: 'Frozen solid: no water reaches the tray. Thaw it, then fix why it froze.',
    },
    doorline: {
      c: 'Water',
      n: 'Dispenser water line',
      b: 'Feeds the water tap on the door.',
      w: 'Water at the tap but no ice: the problem is past this split.',
    },
    pipeheater: {
      c: 'Water · technician',
      n: 'Ice pipe heater',
      b: 'Keeps the ice maker water line from freezing.',
      w: '33E. A failed heater lets the line freeze: $180 to $240.',
    },
  },
  brew: [
    {
      t: `Water leaves the ${t('shutoff', 'shutoff')} and the ${t('valve', 'valve')} opens for a few seconds.`,
      sc: 'A clogged screen or old filter lets only a trickle through.',
      cool: ['shutoff', 'supply', 'valve'], flows: ['fWater'], view: 'back',
      s: 'The water filter sits in that path too.',
    },
    {
      t: `It runs up the ${t('filltube', 'ice maker line')}, kept above freezing by the ${t('pipeheater', 'pipe heater')}.`,
      sc: 'A frozen line stops everything.',
      cool: ['filltube', 'pipeheater', 'doorline'], flows: ['fWater'], view: 'back',
      s: 'The other line feeds the tap.',
    },
    {
      t: `It pours through the ${t('fillcup', 'fill cup')} into the ${t('tray', 'tray')}.`,
      sc: 'Scale makes cloudy, hollow cubes.',
      cool: ['fillcup', 'tray', 'sensor'], flows: ['fFill'], view: 'module',
      s: 'The sensor times the freeze.',
    },
    {
      t: `The ${t('roomfan', 'ice room fan')} pulls freezer air over the tray; the ${t('housing', 'motor')} twists it and the cubes drop.`,
      sc: 'Frost on the fan and tray stops the harvest.',
      cool: ['room', 'roomfan', 'roommaker'], flows: ['fAir'], view: 'room',
      s: 'The ice room is a freezer inside the fridge door.',
    },
    {
      t: `The cubes fall into the ${t('bucket', 'bucket')} and the ${t('auger', 'auger')} feeds the chute.`,
      sc: 'Clumped ice stalls the auger.',
      cool: ['bucket', 'auger'], flows: ['fIce'], view: 'room',
      s: 'The lever stops it when the bucket is full.',
    },
  ],
  steam: [
    {
      t: `First the ${t('room', 'ice room')}: is it frosted over?`,
      glow: ['room', 'roommaker'], view: 'room',
      s: 'The most common Samsung no-ice call.',
    },
    {
      t: `Then the ${t('roomfan', 'ice room fan')}.`,
      glow: ['roomfan'], view: 'room',
      s: '40E points here.',
    },
    {
      t: `If the room is dry: the water, ${t('shutoff', 'shutoff')}, ${t('supply', 'line')}, filter.`,
      glow: ['shutoff', 'supply'], view: 'back',
      s: 'A filter older than six months.',
    },
    {
      t: `A frozen ${t('filltube', 'line')} or a dead ${t('pipeheater', 'pipe heater')}, then the ${t('valve', 'valve')}.`,
      glow: ['filltube', 'pipeheater', 'valve'], view: 'back',
      s: '33E is the heater.',
    },
    {
      t: `Last the ${t('sensor', 'sensor')} and the ${t('housing', 'module')} itself.`,
      glow: ['sensor', 'housing'], view: 'module',
      s: '$340 to $520 for the module.',
    },
  ],
  done: {
    brew: 'Valve, line, tray, ice room, bucket. Tap any part, or see the order we check a Samsung that stopped making ice.',
    brewsc: 'That is a Samsung ice maker after years of a leaky ice-room seal and hard water. Turn the mode off to compare.',
    steam: 'Frost first, then the fan, then the water path, then the module: most likely first. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Samsung ice maker is doing. Red is what we check first, blue is next.',
    items: {
      frost: {
        t: 'Ice room full of frost',
        s: ['room', 'roomfan', 'roommaker'],
        u: 'Seal, flap or fan.',
        c: 'Defrost it fully, then watch if it comes back.',
      },
      none: {
        t: 'No ice, room is dry',
        s: ['valve', 'filltube', 'pipeheater'],
        u: 'Water path: filter, line, valve.',
        c: 'Check the shutoff and the filter date.',
      },
      code39: {
        t: '39E or 39C on the display',
        s: ['roommaker', 'room', 'housing'],
        u: 'Harvest not finishing.',
        c: 'Defrost, then press the test button.',
      },
      code40: {
        t: '40E or 40C on the display',
        s: ['roomfan', 'room'],
        u: 'The ice room fan.',
        c: 'Listen for the fan with the door shut.',
      },
      small: {
        t: 'Small or hollow cubes',
        s: ['valve', 'supply', 'tray'],
        u: 'Low water: filter, line, valve.',
        c: 'Change the filter.',
      },
      clump: {
        t: 'Ice clumped together',
        s: ['bucket', 'room'],
        u: 'Warm air in the ice room.',
        c: 'Empty the bucket; check its gasket.',
      },
      nodispense: {
        t: 'Ice but won\'t dispense',
        s: ['auger', 'bucket'],
        u: 'A clump or the auger motor.',
        c: 'Break up the ice in the bucket.',
      },
      leak: {
        t: 'Water dripping from the door',
        s: ['room', 'filltube'],
        u: 'Frost melting, or a line leak.',
        c: 'Towel under the door; call it in.',
      },
    },
  },
};
