/* Kapitel 12: Typisch, oder? Original material written for this site. */
(window.KAP = window.KAP || {})[12] = {
n: 12, title: 'Typisch, oder?', en: 'Typical, right?', hours: 10,
intro: 'In diesem Kapitel geht es um andere Kulturen: Feste, Benehmen, du oder Sie und Klischees. Was ist typisch deutsch, und was ist nur ein Klischee? In der Grammatik lernst du, ein Ziel zu nennen (um … zu, damit), Personen und Dinge genauer zu beschreiben (der Mann, den ich kenne) und Sätze sicher zu verbinden. Das ist das letzte Kapitel im Buch. Danach kommt noch das Extra-Kapitel, dann bist du bereit für die Prüfung!',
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
culture: { title: 'Landeskunde: Feste, gutes Benehmen und du oder Sie', html:
 '<p>In den deutschsprachigen Ländern gibt es viele <b>Bräuche</b>, und fast jede Region hat eigene. Im Februar oder März feiert man im Rheinland <b>Karneval</b>, in Bayern heißt das Fest <b>Fasching</b> und in Basel <b>Fasnacht</b>. In Bayern steht im Mai in vielen Dörfern ein großer <b>Maibaum</b>. Im Herbst danken die Menschen auf dem Land beim <b>Erntedankfest</b> für Obst, Gemüse und Brot. Am 11. November gehen Kinder am Abend mit bunten <b>Laternen</b> durch die Straßen.</p>' +
 '<p>Ein paar Regeln helfen im Alltag: Vor dem Essen sagt man „Guten Appetit“. Beim <b>Anstoßen</b> sieht man sich in die Augen und sagt „Prost“ oder „Zum Wohl“. Zu einer Einladung bringt man eine Kleinigkeit mit, zum Beispiel Blumen oder Schokolade. In vielen Wohnungen zieht man die Schuhe aus. Frag einfach: „Soll ich die Schuhe ausziehen?“</p>' +
 '<p><b>Du oder Sie?</b> Zu Kindern, Freunden, der Familie und anderen Studierenden sagt man <b>du</b>. Zu fremden Erwachsenen, beim Arzt und auf dem Amt sagt man <b>Sie</b>. In vielen Firmen duzen sich heute alle, in anderen nicht. Das Du bietet normalerweise die ältere Person oder die Chefin an: „Wollen wir uns duzen?“ Bist du nicht sicher? Dann ist <b>Sie</b> immer richtig.</p>' },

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
 {id:'k12-015', de:'unhöflich', en:'impolite', ex:'Es ist unhöflich, laut zu telefonieren.', g:'Benehmen'},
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
 {id:'k12-043', de:'ähnlich', en:'similar', ex:'Unsere Kulturen sind sehr ähnlich.', g:'Kulturen und Klischees'},
 // Verbinden
 {id:'k12-044', de:'das Ziel', pl:'die Ziele', en:'aim, goal; destination', ex:'Mein Ziel ist die Prüfung B1.', g:'Ziele und Verbinden'},
 {id:'k12-045', de:'um … zu', en:'in order to', ex:'Ich lerne Deutsch, um hier zu arbeiten.', g:'Ziele und Verbinden'},
 {id:'k12-046', de:'damit', en:'so that', ex:'Sprich langsam, damit ich dich verstehe.', g:'Ziele und Verbinden'},
 {id:'k12-047', de:'obwohl', en:'although', ex:'Er geht spazieren, obwohl es regnet.', g:'Ziele und Verbinden'},
 {id:'k12-048', de:'erreichen', f:'hat erreicht', en:'to reach, to achieve', ex:'Du hast dein Ziel erreicht!', g:'Ziele und Verbinden'},
 {id:'k12-049', de:'überall', en:'everywhere', ex:'Freundliche Menschen gibt es überall.', g:'Ziele und Verbinden'},
 {id:'k12-050', de:'die Bedeutung', pl:'die Bedeutungen', en:'meaning', ex:'Welche Bedeutung hat das Fest?', g:'Ziele und Verbinden'}
],

