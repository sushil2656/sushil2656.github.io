/* Kapitel 5: Was machen Sie beruflich? Original material written for this site. */
(window.KAP = window.KAP || {})[5] = {
n: 5, title: 'Was machen Sie beruflich?', en: 'What do you do for a living?', hours: 10,
intro: 'In diesem Kapitel geht es um Arbeit und Berufe: Was machst du beruflich, was ist dein Traumberuf? Du kaufst eine Fahrkarte am Schalter und führst ein Telefongespräch im Büro. In der Grammatik lernst du die Adjektivendungen nach ein, kein und mein (ein neuer Job), die Präpositionen ohne und mit und das Verb werden: Ich werde Ingenieur.',
goals: [
 ['meinen Beruf und meine Arbeit beschreiben', 'describe my job and my work'],
 ['eine Person vorstellen: Sie ist eine sehr gute Ärztin.', 'introduce a person: She is a very good doctor.'],
 ['über Berufswünsche sprechen: Ich möchte … werden.', 'talk about career wishes: I want to become …'],
 ['eine Fahrkarte am Schalter kaufen', 'buy a ticket at the counter'],
 ['über Freizeitangebote sprechen und etwas vorschlagen', 'talk about things to do in your free time and suggest something'],
 ['am Telefon: jemanden sprechen wollen, etwas ausrichten', 'on the phone: ask for someone, leave a message'],
 ['Stellenanzeigen verstehen', 'understand job adverts'],
 ['Adjektive nach ein, kein, mein benutzen', 'use adjectives after ein, kein, mein'],
 ['m und n deutlich aussprechen', 'pronounce m and n clearly']
],
culture: { title: 'Landeskunde: Mit der Bahn und im Job', html:
 '<p>Fahrkarten für die Bahn kauft man heute meistens online oder in der App, aber an großen Bahnhöfen gibt es auch ein <b>Reisezentrum</b> mit Schaltern. Für Fernzüge (ICE, IC) lohnt sich oft ein <b>Sparpreis</b>: Wer früh bucht, zahlt weniger, muss dann aber genau diesen Zug nehmen. Mit der <b>BahnCard 25</b> oder <b>BahnCard 50</b> bekommt man ein Jahr lang Rabatt. Für Busse, Straßenbahnen und Regionalzüge in ganz Deutschland gibt es das <b>Deutschlandticket</b>, ein Abo pro Monat. Viele Studierende haben ein Semesterticket oder ein günstiges Deutschlandticket über die Hochschule.</p>' +
 '<p>Im Job ist in Deutschland vieles genau geregelt. Viele Firmen haben <b>Gleitzeit</b>: Man kann zum Beispiel zwischen 7 und 9 Uhr anfangen. Seit Corona arbeiten viele Menschen ein paar Tage pro Woche im <b>Homeoffice</b>. Studierende arbeiten oft als <b>Werkstudent</b> oder Werkstudentin: Im Semester sind normalerweise bis zu 20 Stunden pro Woche erlaubt, in den Ferien mehr.</p>' +
 '<p>Und was ist die „Arbeitswelt von morgen“? In vielen Berufen fehlen Fachkräfte, zum Beispiel in der Pflege, im Handwerk und in der IT. Computer und KI machen viele einfache Aufgaben. Darum sagen Experten: Wichtig sind Sprachen, Teamarbeit und die Lust, immer weiter zu lernen.</p>' },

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
 {id:'k5-053', de:'die Klasse', pl:'die Klassen', en:'class (1st / 2nd class on a train)', ex:'Wir fahren zweiter Klasse.', g:'Mit der Bahn'},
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
 { id:'k5-g1', vid:{id:'60FII1256-s',t:'A2 Lesson 6: Adjektivendungen, Akkusativ',min:13}, easy:'After <b>ein, kein, mein</b> (and dein, sein, ihr, unser …) the adjective shows the gender where the article can\'t. When ein has <b>no ending</b>, the adjective takes the ending of der/das: ein neu<b>er</b> Job (der), ein neu<b>es</b> Handy (das). Everywhere else it is like after der, die, das: eine neu<b>e</b> Stelle, einen neu<b>en</b> Job, mit einem neu<b>en</b> Job, meine neu<b>en</b> Kollegen.', vids:[{"id": "FfbYZhHXAP8", "t": "Adjective endings, Akkusativ, definite and indefinite, A2 (English)", "c": "lingoni GERMAN"}], a1t:'ein, kein and possessive articles', a1:'<p><b>kein</b> and the possessive articles (mein, dein, sein, ihr, unser, euer, Ihr) have the <b>same endings as ein</b>. In the plural they end in -e (Nom/Akk) or -en (Dat).</p><table><tr><th></th><th>maskulin</th><th>feminin</th><th>neutral</th><th>Plural</th></tr><tr><td>Nominativ</td><td>ein / mein</td><td>eine / meine</td><td>ein / mein</td><td>– / meine</td></tr><tr><td>Akkusativ</td><td>einen / meinen</td><td>eine / meine</td><td>ein / mein</td><td>– / meine</td></tr><tr><td>Dativ</td><td>einem / meinem</td><td>einer / meiner</td><td>einem / meinem</td><td>– / meinen</td></tr></table><table><tr><th>Person</th><th>ich</th><th>du</th><th>er / es</th><th>sie</th><th>wir</th><th>ihr</th><th>sie / Sie</th></tr><tr><td>Possessiv</td><td>mein</td><td>dein</td><td>sein</td><td>ihr</td><td>unser</td><td>euer</td><td>ihr / Ihr</td></tr></table>', title:'Adjektive nach ein, kein, mein', instr:'Ergänze die Endung: -e, -en, -er oder -es?',
   html:'<p>After <b>ein, kein</b> and possessive articles (<b>mein, dein, sein, ihr, unser …</b>):</p>' +
   '<table><tr><th></th><th>maskulin</th><th>feminin</th><th>neutral</th><th>Plural</th></tr>' +
   '<tr><td>Nominativ</td><td>ein nett<span class="hl">er</span> Chef</td><td>eine nett<span class="hl">e</span> Chefin</td><td>ein nett<span class="hl">es</span> Team</td><td>meine nett<span class="hl">en</span> Kollegen</td></tr>' +
   '<tr><td>Akkusativ</td><td>einen nett<span class="hl">en</span> Chef</td><td>eine nett<span class="hl">e</span> Chefin</td><td>ein nett<span class="hl">es</span> Team</td><td>meine nett<span class="hl">en</span> Kollegen</td></tr>' +
   '<tr><td>Dativ</td><td>einem nett<span class="hl">en</span> Chef</td><td>einer nett<span class="hl">en</span> Chefin</td><td>einem nett<span class="hl">en</span> Team</td><td>meinen nett<span class="hl">en</span> Kollegen</td></tr></table>' +
   '<p>Compare: <b>der</b> neu<b>e</b> Job → <b>ein</b> neu<b>er</b> Job. <b>das</b> neu<b>e</b> Handy → <b>ein</b> neu<b>es</b> Handy. The ending -er / -es „copies“ the missing ending of the article: d<b>er</b> → neu<b>er</b>, da<b>s</b> → neu<b>es</b>.</p>' +
   '<div class="tip">Trick: only three special places: <b>-er</b> (masculine Nominativ) and <b>-es</b> (neutral Nominativ and Akkusativ). Feminine Nom/Akk is <b>-e</b>. All the rest is <b>-en</b>. (Plural without any article: <b>-e</b>, gute Freunde.)</div>',
   items:[
    {t:'gap', q:'Frau Lingen ist eine freundlich___ Bankkauffrau.', a:['e'], e:'eine + feminine noun in the Nominativ → -e.', why:{'en':'Nominativ feminine after eine: -e.', 'er':'-er is masculine Nominativ (ein netter Mann). Bankkauffrau is feminine: -e.'}},
    {t:'gap', q:'Das ist ein interessant___ Beruf.', a:['er'], e:'der Beruf, Nominativ: ein … -er.', why:{'e':'ein shows no gender, so the adjective must: masculine Nominativ → -er.', 'en':'Nominativ masculine after ein → -er.'}},
    {t:'gap', q:'Ich suche einen neu___ Job.', a:['en'], e:'einen (Akkusativ masculine) → -en.', why:{'er':'-er is Nominativ. Akkusativ masculine (einen) → -en.', 'e':'After einen the ending is -en.'}},
    {t:'gap', q:'Sie hat ein groß___ Büro.', a:['es'], e:'das Büro, Akkusativ: ein … -es.', why:{'e':'ein shows no gender; neuter Akkusativ → -es.', 'en':'das Büro, Akkusativ neuter after ein → -es.'}},
    {t:'gap', q:'Er arbeitet mit einem alt___ Computer.', a:['en'], e:'mit + Dativ → -en after einem.', why:{'em':'einem already shows the Dativ; the adjective takes -en.', 'er':'Dativ → always -en.', 'e':'Dativ → -en.'}},
    {t:'mc', q:'Mein ___ Kollege kommt aus Pokhara.', o:['neue','neuer','neuen'], a:1, e:'mein (no ending) + masculine Nominativ → the adjective shows it: mein neuer Kollege.'},
    {t:'mc', q:'Wir haben keine ___ Ideen.', o:['gute','guten','guter'], a:1, e:'kein + plural: -en.'},
    {t:'order', w:'Anil hat einen interessanten Job in Ingolstadt', alt:['Anil hat in Ingolstadt einen interessanten Job'], e:'einen interessanten Job: Akkusativ masculine → -en.'}
  ], more:[
    {t:'gap', q:'Ein gut___ Mechaniker ist schwer zu finden.', a:['er'], e:'ein + masculine Nominativ → -er.', why:{'e':'ein shows no gender; the adjective needs -er.', 'en':'Nominativ masculine after ein → -er.'}},
    {t:'gap', q:'Wir wohnen in einer klein___ Wohnung.', a:['en'], e:'in + Dativ (Wo?) → einer kleinen.', why:{'e':'Dativ after einer → -en.'}},
    {t:'gap', q:'Das ist mein neu___ Handy.', a:['es'], e:'mein + neuter noun in the Nominativ → -es.', why:{'e':'mein has no ending, so the adjective shows the neuter: -es.'}},
    {t:'mc', q:'Sie arbeitet bei ___ Firma in München.', o:['einer großen','eine große','einem großen'], a:0, e:'bei + Dativ; die Firma → einer großen Firma.'},
    {t:'gap', q:'Ich habe einen neu___ Kollegen aus Pokhara.', a:['en'], e:'einen (Akkusativ masculine) → -en.', why:{'er':'Akkusativ masculine after einen → -en.', 'e':'After einen the ending is -en.'}},
    {t:'gap', q:'Der neu___ Kollege kommt aus Pokhara.', a:['e'], e:'der already shows the gender → the adjective takes -e.', why:{'er':'After der the adjective takes -e. -er comes after ein: ein neuer Kollege.'}},
    {t:'gap', q:'Das ist ein schön___ Büro.', a:['es'], e:'ein + neuter noun (Nominativ) → -es.', why:{'e':'After ein the adjective shows the neuter: -es.'}},
    {t:'gap', q:'Das schön___ Büro ist im dritten Stock.', a:['e'], e:'das already shows the neuter → -e.', why:{'es':'das already shows the neuter; the adjective takes -e.'}},
    {t:'gap', q:'Sie arbeitet in einem groß___ Krankenhaus.', a:['en'], e:'in + Dativ (Wo?) → einem großen.', why:{'es':'Dativ → -en.', 'em':'einem shows the Dativ; the adjective takes -en.'}},
    {t:'gap', q:'Wir suchen eine freundlich___ Verkäuferin.', a:['e'], e:'eine, Akkusativ feminine → -e.', why:{'en':'Feminine Akkusativ after eine → -e.'}},
    {t:'gap', q:'Gut___ Mechaniker sind schwer zu finden.', a:['e'], e:'Plural with no article → -e: gute Mechaniker.', why:{'en':'No article in the plural → -e. With die / keine / meine → -en.'}},
    {t:'gap', q:'Ich habe keine gut___ Ideen für die Präsentation.', a:['en'], e:'keine + plural → -en.', why:{'e':'After keine (plural) → -en.'}},
    {t:'gap', q:'Mit meinem alt___ Laptop kann ich nicht arbeiten.', a:['en'], e:'mit + Dativ → meinem alten Laptop.', why:{'e':'Dativ → -en.', 'er':'Dativ → -en.'}},
    {t:'gap', q:'Der Chef spricht mit den neu___ Werkstudenten.', a:['en'], e:'mit + Dativ plural → den neuen Werkstudenten.', why:{'e':'Dativ plural → -en.'}},
    {t:'mc', q:'Jonas hat in der Nachtschicht ___ Gehalt.', o:['ein gutes','ein guter','ein gute'], a:0, e:'das Gehalt, Akkusativ neuter after ein → -es: ein gutes Gehalt.'},
    {t:'mc', q:'Ich arbeite für ___ Chefin.', o:['eine nette','einer netten','ein netter'], a:0, e:'für + Akkusativ; die Chefin → eine nette Chefin.'},
    {t:'mc', q:'Hast du ___ Bewerbung schon abgeschickt?', o:['deine neue','deiner neuen','deinen neuen'], a:0, e:'abschicken + Akkusativ; die Bewerbung → deine neue.'},
    {t:'mc', q:'Das ist der Laptop von ___ Kollegin.', o:['meiner neuen','meine neue','meinem neuen'], a:0, e:'von + Dativ; die Kollegin → meiner neuen.'},
    {t:'order', w:'Anil hat einen kleinen Schreibtisch am Fenster', alt:['Anil hat am Fenster einen kleinen Schreibtisch'], e:'einen kleinen Schreibtisch: Akkusativ masculine → -en.'}
  ]},
 { id:'k5-g2', vid:{id:'HLBQveKnADU',t:'German Grammar: Akkusativ-Präpositionen (für, ohne …)',min:11}, easy:'<b>ohne</b> (without) is always followed by the <b>Akkusativ</b>: ohne <b>einen</b> Kaffee, ohne <b>meinen</b> Laptop. <b>mit</b> (with) is always followed by the <b>Dativ</b>: mit <b>einem</b> Kollegen, mit <b>der</b> Bahn, mit <b>meinen</b> Freunden. Adjectives follow the usual endings: ohne einen guten Plan, mit einem guten Freund.', vids:[{"id": "X6db08GLuHw", "t": "German Grammar: Dativ-Präpositionen (mit, bei …)", "c": "Learn German"}, {"id": "auGmdw3eX4A", "t": "Accusative prepositions, A1 (English)", "c": "lingoni GERMAN"}], a1t:'Prepositions with Akkusativ and Dativ', a1:'<p>Some prepositions always take the <b>Akkusativ</b>, others always the <b>Dativ</b>. Learn them as lists.</p><table><tr><th>+ Akkusativ</th><th>+ Dativ</th></tr><tr><td><b>für</b> (for) · <b>ohne</b> (without) · <b>durch</b> (through) · <b>gegen</b> (against) · <b>um</b> (around, at)</td><td><b>mit</b> (with) · <b>bei</b> (at, near) · <b>nach</b> (after, to) · <b>von</b> (from, of) · <b>zu</b> (to) · <b>aus</b> (from, out of) · <b>seit</b> (since)</td></tr></table><table><tr><th></th><th>maskulin</th><th>feminin</th><th>neutral</th><th>Plural</th></tr><tr><td>ohne (Akk.)</td><td>ohne den / einen</td><td>ohne die / eine</td><td>ohne das / ein</td><td>ohne die / –</td></tr><tr><td>mit (Dat.)</td><td>mit dem / einem</td><td>mit der / einer</td><td>mit dem / einem</td><td>mit den / – (+n)</td></tr></table>', title:'ohne + Akkusativ, mit + Dativ', instr:'Ergänze den Artikel oder die Endung.',
   html:'<table><tr><th></th><th>maskulin</th><th>feminin</th><th>neutral</th><th>Plural</th></tr>' +
   '<tr><td><b>ohne</b> + Akk.</td><td>ohne ein<span class="hl">en</span> gut<span class="hl">en</span> Plan</td><td>ohne ein<span class="hl">e</span> gut<span class="hl">e</span> Idee</td><td>ohne ein gut<span class="hl">es</span> Werkzeug</td><td>ohne gut<span class="hl">e</span> Freunde</td></tr>' +
   '<tr><td><b>mit</b> + Dat.</td><td>mit ein<span class="hl">em</span> gut<span class="hl">en</span> Plan</td><td>mit ein<span class="hl">er</span> gut<span class="hl">en</span> Idee</td><td>mit ein<span class="hl">em</span> gut<span class="hl">en</span> Werkzeug</td><td>mit gut<span class="hl">en</span> Freunde<span class="hl">n</span></td></tr></table>' +
   '<p>Typical: Ich gehe nie <b>ohne meinen</b> Laptop aus dem Haus. Ich fahre <b>mit dem</b> Zug / <b>mit der</b> Bahn / <b>mit dem</b> Fahrrad. Er arbeitet <b>mit einem</b> alten Computer.</p>' +
   '<div class="tip">Opposites: <b>mit</b> Milch ↔ <b>ohne</b> Milch. Without an article (Kaffee ohne Zucker, mit Milch) you see no case at all, that is easy. With an article, check: ohne → <b>den / die / das</b>, <b>einen / eine / ein</b>. mit → <b>dem / der / dem</b>, <b>einem / einer / einem</b>.</div>',
   items:[
    {t:'gap', q:'Ich fahre jeden Tag mit ___ Fahrrad zur Arbeit. (das)', a:['dem'], e:'mit + Dativ; das Fahrrad → dem.', why:{'das':'mit always takes the Dativ: das → dem.', 'den':'den is Akkusativ m. or Dativ plural. das Fahrrad → dem.'}},
    {t:'gap', q:'Ohne ___ Laptop kann ich nicht arbeiten. (mein)', a:['meinen'], e:'ohne + Akkusativ; der Laptop → meinen.', why:{'meinem':'ohne takes the Akkusativ, not the Dativ: meinen.', 'mein':'Masculine Akkusativ needs -en: meinen.'}},
    {t:'gap', q:'Sie telefoniert mit ___ Kundin. (eine)', a:['einer'], e:'mit + Dativ; die Kundin → einer.', why:{'eine':'mit needs the Dativ: feminine → einer.', 'einem':'-em is for m/n nouns. die Kundin → einer.'}},
    {t:'mc', q:'Er geht nie ohne ___ Kaffee ins Büro.', o:['einen','einem','ein'], a:0, e:'ohne + Akkusativ; der Kaffee → einen.'},
    {t:'mc', q:'Ich arbeite gern mit ___ Kollegen zusammen.', o:['meine','meinen','meiner'], a:1, e:'mit + Dativ plural: meinen Kollegen.'},
    {t:'gap', q:'Wir fahren mit ___ Bahn nach Wiesbaden. (die)', a:['der'], e:'mit + Dativ; die Bahn → der.', why:{'die':'mit + Dativ: die → der.', 'dem':'Bahn is feminine → der.'}},
    {t:'mc', q:'Ein Mechaniker ohne ___ Werkzeug? Unmöglich!', o:['sein','seinem','seinen'], a:0, e:'das Werkzeug, Akkusativ: sein.'},
    {t:'order', w:'Ich fahre mit einem alten Fahrrad zur Uni', alt:['Ich fahre zur Uni mit einem alten Fahrrad'], e:'mit + Dativ: einem alten Fahrrad (adjective -en).'}
  ], more:[
    {t:'gap', q:'Ohne ___ Fahrkarte darf man nicht in den Zug. (eine)', a:['eine'], e:'ohne + Akkusativ; feminine Akkusativ = eine.', why:{'einer':'ohne takes the Akkusativ: eine.'}},
    {t:'gap', q:'Er spricht mit ___ Chef. (sein)', a:['seinem'], e:'mit + Dativ; der Chef → seinem.', why:{'seinen':'mit needs the Dativ: seinem.', 'seiner':'der Chef is masculine → seinem.'}},
    {t:'mc', q:'Kaffee mit oder ohne ___?', o:['Milch','der Milch','einer Milch'], a:0, e:'Uncountable things after mit / ohne usually have no article: mit Milch.'},
    {t:'gap', q:'Ich wohne mit zwei nett___ Studenten zusammen.', a:['en'], e:'Dativ plural, no article (only a number) → -en: mit zwei netten Studenten.', why:{'e':'After mit (Dativ) plural adjectives take -en.'}}
  ]},
 { id:'k5-g3', vid:{id:'9TgTYAeKnP0',t:'A2 Lesson 15: Das Verb „werden“',min:10}, easy:'<b>werden</b> = to become / to get. Ich <b>werde</b> Ingenieurin. Es <b>wird</b> kalt. Careful with the irregular forms: du <b>wirst</b>, er <b>wird</b>. Perfekt with <b>sein</b>: Sie <b>ist</b> Ärztin <b>geworden</b>. It has a second job: <b>werden + infinitive</b> (the basic verb, like anrufen) talks about the future: Ich <b>werde</b> dich <b>anrufen</b>.', vids:[{"id": "Sa0whvtYau8", "t": "A2 Lesson 45: Traumberufe und Berufswünsche", "c": "Learn German"}], a1t:'sein and haben: the other two key verbs', a1:'<p><b>sein</b>, <b>haben</b> and <b>werden</b> are the three most important German verbs. All three are irregular.</p><table><tr><th></th><th>sein</th><th>haben</th><th>werden</th></tr><tr><td>ich</td><td>bin</td><td>habe</td><td>werde</td></tr><tr><td>du</td><td>bist</td><td>hast</td><td><b>wirst</b></td></tr><tr><td>er / sie / es</td><td>ist</td><td>hat</td><td><b>wird</b></td></tr><tr><td>wir</td><td>sind</td><td>haben</td><td>werden</td></tr><tr><td>ihr</td><td>seid</td><td>habt</td><td>werdet</td></tr><tr><td>sie / Sie</td><td>sind</td><td>haben</td><td>werden</td></tr><tr><td>Perfekt</td><td>ist gewesen</td><td>hat gehabt</td><td>ist geworden</td></tr></table><p>Jobs come <b>without article</b>: Ich bin Student. Ich werde Ingenieur. But with an adjective: Ich bin ein <b>guter</b> Student.</p>', title:'Das Verb werden', instr:'Ergänze die richtige Form von „werden“.',
   html:'<table><tr><th>werden</th><th>Präsens</th><th>Beispiel</th></tr>' +
   '<tr><td>ich</td><td>werde</td><td>Ich werde Ingenieur.</td></tr>' +
   '<tr><td>du</td><td><span class="hl">wirst</span></td><td>Was wirst du nach dem Studium?</td></tr>' +
   '<tr><td>er / sie / es</td><td><span class="hl">wird</span></td><td>Es wird dunkel.</td></tr>' +
   '<tr><td>wir</td><td>werden</td><td>Wir werden immer besser.</td></tr>' +
   '<tr><td>ihr</td><td>werdet</td><td>Ihr werdet bestimmt Freunde.</td></tr>' +
   '<tr><td>sie / Sie</td><td>werden</td><td>Sie werden Eltern.</td></tr></table>' +
   '<table><tr><th>werden +</th><th>Beispiel</th></tr><tr><td>Beruf (no article)</td><td>Sunita wird Ärztin.</td></tr><tr><td>Adjektiv</td><td>Das Wetter wird schön. Er wird müde.</td></tr><tr><td>Zahl / Alter</td><td>Lena wird 30.</td></tr><tr><td>Perfekt: ist geworden</td><td>Ravi ist Ingenieur geworden.</td></tr></table>' +
   '<p><b>Second job: the future.</b> werden in position 2, the other verb as an infinitive at the end. Germans use it for promises, plans and guesses.</p><table><tr><th>werden + infinitive</th><th></th></tr><tr><td>Ich <b>werde</b> dir <b>helfen</b>.</td><td>promise</td></tr><tr><td>Nächstes Jahr <b>werden</b> wir <b>umziehen</b>.</td><td>plan</td></tr><tr><td>In 20 Jahren <b>wird</b> man weniger im Büro <b>arbeiten</b>.</td><td>guess about the future</td></tr></table>' +
   '<div class="tip">Don\'t confuse: <b>werden</b> = to become. English „will“ is often just the present tense in German: Ich <b>rufe</b> dich morgen <b>an</b>. And <b>bekommen</b> = to get / receive, not „become“! Ich bekomme ein Geschenk.</div>',
   items:[
    {t:'gap', q:'Was ___ du nach dem Studium? (werden)', a:['wirst'], e:'du → wirst (irregular: du wirst, er wird).', why:{'werdest':'du → wirst.', 'wird':'wird is for er/sie/es. du → wirst.'}},
    {t:'gap', q:'Im Winter ___ es früh dunkel. (werden)', a:['wird'], e:'es → wird.', why:{'werdet':'werdet is for ihr. es → wird.', 'wirst':'wirst is for du. es → wird.'}},
    {t:'gap', q:'Ich möchte Programmierer ___. (werden)', a:['werden'], e:'After möchte the infinitive goes to the end: werden.'},
    {t:'gap', q:'Wir ___ immer besser in Deutsch. (werden)', a:['werden'], e:'wir → werden.', why:{'werdet':'werdet is for ihr. wir → werden.'}},
    {t:'mc', q:'Ravi ist Ingenieur ___.', o:['geworden','gewordet','geworden sein'], a:0, e:'Perfekt of werden: ist + geworden.'},
    {t:'mc', q:'Sie ___ nächste Woche 25.', o:['wird','werdet','wirst'], a:0, e:'sie (she) → wird. 25 werden = to turn 25.'},
    {t:'mc', q:'Ich ___ jeden Monat mein Gehalt.', o:['werde','bekomme','wird'], a:1, e:'bekommen = to get / receive.'},
    {t:'order', w:'Meine Schwester ist Krankenpflegerin geworden', e:'werden takes sein in the Perfekt: ist … geworden.'}
  ], more:[
    {t:'gap', q:'Ihr ___ bestimmt gute Kollegen. (werden)', a:['werdet'], e:'ihr → werdet.', why:{'werden':'ihr → werdet.', 'wird':'wird is for er/sie. ihr → werdet.'}},
    {t:'gap', q:'Er ___ nervös, wenn er telefonieren muss. (werden)', a:['wird'], e:'er → wird. (In the wenn-part muss goes to the end.)', why:{'werdet':'er → wird.', 'wirst':'wirst is for du. er → wird.'}},
    {t:'mc', q:'Mein Traum: Ich ___ Pilotin.', o:['werde','bekomme','wird'], a:0, e:'ich → werde. werden = to become; bekommen = to receive.'},
    {t:'gap', q:'Das Wetter ist schön ___. (werden, Partizip)', a:['geworden'], e:'Perfekt of werden: ist geworden.', why:{'gewordet':'werden is irregular: geworden.', 'worden':'worden is only used for the passive. Here: geworden.'}},
    {t:'gap', q:'Jonas ___ nach der Ausbildung Mechatroniker geworden. (Perfekt: haben oder sein?)', a:['ist'], e:'werden takes sein in the Perfekt: er ist geworden.', why:{'hat':'werden forms the Perfekt with sein: ist geworden.'}},
    {t:'gap', q:'Früher ___ Frau Berger Sekretärin, heute arbeitet sie in der Personalabteilung. (sein, Präteritum)', a:['war'], e:'sein in the past: sie war.', why:{'ist':'ist is present. Früher → war.'}},
    {t:'gap', q:'Ich habe die Stelle bekommen, weil ich schon viel Erfahrung ___. (haben, Präteritum)', a:['hatte'], e:'haben in the past: ich hatte, at the end of the weil-part.', why:{'habe':'The story is in the past → hatte.'}},
    {t:'order', pre:'Ich glaube,', w:'dass Sunita eine sehr gute Ärztin wird', e:'dass → wird at the very end.'},
    {t:'gap', q:'Keine Sorge, ich ___ dir morgen helfen. (werden)', a:['werde'], e:'Future: werden + infinitive (helfen). ich → werde.', why:{'wird':'ich → werde.', 'werden':'ich → werde.'}},
    {t:'mc', q:'Welcher Satz spricht über die Zukunft?', o:['Ich bin Arzt geworden.','Mir wird kalt.','Viele Leute werden zu Hause arbeiten.'], a:2, e:'werden + infinitive (arbeiten) = future.'},
    {t:'order', w:'Nächstes Jahr werde ich eine neue Stelle suchen', alt:['Ich werde nächstes Jahr eine neue Stelle suchen'], e:'werde in position 2, the infinitive suchen at the end.'}
  ]}
],

