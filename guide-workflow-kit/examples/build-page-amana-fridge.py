import re
L='/services/refrigerator-repair/amana-parts-diagram/'
def ed(p,a,c,n=1):
    s=open(p).read(); assert s.count(a)==n,(p,a[:70],s.count(a)); open(p,'w').write(s.replace(a,c))
# ---- brand page
B='src/pages/brands/amana-refrigerator-repair.astro'; s=open(B).read()
DONE='Whirlpool-family engineering' in s
if DONE: pairs=[]; R=[]
pairs=[(('140','220'),('150','280')),(('200','340'),('220','380')),(('220','340'),('440','680')),(('220','360'),('260','460')),(('240','380'),('290','520')),(('200','320'),('290','520')),(('260','400'),('280','440')),(('340','500'),('380','580')),(('800','1,300'),('900','1,500'))]
for (a,b),(c,d) in pairs:
    n=0
    for sep in ['–',' – ']:
        old='$'+a+sep+'$'+b; n+=s.count(old); s=s.replace(old,'$'+c+sep+'$'+d)
    assert n>0,(a,b)
R=[("The underlying engineering is Whirlpool-platform, which means our service parts inventory covers Amana, Whirlpool, Maytag, and Roper with substantial cross-reference on common items. For LA service, that means Amana parts availability is strong and repair economics run at Whirlpool-family mass-market rates.","The underlying engineering is Whirlpool-family, so the failure patterns and the diagnostic approach are familiar ones, and repair economics run at mass-market rates."),
("We keep Whirlpool-platform parts in high stock rotation, which covers Amana, Whirlpool base, Roper, and some Maytag simultaneously, and this accelerates first-visit repair rates on portfolio calls.","Our techs carry the common Amana wear parts, which helps first-visit repair rates on portfolio calls."),
(" For repair service, parts cross-reference broadly across all four on common items.",""),
(" Our Whirlpool-platform parts inventory covers all four simultaneously on the refrigeration-cycle core items.",""),
(" Amana parts pricing runs at the lower end of the Whirlpool-family tier because Whirlpool-platform parts are high-volume stocked across multiple sibling brands.",""),
(" Whirlpool-platform parts inventory cross-reference.",""),
("""          <h3>Whirlpool chassis shared platform</h3>
          <p>Amana refrigerator platforms share Whirlpool DNA, compressors, fans, defrost components,
          gaskets, capacitors cross-reference broadly with Whirlpool base, Maytag, and Roper.</p>""","""          <h3>Whirlpool-family engineering</h3>
          <p>Whirlpool Corporation builds the current Amana lineup, so the failure patterns and the
          diagnostic approach follow the Whirlpool family. Our tech still reads the model number before quoting a part.</p>""")]
for a,c in ([] if DONE else R): assert s.count(a)==1,a[:60]; s=s.replace(a,c)
if not DONE:
  s,k=re.subn(r'        Parts cross-reference broadly across all four on refrigeration-cycle core items\..*?</p>','        Trim hardware, control panels and feature electronics differ between them, so our tech reads the\n        model number before quoting a part. See the <a href="'+L+'">Amana refrigerator parts diagram</a> for where each part sits.\n      </p>',s,flags=re.S); assert k==1
