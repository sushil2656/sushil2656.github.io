/* Kapitel 2: Nach der Schulzeit. Original material written for this site. */
(window.KAP = window.KAP || {})[2] = {
n: 2, title: 'Nach der Schulzeit', en: 'School years and education', hours: 10,
intro: 'Hier geht es um die Schulzeit: Fächer, Lehrer, Noten, was man durfte und was man musste. Du lernst die Modalverben im Präteritum (ich konnte, ich musste), die Positionsverben (stehen / stellen, liegen / legen …) und die Wechselpräpositionen mit Dativ und Akkusativ. Und du erfährst, wie das Schulsystem in Deutschland funktioniert.',
goals: [
 ['über meine Schulzeit sprechen', 'talk about my school years'],
 ['sagen, was ich früher konnte, musste, durfte, wollte', 'say what I could, had to, was allowed to, wanted to do'],
 ['Lieblingsfächer und Noten beschreiben', 'describe favourite subjects and grades'],
 ['beschreiben, wo etwas ist (Wo? + Dativ)', 'describe where something is'],
 ['sagen, wohin ich etwas stelle, lege, hänge (Wohin? + Akkusativ)', 'say where I put something'],
 ['über Gewohnheiten sprechen: Früher habe ich immer …', 'talk about habits'],
 ['Tipps für eine neue Stadt verstehen und geben', 'understand and give city tips'],
 ['das deutsche Schulsystem kurz erklären', 'explain the German school system briefly'],
 ['sp und st richtig aussprechen', 'pronounce sp and st correctly']
],
culture: { title: 'Landeskunde: Das Schulsystem in Deutschland', html:
 '<p>In Deutschland gehen Kinder mit sechs Jahren in die <b>Grundschule</b>. Sie dauert meistens vier Jahre (in Berlin und Brandenburg sechs). Danach gibt es verschiedene Schulen. Jedes Bundesland hat ein bisschen andere Regeln, weil Bildung Sache der Länder ist.</p>' +
 '<ul><li><b>Gymnasium</b>: bis zur 12. oder 13. Klasse, Abschluss: das <b>Abitur</b>. Mit dem Abitur kann man an der Universität studieren.</li><li><b>Realschule</b>: bis zur 10. Klasse, Abschluss: die Mittlere Reife.</li><li><b>Mittelschule</b> (so heißt die Hauptschule in Bayern): bis zur 9. oder 10. Klasse.</li><li><b>Gesamtschule</b>: alle Schultypen unter einem Dach (in Bayern selten).</li></ul>' +
 '<p>Nach der Real- oder Mittelschule machen viele eine <b>Ausbildung</b>. Das ist das „duale System“: Man arbeitet in einer Firma und geht ein oder zwei Tage pro Woche in die <b>Berufsschule</b>. Noten gehen von <b>1 (sehr gut)</b> bis <b>6 (ungenügend)</b>. Eine 1 ist also die beste Note, nicht die schlechteste. Das ist auch bei deiner Uni-Note so: 1,6 ist gut!</p>' },

vocab: [
 // Schule
 {id:'k2-001', de:'die Grundschule', pl:'die Grundschulen', en:'primary school', ex:'Mit sechs Jahren kommt man in die Grundschule.', g:'Schule'},
 {id:'k2-002', de:'das Gymnasium', pl:'die Gymnasien', en:'grammar school (to Abitur)', ex:'Meine Schwester geht aufs Gymnasium.', g:'Schule'},
 {id:'k2-003', de:'die Realschule', pl:'die Realschulen', en:'secondary school (to grade 10)', ex:'Nach der Realschule hat er eine Ausbildung gemacht.', g:'Schule'},
 {id:'k2-004', de:'die Berufsschule', pl:'die Berufsschulen', en:'vocational school', ex:'Zweimal pro Woche geht sie in die Berufsschule.', g:'Schule'},
 {id:'k2-005', de:'das Abitur', en:'school-leaving exam (A-levels)', ex:'Er hat 2019 sein Abitur gemacht.', g:'Schule'},
 {id:'k2-006', de:'der Abschluss', pl:'die Abschlüsse', en:'degree, qualification', ex:'Welchen Abschluss hast du?', g:'Schule'},
 {id:'k2-007', de:'die Ausbildung', pl:'die Ausbildungen', en:'vocational training', ex:'Sie macht eine Ausbildung zur Köchin.', g:'Schule'},
 {id:'k2-008', de:'das Zeugnis', pl:'die Zeugnisse', en:'report card; certificate', ex:'Am Ende des Schuljahres gibt es Zeugnisse.', g:'Schule'},
 {id:'k2-009', de:'die Note', pl:'die Noten', en:'mark, grade (1 = best, 6 = worst)', ex:'In Mathe hatte ich immer gute Noten.', g:'Schule'},
 {id:'k2-010', de:'die Klasse', pl:'die Klassen', en:'class; school year (die 5. Klasse)', ex:'In meiner Klasse waren dreißig Schüler.', g:'Schule'},
 {id:'k2-011', de:'der Schüler', pl:'die Schüler', en:'pupil (male)', ex:'Die Schüler haben jetzt Pause.', g:'Schule'},
 {id:'k2-012', de:'die Schülerin', pl:'die Schülerinnen', en:'pupil (female)', ex:'Sie war eine sehr gute Schülerin.', g:'Schule'},
 {id:'k2-013', de:'der Lehrer', pl:'die Lehrer', en:'teacher (male)', ex:'Unser Mathelehrer war sehr streng.', g:'Schule'},
 {id:'k2-014', de:'die Lehrerin', pl:'die Lehrerinnen', en:'teacher (female)', ex:'Meine Lieblingslehrerin hat Englisch unterrichtet.', g:'Schule'},
 {id:'k2-015', de:'die Pause', pl:'die Pausen', en:'break', ex:'In der Pause haben wir Fußball gespielt.', g:'Schule'},
 {id:'k2-016', de:'die Hausaufgabe', pl:'die Hausaufgaben', en:'homework', ex:'Ich musste jeden Tag Hausaufgaben machen.', g:'Schule'},
 {id:'k2-017', de:'die Prüfung', pl:'die Prüfungen', en:'exam', ex:'Morgen schreibe ich eine Prüfung.', g:'Schule'},
 {id:'k2-018', de:'der Stundenplan', pl:'die Stundenpläne', en:'timetable (school lessons)', ex:'Laut Stundenplan hatten wir am Montag sieben Stunden.', g:'Schule'},
 {id:'k2-019', de:'die Schuluniform', pl:'die Schuluniformen', en:'school uniform', ex:'In Nepal tragen viele Schüler eine Schuluniform.', g:'Schule'},
 {id:'k2-020', de:'die Klassenfahrt', pl:'die Klassenfahrten', en:'class trip', ex:'Unsere Klassenfahrt ging nach Pokhara.', g:'Schule'},
 {id:'k2-021', de:'der Schulhof', pl:'die Schulhöfe', en:'schoolyard', ex:'Auf dem Schulhof war es immer laut.', g:'Schule'},
 {id:'k2-022', de:'die Tafel', pl:'die Tafeln', en:'blackboard', ex:'Der Lehrer schreibt an die Tafel.', g:'Schule'},
 {id:'k2-023', de:'das Heft', pl:'die Hefte', en:'exercise book', ex:'Schreibt die Wörter in euer Heft!', g:'Schule'},
 {id:'k2-024', de:'streng', en:'strict', ex:'Meine Eltern waren nicht sehr streng.', g:'Schule'},
 {id:'k2-025', de:'unterrichten', f:'hat unterrichtet', en:'to teach', ex:'Frau Huber unterrichtet Biologie.', g:'Schule'},
 {id:'k2-026', de:'bestehen', f:'hat bestanden', en:'to pass (an exam)', ex:'Ich habe die Prüfung bestanden!', g:'Schule'},
 {id:'k2-027', de:'durchfallen', f:'er fällt durch, ist durchgefallen', en:'to fail (an exam)', ex:'Er ist in Chemie durchgefallen.', g:'Schule'},
 {id:'k2-028', de:'abschreiben', f:'hat abgeschrieben', en:'to copy (cheat)', ex:'Er hat bei mir abgeschrieben.', g:'Schule'},
 {id:'k2-029', de:'sitzen bleiben', f:'ist sitzen geblieben', en:'to repeat a year', ex:'Mein Cousin ist in der achten Klasse sitzen geblieben.', g:'Schule'},
 {id:'k2-030', de:'die Erfahrung', pl:'die Erfahrungen', en:'experience', ex:'Die Klassenfahrt war eine tolle Erfahrung.', g:'Schule'},
 // Fächer
 {id:'k2-031', de:'das Fach', pl:'die Fächer', en:'subject', ex:'Was war dein Lieblingsfach?', g:'Fächer'},
 {id:'k2-032', de:'das Lieblingsfach', pl:'die Lieblingsfächer', en:'favourite subject', ex:'Mein Lieblingsfach war Informatik.', g:'Fächer'},
 {id:'k2-033', de:'die Mathematik (Mathe)', en:'maths', ex:'In Mathe war ich gut.', g:'Fächer'},
 {id:'k2-034', de:'die Geschichte', en:'history (also: story)', ex:'Geschichte fand ich langweilig.', g:'Fächer'},
 {id:'k2-035', de:'die Erdkunde', en:'geography', ex:'In Erdkunde haben wir über Berge gelernt.', g:'Fächer'},
 {id:'k2-036', de:'die Biologie', en:'biology', ex:'Biologie war interessant.', g:'Fächer'},
 {id:'k2-037', de:'die Chemie', en:'chemistry', ex:'Chemie war mein schlechtestes Fach.', g:'Fächer'},
 {id:'k2-038', de:'die Physik', en:'physics', ex:'Physik war für mich schwierig.', g:'Fächer'},
 {id:'k2-039', de:'die Informatik', en:'computer science', ex:'Später habe ich Informatik studiert.', g:'Fächer'},
 {id:'k2-040', de:'die Kunst', en:'art', ex:'In Kunst haben wir viel gemalt.', g:'Fächer'},
 {id:'k2-041', de:'der Sport', en:'PE, sport', ex:'Sport hatten wir zweimal pro Woche.', g:'Fächer'},
 {id:'k2-042', de:'die Fremdsprache', pl:'die Fremdsprachen', en:'foreign language', ex:'Englisch war meine erste Fremdsprache.', g:'Fächer'},
 // Im Zimmer: Positionen
 {id:'k2-043', de:'der Schrank', pl:'die Schränke', en:'cupboard, wardrobe', ex:'Die Jacke hängt im Schrank.', g:'Im Zimmer'},
 {id:'k2-044', de:'das Regal', pl:'die Regale', en:'shelf', ex:'Die Bücher stehen im Regal.', g:'Im Zimmer'},
 {id:'k2-045', de:'der Schreibtisch', pl:'die Schreibtische', en:'desk', ex:'Der Laptop liegt auf dem Schreibtisch.', g:'Im Zimmer'},
 {id:'k2-046', de:'die Wand', pl:'die Wände', en:'wall', ex:'An der Wand hängt eine Karte.', g:'Im Zimmer'},
 {id:'k2-047', de:'das Bild', pl:'die Bilder', en:'picture', ex:'Ich hänge das Bild an die Wand.', g:'Im Zimmer'},
 {id:'k2-048', de:'die Lampe', pl:'die Lampen', en:'lamp', ex:'Die Lampe steht neben dem Bett.', g:'Im Zimmer'},
 {id:'k2-049', de:'der Teppich', pl:'die Teppiche', en:'carpet, rug', ex:'Der Hund liegt auf dem Teppich.', g:'Im Zimmer'},
 {id:'k2-050', de:'das Sofa', pl:'die Sofas', en:'sofa', ex:'Wir sitzen auf dem Sofa.', g:'Im Zimmer'},
 {id:'k2-051', de:'die Ecke', pl:'die Ecken', en:'corner', ex:'In der Ecke steht eine Pflanze.', g:'Im Zimmer'},
 {id:'k2-052', de:'stehen', f:'hat gestanden', en:'to stand (be standing)', ex:'Die Flasche steht auf dem Tisch.', g:'Positionsverben'},
 {id:'k2-053', de:'stellen', f:'hat gestellt', en:'to put (upright), to stand (something)', ex:'Ich stelle die Flasche auf den Tisch.', g:'Positionsverben'},
 {id:'k2-054', de:'liegen', f:'hat gelegen', en:'to lie (be lying)', ex:'Das Handy liegt auf dem Bett.', g:'Positionsverben'},
 {id:'k2-055', de:'legen', f:'hat gelegt', en:'to put (flat), to lay', ex:'Ich lege das Handy auf das Bett.', g:'Positionsverben'},
 {id:'k2-056', de:'sitzen', f:'hat gesessen', en:'to sit (be sitting)', ex:'Die Katze sitzt auf dem Stuhl.', g:'Positionsverben'},
 {id:'k2-057', de:'(sich) setzen', f:'hat (sich) gesetzt', en:'to sit down; to seat (someone)', ex:'Ich setze mich auf den Stuhl.', g:'Positionsverben'},
 {id:'k2-058', de:'hängen', f:'hat gehangen (Wo?) / hat gehängt (Wohin?)', en:'to hang', ex:'Das Bild hängt an der Wand.', g:'Positionsverben'},
 // Neue Stadt
 {id:'k2-059', de:'der Tipp', pl:'die Tipps', en:'tip (advice)', ex:'Hast du einen Tipp für mich?', g:'Neu in der Stadt'},
 {id:'k2-060', de:'die Altstadt', en:'old town', ex:'Die Altstadt von Regensburg ist sehr schön.', g:'Neu in der Stadt'},
 {id:'k2-061', de:'die Mensa', pl:'die Mensen', en:'canteen (at university)', ex:'In der Mensa kostet das Essen nur vier Euro.', g:'Neu in der Stadt'},
 {id:'k2-062', de:'die Bibliothek', pl:'die Bibliotheken', en:'library', ex:'Ich lerne oft in der Bibliothek.', g:'Neu in der Stadt'},
 {id:'k2-063', de:'das Studentenwohnheim', pl:'die Studentenwohnheime', en:'student dorm', ex:'Im ersten Jahr habe ich im Studentenwohnheim gewohnt.', g:'Neu in der Stadt'},
 {id:'k2-064', de:'die Gegend', pl:'die Gegenden', en:'area', ex:'In dieser Gegend gibt es viele Cafés.', g:'Neu in der Stadt'},
 {id:'k2-065', de:'sich auskennen', f:'er kennt sich aus, hat sich ausgekannt', en:'to know one’s way around', ex:'Nach einem Monat kannte ich mich gut aus.', g:'Neu in der Stadt'},
 {id:'k2-066', de:'empfehlen', f:'er empfiehlt, hat empfohlen', en:'to recommend', ex:'Ich kann dir das Café am Fluss empfehlen.', g:'Neu in der Stadt'},
 {id:'k2-067', de:'früher', en:'in the past, earlier', ex:'Früher bin ich jeden Tag zu Fuß zur Schule gegangen.', g:'Neu in der Stadt'},
 {id:'k2-068', de:'damals', en:'back then', ex:'Damals hatte ich noch kein Handy.', g:'Neu in der Stadt'},
 {id:'k2-069', de:'die Gewohnheit', pl:'die Gewohnheiten', en:'habit', ex:'Das ist eine alte Gewohnheit von mir.', g:'Neu in der Stadt'}
],

grammar: [
 { id:'k2-g1', vid:{id:'3w_daBRBZHU',t:'A2 Lesson 24: Präteritum of modal verbs',min:11}, easy:'To say what you could, had to, were allowed to or wanted in the past, use <b>konnte, musste, durfte, wollte, sollte</b>: the dots (ü, ö) disappear and you add -te. ich and er/sie/es have the same form (ich konnte, er konnte). The second verb stays at the end: Ich <b>musste</b> früh <b>aufstehen</b>.', vids:[{"id": "Lw5JZxWmQ3U", "t": "Präteritum in 4 Minuten: sein, haben, Modalverben (Deutsch)", "c": "Deutsch mit Foka"}, {"id": "IAIUAimteMw", "t": "Präteritum Modalverben (Deutsch)", "c": "Deutsch mit Christiane"}], a1t:'Modalverben in the present', a1:'<table><tr><th></th><th>können</th><th>müssen</th><th>dürfen</th><th>wollen</th><th>sollen</th><th>möchten</th></tr><tr><td>ich</td><td>kann</td><td>muss</td><td>darf</td><td>will</td><td>soll</td><td>möchte</td></tr><tr><td>du</td><td>kannst</td><td>musst</td><td>darfst</td><td>willst</td><td>sollst</td><td>möchtest</td></tr><tr><td>er/sie/es</td><td>kann</td><td>muss</td><td>darf</td><td>will</td><td>soll</td><td>möchte</td></tr><tr><td>wir</td><td>können</td><td>müssen</td><td>dürfen</td><td>wollen</td><td>sollen</td><td>möchten</td></tr><tr><td>ihr</td><td>könnt</td><td>müsst</td><td>dürft</td><td>wollt</td><td>sollt</td><td>möchtet</td></tr><tr><td>sie/Sie</td><td>können</td><td>müssen</td><td>dürfen</td><td>wollen</td><td>sollen</td><td>möchten</td></tr></table><p>Meaning: können = can, müssen = must / have to, dürfen = may / be allowed, wollen = want, sollen = should / be supposed to, möchten = would like. The second verb goes to the end: Ich <b>kann</b> gut <b>schwimmen</b>.</p><p>Also from A1, Präteritum of sein and haben: ich <b>war</b>, du warst, er war, wir waren · ich <b>hatte</b>, du hattest, er hatte, wir hatten.</p>', title:'Modalverben im Präteritum', instr:'Ergänze das Modalverb im Präteritum.',
   html:'<p>When you talk about the past, Germans usually use the <b>Präteritum</b> for modal verbs (not the Perfekt). It is simple: take the stem <b>without umlaut</b>, add <b>-te</b>, then the ending.</p>' +
   '<table><tr><th></th><th>können</th><th>müssen</th><th>dürfen</th><th>wollen</th><th>sollen</th></tr>' +
   '<tr><td>ich</td><td>konn<span class="hl">te</span></td><td>muss<span class="hl">te</span></td><td>durf<span class="hl">te</span></td><td>woll<span class="hl">te</span></td><td>soll<span class="hl">te</span></td></tr>' +
   '<tr><td>du</td><td>konntest</td><td>musstest</td><td>durftest</td><td>wolltest</td><td>solltest</td></tr>' +
   '<tr><td>er/sie/es</td><td>konn<span class="hl">te</span></td><td>muss<span class="hl">te</span></td><td>durf<span class="hl">te</span></td><td>woll<span class="hl">te</span></td><td>soll<span class="hl">te</span></td></tr>' +
   '<tr><td>wir</td><td>konnten</td><td>mussten</td><td>durften</td><td>wollten</td><td>sollten</td></tr>' +
   '<tr><td>ihr</td><td>konntet</td><td>musstet</td><td>durftet</td><td>wolltet</td><td>solltet</td></tr>' +
   '<tr><td>sie/Sie</td><td>konnten</td><td>mussten</td><td>durften</td><td>wollten</td><td>sollten</td></tr></table>' +
   '<div class="tip"><b>ich</b> and <b>er/sie/es</b> are the same form (no -t at the end!). <i>mögen</i> → ich <b>mochte</b> (g becomes ch). The second verb stays at the end in the infinitive: Ich <b>musste</b> jeden Tag eine Uniform <b>tragen</b>.</div>' +
   '<p>Same two-part structure as in the present: Als Kind <b>durfte</b> ich nicht lange fernsehen. <b>Konntest</b> du gut Mathe?</p>',
   items:[
    {t:'gap', q:'Als Kind ___ ich nicht lange fernsehen. (dürfen)', a:['durfte'], e:'dürfen → durfte: the past has no umlaut. ich durfte.', why:{'dürfte':'dürfte (with umlaut) means "might". Past: durfte.', 'durften':'durften is for wir / sie. ich → durfte.'}},
    {t:'gap', q:'Wir ___ früher jeden Tag eine Schuluniform tragen. (müssen)', a:['mussten'], e:'müssen → mussten for wir: no umlaut, ending -ten.', why:{'müssten':'The umlaut makes it Konjunktiv II (would have to). Past: mussten.', 'musste':'wir needs the -en ending: mussten.'}},
    {t:'gap', q:'Anil ___ schon mit zehn Jahren gut Englisch sprechen. (können)', a:['konnte'], e:'können → konnte (no umlaut). er / sie has the same form as ich.', why:{'könnte':'könnte means "could / would be able". Past: konnte.', 'konntet':'konntet is for ihr. Anil (er) → konnte.'}},
    {t:'gap', q:'Lena ___ früher Lehrerin werden. (wollen)', a:['wollte'], e:'wollen → wollte. ich and er / sie have the same form.'},
    {t:'gap', q:'___ du früher in der Schule viele Hausaufgaben machen? (müssen)', a:['Musstest'], e:'du → musstest. In a yes/no question the verb comes first.', why:{'musst':'musst is present. Past: musstest.'}},
    {t:'gap', q:'Ich ___ Chemie nie, aber Mathe fand ich toll. (mögen)', a:['mochte'], e:'mögen → mochte: no umlaut, and g becomes ch.'},
    {t:'order', w:'Früher musste ich jeden Tag früh aufstehen', e:'Modal verb in position 2 (musste), the infinitive (aufstehen) at the end.'},
    {t:'mc', q:'Welcher Satz ist richtig?', o:['Ich konntet gut schwimmen.','Ich konnte gut schwimmen.','Ich konnten gut schwimmen.'], a:1, e:'ich → konnte: no umlaut, no extra ending. konntet is for ihr, konnten for wir and sie.'}
  ], more:[
    {t:'gap', q:'Ihr ___ in der Pause nicht auf dem Handy spielen, oder? (dürfen)', a:['durftet'], e:'ihr → durftet.', why:{'durften':'durften is for wir / sie. ihr → durftet.'}},
    {t:'gap', q:'Der Lehrer hat gesagt, wir ___ die Wörter lernen. (sollen)', a:['sollten|sollen'], e:'Reported instruction: sollen (present) and sollten (past) are both correct here.'},
    {t:'gap', q:'Leider ___ meine Eltern gestern nicht zur Abschlussfeier kommen. (können)', a:['konnten'], e:'meine Eltern = sie (plural) → konnten.', why:{'konnte':'meine Eltern is plural → konnten.'}},
    {t:'order', w:'Als Kind wollte ich Pilot werden', e:'wollte in position 2, the infinitive werden at the end.'},
    {t:'gap', q:'In der Grundschule ___ ich eine sehr nette Lehrerin. (haben, Präteritum)', a:['hatte'], e:'haben in the past: ich hatte (like the modal verbs: no ending for ich and er/sie).', why:{'habe':'habe is present. In der Grundschule = past → hatte.'}},
    {t:'gap', q:'Meine Lehrer ___ sehr streng. (sein, Präteritum)', a:['waren'], e:'sein in the past: die Lehrer = sie (plural) → waren.', why:{'war':'Lehrer is plural here (meine Lehrer) → waren.'}},
    {t:'gap', q:'Früher bin ich jeden Tag mit dem Bus zur Schule ___. (fahren, Perfekt)', a:['gefahren'], e:'fahren is a movement → Perfekt with sein: ich bin gefahren.', why:{'gefahrt':'fahren is irregular: gefahren.'}},
    {t:'order', pre:'Ich war sehr glücklich,', w:'weil ich die Prüfung bestanden habe', e:'weil + Perfekt: the Partizip (bestanden), then habe at the very end.'}
  ]},
 { id:'k2-g2', vid:{id:'JujOiNl4w1s',t:'Setzen, legen, stellen vs sitzen, liegen, stehen',min:7}, easy:'Two kinds of verbs. Where something <b>is</b>: stehen, liegen, sitzen, hängen (Wo? → Dativ). <b>Putting</b> something somewhere: stellen, legen, setzen, hängen (Wohin? → Akkusativ). Upright = stehen / stellen. Flat = liegen / legen. Das Buch <b>liegt</b> auf dem Tisch. Ich <b>lege</b> das Buch auf den Tisch.', vids:[{"id": "_oqvPOMuuMY", "t": "Sitzen vs setzen, stehen vs stellen, liegen vs legen (English)", "c": "Learn German with Anja"}, {"id": "RY45HeBnhu8", "t": "Setzen, stellen, legen oder sitzen, stehen, liegen? (English)", "c": "Angelika Davey"}], a1t:'Perfekt: haben or sein + Partizip', a1:'<p>Perfekt = <b>haben / sein</b> (position 2) + <b>Partizip II</b> (end): Ich <b>habe</b> das Bild an die Wand <b>gehängt</b>.</p><table><tr><th>Typ</th><th>Partizip</th><th>Beispiel</th></tr><tr><td>regular</td><td>ge- … -t</td><td>legen → <b>gelegt</b>, stellen → <b>gestellt</b></td></tr><tr><td>irregular</td><td>ge- … -en</td><td>liegen → <b>gelegen</b>, sitzen → <b>gesessen</b></td></tr><tr><td>separable</td><td>-ge- in the middle</td><td>aufstehen → auf<b>ge</b>standen</td></tr><tr><td>-ieren, be-, ver-</td><td>no ge-</td><td>probieren → probiert, bestellen → bestellt</td></tr></table><p><b>sein</b> for movement from A to B (gehen, fahren, kommen) and change of state (aufstehen, werden), plus sein and bleiben. Everything else uses <b>haben</b>.</p>', title:'Positionsverben: stehen oder stellen?', instr:'Wähle das richtige Verb.',
   html:'<p>German is very precise about <b>how</b> something is somewhere. There are pairs: one verb for the <b>position</b> (Wo?), one verb for the <b>action</b> of putting it there (Wohin?).</p>' +
   '<table><tr><th>Position: Wo? + Dativ</th><th>Action: Wohin? + Akkusativ</th></tr>' +
   '<tr><td>Die Flasche <b>steht</b> auf dem Tisch. (upright)</td><td>Ich <b>stelle</b> die Flasche auf den Tisch.</td></tr>' +
   '<tr><td>Das Buch <b>liegt</b> auf dem Bett. (flat)</td><td>Ich <b>lege</b> das Buch auf das Bett.</td></tr>' +
   '<tr><td>Das Kind <b>sitzt</b> auf dem Stuhl.</td><td>Ich <b>setze</b> das Kind auf den Stuhl. / Ich <b>setze mich</b>.</td></tr>' +
   '<tr><td>Das Bild <b>hängt</b> an der Wand.</td><td>Ich <b>hänge</b> das Bild an die Wand.</td></tr></table>' +
   '<div class="tip">Memory trick: the <b>action</b> verbs (stellen, legen, setzen, hängen) are regular and need an object (Akkusativ). The <b>position</b> verbs are irregular: gestanden, gelegen, gesessen, gehangen. Action: gestellt, gelegt, gesetzt, gehängt. A phone, a knife and a book on the table <b>liegen</b>; bottles, cups, plates and books on a shelf <b>stehen</b>. In Bavaria you will also hear the Perfekt with sein: Das Buch <b>ist</b> hier gelegen.</div>' +
    '<p>One more verb: <b>stecken</b> is for things that are <b>inside</b> something narrow. It does both jobs: Der Schlüssel <b>steckt</b> in <b>der</b> Tür. (Wo?) Ich <b>stecke</b> den Schlüssel in <b>die</b> Tür. (Wohin?)</p>',
   items:[
    {t:'mc', q:'Das Wörterbuch ___ auf dem Schreibtisch.', o:['liegt','legt'], a:0, e:'Where is it? A position, no object → liegen (irregular).'},
    {t:'mc', q:'Ich ___ das Wörterbuch auf den Schreibtisch.', o:['liege','lege'], a:1, e:'An action with an object (das Wörterbuch) → legen: ich lege.'},
    {t:'mc', q:'Die Tassen ___ im Schrank.', o:['stehen','stellen'], a:0, e:'Position (Wo?) → stehen. Cups stand upright.'},
    {t:'mc', q:'Kannst du die Milch bitte in den Kühlschrank ___?', o:['stehen','stellen'], a:1, e:'Action, Wohin? (in den Kühlschrank) → stellen.'},
    {t:'mc', q:'Er ___ sich neben seine Freundin.', o:['sitzt','setzt'], a:1, e:'A movement: he sits down → sich setzen (+ Akk.: neben seine Freundin).'},
    {t:'gap', q:'Gestern hat die Jacke noch an der Tür ___. (hängen, Perfekt)', a:['gehangen'], e:'Position → gehangen. Action (Ich habe sie an die Tür gehängt) → gehängt.'},
    {t:'gap', q:'Mein Handy ___ auf dem Bett. (liegen)', a:['liegt'], e:'Position, no object → liegen: das Handy liegt.', why:{'legt':'legen is the action (someone puts it there). Position → liegt.'}},
    {t:'mc', q:'Gestern hat das Buch noch hier ___.', o:['gelegt','gelegen'], a:1, e:'Position → irregular: gelegen.'}
  ], more:[
    {t:'mc', q:'Die Katze ___ den ganzen Tag auf dem Sofa.', o:['sitzt','setzt'], a:0, e:'A position for a long time → sitzen. setzen is the movement.'},
    {t:'gap', q:'Wohin ___ du das Bild? An die Wand? (hängen)', a:['hängst'], e:'Wohin? + object (das Bild) → hängen as an action: du hängst.'},
    {t:'gap', q:'Wir ___ die Lampe in die Ecke. (stellen)', a:['stellen'], e:'Action + Wohin? (in die Ecke) → stellen: wir stellen.', why:{'stehen':'stehen has no object. You move the lamp → stellen.'}},
    {t:'mc', q:'Ich finde meinen Schlüssel nicht! – Er ___ noch in der Tür.', o:['steckt','sitzt','legt'], a:0, e:'stecken = to be inside something narrow: Der Schlüssel steckt in der Tür.'}
  ]},
 { id:'k2-g3', vid:{id:'r-6OA9VZcdQ',t:'A2 Lesson 34: Two-way prepositions',min:13}, easy:'in, an, auf, über, unter, vor, hinter, neben, zwischen. <b>Movement to a new place</b> (Wohin?) → Akkusativ: Ich gehe <b>in den</b> Park. <b>Just a location</b> (Wo?) → Dativ: Ich bin <b>im</b> (in dem) Park. Ask yourself: is something moving to a new place? Then Akkusativ.', vids:[{"id": "NMQ48q3S-kU", "t": "Two-way prepositions with 24 city places, A2 (English)", "c": "lingoni GERMAN"}, {"id": "5uIsIl5iuzU", "t": "Wechselpräpositionen: Wo? oder Wohin? (Deutsch)", "c": "Sprakuko"}], a1t:'Articles in all cases', a1:'<table><tr><th></th><th>maskulin</th><th>feminin</th><th>neutral</th><th>Plural</th></tr><tr><td>Nominativ</td><td>der / ein</td><td>die / eine</td><td>das / ein</td><td>die / –</td></tr><tr><td>Akkusativ</td><td><span class="hl">den</span> / ein<span class="hl">en</span></td><td>die / eine</td><td>das / ein</td><td>die / –</td></tr><tr><td>Dativ</td><td><span class="hl">dem</span> / ein<span class="hl">em</span></td><td><span class="hl">der</span> / ein<span class="hl">er</span></td><td><span class="hl">dem</span> / ein<span class="hl">em</span></td><td><span class="hl">den</span> … -n</td></tr></table><p>Always <b>Akkusativ</b>: für, ohne, durch, gegen, um. Always <b>Dativ</b>: mit, nach, aus, zu, von, bei, seit. The nine Wechselpräpositionen can be both (this lesson).</p><p>Questions: <b>Wo?</b> (where, Dativ) · <b>Wohin?</b> (where to, Akkusativ) · <b>Woher?</b> (where from).</p>', title:'Wechselpräpositionen: Wo? oder Wohin?', instr:'Ergänze den Artikel (mit Präposition, wenn nötig).',
   html:'<p>Nine prepositions can take <b>Dativ</b> or <b>Akkusativ</b>: <b>an, auf, hinter, in, neben, über, unter, vor, zwischen</b>.</p>' +
   '<table><tr><th>Frage</th><th>Bedeutung</th><th>Fall</th><th>Beispiel</th></tr>' +
   '<tr><td><b>Wo?</b></td><td>place, no movement to a new place</td><td><b>Dativ</b></td><td>Das Buch liegt auf <b>dem</b> Tisch.</td></tr>' +
   '<tr><td><b>Wohin?</b></td><td>direction, movement to a new place</td><td><b>Akkusativ</b></td><td>Ich lege das Buch auf <b>den</b> Tisch.</td></tr></table>' +
   '<table><tr><th></th><th>der</th><th>die</th><th>das</th><th>Plural</th></tr><tr><td>Dativ (Wo?)</td><td>dem</td><td>der</td><td>dem</td><td>den …n</td></tr><tr><td>Akkusativ (Wohin?)</td><td>den</td><td>die</td><td>das</td><td>die</td></tr></table>' +
   '<div class="tip">Short forms: in dem → <b>im</b>, an dem → <b>am</b>, in das → <b>ins</b>, an das → <b>ans</b>. Ich bin <b>im</b> Kino (Wo?). Ich gehe <b>ins</b> Kino (Wohin?). Watch feminine nouns: Wohin? an <b>die</b> Wand, but Wo? an <b>der</b> Wand.</div>',
   items:[
    {t:'gap', q:'Das Bild hängt an ___ Wand. (die Wand)', a:['der'], e:'Wo? (hängt = position) → Dativ: an der Wand.', why:{'die':'hängt = position (Wo?) → Dativ: der Wand.', 'den':'den is Akkusativ masculine. Wand is feminine, Dativ: der.', 'dem':'dem is masculine / neuter. die Wand → der.'}},
    {t:'gap', q:'Ich hänge das Bild an ___ Wand.', a:['die'], e:'Wohin? (hänge = action) → Akkusativ: an die Wand.', why:{'der':'Movement / Wohin? → Akkusativ: die Wand stays die.'}},
    {t:'gap', q:'Der Laptop liegt auf ___ Schreibtisch. (der Schreibtisch)', a:['dem'], e:'Wo? (liegt) → Dativ: auf dem Schreibtisch.', why:{'den':'liegt = position → Dativ: dem.', 'der':'der Schreibtisch is masculine; Dativ masculine = dem.'}},
    {t:'gap', q:'Leg den Laptop bitte auf ___ Schreibtisch!', a:['den'], e:'Wohin? (Leg …!) → Akkusativ: der Schreibtisch → den.', why:{'dem':'legen = movement → Akkusativ: den.', 'der':'Masculine Akkusativ: der → den.'}},
    {t:'gap', q:'Die Lehrerin steht vor ___ Tafel. (die Tafel)', a:['der'], e:'Wo? (steht) → Dativ; die Tafel → vor der Tafel.', why:{'die':'steht = position → Dativ: der.'}},
    {t:'mc', q:'Heute Abend gehen wir ___ Kino.', o:['im','ins','in dem'], a:1, e:'Wohin? → Akkusativ: in das = ins Kino.'},
    {t:'mc', q:'Anil sitzt ___ Bibliothek und lernt.', o:['in die','in der','im'], a:1, e:'Wo? (sitzt) → Dativ; die Bibliothek → in der Bibliothek.'},
    {t:'mc', q:'Stell die Pflanze bitte ___ Fenster.', o:['ans','am','an der'], a:0, e:'Wohin? → Akkusativ: an das = ans.'}
  ], more:[
    {t:'gap', q:'Die Schüler gehen in ___ Klassenzimmer. (das Klassenzimmer)', a:['das'], e:'Wohin? (gehen) → Akkusativ; das Klassenzimmer stays das.', why:{'dem':'gehen = movement → Akkusativ: das.', 'ins':'ins = in das. The in is already there: in das Klassenzimmer.'}},
    {t:'gap', q:'Der Hund schläft unter ___ Tisch. (der Tisch)', a:['dem'], e:'Wo? (schläft) → Dativ; der Tisch → unter dem Tisch.', why:{'den':'schläft = position → Dativ: dem.'}},
    {t:'gap', q:'Das Sofa steht zwischen ___ Fenstern. (die Fenster, Plural)', a:['den'], e:'Wo? → Dativ plural: zwischen den Fenstern (noun + -n).', why:{'die':'steht = position → Dativ plural: den.', 'dem':'Fenster is plural here → den.'}},
    {t:'mc', q:'Die Pflanze steht jetzt ___ Fenster.', o:['ans','am','an das'], a:1, e:'Wo? (steht) → Dativ: an dem = am Fenster.'}
  ]}
],

hoeren: [
 { id:'k2-hb1', buch:{b:'KB', t:'1.12 bis 1.16', note:'Kapitel 2, Aufgabe 1b und c (5 Personen)'}, title:'Hören 1: Beim Klassentreffen', sit:'Alte Schulfreunde treffen sich wieder. Sie erzählen, was sie nach der Schule gemacht haben.',
   items:[
    {t:'mc', q:'Person 1 (Maja): Was war ihr Lieblingsfach?', o:['Mathe','Kunst','Sport'], a:1},
    {t:'tf', q:'Maja hat ihr Grafik-Studium beendet.', a:false, e:'Nach einem Jahr hat sie aufgehört.'},
    {t:'mc', q:'Person 2: Wo hat die Person nach der Schule zwei Jahre gearbeitet?', o:['in England','in Argentinien','in den USA'], a:1},
    {t:'mc', q:'Person 2: Was macht die Person jetzt?', o:['eine Ausbildung zum Altenpfleger','ein Studium','einen Job im Café'], a:0},
    {t:'tf', q:'Person 3 (Simone) war nach der Schule ein Jahr als Au-pair in England.', a:true},
    {t:'mc', q:'Person 4: Was möchte er nach der Ausbildung machen?', o:['im Sportgeschäft arbeiten','in einem Hotel im Ausland arbeiten','Medizin studieren'], a:1},
    {t:'tf', q:'Person 5 (Anna) hat gleich nach der Schule einen Studienplatz für Medizin bekommen.', a:false, e:'Erst nach drei Jahren Ausbildung.'}
   ]},
 { id:'k2-hb2', buch:{b:'KB', t:'1.20 und 1.21', note:'Kapitel 2, Aufgabe 7a und 7c'}, title:'Hören 2: Alles steht woanders', sit:'Eva kommt nach dem Urlaub in ihre WG zurück. Dort wohnen jetzt zwei neue Mitbewohner.',
   items:[
    {t:'tf', q:'Eva ist schon seit 22 Stunden unterwegs.', a:true},
    {t:'mc', q:'Wie lange war Eva in Barcelona?', o:['zwei Wochen','zwei Monate','ein Jahr'], a:1},
    {t:'mc', q:'Was studiert Sören?', o:['Geschichte und Politik','Informatik','Medizin'], a:1},
    {t:'tf', q:'Evas Tasse steht jetzt im Schrank ganz oben.', a:true},
    {t:'mc', q:'Wo liegt Evas Kochbuch jetzt?', o:['auf dem Kühlschrank','auf dem Regal','im Schrank'], a:1},
    {t:'mc', q:'Wo hängt die Uhr jetzt?', o:['über dem Schrank','über der Tür','neben dem Fenster'], a:1}
   ]},
 { id:'k2-h1', opt:true, title:'Hören 1: Erinnerungen an die Schulzeit', sit:'Anil und Lena sehen alte Schulfotos an. Anil ist in Pokhara zur Schule gegangen, Lena in Ingolstadt.',
   lines:[
    {s:'Lena', t:'Ist das dein Klassenfoto? Ihr tragt ja alle eine Uniform!'},
    {s:'Anil', t:'Ja, wir mussten jeden Tag eine Uniform tragen. Blaue Hose, weißes Hemd und eine Krawatte.'},
    {s:'Lena', t:'Eine Krawatte! Das musste ich nie. Wir durften anziehen, was wir wollten.'},
    {s:'Anil', t:'Wie viele Schüler wart ihr in der Klasse?'},
    {s:'Lena', t:'Ungefähr fünfundzwanzig. Und bei euch?'},
    {s:'Anil', t:'Über vierzig. Und die Lehrer waren sehr streng. Wir durften im Unterricht nicht sprechen.'},
    {s:'Lena', t:'Was war dein Lieblingsfach?'},
    {s:'Anil', t:'Mathe. Ich konnte schon in der vierten Klasse sehr schnell rechnen. Und deins?'},
    {s:'Lena', t:'Kunst. In Mathe hatte ich leider oft eine Vier. Ich musste sogar Nachhilfe nehmen.'},
    {s:'Anil', t:'Eine Vier? Ist das gut oder schlecht?'},
    {s:'Lena', t:'Nicht so gut. Bei uns ist die Eins die beste Note und die Sechs die schlechteste.'}
   ],
   items:[
    {t:'tf', q:'Anil musste in der Schule eine Uniform tragen.', a:true},
    {t:'tf', q:'Lena musste auch eine Krawatte tragen.', a:false},
    {t:'mc', q:'Wie viele Schüler waren in Anils Klasse?', o:['ungefähr 25','über 40','genau 30'], a:1},
    {t:'mc', q:'Was war Anils Lieblingsfach?', o:['Kunst','Mathe','Englisch'], a:1},
    {t:'tf', q:'Lena war in Mathe sehr gut.', a:false, e:'Sie hatte oft eine Vier und brauchte Nachhilfe.'},
    {t:'mc', q:'Welche Note ist in Deutschland die beste?', o:['die Eins','die Vier','die Sechs'], a:0}
   ]},
 { id:'k2-h2', opt:true, title:'Hören 2: Wohin mit den Sachen?', sit:'Jenisha zieht in ihr neues WG-Zimmer. Ihre Freundin Mira hilft beim Einräumen.',
   lines:[
    {s:'Mira', t:'So, wohin stellen wir den Schreibtisch?'},
    {s:'Jenisha', t:'Ans Fenster, bitte. Da ist es hell.'},
    {s:'Mira', t:'Okay. Und die Lampe? Auf den Schreibtisch?'},
    {s:'Jenisha', t:'Nein, die Lampe stellen wir neben das Bett. Auf dem Schreibtisch brauche ich Platz für den Laptop.'},
    {s:'Mira', t:'Gut. Hier ist eine Kiste mit Büchern.'},
    {s:'Jenisha', t:'Die Bücher kommen ins Regal. Das Regal steht schon an der Wand, hinter der Tür.'},
    {s:'Mira', t:'Und das Bild von deiner Familie?'},
    {s:'Jenisha', t:'Das hänge ich über das Bett. Dann sehe ich meine Familie jeden Abend.'},
    {s:'Mira', t:'Schön. Wo ist eigentlich dein Handy? Es klingelt!'},
    {s:'Jenisha', t:'Oh, ich glaube, es liegt unter der Jacke auf dem Stuhl.'}
   ],
   items:[
    {t:'mc', q:'Wohin kommt der Schreibtisch?', o:['neben das Bett','ans Fenster','hinter die Tür'], a:1},
    {t:'mc', q:'Wo steht die Lampe am Ende?', o:['auf dem Schreibtisch','neben dem Bett','im Regal'], a:1},
    {t:'tf', q:'Das Regal steht hinter der Tür.', a:true},
    {t:'mc', q:'Wohin hängt Jenisha das Familienbild?', o:['über das Bett','an die Tür','neben das Fenster'], a:0},
    {t:'mc', q:'Wo liegt das Handy?', o:['auf dem Bett','unter der Jacke','im Regal'], a:1}
   ]},
 { id:'k2-h3', opt:true, title:'Hören 3: Tipps für Erstsemester', sit:'Ein Podcast der Hochschule: Studentin Sophie gibt neuen Studierenden Tipps für den Start in Ingolstadt.',
   lines:[
    {s:'Sophie', t:'Hallo und herzlich willkommen in Ingolstadt! Ich bin Sophie, ich studiere im fünften Semester, und ich habe ein paar Tipps für euch.'},
    {s:'Sophie', t:'Erster Tipp: Kauft euch ein Fahrrad. Die Stadt ist nicht so groß, und mit dem Rad seid ihr in zehn Minuten überall. Ein gebrauchtes Rad bekommt ihr schon für fünfzig Euro.'},
    {s:'Sophie', t:'Zweiter Tipp: Esst in der Mensa. Ein Mittagessen kostet dort nur etwa vier Euro, und es gibt jeden Tag ein vegetarisches Gericht.'},
    {s:'Sophie', t:'Dritter Tipp: Zum Lernen ist die Bibliothek perfekt. Sie hat in der Prüfungszeit bis Mitternacht geöffnet.'},
    {s:'Sophie', t:'Und am Wochenende? Geht an die Donau! Im Sommer sitzen dort viele Studierende am Wasser, grillen und spielen Volleyball.'},
    {s:'Sophie', t:'Am Anfang kannte ich hier niemanden. Deshalb mein letzter Tipp: Geht zum Stammtisch für internationale Studierende, jeden Donnerstag um acht. Dort habe ich meine besten Freunde gefunden. Viel Erfolg!'}
   ],
   items:[
    {t:'tf', q:'Sophie studiert im ersten Semester.', a:false, e:'im fünften Semester'},
    {t:'mc', q:'Wie viel kostet ein gebrauchtes Fahrrad ungefähr?', o:['ab 15 Euro','ab 50 Euro','ab 150 Euro'], a:1},
    {t:'mc', q:'Wie viel kostet ein Mittagessen in der Mensa?', o:['etwa 4 Euro','etwa 8 Euro','etwa 12 Euro'], a:0},
    {t:'tf', q:'Die Bibliothek hat in der Prüfungszeit bis Mitternacht geöffnet.', a:true},
    {t:'mc', q:'Wann ist der Stammtisch?', o:['jeden Montag','jeden Donnerstag','jeden Samstag'], a:1},
    {t:'tf', q:'Sophie hatte am Anfang schon viele Freunde in Ingolstadt.', a:false}
   ]}
],
diktat: { id:'k2-dik', s:[
 'Früher musste ich jeden Tag eine Uniform tragen.',
 'Mein Lieblingsfach war Mathe.',
 'Wir durften in der Pause nicht telefonieren.',
 'Das Buch liegt auf dem Schreibtisch.',
 'Ich stelle die Lampe neben das Bett.',
 'Im Sommer sitzen wir oft an der Donau.'
]},

lesen: [
 { id:'k2-l1', title:'Lesen 1: Forum „Meine Schulzeit“', kind:'Online-Forum · Thema: Was war in deiner Schulzeit anders als heute?', instr:'Lies die Beiträge. Wer sagt was?',
   text:'Karl_63: In meiner Schulzeit gab es noch keine Handys und keine Computer. Wir mussten alles mit der Hand schreiben. Die Lehrer waren sehr streng. Wenn man zu spät kam, musste man vor der Klasse stehen. Trotzdem denke ich gern an die Zeit zurück, weil wir viel draußen gespielt haben.\n\nSunita_K: Ich bin in Kathmandu zur Schule gegangen. Wir hatten sechs Tage pro Woche Unterricht, nur am Samstag war frei. Englisch war ab der ersten Klasse Pflicht. Ich wollte immer Ärztin werden, deshalb habe ich sehr viel Biologie gelernt. Heute studiere ich Medizin in Leipzig.\n\nFinn2006: Ich habe letztes Jahr Abitur gemacht. Bei uns durften wir im Unterricht Tablets benutzen, das war praktisch. Aber ehrlich: Ich konnte mich oft nicht konzentrieren, weil ich lieber Videos geschaut habe. Mein Lieblingsfach war Sport, mein Horrorfach war Französisch. Jetzt mache ich eine Ausbildung zum Mechatroniker bei einem Autohersteller und gehe zweimal pro Woche in die Berufsschule.',
   gloss:[['der Unterricht','lessons, class'],['die Pflicht','obligation, compulsory'],['trotzdem','nevertheless'],['sich konzentrieren','to concentrate']],
   items:[
    {t:'mc', q:'Wer hatte in der Schule keine Computer?', o:['Karl','Sunita','Finn'], a:0},
    {t:'mc', q:'Wer hatte sechs Tage pro Woche Schule?', o:['Karl','Sunita','Finn'], a:1},
    {t:'tf', q:'Karl erinnert sich nicht gern an seine Schulzeit.', a:false, e:'„Trotzdem denke ich gern an die Zeit zurück.“'},
    {t:'tf', q:'In Sunitas Schule war Englisch Pflicht.', a:true},
    {t:'mc', q:'Was macht Sunita heute?', o:['Sie arbeitet als Lehrerin.','Sie studiert Medizin.','Sie macht eine Ausbildung.'], a:1},
    {t:'tf', q:'Finn konnte sich mit dem Tablet immer gut konzentrieren.', a:false},
    {t:'mc', q:'Wo lernt Finn zweimal pro Woche?', o:['an der Universität','in der Berufsschule','im Gymnasium'], a:1}
   ]},
 { id:'k2-l2', title:'Lesen 2: Eine Nachricht von der WG', kind:'Zettel am Kühlschrank', instr:'Lies die Nachricht. Richtig oder falsch?',
   text:'Hallo Jenisha, herzlich willkommen in unserer WG! Leider bin ich bis Sonntag bei meinen Eltern, deshalb hier ein paar Infos:\n\nDein Schlüssel liegt auf dem Tisch im Flur, unter der Zeitung. Dein Zimmer ist die zweite Tür links. Das Bett und der Schrank stehen schon drin, das Regal steht leider noch im Keller. Kannst du es vielleicht mit Tom ins Zimmer tragen? Er wohnt im Zimmer neben dem Bad.\n\nIn der Küche gehört dir das Fach oben rechts im Kühlschrank. Teller und Gläser stehen im Schrank über der Spüle. Bitte stell das Geschirr nach dem Essen nicht nur in die Spüle, sondern spül es gleich, das ist unsere einzige WG-Regel. ;-)\n\nAm Montag kochen wir zusammen, dann können wir uns richtig kennenlernen. Bis bald! Carla',
   gloss:[['die WG','shared flat'],['der Flur','hallway'],['der Keller','basement'],['die Spüle','sink'],['das Geschirr','dishes'],['spülen','to wash up']],
   items:[
    {t:'tf', q:'Carla ist am Wochenende nicht in der Wohnung.', a:true},
    {t:'tf', q:'Der Schlüssel liegt unter der Zeitung.', a:true},
    {t:'tf', q:'Das Regal steht schon in Jenishas Zimmer.', a:false, e:'Es steht noch im Keller.'},
    {t:'mc', q:'Wo wohnt Tom?', o:['neben dem Bad','über der Küche','im Keller'], a:0},
    {t:'mc', q:'Wo stehen die Teller?', o:['im Kühlschrank','im Schrank über der Spüle','auf dem Tisch im Flur'], a:1},
    {t:'mc', q:'Was ist die WG-Regel?', o:['Nach 22 Uhr leise sein.','Das Geschirr gleich spülen.','Jeden Montag kochen.'], a:1}
   ]}
],

schreiben: [
 { id:'k2-w1', chk:[['\\b(musste|musstest|mussten|durfte|durftest|durften|konnte|konntest|konnten|wollte|wolltest|wollten|sollte|sollten|mochte)\\b','gi',2,'Modal verbs in the past (musste, durfte …) at least twice'],['Lieblingsfach','i',1,'Your favourite subject (Lieblingsfach)'],['\\bweil\\b','i',1,'A reason with „weil“'],['Deutschland','i',1,'A comparison with Germany']], title:'Schreiben 1: Ein Kommentar zur Schulzeit', min:40,
   task:'Im Forum „Meine Schulzeit“ (siehe Lesen 1) möchtest du auch einen Beitrag schreiben (40 bis 60 Wörter).',
   points:['Wo und wann bist du zur Schule gegangen?','Was musstest / durftest du (nicht)? (Modalverben im Präteritum)','Was war dein Lieblingsfach und warum?','Was war anders als in Deutschland heute?'],
   phrases:['Ich bin in … zur Schule gegangen.','Wir mussten jeden Tag …','Wir durften nicht …','Mein Lieblingsfach war …, weil …','Ich konnte schon früh …','Anders als in Deutschland …','Ich denke gern an meine Schulzeit zurück.'],
   model:'Ich bin in Pokhara in Nepal zur Schule gegangen. Wir mussten jeden Tag eine Uniform tragen und durften im Unterricht nicht sprechen. Mein Lieblingsfach war Mathe, weil ich gern Probleme löse. Ich konnte schon in der vierten Klasse gut rechnen. Anders als in Deutschland hatten wir auch am Sonntag Unterricht. Trotzdem denke ich gern an meine Schulzeit zurück.' },
 { id:'k2-w2', opt:true, chk:[['^\\s*(Hallo|Liebe|Lieber)\\b','m',1,'Greeting (Hallo …,)'],['(empfehl|empfiehl|Tipp)','i',1,'A tip (Ich kann dir … empfehlen)'],['\\b(steht|liegt|hängt|stehen|liegen|hängen)\\b','i',1,'Where something is (steht / liegt / hängt + Dativ)'],['\\bweil\\b','i',1,'A reason with „weil“'],['(Bis bald|Grüße|Gruß)','i',1,'Closing (Bis bald!)']], title:'Schreiben 2: Tipps für einen Freund', min:45,
   task:'Ein Freund aus deiner Heimat kommt im Oktober zum Studium nach Ingolstadt (oder in deine Stadt). Schreib ihm eine Nachricht mit Tipps (45 bis 75 Wörter).',
   points:['Wo kann man gut und billig essen?','Wo kann man gut lernen?','Was kann man am Wochenende machen?','Was soll er unbedingt mitbringen? Und eine Wohnungs-Info: Was steht oder liegt in deinem Zimmer schon für ihn bereit?'],
   phrases:['Hallo …, schön, dass du kommst!','Ich kann dir … empfehlen.','In der Mensa kann man …','Zum Lernen gehe ich am liebsten in …','Am Wochenende kann man …','Bring unbedingt … mit, weil …','Das Bett für dich steht schon …','Bis bald!'],
   model:'Hallo Ram,\nschön, dass du im Oktober kommst! Ich kann dir die Mensa empfehlen, dort kostet ein Essen nur vier Euro. Zum Lernen gehe ich am liebsten in die Bibliothek, weil es dort ruhig ist. Am Wochenende kann man an der Donau spazieren gehen oder nach München fahren. Bring unbedingt eine warme Jacke mit, weil es im Winter sehr kalt ist. Das Gästebett steht schon in meinem Zimmer, neben dem Fenster.\nBis bald!\nSushil' }
],

sprechen: [
 { id:'k2-s1', t:'shadow', title:'Nachsprechen: Schulzeit', lines:[
   'Früher musste ich jeden Tag früh aufstehen.',
   'Wir durften im Unterricht nicht sprechen.',
   'Als Kind wollte ich Pilot werden.',
   'Mein Lieblingsfach war Mathe.',
   'In Chemie hatte ich leider oft schlechte Noten.',
   'Ich habe die Prüfung bestanden!',
   'Das Buch liegt auf dem Tisch. Ich stelle die Tasse daneben.',
   'Die Bibliothek ist mein Lieblingsplatz zum Lernen.' ]},
 { id:'k2-s2', opt:true, t:'cards', title:'Partner-Spiel: Fragen zur Schulzeit', sit:'Wie Goethe A2, Sprechen Teil 1: Zieh eine Karte, frag deinen Partner, er oder sie antwortet. Dann tauscht ihr.', theme:'Thema: Schule',
   words:['Lieblingsfach?','Lehrer?','Uniform?','Hausaufgaben?','Pause?','Noten?','Schulweg?','Klassenfahrt?','Abschluss?','streng?','früher?','Prüfung?'],
   model:[['Was war dein Lieblingsfach?','Mein Lieblingsfach war Englisch, weil die Lehrerin so nett war.'],['Musstest du eine Uniform tragen?','Ja, wir mussten jeden Tag eine Uniform tragen.'],['Wie bist du zur Schule gekommen?','Ich bin meistens zu Fuß gegangen. Der Schulweg war zwanzig Minuten lang.'],['Hattest du gute Noten?','In Mathe ja, aber in Kunst nicht so.']] },
 { id:'k2-s3', t:'role', title:'Rollenspiel: Das Zimmer einrichten', sit:'Ihr richtet zusammen ein Zimmer ein (zum Beispiel euer Wohnzimmer). Einer gibt Anweisungen, der andere fragt nach. Benutzt Wo? und Wohin?',
   a:{ who:'Bewohner/in', tasks:['Sag, wohin der Schreibtisch kommt.','Sag, wohin die Lampe und die Bücher kommen.','Frag, wo dein Handy / deine Schlüssel liegen.','Bedank dich für die Hilfe.'] },
   b:{ who:'Helfer/in', tasks:['Frag: Wohin stellen wir …?','Mach einen anderen Vorschlag (Ich finde, … passt besser neben …).','Sag, wo die Sachen jetzt stehen / liegen / hängen.','Schlag eine Pause vor.'] },
   phrases:['Wohin stellen wir den Schreibtisch?','Stell ihn bitte ans Fenster.','Stell die Bücher ins Regal.','Ich hänge das Bild über das Sofa.','Wo liegt mein Handy?','Es liegt auf dem Bett, unter der Jacke.','Ich finde, die Lampe passt besser neben den Sessel.'],
   model:[{s:'B', t:'Wohin stellen wir den Schreibtisch?'},{s:'A', t:'Ich finde, er passt gut ans Fenster. Da ist es hell.'},{s:'B', t:'Gute Idee. Und die Lampe?'},{s:'A', t:'Die stelle ich neben das Bett.'},{s:'B', t:'Super. Und die Bücher stellen wir ins Regal.'},{s:'A', t:'Okay. Wo ist eigentlich mein Handy?'},{s:'B', t:'Ich glaube, es liegt auf dem Sofa.'},{s:'A', t:'Nein, da liegt es nicht. Ah, es liegt unter dem Kissen!'}] },
 { id:'k2-s4', opt:true, t:'talk', title:'Monolog: Das Schulsystem in meinem Land', sit:'Erkläre deinem Partner das Schulsystem in deinem Land und vergleiche es mit Deutschland (1 bis 2 Minuten).',
   points:['Mit wie vielen Jahren beginnt die Schule?','Welche Schulen gibt es? Wie lange dauern sie?','Welche Abschlüsse gibt es?','Was ist anders als in Deutschland?','Was findest du besser? Warum?'],
   model:'In Nepal beginnt die Schule mit etwa fünf Jahren. Es gibt öffentliche und private Schulen. Viele Familien schicken ihre Kinder auf private Schulen, weil der Unterricht dort auf Englisch ist. Nach der zehnten Klasse macht man eine große Prüfung. Danach geht man noch zwei Jahre zur Schule, das ist ungefähr wie das Abitur. Anders als in Deutschland trennt man die Kinder nicht nach der vierten Klasse. Das finde ich besser, weil Kinder mit zehn Jahren noch sehr jung sind. Aber in Deutschland finde ich die Ausbildung sehr gut, weil man Theorie und Praxis lernt.' }
],

aussprache: { id:'k2-aus', title:'sp und st: „schp“ und „scht“',
  html:'<p>At the <b>beginning of a word</b> or of a word part, <b>sp</b> sounds like <b>schp</b> and <b>st</b> sounds like <b>scht</b>: <b>Sp</b>ort = „Schport“, <b>St</b>unde = „Schtunde“. This also works in compounds and after prefixes: ver<b>st</b>ehen, Haupt<b>st</b>adt, Lieblings<b>sp</b>eise.</p><p>In the <b>middle or at the end</b> of a word part, they are said like in English: Fen<b>st</b>er, i<b>st</b>, Ka<b>sp</b>ar, Gast, Wespe.</p><div class="tip">Check: Is the sp/st at the start of a syllable that is also the start of a word part? Then schp/scht. In Hamburg some people say „s-tein“, but standard German is „Schtein“.</div>',
  groups:[ {label:'schp / scht (Anfang)', words:['Sport','spielen','sprechen','Stunde','Stuhl','Student','verstehen','bestehen','Stadt','Hauptstadt','Stundenplan']},
           {label:'sp / st (Mitte, Ende)', words:['Fenster','ist','erst','Gast','gestern','Kiste','fast','Osten','Wespe','bist','Lust']} ],
  tongue:'Auf dem Stundenplan steht: Sport, Spanisch und Physik. Verstehst du das, Student?',
  instr:'Wie spricht man sp oder st in diesem Wort?',
  items:[
   {t:'mc', q:'Stunde', o:['scht','st'], a:0},
   {t:'mc', q:'Fenster', o:['scht','st'], a:1},
   {t:'mc', q:'verstehen', o:['scht','st'], a:0, e:'ver + stehen: stehen is a word part.'},
   {t:'mc', q:'gestern', o:['scht','st'], a:1},
   {t:'mc', q:'Sport', o:['schp','sp'], a:0},
   {t:'mc', q:'Wespe', o:['schp','sp'], a:1},
   {t:'mc', q:'Hauptstadt', o:['scht','st'], a:0},
   {t:'mc', q:'Gast', o:['scht','st'], a:1}
  ]},

test: { id:'k2-test', items:[
 {t:'mc', q:'Wo lernt man in der Ausbildung zwei Tage pro Woche?', o:['in der Grundschule','in der Berufsschule','im Gymnasium'], a:1, e:'In an Ausbildung you go to the Berufsschule about two days a week and work the rest.'},
 {t:'mc', q:'Welche Note ist in Deutschland am besten?', o:['6','1','10'], a:1, e:'German marks go from 1 (sehr gut, best) to 6 (ungenügend, worst).'},
 {t:'gap', q:'Ich habe die Prüfung ___! Ich bin so glücklich. (bestehen, Partizip)', a:['bestanden'], e:'bestehen is irregular: hat bestanden.'},
 {t:'mc', q:'Welches Wort passt nicht?', o:['der Schrank','das Regal','das Zeugnis','der Schreibtisch'], a:2, e:'Schrank, Regal and Schreibtisch are furniture. das Zeugnis = school report.'},
 {t:'gap', q:'Mein Lieblings___ war Biologie.', a:['fach'], e:'das Lieblingsfach = favourite subject. Lieblings- + Fach, one word.'},
 {t:'gap', q:'Als Kind ___ ich nicht allein in die Stadt fahren. (dürfen)', a:['durfte'], e:'dürfen in the past: ich durfte (no umlaut).', why:{'dürfte':'dürfte = might. Past: durfte.'}},
 {t:'gap', q:'Wir ___ früher jeden Tag Hausaufgaben machen. (müssen)', a:['mussten'], e:'wir → mussten.', why:{'müssten':'Past has no umlaut: mussten.', 'musste':'wir → mussten.'}},
 {t:'gap', q:'___ du früher gut singen? (können)', a:['Konntest'], e:'du → konntest. The question starts with the verb.', why:{'kannst':'kannst is present. früher = past → Konntest.'}},
 {t:'mc', q:'Er ___ eigentlich Arzt werden, aber jetzt ist er Lehrer.', o:['wollte','wolltet','wollten'], a:0, e:'er → wollte. eigentlich wollte er … = he wanted to, but it didn’t happen.'},
 {t:'mc', q:'Die Schlüssel ___ auf dem Tisch.', o:['legen','liegen'], a:1, e:'Position, no object → liegen: Die Schlüssel liegen.'},
 {t:'mc', q:'Ich ___ die Flasche in den Kühlschrank.', o:['stelle','stehe'], a:0, e:'Action + object + Wohin? → stellen: ich stelle.'},
 {t:'mc', q:'Gestern habe ich das Bild an die Wand ___.', o:['gehangen','gehängt'], a:1, e:'Action with an object → gehängt. Position → gehangen.'},
 {t:'gap', q:'Ich lege das Buch auf ___ Tisch. (der Tisch)', a:['den'], e:'lege = action (Wohin?) → Akkusativ: der Tisch → den.', why:{'dem':'legen = movement → Akkusativ: den.', 'der':'Masculine Akkusativ: der → den.'}},
 {t:'gap', q:'Das Buch liegt auf ___ Tisch.', a:['dem'], e:'liegt = position (Wo?) → Dativ: auf dem Tisch.', why:{'den':'liegt = position → Dativ: dem.'}},
 {t:'mc', q:'Wir gehen heute Abend ___ Theater.', o:['im','ins','in dem'], a:1, e:'Wohin? → in das = ins Theater.'},
 {t:'mc', q:'Sie wohnt ___ Studentenwohnheim.', o:['ins','im','in das'], a:1, e:'Wo? (wohnt) → Dativ: in dem = im Studentenwohnheim.'},
 {t:'gap', q:'Die Katze sitzt zwischen ___ Kissen. (die Kissen, Plural)', a:['den'], e:'Wo? (sitzt) → Dativ plural: zwischen den Kissen.', why:{'die':'sitzt = position → Dativ plural: den.'}},
 {t:'tf', q:'In „Fenster“ spricht man st wie „scht“.', a:false, e:'st in the middle or at the end of a word is [st]: Fenster. At the start of a word or word part (Stadt, ver-stehen) it is [scht].'},
 {t:'tf', q:'In „Sport“ spricht man sp wie „schp“.', a:true, e:'sp at the start of a word or word part sounds [schp]: Sport, Sprache.'},
 {t:'order', w:'Früher konnte ich nicht gut Englisch sprechen', alt:['Früher konnte ich Englisch nicht gut sprechen'], e:'Modal verb in position 2 (konnte), the infinitive sprechen at the end.'}
]}
};