grammar: [
 { id:'k12-g1', easy:'Both answer <b>Wozu?</b> (What for?). <b>Same person</b> in both parts → <b>um … zu</b> + the basic verb: Ich lerne, <b>um</b> die Prüfung <b>zu</b> bestehen. <b>Two different people</b> → <b>damit</b>: Ich spreche langsam, <b>damit du</b> mich <b>verstehst</b>.', vids:[{id:'QymIz42WLx0',t:'How to use damit and um + zu + Infinitiv',c:'With English explanations'},{id:'7PFtwz8kqMc',t:'damit oder um … zu? Finale Nebensätze (A2/B1)',c:'In German'}], a1t:'Trennbare Verben: anrufen, einkaufen', a1:'<p>With verbs you can split, <b>zu</b> goes <b>into</b> the verb. So first check: does the verb split?</p><table><tr><th>Infinitive</th><th>Sentence</th><th>with zu</th></tr><tr><td>lernen</td><td>Ich lerne.</td><td>um <b>zu</b> lernen</td></tr><tr><td>anrufen</td><td>Ich rufe Oma <b>an</b>.</td><td>um Oma an<b>zu</b>rufen</td></tr><tr><td>einkaufen</td><td>Ich kaufe <b>ein</b>.</td><td>um ein<b>zu</b>kaufen</td></tr><tr><td>besuchen</td><td>Ich besuche dich.</td><td>um dich <b>zu</b> besuchen</td></tr></table>', title:'Wozu? um … zu und damit', instr:'Ergänze um, zu oder damit und ordne die Sätze.',
   html:'<table><tr><th></th><th>Hauptsatz</th><th>Ziel (goal)</th></tr>' +
   '<tr><td>same person</td><td><b>Ich</b> lerne Deutsch,</td><td><span class="hl">um</span> in Deutschland <span class="hl">zu</span> arbeiten.</td></tr>' +
   '<tr><td>same person</td><td><b>Ich</b> gehe in die Stadt,</td><td><span class="hl">um</span> ein<span class="hl">zu</span>kaufen.</td></tr>' +
   '<tr><td>two people</td><td><b>Ich</b> erkläre es noch einmal,</td><td><span class="hl">damit du</span> es <span class="hl">verstehst</span>.</td></tr></table>' +
   '<p>In the <b>um … zu</b> part there is <b>no subject</b>: not „um ich zu arbeiten“. With <b>damit</b> you need a subject, and the verb goes to the end as after weil.</p>' +
   '<table><tr><th>Question</th><th>Asks for</th><th>Answer with</th></tr><tr><td>Warum?</td><td>the reason</td><td>weil: …, weil ich Hunger habe.</td></tr><tr><td>Wozu?</td><td>the goal</td><td>um … zu: …, um etwas zu essen.</td></tr></table>' +
   '<div class="tip">Leave out <b>möchte</b> and <b>wollen</b>: not „um zu lernen wollen“, just <b>um zu lernen</b>. The goal is already in um … zu. Always put a <b>comma</b> before um and damit.</div>',
   items:[
    {t:'mc', q:'Ich fahre nach Köln, ___ den Karneval zu sehen.', o:['damit','um','weil'], a:1, e:'Same person (ich) and zu + infinitive → um … zu.'},
    {t:'mc', q:'Ich mache das Fenster zu, ___ die Nachbarn nichts hören.', o:['damit','um','für'], a:0, e:'Two different subjects (ich, die Nachbarn) → damit.'},
    {t:'gap', q:'Sie lernt jeden Tag, um die Prüfung ___ bestehen.', a:['zu'], e:'um … zu + infinitive: zu stands directly before the infinitive.', why:{'damit':'um and zu belong together → zu bestehen.'}},
    {t:'gap', q:'Mein Vater ruft an, ___ ich den Termin nicht vergesse.', a:['damit'], e:'Two subjects (mein Vater, ich) → damit.', why:{'um':'um … zu has no subject of its own. Here you see ich → damit.', 'dass':'A goal → damit.'}},
    {t:'mc', q:'Ich gehe in den Supermarkt, um ___.', o:['zu einkaufen','einkaufen zu','einzukaufen'], a:2, e:'einkaufen can be split → ein-zu-kaufen, one word.'},
    {t:'mc', q:'Welcher Satz ist richtig?', o:['Ich spare, um ich eine Reise zu machen.','Ich spare, um eine Reise zu machen.','Ich spare, um eine Reise machen.'], a:1, e:'No subject after um, and zu before the infinitive.'},
    {t:'order', w:'Ich brauche Geld, um meine Familie zu besuchen', e:'um, then the object, zu + infinitive at the end.'},
    {t:'order', w:'Ich spreche leise, damit das Baby schläft', e:'damit + subject, the verb at the end.'}
  ], more:[
    {t:'gap', q:'Wir treffen uns, ___ das Fest zu planen.', a:['um'], e:'Same person, zu + infinitive → um.', why:{'damit':'You see zu + infinitive → um.'}},
    {t:'gap', q:'Er schreibt alles auf, ___ er nichts vergisst.', a:['damit'], e:'After the gap there is a subject (er) and a verb → damit. Same person is possible with damit too.', why:{'um':'After um there is no subject. Here you see er → damit.'}},
    {t:'mc', q:'Wozu lernst du Deutsch?', o:['Weil es regnet.','Um hier zu studieren.','Damit zu studieren.'], a:1, e:'Wozu? asks for the goal → um … zu.'},
    {t:'mc', q:'Ich nehme das Handy, um dich ___.', o:['anzurufen','zu anrufen','anrufen zu'], a:0, e:'anrufen can be split → an-zu-rufen.'},
    {t:'order', w:'Die Gäste kommen früher, um uns zu helfen', e:'Same person (die Gäste) → um … zu.'},
    {t:'order', w:'Wir machen Kerzen an, damit es gemütlich ist', e:'Different subjects (wir, es) → damit, verb at the end.'}
  ]},
 { id:'k12-g2', vid:{id:'-ArdZ0v55dM',t:'A2 Lesson 19: Relativsätze im Akkusativ',min:11}, easy:'In Kapitel 10 you learned: der Mann, <b>der</b> dort steht (he does something). Now somebody <b>else</b> does something: der Mann, <b>den ich</b> kenne (I know him). Only the masculine form changes: <b>der → den</b>. die, das and plural die stay the same.', vids:[{id:'wAytibSksmo',t:'Relative Clauses Part 2: Accusative Case (A2-B1)',c:'Learn German, with English explanations'}], a1t:'Nominativ und Akkusativ: der, den', a1:'<p>Find the subject first. Who does something? That is the Nominativ. The other one is the Akkusativ.</p><table><tr><th></th><th>m</th><th>f</th><th>n</th><th>Plural</th></tr><tr><td>Nominativ</td><td><b>der</b> Gast</td><td><b>die</b> Regel</td><td><b>das</b> Fest</td><td><b>die</b> Leute</td></tr><tr><td>Akkusativ</td><td><b>den</b> Gast</td><td><b>die</b> Regel</td><td><b>das</b> Fest</td><td><b>die</b> Leute</td></tr></table><p>Verbs like sehen, kennen, haben, kaufen, treffen, mögen, essen take the Akkusativ.</p>', title:'Relativsätze im Akkusativ', instr:'der, den, die oder das? Ergänze.',
   html:'<table><tr><th></th><th>Two sentences</th><th>One sentence</th></tr>' +
   '<tr><td>m</td><td>Der Gast ist nett. Ich kenne <b>ihn</b>.</td><td>Der Gast, <span class="hl">den</span> ich kenne, ist nett.</td></tr>' +
   '<tr><td>f</td><td>Die Regel ist neu. Ich verstehe <b>sie</b> nicht.</td><td>Die Regel, <span class="hl">die</span> ich nicht verstehe, ist neu.</td></tr>' +
   '<tr><td>n</td><td>Das Fest ist alt. Wir feiern <b>es</b>.</td><td>Das Fest, <span class="hl">das</span> wir feiern, ist alt.</td></tr>' +
   '<tr><td>Plural</td><td>Die Leute sind lustig. Ich treffe <b>sie</b>.</td><td>Die Leute, <span class="hl">die</span> ich treffe, sind lustig.</td></tr></table>' +
   '<table><tr><th>der or den?</th><th>Example</th></tr><tr><td>Next comes a verb or an object, no new subject → <b>der</b></td><td>der Mann, <b>der</b> mich kennt</td></tr><tr><td>Next comes a new subject → <b>den</b></td><td>der Mann, <b>den ich</b> kenne</td></tr></table>' +
   '<div class="tip">The gender comes from the word <b>before</b> the comma, the case comes from the job <b>inside</b> the Relativsatz. The verb goes to the end, and there is a comma before and after.</div>',
   items:[
    {t:'mc', q:'Der Kollege, ___ ich gestern getroffen habe, kommt aus Brasilien.', o:['der','den','dem'], a:1, e:'ich is the subject, I met him → Akkusativ: den.'},
    {t:'mc', q:'Der Kollege, ___ aus Brasilien kommt, heißt Rafael.', o:['der','den','das'], a:0, e:'He comes from Brazil, he is the subject → Nominativ: der.'},
    {t:'gap', q:'Das ist die Torte, ___ Oma gebacken hat.', a:['die'], e:'die Torte → feminine, Akkusativ: die.', why:{'den':'den is for masculine words. die Torte → die.', 'das':'die Torte → die.'}},
    {t:'gap', q:'Kennst du den Film, ___ wir gesehen haben?', a:['den'], e:'der Film, wir is the subject → den.', why:{'der':'wir is the subject, the film is the object → den.', 'dem':'sehen + Akkusativ → den.'}},
    {t:'gap', q:'Das Fest, ___ wir im Herbst feiern, heißt Dashain.', a:['das'], e:'das Fest → neuter: das.', why:{'dass':'A relative word is written with one s: das.', 'den':'das Fest → das.'}},
    {t:'mc', q:'Die Freunde, ___ ich eingeladen habe, bringen Salat mit.', o:['den','denen','die'], a:2, e:'Plural, Akkusativ → die.'},
    {t:'order', w:'Das ist der Mann, den ich im Zug getroffen habe', e:'den + subject ich, the verb at the end.'},
    {t:'order', w:'Hier ist das Buch, das du gesucht hast', e:'das Buch → das, the verb at the end.'}
  ], more:[
    {t:'gap', q:'Der Pullover, ___ du trägst, gefällt mir.', a:['den'], e:'du is the subject, der Pullover is the object → den.', why:{'der':'du is the subject → den.'}},
    {t:'gap', q:'Der Nachbar, ___ über uns wohnt, ist sehr laut.', a:['der'], e:'He lives there, he is the subject → der.', why:{'den':'There is no other subject → der.'}},
    {t:'mc', q:'Ein Wort, ___ ich nicht aussprechen kann: „Eichhörnchen“.', o:['dass','das','den'], a:1, e:'das Wort → das, with one s.'},
    {t:'mc', q:'Die Regeln, ___ in Japan gelten, kenne ich nicht.', o:['die','den','das'], a:0, e:'Plural → die (here Nominativ).'},
    {t:'gap', q:'Wie heißt die Frau, ___ du begrüßt hast?', a:['die'], e:'die Frau → die.', why:{'den':'die Frau is feminine → die.', 'der':'begrüßen + Akkusativ → die.'}},
    {t:'order', w:'Der Tee, den wir in Nepal trinken, ist sehr süß', e:'The Relativsatz stands in the middle, with a comma before and after.'}
  ]},
 { id:'k12-g3', vid:{id:'usRE0VHXQ6U',t:'A2 Lesson 13: Nebensätze mit obwohl',min:10}, easy:'<b>obwohl</b> = although: Er kommt, <b>obwohl</b> er krank <b>ist</b>. It works like weil: the verb goes to the end. You also know <b>trotzdem</b> = still, anyway: Er ist krank. <b>Trotzdem kommt</b> er. Same idea, different word order. This topic also sorts all the linking words you know, which you need for the exam and for B1.', vids:[], a1t:'und, aber, oder, denn: Position 0', a1:'<p>These four change <b>nothing</b>. They stand between two normal sentences and don’t count as a position.</p><table><tr><th>Sentence 1</th><th>0</th><th>1</th><th>2 (verb)</th><th></th></tr><tr><td>Ich bin müde,</td><td><b>aber</b></td><td>ich</td><td>gehe</td><td>noch aus.</td></tr><tr><td>Ich bleibe hier,</td><td><b>denn</b></td><td>es</td><td>regnet.</td><td></td></tr></table>', title:'obwohl und alle Verbindungswörter', instr:'Welches Wort passt? Achte auf die Position vom Verb.',
   html:'<table><tr><th>Meaning</th><th>Verb at the end</th><th>Verb right after it</th><th>Nothing changes</th></tr>' +
   '<tr><td>reason</td><td><span class="hl">weil</span> ich müde <b>bin</b></td><td></td><td><span class="hl">denn</span> ich <b>bin</b> müde</td></tr>' +
   '<tr><td>result</td><td></td><td><span class="hl">deshalb</span> <b>gehe</b> ich ins Bett</td><td></td></tr>' +
   '<tr><td>against expectation</td><td><span class="hl">obwohl</span> ich müde <b>bin</b></td><td><span class="hl">trotzdem</span> <b>arbeite</b> ich</td><td><span class="hl">aber</span> ich <b>arbeite</b></td></tr>' +
   '<tr><td>goal</td><td><span class="hl">damit</span> du es <b>verstehst</b></td><td></td><td></td></tr>' +
   '<tr><td>condition, time</td><td><span class="hl">wenn</span>, <span class="hl">als</span></td><td><span class="hl">dann</span> <b>komme</b> ich</td><td></td></tr>' +
   '<tr><td>content</td><td><span class="hl">dass</span>, <span class="hl">ob</span>, wo, wann …</td><td></td><td></td></tr></table>' +
   '<p>If the part with obwohl (weil, wenn …) comes <b>first</b>, the main sentence starts with the <b>verb</b>: Obwohl es <b>regnet, gehen</b> wir spazieren.</p>' +
   '<div class="tip"><b>weil</b> gives a normal reason: Ich bleibe zu Hause, <b>weil</b> es regnet. <b>obwohl</b> is the surprise: Ich gehe spazieren, <b>obwohl</b> es regnet.</div>',
   items:[
    {t:'mc', q:'Er friert, ___ er eine dicke Jacke trägt.', o:['weil','obwohl','damit'], a:1, e:'You don’t expect it: thick jacket, but cold → obwohl.'},
    {t:'mc', q:'Sie lernt viel. ___ hat sie eine schlechte Note bekommen.', o:['Trotzdem','Obwohl','Deshalb'], a:0, e:'You don’t expect it, and the verb (hat) comes directly after → Trotzdem.'},
    {t:'gap', q:'Ich gehe zur Arbeit, ___ ich krank bin. (although)', a:['obwohl'], e:'although = obwohl, the verb goes to the end.', why:{'trotzdem':'The verb (bin) is at the end → obwohl.', 'weil':'weil = because. Here you need although → obwohl.'}},
    {t:'gap', q:'Ich kann nicht kommen, ___ ich arbeiten muss. (because)', a:['weil|da'], e:'A reason, the verb at the end → weil.', why:{'denn':'After denn the verb is in position 2. Here it is at the end → weil.', 'deshalb':'deshalb = that’s why. Here you need because → weil.'}},
    {t:'mc', q:'Obwohl es spät ist, ___.', o:['wir noch tanzen','noch wir tanzen','tanzen wir noch'], a:2, e:'After the obwohl part the main sentence starts with the verb.'},
    {t:'mc', q:'Der Bus kommt nicht, ___ nehmen wir ein Taxi.', o:['deshalb','weil','obwohl'], a:0, e:'The result, and the verb comes directly after → deshalb.'},
    {t:'order', w:'Wir gehen spazieren, obwohl es regnet', e:'obwohl + subject, the verb at the end.'},
    {t:'order', w:'Obwohl er wenig Geld hat, reist er viel', alt:['Obwohl er viel Geld hat, reist er wenig'], e:'The obwohl part is position 1, then the verb of the main sentence.'}
  ], more:[
    {t:'gap', q:'Es ist kalt, ___ gehen die Kinder schwimmen. (still, anyway)', a:['trotzdem'], e:'The verb (gehen) comes directly after → trotzdem.', why:{'obwohl':'After obwohl the verb goes to the end. Here it comes directly after → trotzdem.'}},
    {t:'mc', q:'Ich weiß nicht, ___ der Laden heute offen ist.', o:['dass','ob','wenn'], a:1, e:'An indirect yes/no question → ob.'},
    {t:'mc', q:'___ ich klein war, haben wir in Pokhara gewohnt.', o:['Als','Wenn','Ob'], a:0, e:'One time in the past → als.'},
    {t:'mc', q:'Ich mag den Winter, ___ ich mag den Schnee.', o:['weil','deshalb','denn'], a:2, e:'The verb is in position 2 → denn.'},
    {t:'order', w:'Sie ist müde, trotzdem lernt sie weiter', e:'trotzdem, then the verb.'}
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
    {t:'tf', q:'Die Züge in der Schweiz waren oft zu spät.', a:false, e:'Sie waren immer pünktlich.'},
    {t:'mc', q:'Was kochen die Deutschen nach Nathans Erfahrung oft zu Hause?', o:['Bratwurst und Sauerkraut','Fisch','Nudeln und Reis'], a:2},
    {t:'mc', q:'Was hat Nathan auf der Autobahn überrascht?', o:['Es gibt fast nur neue Autos.','Alle fahren langsam.','Es gibt keine Lastwagen.'], a:0}
   ]},
 { id:'k12-hb3', opt:true, buch:{b:'AB', t:'Übung 3', note:'Kapitel 12, Radio: Tipps für die Einladung'}, title:'Hören 3: Zu Gast auf einer Party', sit:'Herr Kleinschmidt gibt im Radio Tipps: Wie benimmt man sich auf einer Party oder bei einer Einladung?',
   items:[
    {t:'mc', q:'Wie viel später darf man zum Abendessen kommen?', o:['5 bis 10 Minuten','eine halbe Stunde','eine Stunde'], a:0},
    {t:'tf', q:'Man darf immer Freunde mitbringen und muss nicht fragen.', a:false, e:'Man soll vorher fragen.'},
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
    {t:'mc', q:'Warum hat Anil keinen Kuchen mehr bekommen?', o:['Er hat aus Höflichkeit „Nein, danke“ gesagt.','Der Kuchen war schon weg.','Er mag keinen Kuchen.'], a:0},
    {t:'tf', q:'Frau Berger hat Anil noch einmal gefragt.', a:false, e:'Sie hat den Kuchen in die Küche gebracht.'},
    {t:'mc', q:'Was war Camila peinlich?', o:['Sie hatte keine Blumen dabei.','Sie ist eine Stunde zu spät gekommen.','Sie hat die Suppe nicht gegessen.'], a:1},
    {t:'mc', q:'Wie sind Camilas kolumbianische Freunde heute?', o:['Sie kommen jetzt pünktlich.','Sie kommen nicht mehr.','Sie kommen immer noch später.'], a:2},
    {t:'mc', q:'Warum hat Karl für Daniel eingekauft?', o:['Daniel hatte ein gebrochenes Bein.','Daniel hatte kein Geld.','Karl arbeitet im Supermarkt.'], a:0},
    {t:'tf', q:'Seit dieser Zeit sagen Daniel und Karl du.', a:true}
   ]},
 { id:'k12-l2', title:'Lesen 2: Tipps für den ersten Tag', kind:'Broschüre · Willkommen in unserer Firma', instr:'Lies die Informationen für neue Mitarbeiterinnen und Mitarbeiter. Was ist richtig?',
   text:'Liebe neue Kolleginnen und Kollegen! Damit Sie sich bei uns schnell zu Hause fühlen, haben wir hier die wichtigsten Tipps gesammelt.\n\nBegrüßung: Am ersten Tag begrüßt Sie um 8.30 Uhr eine Person, die Sie schon aus dem Vorstellungsgespräch kennen. Danach machen Sie zusammen einen Rundgang durch das Haus.\n\nDu oder Sie: In den Büros duzen sich fast alle, auch die Chefs. In der Abteilung Verkauf sagen wir aber Sie, wenn Kunden dabei sind. Sie sind nicht sicher? Fragen Sie einfach! Niemand findet das komisch.\n\nPausen: Um Punkt 12 Uhr gehen viele zusammen in die Kantine. Kommen Sie mit, um die anderen besser kennenzulernen! Das Essen, das Sie dort bekommen, kostet nur vier Euro. Bezahlen kann man nur mit der Mitarbeiterkarte.\n\nGeburtstag: Bei uns bringt das Geburtstagskind den Kuchen mit, nicht die Kollegen. Einen Kuchen aus dem Supermarkt finden wir auch gut.\n\nFeierabend: Nach 18 Uhr und am Wochenende müssen Sie keine E-Mails beantworten. Bitte rufen Sie Kollegen in dieser Zeit nur an, wenn es wirklich wichtig ist.',
   gloss:[['der Rundgang','tour'],['die Abteilung','department'],['um Punkt 12','at 12 on the dot'],['die Mitarbeiterkarte','staff card'],['der Feierabend','end of the working day']],
   items:[
    {t:'mc', q:'Wer begrüßt die neue Person am ersten Tag?', o:['der Chef von der Firma','jemand aus dem Vorstellungsgespräch','alle aus der Kantine'], a:1},
    {t:'mc', q:'Wann sagt man im Verkauf Sie?', o:['wenn Kunden da sind','immer','nur am ersten Tag'], a:0},
    {t:'mc', q:'Wozu soll man mit in die Kantine gehen?', o:['um Geld zu sparen','um mit dem Chef zu sprechen','um die Kollegen kennenzulernen'], a:2},
    {t:'tf', q:'In der Kantine kann man mit Bargeld bezahlen.', a:false, e:'Man braucht die Mitarbeiterkarte.'},
    {t:'mc', q:'Sie haben Geburtstag. Was ist in dieser Firma normal?', o:['Sie bekommen einen Kuchen.','Sie bringen einen Kuchen mit.','Sie haben frei.'], a:1},
    {t:'tf', q:'Am Samstag muss man auf E-Mails antworten.', a:false, e:'Am Wochenende muss man das nicht.'}
   ]}
],

