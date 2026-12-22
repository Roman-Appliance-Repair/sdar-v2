// Maytag top-load washer, belt-drive platform (MVW / Bravos family, shared with Whirlpool Cabrio and
// many 110-prefix Kenmore). Layout per Maytag repair parts lists ("Gearcase, Motor and Pump Parts":
// gearcase, drive motor, shift actuator, belt, pulley, drain pump under the tub) and repair guides:
// lid lock at the back of the lid opening, control board and inlet valve in the back console, four
// suspension rods from the top corners to the tub, pressure hose from the tub to the console.
// Two generated studio pictures with no brand marks: the washer with its front and side cut away
// (1024 grid, served x 170–860, y 30–990) and the drive seen from underneath (served x 0–1024, y 0–960).
// Codes and prices from our maytag-error-codes and wont-spin pages; $89 residential diagnostic.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const maytagWasher: CutawayData = {
  slug: 'maytag-washer',
  scope: 'mt',
  imgPrefix: 'maytag-washer',
  figLabel: 'FIG. 01 · Maytag and Whirlpool top-load washer cutaway and the drive from underneath',
  views: [
    {
      key: 'washer', label: 'Whole washer · cutaway',
      alt: 'Cutaway of a white top-load washer: open lid, lid lock at the back of the lid opening, control board and water inlet valve in the back console, stainless wash basket with a low impeller inside a plastic outer tub, four suspension rods, and under the tub the gearcase, pulley, shift actuator, drive motor and drain pump',
      baseImage: '/images/guides/maytag-washer/cutaway-washer',
      baseSize: [1035, 1440],
      viewBox: [170, 30, 690, 960],
      hidden: [
        { id: 'pFill', d: 'M655,330 C640,360 600,385 560,420' },
        { id: 'pDrain', d: 'M470,712 C420,730 360,760 320,800' },
        { id: 'pSense', d: 'M690,650 C700,520 705,420 705,330' },
      ],
      flows: [
        { id: 'fFill', cls: 'cold', href: 'pFill' },
        { id: 'fDrain', cls: 'cold', href: 'pDrain' },
        { id: 'fSense', cls: 'vent', href: 'pSense' },
      ],
      shapes: [
        '<polygon data-part="lidlock" points="505,272 572,272 572,355 505,355"/>',
        '<polygon data-part="board" points="662,208 785,208 785,282 662,282"/>',
        '<polygon data-part="valve" points="598,272 725,272 725,372 598,372"/>',
        '<polygon data-part="pressure" points="684,382 716,382 716,648 684,648"/>',
        '<polygon data-part="tub" points="288,372 345,388 345,622 615,642 700,652 702,700 560,712 400,706 300,664"/>',
        '<polygon data-part="basket" points="345,392 615,392 615,590 345,590"/>',
        '<polygon data-part="impeller" points="400,590 610,590 610,640 400,640"/>',
        '<polygon data-part="rods" points="236,350 262,350 262,830 236,830"/>',
        '<polygon data-part="rods" points="760,350 786,350 786,830 760,830"/>',
        '<polygon data-part="pump" points="264,760 362,760 362,852 264,852"/>',
        '<polygon data-part="gearcase" points="418,716 520,716 520,790 418,790"/>',
        '<polygon data-part="actuator" points="448,792 522,792 522,856 448,856"/>',
        '<polygon data-part="pulley" points="522,724 620,724 620,832 522,832"/>',
        '<polygon data-part="motor" points="620,700 745,700 745,850 620,850"/>',
      ].join('\n'),
      anchor: {
        lidlock: [538, 314], board: [722, 245], valve: [660, 322], pressure: [700, 515], tub: [320, 520], basket: [480, 490],
        impeller: [505, 615], rods: [249, 590], pump: [312, 805], gearcase: [468, 752], actuator: [485, 824], pulley: [570, 778], motor: [682, 775],
      },
    },
    {
      key: 'drive', label: 'Drive · from underneath',
      alt: 'Underside of a top-load washer with the cabinet tipped back: the bottom of the white outer tub, a metal gearcase in the center with a large black pulley, a drive belt running to a round black motor on the right, a black shift actuator bolted beside the gearcase, a white drain pump with a corrugated hose on the left, and the lower ends of two suspension rods',
      baseImage: '/images/guides/maytag-washer/cutaway-drive',
      baseSize: [1536, 1440],
      viewBox: [0, 0, 1024, 960],
      hidden: [
        { id: 'pBelt', d: 'M820,640 C760,560 640,500 560,470' },
        { id: 'pOut', d: 'M262,540 C260,620 240,680 200,700' },
        { id: 'pShift', d: 'M280,400 C330,400 370,390 420,380' },
      ],
      flows: [
        { id: 'fBelt', cls: 'hot', href: 'pBelt' },
        { id: 'fOut', cls: 'cold', href: 'pOut' },
        { id: 'fShift', cls: 'vent', href: 'pShift' },
      ],
      shapes: [
        '<polygon data-part="tub" points="90,40 930,40 940,250 700,262 330,262 90,250"/>',
        '<polygon data-part="gearcase" points="335,272 690,272 690,440 335,440"/>',
        '<polygon data-part="actuator" points="208,332 345,332 345,488 208,488"/>',
        '<polygon data-part="pulley" points="330,440 695,440 695,760 330,760"/>',
        '<polygon data-part="belt" points="600,438 650,436 870,560 852,590"/>',
        '<polygon data-part="belt" points="640,718 860,696 864,716 644,742"/>',
        '<polygon data-part="motor" points="700,478 942,478 942,742 700,742"/>',
        '<polygon data-part="pump" points="115,612 242,612 242,752 115,752"/>',
        '<polygon data-part="hose" points="234,528 292,528 292,810 234,810"/>',
        '<polygon data-part="rods" points="38,832 132,832 132,942 38,942"/>',
        '<polygon data-part="rods" points="890,846 990,846 990,942 890,942"/>',
      ].join('\n'),
      anchor: {
        tub: [510, 150], gearcase: [510, 360], actuator: [276, 410], pulley: [510, 600], belt: [740, 510],
        motor: [820, 610], pump: [178, 682], hose: [262, 670], rods: [85, 890],
      },
    },
  ],
  controls: { start: 'Run a cycle', steam: 'Why it won\'t spin', scale: 'Ten years in', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Water' },
    { cls: 'h', text: 'Drive' },
    { cls: 'v', text: 'Signals' },
  ],
  idle: 'Tap any part on either picture, or run a cycle and follow the water from the valve to the drain.',
  lead: 'Two walk-throughs: what a Maytag top-loader does in one cycle, and the chain behind most "it washes but won\'t spin" calls.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the ten-years mode to see four parts after a decade of hard use.',
  },
  scale: {
    part: 'pump',
    on: 'Ten-years mode: tap the drain pump, the belt, the suspension rods or the lid lock to see new next to a decade of use.',
    off: 'Back to a new washer.',
  },
  negParts: ['pump', 'belt', 'rods', 'lidlock'],
  negLbl: { a: 'New', b: 'Ten years in' },
  negCap: {
    pump: 'A sock, coins and lint jammed against the impeller. The washer can\'t drain, and it won\'t spin with water in the tub.',
    belt: 'A glazed, frayed belt. The motor turns, the pulley slips, and the basket barely moves.',
    rods: 'Worn damper cups on the suspension rods. The tub swings, the washer bangs and walks, and you get uL.',
    lidlock: 'Detergent crust and a cracked housing. The lid won\'t lock, and the washer won\'t fill or spin.',
  },
  parts: {
    lidlock: {
      c: 'Safety · technician',
      n: 'Lid lock',
      b: 'Locks the lid for the agitate and spin parts of the cycle and tells the board it is closed.',
      w: 'The most common top-load call. F5E1, F5E2 or F5E3, or a washer that just sits there. Replacement usually $260 to $440.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Control board',
      b: 'Runs the cycle: opens the valve, reads the water level, drives the motor, shifts between wash and spin.',
      w: 'Several codes at once on a washer 8 years or older usually means the board. Replacement usually $580 to $880.',
    },
    valve: {
      c: 'Water · technician',
      n: 'Water inlet valve',
      b: 'Two solenoids, hot and cold, open to fill the tub. Small screens in the hose ports catch grit.',
      w: 'Slow or no fill, F8E1 or LF. Check the faucets and hoses first. Replacement usually $260 to $380.',
    },
    pressure: {
      c: 'Sensing',
      n: 'Pressure hose',
      b: 'A thin tube from the bottom of the tub to the board. Water rising in the tub squeezes the air in it, and the board reads the level.',
      w: 'A kinked, cracked or clogged tube gives overfills, no fill or long-fill codes.',
    },
    tub: {
      c: 'Structure',
      n: 'Outer tub',
      b: 'The plastic tub that holds the water. The basket spins inside it, and the drive hangs underneath.',
      w: 'Water under the washer can be a tub seal or a cracked tub, but check the hoses first.',
    },
    basket: {
      c: 'Wash',
      n: 'Wash basket',
      b: 'The stainless basket with holes that holds the clothes and spins water out of them.',
      w: 'A basket that turns freely by hand with the power off, but not in spin, points at the drive, not the basket.',
    },
    impeller: {
      c: 'Wash · you can check',
      n: 'Impeller',
      b: 'The low wash plate at the bottom of the basket. It moves the clothes through the water instead of a tall agitator.',
      w: 'Small items slip under it and grind. Clothes that come out tangled or dry in spots usually mean overloading.',
    },
    rods: {
      c: 'Suspension · technician',
      n: 'Suspension rods',
      b: 'Four rods with damper cups hang the tub from the top corners of the cabinet and calm it down in spin.',
      w: 'Banging, walking or a persistent uL even with a balanced load. Usually replaced as a set, $440 to $640.',
    },
    pump: {
      c: 'Drain · technician',
      n: 'Drain pump',
      b: 'Pumps water out of the tub to the standpipe. A top-loader has no filter door, so whatever gets past the basket reaches the pump.',
      w: 'Socks and coins jam it. Long drain, F9E1 or Ld, and no spin with water in the tub. Replacement usually $380 to $540.',
    },
    hose: {
      c: 'Drain · you can check',
      n: 'Drain hose',
      b: 'Carries the water from the pump to the standpipe behind the washer.',
      w: 'Kinked behind the machine, or pushed too far into the standpipe, it drains slowly or siphons.',
    },
    gearcase: {
      c: 'Drive · technician',
      n: 'Gearcase',
      b: 'The transmission under the tub. It turns the impeller back and forth in wash and locks to the basket in spin.',
      w: 'Grinding or a basket that won\'t lock for spin. Drive-system repairs run $340 to $620.',
    },
    actuator: {
      c: 'Drive · technician',
      n: 'Shift actuator',
      b: 'A small motor on the gearcase that switches it between wash and spin.',
      w: 'Stuck in one mode: washes but won\'t spin, or spins but won\'t wash. F7E1 is one sign. Replacement usually $260 to $380.',
    },
    pulley: {
      c: 'Drive',
      n: 'Drive pulley',
      b: 'The large pulley on the gearcase shaft that the belt turns.',
      w: 'A cracked hub slips under load. It gets checked with the belt.',
    },
    belt: {
      c: 'Drive · technician',
      n: 'Drive belt',
      b: 'Connects the motor to the gearcase pulley.',
      w: 'Worn, glazed or off: the motor hums or turns but the basket barely moves. The belt itself is $20 to $60 as a part.',
    },
    motor: {
      c: 'Drive · technician',
      n: 'Drive motor',
      b: 'Turns the belt in both directions for wash and at high speed for spin. The board reads its speed.',
      w: 'F7E1, no movement, or a burnt smell. The motor part may fall under Maytag\'s 10-year parts coverage; labor does not.',
    },
  },
  brew: [
    {
      t: `Close the lid and start. The ${t('lidlock', 'lid lock')} locks and tells the ${t('board', 'board')} it is closed.`,
      cool: ['lidlock', 'board'], view: 'washer',
      s: 'No lock confirmed, no cycle.',
    },
    {
      t: `The ${t('valve', 'inlet valve')} opens and water runs into the ${t('tub', 'tub')}.`,
      sc: 'Grit in the valve screens: slow fill, F8E1.',
      cool: ['valve', 'tub'], flows: ['fFill'], view: 'washer',
      s: 'Hot, cold or both, depending on the cycle.',
      ssc: 'The fill takes twice as long.',
    },
    {
      t: `The rising water pushes air up the ${t('pressure', 'pressure hose')}, and the board stops the fill at the right level.`,
      cool: ['pressure'], flows: ['fSense'], view: 'washer',
      s: 'Many cycles first sense the load, then decide how much water to add.',
    },
    {
      t: `The ${t('motor', 'motor')} turns the ${t('belt', 'belt')} back and forth. The ${t('gearcase', 'gearcase')} passes that to the ${t('impeller', 'impeller')}.`,
      sc: 'A glazed belt slips: weak washing, the motor hums.',
      glow: ['motor', 'belt', 'gearcase'], flows: ['fBelt'], view: 'drive',
      s: 'The basket stays still while the impeller moves the clothes.',
    },
    {
      t: `Time to drain. The ${t('pump', 'drain pump')} pushes the water out through the ${t('hose', 'drain hose')}.`,
      sc: 'A sock in the pump: the water barely moves, F9E1.',
      cool: ['pump', 'hose'], flows: ['fOut'], view: 'drive',
      s: 'There is no filter door on a top-loader.',
    },
    {
      t: `The ${t('actuator', 'shift actuator')} switches the gearcase to spin, locking the ${t('basket', 'basket')} to the ${t('pulley', 'pulley')}.`,
      cool: ['actuator'], flows: ['fShift'], view: 'drive',
      s: 'You can sometimes hear a click as it shifts.',
    },
    {
      t: `The basket spins up and throws the water out through its holes. The ${t('rods', 'suspension rods')} keep the tub steady.`,
      sc: 'Worn rods: the tub swings, the washer bangs and stops with uL.',
      glow: ['basket', 'motor'], cool: ['rods'], flows: ['fBelt'], view: 'washer',
      s: 'The pump keeps running while it spins.',
    },
    {
      t: `The basket slows, the ${t('lidlock', 'lid lock')} releases, and the cycle ends.`,
      cool: ['lidlock'], view: 'washer',
      s: 'A lid that stays locked at the end is F5E3.',
    },
  ],
  steam: [
    {
      t: `Something small, a sock or a coin, slips past the ${t('basket', 'basket')} and reaches the ${t('pump', 'drain pump')}.`,
      cool: ['pump'], view: 'drive',
      s: 'The single most common reason a top-loader stops with water in it.',
    },
    {
      t: `The water drains slowly or not at all. The ${t('board', 'board')} won't spin a full tub.`,
      cool: ['board', 'pump'], flows: ['fOut'], view: 'washer',
      s: 'F9E1 or Ld on the display.',
    },
    {
      t: `If the water does go out, the next suspects are the ${t('lidlock', 'lid lock')} and the ${t('actuator', 'shift actuator')}.`,
      glow: ['lidlock', 'actuator'], view: 'washer',
      s: 'No lock, no spin. No shift, no spin.',
    },
    {
      t: `Then the ${t('belt', 'belt')} and the ${t('motor', 'motor')}: the motor turns, but the basket doesn't follow.`,
      glow: ['belt', 'motor', 'pulley'], flows: ['fBelt'], view: 'drive',
      s: 'F7E1 points here.',
    },
    {
      t: `Our tech drains it, clears or replaces the pump, tests the lock and the actuator, and spins an empty and a full load before leaving.`,
      cool: ['pump', 'lidlock', 'actuator'], view: 'washer',
      s: 'Most no-spin calls end at the pump or the lid lock.',
    },
  ],
  done: {
    brew: 'Cycle done. Tap any part, or see why a washer won\'t spin.',
    brewsc: 'That is a top-loader after ten years of hard use. Turn the mode off to compare.',
    steam: 'A clogged pump, a lid lock and the drive cause most no-spin calls. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your washer is doing. Red is what we check first, blue is next.',
    items: {
      nospin: {
        t: 'Won\'t spin',
        s: ['pump', 'lidlock', 'actuator', 'belt'],
        u: 'Water left in the tub, a lid that won\'t lock, or a drive that won\'t shift.',
        c: 'Check that the water drained. Redistribute the load and try a drain and spin cycle.',
      },
      nodrain: {
        t: 'Water stays in the tub',
        s: ['pump', 'hose'],
        u: 'A jammed or failed drain pump, or a kinked hose.',
        c: 'Look behind the washer for a kinked hose. The pump itself is under the tub.',
      },
      nofill: {
        t: 'Won\'t fill or fills slowly',
        s: ['valve', 'pressure', 'lidlock'],
        u: 'Closed faucets, clogged valve screens, a failed valve, or a lid that won\'t lock.',
        c: 'Open both faucets fully and check the hoses for kinks.',
      },
      bang: {
        t: 'Bangs or walks in spin',
        s: ['rods', 'tub'],
        u: 'An unbalanced load, or worn suspension rods.',
        c: 'Spread the load evenly and level the washer. If it keeps happening, it is the rods.',
      },
      lid: {
        t: 'Lid lock light flashing',
        s: ['lidlock', 'board'],
        u: 'A lock that can\'t confirm, or one stuck locked at the end.',
        c: 'Unplug for a minute, then try again. Don\'t force the lid.',
      },
      hum: {
        t: 'Hums but nothing moves',
        s: ['belt', 'motor', 'actuator', 'gearcase'],
        u: 'A slipping belt, a stuck actuator or a failing motor.',
        c: 'Stop the cycle. Running it longer can burn the belt or the motor.',
      },
      leak: {
        t: 'Water on the floor',
        s: ['hose', 'valve', 'tub'],
        u: 'A loose drain hose, a leaking inlet hose or valve, or the tub.',
        c: 'Turn off the faucets and look at both hoses first.',
      },
    },
  },
};
