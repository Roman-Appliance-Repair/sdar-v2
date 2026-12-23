import re
P='src/pages/services/washer-repair/'
def ed(p,a,c):
    s=open(p).read(); assert s.count(a)==1,(p,a[:70],s.count(a)); open(p,'w').write(s.replace(a,c))
s=open('src/pages/services/dryer-repair/kenmore-parts-diagram.astro').read()
i=s.index('const faqs = ['); j=s.index('const schemaJsons = [')
faqs='''const faqs = [
  {
    q: "Who makes Kenmore washers?",
    a: "Kenmore is Sears' house brand; the washers are built by other manufacturers. The first three digits of the model number say who: 110 is Whirlpool, which made most Kenmore top-loaders; 796 or 795 is LG, which made many Kenmore front-loaders; 592 is Samsung; 417 is Frigidaire (Electrolux); 363 is GE. A 110 Kenmore takes Whirlpool parts, a 796 takes LG parts."
  },
  {
    q: "What are the parts of a Kenmore washer?",
    a: "On a top-loader: the lid and lid lock, the wash basket with an agitator or impeller, the softener and bleach dispensers, and underneath the drive motor, belt, gearcase, shift actuator, suspension rods and drain pump. On a front-loader: the door, door hook and lock, the rubber door boot, the drum on its rear bearing, the detergent drawer, and the drain pump with its filter behind a small door at the bottom front. Both have an inlet valve and a control board."
  },
  {
    q: "Why won't my Kenmore washer drain?",
    a: "On a front-loader, clean the drain pump filter at the bottom front first: it clears about half of drain faults without a part. Put towels down, the water comes out fast. Then check the drain hose behind the washer for a kink. If both are clear and it still won't drain, the pump is jammed or failed, $380 to $540. On a 110 Whirlpool-built Kenmore the code is F9E1."
  },
  {
    q: "Why won't my Kenmore top-loader spin?",
    a: "The most common top-load call is the lid lock: the washer won't spin until the lid locks, and a failed lock shows as F5E1 to F5E3 or just a washer that sits there, $260 to $440. If the lid locks and it still won't spin, our techs check the shift actuator, the belt and the drive motor ($340 to $620)."
  },
  {
    q: "What does Kenmore washer repair cost?",
    a: "Our diagnostic is $89, waived when you go ahead with the repair. Typical ranges: lid or door lock $260 to $440, inlet valve $260 to $380, door boot $285 to $425, drain pump $380 to $540, drive motor $340 to $620, suspension rods $440 to $640, drum bearing and seal $585 to $880, control board $580 to $880."
  }
];

'''
s=s[:i]+faqs+s[j:]
R=[("import { kenmoreDryer } from '../../../data/cutaways/kenmore-dryer';","import { kenmoreWasher } from '../../../data/cutaways/kenmore-washer';"),
('dryer-repair/kenmore-parts-diagram/','washer-repair/kenmore-parts-diagram/'),('slug="dryer-repair/kenmore-parts-diagram"','slug="washer-repair/kenmore-parts-diagram"'),
('eyebrow="Kenmore Dryer','eyebrow="Kenmore Washer'),('title="Kenmore Dryer Parts Diagram"','title="Kenmore Washer Parts Diagram"'),('heroImageTitle="Kenmore Dryer Parts Diagram"','heroImageTitle="Kenmore Washer Parts Diagram"'),
('<CutawayDiagram data={kenmoreDryer} />','<CutawayDiagram data={kenmoreWasher} />'),('Kenmore dryer parts diagram, interactive.','Kenmore washer parts diagram, interactive.'),
('Kenmore dryer parts: common questions.','Kenmore washer parts: common questions.'),
('.cut.multi.kmd .scenes','.cut.multi.kmw .scenes'),('1.06fr 1.11fr 2.76fr','.99fr 1fr .94fr')]
for a,c in R: assert s.count(a)>=1,a; s=s.replace(a,c)
s=re.sub(r'// src/pages/services/dryer-repair/kenmore-parts-diagram.astro\n(//.*\n)+','''// src/pages/services/washer-repair/kenmore-parts-diagram.astro
// Interactive guide to a Kenmore washer (top-load, its drive, front-load). Target (Ahrefs US, 2026-12): kenmore
// washer parts diagram 80. Facts and prices from the Whirlpool, Maytag and LG washer guides.
''',s)
s=re.sub(r'const title = ".*?";','const title = "Kenmore Washer Parts Diagram: Interactive Cutaway";',s)
d="Tap any part of a Kenmore washer, top-load or front-load: lid lock, drain pump, filter, belt, gearcase, door boot. Why it won't drain, and who built yours. $89 diagnostic."
d=d.replace(', top-load or front-load','')
assert len(d)<=160,len(d)
s=re.sub(r'const description = ".*?";','const description = "'+d+'";',s)
sch=s[s.index('const schemaJsons = ['):s.index('\n---\n')]
sch2=sch.replace('Kenmore Dryer Parts Diagram','Kenmore Washer Parts Diagram').replace('"Kenmore Dryer Repair"','"Kenmore Washer Repair"').replace('Dryer Repair','Washer Repair').replace('/services/dryer-repair/','/services/washer-repair/')
sch2=re.sub(r'"name": "Kenmore[^"]*Diagnosis[^"]*"','"name": "Kenmore Washer Diagnosis and Repair"',sch2)
sch2=re.sub(r'"description": "[^"]*Kenmore dryer[^"]*"','"description": "Kenmore washer diagnosis and repair across all seven Southern California counties: lid and door locks, drain pumps and filters, inlet valves, door boots, drive motors, belts, gearcases, suspension and control boards on Whirlpool-, LG-, Samsung-, Frigidaire- and GE-built Kenmore top-load and front-load washers. $89 residential diagnostic, applied toward repair."',sch2)
s=s.replace(sch,sch2)
assert 'ryer' not in sch2, [l for l in sch2.split('\n') if 'ryer' in l][:3]
s=re.sub(r'subtitle="[^"]*"','subtitle="A Kenmore washer as photo cutaways you can click: a top-loader with the lid open, its drive from underneath, and a front-loader with the door open. Every part, why it won\'t drain or spin, and how the model number tells you who built it."',s,count=1)
s=re.sub(r'imageAlt="[^"]*"','imageAlt="Technician standing at a white top-loading washer with the lid open, looking inside"',s,count=1)
s=re.sub(r'<p class="cut-note">.*?</p>','<p class="cut-note">The three pictures were built for this guide, not taken from a factory drawing. Where the pump, the lock and the motor sit changes with who built your Kenmore and with the year; what each part does does not.</p>',s,count=1,flags=re.S)
s=re.sub(r'<p><strong>Run a load\.</strong>.*?</p>',"<p><strong>Run a load.</strong> Lock, fill, wash, drain, spin, on a top-loader and then a front-loader. The words in red are parts: hover one and a line points to it. Blue is water, orange is the drive. Or press <em>Won't drain</em> to walk the checks in the order our techs do them.</p>",s,count=1,flags=re.S)
s=re.sub(r'<p><strong>Switch on years later\.</strong>.*?</p>','<p><strong>Switch on years later.</strong> The same steps describe a Kenmore after years of heavy loads, too much detergent and socks that went missing, and four parts get a photo of good next to worn.</p>',s,count=1,flags=re.S)
def sect(num,new):
    global s
    m=re.search(r'<!-- '+num+r' [^>]*-->.*?</section>',s,re.S); assert m,num
    s=s[:m.start()]+new+s[m.end():]