schreiben: [
 { id:'k12-w1', chk:[['\\bum\\b[^.!?]*\\bzu\\b|\\bum\\b[^.!?]*zu[a-z]+en\\b|\\bdamit\\b','gi',1,'A goal with um … zu or damit'],[', (der|die|das|den) [^.,!?]+','g',1,'A Relativsatz (ein Fest, das …)'],['\\b(weil|denn|deshalb|obwohl|trotzdem|wenn|dass|damit|aber)\\b','gi',2,'Two linking words']], title:'Schreiben 1: Ein Fest aus meiner Heimat', min:50,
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
 { id:'k12-s4', opt:true, t:'talk', title:'Monolog: Zwei Länder, ein Leben', sit:'Wie Goethe A2, Sprechen Teil 2: Erzähl deinem Partner von deiner Heimat und von Deutschland (1 bis 2 Minuten).',
   points:['Woher kommst du, und seit wann bist du in Deutschland?','Was ist anders?','Was ist ähnlich?','Woran hast du dich schon gewöhnt?','Was vermisst du?'],
   model:'Ich komme aus Nepal und wohne seit einem Jahr in Deutschland. Vieles ist anders. In Nepal besucht man seine Freunde einfach, hier macht man einen Termin. Am Anfang war mir das fremd, aber jetzt finde ich es praktisch. Ähnlich ist, dass die Familie sehr wichtig ist und dass man gern zusammen isst. Ich habe mich an das Brot und an die ruhigen Sonntage gewöhnt. Aber ich vermisse die Berge, meine Eltern und das Essen, das meine Mutter kocht.' }
],

aussprache: { id:'k12-aus', title:'Aussagesätze als Fragen: Du kommst?',
  html:'<p>In spoken German you can make a question <b>without changing the word order</b>. Only the melody changes: at the end your voice goes <b>up ↗</b>.</p><table><tr><th>Sentence</th><th>Melody</th><th>Meaning</th></tr><tr><td>Du kommst morgen.</td><td>↘ down</td><td>a statement: I know it.</td></tr><tr><td>Du kommst morgen?</td><td>↗ up</td><td>a question: Really? I want to be sure.</td></tr><tr><td>Kommst du morgen?</td><td>↗ up</td><td>a neutral yes/no question</td></tr><tr><td>Wann kommst du?</td><td>↘ down</td><td>a question with a question word</td></tr></table><p>You use Du kommst morgen? when you are <b>surprised</b> or want to <b>check</b> something: Sie sind der neue Kollege? Das kostet 80 Euro?</p><div class="tip">Listen to the last stressed word. That is where the voice starts to go up or down: Du ziehst nach Ber<b>LIN</b>? ↗</div>',
  groups:[ {label:'↘ Aussage', words:['Du kommst mit.','Das ist typisch.','Wir duzen uns.','Er ist verheiratet.']},
           {label:'↗ Frage', words:['Du kommst mit?','Das ist typisch?','Wir duzen uns?','Er ist verheiratet?']} ],
  tongue:'Bierbrauer Bauer braut braunes Bier, braunes Bier braut Bierbrauer Bauer.',
  instr:'Geht die Stimme am Ende nach oben oder nach unten?',
  items:[
   {t:'mc', q:'Du hast morgen Geburtstag? (Das ist neu für mich!)', o:['nach oben','nach unten'], a:0, e:'You are surprised and want to check → up.'},
   {t:'mc', q:'Ich komme aus Nepal.', o:['nach oben','nach unten'], a:1, e:'A normal statement → down.'},
   {t:'mc', q:'Wo wohnst du?', o:['nach oben','nach unten'], a:1, e:'With a question word the voice normally goes down.'},
   {t:'mc', q:'Trinkst du einen Tee?', o:['nach oben','nach unten'], a:0, e:'A yes/no question → up.'},
   {t:'mc', q:'Das kostet 80 Euro? Das ist aber teuer!', o:['nach oben','nach unten'], a:0, e:'A statement as a question → up.'},
   {t:'mc', q:'Wir feiern im Garten.', o:['nach oben','nach unten'], a:1, e:'A statement → down.'},
   {t:'mc', q:'Sie sind der neue Kollege? Herzlich willkommen!', o:['nach oben','nach unten'], a:0, e:'You want to check something → up.'},
   {t:'mc', q:'Was bedeutet das Wort?', o:['nach oben','nach unten'], a:1, e:'Question word (was) → down.'}
  ]},

test: { id:'k12-test', items:[
 {t:'mc', q:'Der 25. Dezember ist in Deutschland ein ___. Die Geschäfte sind geschlossen.', o:['Feiertag','Umzug','Gast'], a:0, e:'der Feiertag = public holiday.'},
 {t:'gap', q:'Ich habe mich an das Wetter ___. (ge…)', a:['gewöhnt'], e:'sich gewöhnen an → hat sich gewöhnt.'},
 {t:'mc', q:'„Alle Deutschen trinken Bier.“ Das ist ein ___.', o:['Brauch','Klischee','Ziel'], a:1, e:'das Klischee = stereotype.'},
 {t:'mc', q:'Darf ich Ihnen einen Kaffee ___?', o:['ablehnen','absagen','anbieten'], a:2, e:'anbieten = to offer.'},
 {t:'mc', q:'Sie sind krank und können nicht zur Party kommen. Sie müssen ___.', o:['absagen','begrüßen','schmücken'], a:0, e:'absagen = to cancel.'},
 {t:'gap', q:'Er spart Geld, ___ ein Auto zu kaufen.', a:['um'], e:'Same person, zu + infinitive → um … zu.', why:{'damit':'You see zu + infinitive → um.', 'für':'A goal with a verb → um … zu.'}},
 {t:'gap', q:'Ich schreibe dir die Adresse auf, ___ du sie nicht vergisst.', a:['damit'], e:'Two subjects (ich, du) → damit.', why:{'um':'After um there is no subject → damit.', 'dass':'A goal → damit.'}},
 {t:'mc', q:'Sie nimmt ihr Handy, um ihre Mutter ___.', o:['zu anrufen','anzurufen','anrufen'], a:1, e:'anrufen can be split → an-zu-rufen.'},
 {t:'order', w:'Wir lernen zusammen, um die Prüfung zu bestehen', e:'um, then the object, zu + infinitive at the end.'},
 {t:'gap', q:'Der Mann, ___ du begrüßt hast, ist mein Chef.', a:['den'], e:'du is the subject, der Mann is the object → den.', why:{'der':'du is the subject → Akkusativ: den.', 'dem':'begrüßen + Akkusativ → den.'}},
 {t:'gap', q:'Das Geschenk, ___ ich bekommen habe, ist toll.', a:['das'], e:'das Geschenk → das.', why:{'dass':'A relative word has one s: das.'}},
 {t:'mc', q:'Der Mann, ___ neben mir wohnt, kommt aus Wien.', o:['den','der','dem'], a:1, e:'He lives there, he is the subject → der.'},
 {t:'mc', q:'Die Leute, ___ wir getroffen haben, waren sehr nett.', o:['den','das','die'], a:2, e:'Plural, Akkusativ → die.'},
 {t:'order', w:'Das ist der Film, den ich sehen möchte', e:'den + subject, both verbs at the end.'},
 {t:'gap', q:'Wir gehen schwimmen, ___ das Wasser kalt ist. (ob…)', a:['obwohl'], e:'although = obwohl, the verb at the end.', why:{'trotzdem':'The verb (ist) is at the end → obwohl.', 'weil':'weil = because. Here you need obwohl.'}},
 {t:'mc', q:'Es regnet. ___ machen wir ein Picknick.', o:['Obwohl','Trotzdem','Weil'], a:1, e:'The verb comes directly after → Trotzdem.'},
 {t:'order', w:'Obwohl ich müde bin, lerne ich noch', alt:['Obwohl ich noch müde bin, lerne ich'], e:'The obwohl part is position 1, then the verb.'},
 {t:'mc', q:'Wer bietet normalerweise das Du an?', o:['die jüngere Person','die ältere Person oder die Chefin','immer der Gast'], a:1, e:'The older person or the boss offers it. If you are not sure, say Sie.'},
 {t:'mc', q:'Was macht man beim Anstoßen in Deutschland?', o:['Man sieht sich in die Augen.','Man sagt „Guten Appetit“.','Man steht immer auf.'], a:0, e:'You look each other in the eye and say Prost or Zum Wohl.'},
 {t:'mc', q:'„Du ziehst nach Berlin?“ Wie ist die Melodie am Ende?', o:['nach unten','nach oben'], a:1, e:'A statement as a question → the voice goes up.'}
]}
};

