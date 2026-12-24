/* Kapitel 12: Typisch, oder? Original material written for this site. */
(window.KAP = window.KAP || {})[12] = {
n: 12, title: 'Typisch, oder?', en: 'Typical, right?', hours: 10,
intro: "Was ist typisch deutsch? Und was ist typisch für Nepal? In diesem Kapitel vergleichst du Länder, sprichst über Feste und gutes Benehmen und lernst, wann man du oder Sie sagt. Es ist das letzte Kapitel im Buch. Danach kommt noch das Extra-Kapitel.",
goals: [
 ['über Feste und Bräuche sprechen', 'talk about celebrations and customs'],
 ['sagen, wie man sich richtig benimmt', 'say how to behave properly'],
 ['einen Zweck nennen: um … zu, damit', 'say what something is for: in order to, so that'],
 ['du oder Sie richtig benutzen', 'use du and Sie correctly'],
 ['Personen und Dinge genauer beschreiben', 'describe people and things more precisely'],
 ['über Klischees und Erfahrungen sprechen', 'talk about stereotypes and experiences'],
 ['zwei Länder vergleichen', 'compare two countries'],
 ['Sätze mit obwohl, trotzdem, weil verbinden', 'connect sentences with although, still, because'],
 ['Aussagen als Fragen sprechen: Du kommst?', 'say statements as questions: You’re coming?']
],
culture: { t: "Feste, Regeln und du oder Sie", e: "Celebrations, rules, and du or Sie", p: [
 [
  ["Im Februar oder März feiert man in Bayern Fasching.","In February or March people in Bavaria celebrate Fasching (carnival)."],
  ["In Köln heißt das Fest Karneval.","In Cologne it is called Karneval."],
  ["Im Mai steht in vielen Dörfern in Bayern ein großer Baum, der Maibaum.","In May many villages in Bavaria have a tall tree, the Maibaum (maypole)."],
  ["Am 11. November gehen die Kinder am Abend mit Laternen durch die Straßen.","On 11 November the children walk through the streets with lanterns in the evening."]
 ],
 [
  ["Vor dem Essen sagt man „Guten Appetit“.","Before a meal you say “Guten Appetit” (enjoy your meal)."],
  ["Vor dem Trinken sagt man „Prost“ und sieht die anderen an.","Before you drink you say “Prost” (cheers) and look at the others."],
  ["Bei einer Einladung bringt man Blumen oder Schokolade mit.","When you are invited you bring flowers or chocolate."],
  ["An der Tür kannst du fragen: „Soll ich die Schuhe ausziehen?“","At the door you can ask: “Should I take off my shoes?”"]
 ],
 [
  ["Zu Freunden, Kindern und anderen Studierenden sagt man du.","To friends, children and other students you say du."],
  ["Beim Arzt, auf dem Amt und zu fremden Erwachsenen sagt man Sie.","At the doctor’s, at a public office and to adults you don’t know you say Sie."],
  ["Die ältere Person oder die Chefin fragt zuerst: „Wollen wir du sagen?“","The older person or the boss asks first: “Shall we say du?”"],
  ["Du bist nicht sicher?","You are not sure?"],
  ["Dann sag Sie, das ist nie falsch.","Then say Sie, that is never wrong."]
 ]
] },

vocab: [
 // Feste und Bräuche
 {id:'k12-001', de:'das Fest', pl:'die Feste', en:'celebration, festival', ex:'Das Fest dauert drei Tage.', g:'Feste und Bräuche'},
 {id:'k12-002', de:'die Tradition', pl:'die Traditionen', en:'tradition', ex:'Diese Tradition ist sehr alt.', g:'Feste und Bräuche'},
 {id:'k12-003', de:'der Brauch', pl:'die Bräuche', en:'custom', ex:'Das ist ein alter Brauch aus Bayern.', g:'Feste und Bräuche'},
 {id:'k12-004', de:'Weihnachten', en:'Christmas', ex:'An Weihnachten fahre ich zu meiner Familie.', g:'Feste und Bräuche'},
 {id:'k12-005', de:'Ostern', en:'Easter', ex:'An Ostern suchen die Kinder bunte Eier.', g:'Feste und Bräuche'},
 {id:'k12-006', de:'Silvester', en:'New Year’s Eve', ex:'An Silvester gibt es ein großes Feuerwerk.', g:'Feste und Bräuche'},
 {id:'k12-007', de:'der Feiertag', pl:'die Feiertage', en:'public holiday', ex:'Am Feiertag sind die Geschäfte geschlossen.', g:'Feste und Bräuche'},
 {id:'k12-008', de:'der Umzug', pl:'die Umzüge', en:'parade (also: move to a new home)', ex:'Beim Umzug spielt eine Musikgruppe.', g:'Feste und Bräuche'},
 {id:'k12-009', de:'die Kerze', pl:'die Kerzen', en:'candle', ex:'Wir machen am Abend Kerzen an.', g:'Feste und Bräuche'},
 {id:'k12-010', de:'schmücken', f:'hat geschmückt', en:'to decorate', ex:'Wir schmücken das Haus mit Blumen.', g:'Feste und Bräuche'},
 // Benehmen
 {id:'k12-011', de:'das Benehmen', en:'behaviour, manners', ex:'Gutes Benehmen ist überall wichtig.', g:'Benehmen'},
 {id:'k12-012', de:'sich benehmen', f:'er benimmt sich, hat sich benommen', en:'to behave', ex:'Die Kinder haben sich gut benommen.', g:'Benehmen'},
 {id:'k12-013', de:'die Regel', pl:'die Regeln', en:'rule', ex:'Kennst du die Regeln?', g:'Benehmen'},
 {id:'k12-014', de:'höflich', en:'polite', ex:'Der Kellner war sehr höflich.', g:'Benehmen'},
 {id:'k12-015', de:'unhöflich', en:'impolite', ex:'Im Zug laut telefonieren? Das ist unhöflich.', g:'Benehmen'},
 {id:'k12-016', de:'der Gast', pl:'die Gäste', en:'guest', ex:'Die Gäste kommen um acht.', g:'Benehmen'},
 {id:'k12-017', de:'der Gastgeber', pl:'die Gastgeber', f:'fem.: die Gastgeberin, die Gastgeberinnen', en:'host', ex:'Man dankt dem Gastgeber für die Einladung.', g:'Benehmen'},
 {id:'k12-018', de:'anbieten', f:'hat angeboten', en:'to offer', ex:'Darf ich Ihnen einen Kaffee anbieten?', g:'Benehmen'},
 {id:'k12-019', de:'ablehnen', f:'hat abgelehnt', en:'to refuse, to decline', ex:'Er hat die Einladung leider abgelehnt.', g:'Benehmen'},
 {id:'k12-020', de:'begrüßen', f:'hat begrüßt', en:'to greet', ex:'Die Chefin begrüßt alle Gäste.', g:'Benehmen'},
 {id:'k12-021', de:'sich verabschieden', f:'hat sich verabschiedet', en:'to say goodbye', ex:'Wir müssen uns jetzt leider verabschieden.', g:'Benehmen'},
 {id:'k12-022', de:'ausziehen', f:'hat ausgezogen', en:'to take off (clothes)', ex:'Bitte zieh die Schuhe aus.', g:'Benehmen'},
 {id:'k12-023', de:'sich entschuldigen', f:'hat sich entschuldigt', en:'to apologise', ex:'Ich möchte mich entschuldigen.', g:'Benehmen'},
 {id:'k12-024', de:'anstoßen (auf + Akk.)', f:'er stößt an, hat angestoßen', en:'to clink glasses, to drink (to)', ex:'Wir stoßen auf das neue Jahr an.', g:'Benehmen'},
 // du oder Sie
 {id:'k12-025', de:'duzen', f:'hat geduzt', en:'to say du to', ex:'In meiner Firma duzen sich alle.', g:'du oder Sie'},
 {id:'k12-026', de:'siezen', f:'hat gesiezt', en:'to say Sie to', ex:'Ich sieze meine Nachbarin.', g:'du oder Sie'},
 {id:'k12-027', de:'der / die Fremde', pl:'die Fremden', en:'stranger', ex:'Zu Fremden sagt man Sie.', g:'du oder Sie'},
 {id:'k12-028', de:'sicher', en:'sure, certain; safe', ex:'Ich bin nicht sicher.', g:'du oder Sie'},
 {id:'k12-029', de:'peinlich', en:'embarrassing', ex:'Das war mir so peinlich!', g:'du oder Sie'},
 // Kulturen
 {id:'k12-030', de:'die Kultur', pl:'die Kulturen', en:'culture', ex:'Ich interessiere mich für andere Kulturen.', g:'Kulturen und Klischees'},
 {id:'k12-031', de:'das Klischee', pl:'die Klischees', en:'stereotype, cliché', ex:'Nicht jedes Klischee stimmt.', g:'Kulturen und Klischees'},
 {id:'k12-032', de:'typisch', en:'typical', ex:'Das ist typisch für Bayern.', g:'Kulturen und Klischees'},
 {id:'k12-033', de:'stimmen', f:'hat gestimmt', en:'to be true, to be right', ex:'Das stimmt nicht!', g:'Kulturen und Klischees'},
 {id:'k12-034', de:'das Vorurteil', pl:'die Vorurteile', en:'prejudice', ex:'Viele Menschen haben Vorurteile.', g:'Kulturen und Klischees'},
 {id:'k12-035', de:'die Erfahrung', pl:'die Erfahrungen', en:'experience', ex:'Ich habe gute Erfahrungen gemacht.', g:'Kulturen und Klischees'},
 {id:'k12-036', de:'der Unterschied', pl:'die Unterschiede', en:'difference', ex:'Was ist der Unterschied?', g:'Kulturen und Klischees'},
 {id:'k12-037', de:'das Ausland', en:'foreign countries, abroad', ex:'Mira möchte im Ausland arbeiten.', g:'Kulturen und Klischees'},
 {id:'k12-038', de:'der Ausländer', pl:'die Ausländer', f:'fem.: die Ausländerin, die Ausländerinnen', en:'foreigner', ex:'In unserer Stadt leben viele Ausländer.', g:'Kulturen und Klischees'},
 {id:'k12-039', de:'die Heimat', en:'home, home country', ex:'Nepal ist meine Heimat.', g:'Kulturen und Klischees'},
 {id:'k12-040', de:'fremd', en:'foreign, strange, unfamiliar', ex:'Am Anfang war mir alles fremd.', g:'Kulturen und Klischees'},
 {id:'k12-041', de:'sich gewöhnen (an + Akk.)', f:'hat sich gewöhnt', en:'to get used (to)', ex:'Ich habe mich an das Wetter gewöhnt.', g:'Kulturen und Klischees'},
 {id:'k12-042', de:'überraschen', f:'hat überrascht', en:'to surprise', ex:'Die ruhigen Sonntage haben mich überrascht.', g:'Kulturen und Klischees'},
 {id:'k12-043', de:'ähnlich', en:'similar', ex:'Unsere Kulturen sind sich sehr ähnlich.', g:'Kulturen und Klischees'},
 // Verbinden
 {id:'k12-044', de:'das Ziel', pl:'die Ziele', en:'aim, goal; destination', ex:'Mein Ziel ist die B1-Prüfung.', g:'Ziele und Verbinden'},
 {id:'k12-045', de:'um … zu', en:'in order to', ex:'Ich lerne Deutsch, um hier zu arbeiten.', g:'Ziele und Verbinden'},
 {id:'k12-046', de:'damit', en:'so that', ex:'Sprich langsam, damit ich dich verstehe.', g:'Ziele und Verbinden'},
 {id:'k12-047', de:'obwohl', en:'although', ex:'Er geht spazieren, obwohl es regnet.', g:'Ziele und Verbinden'},
 {id:'k12-048', de:'erreichen', f:'hat erreicht', en:'to reach, to achieve', ex:'Du hast dein Ziel erreicht!', g:'Ziele und Verbinden'},
 {id:'k12-049', de:'überall', en:'everywhere', ex:'Freundliche Menschen gibt es überall.', g:'Ziele und Verbinden'},
 {id:'k12-050', de:'die Bedeutung', pl:'die Bedeutungen', en:'meaning', ex:'Welche Bedeutung hat das Fest?', g:'Ziele und Verbinden'}
],

grammar: [
 { id:'k12-g1', title:'Wozu? um … zu und damit', instr:'Ergänze um, zu oder damit und ordne die Sätze.',
   
  items:[
    {t:'mc', q:'Ich fahre nach Köln, ___ den Karneval zu sehen.', o:['damit','um','weil'], a:1, e:'It is the same person (*ich*), and there is *zu* before the verb. So you say *um … zu*.'},
    {t:'mc', q:'Ich mache das Fenster zu, ___ die Nachbarn nichts hören.', o:['damit','um','für'], a:0, e:'There are two different people: *ich* and *die Nachbarn*. So you say *damit*.'},
    {t:'gap', q:'Sie lernt jeden Tag, um die Prüfung ___ bestehen.', a:['zu'], e:'*um* and *zu* belong together: *um die Prüfung zu bestehen* (to pass the exam).', why:{'damit':'*um* needs its partner *zu*: *um die Prüfung zu bestehen*.'}},
    {t:'gap', q:'Mein Vater ruft an, ___ ich den Termin nicht vergesse.', a:['damit'], e:'There are two different people: *mein Vater* and *ich*. So you say *damit*.', why:{'um':'After *um* there is no *ich*. Here you see *ich*, so it is *damit*.', 'dass':'You say what it is for: so that. That is *damit*.'}},
    {t:'mc', q:'Ich gehe in den Supermarkt, um ___.', o:['zu einkaufen','einkaufen zu','einzukaufen'], a:2, e:'*einkaufen* has two parts. Then *zu* goes in the middle: *einzukaufen*.'},
    {t:'mc', q:'Welcher Satz ist richtig?', o:['Ich spare, um ich eine Reise zu machen.','Ich spare, um eine Reise zu machen.','Ich spare, um eine Reise machen.'], a:1, e:'After *um* there is no *ich*, and *zu* stands before the verb: *zu machen*.'},
    {t:'order', w:'Ich brauche Geld, um meine Familie zu besuchen', e:'*um* comes first. *zu* and the verb go to the end: *zu besuchen*.'},
    {t:'order', w:'Ich spreche leise, damit das Baby schläft', e:'After *damit* comes the new person (*das Baby*). The verb goes to the end: *schläft*.'}
  ], more:[
    {t:'gap', q:'Wir treffen uns, ___ das Fest zu planen.', a:['um'], e:'It is the same person (*wir*), and there is *zu* before the verb. So you say *um*.', why:{'damit':'*damit* never goes with *zu*. Here you see *zu planen*, so it is *um*.'}},
    {t:'gap', q:'Er schreibt alles auf, ___ er nichts vergisst.', a:['damit'], e:'There is a person after the gap (*er*) and no *zu*. So you say *damit*.', why:{'um':'After *um* there is no *er*. Here you see *er*, so it is *damit*.'}},
    {t:'mc', q:'Wozu lernst du Deutsch?', o:['Weil es regnet.','Um hier zu studieren.','Damit zu studieren.'], a:1, e:'*Wozu?* asks what it is for. You answer with *Um … zu*: *Um hier zu studieren.*'},
    {t:'mc', q:'Ich nehme das Handy, um dich ___.', o:['anzurufen','zu anrufen','anrufen zu'], a:0, e:'*anrufen* has two parts. Then *zu* goes in the middle: *anzurufen*.'},
    {t:'order', w:'Die Gäste kommen früher, um uns zu helfen', e:'It is the same people (*die Gäste*), so you say *um … zu*. *zu helfen* goes to the end.'},
    {t:'order', w:'Wir machen Kerzen an, damit es gemütlich ist', e:'After *damit* the verb goes to the end: *damit es gemütlich ist* (so that it is cosy).'}
  ]},
 { id:'k12-g2', title:'Der Mann, den ich kenne', instr:'der, den, die oder das? Ergänze.',
   
  items:[
    {t:'mc', q:'Der Kollege, ___ ich gestern getroffen habe, kommt aus Brasilien.', o:['der','den','dem'], a:1, e:'Another person (*ich*) does something: I met him. Then *der* becomes *den*.'},
    {t:'mc', q:'Der Kollege, ___ aus Brasilien kommt, heißt Rafael.', o:['der','den','das'], a:0, e:'The man does it himself: he comes from Brazil. So you say *der*.'},
    {t:'gap', q:'Das ist die Torte, ___ Oma gebacken hat.', a:['die'], e:'Another person (*Oma*) does something. But *Torte* is a die-word, and *die* never changes here.', why:{'den':'*den* is only for der-words. *Torte* is a die-word, so it is *die*.', 'das':'*das* is only for das-words. *Torte* is a die-word, so it is *die*.'}},
    {t:'gap', q:'Kennst du den Film, ___ wir gesehen haben?', a:['den'], e:'Another person (*wir*) does something: we saw it. Then *der* becomes *den*.', why:{'der':'*der* is right when the film does something itself. Here *wir* saw it, so it is *den*.', 'dem':'*dem* comes after words like *mit*. We saw the film, so it is *den*.'}},
    {t:'gap', q:'Das Fest, ___ wir im Herbst feiern, heißt Dashain.', a:['das'], e:'*Fest* is a das-word, and *das* never changes here. You write it with one s.', why:{'dass':'*dass* with ss is another word: *Ich weiß, dass …* After *das Fest* you write *das*.', 'den':'*den* is only for der-words. *Fest* is a das-word, so it is *das*.'}},
    {t:'mc', q:'Die Freunde, ___ ich eingeladen habe, bringen Salat mit.', o:['den','denen','die'], a:2, e:'*Freunde* is plural, and *die* never changes here.'},
    {t:'order', w:'Das ist der Mann, den ich im Zug getroffen habe', e:'Another person (*ich*) does something, so it is *den*. The verb goes to the end: *getroffen habe*.'},
    {t:'order', w:'Hier ist das Buch, das du gesucht hast', e:'*Buch* is a das-word, so it is *das*. The verb goes to the end: *gesucht hast*.'}
  ], more:[
    {t:'gap', q:'Der Pullover, ___ du trägst, gefällt mir.', a:['den'], e:'Another person (*du*) does something: you wear it. Then *der* becomes *den*.', why:{'der':'*der* is right when the pullover does something itself. Here *du* wear it, so it is *den*.'}},
    {t:'gap', q:'Der Nachbar, ___ über uns wohnt, ist sehr laut.', a:['der'], e:'The neighbour does it himself: he lives above us. So you say *der*.', why:{'den':'*den* needs a new person after it (*ich*, *du*, *wir*). There is none, so it is *der*.'}},
    {t:'mc', q:'Ein Wort, ___ ich nicht aussprechen kann: „Eichhörnchen“.', o:['dass','das','den'], a:1, e:'*Wort* is a das-word, and *das* never changes here. You write it with one s.'},
    {t:'mc', q:'Die Regeln, ___ in Japan gelten, kenne ich nicht.', o:['die','den','das'], a:0, e:'*Regeln* is plural, so you say *die*.'},
    {t:'gap', q:'Wie heißt die Frau, ___ du begrüßt hast?', a:['die'], e:'*Frau* is a die-word, and *die* never changes here.', why:{'den':'*den* is only for der-words. *Frau* is a die-word, so it is *die*.', 'der':'*die* never changes here: *die Frau, die du begrüßt hast*.'}},
    {t:'order', w:'Der Tee, den wir in Nepal trinken, ist sehr süß', e:'*den wir in Nepal trinken* comes right after *Der Tee*, with a comma before it and a comma after it.'}
  ]},
 { id:'k12-g3', title:'obwohl und alle Verbindungswörter', instr:'Welches Wort passt? Achte auf die Position vom Verb.',
   
  items:[
    {t:'mc', q:'Er friert, ___ er eine dicke Jacke trägt.', o:['weil','obwohl','damit'], a:1, e:'He has a thick jacket, but he is cold. That is a surprise, and the verb is at the end: *obwohl*.'},
    {t:'mc', q:'Sie lernt viel. ___ hat sie eine schlechte Note bekommen.', o:['Trotzdem','Obwohl','Deshalb'], a:0, e:'She studied a lot, but the mark was bad. That is a surprise, and the verb comes right after: *Trotzdem*.'},
    {t:'gap', q:'Ich gehe zur Arbeit, ___ ich krank bin. (although)', a:['obwohl'], e:'You are ill, but you go to work. That is a surprise, and the verb is at the end: *obwohl*.', why:{'trotzdem':'After *trotzdem* the verb comes right away. Here *bin* is at the end, so it is *obwohl*.', 'weil':'*weil* means because. Nobody goes to work because of being ill, so it is *obwohl*.'}},
    {t:'gap', q:'Ich kann nicht kommen, ___ ich arbeiten muss. (because)', a:['weil|da'], e:'You have to work. That is the reason, and the verb is at the end: *weil*.', why:{'denn':'After *denn* the verb is in its normal place. Here *muss* is at the end, so it is *weil*.', 'deshalb':'*deshalb* means that’s why. Here you need because: *weil*.'}},
    {t:'mc', q:'Obwohl es spät ist, ___.', o:['wir noch tanzen','noch wir tanzen','tanzen wir noch'], a:2, e:'When you start with *Obwohl*, the other part starts with its verb: *tanzen wir*.'},
    {t:'mc', q:'Der Bus kommt nicht, ___ nehmen wir ein Taxi.', o:['deshalb','weil','obwohl'], a:0, e:'No bus, so we take a taxi. That is a normal result, and the verb comes right after: *deshalb*.'},
    {t:'order', w:'Wir gehen spazieren, obwohl es regnet', e:'After *obwohl* the verb goes to the end. The verb here is *regnet*.'},
    {t:'order', w:'Obwohl er wenig Geld hat, reist er viel', alt:['Obwohl er viel Geld hat, reist er wenig'], e:'The two verbs stand side by side, with a comma between them: *hat, reist*.'}
  ], more:[
    {t:'gap', q:'Es ist kalt, ___ gehen die Kinder schwimmen. (still, anyway)', a:['trotzdem'], e:'It is cold, but they go swimming. That is a surprise, and the verb comes right after: *trotzdem*.', why:{'obwohl':'After *obwohl* the verb goes to the end. Here *gehen* comes right after the gap, so it is *trotzdem*.'}},
    {t:'mc', q:'Ich weiß nicht, ___ der Laden heute offen ist.', o:['dass','ob','wenn'], a:1, e:'The question is yes or no: is the shop open or not? Then you use *ob* (if).'},
    {t:'mc', q:'___ ich klein war, haben wir in Pokhara gewohnt.', o:['Als','Wenn','Ob'], a:0, e:'You were little only one time, and it was in the past. So you say *Als*.'},
    {t:'mc', q:'Ich mag den Winter, ___ ich mag den Schnee.', o:['weil','deshalb','denn'], a:2, e:'Look at the verb. *mag* is in its normal place, right after *ich*. So you say *denn*.'},
    {t:'order', w:'Sie ist müde, trotzdem lernt sie weiter', e:'After *trotzdem* comes the verb: *trotzdem lernt sie*.'}
  ]}
],

hoeren: [
 { id:'k12-hb1', buch:{b:'KB', t:'Aufgabe 4c', note:'Kapitel 12, Interview mit der Reiseleiterin Frau Rieser'}, title:'Hören 1: Andere Länder, andere Regeln', sit:'Frau Rieser reist mit Gruppen durch die Welt. Im Interview erzählt sie von Regeln und Fehlern.',
   items:[
    {t:'mc', q:'Wie bereitet sich Frau Rieser auf ein Land vor?', o:['Sie liest Reiseführer.','Sie macht einen Sprachkurs.','Sie ruft Freunde an.'], a:0},
    {t:'mc', q:'Was macht man in Spanien, wenn man etwas zu essen bekommt?', o:['Man isst sofort alles.','Man sagt zuerst ein paar Mal „Nein, danke“.','Man bezahlt dafür.'], a:1},
    {t:'tf', q:'In Deutschland heißt „Nein“ beim Essen auch wirklich „Nein“.', a:true},
    {t:'mc', q:'Was hat Frau Rieser bei den Gästen aus Japan falsch gemacht?', o:['Sie ist zu spät gekommen.','Sie hat zu laut gesprochen.','Sie hat sich am Tisch die Nase geputzt.'], a:2},
    {t:'mc', q:'Welchen Tipp gibt sie?', o:['genau hinsehen und fragen','immer nur Englisch sprechen','zu Hause essen'], a:0}
   ]},
 { id:'k12-hb2', buch:{b:'KB', t:'Aufgabe 11b und c', note:'Kapitel 12, Jenny und Nathan erzählen'}, title:'Hören 2: Klischee oder Wirklichkeit?', sit:'Jenny war ein Semester in der Schweiz. Nathan kommt aus Brasilien und lebt in Deutschland. Stimmen die Klischees?',
   items:[
    {t:'mc', q:'Was hat Jenny über die Schweizer gedacht?', o:['Sie essen nur Käse.','Alle machen viel Sport.','Sie sind nie pünktlich.'], a:1},
    {t:'mc', q:'Wie oft war Jenny in den Bergen?', o:['nur zweimal','jedes Wochenende','nie'], a:0},
    {t:'tf', q:'Die Züge in der Schweiz waren oft zu spät.', a:false, e:'It is the other way round. They were always on time: *Sie waren immer pünktlich.*'},
    {t:'mc', q:'Was kochen die Deutschen nach Nathans Erfahrung oft zu Hause?', o:['Bratwurst und Sauerkraut','Fisch','Nudeln und Reis'], a:2},
    {t:'mc', q:'Was hat Nathan auf der Autobahn überrascht?', o:['Es gibt fast nur neue Autos.','Alle fahren langsam.','Es gibt keine Lastwagen.'], a:0}
   ]},
 { id:'k12-hb3', opt:true, buch:{b:'AB', t:'Übung 3', note:'Kapitel 12, Radio: Tipps für die Einladung'}, title:'Hören 3: Zu Gast auf einer Party', sit:'Herr Kleinschmidt gibt im Radio Tipps: Wie benimmt man sich auf einer Party oder bei einer Einladung?',
   items:[
    {t:'mc', q:'Wie viel später darf man zum Abendessen kommen?', o:['5 bis 10 Minuten','eine halbe Stunde','eine Stunde'], a:0},
    {t:'tf', q:'Man darf immer Freunde mitbringen und muss nicht fragen.', a:false, e:'You should ask before: *Man soll vorher fragen.*'},
    {t:'mc', q:'Welches Geschenk nennt er?', o:['ein Buch','Blumen','Geld'], a:1},
    {t:'mc', q:'Wann ruft man am nächsten Tag an und bedankt sich?', o:['nach jeder Party','nach einem Grillfest','nach einem besonderen Fest, zum Beispiel einer Hochzeit'], a:2},
    {t:'mc', q:'Sie können doch nicht kommen. Was machen Sie?', o:['schnell anrufen und absagen','am nächsten Tag eine Karte schreiben','nichts'], a:0}
   ]},
 { id:'k12-hb4', opt:true, buch:{b:'KB', t:'Aufgabe 2b', note:'Kapitel 12, Drei Interviews über Bräuche'}, title:'Hören 4: Bräuche in meiner Region', sit:'Drei Personen erzählen von Bräuchen: aus Bonn, aus dem Schwarzwald und aus der Stadt.',
   items:[
    {t:'mc', q:'Bonn: Wo stellt ein junger Mann den kleinen Maibaum auf?', o:['vor der Kirche','vor dem Haus von einer Frau, die er mag','in seinem Garten'], a:1},
    {t:'mc', q:'Bonn: Wie lange bleibt der Baum dort?', o:['bis zum 1. Juni','eine Woche','einen Tag'], a:0},
    {t:'mc', q:'Schwarzwald: Wann feiert man Erntedank?', o:['im Mai','im Dezember','Ende September oder Anfang Oktober'], a:2},
    {t:'tf', q:'Schwarzwald: Die Person macht in einer Musikgruppe mit.', a:true},
    {t:'mc', q:'Stadt: Was feiert die Person?', o:['Weihnachten und Neujahr','Erntedank','gar nichts'], a:0}
   ]}
],
diktat: { id:'k12-dik', s:[
 'Ich lerne Deutsch, um hier zu arbeiten.',
 'Sprich bitte langsam, damit ich dich verstehe.',
 'Das ist der Freund, den ich eingeladen habe.',
 'Wollen wir uns duzen?',
 'Obwohl es regnet, feiern wir im Garten.',
 'Nicht jedes Klischee stimmt.'
]},

lesen: [
 { id:'k12-l1', title:'Lesen 1: Drei Geschichten vom Ankommen', kind:'Online-Magazin · Neu in Deutschland', instr:'Lies die drei Texte. Was haben die Personen erlebt?',
   text:'Anil aus Nepal: In meiner Heimat lehnt man Essen zuerst höflich ab, und dann bietet es der Gastgeber noch einmal an. Bei meiner ersten Einladung in Ingolstadt hat Frau Berger gefragt: „Möchten Sie noch Kuchen?“ Ich habe „Nein, danke“ gesagt und gewartet. Sie hat den Kuchen in die Küche gebracht! Ich war noch hungrig, aber heute lache ich darüber. Jetzt sage ich sofort: „Ja, gern!“\n\nCamila aus Kolumbien: Eine Kollegin, die ich sehr mag, hat mich zum Essen eingeladen, „um sieben“. Um acht war ich da, denn bei uns kommt niemand pünktlich zu einem Fest. Alle saßen schon am Tisch, und die Suppe war kalt. Das war mir so peinlich! Ich habe mich entschuldigt und am nächsten Tag Blumen mitgebracht. Heute komme ich pünktlich. Nur meine kolumbianischen Freunde kommen immer noch eine Stunde später.\n\nDaniel aus den USA: Alle haben mir gesagt, dass die Deutschen kalt sind. Das stimmt nicht. Am Anfang sprechen sie vielleicht weniger mit Fremden. Aber als ich mit einem gebrochenen Bein zu Hause war, hat mein Nachbar jeden Tag für mich eingekauft, obwohl wir uns noch siezten. Danach hat er gesagt: „Ich bin übrigens der Karl.“ So bekommt man in Deutschland das Du!',
   gloss:[['darüber lachen','to laugh about it'],['bei uns','where I come from'],['saßen','were sitting (sitzen)'],['gebrochen','broken'],['übrigens','by the way']],
   items:[
    {t:'mc', q:'Warum hat Anil keinen Kuchen mehr bekommen?', o:['Er hat aus Höflichkeit „Nein, danke“ gesagt.','Der Kuchen war schon weg.','Er mag keinen Kuchen.'], a:0, e:'In his home country you first say no to be polite. So he said *Nein, danke* and waited for the second time.'},
    {t:'tf', q:'Frau Berger hat Anil noch einmal gefragt.', a:false, e:'She did not ask again: *Sie hat den Kuchen in die Küche gebracht!* (She took the cake to the kitchen!)'},
    {t:'mc', q:'Was war Camila peinlich?', o:['Sie hatte keine Blumen dabei.','Sie ist eine Stunde zu spät gekommen.','Sie hat die Suppe nicht gegessen.'], a:1, e:'She was invited for seven, but: *Um acht war ich da.* (I was there at eight.) *peinlich* means embarrassing.'},
    {t:'mc', q:'Wie sind Camilas kolumbianische Freunde heute?', o:['Sie kommen jetzt pünktlich.','Sie kommen nicht mehr.','Sie kommen immer noch später.'], a:2, e:'Camila says: *Nur meine kolumbianischen Freunde kommen immer noch eine Stunde später.* (… still come an hour later.)'},
    {t:'mc', q:'Warum hat Karl für Daniel eingekauft?', o:['Daniel hatte ein gebrochenes Bein.','Daniel hatte kein Geld.','Karl arbeitet im Supermarkt.'], a:0, e:'Daniel was at home *mit einem gebrochenen Bein* (with a broken leg), so his neighbour did the shopping.'},
    {t:'tf', q:'Seit dieser Zeit sagen Daniel und Karl du.', a:true, e:'Karl told him his first name. Daniel says: *So bekommt man in Deutschland das Du!*'}
   ]},
 { id:'k12-l2', title:'Lesen 2: Tipps für den ersten Tag', kind:'Broschüre · Willkommen in unserer Firma', instr:'Lies die Informationen für neue Mitarbeiterinnen und Mitarbeiter. Was ist richtig?',
   text:'Liebe neue Kolleginnen und Kollegen! Damit Sie sich bei uns schnell zu Hause fühlen, haben wir hier die wichtigsten Tipps gesammelt.\n\nBegrüßung: Am ersten Tag begrüßt Sie um 8.30 Uhr eine Person, die Sie schon aus dem Vorstellungsgespräch kennen. Danach machen Sie zusammen einen Rundgang durch das Haus.\n\nDu oder Sie: In den Büros duzen sich fast alle, auch die Chefs. In der Abteilung Verkauf sagen wir aber Sie, wenn Kunden dabei sind. Sie sind nicht sicher? Fragen Sie einfach! Niemand findet das komisch.\n\nPausen: Um Punkt 12 Uhr gehen viele zusammen in die Kantine. Kommen Sie mit, um die anderen besser kennenzulernen! Das Essen, das Sie dort bekommen, kostet nur vier Euro. Bezahlen kann man nur mit der Mitarbeiterkarte.\n\nGeburtstag: Bei uns bringt das Geburtstagskind den Kuchen mit, nicht die Kollegen. Einen Kuchen aus dem Supermarkt finden wir auch gut.\n\nFeierabend: Nach 18 Uhr und am Wochenende müssen Sie keine E-Mails beantworten. Bitte rufen Sie Kollegen in dieser Zeit nur an, wenn es wirklich wichtig ist.',
   gloss:[['der Rundgang','tour'],['die Abteilung','department'],['um Punkt 12','at 12 on the dot'],['die Mitarbeiterkarte','staff card'],['der Feierabend','end of the working day']],
   items:[
    {t:'mc', q:'Wer begrüßt die neue Person am ersten Tag?', o:['der Chef von der Firma','jemand aus dem Vorstellungsgespräch','alle aus der Kantine'], a:1, e:'The text says: *eine Person, die Sie schon aus dem Vorstellungsgespräch kennen* (a person you know from the job interview).'},
    {t:'mc', q:'Wann sagt man im Verkauf Sie?', o:['wenn Kunden da sind','immer','nur am ersten Tag'], a:0, e:'The text says: *Wir sagen aber Sie, wenn Kunden dabei sind.* (But we say *Sie* when customers are there.)'},
    {t:'mc', q:'Wozu soll man mit in die Kantine gehen?', o:['um Geld zu sparen','um mit dem Chef zu sprechen','um die Kollegen kennenzulernen'], a:2, e:'The text says: *Kommen Sie mit, um die anderen besser kennenzulernen!* (Come along to get to know the others better!)'},
    {t:'tf', q:'In der Kantine kann man mit Bargeld bezahlen.', a:false, e:'You need your staff card: *Bezahlen kann man nur mit der Mitarbeiterkarte.*'},
    {t:'mc', q:'Sie haben Geburtstag. Was ist in dieser Firma normal?', o:['Sie bekommen einen Kuchen.','Sie bringen einen Kuchen mit.','Sie haben frei.'], a:1, e:'The text says: *Bei uns bringt das Geburtstagskind den Kuchen mit.* (Here the birthday person brings the cake.)'},
    {t:'tf', q:'Am Samstag muss man auf E-Mails antworten.', a:false, e:'You don’t have to: *Nach 18 Uhr und am Wochenende müssen Sie keine E-Mails beantworten.*'}
   ]}
],

schreiben: [
 { id:'k12-w1', chk:[['\\bum\\b[^.!?]*\\bzu\\b|\\bum\\b[^.!?]*zu[a-z]+en\\b|\\bdamit\\b','gi',1,'A goal with um … zu or damit'],[', (der|die|das|den) [^.,!?]+','g',1,'A sentence with that or who (ein Fest, das …)'],['\\b(weil|denn|deshalb|obwohl|trotzdem|wenn|dass|damit|aber)\\b','gi',2,'Two linking words']], title:'Schreiben 1: Ein Fest aus meiner Heimat', min:50,
   task:'Schreib einen Text für die Kurszeitung: Stell ein Fest aus deinem Land vor (60 bis 80 Wörter).',
   points:['Wie heißt das Fest, und wann ist es?','Was macht man dort? Was isst man?','Warum ist das Fest wichtig?','Was gefällt dir am besten?'],
   phrases:['Ein Fest, das ich sehr mag, ist …','Wir feiern es im …','Alle kommen zusammen, um … zu …','Das Essen, das … kocht, …','Es ist wichtig, weil …','Am besten gefällt mir, dass …'],
   model:'Ein Fest, das ich sehr mag, ist Tihar. Wir feiern es in Nepal im Herbst, und es dauert fünf Tage. Wir schmücken die Häuser mit Blumen und Lichtern. An einem Tag geben wir sogar den Hunden Blumen, um ihnen zu danken! Viele Leute fahren nach Hause, damit die ganze Familie zusammen ist. Am besten gefällt mir der letzte Tag, weil ich ihn mit meiner Schwester feiere. Es gibt viele Süßigkeiten, die meine Mutter selbst macht.' },
 { id:'k12-w2', opt:true, chk:[['\\b(gedacht|stimmt|Klischee|typisch|überrascht)\\b','gi',2,'Words for stereotypes and surprise'],['\\b(als|genauso|ähnlich|Unterschied|mehr|weniger|anders)\\b','gi',2,'You compare the two countries'],['\\b(obwohl|trotzdem|aber|weil|dass|deshalb)\\b','gi',2,'Two linking words']], title:'Schreiben 2: Stimmt das Klischee?', min:50,
   task:'Schreib einen Beitrag im Forum: „Deutschland: Was hast du vorher gedacht, und wie ist es wirklich?“ (60 bis 80 Wörter).',
   points:['Welches Klischee hattest du im Kopf?','Stimmt es?','Was hat dich überrascht?','Was ist anders als in deiner Heimat, was ist ähnlich?'],
   phrases:['Früher habe ich gedacht, dass …','Das stimmt (nicht), denn …','Mich hat überrascht, dass …','In Deutschland ist … als in …','Genauso wichtig ist …','Ich habe mich daran gewöhnt, dass …'],
   model:'Früher habe ich gedacht, dass die Deutschen nie lachen. Das ist ein Klischee! Meine Kollegen sind sehr lustig, obwohl sie bei der Arbeit ernst sind. Mich hat überrascht, dass sonntags alle Geschäfte geschlossen sind. In Kathmandu ist es lauter als hier, und man trifft seine Freunde öfter ohne Termin. Die Familie ist aber in beiden Ländern genauso wichtig. Typisch deutsch bin ich jetzt auch: Ich komme immer fünf Minuten zu früh.' }
],

sprechen: [
 { id:'k12-s1', t:'shadow', title:'Nachsprechen: höflich und genau', lines:[
   'Wollen wir uns duzen?',
   'Vielen Dank für die Einladung!',
   'Soll ich die Schuhe ausziehen?',
   'Entschuldigung, das habe ich nicht gewusst.',
   'Ein Fest, das ich sehr mag, ist Tihar.',
   'Ich lerne Deutsch, um hier zu arbeiten.',
   'Das ist nur ein Klischee.',
   'Obwohl ich noch Fehler mache, spreche ich gern Deutsch.' ]},
 { id:'k12-s2', opt:true, t:'cards', title:'Partner-Spiel: Wozu braucht man das?', sit:'Zieh eine Karte und frag deinen Partner: Wozu braucht man das? Er oder sie antwortet mit „um … zu“. Dann tauscht ihr.', theme:'Thema: Wozu? um … zu',
   words:['der Wecker','die Kerze','das Wörterbuch','der Kalender','der Koffer','der Stadtplan','der Regenschirm','die Brille','das Feuerwerk','der Reiseführer','das Handy','die Laterne'],
   model:[['Wozu braucht man einen Wecker?','Um morgens pünktlich aufzustehen.'],['Wozu braucht man ein Wörterbuch?','Um neue Wörter zu verstehen.'],['Wozu braucht man eine Kerze?','Um am Abend Licht zu haben. Oder um Geburtstag zu feiern!'],['Wozu braucht man einen Koffer?','Um in den Urlaub zu fahren.']] },
 { id:'k12-s3', t:'role', title:'Rollenspiel: Zum ersten Mal zu Gast', sit:'Person A ist zum ersten Mal in Deutschland zum Essen eingeladen und fragt Person B nach den Regeln.',
   a:{ who:'Person A', tasks:['Erzähl, wer dich eingeladen hat und wann.','Frag, wann du kommen sollst und was du mitbringen kannst.','Frag, ob man die Schuhe auszieht und ob man du sagt.','Vergleiche mit deiner Heimat.'] },
   b:{ who:'Person B', tasks:['Du wohnst schon lange in Deutschland.','Gib Tipps zu Zeit, Geschenk und Begrüßung.','Erklär auch, warum man das so macht.','Frag, wie es im Land von A ist.'] },
   phrases:['Ich bin bei … eingeladen.','Was soll ich mitbringen?','An deiner Stelle würde ich …','Am besten kommst du …','Bei uns ist das anders:','Das macht man, um … zu …','Frag einfach, ob …','Und wie ist das bei euch?'],
   model:[{s:'A', t:'Meine Kollegin hat mich am Samstag um 19 Uhr zum Essen eingeladen. Das ist meine erste Einladung hier!'},{s:'B', t:'Wie schön! Am besten kommst du pünktlich, höchstens zehn Minuten später.'},{s:'A', t:'Wirklich? Bei uns kommt man eine Stunde später. Was soll ich mitbringen?'},{s:'B', t:'Eine Kleinigkeit reicht: Blumen oder Schokolade. Das macht man, um Danke zu sagen.'},{s:'A', t:'Gut. Und muss ich die Schuhe ausziehen?'},{s:'B', t:'In vielen Wohnungen ja. Frag einfach an der Tür. Und wie ist das bei euch?'},{s:'A', t:'In Nepal zieht man die Schuhe immer aus, das ist genauso. Ihr Mann kommt auch. Soll ich du oder Sie sagen?'},{s:'B', t:'An deiner Stelle würde ich mit Sie anfangen. Wahrscheinlich bietet er dir schnell das Du an.'}] },
 { id:'k12-s4', t:'talk', title:'Monolog: Zwei Länder, ein Leben', sit:'Wie Goethe A2, Sprechen Teil 2: Erzähl deinem Partner von deiner Heimat und von Deutschland (1 bis 2 Minuten).',
   points:['Woher kommst du, und seit wann bist du in Deutschland?','Was ist anders?','Was ist ähnlich?','Woran hast du dich schon gewöhnt?','Was vermisst du?'],
   model:'Ich komme aus Nepal und wohne seit einem Jahr in Deutschland. Vieles ist anders. In Nepal besucht man seine Freunde einfach, hier macht man einen Termin. Am Anfang war mir das fremd, aber jetzt finde ich es praktisch. Ähnlich ist, dass die Familie sehr wichtig ist und dass man gern zusammen isst. Ich habe mich an das Brot und an die ruhigen Sonntage gewöhnt. Aber ich vermisse die Berge, meine Eltern und das Essen, das meine Mutter kocht.' }
],

aussprache: { id:'k12-aus', title:'Aussagesätze als Fragen: Du kommst?',
  groups:[ {label:'↘ Aussage', words:['Du kommst mit.','Das ist typisch.','Wir duzen uns.','Er ist verheiratet.']},
           {label:'↗ Frage', words:['Du kommst mit?','Das ist typisch?','Wir duzen uns?','Er ist verheiratet?']} ],
  tongue:'Bierbrauer Bauer braut braunes Bier, braunes Bier braut Bierbrauer Bauer.',
  instr:'Geht die Stimme am Ende nach oben oder nach unten?',
  items:[
   {t:'mc', q:'Du hast morgen Geburtstag? (Das ist neu für mich!)', o:['nach oben','nach unten'], a:0, e:'You are surprised and want to be sure. Then your voice goes up.'},
   {t:'mc', q:'Ich komme aus Nepal.', o:['nach oben','nach unten'], a:1, e:'This is a normal sentence and no question. Then your voice goes down.'},
   {t:'mc', q:'Wo wohnst du?', o:['nach oben','nach unten'], a:1, e:'This is a normal question with *Wo*. Then your voice goes down.'},
   {t:'mc', q:'Trinkst du einen Tee?', o:['nach oben','nach unten'], a:0, e:'You can answer with yes or no. Then your voice goes up.'},
   {t:'mc', q:'Das kostet 80 Euro? Das ist aber teuer!', o:['nach oben','nach unten'], a:0, e:'You are surprised about the price. Then your voice goes up.'},
   {t:'mc', q:'Wir feiern im Garten.', o:['nach oben','nach unten'], a:1, e:'This is a normal sentence and no question. Then your voice goes down.'},
   {t:'mc', q:'Sie sind der neue Kollege? Herzlich willkommen!', o:['nach oben','nach unten'], a:0, e:'You want to be sure that it is him. Then your voice goes up.'},
   {t:'mc', q:'Was bedeutet das Wort?', o:['nach oben','nach unten'], a:1, e:'This is a normal question with *Was*. Then your voice goes down.'}
  ]},

test: { id:'k12-test', items:[
 {t:'mc', q:'Der 25. Dezember ist in Deutschland ein ___. Die Geschäfte sind geschlossen.', o:['Feiertag','Umzug','Gast'], a:0, e:'*der Feiertag* is a public holiday: nobody has to work, and the shops are closed.', ea:'In Germany 25 December is a public holiday. The shops are closed.'},
 {t:'gap', q:'Ich habe mich an das Wetter ___. (ge…)', a:['gewöhnt'], e:'*sich gewöhnen an* means to get used to something. The past form is *gewöhnt*.', ea:'I have got used to the weather.'},
 {t:'mc', q:'„Alle Deutschen trinken Bier.“ Das ist ein ___.', o:['Brauch','Klischee','Ziel'], a:1, e:'Not all Germans drink beer. Such an idea about a whole country is a *Klischee*. *Brauch* means custom.', ea:'“All Germans drink beer.” That is a stereotype.'},
 {t:'mc', q:'Darf ich Ihnen einen Kaffee ___?', o:['ablehnen','absagen','anbieten'], a:2, e:'*anbieten* means to offer. *ablehnen* means to say no to an offer.', ea:'May I offer you a coffee?'},
 {t:'mc', q:'Sie sind krank und können nicht zur Party kommen. Sie müssen ___.', o:['absagen','begrüßen','schmücken'], a:0, e:'You can’t go, so you tell them: *absagen* (to cancel). *begrüßen* means to welcome.', ea:'You are ill and can’t come to the party. You have to cancel.'},
 {t:'gap', q:'Er spart Geld, ___ ein Auto zu kaufen.', a:['um'], e:'It is the same person (*er*), and there is *zu* before the verb. So you say *um*.', why:{'damit':'*damit* never goes with *zu*. Here you see *zu kaufen*, so it is *um*.', 'für':'Before a verb with *zu* you say *um*: *um ein Auto zu kaufen*.'}, ea:'He is saving money to buy a car.'},
 {t:'gap', q:'Ich schreibe dir die Adresse auf, ___ du sie nicht vergisst.', a:['damit'], e:'There are two different people: *ich* and *du*. So you say *damit*.', why:{'um':'After *um* there is no *du*. Here you see *du*, so it is *damit*.', 'dass':'You say what it is for: so that. That is *damit*.'}, ea:'I will write down the address for you so that you don’t forget it.'},
 {t:'mc', q:'Sie nimmt ihr Handy, um ihre Mutter ___.', o:['zu anrufen','anzurufen','anrufen'], a:1, e:'*anrufen* has two parts. Then *zu* goes in the middle: *anzurufen*.', ea:'She takes her phone to call her mother.'},
 {t:'order', w:'Wir lernen zusammen, um die Prüfung zu bestehen', e:'*um* comes first. *zu* and the verb go to the end: *zu bestehen*.', ea:'We study together to pass the exam.'},
 {t:'gap', q:'Der Mann, ___ du begrüßt hast, ist mein Chef.', a:['den'], e:'Another person (*du*) does something: you greeted him. Then *der* becomes *den*.', why:{'der':'*der* is right when the man does something himself. Here *du* greeted him, so it is *den*.', 'dem':'*dem* comes after words like *mit*. You greeted the man, so it is *den*.'}, ea:'The man you greeted is my boss.'},
 {t:'gap', q:'Das Geschenk, ___ ich bekommen habe, ist toll.', a:['das'], e:'*Geschenk* is a das-word, and *das* never changes here. You write it with one s.', why:{'dass':'*dass* with ss is another word: *Ich weiß, dass …* After *das Geschenk* you write *das*.'}, ea:'The present I got is great.'},
 {t:'mc', q:'Der Mann, ___ neben mir wohnt, kommt aus Wien.', o:['den','der','dem'], a:1, e:'The man does it himself: he lives next to me. So you say *der*.', ea:'The man who lives next to me is from Vienna.'},
 {t:'mc', q:'Die Leute, ___ wir getroffen haben, waren sehr nett.', o:['den','das','die'], a:2, e:'*Leute* is plural, and *die* never changes here.', ea:'The people we met were very nice.'},
 {t:'order', w:'Das ist der Film, den ich sehen möchte', e:'Another person (*ich*) does something, so it is *den*. *möchte* changes with the person, so it is the very last word.', ea:'That is the film I want to see.'},
 {t:'gap', q:'Wir gehen schwimmen, ___ das Wasser kalt ist. (ob…)', a:['obwohl'], e:'The water is cold, but we go swimming. That is a surprise, and the verb is at the end: *obwohl*.', why:{'trotzdem':'After *trotzdem* the verb comes right away. Here *ist* is at the end, so it is *obwohl*.', 'weil':'*weil* means because. Nobody swims because the water is cold, so it is *obwohl*.'}, ea:'We are going swimming although the water is cold.'},
 {t:'mc', q:'Es regnet. ___ machen wir ein Picknick.', o:['Obwohl','Trotzdem','Weil'], a:1, e:'It is raining, but we have a picnic. That is a surprise, and the verb comes right after: *Trotzdem*.', ea:'It is raining. We are having a picnic anyway.'},
 {t:'order', w:'Obwohl ich müde bin, lerne ich noch', alt:['Obwohl ich noch müde bin, lerne ich'], e:'The two verbs stand side by side, with a comma between them: *bin, lerne*.', ea:'Although I am tired, I am still studying.'},
 {t:'mc', q:'Wer fragt zuerst: „Wollen wir du sagen?“', o:['die jüngere Person','die ältere Person oder die Chefin','immer der Gast'], a:1, e:'The older person or the boss asks first. If you are not sure, say *Sie*.', ea:'Who asks first: “Shall we say du?” The older person or the boss.'},
 {t:'mc', q:'Was macht man, wenn man „Prost“ sagt?', o:['Man sieht die anderen an.','Man sagt „Guten Appetit“.','Man steht immer auf.'], a:0, e:'You look at the others and say *Prost!* or *Zum Wohl!*', ea:'What do you do when you say “Prost”? You look at the others.'},
 {t:'mc', q:'„Du ziehst nach Berlin?“ Wie ist die Melodie am Ende?', o:['nach unten','nach oben'], a:1, e:'The sentence is really a question. Then your voice goes up at the end: *nach oben*.', ea:'“Du ziehst nach Berlin?” What does the voice do at the end? It goes up.'}
]}
};

window.KAP[12].core = ['k12-001','k12-002','k12-003','k12-004','k12-006','k12-007','k12-009','k12-012','k12-013','k12-014','k12-015','k12-016','k12-018','k12-019','k12-020','k12-021',
  'k12-022','k12-023','k12-024','k12-025','k12-026','k12-028','k12-029','k12-030','k12-031','k12-032','k12-033','k12-035','k12-036','k12-037','k12-039','k12-040','k12-041',
  'k12-044','k12-045','k12-046','k12-047','k12-048'];
