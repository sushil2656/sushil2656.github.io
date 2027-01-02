/* Kapitel 6: Ganz schön mobil. Original material written for this site. */
(window.KAP = window.KAP || {})[6] = {
n: 6, title: 'Ganz schön mobil', en: 'Always on the move', hours: 10,
intro: "Mit dem Bus, mit dem Rad oder zu Fuß? In diesem Kapitel fragst du höflich nach dem Weg und erklärst ihn auch selbst. Du verstehst Durchsagen am Bahnhof und sprichst über deinen Weg zur Arbeit oder zur Uni.",
goals: [
 ['höflich nach Informationen fragen: Wissen Sie, ob …?', 'ask politely for information: Do you know if …?'],
 ['sagen, dass ich etwas nicht sicher weiß', 'say that I am not sure about something'],
 ['einen Weg beschreiben und Wegbeschreibungen verstehen', 'describe a route and understand directions'],
 ['Durchsagen in Bus und Bahn und Verkehrsmeldungen verstehen', 'understand announcements on buses and trains and traffic reports'],
 ['über meinen Weg zur Arbeit oder zur Uni sprechen', 'talk about my way to work or university'],
 ['Verkehrsmittel vergleichen und meine Meinung sagen', 'compare means of transport and give my opinion'],
 ['eine kleine Statistik beschreiben', 'describe a small statistic'],
 ['einen Zeitungsartikel verstehen', 'understand a newspaper article'],
 ['lange Wörter richtig aussprechen', 'pronounce long words correctly']
],
culture: { t: "Unterwegs mit Rad und Bahn", e: "On the move by bike and train", p: [
 [
  ["Viele Leute wohnen in einer Stadt und arbeiten in einer anderen.","Many people live in one town and work in another."],
  ["Sie pendeln jeden Tag.","They commute every day."],
  ["Die meisten nehmen das Auto.","Most of them take the car."],
  ["In der Stadt fahren aber viele mit dem Fahrrad.","But in the city many go by bike."],
  ["In manchen Firmen bekommt man ein Dienstrad.","At some companies you get a Dienstrad (a bike through your company)."],
  ["Mit diesem Fahrrad darf man auch in der Freizeit fahren.","You can ride this bike in your free time too."]
 ],
 [
  ["In der Schweiz sind die Züge sehr pünktlich.","In Switzerland the trains are very punctual."],
  ["In Österreich gibt es ein Ticket für fast alle Busse und Bahnen im Land: das KlimaTicket.","In Austria there is one ticket for almost all the buses and trains in the country: the KlimaTicket."]
 ],
 [
  ["Du fährst gern Rad?","You like cycling?"],
  ["Dann probier den Donauradweg.","Then try the Donauradweg (the cycle path along the Danube)."],
  ["Er geht auch durch Ingolstadt.","It goes through Ingolstadt too."],
  ["Von dort kann man immer an der Donau entlang bis nach Wien fahren.","From there you can cycle along the Danube all the way to Vienna."]
 ]
] },

vocab: [
 // Bus und Bahn
 {id:'k6-001', de:'das Verkehrsmittel', pl:'die Verkehrsmittel', en:'means of transport', ex:'Welches Verkehrsmittel benutzt du am meisten?', g:'Bus und Bahn'},
 {id:'k6-002', de:'öffentlich', en:'public', ex:'Ich fahre nur mit öffentlichen Verkehrsmitteln.', g:'Bus und Bahn'},
 {id:'k6-003', de:'die U-Bahn', pl:'die U-Bahnen', en:'underground, subway', ex:'Die U-Bahn kommt alle fünf Minuten.', g:'Bus und Bahn'},
 {id:'k6-004', de:'die S-Bahn', pl:'die S-Bahnen', en:'suburban train', ex:'Mit der S-Bahn bin ich in 20 Minuten am Flughafen.', g:'Bus und Bahn'},
 {id:'k6-005', de:'die Straßenbahn', pl:'die Straßenbahnen', en:'tram', ex:'Die Straßenbahn hält direkt vor meinem Haus.', g:'Bus und Bahn'},
 {id:'k6-006', de:'die Haltestelle', pl:'die Haltestellen', en:'stop (bus or tram stop)', ex:'Wo ist die nächste Haltestelle?', g:'Bus und Bahn'},
 {id:'k6-007', de:'der Halt', pl:'die Halte', en:'stop (on a route: nächster Halt)', ex:'Nächster Halt: Hauptbahnhof.', g:'Bus und Bahn'},
 {id:'k6-008', de:'die Linie', pl:'die Linien', en:'line, route', ex:'Nehmen Sie die Linie 16.', g:'Bus und Bahn'},
 {id:'k6-009', de:'einsteigen', f:'ist eingestiegen', en:'to get on', ex:'Bitte schnell einsteigen!', g:'Bus und Bahn'},
 {id:'k6-010', de:'aussteigen', f:'ist ausgestiegen', en:'to get off', ex:'An der nächsten Haltestelle müssen wir aussteigen.', g:'Bus und Bahn'},
 {id:'k6-011', de:'der Fahrplan', pl:'die Fahrpläne', en:'timetable (bus, train)', ex:'Auf dem Fahrplan steht: Der Bus kommt um 8.10 Uhr.', g:'Bus und Bahn'},
 {id:'k6-012', de:'der Automat', pl:'die Automaten', en:'(ticket) machine', ex:'Die Fahrkarte kaufst du am Automaten.', g:'Bus und Bahn'},
 {id:'k6-013', de:'pünktlich', en:'on time, punctual', ex:'Der Zug ist heute pünktlich.', g:'Bus und Bahn'},
 {id:'k6-014', de:'die Durchsage', pl:'die Durchsagen', en:'announcement', ex:'Hast du die Durchsage verstanden?', g:'Bus und Bahn'},
 {id:'k6-015', de:'der Flughafen', pl:'die Flughäfen', en:'airport', ex:'Wie komme ich zum Flughafen?', g:'Bus und Bahn'},
 {id:'k6-016', de:'pendeln', f:'ist gependelt', en:'to commute', ex:'Ravi pendelt jeden Tag von München nach Ingolstadt.', g:'Bus und Bahn'},
 {id:'k6-017', de:'unterwegs', en:'on the way, out and about', ex:'Ich bin den ganzen Tag unterwegs.', g:'Bus und Bahn'},
 // Mit dem Auto
 {id:'k6-018', de:'der Führerschein', pl:'die Führerscheine', en:'driving licence', ex:'Ich habe noch keinen Führerschein.', g:'Mit dem Auto'},
 {id:'k6-019', de:'der Verkehr', en:'traffic', ex:'Am Morgen ist sehr viel Verkehr.', g:'Mit dem Auto'},
 {id:'k6-020', de:'der Stau', pl:'die Staus', en:'traffic jam', ex:'Ich stehe schon eine halbe Stunde im Stau.', g:'Mit dem Auto'},
 {id:'k6-021', de:'der Unfall', pl:'die Unfälle', en:'accident', ex:'Auf der Autobahn war ein Unfall.', g:'Mit dem Auto'},
 {id:'k6-022', de:'die Ampel', pl:'die Ampeln', en:'traffic light', ex:'Die Ampel ist rot.', g:'Mit dem Auto'},
 {id:'k6-023', de:'die Kreuzung', pl:'die Kreuzungen', en:'crossroads, junction', ex:'An der Kreuzung fahren Sie links.', g:'Mit dem Auto'},
 {id:'k6-024', de:'abbiegen', f:'ist abgebogen', en:'to turn (off)', ex:'In 200 Metern rechts abbiegen.', g:'Mit dem Auto'},
 {id:'k6-025', de:'parken', f:'hat geparkt', en:'to park', ex:'Hier darf man nicht parken.', g:'Mit dem Auto'},
 {id:'k6-026', de:'der Parkplatz', pl:'die Parkplätze', en:'parking space; car park', ex:'In der Stadt findet man oft keinen Parkplatz.', g:'Mit dem Auto'},
 {id:'k6-027', de:'das Parkhaus', pl:'die Parkhäuser', en:'multi-storey car park', ex:'Ich stehe im Parkhaus am Bahnhof.', g:'Mit dem Auto'},
 {id:'k6-028', de:'tanken', f:'hat getankt', en:'to fill up (with fuel)', ex:'Ich muss noch tanken.', g:'Mit dem Auto'},
 {id:'k6-029', de:'das Navi', pl:'die Navis', en:'satnav', ex:'Das Navi zeigt einen anderen Weg.', g:'Mit dem Auto'},
 {id:'k6-030', de:'die Autobahn', pl:'die Autobahnen', en:'motorway', ex:'Auf der Autobahn ist Stau.', g:'Mit dem Auto'},
 {id:'k6-031', de:'die Baustelle', pl:'die Baustellen', en:'roadworks, construction site', ex:'Hier ist eine Baustelle. Die Autos fahren langsam.', g:'Mit dem Auto'},
 {id:'k6-032', de:'gefährlich', en:'dangerous', ex:'Bei Schnee ist Radfahren gefährlich.', g:'Mit dem Auto'},
 {id:'k6-033', de:'der Fahrer / die Fahrerin', pl:'die Fahrer', en:'driver', ex:'Der Fahrer hat zu spät gebremst.', g:'Mit dem Auto'},
 // Der Weg
 {id:'k6-034', de:'der Weg', pl:'die Wege', en:'way, path', ex:'Können Sie mir den Weg zum Bahnhof erklären?', g:'Der Weg'},
 {id:'k6-035', de:'die Wegbeschreibung', pl:'die Wegbeschreibungen', en:'directions', ex:'Danke für die gute Wegbeschreibung!', g:'Der Weg'},
 {id:'k6-036', de:'geradeaus', en:'straight on', ex:'Gehen Sie immer geradeaus.', g:'Der Weg'},
 {id:'k6-037', de:'links / rechts', en:'left / right', ex:'Dann gehen Sie links.', g:'Der Weg'},
 {id:'k6-038', de:'durch (+ Akk.)', en:'through', ex:'Geh durch den Park.', g:'Der Weg'},
 {id:'k6-039', de:'über (+ Akk.)', en:'over, across', ex:'Gehen Sie über die Brücke.', g:'Der Weg'},
 {id:'k6-040', de:'an … vorbei (+ Dat.)', en:'past', ex:'Gehen Sie am Rathaus vorbei.', g:'Der Weg'},
 {id:'k6-041', de:'entlang (+ Akk.)', en:'along', ex:'Fahren Sie die Donau entlang.', g:'Der Weg'},
 {id:'k6-042', de:'gegenüber (von + Dat.)', en:'opposite', ex:'Die Apotheke ist gegenüber vom Bahnhof.', g:'Der Weg'},
 {id:'k6-043', de:'bis zu (+ Dat.)', en:'as far as, up to', ex:'Gehen Sie bis zur Ampel.', g:'Der Weg'},
 {id:'k6-044', de:'um … herum (+ Akk.)', en:'around', ex:'Wir sind um den See herumgefahren.', g:'Der Weg'},
 {id:'k6-045', de:'die Brücke', pl:'die Brücken', en:'bridge', ex:'Die Brücke geht über die Donau.', g:'Der Weg'},
 {id:'k6-046', de:'die Ecke', pl:'die Ecken', en:'corner', ex:'Das Café ist gleich um die Ecke.', g:'Der Weg'},
 {id:'k6-047', de:'das Rathaus', pl:'die Rathäuser', en:'town hall', ex:'Das Rathaus steht am Marktplatz.', g:'Der Weg'},
 {id:'k6-048', de:'die Sehenswürdigkeit', pl:'die Sehenswürdigkeiten', en:'sight, place of interest', ex:'Welche Sehenswürdigkeiten gibt es hier?', g:'Der Weg'},
 {id:'k6-049', de:'die Stadtbesichtigung', pl:'die Stadtbesichtigungen', en:'sightseeing tour', ex:'Am Samstag machen wir eine Stadtbesichtigung.', g:'Der Weg'},
 {id:'k6-050', de:'zu Fuß', en:'on foot', ex:'Zur Uni gehe ich zu Fuß.', g:'Der Weg'},
 {id:'k6-051', de:'die Entfernung', pl:'die Entfernungen', en:'distance', ex:'Die Entfernung ist nicht groß, nur zwei Kilometer.', g:'Der Weg'},
 {id:'k6-052', de:'weit', en:'far', ex:'Ist es weit bis zum Bahnhof?', g:'Der Weg'},
 {id:'k6-053', de:'in der Nähe', en:'nearby', ex:'Gibt es hier in der Nähe eine Bank?', g:'Der Weg'},
 // Mit dem Rad und auf Reisen
 {id:'k6-054', de:'das Fahrrad', pl:'die Fahrräder', en:'bicycle', ex:'Mit dem Fahrrad bin ich in zehn Minuten im Büro.', g:'Rad und Reise'},
 {id:'k6-055', de:'der Radweg', pl:'die Radwege', en:'cycle path', ex:'Der Radweg geht an der Donau entlang.', g:'Rad und Reise'},
 {id:'k6-056', de:'der Helm', pl:'die Helme', en:'helmet', ex:'Ohne Helm fahre ich nicht.', g:'Rad und Reise'},
 {id:'k6-057', de:'das Zelt', pl:'die Zelte', en:'tent', ex:'Auf der Radtour schlafen wir im Zelt.', g:'Rad und Reise'},
 {id:'k6-058', de:'übernachten', f:'hat übernachtet', en:'to stay overnight', ex:'Wir übernachten in einer kleinen Pension.', g:'Rad und Reise'},
 {id:'k6-059', de:'die Reise', pl:'die Reisen', en:'journey, trip', ex:'Gute Reise!', g:'Rad und Reise'},
 {id:'k6-060', de:'das Gepäck', en:'luggage', ex:'Ich nehme nur wenig Gepäck mit.', g:'Rad und Reise'},
 {id:'k6-061', de:'sich verfahren', f:'er verfährt sich, hat sich verfahren', en:'to get lost (driving / cycling)', ex:'Ohne Navi verfahre ich mich immer.', g:'Rad und Reise'},
 {id:'k6-062', de:'sicher', en:'sure; safe', ex:'Ich bin nicht sicher, ob der Bus heute fährt.', g:'Rad und Reise'},
 {id:'k6-063', de:'die Verbindung', pl:'die Verbindungen', en:'connection', ex:'Es gibt eine gute Verbindung nach München.', g:'Rad und Reise'},
 {id:'k6-064', de:'die Umfrage', pl:'die Umfragen', en:'survey', ex:'Wir haben eine Umfrage gemacht: Viele fahren mit dem Rad.', g:'Rad und Reise'},
 {id:'k6-065', de:'das Prozent', pl:'die Prozente', en:'percent', ex:'30 Prozent kommen mit dem Bus.', g:'Rad und Reise'}
],

grammar: [
 { id:'k6-g1', title:'Wissen Sie, wo …? Wissen Sie, ob …?', instr:'Frag höflich. Das Verb steht am Ende.',
   
  items:[
    {t:'gap', q:'Wo ist die Haltestelle? Können Sie mir sagen, wo die Haltestelle ___?', a:['ist'], e:'In a polite question the verb goes to the end: *wo die Haltestelle ist*.', why:{'sind':'*sind* is for more than one. *die Haltestelle* is one stop, so it is *ist*.'}},
    {t:'gap', q:'Wann kommt der Zug? Wissen Sie, wann der Zug ___?', a:['kommt'], e:'In a polite question the verb goes to the end: *wann der Zug kommt*.', why:{'kommen':'*kommen* is the basic form. *der Zug* is one thing, so it is *kommt*.'}},
    {t:'mc', q:'Fährt der Bus zum Flughafen? Wissen Sie, ___ der Bus zum Flughafen fährt?', o:['dass','ob','wenn'], a:1, e:'There is no question word (*wo*, *wann*, *wie*) in this question. Then you use *ob* (if).'},
    {t:'mc', q:'Welcher Satz ist richtig?', o:['Weißt du, wo ist mein Schlüssel?','Weißt du, wo mein Schlüssel ist?','Weißt du, ob wo mein Schlüssel ist?'], a:1, e:'After *weißt du, wo* the verb goes to the end: *wo mein Schlüssel ist*.'},
    {t:'gap', q:'Muss ich umsteigen? Ich weiß nicht, ob ich umsteigen ___.', a:['muss'], e:'After *ob* the verb goes to the end. For *ich* it is *muss*.', why:{'müssen':'*müssen* is the basic form. For *ich* it is *muss*.', 'musst':'*musst* goes with *du*. For *ich* it is *muss*.'}},
    {t:'mc', q:'Wie lange dauert die Fahrt? Können Sie mir sagen, ___', o:['wie lange die Fahrt dauert?','wie lange dauert die Fahrt?','ob die Fahrt dauert?'], a:0, e:'Keep the question word (*wie lange*) and put the verb at the end: *wie lange die Fahrt dauert*.'},
    {t:'gap', q:'Kommt Leon heute? Ich bin nicht sicher, ___ Leon heute kommt.', a:['ob'], e:'There is no question word (*wo*, *wann*, *wie*) in this question. Then you use *ob* (if).', why:{'dass':'*dass* means that you know it. But you are not sure, so it is *ob*.', 'wenn':'*wenn* means if something happens. Here the question is yes or no, so it is *ob*.', 'wann':'*wann* asks for the time. Here the question is yes or no, so it is *ob*.'}},
    {t:'order', w:'Können Sie mir sagen, wann die nächste S-Bahn fährt?', e:'After *wann* the verb goes to the end. The verb here is *fährt*.'}
  ], more:[
    {t:'gap', q:'Wie viel kostet das Ticket? Weißt du, wie viel das Ticket ___?', a:['kostet'], e:'In a polite question the verb goes to the end: *wie viel das Ticket kostet*.', why:{'kosten':'*kosten* is the basic form. *das Ticket* is one thing, so it is *kostet*.'}},
    {t:'mc', q:'Ist hier ein Parkplatz frei? Ich frage mich, ___ hier ein Parkplatz frei ist.', o:['ob','wenn','dass'], a:0, e:'There is no question word (*wo*, *wann*, *wie*) in this question. Then you use *ob* (if).'},
    {t:'gap', q:'Wo steigen wir aus? Weißt du, wo wir ___? (aussteigen)', a:['aussteigen'], e:'*aussteigen* has two parts: *wir steigen aus*. At the end they become one word: *aussteigen*.', why:{'steigen aus':'That is right in a normal sentence. In a polite question it is one word at the end: *aussteigen*.'}},
    {t:'order', w:'Ich weiß nicht, ob der Zug pünktlich ist', e:'After *ob* the verb goes to the end. The verb here is *ist*.'},
    {t:'gap', q:'Gestern ___ ich mit dem Fahrrad zur Arbeit gefahren. (haben oder sein?)', a:['bin'], e:'*fahren* uses *sein* in the past, because you go from one place to another: *ich bin gefahren*.', why:{'habe':'You go from one place to another. Then you use *sein*: *ich bin gefahren*.'}},
    {t:'gap', q:'Wir ___ eine Stunde im Stau gestanden. (haben oder sein?)', a:['haben|sind'], e:'*stehen* uses *haben* in the past: *wir haben gestanden*. In Bavaria people also say *wir sind gestanden*.'},
    {t:'gap', q:'Der Zug ___ heute zwanzig Minuten Verspätung. (haben: past)', a:['hatte'], e:'*Verspätung haben* means to be late. This was in the past, so *hat* becomes *hatte*.', why:{'hat':'*hat* is now. The sentence is about the past, so it is *hatte*.', 'war':'*Verspätung* always goes with *haben*: *der Zug hatte Verspätung*.'}},
    {t:'order', pre:'Ich bin zu spät gekommen,', w:'weil der Bus nicht pünktlich war', e:'After *weil* the verb goes to the end. The verb here is *war*.'}
  ]},
 { id:'k6-g2', title:'Den Weg beschreiben: durch, über, an … vorbei', instr:'Ergänze das kleine Wort.',
   
  items:[
    {t:'gap', q:'Gehen Sie ___ den Park. (through)', a:['durch'], e:'You go into the park on one side and out on the other: through is *durch*.', why:{'über':'*über* means across: *über die Brücke*. Through a park is *durch den Park*.', 'um':'*um … herum* means around it. Through a park is *durch den Park*.'}},
    {t:'gap', q:'Fahren Sie ___ die Brücke. (across)', a:['über'], e:'A bridge takes you to the other side: across is *über*.', why:{'durch':'*durch* means through: *durch den Park*. Across a bridge is *über die Brücke*.'}},
    {t:'mc', q:'Gehen Sie ___ Rathaus vorbei.', o:['am','an das','um das'], a:0, e:'*an … vorbei* means past. It needs the Dativ, and *an dem* gets short: *am Rathaus vorbei*.'},
    {t:'mc', q:'Gehen Sie immer geradeaus bis ___ Ampel.', o:['zum','zur','zu die'], a:1, e:'*bis zu* means as far as. *Ampel* is a die-word, and *zu der* gets short: *zur Ampel*.'},
    {t:'mc', q:'Fahren Sie die Donau ___.', o:['entlang','vorbei','durch'], a:0, e:'*entlang* means along. It comes after the noun: *die Donau entlang*.'},
    {t:'gap', q:'Die Apotheke ist gegenüber ___ Bahnhof. (von + dem)', a:['vom|von dem|dem'], e:'*gegenüber von* means opposite. *von dem* gets short: *vom Bahnhof*. You can also say *gegenüber dem Bahnhof*.', why:{'von':'*Bahnhof* is a der-word. *von dem* gets short: *vom Bahnhof*.', 'von der':'*Bahnhof* is a der-word, so it is *von dem*. That gets short: *vom*.'}},
    {t:'mc', q:'Wir sind ___ den See herumgefahren.', o:['um','durch','an'], a:0, e:'*um … herum* means around. Look for *herum* in the sentence.'},
    {t:'order', w:'Gehen Sie durch den Park und dann über die Brücke', alt:['Gehen Sie über die Brücke und dann durch den Park'], e:'First you go through the park (*durch den Park*), then across the bridge (*über die Brücke*).'}
  ], more:[
    {t:'gap', q:'Geh an ___ Kirche vorbei. (die)', a:['der'], e:'*an … vorbei* (past) needs the Dativ. *die Kirche* becomes *der Kirche*.', why:{'die':'*die* is the normal form. With *an … vorbei* it becomes *der*.', 'dem':'*dem* goes with der-words and das-words. *Kirche* is a die-word, so it is *der*.'}},
    {t:'gap', q:'Wir fahren durch ___ Stadt. (die)', a:['die'], e:'*durch* (through) needs the Akkusativ. *die Stadt* stays *die Stadt*.', why:{'der':'You say *in der Stadt*, but *durch die Stadt*.'}},
    {t:'mc', q:'Das Café ist ___ der Post.', o:['gegenüber','entlang','durch'], a:0, e:'The café is on the other side of the street: *gegenüber* means opposite.'},
    {t:'gap', q:'Fahr bis ___ Kreisverkehr und dann rechts. (zu + dem)', a:['zum|zu dem'], e:'*Kreisverkehr* (roundabout) is a der-word. *zu dem* gets short: *zum*.', why:{'zur':'*zur* goes with die-words. *Kreisverkehr* is a der-word, so it is *zum*.', 'zu':'*zu* and *dem* become one short word: *zum*.'}}
  ]}
],

hoeren: [
 { id:'k6-hb1', buch:{b:'KB', t:'1.56 bis 1.62', note:'Kapitel 6, Aufgabe 1c (6 Geräusche und Durchsagen) und Aufgabe 2'}, title:'Hören 1: Unterwegs in München', sit:'Zuerst hörst du sechs kurze Situationen: Durchsagen, Verkehrsfunk, ein Navi, ein Telefon. Dann kommt Leon endlich an.',
   items:[
    {t:'mc', q:'Situation 1: Was hört man?', o:['eine Durchsage in Bus oder Bahn','eine Nachricht am Telefon','den Wetterbericht'], a:0},
    {t:'tf', q:'Situation 2: Nach einem Unfall gibt es am Isartor Stau.', a:true},
    {t:'mc', q:'Situation 3: Am Max-Weber-Platz kann man umsteigen in …', o:['die Trambahn','den Bus','die S-Bahn'], a:0},
    {t:'tf', q:'Situation 4: Man kann Leon am Handy erreichen.', a:false, e:'You can’t reach him: *Die Nummer ist im Moment nicht erreichbar.* (The number is not available right now.)'},
    {t:'mc', q:'Situation 5: Was sagt das Navi?', o:['In 200 Metern rechts abbiegen.','Links abbiegen.','Immer geradeaus.'], a:0},
    {t:'mc', q:'Aufgabe 2: Warum kommt Leon zu spät?', o:['Es war viel Verkehr, und am Isartor war Stau.','Er hat verschlafen.','Die U-Bahn hatte Verspätung.'], a:0},
    {t:'mc', q:'Wo hat Leon sein Auto geparkt?', o:['im Parkhaus','auf der Straße','vor dem Kino'], a:0},
    {t:'tf', q:'Die Person, die auf Leon wartet, hatte mit der U-Bahn auch Verspätung.', a:false, e:'The underground was on time, and the tram came right away.'}
   ]},
 { id:'k6-hb2', buch:{b:'KB', t:'1.65', note:'Kapitel 6, Aufgabe 13d und e (Radio-Interview)'}, title:'Hören 2: Mit dem Fahrrad an die Wolga', sit:'Ein Radio-Interview mit dem Schriftsteller Christoph Brumme. Er fährt mit dem Fahrrad sehr weite Strecken.',
   items:[
    {t:'mc', q:'Wohin fährt Christoph Brumme mit dem Fahrrad?', o:['von Berlin nach Saratov an der Wolga','von Berlin nach Moskau','von Berlin ans Nordkap'], a:0},
    {t:'mc', q:'Wie oft hat er die Tour schon gemacht?', o:['zweimal','fünfmal','zehnmal'], a:1},
    {t:'tf', q:'Zuerst wollte er zu Fuß gehen.', a:true},
    {t:'mc', q:'Warum nimmt er ein E-Book mit?', o:['Es ist nicht so schwer wie Bücher.','Es ist billiger.','Er liest nur E-Books.'], a:0},
    {t:'mc', q:'Wie viele Kilometer fährt er ungefähr pro Tag?', o:['40','140','340'], a:1},
    {t:'mc', q:'Wo schläft er normalerweise?', o:['im Hotel','im Zelt im Wald','bei Freunden'], a:1},
    {t:'mc', q:'Was findet er auf der Tour am schönsten?', o:['den Kontakt mit den Menschen','das schnelle Fahren','die großen Städte'], a:0}
   ]},
 { id:'k6-hb3', opt:true, buch:{b:'AB', t:'1.45 bis 1.49', note:'Übung 2 (2 Telefonate) und Übung 3 (3 Personen)'}, title:'Hören 3: Zu spät! Und wie kommst du zur Arbeit?', sit:'Zwei Leute kommen zu spät und rufen an. Dann sagen drei Personen, wie sie zur Arbeit fahren.',
   items:[
    {t:'mc', q:'Telefonat 1: Warum ist Maria zu spät?', o:['Der Bus ist zu spät gekommen.','Sie stand im Stau.','Sie hat den Zug verpasst.'], a:0},
    {t:'tf', q:'Telefonat 1: Die andere Person soll schon die Kinokarten kaufen.', a:true},
    {t:'mc', q:'Telefonat 2: Warum ist Tom so spät?', o:['Er ist durch die Stadt gefahren, und überall war Stau.','Sein Auto war kaputt.','Er hat die Haltestelle nicht gefunden.'], a:0},
    {t:'mc', q:'Person 1 fährt mit der S-Bahn. Was ist der Nachteil?', o:['Die Fahrkarten sind teuer, und morgens muss sie oft stehen.','Sie steht oft im Stau.','Es ist gefährlich.'], a:0},
    {t:'tf', q:'Person 2: Bei Regen und Schnee ist Radfahren ein bisschen gefährlich.', a:true},
    {t:'mc', q:'Person 3 fährt mit dem Auto. Was ist stressig?', o:['der Stau und die vielen roten Ampeln','das Warten an der Haltestelle','die Musik im Radio'], a:0}
   ]},
 { id:'k6-hb4', opt:true, buch:{b:'AB', t:'1.56 bis 1.61', note:'Plattform 2, Hören, Aufgabe 3 (Beispiel + 5 Radioansagen)'}, title:'Prüfung üben: Radioansagen', sit:'Wie im Goethe-Zertifikat A2, Hören: Du hörst kurze Ansagen im Radio. Wähle die richtige Antwort.',
   items:[
    {t:'mc', q:'Ansage 1: Wo gibt es nach einem Unfall Stau?', o:['auf der A9 bei Dessau','auf der A7 bei Füssen','auf der A2'], a:0},
    {t:'mc', q:'Ansage 2: Wie wird das Wetter morgen Vormittag?', o:['sonnig','regnerisch','neblig'], a:0},
    {t:'mc', q:'Ansage 3: Wo soll man auf der Messe parken?', o:['am Eingang Ost','am Eingang West','am Eingang Nord'], a:2},
    {t:'mc', q:'Ansage 4: Was kann man im Gewinnspiel gewinnen?', o:['einen Reiseführer','eine CD','eine Reise'], a:0},
    {t:'mc', q:'Ansage 5: Wann stellt das Radio neue Kinofilme vor?', o:['um 16.30 Uhr','um 16.45 Uhr','um 17.05 Uhr'], a:1}
   ]}
],
diktat: { id:'k6-dik', s:[
 'Können Sie mir sagen, wo die Haltestelle ist?',
 'Ich weiß nicht, ob der Bus heute fährt.',
 'Gehen Sie durch den Park und über die Brücke.',
 'Am Rathaus gehen Sie links.',
 'Wegen eines Unfalls gibt es einen langen Stau.',
 'Ich fahre jeden Tag mit dem Fahrrad zur Uni.'
]},

lesen: [
 { id:'k6-l1', title:'Lesen 1: Wie kommen Sie zur Arbeit?', kind:'Zeitungsartikel · Ingolstädter Wochenblatt', instr:'Lies den Artikel. Richtig oder falsch? Oder wähle die richtige Antwort.',
   text:'Wie kommen die Mitarbeiter einer großen Firma in Ingolstadt jeden Morgen zur Arbeit? Das wollte unsere Zeitung wissen. Bei einer Umfrage unter 400 Mitarbeiterinnen und Mitarbeitern kam heraus: 45 Prozent fahren mit dem Auto, 30 Prozent mit dem Fahrrad, 20 Prozent mit Bus und Bahn und nur 5 Prozent gehen zu Fuß. Wir haben drei von ihnen gefragt.\n\nFrau Berger (58) arbeitet in der Personalabteilung und wohnt 25 Kilometer von der Firma entfernt. „Mit dem Bus brauche ich über eine Stunde, weil ich zweimal umsteigen muss. Mit dem Auto sind es 30 Minuten, wenn kein Stau ist. Aber ich überlege, ob ich mir ein E-Bike kaufe. Die Firma bezahlt einen Teil.“\n\nRavi (24) pendelt jeden Tag von München. „Ich fahre mit dem Regionalzug, das dauert ungefähr eine Stunde. Mit dem Deutschlandticket ist das nicht so teuer. Im Zug lese ich oder ich lerne Deutsch. Nur wenn der Zug Verspätung hat, ärgere ich mich.“\n\nMira (26) wohnt in der Altstadt. „Ich fahre mit dem Fahrrad, das sind nur zehn Minuten, am Fluss entlang und über die Brücke. Ich weiß nicht, warum so viele Kollegen mit dem Auto kommen. Sie stehen im Stau und suchen dann noch einen Parkplatz!“',
   gloss:[['die Umfrage','survey'],['herauskommen','to turn out (as a result)'],['entfernt','away (distance)'],['überlegen','to think about, consider'],['der Teil','part']],
   items:[
    {t:'mc', q:'Welches Verkehrsmittel benutzen die Kollegen am häufigsten?', o:['das Auto','das Fahrrad','Bus und Bahn'], a:0, e:'The text says: *45 Prozent fahren mit dem Auto.* (45 percent go by car.) That is the biggest group.'},
    {t:'mc', q:'Wie viel Prozent gehen zu Fuß?', o:['5 Prozent','20 Prozent','30 Prozent'], a:0, e:'The text says: *Nur 5 Prozent gehen zu Fuß.* (Only 5 percent walk.)'},
    {t:'tf', q:'Mit dem Bus ist Frau Berger schneller als mit dem Auto.', a:false, e:'It is the other way round. By bus she needs more than an hour, by car only 30 minutes.'},
    {t:'tf', q:'Frau Berger möchte vielleicht ein E-Bike kaufen.', a:true, e:'She says: *Ich überlege, ob ich mir ein E-Bike kaufe.* (I am thinking about buying an e-bike.)'},
    {t:'mc', q:'Was macht Ravi im Zug?', o:['Er schläft.','Er liest oder lernt Deutsch.','Er arbeitet am Laptop.'], a:1, e:'Ravi says: *Im Zug lese ich oder ich lerne Deutsch.* (On the train I read or I learn German.)'},
    {t:'mc', q:'Wie kommt Mira zur Arbeit?', o:['durch die Stadt mit dem Bus','am Fluss entlang mit dem Fahrrad','zu Fuß über den Marktplatz'], a:1, e:'Mira goes by bike: *am Fluss entlang und über die Brücke* (along the river and across the bridge).'},
    {t:'tf', q:'Mira versteht gut, warum ihre Kollegen mit dem Auto fahren.', a:false, e:'She does not understand it: *Ich weiß nicht, warum so viele Kollegen mit dem Auto kommen.* (I don’t know why so many come by car.)'}
   ]},
 { id:'k6-l2', title:'Lesen 2: Der Weg zu Anils Party', kind:'Nachricht · WhatsApp', instr:'Lies Anils Wegbeschreibung. Wähle die richtige Antwort.',
   text:'Hi Jenisha, hi Sushil! Toll, dass ihr am Samstag zu meiner Party kommt! Hier der Weg vom Bahnhof zu mir. Ihr könnt den Bus Nummer 11 nehmen, aber zu Fuß sind es nur 15 Minuten, und der Weg ist schön.\n\nGeht aus dem Bahnhof raus und dann immer geradeaus, die Bahnhofstraße entlang bis zum Fluss. Geht über die Brücke und dann gleich links. Jetzt geht ihr durch einen kleinen Park. Am Ende vom Park seht ihr eine große Kirche. Geht an der Kirche vorbei und dann die zweite Straße rechts, das ist die Lindenstraße. Mein Haus ist die Nummer 8, gegenüber von der Bäckerei. Klingelt bei „Sharma“, ich wohne im dritten Stock.\n\nWenn ihr euch verlauft, ruft mich einfach an! Bis Samstag!',
   gloss:[['raus','out'],['der Fluss','river'],['klingeln','to ring the bell'],['der Stock','floor (of a building)'],['sich verlaufen','to get lost (on foot)']],
   items:[
    {t:'mc', q:'Wie kommen Jenisha und Sushil am besten zu Anil?', o:['Nur mit dem Taxi.','Mit dem Bus Nummer 11 oder zu Fuß.','Nur mit dem Fahrrad.'], a:1, e:'Anil writes: *Ihr könnt den Bus Nummer 11 nehmen, aber zu Fuß sind es nur 15 Minuten.* (You can take bus 11, but it is only 15 minutes on foot.)'},
    {t:'mc', q:'Was kommt zuerst?', o:['der Park','die Brücke','die Kirche'], a:1, e:'First they go across the bridge, then through the park, then past the church.'},
    {t:'mc', q:'Wo ist der Park?', o:['vor der Brücke','gleich links nach der Brücke','hinter Anils Haus'], a:1, e:'The text says: *Geht über die Brücke und dann gleich links. Jetzt geht ihr durch einen kleinen Park.* (*gleich links* means left right after it.)'},
    {t:'tf', q:'Man geht durch die Kirche.', a:false, e:'You don’t go through it. You go past it: *Geht an der Kirche vorbei.*'},
    {t:'mc', q:'Was ist gegenüber von Anils Haus?', o:['eine Bäckerei','eine Kirche','ein Park'], a:0, e:'The text says: *Mein Haus ist die Nummer 8, gegenüber von der Bäckerei.* (… opposite the bakery.)'},
    {t:'tf', q:'Anil wohnt im Erdgeschoss.', a:false, e:'He lives higher up: *Ich wohne im dritten Stock.* (I live on the third floor.) *Erdgeschoss* is the ground floor.'}
   ]}
],

schreiben: [
 { id:'k6-w1', chk:[['^\\s*(Hallo|Liebe|Lieber|Hi)\\b','m',1,'Greeting (Hallo …,)'],['(geradeaus|links|rechts)','gi',2,'Directions: geradeaus / links / rechts'],['\\b(durch|über|vorbei|entlang|gegenüber|bis zum|bis zur)\\b','gi',2,'Two words for the way (durch, über, an … vorbei …)'],['(Grüße|Gruß|Bis bald|Bis Samstag)','i',1,'Closing']], title:'Schreiben 1: Der Weg zu mir', min:40,
   task:'Eine Freundin besucht dich zum ersten Mal. Sie kommt mit dem Zug. Schreib ihr eine Nachricht mit dem Weg vom Bahnhof zu deiner Wohnung (40 bis 70 Wörter).',
   points:['Mit welchem Verkehrsmittel kann sie fahren? (Bus, zu Fuß …)','Wie ist der Weg? (geradeaus, links, rechts)','Was sieht sie unterwegs? (durch, über, an … vorbei)','Wo genau wohnst du? (gegenüber …, Stock, Klingel)'],
   phrases:['Hallo …,','vom Bahnhof kannst du den Bus Nummer … nehmen.','Zu Fuß sind es … Minuten.','Geh immer geradeaus bis zur …','Geh über die Brücke / durch den Park.','Geh an … vorbei.','Mein Haus ist gegenüber von …','Bis bald!'],
   model:'Hallo Mira,\nich freue mich, dass du kommst! Vom Bahnhof kannst du den Bus Nummer 11 nehmen, aber zu Fuß sind es nur 15 Minuten. Geh die Bahnhofstraße entlang bis zum Fluss und dann über die Brücke. Danach geh links durch den Park und an der Kirche vorbei. Dann die zweite Straße rechts. Ich wohne in der Lindenstraße 8, gegenüber von der Bäckerei, im dritten Stock.\nBis Samstag!\nAnil' },
 { id:'k6-w2', opt:true, chk:[['(Auto|Bus|Bahn|Fahrrad|Rad|zu Fuß)','i',2,'Means of transport'],['\\b(weil|denn)\\b','i',1,'A reason (weil / denn)'],['(weiß (noch )?nicht|frage mich|nicht sicher)','i',1,'An indirect question (Ich weiß nicht, ob …)'],['(finde|Meinung|glaube)','i',1,'Your opinion']], title:'Schreiben 2: Mein Weg zur Uni', min:50,
   task:'Im Forum deiner Uni geht es um das Thema „Auto, Bahn oder Fahrrad?“. Schreib einen Beitrag (50 bis 70 Wörter).',
   points:['Wie kommst du zur Uni oder zur Arbeit? Wie lange brauchst du?','Was ist gut, was ist schlecht an deinem Verkehrsmittel?','Was weißt du noch nicht? (Ich weiß nicht, ob … / Ich frage mich, wie …)','Was ist deine Meinung: Welches Verkehrsmittel ist am besten in der Stadt?'],
   phrases:['Ich fahre jeden Tag mit … zur Uni.','Ich brauche ungefähr … Minuten.','Ein Vorteil ist, dass …','Leider …','Ich weiß noch nicht, ob …','Ich frage mich, warum …','Ich finde, in der Stadt ist … am besten, weil …'],
   model:'Ich fahre jeden Tag mit dem Fahrrad zur Uni. Ich brauche ungefähr zwölf Minuten, und der Weg geht an der Donau entlang. Ein Vorteil ist, dass das Fahrrad nichts kostet. Leider ist es im Winter kalt und manchmal gefährlich. Ich weiß noch nicht, ob ich im Januar lieber den Bus nehme. Ich finde, in der Stadt ist das Fahrrad am besten, weil man nie im Stau steht.' }
],

sprechen: [
 { id:'k6-s1', t:'shadow', title:'Nachsprechen: Unterwegs', lines:[
   'Entschuldigung, können Sie mir sagen, wo der Bahnhof ist?',
   'Wissen Sie, ob dieser Bus zur Uni fährt?',
   'Gehen Sie geradeaus und dann links.',
   'Gehen Sie über die Brücke und durch den Park.',
   'Die Haltestelle ist gegenüber vom Supermarkt.',
   'Ich stehe schon wieder im Stau!',
   'Ich bin nicht sicher, ob wir hier aussteigen müssen.',
   'Vielen Dank für Ihre Hilfe!' ]},
 { id:'k6-s2', opt:true, t:'cards', title:'Partner-Spiel: Fragen zum Verkehr', sit:'Wie Goethe A2, Sprechen Teil 1: Zieh eine Karte, frag deinen Partner, er oder sie antwortet. Dann tauscht ihr.', theme:'Thema: Verkehr und Wege',
   words:['Auto?','Fahrrad?','Führerschein?','Stau?','Bus?','zu Fuß?','Ticket?','Weg zur Uni?','Reise?','pünktlich?','Navi?','Urlaub?'],
   model:[['Hast du einen Führerschein?','Nein, noch nicht. In Nepal bin ich Motorrad gefahren, aber hier fahre ich Fahrrad.'],['Wie kommst du zur Uni?','Mit dem Bus, das dauert ungefähr zwanzig Minuten.'],['Bist du immer pünktlich?','Meistens. Aber wenn der Bus Verspätung hat, komme ich zu spät.'],['Benutzt du ein Navi?','Ja, auch zu Fuß. Ohne Navi verlaufe ich mich immer.']] },
 { id:'k6-s3', t:'role', title:'Rollenspiel: Nach dem Weg fragen', sit:'Person A ist neu in der Stadt und sucht die Post (oder die Bank, das Rathaus …). Person B kennt den Weg. Benutzt eine Karte oder zeichnet zusammen einen kleinen Plan.',
   a:{ who:'Fremde/r in der Stadt', tasks:['Sprich B höflich an (Entschuldigung, …).','Frag höflich nach dem Weg (Können Sie mir sagen, wo …?).','Frag, ob es weit ist oder ob ein Bus fährt.','Wiederhole den Weg kurz und bedanke dich.'] },
   b:{ who:'Einwohner/in', tasks:['Erkläre den Weg (geradeaus, links, rechts).','Benutze zwei von diesen Wörtern: durch, über, an … vorbei.','Sag, wie lange man braucht.','Wenn du etwas nicht sicher weißt: Ich bin nicht sicher, ob …'] },
   phrases:['Entschuldigung, können Sie mir helfen?','Können Sie mir sagen, wo die Post ist?','Wissen Sie, ob hier ein Bus fährt?','Gehen Sie geradeaus bis zur Ampel.','Dann über die Brücke und am Rathaus vorbei.','Das sind ungefähr zehn Minuten zu Fuß.','Ich bin nicht sicher, ob …','Also: geradeaus, dann … Vielen Dank!'],
   model:[{s:'A', t:'Entschuldigung, können Sie mir sagen, wo die Post ist?'},{s:'B', t:'Ja, gern. Gehen Sie hier geradeaus bis zur Ampel. Dann links und über die Brücke.'},{s:'A', t:'Ist das weit? Wissen Sie, ob ein Bus fährt?'},{s:'B', t:'Ich bin nicht sicher, ob der Bus heute fährt. Aber zu Fuß sind es nur zehn Minuten.'},{s:'A', t:'Gut, dann gehe ich zu Fuß. Und nach der Brücke?'},{s:'B', t:'Gehen Sie durch den Park und am Rathaus vorbei. Die Post ist gegenüber vom Rathaus.'},{s:'A', t:'Also: geradeaus, links, über die Brücke, durch den Park. Vielen Dank!'}] },
 { id:'k6-s4', t:'talk', title:'Monolog: Mein Weg zur Uni oder zur Arbeit', sit:'Wie Goethe A2, Sprechen Teil 2: Erzähl deinem Partner, wie du jeden Tag zur Uni oder zur Arbeit kommst (1 bis 2 Minuten).',
   points:['Wie kommst du zur Uni oder zur Arbeit? Wie lange dauert es?','Wie ist der Weg? Was siehst du unterwegs?','Was ist gut, was ist schlecht?','Was hast du schon erlebt? (Stau, Verspätung …)','Wie war es in deiner Heimat?'],
   model:'Ich fahre jeden Morgen mit dem Bus zur Uni. Die Haltestelle ist direkt vor meinem Haus, und die Fahrt dauert ungefähr fünfzehn Minuten. Der Bus fährt über die Donau und am Theater vorbei. Gut ist, dass ich im Bus Vokabeln lernen kann. Schlecht ist, dass der Bus morgens sehr voll ist. Letzte Woche war auf der Straße eine Baustelle. Der Bus hatte zwanzig Minuten Verspätung, und ich bin zu spät in die Uni gekommen. In Kathmandu war es noch schlimmer: Dort gibt es jeden Tag Stau, und man fährt meistens mit dem Motorrad.' }
],

aussprache: { id:'k6-aus', title:'Lange Wörter',
  groups:[ {label:'Lange Wörter', words:['Navigationsgerät','Kinderspielplatz','Verkehrsmittel','Wohnungsschlüssel','Stadtbesichtigung','Sehenswürdigkeit','Wegbeschreibung','Haltestelle']},
           {label:'Schwierige Laute', words:['Straßenbahn','Führerschein','Kreuzung','geradeaus','Brücke','Ampel','pünktlich','Verspätung']} ],
  tongue:'Am Hauptbahnhof hält heute höchstens halbstündlich ein historischer Straßenbahnzug.',
  instr:'Der, die oder das? Der letzte Teil vom Wort entscheidet. Sag das Wort dann laut.',
  items:[
   {t:'mc', q:'___ Fahrkartenautomat (der Automat)', o:['der','die','das'], a:0, e:'The last part decides. It is *der Automat*, so it is *der Fahrkartenautomat*.'},
   {t:'mc', q:'___ Bushaltestelle', o:['der','die','das'], a:1, e:'The last part decides. It is *die Haltestelle*, so it is *die Bushaltestelle*.'},
   {t:'mc', q:'___ Verkehrsmittel', o:['der','die','das'], a:2, e:'The last part decides. It is *das Mittel*, so it is *das Verkehrsmittel*.'},
   {t:'mc', q:'___ Wohnungsschlüssel', o:['der','die','das'], a:0, e:'The last part decides. It is *der Schlüssel*, so it is *der Wohnungsschlüssel*.'},
   {t:'mc', q:'___ Stadtbesichtigung', o:['der','die','das'], a:1, e:'The last part decides. It is *die Besichtigung*, so it is *die Stadtbesichtigung*.'},
   {t:'mc', q:'___ Navigationsgerät', o:['der','die','das'], a:2, e:'The last part decides. It is *das Gerät*, so it is *das Navigationsgerät*.'},
   {t:'tf', q:'In „Kinderspielplatz“ ist „Kin“ am lautesten.', a:true, e:'In a long word the first part is the loudest: *KINderspielplatz*.'},
   {t:'tf', q:'Es heißt „der Haltestelle“, weil „halten“ am Anfang steht.', a:false, e:'The last part decides, not the first one. It is *die Stelle*, so it is *die Haltestelle*.'}
  ]},

test: { id:'k6-test', items:[
 {t:'mc', q:'Wo wartet man auf den Bus?', o:['an der Haltestelle','im Parkhaus','an der Kreuzung'], a:0, e:'You wait for the bus at the stop: *an der Haltestelle*. *Kreuzung* means crossing.', ea:'Where do you wait for the bus? At the bus stop.'},
 {t:'gap', q:'Ich muss am Hauptbahnhof ___. Dann nehme ich die U-Bahn. (um…)', a:['umsteigen'], e:'You get off one train and take the next one: *umsteigen* (to change).', ea:'I have to change at the main station. Then I take the underground.'},
 {t:'mc', q:'Welches Wort passt nicht?', o:['Straßenbahn','U-Bahn','Führerschein','S-Bahn'], a:2, e:'*Straßenbahn* (tram), *U-Bahn* and *S-Bahn* are trains in the city. *Führerschein* is a driving licence.', ea:'Which word does not fit? tram, underground, driving licence, suburban train'},
 {t:'gap', q:'Auf der Autobahn ist ein langer ___. Wir stehen seit einer Stunde.', a:['Stau'], e:'Many cars are standing on the motorway: that is a *Stau* (traffic jam).', ea:'There is a long traffic jam on the motorway. We have been stuck for an hour.'},
 {t:'mc', q:'Die Ampel ist rot. Man muss …', o:['warten.','abbiegen.','tanken.'], a:0, e:'When the light is red, you have to wait: *warten*. *abbiegen* means to turn.', ea:'The traffic light is red. You have to wait.'},
 {t:'gap', q:'Wissen Sie, wo der Bahnhof ___? (sein)', a:['ist'], e:'In a polite question the verb goes to the end: *wo der Bahnhof ist*.', why:{'sind':'*sind* is for more than one. *der Bahnhof* is one station, so it is *ist*.'}, ea:'Do you know where the station is?'},
 {t:'mc', q:'Kommt der Zug pünktlich? Wissen Sie, ___ der Zug pünktlich kommt?', o:['ob','dass','wo'], a:0, e:'There is no question word (*wo*, *wann*, *wie*) in this question. Then you use *ob* (if).', ea:'Is the train on time? Do you know if the train is on time?'},
 {t:'mc', q:'Welcher Satz ist richtig?', o:['Können Sie mir sagen, wann fährt der Bus?','Können Sie mir sagen, wann der Bus fährt?','Können Sie mir sagen, ob wann der Bus fährt?'], a:1, e:'In a polite question the verb goes to the end: *wann der Bus fährt*.', ea:'Can you tell me when the bus leaves?'},
 {t:'gap', q:'Ich weiß nicht, ___ ich hier aussteigen muss. (ja oder nein?)', a:['ob'], e:'yes or no? You don’t know it, so you say *ob* (whether). The verbs go to the end: *aussteigen muss*.', why:{'wenn':'*wenn* means when or if something happens. Here it is yes or no: *ob*.', 'dass':'*dass* is for something that you know. You don’t know it, so you say *ob*.'}, ea:'I don’t know if I have to get off here.'},
 {t:'order', w:'Weißt du, wie lange die Fahrt dauert?', e:'After *wie lange* the verb goes to the end. The verb here is *dauert*.', ea:'Do you know how long the journey takes?'},
 {t:'gap', q:'Gehen Sie ___ den Park. (d…)', a:['durch'], e:'You go into the park on one side and out on the other: through is *durch*.', why:{'über':'*über* means across: *über die Brücke*. Through a park is *durch den Park*.'}, ea:'Go through the park.'},
 {t:'gap', q:'Fahren Sie ___ die Brücke. (ü…)', a:['über'], e:'A bridge takes you to the other side: across is *über*.', why:{'durch':'*durch* means through: *durch den Park*. Across a bridge is *über die Brücke*.'}, ea:'Drive over the bridge.'},
 {t:'mc', q:'Gehen Sie ___ Kirche vorbei.', o:['an der','an die','durch die'], a:0, e:'*an … vorbei* (past) needs the Dativ. *die Kirche* becomes *der Kirche*: *an der Kirche vorbei*.', ea:'Go past the church.'},
 {t:'mc', q:'Gehen Sie bis ___ Kreuzung.', o:['zum','zur','zu den'], a:1, e:'*Kreuzung* is a die-word. *zu der* gets short: *zur Kreuzung*.', ea:'Go as far as the crossroads.'},
 {t:'gap', q:'Die Bank ist gegenüber ___ Bahnhof. (von + dem)', a:['vom|von dem|dem'], e:'*gegenüber von* means opposite. *von dem* gets short: *vom Bahnhof*.', why:{'von':'*Bahnhof* is a der-word. *von dem* gets short: *vom Bahnhof*.'}, ea:'The bank is opposite the station.'},
 {t:'mc', q:'Gehen Sie die Hauptstraße ___.', o:['entlang','durch','vorbei'], a:0, e:'*entlang* means along. It comes after the noun: *die Hauptstraße entlang*.', ea:'Go along the main street.'},
 {t:'mc', q:'Der, die oder das: ___ Kinderspielplatz?', o:['der','die','das'], a:0, e:'The last part of a long word decides: *der Platz*, so it is *der Kinderspielplatz*.', ea:'the children’s playground'},
 {t:'tf', q:'Mit dem Deutschlandticket kann man in ganz Deutschland Bus und Regionalzug fahren.', a:true, e:'The ticket is for buses, trams and regional trains in all of Germany. It is not for fast trains (ICE).', ea:'With the Deutschlandticket you can travel by bus and regional train all over Germany.'},
 {t:'mc', q:'Was ist ein „Dienstrad“?', o:['ein Fahrrad über die Firma','ein Auto für die Arbeit','ein Ticket für den Bus'], a:0, e:'You get the bike through your company, and you pay a small part of your salary for it every month.', ea:'What is a “Dienstrad”? A bike through your company.'},
 {t:'order', w:'Ich fahre jeden Tag mit dem Fahrrad zur Arbeit', alt:['Ich fahre mit dem Fahrrad jeden Tag zur Arbeit'], e:'First when (*jeden Tag*), then how (*mit dem Fahrrad*), then where to (*zur Arbeit*).', ea:'I go to work by bike every day.'}
]}
};