hoeren: [
 { id:'k5-hb1', buch:{b:'KB', t:'1.48 und 1.49', note:'Kapitel 5, Aufgabe 3a, b und d'}, title:'Hören 1: Schnell, der Zug!', sit:'Zwei Kollegen müssen zu einem Termin nach Wiesbaden. Sie sind spät dran und kaufen die Fahrkarten am Schalter.',
   items:[
    {t:'mc', q:'Warum fahren die zwei nach Wiesbaden?', o:['Sie besuchen einen wichtigen Kunden.','Sie machen Urlaub.','Sie besuchen Freunde.'], a:0},
    {t:'tf', q:'Sie haben die Fahrkarten schon online gekauft.', a:false, e:'Er hat es vergessen, weil er an der Präsentation gearbeitet hat.'},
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
    {t:'mc', q:'Welcher Anrufer ist höflicher?', o:['Gespräch 1: Herr Lindner','Gespräch 2: Herr Klein'], a:1, e:'Herr Klein sagt seinen Namen, wiederholt die Nummer und bedankt sich.'},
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
    {t:'mc', q:'Wer arbeitet am längsten in der Firma?', o:['Frau Berger','Jonas','Anil'], a:0},
    {t:'tf', q:'Frau Berger hilft neuen Kollegen bei Fragen zum Vertrag.', a:true},
    {t:'mc', q:'Wer arbeitet auch nachts?', o:['Frau Berger','Jonas','Anil'], a:1},
    {t:'tf', q:'Jonas ist schon Ingenieur.', a:false, e:'Er möchte Ingenieur werden und studiert nebenbei.'},
    {t:'mc', q:'Was macht Anil bei der Arbeit?', o:['Er hilft bei Problemen mit Computern.','Er arbeitet in der Produktion.','Er schreibt Verträge.'], a:0},
    {t:'tf', q:'Für Anil ist Telefonieren auf Deutsch heute immer noch genauso schwer wie am Anfang.', a:false, e:'Er wird jeden Tag besser.'}
   ]},
 { id:'k5-l2', title:'Lesen 2: Stellenanzeigen', kind:'Stellenmarkt · Ingolstadt und Umgebung', instr:'Lies die Anzeigen. Welche Anzeige passt zu wem? Wähle a, b, c oder „keine“.',
   text:'a) Werkstudent/in IT-Support (m/w/d) gesucht! Du studierst in Ingolstadt und hast Spaß an Technik? Du hilfst unseren Mitarbeitern bei Problemen mit Laptop und Software. 15 bis 20 Stunden pro Woche, flexible Arbeitszeiten, auch Homeoffice möglich. Deutsch und Englisch.\n\nb) Café am Theater sucht freundliche Servicekraft für das Wochenende (Samstag und Sonntag, 8 bis 14 Uhr). Ohne Erfahrung? Kein Problem, wir zeigen dir alles. Gute Deutschkenntnisse nötig.\n\nc) Fahrradkuriere gesucht! Bist du fit und fährst gern Rad? Wir liefern Essen in der ganzen Stadt. Eigenes Fahrrad und Smartphone nötig. Du bestimmst selbst, wann du arbeitest. Bezahlung pro Lieferung.',
   gloss:[['(m/w/d)','male/female/diverse (all genders)'],['die Servicekraft','waiter, waitress (service staff)'],['nötig','necessary'],['liefern','to deliver'],['bestimmen','to decide']],
   items:[
    {t:'mc', q:'Ravi studiert Informatik und sucht einen Job für die Uni-Zeit, am liebsten mit Computern.', o:['a','b','c','keine'], a:0},
    {t:'mc', q:'Mira hat unter der Woche Kurse und möchte nur am Wochenende arbeiten. Sie hat noch nie gekellnert.', o:['a','b','c','keine'], a:1},
    {t:'mc', q:'Paul hat kein Fahrrad und kein Auto. Er sucht einen Job als Fahrer.', o:['a','b','c','keine'], a:3},
    {t:'mc', q:'Jenisha ist sportlich und möchte selbst entscheiden, wann sie arbeitet.', o:['a','b','c','keine'], a:2},
    {t:'tf', q:'Für den Job im Café braucht man Erfahrung.', a:false, e:'„Ohne Erfahrung? Kein Problem.“'},
    {t:'tf', q:'Beim IT-Support kann man manchmal auch zu Hause arbeiten.', a:true}
   ]}
],

