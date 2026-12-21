// LG front-load washer (direct drive, the WM3050 / WM3500 / WM4000 family). Laid out after iFixit's
// LG WM3050CW teardowns: inlet valves and the main board (pressure sensor clipped to its cover) at the
// top of the back, detergent dispenser at the top front left with a bellows into the tub, the rotor
// and stator bolted to the back of the tub with the rotor position sensor on the stator, two springs
// above and two dampers below, the drain pump in the front left corner behind the filter door.
// The base picture is a generated studio cutaway with no brand marks, seen from the back with the
// back, top and left side panels off; coordinates are in its 1024 × 1024 grid, served cropped to
// x 130–900, y 40–985. Codes from our lg-error-codes page.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const lgWasher: CutawayData = {
  slug: 'lg-washer',
  alt: 'Cutaway of an LG-style front-load washer seen from the back: direct-drive rotor and stator, rotor position sensor, inlet valves, main control board and pressure sensor, detergent dispenser and bellows, springs, dampers, heater and drain pump',
  scope: 'wm',
  imgPrefix: 'lg-washer',
  baseImage: '/images/guides/lg-washer/cutaway',
  baseSize: [1155, 1418],
  figLabel: 'FIG. 01 · LG front-load washer cutaway, seen from the back',
  viewBox: [130, 40, 770, 945],
  svgDefs: '',
  hoses: [],
  hidden: [
    { id: 'pFill', d: 'M490,205 C560,150 640,118 720,150' },
    { id: 'pBellows', d: 'M775,215 C782,270 782,320 772,375' },
    { id: 'pAir', d: 'M330,780 C250,690 320,400 372,215' },
    { id: 'pHeat', d: 'M335,815 C400,800 470,830 540,815' },
    { id: 'pSump', d: 'M600,800 C650,830 690,825 735,800' },
    { id: 'pOut', d: 'M760,870 C500,905 250,885 190,700 C172,560 176,420 182,280' },
  ],
  flows: [
    { id: 'fFill', cls: 'vent', href: 'pFill' },
    { id: 'fBellows', cls: 'vent', href: 'pBellows' },
    { id: 'fAir', cls: 'cold hidden', href: 'pAir' },
    { id: 'fHeat', cls: 'hot', href: 'pHeat' },
    { id: 'fSump', cls: 'vent', href: 'pSump' },
    { id: 'fOut', cls: 'vent hidden', href: 'pOut' },
  ],
  svgExtras: '',
  shapes: [
    '<polygon data-part="control" points="152,118 350,118 350,245 152,245"/>',
    '<polygon data-part="pressure" points="345,150 405,150 405,215 345,215"/>',
    '<polygon data-part="valve" points="420,100 562,100 562,202 420,202"/>',
    '<polygon data-part="dispenser" points="655,80 860,80 860,205 720,205 655,140"/>',
    '<polygon data-part="bellows" points="745,215 810,215 810,370 745,370"/>',
    '<polygon data-part="springs" points="212,278 248,278 248,418 212,418"/>',
    '<polygon data-part="springs" points="598,288 638,288 638,442 598,442"/>',
    '<polygon data-part="drum" points="772,262 850,330 856,470 850,620 782,705"/>',
    '<polygon data-part="tub" points="610,445 700,300 764,300 768,560 760,790 690,805 600,760"/>',
    '<polygon data-part="hall" points="386,340 458,340 458,392 386,392"/>',
    '<polygon data-part="rotor" points="415,392 480,400 530,425 565,470 578,545 565,620 530,665 480,692 415,702 350,692 300,665 265,620 252,545 265,470 300,425 352,400"/>',
    '<polygon data-part="dampers" points="285,678 312,698 238,870 205,856"/>',
    '<polygon data-part="dampers" points="538,702 566,714 656,912 624,920"/>',
    '<polygon data-part="heater" points="315,785 545,785 545,848 315,848"/>',
    '<polygon data-part="pump" points="715,722 848,722 848,888 715,888"/>',
    '<polygon data-part="drainhose" points="152,268 205,268 210,640 246,772 214,788 165,660 152,600"/>',
  ].join('\n'),
  controls: { start: 'Run a wash cycle', steam: 'Why it won\'t drain or spin', scale: 'A year of lint and scale', reset: 'Reset' },
  legend: [
    { cls: 'v', text: 'Water' },
    { cls: 'h', text: 'Heat' },
    { cls: 'c', text: 'Air in the pressure tube' },
  ],
  idle: 'Tap any part on the picture, or run a wash and follow the water.',
  lead: 'Two walk-throughs: what an LG front-loader does during one wash, and the chain behind the call we get most on these machines: it stops with water in the drum and an OE or UE on the display.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether it is a homeowner check or a technician job. Turn on the lint-and-scale mode to see four parts after a year without cleaning.',
  },
  scale: {
    part: 'pump',
    on: 'Lint-and-scale mode: tap the drain pump, the dispenser, the inlet valves or the heater to see clean next to a year of trouble.',
    off: 'Back to a clean washer.',
  },
  negParts: ['pump', 'dispenser', 'valve', 'heater'],
  negLbl: { a: 'Clean', b: 'A year later' },
  negCap: {
    pump: 'The drain pump filter behind the little door at the bottom front. Lint, hair, coins and a sock. This alone is behind a big share of OE calls.',
    dispenser: 'Old gel detergent and softener caked in the drawer, with mold in the corners. It slows the rinse water and is a common source of the front-loader smell.',
    valve: 'The mesh screens where the fill hoses screw on, clogged with rust and scale. Water trickles in and the washer shows IE.',
    heater: 'A heater crusted with scale and lint. It heats slowly, the temperature sensor sees it, and the washer runs long or shows tE.',
  },
  parts: {
    control: {
      c: 'Control · technician',
      n: 'Main control board',
      b: 'Sits in a cream plastic housing at the top of the back of the cabinet. It runs the motor through its inverter, opens the inlet valves, runs the pump and the heater, and reads the pressure, temperature and rotor sensors.',
      w: 'Boards fail less often than the parts they drive. LE, PE, OE and IE all point at other parts first. We test those before anyone talks about a board.',
    },
    pressure: {
      c: 'Water level · technician',
      n: 'Pressure sensor',
      b: 'Clipped to the board housing. A thin tube runs down to an air dome at the bottom of the tub; the water level squeezes the air in the tube and the sensor reads it.',
      w: 'A pinched or clogged tube, or a failed sensor, means the washer does not know how much water it has: PE, overfilling (FE) or a drum that never fills. The air dome at the bottom of the tub can clog with sludge too.',
    },
    valve: {
      c: 'Water in · owner check, then technician',
      n: 'Water inlet valves',
      b: 'A row of solenoid valves at the top of the back, where the hot and cold hoses connect. The board opens them one at a time to send water through different sections of the dispenser.',
      w: 'Weak fill and IE usually start at the hoses: a half-closed supply tap, a kinked hose or clogged screens in the inlets. A valve that sticks open and keeps filling (FE) is a stop-now call: unplug the washer and close the taps.',
    },
    dispenser: {
      c: 'Detergent · owner check',
      n: 'Detergent dispenser',
      b: 'The drawer at the top front left and the housing behind it. Fill water flushes detergent, bleach or softener out of its compartments and down the bellows into the tub.',
      w: 'Too much detergent, or non-HE detergent, leaves gel and suds (SUd on the display). Pull the drawer out and rinse it every month or two; mold behind the drawer is part of the front-loader smell.',
    },
    bellows: {
      c: 'Water in · technician',
      n: 'Dispenser bellows',
      b: 'A flexible rubber hose from the bottom of the dispenser into the top of the tub. It flexes as the tub moves during spin.',
      w: 'A split bellows leaks onto the floor during fill, usually from the front left. It is a short repair once the top panel is off.',
    },
    springs: {
      c: 'Suspension · technician',
      n: 'Suspension springs',
      b: 'Two springs hang the tub from the top of the cabinet, one toward the front and one toward the back. The tub floats on them, with the dampers below.',
      w: 'A stretched or unhooked spring lets the tub sag and knock the cabinet in spin. A washer that walks across the floor is more often uneven feet or a lopsided load.',
    },
    tub: {
      c: 'Wash unit · technician',
      n: 'Outer tub',
      b: 'The gray plastic tank that holds the water. The drum spins inside it, the motor bolts to its back, and the heater and air dome sit in its bottom.',
      w: 'Cracks are rare. Water on the floor usually comes from the door boot, the bellows, a pump hose or the drain filter cap that was not tightened.',
    },
    drum: {
      c: 'Wash unit · technician',
      n: 'Stainless drum and bearings',
      b: 'The perforated stainless drum spins inside the tub on a shaft that runs straight back to the motor, carried by bearings in the back of the tub.',
      w: 'A roar that rises with spin speed, often with a rust-brown streak under the tub, is a bearing. On a direct-drive LG that is a tub-out job; on an older machine we talk through repair against replacement first.',
    },
    hall: {
      c: 'Motor · technician',
      n: 'Rotor position sensor',
      b: 'A small white sensor clipped to the top of the stator. It reads the magnets in the rotor so the board knows exactly where the drum is and how fast it turns.',
      w: 'A failed sensor or a loose plug on it is one of the usual causes of LE (locked rotor). The drum may twitch and stop, or not turn at all.',
    },
    rotor: {
      c: 'Motor · technician',
      n: 'Direct-drive rotor and stator',
      b: 'The motor itself, bolted to the back of the tub. The stator with its copper coils is fixed; the slotted steel rotor with magnets inside sits over it and drives the drum shaft directly. No belt, no pulley.',
      w: 'The motor rarely dies. LE usually means a jammed drum, the position sensor, a damaged harness or a coil on the stator. The rotor nut can also work loose and the rotor knocks: a clunk from the back on every turn.',
    },
    dampers: {
      c: 'Suspension · technician',
      n: 'Shock dampers',
      b: 'Two dampers run from the bottom of the tub down to the base. They slow the tub down so it does not bang the cabinet when the drum speeds up.',
      w: 'Worn dampers let the tub knock hard during spin, and the washer gives up with UE more often. We replace them in pairs.',
    },
    heater: {
      c: 'Heat · technician',
      n: 'Heater and temperature sensor',
      b: 'On models with steam, Sanitary or Allergiene cycles, a heater sits in the bottom of the tub with a temperature sensor next to it. Others take hot water from the house and only read the temperature.',
      w: 'Scale and lint slow it down. A failed heater or sensor shows as tE. Hard water in much of Southern California makes this one more common here.',
    },
    pump: {
      c: 'Drain · owner check first',
      n: 'Drain pump and filter',
      b: 'In the front left corner at the bottom, behind the little door in the front panel. The filter in front of it catches whatever comes out of pockets before it reaches the impeller.',
      w: 'OE is a drain fault, and the filter is the first stop: towels down, drain the short hose, twist the cap out and clear it. If the filter is clean and the pump hums without draining, or is silent, the pump needs a technician.',
    },
    drainhose: {
      c: 'Drain · owner check',
      n: 'Drain hose',
      b: 'Runs from the pump up the back of the washer and into the standpipe or sink. The loop up high keeps water from siphoning out mid-wash.',
      w: 'A hose pushed too far down the standpipe can siphon; a kinked one behind the washer causes OE. Both are worth a look before a service call.',
    },
  },
  anchor: {
    control: [250, 182], pressure: [375, 182], valve: [490, 150], dispenser: [760, 140], bellows: [778, 292],
    springs: [230, 348], tub: [690, 550], drum: [812, 470], hall: [422, 366], rotor: [415, 545],
    dampers: [258, 775], heater: [430, 816], pump: [780, 805], drainhose: [185, 520],
  },
  brew: [
    {
      t: `The door locks and the board opens the ${t('valve', 'inlet valves')}. Water runs to the ${t('dispenser', 'dispenser')} and down the ${t('bellows', 'bellows')} into the tub.`,
      sc: 'The inlet screens are half blocked with scale. Water trickles in, and the fill takes long enough that IE is close.',
      cool: ['valve', 'dispenser', 'bellows'], flows: ['fFill', 'fBellows'],
      s: 'Water in, with detergent from the drawer.',
    },
    {
      t: `The ${t('pressure', 'pressure sensor')} reads the water level through the air in its tube and tells the board when to stop filling.`,
      sc: 'Sludge is building in the air dome at the bottom of the tub. The level reading drifts.',
      cool: ['pressure', 'tub'], flows: ['fAir'],
      s: 'Level set. A front-loader uses only enough water to wet the clothes.',
    },
    {
      t: `On models that heat their own water, the ${t('heater', 'heater')} warms it while the temperature sensor watches.`,
      sc: 'Scale and lint on the heater. It takes longer to reach temperature, and the cycle stretches.',
      glow: ['heater'], flows: ['fHeat'],
      s: 'Heat, for steam and sanitary cycles.',
    },
    {
      t: `The ${t('rotor', 'direct-drive motor')} tumbles the ${t('drum', 'drum')}: the board steps the rotor back and forth, reading its position through the ${t('hall', 'rotor position sensor')}.`,
      cool: ['rotor', 'hall', 'drum'],
      s: 'Wash. No belt: the motor turns the drum shaft directly.',
    },
    {
      t: `The ${t('pump', 'drain pump')} pulls the water out through its filter and up the ${t('drainhose', 'drain hose')}.`,
      sc: 'The pump filter is packed with lint and a sock. Water leaves slowly, and the board is counting toward OE.',
      cool: ['pump', 'drainhose'], flows: ['fSump', 'fOut'],
      s: 'Drain.',
      ssc: 'This is where OE starts.',
    },
    {
      t: `Spin. The motor ramps up while the ${t('springs', 'springs')} and ${t('dampers', 'dampers')} keep the tub steady. The board checks balance first and redistributes the load if it is lopsided.`,
      cool: ['rotor', 'springs', 'dampers', 'drum'], flows: ['fSump', 'fOut'],
      s: 'Spin, with the last water pumped out as it leaves the clothes.',
      ssc: 'If water is still in the drum, the board will not spin fast. That reads as UE or a wet load.',
    },
  ],
  steam: [
    {
      t: `It usually starts in the ${t('pump', 'pump filter')}: a sock, coins, hair, lint. Water leaves slower every wash.`,
      cool: ['pump'], flows: ['fSump'],
      s: 'Nothing on the display yet. Clothes come out a little wetter.',
    },
    {
      t: `One day the drain takes too long and the board stops with OE. Water stays in the ${t('drum', 'drum')}.`,
      glow: ['pump'], cool: ['drum'],
      s: 'OE: drain fault. Door locked, water in the drum.',
    },
    {
      t: `With water still in the tub the board will not risk a fast spin. It tries to rebalance, then gives up: UE, or a load that comes out soaking.`,
      cool: ['rotor', 'drum', 'dampers'],
      s: 'Not spinning is often a drain problem, not a motor problem.',
    },
    {
      t: `If the filter is clean, the next suspects are a kinked ${t('drainhose', 'drain hose')}, the ${t('pump', 'pump')} itself, worn ${t('dampers', 'dampers')} making every spin look unbalanced, or the ${t('hall', 'rotor position sensor')} if the code is LE.`,
      glow: ['drainhose', 'pump', 'dampers', 'hall'],
      s: 'Four parts, four different codes. The code tells us where to start.',
    },
    {
      t: `The fix: drain and clear the filter, then test what the code points to. A new ${t('pump', 'pump')} if it hums without moving water, ${t('dampers', 'dampers')} in pairs if the tub knocks, the ${t('hall', 'sensor')} or a harness repair for LE.`,
      cool: ['pump', 'dampers', 'hall', 'drainhose'], flows: ['fSump', 'fOut'],
      s: 'Most of these are fixed in one visit.',
    },
  ],
  done: {
    brew: 'Wash done. Tap any part, or see why it won\'t drain or spin.',
    brewsc: 'That is a year without cleaning. Turn the mode off to compare.',
    steam: 'Filter, OE, no spin, UE. Tap a symptom below to see which parts we check first.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your LG is doing. Red is what we check first, blue is next.',
    items: {
      oe: {
        t: 'OE, water left in the drum',
        s: ['pump', 'drainhose'],
        u: 'A clogged pump filter, a kinked drain hose, or the pump.',
        c: 'Towels down, open the little door at the bottom front, drain the short hose into a pan, then twist out the filter and clear it. Check the drain hose behind the washer. If it still shows OE, the pump needs a technician.',
      },
      ue: {
        t: 'UE, won\'t spin, clothes soaking',
        s: ['drum', 'dampers', 'pump'],
        u: 'A lopsided load first, then slow drain, then worn dampers.',
        c: 'Spread the load out or add a couple of towels, check the washer is level, clear the pump filter. A tub that knocks hard every spin needs dampers.',
      },
      le: {
        t: 'LE, drum won\'t turn',
        s: ['hall', 'rotor', 'drum'],
        u: 'The rotor position sensor, a harness, or a jammed drum.',
        c: 'Unplug for a few minutes and try a small load. Check nothing is wedged between the drum and tub. If LE comes back, it is a technician job. Not to be confused with CL, which is just child lock.',
      },
      ie: {
        t: 'IE, slow or no fill',
        s: ['valve'],
        u: 'Supply taps, kinked hoses or clogged inlet screens.',
        c: 'Open both taps fully, straighten the hoses, and check the screens where the hoses connect. If water pressure is fine and IE stays, the valve needs a technician.',
      },
      leak: {
        t: 'Water on the floor',
        s: ['bellows', 'pump', 'dispenser', 'tub'],
        u: 'The drain filter cap, the dispenser, the bellows or a pump hose.',
        c: 'Check the filter cap is screwed in tight and the drawer is not overflowing with suds. A leak during fill from the top front left is often the bellows: technician job.',
      },
      noise: {
        t: 'Roaring or knocking in spin',
        s: ['drum', 'dampers', 'rotor', 'springs'],
        u: 'Bearings if it roars, dampers or springs if it knocks, the rotor nut if it clunks every turn.',
        c: 'Run an empty spin and listen. Roar that rises with speed is bearings. A bang from the back on every turn is a loose rotor. Either way, stop using it and call.',
      },
    },
  },
};