/* Extra real-voice videos: DW "Nicos Weg" A2 (free, YouTube). Exercises + transcript on DW. */
window.KAP[6].dw = [
  { id: 'rTgkeG4IJJw', t: 'Nicos Weg A2, Folge 17: Unterwegs', l: 'https://learngerman.dw.com/en/unterwegs/l-38217733' },
  { id: 'qqxSuoX0gzw', t: 'Nicos Weg A2, Folge 20: Der Ticketautomat', l: 'https://learngerman.dw.com/en/der-ticketautomat/l-38214793' },
  { id: 'T3CrZNcK51w', t: 'Nicos Weg A2, Folge 54: Eine Stadtbesichtigung', l: 'https://learngerman.dw.com/en/eine-stadtbesichtigung/l-38232941' }
];

/* Core words: the must-know A2 words of this chapter. The rest is optional. */
window.KAP[6].core = ['k6-001','k6-002','k6-003','k6-005','k6-006','k6-009','k6-010','k6-011','k6-013','k6-016',
  'k6-018','k6-019','k6-020','k6-021','k6-022','k6-023','k6-024','k6-025','k6-026','k6-029','k6-032',
  'k6-034','k6-036','k6-037','k6-038','k6-039','k6-040','k6-041','k6-042','k6-043','k6-045','k6-046','k6-050','k6-052','k6-053',
  'k6-054','k6-059','k6-062'];
