/* Kapitel 9: Zusammen leben. Original material written for this site. */
(window.KAP = window.KAP || {})[9] = {
n: 9, title: 'Zusammen leben', en: 'Living together', hours: 10,
intro: "Die Musik ist zu laut, der Hund bellt: Was sagst du deinen Nachbarn? In diesem Kapitel beschwerst du dich höflich, entschuldigst dich und bittest um etwas. Und du erzählst eine Geschichte von früher.",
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
culture: { t: "Regeln im Haus und Tiere", e: "House rules and pets", p: [
 [
  ["In vielen Häusern gibt es eine Hausordnung.","In many buildings there is a Hausordnung."],
  ["Das sind Regeln für alle im Haus.","These are rules for everybody in the building."],
  ["Von 22 bis 6 Uhr soll es ruhig sein.","From 10 pm to 6 am it should be quiet."],
  ["Auch am Sonntag soll man nicht laut sein.","On Sundays you should not be loud either."],
  ["Machst du eine Party?","Are you having a party?"],
  ["Dann häng vorher einen Zettel ins Treppenhaus.","Then put up a note in the stairwell first."],
  ["Das finden die Nachbarn nett.","The neighbours find that nice."]
 ],
 [
  ["Beim Müll gibt es verschiedene Tonnen: Papier, Bio, Verpackungen und Restmüll.","For rubbish there are different bins: paper, food waste, packaging and everything else."],
  ["Flaschen mit Pfand bringt man aber in den Supermarkt zurück.","But you take bottles with a deposit (Pfand) back to the supermarket."],
  ["Dort bekommt man 8 bis 25 Cent pro Flasche.","There you get 8 to 25 cents per bottle."]
 ],
 [
  ["Viele Deutsche haben ein Haustier, am liebsten eine Katze oder einen Hund.","Many Germans have a pet, most often a cat or a dog."],
  ["Du möchtest auch einen Hund?","You want a dog too?"],
  ["Dann frag zuerst den Vermieter.","Then ask the landlord first."],
  ["Ein Hamster oder ein Fisch ist normalerweise kein Problem.","A hamster or a fish is normally no problem."]
 ]
] },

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
 {id:'k9-043', de:'füttern', f:'hat gefüttert', en:'to feed', ex:'Hast du die Fische schon gefüttert?', g:'Tiere'},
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
 { id:'k9-g1', title:'Höfliche Bitten: könnte', instr:'Ergänze „könnte“ in der richtigen Form.',
   
  items:[
    {t:'gap', q:'___ Sie bitte leiser sprechen? (könnte)', a:['Könnten'], e:'For *Sie* you say *Könnten*: *Könnten Sie bitte …?* (Could you please …?)', why:{'Können':'That is right too, but it is less polite. *Könnten* means "could you".', 'Konnten':'Without the two dots it is the past. To ask politely you say *Könnten*.', 'Könntet':'*Könntet* goes with *ihr*. For *Sie* it is *Könnten*.'}},
    {t:'gap', q:'___ du mir bitte beim Umzug helfen? (könnte)', a:['Könntest'], e:'For *du* you say *Könntest*: *Könntest du bitte …?* (Could you please …?)', why:{'Kannst':'That is right too, but it is less polite. *Könntest* means "could you".', 'Konntest':'Without the two dots it is the past. To ask politely you say *Könntest*.', 'Könnte':'*Könnte* goes with *ich* and *er*. For *du* it is *Könntest*.'}},
    {t:'gap', q:'___ ihr bitte den Müll trennen? (könnte)', a:['Könntet'], e:'For *ihr* you say *Könntet*: *Könntet ihr bitte …?* (Could you please …?)', why:{'Könnten':'*Könnten* goes with *wir* and *Sie*. For *ihr* it is *Könntet*.', 'Könnt':'That is right too, but it is less polite. *Könntet* means "could you".'}},
    {t:'mc', q:'Welche Bitte ist am höflichsten?', o:['Machen Sie das Fenster zu!','Könnten Sie bitte das Fenster zumachen?','Können Sie das Fenster zumachen?'], a:1, e:'*Könnten Sie bitte …?* (Could you please …?) sounds the most polite. The first sentence is an order.'},
    {t:'mc', q:'Könnten Sie bitte den Kinderwagen ___?', o:['wegstellen','weggestellt','stellen Sie weg'], a:0, e:'The second verb goes to the end in its basic form: *wegstellen* (to put away).'},
    {t:'order', w:'Könntest du bitte meine Katze füttern', alt:['Könntest du meine Katze bitte füttern'], e:'*Könntest* comes first. The second verb, *füttern* (to feed), goes to the end.'},
    {t:'order', w:'Könnten Sie mir bitte den Schlüssel geben', alt:['Könnten Sie mir den Schlüssel bitte geben'], e:'First the person (*mir*), then the thing (*den Schlüssel*). The second verb, *geben*, goes to the end.'},
    {t:'mc', q:'„Könnten Sie die Tür bitte abschließen?“ – Welche Antwort passt?', o:['Ja, natürlich.','Ja, ich könnte.','Ja, die Tür.'], a:0, e:'*Ja, natürlich.* means "Yes, of course.". You can also say *Kein Problem.* or *Aber gern.*'}
  ], more:[
    {t:'gap', q:'Entschuldigung, ___ ich kurz Ihr Telefon benutzen? (könnte)', a:['könnte'], e:'For *ich* you say *könnte*: *Könnte ich …?* (Could I …?)', why:{'kann':'That is right too, but it is less polite. *könnte* means "could I".', 'konnte':'Without the two dots it is the past. To ask politely you say *könnte*.'}},
    {t:'gap', q:'___ wir das morgen besprechen? (könnte)', a:['Könnten'], e:'For *wir* you say *Könnten*: *Könnten wir …?* (Could we …?)', why:{'Können':'That is right too, but it is less polite. *Könnten* means "could we".'}},
    {t:'mc', q:'Mit wem spricht man hier? „Könntet ihr bitte die Schuhe ausziehen?“', o:['mit einer Kundin','mit zwei Freunden','mit dem Chef'], a:1, e:'*ihr* is for two or more people that you call *du*. So these are two friends.'},
    {t:'mc', q:'Früher ___ ich sehr schnell laufen.', o:['konnte','könnte'], a:0, e:'*Früher* tells you that it was in the past. You were able to run fast: *konnte*, without the dots.'},
    {t:'order', w:'Würden Sie bitte einen Moment warten', alt:['Würden Sie einen Moment bitte warten'], e:'*Würden Sie bitte …?* works like *Könnten Sie bitte …?* The second verb goes to the end.'}
  ]},
 { id:'k9-g2', title:'als und wenn', instr:'als oder wenn?',
   
  items:[
    {t:'mc', q:'___ ich zehn Jahre alt war, sind wir umgezogen.', o:['Als','Wenn'], a:0, e:'You turn ten only one time, and it was in the past. So you say *Als*.'},
    {t:'mc', q:'___ es im Sommer sehr heiß ist, schläft die Katze im Keller.', o:['Als','Wenn'], a:1, e:'It happens every summer, again and again. So you say *Wenn*.'},
    {t:'gap', q:'___ ich gestern nach Hause kam, war die Tür offen.', a:['Als'], e:'*gestern* (yesterday) is one time in the past. So you say *Als*.', why:{'Wenn':'*Wenn* is for many times. Yesterday was only one time, so it is *Als*.', 'Wann':'*Wann* asks for the time: *Wann kommst du?* Here you tell a story, so it is *Als*.'}},
    {t:'gap', q:'Immer ___ wir Lärm gemacht haben, hat sich Frau Sommer beschwert.', a:['wenn'], e:'*Immer* tells you that it happened many times. So you say *wenn*, also in the past.', why:{'als':'*als* is for one time in the past. *Immer* means many times, so it is *wenn*.'}},
    {t:'gap', q:'Ruf mich bitte an, ___ du in der neuen Wohnung bist.', a:['wenn|sobald'], e:'This comes later. So you say *wenn*.', why:{'als':'*als* is only for the past. This comes later, so it is *wenn*.', 'wann':'*wann* asks for the time: *Wann kommst du?* Here it is no question, so it is *wenn*.'}},
    {t:'mc', q:'Als ich ein Kind war, ___ einen Hund.', o:['wir hatten','hatten wir','wir haben'], a:1, e:'When you start with *Als*, the other part starts with its verb: *hatten wir*.'},
    {t:'order', pre:'Ich war sehr glücklich,', w:'als ich den Schlüssel bekommen habe', e:'After *als* the verb goes to the end. *habe* changes with the person, so it is the very last word.'},
    {t:'order', w:'Als wir eingezogen sind, war der Aufzug kaputt', e:'The two verbs stand side by side, with a comma between them: *sind, war*.'}
  ], more:[
    {t:'mc', q:'___ die Nachbarn eine Party machen, hängen sie einen Zettel auf.', o:['Wenn','Als'], a:0, e:'It happens every time. So you say *Wenn*.'},
    {t:'mc', q:'___ ich Jonas zum ersten Mal gesehen habe, war er 20.', o:['Wenn','Als'], a:1, e:'*zum ersten Mal* (for the first time) is one time in the past. So you say *Als*.'},
    {t:'gap', q:'Früher habe ich jedes Mal geweint, ___ ich zum Arzt musste.', a:['wenn'], e:'*jedes Mal* (every time) tells you that it happened many times. So you say *wenn*.', why:{'als':'*als* is for one time in the past. *jedes Mal* means every time, so it is *wenn*.'}},
    {t:'gap', q:'Es hat geregnet, ___ wir die Möbel getragen haben.', a:['als'], e:'You moved one time, and it was in the past. So you say *als*.', why:{'wenn':'*wenn* is for many times. This was one time in the past, so it is *als*.'}},
    {t:'mc', q:'Weißt du, ___ der Vermieter kommt?', o:['wenn','als','wann'], a:2, e:'You want to know the time. So you say *wann*, like in *Wann kommt der Vermieter?*'},
    {t:'order', w:'Als ich studiert habe, hatte ich wenig Geld', e:'The two verbs stand side by side, with a comma between them: *habe, hatte*.'}
  ]},
 { id:'k9-g3', title:'ging, kam, fand: Geschichten erzählen', instr:'Ergänze die Form oder wähle die richtige Antwort.',
   
  items:[
    {t:'mc', q:'„Er ging nach Hause.“ Von welchem Verb kommt „ging“?', o:['geben','gehen','ginnen'], a:1, e:'*ging* (went) comes from *gehen* (to go).'},
    {t:'mc', q:'„Sie fand den Schlüssel.“ Das heißt:', o:['Sie hat den Schlüssel gefunden.','Sie findet den Schlüssel.','Sie hat den Schlüssel verloren.'], a:0, e:'*fand* (found) comes from *finden*. When you speak, you say *hat gefunden*.'},
    {t:'gap', q:'Früher ___ ich in Pokhara. (wohnen)', a:['wohnte'], e:'*wohnen* is a normal verb. For *ich* you add *‑te*: *ich wohnte* (I lived).', why:{'wohne':'*wohne* is now. *Früher* tells you that it was in the past: *wohnte*.', 'wohntet':'*wohntet* goes with *ihr*. For *ich* it is *wohnte*.'}},
    {t:'gap', q:'Plötzlich ___ ein Hund um die Ecke. (kommen: past in a story)', a:['kam'], e:'*kommen* is special: *er kam* (he came). *ich* and *er* get no ending.', why:{'kamte':'*kam* is the past already. You don’t add *‑te*.', 'kommte':'*kommen* is special. The past is *kam*.', 'kamt':'*kamt* goes with *ihr*. For *er* it is *kam*, without an ending.'}},
    {t:'gap', q:'Früher ___ es hier ein kleines Kino. (geben)', a:['gab'], e:'*es gibt* (there is) becomes *es gab* (there was).', why:{'gebte':'*geben* is special. The past is *gab*.', 'gibt':'*gibt* is now. *Früher* tells you that it was in the past: *gab*.'}},
    {t:'mc', q:'Mira ___ zwei Stunden im Park, dann ___ sie nach Hause.', o:['blieb … ging','bleibte … gehte','blieb … gang'], a:0, e:'*bleiben* and *gehen* are special: *blieb* (stayed) and *ging* (went).'},
    {t:'mc', q:'Wo liest man Formen wie „ging“ und „kam“ besonders oft?', o:['in Geschichten und Zeitungen','in einer kurzen Nachricht an Freunde','in einem Dialog beim Bäcker'], a:0, e:'You find this short past in stories and in the news. When you speak, you say *ist gekommen*, *hat gesehen*.'},
    {t:'order', w:'Wir sahen die Katze auf dem Dach', alt:['Die Katze sahen wir auf dem Dach','Auf dem Dach sahen wir die Katze'], e:'*sahen* (saw) comes from *sehen*. It is in place 2, right after *wir*.'}
  ], more:[
    {t:'mc', q:'„Wir sprachen lange.“ Von welchem Verb kommt „sprachen“?', o:['springen','sprechen','suchen'], a:1, e:'*sprachen* (spoke) comes from *sprechen* (to speak).'},
    {t:'gap', q:'Die Kinder ___ im Hof. (spielen: past in a story)', a:['spielten'], e:'*spielen* is a normal verb. There are several children, so you add *‑ten*: *spielten*.', why:{'spielte':'*spielte* is for one child. *die Kinder* are several children, so it is *spielten*.'}},
    {t:'gap', q:'Der Hund ___ weg. (laufen: past in a story)', a:['lief'], e:'*laufen* is special: *er lief* (he ran).', why:{'laufte':'*laufen* is special. The past is *lief*.', 'läufte':'*laufen* is special. The past is *lief*.'}},
    {t:'mc', q:'Ich ___, das ist die richtige Tür.', o:['denkte','dachte','dacht'], a:1, e:'*denken* is special: *ich dachte* (I thought).'},
    {t:'mc', q:'Welche Form ist richtig?', o:['er gingt','er gehte','er ging'], a:2, e:'*gehen* is special: *er ging*. *ich* and *er* get no ending.'}
  ]}
],