schreiben: [
 { id:'k5-w1', chk:[['\\b(werde|werden|wirst|wird)\\b','gi',1,'A sentence with „werden“'],['\\b(ein|mein|dein|sein|ihr|unser|kein)(e|en|em|er)? [a-zäöüß]+(e|en|er|es) [A-ZÄÖÜ]','g',1,'An adjective after ein / mein (ein guter Job)'],['\\b(mit|ohne)\\b','gi',1,'mit or ohne'],['(Beruf|Arbeit|Job|Stelle)','i',1,'Your job or your dream job']], title:'Schreiben 1: Mein Traumberuf', min:40,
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
 { id:'k5-s4', opt:true, t:'talk', title:'Monolog: Mein Beruf, mein Traumberuf', sit:'Wie Goethe A2, Sprechen Teil 2: Erzähl deinem Partner von deiner Arbeit oder deinem Studium und deinem Traumberuf (1 bis 2 Minuten).',
   points:['Was machst du jetzt? Wo? Wie viele Stunden?','Was gefällt dir, was gefällt dir nicht?','Was ist dein Traumberuf? Was möchtest du werden?','Was musst du dafür noch lernen?','Wie sieht dein Arbeitstag in 10 Jahren aus?'],
   model:'Zurzeit studiere ich in Ingolstadt, und am Wochenende arbeite ich in einem Hotel. Die Arbeit ist anstrengend, aber ich habe sehr nette Kollegen, und ich lerne viel Deutsch. Nicht so gut gefällt mir, dass ich oft früh aufstehen muss. Mein Traumberuf ist Datenanalystin. Ich möchte in einer großen Firma mit einem internationalen Team arbeiten. Dafür muss ich noch besser Deutsch lernen und mehr Erfahrung mit SQL sammeln. In zehn Jahren arbeite ich vielleicht drei Tage im Büro und zwei Tage im Homeoffice.' }
],

aussprache: { id:'k5-aus', title:'m oder n?',
  html:'<p><b>m</b> and <b>n</b> are both humming sounds, but your mouth does different things. For <b>m</b> your <b>lips are closed</b>: <b>M</b>ann, ko<b>mm</b>en. For <b>n</b> your lips are open and the <b>tip of your tongue</b> touches the top behind your teeth: <b>N</b>ame, ke<b>nn</b>en.</p><p>Be careful at the end of words, especially in the Dativ: mit de<b>m</b> Zug (lips close!) ↔ mit de<b>n</b> Kindern. eine<b>m</b> / eine<b>n</b> makes a real difference: Ich spreche mit eine<b>m</b> Kollegen.</p><div class="tip">Practise in pairs: dem / den, einem / einen, im / in, Mann / man. Put a finger on your lips: for m they must close.</div>',
  groups:[ {label:'m', words:['mit','Mann','Montag','Termin','umsteigen','Mechaniker','kommen','Name']},
           {label:'n', words:['nein','neun','Bahn','Kunde','Ankunft','Kino','können','nehmen']} ],
  tongue:'Mein Nachbar Norbert nimmt montags um neun meistens nur noch Nudeln mit.',
  instr:'m oder n? Wähle den Buchstaben und sag das Wort dann laut.',
  items:[
   {t:'mc', q:'_ittag (noon)', o:['m','n'], a:0},
   {t:'mc', q:'Bah_ (railway)', o:['m','n'], a:1},
   {t:'mc', q:'Ter_in (appointment)', o:['m','n'], a:0},
   {t:'mc', q:'u_steigen (to change trains)', o:['m','n'], a:0},
   {t:'mc', q:'A_kunft (arrival)', o:['m','n'], a:1},
   {t:'mc', q:'Ki_o (cinema)', o:['m','n'], a:1},
   {t:'mc', q:'Ich fahre mit de_ Zug. (der Zug)', o:['m','n'], a:0},
   {t:'mc', q:'Ich spiele mit de_ Kindern. (Plural)', o:['m','n'], a:1}
  ]},

test: { id:'k5-test', items:[
 {t:'mc', q:'Wer repariert Autos?', o:['der Mechaniker','der Friseur','der Koch'], a:0, e:'der Mechaniker repairs cars. A Friseur cuts hair, a Koch cooks.'},
 {t:'gap', q:'Ich arbeite nur 20 Stunden pro Woche, also ___. (part-time)', a:['Teilzeit|in Teilzeit'], e:'20 hours a week = part-time = Teilzeit. Full-time = Vollzeit.'},
 {t:'mc', q:'Welches Wort passt nicht?', o:['Bewerbung','Vorstellungsgespräch','Gleis','Stelle'], a:2, e:'Bewerbung, Vorstellungsgespräch and Stelle are about jobs. das Gleis = platform.'},
 {t:'gap', q:'Einfach oder hin und ___?', a:['zurück'], e:'hin und zurück = there and back (a return ticket).'},
 {t:'mc', q:'Der Zug fährt nicht direkt. Sie müssen in Mannheim ___.', o:['umsteigen','aussteigen','einsteigen'], a:0, e:'The train is not direct → you change trains: umsteigen.'},
 {t:'mc', q:'Herr Weis ist nicht da. Kann ich etwas ___?', o:['ausrichten','anrufen','verbinden'], a:0, e:'Kann ich etwas ausrichten? = Can I take a message?'},
 {t:'gap', q:'Sie ist eine sehr gut___ Ärztin.', a:['e'], e:'eine + feminine noun in the Nominativ → -e.', why:{'er':'Ärztin is feminine → -e.', 'en':'Nominativ feminine → -e.'}},
 {t:'gap', q:'Das ist ein neu___ Kollege.', a:['er'], e:'ein + masculine Nominativ → -er.', why:{'e':'After ein the adjective shows the masculine: -er.', 'en':'Nominativ masculine → -er.'}},
 {t:'gap', q:'Ich habe ein klein___ Büro.', a:['es'], e:'ein + neuter Akkusativ → -es.', why:{'e':'After ein the adjective shows the neuter: -es.'}},
 {t:'gap', q:'Wir suchen einen freundlich___ Mitarbeiter.', a:['en'], e:'einen (Akkusativ masculine) → -en.', why:{'er':'Akkusativ after einen → -en.', 'e':'After einen the ending is -en.'}},
 {t:'mc', q:'Er arbeitet bei ___ Firma.', o:['einer großen','eine große','einem großen'], a:0, e:'bei + Dativ; die Firma → einer großen Firma.'},
 {t:'gap', q:'Ich fahre mit ___ Bus. (der)', a:['dem'], e:'mit + Dativ; der Bus → dem.', why:{'den':'mit needs the Dativ: dem.', 'der':'mit + Dativ: der → dem.'}},
 {t:'gap', q:'Ohne ___ Handy gehe ich nicht aus dem Haus. (mein)', a:['mein'], e:'ohne + Akkusativ; das Handy → mein (no ending).', why:{'meinem':'ohne takes the Akkusativ: mein Handy.', 'meinen':'das Handy is neuter: mein.'}},
 {t:'mc', q:'Kaffee ohne ___ Zucker, bitte.', o:['–','dem','einem'], a:0, e:'Zucker is uncountable: ohne Zucker, no article.'},
 {t:'gap', q:'Was ___ du nach dem Studium? (werden)', a:['wirst'], e:'du → wirst.', why:{'wird':'du → wirst.', 'werdest':'du → wirst.'}},
 {t:'gap', q:'Es ___ kalt. (werden)', a:['wird'], e:'es → wird.', why:{'werdet':'es → wird.', 'wirst':'wirst is for du. es → wird.'}},
 {t:'mc', q:'Mira ist Ärztin ___.', o:['geworden','gewesen worden','gewerdet'], a:0, e:'Perfekt of werden: ist geworden.'},
 {t:'tf', q:'Bei „mit dem Zug“ sind die Lippen am Ende von „dem“ geschlossen.', a:true, e:'For m the lips close (dem). For n they stay open.'},
 {t:'mc', q:'Was ist die BahnCard?', o:['eine Karte für Rabatt bei der Bahn','eine Fahrkarte für einen Tag','ein Ausweis für Studenten'], a:0, e:'With a BahnCard you get a discount on train tickets.'},
 {t:'order', w:'Ich möchte nach dem Studium Ingenieurin werden', e:'möchte in position 2, the infinitive werden at the end.'}
]}
};

