/* Kapitel 8: Sportlich, sportlich! Original material written for this site. */
(window.KAP = window.KAP || {})[8] = {
n: 8, title: 'Sportlich, sportlich!', en: 'Sport and fans', hours: 10,
intro: "Machst du Sport, oder siehst du lieber zu? In diesem Kapitel sprichst du über Hobbys und Fans. Du verabredest dich mit Freunden, machst Vorschläge und erzählst von einem Ausflug.",
goals: [
 ['über Sport und Hobbys sprechen', 'talk about sport and hobbies'],
 ['Begeisterung, Hoffnung und Enttäuschung ausdrücken', 'express enthusiasm, hope and disappointment'],
 ['Fan-Kommentare verstehen und schreiben', 'understand and write fan comments'],
 ['Folgen ausdrücken: Es regnet, deshalb bleiben wir hier.', 'express consequences: It is raining, so we are staying here.'],
 ['Vorschläge machen und sich verabreden', 'make suggestions and arrange to meet'],
 ['auf Vorschläge reagieren: zusagen, ablehnen, etwas anderes vorschlagen', 'react to suggestions: accept, decline, suggest something else'],
 ['einen Ausflugsbericht verstehen und schreiben', 'understand and write a report about a trip'],
 ['eine Sehenswürdigkeit vorstellen', 'present a sight'],
 ['r und l deutlich aussprechen', 'pronounce r and l clearly']
],
culture: { t: "Sport im Verein, Geocaching und Luzern", e: "Sport in a club, geocaching and Lucerne", p: [
 [
  ["In Deutschland gibt es mehr als 80.000 Sportvereine.","In Germany there are more than 80,000 sports clubs."],
  ["Man bezahlt jeden Monat etwas und kann dort trainieren.","You pay something every month and can train there."],
  ["Das erste Training ist oft kostenlos.","The first training session is often free."],
  ["Im Verein lernst du schnell Leute kennen und sprichst viel Deutsch.","In a club you quickly get to know people and speak a lot of German."],
  ["Auch die Uni hat Sportkurse, und für Studierende sind sie billig.","The university has sports courses too, and they are cheap for students."]
 ],
 [
  ["Geocaching ist ein Spiel mit dem Handy.","Geocaching is a game with your phone."],
  ["Andere Leute haben kleine Dosen versteckt, im Wald oder in der Stadt.","Other people have hidden little boxes, in the forest or in town."],
  ["Du suchst eine Dose und schreibst deinen Namen in das kleine Buch.","You look for a box and write your name in the little book."],
  ["Dann legst du sie wieder an den gleichen Platz.","Then you put it back in the same place."]
 ],
 [
  ["Luzern in der Schweiz liegt an einem See und nah an den Bergen.","Lucerne in Switzerland is by a lake and close to the mountains."],
  ["Dort gibt es eine Brücke aus Holz, die Kapellbrücke.","There is a wooden bridge there, the Kapellbrücke (Chapel Bridge)."],
  ["Sie ist fast 700 Jahre alt.","It is almost 700 years old."]
 ]
] },

vocab: [
 // Sport
 {id:'k8-001', de:'der Sport', en:'sport', ex:'Ich mache dreimal pro Woche Sport.', g:'Sport'},
 {id:'k8-002', de:'die Sportart', pl:'die Sportarten', en:'type of sport', ex:'Welche Sportart gefällt dir am besten?', g:'Sport'},
 {id:'k8-003', de:'trainieren', f:'hat trainiert', en:'to train, to work out', ex:'Jonas trainiert für einen Marathon.', g:'Sport'},
 {id:'k8-004', de:'das Training', pl:'die Trainings', en:'training, practice', ex:'Das Training beginnt um 18 Uhr.', g:'Sport'},
 {id:'k8-005', de:'der Verein', pl:'die Vereine', en:'club', ex:'Lena spielt im Verein Volleyball.', g:'Sport'},
 {id:'k8-006', de:'das Mitglied', pl:'die Mitglieder', en:'member', ex:'Der Verein hat 300 Mitglieder.', g:'Sport'},
 {id:'k8-007', de:'der Ball', pl:'die Bälle', en:'ball', ex:'Wirf mir den Ball zu!', g:'Sport'},
 {id:'k8-008', de:'klettern', f:'ist geklettert', en:'to climb', ex:'Wir sind am Wochenende in der Halle geklettert.', g:'Sport'},
 {id:'k8-009', de:'tauchen', f:'hat / ist getaucht', en:'to dive', ex:'Im Urlaub möchte ich tauchen lernen.', g:'Sport'},
 {id:'k8-010', de:'reiten', f:'ist geritten', en:'to ride (a horse)', ex:'Meine Schwester reitet seit zehn Jahren.', g:'Sport'},
 {id:'k8-011', de:'rudern', f:'ist gerudert', en:'to row', ex:'Auf der Donau kann man gut rudern.', g:'Sport'},
 {id:'k8-012', de:'joggen', f:'ist gejoggt', en:'to jog', ex:'Vor der Arbeit gehe ich joggen.', g:'Sport'},
 {id:'k8-013', de:'die Turnhalle', pl:'die Turnhallen', en:'gym, sports hall', ex:'Im Winter trainieren wir in der Turnhalle.', g:'Sport'},
 {id:'k8-014', de:'der Schläger', pl:'die Schläger', en:'racket, bat', ex:'Für Tennis braucht man einen Schläger.', g:'Sport'},
 {id:'k8-015', de:'der Helm', pl:'die Helme', en:'helmet', ex:'Fahr nicht ohne Helm!', g:'Sport'},
 {id:'k8-016', de:'fit', en:'fit', ex:'Wie hältst du dich fit?', g:'Sport'},
 {id:'k8-017', de:'sich bewegen', f:'hat sich bewegt', en:'to move, to be active', ex:'Ich sitze viel und bewege mich zu wenig.', g:'Sport'},
 {id:'k8-018', de:'die Bewegung', pl:'die Bewegungen', en:'movement, exercise', ex:'Du brauchst mehr Bewegung!', g:'Sport'},
 {id:'k8-019', de:'sich verletzen', f:'hat sich verletzt', en:'to injure oneself', ex:'Anil hat sich beim Fußball verletzt.', g:'Sport'},
 // Fans und Spiele
 {id:'k8-020', de:'das Spiel', pl:'die Spiele', en:'game, match', ex:'Das Spiel war total spannend.', g:'Fans und Spiele'},
 {id:'k8-021', de:'die Mannschaft', pl:'die Mannschaften', en:'team', ex:'Unsere Mannschaft hat gewonnen!', g:'Fans und Spiele'},
 {id:'k8-022', de:'gewinnen', f:'hat gewonnen', en:'to win', ex:'Wer hat gestern gewonnen?', g:'Fans und Spiele'},
 {id:'k8-023', de:'verlieren', f:'hat verloren', en:'to lose', ex:'Wir haben leider 0 zu 2 verloren.', g:'Fans und Spiele'},
 {id:'k8-024', de:'unentschieden', en:'draw, tied', ex:'Das Spiel war 1 zu 1, also unentschieden.', g:'Fans und Spiele'},
 {id:'k8-025', de:'das Tor', pl:'die Tore', en:'goal; gate', ex:'Tor! Eins zu null!', g:'Fans und Spiele'},
 {id:'k8-026', de:'das Stadion', pl:'die Stadien', en:'stadium', ex:'Wir gehen am Samstag ins Stadion.', g:'Fans und Spiele'},
 {id:'k8-027', de:'der Zuschauer / die Zuschauerin', pl:'die Zuschauer', en:'spectator', ex:'Im Stadion waren 15.000 Zuschauer.', g:'Fans und Spiele'},
 {id:'k8-028', de:'der Gegner / die Gegnerin', pl:'die Gegner', en:'opponent', ex:'Der Gegner war einfach besser.', g:'Fans und Spiele'},
 {id:'k8-029', de:'der Sieg', pl:'die Siege', en:'victory', ex:'Die Fans feiern den Sieg.', g:'Fans und Spiele'},
 {id:'k8-030', de:'begeistert (von + Dat.)', en:'enthusiastic (about)', ex:'Ich bin begeistert von diesem Spiel!', g:'Fans und Spiele'},
 {id:'k8-031', de:'enttäuscht', en:'disappointed', ex:'Nach dem Spiel waren alle enttäuscht.', g:'Fans und Spiele'},
 {id:'k8-032', de:'spannend', en:'exciting', ex:'Das war ein spannendes Spiel.', g:'Fans und Spiele'},
 {id:'k8-033', de:'hoffentlich', en:'hopefully', ex:'Hoffentlich gewinnen wir das nächste Spiel!', g:'Fans und Spiele'},
 {id:'k8-034', de:'die Hoffnung', pl:'die Hoffnungen', en:'hope', ex:'Die Fans haben noch Hoffnung.', g:'Fans und Spiele'},
 // Sich verabreden
 {id:'k8-035', de:'sich verabreden (mit + Dat.)', f:'hat sich verabredet', en:'to arrange to meet', ex:'Ich habe mich mit Lena verabredet.', g:'Sich verabreden'},
 {id:'k8-036', de:'vorschlagen', f:'er schlägt vor, hat vorgeschlagen', en:'to suggest', ex:'Was schlägst du vor?', g:'Sich verabreden'},
 {id:'k8-037', de:'der Vorschlag', pl:'die Vorschläge', en:'suggestion', ex:'Das ist ein guter Vorschlag.', g:'Sich verabreden'},
 {id:'k8-038', de:'absagen', f:'hat abgesagt', en:'to cancel, to decline', ex:'Leider muss ich unser Treffen absagen.', g:'Sich verabreden'},
 {id:'k8-039', de:'abholen', f:'hat abgeholt', en:'to pick up', ex:'Ich hole dich um drei ab.', g:'Sich verabreden'},
 {id:'k8-040', de:'der Treffpunkt', pl:'die Treffpunkte', en:'meeting point', ex:'Der Treffpunkt ist vor dem Bahnhof.', g:'Sich verabreden'},
 {id:'k8-041', de:'Lust haben (auf + Akk.)', f:'hat Lust gehabt', en:'to feel like', ex:'Hast du Lust auf ein Eis?', g:'Sich verabreden'},
 {id:'k8-042', de:'mitkommen', f:'ist mitgekommen', en:'to come along', ex:'Kommst du mit ins Schwimmbad?', g:'Sich verabreden'},
 // Ausflug
 {id:'k8-043', de:'der Ausflug', pl:'die Ausflüge', en:'trip, excursion', ex:'Am Sonntag machen wir einen Ausflug.', g:'Ausflug'},
 {id:'k8-044', de:'die Sehenswürdigkeit', pl:'die Sehenswürdigkeiten', en:'sight, attraction', ex:'Welche Sehenswürdigkeiten gibt es in Luzern?', g:'Ausflug'},
 {id:'k8-045', de:'die Brücke', pl:'die Brücken', en:'bridge', ex:'Die alte Brücke ist aus Holz.', g:'Ausflug'},
 {id:'k8-046', de:'der Turm', pl:'die Türme', en:'tower', ex:'Vom Turm kann man die ganze Stadt sehen.', g:'Ausflug'},
 {id:'k8-047', de:'der Berg', pl:'die Berge', en:'mountain', ex:'Mit der Bahn fahren wir auf den Berg.', g:'Ausflug'},
 {id:'k8-048', de:'die Aussicht', pl:'die Aussichten', en:'view', ex:'Die Aussicht war fantastisch.', g:'Ausflug'},
 {id:'k8-049', de:'verstecken', f:'hat versteckt', en:'to hide', ex:'Jemand hat eine Dose im Wald versteckt.', g:'Ausflug'},
 {id:'k8-050', de:'finden', f:'hat gefunden', en:'to find', ex:'Nach zwei Stunden haben wir den Schatz gefunden.', g:'Ausflug'},
 {id:'k8-051', de:'wandern', f:'ist gewandert', en:'to hike', ex:'Letztes Jahr sind wir in den Alpen gewandert.', g:'Ausflug'},
 {id:'k8-052', de:'die Führung', pl:'die Führungen', en:'guided tour', ex:'Die Führung dauert eine Stunde.', g:'Ausflug'}
],

grammar: [
 { id:'k8-g1', title:'deshalb und trotzdem', instr:'deshalb oder trotzdem?',
   
  items:[
    {t:'mc', q:'Ich habe viel Stress, ___ mache ich Yoga.', o:['deshalb','trotzdem'], a:0, e:'You are stressed, so you do yoga. That is a normal result: *deshalb* (that’s why).'},
    {t:'mc', q:'Es ist sehr kalt, ___ geht Jonas im See schwimmen.', o:['deshalb','trotzdem'], a:1, e:'It is very cold, but he still goes swimming. That is a surprise: *trotzdem* (still).'},
    {t:'gap', q:'Wir haben 0 zu 3 verloren. ___ sind die Fans stolz auf ihre Mannschaft.', a:['Trotzdem'], e:'They lost, but the fans are still proud. That is a surprise: *Trotzdem* (still).', why:{'Deshalb':'Nobody is proud because of losing. It is a surprise, so you say *Trotzdem*.', 'deshalb':'Nobody is proud because of losing. It is a surprise, so you say *Trotzdem*.'}},
    {t:'gap', q:'Mira hat sich verletzt, ___ kann sie heute nicht spielen.', a:['deshalb|darum|deswegen|also|daher'], e:'Mira hurt herself, so she can’t play. That is a normal result: *deshalb* (that’s why).', why:{'trotzdem':'*trotzdem* is for a surprise. It is normal that she can’t play, so it is *deshalb*.', 'weil':'After *weil* the verb goes to the end. Here *kann* comes right after the gap, so it is *deshalb*.'}},
    {t:'mc', q:'Ich bin müde, deshalb ___ früh ins Bett.', o:['ich gehe','gehe ich','ich früh gehe'], a:1, e:'After *deshalb* comes the verb: *deshalb gehe ich*.'},
    {t:'order', pre:'Das Ticket ist teuer,', w:'trotzdem gehen wir ins Stadion', alt:['wir gehen trotzdem ins Stadion'], e:'After *trotzdem* comes the verb: *trotzdem gehen wir*.'},
    {t:'order', pre:'Lena will fit werden,', w:'deshalb fährt sie jetzt mit dem Rad', alt:['sie fährt deshalb jetzt mit dem Rad','sie fährt jetzt deshalb mit dem Rad'], e:'After *deshalb* comes the verb: *deshalb fährt sie*.'},
    {t:'mc', q:'Welcher Satz bedeutet das Gleiche wie „Ich bleibe hier, weil ich krank bin“?', o:['Ich bin krank, trotzdem bleibe ich hier.','Ich bleibe hier, deshalb bin ich krank.','Ich bin krank, deshalb bleibe ich hier.'], a:2, e:'First the reason (*Ich bin krank*), then *deshalb* and the result.'}
  ], more:[
    {t:'mc', q:'Jonas ist erst sechs Wochen im Verein, ___ ist er schon der beste Spieler.', o:['trotzdem','deshalb'], a:0, e:'After only six weeks he is the best. That is a surprise: *trotzdem* (still).'},
    {t:'gap', q:'Anil hat kein Auto, ___ fährt er mit dem Bus zum Training.', a:['deshalb|darum|deswegen|also|daher'], e:'He has no car, so he takes the bus. That is a normal result: *deshalb* (that’s why).', why:{'trotzdem':'*trotzdem* is for a surprise. It is normal to take the bus without a car, so it is *deshalb*.'}},
    {t:'gap', q:'Ich habe keine Zeit, ___ komme ich kurz vorbei.', a:['trotzdem'], e:'You have no time, but you still come. That is a surprise: *trotzdem* (still).', why:{'deshalb':'*deshalb* is for a normal result. Without time you would not come, so it is *trotzdem*.'}},
    {t:'mc', q:'Er hat trainiert, ___ er gewinnen will.', o:['deshalb','weil','trotzdem'], a:1, e:'The verb *will* is at the end, so you need *weil* (because).'},
    {t:'order', w:'Deshalb nehme ich heute einen Regenschirm mit', alt:['Heute nehme ich deshalb einen Regenschirm mit','Ich nehme deshalb heute einen Regenschirm mit','Ich nehme heute deshalb einen Regenschirm mit','Deshalb nehme ich einen Regenschirm heute mit'], e:'After *Deshalb* comes the verb: *Deshalb nehme ich*. The word *mit* goes to the end.'},
    {t:'mc', q:'Es hat geregnet, trotzdem ___ schön.', o:['der Ausflug war','war der Ausflug'], a:1, e:'After *trotzdem* comes the verb: *trotzdem war der Ausflug schön*.'}
  ]},
 { id:'k8-g2', title:'Ich gebe meinem Bruder einen Ball', instr:'Wer bekommt etwas? Was bekommt er? Ergänze.',
   
  items:[
    {t:'gap', q:'Ich schenke mein___ Bruder ein Trikot.', a:['em'], e:'Your brother gets the shirt. The person who gets something is in the Dativ: *meinem Bruder*.', why:{'en':'*meinen Bruder* is right in *Ich besuche meinen Bruder.* Here he gets something: *meinem*.', 'er':'*meiner* goes with die-words. *Bruder* is a der-word, so it is *meinem*.'}},
    {t:'gap', q:'Lena zeigt ihr___ Freundin das Stadion.', a:['er'], e:'The friend gets to see something. She is in the Dativ, and *Freundin* is a die-word: *ihrer Freundin*.', why:{'e':'*ihre* is the normal form. The person who gets something is in the Dativ: *ihrer*.', 'em':'*ihrem* goes with der-words. *Freundin* is a die-word, so it is *ihrer*.'}},
    {t:'gap', q:'Der Trainer gibt dem Spieler ein___ Helm.', a:['en'], e:'The helmet is the thing he gives. The thing is in the Akkusativ, and *Helm* is a der-word: *einen Helm*.', why:{'em':'*einem* is for the person who gets something. The helmet is the thing, so it is *einen*.'}},
    {t:'mc', q:'Wir kaufen ___ Kindern ein Eis.', o:['die','der','den'], a:2, e:'The children get the ice cream. They are in the Dativ, and in the plural that is *den Kindern*.'},
    {t:'mc', q:'Kannst du ___ bitte deinen Schläger leihen?', o:['mir','mich','ich'], a:0, e:'You get the racket. The Dativ of *ich* is *mir* (to me).'},
    {t:'mc', q:'Welcher Satz ist richtig?', o:['Ich bringe meiner Oma Blumen.','Ich bringe meine Oma Blumen.','Ich bringe meiner Oma mit Blumen.'], a:0, e:'Grandma gets the flowers, so she is in the Dativ: *meiner Oma*. There is no *mit*.'},
    {t:'order', w:'Anil erklärt seinem Freund die Regeln', alt:['Seinem Freund erklärt Anil die Regeln','Die Regeln erklärt Anil seinem Freund','Anil erklärt die Regeln seinem Freund'], e:'First the person (*seinem Freund*), then the thing (*die Regeln*).'},
    {t:'order', w:'Der Verein schenkt den Fans kostenlose Tickets', alt:['Den Fans schenkt der Verein kostenlose Tickets','Kostenlose Tickets schenkt der Verein den Fans'], e:'First the people (*den Fans*), then the thing (*kostenlose Tickets*).'}
  ], more:[
    {t:'gap', q:'Ich empfehle mein___ Eltern den Turm in Luzern.', a:['en'], e:'Your parents get the tip. They are in the Dativ, and in the plural that is *meinen Eltern*.', why:{'e':'*meine* is the normal form. The people who get something are in the Dativ: *meinen Eltern*.', 'em':'*meinem* is for one person. *Eltern* is plural, so it is *meinen*.'}},
    {t:'gap', q:'Jonas schickt sein___ Chefin eine E-Mail.', a:['er'], e:'The boss gets the email. She is in the Dativ, and *Chefin* is a die-word: *seiner Chefin*.', why:{'e':'*seine* is the normal form. The person who gets something is in the Dativ: *seiner*.'}},
    {t:'mc', q:'Ich wünsche ___ viel Glück!', o:['dich','dir','du'], a:1, e:'You wish something to a person. The Dativ of *du* is *dir*: *Ich wünsche dir viel Glück!*'},
    {t:'mc', q:'Zeigst du ___ deine Fotos?', o:['uns','unser','wir'], a:0, e:'We get to see the photos. The Dativ of *wir* is *uns* (to us).'},
    {t:'gap', q:'Mira kauft ihr___ Hund ein___ Ball.', a:['em','en'], e:'The dog gets something: *ihrem Hund*. The ball is the thing: *einen Ball*.'},
    {t:'order', w:'Die Lehrerin erzählt den Kindern eine Geschichte', alt:['Den Kindern erzählt die Lehrerin eine Geschichte','Eine Geschichte erzählt die Lehrerin den Kindern'], e:'First the people (*den Kindern*), then the thing (*eine Geschichte*).'},
    {t:'mc', q:'Der Schläger gehört ___.', o:['meinen Bruder','meinem Bruder','mein Bruder'], a:1, e:'*gehören* (to belong to) always needs the Dativ. *mein Bruder* becomes *meinem Bruder*.'},
    {t:'mc', q:'Ich rufe ___ heute Abend an.', o:['dir','du','dich'], a:2, e:'*anrufen* (to call) needs the Akkusativ. For *du* that is *dich*: *Ich rufe dich an.*'},
    {t:'mc', q:'Der Trainer hat gefragt, aber niemand hat ___ geantwortet.', o:['ihm','ihn','er'], a:0, e:'*antworten* (to answer) needs the Dativ. For *er* that is *ihm*.'}
  ]},
 { id:'k8-g3', title:'Ich gebe es dir', instr:'Ergänze das kurze Wort oder ordne den Satz.',
   
  items:[
    {t:'gap', q:'Wo ist mein Ball? – Ich habe ___ deiner Schwester gegeben. (der Ball)', a:['ihn'], e:'*der Ball* is the thing you gave. For a der-word you say *ihn* (it).', why:{'es':'*es* is for das-words. *Ball* is a der-word, so it is *ihn*.', 'ihm':'*ihm* is for the person who gets something. The ball is the thing, so it is *ihn*.', 'er':'*er* is right in *Er ist rot.* But here you gave it away, so it is *ihn*.'}},
    {t:'gap', q:'Das Trikot ist schön! – Ja, meine Oma hat ___ mir geschenkt. (das Trikot)', a:['es'], e:'*das Trikot* is a das-word, so you say *es*. The thing comes first, then the person: *es mir*.', why:{'ihn':'*ihn* is for der-words. *Trikot* is a das-word, so it is *es*.'}},
    {t:'gap', q:'Meine Mutter hat Geburtstag. Ich schenke ___ Blumen. (sie)', a:['ihr'], e:'Your mother gets the flowers. The Dativ of *sie* (she) is *ihr* (to her).', why:{'sie':'*sie* is the normal form. The person who gets something is in the Dativ: *ihr*.', 'ihm':'*ihm* means "to him". Your mother is a woman, so it is *ihr* (to her).'}},
    {t:'mc', q:'Kannst du mir das Buch geben? – Ja, ich gebe ___.', o:['es dir','dir es','dir ihn'], a:0, e:'Two short words: first the thing (*es*), then the person (*dir*).'},
    {t:'mc', q:'Welcher Satz ist richtig?', o:['Ich zeige den Weg dir.','Ich zeige dir den Weg.','Ich zeige dich den Weg.'], a:1, e:'The short word (*dir*) comes before the noun (*den Weg*).'},
    {t:'order', w:'Ich bringe sie dir morgen mit', alt:['Morgen bringe ich sie dir mit'], e:'Two short words: first the thing (*sie*), then the person (*dir*).'},
    {t:'order', w:'Kannst du es mir noch einmal erklären', e:'Two short words: first the thing (*es*), then the person (*mir*). *erklären* goes to the end.'},
    {t:'mc', q:'Hast du Jonas die Tickets schon geschickt? – Ja, ich habe ___ geschickt.', o:['ihm sie','sie ihm','sie ihn'], a:1, e:'*die Tickets* are *sie*, and Jonas is *ihm*. First the thing, then the person: *sie ihm*.'}
  ], more:[
    {t:'mc', q:'Der Helm? Ich leihe ___ gern.', o:['ihn dir','dir ihn','es dir'], a:0, e:'*der Helm* is *ihn*. First the thing, then the person: *ihn dir*.'},
    {t:'gap', q:'Die Kinder haben Hunger. Machst du ___ bitte ein Brot? (sie)', a:['ihnen'], e:'The children get the sandwich. The Dativ of *sie* (they) is *ihnen* (to them).', why:{'sie':'*sie* is the normal form. The people who get something are in the Dativ: *ihnen*.', 'ihr':'*ihr* means "to her". There are several children, so it is *ihnen* (to them).'}},
    {t:'gap', q:'Frau Berger, darf ich ___ meinen Kollegen vorstellen? (Sie)', a:['Ihnen'], e:'You say *Sie* to Frau Berger. The Dativ of *Sie* is *Ihnen*, with a big I.', why:{'Sie':'*Sie* is the normal form. Here it is "to you", so it is *Ihnen*.', 'ihnen':'When you say *Sie* to a person, you write a big I: *Ihnen*.'}},
    {t:'order', w:'Ich schicke dir heute Abend die Adresse', alt:['Die Adresse schicke ich dir heute Abend','Heute Abend schicke ich dir die Adresse','Ich schicke dir die Adresse heute Abend'], e:'The short word (*dir*) comes right after the verb. The noun (*die Adresse*) comes last.'},
    {t:'order', w:'Der Trainer hat es uns gestern gesagt', alt:['Gestern hat der Trainer es uns gesagt','Gestern hat es uns der Trainer gesagt'], e:'Two short words: first the thing (*es*), then the people (*uns*).'}
  ]}
],

hoeren: [
 { id:'k8-hb1', buch:{b:'KB', t:'Aufgabe 1c', note:'Kapitel 8, Personen A bis F'}, title:'Hören 1: Mein Sport', sit:'Sechs Personen sprechen über ihren Sport. Welcher Sport ist das, und warum machen sie ihn?',
   items:[
    {t:'mc', q:'Person A: Was braucht man für diesen Sport?', o:['nur Sportschuhe','ein teures Fahrrad','ein Pferd'], a:0},
    {t:'mc', q:'Person B: Wann macht man diesen Sport?', o:['im Sommer','im Winter','das ganze Jahr in der Halle'], a:1},
    {t:'mc', q:'Person C: Was trägt die Person immer?', o:['eine Maske','eine Brille','einen Helm'], a:2},
    {t:'mc', q:'Person D: Wer hat zuerst mit diesem Sport angefangen?', o:['die Freundin','der Bruder','die Eltern'], a:0},
    {t:'tf', q:'Person E fliegt gern und fühlt sich dabei frei.', a:true},
    {t:'mc', q:'Person F: Warum hat die Person mit Yoga angefangen?', o:['Sie hatte Stress im Büro.','Sie hatte Probleme mit dem Rücken.','Ihre Freunde machen das auch.'], a:1},
    {t:'tf', q:'Person F macht heute nur einmal pro Woche Yoga.', a:false, e:'The person does it every day at home on the mat.'}
   ]},
 { id:'k8-hb2', buch:{b:'KB', t:'Aufgabe 8a bis c', note:'Kapitel 8, Conny und Sandra'}, title:'Hören 2: Was machen wir am Wochenende?', sit:'Conny ist sehr sportlich, Sandra nicht so. Die Freundinnen wollen zusammen etwas machen.',
   items:[
    {t:'tf', q:'Sandra macht im Moment viel Sport.', a:false, e:'Conny is the sporty one. Sandra is not in shape.'},
    {t:'mc', q:'Was denkt Sandra über Sport mit Conny?', o:['Conny ist viel sportlicher, das passt nicht.','Conny kommt immer zu spät.','Conny trainiert zu wenig.'], a:0},
    {t:'mc', q:'Was schlägt Sandra zuerst vor?', o:['joggen','ins Theater gehen','schwimmen'], a:1},
    {t:'mc', q:'Welche Idee hat Conny für das Wochenende?', o:['einen Klettergarten','eine Radtour','ein Fußballspiel'], a:0},
    {t:'mc', q:'Wann hat Sandra Zeit?', o:['am Samstag','am Sonntag','an beiden Tagen'], a:1},
    {t:'mc', q:'Was machen die zwei am Ende?', o:['nur ins Kino gehen','nur klettern','zuerst klettern, dann ins Kino gehen'], a:2}
   ]},
 { id:'k8-hb3', opt:true, buch:{b:'AB', t:'Übung 8b', note:'Kapitel 8, Telefonat Conny und Sandra'}, title:'Prüfung üben: Eine Verabredung am Telefon', sit:'Sandra ruft Conny an und muss etwas absagen. Achte auf Tage und Uhrzeiten.',
   items:[
    {t:'mc', q:'Was fällt am Donnerstag aus?', o:['das Schwimmen','der Kinoabend','das Klettern'], a:0},
    {t:'mc', q:'Warum hat Sandra am Donnerstag keine Zeit?', o:['Sie ist krank.','Sie besucht ihre Eltern.','Sie muss mit dem Chef nach Hannover.'], a:2},
    {t:'tf', q:'Conny ist am Samstagvormittag bei ihren Eltern.', a:true},
    {t:'mc', q:'Warum fahren sie nicht an den See?', o:['Es ist zu weit.','Vielleicht regnet es.','Der See ist geschlossen.'], a:1},
    {t:'mc', q:'Um wie viel Uhr treffen sie sich?', o:['um 2 Uhr','um 3 Uhr','um 4 Uhr'], a:1}
   ]},
 { id:'k8-hb4', opt:true, buch:{b:'AB', t:'Übung 2a', note:'Kapitel 8, Umfrage zum Sport'}, title:'Hören 4: Umfrage auf der Straße', sit:'Fünf Personen antworten auf die Frage: Welchen Sport machen Sie?',
   items:[
    {t:'mc', q:'Person 1: Wie kommt die Frau zur Arbeit?', o:['mit dem Rad','mit dem Bus','zu Fuß'], a:0},
    {t:'mc', q:'Person 2: Welchen Sport macht der Mann heute am meisten?', o:['Skateboard fahren','Fußball','Parkour'], a:2},
    {t:'mc', q:'Person 3: Wann geht der Mann joggen?', o:['vor der Arbeit','nach der Arbeit','nur im Urlaub'], a:1},
    {t:'tf', q:'Person 4 schwimmt gern im Schwimmbad.', a:false, e:'The person only swims in the sea on holiday and does not like swimming pools.'},
    {t:'mc', q:'Person 5: Was ist für den Mann beim Sport wichtig?', o:['Er muss Spaß machen.','Er muss billig sein.','Er muss anstrengend sein.'], a:0}
   ]}
],
diktat: { id:'k8-dik', s:[
 'Hast du Lust, am Samstag klettern zu gehen?',
 'Es regnet, deshalb bleiben wir zu Hause.',
 'Unsere Mannschaft hat leider verloren.',
 'Ich hole dich um drei Uhr ab.',
 'Trotzdem war der Ausflug sehr schön.',
 'Kannst du mir deinen Helm leihen?'
]},

lesen: [
 { id:'k8-l1', title:'Lesen 1: Fan-Kommentare', kind:'Internet · Kommentare zum Spiel', instr:'Lies die Kommentare zum Spiel. Wer schreibt was?',
   text:'FC Donau gegen SV Nordstadt, Endstand 2 : 3\n\nlena_volley: Was für ein Spiel! Bis zur 80. Minute haben wir 2 zu 0 geführt, und dann das! Ich bin total enttäuscht. Trotzdem: Danke an die Mannschaft, ihr habt super gekämpft. Nächste Woche gewinnen wir bestimmt!\n\nMax_P: Die Mannschaft trainiert zu wenig, deshalb verliert sie am Ende immer. Und das Ticket hat 38 Euro gekostet! Für so ein Spiel gebe ich kein Geld mehr aus. Beim nächsten Mal sehe ich mir das Spiel zu Hause an.\n\nAnil_S: Das war mein erster Besuch in einem deutschen Stadion, und ich bin begeistert! Die Fans haben von der ersten bis zur letzten Minute gesungen. Mein Kollege Jonas hat mir einen Schal geliehen und mir die Lieder erklärt. Ich verstehe jetzt, warum die Leute Fußball lieben. Hoffentlich bekomme ich bald wieder Karten!\n\nNordlicht77: Drei Tore in zehn Minuten, das war der schönste Tag in diesem Jahr! Sechs Stunden sind wir mit dem Bus gefahren, und es hat die ganze Zeit geregnet. Das war uns egal. Liebe Donau-Fans, ihr wart sehr nett zu uns. Viel Glück für die nächsten Spiele!',
   gloss:[['der Endstand','final score'],['führen','to be in the lead'],['kämpfen','to fight'],['ausgeben','to spend (money)'],['der Schal','scarf']],
   items:[
    {t:'mc', q:'Wer ist Fan vom SV Nordstadt?', o:['Max_P','Nordlicht77','lena_volley'], a:1, e:'Nordlicht77 is happy about the three goals and writes to the other side: *Liebe Donau-Fans*.'},
    {t:'mc', q:'Wie fühlt sich Lena?', o:['Sie ist enttäuscht, hat aber Hoffnung.','Sie ist wütend auf die Mannschaft.','Sie ist glücklich.'], a:0, e:'Lena writes: *Ich bin total enttäuscht.* But also: *Nächste Woche gewinnen wir bestimmt!* (We will surely win next week!)'},
    {t:'tf', q:'Max findet das Ticket zu teuer.', a:true, e:'Max writes: *Und das Ticket hat 38 Euro gekostet!* He does not want to spend money on this any more.'},
    {t:'tf', q:'Anil war schon oft im Stadion.', a:false, e:'It was his first time: *Das war mein erster Besuch in einem deutschen Stadion.*'},
    {t:'mc', q:'Was hat Jonas Anil geliehen?', o:['ein Trikot','ein Ticket','einen Schal'], a:2, e:'Anil writes: *Mein Kollege Jonas hat mir einen Schal geliehen.* (My colleague Jonas lent me a scarf.)'},
    {t:'tf', q:'Die Reise von den Nordstadt-Fans war kurz und trocken.', a:false, e:'It was long and wet: *Sechs Stunden sind wir mit dem Bus gefahren, und es hat die ganze Zeit geregnet.*'}
   ]},
 { id:'k8-l2', title:'Lesen 2: Ein Tag in Luzern', kind:'Reiseblog · Miras Ausflüge', instr:'Lies den Blog. Wähle die richtige Antwort.',
   text:'Letzten Samstag bin ich mit Lena nach Luzern gefahren. Um fünf Uhr hat mein Wecker geklingelt, viel zu früh für mich! Trotzdem war ich pünktlich am Bahnhof. Leider hatte der Zug in Zürich Verspätung, deshalb sind wir erst um halb zwölf in Luzern angekommen.\n\nZuerst haben wir die Kapellbrücke besucht. Sie ist aus Holz und fast 700 Jahre alt. Unter dem Dach hängen alte Bilder. Eine nette Frau hat uns die Geschichte von der Brücke erzählt: 1993 hat es dort ein großes Feuer gegeben, aber schon ein paar Monate später war die Brücke wieder offen.\n\nDann wollten wir mit der Bahn auf den Pilatus fahren. Oben lag aber dicker Nebel, und man konnte nichts sehen. Deshalb haben wir den Plan geändert und eine Schifffahrt auf dem See gemacht. Das war eine gute Entscheidung! Das Wasser war ganz blau, und Lena hat mir ein Stück Schweizer Schokolade geschenkt. Lecker!\n\nAm Nachmittag haben wir noch einen Geocache gesucht. Er war an der alten Stadtmauer versteckt, hinter einem Stein. Wir haben 40 Minuten gebraucht! Um 23 Uhr waren wir wieder zu Hause, müde, aber glücklich. Luzern ist teuer, trotzdem empfehle ich euch die Stadt. Nehmt einfach euer Essen mit, dann spart ihr viel Geld.',
   gloss:[['der Wecker','alarm clock'],['dicker Nebel','thick fog'],['die Schifffahrt','boat trip'],['die Stadtmauer','city wall'],['sparen','to save (money)']],
   items:[
    {t:'mc', q:'Warum sind sie erst um halb zwölf angekommen?', o:['Mira hat verschlafen.','Ein Zug war zu spät.','Sie haben den Bus verpasst.'], a:1, e:'The text says: *Leider hatte der Zug in Zürich Verspätung.* (Unfortunately the train was late in Zurich.)'},
    {t:'mc', q:'Was ist 1993 passiert?', o:['Die Brücke hat gebrannt.','Man hat die Brücke gebaut.','Man hat die Bilder gestohlen.'], a:0, e:'The text says: *1993 hat es dort ein großes Feuer gegeben.* (In 1993 there was a big fire.) *gebrannt* comes from *brennen*, to burn.'},
    {t:'tf', q:'Sie sind mit der Bahn auf den Pilatus gefahren.', a:false, e:'They changed their plan: *Deshalb haben wir eine Schifffahrt auf dem See gemacht.* (… a boat trip on the lake.)'},
    {t:'mc', q:'Wo war der Geocache?', o:['auf dem Schiff','unter der Brücke','hinter einem Stein'], a:2, e:'The text says: *Er war an der alten Stadtmauer versteckt, hinter einem Stein.* (… behind a stone.)'},
    {t:'mc', q:'Welchen Tipp gibt Mira?', o:['Man sollte Essen von zu Hause mitnehmen.','Man sollte im Restaurant essen.','Man sollte nicht nach Luzern fahren.'], a:0, e:'Look at the end: *Nehmt einfach euer Essen mit, dann spart ihr viel Geld.* (Just bring your own food.)'},
    {t:'tf', q:'Mira hat der Ausflug gefallen.', a:true, e:'At the end they are *müde, aber glücklich* (tired but happy), and Mira recommends the city.'}
   ]}
],

schreiben: [
 { id:'k8-w1', chk:[['\\b(deshalb|trotzdem|darum|deswegen)\\b','gi',2,'deshalb and trotzdem (two sentences)'],['\\b(bin|sind|haben|habe|hat|ist|war|waren)\\b','gi',3,'You tell it in the past (habe …, bin …, war)'],['\\b(zuerst|dann|danach|später|am Nachmittag|am Abend)\\b','gi',1,'What came first and what came next']], title:'Schreiben 1: Mein Ausflug', min:40,
   task:'Schreib einen Beitrag für einen Reiseblog über einen Ausflug (50 bis 70 Wörter).',
   points:['Wo warst du? Mit wem?','Was habt ihr zuerst gemacht, was danach?','Was war ein Problem? (deshalb / trotzdem)','Empfiehlst du den Ort? Warum?'],
   phrases:['Letzten Samstag bin ich mit … nach … gefahren.','Zuerst haben wir …','Danach sind wir …','Leider …, deshalb …','…, trotzdem war es schön.','Ich empfehle euch …, weil …'],
   model:'Letzten Samstag bin ich mit Jonas nach Regensburg gefahren. Zuerst haben wir den Dom besichtigt. Leider hat es stark geregnet, deshalb sind wir in ein Café gegangen. Dort hat Jonas mir einen Kuchen gekauft. Danach haben wir die alte Brücke gesehen. Am Ende waren wir ganz nass, trotzdem war es ein schöner Tag. Ich empfehle euch Regensburg, weil die Altstadt wirklich toll ist.' },
 { id:'k8-w2', chk:[['(leider|kann .*nicht|können .*nicht)','i',1,'You cancel politely'],['\\b(deshalb|weil|denn)\\b','gi',1,'The reason'],['(Vorschlag|Wollen wir|Hast du|Lust|Wie wäre|treffen)','i',1,'A new suggestion'],['\\b(Uhr|Montag|Dienstag|Mittwoch|Donnerstag|Freitag|Samstag|Sonntag)\\b','g',1,'A day or a time']], title:'Schreiben 2: Eine Nachricht an eine Freundin', min:20,
   task:'Wie in der Goethe-Prüfung A2, Schreiben Teil 1: Du wolltest heute mit deiner Freundin Lena schwimmen gehen, aber du kannst nicht. Schreib ihr eine Nachricht (20 bis 30 Wörter).',
   points:['Entschuldige dich: Du kannst heute nicht kommen.','Sag, warum.','Schlag einen anderen Tag und einen Treffpunkt vor.'],
   phrases:['Hallo Lena,','leider kann ich heute nicht …','Ich muss …, deshalb …','Wollen wir …?','Wir können uns … treffen.','Bis dann!'],
   model:'Hallo Lena,\nleider kann ich heute nicht schwimmen gehen, weil ich arbeiten muss. Wollen wir am Samstag gehen? Wir können uns um 14 Uhr am Schwimmbad treffen.\nBis dann! Mira' }
],

sprechen: [
 { id:'k8-s1', t:'shadow', title:'Nachsprechen: Fans und Freunde', lines:[
   'Tor! Eins zu null! Super!',
   'Schade, wir haben leider verloren.',
   'Hoffentlich gewinnen wir das nächste Spiel.',
   'Hast du am Samstag schon etwas vor?',
   'Wollen wir zusammen klettern gehen?',
   'Das ist eine gute Idee, aber am Samstag kann ich nicht.',
   'Es regnet, trotzdem gehe ich joggen.',
   'Kannst du mir deinen Schläger leihen?' ]},
 { id:'k8-s2', opt:true, t:'cards', title:'Partner-Spiel: Wem schenkst du was?', sit:'Zieh eine Karte und frag deinen Partner: „Was schenkst du …?“ Er oder sie antwortet: „Ich schenke meiner Mutter …“ Dann tauscht ihr.', theme:'Thema: Geschenke',
   words:['deiner Mutter?','deinem Bruder?','deiner Chefin?','deinen Nachbarn?','deinem besten Freund?','deiner Oma?','einem Baby?','deinem Lehrer?','einem Fußballfan?','deiner Kollegin?','deinem Vater?','mir?'],
   model:[['Was schenkst du deiner Mutter?','Ich schenke meiner Mutter einen Schal.'],['Was schenkst du einem Fußballfan?','Einem Fußballfan schenke ich zwei Karten für das Stadion.'],['Was schenkst du deinen Nachbarn?','Ich schenke ihnen einen Kuchen, weil sie immer nett sind.'],['Was schenkst du mir?','Dir schenke ich ein Eis, und zwar heute!']] },
 { id:'k8-s3', t:'role', title:'Rollenspiel: Gemeinsam etwas planen', sit:'Wie Goethe A2, Sprechen Teil 3: Ihr wollt am Wochenende zusammen etwas machen. Findet einen Termin und eine Aktivität. Person A ist sportlich, Person B nicht so.',
   a:{ who:'Person A: sportlich', tasks:['Schlag eine Sportart vor.','Du hast nur am Samstagnachmittag und am Sonntag Zeit. Sag das.','Reagiere auf den Vorschlag von Person B.','Macht Treffpunkt und Uhrzeit aus.'] },
   b:{ who:'Person B: nicht so sportlich', tasks:['Lehn den ersten Vorschlag freundlich ab und sag, warum.','Schlag etwas anderes vor.','Du musst am Samstag bis 16 Uhr arbeiten. Sag das.','Sag am Ende noch einmal, wann und wo ihr euch trefft.'] },
   phrases:['Wollen wir …?','Hast du Lust, … zu gehen?','Das ist eine gute Idee, aber …','Da kann ich leider nicht, weil …','Mir passt es besser am …','Was hältst du von …?','Einverstanden!','Dann treffen wir uns um … vor …'],
   model:[{s:'A', t:'Hallo! Wollen wir am Wochenende zusammen klettern gehen?'},{s:'B', t:'Klettern? Das ist mir zu anstrengend, und ich habe Angst vor der Höhe. Was hältst du von einem Spaziergang an der Donau?'},{s:'A', t:'Hm, das finde ich ein bisschen langweilig. Wir können auch mit dem Rad fahren.'},{s:'B', t:'Gut, eine kleine Radtour ist okay. Hast du am Samstag Zeit?'},{s:'A', t:'Ja, am Nachmittag. Passt es dir um 14 Uhr?'},{s:'B', t:'Da kann ich leider nicht, weil ich bis 16 Uhr arbeiten muss. Geht es auch am Sonntag?'},{s:'A', t:'Sonntag ist super. Dann treffen wir uns um elf Uhr vor dem Theater.'},{s:'B', t:'Einverstanden! Also, Sonntag, elf Uhr, vor dem Theater. Und danach gehen wir ein Eis essen!'}] },
 { id:'k8-s4', t:'talk', title:'Monolog: Eine Sehenswürdigkeit', sit:'Stell deinem Partner eine Sehenswürdigkeit aus deinem Land oder deiner Stadt vor (1 bis 2 Minuten).',
   points:['Wie heißt sie, und wo ist sie?','Wie sieht sie aus? Wie alt ist sie?','Was kann man dort machen?','Was ist deine Meinung? Empfiehlst du sie?'],
   model:'Ich möchte euch den Phewa-See in Pokhara vorstellen. Er liegt in der Mitte von Nepal, ungefähr 200 Kilometer von Kathmandu entfernt. Der See ist groß und ruhig, und im Wasser sieht man die weißen Berge. In der Mitte gibt es eine kleine Insel mit einem Tempel. Man kann ein Boot mieten und zum Tempel fahren. Viele Leute wandern auch auf den Berg am See, weil die Aussicht dort fantastisch ist. Im Herbst ist es ziemlich voll, trotzdem empfehle ich euch diese Zeit, denn das Wetter ist dann am besten.' }
],

aussprache: { id:'k8-aus', title:'r und l',
  groups:[ {label:'r', words:['rot','Reise','Ruhe','Brücke','trainieren','fahren','Regel','Rad']},
           {label:'l', words:['laut','leise','Ball','Spiel','klettern','Helm','Halle','Luzern']} ],
  tongue:'Lara rudert lieber langsam, Rolf rudert richtig rasant.',
  instr:'r oder l? Wähle den Buchstaben und sag das Wort dann laut.',
  items:[
   {t:'mc', q:'B_ücke (bridge)', o:['r','l'], a:0, e:'You hear the r from the throat: *Brücke*.'},
   {t:'mc', q:'He_m (helmet)', o:['r','l'], a:1, e:'The tip of your tongue touches the top, so it is l: *Helm*.'},
   {t:'mc', q:'_eise (quiet)', o:['r','l'], a:1, e:'With l it means quiet: *leise*. With r it is a journey: *Reise*.'},
   {t:'mc', q:'_eise (journey)', o:['r','l'], a:0, e:'With r it means journey: *Reise*. With l it means quiet: *leise*.'},
   {t:'mc', q:'Spo_t (sport)', o:['r','l'], a:0, e:'You write r, but you hardly hear it: *Sport*.'},
   {t:'mc', q:'k_ettern (to climb)', o:['r','l'], a:1, e:'The tip of your tongue touches the top, so it is l: *klettern*.'},
   {t:'mc', q:'Das „er“ in „Spieler“ klingt wie …', o:['ein kurzes a','ein starkes r','gar nicht'], a:0, e:'At the end of a word *‑er* sounds like a short a: *Spieler*.'},
   {t:'mc', q:'Wo entsteht das deutsche r in „rot“?', o:['im Hals','mit den Lippen','mit der Zungenspitze'], a:0, e:'At the start of a word the German r comes from the throat: *rot*.'}
  ]},

test: { id:'k8-test', items:[
 {t:'mc', q:'Unsere ___ hat 2 zu 1 gewonnen!', o:['Mannschaft','Zuschauer','Turnhalle'], a:0, e:'*die Mannschaft* is the team. *Zuschauer* are the people who watch, *Turnhalle* is the sports hall.', ea:'Our team won 2 to 1!'},
 {t:'gap', q:'Wir haben leider nicht gewonnen. Wir haben 0 zu 1 ___.', a:['verloren'], e:'The past of *verlieren* (to lose) is *hat verloren*.', why:{'verliert':'*verliert* is now. After *haben* you need the past form: *verloren*.'}, ea:'Unfortunately we didn’t win. We lost 0 to 1.'},
 {t:'mc', q:'Das Spiel endet 1 zu 1. Es ist ___.', o:['enttäuscht','unentschieden','begeistert'], a:1, e:'Both teams have the same number of goals. That is *unentschieden* (a draw).', ea:'The match ends 1 to 1. It is a draw.'},
 {t:'mc', q:'Leider bin ich krank. Ich muss unser Treffen ___.', o:['abholen','vorschlagen','absagen'], a:2, e:'You are ill, so you have to cancel the meeting: *absagen*. *vorschlagen* means to suggest.', ea:'Unfortunately I am ill. I have to cancel our meeting.'},
 {t:'gap', q:'Ich habe kein Auto. Kannst du mich um acht Uhr ___? (ab…)', a:['abholen'], e:'*jemanden abholen* means to pick somebody up: *Kannst du mich abholen?*', ea:'I don’t have a car. Can you pick me up at eight?'},
 {t:'mc', q:'Welches Wort passt nicht?', o:['Brücke','Turm','Schläger','Sehenswürdigkeit'], a:2, e:'*Brücke* (bridge), *Turm* (tower) and *Sehenswürdigkeit* (sight) are for tourists. *Schläger* is a racket.', ea:'Which word does not fit? bridge, tower, racket, sight'},
 {t:'mc', q:'Es regnet stark, ___ nehme ich einen Schirm mit.', o:['trotzdem','deshalb','weil'], a:1, e:'It is raining, so you take an umbrella. That is a normal result: *deshalb* (that’s why).', ea:'It is raining heavily, so I am taking an umbrella.'},
 {t:'gap', q:'Er ist verletzt, ___ spielt er heute mit.', a:['trotzdem'], e:'He is hurt, but he still plays. That is a surprise: *trotzdem* (still).', why:{'deshalb':'*deshalb* is for a normal result. Nobody plays because he is hurt, so it is *trotzdem*.'}, ea:'He is injured, but he is still playing today.'},
 {t:'mc', q:'Das Stadion ist weit weg, deshalb ___.', o:['wir fahren mit dem Bus','mit dem Bus wir fahren','fahren wir mit dem Bus'], a:2, e:'After *deshalb* comes the verb: *deshalb fahren wir*.', ea:'The stadium is far away, so we are going by bus.'},
 {t:'order', pre:'Ich habe viel gelernt,', w:'trotzdem war die Prüfung schwer', alt:['die Prüfung war trotzdem schwer'], e:'After *trotzdem* comes the verb: *trotzdem war die Prüfung schwer*.', ea:'I studied a lot, but the exam was still hard.'},
 {t:'gap', q:'Ich zeige mein___ Schwester die Stadt.', a:['er'], e:'Your sister gets to see something. She is in the Dativ, and *Schwester* is a die-word: *meiner*.', why:{'e':'*meine* is the normal form. The person who gets something is in the Dativ: *meiner*.'}, ea:'I show my sister the town.'},
 {t:'gap', q:'Wir schenken dem Trainer ein___ Ball.', a:['en'], e:'The ball is the thing you give. The thing is in the Akkusativ, and *Ball* is a der-word: *einen Ball*.', why:{'em':'*einem* is for the person who gets something. The ball is the thing, so it is *einen*.'}, ea:'We are giving the coach a ball.'},
 {t:'mc', q:'Der Lehrer erklärt ___ die Übung.', o:['den Schülern','die Schüler','der Schüler'], a:0, e:'The students get the explanation. They are in the Dativ, and in the plural that is *den Schülern*.', ea:'The teacher explains the exercise to the pupils.'},
 {t:'mc', q:'Kannst du ___ bitte helfen?', o:['mich','ich','mir'], a:2, e:'*helfen* (to help) always needs the Dativ. For *ich* that is *mir*.', ea:'Can you help me, please?'},
 {t:'gap', q:'Wo ist der Helm? – Ich habe ___ Jonas geliehen.', a:['ihn'], e:'*der Helm* is the thing you lent. For a der-word you say *ihn* (it).', why:{'es':'*es* is for das-words. *Helm* is a der-word, so it is *ihn*.', 'ihm':'*ihm* is for the person who gets something. The helmet is the thing, so it is *ihn*.'}, ea:'Where is the helmet? I lent it to Jonas.'},
 {t:'mc', q:'Gibst du mir das Buch? – Ja, ich gebe ___.', o:['dir es','es dir','es dich'], a:1, e:'Two short words: first the thing (*es*), then the person (*dir*).', ea:'Will you give me the book? Yes, I’ll give it to you.'},
 {t:'order', w:'Lena schenkt ihm eine Karte', alt:['Eine Karte schenkt ihm Lena','Ihm schenkt Lena eine Karte','Eine Karte schenkt Lena ihm'], e:'The short word (*ihm*) comes before the noun (*eine Karte*).', ea:'Lena gives him a card.'},
 {t:'mc', q:'Was macht man beim Geocaching?', o:['Man sucht mit dem Handy eine kleine Dose.','Man klettert auf einen Turm.','Man rudert auf einem See.'], a:0, e:'In geocaching other people hide a small box (*eine Dose*), and you look for it with your phone.', ea:'What do you do in geocaching? You use your phone to look for a hidden box.'},
 {t:'mc', q:'Welche Sehenswürdigkeit ist in Luzern?', o:['die Kapellbrücke','der Kölner Dom','das Brandenburger Tor'], a:0, e:'*die Kapellbrücke* is an old wooden bridge in Lucerne (*Luzern*) in Switzerland. The other two are in Germany.', ea:'Which sight is in Lucerne? The Chapel Bridge.'},
 {t:'mc', q:'Wie klingt „-er“ in „Trainer“ am Ende?', o:['wie ein starkes r','wie ein l','wie ein kurzes a'], a:2, e:'At the end of a word *‑er* sounds like a short a: *Trainer*.', ea:'What does “-er” sound like at the end of “Trainer”? Like a short a.'}
]}
};

window.KAP[8].core = ['k8-001','k8-003','k8-004','k8-005','k8-006','k8-007','k8-008','k8-012','k8-016','k8-017','k8-019',
  'k8-020','k8-021','k8-022','k8-023','k8-025','k8-026','k8-030','k8-031','k8-032','k8-033',
  'k8-035','k8-036','k8-037','k8-038','k8-039','k8-040','k8-041','k8-042','k8-043','k8-044','k8-045','k8-046','k8-047','k8-048','k8-050','k8-051','k8-052'];