assert not re.search(r'cross-reference|parts inventory|stock rotation',s), re.findall(r'.{60}(?:cross-reference|parts inventory|stock rotation).{30}',s)
open(B,'w').write(s)
# ---- guide page
s=open('src/pages/services/refrigerator-repair/kenmore-parts-diagram.astro').read()
i=s.index('const faqs = ['); j=s.index('const schemaJsons = [')
faqs='''const faqs = [
  {
    q: "Who makes Amana refrigerators?",
    a: "Whirlpool Corporation. Amana started in Amana, Iowa, in 1934; Whirlpool bought it from Maytag Corporation and has built the lineup on Whirlpool-family platforms since. Amana is the simpler, value-priced line, and in Los Angeles the ART and ATB top-freezers are by far the most common, a lot of them in rentals."
  },
  {
    q: "What are the parts of an Amana refrigerator?",
    a: "On a top-freezer: the freezer on top with an air vent on its back wall, the cold control in the fresh-food section, shelves, crispers, door bins and door gaskets. Behind the freezer wall: the evaporator coil, the evaporator fan, the defrost heater, the defrost thermostat and the drain. At the back, behind the lower panel: the compressor with its start relay, the condenser fan, the drain pan and the condenser coil."
  },
  {
    q: "Why is my Amana fridge warm but the freezer cold?",
    a: "That split is the classic evaporator fan failure: the fan behind the freezer wall moves the cold air down into the fridge, and when it stops the freezer stays cold and the fridge warms up ($260 to $460). The other common cause is a coil iced solid because the defrost heater or thermostat failed ($440 to $680 for the heater, $260 to $400 for the thermostat)."
  },
  {
    q: "Why is my Amana refrigerator clicking and not cooling?",
    a: "A click every few minutes from the back, with the compressor not starting, is usually the start relay, $180 to $280. Clean dusty condenser coils at the same time, because a hot compressor is what wears the relay out."
  },
  {
    q: "Is it worth repairing an Amana refrigerator?",
    a: "Most Amana repairs are worth it: a start relay, a cold control, a gasket, a fan or a defrost part costs a fraction of a new fridge. The exception is the compressor on a 10-year-plus unit: at $900 to $1,500 it can approach the price of a new Amana, and our techs will say so. Our diagnostic is $89, waived when you go ahead with the repair."
  }
];

'''
s=s[:i]+faqs+s[j:]
R=[("import { kenmoreRefrigerator } from '../../../data/cutaways/kenmore-refrigerator';","import { amanaRefrigerator } from '../../../data/cutaways/amana-refrigerator';"),
('refrigerator-repair/kenmore-parts-diagram/','refrigerator-repair/amana-parts-diagram/'),('slug="refrigerator-repair/kenmore-parts-diagram"','slug="refrigerator-repair/amana-parts-diagram"'),
('eyebrow="Kenmore Bottom-Freezer Refrigerator','eyebrow="Amana Top-Freezer Refrigerator'),('title="Kenmore Refrigerator Parts Diagram"','title="Amana Refrigerator Parts Diagram"'),('heroImageTitle="Kenmore Refrigerator Parts Diagram"','heroImageTitle="Amana Refrigerator Parts Diagram"'),
('<CutawayDiagram data={kenmoreRefrigerator} />','<CutawayDiagram data={amanaRefrigerator} />'),('Kenmore refrigerator parts diagram, interactive.','Amana refrigerator parts diagram, interactive.'),
('Kenmore refrigerator parts: common questions.','Amana refrigerator parts: common questions.'),
('.cut.multi.kmr .scenes','.cut.multi.amr .scenes'),('.65fr .99fr 1.84fr','.79fr 1fr .6fr')]
for a,c in R: assert s.count(a)>=1,a; s=s.replace(a,c)
s=re.sub(r'// src/pages/services/refrigerator-repair/kenmore-parts-diagram.astro\n(//.*\n)+','''// src/pages/services/refrigerator-repair/amana-parts-diagram.astro
// Interactive guide to an Amana top-freezer refrigerator. Facts from brands/amana-refrigerator-repair and
// refrigerator-repair/amana-not-cooling; prices at the higher of our refrigerator ranges.
''',s)
s=re.sub(r'const title = ".*?";','const title = "Amana Refrigerator Parts Diagram: Interactive Cutaway";',s)
d="Tap any part of an Amana top-freezer refrigerator: evaporator fan, defrost heater, start relay, coils. Why it won't cool, and what it costs. $89 diagnostic."
assert len(d)<=160,len(d)
s=re.sub(r'const description = ".*?";','const description = "'+d+'";',s)
sch=s[s.index('const schemaJsons = ['):s.index('\n---\n')]
sch2=sch.replace('Kenmore Refrigerator','Amana Refrigerator')
sch2=re.sub(r'"description": "Kenmore refrigerator[^"]*"','"description": "Amana refrigerator diagnosis and repair across all seven Southern California counties: evaporator and condenser fans, defrost heaters and thermostats, start relays, cold controls, door gaskets, condenser cleaning and compressors on Amana top-freezer, bottom-freezer and side-by-side refrigerators. $89 residential diagnostic, applied toward repair."',sch2)
assert 'Kenmore' not in sch2
s=s.replace(sch,sch2)
s=re.sub(r'subtitle="[^"]*"','subtitle="An Amana top-freezer refrigerator as photo cutaways you can click: both doors open, the freezer with its back panel off, and the machine compartment. Every part, why it runs but stays warm, and when a repair is worth it."',s,count=1)
s=re.sub(r'imageAlt="[^"]*"','imageAlt="Technician standing at a white top-freezer refrigerator with the fresh-food door open, looking at the shelves"',s,count=1)
s=re.sub(r'<p class="cut-note">.*?</p>','<p class="cut-note">The three pictures were built for this guide, not taken from a factory drawing. Where the fan, the relay and the drain sit changes with the model and the year; what each part does does not.</p>',s,count=1,flags=re.S)
s=re.sub(r'<p><strong>Run it\.</strong>.*?</p>',"<p><strong>Run it.</strong> Start, cool the coil, move the air down, shed heat, defrost. The words in red are parts: hover one and a line points to it. Blue is cold air and melt water, the dotted orange line is heat leaving at the back. Or press <em>Not cooling</em> to walk the checks in the order our techs do them.</p>",s,count=1,flags=re.S)
s=re.sub(r'<p><strong>Switch on years later\.</strong>.*?</p>','<p><strong>Switch on years later.</strong> The same steps describe an Amana after years without a coil cleaning, often in a rental where the doors get slammed, and four parts get a photo of good next to worn.</p>',s,count=1,flags=re.S)
def sect(num,new):
    global s
    m=re.search(r'<!-- '+num+r' [^>]*-->.*?</section>',s,re.S); assert m,num
    s=s[:m.start()]+new+s[m.end():]