/* Book audio: track numbers from Klett's official transcript downloads (Netzwerk A2.1, CD 1) */
window.KAP[5].buch = [
  { b: 'KB', t: '1.47', note: 'Aufgabe 1b (beim Friseur)' },
  { b: 'KB', t: '1.48', note: 'Aufgabe 3a und b' }, { b: 'KB', t: '1.49', note: 'Aufgabe 3d (am Fahrkartenschalter)' },
  { b: 'KB', t: '1.50', note: 'Aufgabe 5b' },
  { b: 'KB', t: '1.51', note: 'Aufgabe 10a (Aussprache)' }, { b: 'KB', t: '1.52', note: 'Aufgabe 10b (Aussprache)' },
  { b: 'KB', t: '1.53', note: 'Gut gesagt: Am Telefon' },
  { b: 'KB', t: '1.54', note: 'Aufgabe 12a, Gespräch 1' }, { b: 'KB', t: '1.55', note: 'Aufgabe 12a, Gespräch 2' },
  { b: 'AB', t: '1.38', note: 'Übung 1a, Gespräch 1' }, { b: 'AB', t: '1.39', note: 'Übung 1a, Gespräch 2' },
  { b: 'AB', t: '1.40', note: 'Übung 7b (Interviews: Berufe)' }, { b: 'AB', t: '1.41', note: 'Übung 10 (Aussprache)' },
  { b: 'AB', t: '1.42', note: 'Übung 12b, Gespräch 1' }, { b: 'AB', t: '1.43', note: 'Übung 12b, Gespräch 2' },
  { b: 'AB', t: '1.44', note: 'Das kann ich nach Kapitel 5, R1' }
];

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