hoeren: [
 { id:'k9-hb1', buch:{b:'KB', t:'Aufgabe 3b', note:'Kapitel 9, Gespräch mit der Nachbarin'}, title:'Hören 1: Die Party war zu laut!', sit:'Frau Sammer klingelt bei den Studentinnen im Haus. Sie ist ärgerlich, denn gestern war dort eine Party.',
   items:[
    {t:'mc', q:'Was ist das Problem von Frau Sammer?', o:['Sie konnte bis halb vier nicht schlafen.','Ihr Fahrrad ist weg.','Die Studentinnen trennen den Müll nicht.'], a:0},
    {t:'tf', q:'Die Studentinnen entschuldigen sich.', a:true},
    {t:'mc', q:'Welche Erklärung geben sie?', o:['Sie haben die Klingel nicht gehört.','Sie haben nicht auf die Zeit geachtet.','Sie dachten, niemand ist zu Hause.'], a:1},
    {t:'mc', q:'Was will Frau Sammer beim nächsten Mal machen?', o:['den Vermieter anrufen','ausziehen','die Polizei rufen'], a:2},
    {t:'tf', q:'Es gab schon oft Probleme mit den Studentinnen.', a:false, e:'Until now there were no problems: *Bis jetzt gab es keine Probleme.*'},
    {t:'tf', q:'Am Ende ist Frau Sammer nicht mehr so böse.', a:true}
   ]},
 { id:'k9-hb2', buch:{b:'KB', t:'Aufgabe 11a und b', note:'Kapitel 9, drei Telefonate'}, title:'Hören 2: Wer nimmt eine kleine Katze?', sit:'Die Katze von Ninas Familie hat Junge bekommen. Nina ruft drei Freunde an und sucht ein Zuhause für die Kätzchen.',
   items:[
    {t:'mc', q:'Warum kann Anne keine Katze nehmen?', o:['Sie mag keine Katzen.','Sie ist oft auf Reisen.','Sie hat schon einen Hund.'], a:1},
    {t:'mc', q:'Was ist das Problem bei Tanja?', o:['Ihr Mann hat eine Allergie.','Ihre Wohnung ist zu klein.','Sie arbeitet zu viel.'], a:0},
    {t:'tf', q:'Tanja mag Katzen.', a:true},
    {t:'mc', q:'Warum kann Sven keine Katze haben?', o:['Er zieht bald um.','Katzen sind ihm zu teuer.','Sein Vermieter erlaubt keine Haustiere.'], a:2},
    {t:'tf', q:'Am Ende hat Nina für alle Kätzchen ein Zuhause gefunden.', a:false, e:'Sven only gives Nina two more names, Markus and Inge. So she is still looking.'}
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
    {t:'tf', q:'Anne möchte nie wieder ihre Wohnung tauschen.', a:false, e:'They want to do it again next year: *Sie wollen es nächstes Jahr wieder machen.*'}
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
 { id:'k9-l1', hd:1, title:'Lesen 1: Zettel im Treppenhaus', kind:'Aushänge · Donaustraße 14', instr:'Lies die Zettel. Welche Antwort ist richtig?',
   text:'Liebe Nachbarinnen und Nachbarn, am Samstag werde ich 30! Deshalb feiere ich ab 19 Uhr mit Freunden im zweiten Stock. Es könnte ein bisschen lauter werden, aber ab 23 Uhr machen wir die Musik leiser. Wenn es Sie stört, klingeln Sie bitte einfach. Oder noch besser: Kommen Sie vorbei und essen Sie ein Stück Kuchen mit uns!\nSophie Hofmann\n\nAn alle Mieter: Der Aufzug ist von Montag, 8 Uhr, bis Mittwoch, 16 Uhr, außer Betrieb. Eine Firma repariert ihn. Wenn Sie Hilfe beim Tragen brauchen, rufen Sie bitte unseren Hausmeister, Herrn Yilmaz, an (0171 392 00 61).\nIhre Hausverwaltung\n\nWer hat Minka gesehen? Unsere Katze ist am Donnerstagabend weggelaufen, als wir die Kartons ins Haus getragen haben. Da war die Tür offen. Sie ist grau und hat weiße Pfoten. Sie hat Angst vor Menschen, also bitte nicht fangen, sondern sofort anrufen! Wer sie findet, bekommt 50 Euro.\nFamilie Okafor, Erdgeschoss links\n\nHallo! Ich fahre vom 3. bis zum 17. August nach Nepal. Könnte jemand in dieser Zeit meine Pflanzen gießen? Es sind nur vier, und sie brauchen zweimal pro Woche Wasser. Dafür bringe ich Ihnen gern Tee aus meiner Heimat mit.\nAnil Sharma, dritter Stock',
   gloss:[['außer Betrieb','out of order'],['der Hausmeister','caretaker'],['die Hausverwaltung','property management'],['die Pfote','paw'],['fangen','to catch']],
   items:[
    {t:'mc', q:'Was sollen die Nachbarn machen, wenn Sophies Party zu laut ist?', o:['die Polizei rufen','bei Sophie klingeln','einen Zettel schreiben'], a:1, e:'Sophie writes: *Wenn es Sie stört, klingeln Sie bitte einfach.* (If it bothers you, please just ring the bell.)'},
    {t:'tf', q:'Sophie lädt die Nachbarn zum Kuchen ein.', a:true, e:'Sophie writes: *Kommen Sie vorbei und essen Sie ein Stück Kuchen mit uns!* (Come and have a piece of cake with us!)'},
    {t:'mc', q:'Wann funktioniert der Aufzug wieder?', o:['am Montag um 8 Uhr','am Mittwoch um 8 Uhr','am Mittwoch nach 16 Uhr'], a:2, e:'The lift is out of order *bis Mittwoch, 16 Uhr* (until Wednesday at 4 pm). After that it works again.'},
    {t:'mc', q:'Was soll man machen, wenn man Minka sieht?', o:['die Familie anrufen','sie fangen','sie füttern'], a:0, e:'The family writes: *Bitte nicht fangen, sondern sofort anrufen!* (Please don’t catch her, call right away!)'},
    {t:'mc', q:'Warum ist die Katze weggelaufen?', o:['Sie hatte Hunger.','Die Tür war beim Umzug offen.','Ein Hund war im Haus.'], a:1, e:'They were moving in and carrying boxes: *Da war die Tür offen.* (The door was open then.)'},
    {t:'tf', q:'Anil möchte, dass jemand jeden Tag seine Pflanzen gießt.', a:false, e:'Twice a week is enough: *Sie brauchen zweimal pro Woche Wasser.* (They need water twice a week.)'}
   ]},
 { id:'k9-l2', title:'Lesen 2: Als der Kater ins Haus kam', kind:'Kurze Geschichte', instr:'Lies die Geschichte. Richtig oder falsch?',
   text:'Als Frau Berger vor zwei Jahren in die neue Wohnung zog, kannte sie niemanden im Haus. Die Nachbarn sagten „Guten Tag“, mehr nicht. Am Abend war es sehr still, und sie dachte oft an ihr altes Haus mit dem Garten.\n\nAn einem kalten Abend im November hörte sie plötzlich etwas an der Balkontür. Sie öffnete die Tür, und da saß ein dicker, schwarzer Kater. Er war ganz nass und sah sie mit großen Augen an. Frau Berger gab ihm Milch und ein Stück Fisch. Der Kater fraß alles, ging ins Wohnzimmer und schlief auf dem Sofa ein.\n\nAm nächsten Morgen klingelte sie bei allen Nachbarn. „Gehört dieser Kater vielleicht Ihnen?“, fragte sie. Niemand kannte ihn, aber alle wollten ihn sehen! Die Kinder aus dem ersten Stock brachten einen Ball mit. Herr Yilmaz kam mit Katzenfutter, und die Studentin von oben machte Fotos. Zum ersten Mal war Frau Bergers Wohnung voll, und alle lachten zusammen.\n\nDer Kater blieb. Er heißt jetzt „Montag“, denn an einem Montag kam er ins Haus. Und immer wenn Frau Berger heute Urlaub macht, gibt es Streit: Alle Nachbarn möchten auf ihn aufpassen.',
   gloss:[['der Kater','tomcat'],['zog (ziehen)','moved'],['kannte (kennen)','knew'],['saß (sitzen)','sat'],['brachten … mit (mitbringen)','brought'],['still','silent'],['fraß (fressen)','ate (for animals)'],['einschlafen','to fall asleep'],['gehören (+ Dat.)','to belong to']],
   items:[
    {t:'tf', q:'Frau Berger hatte am Anfang viele Freunde im Haus.', a:false, e:'She did not know anybody: *Als sie in die neue Wohnung zog, kannte sie niemanden im Haus.*'},
    {t:'mc', q:'Wo hat sie den Kater gefunden?', o:['im Treppenhaus','im Keller','auf dem Balkon'], a:2, e:'She opened the balcony door, *und da saß ein dicker, schwarzer Kater* (and there was a fat black cat).'},
    {t:'mc', q:'Wem gehörte der Kater?', o:['Das wusste niemand.','den Kindern aus dem ersten Stock','Herrn Yilmaz'], a:0, e:'She asked all neighbours, but: *Niemand kannte ihn.* (Nobody knew him.)'},
    {t:'mc', q:'Was ist durch den Kater anders geworden?', o:['Es gab viele Beschwerden.','Die Nachbarn haben sich kennengelernt.','Frau Berger ist ausgezogen.'], a:1, e:'All neighbours came to see the cat: *Alle lachten zusammen.* (Everybody laughed together.)'},
    {t:'mc', q:'Warum heißt der Kater „Montag“?', o:['Er schläft montags immer.','Er ist an einem Montag gekommen.','Frau Berger mag den Montag.'], a:1, e:'The text says: *An einem Montag kam er ins Haus.* (He came to the house on a Monday.)'},
    {t:'tf', q:'Wenn Frau Berger wegfährt, möchte niemand auf den Kater aufpassen.', a:false, e:'It is the other way round: *Alle Nachbarn möchten auf ihn aufpassen.* (All neighbours would like to look after him.)'}
   ]}
],

schreiben: [
 { id:'k9-w1', chk:[['\\b[Aa]ls\\b[^.!?]*,','g',1,'A sentence with „als“ and a comma'],['\\b(plötzlich|zuerst|dann|danach|am Ende|zum Schluss)\\b','gi',2,'Story words (plötzlich, dann, am Ende …)'],['\\b(war|waren|hatte|hatten|bin|habe|ist|hat|sind|haben|kam|ging|sah)\\b','gi',4,'You tell it in the past']], title:'Schreiben 1: Eine Geschichte', min:50,
   task:'Schreib eine kleine Geschichte (60 bis 80 Wörter). Thema: „Ein besonderes Erlebnis mit einem Tier“. Erzähl, was passiert ist.',
   points:['Wann und wo war das? (Als ich …)','Was ist plötzlich passiert?','Was hast du gemacht? Wie hast du dich gefühlt?','Wie war das Ende?'],
   phrases:['Als ich … Jahre alt war, …','Eines Tages …','Plötzlich …','Zuerst hatte ich Angst, aber dann …','Am Ende …','Das vergesse ich nie.'],
   model:'Als ich acht Jahre alt war, war ich oft bei meiner Oma auf dem Land. Eines Tages habe ich im Garten gespielt. Plötzlich kam ein großer Hund. Zuerst hatte ich Angst, aber der Hund war ganz ruhig und hatte einen Schuh im Maul. Es war der Schuh von meinem Opa! Dann sind wir zusammen ins Haus gegangen, und alle haben gelacht. Am Ende ist der Hund bei uns geblieben. Das vergesse ich nie.' },
 { id:'k9-w2', opt:true, chk:[['\\b[Kk]önnt(e|en|est|et)\\b','g',1,'A polite request with „könnte“'],['(leider|laut|stört|störe|Problem|Lärm|kaputt|schlafen)','i',1,'The problem'],['(Sehr geehrte|Liebe|Lieber|Hallo)','i',1,'Greeting'],['(Grüße|Gruß|Grüßen|Dank)','i',1,'Closing']], title:'Schreiben 2: Eine freundliche Beschwerde', min:30,
   task:'Dein Nachbar, Herr Lang, hört nachts oft laute Musik. Du kannst nicht schlafen. Schreib ihm einen höflichen Brief (40 bis 60 Wörter).',
   points:['Sag, wer du bist und wo du wohnst.','Beschreib das Problem.','Bitte höflich um etwas (Könnten Sie …?).','Schlag ein Gespräch vor.'],
   phrases:['Lieber Herr Lang,','ich wohne im … Stock.','Leider höre ich nachts oft …','Ich muss um … aufstehen, deshalb …','Könnten Sie bitte …?','Vielleicht können wir …','Viele Grüße'],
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
   phrases:['Guten Tag, ich wohne unter Ihnen.','Entschuldigen Sie bitte die Störung, aber …','Könnten Sie bitte …?','Oh, das tut mir sehr leid!','Ich habe nicht gewusst, dass …','Ist es in Ordnung, wenn ich …?','Ja, das ist kein Problem.','Kommen Sie doch mal zum Kaffee vorbei!'],
   model:[{s:'A', t:'Guten Tag, ich bin Frau Weber, ich wohne unter Ihnen. Entschuldigen Sie die Störung, aber es ist sehr laut.'},{s:'B', t:'Oh, das tut mir leid! Ich bin am Freitag eingezogen und hänge gerade meine Regale auf.'},{s:'A', t:'Das verstehe ich, aber heute ist Sonntag, und ich habe die ganze Nacht im Krankenhaus gearbeitet.'},{s:'B', t:'Das habe ich nicht gewusst. Dann höre ich natürlich sofort auf.'},{s:'A', t:'Das ist sehr nett. Könnten Sie vielleicht morgen weitermachen?'},{s:'B', t:'Ja, ist es in Ordnung, wenn ich morgen um 17 Uhr weitermache?'},{s:'A', t:'Kein Problem, da bin ich schon wach.'},{s:'B', t:'Schön! Und kommen Sie doch am Samstag zum Kaffee. Dann lernen wir uns besser kennen.'}] },
 { id:'k9-s4', t:'talk', title:'Monolog: Als ich klein war', sit:'Wie Goethe A2, Sprechen Teil 2: Erzähl deinem Partner von deiner Kindheit (1 bis 2 Minuten).',
   points:['Wo hast du als Kind gewohnt? Mit wem?','Wie war das Haus? Wie waren die Nachbarn?','Was hast du gern gemacht?','Hattet ihr ein Tier?','Was war früher besser, was ist heute besser?'],
   model:'Als ich klein war, habe ich mit meinen Eltern, meinen Großeltern und meiner Schwester in einem Haus in Nepal gelebt. Das Haus war nicht groß, aber es gab einen Hof mit einem Baum. Unsere Nachbarn waren wie eine Familie, und die Türen waren immer offen. Wenn wir aus der Schule kamen, haben wir bis zum Abend draußen gespielt. Wir hatten auch einen Hund. Immer wenn ich traurig war, ist er zu mir gekommen. Früher hatten wir mehr Zeit für die Familie, das war schöner. Heute kann ich aber reisen und studieren, und das ist auch wichtig.' }
],

aussprache: { id:'k9-aus', title:'Satzakzent',
  groups:[ {label:'normaler Satz: am Ende laut', words:['Ich suche eine Wohnung.','Der Aufzug ist kaputt.','Wir haben einen Hund.','Er wohnt im Erdgeschoss.']},
           {label:'kurze, leise Wörter', words:['ich','im','und','der','es','bitte','ein','zu']} ],
  tongue:'Hinter Hermanns Haus hängen hundert Hemden, hundert Hemden hängen hinter Hermanns Haus.',
  instr:'Welches Wort ist am stärksten? Sag den Satz dann laut.',
  items:[
   {t:'mc', q:'Wo wohnst du? – Ich wohne in München.', o:['wohne','in','München'], a:2, e:'The question is *Wo?* (where). *München* is the answer, so you say it the loudest.'},
   {t:'mc', q:'Wer hat angerufen? – Die Nachbarin hat angerufen.', o:['Nachbarin','hat','angerufen'], a:0, e:'The question is *Wer?* (who). *Nachbarin* is the answer, so you say it the loudest.'},
   {t:'mc', q:'Ist das dein Hund? – Nein, das ist Lenas Hund.', o:['das','Lenas','Hund'], a:1, e:'It is not my dog, it is Lena’s. *Lenas* is the new information, so you say it the loudest.'},
   {t:'mc', q:'Wann zieht ihr um? – Wir ziehen am Samstag um.', o:['Wir','Samstag','um'], a:1, e:'The question is *Wann?* (when). *Samstag* is the answer, so you say it the loudest.'},
   {t:'mc', q:'Kommst du aus dem Haus? – Nein, ich komme aus dem Garten.', o:['ich','komme','Garten'], a:2, e:'Not from the house, but from the garden. *Garten* is the new information.'},
   {t:'mc', q:'Welches Wort ist in „Könnten Sie bitte leiser sein?“ am stärksten?', o:['Könnten','Sie','leiser'], a:2, e:'*leiser* (quieter) is what you want from them, so you say it the loudest.'},
   {t:'mc', q:'Hast du einen Hund oder eine Katze? – Ich habe eine Katze.', o:['Katze','habe','eine'], a:0, e:'A dog or a cat? *Katze* is the answer, so you say it the loudest.'},
   {t:'mc', q:'Wo steht das lauteste Wort in einem normalen Satz meistens?', o:['am Anfang','eher am Ende','auf jedem Wort'], a:1, e:'In a normal sentence the loudest word is near the end.'}
  ]},

test: { id:'k9-test', items:[
 {t:'mc', q:'Er bezahlt jeden Monat Geld für die Wohnung. Das ist die ___.', o:['Miete','Mieterin','Bitte'], a:0, e:'*die Miete* is the rent. *die Mieterin* is the woman who pays it.', ea:'He pays money for the flat every month. That is the rent.'},
 {t:'gap', q:'Wir wohnen im fünften Stock, aber wir müssen keine Treppen steigen. Es gibt einen ___.', a:['Aufzug|Lift|Fahrstuhl'], e:'You don’t have to walk up the stairs, so there is a lift: *Aufzug*.', ea:'We live on the fifth floor, but we don’t have to climb any stairs. There is a lift.'},
 {t:'mc', q:'Die Nachbarin hat sich ___ den Lärm beschwert.', o:['für','über','auf'], a:1, e:'You learn the small word with the verb: *sich beschweren über* (to complain about).', ea:'The neighbour complained about the noise.'},
 {t:'mc', q:'Nächste Woche ziehen wir um. Wir müssen noch die Kartons ___.', o:['gießen','füttern','packen'], a:2, e:'When you move, you pack boxes: *Kartons packen*. *gießen* is for plants, *füttern* is for animals.', ea:'Next week we are moving. We still have to pack the boxes.'},
 {t:'gap', q:'In diesem Haus sind Hunde nicht erlaubt. Sie sind ___. (ver…)', a:['verboten'], e:'*nicht erlaubt* (not allowed) means the same as *verboten* (forbidden).', ea:'In this building dogs are not allowed. They are forbidden.'},
 {t:'mc', q:'Was sagt man, wenn man sich entschuldigt?', o:['Das geht Sie nichts an.','Das tut mir leid, das wollte ich nicht.','Das ist mir egal.'], a:1, e:'*Das tut mir leid, das wollte ich nicht.* means "I am sorry, I didn’t mean to do that.".', ea:'What do you say when you apologise? I am sorry, I didn’t mean to do that.'},
 {t:'gap', q:'___ Sie bitte die Haustür abschließen? (könnte)', a:['Könnten'], e:'For *Sie* you say *Könnten*: *Könnten Sie bitte …?* (Could you please …?)', why:{'Können':'That is right too, but it is less polite. *Könnten* means "could you".', 'Konnten':'Without the two dots it is the past. To ask politely you say *Könnten*.'}, ea:'Could you please lock the front door?'},
 {t:'gap', q:'___ du mir bitte helfen? (könnte)', a:['Könntest'], e:'For *du* you say *Könntest*: *Könntest du bitte …?* (Could you please …?)', why:{'Kannst':'That is right too, but it is less polite. *Könntest* means "could you".', 'Konntest':'Without the two dots it is the past. To ask politely you say *Könntest*.'}, ea:'Could you help me, please?'},
 {t:'order', w:'Könntet ihr bitte leiser sprechen', e:'*Könntet* comes first. The second verb, *sprechen*, goes to the end.', ea:'Could you please talk more quietly?'},
 {t:'mc', q:'Als Kind ___ ich nicht schwimmen.', o:['könnte','kann','konnte'], a:2, e:'*Als Kind* tells you that it was in the past: *ich konnte* (I was able to), without the dots.', ea:'As a child I couldn’t swim.'},
 {t:'mc', q:'___ ich 18 war, bin ich nach Kathmandu gezogen.', o:['Wenn','Als','Wann'], a:1, e:'You are 18 only one time, and it was in the past. So you say *Als*.', ea:'When I was 18, I moved to Kathmandu.'},
 {t:'gap', q:'Immer ___ es regnet, bleibt die Katze zu Hause.', a:['wenn'], e:'*Immer* tells you that it happens many times. So you say *wenn*.', why:{'als':'*als* is for one time in the past. *Immer* means many times, so it is *wenn*.', 'wann':'*wann* asks for the time: *Wann kommst du?* Here it is no question, so it is *wenn*.'}, ea:'Whenever it rains, the cat stays at home.'},
 {t:'order', pre:'Es war dunkel,', w:'als wir nach Hause gekommen sind', e:'After *als* the verb goes to the end. *sind* changes with the person, so it is the very last word.', ea:'It was dark when we came home.'},
 {t:'mc', q:'Als der Hund weglief, ___ traurig.', o:['waren alle','alle waren','alle traurig waren'], a:0, e:'When you start with *Als*, the other part starts with its verb: *waren alle*.', ea:'When the dog ran away, everybody was sad.'},
 {t:'mc', q:'„Er fand eine Wohnung“ heißt:', o:['Er sucht eine Wohnung.','Er hat eine Wohnung gefunden.','Er hatte eine Wohnung.'], a:1, e:'*fand* (found) comes from *finden*. When you speak, you say *hat gefunden*.', ea:'“Er fand eine Wohnung” means: He found a flat.'},
 {t:'gap', q:'Früher ___ sie in einem alten Haus. (wohnen, sie = eine Frau)', a:['wohnte'], e:'*wohnen* is a normal verb. For *sie* (she) you add *‑te*: *wohnte*.', why:{'wohnt':'*wohnt* is now. *Früher* tells you that it was in the past: *wohnte*.', 'wohnten':'*wohnten* is for more than one person. It is one woman, so it is *wohnte*.'}, ea:'In the past she lived in an old house.'},
 {t:'gap', q:'Plötzlich ___ ein Mann ins Zimmer. (kommen: past in a story)', a:['kam'], e:'*kommen* is special: *er kam* (he came). *ich* and *er* get no ending.', why:{'kommte':'*kommen* is special. The past is *kam*.', 'kamt':'*kamt* goes with *ihr*. For *er* it is *kam*, without an ending.'}, ea:'Suddenly a man came into the room.'},
 {t:'mc', q:'Wann soll es in den meisten Häusern ruhig sein?', o:['von 22 bis 6 Uhr','von 20 bis 10 Uhr','von 24 bis 5 Uhr'], a:0, e:'From ten at night until six in the morning you have to be quiet in most houses.', ea:'When should it be quiet in most buildings? From 10 pm to 6 am.'},
 {t:'mc', q:'Wohin bringt man leere Flaschen mit Pfand?', o:['in die Papiertonne','in den Keller','in den Supermarkt'], a:2, e:'You take the bottles back to the supermarket and get your *Pfand* (deposit) back.', ea:'Where do you take empty bottles with a deposit? To the supermarket.'},
 {t:'mc', q:'Wer wohnt hier? – ANIL wohnt hier. Welches Wort ist stark?', o:['wohnt','Anil','hier'], a:1, e:'The question is *Wer?* (who). *Anil* is the answer, so you say this word the loudest.', ea:'Who lives here? ANIL lives here. Which word is strong?'}
]}
};

window.KAP[9].core = ['k9-001','k9-002','k9-003','k9-005','k9-006','k9-007','k9-008','k9-009','k9-011','k9-012','k9-013','k9-014',
  'k9-015','k9-016','k9-019','k9-020','k9-021','k9-022','k9-023','k9-024','k9-026','k9-027','k9-028','k9-029','k9-030','k9-031','k9-033','k9-035','k9-036',
  'k9-039','k9-040','k9-041','k9-043','k9-046','k9-047','k9-048','k9-049','k9-051'];
