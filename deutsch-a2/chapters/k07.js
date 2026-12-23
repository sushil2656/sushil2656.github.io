/* Kapitel 7: Gelernt ist gelernt! Original material written for this site. */
(window.KAP = window.KAP || {})[7] = {
n: 7, title: 'Gelernt ist gelernt!', en: 'Once learned, never forgotten!', hours: 10,
intro: 'In diesem Kapitel geht es ums Lernen: Was ist schwer, was hilft dir, und was machst du vor einer Prüfung? Du gibst Ratschläge, sprichst über den Arbeitsalltag und hältst eine kleine Präsentation. In der Grammatik lernst du denn und weil, Ratschläge mit sollte, Namen im Genitiv (Lenas Buch) und Zeitangaben mit bis, über und ab.',
goals: [
 ['Probleme beim Lernen beschreiben', 'describe problems with learning'],
 ['Ratschläge geben: Du solltest mehr Pausen machen.', 'give advice: You should take more breaks.'],
 ['etwas begründen mit denn und weil', 'give reasons with denn and weil'],
 ['über den Arbeitsalltag sprechen', 'talk about everyday working life'],
 ['einen Radiobeitrag verstehen', 'understand a radio report'],
 ['eine kleine Präsentation halten', 'give a short presentation'],
 ['sagen, wem etwas gehört: Jonas’ Laptop', 'say who something belongs to: Jonas’s laptop'],
 ['sagen, wie lange etwas dauert: bis Freitag, ab Montag', 'say how long something lasts: until Friday, from Monday'],
 ['b, d und g am Wortende richtig aussprechen', 'pronounce b, d and g correctly at the end of a word']
],
culture: { title: 'Landeskunde: Jung und Alt lernen zusammen', html:
 '<p>Viele Erwachsene in Deutschland lernen in ihrer Freizeit weiter. Fast jede Stadt hat eine <b>Volkshochschule</b> (VHS). Dort gibt es günstige Kurse am Abend und am Wochenende: Sprachen, Computer, Kochen, Yoga oder Fotografie. Für Studierende und Rentner sind die Kurse oft noch billiger.</p>' +
 '<p>In vielen Städten gibt es auch <b>Projekte für Jung und Alt</b>. Schüler zeigen älteren Menschen, wie ein Smartphone funktioniert. Studenten lesen im Seniorenheim vor. Rentner helfen Kindern nach der Schule bei den Hausaufgaben oder werden „Leihoma“ und „Leihopa“ für Familien ohne Großeltern in der Nähe. In <b>Mehrgenerationenhäusern</b> treffen sich Menschen von 2 bis 92 Jahren zum Essen, Spielen und Reden. Von diesen Projekten haben beide Seiten etwas: Die einen sind nicht allein, die anderen lernen viel über das Leben früher.</p>' +
 '<p>Und die Prüfungen? An deutschen Universitäten ist die <b>Prüfungszeit</b> am Ende vom Semester sehr anstrengend. Dann sind die Bibliotheken voll. Viele Unis bieten deshalb Beratung an, wenn jemand Prüfungsangst hat. Das ist kostenlos und ganz normal.</p>' },

vocab: [
 // Lernen
 {id:'k7-001', de:'der Fehler', pl:'die Fehler', en:'mistake', ex:'Aus Fehlern lernt man.', g:'Lernen'},
 {id:'k7-002', de:'die Regel', pl:'die Regeln', en:'rule', ex:'Ich verstehe die Regel nicht.', g:'Lernen'},
 {id:'k7-003', de:'üben', f:'hat geübt', en:'to practise', ex:'Wir üben jeden Abend 20 Minuten.', g:'Lernen'},
 {id:'k7-004', de:'sich merken', f:'hat sich gemerkt', en:'to memorise, to remember', ex:'Ich kann mir die Artikel nicht merken.', g:'Lernen'},
 {id:'k7-005', de:'vergessen', f:'er vergisst, hat vergessen', en:'to forget', ex:'Ich vergesse neue Wörter sehr schnell.', g:'Lernen'},
 {id:'k7-006', de:'verstehen', f:'hat verstanden', en:'to understand', ex:'Ich habe die Aufgabe nicht verstanden.', g:'Lernen'},
 {id:'k7-007', de:'erklären', f:'hat erklärt', en:'to explain', ex:'Kannst du mir das bitte noch einmal erklären?', g:'Lernen'},
 {id:'k7-008', de:'die Erklärung', pl:'die Erklärungen', en:'explanation', ex:'Danke für die gute Erklärung!', g:'Lernen'},
 {id:'k7-009', de:'die Pause', pl:'die Pausen', en:'break', ex:'Nach 45 Minuten mache ich eine Pause.', g:'Lernen'},
 {id:'k7-010', de:'sich konzentrieren (auf + Akk.)', f:'hat sich konzentriert', en:'to concentrate (on)', ex:'Mit Musik kann ich mich nicht konzentrieren.', g:'Lernen'},
 {id:'k7-011', de:'die Lerngruppe', pl:'die Lerngruppen', en:'study group', ex:'Unsere Lerngruppe trifft sich dienstags.', g:'Lernen'},
 {id:'k7-012', de:'das Lernproblem', pl:'die Lernprobleme', en:'learning problem', ex:'Viele Studenten haben Lernprobleme.', g:'Lernen'},
 {id:'k7-013', de:'der Zettel', pl:'die Zettel', en:'piece of paper, note', ex:'An der Tür hängt ein Zettel mit neuen Wörtern.', g:'Lernen'},
 {id:'k7-014', de:'die Motivation', en:'motivation', ex:'Im Winter habe ich keine Motivation.', g:'Lernen'},
 {id:'k7-015', de:'der Fortschritt', pl:'die Fortschritte', en:'progress', ex:'Du machst große Fortschritte!', g:'Lernen'},
 {id:'k7-016', de:'auswendig', en:'by heart', ex:'Ich lerne die Verben auswendig.', g:'Lernen'},
 // Prüfung
 {id:'k7-017', de:'die Prüfung', pl:'die Prüfungen', en:'exam', ex:'Am Freitag habe ich eine wichtige Prüfung.', g:'Prüfung'},
 {id:'k7-018', de:'bestehen', f:'hat bestanden', en:'to pass (an exam)', ex:'Mira hat die Prüfung bestanden!', g:'Prüfung'},
 {id:'k7-019', de:'durchfallen', f:'er fällt durch, ist durchgefallen', en:'to fail (an exam)', ex:'Er ist leider durchgefallen.', g:'Prüfung'},
 {id:'k7-020', de:'mündlich', en:'oral', ex:'Die mündliche Prüfung dauert 15 Minuten.', g:'Prüfung'},
 {id:'k7-021', de:'schriftlich', en:'written', ex:'Die schriftliche Prüfung ist am Montag.', g:'Prüfung'},
 {id:'k7-022', de:'die Note', pl:'die Noten', en:'mark, grade', ex:'Sie hat immer gute Noten.', g:'Prüfung'},
 {id:'k7-023', de:'nervös', en:'nervous', ex:'Vor der Prüfung bin ich immer nervös.', g:'Prüfung'},
 {id:'k7-024', de:'der Stress', en:'stress', ex:'Vor den Prüfungen habe ich viel Stress.', g:'Prüfung'},
 {id:'k7-025', de:'die Angst (vor + Dat.)', pl:'die Ängste', en:'fear (of)', ex:'Hast du Angst vor der Prüfung?', g:'Prüfung'},
 {id:'k7-026', de:'schaffen', f:'hat geschafft', en:'to manage, to make it', ex:'Du schaffst das!', g:'Prüfung'},
 {id:'k7-027', de:'ruhig', en:'calm, quiet', ex:'Bleib ganz ruhig!', g:'Prüfung'},
 {id:'k7-028', de:'das Zeugnis', pl:'die Zeugnisse', en:'certificate, school report', ex:'Im Juli bekommen die Kinder ihr Zeugnis.', g:'Prüfung'},
 // Rat und Hilfe
 {id:'k7-029', de:'der Tipp', pl:'die Tipps', en:'tip', ex:'Hast du einen Tipp für mich?', g:'Rat und Hilfe'},
 {id:'k7-030', de:'der Rat / der Ratschlag', pl:'die Ratschläge', en:'(piece of) advice', ex:'Danke für deinen Rat!', g:'Rat und Hilfe'},
 {id:'k7-031', de:'empfehlen', f:'er empfiehlt, hat empfohlen', en:'to recommend', ex:'Ich empfehle dir diese App.', g:'Rat und Hilfe'},
 {id:'k7-032', de:'versuchen', f:'hat versucht', en:'to try', ex:'Versuch es doch noch einmal!', g:'Rat und Hilfe'},
 {id:'k7-033', de:'die Lösung', pl:'die Lösungen', en:'solution', ex:'Wir finden bestimmt eine Lösung.', g:'Rat und Hilfe'},
 {id:'k7-034', de:'die Hilfe', en:'help', ex:'Brauchst du Hilfe?', g:'Rat und Hilfe'},
 {id:'k7-035', de:'der Lehrer / die Lehrerin', pl:'die Lehrer', en:'teacher', ex:'Frag doch deine Lehrerin!', g:'Rat und Hilfe'},
 // Arbeitsalltag
 {id:'k7-036', de:'der Alltag', en:'everyday life', ex:'Mein Alltag ist ziemlich stressig.', g:'Arbeitsalltag'},
 {id:'k7-037', de:'anstrengend', en:'tiring, exhausting', ex:'Die Arbeit im Krankenhaus ist anstrengend.', g:'Arbeitsalltag'},
 {id:'k7-038', de:'unregelmäßig', en:'irregular', ex:'Meine Arbeitszeiten sind unregelmäßig.', g:'Arbeitsalltag'},
 {id:'k7-039', de:'der Vorteil', pl:'die Vorteile', en:'advantage', ex:'Ein Vorteil: Ich habe morgens frei.', g:'Arbeitsalltag'},
 {id:'k7-040', de:'der Nachteil', pl:'die Nachteile', en:'disadvantage', ex:'Ein Nachteil sind die Nachtschichten.', g:'Arbeitsalltag'},
 {id:'k7-041', de:'die Verantwortung', en:'responsibility', ex:'Als Ärztin hat man viel Verantwortung.', g:'Arbeitsalltag'},
 {id:'k7-042', de:'dauern', f:'hat gedauert', en:'to last, to take (time)', ex:'Der Kurs dauert über ein Jahr.', g:'Arbeitsalltag'},
 {id:'k7-043', de:'das Projekt', pl:'die Projekte', en:'project', ex:'Das Projekt läuft bis Dezember.', g:'Arbeitsalltag'},
 // Präsentation
 {id:'k7-044', de:'das Thema', pl:'die Themen', en:'topic', ex:'Das Thema von meiner Präsentation ist Nepal.', g:'Präsentation'},
 {id:'k7-045', de:'einen Vortrag halten', f:'er hält einen Vortrag, hat einen Vortrag gehalten', en:'to give a talk', ex:'Morgen muss ich einen Vortrag halten.', g:'Präsentation'},
 {id:'k7-046', de:'die Folie', pl:'die Folien', en:'slide (in a presentation)', ex:'Auf dieser Folie sehen Sie drei Fotos.', g:'Präsentation'},
 {id:'k7-047', de:'das Beispiel', pl:'die Beispiele', en:'example', ex:'Ich gebe Ihnen ein Beispiel.', g:'Präsentation'},
 {id:'k7-048', de:'die Aufmerksamkeit', en:'attention', ex:'Vielen Dank für Ihre Aufmerksamkeit!', g:'Präsentation'},
 {id:'k7-049', de:'der Zuhörer / die Zuhörerin', pl:'die Zuhörer', en:'listener', ex:'Die Zuhörer stellen viele Fragen.', g:'Präsentation'},
 {id:'k7-050', de:'eine Frage stellen', f:'hat eine Frage gestellt', en:'to ask a question', ex:'Darf ich eine Frage stellen?', g:'Präsentation'},
 // Jung und Alt
 {id:'k7-051', de:'vorlesen', f:'er liest vor, hat vorgelesen', en:'to read aloud (to someone)', ex:'Mira liest den Senioren die Zeitung vor.', g:'Jung und Alt'},
 {id:'k7-052', de:'die Generation', pl:'die Generationen', en:'generation', ex:'In dem Haus leben drei Generationen.', g:'Jung und Alt'},
 {id:'k7-053', de:'der Senior / die Seniorin', pl:'die Senioren', en:'senior citizen', ex:'Der Kurs ist für Senioren kostenlos.', g:'Jung und Alt'},
 {id:'k7-054', de:'teilnehmen (an + Dat.)', f:'er nimmt teil, hat teilgenommen', en:'to take part (in)', ex:'Ich nehme an einem Sprachkurs teil.', g:'Jung und Alt'}
],

grammar: [
 { id:'k7-g1', vid:{id:'nymodKZcdpU',t:'A2 Lesson 4: weil und denn',min:13}, easy:'Both <b>denn</b> and <b>weil</b> mean “because”. The only difference is <b>where the verb goes</b>. After <b>denn</b> comes a normal sentence, the verb stays in position 2: …, denn ich <b>habe</b> keine Zeit. After <b>weil</b> the verb goes to the very end: …, weil ich keine Zeit <b>habe</b>.', a1t:'Main sentence: the verb is in position 2', a1:'<p>In a normal German sentence the <b>verb is always in position 2</b>. Position 1 can be the subject or something else.</p><table><tr><th>1</th><th>2 (verb)</th><th>rest</th><th>end</th></tr><tr><td>Ich</td><td><b>lerne</b></td><td>heute Deutsch.</td><td></td></tr><tr><td>Heute</td><td><b>lerne</b></td><td>ich Deutsch.</td><td></td></tr><tr><td>Ich</td><td><b>muss</b></td><td>heute Deutsch</td><td><b>lernen</b>.</td></tr></table><p><b>und, oder, aber, denn</b> stand in <b>position 0</b>: they don’t change the word order after them.</p>', title:'denn und weil', instr:'denn oder weil? Achte auf das Verb.',
   html:'<table><tr><th></th><th>0</th><th>1</th><th>2</th><th>rest</th><th>end</th></tr>' +
   '<tr><td>Ich bleibe hier,</td><td><b>denn</b></td><td>ich</td><td><span class="hl">muss</span></td><td>noch</td><td>lernen.</td></tr>' +
   '<tr><td>Ich bleibe hier,</td><td><b>weil</b></td><td>ich</td><td></td><td>noch lernen</td><td><span class="hl">muss</span>.</td></tr></table>' +
   '<p>A sentence with <b>weil</b> can also come first. Then the main sentence starts with the verb: <b>Weil</b> ich noch lernen <b>muss</b>, <b>bleibe</b> ich hier. With <b>denn</b> this is not possible: denn never starts the first sentence.</p>' +
   '<p>Answering <i>Warum?</i> with a single sentence: <b>Weil</b> ich keine Zeit <b>habe</b>. (Not with denn.)</p>' +
   '<div class="tip">Look at the verb first. Verb at the end → <b>weil</b>. Verb right after the subject → <b>denn</b>. When you speak, use whichever is easier for you: both are correct and mean the same.</div>',
   items:[
    {t:'mc', q:'Ich lerne heute nicht, ___ ich bin müde.', o:['denn','weil'], a:0, e:'The verb bin is in position 2 → denn. With weil: …, weil ich müde bin.'},
    {t:'mc', q:'Mira ist nervös, ___ sie morgen eine Prüfung hat.', o:['denn','weil'], a:1, e:'The verb hat is at the end → weil.'},
    {t:'gap', q:'Anil macht eine Pause, ___ er kann sich nicht mehr konzentrieren.', a:['denn'], e:'kann is in position 2 → denn.', why:{'weil':'After weil the verb kann would be at the end. Here it is in position 2 → denn.'}},
    {t:'gap', q:'Ich mag den Kurs, ___ die Lehrerin alles gut erklärt.', a:['weil'], e:'erklärt is at the end → weil.', why:{'denn':'After denn the verb is in position 2. Here erklärt is at the end → weil.'}},
    {t:'order', pre:'Jonas kommt nicht mit,', w:'weil er noch arbeiten muss', e:'After weil the verb (muss) goes to the very end.'},
    {t:'order', pre:'Ich frage Lena,', w:'denn sie versteht die Regel', e:'denn is in position 0, then a normal sentence: sie versteht …'},
    {t:'mc', q:'Weil ich viele Fehler mache, ___ jeden Tag.', o:['ich übe','übe ich','jeden Tag ich übe'], a:1, e:'The weil-part is position 1, so the main sentence starts with the verb: übe ich.'},
    {t:'mc', q:'Warum bist du durchgefallen? – ___', o:['Denn ich habe nicht gelernt.','Weil ich nicht gelernt habe.','Weil ich habe nicht gelernt.'], a:1, e:'A short answer to Warum? starts with weil, and the verb goes to the end.'}
  ], more:[
    {t:'mc', q:'Er lernt mit Zetteln, ___ er vergisst Wörter schnell.', o:['weil','denn'], a:1, e:'vergisst is in position 2 → denn.'},
    {t:'mc', q:'Wir treffen uns online, ___ die Bibliothek geschlossen ist.', o:['weil','denn'], a:0, e:'ist is at the end → weil.'},
    {t:'gap', q:'Ich brauche Hilfe, ___ ich habe die Aufgabe nicht verstanden.', a:['denn'], e:'habe is in position 2 → denn.', why:{'weil':'With weil: …, weil ich die Aufgabe nicht verstanden habe.'}},
    {t:'gap', q:'Sie ist glücklich, ___ sie die Prüfung bestanden hat.', a:['weil'], e:'hat is at the end → weil.', why:{'denn':'With denn: …, denn sie hat die Prüfung bestanden.'}},
    {t:'order', w:'Weil ich Stress habe, schlafe ich schlecht', e:'Weil … habe (verb at the end), then the main sentence with the verb first: schlafe ich.'},
    {t:'order', pre:'Ich lerne Deutsch,', w:'weil ich in Deutschland arbeiten möchte', e:'möchte is the verb that changes with the person, so it goes to the very end.'}
  ]},
 { id:'k7-g2', vid:{id:'Y9KJfcUYir8',t:'A2 Lesson 42: Ratschläge geben (sollte)',min:10}, easy:'<b>sollte</b> = “should”. Use it for friendly advice: Du <b>solltest</b> mehr schlafen. The second verb stays in its basic form (schlafen) at the end, like after können or müssen. <b>Du sollst</b> is different: it is an order from somebody else (the doctor said so).', vids:[], a1t:'Modal verbs: the infinitive goes to the end', a1:'<p>können, müssen, dürfen, wollen, sollen and möchte work together with a second verb. The modal verb is in <b>position 2</b>, the second verb is an <b>infinitive at the end</b>.</p><table><tr><th></th><th>müssen</th><th>können</th><th>sollen</th></tr><tr><td>ich</td><td>muss</td><td>kann</td><td>soll</td></tr><tr><td>du</td><td>musst</td><td>kannst</td><td>sollst</td></tr><tr><td>er / sie / es</td><td>muss</td><td>kann</td><td>soll</td></tr><tr><td>wir</td><td>müssen</td><td>können</td><td>sollen</td></tr><tr><td>ihr</td><td>müsst</td><td>könnt</td><td>sollt</td></tr><tr><td>sie / Sie</td><td>müssen</td><td>können</td><td>sollen</td></tr></table>', title:'Ratschläge mit sollte', instr:'Ergänze die richtige Form von „sollte“.',
   html:'<table><tr><th></th><th>sollte</th><th>Beispiel</th></tr>' +
   '<tr><td>ich</td><td>sollt<span class="hl">e</span></td><td>Ich sollte früher ins Bett gehen.</td></tr>' +
   '<tr><td>du</td><td>sollt<span class="hl">est</span></td><td>Du solltest eine Pause machen.</td></tr>' +
   '<tr><td>er / sie / es</td><td>sollt<span class="hl">e</span></td><td>Er sollte die Lehrerin fragen.</td></tr>' +
   '<tr><td>wir</td><td>sollt<span class="hl">en</span></td><td>Wir sollten zusammen lernen.</td></tr>' +
   '<tr><td>ihr</td><td>sollt<span class="hl">et</span></td><td>Ihr solltet keine Angst haben.</td></tr>' +
   '<tr><td>sie / Sie</td><td>sollt<span class="hl">en</span></td><td>Sie sollten mehr trinken.</td></tr></table>' +
   '<table><tr><th>From strong to soft</th><th></th></tr><tr><td>Mach eine Pause!</td><td>order (imperative)</td></tr><tr><td>Mach <b>doch mal</b> eine Pause!</td><td>friendly tip</td></tr><tr><td>Du <b>solltest</b> eine Pause machen.</td><td>polite advice</td></tr></table>' +
   '<div class="tip">ich and er/sie/es have the <b>same form</b>: ich sollte, er sollte (no -t!). Negative advice: Du solltest <b>nicht so viel</b> Kaffee trinken. / Du solltest <b>keinen</b> Kaffee trinken.</div>' +
   '<p>Two more friendly ways: Du <b>könntest</b> eine Lerngruppe suchen. (You could …) <b>An deiner Stelle würde</b> ich mehr schlafen. (If I were you, I would …) You will practise würde in Kapitel 11.</p>',
   items:[
    {t:'gap', q:'Du ___ mehr Pausen machen. (sollte)', a:['solltest'], e:'du → solltest.', why:{'sollst':'sollst is an order from somebody else. Advice → solltest.', 'sollte':'sollte is for ich and er/sie/es. du → solltest.'}},
    {t:'gap', q:'Er ___ die Lehrerin fragen. (sollte)', a:['sollte'], e:'er → sollte, no -t at the end.', why:{'solltet':'solltet is for ihr. er → sollte.', 'solltest':'solltest is for du. er → sollte.', 'soll':'soll = somebody told him to. Advice → sollte.'}},
    {t:'gap', q:'Ihr ___ nicht erst am letzten Tag lernen. (sollte)', a:['solltet'], e:'ihr → solltet.', why:{'sollten':'sollten is for wir and sie/Sie. ihr → solltet.', 'solltest':'solltest is for du. ihr → solltet.'}},
    {t:'gap', q:'Frau Berger, Sie ___ einmal Urlaub machen. (sollte)', a:['sollten'], e:'Sie → sollten.', why:{'solltest':'solltest is for du. The polite Sie → sollten.', 'sollte':'Sie (formal) takes the plural form: sollten.'}},
    {t:'mc', q:'Ich vergesse alle neuen Wörter. Welcher Ratschlag passt?', o:['Du solltest sie jeden Tag kurz wiederholen.','Du solltest keine Wörter lernen.','Du solltest früher aufstehen.'], a:0, e:'The problem is forgetting words, so repeating them helps.'},
    {t:'mc', q:'Welcher Satz ist ein freundlicher Ratschlag?', o:['Du musst jetzt lernen!','Du solltest die Regel noch einmal lesen.','Lern jetzt!'], a:1, e:'solltest + infinitive is polite advice. Lern jetzt! is an order.'},
    {t:'order', w:'Wir sollten zusammen eine Lerngruppe gründen', alt:['Wir sollten eine Lerngruppe zusammen gründen','Zusammen sollten wir eine Lerngruppe gründen'], e:'sollten in position 2, the infinitive gründen at the end.'},
    {t:'order', w:'Du solltest nicht so viel Kaffee trinken', alt:['So viel Kaffee solltest du nicht trinken'], e:'nicht so viel stands before the thing you mean, the infinitive goes to the end.'}
  ], more:[
    {t:'gap', q:'Ich ___ wirklich früher ins Bett gehen. (sollte)', a:['sollte'], e:'ich → sollte.', why:{'sollten':'sollten is for wir and sie/Sie.'}},
    {t:'gap', q:'Wir ___ den Termin nicht vergessen. (sollte)', a:['sollten'], e:'wir → sollten.', why:{'solltet':'solltet is for ihr. wir → sollten.'}},
    {t:'gap', q:'Mira ___ vor der Prüfung gut schlafen. (sollte)', a:['sollte'], e:'Mira = sie → sollte.', why:{'solltet':'solltet is for ihr. Mira → sollte.'}},
    {t:'mc', q:'Mein Arzt sagt, ich ___ mehr Sport machen.', o:['soll','sollt','sollst'], a:0, e:'Somebody else says it: ich soll. Your own friendly advice would be: Du solltest …'},
    {t:'mc', q:'Ihr seid so nervös. Ihr ___ mal tief atmen!', o:['solltest','sollten','solltet'], a:2, e:'ihr → solltet.'},
    {t:'order', w:'Du solltest jeden Tag zehn Minuten üben', alt:['Jeden Tag solltest du zehn Minuten üben','Du solltest zehn Minuten jeden Tag üben','Zehn Minuten solltest du jeden Tag üben'], e:'solltest in position 2, üben at the end.'},
    {t:'gap', q:'Du ___ auch einen Kurs an der VHS machen. (könnte)', a:['könntest'], e:'könnte has the same endings as sollte: du könntest.', why:{'könnte':'du → könntest.', 'kannst':'Correct German, but könntest is softer advice.', 'konntest':'Without the dots it is the past. Advice: könntest.'}}
  ]},
 { id:'k7-g3', vid:{id:'9eiw7yDTBI8',t:'A2 Lesson 9: Der Genitiv',min:12}, easy:'To say who something belongs to, put an <b>-s</b> on the name, <b>without an apostrophe</b>: Lena<b>s</b> Buch = Lena’s book. If the name already ends in s, ß, x or z, you only write an apostrophe: Jonas<b>’</b> Laptop. In everyday German you can also say: das Buch <b>von Lena</b>. For speaking, names are enough in A2. The second table shows the Genitiv with an article, so that you understand it when you read.', a1t:'Possessive articles: mein, dein, sein, ihr', a1:'<p>Without a name you use a possessive article. Look at <b>who</b> owns it, then at the noun after it.</p><table><tr><th>Person</th><th>maskulin</th><th>feminin</th><th>neutral</th><th>Plural</th></tr><tr><td>Lena → sie</td><td>ihr Laptop</td><td>ihre Tasche</td><td>ihr Buch</td><td>ihre Bücher</td></tr><tr><td>Jonas → er</td><td>sein Laptop</td><td>seine Tasche</td><td>sein Buch</td><td>seine Bücher</td></tr></table><p>Lenas Tasche = <b>ihre</b> Tasche. Jonas’ Tasche = <b>seine</b> Tasche.</p>', title:'Namen im Genitiv', instr:'Wem gehört das? Ergänze die richtige Form.',
   html:'<table><tr><th></th><th>Genitiv</th><th>mit von + Dativ</th></tr>' +
   '<tr><td>Lena</td><td>Lena<span class="hl">s</span> Fahrrad</td><td>das Fahrrad von Lena</td></tr>' +
   '<tr><td>Anil</td><td>Anil<span class="hl">s</span> Prüfung</td><td>die Prüfung von Anil</td></tr>' +
   '<tr><td>Frau Berger</td><td>Frau Berger<span class="hl">s</span> Büro</td><td>das Büro von Frau Berger</td></tr>' +
   '<tr><td>Jonas, Max, Moritz</td><td>Jonas<span class="hl">’</span> Laptop</td><td>der Laptop von Jonas</td></tr></table>' +
   '<p>After a name in the Genitiv there is <b>no article</b>: Lenas <s>das</s> Fahrrad → Lenas Fahrrad. It also works with Mama and Papa (Mamas Auto) and with cities and countries: Münchens Straßen, Deutschlands Städte.</p>' +
   '<div class="tip">English writes Lena<b>’s</b>, German writes Lena<b>s</b>. The apostrophe is only for names that already end in an s-sound. In spoken German people nearly always say <b>von Jonas</b>.</div>' +
   '<p><b>Genitiv with an article:</b> you will see it in letters, newspapers and books.</p><table><tr><th></th><th>Genitiv</th><th>when you speak</th></tr><tr><td>maskulin</td><td>das Büro <span class="hl">des</span> Chef<span class="hl">s</span> / mein<span class="hl">es</span> Chefs</td><td>das Büro vom Chef / von meinem Chef</td></tr><tr><td>feminin</td><td>die Tasche <span class="hl">der</span> Lehrerin / mein<span class="hl">er</span> Lehrerin</td><td>die Tasche von der Lehrerin</td></tr><tr><td>neutral</td><td>der Name <span class="hl">des</span> Kind<span class="hl">es</span> / mein<span class="hl">es</span> Kindes</td><td>der Name von dem Kind</td></tr><tr><td>Plural</td><td>die Fragen <span class="hl">der</span> Studenten / mein<span class="hl">er</span> Eltern</td><td>die Fragen von den Studenten</td></tr></table><p>Masculine and neuter nouns get <b>-s</b> or <b>-es</b> (short words: des Mann<b>es</b>, des Kind<b>es</b>). The Genitiv also comes after <b>wegen</b> (because of) and <b>während</b> (during): wegen <b>des</b> Wetters, während <b>der</b> Prüfung.</p>',
   items:[
    {t:'gap', q:'Das ist ___ Fahrrad. (Lena)', a:['Lenas'], e:'Name + s, no apostrophe: Lenas Fahrrad.', why:{'Lena':'Add -s to show who it belongs to: Lenas.', 'Lena’s':'English uses an apostrophe. In German: Lenas.', 'Lena\'s':'English uses an apostrophe. In German: Lenas.'}},
    {t:'gap', q:'Wo ist ___ Handy? (Anil)', a:['Anils'], e:'Name + s: Anils Handy.', why:{'Anil':'Add -s: Anils.', 'Anil\'s':'No apostrophe in German: Anils.', 'Anil’s':'No apostrophe in German: Anils.'}},
    {t:'mc', q:'Das ist ___ Laptop. (Jonas)', o:['Jonas’','Jonass','Jonases'], a:0, e:'Jonas already ends in s, so only an apostrophe: Jonas’ Laptop.'},
    {t:'mc', q:'Was ist richtig?', o:['Miras die Prüfung ist am Montag.','Miras Prüfung ist am Montag.','Die Miras Prüfung ist am Montag.'], a:1, e:'No article with a name in the Genitiv.'},
    {t:'gap', q:'Das Büro ___ Frau Berger ist im ersten Stock.', a:['von'], e:'The other way to say it: das Büro von Frau Berger.', why:{'vom':'vom = von dem. Before a name you use von alone.'}},
    {t:'mc', q:'„Lenas Bruder wohnt in Köln.“ Das heißt:', o:['Der Bruder von Lena wohnt in Köln.','Lena wohnt bei ihrem Bruder.','Lenas wohnt in Köln.'], a:0, e:'Lenas Bruder = der Bruder von Lena.'},
    {t:'mc', q:'„Jonas’ Tasche“ ist ___ Tasche.', o:['ihre','seine','sein'], a:1, e:'Jonas → er → sein-; die Tasche is feminine → seine Tasche.'},
    {t:'order', w:'Morgen lernen wir in Miras Wohnung', alt:['Wir lernen morgen in Miras Wohnung'], e:'Miras Wohnung: name + s, no article.'}
  ], more:[
    {t:'gap', q:'___ Kinder gehen schon zur Schule. (Frau Berger)', a:['Frau Bergers'], e:'The -s goes on the last name: Frau Bergers Kinder.', why:{'Frau Berger':'Add -s to the last name: Frau Bergers.'}},
    {t:'gap', q:'Heute feiern wir ___ Geburtstag. (Mira)', a:['Miras'], e:'Name + s: Miras Geburtstag.', why:{'Mira':'Add -s: Miras.'}},
    {t:'mc', q:'Ich kenne ___ Eltern. (Max)', o:['Maxs','Max’','Maxes'], a:1, e:'Max ends in x (an s-sound) → only an apostrophe.'},
    {t:'mc', q:'Lenas Tasche = ___', o:['seine Tasche','ihre Tasche','ihr Tasche'], a:1, e:'Lena → sie → ihr-; die Tasche is feminine → ihre.'},
    {t:'mc', q:'Berlin ist ___ Hauptstadt.', o:['Deutschlands','Deutschland','der Deutschland'], a:0, e:'Country + s: Deutschlands Hauptstadt.'},
    {t:'mc', q:'„Das Auto meines Vaters“ heißt:', o:['das Auto von meinem Vater','das Auto für meinen Vater','mein Vater im Auto'], a:0, e:'Genitiv: meines Vaters = von meinem Vater.'},
    {t:'mc', q:'Wie ist der Name ___ Kindes?', o:['der','des','dem'], a:1, e:'das Kind → des Kindes. Neutral and maskulin: des … -(e)s.'},
    {t:'mc', q:'Das ist die Meinung ___ Lehrerin.', o:['des','den','der'], a:2, e:'die Lehrerin → der Lehrerin, no ending on the noun.'}
  ]},
 { id:'k7-g4', easy:'Three small words for time. <b>bis</b> = until (the end): bis Freitag. <b>ab</b> = from … on (the start): ab Montag, ab <b>dem</b> 1. März (Dativ). <b>über</b> = longer than: über <b>einen</b> Monat (Akkusativ).', vids:[{id:'MgNqZFKTRko',t:'Temporale Präpositionen: in, am, seit, bis, über …',c:'Learn German Fast'}], a1t:'um, am, im: the first time words', a1:'<table><tr><th>Word</th><th>for</th><th>Example</th></tr><tr><td><b>um</b></td><td>clock time</td><td>um 8 Uhr</td></tr><tr><td><b>am</b></td><td>day, date, part of the day</td><td>am Montag, am 3. Mai, am Abend</td></tr><tr><td><b>im</b></td><td>month, season</td><td>im Juli, im Winter</td></tr><tr><td><b>von … bis</b></td><td>start and end</td><td>von 9 bis 17 Uhr</td></tr><tr><td><b>seit</b> + Dat.</td><td>started in the past, still true</td><td>seit einem Jahr</td></tr><tr><td><b>vor</b> + Dat.</td><td>ago</td><td>vor einem Jahr</td></tr></table>', title:'Zeit: bis, über, ab', instr:'bis, über oder ab? Und welche Endung?',
   html:'<table><tr><th></th><th>Bedeutung</th><th>Kasus</th><th>Beispiele</th></tr>' +
   '<tr><td><b>bis</b></td><td>until: the end</td><td>Akk. (mostly without article)</td><td>bis Freitag, bis 18 Uhr, bis nächst<span class="hl">en</span> Montag</td></tr>' +
   '<tr><td><b>bis zu</b></td><td>until + noun with article</td><td>Dat.</td><td>bis <span class="hl">zum</span> Wochenende, bis <span class="hl">zur</span> Prüfung</td></tr>' +
   '<tr><td><b>ab</b></td><td>from … on: the start</td><td>Dat.</td><td>ab Montag, ab <span class="hl">dem</span> 1. März, ab nächst<span class="hl">er</span> Woche</td></tr>' +
   '<tr><td><b>über</b></td><td>longer than</td><td>Akk.</td><td>über ein<span class="hl">en</span> Monat, über ein<span class="hl">e</span> Stunde, über ein Jahr</td></tr>' +
   '<tr><td><b>während</b></td><td>during</td><td>Gen.</td><td>während <span class="hl">der</span> Prüfung, während <span class="hl">des</span> Kurses</td></tr>' +
   '<tr><td><b>vor / nach</b></td><td>before / after</td><td>Dat.</td><td>vor <span class="hl">dem</span> Essen, nach <span class="hl">der</span> Arbeit</td></tr></table>' +
   '<p><b>ab</b> or <b>seit</b>? <b>ab</b> is for now or the future: <b>Ab</b> morgen lerne ich jeden Tag. <b>seit</b> is for something that started in the past and still goes on: <b>Seit</b> einem Jahr lerne ich Deutsch.</p>' +
   '<div class="tip">Picture a line: <b>ab</b> |──→ is the starting point, ──→| <b>bis</b> is the end point. <b>Bis Freitag!</b> also means “See you on Friday!” And don’t mix up <b>ab</b> (from … on) and <b>ob</b> (if, whether).</div>',
   items:[
    {t:'mc', q:'Der Kurs beginnt nächste Woche: ___ Montag lernen wir zusammen.', o:['Ab','Bis','Über'], a:0, e:'Monday is the start → ab.'},
    {t:'mc', q:'Ich muss die Präsentation ___ Freitag fertig machen, dann ist sie im Kurs.', o:['ab','bis','seit'], a:1, e:'Friday is the end point → bis.'},
    {t:'mc', q:'Das dauert lange: ___ zwei Stunden!', o:['bis','ab','über'], a:2, e:'longer than two hours → über.'},
    {t:'gap', q:'Ab ___ 1. März habe ich einen neuen Job. (der)', a:['dem'], e:'ab + Dativ: der 1. März → ab dem 1. März.', why:{'den':'ab takes the Dativ, not the Akkusativ: dem.', 'der':'ab takes the Dativ: der → dem.'}},
    {t:'gap', q:'Anil lernt schon über ein___ Monat für die Prüfung.', a:['en'], e:'über + Akkusativ; der Monat → über einen Monat.', why:{'em':'über (time) takes the Akkusativ: einen.', 'e':'der Monat is masculine → einen.'}},
    {t:'gap', q:'Bis ___ Prüfung habe ich noch drei Tage. (die)', a:['zur|zu der'], e:'bis + noun with article → bis zu + Dativ: bis zur Prüfung.', why:{'die':'With an article you need zu: bis zur Prüfung.', 'zum':'die Prüfung is feminine → zur.'}},
    {t:'mc', q:'___ einem Jahr wohne ich in Ingolstadt. (Ich wohne immer noch hier.)', o:['Ab','Seit','Bis'], a:1, e:'It started in the past and still goes on → seit + Dativ.'},
    {t:'order', w:'Ab morgen lerne ich jeden Tag eine Stunde', alt:['Jeden Tag lerne ich ab morgen eine Stunde','Ich lerne ab morgen jeden Tag eine Stunde','Ab morgen lerne ich eine Stunde jeden Tag'], e:'Ab morgen is position 1, so the verb comes next: lerne ich.'}
  ], more:[
    {t:'gap', q:'Das Büro ist von 9 ___ 17 Uhr offen.', a:['bis'], e:'von … bis = from … to.', why:{'ab':'von … bis belong together.'}},
    {t:'gap', q:'Ab nächst___ Woche habe ich Ferien.', a:['er|e'], e:'ab + Dativ; die Woche → ab nächster Woche. (People also say: ab nächste Woche.)', why:{'en':'die Woche is feminine, Dativ without article → -er.'}},
    {t:'gap', q:'Ich warte schon über ein___ Stunde!', a:['e'], e:'über + Akkusativ; die Stunde → über eine Stunde.', why:{'er':'über (time) takes the Akkusativ: eine.'}},
    {t:'mc', q:'Tschüs, ___ morgen!', o:['ab','bis','über'], a:1, e:'Bis morgen! = See you tomorrow!'},
    {t:'mc', q:'Die Bibliothek ist ___ zum 6. Januar geschlossen.', o:['bis','ab','über'], a:0, e:'bis zum + date = until.'},
    {t:'mc', q:'Kinder ___ 12 Jahren dürfen allein ins Schwimmbad. (12, 13, 14 …)', o:['bis','ab','über'], a:1, e:'12 and older → ab 12 Jahren.'},
    {t:'mc', q:'___ der Prüfung darf man nicht sprechen.', o:['Während','Über','Bis'], a:0, e:'during → während + Genitiv: während der Prüfung.'},
    {t:'mc', q:'Weißt du, ___ der Kurs heute stattfindet?', o:['ab','ob','bis'], a:1, e:'An indirect yes/no question → ob. ab = from … on.'},
    {t:'gap', q:'Nach ___ Kurs gehen wir einen Kaffee trinken. (der)', a:['dem'], e:'nach + Dativ: der Kurs → nach dem Kurs.', why:{'den':'nach takes the Dativ: dem.', 'der':'nach takes the Dativ: der Kurs → dem Kurs.'}}
  ]}
],

hoeren: [
 { id:'k7-hb1', buch:{b:'KB', t:'Aufgabe 1c', note:'Kapitel 7, drei Personen erzählen'}, title:'Hören 1: Was haben sie gelernt?', sit:'Drei Personen erzählen, was sie im Leben gelernt haben: Rad fahren, Chinesisch und Gärtnern. Wie war das?',
   items:[
    {t:'mc', q:'Radfahren: Wer hat geholfen?', o:['der Vater','ein Freund','die Lehrerin'], a:0},
    {t:'mc', q:'Radfahren: Wie lange hat es gedauert?', o:['einen Nachmittag','eine Woche','einen Sommer'], a:0},
    {t:'mc', q:'Chinesisch: Warum hat die Frau angefangen?', o:['Sie war beruflich in China.','Ihr Mann kommt aus China.','Sie hat Chinesisch studiert.'], a:0},
    {t:'tf', q:'Chinesisch: Allein mit dem Computer lernen war genau richtig für sie.', a:false, e:'Ihr haben ein Lehrer und andere Leute gefehlt. Jetzt macht sie Kurse.'},
    {t:'mc', q:'Chinesisch: Was ist für sie schwer?', o:['nur die Grammatik','die Aussprache und das Schreiben','das Lesen von Zeitungen'], a:1},
    {t:'tf', q:'Garten: Im ersten Jahr ist fast alles kaputtgegangen.', a:true},
    {t:'mc', q:'Garten: Was hat danach geholfen?', o:['ein Kurs an der Universität','Bücher und die Nachbarn','ein Video aus dem Internet'], a:1}
   ]},
 { id:'k7-hb2', buch:{b:'AB', t:'Übung 3b', note:'Kapitel 7, Radio-Umfrage'}, title:'Hören 2: Stress vor der Prüfung', sit:'Ein Radiosender fragt Studierende: Welche Probleme habt ihr mit Prüfungen? Claudio, Emily und Giorgos antworten.',
   items:[
    {t:'mc', q:'Wie viele Prüfungen hat Claudio nächste Woche?', o:['zwei','drei','fünf'], a:2},
    {t:'tf', q:'Claudio kann im Moment nicht gut schlafen.', a:true},
    {t:'mc', q:'Welche Prüfung ist für Emily ein Problem?', o:['die schriftliche','die mündliche','beide'], a:1},
    {t:'mc', q:'Was passiert, wenn Emily sofort antworten muss?', o:['Sie bekommt Panik.','Sie lacht.','Sie spricht zu leise.'], a:0},
    {t:'mc', q:'Warum hat Giorgos Probleme?', o:['Er war lange krank.','Er hat viel gearbeitet und Stunden verpasst.','Er versteht den Lehrer nicht.'], a:1},
    {t:'tf', q:'Giorgos hat alle Materialien aus dem Kurs.', a:false, e:'Ihm fehlen Materialien, weil er nicht immer da war.'}
   ]},
 { id:'k7-hb3', opt:true, buch:{b:'AB', t:'Übung 1a', note:'Kapitel 7, Anruf bei der VHS'}, title:'Prüfung üben: Anruf bei der Volkshochschule', sit:'Clara Gillhaus ruft bei der VHS Kassel an und fragt nach Kursen. Achte auf Tage und Uhrzeiten.',
   items:[
    {t:'mc', q:'Was hat Frau Gillhaus verloren?', o:['ihre Handtasche','ihr Handy','ihr Portemonnaie im Bus'], a:0},
    {t:'mc', q:'Welchen Kurs möchte ihre Tochter machen?', o:['Zumba','Karate','Spanisch'], a:1},
    {t:'mc', q:'Wann ist der Karatekurs?', o:['Montag bis Mittwoch, 15 bis 18 Uhr','Donnerstag bis Sonntag, 18 bis 19 Uhr','Samstag, 10 bis 18 Uhr'], a:0},
    {t:'mc', q:'Wann endet der Spanischkurs am Sonntag?', o:['um 10 Uhr','um 13 Uhr','um 18 Uhr'], a:1},
    {t:'tf', q:'Der Zumbakurs ist für Anfänger.', a:true}
   ]},
 { id:'k7-hb4', opt:true, buch:{b:'AB', t:'Übung 6a', note:'Kapitel 7, Interview am Tag der Sprachen'}, title:'Hören 4: Sprachen im Beruf', sit:'Am Tag der Sprachen erzählen zwei Personen, welche Sprachen sie bei der Arbeit brauchen.',
   items:[
    {t:'mc', q:'Was macht Marlene Schröder beruflich?', o:['Sie unterrichtet Deutsch als Fremdsprache.','Sie übersetzt Bücher.','Sie arbeitet im Reisebüro.'], a:0},
    {t:'tf', q:'Sie verdient sehr gut und hat eine sichere Stelle.', a:false, e:'Das Gehalt ist niedrig, und die Stelle ist nicht sicher.'},
    {t:'mc', q:'Was ist Jonas Wellmann von Beruf?', o:['Pilot','Flugbegleiter','Reiseleiter'], a:1},
    {t:'mc', q:'Welche Sprache lernt er gerade?', o:['Russisch','Französisch','Dänisch'], a:0},
    {t:'mc', q:'Was ist ein Nachteil von seinem Beruf?', o:['Die Arbeitszeiten sind unregelmäßig.','Er spricht nur Englisch.','Er ist immer im Büro.'], a:0}
   ]}
],
diktat: { id:'k7-dik', s:[
 'Ich kann mir die neuen Wörter nicht merken.',
 'Du solltest jeden Tag ein bisschen üben.',
 'Ich bin nervös, denn morgen habe ich eine Prüfung.',
 'Bis Freitag muss die Präsentation fertig sein.',
 'Miras Lerngruppe trifft sich ab Montag in der Bibliothek.',
 'Vielen Dank für Ihre Aufmerksamkeit!'
]},

lesen: [
 { id:'k7-l1', title:'Lesen 1: Hilfe, ich vergesse alles!', kind:'Online-Forum · Deutsch lernen', instr:'Lies die Beiträge im Forum. Wer sagt was? Richtig oder falsch?',
   text:'Mira, 26: Hallo zusammen! In drei Wochen habe ich eine wichtige Deutschprüfung, und ich habe ein Problem: Ich lerne am Abend zwanzig neue Wörter, und am nächsten Morgen habe ich fünfzehn davon vergessen. Beim Sprechen ist es noch schlimmer. Ich habe Angst vor Fehlern, deshalb sage ich im Kurs fast nichts. Was soll ich machen? Habt ihr Tipps für mich?\n\nJonas: Hi Mira, das kenne ich! Zwanzig Wörter an einem Abend sind einfach zu viel. Du solltest lieber sieben Wörter lernen und sie am nächsten Tag und nach einer Woche noch einmal wiederholen. Ich schreibe die Wörter auf Zettel und hänge sie in der Küche auf. So lerne ich, wenn ich auf meinen Kaffee warte.\n\nFrau Berger: Liebe Mira, ich habe mit 50 Jahren Italienisch gelernt und auch viele Fehler gemacht. Na und? Die Leute in Rom waren trotzdem nett zu mir, denn sie haben sich über jeden Satz gefreut. Du solltest mit Menschen sprechen, die Geduld haben. Vielleicht findest du ein Sprachcafé in deiner Stadt? Dort darf man Fehler machen!\n\nAnil: Ich habe die gleiche Prüfung letztes Jahr gemacht und bestanden. Mein Tipp: Mach bis zur Prüfung jede Woche einen alten Test, mit Uhr! Dann weißt du genau, was kommt, und bist nicht mehr so nervös. Und am Abend vorher solltest du nicht lernen, sondern früh schlafen gehen. Du schaffst das!',
   gloss:[['schlimm','bad'],['aufhängen','to hang up'],['die Geduld','patience'],['das Sprachcafé','language café (meet and talk)'],['nicht …, sondern','not … but']],
   items:[
    {t:'mc', q:'Was ist Miras Problem?', o:['Sie vergisst viele neue Wörter.','Sie hat keine Zeit zum Lernen.','Sie findet den Kurs langweilig.'], a:0},
    {t:'tf', q:'Mira spricht im Kurs viel.', a:false, e:'Sie sagt fast nichts, weil sie Angst vor Fehlern hat.'},
    {t:'mc', q:'Wer lernt in der Küche?', o:['Mira','Jonas','Anil'], a:1},
    {t:'tf', q:'Frau Berger hat als Kind Italienisch gelernt.', a:false, e:'Sie hat es mit 50 Jahren gelernt.'},
    {t:'mc', q:'Was empfiehlt Frau Berger?', o:['einen neuen Lehrer suchen','ins Sprachcafé gehen','nach Rom fahren'], a:1},
    {t:'mc', q:'Was sollte Mira nach Anils Meinung am Abend vor der Prüfung machen?', o:['einen alten Test machen','Wörter wiederholen','früh ins Bett gehen'], a:2}
   ]},
 { id:'k7-l2', title:'Lesen 2: Das Projekt „Handy-Helfer“', kind:'Zeitung · Ingolstadt lokal', instr:'Wie in der Goethe-Prüfung A2, Lesen Teil 1: Lies den Text und wähle a, b oder c.',
   text:'Donnerstag, 15 Uhr, im Seniorenzentrum: Vor Hermann Huber, 81, liegt ein neues Smartphone. Neben ihm sitzt Sofia, 16. „Und jetzt tippen Sie hier auf das grüne Symbol“, sagt sie. Kurz danach lacht Herr Huber laut, denn auf dem kleinen Bildschirm sieht er seinen Enkel in Kanada.\n\nSeit zwei Jahren gibt es das Projekt „Handy-Helfer“ in Ingolstadt. Die Idee kommt von Carla Weiß. Sie ist Lehrerin an Sofias Schule. „Mein Vater hatte Probleme mit seinem Handy, und ich hatte keine Geduld“, erzählt sie. „Meine Schüler haben ihm das in zehn Minuten erklärt. Da habe ich gedacht: Das sollten wir für alle machen!“\n\nHeute machen über 30 Schülerinnen und Schüler mit. Sie kommen einmal pro Woche für eine Stunde. Geld bekommen sie nicht, aber ein Zeugnis über ihre Arbeit. Das hilft später bei Bewerbungen. Sofia findet etwas anderes wichtiger: „Herr Huber erzählt mir, wie das Leben hier früher war. Das steht in keinem Schulbuch.“\n\nAb Februar sucht das Projekt neue Helfer, weil einige Schüler dann ihre Prüfungen haben. Interessierte sollten bis zum 20. Januar eine E-Mail schreiben. Man muss kein Computer-Profi sein, sagt Frau Weiß: „Wichtig ist nur, dass man gut zuhören kann.“',
   gloss:[['tippen','to tap; to type'],['das Symbol','icon'],['der Enkel','grandson'],['mitmachen','to join in'],['der Profi','expert, professional']],
   items:[
    {t:'mc', q:'Warum lacht Herr Huber?', o:['Er sieht seinen Enkel auf dem Handy.','Sofia erzählt einen Witz.','Sein Handy ist kaputt.'], a:0},
    {t:'mc', q:'Frau Weiß hatte die Idee, weil …', o:['die Schule neue Handys hatte.','ihr Vater Hilfe mit seinem Handy brauchte.','ihre Schüler Geld verdienen wollten.'], a:1},
    {t:'mc', q:'Was bekommen die Schüler für ihre Arbeit?', o:['ein bisschen Geld','ein neues Handy','ein Zeugnis'], a:2},
    {t:'mc', q:'Was gefällt Sofia besonders?', o:['Sie hört Geschichten von früher.','Sie muss keine Hausaufgaben machen.','Sie lernt viel über Computer.'], a:0},
    {t:'mc', q:'Wer mitmachen will, muss …', o:['ein Computer-Profi sein.','sich bis zum 20. Januar melden.','erst eine Prüfung machen.'], a:1},
    {t:'tf', q:'Beim Projekt helfen weniger als 30 Schüler.', a:false, e:'Es sind über 30, also mehr als 30.'}
   ]}
],

schreiben: [
 { id:'k7-w1', chk:[['\\bsollte(st|n|t)?\\b','gi',2,'Two pieces of advice with „sollte“'],['\\b(weil|denn)\\b','gi',1,'A reason with weil or denn'],['(Hallo|Liebe|Lieber|Hi)\\b','i',1,'Greeting'],['(Grüße|Gruß|Dein|Deine|Tschüs|Bis bald)','i',1,'Closing']], title:'Schreiben 1: Tipps für einen Freund', min:40,
   task:'Dein Freund Paul hat in zwei Wochen eine Prüfung und schreibt: „Ich habe total Stress und kann nicht lernen!“ Antworte ihm mit einer E-Mail (40 bis 60 Wörter).',
   points:['Reagiere auf Pauls Problem.','Gib ihm zwei oder drei Ratschläge (Du solltest …).','Sag, warum das hilft (weil / denn …).','Mach ihm Mut.'],
   phrases:['Lieber Paul,','ich kann dich gut verstehen, denn …','Du solltest zuerst …','Außerdem solltest du …','Das hilft, weil …','Mach dir keine Sorgen!','Du schaffst das!','Viele Grüße'],
   model:'Lieber Paul,\nich kann dich gut verstehen, denn vor Prüfungen bin ich auch immer nervös. Du solltest zuerst einen Plan machen und jeden Tag nur ein Thema lernen. Außerdem solltest du genug Pausen machen, weil man sich dann besser konzentrieren kann. Wollen wir am Samstag zusammen lernen? Mach dir keine Sorgen, du schaffst das!\nViele Grüße\nAnil' },
 { id:'k7-w2', opt:true, chk:[['\\b(ab|bis|über)\\b','gi',1,'A time with ab, bis or über'],['(Vorteil|Nachteil|gefällt|gut|anstrengend)','gi',1,'What is good or bad'],['\\b(weil|denn)\\b','gi',1,'A reason with weil or denn'],['\\b(ich|mein)','gi',2,'You write about yourself']], title:'Schreiben 2: Mein Alltag', min:30,
   task:'Schreib einen kurzen Text für das Kursmagazin: „So sieht mein Alltag aus“ (40 bis 60 Wörter).',
   points:['Was machst du? Von wann bis wann?','Was ist ein Vorteil, was ist ein Nachteil?','Was möchtest du ändern?'],
   phrases:['Von … bis … Uhr …','Ab … Uhr …','Ein Vorteil ist, dass …','Ein Nachteil ist, dass …','Das ist anstrengend, weil …','Ich sollte …'],
   model:'Mein Tag beginnt früh. Von 8 bis 12 Uhr bin ich an der Uni, und ab 14 Uhr arbeite ich in einem Café. Ein Vorteil ist, dass ich viel Deutsch spreche. Ein Nachteil ist, dass ich wenig Zeit für Freunde habe, denn am Wochenende arbeite ich auch. Ich sollte öfter eine Pause machen!' }
],

sprechen: [
 { id:'k7-s1', t:'shadow', title:'Nachsprechen: Lernen und Tipps', lines:[
   'Ich kann mir die Artikel nicht merken.',
   'Du solltest jeden Tag ein bisschen üben.',
   'Kannst du mir das bitte noch einmal erklären?',
   'Ich bin nervös, weil ich morgen eine Prüfung habe.',
   'Das ist eine gute Idee, denn allein lernen ist langweilig.',
   'Ich verstehe nur Bahnhof!',
   'Mein Thema heute ist das Leben in Nepal.',
   'Vielen Dank für eure Aufmerksamkeit. Habt ihr Fragen?' ]},
 { id:'k7-s2', opt:true, t:'cards', title:'Partner-Spiel: Problem und Ratschlag', sit:'Zieh eine Karte und erzähl deinem Partner von diesem Problem. Dein Partner gibt dir einen Ratschlag mit „Du solltest …“. Dann tauscht ihr.', theme:'Thema: Lernen und Alltag',
   words:['Artikel?','Aussprache?','Prüfung?','müde?','kein Geld?','laute Nachbarn?','Heimweh?','Handy?','Motivation?','Kollegen?','Rücken?','keine Zeit?'],
   model:[['Ich kann mir die Artikel nicht merken.','Du solltest das Wort immer mit dem Artikel lernen, zum Beispiel „der Tisch“.'],['Ich bin im Kurs immer so müde.','Du solltest früher ins Bett gehen, denn Schlaf ist wichtig.'],['Meine Nachbarn sind abends sehr laut.','Du solltest freundlich mit ihnen sprechen.'],['Ich schaue beim Lernen immer auf mein Handy.','Du solltest es in ein anderes Zimmer legen.']] },
 { id:'k7-s3', t:'role', title:'Rollenspiel: Prüfungsstress', sit:'Person A hat bald eine Prüfung und ist sehr nervös. Person B ist ein guter Freund oder eine gute Freundin und hilft.',
   a:{ who:'Person A: hat Stress', tasks:['Erzähl von deiner Prüfung: Wann? Was?','Sag, was dein Problem ist und warum.','Reagiere auf die Tipps (Das klingt gut. / Das kann ich nicht, weil …).','Bedank dich.'] },
   b:{ who:'Person B: gibt Tipps', tasks:['Frag, was los ist.','Gib zwei Ratschläge mit „Du solltest …“.','Schlag einen Termin zum Lernen vor.','Mach Mut.'] },
   phrases:['Was ist denn los?','Ich habe Angst vor …','Du solltest …','Mein Tipp: erst schlafen, dann lernen!','Das habe ich schon versucht, aber …','Das ist ein guter Tipp.','Ab wann hast du Zeit?','Das schaffst du!'],
   model:[{s:'B', t:'Hallo Mira, du siehst müde aus. Was ist denn los?'},{s:'A', t:'Ach, am Freitag habe ich eine mündliche Prüfung, und ich kann nicht schlafen.'},{s:'B', t:'Oh je! Wovor hast du Angst?'},{s:'A', t:'Ich habe Angst, weil ich beim Sprechen immer alles vergesse.'},{s:'B', t:'Du solltest die Antworten laut üben, am besten mit einem Partner.'},{s:'A', t:'Das klingt gut. Hast du bis Freitag noch Zeit?'},{s:'B', t:'Klar, ab morgen habe ich jeden Abend frei. Und du solltest heute früh ins Bett gehen!'},{s:'A', t:'Danke, das ist lieb von dir. Jetzt bin ich schon ruhiger.'}] },
 { id:'k7-s4', t:'talk', title:'Mini-Präsentation: Mein Thema', sit:'Halte eine kleine Präsentation (1 bis 2 Minuten). Wähle ein Thema, das du gut kennst: deine Heimatstadt, dein Hobby oder deinen Beruf.',
   points:['Stell dein Thema vor.','Sag, warum du das Thema interessant findest.','Gib ein oder zwei Beispiele.','Nenn einen Vorteil und einen Nachteil.','Bedank dich und frag, ob es Fragen gibt.'],
   model:'Guten Tag! Mein Thema heute ist Pokhara, meine Heimatstadt in Nepal. Ich habe das Thema gewählt, weil viele Leute nur den Mount Everest kennen. Zuerst möchte ich etwas über die Stadt erzählen. Pokhara liegt an einem großen See, und bei gutem Wetter sieht man über fünf hohe Berge. Ein Beispiel für das Leben dort: Am Abend sitzen viele Familien zusammen am See und trinken Tee. Ein Vorteil ist die schöne Natur. Ein Nachteil ist, dass es in der Saison sehr voll ist, denn dann kommen viele Touristen. Sie sollten Pokhara einmal besuchen! Vielen Dank für Ihre Aufmerksamkeit. Haben Sie Fragen?' }
],

aussprache: { id:'k7-aus', title:'b, d, g am Wortende',
  html:'<p>At the <b>end of a word</b> (or syllable) German <b>b, d, g</b> become hard: they sound like <b>p, t, k</b>. You write gel<b>b</b> but say “gel<b>p</b>”, Han<b>d</b> → “Han<b>t</b>”, Ta<b>g</b> → “Ta<b>k</b>”.</p><p>As soon as a vowel follows, they are soft again: ein Ta<b>g</b> [k] → zwei Ta<b>g</b>e [g]; das Kin<b>d</b> [t] → die Kin<b>d</b>er [d].</p><p>One exception: <b>-ig</b> at the end sounds like <b>-ich</b> in standard German: ruh<b>ig</b>, zwanz<b>ig</b>, wicht<b>ig</b>.</p><div class="tip">Hold a thin piece of paper in front of your mouth. With the hard sound at the end (Tag, Bad, gelb) the paper should move.</div>',
  groups:[ {label:'hart: p, t, k', words:['Urlaub','gelb','Hund','Kind','Bad','Tag','Weg','Flugzeug']},
           {label:'weich: b, d, g', words:['Urlaube','gelbe','Hunde','Kinder','Bäder','Tage','Wege','Flugzeuge']} ],
  tongue:'Der Hund liegt halb im Bad und halb am Rand vom Weg.',
  instr:'Wie klingt der Buchstabe in der Klammer? Hart oder weich? Sag das Wort dann laut.',
  items:[
   {t:'mc', q:'der Hun(d)', o:['hart: t','weich: d'], a:0, e:'At the end of the word: hard, like t.'},
   {t:'mc', q:'die Hun(d)e', o:['hart: t','weich: d'], a:1, e:'A vowel follows: soft d.'},
   {t:'mc', q:'der Urlau(b)', o:['hart: p','weich: b'], a:0, e:'At the end of the word: hard, like p.'},
   {t:'mc', q:'der Ta(g)', o:['hart: k','weich: g'], a:0, e:'At the end of the word: hard, like k.'},
   {t:'mc', q:'die Ta(g)e', o:['hart: k','weich: g'], a:1, e:'A vowel follows: soft g.'},
   {t:'mc', q:'gel(b)e Blumen', o:['hart: p','weich: b'], a:1, e:'A vowel follows: soft b.'},
   {t:'mc', q:'aben(d)s', o:['hart: t','weich: d'], a:0, e:'At the end of the syllable: hard, like t.'},
   {t:'mc', q:'wicht(ig)', o:['wie „ich“','wie „ik“'], a:0, e:'-ig at the end sounds like -ich in standard German.'}
  ]},

test: { id:'k7-test', items:[
 {t:'mc', q:'Hurra, ich habe die Prüfung ___!', o:['bestanden','durchgefallen','verstanden'], a:0, e:'eine Prüfung bestehen = to pass an exam.'},
 {t:'mc', q:'Man spricht in dieser Prüfung. Sie ist ___.', o:['schriftlich','mündlich','unregelmäßig'], a:1, e:'mündlich = oral, schriftlich = written.'},
 {t:'gap', q:'Neue Wörter vergesse ich schnell. Ich kann sie mir nicht ___. (m…)', a:['merken'], e:'sich etwas merken = to memorise something.'},
 {t:'mc', q:'Welches Wort passt nicht?', o:['Folie','Vortrag','Zuhörer','Zeugnis'], a:3, e:'Folie, Vortrag and Zuhörer belong to a presentation. das Zeugnis = certificate.'},
 {t:'gap', q:'Kannst du mir die Regel bitte noch einmal ___? (er…)', a:['erklären'], e:'erklären = to explain.'},
 {t:'mc', q:'„Ich verstehe nur Bahnhof“ heißt:', o:['Ich verstehe gar nichts.','Ich suche den Bahnhof.','Ich fahre gern Zug.'], a:0, e:'An idiom: I don’t understand a thing.'},
 {t:'mc', q:'Ich bleibe zu Hause, ___ ich bin krank.', o:['weil','denn'], a:1, e:'bin is in position 2 → denn.'},
 {t:'gap', q:'Er lernt viel, ___ er die Prüfung bestehen will.', a:['weil|da'], e:'will is at the end → weil.', why:{'denn':'After denn the verb is in position 2. Here will is at the end → weil.'}},
 {t:'order', pre:'Ich brauche eine Pause,', w:'weil ich mich nicht mehr konzentrieren kann', e:'After weil the verb (kann) goes to the end.'},
 {t:'gap', q:'Du ___ mehr schlafen. (sollte)', a:['solltest'], e:'du → solltest.', why:{'sollte':'du → solltest.', 'sollst':'sollst is an order. Advice → solltest.'}},
 {t:'gap', q:'Ihr ___ zusammen üben. (sollte)', a:['solltet'], e:'ihr → solltet.', why:{'sollten':'sollten is for wir and sie/Sie. ihr → solltet.'}},
 {t:'mc', q:'Mein Rücken tut weh. – ___', o:['Du solltest weniger am Computer sitzen.','Du solltest mehr Fehler machen.','Du solltest lauter sprechen.'], a:0, e:'The advice that fits back pain.'},
 {t:'gap', q:'Das ist ___ Tasche. (Mira)', a:['Miras'], e:'Name + s, no apostrophe.', why:{'Mira':'Add -s: Miras.', 'Mira\'s':'No apostrophe in German: Miras.', 'Mira’s':'No apostrophe in German: Miras.'}},
 {t:'mc', q:'Ist das ___ Fahrrad? (Jonas)', o:['Jonass','Jonas’','der Jonas'], a:1, e:'Jonas ends in s → only an apostrophe.'},
 {t:'mc', q:'Das ist das Auto ___ Frau Berger.', o:['von','bei','aus'], a:0, e:'von + name shows who it belongs to.'},
 {t:'mc', q:'Der Kurs endet am Freitag. Er geht also ___ Freitag.', o:['ab','bis','über'], a:1, e:'Friday is the end → bis.'},
 {t:'gap', q:'Ab ___ 15. Mai habe ich Urlaub. (der)', a:['dem'], e:'ab + Dativ → ab dem 15. Mai.', why:{'den':'ab takes the Dativ: dem.', 'der':'ab takes the Dativ: dem.'}},
 {t:'gap', q:'Die Prüfung dauert über ein___ Stunde.', a:['e'], e:'über + Akkusativ; die Stunde → über eine Stunde.', why:{'er':'über (time) takes the Akkusativ: eine.'}},
 {t:'mc', q:'Wie spricht man das „d“ in „Hund“?', o:['wie t','wie d','gar nicht'], a:0, e:'At the end of a word d sounds like t.'},
 {t:'mc', q:'Was ist eine Volkshochschule?', o:['eine Schule für Kinder','ein Ort mit Kursen für Erwachsene','eine Universität für Lehrer'], a:1, e:'A VHS offers affordable courses for adults.'}
]}
};

