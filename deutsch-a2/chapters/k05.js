/* Kapitel 5: Was machen Sie beruflich? Original material written for this site. */
(window.KAP = window.KAP || {})[5] = {
n: 5, title: 'Was machen Sie beruflich?', en: 'What do you do for a living?', hours: 10,
intro: "Was machst du beruflich? In diesem Kapitel sprichst du über deine Arbeit und deinen Traumberuf. Du kaufst eine Fahrkarte und telefonierst im Büro. Das brauchst du in Deutschland sehr oft.",
goals: [
 ['meinen Beruf und meine Arbeit beschreiben', 'describe my job and my work'],
 ['eine Person vorstellen: Sie ist eine sehr gute Ärztin.', 'introduce a person: She is a very good doctor.'],
 ['über Berufswünsche sprechen: Ich möchte … werden.', 'talk about career wishes: I want to become …'],
 ['eine Fahrkarte am Schalter kaufen', 'buy a ticket at the counter'],
 ['über Freizeitangebote sprechen und etwas vorschlagen', 'talk about things to do in your free time and suggest something'],
 ['am Telefon: jemanden sprechen wollen, etwas ausrichten', 'on the phone: ask for someone, leave a message'],
 ['Stellenanzeigen verstehen', 'understand job adverts'],
 ['Dinge genauer beschreiben: ein neuer Job, eine gute Stelle', 'describe things more exactly: a new job, a good position'],
 ['m und n deutlich aussprechen', 'pronounce m and n clearly']
],
culture: { t: "Mit der Bahn und im Büro", e: "By train and at the office", p: [
 [
  ["Fahrkarten kauft man heute meistens in der App oder im Internet.","Today people usually buy tickets in the app or on the internet."],
  ["Du kaufst die Fahrkarte früh?","You buy the ticket early?"],
  ["Dann bekommst du oft einen Sparpreis.","Then you often get a Sparpreis (cheaper ticket)."],
  ["Du musst dann aber genau diesen Zug nehmen.","But then you have to take exactly that train."],
  ["Mit der BahnCard sind die Fahrkarten ein Jahr lang billiger.","With the BahnCard the tickets are cheaper for a year."],
  ["Für Busse, Straßenbahnen und Regionalzüge gibt es das Deutschlandticket.","For buses, trams and regional trains there is the Deutschlandticket."],
  ["Man bezahlt es jeden Monat und kann damit in ganz Deutschland fahren.","You pay for it every month and can travel all over Germany with it."],
  ["Im ICE darf man es aber nicht benutzen.","But you can’t use it on the ICE."]
 ],
 [
  ["In vielen Büros kann man zwischen 7 und 9 Uhr anfangen.","In many offices you can start between 7 and 9 am."],
  ["Das heißt „Gleitzeit“.","That is called “Gleitzeit” (flexible hours)."],
  ["Viele Leute arbeiten auch ein paar Tage pro Woche zu Hause, im „Homeoffice“.","Many people also work at home for a few days a week, in the “Homeoffice”."],
  ["Viele Studierende arbeiten als Werkstudentin oder Werkstudent.","Many students work as a Werkstudent (a job next to their studies)."],
  ["Im Semester sind das normalerweise nicht mehr als 20 Stunden pro Woche.","During the semester that is normally not more than 20 hours a week."]
 ]
] },

vocab: [
 // Berufe
 {id:'k5-001', de:'der Beruf', pl:'die Berufe', en:'profession, occupation', ex:'Was sind Sie von Beruf?', g:'Berufe'},
 {id:'k5-002', de:'beruflich', en:'professional(ly), for work', ex:'Was machen Sie beruflich?', g:'Berufe'},
 {id:'k5-003', de:'der Traumberuf', pl:'die Traumberufe', en:'dream job', ex:'Mein Traumberuf ist Pilotin.', g:'Berufe'},
 {id:'k5-004', de:'der Bankkaufmann / die Bankkauffrau', pl:'die Bankkaufleute', en:'bank clerk', ex:'Frau Lingen ist Bankkauffrau.', g:'Berufe'},
 {id:'k5-005', de:'der Friseur / die Friseurin', pl:'die Friseure', en:'hairdresser', ex:'Die Friseurin schneidet mir die Haare.', g:'Berufe'},
 {id:'k5-006', de:'der Mechaniker / die Mechanikerin', pl:'die Mechaniker', en:'mechanic', ex:'Der Mechaniker repariert das Auto.', g:'Berufe'},
 {id:'k5-007', de:'der Ingenieur / die Ingenieurin', pl:'die Ingenieure', en:'engineer', ex:'Jonas möchte Ingenieur werden.', g:'Berufe'},
 {id:'k5-008', de:'der Programmierer / die Programmiererin', pl:'die Programmierer', en:'programmer', ex:'Programmierer arbeiten oft im Homeoffice.', g:'Berufe'},
 {id:'k5-009', de:'der Krankenpfleger / die Krankenpflegerin', pl:'die Krankenpfleger', en:'nurse', ex:'Krankenpfleger arbeiten oft nachts.', g:'Berufe'},
 {id:'k5-010', de:'der Verkäufer / die Verkäuferin', pl:'die Verkäufer', en:'salesperson, shop assistant', ex:'Die Verkäuferin ist sehr freundlich.', g:'Berufe'},
 {id:'k5-011', de:'der Koch / die Köchin', pl:'die Köche', en:'cook, chef', ex:'Mein Bruder ist Koch in einem Hotel.', g:'Berufe'},
 {id:'k5-012', de:'der Bote / die Botin', pl:'die Boten', en:'courier, messenger', ex:'Der Fahrradbote fährt jeden Tag 80 Kilometer.', g:'Berufe'},
 {id:'k5-013', de:'der Werkstudent / die Werkstudentin', pl:'die Werkstudenten', en:'working student', ex:'Anil arbeitet als Werkstudent bei einer IT-Firma.', g:'Berufe'},
 {id:'k5-014', de:'der Chef / die Chefin', pl:'die Chefs', en:'boss', ex:'Meine Chefin ist heute nicht im Büro.', g:'Berufe'},
 {id:'k5-015', de:'der Kunde / die Kundin', pl:'die Kunden', en:'customer, client', ex:'Ein wichtiger Kunde kommt heute.', g:'Berufe'},
 {id:'k5-016', de:'selbstständig', en:'self-employed', ex:'Mein Onkel hat ein kleines Restaurant. Er ist seit zehn Jahren selbstständig.', g:'Berufe'},
 // Arbeit
 {id:'k5-017', de:'die Arbeit', pl:'die Arbeiten', en:'work (the activity / the workplace)', ex:'Die Arbeit macht mir Spaß.', g:'Arbeit'},
 {id:'k5-018', de:'die Stelle', pl:'die Stellen', en:'position, job opening', ex:'Ist die Stelle noch frei?', g:'Arbeit'},
 {id:'k5-019', de:'sich bewerben (um + Akk.)', f:'er bewirbt sich, hat sich beworben', en:'to apply (for)', ex:'Ich bewerbe mich um eine Stelle als Werkstudent.', g:'Arbeit'},
 {id:'k5-020', de:'die Bewerbung', pl:'die Bewerbungen', en:'application', ex:'Ich habe fünf Bewerbungen geschrieben.', g:'Arbeit'},
 {id:'k5-021', de:'das Vorstellungsgespräch', pl:'die Vorstellungsgespräche', en:'job interview', ex:'Morgen habe ich ein Vorstellungsgespräch.', g:'Arbeit'},
 {id:'k5-022', de:'die Erfahrung', pl:'die Erfahrungen', en:'experience', ex:'Haben Sie Erfahrung mit Excel?', g:'Arbeit'},
 {id:'k5-023', de:'verdienen', f:'hat verdient', en:'to earn', ex:'Als Fahrradbote verdient man nicht viel.', g:'Arbeit'},
 {id:'k5-024', de:'das Gehalt', pl:'die Gehälter', en:'salary', ex:'Das Gehalt ist gut.', g:'Arbeit'},
 {id:'k5-025', de:'Vollzeit', en:'full-time', ex:'Nach dem Studium möchte ich Vollzeit arbeiten.', g:'Arbeit'},
 {id:'k5-026', de:'Teilzeit', en:'part-time', ex:'Sie arbeitet Teilzeit, 25 Stunden pro Woche.', g:'Arbeit'},
 {id:'k5-027', de:'die Schicht', pl:'die Schichten', en:'shift', ex:'Heute habe ich Frühschicht.', g:'Arbeit'},
 {id:'k5-028', de:'der Feierabend', en:'end of the working day', ex:'Endlich Feierabend!', g:'Arbeit'},
 {id:'k5-029', de:'das Homeoffice', en:'working from home', ex:'Freitags arbeite ich im Homeoffice.', g:'Arbeit'},
 {id:'k5-030', de:'die Besprechung', pl:'die Besprechungen', en:'meeting', ex:'Die Besprechung beginnt um zehn.', g:'Arbeit'},
 {id:'k5-031', de:'die Präsentation', pl:'die Präsentationen', en:'presentation', ex:'Ich muss noch die Präsentation vorbereiten.', g:'Arbeit'},
 {id:'k5-032', de:'vorbereiten', f:'hat vorbereitet', en:'to prepare', ex:'Hast du alles vorbereitet?', g:'Arbeit'},
 {id:'k5-033', de:'reparieren', f:'hat repariert', en:'to repair', ex:'Kannst du meinen Computer reparieren?', g:'Arbeit'},
 {id:'k5-034', de:'beraten', f:'er berät, hat beraten', en:'to advise', ex:'Sie berät die Kunden in der Bank.', g:'Arbeit'},
 {id:'k5-035', de:'das Werkzeug', pl:'die Werkzeuge', en:'tool(s)', ex:'Der Mechaniker braucht sein Werkzeug.', g:'Arbeit'},
 {id:'k5-036', de:'wechseln', f:'hat gewechselt', en:'to change (job, money), to switch', ex:'Viele Menschen wechseln ihren Beruf.', g:'Arbeit'},
 {id:'k5-037', de:'zufrieden (mit + Dat.)', en:'satisfied (with)', ex:'Bist du mit deiner Arbeit zufrieden?', g:'Arbeit'},
 // Mit der Bahn
 {id:'k5-038', de:'die Fahrkarte', pl:'die Fahrkarten', en:'ticket (bus, train)', ex:'Zwei Fahrkarten nach Wiesbaden, bitte.', g:'Mit der Bahn'},
 {id:'k5-039', de:'hin und zurück', en:'return (there and back)', ex:'Einfach oder hin und zurück?', g:'Mit der Bahn'},
 {id:'k5-040', de:'einfach', en:'one-way; simple', ex:'Einmal einfach nach München, bitte.', g:'Mit der Bahn'},
 {id:'k5-041', de:'umsteigen', f:'ist umgestiegen', en:'to change (trains, buses)', ex:'Sie müssen in Mannheim umsteigen.', g:'Mit der Bahn'},
 {id:'k5-042', de:'das Gleis', pl:'die Gleise', en:'platform, track', ex:'Der Zug fährt von Gleis 5 ab.', g:'Mit der Bahn'},
 {id:'k5-043', de:'die Abfahrt', pl:'die Abfahrten', en:'departure', ex:'Abfahrt ist um 9.37 Uhr.', g:'Mit der Bahn'},
 {id:'k5-044', de:'die Ankunft', pl:'die Ankünfte', en:'arrival', ex:'Ankunft in Wiesbaden: 11.33 Uhr.', g:'Mit der Bahn'},
 {id:'k5-045', de:'ankommen', f:'ist angekommen', en:'to arrive', ex:'Wann kommen wir in Wiesbaden an?', g:'Mit der Bahn'},
 {id:'k5-046', de:'die Verspätung', pl:'die Verspätungen', en:'delay', ex:'Der Zug hat zehn Minuten Verspätung.', g:'Mit der Bahn'},
 {id:'k5-047', de:'verpassen', f:'hat verpasst', en:'to miss (a train)', ex:'Wir dürfen den Zug nicht verpassen!', g:'Mit der Bahn'},
 {id:'k5-048', de:'reservieren', f:'hat reserviert', en:'to reserve, to book', ex:'Möchten Sie einen Platz reservieren?', g:'Mit der Bahn'},
 {id:'k5-049', de:'der Platz', pl:'die Plätze', en:'seat; place', ex:'Ist dieser Platz noch frei?', g:'Mit der Bahn'},
 {id:'k5-050', de:'das Abteil', pl:'die Abteile', en:'compartment', ex:'Im Abteil sitzen nur sechs Personen.', g:'Mit der Bahn'},
 {id:'k5-051', de:'der Großraumwagen', pl:'die Großraumwagen', en:'open-plan carriage', ex:'Im Großraumwagen ist es oft laut.', g:'Mit der Bahn'},
 {id:'k5-052', de:'am Fenster / am Gang', en:'by the window / on the aisle', ex:'Am liebsten sitze ich am Fenster.', g:'Mit der Bahn'},
 {id:'k5-053', de:'die Klasse', pl:'die Klassen', en:'class (1st / 2nd class on a train)', ex:'Wir fahren in der zweiten Klasse.', g:'Mit der Bahn'},
 {id:'k5-054', de:'das Reisezentrum', pl:'die Reisezentren', en:'travel centre (ticket office)', ex:'Im Reisezentrum stehen nur zwei Leute.', g:'Mit der Bahn'},
 // Am Telefon
 {id:'k5-055', de:'anrufen', f:'hat angerufen', en:'to call (on the phone)', ex:'Ich rufe dich heute Abend an.', g:'Am Telefon'},
 {id:'k5-056', de:'zurückrufen', f:'hat zurückgerufen', en:'to call back', ex:'Kann Herr Weis mich zurückrufen?', g:'Am Telefon'},
 {id:'k5-057', de:'verbinden', f:'hat verbunden', en:'to put through (on the phone)', ex:'Einen Moment, ich verbinde.', g:'Am Telefon'},
 {id:'k5-058', de:'ausrichten', f:'hat ausgerichtet', en:'to pass on (a message)', ex:'Kann ich etwas ausrichten?', g:'Am Telefon'},
 {id:'k5-059', de:'erreichen', f:'hat erreicht', en:'to reach (someone)', ex:'Sie können mich bis 17 Uhr erreichen.', g:'Am Telefon'},
 {id:'k5-060', de:'die Durchwahl', pl:'die Durchwahlen', en:'direct dial (extension)', ex:'Die Durchwahl ist 509.', g:'Am Telefon'},
 {id:'k5-061', de:'die Nachricht', pl:'die Nachrichten', en:'message; (pl.) the news', ex:'Ich habe dir eine Nachricht geschrieben.', g:'Am Telefon'},
 {id:'k5-062', de:'am Apparat', en:'speaking (on the phone)', ex:'Firma Scholz, Maria Scholz am Apparat.', g:'Am Telefon'},
 {id:'k5-063', de:'Auf Wiederhören!', en:'Goodbye! (on the phone)', ex:'Vielen Dank. Auf Wiederhören!', g:'Am Telefon'},
 {id:'k5-064', de:'buchstabieren', f:'hat buchstabiert', en:'to spell', ex:'Können Sie Ihren Namen bitte buchstabieren?', g:'Am Telefon'},
 {id:'k5-065', de:'wiederholen', f:'hat wiederholt', en:'to repeat', ex:'Ich wiederhole: 0162 901 301.', g:'Am Telefon'},
 {id:'k5-066', de:'werden', f:'er wird, ist geworden', en:'to become, to get', ex:'Es wird schon dunkel.', g:'Arbeit'}
],

grammar: [
 { id:'k5-g1', title:'ein neuer Job, eine neue Stelle', instr:'Ergänze die Endung: -e, -en, -er oder -es?',
   
  items:[
    {t:'gap', q:'Frau Lingen ist eine freundlich___ Bankkauffrau.', a:['e'], e:'*Bankkauffrau* is a die-word. After *eine* the ending is *‑e*: *eine freundliche Bankkauffrau*.', why:{'en':'You need *‑en* after *einer*: *mit einer freundlichen Bankkauffrau*. After *eine* it is *‑e*.', 'er':'*‑er* is for der-words: *ein freundlicher Mann*. After *eine* it is *‑e*.'}},
    {t:'gap', q:'Das ist ein interessant___ Beruf.', a:['er'], e:'*Beruf* is a der-word. *ein* does not show it, so the next word gets *‑er*: *ein interessanter Beruf*.', why:{'e':'You need *‑e* after *der*: *der interessante Beruf*. After *ein* it is *‑er*.', 'en':'You need *‑en* after *einen*: *Ich habe einen interessanten Beruf.* After *ein* it is *‑er*.'}},
    {t:'gap', q:'Ich suche einen neu___ Job.', a:['en'], e:'After *einen* the ending is always *‑en*: *einen neuen Job*.', why:{'er':'You need *‑er* after *ein*: *Das ist ein neuer Job.* After *einen* it is *‑en*.', 'e':'The ending *‑e* never comes after *einen*. It is always *‑en*: *neuen*.'}},
    {t:'gap', q:'Sie hat ein groß___ Büro.', a:['es'], e:'*Büro* is a das-word. *ein* does not show it, so the next word gets *‑es*: *ein großes Büro*.', why:{'e':'You need *‑e* after *das*: *das große Büro*. After *ein* it is *‑es*.', 'en':'You need *‑en* after *einem*: *in einem großen Büro*. After *ein* it is *‑es*.'}},
    {t:'gap', q:'Er arbeitet mit einem alt___ Computer.', a:['en'], e:'After *einem* the ending is always *‑en*: *mit einem alten Computer*.', why:{'em':'*einem* has *‑em* already. The next word gets *‑en*: *alten*.', 'er':'You need *‑er* after *ein*: *ein alter Computer*. After *einem* it is *‑en*.', 'e':'The ending *‑e* never comes after *einem*. It is always *‑en*: *alten*.'}},
    {t:'mc', q:'Mein ___ Kollege kommt aus Pokhara.', o:['neue','neuer','neuen'], a:1, e:'*Kollege* is a der-word. *mein* does not show it, so the next word gets *‑er*: *mein neuer Kollege*.'},
    {t:'mc', q:'Wir haben keine ___ Ideen.', o:['gute','guten','guter'], a:1, e:'*Ideen* is plural. After *keine* and *meine* in the plural the ending is *‑en*: *keine guten Ideen*.'},
    {t:'order', w:'Anil hat einen interessanten Job in Ingolstadt', alt:['Anil hat in Ingolstadt einen interessanten Job'], e:'First Anil, then the verb *hat*. After *einen* the ending is *‑en*: *einen interessanten Job*.'}
  ], more:[
    {t:'gap', q:'Ein gut___ Mechaniker ist schwer zu finden.', a:['er'], e:'*Mechaniker* is a der-word. *ein* does not show it, so the next word gets *‑er*: *ein guter Mechaniker*.', why:{'e':'You need *‑e* after *der*: *der gute Mechaniker*. After *ein* it is *‑er*.', 'en':'You need *‑en* after *einen*: *einen guten Mechaniker*. After *ein* it is *‑er*.'}},
    {t:'gap', q:'Wir wohnen in einer klein___ Wohnung.', a:['en'], e:'After *in einer* the ending is always *‑en*: *in einer kleinen Wohnung*.', why:{'e':'You need *‑e* after *eine*: *eine kleine Wohnung*. After *einer* it is *‑en*.'}},
    {t:'gap', q:'Das ist mein neu___ Handy.', a:['es'], e:'*Handy* is a das-word. *mein* does not show it, so the next word gets *‑es*: *mein neues Handy*.', why:{'e':'You need *‑e* after *das*: *das neue Handy*. After *mein* it is *‑es*.'}},
    {t:'mc', q:'Sie arbeitet bei ___ Firma in München.', o:['einer großen','eine große','einem großen'], a:0, e:'*bei* needs the Dativ. *die Firma* becomes *einer Firma*, and the ending is *‑en*: *einer großen Firma*.'},
    {t:'gap', q:'Ich habe einen neu___ Kollegen aus Pokhara.', a:['en'], e:'After *einen* the ending is always *‑en*: *einen neuen Kollegen*.', why:{'er':'You need *‑er* after *ein*: *ein neuer Kollege*. After *einen* it is *‑en*.', 'e':'The ending *‑e* never comes after *einen*. It is always *‑en*: *neuen*.'}},
    {t:'gap', q:'Der neu___ Kollege kommt aus Pokhara.', a:['e'], e:'*der* shows the word already. So the next word only gets *‑e*: *der neue Kollege*.', why:{'er':'You need *‑er* after *ein*: *ein neuer Kollege*. After *der* it is *‑e*.'}},
    {t:'gap', q:'Das ist ein schön___ Büro.', a:['es'], e:'*Büro* is a das-word. *ein* does not show it, so the next word gets *‑es*: *ein schönes Büro*.', why:{'e':'You need *‑e* after *das*: *das schöne Büro*. After *ein* it is *‑es*.'}},
    {t:'gap', q:'Das schön___ Büro ist im dritten Stock.', a:['e'], e:'*das* shows the word already. So the next word only gets *‑e*: *das schöne Büro*.', why:{'es':'You need *‑es* after *ein*: *ein schönes Büro*. After *das* it is *‑e*.'}},
    {t:'gap', q:'Sie arbeitet in einem groß___ Krankenhaus.', a:['en'], e:'After *in einem* the ending is always *‑en*: *in einem großen Krankenhaus*.', why:{'es':'You need *‑es* after *ein*: *ein großes Krankenhaus*. After *einem* it is *‑en*.', 'em':'*einem* has *‑em* already. The next word gets *‑en*: *großen*.'}},
    {t:'gap', q:'Wir suchen eine freundlich___ Verkäuferin.', a:['e'], e:'After *eine* the ending is always *‑e*: *eine freundliche Verkäuferin*.', why:{'en':'You need *‑en* after *einer*: *mit einer freundlichen Verkäuferin*. After *eine* it is *‑e*.'}},
    {t:'gap', q:'Gut___ Mechaniker sind schwer zu finden.', a:['e'], e:'*Mechaniker* is plural here, and there is no small word before *gute*. Then the ending is *‑e*.', why:{'en':'You need *‑en* after *die*, *keine* or *meine*: *die guten Mechaniker*. Without them it is *‑e*.'}},
    {t:'gap', q:'Ich habe keine gut___ Ideen für die Präsentation.', a:['en'], e:'*Ideen* is plural. After *keine* in the plural the ending is *‑en*: *keine guten Ideen*.', why:{'e':'You need *‑e* without a small word: *gute Ideen*. After *keine* it is *‑en*.'}},
    {t:'gap', q:'Mit meinem alt___ Laptop kann ich nicht arbeiten.', a:['en'], e:'After *mit meinem* the ending is always *‑en*: *mit meinem alten Laptop*.', why:{'e':'The ending *‑e* never comes after *meinem*. It is always *‑en*: *alten*.', 'er':'You need *‑er* after *mein*: *mein alter Laptop*. After *meinem* it is *‑en*.'}},
    {t:'gap', q:'Der Chef spricht mit den neu___ Werkstudenten.', a:['en'], e:'After *mit den* the ending is always *‑en*: *mit den neuen Werkstudenten*.', why:{'e':'The ending *‑e* never comes after *den*. It is always *‑en*: *neuen*.'}},
    {t:'mc', q:'Jonas hat in der Nachtschicht ___ Gehalt.', o:['ein gutes','ein guter','ein gute'], a:0, e:'*Gehalt* (salary) is a das-word. After *ein* the ending is *‑es*: *ein gutes Gehalt*.'},
    {t:'mc', q:'Ich arbeite für ___ Chefin.', o:['eine nette','einer netten','ein netter'], a:0, e:'*für* needs the Akkusativ. *eine* stays the same, and the ending is *‑e*: *eine nette Chefin*.'},
    {t:'mc', q:'Hast du ___ Bewerbung schon abgeschickt?', o:['deine neue','deiner neuen','deinen neuen'], a:0, e:'*Bewerbung* is a die-word. *deine* stays the same here, and the ending is *‑e*: *deine neue Bewerbung*.'},
    {t:'mc', q:'Das ist der Laptop von ___ Kollegin.', o:['meiner neuen','meine neue','meinem neuen'], a:0, e:'*von* needs the Dativ. *meine* becomes *meiner*, and the ending is *‑en*: *meiner neuen Kollegin*.'},
    {t:'order', w:'Anil hat einen kleinen Schreibtisch am Fenster', alt:['Anil hat am Fenster einen kleinen Schreibtisch'], e:'First Anil, then the verb *hat*. After *einen* the ending is *‑en*: *einen kleinen Schreibtisch*.'}
  ]},
 { id:'k5-g2', title:'ohne und mit', instr:'Ergänze das kleine Wort.',
   
  items:[
    {t:'gap', q:'Ich fahre jeden Tag mit ___ Fahrrad zur Arbeit. (das)', a:['dem'], e:'*mit* always needs the Dativ. *das Fahrrad* becomes *dem Fahrrad*.', why:{'das':'*das* is the normal form. After *mit* it becomes *dem*.', 'den':'After *mit* you say *den* only in the plural. *das Fahrrad* becomes *dem Fahrrad*.'}},
    {t:'gap', q:'Ohne ___ Laptop kann ich nicht arbeiten. (mein)', a:['meinen'], e:'*ohne* always needs the Akkusativ. *Laptop* is a der-word, so *mein* becomes *meinen*.', why:{'meinem':'You say *mit meinem Laptop*, but *ohne meinen Laptop*.', 'mein':'*Laptop* is a der-word. After *ohne* it needs an ending: *meinen*.'}},
    {t:'gap', q:'Sie telefoniert mit ___ Kundin. (eine)', a:['einer'], e:'*mit* always needs the Dativ. *eine Kundin* becomes *einer Kundin*.', why:{'eine':'*eine* is the normal form. After *mit* it becomes *einer*.', 'einem':'*einem* goes with der-words and das-words. *Kundin* is a die-word, so it is *einer*.'}},
    {t:'mc', q:'Er geht nie ohne ___ Kaffee ins Büro.', o:['einen','einem','ein'], a:0, e:'*ohne* always needs the Akkusativ. *Kaffee* is a der-word, so *ein* becomes *einen*.'},
    {t:'mc', q:'Ich arbeite gern mit ___ Kollegen zusammen.', o:['meine','meinen','meiner'], a:1, e:'*mit* always needs the Dativ. *Kollegen* is plural, so *meine* becomes *meinen*.'},
    {t:'gap', q:'Wir fahren mit ___ Bahn nach Wiesbaden. (die)', a:['der'], e:'*mit* always needs the Dativ. *die Bahn* becomes *der Bahn*.', why:{'die':'*die* is the normal form. After *mit* it becomes *der*.', 'dem':'*dem* goes with der-words and das-words. *Bahn* is a die-word, so it is *der*.'}},
    {t:'mc', q:'Ein Mechaniker ohne ___ Werkzeug? Unmöglich!', o:['sein','seinem','seinen'], a:0, e:'*Werkzeug* (tools) is a das-word. After *ohne* it stays the same: *ohne sein Werkzeug*.'},
    {t:'order', w:'Ich fahre mit einem alten Fahrrad zur Uni', alt:['Ich fahre zur Uni mit einem alten Fahrrad'], e:'*Ich fahre* comes first. After *mit einem* the ending is *‑en*: *mit einem alten Fahrrad*.'}
  ], more:[
    {t:'gap', q:'Ohne ___ Fahrkarte darf man nicht in den Zug. (eine)', a:['eine'], e:'*ohne* needs the Akkusativ. *Fahrkarte* is a die-word, so *eine* stays *eine*.', why:{'einer':'You say *mit einer Fahrkarte*, but *ohne eine Fahrkarte*.'}},
    {t:'gap', q:'Er spricht mit ___ Chef. (sein)', a:['seinem'], e:'*mit* always needs the Dativ. *Chef* is a der-word, so *sein* becomes *seinem*.', why:{'seinen':'You say *ohne seinen Chef*, but *mit seinem Chef*.', 'seiner':'*seiner* goes with die-words. *Chef* is a der-word, so it is *seinem*.'}},
    {t:'mc', q:'Kaffee mit oder ohne ___?', o:['Milch','der Milch','einer Milch'], a:0, e:'With food and drinks you often don’t need a small word at all: *Kaffee mit Milch*.'},
    {t:'gap', q:'Ich wohne mit zwei nett___ Studenten zusammen.', a:['en'], e:'*mit* needs the Dativ. In the plural the ending is always *‑en*: *mit zwei netten Studenten*.', why:{'e':'You need *‑e* in *Das sind zwei nette Studenten.* After *mit* it is *‑en*.'}}
  ]},
 { id:'k5-g3', title:'Das Verb werden', instr:'Ergänze die richtige Form von „werden“.',
   
  items:[
    {t:'gap', q:'Was ___ du nach dem Studium? (werden)', a:['wirst'], e:'For *du* you say *wirst*. The e changes to i: *du wirst*, *er wird*.', why:{'werdest':'The e changes to i, and the d is gone: *du wirst*.', 'wird':'*wird* goes with *er*, *sie* and *es*. For *du* it is *wirst*.'}},
    {t:'gap', q:'Im Winter ___ es früh dunkel. (werden)', a:['wird'], e:'For *es* you say *wird*: *Es wird dunkel.* (It is getting dark.)', why:{'werdet':'*werdet* goes with *ihr*. For *es* it is *wird*.', 'wirst':'*wirst* goes with *du*. For *es* it is *wird*.'}},
    {t:'gap', q:'Ich möchte Programmierer ___. (werden)', a:['werden'], e:'After *möchte* the second verb goes to the end in the basic form: *werden*.'},
    {t:'gap', q:'Wir ___ immer besser in Deutsch. (werden)', a:['werden'], e:'For *wir* you say *werden*: *Wir werden besser.* (We are getting better.)', why:{'werdet':'*werdet* goes with *ihr*. For *wir* it is *werden*.'}},
    {t:'mc', q:'Ravi ist Ingenieur ___.', o:['geworden','gewordet','geworden sein'], a:0, e:'The past of *werden* is *ist geworden* (became).'},
    {t:'mc', q:'Sie ___ nächste Woche 25.', o:['wird','werdet','wirst'], a:0, e:'For *sie* (she) you say *wird*. *Sie wird 25* means that she is turning 25.'},
    {t:'mc', q:'Ich ___ jeden Monat mein Gehalt.', o:['werde','bekomme','wird'], a:1, e:'Your salary comes to you every month. To get something is *bekommen*, not *werden*.'},
    {t:'order', w:'Meine Schwester ist Krankenpflegerin geworden', e:'First *Meine Schwester*, then *ist*. *geworden* goes to the end.'}
  ], more:[
    {t:'gap', q:'Ihr ___ bestimmt gute Kollegen. (werden)', a:['werdet'], e:'For *ihr* you say *werdet*.', why:{'werden':'*werden* goes with *wir* and *sie* (they). For *ihr* it is *werdet*.', 'wird':'*wird* goes with *er*, *sie* and *es*. For *ihr* it is *werdet*.'}},
    {t:'gap', q:'Er ___ nervös, wenn er telefonieren muss. (werden)', a:['wird'], e:'For *er* you say *wird*: *Er wird nervös.* (He gets nervous.)', why:{'werdet':'*werdet* goes with *ihr*. For *er* it is *wird*.', 'wirst':'*wirst* goes with *du*. For *er* it is *wird*.'}},
    {t:'mc', q:'Mein Traum: Ich ___ Pilotin.', o:['werde','bekomme','wird'], a:0, e:'You want to become a pilot, so you say *werde*. *bekommen* means to get something.'},
    {t:'gap', q:'Das Wetter ist schön ___. (werden: past)', a:['geworden'], e:'The past of *werden* is *geworden*: *Das Wetter ist schön geworden.* (The weather has turned nice.)', why:{'gewordet':'*werden* does not take *‑t* in the past. The form is *geworden*.', 'worden':'The *ge* is missing: *geworden*.'}},
    {t:'gap', q:'Jonas ___ nach der Ausbildung Mechatroniker geworden. (haben oder sein?)', a:['ist'], e:'*werden* uses *sein* in the past: *er ist geworden* (he became).', why:{'hat':'*werden* never uses *haben* in the past. You say *er ist geworden*.'}},
    {t:'gap', q:'Früher ___ Frau Berger Sekretärin, heute arbeitet sie in der Personalabteilung. (sein: past)', a:['war'], e:'*Früher* tells you that it was in the past. *sie ist* becomes *sie war* (she was).', why:{'ist':'*ist* is now. *Früher* means in the past, so it is *war*.'}},
    {t:'gap', q:'Ich habe die Stelle bekommen, weil ich schon viel Erfahrung ___. (haben: past)', a:['hatte'], e:'This was in the past. *ich habe* becomes *ich hatte* (I had). After *weil* it goes to the end.', why:{'habe':'*habe* is now. You got the job in the past, so the reason was in the past too: *hatte*.'}},
    {t:'order', pre:'Ich glaube,', w:'dass Sunita eine sehr gute Ärztin wird', e:'After *dass* the verb goes to the end. The verb here is *wird*.'},
    {t:'gap', q:'Keine Sorge, ich ___ dir morgen helfen. (werden)', a:['werde'], e:'*werden* and a second verb (*helfen*) together mean "will": *Ich werde dir helfen.* (I will help you.)', why:{'wird':'*wird* goes with *er* and *sie*. For *ich* it is *werde*.', 'werden':'*werden* is the basic form. For *ich* it is *werde*.'}},
    {t:'mc', q:'Welcher Satz spricht über die Zukunft?', o:['Ich bin Arzt geworden.','Mir wird kalt.','Viele Leute werden zu Hause arbeiten.'], a:2, e:'*werden* and a second verb (*arbeiten*) together mean "will": Many people will work at home.'},
    {t:'order', w:'Nächstes Jahr werde ich eine neue Stelle suchen', alt:['Ich werde nächstes Jahr eine neue Stelle suchen'], e:'*werde* is in place 2. The second verb, *suchen*, goes to the end.'}
  ]}
],

hoeren: [
 { id:'k5-hb1', buch:{b:'KB', t:'1.48 und 1.49', note:'Kapitel 5, Aufgabe 3a, b und d'}, title:'Hören 1: Schnell, der Zug!', sit:'Zwei Kollegen müssen zu einem Termin nach Wiesbaden. Sie sind spät dran und kaufen die Fahrkarten am Schalter.',
   items:[
    {t:'mc', q:'Warum fahren die zwei nach Wiesbaden?', o:['Sie besuchen einen wichtigen Kunden.','Sie machen Urlaub.','Sie besuchen Freunde.'], a:0},
    {t:'tf', q:'Sie haben die Fahrkarten schon online gekauft.', a:false, e:'He forgot it, because he was working on the presentation: *Er hat es vergessen.*'},
    {t:'mc', q:'Wann fährt der Zug?', o:['um 9.37 Uhr von Gleis 5','um 9.02 Uhr von Gleis 3','um 11.33 Uhr von Gleis 5'], a:0},
    {t:'mc', q:'Wo müssen sie auf der Hinfahrt umsteigen?', o:['in Frankfurt','in Mannheim','in Stuttgart'], a:1},
    {t:'mc', q:'Wann kommen sie in Wiesbaden an?', o:['um 11.08 Uhr','um 11.33 Uhr','um 9.37 Uhr'], a:1},
    {t:'mc', q:'Wo sitzen sie?', o:['im Abteil, am Gang','im Großraumwagen, am Fenster','in der ersten Klasse'], a:1},
    {t:'mc', q:'Wie viel kosten die Fahrkarten?', o:['204 Euro für beide','204 Euro pro Person','102 Euro für beide'], a:0}
   ]},
 { id:'k5-hb2', buch:{b:'KB', t:'1.54 und 1.55', note:'Kapitel 5, Aufgabe 12a (Gespräch 1 und 2)'}, title:'Hören 2: Zwei Anrufe bei IT Perfekt', sit:'Zwei Kunden rufen bei der Firma IT Perfekt an. Sie haben das gleiche Problem, aber sie telefonieren ganz verschieden.',
   items:[
    {t:'mc', q:'Wen möchten die Anrufer sprechen?', o:['Herrn Weis','Herrn Petri','Frau Mönch'], a:0},
    {t:'tf', q:'Herr Weis ist heute krank.', a:true},
    {t:'mc', q:'Was ist das Problem?', o:['Das Rechnungsprogramm läuft nicht auf den neuen Computern.','Der Drucker ist kaputt.','Das Internet funktioniert nicht.'], a:0},
    {t:'mc', q:'Was bekommen die Anrufer?', o:['die Telefonnummer von einem Kollegen','einen neuen Computer','einen Termin bei Herrn Weis'], a:0},
    {t:'mc', q:'Welcher Anrufer ist höflicher?', o:['Gespräch 1: Herr Lindner','Gespräch 2: Herr Klein'], a:1, e:'Herr Klein says his name, repeats the number and says thank you. That is polite.'},
    {t:'tf', q:'Gespräch 2: Herr Petri kann noch heute vorbeikommen.', a:true}
   ]},
 { id:'k5-hb3', opt:true, buch:{b:'KB', t:'1.50', note:'Kapitel 5, Aufgabe 5b'}, title:'Hören 3: Feierabend in Wiesbaden', sit:'Der Termin ist vorbei. David und Andreas haben noch einen Abend in Wiesbaden. Was machen sie?',
   items:[
    {t:'tf', q:'Der Termin beim Kunden ist gut gelaufen.', a:true},
    {t:'mc', q:'Warum möchte Andreas nicht ins Theater?', o:['Er will nicht schon wieder sitzen.','Das Theater ist zu teuer.','Er kennt das Stück schon.'], a:0},
    {t:'mc', q:'Warum möchte David keinen Sport machen?', o:['Er ist zu müde.','Er hat keine Sportsachen.','Das Studio ist zu weit.'], a:0},
    {t:'tf', q:'Andreas findet einen Spaziergang in der Altstadt langweilig.', a:true},
    {t:'mc', q:'Was schlägt David zum Schluss vor?', o:['ins Konzert gehen','essen gehen','ins Hotel gehen'], a:1}
   ]},
 { id:'k5-hb4', opt:true, buch:{b:'AB', t:'1.42 bis 1.44', note:'Übung 12b und „Das kann ich nach Kapitel 5“ (3 Telefonate)'}, title:'Prüfung üben: Am Telefon im Büro', sit:'Wie im Goethe-Zertifikat A2, Hören Teil 1: Drei kurze Telefongespräche in Firmen. Achte auf Zeiten und Nummern.',
   items:[
    {t:'mc', q:'Gespräch 1: Ab wann ist Frau Wenger wieder im Büro?', o:['ab 12 Uhr','ab 14 Uhr','ab morgen'], a:1},
    {t:'mc', q:'Gespräch 1: Wie ist die Durchwahl?', o:['4221','8314','509'], a:0},
    {t:'mc', q:'Gespräch 2: Was soll Herr Felder machen?', o:['Herrn Weiler heute zurückrufen','eine E-Mail schreiben','morgen vorbeikommen'], a:0},
    {t:'mc', q:'Gespräch 2: Bis wann kann man Herrn Weiler erreichen?', o:['bis 15 Uhr','bis 17 Uhr','bis 19 Uhr'], a:1},
    {t:'mc', q:'Gespräch 3: Wann kann man Herrn Mendes erreichen?', o:['heute Nachmittag','morgen ab 9 Uhr','nächste Woche'], a:1}
   ]}
],
diktat: { id:'k5-dik', s:[
 'Was machen Sie beruflich?',
 'Ich arbeite als Werkstudent bei einer IT-Firma.',
 'Zwei Fahrkarten nach Wiesbaden, hin und zurück.',
 'Sie müssen in Mannheim umsteigen.',
 'Herr Weis ist heute leider nicht im Büro.',
 'Kann ich etwas ausrichten?'
]},

lesen: [
 { id:'k5-l1', title:'Lesen 1: Drei Menschen, drei Berufe', kind:'Firmenzeitung · Unsere Kollegen stellen sich vor', instr:'Lies die drei Texte. Wer ist das? Richtig oder falsch?',
   text:'Frau Berger, 58: Ich arbeite seit 25 Jahren in der Firma, zuerst als Sekretärin, heute in der Personalabteilung. Ich habe ein kleines Büro mit einem großen Fenster. Ich helfe neuen Kollegen, wenn sie Fragen zum Vertrag oder zum Urlaub haben. Mein Tipp: Ohne einen guten Kaffee beginne ich keinen Arbeitstag!\n\nJonas, 27: Ich habe eine Ausbildung zum Mechatroniker gemacht. Jetzt arbeite ich in der Produktion, in drei Schichten. Die Nachtschicht ist anstrengend, aber das Gehalt ist besser. Mein Traum? Ich möchte Ingenieur werden. Darum studiere ich jetzt nebenbei an einer Fernuniversität. Das ist ein harter Weg, aber ich schaffe das!\n\nAnil, 26: Ich komme aus Nepal und mache einen Master in Ingolstadt. Hier bin ich Werkstudent in der IT, 18 Stunden pro Woche. Ich helfe den Kollegen, wenn ihr Laptop nicht funktioniert oder ein Programm Probleme macht. Am Anfang war das Telefonieren auf Deutsch sehr schwer, aber ich werde jeden Tag besser. Meine Kollegen sind sehr geduldig mit mir.',
   gloss:[['die Personalabteilung','HR department'],['der Vertrag','contract'],['die Ausbildung','vocational training'],['die Fernuniversität','distance-learning university'],['geduldig','patient']],
   items:[
    {t:'mc', q:'Wer arbeitet am längsten in der Firma?', o:['Frau Berger','Jonas','Anil'], a:0, e:'Frau Berger says: *Ich arbeite seit 25 Jahren in der Firma.* (I have been working at the company for 25 years.)'},
    {t:'tf', q:'Frau Berger hilft neuen Kollegen bei Fragen zum Vertrag.', a:true, e:'She says: *Ich helfe neuen Kollegen, wenn sie Fragen zum Vertrag oder zum Urlaub haben.* (*Vertrag* means contract.)'},
    {t:'mc', q:'Wer arbeitet auch nachts?', o:['Frau Berger','Jonas','Anil'], a:1, e:'Jonas works in three shifts: *Die Nachtschicht ist anstrengend.* (The night shift is tiring.)'},
    {t:'tf', q:'Jonas ist schon Ingenieur.', a:false, e:'It is still his dream: *Ich möchte Ingenieur werden.* (I would like to become an engineer.) He is studying for it now.'},
    {t:'mc', q:'Was macht Anil bei der Arbeit?', o:['Er hilft bei Problemen mit Computern.','Er arbeitet in der Produktion.','Er schreibt Verträge.'], a:0, e:'Anil says: *Ich helfe den Kollegen, wenn ihr Laptop nicht funktioniert.* (I help my colleagues when their laptop doesn’t work.)'},
    {t:'tf', q:'Für Anil ist Telefonieren auf Deutsch heute immer noch genauso schwer wie am Anfang.', a:false, e:'It was very hard at the beginning, but he says: *Ich werde jeden Tag besser.* (I am getting better every day.)'}
   ]},
 { id:'k5-l2', title:'Lesen 2: Stellenanzeigen', kind:'Stellenmarkt · Ingolstadt und Umgebung', instr:'Lies die Anzeigen. Welche Anzeige passt zu wem? Wähle a, b, c oder „keine“.',
   text:'a) Werkstudent/in IT-Support (m/w/d) gesucht! Du studierst in Ingolstadt und hast Spaß an Technik? Du hilfst unseren Mitarbeitern bei Problemen mit Laptop und Software. 15 bis 20 Stunden pro Woche, flexible Arbeitszeiten, auch Homeoffice möglich. Deutsch und Englisch.\n\nb) Café am Theater sucht Servicekraft! Wir brauchen eine freundliche Person für das Wochenende (Samstag und Sonntag, 8 bis 14 Uhr). Ohne Erfahrung? Kein Problem, wir zeigen dir alles. Gute Deutschkenntnisse nötig.\n\nc) Fahrradkuriere gesucht! Bist du fit und fährst gern Rad? Wir liefern Essen in der ganzen Stadt. Eigenes Fahrrad und Smartphone nötig. Du bestimmst selbst, wann du arbeitest. Bezahlung pro Lieferung.',
   gloss:[['(m/w/d)','male/female/diverse (all genders)'],['die Servicekraft','waiter, waitress (service staff)'],['nötig','necessary'],['liefern','to deliver'],['bestimmen','to decide']],
   items:[
    {t:'mc', q:'Ravi studiert Informatik und sucht einen Job für die Uni-Zeit, am liebsten mit Computern.', o:['a','b','c','keine'], a:0, e:'Ravi studies computer science. Ad a is about *Problemen mit Laptop und Software* (problems with laptops and software).'},
    {t:'mc', q:'Mira hat unter der Woche Kurse und möchte nur am Wochenende arbeiten. Sie hat noch nie gekellnert.', o:['a','b','c','keine'], a:1, e:'Ad b is only for Saturday and Sunday, and it says: *Ohne Erfahrung? Kein Problem.* (No experience? No problem.)'},
    {t:'mc', q:'Paul hat kein Fahrrad und kein Auto. Er sucht einen Job als Fahrer.', o:['a','b','c','keine'], a:3, e:'The only job with driving is c, but there you need your own bike: *Eigenes Fahrrad … nötig.* So no ad fits.'},
    {t:'mc', q:'Jenisha ist sportlich und möchte selbst entscheiden, wann sie arbeitet.', o:['a','b','c','keine'], a:2, e:'Ad c says: *Du bestimmst selbst, wann du arbeitest.* (You decide yourself when you work.)'},
    {t:'tf', q:'Für den Job im Café braucht man Erfahrung.', a:false, e:'The café says: *Ohne Erfahrung? Kein Problem, wir zeigen dir alles.* (No problem, we will show you everything.)'},
    {t:'tf', q:'Beim IT-Support kann man manchmal auch zu Hause arbeiten.', a:true, e:'The ad says: *auch Homeoffice möglich* (working from home is also possible).'}
   ]}
],

schreiben: [
 { id:'k5-w1', chk:[['\\b(werde|werden|wirst|wird)\\b','gi',1,'A sentence with „werden“'],['\\b(ein|mein|dein|sein|ihr|unser|kein)(e|en|em|er)? [a-zäöüß]+(e|en|er|es) [A-ZÄÖÜ]','g',1,'Describe something (ein guter Job)'],['\\b(mit|ohne)\\b','gi',1,'mit or ohne'],['(Beruf|Arbeit|Job|Stelle)','i',1,'Your job or your dream job']], title:'Schreiben 1: Mein Traumberuf', min:40,
   task:'Ein Online-Magazin fragt: „Was ist Ihr Traumberuf?“ Schreib einen kurzen Beitrag (40 bis 70 Wörter).',
   points:['Was machst du jetzt? (Studium, Job …)','Was ist dein Traumberuf? Was möchtest du werden?','Warum? Was gefällt dir an diesem Beruf?','Was brauchst du dafür? (mit / ohne …)'],
   phrases:['Zurzeit studiere ich … / arbeite ich als …','Mein Traumberuf ist …','Ich möchte … werden, weil …','Ein guter … muss …','Man arbeitet mit …','Ohne … geht es nicht.','Ich hoffe, dass …'],
   model:'Zurzeit studiere ich Business Analytics und arbeite als Werkstudent. Mein Traumberuf ist Datenanalyst. Ich möchte Datenanalyst werden, weil ich gern mit Zahlen arbeite und Probleme löse. Ein guter Analyst braucht viel Geduld und eine klare Sprache. Man arbeitet mit Excel, SQL und Power BI. Ohne gute Deutschkenntnisse ist es in Deutschland aber schwer. Darum lerne ich jeden Tag. Ich hoffe, dass ich nach dem Studium eine interessante Stelle finde.' },
 { id:'k5-w2', opt:true, chk:[['^\\s*(Hallo|Liebe|Lieber)\\b','m',1,'Greeting (Liebe Frau …,)'],['(angerufen|Anruf)','i',1,'Who called (… hat angerufen)'],['(zurückrufen|ruf|erreichen)','i',1,'What the person should do (zurückrufen …)'],['\\b\\d','g',1,'A time or a number'],['(Grüße|Gruß)','i',1,'Closing']], title:'Schreiben 2: Eine Telefonnotiz für die Kollegin', min:30,
   task:'Du arbeitest im Büro. Ein Bewerber hat für deine Kollegin Frau Berger aus der Personalabteilung angerufen. Sie war nicht da. Schreib ihr eine kurze Nachricht (30 bis 50 Wörter).',
   points:['Wer hat angerufen? Wann?','Was ist das Problem?','Was soll Frau Berger machen?','Wie und bis wann kann man den Bewerber erreichen?'],
   phrases:['Liebe Frau Berger,','heute um … hat … angerufen.','Er/Sie hat ein Problem mit …','Bitte rufen Sie … zurück.','Sie erreichen ihn/sie unter …','… bis … Uhr.','Viele Grüße'],
   model:'Liebe Frau Berger,\nheute um 10.30 Uhr hat Herr Jeschke angerufen. Er hat sich als Werkstudent beworben und hat eine Frage zum Vorstellungsgespräch am Montag. Bitte rufen Sie ihn heute noch zurück. Sie erreichen ihn bis 17 Uhr unter 0176 2384 519.\nViele Grüße\nAnil' }
],

sprechen: [
 { id:'k5-s1', t:'shadow', title:'Nachsprechen: Arbeit und Bahn', lines:[
   'Was machen Sie beruflich?',
   'Ich arbeite als Werkstudent in der IT.',
   'Mein Traumberuf ist Ingenieurin.',
   'Einmal nach München, hin und zurück, bitte.',
   'Muss ich umsteigen?',
   'Ich hätte gern einen Platz am Fenster.',
   'Kann ich bitte mit Frau Berger sprechen?',
   'Können Sie ihr etwas ausrichten?' ]},
 { id:'k5-s2', opt:true, t:'cards', title:'Partner-Spiel: Fragen zum Beruf', sit:'Wie Goethe A2, Sprechen Teil 1: Zieh eine Karte, frag deinen Partner, er oder sie antwortet. Dann tauscht ihr.', theme:'Thema: Arbeit und Beruf',
   words:['Beruf?','Traumberuf?','Kollegen?','Homeoffice?','Arbeitszeit?','Chef?','Gehalt?','Bahn?','Werkzeug?','Teilzeit?','Feierabend?','Bewerbung?'],
   model:[['Was ist dein Traumberuf?','Ich möchte Lehrerin werden, weil ich gern mit Kindern arbeite.'],['Arbeitest du gern im Homeoffice?','Manchmal. Ohne meine Kollegen ist es aber ein bisschen langweilig.'],['Was machst du nach Feierabend?','Meistens koche ich oder ich gehe ins Fitnessstudio.'],['Wie viele Bewerbungen hast du geschrieben?','Schon zwanzig! Aber ich habe ein Vorstellungsgespräch bekommen.']] },
 { id:'k5-s3', t:'role', title:'Rollenspiel: Am Fahrkartenschalter', sit:'Person A möchte am Wochenende mit dem Zug von Ingolstadt nach Hamburg fahren und kauft eine Fahrkarte im Reisezentrum. Person B arbeitet am Schalter.',
   a:{ who:'Kunde / Kundin', tasks:['Sag, wohin und wann du fahren möchtest.','Frag, ob du umsteigen musst.','Sag, wo du sitzen möchtest.','Frag nach dem Preis und bezahle.'] },
   b:{ who:'Mitarbeiter/in der Bahn', tasks:['Frag: Einfach oder hin und zurück?','Nenn Abfahrt, Gleis, Umstieg und Ankunft.','Frag nach Klasse, Platz und BahnCard.','Nenn den Preis und wünsch eine gute Reise.'] },
   phrases:['Eine Fahrkarte nach …, bitte.','Einfach oder hin und zurück?','Der Zug fährt um … Uhr von Gleis … ab.','Sie müssen in … umsteigen.','Ich möchte einen Platz am Fenster reservieren.','Haben Sie eine BahnCard?','Das macht … Euro.','Gute Reise!'],
   model:[{s:'B', t:'Guten Tag, was kann ich für Sie tun?'},{s:'A', t:'Guten Tag. Ich möchte am Samstag nach Hamburg fahren, hin und zurück.'},{s:'B', t:'Um 8.12 Uhr fährt ein ICE von Gleis 3 ab. Sie müssen in Nürnberg umsteigen und sind um 13.05 Uhr in Hamburg.'},{s:'A', t:'Gut. Kann ich einen Platz reservieren, am liebsten am Fenster?'},{s:'B', t:'Gern. Erste oder zweite Klasse? Haben Sie eine BahnCard?'},{s:'A', t:'Zweite Klasse, und leider habe ich keine BahnCard. Was kostet das?'},{s:'B', t:'Mit Sparpreis 79 Euro, hin und zurück. Gute Reise!'}] },
 { id:'k5-s4', t:'talk', title:'Monolog: Mein Beruf, mein Traumberuf', sit:'Wie Goethe A2, Sprechen Teil 2: Erzähl deinem Partner von deiner Arbeit oder deinem Studium und deinem Traumberuf (1 bis 2 Minuten).',
   points:['Was machst du jetzt? Wo? Wie viele Stunden?','Was gefällt dir, was gefällt dir nicht?','Was ist dein Traumberuf? Was möchtest du werden?','Was musst du dafür noch lernen?','Wie sieht dein Arbeitstag in 10 Jahren aus?'],
   model:'Zurzeit studiere ich in Ingolstadt, und am Wochenende arbeite ich in einem Hotel. Die Arbeit ist anstrengend, aber ich habe sehr nette Kollegen, und ich lerne viel Deutsch. Nicht so gut gefällt mir, dass ich oft früh aufstehen muss. Mein Traumberuf ist Datenanalystin. Ich möchte in einer großen Firma mit einem internationalen Team arbeiten. Dafür muss ich noch besser Deutsch lernen und mehr Erfahrung mit SQL sammeln. In zehn Jahren arbeite ich vielleicht drei Tage im Büro und zwei Tage im Homeoffice.' }
],

aussprache: { id:'k5-aus', title:'m oder n?',
  groups:[ {label:'m', words:['mit','Mann','Montag','Termin','umsteigen','Mechaniker','kommen','Name']},
           {label:'n', words:['nein','neun','Bahn','Kunde','Ankunft','Kino','können','nehmen']} ],
  tongue:'Mein Nachbar Norbert nimmt montags um neun meistens nur noch Nudeln mit.',
  instr:'m oder n? Wähle den Buchstaben und sag das Wort dann laut.',
  items:[
   {t:'mc', q:'_ittag (noon)', o:['m','n'], a:0, e:'Your lips close, so you write m: *Mittag*.'},
   {t:'mc', q:'Bah_ (railway)', o:['m','n'], a:1, e:'Your lips stay open, so you write n: *Bahn*.'},
   {t:'mc', q:'Ter_in (appointment)', o:['m','n'], a:0, e:'Your lips close, so you write m: *Termin*.'},
   {t:'mc', q:'u_steigen (to change trains)', o:['m','n'], a:0, e:'Your lips close, so you write m: *umsteigen*.'},
   {t:'mc', q:'A_kunft (arrival)', o:['m','n'], a:1, e:'Your lips stay open, so you write n: *Ankunft*.'},
   {t:'mc', q:'Ki_o (cinema)', o:['m','n'], a:1, e:'Your lips stay open, so you write n: *Kino*.'},
   {t:'mc', q:'Ich fahre mit de_ Zug. (der Zug)', o:['m','n'], a:0, e:'After *mit* the word *der* becomes *dem*. It ends in m, so your lips close.'},
   {t:'mc', q:'Ich spiele mit de_ Kindern. (Plural)', o:['m','n'], a:1, e:'*Kinder* is plural. After *mit* it is *den*. It ends in n, so your lips stay open.'}
  ]},

test: { id:'k5-test', items:[
 {t:'mc', q:'Wer repariert Autos?', o:['der Mechaniker','der Friseur','der Koch'], a:0, e:'*der Mechaniker* repairs cars. *der Friseur* cuts hair, *der Koch* cooks.', ea:'Who repairs cars? The mechanic.'},
 {t:'gap', q:'Ich arbeite nur 20 Stunden pro Woche, also ___. (T…)', a:['Teilzeit|in Teilzeit'], e:'20 hours a week is part-time work: *Teilzeit*. Full-time work is *Vollzeit*.', ea:'I only work 20 hours a week, so I work part-time.'},
 {t:'mc', q:'Welches Wort passt nicht?', o:['Bewerbung','Vorstellungsgespräch','Gleis','Stelle'], a:2, e:'*Bewerbung* (application), *Vorstellungsgespräch* (job interview) and *Stelle* (job) belong together. *Gleis* is a platform.', ea:'Which word does not fit? application, job interview, platform, job'},
 {t:'gap', q:'Einfach oder hin und ___?', a:['zurück'], e:'*hin und zurück* means there and back. *einfach* means one way.', ea:'One-way or return?'},
 {t:'mc', q:'Der Zug fährt nicht direkt. Sie müssen in Mannheim ___.', o:['umsteigen','aussteigen','einsteigen'], a:0, e:'The train does not go directly, so you change trains: *umsteigen*. *aussteigen* means to get off.', ea:'The train doesn’t go direct. You have to change in Mannheim.'},
 {t:'mc', q:'Herr Weis ist nicht da. Kann ich etwas ___?', o:['ausrichten','anrufen','verbinden'], a:0, e:'*Kann ich etwas ausrichten?* means "Can I take a message?".', ea:'Herr Weis is not here. Can I give him a message?'},
 {t:'gap', q:'Sie ist eine sehr gut___ Ärztin.', a:['e'], e:'*Ärztin* is a die-word. After *eine* the ending is *‑e*: *eine gute Ärztin*.', why:{'er':'*‑er* is for der-words: *ein guter Arzt*. After *eine* it is *‑e*.', 'en':'You need *‑en* after *einer*: *bei einer guten Ärztin*. After *eine* it is *‑e*.'}, ea:'She is a very good doctor.'},
 {t:'gap', q:'Das ist ein neu___ Kollege.', a:['er'], e:'*Kollege* is a der-word. *ein* does not show it, so the next word gets *‑er*: *ein neuer Kollege*.', why:{'e':'You need *‑e* after *der*: *der neue Kollege*. After *ein* it is *‑er*.', 'en':'You need *‑en* after *einen*: *einen neuen Kollegen*. After *ein* it is *‑er*.'}, ea:'That is a new colleague.'},
 {t:'gap', q:'Ich habe ein klein___ Büro.', a:['es'], e:'*Büro* is a das-word. *ein* does not show it, so the next word gets *‑es*: *ein kleines Büro*.', why:{'e':'You need *‑e* after *das*: *das kleine Büro*. After *ein* it is *‑es*.'}, ea:'I have a small office.'},
 {t:'gap', q:'Wir suchen einen freundlich___ Mitarbeiter.', a:['en'], e:'After *einen* the ending is always *‑en*: *einen freundlichen Mitarbeiter*.', why:{'er':'You need *‑er* after *ein*: *ein freundlicher Mitarbeiter*. After *einen* it is *‑en*.', 'e':'The ending *‑e* never comes after *einen*. It is always *‑en*: *freundlichen*.'}, ea:'We are looking for a friendly employee.'},
 {t:'mc', q:'Er arbeitet bei ___ Firma.', o:['einer großen','eine große','einem großen'], a:0, e:'*bei* needs the Dativ. *die Firma* becomes *einer Firma*, and the ending is *‑en*: *einer großen Firma*.', ea:'He works for a big company.'},
 {t:'gap', q:'Ich fahre mit ___ Bus. (der)', a:['dem'], e:'*mit* always needs the Dativ. *der Bus* becomes *dem Bus*.', why:{'den':'You say *ohne den Bus*, but *mit dem Bus*.', 'der':'*der* is the normal form. After *mit* it becomes *dem*.'}, ea:'I go by bus.'},
 {t:'gap', q:'Ohne ___ Handy gehe ich nicht aus dem Haus. (mein)', a:['mein'], e:'*Handy* is a das-word. After *ohne* it stays the same: *ohne mein Handy*.', why:{'meinem':'You say *mit meinem Handy*, but *ohne mein Handy*.', 'meinen':'*meinen* goes with der-words. *Handy* is a das-word, so it is *mein*.'}, ea:'I don’t leave the house without my phone.'},
 {t:'mc', q:'Kaffee ohne ___ Zucker, bitte.', o:['–','dem','einem'], a:0, e:'With food and drinks you often don’t need a small word at all: *ohne Zucker*.', ea:'Coffee without sugar, please.'},
 {t:'gap', q:'Was ___ du nach dem Studium? (werden)', a:['wirst'], e:'For *du* you say *wirst*. The e changes to i.', why:{'wird':'*wird* goes with *er*, *sie* and *es*. For *du* it is *wirst*.', 'werdest':'The e changes to i, and the d is gone: *du wirst*.'}, ea:'What will you become after your studies?'},
 {t:'gap', q:'Es ___ kalt. (werden)', a:['wird'], e:'For *es* you say *wird*: *Es wird kalt.* (It is getting cold.)', why:{'werdet':'*werdet* goes with *ihr*. For *es* it is *wird*.', 'wirst':'*wirst* goes with *du*. For *es* it is *wird*.'}, ea:'It is getting cold.'},
 {t:'mc', q:'Mira ist Ärztin ___.', o:['geworden','gewesen worden','gewerdet'], a:0, e:'The past of *werden* is *ist geworden* (became).', ea:'Mira has become a doctor.'},
 {t:'tf', q:'Bei „mit dem Zug“ sind die Lippen am Ende von „dem“ geschlossen.', a:true, e:'When you say m, your lips close: *dem*. When you say n, they stay open: *den*.', ea:'In “mit dem Zug” your lips are closed at the end of “dem”.'},
 {t:'mc', q:'Was ist die BahnCard?', o:['eine Karte für Rabatt bei der Bahn','eine Fahrkarte für einen Tag','ein Ausweis für Studenten'], a:0, e:'With a *BahnCard* your train tickets are cheaper. *Rabatt* means discount.', ea:'What is the BahnCard? A card for cheaper train tickets.'},
 {t:'order', w:'Ich möchte nach dem Studium Ingenieurin werden', e:'*möchte* is in place 2. The second verb, *werden*, goes to the end.', ea:'After my studies I would like to become an engineer.'}
]}
};

