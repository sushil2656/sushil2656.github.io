/* Kapitel 10: Gute Unterhaltung! Original material written for this site. */
(window.KAP = window.KAP || {})[10] = {
n: 10, title: 'Gute Unterhaltung!', en: 'Enjoy the show!', hours: 10,
intro: "Was für Musik hörst du gern? In diesem Kapitel kaufst du Karten für ein Konzert und stellst eine Band vor. Du liest kurze Nachrichten und beschreibst Bilder und Personen.",
goals: [
 ['über Musik und Kultur sprechen', 'talk about music and culture'],
 ['Konzertkarten kaufen und nach Plätzen und Preisen fragen', 'buy concert tickets and ask about seats and prices'],
 ['eine Band oder einen Musiker vorstellen', 'introduce a band or a musician'],
 ['kurze Zeitungsmeldungen verstehen', 'understand short news items'],
 ['ein Bild beschreiben', 'describe a picture'],
 ['genauer fragen: Was für ein Film ist das?', 'ask more precisely: What kind of film is that?'],
 ['Personen und Dinge genauer beschreiben: der Sänger, der so gut tanzt', 'describe people and things more precisely: the singer who dances so well'],
 ['bei Rückfragen richtig betonen', 'use the right melody when asking back']
],
culture: { t: "Musik und Museen", e: "Music and museums", p: [
 [
  ["Im Sommer gibt es in Deutschland viele Festivals.","In summer there are many festivals in Germany."],
  ["Sehr bekannt ist das Festival in Wacken, einem kleinen Dorf im Norden.","The festival in Wacken, a small village in the north, is very well known."],
  ["Dort wohnen ungefähr 2.000 Menschen.","About 2,000 people live there."],
  ["Im Sommer kommen ungefähr 85.000 Fans und hören Heavy Metal.","In summer about 85,000 fans come and listen to heavy metal."]
 ],
 [
  ["In Hamburg steht ein besonderes Konzerthaus, die Elbphilharmonie.","In Hamburg there is a special concert hall, the Elbphilharmonie."],
  ["Unten ist es alt und aus Stein, oben ist es neu und aus Glas.","The lower part is old and made of stone, the upper part is new and made of glass."],
  ["Du kannst auch ohne Konzertkarte nach oben fahren und den Hafen sehen.","You can also go up without a concert ticket and see the harbour."]
 ],
 [
  ["Gehst du gern ins Museum?","Do you like going to museums?"],
  ["Viele Museen in München kosten am Sonntag nur einen Euro.","Many museums in Munich cost only one euro on Sundays."],
  ["Einmal im Jahr ist in vielen Städten die Lange Nacht der Museen.","Once a year many cities have the Lange Nacht der Museen (long night of the museums)."],
  ["Dann sind die Museen bis nach Mitternacht offen.","Then the museums are open until after midnight."],
  ["Mit dem Studentenausweis sind auch Theater und Oper oft viel billiger.","With a student card, theatre and opera are often much cheaper too."],
  ["Frag an der Kasse: „Gibt es eine Ermäßigung?“","Ask at the ticket desk: “Is there a discount?”"]
 ]
] },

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
 { id:'k10-g1', title:'Was für ein …?', instr:'Ergänze die Endung oder wähle die richtige Frage.',
   
  items:[
    {t:'gap', q:'Was für ein___ Band ist das? – Eine Jazzband.', a:['e'], e:'*Band* is a die-word, so *ein* becomes *eine*: *Was für eine Band …?*', why:{'en':'*einen* goes with der-words. *Band* is a die-word, so it is *eine*.'}},
    {t:'gap', q:'Was für ein___ Film möchtest du sehen? – Eine Komödie.', a:['en'], e:'*Film* is a der-word, and you want to see it. So *ein* becomes *einen*.', why:{'e':'*eine* goes with die-words. *Film* is a der-word, so it is *einen*.', 'em':'*einem* comes after *mit*. You want to see the film, so it is *einen*.'}},
    {t:'mc', q:'___ Musik hörst du gern? – Rock und Pop.', o:['Was für','Was für einen','Welcher'], a:0, e:'You can’t count music, so you normally say it without *ein*: *Was für Musik …?*'},
    {t:'mc', q:'___ Konzert war das? – Ein Klavierkonzert.', o:['Welches','Was für ein','Was für einen'], a:1, e:'The answer is *Ein Klavierkonzert.* So the question asks about the type: *Was für ein Konzert …?*'},
    {t:'mc', q:'___ Karte nehmen Sie, die für 20 oder die für 30 Euro?', o:['Was für eine','Welcher','Welche'], a:2, e:'There are two tickets, and you take one of them. Which one? *Welche Karte …?*'},
    {t:'mc', q:'Was für ___ spielst du? – Gitarre und Klavier.', o:['Instrumente','ein Instrumente','einen Instrument'], a:0, e:'It is plural (more than one). Then there is no *ein*: *Was für Instrumente …?*'},
    {t:'order', w:'Was für einen Schauspieler suchen Sie', alt:['Was suchen Sie für einen Schauspieler'], e:'*Schauspieler* is a der-word, and you are looking for him: *einen Schauspieler*. Then comes the verb.'},
    {t:'order', w:'Was für ein Bild hängt in deinem Zimmer', alt:['Was hängt für ein Bild in deinem Zimmer','Was hängt in deinem Zimmer für ein Bild'], e:'*Bild* is a das-word, so you say *ein Bild*. Then comes the verb: *hängt*.'}
  ], more:[
    {t:'gap', q:'Was für ein___ Stimme hat der Sänger? – Eine tiefe.', a:['e'], e:'*Stimme* is a die-word, so *ein* becomes *eine*: *Was für eine Stimme …?*', why:{'en':'*einen* goes with der-words. *Stimme* is a die-word, so it is *eine*.'}},
    {t:'gap', q:'Was für ein___ Platz haben Sie? – Einen Stehplatz.', a:['en'], e:'*Platz* is a der-word, and you have it. So *ein* becomes *einen*.', why:{'er':'After *haben* you say *einen* with a der-word: *Ich habe einen Platz.*'}},
    {t:'mc', q:'___ Lied findest du besser, das erste oder das zweite?', o:['Was für ein','Welches','Welche'], a:1, e:'There are two songs, and you choose one of them. Which one? *Welches Lied …?*'},
    {t:'mc', q:'Was für Leute waren dort? – ___', o:['Die Leute.','Viele Studenten und Familien.','Ja, Leute.'], a:1, e:'*Was für Leute …?* asks what kind of people they were. *Studenten und Familien* is a good answer.'},
    {t:'order', w:'Was für Filme siehst du am liebsten', alt:['Was siehst du für Filme am liebsten','Was siehst du am liebsten für Filme'], e:'*Filme* is plural, so there is no *ein*. Then comes the verb: *siehst*.'}
  ]},
 { id:'k10-g2', title:'man, jemand, niemand, alles, etwas, nichts', instr:'Welches Wort passt?',
   
  items:[
    {t:'mc', q:'Es ist dunkel, und die Tür ist zu. Es ist ___ zu Hause.', o:['jemand','niemand','nichts'], a:1, e:'There is nobody at home: *niemand*. *nichts* means nothing and is for things.'},
    {t:'mc', q:'Ich habe Hunger! Hast du ___ zu essen?', o:['etwas','jemand','alle'], a:0, e:'You want something to eat. That is a thing: *etwas*. *jemand* means somebody.'},
    {t:'gap', q:'In Deutschland isst ___ gern Brot. (people in general)', a:['man'], e:'You mean people in general. In German you say *man*.', why:{'Mann':'*der Mann* is the man. For people in general you write *man*, small and with one n.', 'er':'*er* is one man that you know. For people in general you say *man*.'}},
    {t:'gap', q:'Es war so laut. Ich habe leider ___ verstanden. (nothing)', a:['nichts'], e:'You did not understand anything. That is a thing: *nichts* (nothing).', why:{'nicht':'*nicht* means not. Nothing is *nichts*, with an s.', 'niemand':'*niemand* means nobody and is for people. Nothing is *nichts*.'}},
    {t:'mc', q:'Welcher Satz ist richtig?', o:['Niemand hat nicht angerufen.','Niemand hat angerufen.','Niemand haben angerufen.'], a:1, e:'*niemand* (nobody) already says no. So you don’t add *nicht*. It is one person, so you say *hat*.'},
    {t:'mc', q:'Hier darf ___ nicht fotografieren.', o:['Mann','man','alle'], a:1, e:'You mean people in general. You write *man*, small and with one n.'},
    {t:'gap', q:'Hallo? Ist da ___? (somebody)', a:['jemand|wer'], e:'You ask for a person: *jemand* (somebody).', why:{'niemand':'*niemand* means nobody. Somebody is *jemand*.', 'etwas':'*etwas* is for things (something). For a person you say *jemand*.'}},
    {t:'order', w:'Niemand hat etwas gesehen', e:'*Niemand* (nobody) comes first, then the verb *hat*, then *etwas*. The past form goes to the end.'}
  ], more:[
    {t:'mc', q:'Der Koffer ist voll. Wir haben ___ eingepackt.', o:['man','alles','niemand'], a:1, e:'You packed all your things: *alles* (everything).'},
    {t:'mc', q:'Im Konzert haben ___ getanzt. Es war toll!', o:['alles','man','alle'], a:2, e:'All people danced: *alle* (everybody). *alles* is for things.'},
    {t:'gap', q:'Kann mir bitte ___ helfen? (somebody)', a:['jemand|wer|einer'], e:'You need a person: *jemand* (somebody).', why:{'etwas':'*etwas* is for things (something). For a person you say *jemand*.'}},
    {t:'mc', q:'Wenn man krank ist, ___ zu Hause bleiben.', o:['sollte man','sollte er','sollen man'], a:0, e:'You started with *man*, so you go on with *man*. The verb comes first: *sollte man*.'},
    {t:'gap', q:'Möchten Sie noch ___ trinken? – Nein danke, das ist alles.', a:['etwas|was'], e:'It is about a drink. That is a thing: *etwas* (something).', why:{'jemand':'*jemand* is for people (somebody). For a drink you say *etwas*.'}}
  ]},
 { id:'k10-g3', title:'Der Mann, der so gut tanzt', instr:'Ergänze der, die oder das. Oder ordne den Satz.',
   
  items:[
    {t:'gap', q:'Das ist der Sänger, ___ in Wien wohnt.', a:['der'], e:'*Sänger* is a der-word. So who is *der*: *der Sänger, der …*', why:{'wer':'*wer* is only for questions: *Wer singt?* After *der Sänger* you say *der*.', 'dass':'*dass* comes after verbs like *Ich weiß, dass …* After *der Sänger* you say *der*.'}},
    {t:'gap', q:'Kennst du die Schauspielerin, ___ in diesem Film spielt?', a:['die'], e:'*Schauspielerin* is a die-word. So who is *die*: *die Schauspielerin, die …*', why:{'der':'*der* goes with der-words. *Schauspielerin* is a die-word, so it is *die*.', 'wer':'*wer* is only for questions: *Wer spielt?* After *die Schauspielerin* you say *die*.'}},
    {t:'gap', q:'Das ist das Bild, ___ so viel Geld gekostet hat.', a:['das'], e:'*Bild* is a das-word. So which is *das*, with one s: *das Bild, das …*', why:{'dass':'*dass* with ss is another word: *Ich weiß, dass …* After *das Bild* you write *das*.', 'was':'After *das Bild* you say *das*: *das Bild, das …*'}},
    {t:'gap', q:'Die Leute, ___ vorne stehen, tanzen.', a:['die'], e:'*die Leute* is plural. So who is *die*: *die Leute, die …*', why:{'der':'*die Leute* is plural, so it is *die*.', 'den':'The people do something: they stand there. So it is *die*.'}},
    {t:'mc', q:'Welcher Satz ist richtig?', o:['Das ist die Band, die spielt heute.','Das ist die Band, die heute spielt.','Das ist die Band die spielt heute.'], a:1, e:'There is a comma before *die*, and the verb goes to the end: *die heute spielt*.'},
    {t:'mc', q:'Ein Künstler ist ein Mensch, ___', o:['der Kunst macht.','der macht Kunst.','wer Kunst macht.'], a:0, e:'*Mensch* is a der-word, so who is *der*. The verb goes to the end: *der Kunst macht*.'},
    {t:'order', pre:'Ich suche ein Hotel,', w:'das nicht zu teuer ist', e:'*Hotel* is a das-word, so which is *das*. The verb *ist* goes to the end.'},
    {t:'order', pre:'Das ist mein Freund,', w:'der drei Instrumente spielen kann', e:'*Freund* is a der-word, so who is *der*. *kann* changes with the person, so it is the very last word.'}
  ], more:[
    {t:'gap', q:'Wo ist die Karte, ___ hier auf dem Tisch war?', a:['die'], e:'*Karte* is a die-word. So which is *die*: *die Karte, die …*', why:{'der':'*der* goes with der-words. *Karte* is a die-word, so it is *die*.'}},
    {t:'gap', q:'Der Hund, ___ da im Hof bellt, heißt Bruno.', a:['der'], e:'*Hund* is a der-word. So which is *der*: *der Hund, der …*', why:{'das':'*das* goes with das-words. *Hund* is a der-word, so it is *der*.'}},
    {t:'gap', q:'Ich mag Lieder, ___ lustig sind.', a:['die'], e:'*Lieder* is plural. So which is *die*: *Lieder, die …*', why:{'das':'One song is *das Lied*. But *Lieder* is plural, so it is *die*.'}},
    {t:'mc', q:'Das Mädchen, ___ Klavier spielt, ist erst sechs.', o:['die','das','der'], a:1, e:'*Mädchen* is a das-word, also when it is a girl: *das Mädchen, das …*'},
    {t:'mc', q:'„Das ist der Mann. Er hat das Bild gestohlen.“ In einem Satz:', o:['Das ist der Mann, der hat das Bild gestohlen.','Das ist der Mann, der das Bild gestohlen hat.','Das ist der Mann, er das Bild gestohlen hat.'], a:1, e:'*Mann* is a der-word, so who is *der*. *hat* goes to the very end: *gestohlen hat*.'},
    {t:'order', pre:'Kennst du jemanden,', w:'der gut kochen kann', e:'After *jemand* you say *der*. *kann* changes with the person, so it is the very last word.'}
  ]}
],

