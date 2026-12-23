/* Kapitel 10: Gute Unterhaltung! Original material written for this site. */
(window.KAP = window.KAP || {})[10] = {
n: 10, title: 'Gute Unterhaltung!', en: 'Enjoy the show!', hours: 10,
intro: 'In diesem Kapitel geht es um Musik, Konzerte, Kunst und Stars: Was für Musik hörst du gern? Du kaufst Konzertkarten, stellst eine Band vor, liest Zeitungsmeldungen und beschreibst Bilder. In der Grammatik lernst du Fragen mit was für ein, die Wörter man, jemand, niemand, alles, etwas, nichts und Relativsätze: Das ist der Sänger, der so gut tanzt.',
goals: [
 ['über Musik und Kultur sprechen', 'talk about music and culture'],
 ['Konzertkarten kaufen und nach Plätzen und Preisen fragen', 'buy concert tickets and ask about seats and prices'],
 ['eine Band oder einen Musiker vorstellen', 'introduce a band or a musician'],
 ['kurze Zeitungsmeldungen verstehen', 'understand short news items'],
 ['ein Bild beschreiben', 'describe a picture'],
 ['genauer fragen: Was für ein Film ist das?', 'ask more precisely: What kind of film is that?'],
 ['Personen und Dinge genauer beschreiben (Relativsätze)', 'describe people and things more precisely (Relativsätze)'],
 ['bei Rückfragen richtig betonen', 'use the right melody when asking back']
],
culture: { title: 'Landeskunde: Musik, Museen und Rekorde', html:
 '<p>Im Sommer gibt es in Deutschland, Österreich und der Schweiz Hunderte Musikfestivals. Das größte Heavy-Metal-Festival findet in <b>Wacken</b> statt, einem Dorf mit nur etwa 2.000 Einwohnern. Zum Festival kommen ungefähr 85.000 Fans. Klassische Musik hört man zum Beispiel bei den <b>Salzburger Festspielen</b> in Österreich.</p>' +
 '<p>Berühmt ist auch die <b>Elbphilharmonie</b> in Hamburg: unten ein altes Lagerhaus aus Stein, oben ein modernes Konzerthaus aus Glas. Von der Plaza in 37 Metern Höhe hat man eine tolle Aussicht auf den Hafen. Der Besuch der Plaza ist günstig, die Konzerte sind oft schnell ausverkauft.</p>' +
 '<p>Karten für Theater, Oper und Museum sind für <b>Studierende</b> oft viel billiger. Man fragt an der Kasse: „Gibt es eine Ermäßigung?“ und zeigt den Studentenausweis. In vielen Museen ist der Eintritt an einem Tag im Monat frei. Und einmal im Jahr gibt es in vielen Städten die <b>Lange Nacht der Museen</b>: Dann sind die Museen bis nach Mitternacht offen.</p>' },

vocab: [
 // Musik
 {id:'k10-001', de:'die Musik', en:'music', ex:'Was für Musik hörst du gern?', g:'Musik'},
 {id:'k10-002', de:'das Lied', pl:'die Lieder', en:'song', ex:'Dieses Lied macht mir gute Laune.', g:'Musik'},
 {id:'k10-003', de:'singen', f:'hat gesungen', en:'to sing', ex:'Mira singt in einem Chor.', g:'Musik'},
 {id:'k10-004', de:'der Sänger / die Sängerin', pl:'die Sänger', en:'singer', ex:'Die Sängerin hat eine tolle Stimme.', g:'Musik'},
 {id:'k10-005', de:'die Stimme', pl:'die Stimmen', en:'voice', ex:'Er hat eine tiefe Stimme.', g:'Musik'},
 {id:'k10-006', de:'die Band', pl:'die Bands', en:'band', ex:'Die Band kommt aus Hamburg.', g:'Musik'},
 {id:'k10-007', de:'das Instrument', pl:'die Instrumente', en:'instrument', ex:'Spielst du ein Instrument?', g:'Musik'},
 {id:'k10-008', de:'die Gitarre', pl:'die Gitarren', en:'guitar', ex:'Jonas spielt seit fünf Jahren Gitarre.', g:'Musik'},
 {id:'k10-009', de:'das Klavier', pl:'die Klaviere', en:'piano', ex:'Meine Tante spielt Klavier.', g:'Musik'},
 {id:'k10-010', de:'das Schlagzeug', pl:'die Schlagzeuge', en:'drums', ex:'Das Schlagzeug ist sehr laut.', g:'Musik'},
 {id:'k10-011', de:'der Text', pl:'die Texte', en:'text, lyrics', ex:'Der Text von diesem Lied ist traurig.', g:'Musik'},
 {id:'k10-012', de:'bekannt', en:'well known', ex:'In Deutschland ist die Band sehr bekannt.', g:'Musik'},
 {id:'k10-013', de:'berühmt', en:'famous', ex:'Später ist sie berühmt geworden.', g:'Musik'},
 {id:'k10-014', de:'das Publikum', en:'audience', ex:'Das Publikum hat lange geklatscht.', g:'Musik'},
 // Konzertkarten
 {id:'k10-015', de:'das Konzert', pl:'die Konzerte', en:'concert', ex:'Am Freitag gehen wir ins Konzert.', g:'Konzertkarten'},
 {id:'k10-016', de:'die Karte', pl:'die Karten', en:'ticket; card', ex:'Gibt es noch Karten für Samstag?', g:'Konzertkarten'},
 {id:'k10-017', de:'ausverkauft', en:'sold out', ex:'Das Konzert ist leider ausverkauft.', g:'Konzertkarten'},
 {id:'k10-018', de:'der Sitzplatz', pl:'die Sitzplätze', en:'seat', ex:'Sitzplätze kosten 45 Euro.', g:'Konzertkarten'},
 {id:'k10-019', de:'der Stehplatz', pl:'die Stehplätze', en:'standing place', ex:'Ein Stehplatz ist billiger.', g:'Konzertkarten'},
 {id:'k10-020', de:'die Reihe', pl:'die Reihen', en:'row', ex:'Wir sitzen in der dritten Reihe.', g:'Konzertkarten'},
 {id:'k10-021', de:'der Eintritt', en:'admission', ex:'Der Eintritt ist heute frei.', g:'Konzertkarten'},
 {id:'k10-022', de:'die Kasse', pl:'die Kassen', en:'ticket office, checkout', ex:'Die Karten liegen an der Kasse.', g:'Konzertkarten'},
 {id:'k10-023', de:'die Ermäßigung', pl:'die Ermäßigungen', en:'reduction, discount', ex:'Gibt es eine Ermäßigung für Studierende?', g:'Konzertkarten'},
 {id:'k10-024', de:'überweisen', f:'hat überwiesen', en:'to transfer (money)', ex:'Kann ich das Geld überweisen?', g:'Konzertkarten'},
 {id:'k10-025', de:'die Rechnung', pl:'die Rechnungen', en:'bill, invoice', ex:'Die Rechnung kommt per E-Mail.', g:'Konzertkarten'},
 {id:'k10-026', de:'stattfinden', f:'hat stattgefunden', en:'to take place', ex:'Das Festival findet im August statt.', g:'Konzertkarten'},
 // Bühne und Film
 {id:'k10-027', de:'die Bühne', pl:'die Bühnen', en:'stage', ex:'Die Band kommt auf die Bühne.', g:'Bühne und Film'},
 {id:'k10-028', de:'das Theater', pl:'die Theater', en:'theatre', ex:'Heute Abend gehen wir ins Theater.', g:'Bühne und Film'},
 {id:'k10-029', de:'die Oper', pl:'die Opern', en:'opera', ex:'Opern sind mir zu lang.', g:'Bühne und Film'},
 {id:'k10-030', de:'der Schauspieler / die Schauspielerin', pl:'die Schauspieler', en:'actor, actress', ex:'Der Schauspieler wohnt in Berlin.', g:'Bühne und Film'},
 {id:'k10-031', de:'die Komödie', pl:'die Komödien', en:'comedy', ex:'Ich mag am liebsten Komödien.', g:'Bühne und Film'},
 {id:'k10-032', de:'der Star', pl:'die Stars', en:'star', ex:'Alle wollen ein Foto mit dem Star.', g:'Bühne und Film'},
 {id:'k10-033', de:'die Unterhaltung', pl:'die Unterhaltungen', en:'entertainment; conversation', ex:'Wir wünschen Ihnen gute Unterhaltung!', g:'Bühne und Film'},
 // Zeitung
 {id:'k10-034', de:'die Zeitung', pl:'die Zeitungen', en:'newspaper', ex:'Das habe ich in der Zeitung gelesen.', g:'Zeitung'},
 {id:'k10-035', de:'die Schlagzeile', pl:'die Schlagzeilen', en:'headline', ex:'Hast du die Schlagzeile gesehen?', g:'Zeitung'},
 {id:'k10-036', de:'berichten', f:'hat berichtet', en:'to report', ex:'Alle Zeitungen haben darüber berichtet.', g:'Zeitung'},
 {id:'k10-037', de:'der Rekord', pl:'die Rekorde', en:'record', ex:'Das ist ein neuer Rekord!', g:'Zeitung'},
 {id:'k10-038', de:'stehlen', f:'er stiehlt, hat gestohlen', en:'to steal', ex:'Jemand hat das Bild gestohlen.', g:'Zeitung'},
 {id:'k10-039', de:'die Polizei', en:'police', ex:'Die Polizei sucht einen Mann mit Hut.', g:'Zeitung'},
 // Kunst und Bilder
 {id:'k10-040', de:'die Kunst', en:'art', ex:'Ich interessiere mich für moderne Kunst.', g:'Kunst und Bilder'},
 {id:'k10-041', de:'der Künstler / die Künstlerin', pl:'die Künstler', en:'artist', ex:'Die Künstlerin lebt in Wien.', g:'Kunst und Bilder'},
 {id:'k10-042', de:'das Gemälde', pl:'die Gemälde', en:'painting', ex:'Das Gemälde ist 400 Jahre alt.', g:'Kunst und Bilder'},
 {id:'k10-043', de:'malen', f:'hat gemalt', en:'to paint', ex:'Wer hat dieses Bild gemalt?', g:'Kunst und Bilder'},
 {id:'k10-044', de:'die Ausstellung', pl:'die Ausstellungen', en:'exhibition', ex:'Die Ausstellung ist bis Mai offen.', g:'Kunst und Bilder'},
 {id:'k10-045', de:'im Vordergrund', en:'in the foreground', ex:'Im Vordergrund sieht man zwei Kinder.', g:'Kunst und Bilder'},
 {id:'k10-046', de:'im Hintergrund', en:'in the background', ex:'Im Hintergrund sind Berge.', g:'Kunst und Bilder'},
 {id:'k10-047', de:'in der Mitte', en:'in the middle', ex:'In der Mitte steht ein großer Baum.', g:'Kunst und Bilder'},
 {id:'k10-048', de:'die Farbe', pl:'die Farben', en:'colour; paint', ex:'Die Farben auf dem Bild sind sehr hell.', g:'Kunst und Bilder'},
 {id:'k10-049', de:'bunt', en:'colourful', ex:'Das Bild ist mir zu bunt.', g:'Kunst und Bilder'},
 {id:'k10-050', de:'beschreiben', f:'hat beschrieben', en:'to describe', ex:'Können Sie den Mann beschreiben?', g:'Kunst und Bilder'},
 // Wer und was
 {id:'k10-051', de:'jemand', en:'somebody', ex:'Hat jemand angerufen?', g:'Wer und was'},
 {id:'k10-052', de:'niemand', en:'nobody', ex:'Niemand kennt diese Band.', g:'Wer und was'},
 {id:'k10-053', de:'etwas', en:'something', ex:'Möchtest du etwas trinken?', g:'Wer und was'},
 {id:'k10-054', de:'nichts', en:'nothing', ex:'Ich habe nichts verstanden.', g:'Wer und was'},
 {id:'k10-055', de:'alles', en:'everything', ex:'Das war alles, danke!', g:'Wer und was'}
],

grammar: [
 { id:'k10-g1', easy:'<b>Was für ein …?</b> = “What kind of …?” You ask about the type: <b>Was für ein</b> Konzert ist das? – Ein Rockkonzert. The word <b>ein</b> changes like always (Akkusativ: Was für <b>einen</b> Film …?). In the plural there is no ein: Was für Filme …?', vids:[], a1t:'welcher, welche, welches', a1:'<p>With <b>welch-</b> you choose from a group you can see or know. The answer usually has <b>der, die, das</b>: Welcher Film? – <b>Der</b> neue aus Frankreich.</p><table><tr><th></th><th>maskulin</th><th>feminin</th><th>neutral</th><th>Plural</th></tr><tr><td>Nominativ</td><td>welcher</td><td>welche</td><td>welches</td><td>welche</td></tr><tr><td>Akkusativ</td><td>welchen</td><td>welche</td><td>welches</td><td>welche</td></tr><tr><td>Dativ</td><td>welchem</td><td>welcher</td><td>welchem</td><td>welchen</td></tr></table><p><b>Was für ein</b> asks about the type. The answer has <b>ein</b> or no article: Was für ein Film? – <b>Eine</b> Komödie.</p>', title:'Was für ein …?', instr:'Ergänze die Endung oder wähle die richtige Frage.',
   html:'<table><tr><th></th><th>maskulin</th><th>feminin</th><th>neutral</th><th>Plural</th></tr>' +
   '<tr><td>Nominativ</td><td>Was für ein Film ist das?</td><td>Was für ein<span class="hl">e</span> Band ist das?</td><td>Was für ein Lied ist das?</td><td>Was für – Lieder sind das?</td></tr>' +
   '<tr><td>Akkusativ</td><td>Was für ein<span class="hl">en</span> Film siehst du?</td><td>Was für ein<span class="hl">e</span> Band hörst du?</td><td>Was für ein Lied singst du?</td><td>Was für – Lieder magst du?</td></tr>' +
   '<tr><td>Dativ</td><td>Mit was für ein<span class="hl">em</span> Bus?</td><td>Mit was für ein<span class="hl">er</span> Gitarre?</td><td>Mit was für ein<span class="hl">em</span> Auto?</td><td>Mit was für – Leute<span class="hl">n</span>?</td></tr></table>' +
   '<p>Things you can’t count have no article either: Was für <b>Musik</b> hörst du? Was für <b>Kaffee</b> trinkst du?</p>' +
   '<div class="tip"><b>für</b> does <b>not</b> decide the case here (even though für normally takes the Akkusativ). Look at the rest of the sentence. <b>Was für ein</b> → type, answer with <i>ein</i>. <b>Welcher</b> → choice, answer with <i>der</i>.</div>',
   items:[
    {t:'gap', q:'Was für ein___ Band ist das? – Eine Jazzband.', a:['e'], e:'die Band, Nominativ → eine.', why:{'en':'die Band is feminine → eine.'}},
    {t:'gap', q:'Was für ein___ Film möchtest du sehen? – Eine Komödie.', a:['en'], e:'der Film, Akkusativ → einen.', why:{'e':'der Film is masculine, Akkusativ → einen.', 'em':'sehen + Akkusativ → einen.'}},
    {t:'mc', q:'___ Musik hörst du gern? – Rock und Pop.', o:['Was für','Was für eine','Welcher'], a:0, e:'Musik is uncountable here → no article.'},
    {t:'mc', q:'___ Konzert war das? – Ein Klavierkonzert.', o:['Welches','Was für ein','Was für einen'], a:1, e:'The answer has ein → question about the type: Was für ein Konzert (das).'},
    {t:'mc', q:'___ Karte nehmen Sie, die für 20 oder die für 30 Euro?', o:['Was für eine','Welcher','Welche'], a:2, e:'You choose between two known tickets → welche (die Karte).'},
    {t:'mc', q:'Was für ___ spielst du? – Gitarre und Klavier.', o:['Instrumente','ein Instrumente','einen Instrument'], a:0, e:'Plural → no article.'},
    {t:'order', w:'Was für einen Schauspieler suchen Sie', alt:['Was suchen Sie für einen Schauspieler'], e:'der Schauspieler, Akkusativ → einen; the verb comes right after the question phrase.'},
    {t:'order', w:'Was für ein Bild hängt in deinem Zimmer', alt:['Was hängt für ein Bild in deinem Zimmer','Was hängt in deinem Zimmer für ein Bild'], e:'das Bild, Nominativ → ein.'}
  ], more:[
    {t:'gap', q:'Was für ein___ Stimme hat der Sänger? – Eine tiefe.', a:['e'], e:'die Stimme, Akkusativ → eine.', why:{'en':'die Stimme is feminine → eine.'}},
    {t:'gap', q:'Was für ein___ Platz haben Sie? – Einen Stehplatz.', a:['en'], e:'der Platz, Akkusativ → einen.', why:{'er':'haben + Akkusativ → einen.'}},
    {t:'mc', q:'___ Lied findest du besser, das erste oder das zweite?', o:['Was für ein','Welches','Welche'], a:1, e:'A choice from two known songs → welches (das Lied).'},
    {t:'mc', q:'Was für Leute waren dort? – ___', o:['Die Leute.','Viele Studenten und Familien.','Ja, Leute.'], a:1, e:'The question asks about the type of people.'},
    {t:'order', w:'Was für Filme siehst du am liebsten', alt:['Was siehst du für Filme am liebsten','Was siehst du am liebsten für Filme'], e:'Plural → no ein.'}
  ]},
 { id:'k10-g2', vid:{id:'4kPheLr2Ux0',t:'A2 Lesson 23: Indefinitpronomen',min:11}, easy:'Words for people and things you don’t name. People: <b>man</b> (one, people in general), <b>jemand</b> (somebody), <b>niemand</b> (nobody). Things: <b>alles</b> (everything), <b>etwas</b> (something), <b>nichts</b> (nothing). The verb is always singular: <b>Man sagt</b>, <b>niemand weiß</b>. niemand and nichts are already negative: don’t add nicht or kein.', vids:[], a1t:'nicht oder kein?', a1:'<table><tr><th>Word</th><th>negates</th><th>Example</th></tr><tr><td><b>kein</b></td><td>a noun with ein or without article</td><td>Ich habe <b>keine</b> Karte. Ich habe <b>keine</b> Zeit.</td></tr><tr><td><b>nicht</b></td><td>verbs, adjectives, nouns with der / mein</td><td>Ich komme <b>nicht</b>. Das ist <b>nicht</b> teuer. Das ist <b>nicht</b> mein Platz.</td></tr></table><p>kein has the same endings as ein (keinen, keine, keinem …).</p>', title:'man, jemand, niemand, alles, etwas, nichts', instr:'Welches Wort passt?',
   html:'<table><tr><th></th><th>+</th><th>?</th><th>–</th></tr><tr><td>Personen</td><td><b>alle</b> (everybody, plural!)</td><td><b>jemand</b></td><td><b>niemand</b></td></tr><tr><td>Dinge</td><td><b>alles</b></td><td><b>etwas</b></td><td><b>nichts</b></td></tr></table>' +
   '<table><tr><th>Nominativ</th><th>Akkusativ</th><th>Dativ</th></tr><tr><td>man</td><td>ein<span class="hl">en</span></td><td>ein<span class="hl">em</span></td></tr><tr><td>jemand</td><td>jemand(<span class="hl">en</span>)</td><td>jemand(<span class="hl">em</span>)</td></tr><tr><td>niemand</td><td>niemand(<span class="hl">en</span>)</td><td>niemand(<span class="hl">em</span>)</td></tr><tr><td colspan="3">etwas and nichts never change; alles: mit all<b>em</b> (Dativ)</td></tr></table>' +
   '<p><b>man</b> is not der Mann! It means “you, people, one”: Hier darf <b>man</b> nicht rauchen. Then keep using man, not er: Wenn <b>man</b> müde ist, sollte <b>man</b> schlafen.</p>' +
   '<div class="tip">In spoken German etwas becomes <b>was</b>: Willst du <b>was</b> trinken? And: <b>alle</b> sind da (people, plural verb), <b>alles</b> ist da (things, singular verb).</div>',
   items:[
    {t:'mc', q:'Es ist dunkel, und die Tür ist zu. Es ist ___ zu Hause.', o:['jemand','niemand','nichts'], a:1, e:'No people → niemand.'},
    {t:'mc', q:'Ich habe Hunger! Hast du ___ zu essen?', o:['etwas','jemand','alle'], a:0, e:'A thing, a question → etwas.'},
    {t:'gap', q:'In Deutschland isst ___ gern Brot. (people in general)', a:['man'], e:'People in general → man.', why:{'Mann':'der Mann = the man. People in general → man.', 'er':'People in general → man.'}},
    {t:'gap', q:'Es war so laut. Ich habe leider ___ verstanden. (nothing)', a:['nichts'], e:'No thing → nichts.', why:{'nicht':'nicht = not. “Nothing” → nichts.', 'niemand':'niemand = no person. A thing → nichts.'}},
    {t:'mc', q:'Welcher Satz ist richtig?', o:['Niemand hat nicht angerufen.','Niemand hat angerufen.','Niemand haben angerufen.'], a:1, e:'niemand is already negative, and the verb is singular.'},
    {t:'mc', q:'Hier darf ___ nicht fotografieren.', o:['Mann','man','alle'], a:1, e:'People in general → man, with a small m and one n.'},
    {t:'gap', q:'Hallo? Ist da ___? (somebody)', a:['jemand|wer'], e:'A person, a question → jemand.', why:{'niemand':'niemand = nobody. Somebody → jemand.', 'etwas':'etwas is for things. A person → jemand.'}},
    {t:'order', w:'Niemand hat etwas gesehen', e:'niemand (nobody) + singular verb + etwas (something).'}
  ], more:[
    {t:'mc', q:'Der Koffer ist voll. Wir haben ___ eingepackt.', o:['alle','alles','niemand'], a:1, e:'All things → alles.'},
    {t:'mc', q:'Im Konzert haben ___ getanzt. Es war toll!', o:['alles','man','alle'], a:2, e:'All people → alle + plural verb (haben).'},
    {t:'gap', q:'Kann mir bitte ___ helfen? (somebody)', a:['jemand|wer|einer'], e:'A person → jemand.', why:{'etwas':'A person → jemand.'}},
    {t:'mc', q:'Wenn man krank ist, ___ zu Hause bleiben.', o:['sollte man','sollte er','sollen man'], a:0, e:'Keep using man, with a singular verb.'},
    {t:'gap', q:'Möchten Sie noch ___ trinken? – Nein danke, das ist alles.', a:['etwas|was'], e:'A thing → etwas.', why:{'jemand':'jemand is for people → etwas.'}}
  ]},
 { id:'k10-g3', vid:{id:'6CtW6EvAV4A',t:'A2 Lesson 18: Relativsätze im Nominativ',min:11}, easy:'A Relativsatz is a sentence part with who, that or which. It tells you more about a noun: Das ist <b>der Sänger, der</b> in Wien wohnt. (… the singer <b>who</b> lives in Vienna). In the Nominativ the word is simply <b>der, die, das, die</b>: the same as the article of the noun. There is always a comma, and the verb goes to the end.', vids:[{id:'DZAXKc7eU8g',t:'A2 Lesson 37: Bildbeschreibung (for describing pictures)',c:'Learn German'}], a1t:'der, die, das: the gender decides', a1:'<p>For Relativsätze you need the gender of the noun. A few endings help:</p><table><tr><th>der</th><th>die</th><th>das</th></tr><tr><td>-er (people: Sänger)</td><td>-in (Sängerin)</td><td>-chen (Mädchen)</td></tr><tr><td>days, months</td><td>-ung (Ausstellung)</td><td>-ment (Instrument)</td></tr><tr><td></td><td>-heit, -keit</td><td>Ge- (often: Gemälde)</td></tr><tr><td></td><td>-tion, -sion, -tät, -schaft</td><td>infinitives (das Singen)</td></tr></table>', title:'Relativsätze im Nominativ', instr:'Ergänze der, die oder das. Oder ordne den Satz.',
   html:'<table><tr><th></th><th>Nomen</th><th>Relativsatz</th></tr>' +
   '<tr><td>maskulin</td><td>Das ist <b>der</b> Mann,</td><td><span class="hl">der</span> Gitarre spielt.</td></tr>' +
   '<tr><td>feminin</td><td>Das ist <b>die</b> Frau,</td><td><span class="hl">die</span> so schön singt.</td></tr>' +
   '<tr><td>neutral</td><td>Das ist <b>das</b> Lied,</td><td><span class="hl">das</span> mir gefällt.</td></tr>' +
   '<tr><td>Plural</td><td>Das sind <b>die</b> Leute,</td><td><span class="hl">die</span> vorne stehen.</td></tr></table>' +
   '<p>How it works: Das ist der Mann. <b>Er</b> spielt Gitarre. → Das ist der Mann, <b>der</b> Gitarre <b>spielt</b>. The word “er” becomes “der”, and the verb moves to the end.</p>' +
   '<p>The Relativsatz can stand in the middle: Der Mann, <b>der dort steht</b>, ist mein Bruder.</p>' +
   '<div class="tip">English uses who, which, that. German always looks at the <b>noun before the comma</b>: der → der, die → die, das → das. Never use “wer” or “was” here: der Mann, <s>wer</s> <b>der</b> singt.</div>',
   items:[
    {t:'gap', q:'Das ist der Sänger, ___ in Wien wohnt.', a:['der'], e:'der Sänger → der.', why:{'wer':'wer is only for questions. der Sänger → der.', 'dass':'dass = that (He says that …). Here: der.'}},
    {t:'gap', q:'Kennst du die Schauspielerin, ___ in diesem Film spielt?', a:['die'], e:'die Schauspielerin → die.', why:{'der':'die Schauspielerin is feminine → die.', 'wer':'wer is only for questions → die.'}},
    {t:'gap', q:'Das ist das Bild, ___ so viel Geld gekostet hat.', a:['das'], e:'das Bild → das.', why:{'dass':'dass (double s) is a different word. das Bild → das.', 'was':'das Bild → das.'}},
    {t:'gap', q:'Die Leute, ___ vorne stehen, tanzen.', a:['die'], e:'Plural → die.', why:{'der':'die Leute is plural → die.', 'den':'Nominativ plural → die.'}},
    {t:'mc', q:'Welcher Satz ist richtig?', o:['Das ist die Band, die spielt heute.','Das ist die Band, die heute spielt.','Das ist die Band die spielt heute.'], a:1, e:'Comma, die, and the verb at the end.'},
    {t:'mc', q:'Ein Künstler ist ein Mensch, ___', o:['der Kunst macht.','der macht Kunst.','wer Kunst macht.'], a:0, e:'der Mensch → der, verb at the end.'},
    {t:'order', pre:'Ich suche ein Hotel,', w:'das nicht zu teuer ist', e:'das Hotel → das; the verb ist at the end.'},
    {t:'order', pre:'Das ist mein Freund,', w:'der drei Instrumente spielen kann', e:'der Freund → der; the modal verb kann goes to the very end.'}
  ], more:[
    {t:'gap', q:'Wo ist die Karte, ___ hier auf dem Tisch war?', a:['die'], e:'die Karte → die.', why:{'der':'die Karte is feminine → die.'}},
    {t:'gap', q:'Der Hund, ___ da im Hof bellt, heißt Bruno.', a:['der'], e:'der Hund → der.', why:{'das':'der Hund is masculine → der.'}},
    {t:'gap', q:'Ich mag Lieder, ___ lustig sind.', a:['die'], e:'Plural → die.', why:{'das':'Lieder is plural → die.'}},
    {t:'mc', q:'Das Mädchen, ___ Klavier spielt, ist erst sechs.', o:['die','das','der'], a:1, e:'das Mädchen is neuter → das.'},
    {t:'mc', q:'„Das ist der Mann. Er hat das Bild gestohlen.“ In einem Satz:', o:['Das ist der Mann, der hat das Bild gestohlen.','Das ist der Mann, der das Bild gestohlen hat.','Das ist der Mann, er das Bild gestohlen hat.'], a:1, e:'er → der, and hat goes to the very end.'},
    {t:'order', pre:'Kennst du jemanden,', w:'der gut kochen kann', e:'jemand → der; kann at the end.'}
  ]}
],

hoeren: [
 { id:'k10-hb1', buch:{b:'KB', t:'Aufgabe 4a', note:'Kapitel 10, Telefonat: Kartenbestellung'}, title:'Hören 1: Zwei Karten, bitte!', sit:'Anna-Lena Jost ruft an und bestellt Karten für ein Konzert in Trier. Achte auf Datum und Preise.',
   items:[
    {t:'mc', q:'Wann ist das Konzert?', o:['am 22. Juni','am 26. Juni','am 12. Juli'], a:0},
    {t:'mc', q:'Wie viel kostet ein Sitzplatz ganz vorne?', o:['42,50 Euro','44 Euro','49,50 Euro'], a:2},
    {t:'mc', q:'Was für Karten nimmt sie?', o:['zwei Stehplätze','zwei Sitzplätze in der Mitte','einen Sitzplatz und einen Stehplatz'], a:0},
    {t:'mc', q:'Wie viel muss sie zusammen bezahlen?', o:['36 Euro','72 Euro','77 Euro'], a:2, e:'Zwei Karten zu 36 Euro und 5 Euro Gebühr.'},
    {t:'tf', q:'Sie bezahlt mit Kreditkarte.', a:false, e:'Sie möchte das Geld überweisen und bekommt eine Rechnung.'},
    {t:'mc', q:'Wann schickt man ihr die Karten?', o:['sofort','wenn das Geld da ist','erst am Tag vom Konzert'], a:1}
   ]},
 { id:'k10-hb2', buch:{b:'AB', t:'Übung 12a und b', note:'Kapitel 10, Gespräch in der Galerie'}, title:'Hören 2: Ist das Kunst?', sit:'Robert und eine Freundin sind in einer Galerie. Sie sprechen über die Bilder und haben nicht immer die gleiche Meinung.',
   items:[
    {t:'mc', q:'Wem gefällt das Bild mit der Frau und dem Kind besser?', o:['Robert','der Freundin','beiden gleich gut'], a:1},
    {t:'mc', q:'Was denkt Robert über die Video-Installation?', o:['Sie ist interessant, aber keine richtige Kunst.','Sie ist langweilig.','Sie ist sein Lieblingswerk.'], a:0},
    {t:'mc', q:'Was sagt Robert über das bunte Bild?', o:['Es ist zu teuer.','So etwas kann er auch malen.','Es passt in sein Wohnzimmer.'], a:1},
    {t:'tf', q:'Die Freundin findet, dass Robert sehr kreativ ist.', a:false, e:'Sie sagt, dass er nicht so kreativ ist.'},
    {t:'mc', q:'Was gefällt am Ende beiden?', o:['ein Foto von einem Berg','ein altes Gemälde','die Skulptur von einem Pferd'], a:2}
   ]},
 { id:'k10-hb3', opt:true, buch:{b:'KB', t:'Aufgabe 3a', note:'Kapitel 10, Musik im Auto'}, title:'Hören 3: Musik im Auto', sit:'Ein Paar fährt mit dem Auto und sucht einen guten Radiosender. Das ist gar nicht so einfach.',
   items:[
    {t:'mc', q:'Welche Musik stört beim Fahren?', o:['Rock','Klassik','Pop'], a:0},
    {t:'mc', q:'Wann hören sie lieber klassische Musik?', o:['am Morgen','am Abend','im Urlaub'], a:1},
    {t:'tf', q:'Jazz ist ihre Lieblingsmusik.', a:false, e:'Jazz gefällt nicht.'},
    {t:'mc', q:'Wo sind die Konzerte im Juni?', o:['in Berlin','in Hamburg','in Trier'], a:2}
   ]},
 { id:'k10-hb4', opt:true, buch:{b:'AB', t:'Übung 2b', note:'Kapitel 10, drei Gespräche über Städte'}, title:'Prüfung üben: Drei Orte', sit:'Drei Personen erzählen von einem bekannten Bauwerk oder Ort. Wie finden sie ihn?',
   items:[
    {t:'mc', q:'Gespräch 1: Was macht Lars in Trier?', o:['Er arbeitet als Techniker bei einem Festival.','Er studiert Geschichte.','Er ist Schauspieler.'], a:0},
    {t:'mc', q:'Gespräch 2: Was sagt Tina über das Essen im Berliner Fernsehturm?', o:['Es war schlecht.','Es war gut, aber teuer.','Es war billig.'], a:1},
    {t:'tf', q:'Gespräch 2: Tina musste lange warten.', a:true},
    {t:'mc', q:'Gespräch 3: Welche Stadt gefällt Jens?', o:['Bremen','Kiel','Hamburg'], a:2},
    {t:'tf', q:'Gespräch 3: Die Elbphilharmonie war bei seinem letzten Besuch schon fertig.', a:false, e:'Sie war noch nicht fertig.'}
   ]}
],
diktat: { id:'k10-dik', s:[
 'Was für Musik hörst du gern?',
 'Gibt es noch Karten für das Konzert am Samstag?',
 'Das ist die Sängerin, die aus Wien kommt.',
 'Niemand hat etwas gesehen.',
 'Im Hintergrund sieht man hohe Berge.',
 'Das Konzert ist leider ausverkauft.'
]},

lesen: [
 { id:'k10-l1', title:'Lesen 1: Kurz gemeldet', kind:'Zeitung · Aus aller Welt', instr:'Lies die vier Meldungen. Welche Antwort ist richtig?',
   text:'Dieb bringt Gitarre zurück. Köln: Jemand hat am Freitag die Gitarre von Straßenmusiker Tomasz W. (34) gestohlen, der seit Jahren vor dem Dom spielt. Im Internet gab es sofort viele Menschen, die ihm helfen wollten. Am Sonntag stand das Instrument wieder vor seiner Tür. Daneben lag ein Zettel: „Entschuldigung! Ich wusste nicht, dass du das bist. Deine Musik ist schön.“\n\nDas längste Lied der Stadt. Ulm: 312 Schülerinnen und Schüler haben am Samstag zwölf Stunden lang gesungen. Niemand durfte länger als fünf Minuten Pause machen. Mit dem Geld, das die Zuschauer gespendet haben, kauft die Schule ein neues Klavier. „Morgen spreche ich mit niemandem“, sagte eine müde Schülerin. „Ich habe keine Stimme mehr!“\n\nPutzmann räumt Kunst weg. Wien: In einem Museum hat ein neuer Mitarbeiter 40 leere Flaschen in den Müll geworfen. Leider waren die Flaschen ein Kunstwerk, das 15.000 Euro wert war. Die Künstlerin hat gelacht, als sie davon hörte: „Endlich reagiert jemand auf meine Kunst!“ Sie möchte das Werk nicht neu machen.\n\nStar fährt Straßenbahn. Zürich: Gestern Abend sang in der Linie 4 plötzlich ein Mann, der einen großen Hut und eine Sonnenbrille trug. Zuerst hat ihn niemand erkannt. Erst beim dritten Lied haben die Fahrgäste gemerkt, wer das war: ein bekannter Popsänger, der sein Taxi verpasst hatte. Alle bekamen Karten für sein Konzert geschenkt.',
   gloss:[['der Dieb','thief'],['spenden','to donate'],['wert sein','to be worth'],['erkennen','to recognise'],['der Fahrgast','passenger']],
   items:[
    {t:'mc', q:'Warum hat der Dieb die Gitarre zurückgebracht?', o:['Die Polizei hat ihn gefunden.','Er mag die Musik von Tomasz.','Die Gitarre war kaputt.'], a:1},
    {t:'mc', q:'Was macht die Schule in Ulm mit dem Geld?', o:['Sie kauft ein Instrument.','Sie macht eine Reise.','Sie hilft kranken Kindern.'], a:0},
    {t:'tf', q:'Der Mitarbeiter im Museum wusste, dass die Flaschen Kunst waren.', a:false, e:'Er hat gedacht, das ist Müll.'},
    {t:'mc', q:'Wie hat die Künstlerin reagiert?', o:['Sie war wütend.','Sie wollte 15.000 Euro.','Sie fand es lustig.'], a:2},
    {t:'mc', q:'Warum war der Sänger in der Straßenbahn?', o:['Er hat Werbung für sein Konzert gemacht.','Sein Taxi war weg.','Er hat kein Auto.'], a:1},
    {t:'tf', q:'Die Fahrgäste haben den Sänger sofort erkannt.', a:false, e:'Erst beim dritten Lied haben sie es gemerkt.'}
   ]},
 { id:'k10-l2', title:'Lesen 2: Was ist los am Wochenende?', kind:'Veranstaltungen · Ingolstadt und Umgebung', instr:'Wie in der Goethe-Prüfung A2, Lesen Teil 4: Welche Anzeige passt zu wem? Wähle a, b, c, d oder „keine“.',
   text:'a) Lachen macht gesund! Die Komödie „Drei Männer im Aufzug“ im Kleinen Theater. Freitag und Samstag, 20 Uhr. Karten 18 Euro, für Studierende die Hälfte. Achtung: Freitag ausverkauft!\n\nb) Musik zum Mitmachen: Offene Probe vom Chor „Donaustimmen“. Wir suchen Menschen, die gern singen. Noten lesen ist nicht nötig. Jeden Sonntag, 17 Uhr, Gemeindehaus. Kostenlos, kommen Sie einfach vorbei!\n\nc) Rock am See: Fünf Bands, zwei Bühnen, ein langer Abend! Samstag ab 16 Uhr, nur bei gutem Wetter. Eintritt 25 Euro, Kinder unter 12 Jahren frei. Essen und Getränke gibt es vor Ort, bitte nichts mitbringen.\n\nd) Malen wie die Profis: Tageskurs für Anfänger im Museum für Moderne Kunst. Sonntag, 10 bis 16 Uhr. Farben und Papier sind im Preis (35 Euro) enthalten. Anmeldung bis Donnerstag unter kurs@museum-beispiel.de.',
   gloss:[['die Hälfte','half'],['die Probe','rehearsal'],['die Noten (Pl.)','sheet music'],['vor Ort','on site'],['enthalten','included']],
   items:[
    {t:'mc', q:'Lena möchte singen, aber sie hat das nie gelernt und möchte nichts bezahlen.', o:['a','b','c','d','keine'], a:1},
    {t:'mc', q:'Familie Okafor möchte mit den Kindern (6 und 9) am Samstagnachmittag Musik hören.', o:['a','b','c','d','keine'], a:2},
    {t:'mc', q:'Anil möchte am Freitagabend etwas Lustiges im Theater sehen.', o:['a','b','c','d','keine'], a:4, e:'Die Komödie passt, aber der Freitag ist ausverkauft.'},
    {t:'mc', q:'Frau Berger möchte am Sonntag etwas Kreatives lernen. Sie hat keine Farben.', o:['a','b','c','d','keine'], a:3},
    {t:'mc', q:'Mira ist Studentin, hat am Samstagabend frei und möchte weniger als 10 Euro bezahlen.', o:['a','b','c','d','keine'], a:0, e:'Studierende bezahlen im Theater die Hälfte: 9 Euro.'},
    {t:'tf', q:'Bei „Rock am See“ darf man sein eigenes Essen mitbringen.', a:false, e:'„Bitte nichts mitbringen.“'}
   ]}
],

schreiben: [
 { id:'k10-w1', chk:[[',\\s+(der|die|das)\\s[^.!?,]+','g',1,'A Relativsatz (…, der / die / das …)'],['(Band|Sänger|Musiker|Gruppe|Rapper|Orchester|Chor)','i',1,'Who you introduce'],['(weil|denn|gefällt|gefallen|mag|liebe|finde)','gi',2,'Your opinion and a reason']], title:'Schreiben 1: Meine Lieblingsband', min:40,
   task:'Stell in einem Musikforum deine Lieblingsband oder deine Lieblingssängerin vor (50 bis 70 Wörter).',
   points:['Wer ist das? Woher kommt er/sie?','Was für Musik machen sie?','Warum gefällt dir die Musik? Benutze einen Relativsatz (…, der/die …).','Hast du sie schon live gesehen?'],
   phrases:['Meine Lieblingsband heißt …','Das ist eine Band, die …','Sie machen …musik.','Der Sänger, der …, hat eine tolle Stimme.','Mir gefällt, dass …','Am besten finde ich das Lied …'],
   model:'Meine Lieblingsband heißt „1974 AD“. Das ist eine Band, die in Nepal sehr bekannt ist. Sie machen Rockmusik mit Texten auf Nepali. Mir gefällt die Musik, weil sie mich an meine Schulzeit erinnert. Vor drei Jahren war ich auf einem Konzert in Kathmandu. Das Publikum hat alle Lieder mitgesungen, und niemand wollte nach Hause gehen. Kennt jemand eine deutsche Band, die ähnliche Musik macht?' },
 { id:'k10-w2', opt:true, chk:[['(im|in der|links|rechts|oben|unten|vorne|hinten)\\b','gi',3,'Where things are (links, im Vordergrund …)'],['(Ich glaube|Vielleicht|vielleicht|Ich denke|sieht aus)','g',1,'A guess (Vielleicht …, Ich glaube …)'],['(gefällt|finde|mag)','i',1,'Your opinion']], title:'Schreiben 2: Ein Bild beschreiben', min:30,
   task:'Such ein Foto auf deinem Handy und beschreib es für jemanden, der es nicht sehen kann (40 bis 60 Wörter).',
   points:['Was sieht man im Vordergrund, was im Hintergrund?','Was machen die Personen?','Wie ist die Stimmung?','Warum gefällt dir das Foto?'],
   phrases:['Auf dem Foto sieht man …','Im Vordergrund …, im Hintergrund …','Links / Rechts steht …','In der Mitte ist …','Vielleicht …','Das Foto gefällt mir, weil …'],
   model:'Auf dem Foto sieht man einen See am Abend. Im Vordergrund sitzen drei Freunde auf einem Boot. Die Frau in der Mitte lacht, vielleicht hat jemand einen Witz erzählt. Links steht ein alter Baum. Im Hintergrund sieht man hohe Berge, und der Himmel ist rot. Das Foto gefällt mir, weil es mich an meine Heimat erinnert.' }
],

sprechen: [
 { id:'k10-s1', t:'shadow', title:'Nachsprechen: Rund ums Konzert', lines:[
   'Was für Musik hörst du am liebsten?',
   'Gibt es noch Karten für Freitag?',
   'Ich hätte gern zwei Stehplätze.',
   'Gibt es eine Ermäßigung für Studierende?',
   'Das ist der Sänger, der auch Klavier spielt.',
   'Im Vordergrund sieht man eine Frau mit einem roten Schirm.',
   'Das Bild gefällt mir nicht so gut.',
   'Kennt hier jemand diese Band?' ]},
 { id:'k10-s2', opt:true, t:'cards', title:'Partner-Spiel: Wer oder was ist das?', sit:'Zieh eine Karte und erklär das Wort mit einem Relativsatz, ohne das Wort zu sagen. Dein Partner rät. Dann tauscht ihr.', theme:'Thema: Wörter erklären',
   words:['Sängerin','Museum','Fan','Gitarre','Schauspieler','Kino','Künstlerin','Eintrittskarte','Klavier','Nachbar','Komödie','Verkäufer'],
   model:[['Das ist eine Frau, die auf der Bühne singt.','Eine Sängerin!'],['Das ist ein Haus, das viele alte Bilder hat.','Ein Museum!'],['Das ist ein Mensch, der eine Band oder einen Verein sehr mag.','Ein Fan!'],['Das ist ein Film, der sehr lustig ist.','Eine Komödie!']] },
 { id:'k10-s3', t:'role', title:'Rollenspiel: An der Konzertkasse', sit:'Person A möchte zwei Karten für ein Konzert kaufen. Person B arbeitet an der Kasse. Der erste Wunsch ist leider ausverkauft.',
   a:{ who:'Kunde / Kundin', tasks:['Sag, für welches Konzert du Karten möchtest.','Frag nach Preisen und Plätzen.','Frag nach einer Ermäßigung.','Entscheide dich und sag, wie du bezahlst.'] },
   b:{ who:'Mitarbeiter/in an der Kasse', tasks:['Sag, dass die Sitzplätze ausverkauft sind.','Biete Stehplätze oder einen anderen Tag an.','Nenn den Preis und die Ermäßigung.','Gib die Karten und wünsch viel Spaß.'] },
   phrases:['Ich hätte gern zwei Karten für …','Was für Plätze gibt es noch?','Die Sitzplätze sind leider ausverkauft.','Es gibt aber noch …','Gibt es eine Ermäßigung?','Haben Sie einen Studentenausweis?','Kann ich mit Karte bezahlen?','Viel Spaß beim Konzert!'],
   model:[{s:'A', t:'Guten Tag, ich hätte gern zwei Karten für das Konzert am Freitag.'},{s:'B', t:'Was für Plätze möchten Sie? Die Sitzplätze sind leider ausverkauft.'},{s:'A', t:'Schade. Was gibt es denn noch?'},{s:'B', t:'Es gibt noch Stehplätze für 32 Euro. Oder Sie kommen am Samstag, da haben wir noch Sitzplätze.'},{s:'A', t:'Am Samstag muss ich leider arbeiten. Dann nehme ich zwei Stehplätze. Gibt es eine Ermäßigung für Studierende?'},{s:'B', t:'Ja, mit Studentenausweis kostet eine Karte nur 25 Euro.'},{s:'A', t:'Super, hier sind unsere Ausweise. Kann ich mit Karte bezahlen?'},{s:'B', t:'Natürlich. Das macht 50 Euro. Hier sind Ihre Karten, viel Spaß beim Konzert!'}] },
 { id:'k10-s4', opt:true, t:'talk', title:'Monolog: Musik in meinem Leben', sit:'Wie Goethe A2, Sprechen Teil 2: Erzähl deinem Partner von dir und der Musik (1 bis 2 Minuten).',
   points:['Was für Musik hörst du? Wann und wo?','Spielst du ein Instrument oder singst du?','Welches Konzert hast du besucht?','Welches Lied macht dir gute Laune?','Was für Musik hört man in deiner Heimat?'],
   model:'Musik ist für mich sehr wichtig. Ich höre jeden Tag Musik, meistens im Bus oder beim Kochen. Am liebsten höre ich Pop und Lieder aus Bollywood-Filmen. Ein Instrument spiele ich leider nicht, aber ich singe gern, wenn niemand zu Hause ist! Letztes Jahr war ich mit Freunden auf einem Festival in München. Es hat geregnet, trotzdem haben alle getanzt. In meiner Heimat gibt es viele Lieder, die man bei Hochzeiten singt. Dann singen alle mit, auch die Großeltern. Wenn ich diese Lieder höre, habe ich ein bisschen Heimweh, aber auch gute Laune.' }
],

aussprache: { id:'k10-aus', title:'Rückfragen',
  html:'<p>When you didn’t catch something, you ask back. The question word gets the <b>strongest stress</b>, and your voice goes <b>up</b> at the end: „Er kommt um acht.“ – „<b>WANN</b> kommt er? ↗“</p><p>A normal question with a question word usually goes <b>down</b> at the end: „Wann kommt er? ↘“ A yes/no question goes <b>up</b>: „Kommt er heute? ↗“</p><table><tr><th>Type</th><th>Melody</th><th>Example</th></tr><tr><td>statement</td><td>↘</td><td>Er kommt aus Wien. ↘</td></tr><tr><td>W-question</td><td>↘</td><td>Woher kommt er? ↘</td></tr><tr><td>yes/no question</td><td>↗</td><td>Kommt er aus Wien? ↗</td></tr><tr><td>asking back</td><td>↗</td><td>WOHER kommt er? ↗</td></tr></table><div class="tip">Asking back is very useful on the phone. It sounds friendly if you add <b>Entschuldigung</b> or <b>Wie bitte?</b> first.</div>',
  groups:[ {label:'Stimme nach oben ↗', words:['Wie bitte?','Kommst du mit?','Wirklich?','WANN?','WER?','WO?']},
           {label:'Stimme nach unten ↘', words:['Ich komme mit.','Wo wohnst du?','Um acht Uhr.','Aus Wien.','Bis morgen.','Das ist Lena.']} ],
  tongue:'Wer weiß, wann wir wieder wissen, was Werner wirklich will?',
  instr:'Geht die Stimme am Ende nach oben oder nach unten? Sprich den Satz dann laut.',
  items:[
   {t:'mc', q:'Kommst du heute Abend mit?', o:['nach oben ↗','nach unten ↘'], a:0, e:'Yes/no question → up.'},
   {t:'mc', q:'Das Konzert beginnt um acht.', o:['nach oben ↗','nach unten ↘'], a:1, e:'Statement → down.'},
   {t:'mc', q:'„Er heißt Xaver.“ – „WIE heißt er?“', o:['nach oben ↗','nach unten ↘'], a:0, e:'Asking back → up.'},
   {t:'mc', q:'Wo wohnst du? (normale Frage)', o:['nach oben ↗','nach unten ↘'], a:1, e:'A normal W-question → usually down.'},
   {t:'mc', q:'Gibt es noch Karten?', o:['nach oben ↗','nach unten ↘'], a:0, e:'Yes/no question → up.'},
   {t:'mc', q:'„Die Karte kostet 90 Euro.“ – „WIE VIEL kostet sie?“', o:['nach oben ↗','nach unten ↘'], a:0, e:'Asking back → up.'},
   {t:'mc', q:'Welches Wort betont man in der Rückfrage „Wann kommt sie?“', o:['Wann','kommt','sie'], a:0, e:'When asking back, the question word is the strongest.'},
   {t:'mc', q:'Ich nehme zwei Stehplätze.', o:['nach oben ↗','nach unten ↘'], a:1, e:'Statement → down.'}
  ]},

test: { id:'k10-test', items:[
 {t:'mc', q:'Es gibt keine Karten mehr. Das Konzert ist ___.', o:['ausverkauft','berühmt','kostenlos'], a:0, e:'ausverkauft = sold out.'},
 {t:'gap', q:'Gibt es eine ___ für Studierende? (Er…)', a:['Ermäßigung'], e:'die Ermäßigung = a reduced price.'},
 {t:'mc', q:'Welches Wort passt nicht?', o:['Klavier','Gitarre','Schlagzeug','Bühne'], a:3, e:'Klavier, Gitarre and Schlagzeug are instruments. die Bühne = stage.'},
 {t:'mc', q:'Vorne im Bild sitzt ein Hund. Er ist im ___.', o:['Hintergrund','Vordergrund','Publikum'], a:1, e:'vorne = im Vordergrund.'},
 {t:'gap', q:'Das Festival ___ im August statt. (stattfinden)', a:['findet'], e:'stattfinden is separable: es findet … statt.', why:{'stattfindet':'The verb is separable: findet … statt.'}},
 {t:'mc', q:'Wer hat dieses Bild ___?', o:['gesungen','berichtet','gemalt'], a:2, e:'ein Bild malen, hat gemalt.'},
 {t:'mc', q:'Was für ___ Film ist das? – Eine Komödie.', o:['ein','einen','eine'], a:0, e:'der Film, Nominativ (ist) → ein.'},
 {t:'mc', q:'Was für ___ Pullover suchen Sie?', o:['ein','einen','einem'], a:1, e:'der Pullover, Akkusativ → einen.'},
 {t:'mc', q:'___ Musik mögt ihr?', o:['Was für','Was für einen','Welcher'], a:0, e:'Musik is uncountable → no article.'},
 {t:'gap', q:'Psst! Das darf ___ wissen. (nie…)', a:['niemand|keiner'], e:'niemand = nobody.', why:{'nichts':'nichts is for things. A person → niemand.', 'jemand':'jemand = somebody. Nobody → niemand.'}},
 {t:'mc', q:'Wie sagt ___ das auf Deutsch?', o:['Mann','man','jemand man'], a:1, e:'People in general → man.'},
 {t:'gap', q:'Ich habe ___ für dich! (et…)', a:['etwas|was'], e:'etwas = something.', why:{'jemand':'jemand is for people → etwas.'}},
 {t:'mc', q:'Welcher Satz ist richtig?', o:['Ich habe nichts nicht gesehen.','Ich habe nichts gesehen.','Ich habe kein nichts gesehen.'], a:1, e:'nichts is already negative.'},
 {t:'gap', q:'Das ist der Mann, ___ mir geholfen hat.', a:['der'], e:'der Mann → der.', why:{'wer':'wer is only for questions → der.', 'den':'The man does something: Nominativ → der.'}},
 {t:'gap', q:'Ich suche eine Wohnung, ___ nicht so teuer ist.', a:['die'], e:'die Wohnung → die.', why:{'der':'die Wohnung is feminine → die.', 'das':'die Wohnung is feminine → die.'}},
 {t:'mc', q:'Das ist das Lied, ___', o:['das mir gefällt.','das gefällt mir.','dass mir gefällt.'], a:0, e:'das Lied → das (one s), verb at the end.'},
 {t:'order', pre:'Das sind die Leute,', w:'die neben uns wohnen', e:'Plural → die; the verb at the end.'},
 {t:'order', w:'Der Mann, der dort steht, ist Schauspieler', e:'The Relativsatz stands right after der Mann, between commas.'},
 {t:'mc', q:'Was ist die „Lange Nacht der Museen“?', o:['Die Museen sind bis nach Mitternacht offen.','Man schläft im Museum.','Ein Film über Museen.'], a:0, e:'Once a year many museums stay open late.'},
 {t:'mc', q:'„Er kommt um neun.“ – „WANN kommt er?“ Die Stimme geht am Ende …', o:['nach unten','nach oben','gar nicht'], a:1, e:'Asking back → the voice goes up.'}
]}
};