sect('01','''<!-- 01 SHORT ANSWER -->
<section class="section">
  <div class="container narrow">
    <p class="section-number">01 · The short version</p>
    <h2 class="section-title">A lock, a tub, a drive and a drain.</h2>
    <p><strong>A washer won't run until the lid or door locks. Then the inlet valve fills the tub, a motor drives the agitator or the drum, and a drain pump empties it before the spin. On a top-loader the motor turns a gearcase through a belt and a shift actuator switches it between wash and spin; on a front-loader the drum spins on a bearing at the back and the water leaves through a filter at the bottom front.</strong></p>
    <p>Kenmore doesn't build washers. Sears badges ones made by Whirlpool, LG, Samsung, Frigidaire and GE, so the parts follow the maker. On a computer you see the three pictures side by side; on a phone switch between them with the buttons above the picture.</p>
  </div>
</section>''')
sect('04','''<!-- 04 TABLE -->
<section class="section">
  <div class="container narrow">
    <p class="section-number">04 · Who built it</p>
    <h2 class="section-title">The first three digits of the model number.</h2>
    <p>The model sticker is under the lid, on the door frame or on the back. The digits before the period say who made your Kenmore, and the parts follow that maker.</p>
    <div class="table-wrap">
      <table class="parts-table">
        <thead><tr><th>Model starts with</th><th>Built by</th><th>Same parts as</th></tr></thead>
        <tbody>
          <tr><td>110</td><td>Whirlpool</td><td><a href="/services/washer-repair/maytag-parts-diagram/">Maytag / Whirlpool top-load diagram</a></td></tr>
          <tr><td>796, 795</td><td>LG</td><td><a href="/services/washer-repair/lg-parts-diagram/">LG diagram</a></td></tr>
          <tr><td>592</td><td>Samsung</td><td><a href="/services/washer-repair/samsung-parts-diagram/">Samsung diagram</a></td></tr>
          <tr><td>417</td><td>Frigidaire (Electrolux)</td><td><a href="/services/washer-repair/">washer repair</a></td></tr>
          <tr><td>363</td><td>GE</td><td><a href="/services/washer-repair/ge-parts-diagram/">GE diagram</a></td></tr>
        </tbody>
      </table>
    </div>
    <p>Typical repairs: lid or door lock $260 to $440, inlet valve $260 to $380, door boot $285 to $425, drain pump $380 to $540, drive motor $340 to $620, suspension rods $440 to $640, bearing and seal $585 to $880, control board $580 to $880. Our diagnostic is $89, waived when you go ahead with the repair.</p>
  </div>
</section>''')
sect('05','''<!-- 05 DRAIN -->
<section class="section section-gray">
  <div class="container narrow">
    <p class="section-number">05 · Won't drain</p>
    <h2 class="section-title">Clean the filter before anyone orders a pump.</h2>
    <p>On a front-loader, the drain pump filter behind the small door at the bottom front catches coins, hair ties and lint before they reach the pump. Cleaning it clears about half of drain faults without a part. Put towels and a shallow pan down first; the water comes out fast.</p>
    <p>Still won't drain on a clean filter and a straight hose means the pump, $380 to $540. Top-loaders usually have no filter you can reach, so a sock in the pump is a service call. More on our <a href="/services/washer-repair/not-draining/">washer not draining</a> page.</p>
  </div>
</section>''')
sect('06','''<!-- 06 YEARS -->
<section class="section">
  <div class="container narrow">
    <p class="section-number">06 · What years of use look like</p>
    <h2 class="section-title">Four places wear shows first.</h2>
    <div class="cause-block">
      <h3>The door boot</h3>
      <p>Mold and lint in the bottom fold, then a tear. It leaks at the door.</p>
    </div>
    <div class="cause-block">
      <h3>The drain filter</h3>
      <p>Packed with lint and coins. The washer stops draining.</p>
    </div>
    <div class="cause-block">
      <h3>The detergent drawer</h3>
      <p>Caked with gel and mold from too much soap.</p>
    </div>
    <div class="cause-block">
      <h3>The drain pump</h3>
      <p>A sock around the impeller. It hums and nothing moves.</p>
    </div>
  </div>
</section>''')
sect('07','''<!-- 07 SAFE CHECKS -->
<section class="section section-gray">
  <div class="container narrow">
    <p class="section-number">07 · What you can check</p>
    <h2 class="section-title">Before you call, and what to leave alone.</h2>
    <p>Fair game: the breaker and the outlet, both water taps open, the hose screens, a kink in the drain hose, the front-load drain filter, wiping the door boot fold, rinsing the detergent drawer, levelling the feet and redistributing a lopsided load.</p>
    <p class="callout"><strong>Unplug the washer before you reach under it or open the filter, and leave the panels, the pump and the wiring to a technician.</strong></p>
  </div>
</section>''')
sect('08','''<!-- 08 TYPICAL CALL -->
<section class="section">
  <div class="container narrow">
    <p class="section-number">08 · A typical call</p>
    <h2 class="section-title">"It's full of water and won't spin."</h2>
    <p>Our tech reads the model sticker first, because a 110 Kenmore and a 796 Kenmore come apart differently. On a front-loader we drain it through the filter and usually find what stopped the pump; on a top-loader we check the lid lock, then the pump. We check before quoting, so you pay for the part that failed.</p>
  </div>
</section>''')
sect('09','''<!-- 09 WHEN TO CALL -->
<section class="section section-gray">
  <div class="container narrow">
    <p class="section-number">09 · When the diagram is not enough</p>
    <h2 class="section-title">Where your checks stop.</h2>
    <p>The taps, the hoses, the filter, the door boot, the drawer and the feet are yours. Stop at the panels.</p>
    <p>That is where our techs come in. <strong>$89 diagnostic, waived with the repair.</strong> Same-day across Southern California in most cases. More on <a href="/brands/kenmore/">Kenmore repair</a>, a washer that is <a href="/services/washer-repair/not-draining/">not draining</a> or <a href="/services/washer-repair/wont-spin/">won't spin</a>, the <a href="/services/dryer-repair/kenmore-parts-diagram/">Kenmore dryer diagram</a>, or our <a href="/services/washer-repair/">washer repair</a> page. <a href="/book/">Book online</a> or call {phone}.</p>
  </div>
</section>''')
body=s[s.index('<Layout'):]
bad=[l for l in body.split('\n') if re.search(r'[Dd]ryer',l) and 'dryer-repair/kenmore-parts-diagram' not in l]
assert not bad, bad[:3]
open(P+'kenmore-parts-diagram.astro','w').write(s)
L='/services/washer-repair/kenmore-parts-diagram/'
ed('src/pages/services/washer-repair.astro','      <a href="/services/washer-repair/amana-parts-diagram/">Amana top-load washer parts diagram (interactive)</a>\n','      <a href="/services/washer-repair/amana-parts-diagram/">Amana top-load washer parts diagram (interactive)</a>\n      <a href="'+L+'">Kenmore washer parts diagram (interactive)</a>\n')
ed('src/pages/brands/kenmore.astro','''        <p>Interactive cutaway of a Kenmore dryer: door switch, belt and rollers, gas burner, model prefix.</p>
      </a>''','''        <p>Interactive cutaway of a Kenmore dryer: door switch, belt and rollers, gas burner, model prefix.</p>
      </a>
      <a href="'''+L+'''" class="cat-card-link">
        <h3>Kenmore washer parts diagram →</h3>
        <p>Interactive cutaway of a Kenmore top-loader and front-loader: lid lock, drain pump and filter, drive, door boot.</p>
      </a>''')