hoeren: [
 { id:'k10-hb1', buch:{b:'KB', t:'Aufgabe 4a', note:'Kapitel 10, Telefonat: Kartenbestellung'}, title:'Hören 1: Zwei Karten, bitte!', sit:'Anna-Lena Jost ruft an und bestellt Karten für ein Konzert in Trier. Achte auf Datum und Preise.',
   items:[
    {t:'mc', q:'Wann ist das Konzert?', o:['am 22. Juni','am 26. Juni','am 12. Juli'], a:0},
    {t:'mc', q:'Wie viel kostet ein Sitzplatz ganz vorne?', o:['42,50 Euro','44 Euro','49,50 Euro'], a:2},
    {t:'mc', q:'Was für Karten nimmt sie?', o:['zwei Stehplätze','zwei Sitzplätze in der Mitte','einen Sitzplatz und einen Stehplatz'], a:0},
    {t:'mc', q:'Wie viel muss sie zusammen bezahlen?', o:['36 Euro','72 Euro','77 Euro'], a:2, e:'Two tickets for 36 euros each, and 5 euros extra (*Gebühr* = fee): that is 77 euros.'},
    {t:'tf', q:'Sie bezahlt mit Kreditkarte.', a:false, e:'She wants to pay by bank transfer (*überweisen*), so she gets a bill.'},
    {t:'mc', q:'Wann schickt man ihr die Karten?', o:['sofort','wenn das Geld da ist','erst am Tag vom Konzert'], a:1}
   ]},
 { id:'k10-hb2', buch:{b:'AB', t:'Übung 12a und b', note:'Kapitel 10, Gespräch in der Galerie'}, title:'Hören 2: Ist das Kunst?', sit:'Robert und eine Freundin sind in einer Galerie. Sie sprechen über die Bilder und haben nicht immer die gleiche Meinung.',
   items:[
    {t:'mc', q:'Wem gefällt das Bild mit der Frau und dem Kind besser?', o:['Robert','der Freundin','beiden gleich gut'], a:1},
    {t:'mc', q:'Was denkt Robert über die Video-Installation?', o:['Sie ist interessant, aber keine richtige Kunst.','Sie ist langweilig.','Sie ist sein Lieblingswerk.'], a:0},
    {t:'mc', q:'Was sagt Robert über das bunte Bild?', o:['Es ist zu teuer.','So etwas kann er auch malen.','Es passt in sein Wohnzimmer.'], a:1},
    {t:'tf', q:'Die Freundin findet, dass Robert sehr kreativ ist.', a:false, e:'It is the other way round. She says that he is not so creative.'},
    {t:'mc', q:'Was gefällt am Ende beiden?', o:['ein Foto von einem Berg','ein altes Gemälde','die Skulptur von einem Pferd'], a:2}
   ]},
 { id:'k10-hb3', opt:true, buch:{b:'KB', t:'Aufgabe 3a', note:'Kapitel 10, Musik im Auto'}, title:'Hören 3: Musik im Auto', sit:'Ein Paar fährt mit dem Auto und sucht einen guten Radiosender. Das ist gar nicht so einfach.',
   items:[
    {t:'mc', q:'Welche Musik stört beim Fahren?', o:['Rock','Klassik','Pop'], a:0},
    {t:'mc', q:'Wann hören sie lieber klassische Musik?', o:['am Morgen','am Abend','im Urlaub'], a:1},
    {t:'tf', q:'Jazz ist ihre Lieblingsmusik.', a:false, e:'They don’t like jazz: *Jazz gefällt nicht.*'},
    {t:'mc', q:'Wo sind die Konzerte im Juni?', o:['in Berlin','in Hamburg','in Trier'], a:2}
   ]},
 { id:'k10-hb4', opt:true, buch:{b:'AB', t:'Übung 2b', note:'Kapitel 10, drei Gespräche über Städte'}, title:'Prüfung üben: Drei Orte', sit:'Drei Personen erzählen von einem bekannten Bauwerk oder Ort. Wie finden sie ihn?',
   items:[
    {t:'mc', q:'Gespräch 1: Was macht Lars in Trier?', o:['Er arbeitet als Techniker bei einem Festival.','Er studiert Geschichte.','Er ist Schauspieler.'], a:0},
    {t:'mc', q:'Gespräch 2: Was sagt Tina über das Essen im Berliner Fernsehturm?', o:['Es war schlecht.','Es war gut, aber teuer.','Es war billig.'], a:1},
    {t:'tf', q:'Gespräch 2: Tina musste lange warten.', a:true},
    {t:'mc', q:'Gespräch 3: Welche Stadt gefällt Jens?', o:['Bremen','Kiel','Hamburg'], a:2},
    {t:'tf', q:'Gespräch 3: Die Elbphilharmonie war bei seinem letzten Besuch schon fertig.', a:false, e:'The concert hall was not finished yet: *Sie war noch nicht fertig.*'}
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
   text:'Dieb bringt Gitarre zurück. Köln: Jemand hat am Freitag die Gitarre von Straßenmusiker Tomasz W. (34) gestohlen, der seit Jahren vor dem Dom spielt. Im Internet gab es sofort viele Menschen, die ihm helfen wollten. Am Sonntag stand das Instrument wieder vor seiner Tür. Daneben lag ein Zettel: „Entschuldigung! Ich wusste nicht, dass du das bist. Deine Musik ist schön.“\n\nDas längste Lied der Stadt. Ulm: 312 Schülerinnen und Schüler haben am Samstag zwölf Stunden lang gesungen. Niemand durfte länger als fünf Minuten Pause machen. Mit dem Geld, das die Zuschauer gespendet haben, kauft die Schule ein neues Klavier. „Morgen spreche ich mit niemandem“, sagte eine müde Schülerin. „Ich habe keine Stimme mehr!“\n\nPutzmann räumt Kunst weg. Wien: In einem Museum hat ein neuer Mitarbeiter 40 leere Flaschen in den Müll geworfen. Leider waren die Flaschen ein Kunstwerk, das 15.000 Euro wert war. Die Künstlerin hat gelacht, als sie davon hörte: „Endlich reagiert jemand auf meine Kunst!“ Sie möchte das Werk nicht neu machen.\n\nStar fährt Straßenbahn. Zürich: Gestern Abend sang in der Linie 4 plötzlich ein Mann, der einen großen Hut und eine Sonnenbrille trug. Zuerst hat ihn niemand erkannt. Erst beim dritten Lied haben die Fahrgäste gemerkt, wer das war: ein bekannter Popsänger, der kein Taxi bekommen hat. Danach hat er allen Fahrgästen Karten für sein Konzert geschenkt.',
   gloss:[['der Dieb','thief'],['spenden','to donate'],['wert sein','to be worth'],['erkennen','to recognise'],['der Fahrgast','passenger'],['mit niemandem','with nobody (niemandem after mit)']],
   items:[
    {t:'mc', q:'Warum hat der Dieb die Gitarre zurückgebracht?', o:['Die Polizei hat ihn gefunden.','Er mag die Musik von Tomasz.','Die Gitarre war kaputt.'], a:1, e:'The note says: *Ich wusste nicht, dass du das bist. Deine Musik ist schön.* (I didn’t know that it was you. Your music is beautiful.)'},
    {t:'mc', q:'Was macht die Schule in Ulm mit dem Geld?', o:['Sie kauft ein Instrument.','Sie macht eine Reise.','Sie hilft kranken Kindern.'], a:0, e:'The text says: *Mit dem Geld … kauft die Schule ein neues Klavier.* (With the money the school is buying a new piano.)'},
    {t:'tf', q:'Der Mitarbeiter im Museum wusste, dass die Flaschen Kunst waren.', a:false, e:'He did not know it. He threw them away: *in den Müll geworfen* (thrown in the rubbish).'},
    {t:'mc', q:'Wie hat die Künstlerin reagiert?', o:['Sie war wütend.','Sie wollte 15.000 Euro.','Sie fand es lustig.'], a:2, e:'The text says: *Die Künstlerin hat gelacht, als sie davon hörte.* (The artist laughed when she heard about it.)'},
    {t:'mc', q:'Warum war der Sänger in der Straßenbahn?', o:['Er hat Werbung für sein Konzert gemacht.','Er hat kein Taxi gefunden.','Er hat kein Auto.'], a:1, e:'The text says: *… der kein Taxi bekommen hat* (who could not get a taxi).'},
    {t:'tf', q:'Die Fahrgäste haben den Sänger sofort erkannt.', a:false, e:'It took a while: *Erst beim dritten Lied haben die Fahrgäste gemerkt, wer das war.* (Only at the third song …)'}
   ]},
 { id:'k10-l2', title:'Lesen 2: Was ist los am Wochenende?', kind:'Veranstaltungen · Ingolstadt und Umgebung', instr:'Wie in der Goethe-Prüfung A2, Lesen Teil 4: Welche Anzeige passt zu wem? Wähle a, b, c, d oder „keine“.',
   text:'a) Lachen macht gesund! Die Komödie „Drei Männer im Aufzug“ im Kleinen Theater. Freitag und Samstag, 20 Uhr. Karten 18 Euro, für Studierende die Hälfte. Achtung: Freitag ausverkauft!\n\nb) Musik zum Mitmachen: Offene Probe vom Chor „Donaustimmen“. Wir suchen Menschen, die gern singen. Noten lesen ist nicht nötig. Jeden Sonntag, 17 Uhr, Gemeindehaus. Kostenlos, kommen Sie einfach vorbei!\n\nc) Rock am See: Fünf Bands, zwei Bühnen, ein langer Abend! Samstag ab 16 Uhr, nur bei gutem Wetter. Eintritt 25 Euro, Kinder unter 12 Jahren frei. Essen und Getränke gibt es vor Ort, bitte nichts mitbringen.\n\nd) Malen wie die Profis: Tageskurs für Anfänger im Museum für Moderne Kunst. Sonntag, 10 bis 16 Uhr. Farben und Papier sind im Preis (35 Euro) enthalten. Anmeldung bis Donnerstag unter kurs@museum-beispiel.de.',
   gloss:[['die Hälfte','half'],['die Probe','rehearsal'],['die Noten (Pl.)','sheet music'],['vor Ort','on site'],['enthalten','included']],
   items:[
    {t:'mc', q:'Lena möchte singen, aber sie hat das nie gelernt und möchte nichts bezahlen.', o:['a','b','c','d','keine'], a:1, e:'Ad b: *Noten lesen ist nicht nötig* (you don’t need to read music), and it is *kostenlos* (free).'},
    {t:'mc', q:'Familie Okafor möchte mit den Kindern (6 und 9) am Samstagnachmittag Musik hören.', o:['a','b','c','d','keine'], a:2, e:'Ad c starts on Saturday at 4 pm, and children under 12 are free: *Kinder unter 12 Jahren frei*.'},
    {t:'mc', q:'Anil möchte am Freitagabend etwas Lustiges im Theater sehen.', o:['a','b','c','d','keine'], a:4, e:'The comedy in ad a would be right, but: *Freitag ausverkauft!* (Sold out on Friday!) So no ad fits.'},
    {t:'mc', q:'Frau Berger möchte am Sonntag etwas Kreatives lernen. Sie hat keine Farben.', o:['a','b','c','d','keine'], a:3, e:'Ad d is on Sunday, for beginners, and paints and paper are included: *Farben und Papier sind im Preis enthalten*.'},
    {t:'mc', q:'Mira ist Studentin, hat am Samstagabend frei und möchte weniger als 10 Euro bezahlen.', o:['a','b','c','d','keine'], a:0, e:'Ad a is on Saturday evening. Students pay half: *für Studierende die Hälfte*. That is 9 euros.'},
    {t:'tf', q:'Bei „Rock am See“ darf man sein eigenes Essen mitbringen.', a:false, e:'The ad says: *Bitte nichts mitbringen.* (Please don’t bring anything.)'}
   ]}
],

schreiben: [
 { id:'k10-w1', chk:[[',\\s+(der|die|das)\\s[^.!?,]+','g',1,'A sentence with who or that (…, der / die / das …)'],['(Band|Sänger|Musiker|Gruppe|Rapper|Orchester|Chor)','i',1,'Who you introduce'],['(weil|denn|gefällt|gefallen|mag|liebe|finde)','gi',2,'Your opinion and a reason']], title:'Schreiben 1: Meine Lieblingsband', min:40,
   task:'Stell in einem Musikforum deine Lieblingsband oder deine Lieblingssängerin vor (50 bis 70 Wörter).',
   points:['Wer ist das? Woher kommt er/sie?','Was für Musik machen sie?','Warum gefällt dir die Musik? Benutze einen Satz mit „…, der“ oder „…, die“.','Hast du sie schon live gesehen?'],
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
 { id:'k10-s2', opt:true, t:'cards', title:'Partner-Spiel: Wer oder was ist das?', sit:'Zieh eine Karte und erklär das Wort, aber sag es nicht: „Das ist eine Person, die …“ Dein Partner rät. Dann tauscht ihr.', theme:'Thema: Wörter erklären',
   words:['Sängerin','Museum','Fan','Gitarre','Schauspieler','Kino','Künstlerin','Eintrittskarte','Klavier','Nachbar','Komödie','Verkäufer'],
   model:[['Das ist eine Frau, die auf der Bühne singt.','Eine Sängerin!'],['Das ist ein Haus, das viele alte Bilder hat.','Ein Museum!'],['Das ist ein Mensch, der eine Band oder einen Verein sehr mag.','Ein Fan!'],['Das ist ein Film, der sehr lustig ist.','Eine Komödie!']] },
 { id:'k10-s3', t:'role', title:'Rollenspiel: An der Konzertkasse', sit:'Person A möchte zwei Karten für ein Konzert kaufen. Person B arbeitet an der Kasse. Der erste Wunsch ist leider ausverkauft.',
   a:{ who:'Kunde / Kundin', tasks:['Sag, für welches Konzert du Karten möchtest.','Frag nach Preisen und Plätzen.','Frag nach einer Ermäßigung.','Entscheide dich und sag, wie du bezahlst.'] },
   b:{ who:'Mitarbeiter/in an der Kasse', tasks:['Sag, dass die Sitzplätze ausverkauft sind.','Biete Stehplätze oder einen anderen Tag an.','Nenn den Preis und die Ermäßigung.','Gib die Karten und wünsch viel Spaß.'] },
   phrases:['Ich hätte gern zwei Karten für …','Was für Plätze gibt es noch?','Die Sitzplätze sind leider ausverkauft.','Es gibt aber noch …','Gibt es eine Ermäßigung?','Haben Sie einen Studentenausweis?','Kann ich mit Karte bezahlen?','Viel Spaß beim Konzert!'],
   model:[{s:'A', t:'Guten Tag, ich hätte gern zwei Karten für das Konzert am Freitag.'},{s:'B', t:'Was für Plätze möchten Sie? Die Sitzplätze sind leider ausverkauft.'},{s:'A', t:'Schade. Was gibt es denn noch?'},{s:'B', t:'Es gibt noch Stehplätze für 32 Euro. Oder Sie kommen am Samstag, da haben wir noch Sitzplätze.'},{s:'A', t:'Am Samstag muss ich leider arbeiten. Dann nehme ich zwei Stehplätze. Gibt es eine Ermäßigung für Studierende?'},{s:'B', t:'Ja, mit Studentenausweis kostet eine Karte nur 25 Euro.'},{s:'A', t:'Super, hier sind unsere Ausweise. Kann ich mit Karte bezahlen?'},{s:'B', t:'Natürlich. Das macht 50 Euro. Hier sind Ihre Karten, viel Spaß beim Konzert!'}] },
 { id:'k10-s4', t:'talk', title:'Monolog: Musik in meinem Leben', sit:'Wie Goethe A2, Sprechen Teil 2: Erzähl deinem Partner von dir und der Musik (1 bis 2 Minuten).',
   points:['Was für Musik hörst du? Wann und wo?','Spielst du ein Instrument oder singst du?','Welches Konzert hast du besucht?','Welches Lied macht dir gute Laune?','Was für Musik hört man in deiner Heimat?'],
   model:'Musik ist für mich sehr wichtig. Ich höre jeden Tag Musik, meistens im Bus oder beim Kochen. Am liebsten höre ich Pop und Lieder aus Bollywood-Filmen. Ein Instrument spiele ich leider nicht, aber ich singe gern, wenn niemand zu Hause ist! Letztes Jahr war ich mit Freunden auf einem Festival in München. Es hat geregnet, trotzdem haben alle getanzt. In meiner Heimat gibt es viele Lieder, die man bei Hochzeiten singt. Dann singen alle mit, auch die Großeltern. Wenn ich diese Lieder höre, habe ich ein bisschen Heimweh, aber auch gute Laune.' }
],

aussprache: { id:'k10-aus', title:'Rückfragen',
  groups:[ {label:'Stimme nach oben ↗', words:['Wie bitte?','Kommst du mit?','Wirklich?','WANN?','WER?','WO?']},
           {label:'Stimme nach unten ↘', words:['Ich komme mit.','Wo wohnst du?','Um acht Uhr.','Aus Wien.','Bis morgen.','Das ist Lena.']} ],
  tongue:'Wer weiß, wann wir wieder wissen, was Werner wirklich will?',
  instr:'Geht die Stimme am Ende nach oben oder nach unten? Sprich den Satz dann laut.',
  items:[
   {t:'mc', q:'Kommst du heute Abend mit?', o:['nach oben ↗','nach unten ↘'], a:0, e:'You can answer with yes or no. Then your voice goes up.'},
   {t:'mc', q:'Das Konzert beginnt um acht.', o:['nach oben ↗','nach unten ↘'], a:1, e:'This is a normal sentence and no question. Then your voice goes down.'},
   {t:'mc', q:'„Er heißt Xaver.“ – „WIE heißt er?“', o:['nach oben ↗','nach unten ↘'], a:0, e:'You did not hear the name, so you ask again. Then your voice goes up.'},
   {t:'mc', q:'Wo wohnst du? (normale Frage)', o:['nach oben ↗','nach unten ↘'], a:1, e:'This is a normal question with *Wo*. Then your voice goes down.'},
   {t:'mc', q:'Gibt es noch Karten?', o:['nach oben ↗','nach unten ↘'], a:0, e:'You can answer with yes or no. Then your voice goes up.'},
   {t:'mc', q:'„Die Karte kostet 90 Euro.“ – „WIE VIEL kostet sie?“', o:['nach oben ↗','nach unten ↘'], a:0, e:'You did not hear the price, so you ask again. Then your voice goes up.'},
   {t:'mc', q:'Du hast die Uhrzeit nicht gehört und fragst: „Wann kommt sie?“ Welches Wort ist am lautesten?', o:['Wann','kommt','sie'], a:0, e:'You did not hear the time, so you say *Wann* the loudest.'},
   {t:'mc', q:'Ich nehme zwei Stehplätze.', o:['nach oben ↗','nach unten ↘'], a:1, e:'This is a normal sentence and no question. Then your voice goes down.'}
  ]},

test: { id:'k10-test', items:[
 {t:'mc', q:'Es gibt keine Karten mehr. Das Konzert ist ___.', o:['ausverkauft','berühmt','kostenlos'], a:0, e:'There are no more tickets: *ausverkauft* (sold out). *kostenlos* means free.', ea:'There are no more tickets. The concert is sold out.'},
 {t:'gap', q:'Gibt es eine ___ für Studierende? (Er…)', a:['Ermäßigung'], e:'*eine Ermäßigung* is a lower price, for example for students or children.', ea:'Is there a discount for students?'},
 {t:'mc', q:'Welches Wort passt nicht?', o:['Klavier','Gitarre','Schlagzeug','Bühne'], a:3, e:'*Klavier* (piano), *Gitarre* and *Schlagzeug* (drums) are instruments. *Bühne* is the stage.', ea:'Which word does not fit? piano, guitar, drums, stage'},
 {t:'mc', q:'Vorne im Bild sitzt ein Hund. Er ist im ___.', o:['Hintergrund','Vordergrund','Publikum'], a:1, e:'*vorne* means at the front: *im Vordergrund*. At the back is *im Hintergrund*.', ea:'At the front of the picture there is a dog. It is in the foreground.'},
 {t:'gap', q:'Das Festival ___ im August statt. (stattfinden)', a:['findet'], e:'*stattfinden* (to take place) has two parts. *statt* is at the end already, so you need *findet*.', why:{'stattfindet':'*statt* is at the end of the sentence already. So you only need *findet*.'}, ea:'The festival takes place in August.'},
 {t:'mc', q:'Wer hat dieses Bild ___?', o:['gesungen','berichtet','gemalt'], a:2, e:'You paint a picture: *ein Bild malen*. The past form is *gemalt*.', ea:'Who painted this picture?'},
 {t:'mc', q:'Was für ___ Film ist das? – Eine Komödie.', o:['ein','einen','eine'], a:0, e:'The film is just there (*ist*), so *ein* does not change: *Was für ein Film ist das?*', ea:'What kind of film is that? A comedy.'},
 {t:'mc', q:'Was für ___ Pullover suchen Sie?', o:['ein','einen','einem'], a:1, e:'*Pullover* is a der-word, and you are looking for it. So *ein* becomes *einen*.', ea:'What kind of jumper are you looking for?'},
 {t:'mc', q:'___ Musik mögt ihr?', o:['Was für','Was für einen','Welcher'], a:0, e:'You can’t count music, so you normally say it without *ein*: *Was für Musik …?*', ea:'What kind of music do you like?'},
 {t:'gap', q:'Psst! Das darf ___ wissen. (nie…)', a:['niemand|keiner'], e:'It is a secret, so nobody may know it: *niemand*.', why:{'nichts':'*nichts* is for things (nothing). For people you say *niemand*.', 'jemand':'*jemand* means somebody. Nobody is *niemand*.'}, ea:'Shh! Nobody must know that.'},
 {t:'mc', q:'Wie sagt ___ das auf Deutsch?', o:['Mann','man','jemand man'], a:1, e:'You mean people in general. You write *man*, small and with one n.', ea:'How do you say that in German?'},
 {t:'gap', q:'Ich habe ___ für dich! (et…)', a:['etwas|was'], e:'You have a thing for your friend: *etwas* (something).', why:{'jemand':'*jemand* is for people (somebody). For a thing you say *etwas*.'}, ea:'I have something for you!'},
 {t:'mc', q:'Welcher Satz ist richtig?', o:['Ich habe nichts nicht gesehen.','Ich habe nichts gesehen.','Ich habe kein nichts gesehen.'], a:1, e:'*nichts* (nothing) already says no. So you don’t add *nicht* or *kein*.', ea:'I didn’t see anything.'},
 {t:'gap', q:'Das ist der Mann, ___ mir geholfen hat.', a:['der'], e:'*Mann* is a der-word. So who is *der*: *der Mann, der …*', why:{'wer':'*wer* is only for questions: *Wer hilft mir?* After *der Mann* you say *der*.', 'den':'The man does something: he helped you. So it is *der*.'}, ea:'That is the man who helped me.'},
 {t:'gap', q:'Ich suche eine Wohnung, ___ nicht so teuer ist.', a:['die'], e:'*Wohnung* is a die-word. So which is *die*: *eine Wohnung, die …*', why:{'der':'*der* goes with der-words. *Wohnung* is a die-word, so it is *die*.', 'das':'*das* goes with das-words. *Wohnung* is a die-word, so it is *die*.'}, ea:'I am looking for a flat that is not so expensive.'},
 {t:'mc', q:'Das ist das Lied, ___', o:['das mir gefällt.','das gefällt mir.','dass mir gefällt.'], a:0, e:'*Lied* is a das-word, so which is *das*, with one s. The verb goes to the end: *das mir gefällt*.', ea:'That is the song that I like.'},
 {t:'order', pre:'Das sind die Leute,', w:'die neben uns wohnen', e:'*die Leute* is plural, so who is *die*. The verb *wohnen* goes to the end.', ea:'Those are the people who live next to us.'},
 {t:'order', w:'Der Mann, der dort steht, ist Schauspieler', e:'*der dort steht* comes right after *der Mann*, with a comma before it and a comma after it.', ea:'The man who is standing there is an actor.'},
 {t:'mc', q:'Was ist die „Lange Nacht der Museen“?', o:['Die Museen sind bis nach Mitternacht offen.','Man schläft im Museum.','Ein Film über Museen.'], a:0, e:'On one evening in the year many museums are open until late at night, and you can visit all of them with one ticket.', ea:'What is the “Lange Nacht der Museen”? The museums are open until after midnight.'},
 {t:'mc', q:'„Er kommt um neun.“ – „WANN kommt er?“ Die Stimme geht am Ende …', o:['nach unten','nach oben','gar nicht'], a:1, e:'You did not hear it, so you ask again. Then your voice goes up: *nach oben*.', ea:'He is coming at nine. WHEN is he coming? At the end the voice goes up.'}
]}
};

window.KAP[10].core = ['k10-001','k10-002','k10-003','k10-004','k10-005','k10-006','k10-007','k10-008','k10-012','k10-013',
  'k10-015','k10-016','k10-017','k10-018','k10-021','k10-022','k10-023','k10-025','k10-026','k10-027','k10-028','k10-030',
  'k10-034','k10-036','k10-038','k10-039','k10-040','k10-041','k10-043','k10-044','k10-045','k10-046','k10-047','k10-048','k10-050',
  'k10-051','k10-052','k10-053','k10-054','k10-055'];