sect('01','''<!-- 01 SHORT ANSWER -->
<section class="section">
  <div class="container narrow">
    <p class="section-number">01 · The short version</p>
    <h2 class="section-title">A compressor, a cold coil, a fan and a defrost.</h2>
    <p><strong>A start relay kicks on the compressor, which sends refrigerant to a coil behind the freezer wall. A small fan blows air across that coil into the freezer and down through a vent into the fresh-food section, where the cold control sets how hard it all works. The heat comes out through the condenser at the back. A few times a day a heater melts the frost off the coil and the water runs to a pan over the compressor.</strong></p>
    <p>This guide shows the ART and ATB top-freezer, the Amana we see most in Los Angeles. On a computer you see the three pictures side by side; on a phone switch between them with the buttons above the picture.</p>
  </div>
</section>''')
sect('04','''<!-- 04 TABLE -->
<section class="section">
  <div class="container narrow">
    <p class="section-number">04 · What it costs</p>
    <h2 class="section-title">What each part on the diagram usually costs.</h2>
    <div class="table-wrap">
      <table class="parts-table">
        <thead><tr><th>Part on the diagram</th><th>Usual symptom</th><th>Typical repair</th></tr></thead>
        <tbody>
          <tr><td>Condenser coil</td><td>Runs all the time, warm</td><td>$150 to $280 clean and check</td></tr>
          <tr><td>Start relay</td><td>Clicking, no cooling</td><td>$180 to $280</td></tr>
          <tr><td>Cold control</td><td>Too warm or freezing food</td><td>$180 to $280</td></tr>
          <tr><td>Door gasket</td><td>Sweating, runs constantly</td><td>$220 to $380</td></tr>
          <tr><td>Evaporator fan</td><td>Freezer cold, fridge warm</td><td>$260 to $460</td></tr>
          <tr><td>Defrost thermostat</td><td>Frost on the freezer wall</td><td>$260 to $400</td></tr>
          <tr><td>Defrost heater</td><td>Coil iced solid</td><td>$440 to $680</td></tr>
          <tr><td>Condenser fan</td><td>Hot compressor, warm fridge</td><td>$290 to $520</td></tr>
          <tr><td>Compressor</td><td>Nothing starts, relay is good</td><td>$900 to $1,500</td></tr>
        </tbody>
      </table>
    </div>
    <p>Our diagnostic is $89, waived when you go ahead with the repair.</p>
  </div>
</section>''')
sect('05','''<!-- 05 VALUE -->
<section class="section section-gray">
  <div class="container narrow">
    <p class="section-number">05 · Repair or replace</p>
    <h2 class="section-title">On a value fridge, the math is simple.</h2>
    <p>A new Amana top-freezer is not expensive, so our techs do the math with you. A relay, a cold control, a gasket, a fan or a defrost part almost always makes sense. A compressor on a 10-year-plus unit often doesn't, and we say so before anyone orders a part.</p>
    <p>The most common no-cool causes are also the cheapest: dusty coils and a tired start relay. More on our <a href="/services/refrigerator-repair/amana-not-cooling/">Amana refrigerator not cooling</a> page.</p>
  </div>
</section>''')
sect('06','''<!-- 06 YEARS -->
<section class="section">
  <div class="container narrow">
    <p class="section-number">06 · What years of use look like</p>
    <h2 class="section-title">Four places wear shows first.</h2>
    <div class="cause-block">
      <h3>The door gasket</h3>
      <p>Torn and flattened, often by 6 to 8 years in a rental. Warm air leaks in.</p>
    </div>
    <div class="cause-block">
      <h3>The condenser coil</h3>
      <p>Matted with dust and pet hair. The compressor runs hot.</p>
    </div>
    <div class="cause-block">
      <h3>The evaporator</h3>
      <p>Iced solid when the defrost stops. No air gets through.</p>
    </div>
    <div class="cause-block">
      <h3>The evaporator fan</h3>
      <p>A blade frozen in ice. Cold freezer, warm fridge.</p>
    </div>
  </div>
</section>''')
sect('07','''<!-- 07 SAFE CHECKS -->
<section class="section section-gray">
  <div class="container narrow">
    <p class="section-number">07 · What you can check</p>
    <h2 class="section-title">Before you call, and what to leave alone.</h2>
    <p>Fair game: a bumped cold control dial, a vent blocked by food, a gasket that won't hold a dollar bill, and the coils: unplug the fridge, take off the toe grille or the back panel and vacuum them. Listen for the fan with the freezer door open.</p>
    <p class="callout"><strong>Unplug the refrigerator before you touch the back, and leave the relay, the compressor and anything with refrigerant to a technician.</strong></p>
  </div>
</section>''')
sect('08','''<!-- 08 TYPICAL CALL -->
<section class="section">
  <div class="container narrow">
    <p class="section-number">08 · A typical call</p>
    <h2 class="section-title">"The freezer's fine but the milk is warm."</h2>
    <p>Our tech opens the freezer and listens. No fan noise and a coil covered in frost usually means the defrost stopped and the fan froze; a silent fan with a clean coil means the fan itself. Either way we check the coils at the back on the same visit, and you get the price before any part goes in.</p>
  </div>
</section>''')
sect('09','''<!-- 09 WHEN TO CALL -->
<section class="section section-gray">
  <div class="container narrow">
    <p class="section-number">09 · When the diagram is not enough</p>
    <h2 class="section-title">Where your checks stop.</h2>
    <p>The dial, the vents, the gasket and the coils are yours. Stop at the freezer back panel and the compressor.</p>
    <p>That is where our techs come in. <strong>$89 diagnostic, waived with the repair.</strong> Same-day across Southern California in most cases. More on <a href="/brands/amana-refrigerator-repair/">Amana refrigerator repair</a>, an <a href="/services/refrigerator-repair/amana-not-cooling/">Amana that won't cool</a>, or our <a href="/services/refrigerator-repair/">refrigerator repair</a> page. <a href="/book/">Book online</a> or call {phone}.</p>
  </div>
</section>''')
body=s[s.index('<Layout'):]
bad=[l for l in body.split('\n') if 'Kenmore' in l or 'kenmore' in l or 'prefix' in l]
assert not bad, bad[:3]
open('src/pages/services/refrigerator-repair/amana-parts-diagram.astro','w').write(s)
ed('src/pages/services/refrigerator-repair.astro','      <li>Interactive cutaway: <a href="/services/refrigerator-repair/kenmore-parts-diagram/">Kenmore bottom-freezer refrigerator parts diagram</a></li>\n','      <li>Interactive cutaway: <a href="/services/refrigerator-repair/kenmore-parts-diagram/">Kenmore bottom-freezer refrigerator parts diagram</a></li>\n      <li>Interactive cutaway: <a href="'+L+'">Amana top-freezer refrigerator parts diagram</a></li>\n')
ed('src/pages/brands/amana.astro','        <li><a href="/brands/amana-refrigerator-repair/">Amana Refrigerator Repair</a></li>\n','        <li><a href="/brands/amana-refrigerator-repair/">Amana Refrigerator Repair</a></li>\n        <li><a href="'+L+'">Amana Refrigerator Parts Diagram</a></li>\n')
ed('src/pages/services/refrigerator-repair/amana-not-cooling.astro','<p>More help: the general <a href="/services/refrigerator-repair/not-cooling/">refrigerator not cooling</a> guide,','<p>More help: the <a href="'+L+'">Amana refrigerator parts diagram</a>, the general <a href="/services/refrigerator-repair/not-cooling/">refrigerator not cooling</a> guide,')
for n in ['whirlpool','maytag','kenmore']:
    q='src/pages/services/refrigerator-repair/'+n+'-parts-diagram.astro'; t=open(q).read(); k=t.index(' <a href="/book/">Book online</a> or call {phone}.')
    if 'Also: ' in t[k-500:k]:
        k2=t.rindex('.',0,k); t=t[:k2]+', <a href="'+L+'">Amana refrigerator</a>'+t[k2:]
    else:
        t=t[:k]+' Also: <a href="'+L+'">Amana refrigerator</a>.'+t[k:]
    open(q,'w').write(t)
ed('src/data/article-pages.ts',"  '/services/dishwasher-repair/kenmore-parts-diagram/',\n","  '/services/dishwasher-repair/kenmore-parts-diagram/',\n  '"+L+"',\n")
ed('scripts/check-quote-sheet.mjs',"  check('dist contains the expected 1078 rendered pages', real.length === 1078,","  // → 1079 /services/refrigerator-repair/amana-parts-diagram/ interactive cutaway guide (2026-12-23).\n  check('dist contains the expected 1079 rendered pages', real.length === 1079,")
