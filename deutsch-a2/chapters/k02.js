/* Kapitel 2: Nach der Schulzeit. Original material written for this site. */
(window.KAP = window.KAP || {})[2] = {
n: 2, title: 'Nach der Schulzeit', en: 'School years and education', hours: 10,
intro: "Wie war deine Schulzeit? In diesem Kapitel erzählst du von früher: von Lehrern, Fächern und Noten. Du sagst auch, wo etwas steht und wohin du etwas stellst. Das brauchst du zum Beispiel beim Umzug.",
goals: [
 ['über meine Schulzeit sprechen', 'talk about my school years'],
 ['sagen, was ich früher konnte, musste, durfte, wollte', 'say what I could, had to, was allowed to, wanted to do'],
 ['Lieblingsfächer und Noten beschreiben', 'describe favourite subjects and grades'],
 ['beschreiben, wo etwas steht oder liegt', 'describe where something is'],
 ['sagen, wohin ich etwas stelle, lege oder hänge', 'say where I put something'],
 ['über Gewohnheiten sprechen: Früher habe ich immer …', 'talk about habits'],
 ['Tipps für eine neue Stadt verstehen und geben', 'understand and give city tips'],
 ['das deutsche Schulsystem kurz erklären', 'explain the German school system briefly'],
 ['sp und st richtig aussprechen', 'pronounce sp and st correctly']
],
culture: { t: "Schule in Deutschland", e: "School in Germany", p: [
 [
  ["Mit sechs Jahren kommen die Kinder in die Grundschule.","At six, children start the Grundschule (primary school)."],
  ["Sie dauert meistens vier Jahre.","It usually lasts four years."],
  ["Danach gibt es verschiedene Schulen.","After that there are different schools."],
  ["In jedem Bundesland sind die Regeln ein bisschen anders.","The rules are a bit different in every state."]
 ],
 [
  ["Das Gymnasium geht bis zur 12. oder 13. Klasse.","The Gymnasium goes up to year 12 or 13."],
  ["Am Ende macht man das Abitur.","At the end you take the Abitur (the big final exam)."],
  ["Damit kann man an der Universität studieren.","With it you can study at university."],
  ["Die Realschule geht bis zur 10. Klasse, die Mittelschule bis zur 9. oder 10. Klasse.","The Realschule goes up to year 10, the Mittelschule up to year 9 or 10."],
  ["Danach machen viele eine Ausbildung.","After that many people do an Ausbildung (they learn a job)."],
  ["Sie arbeiten in einer Firma und gehen ein oder zwei Tage pro Woche in die Berufsschule.","They work in a company and go to a school for their job one or two days a week."]
 ],
 [
  ["Die beste Note ist die 1, die schlechteste ist die 6.","The best grade is 1, the worst is 6."],
  ["Eine 1,6 an der Uni ist also gut!","So 1.6 at university is a good grade!"]
 ]
] },

vocab: [
 // Schule
 {id:'k2-001', de:'die Grundschule', pl:'die Grundschulen', en:'primary school', ex:'Mit sechs Jahren kommt man in die Grundschule.', g:'Schule'},
 {id:'k2-002', de:'das Gymnasium', pl:'die Gymnasien', en:'grammar school (to Abitur)', ex:'Meine Schwester geht aufs Gymnasium.', g:'Schule'},
 {id:'k2-003', de:'die Realschule', pl:'die Realschulen', en:'secondary school (to grade 10)', ex:'Nach der Realschule hat er eine Ausbildung gemacht.', g:'Schule'},
 {id:'k2-004', de:'die Berufsschule', pl:'die Berufsschulen', en:'vocational school', ex:'Zweimal pro Woche geht sie in die Berufsschule.', g:'Schule'},
 {id:'k2-005', de:'das Abitur', en:'school-leaving exam (A-levels)', ex:'Er hat 2019 sein Abitur gemacht.', g:'Schule'},
 {id:'k2-006', de:'der Abschluss', pl:'die Abschlüsse', en:'degree, qualification', ex:'Welchen Abschluss hast du?', g:'Schule'},
 {id:'k2-007', de:'die Ausbildung', pl:'die Ausbildungen', en:'vocational training', ex:'Sie macht eine Ausbildung zur Köchin.', g:'Schule'},
 {id:'k2-008', de:'das Zeugnis', pl:'die Zeugnisse', en:'report card; certificate', ex:'Im Juli bekommen alle Schüler ein Zeugnis.', g:'Schule'},
 {id:'k2-009', de:'die Note', pl:'die Noten', en:'mark, grade (1 = best, 6 = worst)', ex:'In Mathe hatte ich immer gute Noten.', g:'Schule'},
 {id:'k2-010', de:'die Klasse', pl:'die Klassen', en:'class; school year (die 5. Klasse)', ex:'In meiner Klasse waren dreißig Schüler.', g:'Schule'},
 {id:'k2-011', de:'der Schüler', pl:'die Schüler', en:'pupil (male)', ex:'Die Schüler haben jetzt Pause.', g:'Schule'},
 {id:'k2-012', de:'die Schülerin', pl:'die Schülerinnen', en:'pupil (female)', ex:'Sie war eine sehr gute Schülerin.', g:'Schule'},
 {id:'k2-013', de:'der Lehrer', pl:'die Lehrer', en:'teacher (male)', ex:'Unser Mathelehrer war sehr streng.', g:'Schule'},
 {id:'k2-014', de:'die Lehrerin', pl:'die Lehrerinnen', en:'teacher (female)', ex:'Meine Lieblingslehrerin hat Englisch unterrichtet.', g:'Schule'},
 {id:'k2-015', de:'die Pause', pl:'die Pausen', en:'break', ex:'In der Pause haben wir Fußball gespielt.', g:'Schule'},
 {id:'k2-016', de:'die Hausaufgabe', pl:'die Hausaufgaben', en:'homework', ex:'Ich musste jeden Tag Hausaufgaben machen.', g:'Schule'},
 {id:'k2-017', de:'die Prüfung', pl:'die Prüfungen', en:'exam', ex:'Morgen schreibe ich eine Prüfung.', g:'Schule'},
 {id:'k2-018', de:'der Stundenplan', pl:'die Stundenpläne', en:'timetable (school lessons)', ex:'Am Montag stehen sieben Stunden auf dem Stundenplan.', g:'Schule'},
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
 {id:'k2-031', de:'das Fach', pl:'die Fächer', en:'subject', ex:'Welches Fach war schwer für dich?', g:'Fächer'},
 {id:'k2-032', de:'das Lieblingsfach', pl:'die Lieblingsfächer', en:'favourite subject', ex:'Mein Lieblingsfach war Informatik.', g:'Fächer'},
 {id:'k2-033', de:'die Mathematik (Mathe)', en:'maths', ex:'In Mathe war ich gut.', g:'Fächer'},
 {id:'k2-034', de:'die Geschichte', en:'history (also: story)', ex:'Geschichte fand ich langweilig.', g:'Fächer'},
 {id:'k2-035', de:'die Erdkunde', en:'geography', ex:'In Erdkunde haben wir viel über Berge gelernt.', g:'Fächer'},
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
 {id:'k2-065', de:'sich auskennen', f:'er kennt sich aus, hat sich ausgekannt', en:'to know one’s way around', ex:'Ich kenne mich hier noch nicht gut aus.', g:'Neu in der Stadt'},
 {id:'k2-066', de:'empfehlen', f:'er empfiehlt, hat empfohlen', en:'to recommend', ex:'Ich kann dir das Café am Fluss empfehlen.', g:'Neu in der Stadt'},
 {id:'k2-067', de:'früher', en:'in the past, earlier', ex:'Früher bin ich jeden Tag zu Fuß zur Schule gegangen.', g:'Neu in der Stadt'},
 {id:'k2-068', de:'damals', en:'back then', ex:'Damals hatte ich noch kein Handy.', g:'Neu in der Stadt'},
 {id:'k2-069', de:'die Gewohnheit', pl:'die Gewohnheiten', en:'habit', ex:'Das ist eine alte Gewohnheit von mir.', g:'Neu in der Stadt'}
],

grammar: [
 { id:'k2-g1', title:'Ich konnte, ich musste, ich wollte', instr:'Das war früher. Ergänze das Verb.',
   
  items:[
    {t:'gap', q:'Als Kind ___ ich nicht lange fernsehen. (dürfen)', a:['durfte'], e:'This was in the past (*als Kind* = as a child). *ich darf* becomes *ich durfte*, without the two dots.', why:{'dürfte':'*dürfte* with two dots means "might". The past has no dots: *durfte*.', 'durften':'*durften* goes with *wir* and *sie*. For *ich* it is *durfte*.'}},
    {t:'gap', q:'Wir ___ früher jeden Tag eine Schuluniform tragen. (müssen)', a:['mussten'], e:'*früher* (in the past) tells you the time. For *wir* it is *mussten*, without the two dots.', why:{'müssten':'*müssten* with two dots means "would have to". The past has no dots: *mussten*.', 'musste':'*musste* goes with *ich* and *er*. For *wir* it is *mussten*.'}},
    {t:'gap', q:'Anil ___ schon mit zehn Jahren gut Englisch sprechen. (können)', a:['konnte'], e:'Anil is *er* (he). For *ich* and *er* the past is the same: *konnte*, without the two dots.', why:{'könnte':'*könnte* with two dots means "could, would be able to". The past has no dots: *konnte*.', 'konntet':'*konntet* goes with *ihr*. Anil is *er* (he), so it is *konnte*.'}},
    {t:'gap', q:'Lena ___ früher Lehrerin werden. (wollen)', a:['wollte'], e:'Lena is *sie* (she). For *ich*, *er* and *sie* (she) the past is the same: *wollte*.'},
    {t:'gap', q:'___ du früher in der Schule viele Hausaufgaben machen? (müssen)', a:['Musstest'], e:'For *du* the past ends in *‑test*: *musstest*. In a yes/no question the verb comes first.', why:{'musst':'*musst* is now. *früher* tells you that it was in the past: *Musstest*.'}},
    {t:'gap', q:'Ich ___ Chemie nie, aber Mathe fand ich toll. (mögen)', a:['mochte'], e:'*ich mag* becomes *ich mochte*. There are no dots, and the g changes to ch.'},
    {t:'order', w:'Früher musste ich jeden Tag früh aufstehen', e:'*musste* is in place 2. The second verb, *aufstehen*, goes to the end.'},
    {t:'mc', q:'Welcher Satz ist richtig?', o:['Ich konntet gut schwimmen.','Ich konnte gut schwimmen.','Ich konnten gut schwimmen.'], a:1, e:'For *ich* the past is *konnte*. *konntet* goes with *ihr*, *konnten* goes with *wir* and *sie*.'}
  ], more:[
    {t:'gap', q:'Ihr ___ in der Pause nicht auf dem Handy spielen, oder? (dürfen)', a:['durftet'], e:'For *ihr* the past ends in *‑tet*: *ihr durftet*.', why:{'durften':'*durften* goes with *wir* and *sie*. For *ihr* it is *durftet*.'}},
    {t:'gap', q:'Der Lehrer hat gesagt, wir ___ die Wörter lernen. (sollen)', a:['sollten|sollen'], e:'The teacher told us to do it. For *wir* you can say *sollten* (past) or *sollen* (now). Both are right here.'},
    {t:'gap', q:'Leider ___ meine Eltern gestern nicht zur Abschlussfeier kommen. (können)', a:['konnten'], e:'*meine Eltern* are *sie* (they), so the past is *konnten*.', why:{'konnte':'*konnte* is for one person. *meine Eltern* are two people, so it is *konnten*.'}},
    {t:'order', w:'Als Kind wollte ich Pilot werden', e:'*wollte* is in place 2. The second verb, *werden*, goes to the end.'},
    {t:'gap', q:'In der Grundschule ___ ich eine sehr nette Lehrerin. (haben: past)', a:['hatte'], e:'This was in the past. *ich habe* becomes *ich hatte* (I had).', why:{'habe':'*habe* is now. At primary school is long ago, so it is *hatte*.'}},
    {t:'gap', q:'Meine Lehrer ___ sehr streng. (sein: past)', a:['waren'], e:'*meine Lehrer* are *sie* (they). *sie sind* becomes *sie waren* (they were).', why:{'war':'*war* is for one person. *meine Lehrer* means more than one teacher, so it is *waren*.'}},
    {t:'gap', q:'Früher bin ich jeden Tag mit dem Bus zur Schule ___. (fahren: past)', a:['gefahren'], e:'*fahren* has its own past form. You learn it by heart: *Ich bin gefahren.*', why:{'gefahrt':'*fahren* does not take *‑t*. The past form is *gefahren*.'}},
    {t:'order', pre:'Ich war sehr glücklich,', w:'weil ich die Prüfung bestanden habe', e:'After *weil* the verb goes to the end. *habe* changes with the person, so it is the very last word.'}
  ]},
 { id:'k2-g2', title:'stehen oder stellen?', instr:'Wähle das richtige Verb.',
   
  items:[
    {t:'mc', q:'Das Wörterbuch ___ auf dem Schreibtisch.', o:['liegt','legt'], a:0, e:'The dictionary is just there. Nobody is moving it. So you say *liegt*.'},
    {t:'mc', q:'Ich ___ das Wörterbuch auf den Schreibtisch.', o:['liege','lege'], a:1, e:'You take the dictionary and put it there. So you say *lege*.'},
    {t:'mc', q:'Die Tassen ___ im Schrank.', o:['stehen','stellen'], a:0, e:'The cups are just there. Nobody is moving them. Cups stand on a shelf: *stehen*.'},
    {t:'mc', q:'Kannst du die Milch bitte in den Kühlschrank ___?', o:['stehen','stellen'], a:1, e:'Somebody has to put the milk there. So you say *stellen*.'},
    {t:'mc', q:'Er ___ sich neben seine Freundin.', o:['sitzt','setzt'], a:1, e:'He is not sitting yet. He sits down now, so you say *setzt sich*.'},
    {t:'gap', q:'Gestern hat die Jacke noch an der Tür ___. (hängen: past)', a:['gehangen'], e:'The jacket was just there. Nobody moved it. So you say *gehangen*. When you hang it up yourself, it is *gehängt*.'},
    {t:'gap', q:'Mein Handy ___ auf dem Bett. (liegen)', a:['liegt'], e:'The phone is just there. Nobody is moving it. So you say *liegt*.', why:{'legt':'*legt* means that somebody puts it there. But the phone is just there, so it is *liegt*.'}},
    {t:'mc', q:'Gestern hat das Buch noch hier ___.', o:['gelegt','gelegen'], a:1, e:'The book was just there. Nobody moved it. So you say *gelegen*. When you put it there, it is *gelegt*.'}
  ], more:[
    {t:'mc', q:'Die Katze ___ den ganzen Tag auf dem Sofa.', o:['sitzt','setzt'], a:0, e:'The cat is there all day. It is not moving. So you say *sitzt*.'},
    {t:'gap', q:'Wohin ___ du das Bild? An die Wand? (hängen)', a:['hängst'], e:'You take the picture and put it on the wall. For *du* it is *hängst*.'},
    {t:'gap', q:'Wir ___ die Lampe in die Ecke. (stellen)', a:['stellen'], e:'You take the lamp and put it in the corner. So you say *stellen*.', why:{'stehen':'*stehen* means that the lamp is there already. But you put it there, so it is *stellen*.'}},
    {t:'mc', q:'Ich finde meinen Schlüssel nicht! – Er ___ noch in der Tür.', o:['steckt','sitzt','legt'], a:0, e:'The key is inside the lock. For a thing that is inside something small you say *steckt*.'}
  ]},
 { id:'k2-g3', title:'Wo? oder Wohin?', instr:'Wo ist es? Oder wohin kommt es? Ergänze das kleine Wort.',
   
  items:[
    {t:'gap', q:'Das Bild hängt an ___ Wand. (die Wand)', a:['der'], e:'Where is the picture? It is there, so you use the Dativ. *die Wand* becomes *der Wand*.', why:{'die':'*an die Wand* answers "where to?". But the picture is there already, so it is *der*.', 'den':'*den* goes with der-words. *Wand* is a die-word. Where is it? *an der Wand*.', 'dem':'*dem* goes with der-words and das-words. *Wand* is a die-word, so it is *der*.'}},
    {t:'gap', q:'Ich hänge das Bild an ___ Wand.', a:['die'], e:'Where do you put it? It goes there, so you use the Akkusativ. *die Wand* stays *die Wand*.', why:{'der':'*an der Wand* answers "where is it?". But you are putting it there now, so it is *die*.'}},
    {t:'gap', q:'Der Laptop liegt auf ___ Schreibtisch. (der Schreibtisch)', a:['dem'], e:'Where is the laptop? It is there, so you use the Dativ. *der Schreibtisch* becomes *dem Schreibtisch*.', why:{'den':'*auf den Schreibtisch* answers "where to?". But the laptop is there already, so it is *dem*.', 'der':'After *auf* the word *der* has to change. Where is it? *auf dem Schreibtisch*.'}},
    {t:'gap', q:'Leg den Laptop bitte auf ___ Schreibtisch!', a:['den'], e:'Where do you put it? It goes there, so you use the Akkusativ. *der Schreibtisch* becomes *den Schreibtisch*.', why:{'dem':'*auf dem Schreibtisch* answers "where is it?". But you put it there now, so it is *den*.', 'der':'After *auf* the word *der* has to change. Where to? *auf den Schreibtisch*.'}},
    {t:'gap', q:'Die Lehrerin steht vor ___ Tafel. (die Tafel)', a:['der'], e:'Where is she? She is standing there, so you use the Dativ. *die Tafel* becomes *der Tafel*.', why:{'die':'*vor die Tafel* answers "where to?". But she is standing there already, so it is *der*.'}},
    {t:'mc', q:'Heute Abend gehen wir ___ Kino.', o:['im','ins','in dem'], a:1, e:'Where do we go to? You use the Akkusativ. *in das Kino* gets short: *ins Kino*.'},
    {t:'mc', q:'Anil sitzt ___ Bibliothek und lernt.', o:['in die','in der','im'], a:1, e:'Where is he? He is sitting there, so you use the Dativ. *die Bibliothek* becomes *der Bibliothek*.'},
    {t:'mc', q:'Stell die Pflanze bitte ___ Fenster.', o:['ans','am','an der'], a:0, e:'Where do you put the plant? You use the Akkusativ. *an das Fenster* gets short: *ans Fenster*.'}
  ], more:[
    {t:'gap', q:'Die Schüler gehen in ___ Klassenzimmer. (das Klassenzimmer)', a:['das'], e:'Where do they go to? You use the Akkusativ. *das Klassenzimmer* stays *das Klassenzimmer*.', why:{'dem':'*in dem Klassenzimmer* answers "where are they?". But they are going there, so it is *das*.', 'ins':'*ins* is short for *in das*. The word *in* is already in the sentence, so you only need *das*.'}},
    {t:'gap', q:'Der Hund schläft unter ___ Tisch. (der Tisch)', a:['dem'], e:'Where is the dog? It is sleeping there, so you use the Dativ. *der Tisch* becomes *dem Tisch*.', why:{'den':'*unter den Tisch* answers "where to?". But the dog is there already, so it is *dem*.'}},
    {t:'gap', q:'Das Sofa steht zwischen ___ Fenstern. (die Fenster, Plural)', a:['den'], e:'Where is the sofa? It is there, so you use the Dativ. In the plural it is *den*: *den Fenstern*.', why:{'die':'*zwischen die Fenster* answers "where to?". But the sofa is there already, so it is *den*.', 'dem':'*dem* is for one thing. There are two windows, so it is *den*.'}},
    {t:'mc', q:'Die Pflanze steht jetzt ___ Fenster.', o:['ans','am','an das'], a:1, e:'Where is the plant? It is there, so you use the Dativ. *an dem Fenster* gets short: *am Fenster*.'}
  ]}
],

hoeren: [
 { id:'k2-hb1', buch:{b:'KB', t:'1.12 bis 1.16', note:'Kapitel 2, Aufgabe 1b und c (5 Personen)'}, title:'Hören 1: Beim Klassentreffen', sit:'Alte Schulfreunde treffen sich wieder. Sie erzählen, was sie nach der Schule gemacht haben.',
   items:[
    {t:'mc', q:'Person 1 (Maja): Was war ihr Lieblingsfach?', o:['Mathe','Kunst','Sport'], a:1},
    {t:'tf', q:'Maja hat ihr Grafik-Studium beendet.', a:false, e:'She stopped after one year: *Nach einem Jahr hat sie aufgehört.*'},
    {t:'mc', q:'Person 2: Wo hat die Person nach der Schule zwei Jahre gearbeitet?', o:['in England','in Argentinien','in den USA'], a:1},
    {t:'mc', q:'Person 2: Was macht die Person jetzt?', o:['eine Ausbildung zum Altenpfleger','ein Studium','einen Job im Café'], a:0},
    {t:'tf', q:'Person 3 (Simone) war nach der Schule ein Jahr als Au-pair in England.', a:true},
    {t:'mc', q:'Person 4: Was möchte er nach der Ausbildung machen?', o:['im Sportgeschäft arbeiten','in einem Hotel im Ausland arbeiten','Medizin studieren'], a:1},
    {t:'tf', q:'Person 5 (Anna) hat gleich nach der Schule einen Studienplatz für Medizin bekommen.', a:false, e:'She got it only after three years of training: *Erst nach drei Jahren Ausbildung.*'}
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
    {t:'tf', q:'Anil musste in der Schule eine Uniform tragen.', a:true, at:[1,1]},
    {t:'tf', q:'Lena musste auch eine Krawatte tragen.', a:false, at:[2,2]},
    {t:'mc', q:'Wie viele Schüler waren in Anils Klasse?', o:['ungefähr 25','über 40','genau 30'], a:1, at:[5,5]},
    {t:'mc', q:'Was war Anils Lieblingsfach?', o:['Kunst','Mathe','Englisch'], a:1, at:[7,7]},
    {t:'tf', q:'Lena war in Mathe sehr gut.', a:false, e:'She often had a bad mark and needed extra lessons: *Sie brauchte Nachhilfe.*', at:[8,8]},
    {t:'mc', q:'Welche Note ist in Deutschland die beste?', o:['die Eins','die Vier','die Sechs'], a:0, at:[10,10]}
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
    {t:'mc', q:'Wohin kommt der Schreibtisch?', o:['neben das Bett','ans Fenster','hinter die Tür'], a:1, at:[1,1]},
    {t:'mc', q:'Wo steht die Lampe am Ende?', o:['auf dem Schreibtisch','neben dem Bett','im Regal'], a:1, at:[3,3]},
    {t:'tf', q:'Das Regal steht hinter der Tür.', a:true, at:[5,5]},
    {t:'mc', q:'Wohin hängt Jenisha das Familienbild?', o:['über das Bett','an die Tür','neben das Fenster'], a:0, at:[7,7]},
    {t:'mc', q:'Wo liegt das Handy?', o:['auf dem Bett','unter der Jacke','im Regal'], a:1, at:[9,9]}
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
    {t:'tf', q:'Sophie studiert im ersten Semester.', a:false, e:'Sophie is in her fifth semester: *im fünften Semester*.', at:[0,0]},
    {t:'mc', q:'Wie viel kostet ein gebrauchtes Fahrrad ungefähr?', o:['ab 15 Euro','ab 50 Euro','ab 150 Euro'], a:1, at:[1,1]},
    {t:'mc', q:'Wie viel kostet ein Mittagessen in der Mensa?', o:['etwa 4 Euro','etwa 8 Euro','etwa 12 Euro'], a:0, at:[2,2]},
    {t:'tf', q:'Die Bibliothek hat in der Prüfungszeit bis Mitternacht geöffnet.', a:true, at:[3,3]},
    {t:'mc', q:'Wann ist der Stammtisch?', o:['jeden Montag','jeden Donnerstag','jeden Samstag'], a:1, at:[5,5]},
    {t:'tf', q:'Sophie hatte am Anfang schon viele Freunde in Ingolstadt.', a:false, at:[5,5]}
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
    {t:'mc', q:'Wer hatte in der Schule keine Computer?', o:['Karl','Sunita','Finn'], a:0, e:'Karl says: *In meiner Schulzeit gab es noch keine Handys und keine Computer.* (There were no phones and no computers yet.)'},
    {t:'mc', q:'Wer hatte sechs Tage pro Woche Schule?', o:['Karl','Sunita','Finn'], a:1, e:'Sunita says: *Wir hatten sechs Tage pro Woche Unterricht.* (We had lessons six days a week.)'},
    {t:'tf', q:'Karl erinnert sich nicht gern an seine Schulzeit.', a:false, e:'He does like it: *Trotzdem denke ich gern an die Zeit zurück.* (Still, I like to think back to that time.)'},
    {t:'tf', q:'In Sunitas Schule war Englisch Pflicht.', a:true, e:'Sunita says: *Englisch war ab der ersten Klasse Pflicht.* (*Pflicht* means that you have to do it.)'},
    {t:'mc', q:'Was macht Sunita heute?', o:['Sie arbeitet als Lehrerin.','Sie studiert Medizin.','Sie macht eine Ausbildung.'], a:1, e:'Sunita says: *Heute studiere ich Medizin in Leipzig.* (Today I study medicine in Leipzig.)'},
    {t:'tf', q:'Finn konnte sich mit dem Tablet immer gut konzentrieren.', a:false, e:'Finn says: *Ich konnte mich oft nicht konzentrieren.* (Often I could not concentrate.)'},
    {t:'mc', q:'Wo lernt Finn zweimal pro Woche?', o:['an der Universität','in der Berufsschule','im Gymnasium'], a:1, e:'Finn says: *… und gehe zweimal pro Woche in die Berufsschule.* (… and go to vocational school twice a week.)'}
   ]},
 { id:'k2-l2', title:'Lesen 2: Eine Nachricht von der WG', kind:'Zettel am Kühlschrank', instr:'Lies die Nachricht. Richtig oder falsch?',
   text:'Hallo Jenisha, herzlich willkommen in unserer WG! Leider bin ich bis Sonntag bei meinen Eltern, deshalb hier ein paar Infos:\n\nDein Schlüssel liegt auf dem Tisch im Flur, unter der Zeitung. Dein Zimmer ist die zweite Tür links. Das Bett und der Schrank stehen schon drin, das Regal steht leider noch im Keller. Kannst du es vielleicht mit Tom ins Zimmer tragen? Er wohnt im Zimmer neben dem Bad.\n\nIn der Küche gehört dir das Fach oben rechts im Kühlschrank. Teller und Gläser stehen im Schrank über der Spüle. Bitte stell das Geschirr nach dem Essen nicht nur in die Spüle, sondern spül es gleich, das ist unsere einzige WG-Regel. ;-)\n\nAm Montag kochen wir zusammen, dann können wir uns richtig kennenlernen. Bis bald!\nCarla',
   gloss:[['die WG','shared flat'],['der Flur','hallway'],['der Keller','basement'],['die Spüle','sink'],['das Geschirr','dishes'],['spülen','to wash up']],
   items:[
    {t:'tf', q:'Carla ist am Wochenende nicht in der Wohnung.', a:true, e:'Carla writes: *Leider bin ich bis Sonntag bei meinen Eltern.* (Unfortunately I am at my parents’ place until Sunday.)'},
    {t:'tf', q:'Der Schlüssel liegt unter der Zeitung.', a:true, e:'Carla writes: *Dein Schlüssel liegt auf dem Tisch im Flur, unter der Zeitung.* (… under the newspaper.)'},
    {t:'tf', q:'Das Regal steht schon in Jenishas Zimmer.', a:false, e:'The shelf is not there yet: *Das Regal steht leider noch im Keller.* (It is still in the basement.)'},
    {t:'mc', q:'Wo wohnt Tom?', o:['neben dem Bad','über der Küche','im Keller'], a:0, e:'Carla writes: *Er wohnt im Zimmer neben dem Bad.* (He lives in the room next to the bathroom.)'},
    {t:'mc', q:'Wo stehen die Teller?', o:['im Kühlschrank','im Schrank über der Spüle','auf dem Tisch im Flur'], a:1, e:'Carla writes: *Teller und Gläser stehen im Schrank über der Spüle.* (… in the cupboard above the sink.)'},
    {t:'mc', q:'Was ist die WG-Regel?', o:['Nach 22 Uhr leise sein.','Das Geschirr gleich spülen.','Jeden Montag kochen.'], a:1, e:'Carla writes: *… sondern spül es gleich, das ist unsere einzige WG-Regel.* (Wash it right away, that is our only rule.)'}
   ]}
],

schreiben: [
 { id:'k2-w1', chk:[['\\b(musste|musstest|mussten|durfte|durftest|durften|konnte|konntest|konnten|wollte|wolltest|wollten|sollte|sollten|mochte)\\b','gi',2,'Modal verbs in the past (musste, durfte …) at least twice'],['Lieblingsfach','i',1,'Your favourite subject (Lieblingsfach)'],['\\bweil\\b','i',1,'A reason with „weil“'],['Deutschland','i',1,'A comparison with Germany']], title:'Schreiben 1: Ein Kommentar zur Schulzeit', min:40,
   task:'Im Forum „Meine Schulzeit“ (siehe Lesen 1) möchtest du auch einen Beitrag schreiben (40 bis 60 Wörter).',
   points:['Wo und wann bist du zur Schule gegangen?','Was musstest du? Was durftest du nicht?','Was war dein Lieblingsfach und warum?','Was war anders als in Deutschland heute?'],
   phrases:['Ich bin in … zur Schule gegangen.','Wir mussten jeden Tag …','Wir durften nicht …','Mein Lieblingsfach war …, weil …','Ich konnte schon früh …','Anders als in Deutschland …','Ich denke gern an meine Schulzeit zurück.'],
   model:'Ich bin in Pokhara in Nepal zur Schule gegangen. Wir mussten jeden Tag eine Uniform tragen und durften im Unterricht nicht sprechen. Mein Lieblingsfach war Mathe, weil ich gern Probleme löse. Ich konnte schon in der vierten Klasse gut rechnen. Anders als in Deutschland hatten wir auch am Sonntag Unterricht. Trotzdem denke ich gern an meine Schulzeit zurück.' },
 { id:'k2-w2', opt:true, chk:[['^\\s*(Hallo|Liebe|Lieber)\\b','m',1,'Greeting (Hallo …,)'],['(empfehl|empfiehl|Tipp)','i',1,'A tip (Ich kann dir … empfehlen)'],['\\b(steht|liegt|hängt|stehen|liegen|hängen)\\b','i',1,'Where something is (steht / liegt / hängt)'],['\\bweil\\b','i',1,'A reason with „weil“'],['(Bis bald|Grüße|Gruß)','i',1,'Closing (Bis bald!)']], title:'Schreiben 2: Tipps für einen Freund', min:45,
   task:'Ein Freund aus deiner Heimat kommt im Oktober zum Studium nach Ingolstadt (oder in deine Stadt). Schreib ihm eine Nachricht mit Tipps (45 bis 75 Wörter).',
   points:['Wo kann man gut und billig essen?','Wo kann man gut lernen?','Was kann man am Wochenende machen?','Was soll er mitbringen? Warum?', 'Er kann bei dir schlafen. Wo steht sein Bett?'],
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
 { id:'k2-s4', t:'talk', title:'Monolog: Das Schulsystem in meinem Land', sit:'Erkläre deinem Partner das Schulsystem in deinem Land und vergleiche es mit Deutschland (1 bis 2 Minuten).',
   points:['Mit wie vielen Jahren beginnt die Schule?','Welche Schulen gibt es? Wie lange dauern sie?','Welche Abschlüsse gibt es?','Was ist anders als in Deutschland?','Was findest du besser? Warum?'],
   model:'In Nepal beginnt die Schule mit etwa fünf Jahren. Es gibt öffentliche und private Schulen. Viele Familien schicken ihre Kinder auf private Schulen, weil der Unterricht dort auf Englisch ist. Nach der zehnten Klasse macht man eine große Prüfung. Danach geht man noch zwei Jahre zur Schule, das ist ungefähr wie das Abitur. Anders als in Deutschland trennt man die Kinder nicht nach der vierten Klasse. Das finde ich besser, weil Kinder mit zehn Jahren noch sehr jung sind. Aber in Deutschland finde ich die Ausbildung sehr gut, weil man Theorie und Praxis lernt.' }
],

aussprache: { id:'k2-aus', title:'sp und st: „schp“ und „scht“',
  groups:[ {label:'schp / scht (Anfang)', words:['Sport','spielen','sprechen','Stunde','Stuhl','Student','verstehen','bestehen','Stadt','Hauptstadt','Stundenplan']},
           {label:'sp / st (Mitte, Ende)', words:['Fenster','ist','erst','Gast','gestern','Kiste','fast','Osten','Wespe','bist','Lust']} ],
  tongue:'Auf dem Stundenplan steht: Sport, Spanisch und Physik. Verstehst du das, Student?',
  instr:'Wie spricht man sp oder st in diesem Wort?',
  items:[
   {t:'mc', q:'Stunde', o:['scht','st'], a:0, e:'The word starts with st, so you say "scht": *Stunde*.'},
   {t:'mc', q:'Fenster', o:['scht','st'], a:1, e:'The st is in the middle of the word, so you say it like in English: *Fenster*.'},
   {t:'mc', q:'verstehen', o:['scht','st'], a:0, e:'The word is made of *ver* and *stehen*. *stehen* starts with st, so you say "scht".'},
   {t:'mc', q:'gestern', o:['scht','st'], a:1, e:'The st is in the middle of the word, so you say it like in English: *gestern*.'},
   {t:'mc', q:'Sport', o:['schp','sp'], a:0, e:'The word starts with sp, so you say "schp": *Sport*.'},
   {t:'mc', q:'Wespe', o:['schp','sp'], a:1, e:'The sp is in the middle of the word, so you say it like in English: *Wespe* (wasp).'},
   {t:'mc', q:'Hauptstadt', o:['scht','st'], a:0, e:'The word is made of *Haupt* and *Stadt*. *Stadt* starts with st, so you say "scht".'},
   {t:'mc', q:'Gast', o:['scht','st'], a:1, e:'The st is at the end of the word, so you say it like in English: *Gast*.'}
  ]},

test: { id:'k2-test', items:[
 {t:'mc', q:'Wo lernt man in der Ausbildung zwei Tage pro Woche?', o:['in der Grundschule','in der Berufsschule','im Gymnasium'], a:1, e:'In an *Ausbildung* (training for a job) you work in a company and go to the *Berufsschule* about two days a week.', ea:'Where do you learn two days a week during an Ausbildung? At the vocational school.'},
 {t:'mc', q:'Welche Note ist in Deutschland am besten?', o:['6','1','10'], a:1, e:'In Germany 1 is the best mark and 6 is the worst.', ea:'Which grade is the best in Germany? 1'},
 {t:'gap', q:'Ich habe die Prüfung ___! Ich bin so glücklich. (bestehen: past)', a:['bestanden'], e:'*bestehen* (to pass) has its own past form: *Ich habe die Prüfung bestanden.*', ea:'I passed the exam! I am so happy.'},
 {t:'mc', q:'Welches Wort passt nicht?', o:['der Schrank','das Regal','das Zeugnis','der Schreibtisch'], a:2, e:'*Schrank* (wardrobe), *Regal* (shelf) and *Schreibtisch* (desk) are furniture. *das Zeugnis* is a school report.', ea:'Which word does not fit? the wardrobe, the shelf, the school report, the desk'},
 {t:'gap', q:'Mein Lieblings___ war Biologie.', a:['fach'], e:'*das Lieblingsfach* means favourite subject. It is one word: *Lieblings* and *fach*.', ea:'My favourite subject was biology.'},
 {t:'gap', q:'Als Kind ___ ich nicht allein in die Stadt fahren. (dürfen)', a:['durfte'], e:'This was in the past. *ich darf* becomes *ich durfte*, without the two dots.', why:{'dürfte':'*dürfte* with two dots means "might". The past has no dots: *durfte*.'}, ea:'As a child I was not allowed to go into town alone.'},
 {t:'gap', q:'Wir ___ früher jeden Tag Hausaufgaben machen. (müssen)', a:['mussten'], e:'*früher* tells you that it was in the past. For *wir* it is *mussten*.', why:{'müssten':'*müssten* with two dots means "would have to". The past has no dots: *mussten*.', 'musste':'*musste* goes with *ich* and *er*. For *wir* it is *mussten*.'}, ea:'In the past we had to do homework every day.'},
 {t:'gap', q:'___ du früher gut singen? (können)', a:['Konntest'], e:'*früher* tells you that it was in the past. For *du* it is *konntest*. The question starts with the verb.', why:{'kannst':'*kannst* is now. *früher* tells you that it was in the past: *Konntest*.'}, ea:'Could you sing well in the past?'},
 {t:'mc', q:'Er ___ eigentlich Arzt werden, aber jetzt ist er Lehrer.', o:['wollte','wolltet','wollten'], a:0, e:'For *er* the past is *wollte*. *wolltet* goes with *ihr*, *wollten* goes with *wir* and *sie*.', ea:'He actually wanted to become a doctor, but now he is a teacher.'},
 {t:'mc', q:'Die Schlüssel ___ auf dem Tisch.', o:['legen','liegen'], a:1, e:'The keys are just there. Nobody is moving them. So you say *liegen*.', ea:'The keys are on the table.'},
 {t:'mc', q:'Ich ___ die Flasche in den Kühlschrank.', o:['stelle','stehe'], a:0, e:'You take the bottle and put it there. So you say *stelle*.', ea:'I put the bottle in the fridge.'},
 {t:'mc', q:'Gestern habe ich das Bild an die Wand ___.', o:['gehangen','gehängt'], a:1, e:'You took the picture and put it on the wall. So you say *gehängt*. When it was just there, you say *gehangen*.', ea:'Yesterday I hung the picture on the wall.'},
 {t:'gap', q:'Ich lege das Buch auf ___ Tisch. (der Tisch)', a:['den'], e:'Where do you put it? It goes there, so you use the Akkusativ. *der Tisch* becomes *den Tisch*.', why:{'dem':'*auf dem Tisch* answers "where is it?". But you put it there now, so it is *den*.', 'der':'After *auf* the word *der* has to change. Where to? *auf den Tisch*.'}, ea:'I put the book on the table.'},
 {t:'gap', q:'Das Buch liegt auf ___ Tisch.', a:['dem'], e:'Where is the book? It is there, so you use the Dativ. *der Tisch* becomes *dem Tisch*.', why:{'den':'*auf den Tisch* answers "where to?". But the book is there already, so it is *dem*.'}, ea:'The book is on the table.'},
 {t:'mc', q:'Wir gehen heute Abend ___ Theater.', o:['im','ins','in dem'], a:1, e:'Where do we go to? You use the Akkusativ. *in das Theater* gets short: *ins Theater*.', ea:'This evening we are going to the theatre.'},
 {t:'mc', q:'Sie wohnt ___ Studentenwohnheim.', o:['ins','im','in das'], a:1, e:'Where does she live? You use the Dativ. *in dem Studentenwohnheim* gets short: *im Studentenwohnheim*.', ea:'She lives in the student residence.'},
 {t:'gap', q:'Die Katze sitzt zwischen ___ Kissen. (die Kissen, Plural)', a:['den'], e:'Where is the cat? It is there, so you use the Dativ. In the plural it is *den*.', why:{'die':'*zwischen die Kissen* answers "where to?". But the cat is there already, so it is *den*.'}, ea:'The cat is sitting between the cushions.'},
 {t:'tf', q:'In „Fenster“ spricht man st wie „scht“.', a:false, e:'In *Fenster* the st is in the middle of the word, so you say it like in English. You say "scht" at the start of a word (*Stadt*) or of a word part (Haupt+*stadt*).', ea:'In “Fenster” you say st like “scht”.'},
 {t:'tf', q:'In „Sport“ spricht man sp wie „schp“.', a:true, e:'At the start of a word you say "schp": *Sport*, *Sprache*.', ea:'In “Sport” you say sp like “schp”.'},
 {t:'order', w:'Früher konnte ich nicht gut Englisch sprechen', alt:['Früher konnte ich Englisch nicht gut sprechen'], e:'*konnte* is in place 2. The second verb, *sprechen*, goes to the end.', ea:'In the past I couldn’t speak English well.'}
]}
};

/* Core words: the must-know A2 words of this chapter. The rest is optional. */
window.KAP[2].core = ['k2-001','k2-002','k2-005','k2-006','k2-007','k2-008','k2-009','k2-016','k2-017','k2-018','k2-024','k2-025','k2-026','k2-027','k2-030',
  'k2-031','k2-032','k2-034','k2-042','k2-043','k2-044','k2-045','k2-046','k2-051','k2-052','k2-053','k2-054','k2-055','k2-056','k2-057','k2-058',
  'k2-064','k2-065','k2-066','k2-067','k2-068','k2-069'];

/* Extra real-voice videos: DW "Nicos Weg" A2 (free, YouTube). Exercises + transcript on DW. */
window.KAP[2].dw = [
  { id: 'JmjnyhFLXKg', t: 'Nicos Weg A2, Folge 13: Wohngemeinschaft', l: 'https://learngerman.dw.com/en/wohngemeinschaft/l-38162937' },
  { id: '67zwrRg1ojs', t: 'Nicos Weg A2, Folge 48: Damals', l: 'https://learngerman.dw.com/en/damals/l-38214756' }
];