window.KAP[12].buch = [
  { b: 'KB', t: 'Aufgabe 2b', note: 'Drei Interviews über Bräuche' }, { b: 'KB', t: 'Aufgabe 4c', note: 'Interview mit einer Reiseleiterin' },
  { b: 'KB', t: 'Aufgabe 10b', note: 'Du oder Sie? Sechs kurze Dialoge' }, { b: 'KB', t: 'Aufgabe 11b und c', note: 'Jenny und Nathan über Klischees' },
  { b: 'AB', t: 'Übung 3', note: 'Radio: Tipps für Einladungen' }, { b: 'AB', t: 'Übung 9a', note: 'Firmenausflug: Wer ist wer?' },
  { b: 'AB', t: 'Übung 10a und b', note: 'Aussprache: Aussagen als Fragen' }
];

window.KAP[12].core = ['k12-001','k12-002','k12-003','k12-004','k12-006','k12-007','k12-009','k12-012','k12-013','k12-014','k12-015','k12-016','k12-018','k12-019','k12-020','k12-021',
  'k12-022','k12-023','k12-024','k12-025','k12-026','k12-028','k12-029','k12-030','k12-031','k12-032','k12-033','k12-035','k12-036','k12-037','k12-039','k12-040','k12-041',
  'k12-044','k12-045','k12-046','k12-047','k12-048'];
