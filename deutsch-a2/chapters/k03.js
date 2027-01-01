/* Kapitel 3: Medien im Alltag. Original material written for this site. */
(window.KAP = window.KAP || {})[3] = {
n: 3, title: 'Medien im Alltag', en: 'Media in everyday life', hours: 10,
intro: "Handy, Laptop, Fernseher: Was benutzt du jeden Tag? In diesem Kapitel vergleichst du Geräte und Filme und sagst deine Meinung. Du schreibst auch einen Kommentar im Internet.",
goals: [
 ['sagen, welche Medien ich benutze und wie oft', 'say which media I use and how often'],
 ['Geräte vergleichen: Das Tablet ist leichter als …', 'compare devices: the tablet is lighter than …'],
 ['sagen, was gleich ist: genauso … wie', 'say what is the same: just as … as'],
 ['sagen, was am besten oder am wichtigsten ist', 'say what is best or most important'],
 ['Vorteile und Nachteile nennen', 'name advantages and disadvantages'],
 ['meine Meinung sagen: Ich finde, dass …', 'give my opinion: I think that …'],
 ['über Filme und Serien sprechen', 'talk about films and series'],
 ['einen Kommentar in einem Forum schreiben', 'write a comment in a forum'],
 ['b und w richtig aussprechen', 'pronounce b and w correctly']
],
culture: { t: "Im Kino in Deutschland", e: "At the cinema in Germany", p: [
 [
  ["Im Kino sprechen die Stars aus Hollywood Deutsch.","In the cinema the stars from Hollywood speak German."],
  ["Das sind aber deutsche Schauspieler.","But these are German actors."],
  ["Sie sprechen den Text für die Stars.","They speak the lines for the stars."],
  ["Du möchtest den Film auf Englisch sehen?","You want to see the film in English?"],
  ["Dann such im Programm nach „OV“.","Then look for “OV” (original version) in the programme."],
  ["„OmU“ heißt: Original mit deutschen Untertiteln.","“OmU” means: original with German subtitles."]
 ],
 [
  ["In vielen Kinos ist ein Tag in der Woche billiger.","In many cinemas one day of the week is cheaper."],
  ["Das ist der Kinotag.","That is the Kinotag (cinema day)."],
  ["Zeig auch deinen Studentenausweis, dann bezahlst du oft weniger.","Show your student card too, then you often pay less."],
  ["Vor dem Film kommt lange Werbung, oft 15 bis 20 Minuten.","Before the film there are long adverts, often 15 to 20 minutes."]
 ],
 [
  ["Ein Tipp für zu Hause: Sieh deutsche Filme mit deutschen Untertiteln.","A tip for home: watch German films with German subtitles."],
  ["So hörst und liest du die Wörter zusammen.","That way you hear and read the words together."]
 ]
] },

vocab: [
 // Medien und Geräte
 {id:'k3-001', de:'das Medium', pl:'die Medien', en:'medium; (pl.) media', ex:'Welches Medium benutzt du am meisten?', g:'Medien und Geräte'},
 {id:'k3-002', de:'das Gerät', pl:'die Geräte', en:'device, appliance', ex:'Ohne welches Gerät kannst du nicht leben?', g:'Medien und Geräte'},
 {id:'k3-003', de:'das Smartphone', pl:'die Smartphones', en:'smartphone', ex:'Mit dem Smartphone kann ich fast alles machen.', g:'Medien und Geräte'},
 {id:'k3-004', de:'das Handy', pl:'die Handys', en:'mobile phone', ex:'Mein Handy ist schon fünf Jahre alt.', g:'Medien und Geräte'},
 {id:'k3-005', de:'das Tablet', pl:'die Tablets', en:'tablet', ex:'Auf dem Tablet lese ich abends die Nachrichten.', g:'Medien und Geräte'},
 {id:'k3-006', de:'der Laptop', pl:'die Laptops', en:'laptop', ex:'Für die Uni brauche ich einen Laptop.', g:'Medien und Geräte'},
 {id:'k3-007', de:'der Bildschirm', pl:'die Bildschirme', en:'screen', ex:'Der Bildschirm ist größer als beim Tablet.', g:'Medien und Geräte'},
 {id:'k3-008', de:'der Fernseher', pl:'die Fernseher', en:'TV set', ex:'Bei meinen Eltern läuft der Fernseher den ganzen Abend.', g:'Medien und Geräte'},
 {id:'k3-009', de:'das Radio', pl:'die Radios', en:'radio', ex:'Im Auto höre ich immer Radio.', g:'Medien und Geräte'},
 {id:'k3-010', de:'die Zeitung', pl:'die Zeitungen', en:'newspaper', ex:'Liest du noch eine Zeitung aus Papier?', g:'Medien und Geräte'},
 {id:'k3-011', de:'die Zeitschrift', pl:'die Zeitschriften', en:'magazine', ex:'Beim Arzt lese ich immer Zeitschriften.', g:'Medien und Geräte'},
 {id:'k3-012', de:'das E-Book', pl:'die E-Books', en:'e-book', ex:'Ein E-Book ist leichter als zehn Bücher.', g:'Medien und Geräte'},
 {id:'k3-013', de:'die Spielekonsole', pl:'die Spielekonsolen', en:'games console', ex:'Mein kleiner Bruder spielt jeden Tag mit der Spielekonsole.', g:'Medien und Geräte'},
 {id:'k3-014', de:'der Kopfhörer', pl:'die Kopfhörer', en:'headphones', ex:'Im Zug höre ich mit Kopfhörern Musik.', g:'Medien und Geräte'},
 {id:'k3-015', de:'der Akku', pl:'die Akkus', en:'battery (rechargeable)', ex:'Mein Akku ist leer!', g:'Medien und Geräte'},
 {id:'k3-016', de:'das Ladegerät', pl:'die Ladegeräte', en:'charger', ex:'Hast du ein Ladegerät für mich?', g:'Medien und Geräte'},
 {id:'k3-017', de:'die App', pl:'die Apps', en:'app', ex:'Mit dieser App lerne ich Deutsch.', g:'Medien und Geräte'},
 {id:'k3-018', de:'das Internet', en:'internet', ex:'Ohne Internet geht heute fast nichts.', g:'Medien und Geräte'},
 {id:'k3-019', de:'das WLAN', en:'Wi-Fi', ex:'Gibt es hier WLAN?', g:'Medien und Geräte'},
 {id:'k3-020', de:'das Passwort', pl:'die Passwörter', en:'password', ex:'Wie ist das Passwort für das WLAN?', g:'Medien und Geräte'},
 // Mit Medien
 {id:'k3-021', de:'benutzen', f:'hat benutzt', en:'to use', ex:'Wie oft benutzt du dein Handy?', g:'Mit Medien'},
 {id:'k3-022', de:'surfen', f:'hat gesurft', en:'to surf (the internet)', ex:'Abends surfe ich oft im Internet.', g:'Mit Medien'},
 {id:'k3-023', de:'herunterladen', f:'er lädt herunter, hat heruntergeladen', en:'to download', ex:'Ich habe ein paar Songs heruntergeladen.', g:'Mit Medien'},
 {id:'k3-024', de:'hochladen', f:'er lädt hoch, hat hochgeladen', en:'to upload', ex:'Sie lädt jeden Tag Fotos hoch.', g:'Mit Medien'},
 {id:'k3-025', de:'posten', f:'hat gepostet', en:'to post (online)', ex:'Er postet viele Fotos von seinem Essen.', g:'Mit Medien'},
 {id:'k3-026', de:'chatten', f:'hat gechattet', en:'to chat (online)', ex:'Ich chatte jeden Abend mit meiner Familie in Nepal.', g:'Mit Medien'},
 {id:'k3-027', de:'checken', f:'hat gecheckt', en:'to check', ex:'Morgens checke ich zuerst meine E-Mails.', g:'Mit Medien'},
 {id:'k3-028', de:'speichern', f:'hat gespeichert', en:'to save (a file)', ex:'Hast du die Datei gespeichert?', g:'Mit Medien'},
 {id:'k3-029', de:'ausdrucken', f:'hat ausgedruckt', en:'to print (out)', ex:'Kannst du mir das Ticket ausdrucken?', g:'Mit Medien'},
 {id:'k3-030', de:'anrufen', f:'er ruft an, hat angerufen', en:'to call (on the phone)', ex:'Ich rufe dich heute Abend an.', g:'Mit Medien'},
 {id:'k3-031', de:'die Nachricht', pl:'die Nachrichten', en:'message; (pl.) the news', ex:'Hast du meine Nachricht bekommen?', g:'Mit Medien'},
 {id:'k3-032', de:'die Sprachnachricht', pl:'die Sprachnachrichten', en:'voice message', ex:'Meine Mutter schickt mir lieber Sprachnachrichten.', g:'Mit Medien'},
 {id:'k3-033', de:'fernsehen', f:'er sieht fern, hat ferngesehen', en:'to watch TV', ex:'Früher habe ich viel ferngesehen.', g:'Mit Medien'},
 {id:'k3-034', de:'streamen', f:'hat gestreamt', en:'to stream', ex:'Filme streamen wir meistens.', g:'Mit Medien'},
 {id:'k3-035', de:'online', en:'online', ex:'Bist du gerade online?', g:'Mit Medien'},
 {id:'k3-036', de:'der Beitrag', pl:'die Beiträge', en:'post, contribution', ex:'Hast du meinen Beitrag im Forum gelesen?', g:'Mit Medien'},
 {id:'k3-037', de:'der Kommentar', pl:'die Kommentare', en:'comment', ex:'Unter dem Video gibt es viele Kommentare.', g:'Mit Medien'},
 {id:'k3-038', de:'die Werbung', en:'advertising, ads', ex:'Im Internet gibt es zu viel Werbung.', g:'Mit Medien'},
 // Film und Kino
 {id:'k3-039', de:'der Film', pl:'die Filme', en:'film, movie', ex:'Der Film läuft um acht Uhr.', g:'Film und Kino'},
 {id:'k3-040', de:'das Kino', pl:'die Kinos', en:'cinema', ex:'Gehen wir am Samstag ins Kino?', g:'Film und Kino'},
 {id:'k3-041', de:'die Kinokarte', pl:'die Kinokarten', en:'cinema ticket', ex:'Ich habe die Kinokarten online gekauft.', g:'Film und Kino'},
 {id:'k3-042', de:'der Schauspieler', pl:'die Schauspieler', en:'actor', ex:'Wer ist dein Lieblingsschauspieler?', g:'Film und Kino'},
 {id:'k3-043', de:'die Schauspielerin', pl:'die Schauspielerinnen', en:'actress', ex:'Die Schauspielerin kommt aus Österreich.', g:'Film und Kino'},
 {id:'k3-044', de:'der Regisseur', pl:'die Regisseure', en:'film director', ex:'Der Regisseur hat schon viele Preise gewonnen.', g:'Film und Kino'},
 {id:'k3-045', de:'die Komödie', pl:'die Komödien', en:'comedy', ex:'Am liebsten sehe ich Komödien.', g:'Film und Kino'},
 {id:'k3-046', de:'der Krimi', pl:'die Krimis', en:'crime film / novel', ex:'Am Sonntag sehen wir immer einen Krimi.', g:'Film und Kino'},
 {id:'k3-047', de:'der Liebesfilm', pl:'die Liebesfilme', en:'romantic film', ex:'Liebesfilme finde ich oft langweilig.', g:'Film und Kino'},
 {id:'k3-048', de:'der Actionfilm', pl:'die Actionfilme', en:'action film', ex:'Mein Bruder mag nur Actionfilme.', g:'Film und Kino'},
 {id:'k3-049', de:'die Serie', pl:'die Serien', en:'series', ex:'Welche Serie schaust du gerade?', g:'Film und Kino'},
 {id:'k3-050', de:'der Untertitel', pl:'die Untertitel', en:'subtitle', ex:'Ich sehe Filme mit deutschen Untertiteln.', g:'Film und Kino'},
 {id:'k3-051', de:'spannend', en:'exciting, gripping', ex:'Der Film war bis zum Ende spannend.', g:'Film und Kino'},
 {id:'k3-052', de:'langweilig', en:'boring', ex:'Die Serie war leider langweilig.', g:'Film und Kino'},
 {id:'k3-053', de:'lustig', en:'funny', ex:'Die Komödie war sehr lustig.', g:'Film und Kino'},
 {id:'k3-054', de:'traurig', en:'sad', ex:'Das Ende war so traurig.', g:'Film und Kino'},
 {id:'k3-055', de:'das Ende', en:'end, ending', ex:'Das Ende war eine Überraschung.', g:'Film und Kino'},
 // Meinung und Vergleich
 {id:'k3-056', de:'der Vorteil', pl:'die Vorteile', en:'advantage', ex:'Ein Vorteil ist, dass das Tablet leicht ist.', g:'Meinung und Vergleich'},
 {id:'k3-057', de:'der Nachteil', pl:'die Nachteile', en:'disadvantage', ex:'Ein Nachteil ist der Preis.', g:'Meinung und Vergleich'},
 {id:'k3-058', de:'praktisch', en:'practical, handy', ex:'Ein Smartphone ist sehr praktisch.', g:'Meinung und Vergleich'},
 {id:'k3-059', de:'bequem', en:'convenient, comfortable', ex:'Filme streamen ist bequemer als ins Kino gehen.', g:'Meinung und Vergleich'},
 {id:'k3-060', de:'billig', en:'cheap', ex:'Am Dienstag sind die Karten billiger.', g:'Meinung und Vergleich'},
 {id:'k3-061', de:'teuer', en:'expensive (teurer, am teuersten)', ex:'Das Smartphone ist viel teurer als das Handy.', g:'Meinung und Vergleich'},
 {id:'k3-062', de:'schnell', en:'fast', ex:'Das WLAN hier ist nicht sehr schnell.', g:'Meinung und Vergleich'},
 {id:'k3-063', de:'wichtig', en:'important', ex:'Was ist für dich am wichtigsten?', g:'Meinung und Vergleich'},
 {id:'k3-064', de:'die Meinung', pl:'die Meinungen', en:'opinion', ex:'Meiner Meinung nach ist das zu teuer.', g:'Meinung und Vergleich'},
 {id:'k3-065', de:'finden', f:'hat gefunden', en:'to find; to think (opinion: Ich finde …)', ex:'Ich finde, dass Tablets sehr praktisch sind.', g:'Meinung und Vergleich'},
 {id:'k3-066', de:'glauben', f:'hat geglaubt', en:'to believe, to think (not sure)', ex:'Ich glaube, dass der Film um acht beginnt.', g:'Meinung und Vergleich'},
 {id:'k3-067', de:'meinen', f:'hat gemeint', en:'to mean; to think (be of the opinion)', ex:'Was meinst du? Laptop oder Tablet?', g:'Meinung und Vergleich'},
 {id:'k3-068', de:'recht haben', f:'er hat recht, hat recht gehabt', en:'to be right', ex:'Da hast du recht.', g:'Meinung und Vergleich'},
 {id:'k3-069', de:'genauso … wie', en:'just as … as', ex:'Der Fernseher ist genauso wichtig wie der Computer.', g:'Meinung und Vergleich'},
 {id:'k3-070', de:'lieber', en:'rather, preferably (gern, lieber, am liebsten)', ex:'Ich lese lieber Bücher als E-Books.', g:'Meinung und Vergleich'},
 {id:'k3-071', de:'öfter', en:'more often', ex:'Ich sehe öfter Filme im Internet als im Fernsehen.', g:'Meinung und Vergleich'}
],

grammar: [
 { id:'k3-g1', title:'schneller als, genauso schnell wie', instr:'Vergleiche. Ergänze das Wort in Klammern oder „als“ / „wie“.',
   
  items:[
    {t:'gap', q:'Ein Tablet ist ___ als ein Laptop. (leicht)', a:['leichter'], e:'To compare two things you add *‑er* to the word: *leichter* (lighter). Then you say *als*.'},
    {t:'gap', q:'Mein neues Handy ist viel ___ als mein altes. (gut)', a:['besser'], e:'*gut* is special. good, better: *gut*, *besser*.'},
    {t:'gap', q:'Ein Smartphone ist ___ als ein normales Handy. (teuer)', a:['teurer'], e:'To compare you add *‑er*. *teuer* loses one e: *teurer* (more expensive).'},
    {t:'gap', q:'Meine Schwester ist zwei Jahre ___ als ich. (alt)', a:['älter'], e:'To compare you add *‑er*. *alt* also gets two dots: *älter* (older).'},
    {t:'mc', q:'Der Fernseher ist genauso wichtig ___ der Computer.', o:['als','wie','dann'], a:1, e:'Both are the same. After *genauso* you always say *wie*: *genauso wichtig wie* (just as important as).'},
    {t:'mc', q:'Filme aus dem Internet sind praktischer ___ DVDs.', o:['als','wie'], a:0, e:'*praktischer* ends in *‑er*. After that you always say *als* (than).'},
    {t:'gap', q:'Ich lese ___ E-Books als Bücher aus Papier. (gern)', a:['lieber'], e:'*gern* is special. You like one thing more than the other: *lieber* (rather).'},
    {t:'order', w:'Im Internet sehe ich öfter Filme als im Fernsehen', alt:['Im Internet sehe ich Filme öfter als im Fernsehen'], e:'First the verb (*sehe*), then *ich*. *als im Fernsehen* (than on TV) comes last.'}
  ], more:[
    {t:'gap', q:'Heute ist es ___ als gestern. (kalt)', a:['kälter'], e:'To compare you add *‑er*. *kalt* also gets two dots: *kälter* (colder).'},
    {t:'gap', q:'Beim Laptop ist der Bildschirm ___ als beim Handy. (groß)', a:['größer'], e:'To compare you add *‑er*. *groß* also gets two dots: *größer* (bigger).'},
    {t:'mc', q:'Mein Bruder spielt nicht so viel ___ ich.', o:['als','wie'], a:1, e:'After *so* and *nicht so* you always say *wie*: *nicht so viel wie* (not as much as).'},
    {t:'gap', q:'Im Internet findet man ___ Informationen als in der Zeitung. (viel)', a:['mehr'], e:'*viel* is special. much, more: *viel*, *mehr*.'},
    {t:'mc', q:'München hat viele ___ Häuser.', o:['hoche','hohe','höhe'], a:1, e:'*hoch* (high) loses the c before a noun: *hohe Häuser*.'}
  ]},
 { id:'k3-g2', title:'am schnellsten, der beste …', instr:'Ergänze: am schnellsten, am besten …',
   
  items:[
    {t:'gap', q:'Von allen Geräten ist mein Smartphone ___. (wichtig)', a:['am wichtigsten|das wichtigste'], e:'It is the most important one. There is no noun after the gap, so you say *am wichtigsten*.'},
    {t:'gap', q:'Welcher Film hat dir ___ gefallen? (gut: the best)', a:['am besten'], e:'good, better, the best: *gut*, *besser*, *am besten*.'},
    {t:'gap', q:'Ich sehe ___ Krimis. (gern: most of all)', a:['am liebsten'], e:'gladly, rather, most of all: *gern*, *lieber*, *am liebsten*.'},
    {t:'gap', q:'Wer von euch telefoniert ___? (viel: the most)', a:['am meisten'], e:'much, more, the most: *viel*, *mehr*, *am meisten*.'},
    {t:'gap', q:'Der Bus ist schnell, der Zug ist schneller, aber das Flugzeug ist ___. (schnell)', a:['am schnellsten|das schnellste'], e:'fast, faster, the fastest: *schnell*, *schneller*, *am schnellsten*.'},
    {t:'mc', q:'Das ist der ___ Laptop im Geschäft.', o:['billigste','am billigsten','billiger'], a:0, e:'There is a noun after the gap (*Laptop*). So you don’t say *am*. You say *der billigste Laptop*.'},
    {t:'mc', q:'Welcher Star war ___?', o:['am nettesten','am nettsten','der nettest'], a:0, e:'*nett* ends in t, so you add one more e: *am nettesten*.'},
    {t:'order', w:'Am liebsten sehe ich Komödien mit meinen Freunden', alt:['Am liebsten sehe ich mit meinen Freunden Komödien'], e:'*Am liebsten* comes first, then the verb, then *ich*.'}
  ], more:[
    {t:'gap', q:'Der Mount Everest ist der ___ Berg der Welt. (hoch)', a:['höchste'], e:'high, higher, the highest: *hoch*, *höher*, *am höchsten*. Before a noun you say *der höchste Berg*.', why:{'höchsten':'You need *‑en* after *am*: *am höchsten*. After *der* it is *höchste*.', 'hohe':'*der hohe Berg* means the high mountain. The highest one is *der höchste Berg*.'}},
    {t:'gap', q:'Im Dezember sind die Tage ___. (kurz: the shortest)', a:['am kürzesten'], e:'*kurz* gets two dots, and after z you add one more e: *am kürzesten*.'},
    {t:'mc', q:'Welches Café ist ___?', o:['am nächsten','am nahsten','am näher'], a:0, e:'*nah* is special. near, nearer, the nearest: *nah*, *näher*, *am nächsten*.'},
    {t:'gap', q:'Das ist die ___ App für Deutsch. (gut)', a:['beste'], e:'good, better, the best: *gut*, *besser*, *am besten*. Before a noun you say *die beste App*.', why:{'besten':'You need *‑en* after *am*: *am besten*. After *die* it is *beste*.', 'am besten':'There is a noun after the gap (*App*). So you don’t say *am*. You say *die beste App*.'}}
  ]},
 { id:'k3-g3', title:'Sätze mit dass', instr:'Ergänze das Verb am Ende oder „das“ / „dass“.',
   
  items:[
    {t:'gap', q:'Ich glaube, dass das Kino am Dienstag billiger ___. (sein)', a:['ist'], e:'After *dass* the verb goes to the end. *das Kino* is one thing, so it is *ist*.', why:{'sind':'*sind* is for more than one. *das Kino* is one thing, so it is *ist*.'}},
    {t:'gap', q:'Lena schreibt, dass sie heute keine Zeit ___. (haben)', a:['hat'], e:'After *dass* the verb goes to the end. For *sie* (she) it is *hat*.', why:{'habt':'*habt* goes with *ihr*. For *sie* (she) it is *hat*.', 'haben':'*haben* goes with *wir* and *sie* (they). Lena is one person, so it is *hat*.'}},
    {t:'gap', q:'Ich hoffe, dass du mich morgen ___. (anrufen)', a:['anrufst'], e:'*anrufen* has two parts: *du rufst an*. After *dass* they become one word at the end: *anrufst*.', why:{'rufst an':'That is right in a normal sentence. After *dass* it is one word at the end: *anrufst*.', 'anrufen':'*anrufen* is the basic form. For *du* it is *anrufst*.'}},
    {t:'gap', q:'Es ist wichtig, dass man Pausen vom Handy ___. (machen)', a:['macht'], e:'*man* (people in general) takes the same form as *er*: *man macht*. After *dass* it goes to the end.', why:{'machen':'*machen* goes with *wir*. *man* takes the same form as *er*: *macht*.'}},
    {t:'mc', q:'Ich weiß, ___ du viel arbeitest.', o:['das','dass'], a:1, e:'*Ich weiß, dass …* means "I know that …". You write *dass* with ss, because you can’t say *dieses* here.'},
    {t:'mc', q:'Welcher Satz ist richtig?', o:['Ich finde, dass ist das Internet toll.','Ich finde, dass das Internet toll ist.','Ich finde, das Internet ist dass toll.'], a:1, e:'After *dass* the verb goes to the end: *dass das Internet toll ist*.'},
    {t:'gap', q:'Anil schreibt, dass er die Fotos schon ___ hat. (hochladen: past)', a:['hochgeladen'], e:'The past form of *hochladen* is *hochgeladen*. *ge* stands between *hoch* and *laden*.'},
    {t:'order', w:'Ich glaube, dass Kinder zu oft online sind', e:'After *dass* the verb goes to the end. The verb here is *sind*.'}
  ], more:[
    {t:'gap', q:'Meine Mutter findet, dass ich zu oft online ___. (sein)', a:['bin'], e:'After *dass* the verb goes to the end. For *ich* it is *bin*.', why:{'ist':'*ist* goes with *er* and *sie*. The sentence says *dass ich …*, so it is *bin*.'}},
    {t:'mc', q:'___ ist mein neues Tablet.', o:['Das','Dass'], a:0, e:'This is my new tablet. You can also say *Dieses ist …*, so you write *Das* with one s.'},
    {t:'gap', q:'Ich denke, dass man ohne WLAN nicht arbeiten ___. (können)', a:['kann'], e:'*kann* changes with the person, so it is the very last word: *arbeiten kann*.', why:{'können':'*können* goes with *wir*. *man* takes the same form as *er*: *kann*.'}},
    {t:'order', w:'Es ist schade, dass du nicht ins Kino kommst', e:'After *dass* the verb goes to the end. The verb here is *kommst*.'},
    {t:'gap', q:'Ich glaube, dass Anil gestern lange ___ ___. (arbeiten: past)', a:['gearbeitet','hat'], e:'*hat* changes with the person, so it is the very last word: *gearbeitet hat*.', why:{'hat … gearbeitet':'The words are right. But after *dass* the word *hat* comes last: *gearbeitet hat*.'}},
    {t:'gap', q:'Lena schreibt, dass sie am Wochenende nach Berlin ___ ___. (fahren: past, two words)', a:['gefahren','ist'], e:'The past of *fahren* is *ist gefahren* (went). After *dass* the word *ist* comes last: *gefahren ist*.', why:{'gefahren … hat':'She goes from one place to another. Then the past needs *sein*: *gefahren ist*.', 'ist … gefahren':'The words are right. But after *dass* the word *ist* comes last: *gefahren ist*.'}},
    {t:'gap', q:'Gestern ___ das Kino sehr voll, weil es einen neuen Krimi gab. (sein: past)', a:['war'], e:'This was yesterday. *das Kino ist* becomes *das Kino war* (was).', why:{'ist':'*ist* is now. Yesterday it was *war*.'}},
    {t:'order', pre:'Ich finde es toll,', w:'dass du mir die Fotos geschickt hast', e:'*hast* changes with the person, so it is the very last word: *geschickt hast*.'}
  ]}
],

hoeren: [
 { id:'k3-hb1', buch:{b:'KB', t:'1.22 und 1.23', note:'Kapitel 3, Aufgabe 2a (Umfrage, 2 Personen)'}, title:'Hören 1: Was haben Sie gestern online gemacht?', sit:'Eine Umfrage auf der Straße: Zwei Personen erzählen, welche Medien sie gestern benutzt haben.',
   items:[
    {t:'tf', q:'Person 1 liest morgens beim Frühstück die Zeitung.', a:true},
    {t:'tf', q:'Person 1 checkt die E-Mails nur im Büro.', a:false, e:'No, also on the way: *mobil, mit dem Tablet oder dem Smartphone* (on the go, with the tablet or the phone).'},
    {t:'mc', q:'Was hat Person 1 im Auto gemacht?', o:['ferngesehen','Radio gehört','E-Mails geschrieben'], a:1},
    {t:'tf', q:'Person 1 sieht fast nie fern.', a:true},
    {t:'mc', q:'Was hat Person 2 gestern im Internet gemacht?', o:['Songs heruntergeladen','eine Zeitung gelesen','eine DVD gekauft'], a:0},
    {t:'tf', q:'Bei Person 2 ist der Fernseher selten an.', a:false, e:'The TV is almost always on, but the person often doesn’t really watch.'},
    {t:'mc', q:'Was hat Person 2 online gekauft?', o:['Kinokarten für Samstag','ein E-Book','einen Laptop'], a:0}
   ]},
 { id:'k3-hb2', buch:{b:'KB', t:'1.29 bis 1.32', note:'Kapitel 3, Aufgabe 5a und b (4 Personen)'}, title:'Hören 2: Welches Gerät ist am wichtigsten?', sit:'Eine Radiosendung: Vier Personen sagen, welches Gerät für sie am wichtigsten ist.',
   items:[
    {t:'mc', q:'Person 1: Was ist wichtiger als der Laptop?', o:['das Smartphone','der Fernseher','die Spielekonsole'], a:0},
    {t:'mc', q:'Person 2: Was ist wichtiger als der Computer?', o:['das Handy','die Spielekonsole','das Radio'], a:1},
    {t:'tf', q:'Person 2 macht am Computer oft Hausaufgaben.', a:true},
    {t:'mc', q:'Person 3: Wofür ist der Computer wichtig?', o:['für die Arbeit','zum Skypen mit den Enkeln','für Computerspiele'], a:1},
    {t:'tf', q:'Für Person 3 ist der Fernseher genauso wichtig wie der Computer.', a:true},
    {t:'tf', q:'Person 4 hat ein Smartphone.', a:false, e:'The person only has a normal mobile phone: *nur ein ganz normales Handy*.'},
    {t:'mc', q:'Person 4: Wo sieht die Person Filme?', o:['nur im Kino','wo sie will, zum Beispiel im Park','nur im Fernsehen'], a:1}
   ]},
 { id:'k3-hb3', opt:true, buch:{b:'KB', t:'1.35', note:'Kapitel 3, Aufgabe 9b'}, title:'Hören 3: Interview mit einem Fotografen', sit:'Ein Interview mit dem Fotografen Herrn Mayr über seinen Beruf.',
   items:[
    {t:'mc', q:'Was wollte Herr Mayr als Kind werden?', o:['Fotograf','Fußballprofi','Musiker'], a:1},
    {t:'mc', q:'Was fotografiert er am liebsten?', o:['Landschaften','Menschen','Produkte'], a:1},
    {t:'tf', q:'Ein Rapper ist sechs Stunden zu spät gekommen.', a:true},
    {t:'tf', q:'Für gute Fotos ist das Licht am wichtigsten.', a:true},
    {t:'mc', q:'Was macht er am liebsten in seiner Freizeit?', o:['Er geht ins Fußballstadion.','Er fotografiert Landschaften.','Er sieht fern.'], a:0},
    {t:'mc', q:'Welche Musik hört er am häufigsten?', o:['Rock und Pop','Klassik und Johnny Cash','Rap'], a:1}
   ]},
 { id:'k3-hb4', opt:true, buch:{b:'AB', t:'1.24 bis 1.29', note:'Plattform 1, Hören Teil 1 (Beispiel + 5 Nachrichten)'}, title:'Prüfung üben: Nachrichten am Telefon', sit:'Wie im Goethe-Zertifikat A2, Hören Teil 1: Du hörst fünf kurze Nachrichten. Du hörst jeden Text zweimal. Wähle die richtige Antwort.',
   items:[
    {t:'mc', q:'Nachricht 1: Was soll Kathrin zur Party mitbringen?', o:['einen Kuchen','einen Salat','Getränke'], a:1},
    {t:'mc', q:'Nachricht 2: Wann ist der Termin mit den Kunden?', o:['um 14 Uhr','um 16 Uhr','um 18 Uhr'], a:0},
    {t:'mc', q:'Nachricht 3: Wo treffen sich Paula und Simon?', o:['im Café Schmitt','im Kino','bei Simon zu Hause'], a:1},
    {t:'mc', q:'Nachricht 4: Wie viel kostet der Workshop mit Mittagessen?', o:['190 Euro','20 Euro','210 Euro'], a:2},
    {t:'mc', q:'Nachricht 5: Was soll die Person machen?', o:['am Freitag im Café arbeiten','am Donnerstag frei nehmen','Moni anrufen'], a:0}
   ]}
],
diktat: { id:'k3-dik', s:[
 'Mit dem Smartphone kann ich fast alles machen.',
 'Ein Tablet ist leichter als ein Laptop.',
 'Der Fernseher ist genauso wichtig wie der Computer.',
 'Am liebsten sehe ich Filme mit Untertiteln.',
 'Ich finde, dass das Internet viele Vorteile hat.',
 'Hast du die Kinokarten schon gekauft?'
]},

lesen: [
 { id:'k3-l1', title:'Lesen 1: Forum „Eine Woche ohne Handy?“', kind:'Online-Forum · Thema: Digital Detox, eine gute Idee?', instr:'Lies die Beiträge. Wer sagt was?',
   text:'Mira_IN: Letzten Monat habe ich eine Woche ohne Handy gelebt. Am ersten Tag war ich total nervös, weil ich immer auf mein Handy schauen wollte. Aber nach drei Tagen habe ich gemerkt, dass ich ruhiger war. Ich habe mehr gelesen und besser geschlafen. Trotzdem: Für immer ohne Handy? Nein, danke!\n\nRavi_K: Ich finde, dass so eine Woche ohne Handy nicht realistisch ist. Ich studiere und arbeite nebenbei als Werkstudent. Meine Kollegen und meine Familie in Indien erreichen mich nur über das Handy. Ohne Handy kann ich nicht arbeiten. Aber abends um zehn mache ich alle Apps aus.\n\nOma_Gisela: Ich bin 71 und habe erst seit zwei Jahren ein Smartphone. Am wichtigsten ist für mich der Videochat mit meinen Enkeln in Kanada. Die Zeitung lese ich aber lieber auf Papier, das ist bequemer für meine Augen. Meine Enkel sagen, dass ich öfter online bin als sie!',
   gloss:[['nervös','nervous'],['merken','to notice'],['nebenbei','on the side'],['erreichen','to reach, to contact'],['der Enkel','grandchild']],
   items:[
    {t:'mc', q:'Wer hat eine Woche ohne Handy gelebt?', o:['Mira','Ravi','Gisela'], a:0, e:'Mira says: *Letzten Monat habe ich eine Woche ohne Handy gelebt.* (Last month I lived without a phone for a week.)'},
    {t:'tf', q:'Mira war am ersten Tag ganz ruhig.', a:false, e:'She was not calm at all: *Am ersten Tag war ich total nervös.* (On the first day I was totally nervous.)'},
    {t:'tf', q:'Mira möchte für immer ohne Handy leben.', a:false, e:'Mira says: *Für immer ohne Handy? Nein, danke!* (Without a phone for ever? No, thanks!)'},
    {t:'mc', q:'Wer braucht das Handy für die Arbeit?', o:['Mira','Ravi','Gisela'], a:1, e:'Ravi says: *Ohne Handy kann ich nicht arbeiten.* (Without my phone I can’t work.)'},
    {t:'tf', q:'Ravi macht abends um zehn alle Apps aus.', a:true, e:'Ravi says: *Aber abends um zehn mache ich alle Apps aus.* (But at ten in the evening I turn off all apps.)'},
    {t:'mc', q:'Was ist für Gisela am wichtigsten?', o:['die Zeitung auf Papier','der Videochat mit den Enkeln','das Fernsehen'], a:1, e:'Gisela says: *Am wichtigsten ist für mich der Videochat mit meinen Enkeln in Kanada.* (… the video chat with my grandchildren.)'},
    {t:'tf', q:'Gisela liest die Zeitung lieber auf dem Smartphone.', a:false, e:'It is the other way round: *Die Zeitung lese ich aber lieber auf Papier.* (I prefer to read the newspaper on paper.)'}
   ]},
 { id:'k3-l2', title:'Lesen 2: Kinoprogramm für das Wochenende', kind:'Kinoprogramm · Kino am Schloss', instr:'Lies das Programm. Welcher Film passt? Richtig oder falsch?',
   text:'„Der lange Weg nach Hause“: Drama, 2 Std. 20 Min. Eine Familie aus Syrien beginnt ein neues Leben in Hamburg. Der längste Film im Programm, aber auch der schönste, sagen die Zuschauer. Freitag und Samstag um 20 Uhr.\n\n„Chaos im Büro“: Komödie, 95 Min. Ein Chef, zwei Praktikanten und ein Drucker, der nie funktioniert. Lustiger geht es nicht! Für die ganze Familie. Samstag und Sonntag um 17:30 Uhr.\n\n„Nachtzug“: Krimi, 1 Std. 50 Min. Im Nachtzug von München nach Berlin passiert ein Mord. Spannend bis zur letzten Minute. Ab 16 Jahren. Nur Freitag um 22:30 Uhr.\n\nAm Sonntag ist OmU-Tag: Alle Filme laufen im Original mit Untertiteln. Am Dienstag ist Kinotag: Alle Karten kosten nur 6 Euro statt 9,50 Euro. Karten gibt es online oder an der Kasse.',
   gloss:[['der Zuschauer','viewer, audience'],['der Mord','murder'],['OmU','original version with subtitles'],['die Kasse','ticket desk'],['statt','instead of']],
   items:[
    {t:'mc', q:'Welcher Film ist am längsten?', o:['Der lange Weg nach Hause','Chaos im Büro','Nachtzug'], a:0, e:'The text calls it *der längste Film im Programm* (the longest film in the programme). It is 2 hours and 20 minutes long.'},
    {t:'mc', q:'Welcher Film passt für einen Nachmittag mit Kindern?', o:['Der lange Weg nach Hause','Chaos im Büro','Nachtzug'], a:1, e:'It starts at 17:30 and it is *für die ganze Familie* (for the whole family). *Nachtzug* is only for people over 16.'},
    {t:'tf', q:'„Nachtzug“ läuft auch am Samstag.', a:false, e:'The text says: *Nur Freitag um 22:30 Uhr.* (Only on Friday at 22:30.)'},
    {t:'mc', q:'Wann sind die Karten am billigsten?', o:['am Freitag','am Sonntag','am Dienstag'], a:2, e:'The text says: *Am Dienstag ist Kinotag: Alle Karten kosten nur 6 Euro.* (On Tuesday all tickets cost only 6 euros.)'},
    {t:'tf', q:'Am Sonntag kann man die Filme mit Untertiteln sehen.', a:true, e:'The text says: *Am Sonntag ist OmU-Tag: Alle Filme laufen im Original mit Untertiteln.* (*Untertitel* are subtitles.)'},
    {t:'tf', q:'Man kann die Karten nur online kaufen.', a:false, e:'You can also buy them at the cinema: *Karten gibt es online oder an der Kasse.* (… online or at the ticket desk.)'}
   ]}
],

schreiben: [
 { id:'k3-w1', chk:[['\\bdass\\b','gi',1,'An opinion with „dass“ (Ich finde, dass …)'],['[a-zäöüß]+er als\\b','gi',1,'A comparison: -er … als'],['\\bam [a-zäöüß]+sten\\b','gi',1,'What is best or most important (am besten, am wichtigsten …)'],['(Vorteil|Nachteil)','i',1,'An advantage or a disadvantage']], title:'Schreiben 1: Ein Kommentar im Forum', min:40,
   task:'Im Forum „Eine Woche ohne Handy?“ (siehe Lesen 1) möchtest du auch deine Meinung schreiben (40 bis 70 Wörter).',
   points:['Welches Gerät ist für dich am wichtigsten? Warum?','Was machst du online? Wie lange pro Tag?','Was sind die Vorteile und Nachteile vom Handy? (Vergleich mit als)','Ist eine Woche ohne Handy eine gute Idee? (Ich finde, dass …)'],
   phrases:['Für mich ist … am wichtigsten, weil …','Ich bin jeden Tag ungefähr … Stunden online.','Ein Vorteil ist, dass …','Ein Nachteil ist, dass …','… ist praktischer als …','Ich finde (nicht), dass …','Meiner Meinung nach …'],
   model:'Für mich ist mein Smartphone am wichtigsten, weil ich damit mit meiner Familie in Nepal chatten kann. Ich bin jeden Tag drei Stunden online. Ein Vorteil ist, dass man alles schnell findet. Ein Nachteil ist, dass man weniger schläft. Ein E-Book ist praktischer als ein Buch, aber ich lese lieber auf Papier. Ich finde, dass eine Woche ohne Handy eine gute Idee ist. Aber für mich ist das zu schwer.' },
 { id:'k3-w2', opt:true, chk:[['^\\s*(Hallo|Liebe|Lieber)\\b','m',1,'Greeting (Hallo …,)'],['(gesehen|geschaut|gestreamt)','i',1,'What you watched (habe … gesehen)'],['([a-zäöüß]+er als\\b|\\bam [a-zäöüß]+sten\\b)','gi',1,'Compare something (besser als, am besten …)'],['\\bdass\\b','i',1,'An opinion with „dass“'],['(Grüße|Gruß|Bis bald)','i',1,'Closing (Viele Grüße)']], title:'Schreiben 2: Ein Filmtipp für eine Freundin', min:40,
   task:'Du hast am Wochenende einen Film gesehen. Schreib einer Freundin eine Nachricht (40 bis 70 Wörter).',
   points:['Welchen Film hast du gesehen? Wo? (Kino, Streaming, Fernsehen)','Was für ein Film ist das? Worum geht es? (kurz)','Wie war der Film? Was hat dir am besten gefallen?','Soll deine Freundin den Film auch sehen? Warum (nicht)?'],
   phrases:['Hallo …,','Am Samstag habe ich … gesehen.','Der Film ist eine Komödie / ein Krimi …','Es geht um …','Am besten hat mir … gefallen.','Der Film ist spannender als …','Ich glaube, dass dir der Film gefällt.','Viele Grüße'],
   model:'Hallo Mira,\nam Samstag habe ich mit Anil im Kino „Chaos im Büro“ gesehen. Das ist eine Komödie. Es geht um einen Chef und zwei Praktikanten in einer kleinen Firma. Der Film war lustiger als alle anderen Komödien! Am besten hat mir der Drucker gefallen, er funktioniert nie. Ich glaube, dass dir der Film gefällt. Am Dienstag ist Kinotag, dann kostet die Karte nur sechs Euro.\nViele Grüße\nJenisha' }
],

sprechen: [
 { id:'k3-s1', t:'shadow', title:'Nachsprechen: Medien', lines:[
   'Ohne mein Smartphone gehe ich nie aus dem Haus.',
   'Ein Tablet ist leichter als ein Laptop.',
   'Der Fernseher ist genauso wichtig wie das Radio.',
   'Am liebsten sehe ich Komödien.',
   'Ich finde, dass Filme im Kino schöner sind.',
   'Meiner Meinung nach sind Kinder zu oft online.',
   'Da hast du recht, aber ein Laptop ist praktischer.',
   'Welcher Film hat dir am besten gefallen?' ]},
 { id:'k3-s2', opt:true, t:'cards', title:'Partner-Spiel: Fragen zu Medien', sit:'Wie Goethe A2, Sprechen Teil 1: Zieh eine Karte, frag deinen Partner, er oder sie antwortet. Dann tauscht ihr.', theme:'Thema: Medien',
   words:['Handy?','Lieblingsfilm?','Fernsehen?','Zeitung?','App?','Kino?','online?','Musik?','Serie?','Fotos?','Internet?','E-Mail?'],
   model:[['Wie lange bist du jeden Tag online?','Ungefähr drei Stunden, am Wochenende länger.'],['Was ist dein Lieblingsfilm?','Mein Lieblingsfilm ist eine Komödie aus Indien. Ich habe ihn schon fünfmal gesehen.'],['Liest du Zeitung?','Ja, aber nur online. Das ist billiger und praktischer.'],['Welche App benutzt du am meisten?','Am meisten benutze ich WhatsApp, weil meine Familie in Nepal ist.']] },
 { id:'k3-s3', t:'role', title:'Rollenspiel: Laptop oder Tablet?', sit:'Ihr seid in einem Elektronikgeschäft. Person A möchte ein neues Gerät für die Uni kaufen. Person B gibt Tipps. Vergleicht die Geräte und entscheidet zusammen.',
   a:{ who:'Käufer/in', tasks:['Sag, wofür du das Gerät brauchst.','Frag nach der Meinung von B.','Nenn einen Nachteil (zu teuer, zu schwer …).','Entscheide dich und sag, warum.'] },
   b:{ who:'Freund/in', tasks:['Empfiehl ein Gerät (Kauf doch …).','Vergleiche: Das Tablet ist leichter als …','Frag, was am wichtigsten ist.','Reagiere auf die Entscheidung.'] },
   phrases:['Ich brauche ein Gerät für die Uni.','Kauf doch ein Tablet. Das ist leichter als ein Laptop.','Aber auf dem Laptop kann man besser schreiben.','Der Laptop ist teurer, aber der Bildschirm ist größer.','Was ist für dich am wichtigsten?','Ich finde, dass … praktischer ist.','Gut, dann nehme ich …'],
   model:[{s:'A', t:'Ich brauche ein neues Gerät für die Uni. Was meinst du?'},{s:'B', t:'Kauf doch ein Tablet. Das ist viel leichter als ein Laptop.'},{s:'A', t:'Ja, aber ich schreibe viele Texte. Auf dem Laptop kann man besser schreiben.'},{s:'B', t:'Das stimmt. Was ist für dich am wichtigsten?'},{s:'A', t:'Am wichtigsten ist der Preis. Ich habe nicht so viel Geld.'},{s:'B', t:'Dieser Laptop hier ist nicht teurer als das Tablet. Und der Bildschirm ist größer.'},{s:'A', t:'Super, dann nehme ich den Laptop.'}] },
 { id:'k3-s4', t:'talk', title:'Monolog: Mein Lieblingsfilm', sit:'Erzähl deinem Partner von deinem Lieblingsfilm oder deiner Lieblingsserie (1 bis 2 Minuten).',
   points:['Wie heißt der Film oder die Serie? Was für ein Film ist das?','Worum geht es? (kurz)','Wer spielt mit? Wer ist dein Lieblingsschauspieler?','Wie oft hast du ihn gesehen? Wo?','Warum gefällt er dir besser als andere Filme?'],
   model:'Mein Lieblingsfilm ist „3 Idiots“, eine Komödie aus Indien. Es geht um drei Freunde an einer Universität. Einer von ihnen findet, dass man nicht nur für Noten lernen soll. Der Film ist lustig, aber manchmal auch traurig. Ich habe ihn schon viermal gesehen, zuerst im Kino in Kathmandu und dann zu Hause. Er gefällt mir besser als viele andere Filme, weil er eine wichtige Botschaft hat: Man soll das machen, was man liebt.' }
],

aussprache: { id:'k3-aus', title:'b oder w?',
  groups:[ {label:'w wie in „Wasser“', words:['Wasser','wichtig','Wetter','wohnen','Werbung','schwer','Antwort','Wien','Wohnung','wann']},
           {label:'b wie in „Buch“', words:['Buch','Bild','billig','Beitrag','bequem','Bildschirm','aber','Bahn','leben','Bruder']} ],
  tongue:'Wir wollen wissen, warum Willi bei Wind und Wetter billige Bücher bestellt.',
  instr:'Welcher Buchstabe fehlt: b oder w? Sag das Wort dann laut.',
  items:[
   {t:'mc', q:'_ichtig (important)', o:['b','w'], a:1, e:'It sounds like the English v, so you write w: *wichtig*.'},
   {t:'mc', q:'_illig (cheap)', o:['b','w'], a:0, e:'Your lips touch, so you write b: *billig*.'},
   {t:'mc', q:'_erbung (advertising)', o:['b','w'], a:1, e:'It sounds like the English v, so you write w: *Werbung*.'},
   {t:'mc', q:'a_er (but)', o:['b','w'], a:0, e:'Your lips touch, so you write b: *aber*.'},
   {t:'mc', q:'Ant_ort (answer)', o:['b','w'], a:1, e:'It sounds like the English v, so you write w: *Antwort*.'},
   {t:'mc', q:'_equem (comfortable)', o:['b','w'], a:0, e:'Your lips touch, so you write b: *bequem*.'},
   {t:'mc', q:'sch_er (heavy, difficult)', o:['b','w'], a:1, e:'It sounds like the English v, so you write w: *schwer*.'},
   {t:'mc', q:'le_en (to live)', o:['b','w'], a:0, e:'Your lips touch, so you write b: *leben*.'}
  ]},

test: { id:'k3-test', items:[
 {t:'mc', q:'Womit kann man im Internet surfen?', o:['mit dem Radio','mit dem Smartphone','mit der Zeitung'], a:1, e:'You need a phone or a computer to go online: *mit dem Smartphone* (with the smartphone).', ea:'What can you use to surf the internet? A smartphone.'},
 {t:'gap', q:'Ich habe ein paar Songs ___. (herunterladen: past)', a:['heruntergeladen|runtergeladen'], e:'The past form of *herunterladen* (to download) is *heruntergeladen*. Many people say *runtergeladen*.', ea:'I have downloaded a few songs.'},
 {t:'mc', q:'Welches Wort passt nicht?', o:['die Komödie','die Serie','der Akku','der Schauspieler'], a:2, e:'*Komödie* (comedy), *Serie* (series) and *Schauspieler* (actor) belong to film and TV. *der Akku* is the battery.', ea:'Which word does not fit? the comedy, the series, the battery, the actor'},
 {t:'gap', q:'Mein Akku ist leer. Hast du ein ___? (L…)', a:['Ladegerät|Ladekabel'], e:'The battery is empty, so you need a charger: *ein Ladegerät*.', ea:'My battery is empty. Do you have a charger?'},
 {t:'mc', q:'Ein Vorteil vom E-Book ist, dass …', o:['es schwerer ist.','man fast nichts tragen muss.','es teurer ist.'], a:1, e:'An e-book reader holds many books, but it is very light. So you carry almost nothing.', ea:'One advantage of the e-book is that you have to carry almost nothing.'},
 {t:'gap', q:'Ein Laptop ist ___ als ein Tablet. (teuer)', a:['teurer'], e:'To compare you add *‑er*. *teuer* loses one e: *teurer* (more expensive).', ea:'A laptop is more expensive than a tablet.'},
 {t:'gap', q:'Mein Bruder ist ___ als ich. (jung)', a:['jünger'], e:'To compare you add *‑er*. *jung* also gets two dots: *jünger* (younger).', ea:'My brother is younger than me.'},
 {t:'gap', q:'Heute ist das Wetter ___ als gestern. (gut)', a:['besser'], e:'*gut* is special. good, better: *gut*, *besser*.', ea:'Today the weather is better than yesterday.'},
 {t:'mc', q:'Mein Handy ist genauso alt ___ dein Handy.', o:['als','wie'], a:1, e:'Both are the same. After *genauso* you always say *wie*: *genauso alt wie* (just as old as).', ea:'My phone is just as old as your phone.'},
 {t:'mc', q:'Ich sehe lieber Serien ___ Filme.', o:['als','wie'], a:0, e:'*lieber* compares two things. After that you always say *als* (than).', ea:'I prefer watching series to films.'},
 {t:'gap', q:'Welcher Film war ___? (spannend: the most exciting)', a:['am spannendsten|der spannendste'], e:'exciting, more exciting, the most exciting: *spannend*, *spannender*, *am spannendsten*. Words in -end get no extra e.', ea:'Which film was the most exciting?'},
 {t:'gap', q:'Ich höre ___ Musik von Johnny Cash. (gern: most of all)', a:['am liebsten'], e:'gladly, rather, most of all: *gern*, *lieber*, *am liebsten*.', ea:'Most of all I like listening to music by Johnny Cash.'},
 {t:'mc', q:'Das ist ___ Handy im Geschäft.', o:['das billigste','am billigsten','billiger als'], a:0, e:'There is a noun after the gap (*Handy*). So you don’t say *am*. You say *das billigste Handy*.', ea:'That is the cheapest phone in the shop.'},
 {t:'gap', q:'Ich glaube, dass der Film um acht ___. (beginnen)', a:['beginnt'], e:'After *dass* the verb goes to the end. *der Film* is one thing, so it is *beginnt*.', why:{'beginnen':'*beginnen* is for more than one. *der Film* is one thing, so it is *beginnt*.'}, ea:'I think the film starts at eight.'},
 {t:'mc', q:'Ich finde, ___ Kinokarten zu teuer sind.', o:['das','dass'], a:1, e:'*Ich finde, dass …* means "I think that …". You write *dass* with ss, because you can’t say *dieses* here.', ea:'I think that cinema tickets are too expensive.'},
 {t:'gap', q:'Sie sagt, dass sie mich morgen ___. (anrufen)', a:['anruft'], e:'*anrufen* has two parts: *sie ruft an*. After *dass* they become one word at the end: *anruft*.', why:{'ruft an':'That is right in a normal sentence. After *dass* it is one word at the end: *anruft*.', 'anrufen':'*anrufen* is the basic form. For *sie* (she) it is *anruft*.'}, ea:'She says that she will call me tomorrow.'},
 {t:'tf', q:'In „Wasser“ spricht man das w wie das englische v.', a:true, e:'The German w sounds like the English v: *Wasser*.', ea:'In “Wasser” you say the w like the English v.'},
 {t:'tf', q:'In „gelb“ spricht man das b am Ende wie p.', a:true, e:'At the end of a word the b sounds like a p: *gelb*.', ea:'In “gelb” you say the b at the end like p.'},
 {t:'mc', q:'Was bedeutet „OmU“ im Kinoprogramm?', o:['Der Film ist ohne Musik.','Der Film läuft im Original mit Untertiteln.','Der Film ist für Kinder.'], a:1, e:'*OmU* is short for *Original mit Untertiteln*: the film is in its own language, with subtitles.', ea:'What does “OmU” mean in the cinema programme? The film is shown in the original language with subtitles.'},
 {t:'order', w:'Ich hoffe, dass du heute Abend Zeit hast', e:'After *dass* the verb goes to the end. The verb here is *hast*.', ea:'I hope that you have time this evening.'}
]}
};

/* Extra real-voice videos: DW "Nicos Weg" A2 (free, YouTube). Exercises + transcript on DW. */
window.KAP[3].dw = [
  { id: 'YMUUh71lMb0', t: 'Nicos Weg A2, Folge 29: Immer und überall', l: 'https://learngerman.dw.com/en/immer-und-%C3%BCberall/l-38165451' },
  { id: 'xuVnMMMztx0', t: 'Nicos Weg A2, Folge 30: Das Internet', l: 'https://learngerman.dw.com/en/das-internet/l-38162325' }
];

/* Core words: the must-know A2 words of this chapter. The rest is optional. */
window.KAP[3].core = ['k3-001','k3-002','k3-003','k3-005','k3-006','k3-007','k3-008','k3-010','k3-015','k3-017','k3-018',
  'k3-021','k3-022','k3-023','k3-025','k3-027','k3-030','k3-031','k3-033','k3-036','k3-037','k3-038',
  'k3-042','k3-045','k3-049','k3-051','k3-052','k3-053','k3-056','k3-057','k3-058','k3-059','k3-063','k3-064','k3-065','k3-066','k3-069','k3-070'];