/* Extra real-voice videos: DW "Nicos Weg" A2 (free, YouTube). Exercises + transcript on DW. */
window.KAP[5].dw = [
  { id: 'ykG8dVplZ_g', t: 'Nicos Weg A2, Folge 49: Berufswahl', l: 'https://learngerman.dw.com/en/berufswahl/l-38215363' },
  { id: '906tHgfvtm0', t: 'Nicos Weg A2, Folge 51: Ist die Stelle noch frei?', l: 'https://learngerman.dw.com/en/ist-die-stelle-noch-frei/l-38228687' },
  { id: 'iU7swr8-hk0', t: 'Nicos Weg A2, Folge 19: Bahnreisen', l: 'https://learngerman.dw.com/en/bahnreisen/l-38211137' }
];

/* Core words: the must-know A2 words of this chapter. The rest is optional. */
window.KAP[5].core = ['k5-001','k5-002','k5-003','k5-006','k5-007','k5-010','k5-014','k5-015',
  'k5-017','k5-018','k5-019','k5-020','k5-021','k5-022','k5-023','k5-024','k5-025','k5-026','k5-028','k5-032','k5-036',
  'k5-038','k5-039','k5-041','k5-042','k5-043','k5-044','k5-045','k5-046','k5-047','k5-048','k5-049',
  'k5-055','k5-056','k5-058','k5-059','k5-061','k5-066'];
