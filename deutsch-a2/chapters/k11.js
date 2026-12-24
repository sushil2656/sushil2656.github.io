/* Kapitel 11: Wie die Zeit vergeht! Original material written for this site. */
(window.KAP = window.KAP || {})[11] = {
n: 11, title: 'Wie die Zeit vergeht!', en: 'Time and wishes', hours: 10,
intro: "Wofür hättest du gern mehr Zeit? In diesem Kapitel sprichst du über Wünsche und gibst Tipps. Du planst mit anderen einen Ausflug und lernst ein paar Sprichwörter.",
goals: [
 ['über Lebensphasen und früher sprechen', 'talk about stages of life and the past'],
 ['Wünsche äußern: Ich hätte gern mehr Zeit.', 'express wishes: I would like to have more time.'],
 ['Ratschläge geben: An deiner Stelle würde ich …', 'give advice: If I were you, I would …'],
 ['gemeinsam etwas planen', 'plan something together'],
 ['genau nachfragen: Worauf wartest du?', 'ask precisely: What are you waiting for?'],
 ['sagen, worauf ich warte und woran ich denke', 'say what I am waiting for and what I am thinking of'],
 ['einfache Sprichwörter verstehen', 'understand simple proverbs'],
 ['eine Geschichte aus Stichwörtern schreiben', 'write a story from keywords'],
 ['wichtige Informationen im Satz betonen', 'stress the important information in a sentence']
],
culture: { t: "Bitte pünktlich! Und vier Sprichwörter", e: "On time, please! And four sayings", p: [
 [
  ["Hast du einen Termin beim Arzt oder im Büro?","Do you have an appointment at the doctor’s or at an office?"],
  ["Dann komm fünf Minuten früher.","Then come five minutes early."],
  ["Wenn Freunde dich zum Essen einladen, sind zehn Minuten später noch okay.","If friends invite you for a meal, ten minutes late is still OK."],
  ["Dauert es länger?","Is it taking longer?"],
  ["Dann schreib eine kurze Nachricht.","Then write a short message."],
  ["Viele Deutsche machen einen Termin mit Freunden zwei oder drei Wochen vorher.","Many Germans arrange to meet friends two or three weeks ahead."],
  ["Das ist nicht unfreundlich, das ist ganz normal.","That is not unfriendly, it is completely normal."],
  ["An der Uni steht manchmal „10 Uhr c. t.“.","At university you sometimes read “10 Uhr c. t.”."],
  ["Dann fängt der Kurs erst um Viertel nach zehn an.","Then the class only starts at a quarter past ten."]
 ],
 [
  ["„Besser spät als nie“: Du kommst spät, aber du kommst.","“Better late than never”: you come late, but you come."],
  ["„Morgenstund hat Gold im Mund“: Wer früh aufsteht, schafft viel.","“The morning has gold in its mouth”: if you get up early, you get a lot done."],
  ["„Gut Ding will Weile haben“: Gute Dinge brauchen Zeit.","“A good thing wants its time”: good things take time."],
  ["„Kommt Zeit, kommt Rat“: Warte ein bisschen, dann hast du eine Idee.","“When time comes, advice comes”: wait a bit, then you will have an idea."]
 ]
] },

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
 { id:'k11-g1', title:'Wünsche: hätte, wäre, würde', instr:'hätte, wäre oder würde? Ergänze die richtige Form.',
   
  items:[
    {t:'mc', q:'Ich ___ gern einen Garten.', o:['wäre','hätte','würde'], a:1, e:'You would like to have a garden. For having something you say *hätte gern*.'},
    {t:'mc', q:'Es ist so kalt! Ich ___ jetzt gern in Spanien.', o:['wäre','hätte','würde'], a:0, e:'You would like to be in Spain. For being somewhere you say *wäre gern*.'},
    {t:'mc', q:'Mira ___ gern Klavier spielen lernen.', o:['hätte','wäre','würde'], a:2, e:'There is a second verb: *lernen*. Mira would like to do something, so you say *würde gern*.'},
    {t:'gap', q:'Wir ___ gern mehr Zeit für die Familie. (haben)', a:['hätten'], e:'For *wir* you say *hätten gern* (we would like to have).', why:{'hatten':'Without the two dots it is the past: we had. A wish is *hätten*.', 'hätte':'*hätte* goes with *ich* and *er*. For *wir* it is *hätten*.'}},
    {t:'gap', q:'Er ___ gern Pilot. (sein)', a:['wäre'], e:'He would like to be a pilot. For *er* you say *wäre gern*.', why:{'war':'*war* is the past: he was. A wish is *wäre*.', 'wär':'You often hear *wär*, but you write *wäre*, with an e at the end.'}},
    {t:'gap', q:'Was ___ du an meiner Stelle machen? (würde)', a:['würdest'], e:'*Was würdest du machen?* means "What would you do?". For *du* it is *würdest*.', why:{'wirst':'*wirst* means "will". You ask what your friend would do: *würdest*.', 'würde':'*würde* goes with *ich* and *er*. For *du* it is *würdest*.'}},
    {t:'order', w:'An deiner Stelle würde ich mit dem Chef sprechen', alt:['Ich würde an deiner Stelle mit dem Chef sprechen'], e:'*An deiner Stelle* (if I were you) comes first, then the verb *würde*. *sprechen* goes to the end.'},
    {t:'order', w:'Ich würde gern eine Weltreise machen', alt:['Gern würde ich eine Weltreise machen','Eine Weltreise würde ich gern machen'], e:'*würde* is in place 2. The second verb, *machen*, goes to the end.'}
  ], more:[
    {t:'gap', q:'Die Kinder ___ gern eine Katze. (haben)', a:['hätten'], e:'*die Kinder* are *sie* (they). You say *sie hätten gern* (they would like to have).', why:{'hatten':'Without the two dots it is the past: they had. A wish is *hätten*.'}},
    {t:'gap', q:'Ich ___ am liebsten den ganzen Tag schlafen. (würde)', a:['würde'], e:'There is a second verb: *schlafen*. You would like to do something, so you say *würde*.', why:{'werde':'*werde* means "will". A wish is *würde*.', 'wurde':'Without the two dots it is another word. A wish is *würde*.'}},
    {t:'mc', q:'___ du gern berühmt?', o:['Hättest','Würdest','Wärst'], a:2, e:'*berühmt sein* means to be famous. For being something you say *wärst du gern*.'},
    {t:'mc', q:'Gestern ___ ich keine Zeit.', o:['hatte','hätte'], a:0, e:'This is no wish. It is what really happened yesterday: *hatte* (had), without the dots.'},
    {t:'mc', q:'Ich bin so müde. – An deiner Stelle ___ ich früher ins Bett gehen.', o:['wäre','hätte','würde'], a:2, e:'For advice you say *An deiner Stelle würde ich …* (If I were you, I would …)'},
    {t:'order', w:'Wärst du jetzt gern am Meer', alt:['Wärst du gern jetzt am Meer'], e:'You can answer with yes or no, so the verb comes first: *Wärst du …?*'},
    {t:'mc', q:'Wenn ich reich ___, würde ich ein Haus am See kaufen.', o:['bin','wäre','hätte'], a:1, e:'You are not rich, you only imagine it. *reich sein* means to be rich, so you say *wäre*.'},
    {t:'mc', q:'Entschuldigung, ___ ich Sie kurz etwas fragen?', o:['durfte','dürfte','darfst'], a:1, e:'*Dürfte ich …?* (May I …?) is very polite. *durfte* without the dots is the past.'}
  ]},
 { id:'k11-g2', title:'warten auf, denken an, träumen von', instr:'Welches kleine Wort passt? Ergänze.',
   
  items:[
    {t:'gap', q:'Ich warte ___ meine Freundin.', a:['auf'], e:'You learn the small word with the verb: *warten auf* (to wait for).', why:{'für':'English says "for", but German says *warten auf*.', 'an':'It is always *warten auf* (to wait for).'}},
    {t:'gap', q:'Jonas interessiert sich ___ alte Autos.', a:['für'], e:'You learn the small word with the verb: *sich interessieren für* (to be interested in).', why:{'in':'English says "in", but German says *sich interessieren für*.', 'an':'It is always *sich interessieren für* (to be interested in).'}},
    {t:'gap', q:'Mira träumt ___ einer Reise nach Japan.', a:['von'], e:'You learn the small word with the verb: *träumen von* (to dream of).', why:{'über':'It is always *träumen von* (to dream of).', 'auf':'It is always *träumen von* (to dream of).'}},
    {t:'mc', q:'Morgen beginnt der Urlaub. Ich freue mich schon ___!', o:['über den Urlaub','auf den Urlaub','auf dem Urlaub'], a:1, e:'The holiday comes later, so you say *sich freuen auf*. After it *der Urlaub* becomes *den Urlaub*.'},
    {t:'mc', q:'Wer kümmert sich ___ das Essen?', o:['für','über','um'], a:2, e:'You learn the small word with the verb: *sich kümmern um* (to take care of).'},
    {t:'gap', q:'Denkst du bitte an d___ Milch? (die)', a:['ie'], e:'*denken an* (to think of) needs the Akkusativ. *die Milch* stays *die Milch*.', why:{'er':'*der Milch* is the Dativ. *denken an* needs the Akkusativ: *die Milch*.'}},
    {t:'gap', q:'Ich habe Angst vor d___ Hund. (der)', a:['em'], e:'*Angst haben vor* (to be afraid of) needs the Dativ. *der Hund* becomes *dem Hund*.', why:{'en':'*den Hund* is the Akkusativ. *Angst haben vor* needs the Dativ: *dem Hund*.'}},
    {t:'order', w:'Wir freuen uns auf das Wochenende', alt:['Auf das Wochenende freuen wir uns'], e:'First the verb *freuen*, then the small word *uns*. *sich freuen auf* means to look forward to.'}
  ], more:[
    {t:'gap', q:'Wir müssen ___ unsere Pläne sprechen. (about)', a:['über'], e:'The plans are what you talk about: *sprechen über* (to talk about).', why:{'mit':'*sprechen mit* is for the person you talk to. The plans are the topic, so it is *über*.', 'von':'After *von* it is *unseren Plänen*. Here you see *unsere Pläne*, so it is *über*.'}},
    {t:'gap', q:'Er hat ___ dem Rauchen aufgehört.', a:['mit'], e:'You learn the small word with the verb: *aufhören mit* (to stop doing something).', why:{'von':'It is always *aufhören mit* (to stop doing something).'}},
    {t:'mc', q:'Vielen Dank! Ich habe mich sehr ___ gefreut.', o:['auf dein Geschenk','über dein Geschenk','für dein Geschenk'], a:1, e:'You have the present already, so you say *sich freuen über*. For something that comes later you say *auf*.'},
    {t:'mc', q:'Erinnerst du dich ___ unseren Lehrer?', o:['an','von','auf'], a:0, e:'You learn the small word with the verb: *sich erinnern an* (to remember).'},
    {t:'gap', q:'Sie nimmt ___ einem Deutschkurs teil.', a:['an'], e:'You learn the small word with the verb: *teilnehmen an* (to take part in).', why:{'in':'English says "in", but German says *teilnehmen an*.'}},
    {t:'order', w:'Lena bereitet sich auf die Prüfung vor', alt:['Auf die Prüfung bereitet sich Lena vor'], e:'First the verb *bereitet*, then *sich*. The word *vor* goes to the end: *sich vorbereiten auf* (to prepare for).'},
    {t:'gap', q:'Darf ich Sie ___ einen Rat bitten?', a:['um'], e:'You learn the small word with the verb: *bitten um* (to ask for).', why:{'für':'English says "for", but German says *bitten um*.'}},
    {t:'mc', q:'Anil hilft Lena ___ dem Umzug.', o:['bei','für','an'], a:0, e:'You learn the small word with the verb: *helfen bei* (to help with).'},
    {t:'mc', q:'Machen wir das Picknick? – Das hängt ___ Wetter ab.', o:['über das','vom','auf das'], a:1, e:'You learn the small word with the verb: *abhängen von* (to depend on). *von dem* gets short: *vom*.'}
  ]},
 { id:'k11-g3', title:'Worauf? Wofür? Auf wen?', instr:'Bilde das richtige Fragewort.',
   
  items:[
    {t:'gap', q:'___ wartest du? – Auf den Zug.', a:['Worauf'], e:'*der Zug* is a thing. Then you ask with *wo* and the small word: *Worauf* (what for). Before a you add an r.', why:{'Auf was':'You hear this a lot, but the right word is *Worauf*.', 'Woauf':'*auf* starts with a, so you need an r in between: *Worauf*.', 'Auf wen':'*Auf wen* asks for a person. *der Zug* is a thing, so it is *Worauf*.'}},
    {t:'gap', q:'___ interessierst du dich? – Für Kunst.', a:['Wofür'], e:'*Kunst* is a thing. Then you ask with *wo* and the small word: *Wofür* (what in).', why:{'Worfür':'You only add an r before a, u and ü. *für* starts with f, so it is *Wofür*.', 'Für was':'You hear this a lot, but the right word is *Wofür*.', 'Für wen':'*Für wen* asks for a person. *Kunst* is a thing, so it is *Wofür*.'}},
    {t:'mc', q:'___ denkst du? – An meine Oma.', o:['Woran','An wen','An wem'], a:1, e:'*Oma* is a person. Then you ask with the small word and *wen*: *An wen* (who of).'},
    {t:'mc', q:'___ träumst du? – Von einem großen Garten.', o:['Wovon','Von wem','Worvon'], a:0, e:'A garden is a thing. Then you ask with *wo* and the small word: *Wovon* (what of).'},
    {t:'mc', q:'___ hast du gesprochen? – Mit dem Vermieter.', o:['Womit','Mit wen','Mit wem'], a:2, e:'The landlord is a person. *mit* needs the Dativ, so you say *wem*: *Mit wem* (who to).'},
    {t:'gap', q:'___ ärgerst du dich? – Über das Wetter.', a:['Worüber'], e:'*das Wetter* is a thing. Then you ask with *wo* and the small word: *Worüber* (what about).', why:{'Woüber':'*über* starts with ü, so you need an r in between: *Worüber*.', 'Über was':'You hear this a lot, but the right word is *Worüber*.'}},
    {t:'order', w:'Worauf freust du dich am meisten', e:'*Worauf* comes first, then the verb *freust*, then *du*, then *dich*.'},
    {t:'order', w:'Um wen kümmert sich Frau Berger', alt:['Um wen kümmert Frau Berger sich'], e:'It asks for a person: *Um wen* (who of). Then come the verb *kümmert* and *sich*.'}
  ], more:[
    {t:'gap', q:'___ hast du Angst? – Vor der Prüfung.', a:['Wovor'], e:'*die Prüfung* is a thing. Then you ask with *wo* and the small word: *Wovor* (what of).', why:{'Vor was':'You hear this a lot, but the right word is *Wovor*.', 'Worvor':'You only add an r before a, u and ü. *vor* starts with v, so it is *Wovor*.'}},
    {t:'gap', q:'___ fangen wir an? – Mit Übung 3.', a:['Womit'], e:'*Übung 3* is a thing. Then you ask with *wo* and the small word: *Womit* (what with).', why:{'Mit was':'You hear this a lot, but the right word is *Womit*.', 'Mit wem':'*Mit wem* asks for a person. *Übung 3* is a thing, so it is *Womit*.'}},
    {t:'mc', q:'___ wartet ihr? – Auf unsere Freunde.', o:['Worauf','Auf wem','Auf wen'], a:2, e:'*Freunde* are people. *warten auf* needs the Akkusativ, so you say *wen*: *Auf wen* (who for).'},
    {t:'mc', q:'Freust du dich auf das Konzert? – Ja, ich freue mich sehr ___!', o:['darauf','auf es','worauf'], a:0, e:'You don’t want to say *auf das Konzert* again. For a thing you say *darauf* (to it).'},
    {t:'order', w:'Worüber habt ihr gestern gesprochen', e:'*Worüber* comes first, then the verb *habt*, then *ihr*. The past form goes to the end.'}
  ]}
],

