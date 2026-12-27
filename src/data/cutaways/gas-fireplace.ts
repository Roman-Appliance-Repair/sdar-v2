// Direct-vent gas fireplace with a standing millivolt pilot (generic across Heat & Glo, Napoleon,
// Mendota, Lennox, Majestic, Regency and similar inserts and built-ins). Thresholds and failure
// patterns from our fireplace-repair pages: thermocouple holds the safety valve below 14 mV no
// longer (under 18 mV = failing), thermopile under 350 mV won't drive the main valve; IPI units
// light the pilot on demand. Prices from /outdoor/fireplace-repair/ and its sub-pages; $89 outdoor
// diagnostic (factual-accuracy §9). Gas only: no wood-burning (factual-accuracy §7).
// Two generated pictures, no brand marks: the whole unit cut open (1024 grid, served x 130–900,
// y 0–960) and the pilot assembly close up (served x 100–1024, y 150–1000).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const gasFireplace: CutawayData = {
  slug: 'gas-fireplace',
  scope: 'gf',
  imgPrefix: 'gas-fireplace',
  figLabel: 'FIG. 01 · Direct-vent gas fireplace cutaway and the pilot up close',
  views: [
    {
      key: 'unit', label: 'Whole fireplace · cutaway',
      alt: 'Direct-vent gas fireplace cut open: vent pipe on top, glass front, ceramic logs over the burner, the pilot assembly at the front left, and in the lower compartment the gas valve, piezo igniter button, remote receiver, blower fan and the gas supply with its shutoff',
      baseImage: '/images/guides/gas-fireplace/cutaway-fireplace',
      baseSize: [1155, 1440],
      viewBox: [130, 0, 770, 960],
      hidden: [
        { id: 'pGas', d: 'M855,670 C860,760 820,812 615,806 C560,800 470,760 400,700 L310,610' },
        { id: 'pHeat', d: 'M500,605 C500,530 520,460 560,410' },
        { id: 'pFlue', d: 'M565,250 L565,30' },
      ],
      flows: [
        { id: 'fGas', cls: 'cold', href: 'pGas' },
        { id: 'fHeat', cls: 'hot', href: 'pHeat' },
        { id: 'fFlue', cls: 'vent', href: 'pFlue' },
      ],
      shapes: [
        '<polygon data-part="vent" points="500,0 632,0 632,205 500,205"/>',
        '<polygon data-part="glass" points="178,250 702,250 702,292 212,292 212,632 178,632"/>',
        '<polygon data-part="logs" points="330,398 770,398 770,568 330,568"/>',
        '<polygon data-part="burner" points="340,570 672,570 672,640 340,640"/>',
        '<polygon data-part="pilot" points="258,518 340,518 340,632 258,632"/>',
        '<polygon data-part="valve" points="524,758 616,758 616,842 524,842"/>',
        '<polygon data-part="piezo" points="638,734 702,734 702,782 638,782"/>',
        '<polygon data-part="receiver" points="616,830 702,830 702,896 616,896"/>',
        '<polygon data-part="blower" points="744,688 832,688 832,832 744,832"/>',
        '<polygon data-part="shutoff" points="814,638 894,638 894,706 814,706"/>',
      ].join('\n'),
      anchor: {
        vent: [565, 110], glass: [440, 270], logs: [520, 470], burner: [500, 605], pilot: [298, 575],
        valve: [570, 800], piezo: [668, 758], receiver: [658, 862], blower: [788, 760], shutoff: [852, 672],
      },
    },
    {
      key: 'pilot', label: 'Pilot · close up',
      alt: 'Gas fireplace pilot assembly close up: the pilot hood with its blue flame, the white ceramic spark electrode, the thermocouple rod with the flame on its tip, the copper pilot gas line and leads below, and the main burner ports behind',
      baseImage: '/images/guides/gas-fireplace/cutaway-pilot',
      baseSize: [1386, 1275],
      viewBox: [100, 150, 924, 850],
      hidden: [
        { id: 'pPilotGas', d: 'M350,960 L350,620 L350,470' },
        { id: 'pSense', d: 'M370,420 C420,360 460,350 488,380' },
        { id: 'pCross', d: 'M510,420 C600,400 700,430 820,450' },
      ],
      flows: [
        { id: 'fPilotGas', cls: 'cold', href: 'pPilotGas' },
        { id: 'fSense', cls: 'hot', href: 'pSense' },
        { id: 'fCross', cls: 'hot', href: 'pCross' },
      ],
      shapes: [
        '<polygon data-part="pilot" points="298,356 396,356 396,512 298,512"/>',
        '<polygon data-part="electrode" points="396,394 446,394 446,526 396,526"/>',
        '<polygon data-part="thermocouple" points="466,368 508,368 508,548 466,548"/>',
        '<polygon data-part="burner" points="600,330 1024,330 1024,600 600,600"/>',
        '<polygon data-part="lines" points="318,600 524,600 524,990 318,990"/>',
        '<polygon data-part="logs" points="540,150 1024,150 1024,292 540,292"/>',
      ].join('\n'),
      anchor: {
        pilot: [348, 440], electrode: [420, 470], thermocouple: [488, 470], burner: [840, 470], lines: [420, 800], logs: [780, 215],
      },
    },
  ],
  controls: { start: 'Light it', steam: 'Why it won\'t stay lit', scale: 'Years without service', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Gas' },
    { cls: 'h', text: 'Flame and heat' },
    { cls: 'v', text: 'Exhaust' },
  ],
  idle: 'Tap any part on either picture, or light the fireplace and follow the gas from the shutoff to the logs.',
  lead: 'Two walk-throughs: how a gas fireplace lights and stays lit, and the chain behind most "the pilot lights but goes out when I let go" calls.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the neglect mode to see four parts after years without a service.',
  },
  scale: {
    part: 'thermocouple',
    on: 'Neglect mode: tap the thermocouple, the glass, the logs or the blower to see good next to years without a service.',
    off: 'Back to a well-kept fireplace.',
  },
  negParts: ['thermocouple', 'glass', 'logs', 'blower'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    thermocouple: 'A weak, yellow pilot on an oxidized thermocouple. Not enough heat, not enough millivolts, and the valve lets go.',
    glass: 'A white film on the glass. Minerals from combustion bake on over time; soot at the top means the flame is wrong.',
    logs: 'Logs out of place and coated in soot. The flame hits the logs instead of rising between them and burns dirty.',
    blower: 'A blower packed with dust and pet hair. It gets loud, moves little air and runs hot.',
  },
  parts: {
    shutoff: {
      c: 'Gas · you can check',
      n: 'Gas shutoff',
      b: 'The small valve on the supply line to the fireplace. Handle in line with the pipe is open, across it is closed.',
      w: 'Smell gas: close it, don\'t touch switches, get outside and call the gas company. A closed shutoff after other work is a common "won\'t light" cause.',
    },
    valve: {
      c: 'Gas · technician',
      n: 'Gas valve',
      b: 'The control valve in the lower compartment, with the OFF / PILOT / ON knob. A safety magnet inside stays open only while the thermocouple is hot.',
      w: 'Pilot holds but the burner never comes on, or the knob won\'t stay in: valve or wiring. Valve replacement is the expensive one, typically $300 to $550 for the part.',
    },
    piezo: {
      c: 'Ignition · you can check',
      n: 'Piezo igniter',
      b: 'The push button that snaps a spark at the pilot. No battery needed.',
      w: 'No click or no spark: a cracked electrode or a loose wire. You can watch for the spark at the pilot in a dark room.',
    },
    pilot: {
      c: 'Flame · technician',
      n: 'Pilot assembly',
      b: 'A small flame that burns all the time on a standing-pilot fireplace. It heats the thermocouple and the thermopile and lights the main burner.',
      w: 'A spider web or dust in the pilot orifice makes a weak yellow flame. Cleaning it often fixes the fireplace at the $89 diagnostic, no parts.',
    },
    electrode: {
      c: 'Ignition',
      n: 'Spark electrode',
      b: 'The white ceramic rod next to the pilot hood. The piezo spark jumps from its tip to light the pilot gas.',
      w: 'Cracked ceramic or a wrong gap and the spark goes elsewhere. Replaced with the pilot assembly.',
    },
    thermocouple: {
      c: 'Safety · technician',
      n: 'Thermocouple',
      b: 'A rod the pilot flame wraps. Heat makes a few millivolts that hold the safety valve open. Most fireplaces also have a thicker thermopile here that powers the main valve and the switch.',
      w: 'Below the valve\'s minimum the thermocouple can\'t hold it, so the pilot goes out when you let go of the knob. Below about 325 mV with the pilot alone the thermopile can\'t open the main burner. Replacement usually $200 to $340.',
    },
    lines: {
      c: 'Gas',
      n: 'Pilot line and leads',
      b: 'The thin copper gas line to the pilot, and the leads from the thermocouple and thermopile down to the valve.',
      w: 'A kinked line starves the pilot; a loose lead at the valve looks like a dead thermocouple. Check before replacing parts.',
    },
    burner: {
      c: 'Flame',
      n: 'Main burner',
      b: 'The burner under the logs. The pilot lights it when the switch, remote or thermostat calls for heat.',
      w: 'Pilot fine but no main flame: the switch, the remote, the thermopile or the valve, in about that order.',
    },
    logs: {
      c: 'Flame · you can check',
      n: 'Logs and embers',
      b: 'Ceramic logs and ember material, laid out in exactly the pattern in the manual so the flame rises between them.',
      w: 'Moved during cleaning, they block ports and the flame burns dirty and sooty. Put them back by the diagram in the manual, cold.',
    },
    glass: {
      c: 'Safety · you can check',
      n: 'Glass front',
      b: 'Tempered or ceramic glass that seals the firebox on a direct-vent unit. Room air never mixes with the flame.',
      w: 'Clean it cold with fireplace glass cleaner. Cracked glass or a torn gasket: stop using the fireplace until it is fixed.',
    },
    vent: {
      c: 'Safety · technician',
      n: 'Direct vent',
      b: 'A pipe inside a pipe. Outside air comes in through the outer one, exhaust goes out through the inner one.',
      w: 'A blocked cap outside, a nest or a crushed pipe makes the flame lift, go out or burn sooty. Keep a CO alarm in the room.',
    },
    blower: {
      c: 'Comfort · you can check',
      n: 'Blower',
      b: 'A fan in the lower compartment that pushes air around the firebox and back into the room.',
      w: 'Loud or weak: vacuum it with the power off. A failed motor gets replaced, usually $180 to $340.',
    },
    receiver: {
      c: 'Controls · you can check',
      n: 'Remote receiver',
      b: 'The battery box that the handheld remote talks to. On fireplaces with intermittent pilot ignition it also holds the ignition logic.',
      w: 'Remote stops working: batteries in both the remote and the receiver first. Receiver or ignition module replacement usually $340 to $540.',
    },
  },
  brew: [
    {
      t: `Gas comes in through the ${t('shutoff', 'shutoff')} to the ${t('valve', 'gas valve')} in the lower compartment.`,
      cool: ['shutoff', 'valve'], flows: ['fGas'], view: 'unit',
      s: 'Handle in line with the pipe means open.',
    },
    {
      t: `Turn the knob to PILOT and hold it in. Gas goes up the ${t('lines', 'pilot line')} to the ${t('pilot', 'pilot')}.`,
      sc: 'A web in the pilot orifice: the flame is small and yellow.',
      cool: ['lines', 'pilot'], flows: ['fPilotGas'], view: 'pilot',
      s: 'Holding the knob in forces the safety valve open by hand.',
      ssc: 'The pilot orifice is half blocked.',
    },
    {
      t: `Press the ${t('piezo', 'igniter')}: a spark jumps from the ${t('electrode', 'electrode')} and the pilot lights.`,
      cool: ['piezo', 'electrode'], view: 'pilot',
      s: 'Watch for it through the glass.',
    },
    {
      t: `Keep holding for 30 to 60 seconds while the flame heats the ${t('thermocouple', 'thermocouple')}. Its millivolts take over and hold the valve open.`,
      sc: 'Oxidized thermocouple in a weak flame: its output drops, and the pilot dies when you let go.',
      glow: ['thermocouple', 'pilot'], flows: ['fSense'], view: 'pilot',
      s: 'Let go too early and it goes out.',
    },
    {
      t: `Turn the knob to ON. Now the switch, remote or thermostat opens the main valve and the pilot lights the ${t('burner', 'burner')}.`,
      glow: ['burner'], flows: ['fCross'], view: 'pilot',
      s: 'The thermopile powers that main valve.',
    },
    {
      t: `Flames rise between the ${t('logs', 'logs')} and the embers glow. The sealed ${t('glass', 'glass')} keeps the fire separate from the room.`,
      sc: 'Logs out of place: flame hits them and makes soot.',
      glow: ['logs', 'burner'], flows: ['fHeat'], view: 'unit',
      s: 'Combustion air comes from outside, not from the room.',
    },
    {
      t: `Exhaust leaves through the inner pipe of the ${t('vent', 'direct vent')} while fresh air comes in around it.`,
      cool: ['vent'], flows: ['fFlue'], view: 'unit',
      s: 'Keep the outside cap clear.',
    },
    {
      t: `Once the box is warm the ${t('blower', 'blower')} pushes heat into the room. The ${t('receiver', 'remote receiver')} handles on, off and flame height.`,
      sc: 'Dusty blower: loud and weak.',
      cool: ['blower', 'receiver'], view: 'unit',
      s: 'Remote and receiver each have their own batteries.',
    },
  ],
  steam: [
    {
      t: `It starts with the ${t('pilot', 'pilot')}: dust or a spider web in the tiny orifice over the summer, and the flame gets small and yellow.`,
      cool: ['pilot'], flows: ['fPilotGas'], view: 'pilot',
      s: 'The most common first-cold-night call.',
    },
    {
      t: `A weak flame doesn't wrap the ${t('thermocouple', 'thermocouple')}, and years of heat have oxidized its tip anyway.`,
      glow: ['thermocouple'], flows: ['fSense'], view: 'pilot',
      s: 'Healthy: well above the valve\'s minimum.',
    },
    {
      t: `When its output falls too low, the magnet in the ${t('valve', 'gas valve')} can't hold. Let go of the knob and the pilot goes out.`,
      cool: ['valve'], view: 'unit',
      s: 'Lights, then dies on release: the classic sign.',
    },
    {
      t: `Our tech measures the millivolts at the valve, cleans the pilot, and checks the ${t('lines', 'leads')} before replacing anything.`,
      cool: ['lines', 'thermocouple', 'pilot'], view: 'pilot',
      s: 'Often a cleaning is all it needs.',
    },
    {
      t: `If the thermocouple or thermopile is worn, we replace it and set the pilot flame. Usually $200 to $340.`,
      glow: ['thermocouple', 'burner'], flows: ['fCross'], view: 'pilot',
      s: 'Then the full fireplace gets lit and checked.',
    },
  ],
  done: {
    brew: 'Lit and warm. Tap any part, or see why a fireplace won\'t stay lit.',
    brewsc: 'That is a fireplace that went years without a service. Turn the mode off to compare.',
    steam: 'A dirty pilot and a tired thermocouple cause most won\'t-stay-lit calls. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your fireplace is doing. Red is what we check first, blue is next.',
    items: {
      nopilot: {
        t: 'Pilot won\'t light',
        s: ['shutoff', 'piezo', 'electrode', 'pilot'],
        u: 'Gas shut off, no spark, or a blocked pilot orifice.',
        c: 'Check the shutoff is open. In a dark room, watch for the spark when you press the igniter.',
      },
      wontstay: {
        t: 'Pilot goes out when I let go',
        s: ['thermocouple', 'pilot', 'lines', 'valve'],
        u: 'A weak pilot flame or a worn thermocouple below the holding voltage.',
        c: 'Hold the knob a full 60 seconds. If it still dies, it needs a millivolt test.',
      },
      noburner: {
        t: 'Pilot on, no flames',
        s: ['receiver', 'burner', 'valve', 'thermocouple'],
        u: 'Remote or switch, weak thermopile, or the valve.',
        c: 'Knob on ON? New batteries in the remote and the receiver, then try the wall switch.',
      },
      soot: {
        t: 'Soot on the glass or logs',
        s: ['logs', 'vent', 'burner'],
        u: 'Logs out of place, a blocked vent, or a dirty burner.',
        c: 'Turn it off. Soot means the flame is wrong, and that can mean carbon monoxide.',
      },
      film: {
        t: 'White haze on the glass',
        s: ['glass'],
        u: 'Normal mineral film from burning gas.',
        c: 'Clean it cold with a fireplace glass cleaner, not household glass spray.',
      },
      noise: {
        t: 'Loud hum or rattle',
        s: ['blower'],
        u: 'A dusty or worn blower motor.',
        c: 'Power off, vacuum the blower and the compartment. Still loud: the motor is going.',
      },
      smell: {
        t: 'Smells like gas',
        s: ['shutoff', 'valve', 'lines'],
        u: 'A leak at a fitting, the valve or the pilot line.',
        c: 'Close the shutoff, don\'t touch switches, leave and call the gas company from outside.',
      },
    },
  },
};
