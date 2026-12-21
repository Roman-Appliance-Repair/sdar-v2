// Bosch built-in dishwasher (100 / 300 / 500 / 800 / Benchmark family, the US 24-inch tub).
// Sources for the facts below: our own Bosch pages (bosch-not-draining, bosch-e15-error,
// bosch-error-codes, not-drying), Bosch US self-help for E15 / E22 / E24 / E25 and the
// filter-cleaning steps. Code meanings are the owner-facing ones Bosch documents (E14–E25);
// E01–E09 are service codes and are named only where Bosch's own owner page does.
// The base picture is a generated studio cutaway with no brand marks; coordinates below are
// in the 848 × 1264 grid of the generated original (the served file is cropped to x 80–800, y 190–1110, hence the viewBox offset).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const boschDishwasher: CutawayData = {
  slug: 'bosch-dishwasher',
  alt: 'Cutaway of a built-in Bosch-style dishwasher: racks, spray arms, filter in the sump, circulation pump with heater, drain pump, inlet valve and the base pan with its float',
  scope: 'dw',
  imgPrefix: 'bosch-dishwasher',
  baseImage: '/images/guides/bosch-dishwasher/cutaway',
  baseSize: [1080, 1380],
  figLabel: 'FIG. 01 · Bosch dishwasher cutaway',
  viewBox: [80, 190, 720, 920],
  svgDefs: '<filter id="blur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3"/></filter>',
  hoses: [],
  hidden: [
    { id: 'pFill', d: 'M268,1000 C268,960 238,930 238,880 C238,840 300,826 380,818' },
    { id: 'pCirc', d: 'M432,828 C432,850 440,868 470,880 C500,892 520,905 520,930' },
    { id: 'pLow', d: 'M470,880 C455,850 430,800 420,762' },
    { id: 'pUp', d: 'M525,905 C580,880 640,850 683,830 L683,520 C640,505 520,500 430,503' },
    { id: 'pDrain', d: 'M470,828 C520,860 590,880 622,915 C630,880 600,850 640,845 C690,850 702,900 700,965' },
  ],
  flows: [
    { id: 'fFill', cls: 'cold hidden', href: 'pFill' },
    { id: 'fCirc', cls: 'hot hidden', href: 'pCirc' },
    { id: 'fLow', cls: 'hot hidden', href: 'pLow' },
    { id: 'fUp', cls: 'hot hidden', href: 'pUp' },
    { id: 'fDrain', cls: 'vent', href: 'pDrain' },
  ],
  svgExtras: '',
  shapes: [
    '<polygon data-part="basepan" points="215,1000 235,985 470,980 560,985 720,980 722,1040 690,1062 262,1092 215,1062"/>',
    '<polygon data-part="tray" points="250,262 695,262 695,296 552,296 552,322 410,322 410,300 255,300"/>',
    '<polygon data-part="rack" points="228,350 300,335 700,335 705,400 700,470 560,478 420,490 300,495 232,470"/>',
    '<polygon data-part="upperarm" points="266,512 566,481 574,494 272,528"/>',
    '<polygon data-part="riser" points="672,480 694,480 694,832 672,832"/>',
    '<polygon data-part="lowerarm" points="234,770 574,736 580,750 238,784"/>',
    '<polygon data-part="filter" points="374,732 492,732 486,828 382,828"/>',
    '<polygon data-part="heatpump" points="352,885 420,872 470,870 520,888 533,930 520,975 480,992 440,986 410,962 352,958"/>',
    '<polygon data-part="drainhose" points="530,834 600,829 642,846 690,876 706,930 700,976 682,976 684,930 668,896 628,870 600,860 530,850"/>',
    '<polygon data-part="drainpump" points="582,900 600,884 652,884 670,910 671,1002 584,1002"/>',
    '<polygon data-part="inlet" points="220,930 266,930 266,968 312,974 312,1000 266,1005 263,1042 244,1042 240,1005 200,1000 200,974 220,968"/>',
    '<polygon data-part="float" points="366,1002 412,1002 412,1047 366,1047"/>',
  ].join('\n'),
  controls: { start: 'Run a wash cycle', steam: 'Drain & leak codes', scale: '6 months without cleaning', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Fresh water in' },
    { cls: 'h', text: 'Heated wash water' },
    { cls: 'v', text: 'Drain water out' },
  ],
  idle: 'Tap any part on the picture, or run a cycle and watch where the water goes.',
  lead: 'Two walk-throughs: a normal wash, and what the machine is doing when it throws E24, E25 or E15.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, what wears out, and whether it is a homeowner check or a technician job. Turn on the 6-month mode to see the same parts after half a year without cleaning.',
  },
  scale: {
    part: 'filter',
    on: '6-month mode: tap the filter, a spray arm, the drain pump or the base pan to see clean next to neglected.',
    off: 'Back to a clean machine.',
  },
  negParts: ['filter', 'lowerarm', 'drainpump', 'basepan'],
  negLbl: { a: 'Clean', b: 'After 6 months' },
  negCap: {
    filter: 'Grease film, seeds, a fruit sticker and a glass chip. This is what most E22 and E24 calls look like when we pull the filter.',
    lowerarm: 'Hard-water scale and food plugging the jets. On Southern California water this builds faster than people expect.',
    drainpump: 'A glass shard and a bone chip under the pump cover. The impeller cannot turn, the machine shows E25.',
    basepan: 'Water in the base pan lifts the float. The machine stops filling and shows E15 until the pan is dry.',
  },
  parts: {
    tray: {
      c: 'Rack',
      n: 'Third rack (cutlery tray)',
      b: 'A shallow tray for flatware and utensils on most 500, 800 and Benchmark models. It sits right under the ceiling of the tub, so it gets the top spray.',
      w: 'Wears: the rails and end stops. A broken stop lets the tray roll out and drop. Homeowner part, clips in.',
    },
    rack: {
      c: 'Rack',
      n: 'Upper rack',
      b: 'Height-adjustable on most Bosch models (RackMatic on the upper trims). Anything tall here can block the upper spray arm under it.',
      w: 'Wears: rack wheels, the adjuster clips, and the coating on the tines. Rust spots on the tines are a coating issue, not a leak.',
    },
    upperarm: {
      c: 'Wash',
      n: 'Upper spray arm',
      b: 'Fed from the back of the tub through the supply tube. It spins from its own water pressure, so a jammed or blocked arm means the top rack comes out dirty while the bottom looks fine.',
      w: 'Check: spin it by hand, and clear any plugged jet with a toothpick. Homeowner job.',
    },
    riser: {
      c: 'Wash',
      n: 'Supply tube to the upper arm',
      b: 'Carries wash water from the circulation pump up to the upper spray arm. A cracked tube or a missing seal at the arm lets the pressure leak off.',
      w: 'Rarely fails on its own. A worn seal here can show up as a poor top-rack wash. Technician check.',
    },
    lowerarm: {
      c: 'Wash',
      n: 'Lower spray arm',
      b: 'The main wash arm, directly over the sump. It does most of the cleaning and is the one that clogs first, because it sits right above the food that settles at the bottom.',
      w: 'Check: pull it off (it unclips), rinse it, and poke out scale with a toothpick. Homeowner job.',
    },
    filter: {
      c: 'Filter · owner check',
      n: 'Filter assembly',
      b: 'A cylindrical fine filter that twists out of the sump, with a flat coarse screen around it. Bosch has no grinder, so everything that comes off the dishes ends up here. Bosch asks owners to check and clean it regularly. Our techs tell people once a month, more if you skip pre-rinsing.',
      w: 'Clogged filter: dishes come out gritty, water stays in the bottom, E22 or E24. Twist it a quarter turn, lift out, rinse under the tap. Watch for broken glass.',
    },
    heatpump: {
      c: 'Wash · technician',
      n: 'Circulation pump with heater',
      b: 'On Bosch the heater is built into the circulation pump housing, not a coil on the tub floor. The same part pushes water up to both spray arms and heats it on the way. That is why there is no element to see inside the tub.',
      w: 'Fails as: no heat (dishes cold and wet, an E09-type heater fault on the service side), a humming pump that does not circulate, or a leak at its seal into the base pan. Replacing it is a technician job.',
    },
    drainhose: {
      c: 'Drain · owner check',
      n: 'Drain hose',
      b: 'Runs from the drain pump out the back to the sink drain or garbage disposal. It needs a high loop under the counter, and in California most installs go through an air gap on the sink.',
      w: 'Kinked behind the machine after a remodel, or blocked at the disposal or air gap: E24. A new disposal with the knockout plug still in is a classic.',
    },
    drainpump: {
      c: 'Drain',
      n: 'Drain pump',
      b: 'A small separate pump that empties the tub. Its impeller sits right under a white clip-on cover at the bottom of the sump. Bosch walks owners through opening that cover for E25.',
      w: 'E25: something jammed the impeller, usually glass, a bone chip or a fruit sticker. If it turns freely after clearing and E25 comes back, the pump has failed. Replacing it is our job.',
    },
    inlet: {
      c: 'Fill',
      n: 'Water inlet valve',
      b: 'An electric valve that opens to let water in for each fill. Most Bosch models also have AquaStop on the supply hose, a safety valve that closes if the base pan fills.',
      w: 'Fails as: no fill or a low fill (E18), or water coming in when it should not (E16 / E17). A weeping valve body can also drip into the base pan and cause E15.',
    },
    float: {
      c: 'Leak',
      n: 'Float switch (AquaStop)',
      b: 'A foam float in the base pan. Any water in the pan lifts it, the switch trips, the machine stops filling and runs the drain pump. That is E15.',
      w: 'The float itself rarely fails. When E15 keeps coming back, the problem is the leak that keeps lifting it: a door seal, the inlet valve, a hose clamp or the pump seal.',
    },
    basepan: {
      c: 'Leak',
      n: 'Base pan',
      b: 'A plastic tray under everything. It catches leaks so they do not reach your floor, and it holds the AquaStop float.',
      w: 'Once water is in the pan the machine shows E15 until it dries. Draining the pan (tilting the machine back carefully) clears the code. Finding the leak is the real repair.',
    },
  },
  anchor: {
    tray: [470, 280], rack: [470, 420], upperarm: [420, 505], riser: [683, 650], lowerarm: [300, 765],
    filter: [432, 780], heatpump: [460, 930], drainhose: [690, 920], drainpump: [626, 945],
    inlet: [255, 985], float: [389, 1025], basepan: [560, 1040],
  },
  brew: [
    {
      t: `The ${t('inlet', 'inlet valve')} opens and fresh water runs in. A flow meter counts it, so the machine knows exactly how much it took.`,
      sc: 'Same in 6 months. The fill does not care how dirty the filter is.',
      cool: ['inlet'], flows: ['fFill'],
      s: 'Fill. Cold water comes in through the inlet valve and drops into the sump.',
    },
    {
      t: `Water collects in the sump under the ${t('filter', 'filter')}. Only a few liters for the whole cycle.`,
      sc: 'The filter is half blocked with grease and seeds. Water still gets through, but slower.',
      cool: ['filter'],
      s: 'The sump fills. Bosch uses very little water, which is why the filter matters so much.',
      ssc: 'With a clogged filter the pump starts pulling against a restriction from the first minute.',
    },
    {
      t: `The ${t('heatpump', 'circulation pump')} starts. Its built-in heater warms the water as it passes through.`,
      sc: 'The pump runs the same, but it is now pulling through a dirty filter.',
      glow: ['heatpump'], flows: ['fCirc'],
      s: 'Heating and circulating. One part does both jobs on a Bosch.',
    },
    {
      t: `Hot water is pushed to the ${t('lowerarm', 'lower spray arm')} and up the ${t('riser', 'supply tube')} to the ${t('upperarm', 'upper spray arm')}. Both arms spin from the water pressure.`,
      sc: 'Scale is plugging jets on the lower arm. It spins slower and misses parts of the bottom rack.',
      glow: ['heatpump', 'lowerarm', 'riser', 'upperarm'], flows: ['fCirc', 'fLow', 'fUp'],
      s: 'Washing. The water goes round and round: arms, dishes, sump, pump, arms.',
      ssc: 'This is where a neglected machine shows it: gritty glasses, film on the top rack.',
    },
    {
      t: `Every pass goes back down through the ${t('filter', 'filter')}. Food stays behind, clean water goes round again.`,
      sc: 'The filter is full. Fine grit now gets back onto the dishes.',
      cool: ['filter'], flows: ['fCirc'],
      s: 'Filtering. Bosch has no grinder, so the filter is the only thing between food and your glasses.',
    },
    {
      t: `The ${t('drainpump', 'drain pump')} empties the tub through the ${t('drainhose', 'drain hose')}. Then it refills and rinses.`,
      sc: 'Slow drain. If the filter or hose is bad enough, this step fails and you get E22 or E24.',
      cool: ['drainpump', 'drainhose'], flows: ['fDrain'],
      s: 'Drain, then rinse. The same fill and wash steps repeat with clean water.',
      ssc: 'Drain is the first step to fail on a neglected machine.',
    },
    {
      t: `The final rinse is heated hot by the ${t('heatpump', 'pump heater')}. Then the machine sits quietly: the hot dishes dry by condensation on the cooler steel walls.`,
      sc: 'Rinse aid empty plus a cool final rinse: dishes come out wet, plastics worst.',
      glow: ['heatpump'], flows: ['fCirc'],
      s: 'Final rinse and dry. No heating element in the tub. The dishes dry from their own heat.',
    },
  ],
  steam: [
    {
      t: `The ${t('drainpump', 'drain pump')} starts and pulls water through the ${t('filter', 'filter')}.`,
      cool: ['drainpump', 'filter'], flows: ['fDrain'],
      s: 'A normal drain. If water is still sitting in the bottom afterwards, the machine logs a drain code.',
    },
    {
      t: `E22: water stays in the sump, usually because the ${t('filter', 'filter')} is clogged. Clean the filter first.`,
      cool: ['filter'],
      s: 'E22 is the filter and sump. The fix is almost always a rinse under the tap.',
    },
    {
      t: `E25: the ${t('drainpump', 'drain pump')} impeller is blocked or its cover is loose. Bosch lets owners unclip the white cover and clear it.`,
      cool: ['drainpump'],
      s: 'E25 is the pump itself. Glass, bone chips and fruit stickers are what we pull out.',
    },
    {
      t: `E24: the pump runs but the water cannot get out. Look at the ${t('drainhose', 'drain hose')}, the air gap and the disposal.`,
      cool: ['drainhose'], flows: ['fDrain'],
      s: 'E24 is the drain path past the pump: hose, high loop, air gap, disposal.',
    },
    {
      t: `E15: water has reached the ${t('basepan', 'base pan')} and lifted the ${t('float', 'float')}. The machine stops filling and runs the drain pump.`,
      cool: ['basepan', 'float'],
      s: 'E15 is a leak code, not a drain code. The water is under the tub, not in it.',
    },
    {
      t: `The leak usually comes from the ${t('inlet', 'inlet valve')}, a hose clamp, the ${t('heatpump', 'pump seal')} or the door seal. The pan has to dry before the code clears.`,
      cool: ['inlet', 'heatpump', 'basepan'],
      s: 'Clearing E15 without finding the leak just buys you a few cycles.',
    },
  ],
  done: {
    brew: 'Cycle done. Tap any part, or try the drain and leak codes.',
    brewsc: 'That is what six months without a filter clean does. Turn the mode off to compare.',
    steam: 'E22 filter, E25 pump, E24 drain path, E15 leak. Tap a symptom below to see which parts we check first.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your Bosch is doing. Red is what we check first, blue is next.',
    items: {
      standing: {
        t: 'Water left in the bottom',
        s: ['filter', 'drainpump', 'drainhose'],
        u: 'Start with the filter: twist it out and rinse it. Then the pump cover and the drain hose.',
        c: 'Usually E22 or E24. Filter, pump cover, hose and air gap are owner checks. A pump that will not turn after clearing is our job.',
      },
      e25: {
        t: 'E25 on the display',
        s: ['drainpump', 'filter'],
        u: 'The drain pump impeller is blocked or the cover is not seated.',
        c: 'Unclip the white cover under the filter and clear it. If the impeller still will not turn, the pump has failed.',
      },
      e15: {
        t: 'E15, or water on the floor',
        s: ['float', 'basepan', 'inlet', 'heatpump'],
        u: 'Water is in the base pan. The float has tripped AquaStop.',
        c: 'Drain the pan to clear the code, then find the leak: inlet valve, a hose clamp, the pump seal, the door seal. Hand dish soap in the dispenser can foam over and do the same.',
      },
      gritty: {
        t: 'Gritty film on glasses',
        s: ['filter', 'lowerarm', 'upperarm'],
        u: 'Food is getting back onto the dishes. The filter is full or the arms are plugged.',
        c: 'Clean the filter, then pull both spray arms and clear the jets. Hard-water scale is common across Southern California.',
      },
      toprack: {
        t: 'Top rack not getting clean',
        s: ['upperarm', 'riser', 'rack'],
        u: 'The upper spray arm is blocked, jammed or not getting pressure.',
        c: 'Spin the upper arm by hand and check nothing tall is in its way. If it is clear and still weak, the supply tube or its seal is next.',
      },
      wet: {
        t: 'Dishes wet and cold at the end',
        s: ['heatpump'],
        u: 'The final rinse is not getting hot, or the rinse aid is empty.',
        c: 'Top up rinse aid first. Bosch dries by condensation, so a cool final rinse means wet dishes. If the water never gets hot, the pump heater is the part.',
      },
      nofill: {
        t: 'Hums, does not fill',
        s: ['inlet', 'float'],
        u: 'No water is coming in. The inlet valve is not opening, or AquaStop has shut it.',
        c: 'Check the supply valve under the sink is fully open. If the base pan has water, that is E15 holding the fill off. Otherwise it is the inlet valve, E18 territory.',
      },
    },
  },
};
