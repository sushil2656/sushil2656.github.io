/* Kapitel 9: Zusammen leben. Original material written for this site. */
(window.KAP = window.KAP || {})[9] = {
n: 9, title: 'Zusammen leben', en: 'Living together', hours: 10,
intro: 'In diesem Kapitel geht es ums Wohnen: das Haus, die Nachbarn, den Umzug und Haustiere. Du beschwerst dich höflich, entschuldigst dich und bittest um etwas. Du erzählst, was früher war, und schreibst eine kleine Geschichte. In der Grammatik lernst du höfliche Bitten mit könnte, den Unterschied zwischen als und wenn und wichtige Verben im Präteritum: ging, kam, fand.',
goals: [
 ['meine Wohnung und mein Haus beschreiben', 'describe my flat and my building'],
 ['sich höflich beschweren', 'complain politely'],
 ['sich entschuldigen und auf eine Entschuldigung reagieren', 'apologise and react to an apology'],
 ['höflich um etwas bitten: Könnten Sie bitte …?', 'ask for something politely: Could you please …?'],
 ['von früher erzählen: Als ich klein war, …', 'talk about the past: When I was little, …'],
 ['einen Erfahrungsbericht verstehen', 'understand a report about an experience'],
 ['über Haustiere sprechen', 'talk about pets'],
 ['eine Geschichte schreiben', 'write a story'],
 ['den Satzakzent richtig setzen', 'put the sentence stress in the right place']
],
culture: { title: 'Landeskunde: Hausordnung und Haustiere', html:
 '<p>In vielen Häusern in Deutschland gibt es eine <b>Hausordnung</b>. Dort steht zum Beispiel, wann es ruhig sein soll. Die <b>Nachtruhe</b> dauert meistens von 22 bis 6 Uhr, und der Sonntag ist <b>Ruhetag</b>. Dann sollte man nicht bohren und nicht laut sein. In manchen Häusern putzen die Mieter abwechselnd die Treppe, in Baden-Württemberg heißt das oft <b>Kehrwoche</b>. Und wenn man eine Party macht, hängt man vorher einen Zettel ins Treppenhaus. Das finden die Nachbarn freundlich.</p>' +
 '<p>Wichtig ist auch der <b>Müll</b>: Papier, Bio, Plastik, Glas und Restmüll kommen in verschiedene Tonnen oder Container. Flaschen mit <b>Pfand</b> bringt man zurück in den Supermarkt und bekommt 8 bis 25 Cent.</p>' +
 '<p>Die Deutschen lieben <b>Haustiere</b>: In fast jedem zweiten Haushalt lebt ein Tier. Am beliebtesten sind Katzen, danach kommen Hunde. Für einen Hund bezahlt man in den meisten Städten <b>Hundesteuer</b>. In einer Mietwohnung sollte man vorher den Vermieter fragen, wenn man einen Hund oder eine Katze haben möchte. Kleine Tiere wie Hamster oder Fische sind normalerweise erlaubt.</p>' },

vocab: [
 // Haus und Wohnung
 {id:'k9-001', de:'der Mieter / die Mieterin', pl:'die Mieter', en:'tenant', ex:'Die neuen Mieter sind sehr nett.', g:'Haus und Wohnung'},
 {id:'k9-002', de:'der Vermieter / die Vermieterin', pl:'die Vermieter', en:'landlord, landlady', ex:'Ich muss den Vermieter fragen.', g:'Haus und Wohnung'},
 {id:'k9-003', de:'die Miete', pl:'die Mieten', en:'rent', ex:'Die Miete ist in München sehr hoch.', g:'Haus und Wohnung'},
 {id:'k9-004', de:'mieten', f:'hat gemietet', en:'to rent', ex:'Wir haben eine kleine Wohnung gemietet.', g:'Haus und Wohnung'},
 {id:'k9-005', de:'das Erdgeschoss', pl:'die Erdgeschosse', en:'ground floor', ex:'Im Erdgeschoss wohnt eine Familie.', g:'Haus und Wohnung'},
 {id:'k9-006', de:'der Stock', en:'floor, storey', ex:'Wir wohnen im dritten Stock.', g:'Haus und Wohnung'},
 {id:'k9-007', de:'der Aufzug', pl:'die Aufzüge', en:'lift, elevator', ex:'Der Aufzug ist schon wieder kaputt.', g:'Haus und Wohnung'},
 {id:'k9-008', de:'das Treppenhaus', pl:'die Treppenhäuser', en:'stairwell', ex:'Im Treppenhaus steht ein Kinderwagen.', g:'Haus und Wohnung'},
 {id:'k9-009', de:'der Keller', pl:'die Keller', en:'cellar, basement', ex:'Die Waschmaschine steht im Keller.', g:'Haus und Wohnung'},
 {id:'k9-010', de:'der Hof', pl:'die Höfe', en:'courtyard; farm', ex:'Die Fahrräder stehen im Hof.', g:'Haus und Wohnung'},
 {id:'k9-011', de:'der Balkon', pl:'die Balkone', en:'balcony', ex:'Auf dem Balkon wachsen Tomaten.', g:'Haus und Wohnung'},
 {id:'k9-012', de:'der Müll', en:'rubbish, waste', ex:'Kannst du bitte den Müll runterbringen?', g:'Haus und Wohnung'},
 {id:'k9-013', de:'trennen', f:'hat getrennt', en:'to separate', ex:'In Deutschland trennt man den Müll.', g:'Haus und Wohnung'},
 {id:'k9-014', de:'das Möbelstück', pl:'die Möbelstücke', en:'piece of furniture (die Möbel = furniture)', ex:'Unsere Möbel sind schon alt.', g:'Haus und Wohnung'},
 // Umzug
 {id:'k9-015', de:'der Umzug', pl:'die Umzüge', en:'move (to a new home)', ex:'Hilfst du mir beim Umzug?', g:'Umzug'},
 {id:'k9-016', de:'umziehen', f:'ist umgezogen', en:'to move (house)', ex:'Wir sind letzten Monat umgezogen.', g:'Umzug'},
 {id:'k9-017', de:'einziehen', f:'ist eingezogen', en:'to move in', ex:'Am ersten Mai ziehen wir ein.', g:'Umzug'},
 {id:'k9-018', de:'ausziehen', f:'ist ausgezogen', en:'to move out', ex:'Mit 19 bin ich von zu Hause ausgezogen.', g:'Umzug'},
 {id:'k9-019', de:'der Karton', pl:'die Kartons', en:'cardboard box', ex:'In diesem Karton sind Bücher.', g:'Umzug'},
 {id:'k9-020', de:'packen', f:'hat gepackt', en:'to pack', ex:'Hast du schon alles gepackt?', g:'Umzug'},
 {id:'k9-021', de:'tragen', f:'er trägt, hat getragen', en:'to carry; to wear', ex:'Jonas trägt den Tisch in den dritten Stock.', g:'Umzug'},
 {id:'k9-022', de:'schwer', en:'heavy; difficult', ex:'Der Karton ist zu schwer für mich.', g:'Umzug'},
 // Nachbarn und Konflikte
 {id:'k9-023', de:'der Nachbar / die Nachbarin', pl:'die Nachbarn', en:'neighbour', ex:'Kennst du deine Nachbarn?', g:'Nachbarn und Konflikte'},
 {id:'k9-024', de:'sich beschweren (über + Akk.)', f:'hat sich beschwert', en:'to complain (about)', ex:'Die Nachbarin hat sich über die Musik beschwert.', g:'Nachbarn und Konflikte'},
 {id:'k9-025', de:'die Beschwerde', pl:'die Beschwerden', en:'complaint', ex:'Es gab schon drei Beschwerden.', g:'Nachbarn und Konflikte'},
 {id:'k9-026', de:'sich entschuldigen (für + Akk.)', f:'hat sich entschuldigt', en:'to apologise (for)', ex:'Ich möchte mich für den Lärm entschuldigen.', g:'Nachbarn und Konflikte'},
 {id:'k9-027', de:'die Entschuldigung', pl:'die Entschuldigungen', en:'apology; excuse me', ex:'Entschuldigung, das wollte ich nicht.', g:'Nachbarn und Konflikte'},
 {id:'k9-028', de:'der Lärm', en:'noise', ex:'Bei diesem Lärm kann ich nicht schlafen.', g:'Nachbarn und Konflikte'},
 {id:'k9-029', de:'laut', en:'loud, noisy', ex:'Könnten Sie die Musik leiser machen? Sie ist zu laut.', g:'Nachbarn und Konflikte'},
 {id:'k9-030', de:'leise', en:'quiet, soft', ex:'Bitte sprecht leise!', g:'Nachbarn und Konflikte'},
 {id:'k9-031', de:'stören', f:'hat gestört', en:'to disturb', ex:'Störe ich dich gerade?', g:'Nachbarn und Konflikte'},
 {id:'k9-032', de:'der Streit', en:'argument, quarrel', ex:'Gestern gab es Streit im Haus.', g:'Nachbarn und Konflikte'},
 {id:'k9-033', de:'sich ärgern (über + Akk.)', f:'hat sich geärgert', en:'to be annoyed (about)', ex:'Ich habe mich über den Lärm geärgert.', g:'Nachbarn und Konflikte'},
 {id:'k9-034', de:'die Rücksicht', en:'consideration', ex:'Nehmen Sie bitte Rücksicht auf die Nachbarn!', g:'Nachbarn und Konflikte'},
 {id:'k9-035', de:'die Bitte', pl:'die Bitten', en:'request', ex:'Ich habe eine Bitte an Sie.', g:'Nachbarn und Konflikte'},
 {id:'k9-036', de:'aufpassen (auf + Akk.)', f:'hat aufgepasst', en:'to look after; to pay attention (to)', ex:'Könntest du auf meine Katze aufpassen?', g:'Nachbarn und Konflikte'},
 {id:'k9-037', de:'gießen', f:'hat gegossen', en:'to water (plants); to pour', ex:'Meine Nachbarin gießt meine Blumen.', g:'Nachbarn und Konflikte'},
 {id:'k9-038', de:'in Ordnung', en:'all right, okay', ex:'Kein Problem, das ist in Ordnung.', g:'Nachbarn und Konflikte'},
 // Tiere
 {id:'k9-039', de:'das Haustier', pl:'die Haustiere', en:'pet', ex:'Haben Sie ein Haustier?', g:'Tiere'},
 {id:'k9-040', de:'die Katze', pl:'die Katzen', en:'cat', ex:'Die Katze schläft auf dem Sofa.', g:'Tiere'},
 {id:'k9-041', de:'der Hund', pl:'die Hunde', en:'dog', ex:'Der Hund muss dreimal am Tag raus.', g:'Tiere'},
 {id:'k9-042', de:'der Vogel', pl:'die Vögel', en:'bird', ex:'Morgens singen die Vögel.', g:'Tiere'},
 {id:'k9-043', de:'füttern', f:'hat gefüttert', en:'to feed', ex:'Vergiss nicht, die Fische zu füttern!', g:'Tiere'},
 {id:'k9-044', de:'spazieren gehen', f:'ist spazieren gegangen', en:'to go for a walk', ex:'Ich gehe mit dem Hund spazieren.', g:'Tiere'},
 {id:'k9-045', de:'weglaufen', f:'er läuft weg, ist weggelaufen', en:'to run away', ex:'Unsere Katze ist weggelaufen.', g:'Tiere'},
 {id:'k9-046', de:'erlaubt', en:'allowed', ex:'Sind Haustiere in der Wohnung erlaubt?', g:'Tiere'},
 {id:'k9-047', de:'verboten', en:'forbidden', ex:'Rauchen ist im Haus verboten.', g:'Tiere'},
 // Erzählen
 {id:'k9-048', de:'früher', en:'in the past; earlier', ex:'Früher haben wir auf dem Land gelebt.', g:'Erzählen'},
 {id:'k9-049', de:'plötzlich', en:'suddenly', ex:'Plötzlich war das Licht aus.', g:'Erzählen'},
 {id:'k9-050', de:'die Geschichte', pl:'die Geschichten', en:'story; history', ex:'Erzähl mir eine Geschichte!', g:'Erzählen'},
 {id:'k9-051', de:'passieren', f:'ist passiert', en:'to happen', ex:'Was ist denn passiert?', g:'Erzählen'},
 {id:'k9-052', de:'die Kindheit', en:'childhood', ex:'In meiner Kindheit hatten wir einen Hund.', g:'Erzählen'}
],

grammar: [
 { id:'k9-g1', vid:{id:'c6MsAJELP_Y',t:'A2 Lesson 36: Höfliche Bitten (Konjunktiv II)',min:10}, easy:'<b>Könnten Sie …?</b> = “Could you …?” It is the most polite way to ask for something. Take <b>könnte</b> in position 1 and put the other verb in its basic form at the end: <b>Könnten</b> Sie bitte die Tür <b>schließen</b>? For friends: <b>Könntest</b> du …? You can also say <b>Würden Sie bitte …?</b>', vids:[{id:'4GqZbVUdeCI',t:'Konjunktiv 2 für Wunsch und höfliche Bitte (A2)',c:'A2 course'}], a1t:'Bitten: Imperativ und Ja/Nein-Frage', a1:'<p>You already know two ways to ask for something:</p><table><tr><th></th><th>du</th><th>ihr</th><th>Sie</th></tr><tr><td>Imperativ</td><td>Mach bitte die Tür zu!</td><td>Macht bitte die Tür zu!</td><td>Machen Sie bitte die Tür zu!</td></tr><tr><td>Frage mit können</td><td>Kannst du …?</td><td>Könnt ihr …?</td><td>Können Sie …?</td></tr></table><p>In a yes/no question the <b>verb is in position 1</b>.</p>', title:'Höfliche Bitten: könnte', instr:'Ergänze „könnte“ in der richtigen Form.',
   html:'<table><tr><th></th><th>können</th><th>könnte (höflich)</th></tr>' +
   '<tr><td>ich</td><td>kann</td><td>könnt<span class="hl">e</span></td></tr>' +
   '<tr><td>du</td><td>kannst</td><td>könnt<span class="hl">est</span></td></tr>' +
   '<tr><td>er / sie / es</td><td>kann</td><td>könnt<span class="hl">e</span></td></tr>' +
   '<tr><td>wir</td><td>können</td><td>könnt<span class="hl">en</span></td></tr>' +
   '<tr><td>ihr</td><td>könnt</td><td>könnt<span class="hl">et</span></td></tr>' +
   '<tr><td>sie / Sie</td><td>können</td><td>könnt<span class="hl">en</span></td></tr></table>' +
   '<table><tr><th>From direct to very polite</th></tr><tr><td>Mach die Musik leiser!</td></tr><tr><td>Mach <b>bitte</b> die Musik leiser!</td></tr><tr><td><b>Kannst</b> du bitte die Musik leiser machen?</td></tr><tr><td><b>Könntest</b> du bitte die Musik leiser machen?</td></tr></table>' +
   '<p>Good answers: Ja, natürlich. / Kein Problem. / Aber gern. / Tut mir leid, das geht leider nicht.</p>' +
   '<div class="tip">Don’t mix them up: k<b>o</b>nnte (no dots) = was able to, the past. k<b>ö</b>nnte (with dots) = could, polite. The endings are the same as in <b>sollte</b>.</div>',
   items:[
    {t:'gap', q:'___ Sie bitte leiser sprechen? (könnte)', a:['Könnten'], e:'Sie → Könnten.', why:{'Können':'Correct German, but könnte is more polite: Könnten.', 'Konnten':'Without the dots it is the past. Polite: Könnten.', 'Könntet':'Könntet is for ihr. Sie → Könnten.'}},
    {t:'gap', q:'___ du mir bitte beim Umzug helfen? (könnte)', a:['Könntest'], e:'du → Könntest.', why:{'Kannst':'Correct German, but here we want the polite form: Könntest.', 'Konntest':'Without the dots it is the past. Polite: Könntest.', 'Könnte':'du → Könntest.'}},
    {t:'gap', q:'___ ihr bitte den Müll trennen? (könnte)', a:['Könntet'], e:'ihr → Könntet.', why:{'Könnten':'Könnten is for Sie. ihr → Könntet.', 'Könnt':'Könnt is the normal form. Polite: Könntet.'}},
    {t:'mc', q:'Welche Bitte ist am höflichsten?', o:['Machen Sie das Fenster zu!','Könnten Sie bitte das Fenster zumachen?','Können Sie das Fenster zumachen?'], a:1, e:'könnten + bitte is the most polite form.'},
    {t:'mc', q:'Könnten Sie bitte den Kinderwagen ___?', o:['wegstellen','weggestellt','stellen Sie weg'], a:0, e:'The second verb is an infinitive at the end.'},
    {t:'order', w:'Könntest du bitte meine Katze füttern', alt:['Könntest du meine Katze bitte füttern'], e:'Könntest in position 1, the infinitive füttern at the end.'},
    {t:'order', w:'Könnten Sie mir bitte den Schlüssel geben', alt:['Könnten Sie mir den Schlüssel bitte geben'], e:'Könnten first, then Sie, mir (Dativ), den Schlüssel (Akkusativ), geben.'},
    {t:'mc', q:'„Könnten Sie die Tür bitte abschließen?“ – Welche Antwort passt?', o:['Ja, natürlich.','Ja, ich könnte.','Ja, die Tür.'], a:0, e:'Natural answers: Ja, natürlich. / Kein Problem. / Aber gern.'}
  ], more:[
    {t:'gap', q:'Entschuldigung, ___ ich kurz Ihr Telefon benutzen? (könnte)', a:['könnte'], e:'ich → könnte.', why:{'kann':'Correct German, but könnte is more polite.', 'konnte':'Without the dots it is the past. Polite: könnte.'}},
    {t:'gap', q:'___ wir das morgen besprechen? (könnte)', a:['Könnten'], e:'wir → Könnten.', why:{'Können':'Polite form: Könnten.'}},
    {t:'mc', q:'Mit wem spricht man hier? „Könntet ihr bitte die Schuhe ausziehen?“', o:['mit einer Kundin','mit zwei Freunden','mit dem Chef'], a:1, e:'ihr = more than one person you call du.'},
    {t:'mc', q:'Früher ___ ich sehr schnell laufen.', o:['konnte','könnte'], a:0, e:'Früher = the past → konnte, without dots.'},
    {t:'order', w:'Würden Sie bitte einen Moment warten', alt:['Würden Sie einen Moment bitte warten'], e:'Würden Sie bitte …? works exactly like Könnten Sie bitte …?'}
  ]},
 { id:'k9-g2', vid:{id:'yqt3_-BEy1U',t:'A2 Lesson 27: Nebensätze mit als',min:10}, easy:'Both mean “when”. <b>als</b> = <b>one time</b> in the past (or one period): <b>Als</b> ich zehn war, … <b>wenn</b> = everything else: now, the future, or something that happened <b>again and again</b>: (Immer) <b>wenn</b> ich Oma besuchte, … After both the verb goes to the end.', vids:[], a1t:'Nebensätze: das Verb steht am Ende', a1:'<p>After <b>dass, weil, wenn, ob</b> (and now <b>als</b>) the verb that fits the person goes to the <b>end</b>. If this part comes first, the main sentence starts with its verb: verb, comma, verb.</p><table><tr><th>Nebensatz (position 1)</th><th>2 (verb)</th><th>rest</th></tr><tr><td>Wenn ich Zeit <b>habe</b>,</td><td><b>gehe</b></td><td>ich spazieren.</td></tr><tr><td>Weil es <b>regnet</b>,</td><td><b>bleiben</b></td><td>wir zu Hause.</td></tr></table>', title:'als und wenn', instr:'als oder wenn?',
   html:'<table><tr><th></th><th>once / one period</th><th>again and again</th></tr>' +
   '<tr><td><b>Vergangenheit</b> (past)</td><td><span class="hl">als</span>: Als ich nach Deutschland kam, war es kalt.</td><td><span class="hl">wenn</span>: Immer wenn Oma kam, gab es Kuchen.</td></tr>' +
   '<tr><td><b>Gegenwart, Zukunft</b> (now, future)</td><td><span class="hl">wenn</span>: Wenn ich fertig bin, rufe ich an.</td><td><span class="hl">wenn</span>: Wenn es regnet, nehme ich den Bus.</td></tr></table>' +
   '<p>Word order: verb at the end, then comma, then the next verb: Als ich klein <b>war</b>, <b>hatten</b> wir einen Hund.</p>' +
   '<div class="tip">A little saying helps: <b>„Das einmalige Als, das vielfache Wenn.“</b> (als for one time, wenn for many times.) “When I was a child …” is one period, so it is always <b>als</b>.</div>',
   items:[
    {t:'mc', q:'___ ich zehn Jahre alt war, sind wir umgezogen.', o:['Als','Wenn'], a:0, e:'One time in the past → als.'},
    {t:'mc', q:'___ es im Sommer sehr heiß ist, schläft die Katze im Keller.', o:['Als','Wenn'], a:1, e:'It happens again and again, now → wenn.'},
    {t:'gap', q:'___ ich gestern nach Hause kam, war die Tür offen.', a:['Als'], e:'gestern: one time in the past → als.', why:{'Wenn':'One time in the past → Als.', 'Wann':'wann is only for questions. Here: Als.'}},
    {t:'gap', q:'Immer ___ wir Lärm gemacht haben, hat sich Frau Sommer beschwert.', a:['wenn'], e:'Immer: again and again → wenn, also in the past.', why:{'als':'Immer = again and again → wenn.'}},
    {t:'gap', q:'Ruf mich bitte an, ___ du in der neuen Wohnung bist.', a:['wenn'], e:'Future → wenn.', why:{'als':'als is only for the past. Future → wenn.', 'wann':'wann is only for questions. Here: wenn.'}},
    {t:'mc', q:'Als ich ein Kind war, ___ einen Hund.', o:['wir hatten','hatten wir','wir haben'], a:1, e:'The als-part is position 1 → verb next: hatten wir.'},
    {t:'order', pre:'Ich war sehr glücklich,', w:'als ich den Schlüssel bekommen habe', e:'After als the verb (habe) goes to the very end.'},
    {t:'order', w:'Als wir eingezogen sind, war der Aufzug kaputt', e:'Als … sind (verb at the end), then the main sentence with the verb first: war der Aufzug.'}
  ], more:[
    {t:'mc', q:'___ die Nachbarn eine Party machen, hängen sie einen Zettel auf.', o:['Wenn','Als'], a:0, e:'Every time, in the present → wenn.'},
    {t:'mc', q:'___ ich Jonas zum ersten Mal gesehen habe, war er 20.', o:['Wenn','Als'], a:1, e:'zum ersten Mal: one time in the past → als.'},
    {t:'gap', q:'Früher habe ich jedes Mal geweint, ___ ich zum Arzt musste.', a:['wenn'], e:'jedes Mal = again and again → wenn.', why:{'als':'jedes Mal = every time → wenn.'}},
    {t:'gap', q:'Es hat geregnet, ___ wir die Möbel getragen haben.', a:['als'], e:'One situation in the past → als.', why:{'wenn':'One situation in the past → als.'}},
    {t:'mc', q:'Weißt du, ___ der Vermieter kommt?', o:['wenn','als','wann'], a:2, e:'This is an (indirect) question about the time → wann.'},
    {t:'order', w:'Als ich studiert habe, hatte ich wenig Geld', e:'Verb at the end of the als-part, then verb first: hatte ich.'}
  ]},
 { id:'k9-g3', vid:{id:'4LNYDj-eX5A',t:'A2 Lesson 26: Präteritum, unregelmäßige Verben',min:11}, easy:'<b>Präteritum</b> is the past tense for <b>written stories</b>, news and books. Regular verbs get <b>-te</b>: wohnen → ich wohn<b>te</b>. Many common verbs change completely: gehen → <b>ging</b>, kommen → <b>kam</b>. When you speak, you can keep using the Perfekt. For A2 you mainly need to <b>recognise</b> these forms; for B1 you will use them.', vids:[{id:'FakfLTR7LBw',t:'A2 Lesson 25: Präteritum, regelmäßige Verben',c:'Learn German'}], a1t:'war, hatte und die Modalverben', a1:'<p>These Präteritum forms you use every day, also when you speak:</p><table><tr><th></th><th>sein</th><th>haben</th><th>können</th><th>müssen</th></tr><tr><td>ich</td><td>war</td><td>hatte</td><td>konnte</td><td>musste</td></tr><tr><td>du</td><td>warst</td><td>hattest</td><td>konntest</td><td>musstest</td></tr><tr><td>er / sie / es</td><td>war</td><td>hatte</td><td>konnte</td><td>musste</td></tr><tr><td>wir</td><td>waren</td><td>hatten</td><td>konnten</td><td>mussten</td></tr><tr><td>ihr</td><td>wart</td><td>hattet</td><td>konntet</td><td>musstet</td></tr><tr><td>sie / Sie</td><td>waren</td><td>hatten</td><td>konnten</td><td>mussten</td></tr></table>', title:'Präteritum: ging, kam, fand', instr:'Ergänze oder erkenne die Form im Präteritum.',
   html:'<table><tr><th></th><th>regular: wohnen</th><th>irregular: gehen</th></tr>' +
   '<tr><td>ich</td><td>wohn<span class="hl">te</span></td><td>ging</td></tr><tr><td>du</td><td>wohn<span class="hl">test</span></td><td>ging<span class="hl">st</span></td></tr><tr><td>er / sie / es</td><td>wohn<span class="hl">te</span></td><td>ging</td></tr><tr><td>wir</td><td>wohn<span class="hl">ten</span></td><td>ging<span class="hl">en</span></td></tr><tr><td>ihr</td><td>wohn<span class="hl">tet</span></td><td>ging<span class="hl">t</span></td></tr><tr><td>sie / Sie</td><td>wohn<span class="hl">ten</span></td><td>ging<span class="hl">en</span></td></tr></table>' +
   '<table><tr><th>Infinitiv</th><th>Präteritum (er / sie)</th><th>Perfekt</th></tr><tr><td>kommen</td><td>kam</td><td>ist gekommen</td></tr><tr><td>sehen</td><td>sah</td><td>hat gesehen</td></tr><tr><td>finden</td><td>fand</td><td>hat gefunden</td></tr><tr><td>geben</td><td>gab (es gab)</td><td>hat gegeben</td></tr><tr><td>sprechen</td><td>sprach</td><td>hat gesprochen</td></tr><tr><td>laufen</td><td>lief</td><td>ist gelaufen</td></tr><tr><td>bleiben</td><td>blieb</td><td>ist geblieben</td></tr><tr><td>denken</td><td>dachte</td><td>hat gedacht</td></tr></table>' +
   '<div class="tip"><b>ich</b> and <b>er/sie/es</b> always have the <b>same form</b> in the Präteritum: ich ging, er ging; ich wohnte, sie wohnte. There is never a -t for er.</div>',
   items:[
    {t:'mc', q:'„Er ging nach Hause.“ Wie heißt der Infinitiv?', o:['geben','gehen','ginnen'], a:1, e:'gehen → ging.'},
    {t:'mc', q:'„Sie fand den Schlüssel.“ Das heißt:', o:['Sie hat den Schlüssel gefunden.','Sie findet den Schlüssel.','Sie hat den Schlüssel verloren.'], a:0, e:'fand = hat gefunden.'},
    {t:'gap', q:'Früher ___ ich in Pokhara. (wohnen)', a:['wohnte'], e:'Regular verb: wohn + te.', why:{'wohne':'Früher = the past → wohnte.', 'wohntet':'ich → wohnte.'}},
    {t:'gap', q:'Plötzlich ___ ein Hund um die Ecke. (kommen, Präteritum)', a:['kam'], e:'kommen → kam, irregular, no ending for er.', why:{'kamte':'Irregular: kam, without -te.', 'kommte':'kommen is irregular: kam.', 'kamt':'No ending for er/sie/es: kam.'}},
    {t:'gap', q:'Früher ___ es hier ein kleines Kino. (geben)', a:['gab'], e:'es gibt → es gab.', why:{'gebte':'geben is irregular: gab.', 'gibt':'Früher = the past → gab.'}},
    {t:'mc', q:'Mira ___ zwei Stunden im Park, dann ___ sie nach Hause.', o:['blieb … ging','bleibte … gehte','blieb … gang'], a:0, e:'bleiben → blieb, gehen → ging.'},
    {t:'mc', q:'Wo findet man das Präteritum besonders oft?', o:['in Geschichten und Zeitungen','in einer kurzen Nachricht an Freunde','in einem Dialog beim Bäcker'], a:0, e:'Präteritum is typical for written stories and news.'},
    {t:'order', w:'Wir sahen die Katze auf dem Dach', alt:['Die Katze sahen wir auf dem Dach','Auf dem Dach sahen wir die Katze'], e:'sehen → sah, wir sahen. The verb is in position 2.'}
  ], more:[
    {t:'mc', q:'„Wir sprachen lange.“ Infinitiv?', o:['springen','sprechen','suchen'], a:1, e:'sprechen → sprach.'},
    {t:'gap', q:'Die Kinder ___ im Hof. (spielen, Präteritum)', a:['spielten'], e:'Regular: spiel + ten (plural).', why:{'spielte':'die Kinder is plural → spielten.'}},
    {t:'gap', q:'Der Hund ___ weg. (laufen, Präteritum)', a:['lief'], e:'laufen → lief.', why:{'laufte':'laufen is irregular: lief.', 'läufte':'laufen is irregular: lief.'}},
    {t:'mc', q:'Ich ___, das ist die richtige Tür.', o:['denkte','dachte','dacht'], a:1, e:'denken → dachte (irregular stem, but with -te).'},
    {t:'mc', q:'Welche Form ist richtig?', o:['er gingt','er gehte','er ging'], a:2, e:'er ging: no ending for ich and er/sie/es.'}
  ]}
],

hoeren: [
 { id:'k9-hb1', buch:{b:'KB', t:'Aufgabe 3b', note:'Kapitel 9, Gespräch mit der Nachbarin'}, title:'Hören 1: Die Party war zu laut!', sit:'Frau Sammer klingelt bei den Studentinnen im Haus. Sie ist ärgerlich, denn gestern war dort eine Party.',
   items:[
    {t:'mc', q:'Was ist das Problem von Frau Sammer?', o:['Sie konnte bis halb vier nicht schlafen.','Ihr Fahrrad ist weg.','Die Studentinnen trennen den Müll nicht.'], a:0},
    {t:'tf', q:'Die Studentinnen entschuldigen sich.', a:true},
    {t:'mc', q:'Welche Erklärung geben sie?', o:['Sie haben die Klingel nicht gehört.','Sie haben nicht auf die Zeit geachtet.','Sie dachten, niemand ist zu Hause.'], a:1},
    {t:'mc', q:'Was will Frau Sammer beim nächsten Mal machen?', o:['den Vermieter anrufen','ausziehen','die Polizei rufen'], a:2},
    {t:'tf', q:'Es gab schon oft Probleme mit den Studentinnen.', a:false, e:'Bis jetzt gab es keine Probleme.'},
    {t:'tf', q:'Am Ende ist Frau Sammer nicht mehr so böse.', a:true}
   ]},
 { id:'k9-hb2', buch:{b:'KB', t:'Aufgabe 11a und b', note:'Kapitel 9, drei Telefonate'}, title:'Hören 2: Wer nimmt eine kleine Katze?', sit:'Die Katze von Ninas Familie hat Junge bekommen. Nina ruft drei Freunde an und sucht ein Zuhause für die Kätzchen.',
   items:[
    {t:'mc', q:'Warum kann Anne keine Katze nehmen?', o:['Sie mag keine Katzen.','Sie ist oft auf Reisen.','Sie hat schon einen Hund.'], a:1},
    {t:'mc', q:'Was ist das Problem bei Tanja?', o:['Ihr Mann hat eine Allergie.','Ihre Wohnung ist zu klein.','Sie arbeitet zu viel.'], a:0},
    {t:'tf', q:'Tanja mag Katzen.', a:true},
    {t:'mc', q:'Warum kann Sven keine Katze haben?', o:['Er zieht bald um.','Katzen sind ihm zu teuer.','Sein Vermieter erlaubt keine Haustiere.'], a:2},
    {t:'tf', q:'Am Ende hat Nina für alle Kätzchen ein Zuhause gefunden.', a:false, e:'Sven nennt nur noch zwei andere Namen: Markus und Inge.'}
   ]},
 { id:'k9-hb3', opt:true, buch:{b:'AB', t:'Übung 4a bis c', note:'Kapitel 9, Gespräche im Treppenhaus'}, title:'Prüfung üben: Gespräche im Haus', sit:'Vier kurze Gespräche zwischen Nachbarn. Was ist jeweils das Problem?',
   items:[
    {t:'mc', q:'Gespräch 1: Was stört Herrn Stromberg?', o:['das schmutzige Treppenhaus','die laute Musik','der Hund'], a:0},
    {t:'mc', q:'Gespräch 1: Wie reagiert Frau Seifert?', o:['Sie wird wütend.','Sie sagt, es waren andere Leute.','Sie entschuldigt sich und lädt ihn zu Kaffee und Kuchen ein.'], a:2},
    {t:'mc', q:'Gespräch 2: Was hat Herr Ebert falsch gemacht?', o:['Er hat Plastik in die Papiertonne geworfen.','Er hat den Schlüssel verloren.','Er hat falsch geparkt.'], a:0},
    {t:'mc', q:'Gespräch 3: Was steht im Weg?', o:['ein Fahrrad','ein Kinderwagen','ein Karton'], a:1},
    {t:'mc', q:'Gespräch 4: Ab wann soll die Haustür abgeschlossen sein?', o:['ab 20 Uhr','ab 21 Uhr','ab 22 Uhr'], a:1}
   ]},
 { id:'k9-hb4', opt:true, buch:{b:'AB', t:'Übung 7b bis d', note:'Kapitel 9, Anne erzählt vom Wohnungstausch'}, title:'Hören 4: Urlaub in einer fremden Wohnung', sit:'Anne hat mit ihrer Familie im Urlaub die Wohnung getauscht. Sie erzählt von ihren Erfahrungen.',
   items:[
    {t:'mc', q:'Wohin ist Annes Familie gefahren?', o:['nach Sevilla','nach Freiburg','nach Barcelona'], a:0},
    {t:'mc', q:'Warum haben sie kein Hotel genommen?', o:['Alle Hotels waren voll.','Hotels waren zu teuer.','Sie mögen keine Hotels.'], a:1},
    {t:'tf', q:'Die andere Familie hat auch auf die Katze aufgepasst.', a:true},
    {t:'mc', q:'Was war anstrengend?', o:['die vielen Treppen','die lauten Nachbarn','das Aufräumen und Putzen'], a:2},
    {t:'tf', q:'Anne möchte nie wieder ihre Wohnung tauschen.', a:false, e:'Sie wollen es nächstes Jahr wieder machen.'}
   ]}
],
diktat: { id:'k9-dik', s:[
 'Könnten Sie bitte die Musik leiser machen?',
 'Entschuldigung, das wollte ich nicht.',
 'Als ich klein war, hatten wir einen Hund.',
 'Der Aufzug ist schon wieder kaputt.',
 'Könntest du am Wochenende meine Katze füttern?',
 'Wir sind letzten Monat umgezogen.'
]},

lesen: [
 { id:'k9-l1', title:'Lesen 1: Zettel im Treppenhaus', kind:'Aushänge · Donaustraße 14', instr:'Lies die Zettel. Welche Antwort ist richtig?',
   text:'Liebe Nachbarinnen und Nachbarn, am Samstag werde ich 30! Deshalb feiere ich ab 19 Uhr mit Freunden im zweiten Stock. Es könnte ein bisschen lauter werden, aber ab 23 Uhr machen wir die Musik leiser. Wenn es Sie stört, klingeln Sie bitte einfach. Oder noch besser: Kommen Sie vorbei und essen Sie ein Stück Kuchen mit uns! Sophie Hofmann\n\nAn alle Mieter: Der Aufzug ist von Montag, 8 Uhr, bis Mittwoch, 16 Uhr, außer Betrieb. Eine Firma repariert ihn. Wenn Sie Hilfe beim Tragen brauchen, rufen Sie bitte unseren Hausmeister, Herrn Yilmaz, an (0171 392 00 61). Ihre Hausverwaltung\n\nWer hat Minka gesehen? Unsere Katze ist am Donnerstagabend weggelaufen, als wir die Kartons ins Haus getragen haben. Da war die Tür offen. Sie ist grau und hat weiße Pfoten. Sie hat Angst vor Menschen, also bitte nicht fangen, sondern sofort anrufen! Wer sie findet, bekommt 50 Euro. Familie Okafor, Erdgeschoss links\n\nHallo! Ich fahre vom 3. bis zum 17. August nach Nepal. Könnte jemand in dieser Zeit meine Pflanzen gießen? Es sind nur vier, und sie brauchen zweimal pro Woche Wasser. Dafür bringe ich Ihnen gern Tee aus meiner Heimat mit. Anil Sharma, dritter Stock',
   gloss:[['außer Betrieb','out of order'],['der Hausmeister','caretaker'],['die Hausverwaltung','property management'],['die Pfote','paw'],['fangen','to catch']],
   items:[
    {t:'mc', q:'Was sollen die Nachbarn machen, wenn Sophies Party zu laut ist?', o:['die Polizei rufen','bei Sophie klingeln','einen Zettel schreiben'], a:1},
    {t:'tf', q:'Sophie lädt die Nachbarn zum Kuchen ein.', a:true},
    {t:'mc', q:'Wann funktioniert der Aufzug wieder?', o:['am Montag um 8 Uhr','am Mittwoch um 8 Uhr','am Mittwoch nach 16 Uhr'], a:2},
    {t:'mc', q:'Was soll man machen, wenn man Minka sieht?', o:['die Familie anrufen','sie fangen','sie füttern'], a:0},
    {t:'mc', q:'Warum ist die Katze weggelaufen?', o:['Sie hatte Hunger.','Die Tür war beim Umzug offen.','Ein Hund war im Haus.'], a:1, e:'Die Tür war offen, da ist die Katze weggelaufen.'},
    {t:'tf', q:'Anil möchte, dass jemand jeden Tag seine Pflanzen gießt.', a:false, e:'Zweimal pro Woche ist genug.'}
   ]},
 { id:'k9-l2', title:'Lesen 2: Als der Kater ins Haus kam', kind:'Kurze Geschichte', instr:'Lies die Geschichte. Sie steht im Präteritum. Richtig oder falsch?',
   text:'Als Frau Berger vor zwei Jahren in die neue Wohnung zog, kannte sie niemanden im Haus. Die Nachbarn sagten „Guten Tag“, mehr nicht. Am Abend war es sehr still, und sie dachte oft an ihr altes Haus mit dem Garten.\n\nAn einem kalten Abend im November hörte sie plötzlich etwas an der Balkontür. Sie öffnete die Tür, und da saß ein dicker, schwarzer Kater. Er war ganz nass und sah sie mit großen Augen an. Frau Berger gab ihm Milch und ein Stück Fisch. Der Kater fraß alles, ging ins Wohnzimmer und schlief auf dem Sofa ein.\n\nAm nächsten Morgen klingelte sie bei allen Nachbarn. „Gehört dieser Kater vielleicht Ihnen?“, fragte sie. Niemand kannte ihn, aber alle wollten ihn sehen! Die Kinder aus dem ersten Stock brachten einen Ball mit. Herr Yilmaz kam mit Katzenfutter, und die Studentin von oben machte Fotos. Zum ersten Mal war Frau Bergers Wohnung voll, und alle lachten zusammen.\n\nDer Kater blieb. Er heißt jetzt „Montag“, denn an einem Montag kam er ins Haus. Und immer wenn Frau Berger heute Urlaub macht, gibt es Streit: Alle Nachbarn möchten auf ihn aufpassen.',
   gloss:[['der Kater','tomcat'],['still','silent'],['fraß (fressen)','ate (for animals)'],['einschlafen','to fall asleep'],['gehören (+ Dat.)','to belong to']],
   items:[
    {t:'tf', q:'Frau Berger hatte am Anfang viele Freunde im Haus.', a:false, e:'Sie kannte niemanden im Haus.'},
    {t:'mc', q:'Wo hat sie den Kater gefunden?', o:['im Treppenhaus','im Keller','auf dem Balkon'], a:2},
    {t:'mc', q:'Wem gehörte der Kater?', o:['Das wusste niemand.','den Kindern aus dem ersten Stock','Herrn Yilmaz'], a:0},
    {t:'mc', q:'Was ist durch den Kater anders geworden?', o:['Es gab viele Beschwerden.','Die Nachbarn haben sich kennengelernt.','Frau Berger ist ausgezogen.'], a:1},
    {t:'mc', q:'Warum heißt der Kater „Montag“?', o:['Er schläft montags immer.','Er ist an einem Montag gekommen.','Frau Berger mag den Montag.'], a:1},
    {t:'tf', q:'Wenn Frau Berger wegfährt, möchte niemand auf den Kater aufpassen.', a:false, e:'Alle möchten auf ihn aufpassen.'}
   ]}
],

schreiben: [
 { id:'k9-w1', chk:[['\\b[Aa]ls\\b[^.!?]*,','g',1,'A sentence with „als“ and a comma'],['\\b(plötzlich|zuerst|dann|danach|am Ende|zum Schluss)\\b','gi',2,'Story words (plötzlich, dann, am Ende …)'],['\\b(war|waren|hatte|hatten|bin|habe|ist|hat|sind|haben|kam|ging|sah)\\b','gi',4,'You tell it in the past']], title:'Schreiben 1: Eine Geschichte', min:50,
   task:'Schreib eine kleine Geschichte (60 bis 80 Wörter). Thema: „Eine besondere Begegnung mit einem Tier“. Du kannst Perfekt oder Präteritum benutzen.',
   points:['Wann und wo war das? (Als ich …)','Was ist plötzlich passiert?','Was hast du gemacht? Wie hast du dich gefühlt?','Wie war das Ende?'],
   phrases:['Als ich … Jahre alt war, …','Eines Tages …','Plötzlich …','Zuerst hatte ich Angst, aber dann …','Am Ende …','Das vergesse ich nie.'],
   model:'Als ich acht Jahre alt war, war ich oft bei meiner Oma auf dem Land. Eines Tages habe ich im Garten gespielt. Plötzlich kam ein großer Hund. Zuerst hatte ich Angst, aber der Hund war ganz ruhig und hatte einen Schuh im Maul. Es war der Schuh von meinem Opa! Dann sind wir zusammen ins Haus gegangen, und alle haben gelacht. Am Ende ist der Hund bei uns geblieben. Das vergesse ich nie.' },
 { id:'k9-w2', opt:true, chk:[['\\b[Kk]önnt(e|en|est|et)\\b','g',1,'A polite request with „könnte“'],['(leider|laut|stört|störe|Problem|Lärm|kaputt|schlafen)','i',1,'The problem'],['(Sehr geehrte|Liebe|Lieber|Hallo)','i',1,'Greeting'],['(Grüße|Gruß|Grüßen|Dank)','i',1,'Closing']], title:'Schreiben 2: Eine freundliche Beschwerde', min:30,
   task:'Dein Nachbar, Herr Lang, hört nachts oft laute Musik. Du kannst nicht schlafen. Schreib ihm einen höflichen Brief (40 bis 60 Wörter).',
   points:['Sag, wer du bist und wo du wohnst.','Beschreib das Problem.','Bitte höflich um etwas (Könnten Sie …?).','Schlag ein Gespräch vor.'],
   phrases:['Lieber Herr Lang,','ich wohne im … Stock.','Leider höre ich nachts oft …','Ich muss um … aufstehen, deshalb …','Könnten Sie bitte … ?','Vielleicht können wir …','Viele Grüße'],
   model:'Lieber Herr Lang,\nich bin Ihre Nachbarin aus dem zweiten Stock. Leider höre ich nachts oft Ihre Musik und kann nicht schlafen. Ich muss um fünf Uhr aufstehen, deshalb ist das ein Problem für mich. Könnten Sie bitte ab 22 Uhr die Musik leiser machen? Vielleicht können wir einmal zusammen Kaffee trinken und darüber sprechen.\nViele Grüße\nMira Novak' }
],

sprechen: [
 { id:'k9-s1', t:'shadow', title:'Nachsprechen: Freundlich mit den Nachbarn', lines:[
   'Entschuldigung, könnten Sie bitte etwas leiser sein?',
   'Oh, das tut mir leid. Das habe ich nicht gewusst.',
   'Kein Problem, das kann passieren.',
   'Könntest du mir kurz mit dem Karton helfen?',
   'Ich habe eine Bitte: Könnten Sie meine Blumen gießen?',
   'Als ich klein war, haben wir auf dem Land gelebt.',
   'Sind Haustiere hier erlaubt?',
   'Vielen Dank, das ist sehr nett von Ihnen!' ]},
 { id:'k9-s2', opt:true, t:'cards', title:'Partner-Spiel: Könntest du bitte …?', sit:'Zieh eine Karte und bitte deinen Partner höflich um etwas. Dein Partner sagt Ja oder sagt höflich Nein und gibt einen Grund. Dann tauscht ihr.', theme:'Thema: Bitten im Alltag',
   words:['Fenster?','Müll?','Katze?','Musik?','Karton?','Schlüssel?','Blumen?','Licht?','Paket?','Fahrrad?','Zucker?','Tür?'],
   model:[['Könntest du bitte das Fenster zumachen? Mir ist kalt.','Ja, natürlich. Moment!'],['Könntest du heute den Müll runterbringen?','Tut mir leid, ich muss sofort los. Ich mache es heute Abend.'],['Könntest du mein Paket annehmen?','Kein Problem, ich bin den ganzen Tag zu Hause.'],['Könntest du mir dein Fahrrad leihen?','Leider nicht, denn es ist kaputt.']] },
 { id:'k9-s3', t:'role', title:'Rollenspiel: Es ist zu laut!', sit:'Es ist Sonntag, 14 Uhr. Person A möchte schlafen, weil er oder sie nachts gearbeitet hat. Person B bohrt Löcher in die Wand, weil er oder sie gerade eingezogen ist.',
   a:{ who:'Person A: ist müde', tasks:['Stell dich vor und beschreib das Problem höflich.','Erklär, warum du jetzt schlafen musst.','Bitte um etwas (Könnten Sie …?).','Reagiere freundlich auf die Entschuldigung.'] },
   b:{ who:'Person B: ist neu im Haus', tasks:['Entschuldige dich.','Erklär, warum du heute bohrst.','Mach einen Vorschlag: Wann kannst du weitermachen?','Lade deinen Nachbarn oder deine Nachbarin ein.'] },
   phrases:['Guten Tag, ich wohne unter Ihnen.','Entschuldigen Sie bitte die Störung, aber …','Könnten Sie bitte … ?','Oh, das tut mir sehr leid!','Ich habe nicht gewusst, dass …','Ist es in Ordnung, wenn ich … ?','Ja, das ist kein Problem.','Kommen Sie doch mal zum Kaffee vorbei!'],
   model:[{s:'A', t:'Guten Tag, ich bin Frau Weber, ich wohne unter Ihnen. Entschuldigen Sie die Störung, aber es ist sehr laut.'},{s:'B', t:'Oh, das tut mir leid! Ich bin am Freitag eingezogen und hänge gerade meine Regale auf.'},{s:'A', t:'Das verstehe ich, aber heute ist Sonntag, und ich habe die ganze Nacht im Krankenhaus gearbeitet.'},{s:'B', t:'Das habe ich nicht gewusst. Dann höre ich natürlich sofort auf.'},{s:'A', t:'Das ist sehr nett. Könnten Sie vielleicht morgen weitermachen?'},{s:'B', t:'Ja, ist es in Ordnung, wenn ich morgen um 17 Uhr weitermache?'},{s:'A', t:'Kein Problem, da bin ich schon wach.'},{s:'B', t:'Schön! Und kommen Sie doch am Samstag zum Kaffee. Dann lernen wir uns besser kennen.'}] },
 { id:'k9-s4', opt:true, t:'talk', title:'Monolog: Als ich klein war', sit:'Wie Goethe A2, Sprechen Teil 2: Erzähl deinem Partner von deiner Kindheit (1 bis 2 Minuten).',
   points:['Wo hast du als Kind gewohnt? Mit wem?','Wie war das Haus? Wie waren die Nachbarn?','Was hast du gern gemacht?','Hattet ihr ein Tier?','Was war früher besser, was ist heute besser?'],
   model:'Als ich klein war, habe ich mit meinen Eltern, meinen Großeltern und meiner Schwester in einem Haus in Nepal gelebt. Das Haus war nicht groß, aber es gab einen Hof mit einem Baum. Unsere Nachbarn waren wie eine Familie, und die Türen waren immer offen. Wenn wir aus der Schule kamen, haben wir bis zum Abend draußen gespielt. Wir hatten auch einen Hund. Immer wenn ich traurig war, ist er zu mir gekommen. Früher hatten wir mehr Zeit für die Familie, das war schöner. Heute kann ich aber reisen und studieren, und das ist auch wichtig.' }
],

aussprache: { id:'k9-aus', title:'Satzakzent',
  html:'<p>In every German sentence <b>one word is the strongest</b>. That is the word with the new or most important information. In a neutral sentence it is usually near the <b>end</b>: Ich wohne im dritten <b>STOCK</b>.</p><p>When you want to stress something else, move the stress, not the words: <b>ICH</b> wohne im dritten Stock (not my brother). Ich wohne im <b>DRITTEN</b> Stock (not the second).</p><p>Small words such as <i>ich, im, der, und, bitte</i> stay short and quiet. When the sentence gets longer, the main stress moves to the new information: Wir <b>PUTZEN</b>. Wir putzen die <b>WOHNUNG</b>. Wir putzen heute die ganze <b>WOHNUNG</b>.</p><div class="tip">Tap the table on the strong word. If you tap on every word, it sounds like a robot.</div>',
  groups:[ {label:'neutral: am Ende stark', words:['Ich suche eine Wohnung.','Der Aufzug ist kaputt.','Wir haben einen Hund.','Er wohnt im Erdgeschoss.']},
           {label:'kurze, leise Wörter', words:['ich','im','und','der','es','bitte','ein','zu']} ],
  tongue:'Hinter Hermanns Haus hängen hundert Hemden, hundert Hemden hängen hinter Hermanns Haus.',
  instr:'Welches Wort ist am stärksten? Sag den Satz dann laut.',
  items:[
   {t:'mc', q:'Wo wohnst du? – Ich wohne in München.', o:['wohne','in','München'], a:2, e:'München is the new information.'},
   {t:'mc', q:'Wer hat angerufen? – Die Nachbarin hat angerufen.', o:['Nachbarin','hat','angerufen'], a:0, e:'The question asks Wer? So Nachbarin is strong.'},
   {t:'mc', q:'Ist das dein Hund? – Nein, das ist Lenas Hund.', o:['das','Lenas','Hund'], a:1, e:'Lenas is the new, corrected information.'},
   {t:'mc', q:'Wann zieht ihr um? – Wir ziehen am Samstag um.', o:['Wir','Samstag','um'], a:1, e:'The question asks Wann?'},
   {t:'mc', q:'Kommst du aus dem Haus? – Nein, ich komme aus dem Garten.', o:['ich','komme','Garten'], a:2, e:'Garten corrects Haus.'},
   {t:'mc', q:'Welches Wort ist in „Könnten Sie bitte leiser sein?“ am stärksten?', o:['Könnten','Sie','leiser'], a:2, e:'leiser is what you want.'},
   {t:'mc', q:'Hast du einen Hund oder eine Katze? – Ich habe eine Katze.', o:['Katze','habe','eine'], a:0, e:'Katze is the answer to the question.'},
   {t:'mc', q:'Wo steht der stärkste Akzent in einem neutralen Satz meistens?', o:['am Anfang','eher am Ende','auf jedem Wort'], a:1, e:'In a neutral sentence the main stress is near the end.'}
  ]},

test: { id:'k9-test', items:[
 {t:'mc', q:'Er bezahlt jeden Monat Geld für die Wohnung. Das ist die ___.', o:['Miete','Mieterin','Bitte'], a:0, e:'die Miete = rent.'},
 {t:'gap', q:'Wir wohnen im fünften Stock, aber wir müssen keine Treppen steigen. Es gibt einen ___.', a:['Aufzug|Lift|Fahrstuhl'], e:'der Aufzug = lift.'},
 {t:'mc', q:'Die Nachbarin hat sich ___ den Lärm beschwert.', o:['für','über','auf'], a:1, e:'sich beschweren über + Akkusativ.'},
 {t:'mc', q:'Nächste Woche ziehen wir um. Wir müssen noch die Kartons ___.', o:['gießen','füttern','packen'], a:2, e:'Kartons packen = to pack boxes.'},
 {t:'gap', q:'In diesem Haus sind Hunde nicht erlaubt. Sie sind ___. (ver…)', a:['verboten'], e:'nicht erlaubt = verboten.'},
 {t:'mc', q:'Was sagt man, wenn man sich entschuldigt?', o:['Das geht Sie nichts an.','Das tut mir leid, das wollte ich nicht.','Das ist mir egal.'], a:1, e:'Das tut mir leid = I’m sorry.'},
 {t:'gap', q:'___ Sie bitte die Haustür abschließen? (könnte)', a:['Könnten'], e:'Sie → Könnten.', why:{'Können':'Polite form: Könnten.', 'Konnten':'Without the dots it is the past: Könnten.'}},
 {t:'gap', q:'___ du mir bitte helfen? (könnte)', a:['Könntest'], e:'du → Könntest.', why:{'Kannst':'Polite form: Könntest.', 'Konntest':'Without the dots it is the past: Könntest.'}},
 {t:'order', w:'Könntet ihr bitte leiser sprechen', e:'Könntet in position 1, the infinitive at the end.'},
 {t:'mc', q:'Als Kind ___ ich nicht schwimmen.', o:['könnte','kann','konnte'], a:2, e:'The past → konnte, without dots.'},
 {t:'mc', q:'___ ich 18 war, bin ich nach Kathmandu gezogen.', o:['Wenn','Als','Wann'], a:1, e:'One time in the past → als.'},
 {t:'gap', q:'Immer ___ es regnet, bleibt die Katze zu Hause.', a:['wenn'], e:'Again and again → wenn.', why:{'als':'Again and again → wenn.', 'wann':'wann is only for questions → wenn.'}},
 {t:'order', pre:'Es war dunkel,', w:'als wir nach Hause gekommen sind', e:'After als the verb (sind) goes to the end.'},
 {t:'mc', q:'Als der Hund weglief, ___ traurig.', o:['waren alle','alle waren','alle traurig waren'], a:0, e:'The als-part is position 1 → verb next: waren alle.'},
 {t:'mc', q:'„Er fand eine Wohnung“ heißt:', o:['Er sucht eine Wohnung.','Er hat eine Wohnung gefunden.','Er hatte eine Wohnung.'], a:1, e:'fand = hat gefunden.'},
 {t:'gap', q:'Früher ___ sie in einem alten Haus. (wohnen, sie = eine Frau)', a:['wohnte'], e:'Regular verb: wohn + te.', why:{'wohnt':'Früher = the past → wohnte.', 'wohnten':'sie = one woman → wohnte.'}},
 {t:'gap', q:'Plötzlich ___ ein Mann ins Zimmer. (kommen, Präteritum)', a:['kam'], e:'kommen → kam.', why:{'kommte':'kommen is irregular: kam.', 'kamt':'No ending for er: kam.'}},
 {t:'mc', q:'Wann ist in den meisten Häusern Nachtruhe?', o:['von 22 bis 6 Uhr','von 20 bis 10 Uhr','von 24 bis 5 Uhr'], a:0, e:'Usually from 10 pm to 6 am.'},
 {t:'mc', q:'Wohin bringt man leere Flaschen mit Pfand?', o:['in die Papiertonne','in den Keller','in den Supermarkt'], a:2, e:'You get the deposit back at the supermarket.'},
 {t:'mc', q:'Wer wohnt hier? – ANIL wohnt hier. Welches Wort ist stark?', o:['wohnt','Anil','hier'], a:1, e:'The question asks Wer? The answer Anil is strong.'}
]}
};

