/* Kapitel 11: Wie die Zeit vergeht! Original material written for this site. */
(window.KAP = window.KAP || {})[11] = {
n: 11, title: 'Wie die Zeit vergeht!', en: 'Time and wishes', hours: 10,
intro: 'In diesem Kapitel geht es um Zeit, Lebensphasen und Wünsche: Wofür hättest du gern mehr Zeit? Du äußerst Wünsche, gibst Ratschläge, planst mit anderen einen Ausflug und verstehst Sprichwörter. In der Grammatik lernst du Wünsche mit hätte, wäre und würde, Verben mit Präpositionen (warten auf) und Fragen wie Worauf wartest du?',
goals: [
 ['über Lebensphasen und früher sprechen', 'talk about stages of life and the past'],
 ['Wünsche äußern: Ich hätte gern mehr Zeit.', 'express wishes: I would like to have more time.'],
 ['Ratschläge geben: An deiner Stelle würde ich …', 'give advice: If I were you, I would …'],
 ['gemeinsam etwas planen', 'plan something together'],
 ['genau nachfragen: Worauf wartest du?', 'ask precisely: What are you waiting for?'],
 ['Verben mit festen Präpositionen benutzen', 'use verbs with fixed prepositions'],
 ['einfache Sprichwörter verstehen', 'understand simple proverbs'],
 ['eine Geschichte aus Stichwörtern schreiben', 'write a story from keywords'],
 ['wichtige Informationen im Satz betonen', 'stress the important information in a sentence']
],
culture: { title: 'Landeskunde: Pünktlich, bitte! Und ein paar Sprichwörter', html:
 '<p>In Deutschland ist <b>Pünktlichkeit</b> wichtig. Zu einem Termin beim Arzt, beim Amt oder im Büro kommt man am besten fünf Minuten früher. Wenn Freunde zum Essen einladen, sind fünf bis zehn Minuten später noch in Ordnung. Wer länger braucht, schreibt kurz eine Nachricht. An Universitäten gibt es das <b>akademische Viertel</b>: Steht im Plan „10 Uhr c. t.“, dann beginnt die Vorlesung erst um Viertel nach zehn.</p>' +
 '<p>Viele Deutsche planen ihre Freizeit früh. Ein Treffen mit Freunden in zwei oder drei Wochen ist ganz normal. Das ist nicht unfreundlich! Man möchte sich wirklich Zeit nehmen.</p>' +
 '<p>Über die Zeit gibt es viele <b>Sprichwörter</b>. „<b>Morgenstund hat Gold im Mund</b>“ heißt: Wer früh aufsteht, schafft viel. „<b>Besser spät als nie</b>“ sagt man, wenn etwas lange gedauert hat, aber doch noch geklappt hat. „<b>Gut Ding will Weile haben</b>“ bedeutet: Gute Dinge brauchen Zeit. Und „<b>Kommt Zeit, kommt Rat</b>“ sagt man zu jemandem, der noch keine Lösung hat: Warte ein bisschen, dann findest du eine Idee.</p>' },

vocab: [
 // Zeit
 {id:'k11-001', de:'die Zeit', pl:'die Zeiten', en:'time', ex:'Hast du heute Abend Zeit?', g:'Zeit'},
 {id:'k11-002', de:'vergehen', f:'ist vergangen', en:'to pass (time)', ex:'Die Zeit vergeht so schnell!', g:'Zeit'},
 {id:'k11-003', de:'die Freizeit', en:'free time', ex:'In meiner Freizeit lese ich gern.', g:'Zeit'},
 {id:'k11-004', de:'sich Zeit nehmen (für + Akk.)', f:'er nimmt sich Zeit, hat sich Zeit genommen', en:'to make time (for)', ex:'Nimm dir mehr Zeit für dich!', g:'Zeit'},
 {id:'k11-005', de:'sich beeilen', f:'hat sich beeilt', en:'to hurry', ex:'Beeil dich, der Bus kommt!', g:'Zeit'},
 {id:'k11-006', de:'es eilig haben', f:'hat es eilig gehabt', en:'to be in a hurry', ex:'Ich habe es eilig, tut mir leid.', g:'Zeit'},
 {id:'k11-007', de:'pünktlich', en:'on time, punctual', ex:'Jonas ist immer pünktlich.', g:'Zeit'},
 {id:'k11-008', de:'rechtzeitig', en:'in good time', ex:'Wir müssen rechtzeitig am Bahnhof sein.', g:'Zeit'},
 {id:'k11-009', de:'verschieben', f:'hat verschoben', en:'to postpone', ex:'Können wir den Termin verschieben?', g:'Zeit'},
 {id:'k11-010', de:'der Kalender', pl:'die Kalender', en:'calendar', ex:'Ich schreibe den Termin in meinen Kalender.', g:'Zeit'},
 {id:'k11-011', de:'der Moment', pl:'die Momente', en:'moment', ex:'Hast du einen Moment Zeit?', g:'Zeit'},
 {id:'k11-012', de:'die Vergangenheit', en:'past', ex:'Opa spricht gern über die Vergangenheit.', g:'Zeit'},
 {id:'k11-013', de:'die Zukunft', en:'future', ex:'Was sind deine Pläne für die Zukunft?', g:'Zeit'},
 {id:'k11-014', de:'verpassen', f:'hat verpasst', en:'to miss', ex:'Wir haben den Zug verpasst.', g:'Zeit'},
 // Lebensphasen
 {id:'k11-015', de:'das Leben', pl:'die Leben', en:'life', ex:'Das Leben auf dem Land ist ruhig.', g:'Lebensphasen'},
 {id:'k11-016', de:'der / die Jugendliche', pl:'die Jugendlichen', en:'teenager, young person', ex:'Viele Jugendliche treffen sich am See.', g:'Lebensphasen'},
 {id:'k11-017', de:'der / die Erwachsene', pl:'die Erwachsenen', en:'adult', ex:'Erwachsene bezahlen zehn Euro.', g:'Lebensphasen'},
 {id:'k11-018', de:'die Ausbildung', pl:'die Ausbildungen', en:'vocational training', ex:'Mit 17 hat er eine Ausbildung gemacht.', g:'Lebensphasen'},
 {id:'k11-019', de:'heiraten', f:'hat geheiratet', en:'to marry', ex:'Meine Großeltern haben 1968 geheiratet.', g:'Lebensphasen'},
 {id:'k11-020', de:'die Rente', pl:'die Renten', en:'pension; retirement', ex:'Frau Berger geht in ein paar Jahren in Rente.', g:'Lebensphasen'},
 {id:'k11-021', de:'das Alter', en:'age; old age', ex:'Im Alter möchte ich am Meer wohnen.', g:'Lebensphasen'},
 {id:'k11-022', de:'aufwachsen', f:'er wächst auf, ist aufgewachsen', en:'to grow up', ex:'Ich bin in Nepal aufgewachsen.', g:'Lebensphasen'},
 // Wünsche
 {id:'k11-023', de:'der Wunsch', pl:'die Wünsche', en:'wish', ex:'Hast du einen besonderen Wunsch?', g:'Wünsche'},
 {id:'k11-024', de:'sich wünschen', f:'hat sich gewünscht', en:'to wish for', ex:'Ich wünsche mir mehr Freizeit.', g:'Wünsche'},
 {id:'k11-025', de:'der Traum', pl:'die Träume', en:'dream', ex:'Mein Traum ist eine Weltreise.', g:'Wünsche'},
 {id:'k11-026', de:'träumen (von + Dat.)', f:'hat geträumt', en:'to dream (of)', ex:'Mira träumt von einem Haus am See.', g:'Wünsche'},
 {id:'k11-027', de:'an deiner Stelle', en:'if I were you', ex:'An deiner Stelle würde ich warten.', g:'Wünsche'},
 {id:'k11-028', de:'faul', en:'lazy', ex:'Am Sonntag bin ich gern faul.', g:'Wünsche'},
 {id:'k11-029', de:'sich ausruhen', f:'hat sich ausgeruht', en:'to rest', ex:'Du solltest dich ein bisschen ausruhen.', g:'Wünsche'},
 // Verben mit Präposition
 {id:'k11-030', de:'warten (auf + Akk.)', f:'hat gewartet', en:'to wait (for)', ex:'Ich warte auf den Bus.', g:'Verben mit Präposition'},
 {id:'k11-031', de:'sich freuen (auf + Akk.)', f:'hat sich gefreut', en:'to look forward (to)', ex:'Ich freue mich auf das Wochenende.', g:'Verben mit Präposition'},
 {id:'k11-032', de:'denken (an + Akk.)', f:'hat gedacht', en:'to think (of)', ex:'Ich denke oft an meine Familie.', g:'Verben mit Präposition'},
 {id:'k11-033', de:'sich kümmern (um + Akk.)', f:'hat sich gekümmert', en:'to take care (of)', ex:'Jonas kümmert sich um die Fahrkarten.', g:'Verben mit Präposition'},
 {id:'k11-034', de:'sich interessieren (für + Akk.)', f:'hat sich interessiert', en:'to be interested (in)', ex:'Interessierst du dich für Geschichte?', g:'Verben mit Präposition'},
 {id:'k11-035', de:'sprechen (mit + Dat., über + Akk.)', f:'er spricht, hat gesprochen', en:'to talk (to, about)', ex:'Wir sprechen über den Ausflug.', g:'Verben mit Präposition'},
 {id:'k11-036', de:'teilnehmen (an + Dat.)', f:'er nimmt teil, hat teilgenommen', en:'to take part (in)', ex:'Ich nehme an einem Kurs teil.', g:'Verben mit Präposition'},
 {id:'k11-037', de:'sich erinnern (an + Akk.)', f:'hat sich erinnert', en:'to remember', ex:'Erinnerst du dich an unseren ersten Tag?', g:'Verben mit Präposition'},
 {id:'k11-038', de:'anfangen (mit + Dat.)', f:'er fängt an, hat angefangen', en:'to begin (with)', ex:'Wir fangen mit Übung 1 an.', g:'Verben mit Präposition'},
 {id:'k11-039', de:'aufhören (mit + Dat.)', f:'hat aufgehört', en:'to stop', ex:'Er hat mit dem Rauchen aufgehört.', g:'Verben mit Präposition'},
 {id:'k11-040', de:'Angst haben (vor + Dat.)', f:'hat Angst gehabt', en:'to be afraid (of)', ex:'Ich habe Angst vor großen Hunden.', g:'Verben mit Präposition'},
 {id:'k11-041', de:'sich vorbereiten (auf + Akk.)', f:'hat sich vorbereitet', en:'to prepare (for)', ex:'Mira bereitet sich auf die Prüfung vor.', g:'Verben mit Präposition'},
 // Zusammen planen
 {id:'k11-042', de:'planen', f:'hat geplant', en:'to plan', ex:'Wir planen einen Ausflug.', g:'Zusammen planen'},
 {id:'k11-043', de:'der Plan', pl:'die Pläne', en:'plan', ex:'Das ist ein guter Plan!', g:'Zusammen planen'},
 {id:'k11-044', de:'sich einigen (auf + Akk.)', f:'hat sich geeinigt', en:'to agree (on)', ex:'Wir haben uns auf Samstag geeinigt.', g:'Zusammen planen'},
 {id:'k11-045', de:'mitbringen', f:'hat mitgebracht', en:'to bring along', ex:'Wer bringt einen Kuchen mit?', g:'Zusammen planen'},
 {id:'k11-046', de:'einverstanden (mit + Dat.)', en:'in agreement (with)', ex:'Bist du mit dem Plan einverstanden?', g:'Zusammen planen'},
 {id:'k11-047', de:'das Boot', pl:'die Boote', en:'boat', ex:'Wir mieten ein Boot am See.', g:'Zusammen planen'},
 // Sprichwörter
 {id:'k11-048', de:'das Sprichwort', pl:'die Sprichwörter', en:'proverb', ex:'Kennst du dieses Sprichwort?', g:'Sprichwörter'},
 {id:'k11-049', de:'bedeuten', f:'hat bedeutet', en:'to mean', ex:'Was bedeutet das Wort?', g:'Sprichwörter'},
 {id:'k11-050', de:'das Gold', en:'gold', ex:'Der Ring ist aus Gold.', g:'Sprichwörter'}
],

grammar: [
 { id:'k11-g1', easy:'Three small words for wishes: <b>hätte gern</b> = would like to have: Ich <b>hätte gern</b> mehr Zeit. <b>wäre gern</b> = would like to be: Ich <b>wäre gern</b> am Meer. <b>würde gern</b> + a verb = would like to do: Ich <b>würde gern</b> länger <b>schlafen</b>. For advice: <b>An deiner Stelle würde ich</b> … = If I were you, I would …', vids:[{id:'4GqZbVUdeCI',t:'Konjunktiv 2 für Wunsch und höfliche Bitte (A2)',c:'A2 course'},{id:'nSFYTyIJo9k',t:'Konjunktiv II explained: wäre, hätte, könnte, sollte, möchte',c:'With English explanations'}], a1t:'möchte: die erste höfliche Form', a1:'<p>You have used this kind of form since A1: <b>möchte</b> (would like). The endings of hätte, wäre, würde, könnte and sollte are the same.</p><table><tr><th></th><th>möchte</th><th>könnte</th><th>sollte</th></tr><tr><td>ich</td><td>möchte</td><td>könnte</td><td>sollte</td></tr><tr><td>du</td><td>möchtest</td><td>könntest</td><td>solltest</td></tr><tr><td>er / sie / es</td><td>möchte</td><td>könnte</td><td>sollte</td></tr><tr><td>wir</td><td>möchten</td><td>könnten</td><td>sollten</td></tr><tr><td>ihr</td><td>möchtet</td><td>könntet</td><td>solltet</td></tr><tr><td>sie / Sie</td><td>möchten</td><td>könnten</td><td>sollten</td></tr></table>', title:'Wünsche: hätte, wäre, würde', instr:'hätte, wäre oder würde? Ergänze die richtige Form.',
   html:'<table><tr><th></th><th>haben → hätte</th><th>sein → wäre</th><th>würde + Infinitiv</th></tr>' +
   '<tr><td>ich</td><td>hätt<span class="hl">e</span></td><td>wär<span class="hl">e</span></td><td>würd<span class="hl">e</span></td></tr>' +
   '<tr><td>du</td><td>hätt<span class="hl">est</span></td><td>wär<span class="hl">st</span></td><td>würd<span class="hl">est</span></td></tr>' +
   '<tr><td>er / sie / es</td><td>hätt<span class="hl">e</span></td><td>wär<span class="hl">e</span></td><td>würd<span class="hl">e</span></td></tr>' +
   '<tr><td>wir</td><td>hätt<span class="hl">en</span></td><td>wär<span class="hl">en</span></td><td>würd<span class="hl">en</span></td></tr>' +
   '<tr><td>ihr</td><td>hätt<span class="hl">et</span></td><td>wär<span class="hl">t</span></td><td>würd<span class="hl">et</span></td></tr>' +
   '<tr><td>sie / Sie</td><td>hätt<span class="hl">en</span></td><td>wär<span class="hl">en</span></td><td>würd<span class="hl">en</span></td></tr></table>' +
   '<table><tr><th>What?</th><th>Form</th><th>Example</th></tr><tr><td>have a thing</td><td>hätte gern</td><td>Ich hätte gern einen Hund.</td></tr><tr><td>be somewhere / something</td><td>wäre gern</td><td>Sie wäre gern Ärztin.</td></tr><tr><td>do something</td><td>würde gern + Infinitiv</td><td>Wir würden gern verreisen.</td></tr><tr><td>advice</td><td>an deiner Stelle würde ich</td><td>An deiner Stelle würde ich mich ausruhen.</td></tr></table>' +
   '<div class="tip">The dots change the time: h<b>a</b>tte, w<b>a</b>r, w<b>u</b>rde = the past. h<b>ä</b>tte, w<b>ä</b>re, w<b>ü</b>rde = a wish, not real (yet).</div>' +
   '<p><b>Modal verbs</b> have their own polite or “not real” form:</p><table><tr><th>Modal verb</th><th>polite / not real</th><th>Example</th></tr><tr><td>können</td><td><b>könnte</b></td><td>Könntest du mir helfen?</td></tr><tr><td>müssen</td><td><b>müsste</b></td><td>Ich müsste mehr schlafen.</td></tr><tr><td>dürfen</td><td><b>dürfte</b></td><td>Dürfte ich kurz stören?</td></tr><tr><td>sollen</td><td><b>sollte</b></td><td>Du solltest anrufen.</td></tr><tr><td>mögen</td><td><b>möchte</b></td><td>Ich möchte zahlen.</td></tr></table>' +
   '<p><b>With wenn:</b> Wenn ich mehr Zeit <b>hätte</b>, <b>würde</b> ich ein Instrument <b>lernen</b>. (If I had more time, I would …) There is more practice in the bridge to B1.</p>',
   items:[
    {t:'mc', q:'Ich ___ gern einen Garten.', o:['wäre','hätte','würde'], a:1, e:'einen Garten haben → hätte gern.'},
    {t:'mc', q:'Es ist so kalt! Ich ___ jetzt gern in Spanien.', o:['wäre','hätte','würde'], a:0, e:'in Spanien sein → wäre gern.'},
    {t:'mc', q:'Mira ___ gern Klavier spielen lernen.', o:['hätte','wäre','würde'], a:2, e:'There is a second verb in the infinitive (lernen) → würde gern.'},
    {t:'gap', q:'Wir ___ gern mehr Zeit für die Familie. (haben)', a:['hätten'], e:'wir → hätten gern.', why:{'hatten':'Without the dots it is the past. A wish → hätten.', 'hätte':'wir → hätten.'}},
    {t:'gap', q:'Er ___ gern Pilot. (sein)', a:['wäre'], e:'er → wäre gern.', why:{'war':'Without the dots it is the past. A wish → wäre.', 'wär':'In writing: wäre.'}},
    {t:'gap', q:'Was ___ du an meiner Stelle machen? (würde)', a:['würdest'], e:'du → würdest.', why:{'wirst':'wirst = future or “become”. Here: würdest.', 'würde':'du → würdest.'}},
    {t:'order', w:'An deiner Stelle würde ich mit dem Chef sprechen', alt:['Ich würde an deiner Stelle mit dem Chef sprechen'], e:'An deiner Stelle is position 1, then würde ich, the infinitive at the end.'},
    {t:'order', w:'Ich würde gern eine Weltreise machen', alt:['Gern würde ich eine Weltreise machen','Eine Weltreise würde ich gern machen'], e:'würde in position 2, the infinitive machen at the end.'}
  ], more:[
    {t:'gap', q:'Die Kinder ___ gern eine Katze. (haben)', a:['hätten'], e:'Plural → hätten gern.', why:{'hatten':'Without the dots it is the past. A wish → hätten.'}},
    {t:'gap', q:'Ich ___ am liebsten den ganzen Tag schlafen. (würde)', a:['würde'], e:'ich → würde + infinitive.', why:{'werde':'werde = future. A wish → würde.', 'wurde':'Without the dots it is the past → würde.'}},
    {t:'mc', q:'___ du gern berühmt?', o:['Hättest','Würdest','Wärst'], a:2, e:'berühmt sein → Wärst du gern …?'},
    {t:'mc', q:'Gestern ___ ich keine Zeit.', o:['hatte','hätte'], a:0, e:'A fact in the past, not a wish → hatte, without dots.'},
    {t:'mc', q:'Ich bin so müde. – An deiner Stelle ___ ich früher ins Bett gehen.', o:['wäre','hätte','würde'], a:2, e:'Advice: An deiner Stelle würde ich + infinitive.'},
    {t:'order', w:'Wärst du jetzt gern am Meer', alt:['Wärst du gern jetzt am Meer'], e:'Yes/no question: Wärst in position 1.'},
    {t:'mc', q:'Wenn ich reich ___, würde ich ein Haus am See kaufen.', o:['bin','wäre','hätte'], a:1, e:'Not real: reich sein → wäre.'},
    {t:'mc', q:'Entschuldigung, ___ ich Sie kurz etwas fragen?', o:['durfte','dürfte','darfst'], a:1, e:'Very polite: Dürfte ich …? durfte without dots is the past.'}
  ]},
 { id:'k11-g2', easy:'Many verbs have a <b>fixed small word</b> after them (a preposition: auf, für, von …), and it is often different from English: warten <b>auf</b> = to wait <b>for</b>. You have to learn verb + preposition + case as <b>one package</b>: warten auf + Akkusativ, träumen von + Dativ.', vids:[{id:'xTuSMhHqWqA',t:'Verben mit Präpositionen und Fragewörter',c:'Deutsch mit Katharina'}], a1t:'Reflexive Verben: mich, dich, sich', a1:'<p>Many verbs with a preposition are also <b>reflexive</b>: sich freuen auf, sich kümmern um, sich interessieren für. The little word changes with the person.</p><table><tr><th></th><th>sich freuen</th></tr><tr><td>ich</td><td>freue <b>mich</b></td></tr><tr><td>du</td><td>freust <b>dich</b></td></tr><tr><td>er / sie / es</td><td>freut <b>sich</b></td></tr><tr><td>wir</td><td>freuen <b>uns</b></td></tr><tr><td>ihr</td><td>freut <b>euch</b></td></tr><tr><td>sie / Sie</td><td>freuen <b>sich</b></td></tr></table>', title:'Verben mit Präpositionen', instr:'Welche Präposition passt? Ergänze.',
   html:'<table><tr><th>+ Akkusativ</th><th>Beispiel</th></tr><tr><td>warten <span class="hl">auf</span><span class="tr">to wait for</span></td><td>Ich warte auf den Bus.</td></tr><tr><td>sich freuen <span class="hl">auf</span> (future)<span class="tr">to look forward to</span></td><td>Ich freue mich auf den Urlaub.</td></tr><tr><td>sich freuen <span class="hl">über</span> (now, past)<span class="tr">to be happy about</span></td><td>Ich freue mich über dein Geschenk.</td></tr><tr><td>denken, glauben, sich erinnern <span class="hl">an</span><span class="tr">to think of, believe in, remember</span></td><td>Denk an deinen Termin!</td></tr><tr><td>sich interessieren <span class="hl">für</span><span class="tr">to be interested in</span></td><td>Er interessiert sich für Musik.</td></tr><tr><td>sich kümmern <span class="hl">um</span><span class="tr">to look after</span></td><td>Sie kümmert sich um die Kinder.</td></tr><tr><td>bitten <span class="hl">um</span><span class="tr">to ask for</span></td><td>Ich bitte dich um Hilfe.</td></tr><tr><td>sprechen, sich ärgern <span class="hl">über</span><span class="tr">to talk about, be annoyed about</span></td><td>Wir sprechen über das Wetter.</td></tr></table>' +
   '<table><tr><th>+ Dativ</th><th>Beispiel</th></tr><tr><td>träumen <span class="hl">von</span><span class="tr">to dream of</span></td><td>Ich träume von einem Haus.</td></tr><tr><td>abhängen <span class="hl">von</span><span class="tr">to depend on</span></td><td>Das hängt vom Wetter ab.</td></tr><tr><td>sprechen, anfangen, aufhören <span class="hl">mit</span><span class="tr">to talk to, start with, stop</span></td><td>Ich fange mit der Arbeit an.</td></tr><tr><td>teilnehmen <span class="hl">an</span><span class="tr">to take part in</span></td><td>Er nimmt an dem Kurs teil.</td></tr><tr><td>helfen <span class="hl">bei</span><span class="tr">to help with</span></td><td>Hilfst du mir bei der Arbeit?</td></tr><tr><td>Angst haben <span class="hl">vor</span><span class="tr">to be afraid of</span></td><td>Sie hat Angst vor dem Test.</td></tr></table>' +
   '<div class="tip">With these verbs, <b>auf</b> and <b>über</b> always take the <b>Akkusativ</b>. <b>mit, von, vor</b> take the <b>Dativ</b>. Learn whole sentences: „Ich freue mich auf das Wochenende“ is easier to remember than a list.</div>',
   items:[
    {t:'gap', q:'Ich warte ___ meine Freundin.', a:['auf'], e:'warten auf + Akkusativ.', why:{'für':'English “for”, but German: warten auf.', 'an':'warten auf.'}},
    {t:'gap', q:'Jonas interessiert sich ___ alte Autos.', a:['für'], e:'sich interessieren für + Akkusativ.', why:{'in':'English “in”, but German: sich interessieren für.', 'an':'sich interessieren für.'}},
    {t:'gap', q:'Mira träumt ___ einer Reise nach Japan.', a:['von'], e:'träumen von + Dativ.', why:{'über':'träumen von.', 'auf':'träumen von.'}},
    {t:'mc', q:'Morgen beginnt der Urlaub. Ich freue mich schon ___!', o:['über den Urlaub','auf den Urlaub','auf dem Urlaub'], a:1, e:'Something in the future: sich freuen auf + Akkusativ.'},
    {t:'mc', q:'Wer kümmert sich ___ das Essen?', o:['für','über','um'], a:2, e:'sich kümmern um + Akkusativ.'},
    {t:'gap', q:'Denkst du bitte an d___ Milch? (die)', a:['ie'], e:'denken an + Akkusativ: an die Milch.', why:{'er':'denken an + Akkusativ → die Milch.'}},
    {t:'gap', q:'Ich habe Angst vor d___ Hund. (der)', a:['em'], e:'Angst haben vor + Dativ: vor dem Hund.', why:{'en':'vor takes the Dativ here → dem Hund.'}},
    {t:'order', w:'Wir freuen uns auf das Wochenende', alt:['Auf das Wochenende freuen wir uns'], e:'sich freuen auf: the reflexive word uns comes after the verb.'}
  ], more:[
    {t:'gap', q:'Wir müssen ___ unsere Pläne sprechen. (about)', a:['über'], e:'sprechen über + Akkusativ (a topic).', why:{'mit':'mit is for the person. A topic → über.', 'von':'von needs the Dativ (von unseren Plänen). Here you see the Akkusativ unsere Pläne → über.'}},
    {t:'gap', q:'Er hat ___ dem Rauchen aufgehört.', a:['mit'], e:'aufhören mit + Dativ.', why:{'von':'aufhören mit.'}},
    {t:'mc', q:'Vielen Dank! Ich habe mich sehr ___ gefreut.', o:['auf dein Geschenk','über dein Geschenk','für dein Geschenk'], a:1, e:'Something you already have: sich freuen über.'},
    {t:'mc', q:'Erinnerst du dich ___ unseren Lehrer?', o:['an','von','auf'], a:0, e:'sich erinnern an + Akkusativ.'},
    {t:'gap', q:'Sie nimmt ___ einem Deutschkurs teil.', a:['an'], e:'teilnehmen an + Dativ.', why:{'in':'English “in”, but German: teilnehmen an.'}},
    {t:'order', w:'Lena bereitet sich auf die Prüfung vor', alt:['Auf die Prüfung bereitet sich Lena vor'], e:'sich vorbereiten auf; the prefix vor goes to the end.'},
    {t:'gap', q:'Darf ich Sie ___ einen Rat bitten?', a:['um'], e:'bitten um + Akkusativ.', why:{'für':'English “for”, but German: bitten um.'}},
    {t:'mc', q:'Anil hilft Lena ___ dem Umzug.', o:['bei','für','an'], a:0, e:'helfen bei + Dativ: bei dem Umzug.'},
    {t:'mc', q:'Machen wir das Picknick? – Das hängt ___ Wetter ab.', o:['über das','vom','auf das'], a:1, e:'abhängen von + Dativ: vom Wetter.'}
  ]},
 { id:'k11-g3', easy:'To ask about the thing after auf, für, von …, build a new question word: <b>wo + auf / für / von …</b> (with an r in the middle before a vowel: wo<b>r</b>auf). warten auf → <b>Worauf</b> wartest du? (What are you waiting for?) sich interessieren für → <b>Wofür</b> …? For <b>people</b> you don’t use wo-: <b>Auf wen</b> wartest du? (Who are you waiting for?)', vids:[{id:'dYvOsSYF0vs',t:'German question words with prepositions',c:'With English explanations'}], a1t:'wer, wen, wem, was', a1:'<table><tr><th></th><th>Person</th><th>Sache</th></tr><tr><td>Nominativ</td><td><b>Wer</b> kommt?</td><td><b>Was</b> ist das?</td></tr><tr><td>Akkusativ</td><td><b>Wen</b> siehst du?</td><td><b>Was</b> siehst du?</td></tr><tr><td>Dativ</td><td><b>Wem</b> hilfst du?</td><td>–</td></tr></table><p>wer, wen, wem have the same endings as der, den, dem.</p>', title:'Worauf? Wofür? Auf wen?', instr:'Bilde das richtige Fragewort.',
   html:'<table><tr><th></th><th>Sache (thing)</th><th>Person</th></tr>' +
   '<tr><td>warten auf</td><td>Wo<b>r</b>auf wartest du? – Auf den Bus.</td><td>Auf <span class="hl">wen</span> wartest du? – Auf Mira.</td></tr>' +
   '<tr><td>sprechen über</td><td>Wo<b>r</b>über sprecht ihr?</td><td>Über <span class="hl">wen</span> sprecht ihr?</td></tr>' +
   '<tr><td>träumen von</td><td>Wovon träumst du?</td><td>Von <span class="hl">wem</span> träumst du?</td></tr>' +
   '<tr><td>sich interessieren für</td><td>Wofür interessierst du dich?</td><td>Für <span class="hl">wen</span> …?</td></tr>' +
   '<tr><td>anfangen mit</td><td>Womit fangen wir an?</td><td>Mit <span class="hl">wem</span> …?</td></tr></table>' +
   '<p>You put an <b>r</b> in between when the preposition starts with a vowel: wo<b>r</b>auf, wo<b>r</b>an, wo<b>r</b>über, wo<b>r</b>um. No r: wofür, womit, wovon, wovor, wozu.</p>' +
   '<div class="tip">In the answer you can use <b>da(r)-</b> for a thing that is already clear: Freust du dich auf den Urlaub? – Ja, ich freue mich <b>darauf</b>. For people: Ja, ich warte <b>auf sie</b>. You will practise this more in B1.</div>',
   items:[
    {t:'gap', q:'___ wartest du? – Auf den Zug.', a:['Worauf'], e:'A thing: wo + r + auf → Worauf.', why:{'Auf was':'You hear this in spoken German. Better: Worauf.', 'Woauf':'With a vowel you need an r: Worauf.', 'Auf wen':'der Zug is a thing → Worauf.'}},
    {t:'gap', q:'___ interessierst du dich? – Für Kunst.', a:['Wofür'], e:'A thing: wo + für → Wofür.', why:{'Worfür':'No r before a consonant: Wofür.', 'Für was':'Better: Wofür.', 'Für wen':'die Kunst is a thing → Wofür.'}},
    {t:'mc', q:'___ denkst du? – An meine Oma.', o:['Woran','An wen','An wem'], a:1, e:'A person, an + Akkusativ → An wen.'},
    {t:'mc', q:'___ träumst du? – Von einem großen Garten.', o:['Wovon','Von wem','Worvon'], a:0, e:'A thing → Wovon (no r).'},
    {t:'mc', q:'___ hast du gesprochen? – Mit dem Vermieter.', o:['Womit','Mit wen','Mit wem'], a:2, e:'A person, mit + Dativ → Mit wem.'},
    {t:'gap', q:'___ ärgerst du dich? – Über das Wetter.', a:['Worüber'], e:'A thing: wo + r + über → Worüber.', why:{'Woüber':'With a vowel you need an r: Worüber.', 'Über was':'Better: Worüber.'}},
    {t:'order', w:'Worauf freust du dich am meisten', e:'Question word, verb, subject, reflexive word.'},
    {t:'order', w:'Um wen kümmert sich Frau Berger', alt:['Um wen kümmert Frau Berger sich'], e:'A person → Um wen.'}
  ], more:[
    {t:'gap', q:'___ hast du Angst? – Vor der Prüfung.', a:['Wovor'], e:'A thing: wo + vor → Wovor.', why:{'Vor was':'Better: Wovor.', 'Worvor':'No r before a consonant: Wovor.'}},
    {t:'gap', q:'___ fangen wir an? – Mit Übung 3.', a:['Womit'], e:'A thing: wo + mit → Womit.', why:{'Mit was':'Better: Womit.', 'Mit wem':'Übung 3 is a thing → Womit.'}},
    {t:'mc', q:'___ wartet ihr? – Auf unsere Freunde.', o:['Worauf','Auf wem','Auf wen'], a:2, e:'People, warten auf + Akkusativ → Auf wen.'},
    {t:'mc', q:'Freust du dich auf das Konzert? – Ja, ich freue mich sehr ___!', o:['darauf','auf es','worauf'], a:0, e:'A thing that is already clear: da + r + auf → darauf.'},
    {t:'order', w:'Worüber habt ihr gestern gesprochen', e:'Worüber, then habt ihr, the Partizip at the end.'}
  ]}
],

hoeren: [
 { id:'k11-hb1', buch:{b:'KB', t:'Aufgabe 7a und b', note:'Kapitel 11, Kajaktour am Samstag'}, title:'Hören 1: Wer kümmert sich worum?', sit:'Eine Gruppe von Freunden plant für Samstag eine Tour mit dem Kajak. Wer macht was?',
   items:[
    {t:'mc', q:'Wann und wo treffen sich die Freunde?', o:['um 9 Uhr am Bahnhof','um 9.18 Uhr am See','um 8 Uhr bei Linda'], a:0},
    {t:'mc', q:'Wer kümmert sich um die Fahrkarten?', o:['Linda','Mereth','Thilo'], a:2},
    {t:'tf', q:'Sie müssen die Kajaks noch reservieren.', a:false, e:'Linda hat sie schon letzte Woche reserviert.'},
    {t:'mc', q:'Was bringt Mereth mit?', o:['ein Brot','einen Apfelkuchen','eine Kamera'], a:1},
    {t:'mc', q:'Warum kommt Markus nicht mit?', o:['Er muss für eine Prüfung lernen.','Er ist krank.','Er hat Angst vor Wasser.'], a:0}
   ]},
 { id:'k11-hb2', buch:{b:'KB', t:'Aufgabe 3a und b', note:'Kapitel 11, Radio-Umfrage'}, title:'Hören 2: Keine Zeit!', sit:'Im Radio erzählen drei Frauen, warum sie so wenig Zeit haben und was sie gern machen würden.',
   items:[
    {t:'mc', q:'Person 1: Was ist die Frau von Beruf?', o:['Lehrerin','Krankenschwester','Verkäuferin'], a:1},
    {t:'mc', q:'Person 1: Was würde sie gern machen?', o:['mit ihrem Mann ins Kino gehen','ein Geschäft aufmachen','weniger lesen'], a:0},
    {t:'mc', q:'Person 2: Wann kommt die Frau abends nach Hause?', o:['um sechs','um sieben','um neun'], a:2},
    {t:'tf', q:'Person 2: Sie hat samstags und sonntags frei.', a:false, e:'Sie hat nur sonntags frei.'},
    {t:'mc', q:'Person 3: Was macht die Studentin neben dem Studium?', o:['Sie arbeitet in einem Büro.','Sie arbeitet in einem Café.','Sie passt auf Kinder auf.'], a:0},
    {t:'mc', q:'Person 3: Was für ein Tier hätte sie gern?', o:['ein Pferd','eine Katze','einen Hund'], a:2}
   ]},
 { id:'k11-hb3', opt:true, buch:{b:'KB', t:'Aufgabe 1b', note:'Kapitel 11, Opa erzählt'}, title:'Hören 3: Opa erzählt aus seinem Leben', sit:'Ein Großvater erzählt von verschiedenen Zeiten in seinem Leben.',
   items:[
    {t:'mc', q:'Wem hat Opa als Kind oft geholfen?', o:['seiner Mutter im Kiosk','seinem Vater im Garten','den Nachbarn'], a:0},
    {t:'mc', q:'Wo hat er seine Frau kennengelernt?', o:['bei der Arbeit','auf einer Party','auf einem Schiff'], a:1},
    {t:'mc', q:'Warum sind sie mit dem Schiff nach Amerika gefahren?', o:['Er hatte Angst vor dem Fliegen.','Das Schiff war schneller.','Fliegen war damals teuer.'], a:2},
    {t:'tf', q:'Opa wollte für immer in Amerika bleiben.', a:false, e:'Er hatte Heimweh.'},
    {t:'mc', q:'Was macht Opa seit dem Ende von seiner Arbeit?', o:['Er macht jeden Tag Sport.','Er reist um die Welt.','Er arbeitet wieder im Kiosk.'], a:0}
   ]},
 { id:'k11-hb4', opt:true, buch:{b:'AB', t:'Übung 8b und R3', note:'Kapitel 11, Verabredung und zwei Personen ohne Zeit'}, title:'Prüfung üben: Termine und Probleme', sit:'Zuerst verabreden sich zwei Personen zum Schwimmen (Übung 8b). Dann erzählen zwei Personen von ihrem Stress (R3).',
   items:[
    {t:'mc', q:'Übung 8b: Wann gehen die zwei schwimmen?', o:['morgen Abend','am Samstagvormittag','am Sonntag'], a:1},
    {t:'mc', q:'Übung 8b: Um wie viel Uhr fahren sie ungefähr los?', o:['um 8 Uhr','um 9 Uhr','um 10 Uhr'], a:2},
    {t:'mc', q:'R3, Person 1: Was hat ihr Mann letztes Jahr gemacht?', o:['Er war mit den Kindern allein im Urlaub.','Er hat viel mehr gearbeitet.','Er ist ausgezogen.'], a:0},
    {t:'mc', q:'R3, Person 2: Wie viele Stunden arbeitet die Person normalerweise pro Woche?', o:['10','20','40'], a:1},
    {t:'tf', q:'R3, Person 2: Sie möchte sich eine neue Stelle suchen.', a:true}
   ]}
],
diktat: { id:'k11-dik', s:[
 'Ich hätte gern mehr Zeit für mich.',
 'Worauf wartest du denn?',
 'An deiner Stelle würde ich mich ausruhen.',
 'Wer kümmert sich um die Fahrkarten?',
 'Wir freuen uns auf das Wochenende.',
 'Die Zeit vergeht so schnell!'
]},

lesen: [
 { id:'k11-l1', title:'Lesen 1: Eine Stunde mehr am Tag', kind:'Magazin · Unsere Leserinnen und Leser antworten', instr:'Lies die Antworten auf die Frage: „Was würden Sie mit einer Stunde mehr am Tag machen?“',
   text:'Tarek, 34, Koch: Ich würde sie meiner Tochter schenken. Wenn ich abends nach Hause komme, schläft sie meistens schon. Mit dieser Stunde könnte ich ihr jeden Abend eine Geschichte vorlesen. Im Moment geht das nur am Montag, da ist das Restaurant geschlossen. Darauf freuen wir uns beide die ganze Woche.\n\nIngrid, 71, Rentnerin: Eine Stunde mehr? Nein, danke! Ich habe genug Zeit. Früher habe ich als Lehrerin gearbeitet und mich um drei Kinder gekümmert, da wäre das schön gewesen. Heute nehme ich an einem Malkurs teil, treffe Freundinnen und lerne Italienisch. Mein Tipp für junge Leute: Wartet nicht auf die Rente! Macht jeden Tag eine kleine Sache, die euch glücklich macht.\n\nYuki, 23, Studentin: Ehrlich gesagt, ich würde einfach schlafen! Ich studiere, arbeite 20 Stunden pro Woche in einem Supermarkt und bereite mich gerade auf eine Prüfung vor. Meine Freunde sagen: „An deiner Stelle würden wir weniger arbeiten.“ Aber wer bezahlt dann meine Miete?\n\nMarkus, 45, Programmierer: Vor einem Jahr hätte ich gesagt: arbeiten. Dann hatte ich Probleme mit dem Herzen. Seit dieser Zeit schalte ich mein Handy um 18 Uhr aus und gehe eine Stunde spazieren, bei jedem Wetter. Diese Stunde war immer da. Ich habe sie nur nicht gesehen.',
   gloss:[['da wäre das schön gewesen','that would have been nice then'],['ehrlich gesagt','to be honest'],['ausschalten','to switch off'],['das Herz','heart'],['bei jedem Wetter','in all weathers']],
   items:[
    {t:'mc', q:'Warum kann Tarek seiner Tochter nicht jeden Abend vorlesen?', o:['Er arbeitet abends im Restaurant.','Er liest nicht gern.','Seine Tochter mag keine Geschichten.'], a:0},
    {t:'tf', q:'Ingrid hätte heute gern eine Stunde mehr.', a:false, e:'Sie sagt: „Nein, danke! Ich habe genug Zeit.“'},
    {t:'mc', q:'Was meint Ingrid mit „Wartet nicht auf die Rente“?', o:['Geht früher in Rente.','Genießt euer Leben jetzt schon.','Spart mehr Geld.'], a:1},
    {t:'mc', q:'Warum arbeitet Yuki nicht weniger?', o:['Die Arbeit macht ihr viel Spaß.','Ihr Chef erlaubt es nicht.','Sie braucht das Geld für die Wohnung.'], a:2},
    {t:'mc', q:'Wer hat sein Leben geändert, weil er krank war?', o:['Tarek','Markus','Yuki'], a:1},
    {t:'tf', q:'Markus geht nur bei gutem Wetter spazieren.', a:false, e:'Er geht bei jedem Wetter.'}
   ]},
 { id:'k11-l2', title:'Lesen 2: Wir planen Lenas Überraschung', kind:'Gruppenchat · „Pssst! Lena wird 31“', instr:'Lies den Chat. Wer macht was?',
   text:'Mira: Hallo zusammen! Lenas Geburtstag ist am 12. Juli, das ist ein Samstag. Ich würde gern eine Überraschung für sie organisieren. Habt ihr Ideen?\n\nJonas: Wie wäre es mit einem Picknick am See? Sie träumt doch schon lange von einem Tag ohne Computer. Wir könnten auch zwei Boote mieten. Darum kann ich mich kümmern, mein Onkel arbeitet dort.\n\nAnil: Super Idee! Ich hätte aber Angst vor Regen. Letztes Jahr im Juli war das Wetter furchtbar. An eurer Stelle würde ich auch einen Plan B haben. Wir könnten bei Regen in meine Wohnung gehen. Ich koche dann Dal Bhat für alle!\n\nMira: Perfekt, dann sind wir uns einig. Ich backe den Kuchen und denke an die Kerzen. Frau Berger, könnten Sie Lena um elf Uhr abholen? Sie darf nichts merken!\n\nFrau Berger: Sehr gern! Ich sage ihr, dass ich Hilfe beim Einkaufen brauche. Wofür soll ich noch Geld einsammeln? Hat Lena einen Wunsch?\n\nJonas: Sie hätte gern eine gute Kamera, aber die ist teuer. Wenn jeder 20 Euro gibt, reicht es. Wir sind zwölf Personen.\n\nFrau Berger: Einverstanden. Bitte gebt mir das Geld bis zum 5. Juli. Ich freue mich schon auf ihr Gesicht!',
   gloss:[['die Überraschung','surprise'],['sich einig sein','to agree'],['die Kerze','candle'],['einsammeln','to collect'],['es reicht','it is enough']],
   items:[
    {t:'mc', q:'Was machen die Freunde bei Regen?', o:['Sie feiern bei Anil.','Sie feiern an einem anderen Tag.','Sie gehen ins Restaurant.'], a:0},
    {t:'mc', q:'Wer kümmert sich um die Boote?', o:['Mira','Jonas','Anil'], a:1},
    {t:'mc', q:'Was sagt Frau Berger zu Lena?', o:['Sie sagt ihr die Wahrheit.','Sie braucht einen Arzt.','Sie braucht Hilfe beim Einkaufen.'], a:2},
    {t:'mc', q:'Wie viel Geld kommt für die Kamera zusammen?', o:['120 Euro','200 Euro','240 Euro'], a:2, e:'Zwölf Personen, jeder gibt 20 Euro.'},
    {t:'tf', q:'Lena weiß schon alles.', a:false, e:'Sie darf nichts merken, es ist eine Überraschung.'},
    {t:'mc', q:'Bis wann sollen alle bezahlen?', o:['bis zum 5. Juli','bis zum 12. Juli','am Geburtstag'], a:0}
   ]}
],

schreiben: [
 { id:'k11-w1', chk:[['\\b(hätt|wär|würd)(e|en|est|et|st|t)\\b','gi',2,'Two wishes with hätte, wäre or würde'],['\\b(auf|für|um|von|über|an|mit) (den|die|das|dem|der|meine|meinen|mein|meiner|eine|einen|einem|einer)\\b','gi',1,'A verb with its preposition (träumen von …)'],['\\b(weil|denn|deshalb)\\b','gi',1,'A reason']], title:'Schreiben 1: Mehr Zeit!', min:40,
   task:'Schreib einen Beitrag für das Magazin: „Was würdest du mit einer Stunde mehr am Tag machen?“ (50 bis 70 Wörter).',
   points:['Wie sieht dein Alltag aus? Hast du genug Zeit?','Was würdest du mit der Stunde machen?','Was hättest du gern? Wo wärst du gern?','Welchen Tipp gibst du anderen?'],
   phrases:['Im Moment habe ich wenig Zeit, weil …','Mit einer Stunde mehr würde ich …','Ich hätte gern …','Ich wäre gern öfter …','Ich träume von …','An eurer Stelle würde ich …'],
   model:'Im Moment habe ich wenig Zeit, weil ich studiere und am Wochenende arbeite. Mit einer Stunde mehr würde ich jeden Tag mit meiner Mutter telefonieren. Ich denke oft an meine Familie in Nepal und hätte gern mehr Kontakt. Außerdem wäre ich gern öfter in der Natur. Mein Tipp: An eurer Stelle würde ich abends das Handy ausschalten. So bekommt man ganz einfach eine Stunde geschenkt!' },
 { id:'k11-w2', opt:true, chk:[['\\b(verpasst|verpassen|Zug|Bus|Koffer|Frau|Mann)\\b','g',2,'The keywords in your story'],['\\b(als|plötzlich|dann|zuerst|am Ende|danach)\\b','gi',2,'Words that connect the story'],['\\b(war|waren|hatte|hatten|bin|habe|ist|hat|haben|sind|kam|ging)\\b','gi',4,'You tell it in the past']], title:'Schreiben 2: Eine Geschichte aus fünf Wörtern', min:40,
   task:'Schreib eine kleine Geschichte mit diesen Wörtern: Bahnhof, Zug verpasst, Koffer, alte Frau, Kaffee (60 bis 80 Wörter).',
   points:['Wann und wo beginnt die Geschichte?','Was ist passiert?','Wer kommt dazu?','Wie endet die Geschichte? Passt ein Sprichwort?'],
   phrases:['An einem kalten Morgen …','Als ich am Bahnhof ankam, …','Plötzlich …','Zuerst …, dann …','Am Ende …','Wie sagt man so schön: …'],
   model:'An einem kalten Morgen war ich zu spät am Bahnhof. Ich hatte einen schweren Koffer und habe den Zug verpasst. Ich war sehr traurig, denn ich hatte ein Vorstellungsgespräch. Plötzlich kam eine alte Frau und hat mir einen Kaffee gegeben. Wir haben lange gesprochen. Am Ende hat sie gesagt: „Ich bin Chefin von einer Firma, und wir suchen jemanden wie Sie!“ Wie sagt man so schön: Kommt Zeit, kommt Rat.' }
],

sprechen: [
 { id:'k11-s1', t:'shadow', title:'Nachsprechen: Zeit und Wünsche', lines:[
   'Ich hätte gern mehr Zeit für meine Freunde.',
   'Ich wäre jetzt gern am Meer.',
   'Was würdest du an meiner Stelle machen?',
   'An deiner Stelle würde ich mit ihr sprechen.',
   'Worauf freust du dich am meisten?',
   'Wer kümmert sich um das Essen?',
   'Ich bin einverstanden, das ist ein guter Plan.',
   'Besser spät als nie!' ]},
 { id:'k11-s2', opt:true, t:'cards', title:'Partner-Spiel: Worauf? Wofür? Wovon?', sit:'Zieh eine Karte und stell deinem Partner eine Frage mit diesem Verb. Er oder sie antwortet mit einem ganzen Satz. Dann tauscht ihr.', theme:'Thema: Verben mit Präpositionen',
   words:['warten auf','sich freuen auf','träumen von','Angst haben vor','sich interessieren für','denken an','sich ärgern über','sprechen mit','sich kümmern um','sich erinnern an','anfangen mit','sprechen über'],
   model:[['Worauf freust du dich?','Ich freue mich auf den Sommer.'],['Wovon träumst du?','Ich träume von einer Reise nach Neuseeland.'],['Mit wem sprichst du über Probleme?','Ich spreche mit meiner Schwester darüber.'],['Worüber ärgerst du dich?','Ich ärgere mich über laute Leute im Zug.']] },
 { id:'k11-s3', t:'role', title:'Rollenspiel: Wir planen ein Picknick', sit:'Wie Goethe A2, Sprechen Teil 3: Ihr plant zusammen ein Picknick mit Freunden. Findet einen Termin und verteilt die Aufgaben.',
   a:{ who:'Person A', tasks:['Du hast am Samstag ab 13 Uhr und am Sonntagvormittag Zeit.','Schlag einen Ort vor.','Frag, wer sich um das Essen kümmert.','Sag, was du mitbringst.'] },
   b:{ who:'Person B', tasks:['Du musst am Samstag bis 14 Uhr arbeiten, am Sonntag schläfst du gern lange.','Reagiere auf den Ort und schlag etwas anderes vor.','Sag, worum du dich kümmerst.','Hast du einen Plan für schlechtes Wetter?'] },
   phrases:['Wann hättest du Zeit?','Wie wäre es mit … ?','Wir könnten …','Wer kümmert sich um … ?','Ich könnte … mitbringen.','Und was machen wir, wenn es regnet?','Damit bin ich einverstanden.','Also, wir treffen uns …'],
   model:[{s:'A', t:'Ich würde gern ein Picknick mit unseren Freunden machen. Wann hättest du Zeit?'},{s:'B', t:'Schöne Idee! Am Samstag muss ich bis 14 Uhr arbeiten. Danach geht es.'},{s:'A', t:'Samstag passt gut. Wie wäre es um 15 Uhr im Park an der Donau?'},{s:'B', t:'Dort ist es am Samstag immer so voll. Wir könnten auch an den See fahren.'},{s:'A', t:'Gut, der See ist noch schöner. Wer kümmert sich um das Essen?'},{s:'B', t:'Ich könnte einen Salat machen. Bringst du Getränke und Brot mit?'},{s:'A', t:'Ja, gern. Und was machen wir, wenn es regnet?'},{s:'B', t:'Dann essen wir einfach bei mir. Also, Samstag, 15 Uhr, am See!'}] },
 { id:'k11-s4', opt:true, t:'talk', title:'Monolog: Zeit in meinem Leben', sit:'Wie Goethe A2, Sprechen Teil 2: Erzähl deinem Partner etwas über dich und deine Zeit (1 bis 2 Minuten).',
   points:['Wofür brauchst du am meisten Zeit?','Wofür hättest du gern mehr Zeit?','Wie war das, als du ein Kind warst?','Ist Pünktlichkeit für dich wichtig?','Wo wärst du gern in zehn Jahren?'],
   model:'Am meisten Zeit brauche ich im Moment für mein Studium und für das Deutschlernen. Ich hätte gern mehr Zeit für Sport und für meine Freunde. Als ich ein Kind war, war jeder Tag sehr lang. Wir haben draußen gespielt und nie auf die Uhr gesehen. In Deutschland habe ich gelernt, dass Pünktlichkeit wichtig ist. Am Anfang bin ich oft zu spät gekommen, aber jetzt bin ich meistens fünf Minuten früher da. In zehn Jahren wäre ich gern in einer eigenen Wohnung, mit einer guten Arbeit und vielleicht mit einem Hund.' }
],

aussprache: { id:'k11-aus', title:'Wichtige Informationen betonen',
  html:'<p>In Kapitel 9 you learned: the most important word is the strongest. Now play with it. The <b>same sentence</b> can answer different questions, only the stress changes:</p><table><tr><th>Question</th><th>Answer</th></tr><tr><td>Wer hat den Zug verpasst?</td><td><b>JONAS</b> hat den Zug verpasst.</td></tr><tr><td>Was hat Jonas verpasst?</td><td>Jonas hat den <b>ZUG</b> verpasst.</td></tr><tr><td>Hat Jonas den Zug bekommen?</td><td>Jonas hat den Zug ver<b>PASST</b>.</td></tr></table><p>The strong word is a bit <b>louder, longer and higher</b>. The part of the word that is stressed stays the same: ver<b>PAS</b>sen, <b>AN</b>fangen, be<b>DEU</b>ten.</p><div class="tip">Verbs you can split are stressed on the <b>prefix</b>: <b>AN</b>fangen, <b>MIT</b>bringen, <b>AUF</b>hören. Verbs you can’t split are stressed on the second part: ver<b>SCHIE</b>ben, be<b>DEU</b>ten, er<b>IN</b>nern.</div>',
  groups:[ {label:'vorne betont', words:['anfangen','aufhören','mitbringen','ausruhen','vorbereiten','teilnehmen']},
           {label:'in der Mitte betont', words:['verpassen','vergehen','bedeuten','verschieben','erinnern','beeilen']} ],
  tongue:'Zwischen zwölf und zwei Uhr zählt Zoe zweiundzwanzig Züge.',
  instr:'Welches Wort oder welcher Teil ist am stärksten?',
  items:[
   {t:'mc', q:'Wer bringt den Kuchen mit? – Mira bringt den Kuchen mit.', o:['Mira','Kuchen','mit'], a:0, e:'The question asks Wer?'},
   {t:'mc', q:'Was bringt Mira mit? – Mira bringt den Kuchen mit.', o:['Mira','Kuchen','bringt'], a:1, e:'The question asks Was?'},
   {t:'mc', q:'Fahren wir am Freitag? – Nein, wir fahren am Samstag.', o:['wir','fahren','Samstag'], a:2, e:'Samstag corrects Freitag.'},
   {t:'mc', q:'anfangen', o:['AN-fangen','an-FANG-en','an-fang-EN'], a:0, e:'Separable verb → the prefix is stressed.'},
   {t:'mc', q:'verschieben', o:['VER-schieben','ver-SCHIE-ben','ver-schie-BEN'], a:1, e:'ver- is never stressed.'},
   {t:'mc', q:'bedeuten', o:['BE-deuten','be-DEU-ten','be-deu-TEN'], a:1, e:'be- is never stressed.'},
   {t:'mc', q:'mitbringen', o:['MIT-bringen','mit-BRING-en','mit-bring-EN'], a:0, e:'Separable verb → the prefix is stressed.'},
   {t:'mc', q:'Kommst du mit dem Auto? – Nein, ich komme mit dem Rad.', o:['ich','komme','Rad'], a:2, e:'Rad corrects Auto.'}
  ]},

test: { id:'k11-test', items:[
 {t:'mc', q:'Schnell, der Zug fährt gleich! Wir müssen uns ___.', o:['beeilen','ausruhen','erinnern'], a:0, e:'sich beeilen = to hurry.'},
 {t:'gap', q:'Ich kann am Montag nicht. Können wir den Termin auf Dienstag ___? (ver…)', a:['verschieben|verlegen'], e:'einen Termin verschieben = to move an appointment.'},
 {t:'mc', q:'Mit 66 hört Herr Lang auf zu arbeiten. Er geht in ___.', o:['Zukunft','Rente','Ausbildung'], a:1, e:'in Rente gehen = to retire.'},
 {t:'mc', q:'Der Bus kommt um 9.00 Uhr, und wir sind um 8.50 Uhr da. Wir sind ___ da.', o:['faul','eilig','rechtzeitig'], a:2, e:'rechtzeitig = in good time.'},
 {t:'mc', q:'„Besser spät als nie“ sagt man, wenn …', o:['etwas endlich doch noch passiert.','jemand zu früh kommt.','etwas unmöglich ist.'], a:0, e:'Better late than never.'},
 {t:'gap', q:'Ich ___ gern mehr Freizeit. (haben)', a:['hätte'], e:'A wish: haben → hätte gern.', why:{'hatte':'Without the dots it is the past → hätte.', 'würde':'mehr Freizeit haben → hätte gern.'}},
 {t:'gap', q:'Wir ___ jetzt gern am Strand. (sein)', a:['wären'], e:'A wish: sein → wir wären gern.', why:{'waren':'Without the dots it is the past → wären.', 'wäre':'wir → wären.'}},
 {t:'mc', q:'Lena ___ gern tanzen lernen.', o:['hätte','würde','wäre'], a:1, e:'With an infinitive → würde gern.'},
 {t:'order', w:'An deiner Stelle würde ich mehr schlafen', alt:['Ich würde an deiner Stelle mehr schlafen'], e:'An deiner Stelle + würde ich + infinitive at the end.'},
 {t:'gap', q:'Wir warten schon 20 Minuten ___ den Bus.', a:['auf'], e:'warten auf + Akkusativ.', why:{'für':'warten auf, not für.'}},
 {t:'gap', q:'Anil interessiert sich ___ Computer.', a:['für'], e:'sich interessieren für.', why:{'in':'sich interessieren für.'}},
 {t:'mc', q:'Sie träumt ___ einem großen Haus.', o:['über','an','von'], a:2, e:'träumen von + Dativ.'},
 {t:'mc', q:'Ich freue mich ___ Ferien nächste Woche.', o:['auf die','über den','auf den'], a:0, e:'Future: sich freuen auf + Akkusativ: die Ferien (plural).'},
 {t:'gap', q:'Er hat Angst vor d___ Prüfung. (die)', a:['er'], e:'vor + Dativ: vor der Prüfung.', why:{'ie':'Angst haben vor + Dativ → der Prüfung.'}},
 {t:'gap', q:'___ wartest du? – Auf eine E-Mail.', a:['Worauf'], e:'A thing: Worauf.', why:{'Auf was':'Better: Worauf.', 'Auf wen':'eine E-Mail is a thing → Worauf.'}},
 {t:'mc', q:'___ sprichst du? – Mit meinem Bruder.', o:['Womit','Mit wem','Mit wen'], a:1, e:'A person, mit + Dativ → Mit wem.'},
 {t:'mc', q:'___ kümmerst du dich? – Um den Garten.', o:['Worum','Wofür','Um wen'], a:0, e:'A thing: wo + r + um → Worum.'},
 {t:'order', w:'Worüber hast du dich geärgert', e:'Worüber, then hast du dich, the Partizip at the end.'},
 {t:'mc', q:'„10 Uhr c. t.“ an der Universität heißt:', o:['Es beginnt genau um 10.00 Uhr.','Es beginnt um 9.45 Uhr.','Es beginnt um 10.15 Uhr.'], a:2, e:'c. t. = the academic quarter: 15 minutes later.'},
 {t:'mc', q:'Welcher Teil ist in „aufhören“ betont?', o:['hö','auf','ren'], a:1, e:'Separable verbs are stressed on the prefix: AUFhören.'}
]}
};