hoeren: [
 { id:'k11-hb1', buch:{b:'KB', t:'Aufgabe 7a und b', note:'Kapitel 11, Kajaktour am Samstag'}, title:'Hören 1: Wer kümmert sich worum?', sit:'Eine Gruppe von Freunden plant für Samstag eine Tour mit dem Kajak. Wer macht was?',
   items:[
    {t:'mc', q:'Wann und wo treffen sich die Freunde?', o:['um 9 Uhr am Bahnhof','um 9.18 Uhr am See','um 8 Uhr bei Linda'], a:0},
    {t:'mc', q:'Wer kümmert sich um die Fahrkarten?', o:['Linda','Mereth','Thilo'], a:2},
    {t:'tf', q:'Sie müssen die Kajaks noch reservieren.', a:false, e:'Linda booked them last week: *Linda hat sie schon letzte Woche reserviert.*'},
    {t:'mc', q:'Was bringt Mereth mit?', o:['ein Brot','einen Apfelkuchen','eine Kamera'], a:1},
    {t:'mc', q:'Warum kommt Markus nicht mit?', o:['Er muss für eine Prüfung lernen.','Er ist krank.','Er hat Angst vor Wasser.'], a:0}
   ]},
 { id:'k11-hb2', buch:{b:'KB', t:'Aufgabe 3a und b', note:'Kapitel 11, Radio-Umfrage'}, title:'Hören 2: Keine Zeit!', sit:'Im Radio erzählen drei Frauen, warum sie so wenig Zeit haben und was sie gern machen würden.',
   items:[
    {t:'mc', q:'Person 1: Was ist die Frau von Beruf?', o:['Lehrerin','Krankenschwester','Verkäuferin'], a:1},
    {t:'mc', q:'Person 1: Was würde sie gern machen?', o:['mit ihrem Mann ins Kino gehen','ein Geschäft aufmachen','weniger lesen'], a:0},
    {t:'mc', q:'Person 2: Wann kommt die Frau abends nach Hause?', o:['um sechs','um sieben','um neun'], a:2},
    {t:'tf', q:'Person 2: Sie hat samstags und sonntags frei.', a:false, e:'She only has Sundays off: *Sie hat nur sonntags frei.*'},
    {t:'mc', q:'Person 3: Was macht die Studentin neben dem Studium?', o:['Sie arbeitet in einem Büro.','Sie arbeitet in einem Café.','Sie passt auf Kinder auf.'], a:0},
    {t:'mc', q:'Person 3: Was für ein Tier hätte sie gern?', o:['ein Pferd','eine Katze','einen Hund'], a:2}
   ]},
 { id:'k11-hb3', opt:true, buch:{b:'KB', t:'Aufgabe 1b', note:'Kapitel 11, Opa erzählt'}, title:'Hören 3: Opa erzählt aus seinem Leben', sit:'Ein Großvater erzählt von verschiedenen Zeiten in seinem Leben.',
   items:[
    {t:'mc', q:'Wem hat Opa als Kind oft geholfen?', o:['seiner Mutter im Kiosk','seinem Vater im Garten','den Nachbarn'], a:0},
    {t:'mc', q:'Wo hat er seine Frau kennengelernt?', o:['bei der Arbeit','auf einer Party','auf einem Schiff'], a:1},
    {t:'mc', q:'Warum sind sie mit dem Schiff nach Amerika gefahren?', o:['Er hatte Angst vor dem Fliegen.','Das Schiff war schneller.','Fliegen war damals teuer.'], a:2},
    {t:'tf', q:'Opa wollte für immer in Amerika bleiben.', a:false, e:'He was homesick: *Er hatte Heimweh.*'},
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
    {t:'mc', q:'Warum kann Tarek seiner Tochter nicht jeden Abend vorlesen?', o:['Er arbeitet abends im Restaurant.','Er liest nicht gern.','Seine Tochter mag keine Geschichten.'], a:0, e:'He is a cook and comes home late: *Im Moment geht das nur am Montag, da ist das Restaurant geschlossen.* (… the restaurant is closed then.)'},
    {t:'tf', q:'Ingrid hätte heute gern eine Stunde mehr.', a:false, e:'Ingrid says: *Nein, danke! Ich habe genug Zeit.* (No, thanks! I have enough time.)'},
    {t:'mc', q:'Was meint Ingrid mit „Wartet nicht auf die Rente“?', o:['Geht früher in Rente.','Genießt euer Leben jetzt schon.','Spart mehr Geld.'], a:1, e:'*Rente* is the time after your working life. She says: do a small thing that makes you happy every day, now.'},
    {t:'mc', q:'Warum arbeitet Yuki nicht weniger?', o:['Die Arbeit macht ihr viel Spaß.','Ihr Chef erlaubt es nicht.','Sie braucht das Geld für die Wohnung.'], a:2, e:'Yuki asks: *Aber wer bezahlt dann meine Miete?* (But who pays my rent then?)'},
    {t:'mc', q:'Wer hat sein Leben geändert, weil er krank war?', o:['Tarek','Markus','Yuki'], a:1, e:'Markus says: *Dann hatte ich Probleme mit dem Herzen.* (Then I had problems with my heart.)'},
    {t:'tf', q:'Markus geht nur bei gutem Wetter spazieren.', a:false, e:'He goes out every day: *bei jedem Wetter* (in all weathers).'}
   ]},
 { id:'k11-l2', title:'Lesen 2: Wir planen Lenas Überraschung', kind:'Gruppenchat · „Pssst! Lena wird 31“', instr:'Lies den Chat. Wer macht was?',
   text:'Mira: Hallo zusammen! Lenas Geburtstag ist am 13. Juli, das ist ein Samstag. Ich würde gern eine Überraschung für sie organisieren. Habt ihr Ideen?\n\nJonas: Wie wäre es mit einem Picknick am See? Sie träumt doch schon lange von einem Tag ohne Computer. Wir könnten auch zwei Boote mieten. Darum kann ich mich kümmern, mein Onkel arbeitet dort.\n\nAnil: Super Idee! Ich hätte aber Angst vor Regen. Letztes Jahr im Juli war das Wetter furchtbar. An eurer Stelle würde ich auch einen Plan B haben. Wir könnten bei Regen in meine Wohnung gehen. Ich koche dann Dal Bhat für alle!\n\nMira: Perfekt, dann sind wir uns einig. Ich backe den Kuchen und denke an die Kerzen. Frau Berger, könnten Sie Lena um elf Uhr abholen? Sie darf nichts merken!\n\nFrau Berger: Sehr gern! Ich sage ihr, dass ich Hilfe beim Einkaufen brauche. Wofür soll ich noch Geld einsammeln? Hat Lena einen Wunsch?\n\nJonas: Sie hätte gern eine gute Kamera, aber die ist teuer. Wenn jeder 20 Euro gibt, reicht es. Wir sind zwölf Personen.\n\nFrau Berger: Einverstanden. Bitte gebt mir das Geld bis zum 5. Juli. Ich freue mich schon auf ihr Gesicht!',
   gloss:[['die Überraschung','surprise'],['sich einig sein','to agree'],['die Kerze','candle'],['einsammeln','to collect'],['es reicht','it is enough']],
   items:[
    {t:'mc', q:'Was machen die Freunde bei Regen?', o:['Sie feiern bei Anil.','Sie feiern an einem anderen Tag.','Sie gehen ins Restaurant.'], a:0, e:'Anil writes: *Wir könnten bei Regen in meine Wohnung gehen.* (If it rains, we could go to my flat.)'},
    {t:'mc', q:'Wer kümmert sich um die Boote?', o:['Mira','Jonas','Anil'], a:1, e:'Jonas writes: *Darum kann ich mich kümmern.* (I can take care of that.) His uncle works there.'},
    {t:'mc', q:'Was sagt Frau Berger zu Lena?', o:['Sie sagt ihr die Wahrheit.','Sie braucht einen Arzt.','Sie braucht Hilfe beim Einkaufen.'], a:2, e:'She writes: *Ich sage ihr, dass ich Hilfe beim Einkaufen brauche.* (I will tell her that I need help with the shopping.)'},
    {t:'mc', q:'Wie viel Geld kommt für die Kamera zusammen?', o:['120 Euro','200 Euro','240 Euro'], a:2, e:'There are twelve people, and everybody gives 20 euros. That makes 240 euros.'},
    {t:'tf', q:'Lena weiß schon alles.', a:false, e:'It is a surprise: *Sie darf nichts merken!* (She must not notice anything!)'},
    {t:'mc', q:'Bis wann sollen alle bezahlen?', o:['bis zum 5. Juli','bis zum 13. Juli','am Geburtstag'], a:0, e:'She writes: *Bitte gebt mir das Geld bis zum 5. Juli.* (Please give me the money by 5 July.)'}
   ]}
],