/* Book audio: exercise names from Klett's official transcripts (Netzwerk A2.2). The track number is printed next to the exercise in the book. */
window.KAP[7].buch = [
  { b: 'KB', t: 'Aufgabe 1c', note: 'Drei Personen: Das habe ich gelernt' },
  { b: 'KB', t: 'Gut gesagt', note: 'Ich verstehe nichts' },
  { b: 'KB', t: 'Aufgabe 9a', note: 'Aussprache: b, d, g' }, { b: 'KB', t: 'Aufgabe 9c', note: 'Aussprache: Sätze' },
  { b: 'KB', t: 'Aufgabe 10c und d', note: 'Radiobeitrag' }, { b: 'KB', t: 'Aufgabe 12a', note: 'Präsentation: Vorleser' },
  { b: 'AB', t: 'Übung 1a', note: 'Anruf bei der VHS' }, { b: 'AB', t: 'Übung 3b', note: 'Radio-Umfrage: Prüfungen' },
  { b: 'AB', t: 'Übung 6a', note: 'Interview: Sprachen im Beruf' }, { b: 'AB', t: 'Übung 9a', note: 'Aussprache' },
  { b: 'AB', t: 'Übung 12b', note: 'Projekt „Vorleser“' }
];

/* Core words: the must-know A2 words of this chapter. The rest is optional. */
window.KAP[7].core = ['k7-001','k7-002','k7-003','k7-004','k7-005','k7-006','k7-007','k7-009','k7-010','k7-011','k7-013','k7-015',
  'k7-017','k7-018','k7-019','k7-020','k7-021','k7-022','k7-023','k7-025','k7-026','k7-027',
  'k7-029','k7-030','k7-031','k7-032','k7-033','k7-034','k7-036','k7-037','k7-039','k7-040','k7-042','k7-044','k7-045','k7-047','k7-050','k7-054'];
