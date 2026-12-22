// LG built-in dishwasher (LDT / LDF families). Stainless tub with a third rack, top and middle spray arms,
// a QuadWash lower arm with two spinning spray heads, a cylinder filter, a dry vent high on the side wall;
// under the tub the Direct Drive (inverter) wash motor, the TrueSteam generator on higher trims, the drain
// pump, the inlet valve and the base-pan float; inside the door the control board, the door latch, the
// Dynamic Heat Dry fan and the auto-open door motor. Codes from services/dishwasher-repair/lg-error-codes
// (OE drain, IE inlet, AE = E1 leak, HE heater, tE sensor, FE overfill, bE suds, CL control lock, nE spray
// motor, F31/F35/F37 heat-dry). Prices from brands/lg-dishwasher-repair. Three generated pictures with no
// brand marks: the tub (1024 grid, served x 150–870, y 60–960), the base from below (served x 110–890,
// y 150–860) and the door opened up (served x 150–870, y 85–615; small chip text blurred).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const lgDishwasher: CutawayData = {
  slug: 'lg-dishwasher',
  scope: 'lgd',
  imgPrefix: 'lg-dishwasher',
  figLabel: 'FIG. 01 · LG built-in dishwasher: the tub, the base from below, and inside the door',
  views: [
    {
      key: 'tub', label: 'Tub · racks out',
      alt: 'Built-in stainless dishwasher between walnut cabinets with the door open and racks out: a third rack rail at the top, a small top spray arm, a middle spray arm on a center tube, a lower spray arm with a round spinning spray head at each end, a cylindrical mesh filter in the tub floor, a round cap in the front left corner, a round vent high on the right wall, and a detergent dispenser and rinse aid cap on the door.',
      baseImage: '/images/guides/lg-dishwasher/cutaway-tub',
      baseSize: [1080, 1350],
      viewBox: [150, 60, 720, 900],
      hidden: [
        { id: 'pQuadL', d: 'M345,612 C340,560 330,500 330,440' },
        { id: 'pQuadR', d: 'M678,615 C690,560 700,500 705,440' },
      ],
      flows: [
        { id: 'fQuadL', cls: 'cold', href: 'pQuadL' },
        { id: 'fQuadR', cls: 'cold', href: 'pQuadR' },
      ],
      shapes: [
        '<polygon data-part="thirdrack" points="232,110 800,110 800,152 232,152"/>',
        '<polygon data-part="upperarm" points="385,154 632,154 632,188 385,188"/>',
        '<polygon data-part="vent" points="646,150 722,150 722,224 646,224"/>',
        '<polygon data-part="midarm" points="358,276 662,276 662,304 358,304"/>',
        '<polygon data-part="quadheads" points="292,585 398,585 398,646 292,646"/>',
        '<polygon data-part="quadheads" points="622,588 734,588 734,648 622,648"/>',
        '<polygon data-part="lowerarm" points="300,646 702,566 708,590 306,668"/>',
        '<polygon data-part="filter" points="380,640 650,640 650,728 380,728"/>',
        '<polygon data-part="float" points="256,674 362,674 362,724 256,724"/>',
        '<polygon data-part="gasket" points="184,100 208,100 208,700 184,700"/>',
        '<polygon data-part="dispenser" points="208,856 362,856 362,932 208,932"/>',
        '<polygon data-part="rinseaid" points="364,860 470,860 470,930 364,930"/>',
      ].join('\n'),
      anchor: {
        thirdrack: [516, 131], upperarm: [508, 171], vent: [684, 187], midarm: [510, 290], quadheads: [345, 615],
        lowerarm: [505, 617], filter: [515, 684], float: [309, 699], gasket: [196, 400], dispenser: [285, 894],
        rinseaid: [417, 895],
      },
    },
    {
      key: 'base', label: 'Under the tub',
      alt: 'Built-in dishwasher lying on its back with its black base pan exposed: a large flat round wash motor on the sump in the middle, a white steam generator box with two clear hoses at the top right, a gray drain hose running down to a small black drain pump at the lower right, an inlet valve with a brass elbow at the lower left corner, and a white float in a pocket of the base pan.',
      baseImage: '/images/guides/lg-dishwasher/cutaway-base',
      baseSize: [1170, 1065],
      viewBox: [110, 150, 780, 710],
      hidden: [
        { id: 'pIn', d: 'M335,760 C380,720 440,660 500,600' },
        { id: 'pDrain', d: 'M700,495 C760,500 810,560 815,640 C815,680 800,700 780,700' },
        { id: 'pSteam', d: 'M720,420 C680,440 640,460 600,480' },
      ],
      flows: [
        { id: 'fIn', cls: 'cold', href: 'pIn' },
        { id: 'fDrain', cls: 'vent', href: 'pDrain' },
        { id: 'fSteam', cls: 'hot', href: 'pSteam' },
      ],
      shapes: [
        '<polygon data-part="motor" points="462,445 690,445 690,662 462,662"/>',
        '<polygon data-part="steam" points="646,328 796,328 796,458 646,458"/>',
        '<polygon data-part="drainpump" points="722,608 826,608 826,738 722,738"/>',
        '<polygon data-part="drainhose" points="698,478 792,505 834,600 832,662 806,662 800,600 768,528 698,506"/>',
        '<polygon data-part="inlet" points="288,718 382,718 382,798 288,798"/>',
        '<polygon data-part="basefloat" points="398,652 478,652 478,752 398,752"/>',
      ].join('\n'),
      anchor: {
        motor: [576, 553], steam: [721, 393], drainpump: [774, 673], drainhose: [810, 580], inlet: [335, 758],
        basefloat: [438, 702],
      },
    },
    {
      key: 'door', label: 'Inside the door',
      alt: 'Inside of a dishwasher door with the panels separated: a long green control board with a row of buttons across the top, a door latch with a microswitch in the middle of the top edge, a black blower fan with a duct at the upper left, a small black door-opener motor with a push rod at the upper right, and the back of the detergent dispenser with its blue solenoid in the middle, on tan insulation.',
      baseImage: '/images/guides/lg-dishwasher/cutaway-door',
      baseSize: [1080, 795],
      viewBox: [150, 85, 720, 530],
      hidden: [
        { id: 'pFan', d: 'M240,440 C240,480 250,520 270,560' },
      ],
      flows: [
        { id: 'fFan', cls: 'hot', href: 'pFan' },
      ],
      shapes: [
        '<polygon data-part="board" points="240,145 458,145 458,198 240,198"/>',
        '<polygon data-part="board" points="592,145 792,145 792,198 592,198"/>',
        '<polygon data-part="latch" points="460,115 590,115 590,268 460,268"/>',
        '<polygon data-part="fan" points="200,215 352,215 352,448 200,448"/>',
        '<polygon data-part="autoopen" points="608,200 772,200 772,328 608,328"/>',
        '<polygon data-part="dispback" points="376,420 646,420 646,578 376,578"/>',
      ].join('\n'),
      anchor: {
        board: [690, 172], latch: [525, 190], fan: [276, 330], autoopen: [690, 264], dispback: [511, 499],
      },
    },
  ],
  controls: { start: 'Run a wash cycle', steam: 'Won\'t drain (OE)', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Clean water' },
    { cls: 'h', text: 'Steam and dry heat' },
    { cls: 'v', text: 'Drain water' },
  ],
  idle: 'Tap any part on any of the three pictures, or run a wash cycle and follow the water in, around, out, and the drying at the end.',
  lead: 'Two walk-throughs: how an LG dishwasher fills, washes, steams, drains and dries, and the chain behind an OE code.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years of hard water and food.',
  },
  scale: {
    part: 'filter',
    on: 'Years-later mode: tap the filter, a QuadWash spray head, the door gasket or the inlet valve to see good next to years of use.',
    off: 'Back to a well-kept dishwasher.',
  },
  negParts: ['filter', 'quadheads', 'gasket', 'inlet'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    filter: 'A filter packed with grease, rice and seeds. The water drains back slowly and OE shows up.',
    quadheads: 'A QuadWash head crusted with scale and a seed in a nozzle. The corners of the lower rack stay dirty.',
    gasket: 'A torn gasket with mildew in the folds. Water reaches the base pan and AE or E1 stops the cycle.',
    inlet: 'An inlet screen plugged with scale and grit. A slow, weak fill, a poor wash, sometimes IE.',
  },
  parts: {
    thirdrack: {
      c: 'Tub · you can check',
      n: 'Third rack',
      b: 'The shallow top rack for cutlery and utensils.',
      w: 'A long utensil hanging through it can stop the top spray arm.',
    },
    upperarm: {
      c: 'Wash · you can check',
      n: 'Top spray arm',
      b: 'Spins under the third rack and sprays down.',
      w: 'Spin it by hand and rinse the holes if it drags.',
    },
    vent: {
      c: 'Dry · you can check',
      n: 'Dry vent',
      b: 'Lets steam out of the tub during drying, working with the fan in the door.',
      w: 'Wet dishes on a model with fan drying: check rinse aid first, then the vent and the fan.',
    },
    midarm: {
      c: 'Wash · you can check',
      n: 'Middle spray arm',
      b: 'Sits under the upper rack on the center tube.',
      w: 'Top rack dirty, bottom clean: this arm is clogged or a tall item is blocking it.',
    },
    quadheads: {
      c: 'Wash · you can check',
      n: 'QuadWash spray heads',
      b: 'The two round heads at the ends of the lower arm spin on their own, so the lower arm sprays from four points instead of two.',
      w: 'More nozzles means more places for scale to build up. Nozzle clean and descale typically $120 to $220; an arm $140 to $260.',
    },
    lowerarm: {
      c: 'Wash · you can check',
      n: 'Lower spray arm',
      b: 'Carries the two QuadWash heads and sprays the lower rack.',
      w: 'It should turn freely by hand. Seeds and scale in the holes are the usual problem.',
    },
    filter: {
      c: 'Wash · you can check',
      n: 'Filter',
      b: 'A cylinder filter in the tub floor with a mesh plate around it. Everything that drains passes through.',
      w: 'The most common cause of OE. Twist it out, rinse it, clear the sump and lock it back. Often cleared at the $89 diagnostic.',
    },
    float: {
      c: 'Fill · you can check',
      n: 'Float cap',
      b: 'A cap in the front corner over the float that tells the dishwasher how much water is in the tub.',
      w: 'A stuck float stops the fill or lets it overfill, which shows as FE.',
    },
    gasket: {
      c: 'Door · technician',
      n: 'Door gasket',
      b: 'The rubber seal around the tub opening.',
      w: 'A torn gasket lets water into the base pan and trips the AE (E1) float.',
    },
    dispenser: {
      c: 'Wash · you can check',
      n: 'Detergent dispenser',
      b: 'Opens mid-cycle to drop the detergent into the wash.',
      w: 'Too much detergent, or dish soap, makes suds and bE. Use dishwasher detergent only.',
    },
    rinseaid: {
      c: 'Dry · you can check',
      n: 'Rinse aid',
      b: 'Doses rinse aid into the final rinse so water sheets off.',
      w: 'Wet dishes: check this first. LG\'s own fix is often this, not a part.',
    },
    motor: {
      c: 'Wash · technician',
      n: 'Direct Drive wash motor',
      b: 'A flat inverter motor on the sump that drives the wash pump. Built for a long life.',
      w: 'CE and LE are wash-motor or motor-harness faults; it occasionally fails at 8 to 10 years. Motor swap typically $420 to $620.',
    },
    steam: {
      c: 'Steam · technician',
      n: 'TrueSteam generator',
      b: 'On higher trims, a small heater box that makes steam for the TrueSteam cycles.',
      w: 'Southern California hard water scales it up. Descaling and check $260 to $380; a generator $360 to $520 when descaling doesn\'t restore it.',
    },
    drainpump: {
      c: 'Drain · technician',
      n: 'Drain pump',
      b: 'Pumps the water out through the drain hose.',
      w: 'Only when the filter and hose are clear and the pump has a fault do we replace it. Typically $220 to $340.',
    },
    drainhose: {
      c: 'Drain · you can check',
      n: 'Drain hose',
      b: 'Carries the water from the pump to the sink drain, the disposer or an air gap.',
      w: 'A kink behind the dishwasher or under the sink, or the knockout plug in a new disposer, is a common OE.',
    },
    inlet: {
      c: 'Fill · technician',
      n: 'Water inlet valve',
      b: 'Opens to let water in from the supply line. Its screen catches sediment.',
      w: 'IE: no water. Check the shutoff first. A scaled valve also weakens the fill and the wash. Typically $240 to $380.',
    },
    basefloat: {
      c: 'Leak · technician',
      n: 'Base-pan float',
      b: 'Water in the base pan lifts it and the dishwasher shuts off: AE or E1.',
      w: 'Find where the water came from before restarting. Leak work is an on-site trace, from $200 to $980 by source.',
    },
    board: {
      c: 'Controls · technician',
      n: 'Control board and buttons',
      b: 'Runs the cycle and the buttons along the top edge of the door.',
      w: 'CL is Control Lock, not a fault: hold the lock button about 3 seconds. The board is the repair we reach last.',
    },
    latch: {
      c: 'Door · technician',
      n: 'Door latch and switch',
      b: 'Holds the door shut and tells the board it is closed.',
      w: 'Won\'t start with the door shut: the latch and its switch. Typically $200 to $320.',
    },
    fan: {
      c: 'Dry · technician',
      n: 'Heat-dry fan',
      b: 'On Dynamic Heat Dry and TrueDry models, blows moist air out during drying.',
      w: 'F31 is this fan; F35 means the dry temperature can\'t be read. A fan motor typically $280 to $440.',
    },
    autoopen: {
      c: 'Door · technician',
      n: 'Auto-open door motor',
      b: 'Pushes the door open a crack at the end of drying so the steam escapes.',
      w: 'F37 is this mechanism. Dishes wetter than they used to be is the first sign.',
    },
    dispback: {
      c: 'Wash · technician',
      n: 'Dispenser solenoid',
      b: 'The small coil behind the dispenser that pops the lid open.',
      w: 'Detergent left in the cup with nothing blocking the lid: this solenoid or its wiring.',
    },
  },
  brew: [
    {
      t: `The ${t('inlet', 'inlet valve')} fills the tub until the ${t('float', 'float')} says it is full.`,
      cool: ['inlet', 'float'], flows: ['fIn'], view: 'base',
      s: 'IE if no water arrives.',
    },
    {
      t: `The ${t('motor', 'Direct Drive motor')} sends it to the ${t('quadheads', 'QuadWash heads')}, the ${t('midarm', 'middle')} and ${t('upperarm', 'top arms')}.`,
      sc: 'Scale in the QuadWash nozzles: the rack corners stay dirty.',
      glow: ['motor'], cool: ['quadheads', 'midarm', 'upperarm'], flows: ['fQuadL', 'fQuadR'], view: 'tub',
      s: 'The detergent cup opens for the main wash.',
    },
    {
      t: `On TrueSteam cycles the ${t('steam', 'steam generator')} adds steam to the tub.`,
      sc: 'Hard water scales the generator first.',
      glow: ['steam'], flows: ['fSteam'], view: 'base',
      s: 'Higher trims only.',
    },
    {
      t: `Water runs back through the ${t('filter', 'filter')} and the ${t('drainpump', 'drain pump')} sends it out the ${t('drainhose', 'drain hose')}.`,
      sc: 'A packed filter: slow drain, then OE.',
      glow: ['drainpump'], cool: ['filter', 'drainhose'], flows: ['fDrain'], view: 'base',
      s: 'OE is out, IE is in.',
    },
    {
      t: `Final rinse with ${t('rinseaid', 'rinse aid')}, then the ${t('fan', 'dry fan')} runs and the ${t('autoopen', 'door opener')} cracks the door.`,
      glow: ['fan'], cool: ['autoopen', 'rinseaid'], flows: ['fFan'], view: 'door',
      s: 'F31, F35 and F37 belong to this drying system.',
    },
  ],
  steam: [
    {
      t: `Water in the bottom and OE on the panel: the drain didn\'t clear.`,
      glow: ['filter'], view: 'tub',
      s: 'It is a drain-side code, not a verdict on the pump.',
    },
    {
      t: `Twist out the ${t('filter', 'filter')}, rinse it and clear the sump.`,
      cool: ['filter'], view: 'tub',
      s: 'This fixes a lot of them, often at the $89 diagnostic.',
    },
    {
      t: `Check the ${t('drainhose', 'drain hose')} for a kink, run the disposer, and check the knockout plug on a new disposer.`,
      cool: ['drainhose'], flows: ['fDrain'], view: 'base',
      s: 'Then switch the breaker off for 30 seconds.',
    },
    {
      t: `Path clear and OE comes back? The ${t('drainpump', 'drain pump')} gets tested.`,
      glow: ['drainpump'], view: 'base',
      s: 'Pump typically $220 to $340.',
    },
  ],
  done: {
    brew: 'Washed, steamed, drained and dried. Tap any part, or see what is behind OE.',
    brewsc: 'That is a dishwasher after years of hard water and food. Turn the mode off to compare.',
    steam: 'Filter, hose, sink, then the pump: in that order, so you don\'t pay for a pump you don\'t need. Tap a code below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your LG is showing. Red is what we check first, blue is next.',
    items: {
      oe: {
        t: 'OE, won\'t drain',
        s: ['filter', 'drainhose', 'drainpump'],
        u: 'A clogged filter, a kinked hose or a sink-side blockage, then the drain pump.',
        c: 'Rinse the filter and check the hose behind the unit.',
      },
      ie: {
        t: 'IE, no water',
        s: ['inlet', 'float'],
        u: 'Shutoff closed or low pressure, then a scaled or failed inlet valve.',
        c: 'Make sure the shutoff under the sink is fully open.',
      },
      ae: {
        t: 'AE or E1, leak',
        s: ['basefloat', 'gasket', 'inlet'],
        u: 'Water in the base pan: door gasket, a hose, the valve, the sump or a pump.',
        c: 'Use dishwasher detergent only; suds push water out the door.',
      },
      he: {
        t: 'HE or tE, heat',
        s: ['motor'],
        u: 'The heater in the sump under the tub can\'t heat the water, or the temperature sensor reads wrong. Element or thermistor work typically $200 to $460.',
        c: 'Run the kitchen tap hot before starting.',
      },
      cl: {
        t: 'CL on the panel',
        s: ['board'],
        u: 'Control Lock is on. Not a fault.',
        c: 'Hold the lock button about 3 seconds.',
      },
      be: {
        t: 'bE, too many suds',
        s: ['dispenser'],
        u: 'Too much detergent, or dish soap instead of dishwasher detergent.',
        c: 'Cut the detergent and check the dishwasher sits level.',
      },
      wet: {
        t: 'Dishes wet, F31, F35, F37',
        s: ['rinseaid', 'fan', 'autoopen', 'vent'],
        u: 'Rinse aid, then the heat-dry fan, its sensor or the auto-open door.',
        c: 'Fill the rinse aid first.',
      },
      dirty: {
        t: 'Dishes come out dirty',
        s: ['quadheads', 'filter', 'inlet'],
        u: 'Scaled QuadWash nozzles, a clogged filter, or a weak fill from a scaled inlet valve.',
        c: 'Rinse the arms and the filter.',
      },
    },
  },
};