window.KAP[9].buch = [
  { b: 'KB', t: 'Aufgabe 2a', note: 'Fünf Personen: So wohne ich' }, { b: 'KB', t: 'Aufgabe 3b', note: 'Die Nachbarin beschwert sich' },
  { b: 'KB', t: 'Aufgabe 10a und b', note: 'Melly und Vera: Wohnungstausch' }, { b: 'KB', t: 'Aufgabe 11a und b', note: 'Ein Zuhause für die Kätzchen' },
  { b: 'AB', t: 'Übung 4a und b', note: 'Gespräche im Treppenhaus' }, { b: 'AB', t: 'Übung 4c', note: 'Die Haustür' },
  { b: 'AB', t: 'Übung 7b bis d', note: 'Anne erzählt' }, { b: 'AB', t: 'Übung 10a und b', note: 'Aussprache: Satzakzent' },
  { b: 'AB', t: 'R2', note: 'Das kann ich nach Kapitel 9: Bitten' }
];

window.KAP[9].core = ['k9-001','k9-002','k9-003','k9-005','k9-006','k9-007','k9-008','k9-009','k9-011','k9-012','k9-013','k9-014',
  'k9-015','k9-016','k9-019','k9-020','k9-021','k9-022','k9-023','k9-024','k9-026','k9-027','k9-028','k9-029','k9-030','k9-031','k9-033','k9-035','k9-036',
  'k9-039','k9-040','k9-041','k9-043','k9-046','k9-047','k9-048','k9-049','k9-051'];