for n in ['whirlpool','maytag','lg','amana']:
    p=P+n+'-parts-diagram.astro'; t=open(p).read(); k=t.index(' <a href="/book/">Book online</a> or call {phone}.')
    if 'Also: ' in t[k-400:k]:
        k2=t.rindex('.',0,k); t=t[:k2]+', <a href="'+L+'">Kenmore washer</a>'+t[k2:]
    else:
        t=t[:k]+' Also: <a href="'+L+'">Kenmore washer</a>.'+t[k:]
    open(p,'w').write(t)
p='src/pages/services/dryer-repair/kenmore-parts-diagram.astro'; t=open(p).read()
a='More on <a href="/brands/kenmore/">Kenmore repair</a>, '; assert t.count(a)==1
t=t.replace(a,'More on <a href="/brands/kenmore/">Kenmore repair</a>, the <a href="'+L+'">Kenmore washer diagram</a>, '); open(p,'w').write(t)
ed('src/data/article-pages.ts',"  '/services/range-repair/whirlpool-parts-diagram/',\n","  '/services/range-repair/whirlpool-parts-diagram/',\n  '"+L+"',\n")
ed('scripts/check-quote-sheet.mjs',"  check('dist contains the expected 1076 rendered pages', real.length === 1076,","  // → 1077 /services/washer-repair/kenmore-parts-diagram/ interactive cutaway guide (2026-12-23).\n  check('dist contains the expected 1077 rendered pages', real.length === 1077,")