window.KAP[10].buch = [
  { b: 'KB', t: 'Aufgabe 1d', note: 'Gespräche über Kultur' }, { b: 'KB', t: 'Aufgabe 3a', note: 'Musik im Auto' },
  { b: 'KB', t: 'Aufgabe 4a', note: 'Kartenbestellung am Telefon' }, { b: 'KB', t: 'Aufgabe 11a', note: 'Der berühmte Nachbar' },
  { b: 'KB', t: 'Aufgabe 12b', note: 'Tiere in der Kunst' },
  { b: 'AB', t: 'Übung 2b', note: 'Drei Gespräche über Städte' }, { b: 'AB', t: 'Übung 4c', note: 'Konzertkarten kaufen' },
  { b: 'AB', t: 'Übung 11b', note: 'Aussprache: Rückfragen' }, { b: 'AB', t: 'Übung 12a und b', note: 'In der Galerie' },
  { b: 'AB', t: 'Übung 13b', note: 'Ein Bild zeichnen' }
];

window.KAP[10].core = ['k10-001','k10-002','k10-003','k10-004','k10-005','k10-006','k10-007','k10-008','k10-012','k10-013',
  'k10-015','k10-016','k10-017','k10-018','k10-021','k10-022','k10-023','k10-025','k10-026','k10-027','k10-028','k10-030',
  'k10-034','k10-036','k10-038','k10-039','k10-040','k10-041','k10-043','k10-044','k10-045','k10-046','k10-047','k10-048','k10-050',
  'k10-051','k10-052','k10-053','k10-054','k10-055'];
