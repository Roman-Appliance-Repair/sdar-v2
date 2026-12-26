// Whirlpool 30-inch electric radiant (glass-top) cooktop with knobs. Two generated pictures: the cooktop in the counter
// (1024 grid, served x 0–1024, y 50–950) and the burner box with the glass lifted off (1200 grid, served x 0–1176,
// y 50–880; an extra switch is shown). Prices: the higher of /brands/whirlpool-cooktop-repair/ and
// cooktop-repair/electric-element-failure + surface-cracked (owner rule), brand page raised to match. $89 diagnostic.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const whirlpoolCooktop: CutawayData = {
  slug: 'whirlpool-cooktop',
  scope: 'wpc',
  imgPrefix: 'whirlpool-cooktop',
  figLabel: 'FIG. 01 · Whirlpool electric glass cooktop: in the counter, and with the glass lifted off',
  views: [
    {
      key: 'top', label: 'In the counter',
      alt: 'A black glass electric cooktop with stainless trim in a light granite counter: a dual-ring front zone glowing red, two more marked zones, a steel pot on the rear zone, small red hot-surface lights, and five black knobs along the right side.',
      baseImage: '/images/guides/whirlpool-cooktop/cutaway-top',
      baseSize: [1536, 1350],
      viewBox: [0, 50, 1024, 900],
      hidden: [
        { id: 'pHeat', d: 'M514,640 C514,600 514,560 514,450' },
      ],
      flows: [
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
      ],
      shapes: [
        '<polygon data-part="trim" points="0,335 652,898 1024,600 1024,625 625,935 0,402"/>',
        '<polygon data-part="glass" points="0,300 330,170 560,182 1024,440 1024,596 652,892 0,345"/>',
        '<polygon data-part="zones" points="94,270 336,270 336,414 94,414"/>',
        '<polygon data-part="zones" points="320,186 570,186 570,312 320,312"/>',
        '<polygon data-part="zones" points="650,348 860,348 860,480 650,480"/>',
        '<polygon data-part="hotzone" points="340,424 690,424 690,658 340,658"/>',
        '<polygon data-part="knobs" points="636,700 905,500 990,500 996,574 732,786 636,786"/>',
        '<polygon data-part="lights" points="228,464 284,464 284,504 228,504"/>',
      ].join('\n'),
      anchor: {
        trim: [330, 650], glass: [250, 540], zones: [215, 342], hotzone: [514, 541], knobs: [815, 645], lights: [256, 484],
      },
    },
    {
      key: 'under', label: 'Glass off',
      alt: 'An electric cooktop on a workbench with the black glass laid beside it: four round heating elements in white insulating dishes with a thin limiter rod across each, metal brackets with springs, a row of black switches with shafts on the right, colored wiring, a white terminal block and a metal power conduit.',
      baseImage: '/images/guides/whirlpool-cooktop/cutaway-under',
      baseSize: [1764, 1245],
      viewBox: [0, 50, 1176, 830],
      hidden: [
        { id: 'pPower', d: 'M1060,215 C1050,280 1010,300 990,380 C940,480 900,560 800,600' },
      ],
      flows: [
        { id: 'fPower', cls: 'hot', href: 'pPower' },
      ],
      shapes: [
        '<polygon data-part="glassoff" points="0,205 230,62 525,140 192,452 220,486 205,498 0,388"/>',
        '<polygon data-part="elements" points="498,213 690,213 690,347 498,347"/>',
        '<polygon data-part="elements" points="330,350 556,350 556,533 330,533"/>',
        '<polygon data-part="elements" points="712,278 930,278 930,441 712,441"/>',
        '<polygon data-part="elements" points="560,445 822,445 822,669 560,669"/>',
        '<polygon data-part="wiring" points="690,203 900,238 1003,290 1022,400 960,560 915,622 890,720 855,690 865,520 938,470 978,362 925,265 690,226"/>',
        '<polygon data-part="limiter" points="500,230 691,294 688,306 498,242"/>',
        '<polygon data-part="limiter" points="342,376 549,467 545,480 338,389"/>',
        '<polygon data-part="limiter" points="720,305 985,396 982,409 716,318"/>',
        '<polygon data-part="limiter" points="580,484 866,609 861,622 576,497"/>',
        '<polygon data-part="springs" points="470,590 500,508 600,385 735,235 769,262 640,432 512,600"/>',
        '<polygon data-part="switches" points="1056,338 1168,374 1164,400 1122,402 1146,446 1120,526 1096,600 1066,684 1034,776 900,754 906,690 950,602 975,528 1005,458 1030,395"/>',
        '<polygon data-part="terminal" points="1000,281 1068,281 1068,346 1000,346"/>',
        '<polygon data-part="conduit" points="660,128 860,80 1005,88 1088,180 1086,246 1056,246 1048,182 978,114 860,106 682,142"/>',
      ].join('\n'),
      anchor: {
        glassoff: [240, 240], elements: [440, 470], wiring: [950, 520], limiter: [640, 515], springs: [660, 350], switches: [1010, 560], terminal: [1034, 313], conduit: [870, 93],
      },
    },
  ],
  controls: { start: 'Turn a zone on', steam: 'Zone won\'t heat', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'Power and heat' },
  ],
  idle: 'Tap any part on either picture, or turn a zone on and follow the power from the wall to the pan.',
  lead: 'Two walk-throughs: how a glass electric cooktop heats a pan, and the order our techs check a zone that stays cold.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see worn parts next to good ones.',
  },
  scale: {
    part: 'elements',
    on: 'Years-later mode: tap a heating element or the glass to see good next to years of cooking.',
    off: 'Back to a well-kept cooktop.',
  },
  negParts: ['elements', 'glass'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    elements: 'The heating wire has burned through at the black spot. That zone stays cold.',
    glass: 'Scratches, a pitted sugar spill and a crack. With a crack, stop using it.',
  },
  parts: {
    trim: {
      c: 'Top · you can check',
      n: 'Trim',
      b: 'Stainless edge around the glass.',
      w: 'Lifted trim lets spills run underneath.',
    },
    glass: {
      c: 'Top · you can check',
      n: 'Ceramic glass',
      b: 'Lets the heat through and holds the pans.',
      w: 'Cracked: breaker off, don\'t cook on it. $600 to $1,100.',
    },
    zones: {
      c: 'Top · you can check',
      n: 'Cooking zones',
      b: 'The rings show where each element sits.',
      w: 'Match the pan to the ring.',
    },
    hotzone: {
      c: 'Heat · you can check',
      n: 'Dual-ring zone',
      b: 'Two elements in one: small ring alone, or both.',
      w: 'Only half of it glows: that element or its switch.',
    },
    knobs: {
      c: 'Controls · you can check',
      n: 'Knobs',
      b: 'Each one turns the switch behind it.',
      w: 'Spins freely: cracked knob or worn shaft.',
    },
    lights: {
      c: 'Safety · you can check',
      n: 'Hot-surface lights',
      b: 'Stay on until the glass is cool enough to touch.',
      w: 'On with a cold top: usually a limiter stuck closed.',
    },
    glassoff: {
      c: 'Top · technician',
      n: 'Glass, lifted off',
      b: 'Held to the box by its frame.',
      w: 'Lifted only with the breaker off.',
    },
    elements: {
      c: 'Heat · technician',
      n: 'Radiant elements',
      b: 'A heating wire in an insulating dish.',
      w: 'No glow at all: $300 to $540 per zone.',
    },
    limiter: {
      c: 'Safety · technician',
      n: 'Limiter',
      b: 'A rod that cuts the heat before the glass gets too hot.',
      w: 'Cuts out too early: the zone never gets hot enough.',
    },
    springs: {
      c: 'Support · technician',
      n: 'Brackets and springs',
      b: 'Press each element up against the glass.',
      w: 'A gap under the glass heats slowly.',
    },
    switches: {
      c: 'Controls · technician',
      n: 'Infinite switches',
      b: 'One per zone. Cycle the power on and off to set the heat.',
      w: 'Only works on high, or not at all: $200 to $360.',
    },
    wiring: {
      c: 'Power · technician',
      n: 'Wiring',
      b: 'High-temperature wire from switches to elements.',
      w: 'Burned ends come from a loose connection.',
    },
    terminal: {
      c: 'Power · technician',
      n: 'Terminal block',
      b: 'Where the house wiring joins the cooktop.',
      w: 'Melted or loose: burnt smell, zones cut out. $260 to $420.',
    },
    conduit: {
      c: 'Power · technician',
      n: 'Power cable',
      b: '240 volts from its own breaker.',
      w: 'Half the breaker tripped: lights work, no heat.',
    },
  },
  brew: [
    {
      t: `240 volts come in through the ${t('conduit', 'cable')} to the ${t('terminal', 'terminal block')}.`,
      glow: ['terminal'], cool: ['conduit'], flows: ['fPower'], view: 'under',
      s: 'Lose one half of it and nothing heats properly.',
    },
    {
      t: `A ${t('knobs', 'knob')} turns its ${t('switches', 'infinite switch')}.`,
      glow: ['switches'], view: 'under',
      s: 'The switch sets how long the element stays on.',
    },
    {
      t: `The ${t('elements', 'element')} glows and heats the pan through the ${t('glass', 'glass')}.`,
      sc: 'A burned-through wire: no glow, no heat.',
      glow: ['hotzone'], flows: ['fHeat'], view: 'top',
      s: 'It cycles on and off. That is how it holds medium.',
    },
    {
      t: `The ${t('limiter', 'limiter')} cuts the heat if the glass gets too hot.`,
      cool: ['limiter'], view: 'under',
      s: 'A pan boiled dry sets it off.',
    },
    {
      t: `The ${t('lights', 'hot-surface light')} stays on until the glass is cool.`,
      glow: ['lights'], view: 'top',
      s: 'Trust the light, not the color.',
    },
  ],
  steam: [
    {
      t: `All zones dead: the breaker, then the ${t('terminal', 'terminal block')}.`,
      glow: ['terminal'], view: 'under',
      s: 'A double breaker can trip on one side only.',
    },
    {
      t: `One zone dead: does the ${t('elements', 'element')} glow at all?`,
      glow: ['elements'], view: 'under',
      s: 'We measure it with a meter.',
    },
    {
      t: `Element good: the ${t('switches', 'infinite switch')} behind that knob.`,
      glow: ['switches'], view: 'under',
      s: 'Stuck on high is the switch too.',
    },
    {
      t: `Heats, then quits: the ${t('limiter', 'limiter')} or a pan that isn't flat.`,
      glow: ['limiter'], view: 'under',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Cable, switch, element, limiter. Tap any part, or see how we check a zone that stays cold.',
    brewsc: 'That is a cooktop after years of cooking. Turn the mode off to compare.',
    steam: 'Breaker, element, switch, limiter. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your cooktop is doing. Red is what we check first, blue is next.',
    items: {
      one: {
        t: 'One zone won\'t heat',
        s: ['elements', 'switches'],
        u: 'A burned-out element, or the switch behind its knob.',
        c: 'Watch for a glow in a dark room.',
      },
      high: {
        t: 'Only works on high',
        s: ['switches'],
        u: 'A worn infinite switch.',
        c: 'Turn the zone off; if it stays on, use the breaker.',
      },
      dead: {
        t: 'Nothing heats',
        s: ['terminal', 'conduit'],
        u: 'A half-tripped breaker or a burned terminal block.',
        c: 'Switch the breaker fully off, then on.',
      },
      quit: {
        t: 'Heats, then cuts out',
        s: ['limiter', 'elements'],
        u: 'The limiter, or a warped pan.',
        c: 'Try a flat pan the size of the ring.',
      },
      light: {
        t: 'Hot light stays on',
        s: ['limiter', 'lights'],
        u: 'A limiter contact stuck closed.',
        c: 'Wait an hour, then call if it is still lit.',
      },
      crack: {
        t: 'Glass is cracked',
        s: ['glass'],
        u: 'The glass has to be replaced.',
        c: 'Breaker off. Don\'t cook on it, even on other zones.',
      },
    },
  },
};
