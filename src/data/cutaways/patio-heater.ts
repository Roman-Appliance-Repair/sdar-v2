// Permanent-mount natural gas infrared patio heater with electronic ignition (generic across Bromic
// Tungsten / Platinum gas, AEI Sunpak, SunStar, Solaira gas and similar wall or ceiling units).
// Scope per /outdoor/patio-heater-repair/: permanent-mount gas and electric units; portable propane
// mushroom heaters are not serviced. Failure patterns, the 14 mV thermocouple threshold and prices
// from that page and its sub-pages (flame-out, not-igniting, wall-mounted); $89 outdoor diagnostic.
// Two generated pictures, no brand marks: the heater on its bracket with the control end cut open
// (1024 grid, served x 20–1010, y 70–830) and the burner end close up (served x 0–1024, y 0–880).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const patioHeater: CutawayData = {
  slug: 'patio-heater',
  scope: 'ph',
  imgPrefix: 'patio-heater',
  figLabel: 'FIG. 01 · Mounted gas patio heater cutaway and the burner end close up',
  views: [
    {
      key: 'heater', label: 'Whole heater · cutaway',
      alt: 'Wall-mounted gas infrared patio heater on its bracket with the control end cut open: glowing ceramic burner tiles under a stainless reflector and grille, the spark electrode and thermocouple at the end of the burner, an ignition module and gas valve inside, a gas shutoff and flexible connector below, and an electrical junction box on the wall',
      baseImage: '/images/guides/patio-heater/cutaway-heater',
      baseSize: [1485, 1140],
      viewBox: [20, 70, 990, 760],
      hidden: [
        { id: 'pGas', d: 'M800,772 C760,742 718,705 718,628 L720,520 C700,470 640,458 590,452' },
        { id: 'pHeat', d: 'M380,500 C380,590 392,680 410,780' },
        { id: 'pPower', d: 'M862,530 C800,520 760,430 705,372' },
      ],
      flows: [
        { id: 'fGas', cls: 'cold', href: 'pGas' },
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
        { id: 'fPower', cls: 'vent', href: 'pPower' },
      ],
      shapes: [
        '<polygon data-part="reflector" points="30,332 560,288 562,344 42,396"/>',
        '<polygon data-part="burner" points="165,368 590,368 590,524 165,524"/>',
        '<polygon data-part="grille" points="90,526 600,526 600,602 100,602"/>',
        '<polygon data-part="electrode" points="558,372 632,372 632,412 558,412"/>',
        '<polygon data-part="thermocouple" points="590,420 652,420 652,560 590,560"/>',
        '<polygon data-part="module" points="660,294 752,294 752,412 660,412"/>',
        '<polygon data-part="valve" points="684,434 762,434 762,546 684,546"/>',
        '<polygon data-part="shutoff" points="688,574 748,574 748,682 688,682"/>',
        '<polygon data-part="gasline" points="716,682 882,682 882,782 716,782"/>',
        '<polygon data-part="jbox" points="808,470 912,470 912,596 808,596"/>',
        '<polygon data-part="bracket" points="330,602 700,602 700,716 410,716"/>',
      ].join('\n'),
      anchor: {
        reflector: [300, 345], burner: [378, 446], grille: [345, 564], electrode: [595, 392], thermocouple: [621, 490],
        module: [706, 352], valve: [722, 490], shutoff: [718, 628], gasline: [800, 742], jbox: [860, 532], bracket: [520, 655],
      },
    },
    {
      key: 'burner', label: 'Burner end · close up',
      alt: 'Close-up of the end of a gas infrared heater burner: the glowing ceramic honeycomb tile, the white ceramic spark electrode beside it, a thermocouple rod with its tip in a small flame at the tile edge, the copper gas tube and the stainless reflector above',
      baseImage: '/images/guides/patio-heater/cutaway-burner',
      baseSize: [1536, 1320],
      viewBox: [0, 0, 1024, 880],
      hidden: [
        { id: 'pTube', d: 'M240,282 C350,268 480,278 560,300 L620,360' },
        { id: 'pSpark', d: 'M612,640 C590,622 560,610 520,600' },
        { id: 'pGlow', d: 'M700,620 C702,700 720,780 760,860' },
      ],
      flows: [
        { id: 'fTube', cls: 'cold', href: 'pTube' },
        { id: 'fSpark', cls: 'vent', href: 'pSpark' },
        { id: 'fGlow', cls: 'hot', href: 'pGlow' },
      ],
      shapes: [
        '<polygon data-part="reflector" points="0,330 560,0 800,0 800,40 0,400"/>',
        '<polygon data-part="gastube" points="230,228 582,228 582,322 230,322"/>',
        '<polygon data-part="electrode" points="568,200 652,200 652,650 568,650"/>',
        '<polygon data-part="thermocouple" points="0,438 40,438 520,578 500,612 0,472"/>',
        '<polygon data-part="burner" points="390,312 1024,312 1024,800 390,640"/>',
      ].join('\n'),
      anchor: {
        reflector: [460, 80], gastube: [460, 285], electrode: [610, 450], thermocouple: [300, 520], burner: [780, 600],
      },
    },
  ],
  controls: { start: 'Turn it on', steam: 'Why it won\'t stay lit', scale: 'Years by the ocean', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Gas' },
    { cls: 'h', text: 'Radiant heat' },
    { cls: 'v', text: 'Power and spark' },
  ],
  idle: 'Tap any part on either picture, or turn the heater on and follow the gas from the shutoff to the glowing tiles.',
  lead: 'Two walk-throughs: how a mounted gas patio heater lights and heats people instead of air, and the chain behind most "it lights, then shuts off" calls.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the neglect mode to see four parts after years of salt air.',
  },
  scale: {
    part: 'burner',
    on: 'Neglect mode: tap the burner, the thermocouple, the reflector or the junction box to see good next to years of coastal air without care.',
    off: 'Back to a well-kept heater.',
  },
  negParts: ['burner', 'thermocouple', 'reflector', 'jbox'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    burner: 'Dark patches and a cracked tile. The burner glows unevenly and puts out less heat where you sit.',
    thermocouple: 'A thermocouple crusted with salt and bent out of the flame. It can\'t make enough voltage, and the heater shuts off.',
    reflector: 'A stained, oxidized reflector full of webs. It sends less heat down and more into the ceiling.',
    jbox: 'Corroded terminals in a leaking junction box. The heater drops out at random or never gets power.',
  },
  parts: {
    shutoff: {
      c: 'Gas · you can check',
      n: 'Gas shutoff',
      b: 'The valve where the gas line leaves the wall. Handle in line with the pipe is open.',
      w: 'Smell gas: close it and call. Closed after other work on the patio is a common "won\'t light" cause.',
    },
    gasline: {
      c: 'Gas · technician',
      n: 'Gas connector',
      b: 'The flexible stainless line from the shutoff to the heater.',
      w: 'Near the coast the fittings corrode after a few years. Resealing a corroded connection usually runs $200 to $360.',
    },
    valve: {
      c: 'Gas · technician',
      n: 'Gas valve',
      b: 'An electrically controlled valve inside the housing. It opens only when the control module tells it to and the flame is proven.',
      w: 'A leaking or stuck valve gets replaced, usually $480 to $680 on commercial-duty units.',
    },
    module: {
      c: 'Controls · technician',
      n: 'Ignition module',
      b: 'The control box that opens the gas valve, fires the spark and watches the flame sensor.',
      w: 'Clicks with no spark, or no click at all: often the module, usually $260 to $440. Power and wiring get checked first.',
    },
    electrode: {
      c: 'Ignition',
      n: 'Spark electrode',
      b: 'A ceramic rod at the end of the burner. The module sends a spark from its tip to light the gas.',
      w: 'Cracked or dirty, the spark goes to ground and nothing lights. Replacement usually $80 to $180.',
    },
    thermocouple: {
      c: 'Safety · technician',
      n: 'Thermocouple',
      b: 'A rod that sits in the flame at the edge of the burner. Its few millivolts tell the control the flame is there.',
      w: 'When its output falls below what the valve needs, the valve won\'t stay open: the heater lights, then shuts off. Salt air speeds this up. Replacement usually $220 to $340.',
    },
    gastube: {
      c: 'Gas',
      n: 'Burner gas tube',
      b: 'Carries gas from the valve through an orifice into the burner, where it mixes with air.',
      w: 'Spider webs and LA dust in the orifice starve the burner. Cleaning usually runs $120 to $200 and often needs no parts.',
    },
    burner: {
      c: 'Heat · technician',
      n: 'Ceramic burner',
      b: 'Honeycomb ceramic tiles. Gas burns right at their surface and they glow, giving off infrared heat that warms people and tables, not the air.',
      w: 'Dark patches, cracks or a tile that won\'t glow. Burner head replacement usually $260 to $420.',
    },
    reflector: {
      c: 'Heat · you can check',
      n: 'Reflector',
      b: 'The polished stainless hood that throws the infrared heat down where people sit.',
      w: 'Dull or stained, it wastes heat into the ceiling. Wipe it down cold with a stainless cleaner.',
    },
    grille: {
      c: 'Safety',
      n: 'Grille',
      b: 'The wire guard over the burner face.',
      w: 'Keep it on. Clear webs and leaves from behind it only when the heater is off and cold.',
    },
    jbox: {
      c: 'Power · you can check',
      n: 'Junction box',
      b: 'Where house power reaches the heater for the module and the controls.',
      w: 'Water gets in on exposed walls and the terminals turn green. Repair usually $180 to $280; new circuits are an electrician\'s job.',
    },
    bracket: {
      c: 'Mounting',
      n: 'Wall bracket',
      b: 'Holds the heater at the angle and clearance the manual requires from the wall and ceiling.',
      w: 'Loose, rusted or the wrong angle: replacement usually $260 to $440, plus any wall repair.',
    },
  },
  brew: [
    {
      t: `Power comes in through the ${t('jbox', 'junction box')}. Flip the switch or controller and the ${t('module', 'ignition module')} wakes up.`,
      cool: ['jbox', 'module'], flows: ['fPower'], view: 'heater',
      s: 'Controllers vary: wall switch, timer, remote or app.',
    },
    {
      t: `Gas waits at the ${t('shutoff', 'shutoff')} and the ${t('gasline', 'connector')}, up to the ${t('valve', 'gas valve')}.`,
      cool: ['shutoff', 'gasline', 'valve'], flows: ['fGas'], view: 'heater',
      s: 'Natural gas on most permanent installs.',
    },
    {
      t: `The module opens the valve. Gas runs down the ${t('gastube', 'burner tube')} into the burner.`,
      sc: 'Webs in the orifice: too little gas, a weak or patchy light.',
      cool: ['gastube'], flows: ['fTube'], view: 'burner',
      s: 'Gas and air mix just behind the tiles.',
      ssc: 'The orifice is half blocked.',
    },
    {
      t: `At the same moment the ${t('electrode', 'electrode')} sparks against the edge of the ${t('burner', 'burner')}.`,
      cool: ['electrode'], flows: ['fSpark'], view: 'burner',
      s: 'You can hear the ticking.',
    },
    {
      t: `The flame reaches the ${t('thermocouple', 'thermocouple')}. Its millivolts prove the flame, and the module keeps the valve open.`,
      sc: 'Salt-crusted thermocouple: its output drops, and the heater shuts off after a few seconds.',
      glow: ['thermocouple'], view: 'burner',
      s: 'No flame proven, no gas.',
    },
    {
      t: `The gas burns right on the ceramic surface and the tiles start to glow orange.`,
      sc: 'Cracked tiles: dark patches.',
      glow: ['burner'], flows: ['fGlow'], view: 'burner',
      s: 'Full glow takes a minute or two.',
    },
    {
      t: `The ${t('reflector', 'reflector')} throws the infrared heat down through the ${t('grille', 'grille')}.`,
      sc: 'A stained reflector wastes heat into the ceiling.',
      glow: ['burner', 'reflector'], flows: ['fHeat'], view: 'heater',
      s: 'It heats people and tables, not the air, which is why wind matters less.',
    },
    {
      t: `The ${t('bracket', 'bracket')} keeps the heater at the angle and clearances the manual calls for.`,
      cool: ['bracket'], view: 'heater',
      s: 'Clearance to the ceiling is a safety rule, not a suggestion.',
    },
  ],
  steam: [
    {
      t: `Near the coast, salt air works on the ${t('thermocouple', 'thermocouple')} season after season.`,
      cool: ['thermocouple'], view: 'burner',
      s: 'Coastal patios see this sooner than inland ones.',
    },
    {
      t: `Its output drops until the control can't confirm the flame.`,
      glow: ['thermocouple', 'burner'], flows: ['fSpark'], view: 'burner',
      s: 'Lights, runs a few seconds, shuts off: the classic sign.',
    },
    {
      t: `The ${t('module', 'module')} closes the ${t('valve', 'valve')} and tries again, then stops.`,
      cool: ['module', 'valve'], flows: ['fPower'], view: 'heater',
      s: 'Gusts across the flame can do the same thing on a good part.',
    },
    {
      t: `Our tech measures the millivolts, cleans the ${t('gastube', 'orifice')} and the burner, and checks the ${t('jbox', 'junction box')} for corrosion.`,
      cool: ['gastube', 'jbox'], view: 'heater',
      s: 'Often the fix is cleaning, not parts.',
    },
    {
      t: `If the thermocouple is worn, we replace it, set it right in the flame and run the heater through several cycles.`,
      glow: ['thermocouple', 'burner'], flows: ['fGlow'], view: 'burner',
      s: 'Usually $220 to $340.',
    },
  ],
  done: {
    brew: 'Glowing. Tap any part, or see why a heater shuts off after lighting.',
    brewsc: 'That is a heater after years of salt air and no care. Turn the mode off to compare.',
    steam: 'A tired thermocouple, a dirty orifice and wet wiring cause most shut-off calls. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your heater is doing. Red is what we check first, blue is next.',
    items: {
      nolight: {
        t: 'Won\'t light at all',
        s: ['shutoff', 'module', 'electrode', 'jbox'],
        u: 'Gas off, no power, no spark, or a failed module.',
        c: 'Check the shutoff, the breaker and the controller. Listen for ticking when you turn it on.',
      },
      shutsoff: {
        t: 'Lights, then shuts off',
        s: ['thermocouple', 'gastube', 'valve'],
        u: 'A weak thermocouple or not enough gas to keep a steady flame.',
        c: 'Note if it happens only in wind. That and a millivolt test tell the two apart.',
      },
      patchy: {
        t: 'Glows in patches',
        s: ['burner', 'gastube'],
        u: 'Cracked or clogged tiles, or a partly blocked orifice.',
        c: 'Turn it off. A cracked burner can let flame out where it shouldn\'t be.',
      },
      weak: {
        t: 'Barely warm underneath',
        s: ['reflector', 'burner', 'bracket'],
        u: 'A dull reflector, a weak burner or a heater mounted too high or at the wrong angle.',
        c: 'Clean the reflector cold. Check the mounting height against the manual.',
      },
      random: {
        t: 'Cuts out at random',
        s: ['jbox', 'module', 'thermocouple'],
        u: 'Corroded wiring, a loose connection or a failing module.',
        c: 'Look for water in the junction box. Leave the wiring itself to us or an electrician.',
      },
      smell: {
        t: 'Smells like gas',
        s: ['shutoff', 'gasline', 'valve'],
        u: 'A leak at a fitting, the connector or the valve.',
        c: 'Close the shutoff, don\'t switch anything on, and call. Soapy water on fittings shows bubbles at a leak.',
      },
      noise: {
        t: 'Loud click or pop on lighting',
        s: ['electrode', 'gastube', 'burner'],
        u: 'Delayed ignition: gas collects before the spark catches it.',
        c: 'Stop using it until it\'s checked. A late light gets harder over time.',
      },
    },
  },
};
