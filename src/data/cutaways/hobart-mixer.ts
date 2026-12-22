// Hobart Legacy 20-quart planetary mixer (HL200 class).
// Facts from Hobart's Small Capacity Mixers Customer Maintenance Manual (F48070): HL120/HL200
// instruction manual F34922 (components, controls, interlocks, lubrication, agitator clearance:
// B beater 1/8 in, ED dough arm 5/16 in), diagnostic alarm codes (OC, OU, LU, OPL, OH1, OL1),
// troubleshooting instructions (sheared keys at worm / worm wheel / planetary shaft / beater pinion,
// worn gears, seals), and parts catalog F-43355 (transmission case and motor: worm gear with
// shock-absorber spring; transmission: planetary shaft with 55T gear, 46T bevel gear; planetary:
// 63T internal gear, beater shaft pinion, upper agitator shaft seal). Prices from our Hobart and
// mixer-repair pages; $120 commercial diagnostic per pricing.ts. Two generated pictures, no brand
// marks: the whole mixer as a cutaway (1024 grid, served x 150–900, y 20–1000) and the planetary
// from below (served x 30–990, y 20–1000).
import type { CutawayData } from './types';

const t = (part: string, word: string) => `<i class="t" data-part="${part}">${word}</i>`;

export const hobartMixer: CutawayData = {
  slug: 'hobart-mixer',
  scope: 'hm',
  imgPrefix: 'hobart-mixer',
  figLabel: 'FIG. 01 · 20-quart planetary mixer cutaway and the planetary from below',
  views: [
    {
      key: 'mixer', label: 'Whole mixer · cutaway',
      alt: '20-quart planetary bench mixer cut away: motor at the back of the head, worm gear, transmission gears, bevel gear to the attachment hub, the planetary under the head, bowl guard, bowl and bowl support, slideways with the lift handle in the column, and the motor drive in the base',
      baseImage: '/images/guides/hobart-mixer/cutaway-mixer',
      baseSize: [1125, 1470],
      viewBox: [150, 20, 750, 980],
      hidden: [
        { id: 'pDrive', d: 'M720,210 L600,210 C560,210 520,215 480,225 C430,240 400,270 392,330 L388,370' },
        { id: 'pHub', d: 'M392,215 C360,212 320,215 240,225' },
        { id: 'pShaft', d: 'M360,395 L360,500' },
        { id: 'pLift', d: 'M700,600 C700,520 698,470 696,420' },
      ],
      flows: [
        { id: 'fDrive', cls: 'hot', href: 'pDrive' },
        { id: 'fHub', cls: 'hot', href: 'pHub' },
        { id: 'fShaft', cls: 'vent', href: 'pShaft' },
        { id: 'fLift', cls: 'cold', href: 'pLift' },
      ],
      shapes: [
        '<polygon data-part="controls" points="288,38 446,38 446,112 288,112"/>',
        '<polygon data-part="hub" points="202,172 304,172 304,278 202,278"/>',
        '<polygon data-part="bevel" points="310,160 378,160 378,270 310,270"/>',
        '<polygon data-part="gears" points="378,135 548,135 548,302 378,302"/>',
        '<polygon data-part="worm" points="548,160 624,160 624,262 548,262"/>',
        '<polygon data-part="motor" points="624,128 792,128 792,288 624,288"/>',
        '<polygon data-part="planetary" points="276,336 492,336 492,398 276,398"/>',
        '<polygon data-part="guard" points="206,398 566,398 566,548 206,548"/>',
        '<polygon data-part="agitator" points="326,440 400,440 400,560 326,560"/>',
        '<polygon data-part="bowl" points="180,560 432,560 432,870 180,870"/>',
        '<polygon data-part="bowlsupport" points="432,522 622,522 622,752 432,752"/>',
        '<polygon data-part="slideways" points="634,384 746,384 746,658 634,658"/>',
        '<polygon data-part="drive" points="620,762 792,762 792,892 620,892"/>',
      ].join('\n'),
      anchor: {
        controls: [365, 74], hub: [250, 225], bevel: [344, 212], gears: [470, 220], worm: [585, 212], motor: [705, 208],
        planetary: [384, 366], guard: [250, 470], agitator: [362, 500], bowl: [300, 720], bowlsupport: [530, 640],
        slideways: [690, 520], drive: [705, 828],
      },
    },
    {
      key: 'planetary', label: 'Planetary · from below',
      alt: 'Underside of a planetary mixer head with the bowl off: the fixed internal ring gear, the rotating planetary housing cut open to show the beater pinion meshing with the ring gear, the agitator shaft with its bayonet pin, the planetary seal and the attachment hub',
      baseImage: '/images/guides/hobart-mixer/cutaway-planetary',
      baseSize: [1440, 1470],
      viewBox: [30, 20, 960, 980],
      hidden: [
        { id: 'pRing', d: 'M250,560 C260,380 520,300 700,360 C760,390 790,440 780,480' },
        { id: 'pDown', d: 'M590,540 L620,930' },
      ],
      flows: [
        { id: 'fRing', cls: 'vent', href: 'pRing' },
        { id: 'fDown', cls: 'hot', href: 'pDown' },
      ],
      shapes: [
        '<polygon data-part="ringgear" points="230,330 470,330 470,450 300,470 270,650 230,600"/>',
        '<polygon data-part="pinion" points="496,416 676,416 676,552 496,552"/>',
        '<polygon data-part="planhousing" points="440,556 772,556 772,660 440,660"/>',
        '<polygon data-part="seal" points="190,300 830,300 830,330 190,330"/>',
        '<polygon data-part="shaft" points="560,670 700,670 700,980 560,980"/>',
        '<polygon data-part="hub" points="612,0 844,0 844,210 612,210"/>',
      ].join('\n'),
      anchor: {
        ringgear: [330, 420], pinion: [586, 484], planhousing: [606, 608], seal: [510, 315], shaft: [628, 820], hub: [728, 100],
      },
    },
  ],
  controls: { start: 'Run a batch', steam: 'Why it breaks a key', scale: 'Five years, no care', reset: 'Reset' },
  legend: [
    { cls: 'h', text: 'Power path' },
    { cls: 'c', text: 'Bowl lift' },
    { cls: 'v', text: 'Planetary motion' },
  ],
  idle: 'Tap any part on either picture, or run a batch and follow the power from the motor to the beater.',
  lead: 'Two walk-throughs: how a planetary mixer turns one motor into a beater that spins and orbits at once, and the chain behind most "the motor runs but the beater doesn\'t" calls.',
  card: {
    cap: 'How to read it',
    title: 'Every part you can see is clickable',
    body: 'Hover or tap a part for what it does, how it fails, and whether your staff can check it or it needs a technician. Turn on the neglect mode to see four parts after years without care.',
  },
  scale: {
    part: 'gears',
    on: 'Neglect mode: tap the transmission gears, the planetary seal, the bowl slideways or the beater to see good next to years of hard use and no care.',
    off: 'Back to a well-kept mixer.',
  },
  negParts: ['gears', 'seal', 'slideways', 'agitator'],
  negLbl: { a: 'Good', b: 'Years later' },
  negCap: {
    gears: 'Worn, dry gear teeth. The mixer gets loud, then a key shears or a tooth breaks under a heavy dough.',
    seal: 'A dry, cracked planetary seal. It squeaks first, then lets grease and flour paste work into the planetary.',
    slideways: 'Dry, gummed slideways. The bowl lift sticks or drops, and the bowl may not reach the locked-up position the interlock needs.',
    agitator: 'A bent, chipped beater. It hits the bowl, flakes coating into food, and loads the gears with every turn.',
  },
  parts: {
    controls: {
      c: 'Controls',
      n: 'Controls and timer',
      b: 'Speed dial (stir plus three speeds), the SmartTimer with its display, and the start and stop buttons.',
      w: 'An alarm code on the display (OL1, OH1, OC, LU and others) is the motor drive protecting itself. Note the code, then cycle the power.',
    },
    hub: {
      c: 'Drive',
      n: 'Attachment hub',
      b: 'The #12 hub on the front of the head, for slicer, grater and meat grinder attachments. Driven off the planetary shaft through a bevel gear.',
      w: 'Planetary turns but the hub does not: a sheared key or a worn bevel gear. Grease at the hub: the quad ring inside it.',
    },
    bevel: {
      c: 'Drive · technician',
      n: 'Bevel gear',
      b: 'The 46-tooth bevel gear on the planetary shaft that turns the attachment hub.',
      w: 'Worn or badly meshed, it makes noise and can leave the hub dead. Part of a transmission repair.',
    },
    gears: {
      c: 'Drive · technician',
      n: 'Transmission gears',
      b: 'A worm wheel and a set of spur gears in the transmission case step the motor speed down; the planetary shaft carries a 55-tooth gear. The case holds grease, not oil.',
      w: 'Worn, dry or damaged gears are the first suspect for a noisy mixer. Rebuilds usually run $1,400 to $2,400; catching a leaking seal early usually costs $440 to $720.',
    },
    worm: {
      c: 'Drive · technician',
      n: 'Worm gear',
      b: 'A steel worm on the motor shaft, cushioned by a shock-absorber spring, that drives the worm wheel.',
      w: 'A sheared key here is one of the reasons the motor runs and the planetary does not.',
    },
    motor: {
      c: 'Drive · technician',
      n: 'Motor',
      b: 'A 1/2 horsepower three-phase motor at the back of the head, fed by the electronic motor drive in the base. Speed changes are electronic.',
      w: 'Hums but will not turn, or lacks power: supply voltage, batch size, the drive or the motor itself. Motor replacement usually $880 to $1,400.',
    },
    planetary: {
      c: 'Drive',
      n: 'Planetary',
      b: 'The round housing under the head. It turns one way while the beater shaft it carries spins on its own axis, so the beater reaches every part of the bowl.',
      w: 'Grease dripping from it: the spacer O-ring on the planetary shaft. Squeaking: the planetary seal needs a little mineral oil.',
    },
    guard: {
      c: 'Safety',
      n: 'Bowl guard',
      b: 'The wire cage around the top of the bowl. A magnet on it closes a switch; the mixer will not start or keep running with the guard open.',
      w: 'Mixer will not start: check the guard is closed in the front-center position. Never bypass the guard switch. Interlock repairs usually $260 to $440.',
    },
    agitator: {
      c: 'Bowl · staff check',
      n: 'Agitator (beater)',
      b: 'Beater, whip or dough hook on the agitator shaft. Hobart\'s maximum clearance to the bowl bottom: 1/8 inch for the B beater, 5/16 inch for the ED dough arm.',
      w: 'Must never touch the bowl. Scraping usually means the bowl is not locked up, the agitator is not seated, or the clearance needs adjusting.',
    },
    bowl: {
      c: 'Bowl',
      n: 'Bowl',
      b: 'Stainless bowl that locks onto pins on the bowl support. A magnet on the back closes the bowl switch.',
      w: 'Not locked or not fully raised: the mixer will not start. A dented bowl changes the beater clearance.',
    },
    bowlsupport: {
      c: 'Bowl',
      n: 'Bowl support',
      b: 'The arms that carry the bowl. A hand lever raises them along slideways in the column.',
      w: 'The stop screws under the apron set how high the bowl comes up, which sets the beater clearance.',
    },
    slideways: {
      c: 'Bowl · staff check',
      n: 'Slideways and lift',
      b: 'The ways the bowl support rides on, and the lift handle. Hobart calls for a thin coat of food-grade grease on them about twice a year.',
      w: 'Dry or gummed with flour paste, the lift gets stiff and the bowl may stop short of the up position the interlock needs.',
    },
    drive: {
      c: 'Controls · technician',
      n: 'Motor drive',
      b: 'The electronic drive in the base that powers the three-phase motor and watches current, voltage and its own temperature.',
      w: 'OH1 means the drive overheated: clean the vent in the bottom cover and keep the mixer away from ovens. OL1 is a motor overload, often a heavy dough on stir speed.',
    },
    ringgear: {
      c: 'Drive · technician',
      n: 'Internal ring gear',
      b: 'A 63-tooth gear with teeth on the inside, fixed in the head. The beater pinion walks around it as the planetary turns.',
      w: 'Worn or dry, it grinds and clunks once per orbit. Replaced together with the pinion.',
    },
    pinion: {
      c: 'Drive · technician',
      n: 'Beater shaft pinion',
      b: 'The small gear on top of the agitator shaft, inside the planetary. Meshing with the ring gear is what spins the beater.',
      w: 'A sheared key here is why the planetary orbits but the agitator does not turn.',
    },
    planhousing: {
      c: 'Drive',
      n: 'Planetary housing',
      b: 'The rotating body that carries the agitator shaft on its bearing and seals.',
      w: 'Wobble or play in the shaft means worn bearings. Technician job.',
    },
    seal: {
      c: 'Drive · staff check',
      n: 'Planetary seal',
      b: 'The lip seal where the planetary meets the head. It keeps flour and liquid out and grease in.',
      w: 'Hobart\'s fix for a squeak: work a little mineral oil under the lip of the seal. A torn seal is a technician repair.',
    },
    shaft: {
      c: 'Drive',
      n: 'Agitator shaft',
      b: 'Takes the beater on a bayonet pin. An upper shaft seal keeps grease in the planetary.',
      w: 'A bent shaft or worn pin makes every agitator wobble. Check it if the beater suddenly hits the bowl.',
    },
  },
  brew: [
    {
      t: `Bowl on the pins, ${t('agitator', 'beater')} on the shaft, then the ${t('bowlsupport', 'bowl support')} goes up on its ${t('slideways', 'slideways')}.`,
      sc: 'Dry, gummed slideways: the bowl stops short of the top, and the mixer refuses to start.',
      cool: ['bowl', 'bowlsupport', 'slideways'], flows: ['fLift'], view: 'mixer',
      s: 'The bowl must be locked and fully up.',
    },
    {
      t: `Close the ${t('guard', 'bowl guard')}. Its magnet and the one on the bowl close two switches; only then will the ${t('controls', 'start button')} work.`,
      cool: ['guard', 'controls'], view: 'mixer',
      s: 'Two interlocks: guard closed, bowl up and locked.',
    },
    {
      t: `The ${t('drive', 'motor drive')} in the base powers the ${t('motor', 'motor')} at the speed you picked.`,
      sc: 'A blocked vent: the drive overheats and shows OH1 halfway through a batch.',
      glow: ['drive', 'motor'], view: 'mixer',
      s: 'Speed is set electronically.',
    },
    {
      t: `The ${t('worm', 'worm gear')} on the motor shaft turns the worm wheel, and the ${t('gears', 'transmission gears')} step the speed down to the planetary shaft.`,
      sc: 'Dry, worn teeth: loud, and one heavy dough away from a sheared key.',
      glow: ['worm', 'gears'], flows: ['fDrive'], view: 'mixer',
      s: 'High speed, low torque in; low speed, high torque out.',
      ssc: 'Grease thinned out and teeth worn after years of pizza dough.',
    },
    {
      t: `A ${t('bevel', 'bevel gear')} on the same shaft turns the ${t('hub', 'attachment hub')} on the front.`,
      glow: ['bevel', 'hub'], flows: ['fHub'], view: 'mixer',
      s: 'The hub turns whenever the mixer runs.',
    },
    {
      t: `Under the head the ${t('planhousing', 'planetary')} turns, and the ${t('pinion', 'pinion')} on the beater shaft walks around the fixed ${t('ringgear', 'ring gear')}.`,
      sc: 'A dry planetary: grinding once per orbit.',
      glow: ['planhousing', 'pinion', 'ringgear'], flows: ['fRing'], view: 'planetary',
      s: 'Planetary motion: the housing orbits, the shaft spins.',
    },
    {
      t: `So the ${t('shaft', 'agitator shaft')} spins on its own axis while it orbits, and the beater reaches the whole bowl. The ${t('seal', 'planetary seal')} keeps the bowl side clean.`,
      sc: 'A dry seal squeaks; a torn one lets paste in and grease out.',
      cool: ['shaft', 'seal'], flows: ['fDown'], view: 'planetary',
      s: 'That is why the bottom of the bowl gets mixed.',
    },
    {
      t: `When the timer runs out the ${t('controls', 'timer')} stops the mixer. Open the ${t('guard', 'guard')}, lower the bowl, take off the ${t('agitator', 'beater')}.`,
      cool: ['controls', 'guard', 'agitator'], flows: ['fShaft'], view: 'mixer',
      s: 'Count-down for timed batches, count-up for continuous mixing.',
    },
  ],
  steam: [
    {
      t: `It starts with the batch: a stiff dough above the rated capacity, or mixed on the wrong speed, loads the ${t('agitator', 'agitator')} hard.`,
      cool: ['agitator', 'bowl'], view: 'mixer',
      s: 'Hobart\'s capacity chart is based on 70°F water and 12 percent flour moisture.',
    },
    {
      t: `The ${t('drive', 'motor drive')} protects the ${t('motor', 'motor')} with an OL1 overload, but a hard shock still goes straight through the gears.`,
      glow: ['drive', 'motor'], view: 'mixer',
      s: 'Electronics protect the motor, not the keys.',
    },
    {
      t: `Dry, worn ${t('gears', 'transmission gears')} and a tired ${t('worm', 'worm')} take the hit. Keys are the weak link on purpose.`,
      glow: ['gears', 'worm'], flows: ['fDrive'], view: 'mixer',
      s: 'A sheared key is cheaper than a broken gear.',
    },
    {
      t: `A key shears at the worm, the worm wheel, the planetary shaft or the ${t('pinion', 'beater pinion')}. The motor runs; the beater does not.`,
      glow: ['pinion', 'ringgear'], view: 'planetary',
      s: 'Hobart lists these exact key locations for "motor runs, planetary does not rotate".',
    },
    {
      t: `Our fix: find which key sheared and why, check the ${t('gears', 'gears')}, ${t('ringgear', 'ring gear')} and bearings for wear, regrease, and reset the ${t('agitator', 'beater clearance')}.`,
      cool: ['gears', 'agitator'], view: 'mixer',
      s: 'Replacing only the key brings the same call back.',
    },
  ],
  done: {
    brew: 'Batch done. Tap any part, or see why a mixer shears a key.',
    brewsc: 'That is years of hard use with no care. Turn the mode off to compare.',
    steam: 'Overloads and worn, dry gears cause most mixer drive calls. Tap a symptom below.',
  },
  symptoms: {
    label: 'FIG. 02 · Pick what your mixer is doing. Red is what we check first, blue is next.',
    items: {
      nostart: {
        t: 'Will not start',
        s: ['guard', 'bowl', 'bowlsupport', 'controls'],
        u: 'Guard not closed, bowl not locked or not fully up, a tripped breaker, or a flashing alarm.',
        c: 'Close the guard to the front-center position, lock and raise the bowl, check the breaker, then look at the display.',
      },
      norotate: {
        t: 'Motor runs, beater doesn\'t',
        s: ['worm', 'gears', 'pinion', 'planetary'],
        u: 'A sheared key or a broken shaft in the drive.',
        c: 'Stop using it. Running it this way grinds the broken parts further.',
      },
      noisy: {
        t: 'Loud, grinding or clunking',
        s: ['gears', 'bevel', 'ringgear', 'pinion'],
        u: 'Worn or dry gears, bevel gear, ring gear and pinion, or worn bearings.',
        c: 'Note when it happens: every orbit points at the planetary, constant at the transmission. Then call.',
      },
      alarm: {
        t: 'Stops with a code',
        s: ['drive', 'motor', 'controls'],
        u: 'OL1 overload, OH1 drive overheat, OC overcurrent, LU low voltage and others.',
        c: 'Write down the code, unplug until the display goes out, plug back in. Reduce the batch or move off stir speed for heavy dough.',
      },
      scrape: {
        t: 'Beater hits the bowl',
        s: ['agitator', 'bowl', 'bowlsupport', 'shaft'],
        u: 'Bowl not locked, agitator not seated, a bent beater or shaft, or clearance out of adjustment.',
        c: 'Stop and check the bowl is locked up and the beater is seated. A bent beater gets replaced, not straightened.',
      },
      leak: {
        t: 'Grease dripping into the bowl',
        s: ['planetary', 'seal', 'hub'],
        u: 'The spacer O-ring on the planetary shaft, the planetary seal, or the hub quad ring.',
        c: 'Do not mix food until it is fixed. Grease in the bowl means the batch is waste.',
      },
      squeak: {
        t: 'Squeaks as it turns',
        s: ['seal'],
        u: 'A dry planetary seal.',
        c: 'Hobart\'s own fix: power off, then work a little mineral oil under the lip of the seal.',
      },
    },
  },
};
