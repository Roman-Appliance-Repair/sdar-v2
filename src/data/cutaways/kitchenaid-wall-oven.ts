// KitchenAid built-in electric wall oven (30-inch, Even-Heat True Convection, self-clean). Three generated
// pictures with no brand marks: the front with the door open (1024 grid, served x 110–930, y 40–980), the
// back on a dolly with the rear panel off (served x 40–970, y 50–970) and the door taken apart on a padded
// bench (served x 20–1010, y 140–940). Facts from brands/kitchenaid-oven-repair and oven-repair/error-codes;
// prices at the higher of our KitchenAid and Whirlpool wall oven pages (owner ruling 2026-12-23).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const kitchenaidWallOven: CutawayData = {
  slug: 'kitchenaid-wall-oven',
  scope: 'kwo',
  imgPrefix: 'kitchenaid-wall-oven',
  figLabel: 'FIG. 01 · KitchenAid built-in wall oven: the front with the door open, the back panel off, and the door taken apart',
  views: [
    {
      key: 'front', label: 'Front · door open',
      alt: 'A black stainless 30-inch built-in wall oven in light gray cabinets with the door folded down: the glass touch panel on top, a broil element across the top of the charcoal cavity, a thin sensor rod at the upper left, a large round convection fan cover on the back wall, two chrome racks, a smooth floor, a black woven gasket around the opening, the lock latch slot above it and hinge arms at the lower corners.',
      baseImage: '/images/guides/kitchenaid-wall-oven/cutaway-front',
      baseSize: [1230, 1410],
      viewBox: [110, 40, 820, 940],
      hidden: [
        { id: 'pConv', d: 'M512,485 C420,500 320,540 300,620 C420,690 610,690 730,620 C700,540 600,500 512,485' },
      ],
      flows: [
        { id: 'fConv', cls: 'hot', href: 'pConv' },
      ],
      shapes: [
        '<polygon data-part="console" points="200,72 822,72 822,188 200,188"/>',
        '<polygon data-part="latch" points="492,226 532,226 532,248 492,248"/>',
        '<polygon data-part="broil" points="325,280 700,280 700,330 325,330"/>',
        '<polygon data-part="sensor" points="296,288 324,288 324,452 296,452"/>',
        '<polygon data-part="ring" points="385,355 640,355 640,612 385,612"/>',
        '<polygon data-part="rack" points="215,568 805,568 805,626 215,626"/>',
        '<polygon data-part="bake" points="225,690 795,690 795,760 225,760"/>',
        '<polygon data-part="gasket" points="184,260 211,260 211,776 184,776"/>',
        '<polygon data-part="gasket" points="814,260 842,260 842,776 814,776"/>',
        '<polygon data-part="hinge" points="162,722 188,722 188,796 162,796"/>',
        '<polygon data-part="hinge" points="838,722 862,722 862,796 838,796"/>',
        '<polygon data-part="door" points="30,800 995,800 995,940 30,940"/>',
      ].join('\n'),
      anchor: {
        console: [511, 130], latch: [512, 237], broil: [600, 305], sensor: [310, 370], ring: [512, 483],
        rack: [700, 597], bake: [510, 725], gasket: [197, 518], hinge: [175, 759], door: [512, 870],
      },
    },
    {
      key: 'back', label: 'Back · panel off',
      alt: 'The back of a black stainless wall oven on a dolly with the rear panel off, seen from the rear corner: a long cylindrical cooling fan blower across the top, a gray insulation blanket over the cavity, the convection fan motor in the center, two pairs of element terminals with braided high-temperature wires, wire harnesses along the frame, and a black terminal block with a flexible metal conduit at the bottom.',
      baseImage: '/images/guides/kitchenaid-wall-oven/cutaway-back',
      baseSize: [1395, 1380],
      viewBox: [40, 50, 930, 920],
      hidden: [
        { id: 'pPower', d: 'M640,700 C600,620 520,500 460,390' },
        { id: 'pCool', d: 'M880,170 C700,170 520,170 360,170' },
      ],
      flows: [
        { id: 'fPower', cls: 'hot', href: 'pPower' },
        { id: 'fCool', cls: 'vent', href: 'pCool' },
      ],
      shapes: [
        '<polygon data-part="coolfan" points="320,105 900,105 900,240 320,240"/>',
        '<polygon data-part="harness" points="284,245 308,245 308,700 284,700"/>',
        '<polygon data-part="elemterm" points="418,352 502,352 502,418 418,418"/>',
        '<polygon data-part="elemterm" points="746,322 816,322 816,382 746,382"/>',
        '<polygon data-part="insulation" points="310,430 520,430 520,640 310,640"/>',
        '<polygon data-part="fanmotor" points="534,422 716,422 716,602 534,602"/>',
        '<polygon data-part="terminal" points="584,666 696,666 696,752 584,752"/>',
        '<polygon data-part="conduit" points="360,758 560,736 642,752 632,792 520,842 400,880 358,856"/>',
      ].join('\n'),
      anchor: {
        coolfan: [610, 172], harness: [296, 470], elemterm: [460, 385], insulation: [415, 535], fanmotor: [625, 512],
        terminal: [640, 709], conduit: [480, 820],
      },
    },
    {
      key: 'door', label: 'Door · taken apart',
      alt: 'An oven door taken apart on a padded bench: the black stainless outer panel with its handle, the dark tinted inner glass, a clear middle glass pane, two spring door hinges, a coiled black woven gasket and a scatter of metal glass clips.',
      baseImage: '/images/guides/kitchenaid-wall-oven/cutaway-door',
      baseSize: [1455, 1200],
      viewBox: [20, 140, 970, 800],
      shapes: [
        '<polygon data-part="outer" points="35,190 232,190 232,800 35,800"/>',
        '<polygon data-part="innerglass" points="210,250 426,250 426,786 210,786"/>',
        '<polygon data-part="midglass" points="430,250 630,250 630,776 430,776"/>',
        '<polygon data-part="hinges" points="638,274 722,274 722,456 638,456"/>',
        '<polygon data-part="hinges" points="638,504 738,504 738,716 638,716"/>',
        '<polygon data-part="newgasket" points="718,330 995,330 995,622 718,622"/>',
        '<polygon data-part="clips" points="732,266 862,266 862,334 732,334"/>',
        '<polygon data-part="clips" points="772,628 978,628 978,722 772,722"/>',
      ].join('\n'),
      anchor: {
        outer: [133, 495], innerglass: [318, 518], midglass: [530, 513], hinges: [680, 365], newgasket: [856, 476],
        clips: [797, 300],
      },
    },
  ],
  controls: { start: 'Bake', steam: 'Won\'t heat', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'Heat and power' },
    { cls: 'v', text: 'Cooling air' },
  ],
  idle: 'Tap any part on any of the three pictures, or press Bake and follow the power from the terminal block to the elements and the convection fan.',
  lead: 'Two walk-throughs: how a KitchenAid wall oven bakes with Even-Heat convection, and the order our techs check one that won\'t heat.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see four parts after years of baking and self-clean cycles.',
  },
  scale: {
    part: 'gasket',
    on: 'Years-later mode: tap the door gasket, the convection fan, a door hinge or the bake element to see good next to years of use.',
    off: 'Back to a well-kept oven.',
  },
  negParts: ['gasket', 'ring', 'hinge', 'bake'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    gasket: 'Frayed and pulled off its clip. Heat pours out the top of the door.',
    ring: 'The bow-tie element burned through. Convection goes cold.',
    hinge: 'Spring snapped. The door drops and won\'t seal.',
    bake: 'Burned through under the floor. No bake.',
  },
  parts: {
    console: {
      c: 'Controls · technician',
      n: 'Touch control panel',
      b: 'Glass touch keys and display, wired to the board behind it.',
      w: 'F2-E0 is a stuck key: wipe the glass dry and cut power a minute.',
    },
    latch: {
      c: 'Door · technician',
      n: 'Lock latch',
      b: 'Where the lock hook catches the door for self-clean.',
      w: 'F5 or a door stuck locked: lock motor $440 to $640.',
    },
    broil: {
      c: 'Heat · technician',
      n: 'Broil element',
      b: 'The top element; it also helps preheat.',
      w: 'Burned open: $265 to $385.',
    },
    sensor: {
      c: 'Heat · technician',
      n: 'Temperature sensor',
      b: 'Tells the board how hot the cavity is.',
      w: 'F3-E0 or a temperature that drifts: $200 to $340.',
    },
    ring: {
      c: 'Heat · technician',
      n: 'Even-Heat convection fan and element',
      b: 'A bow-tie element around the fan heats the air it moves.',
      w: 'Element $285 to $440; it can fail while Bake still works.',
    },
    rack: {
      c: 'Cavity · you can check',
      n: 'Racks',
      b: 'Chrome racks on side ladders.',
      w: 'Out before self-clean unless your manual says otherwise.',
    },
    bake: {
      c: 'Heat · technician',
      n: 'Hidden bake element',
      b: 'Under the floor, out of sight.',
      w: 'The usual no-heat part: $245 to $380. Never foil the floor.',
    },
    gasket: {
      c: 'Door · you can check',
      n: 'Door gasket',
      b: 'Seals the door so the heat stays in.',
      w: 'Torn, flat or off its clips: $195 to $340.',
    },
    hinge: {
      c: 'Door · technician',
      n: 'Door hinges',
      b: 'Spring hinges hold the heavy door level.',
      w: 'Door drops or won\'t close: a pair $295 to $435.',
    },
    door: {
      c: 'Door',
      n: 'Oven door',
      b: 'Three panes of glass with air between them.',
      w: 'Hot outside or fogged between the panes: see the door picture.',
    },
    coolfan: {
      c: 'Cooling · technician',
      n: 'Cooling fan',
      b: 'Blows air over the controls and out the front.',
      w: 'Runs after the oven is off: normal. Loud or dead: $225 to $325.',
    },
    harness: {
      c: 'Power · technician',
      n: 'Wire harness',
      b: 'High-temperature wiring from the board to each part.',
      w: 'Heat-cracked insulation we check on every call.',
    },
    elemterm: {
      c: 'Heat · technician',
      n: 'Element terminals',
      b: 'Where the element wires come through the back wall.',
      w: 'A burned terminal looks exactly like a dead element.',
    },
    insulation: {
      c: 'Cavity',
      n: 'Insulation blanket',
      b: 'Keeps the cavity heat off the cabinet.',
      w: 'We put it back where it was.',
    },
    fanmotor: {
      c: 'Heat · technician',
      n: 'Convection fan motor',
      b: 'Spins the fan from behind the cavity.',
      w: 'Grinds or stops: $285 to $480.',
    },
    terminal: {
      c: 'Power · technician only',
      n: 'Terminal block',
      b: 'Where the house wiring meets the oven.',
      w: 'A burned screw: no heat or a dead oven.',
    },
    conduit: {
      c: 'Power · technician only',
      n: 'Power conduit',
      b: 'A wall oven is hard-wired to its own 240-volt circuit.',
      w: 'Never pull the oven out yourself.',
    },
    outer: {
      c: 'Door · technician',
      n: 'Outer door and handle',
      b: 'The black stainless face of the door.',
      w: 'Outer glass $385 to $580.',
    },
    innerglass: {
      c: 'Door · technician',
      n: 'Inner door glass',
      b: 'Takes the cavity heat; tinted so you can see in.',
      w: 'Cracked or shattered: $320 to $560.',
    },
    midglass: {
      c: 'Door · technician',
      n: 'Middle glass',
      b: 'The pane that keeps the outside cool.',
      w: 'Grease between the panes: we take the door apart and clean it.',
    },
    hinges: {
      c: 'Door · technician',
      n: 'Hinges, out of the oven',
      b: 'A spring in each one carries the door.',
      w: 'We replace them as a pair, $295 to $435.',
    },
    newgasket: {
      c: 'Door · technician',
      n: 'Replacement gasket',
      b: 'A woven fiberglass gasket that clips in around the opening.',
      w: '$195 to $340 installed.',
    },
    clips: {
      c: 'Door',
      n: 'Glass clips',
      b: 'Hold the panes in place inside the door.',
      w: 'A lost clip lets the glass rattle or slip.',
    },
  },
  brew: [
    {
      t: `Power comes in at the ${t('terminal', 'terminal block')}; you press Bake on the ${t('console', 'panel')}.`,
      cool: ['terminal', 'conduit', 'harness'], view: 'back',
      s: 'The display shows preheat.',
    },
    {
      t: `A relay sends current through the ${t('elemterm', 'terminals')} to the ${t('bake', 'bake')} and ${t('broil', 'broil')} elements.`,
      sc: 'A burned terminal or split element stays cold.',
      glow: ['elemterm', 'bake', 'broil'], flows: ['fPower'], view: 'back',
      s: 'The display shows when preheat is done.',
    },
    {
      t: `On convection, the ${t('fanmotor', 'fan motor')} spins and the ${t('ring', 'bow-tie element')} heats the moving air.`,
      sc: 'A burned bow-tie: convection bakes cold.',
      glow: ['ring', 'fanmotor'], flows: ['fConv'], view: 'front',
      s: 'Even heat across both racks.',
    },
    {
      t: `The ${t('sensor', 'sensor')} reports back; the ${t('gasket', 'gasket')} and ${t('hinge', 'hinges')} keep the door sealed.`,
      sc: 'A dropped door lets the heat out.',
      cool: ['sensor', 'gasket', 'hinge'], view: 'front',
      s: 'It holds the set temperature.',
    },
    {
      t: `The ${t('coolfan', 'cooling fan')} keeps the controls cool.`,
      cool: ['coolfan'], flows: ['fCool'], view: 'back',
      s: 'It may run after the oven is off.',
    },
  ],
  steam: [
    {
      t: `First the ${t('bake', 'bake element')}.`,
      glow: ['bake'], view: 'front',
      s: '$245 to $380.',
    },
    {
      t: `Then its ${t('elemterm', 'terminals')} at the back.`,
      glow: ['elemterm'], view: 'back',
      s: 'A burned terminal fakes a dead element.',
    },
    {
      t: `Then the ${t('sensor', 'sensor')}.`,
      glow: ['sensor'], view: 'front',
      s: '$200 to $340.',
    },
    {
      t: `Last the control board, behind the ${t('console', 'panel')}.`,
      glow: ['console'], view: 'front',
      s: '$440 to $720.',
    },
  ],
  done: {
    brew: 'Power, elements, convection, sensor, cooling air. Tap any part, or see the order we check a KitchenAid wall oven that won\'t heat.',
    brewsc: 'That is a KitchenAid wall oven after years of baking and self-clean. Turn the mode off to compare.',
    steam: 'Element and terminals first, then the sensor, then the board. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your KitchenAid wall oven is doing. Red is what we check first, blue is next.',
    items: {
      noheat: {
        t: 'Won\'t heat',
        s: ['bake', 'elemterm'],
        u: 'The bake element or its terminals.',
        c: 'Check both halves of the breaker.',
      },
      conv: {
        t: 'Bakes fine, convection doesn\'t',
        s: ['ring', 'fanmotor'],
        u: 'The bow-tie element or the fan motor.',
        c: 'Listen for the fan on a convection setting.',
      },
      temp: {
        t: 'Runs hot or cold',
        s: ['sensor', 'gasket'],
        u: 'A drifted sensor or a leaky gasket.',
        c: 'Use an oven thermometer on the middle rack.',
      },
      door: {
        t: 'Door drops or won\'t close',
        s: ['hinge', 'hinges', 'gasket'],
        u: 'A broken hinge spring.',
        c: 'Don\'t lean on the open door.',
      },
      glass: {
        t: 'Cracked or greasy door glass',
        s: ['innerglass', 'midglass', 'outer'],
        u: 'Inner glass, or grease between the panes.',
        c: 'Stop using the oven if the inner glass is cracked.',
      },
      code: {
        t: 'F-code on the display',
        s: ['sensor', 'console', 'latch'],
        u: 'F3-E0 sensor, F2-E0 keys, F5 lock.',
        c: 'Write down both parts of the code.',
      },
      locked: {
        t: 'Door stuck locked',
        s: ['latch'],
        u: 'The lock motor or its switch.',
        c: 'Let it cool completely. Don\'t force it.',
      },
      hotdoor: {
        t: 'Door gets very hot',
        s: ['gasket', 'hinge', 'coolfan'],
        u: 'A gasket gap or a sagging door.',
        c: 'Look for a gap along the top of the door.',
      },
    },
  },
};
