// Sub-Zero 24-inch integrated wine column (IW-24 layout, two zones) with the machine compartment at the
// kickplate. Two generated pictures: the column with its glass door open (served x 205–870, y 40–1000) and the
// kickplate compartment with the grille off (1200 grid, served x 140–1080, y 60–620). Prices from
// /brands/sub-zero-wine-cooler-repair/; $89 diagnostic.
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const subZeroWine: CutawayData = {
  slug: 'sub-zero-wine',
  scope: 'szw',
  imgPrefix: 'sub-zero-wine',
  figLabel: 'FIG. 01 · Sub-Zero integrated wine column: glass door open, and the kickplate compartment with the grille off',
  views: [
    {
      key: 'front', label: 'Door open',
      alt: 'A 24-inch integrated wine column flush in wood cabinetry with its glass door open: the touch control at the top, an LED light and a vented fan grille in each of two zones, the divider between them, wood-front roll-out racks with bottles, the door gasket and the UV-tinted glass door.',
      baseImage: '/images/guides/sub-zero-wine/cutaway-front',
      baseSize: [998, 1440],
      viewBox: [205, 40, 665, 960],
      hidden: [
        { id: 'pUp', d: 'M340,240 C330,300 320,380 330,480' },
        { id: 'pLo', d: 'M340,590 C330,660 320,760 330,880' },
      ],
      flows: [
        { id: 'fUp', cls: 'cold', href: 'pUp' },
        { id: 'fLo', cls: 'cold', href: 'pLo' },
      ],
      shapes: [
        '<polygon data-part="door" points="600,30 866,30 866,1000 600,1000"/>',
        '<polygon data-part="upper" points="242,252 560,252 560,496 242,496"/>',
        '<polygon data-part="lower" points="242,590 560,590 560,918 242,918"/>',
        '<polygon data-part="controls" points="352,128 462,128 462,162 352,162"/>',
        '<polygon data-part="light" points="252,144 532,144 532,182 252,182"/>',
        '<polygon data-part="evap" points="278,194 400,194 400,248 278,248"/>',
        '<polygon data-part="evap" points="278,544 400,544 400,596 278,596"/>',
        '<polygon data-part="divider" points="240,500 562,500 562,538 240,538"/>',
        '<polygon data-part="gasket" points="594,96 618,96 618,946 594,946"/>',
      ].join('\n'),
      anchor: {
        door: [740, 650], upper: [470, 380], lower: [470, 760], controls: [407, 145], light: [480, 163], evap: [339, 221],
        divider: [480, 519], gasket: [606, 520],
      },
    },
    {
      key: 'kick', label: 'Grille off',
      alt: 'The machine compartment behind the kickplate of a built-in wine column, grille removed: the black compressor with its start relay clipped to the side, a black condenser fan, the condenser coil with copper bends, and a white drain pan in front of the coil.',
      baseImage: '/images/guides/sub-zero-wine/cutaway-kick',
      baseSize: [1410, 840],
      viewBox: [140, 60, 940, 560],
      hidden: [
        { id: 'pAir', d: 'M900,400 C820,400 740,410 640,420' },
      ],
      flows: [
        { id: 'fAir', cls: 'vent', href: 'pAir' },
      ],
      shapes: [
        '<polygon data-part="pan" points="598,470 952,470 952,542 598,542"/>',
        '<polygon data-part="compressor" points="362,322 558,322 558,528 362,528"/>',
        '<polygon data-part="relay" points="298,408 376,408 376,498 298,498"/>',
        '<polygon data-part="condfan" points="632,302 766,302 766,500 632,500"/>',
        '<polygon data-part="coil" points="762,296 908,296 908,498 762,498"/>',
      ].join('\n'),
      anchor: {
        pan: [700, 515], compressor: [460, 425], relay: [337, 453], condfan: [699, 401], coil: [835, 397],
      },
    },
  ],
  controls: { start: 'Run a cooling cycle', steam: 'Zone too warm', scale: 'Years later', reset: 'Reset' },
  legend: [
    { cls: 'c', text: 'Cold air' },
    { cls: 'v', text: 'Condenser air' },
  ],
  idle: 'Tap any part on either picture, or run a cooling cycle and follow the cold into each zone.',
  lead: 'Two walk-throughs: how a Sub-Zero wine column holds two zones steady, and the order our techs check one that drifts warm.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether you can check it yourself or it needs a technician. Turn on the years-later mode to see two parts after years of use.',
  },
  scale: {
    part: 'gasket',
    on: 'Years-later mode: tap the door gasket or the condenser coil to see good next to years of use.',
    off: 'Back to a well-kept column.',
  },
  negParts: ['gasket', 'coil'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    gasket: 'A torn, flattened gasket. Warm, humid air leaks in and the zone drifts.',
    coil: 'A condenser coil matted with dust. The compressor runs long and hot.',
  },
  parts: {
    door: {
      c: 'Door · you can check',
      n: 'UV glass door',
      b: 'Tempered glass with a UV filter for the wine.',
      w: 'Cracked or fogged: $985 to $1,480.',
    },
    gasket: {
      c: 'Door · you can check',
      n: 'Door gasket',
      b: 'Holds temperature and humidity in.',
      w: 'Torn or flat: $345 to $485.',
    },
    controls: {
      c: 'Controls · you can check',
      n: 'Touch controls',
      b: 'Set each zone\'s temperature.',
      w: 'Check the set points first.',
    },
    light: {
      c: 'Cabinet · technician',
      n: 'LED lighting',
      b: 'Low-heat interior lights.',
      w: 'Out: $165 to $240.',
    },
    evap: {
      c: 'Cooling · technician',
      n: 'Evaporator fan grille',
      b: 'Behind it: the zone\'s fan and its temperature sensor.',
      w: 'Fan $385 to $540; sensor $175 to $245.',
    },
    upper: {
      c: 'Cabinet · you can check',
      n: 'Upper zone',
      b: 'Its own set point.',
      w: 'Drifts alone: its sensor or fan.',
    },
    lower: {
      c: 'Cabinet · you can check',
      n: 'Lower zone',
      b: 'Its own set point.',
      w: 'Don\'t block the vents with bottles.',
    },
    divider: {
      c: 'Cabinet · you can check',
      n: 'Zone divider',
      b: 'Keeps the two zones apart.',
      w: 'Must sit in place.',
    },
    compressor: {
      c: 'Sealed system · technician',
      n: 'Compressor',
      b: 'Pumps refrigerant through the system.',
      w: 'Failed: $1,850 to $2,600.',
    },
    relay: {
      c: 'Sealed system · technician',
      n: 'Start relay',
      b: 'Starts the compressor.',
      w: 'Most common warm-column fix: $95 to $155.',
    },
    condfan: {
      c: 'Cooling · technician',
      n: 'Condenser fan',
      b: 'Pulls air through the kickplate.',
      w: 'Stopped: runs warm. $320 to $425.',
    },
    coil: {
      c: 'Cooling · you can check',
      n: 'Condenser coil',
      b: 'Sheds the heat at the kickplate.',
      w: 'Floor dust collects here.',
    },
    pan: {
      c: 'Water · you can check',
      n: 'Drain pan',
      b: 'Catches defrost water.',
      w: 'Overflowing: a drain or defrost fault.',
    },
  },
  brew: [
    {
      t: `Each zone's sensor tells the control it is warm; the ${t('relay', 'relay')} starts the ${t('compressor', 'compressor')}.`,
      glow: ['compressor'], cool: ['relay'], view: 'kick',
      s: 'The machinery hides at the kickplate.',
    },
    {
      t: `Behind each ${t('evap', 'fan grille')} a fan moves cold air through the ${t('upper', 'upper')} and ${t('lower', 'lower')} zones.`,
      glow: ['evap'], cool: ['upper', 'lower'], flows: ['fUp', 'fLo'], view: 'front',
      s: 'Gentle airflow, steady temperature.',
    },
    {
      t: `The ${t('condfan', 'condenser fan')} pulls air over the ${t('coil', 'coil')}.`,
      sc: 'A dusty coil: long, hot runs.',
      glow: ['condfan'], cool: ['coil'], flows: ['fAir'], view: 'kick',
      s: 'Keep the kickplate grille clear.',
    },
    {
      t: `The ${t('gasket', 'gasket')} and ${t('door', 'glass door')} hold cold and humidity in.`,
      sc: 'A torn gasket: the zone drifts.',
      cool: ['gasket', 'door'], view: 'front',
      s: 'The UV glass protects the labels and the wine.',
    },
  ],
  steam: [
    {
      t: `Set points and the ${t('gasket', 'gasket')} first.`,
      glow: ['controls', 'gasket'], view: 'front',
      s: 'A door that doesn\'t seal is the cheapest fix.',
    },
    {
      t: `One zone warm: its ${t('evap', 'fan and sensor')}.`,
      glow: ['evap'], view: 'front',
      s: 'The other zone tells us it\'s not the compressor.',
    },
    {
      t: `Both zones warm: the ${t('relay', 'start relay')}, ${t('condfan', 'condenser fan')} and ${t('coil', 'coil')}.`,
      glow: ['relay', 'condfan', 'coil'], view: 'kick',
      s: 'The relay is the usual culprit.',
    },
    {
      t: `Then the ${t('compressor', 'compressor')}.`,
      glow: ['compressor'], view: 'kick',
      s: 'You get the price before we start.',
    },
  ],
  done: {
    brew: 'Compressor, zone fans, condenser, door seal. Tap any part, or see how we check a zone that drifts warm.',
    brewsc: 'That is a column after years of use. Turn the mode off to compare.',
    steam: 'Seal, zone fan, start relay, then the compressor. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your wine column is doing. Red is what we check first, blue is next.',
    items: {
      one: {
        t: 'One zone too warm',
        s: ['evap'],
        u: 'That zone\'s fan or temperature sensor.',
        c: 'Check that zone\'s set point.',
      },
      both: {
        t: 'Both zones warm',
        s: ['relay', 'condfan', 'compressor'],
        u: 'The start relay, the condenser fan, then the compressor.',
        c: 'Check the kickplate grille is clear.',
      },
      seal: {
        t: 'Door fogs or won\'t seal',
        s: ['gasket', 'door'],
        u: 'A worn gasket or the glass door.',
        c: 'Close the door on a dollar bill: it should hold.',
      },
      click: {
        t: 'Clicks, won\'t cool',
        s: ['relay'],
        u: 'The start relay.',
        c: 'Note how often it clicks.',
      },
      dark: {
        t: 'Lights out',
        s: ['light'],
        u: 'The LED lighting.',
        c: 'Check the light setting on the controls.',
      },
      water: {
        t: 'Water on the floor',
        s: ['pan'],
        u: 'An overflowing drain pan or blocked drain.',
        c: 'Note where the water collects.',
      },
    },
  },
};