schreiben: [
 { id:'k11-w1', chk:[['\\b(hätt|wär|würd)(e|en|est|et|st|t)\\b','gi',2,'Two wishes with hätte, wäre or würde'],['\\b(auf|für|um|von|über|an|mit) (den|die|das|dem|der|meine|meinen|mein|meiner|eine|einen|einem|einer)\\b','gi',1,'A verb with its small word (träumen von, warten auf …)'],['\\b(weil|denn|deshalb)\\b','gi',1,'A reason']], title:'Schreiben 1: Mehr Zeit!', min:40,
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
 { id:'k11-s2', opt:true, t:'cards', title:'Partner-Spiel: Worauf? Wofür? Wovon?', sit:'Zieh eine Karte und stell deinem Partner eine Frage mit diesem Verb. Er oder sie antwortet mit einem ganzen Satz. Dann tauscht ihr.', theme:'Thema: warten auf, denken an, träumen von …',
   words:['warten auf','sich freuen auf','träumen von','Angst haben vor','sich interessieren für','denken an','sich ärgern über','sprechen mit','sich kümmern um','sich erinnern an','anfangen mit','sprechen über'],
   model:[['Worauf freust du dich?','Ich freue mich auf den Sommer.'],['Wovon träumst du?','Ich träume von einer Reise nach Neuseeland.'],['Mit wem sprichst du über Probleme?','Ich spreche mit meiner Schwester darüber.'],['Worüber ärgerst du dich?','Ich ärgere mich über laute Leute im Zug.']] },
 { id:'k11-s3', t:'role', title:'Rollenspiel: Wir planen ein Picknick', sit:'Wie Goethe A2, Sprechen Teil 3: Ihr plant zusammen ein Picknick mit Freunden. Findet einen Termin und verteilt die Aufgaben.',
   a:{ who:'Person A', tasks:['Du hast am Samstag ab 13 Uhr und am Sonntagvormittag Zeit.','Schlag einen Ort vor.','Frag, wer sich um das Essen kümmert.','Sag, was du mitbringst.'] },
   b:{ who:'Person B', tasks:['Du musst am Samstag bis 14 Uhr arbeiten, am Sonntag schläfst du gern lange.','Reagiere auf den Ort und schlag etwas anderes vor.','Sag, worum du dich kümmerst.','Hast du einen Plan für schlechtes Wetter?'] },
   phrases:['Wann hättest du Zeit?','Wie wäre es mit … ?','Wir könnten …','Wer kümmert sich um … ?','Ich könnte … mitbringen.','Und was machen wir, wenn es regnet?','Damit bin ich einverstanden.','Also, wir treffen uns …'],
   model:[{s:'A', t:'Ich würde gern ein Picknick mit unseren Freunden machen. Wann hättest du Zeit?'},{s:'B', t:'Schöne Idee! Am Samstag muss ich bis 14 Uhr arbeiten. Danach geht es.'},{s:'A', t:'Samstag passt gut. Wie wäre es um 15 Uhr im Park an der Donau?'},{s:'B', t:'Dort ist es am Samstag immer so voll. Wir könnten auch an den See fahren.'},{s:'A', t:'Gut, der See ist noch schöner. Wer kümmert sich um das Essen?'},{s:'B', t:'Ich könnte einen Salat machen. Bringst du Getränke und Brot mit?'},{s:'A', t:'Ja, gern. Und was machen wir, wenn es regnet?'},{s:'B', t:'Dann essen wir einfach bei mir. Also, Samstag, 15 Uhr, am See!'}] },
 { id:'k11-s4', t:'talk', title:'Monolog: Zeit in meinem Leben', sit:'Wie Goethe A2, Sprechen Teil 2: Erzähl deinem Partner etwas über dich und deine Zeit (1 bis 2 Minuten).',
   points:['Wofür brauchst du am meisten Zeit?','Wofür hättest du gern mehr Zeit?','Wie war das, als du ein Kind warst?','Ist Pünktlichkeit für dich wichtig?','Wo wärst du gern in zehn Jahren?'],
   model:'Am meisten Zeit brauche ich im Moment für mein Studium und für das Deutschlernen. Ich hätte gern mehr Zeit für Sport und für meine Freunde. Als ich ein Kind war, war jeder Tag sehr lang. Wir haben draußen gespielt und nie auf die Uhr gesehen. In Deutschland habe ich gelernt, dass Pünktlichkeit wichtig ist. Am Anfang bin ich oft zu spät gekommen, aber jetzt bin ich meistens fünf Minuten früher da. In zehn Jahren wäre ich gern in einer eigenen Wohnung, mit einer guten Arbeit und vielleicht mit einem Hund.' }
],

aussprache: { id:'k11-aus', title:'Wichtige Informationen betonen',
  groups:[ {label:'vorne laut', words:['anfangen','aufhören','mitbringen','ausruhen','vorbereiten','teilnehmen']},
           {label:'in der Mitte laut', words:['verpassen','vergehen','bedeuten','verschieben','erinnern','beeilen']} ],
  tongue:'Zwischen zwölf und zwei Uhr zählt Zoe zweiundzwanzig Züge.',
  instr:'Welches Wort oder welcher Teil ist am stärksten?',
  items:[
   {t:'mc', q:'Wer bringt den Kuchen mit? – Mira bringt den Kuchen mit.', o:['Mira','Kuchen','mit'], a:0, e:'The question is *Wer?* (who). *Mira* is the answer, so you say it the loudest.'},
   {t:'mc', q:'Was bringt Mira mit? – Mira bringt den Kuchen mit.', o:['Mira','Kuchen','bringt'], a:1, e:'The question is *Was?* (what). *Kuchen* is the answer, so you say it the loudest.'},
   {t:'mc', q:'Fahren wir am Freitag? – Nein, wir fahren am Samstag.', o:['wir','fahren','Samstag'], a:2, e:'Not on Friday, but on Saturday. *Samstag* is the new information.'},
   {t:'mc', q:'anfangen', o:['AN-fangen','an-FANG-en','an-fang-EN'], a:0, e:'You can split this verb (*ich fange an*). Then the first part is the loudest: *AN-fangen*.'},
   {t:'mc', q:'verschieben', o:['VER-schieben','ver-SCHIE-ben','ver-schie-BEN'], a:1, e:'You can’t split this verb. *ver* is always quiet: *ver-SCHIE-ben*.'},
   {t:'mc', q:'bedeuten', o:['BE-deuten','be-DEU-ten','be-deu-TEN'], a:1, e:'You can’t split this verb. *be* is always quiet: *be-DEU-ten*.'},
   {t:'mc', q:'mitbringen', o:['MIT-bringen','mit-BRING-en','mit-bring-EN'], a:0, e:'You can split this verb (*ich bringe mit*). Then the first part is the loudest: *MIT-bringen*.'},
   {t:'mc', q:'Kommst du mit dem Auto? – Nein, ich komme mit dem Rad.', o:['ich','komme','Rad'], a:2, e:'Not by car, but by bike. *Rad* is the new information.'}
  ]},

test: { id:'k11-test', items:[
 {t:'mc', q:'Schnell, der Zug fährt gleich! Wir müssen uns ___.', o:['beeilen','ausruhen','erinnern'], a:0, e:'The train is leaving, so you have to hurry: *sich beeilen*. *sich ausruhen* means to rest.', ea:'Quick, the train is about to leave! We have to hurry.'},
 {t:'gap', q:'Ich kann am Montag nicht. Können wir den Termin auf Dienstag ___? (ver…)', a:['verschieben|verlegen'], e:'You want another day for the appointment: *einen Termin verschieben* (to move it to another time).', ea:'I can’t make it on Monday. Can we move the appointment to Tuesday?'},
 {t:'mc', q:'Mit 66 hört Herr Lang auf zu arbeiten. Er geht in ___.', o:['Zukunft','Rente','Ausbildung'], a:1, e:'He stops working because of his age: *in Rente gehen* (to retire).', ea:'At 66 Herr Lang stops working. He retires.'},
 {t:'mc', q:'Der Bus kommt um 9.00 Uhr, und wir sind um 8.50 Uhr da. Wir sind ___ da.', o:['faul','eilig','rechtzeitig'], a:2, e:'You are ten minutes early, so you have enough time: *rechtzeitig* (in good time).', ea:'The bus comes at 9:00 and we are there at 8:50. We are there in good time.'},
 {t:'mc', q:'„Besser spät als nie“, sagt man, wenn …', o:['etwas endlich doch noch passiert.','jemand zu früh kommt.','etwas unmöglich ist.'], a:0, e:'*Besser spät als nie* means "Better late than never". Something finally happens after a long time.', ea:'You say “better late than never” when something happens at last.'},
 {t:'gap', q:'Ich ___ gern mehr Freizeit. (haben)', a:['hätte'], e:'You would like to have more free time. For having something you say *hätte gern*.', why:{'hatte':'Without the two dots it is the past: I had. A wish is *hätte*.', 'würde':'*würde* needs a second verb. You want to have something, so it is *hätte*.'}, ea:'I would like to have more free time.'},
 {t:'gap', q:'Wir ___ jetzt gern am Strand. (sein)', a:['wären'], e:'You would like to be at the beach. For *wir* you say *wären gern*.', why:{'waren':'*waren* is the past: we were. A wish is *wären*.', 'wäre':'*wäre* goes with *ich* and *er*. For *wir* it is *wären*.'}, ea:'We would like to be on the beach now.'},
 {t:'mc', q:'Lena ___ gern tanzen lernen.', o:['hätte','würde','wäre'], a:1, e:'There is a second verb: *lernen*. Lena would like to do something, so you say *würde gern*.', ea:'Lena would like to learn to dance.'},
 {t:'order', w:'An deiner Stelle würde ich mehr schlafen', alt:['Ich würde an deiner Stelle mehr schlafen'], e:'*An deiner Stelle* (if I were you) comes first, then the verb *würde*. *schlafen* goes to the end.', ea:'If I were you, I would sleep more.'},
 {t:'gap', q:'Wir warten schon 20 Minuten ___ den Bus.', a:['auf'], e:'You learn the small word with the verb: *warten auf* (to wait for).', why:{'für':'English says "for", but German says *warten auf*.'}, ea:'We have been waiting for the bus for 20 minutes.'},
 {t:'gap', q:'Anil interessiert sich ___ Computer.', a:['für'], e:'You learn the small word with the verb: *sich interessieren für* (to be interested in).', why:{'in':'English says "in", but German says *sich interessieren für*.'}, ea:'Anil is interested in computers.'},
 {t:'mc', q:'Sie träumt ___ einem großen Haus.', o:['über','an','von'], a:2, e:'You learn the small word with the verb: *träumen von* (to dream of).', ea:'She dreams of a big house.'},
 {t:'mc', q:'Ich freue mich ___ Ferien nächste Woche.', o:['auf die','über den','auf den'], a:0, e:'The holidays come later, so you say *sich freuen auf*. *Ferien* is plural: *auf die Ferien*.', ea:'I am looking forward to the holidays next week.'},
 {t:'gap', q:'Er hat Angst vor d___ Prüfung. (die)', a:['er'], e:'*Angst haben vor* (to be afraid of) needs the Dativ. *die Prüfung* becomes *der Prüfung*.', why:{'ie':'*die Prüfung* is the Akkusativ. *Angst haben vor* needs the Dativ: *der Prüfung*.'}, ea:'He is afraid of the exam.'},
 {t:'gap', q:'___ wartest du? – Auf eine E-Mail.', a:['Worauf'], e:'*eine E-Mail* is a thing. Then you ask with *wo* and the small word: *Worauf* (what for).', why:{'Auf was':'You hear this a lot, but the right word is *Worauf*.', 'Auf wen':'*Auf wen* asks for a person. An email is a thing, so it is *Worauf*.'}, ea:'What are you waiting for? For an email.'},
 {t:'mc', q:'___ sprichst du? – Mit meinem Bruder.', o:['Womit','Mit wem','Mit wen'], a:1, e:'Your brother is a person. *mit* needs the Dativ, so you say *wem*: *Mit wem* (who to).', ea:'Who are you talking to? To my brother.'},
 {t:'mc', q:'___ kümmerst du dich? – Um den Garten.', o:['Worum','Wofür','Um wen'], a:0, e:'*der Garten* is a thing. Then you ask with *wo* and the small word: *Worum* (what of). Before u you add an r.', ea:'What are you taking care of? The garden.'},
 {t:'order', w:'Worüber hast du dich geärgert', e:'*Worüber* comes first, then the verb *hast*, then *du dich*. The past form goes to the end.', ea:'What were you annoyed about?'},
 {t:'mc', q:'„10 Uhr c. t.“ an der Universität heißt:', o:['Es beginnt genau um 10.00 Uhr.','Es beginnt um 9.45 Uhr.','Es beginnt um 10.15 Uhr.'], a:2, e:'At a university c. t. means a quarter of an hour later: 10.15.', ea:'“10 Uhr c. t.” at university means: It starts at 10:15.'},
 {t:'mc', q:'Welcher Teil ist in „aufhören“ am lautesten?', o:['hö','auf','ren'], a:1, e:'In *aufhören* the first part is the loudest: *AUFhören*. You can split this verb: *ich höre auf*.', ea:'Which part of “aufhören” is the loudest?'}
]}
};

window.KAP[11].core = ['k11-001','k11-002','k11-003','k11-004','k11-005','k11-007','k11-008','k11-009','k11-013','k11-014','k11-015','k11-017','k11-018','k11-019','k11-020','k11-022',
  'k11-023','k11-024','k11-025','k11-026','k11-027','k11-029','k11-030','k11-031','k11-032','k11-033','k11-034','k11-035','k11-037','k11-038','k11-039','k11-040','k11-041',
  'k11-042','k11-043','k11-045','k11-046','k11-049'];