window.KAP[11].buch = [
  { b: 'KB', t: 'Aufgabe 1b', note: 'Opa erzählt aus seinem Leben' }, { b: 'KB', t: 'Aufgabe 3a und b', note: 'Radio-Umfrage: Keine Zeit' },
  { b: 'KB', t: 'Aufgabe 7a und b', note: 'Kajaktour planen' },
  { b: 'AB', t: 'Übung 1c', note: 'Opa erzählt weiter' }, { b: 'AB', t: 'Übung 5c', note: 'Bitten, Wünsche, Ratschläge' },
  { b: 'AB', t: 'Übung 8b', note: 'Verabredung zum Schwimmen' }, { b: 'AB', t: 'Übung 10a', note: 'Aussprache: Satzakzent' },
  { b: 'AB', t: 'Übung 13b', note: 'Ausdrücke mit Zeit' }, { b: 'AB', t: 'R3', note: 'Das kann ich nach Kapitel 11: Keine Zeit' }
];

window.KAP[11].core = ['k11-001','k11-002','k11-003','k11-004','k11-005','k11-007','k11-008','k11-009','k11-013','k11-014','k11-015','k11-017','k11-018','k11-019','k11-020','k11-022',
  'k11-023','k11-024','k11-025','k11-026','k11-027','k11-029','k11-030','k11-031','k11-032','k11-033','k11-034','k11-035','k11-037','k11-038','k11-039','k11-040','k11-041',
  'k11-042','k11-043','k11-045','k11-046','k11-049'];