/* Book audio: track numbers from Klett's official transcript downloads (Netzwerk A2.1, CD 1) */
window.KAP[2].buch = [
  { b: 'KB', t: '1.12', note: 'Aufgabe 1b und c, Person 1' }, { b: 'KB', t: '1.13', note: 'Aufgabe 1b und c, Person 2' }, { b: 'KB', t: '1.14', note: 'Aufgabe 1b und c, Person 3' },
  { b: 'KB', t: '1.15', note: 'Aufgabe 1b und c, Person 4' }, { b: 'KB', t: '1.16', note: 'Aufgabe 1b und c, Person 5' },
  { b: 'KB', t: '1.17', note: 'Gut gesagt: Sie sind überrascht' }, { b: 'KB', t: '1.18', note: 'Aufgabe 6a (Aussprache)' }, { b: 'KB', t: '1.19', note: 'Aufgabe 6b (Aussprache)' },
  { b: 'KB', t: '1.20', note: 'Aufgabe 7a' }, { b: 'KB', t: '1.21', note: 'Aufgabe 7c' },
  { b: 'AB', t: '1.10', note: 'Übung 3b' }, { b: 'AB', t: '1.11', note: 'Übung 3c' }, { b: 'AB', t: '1.12', note: 'Übung 6a' }, { b: 'AB', t: '1.13', note: 'Übung 6b' }, { b: 'AB', t: '1.14', note: 'Übung 12b' }
];

/* Core words: the must-know A2 words of this chapter. The rest is optional. */
window.KAP[2].core = ['k2-001','k2-002','k2-005','k2-006','k2-007','k2-008','k2-009','k2-016','k2-017','k2-018','k2-024','k2-025','k2-026','k2-027','k2-030',
  'k2-031','k2-032','k2-034','k2-042','k2-043','k2-044','k2-045','k2-046','k2-051','k2-052','k2-053','k2-054','k2-055','k2-056','k2-057','k2-058',
  'k2-064','k2-065','k2-066','k2-067','k2-068','k2-069'];

/* Extra real-voice videos: DW "Nicos Weg" A2 (free, YouTube). Exercises + transcript on DW. */
window.KAP[2].dw = [
  { id: 'JmjnyhFLXKg', t: 'Nicos Weg A2, Folge 13: Wohngemeinschaft', l: 'https://learngerman.dw.com/en/wohngemeinschaft/l-38162937' },
  { id: '67zwrRg1ojs', t: 'Nicos Weg A2, Folge 48: Damals', l: 'https://learngerman.dw.com/en/damals/l-38214756' }
];
