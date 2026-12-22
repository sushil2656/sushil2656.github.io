/* Kapitel 3: Medien im Alltag. Original material written for this site. */
(window.KAP = window.KAP || {})[3] = {
n: 3, title: 'Medien im Alltag', en: 'Media in everyday life', hours: 10,
intro: 'Hier geht es um Medien im Alltag: Handy, Laptop, Fernsehen, Internet und Kino. Du lernst, Dinge zu vergleichen (schneller als, genauso gut wie), den Superlativ (am besten, am wichtigsten) und Nebensätze mit „dass“, damit du deine Meinung sagen kannst. Und du erfährst, wie man in Deutschland ins Kino geht.',
goals: [
 ['sagen, welche Medien ich benutze und wie oft', 'say which media I use and how often'],
 ['Geräte vergleichen: Das Tablet ist leichter als …', 'compare devices: the tablet is lighter than …'],
 ['sagen, was gleich ist: genauso … wie', 'say what is the same: just as … as'],
 ['sagen, was am besten oder am wichtigsten ist (Superlativ)', 'say what is best or most important (superlative)'],
 ['Vorteile und Nachteile nennen', 'name advantages and disadvantages'],
 ['meine Meinung sagen: Ich finde, dass …', 'give my opinion: I think that …'],
 ['über Filme und Serien sprechen', 'talk about films and series'],
 ['einen Kommentar in einem Forum schreiben', 'write a comment in a forum'],
 ['b und w richtig aussprechen', 'pronounce b and w correctly']
],
culture: { title: 'Landeskunde: Ins Kino in Deutschland', html:
 '<p>Die meisten ausländischen Filme laufen in Deutschland <b>synchronisiert</b>: Die Schauspieler sprechen Deutsch, auch die Hollywood-Stars. Viele bekannte Stars haben sogar immer dieselbe deutsche Stimme. Wer das Original hören möchte, sucht im Programm nach <b>OV</b> (Originalversion) oder <b>OmU</b> (Original mit Untertiteln).</p>' +
 '<p>Viele Kinos haben einen <b>Kinotag</b>, oft am Montag, Dienstag oder Mittwoch. Dann sind die Karten billiger. Studierende bekommen mit dem Ausweis oft Rabatt. Vor dem Film gibt es meistens 15 bis 20 Minuten Werbung, das ist ganz normal.</p>' +
 '<p>Der wichtigste Filmpreis in Deutschland ist der <b>Deutsche Filmpreis</b> (die „Lola“). In Berlin gibt es jedes Jahr im Februar die <b>Berlinale</b>, ein großes internationales Filmfestival. Ein bekannter deutscher Film über Migration ist die Komödie <b>„Almanya – Willkommen in Deutschland“</b> (2011): Eine türkische Familie erzählt, wie der Großvater in den 1960er-Jahren als „Gastarbeiter“ nach Deutschland gekommen ist. Tipp zum Deutschlernen: Sieh Filme zuerst mit deutschen Untertiteln!</p>' },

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
 {id:'k3-070', de:'lieber', en:'rather, preferably (gern → lieber → am liebsten)', ex:'Ich lese lieber gedruckte Bücher als E-Books.', g:'Meinung und Vergleich'},
 {id:'k3-071', de:'öfter', en:'more often', ex:'Ich sehe öfter Filme im Internet als im Fernsehen.', g:'Meinung und Vergleich'}
],

grammar: [
 { id:'k3-g1', vid:{id:'u_zBt2Ve7gg',t:'A2 Lesson 11: Komparativ and Superlativ, Part 1',min:10}, easy:'To compare two things, add <b>-er</b> to the adjective: schnell → schnell<b>er</b>. If they are different, use <b>als</b>: Das Tablet ist billig<b>er als</b> der Laptop. If they are the same, use <b>so … wie</b> or <b>genauso … wie</b>: Der Fernseher ist <b>genauso</b> wichtig <b>wie</b> der Computer. Many short words get an umlaut: alt → <b>ä</b>lter, groß → gr<b>ö</b>ßer.', vids:[{"id": "dLYFZZqpE6c", "t": "Der Komparativ, A2 (English)", "c": "lingoni GERMAN"}, {"id": "KfTPskottPM", "t": "als vs. wie: comparisons, A2 (English)", "c": "lingoni GERMAN"}], a1t:'Adjektive and their opposites', a1:'<p>After <b>sein</b>, <b>werden</b> and <b>finden</b> the adjective has <b>no ending</b>: Das Handy <b>ist neu</b>. Ich finde den Film <b>gut</b>.</p><table><tr><th>Adjektiv</th><th>Gegenteil</th><th>Beispiel</th></tr><tr><td>groß</td><td>klein</td><td>Der Bildschirm ist groß.</td></tr><tr><td>alt</td><td>neu / jung</td><td>Mein Laptop ist alt.</td></tr><tr><td>teuer</td><td>billig</td><td>Das Tablet ist teuer.</td></tr><tr><td>schnell</td><td>langsam</td><td>Das WLAN ist langsam.</td></tr><tr><td>gut</td><td>schlecht</td><td>Der Film ist gut.</td></tr><tr><td>lang</td><td>kurz</td><td>Die Serie ist lang.</td></tr><tr><td>schwer</td><td>leicht</td><td>Der Laptop ist schwer.</td></tr><tr><td>interessant</td><td>langweilig</td><td>Die Zeitung ist interessant.</td></tr></table><p>Words to make an adjective stronger or weaker: <b>sehr</b> gut, <b>ziemlich</b> gut, <b>zu</b> teuer (= too), <b>nicht so</b> gut.</p>', title:'Komparativ: schneller als, genauso … wie', instr:'Ergänze den Komparativ oder „als“ / „wie“.',
   html:'<p>The <b>Komparativ</b> = adjective + <b>-er</b>. After the comparative comes <b>als</b> (than).</p>' +
   '<table><tr><th>Typ</th><th>Adjektiv</th><th>Komparativ</th></tr>' +
   '<tr><td>normal: + er</td><td>schnell, billig, klein, leicht</td><td>schnell<span class="hl">er</span>, billig<span class="hl">er</span>, klein<span class="hl">er</span>, leicht<span class="hl">er</span></td></tr>' +
   '<tr><td>short words: + umlaut</td><td>alt, jung, groß, lang, kurz, warm, kalt, oft</td><td><span class="hl">ä</span>lter, j<span class="hl">ü</span>nger, gr<span class="hl">ö</span>ßer, l<span class="hl">ä</span>nger, k<span class="hl">ü</span>rzer, w<span class="hl">ä</span>rmer, k<span class="hl">ä</span>lter, <span class="hl">ö</span>fter</td></tr>' +
   '<tr><td>-el / -er: e falls out</td><td>teuer, dunkel</td><td>teu<span class="hl">rer</span>, dunk<span class="hl">ler</span></td></tr>' +
   '<tr><td>irregular</td><td>gut, viel, gern, hoch</td><td><span class="hl">besser</span>, <span class="hl">mehr</span>, <span class="hl">lieber</span>, <span class="hl">höher</span></td></tr></table>' +
   '<table><tr><th>Vergleich</th><th>Beispiel</th></tr><tr><td>different: Komparativ + <b>als</b></td><td>Der Laptop ist teurer <b>als</b> das Tablet.</td></tr><tr><td>the same: <b>so / genauso</b> + Adjektiv + <b>wie</b></td><td>Mein Handy ist <b>genauso</b> alt <b>wie</b> deins.</td></tr><tr><td>not the same: <b>nicht so</b> + Adjektiv + <b>wie</b></td><td>Das Radio ist <b>nicht so</b> wichtig <b>wie</b> das Handy.</td></tr></table>' +
   '<div class="tip">Trick: <b>comparative (schneller, mehr) → als</b>, basic form (so schnell, genauso viel) → <b>wie</b>. Many Germans also say „größer wie“ in everyday speech, but in the exam and in writing only <b>als</b> is correct. <i>gern</i> works the same way: Ich lese <b>gern</b> Bücher. Ich lese <b>lieber</b> E-Books <b>als</b> gedruckte Bücher.</div>' +
    '<p><b>hoch</b> is special: Das Haus ist <b>hoch</b>. But before a noun the c disappears: ein <b>hohes</b> Haus. Comparative: <b>höher</b>.</p>',
   items:[
    {t:'gap', q:'Ein Tablet ist ___ als ein Laptop. (leicht)', a:['leichter'], e:'Comparative: adjective + -er, then als: leichter als.'},
    {t:'gap', q:'Mein neues Handy ist viel ___ als mein altes. (gut)', a:['besser'], e:'gut is irregular: gut → besser → am besten.'},
    {t:'gap', q:'Ein Smartphone ist ___ als ein normales Handy. (teuer)', a:['teurer'], e:'teuer → teurer: the e before r falls out.'},
    {t:'gap', q:'Meine Schwester ist zwei Jahre ___ als ich. (alt)', a:['älter'], e:'Many short adjectives get an umlaut: alt → älter.'},
    {t:'mc', q:'Der Fernseher ist genauso wichtig ___ der Computer.', o:['als','wie','dann'], a:1, e:'Same degree: genauso … wie.'},
    {t:'mc', q:'Filme aus dem Internet sind praktischer ___ DVDs.', o:['als','wie'], a:0, e:'A comparative (praktischer) is followed by als.'},
    {t:'gap', q:'Ich lese ___ E-Books als Bücher aus Papier. (gern)', a:['lieber'], e:'gern → lieber → am liebsten.'},
    {t:'order', w:'Im Internet sehe ich öfter Filme als im Fernsehen', alt:['Im Internet sehe ich Filme öfter als im Fernsehen'], e:'öfter (more often) is the comparative of oft; als starts the comparison.'}
  ], more:[
    {t:'gap', q:'Heute ist es ___ als gestern. (kalt)', a:['kälter'], e:'kalt → kälter (umlaut).'},
    {t:'gap', q:'Beim Laptop ist der Bildschirm ___ als beim Handy. (groß)', a:['größer'], e:'groß → größer (umlaut).'},
    {t:'mc', q:'Mein Bruder spielt nicht so viel ___ ich.', o:['als','wie'], a:1, e:'nicht so … wie = not as … as.'},
    {t:'gap', q:'Im Internet findet man ___ Informationen als in der Zeitung. (viel)', a:['mehr'], e:'viel is irregular: viel → mehr → am meisten.'},
    {t:'mc', q:'München hat viele ___ Häuser.', o:['hoche','hohe','höhe'], a:1, e:'hoch loses its c before a noun: hohe Häuser.'}
  ]},
 { id:'k3-g2', vid:{id:'UN0kVWoQG7Q',t:'A2 Lesson 12: Komparativ and Superlativ, Part 2',min:12}, easy:'The most / the -est: <b>am</b> + adjective + <b>-sten</b>: schnell → <b>am</b> schnell<b>sten</b>. Mein Smartphone ist <b>am wichtigsten</b>. Irregular: gut → <b>am besten</b>, viel → <b>am meisten</b>, gern → <b>am liebsten</b>. Before a noun use der / die / das + <b>-ste</b>: der schnell<b>ste</b> Laptop.', vids:[{"id": "IqO4iHUOqF0", "t": "Der Superlativ, A2 (English)", "c": "lingoni GERMAN"}], a1t:'gern, lieber, am liebsten and mögen', a1:'<p><b>gern</b> goes with a verb: Ich sehe <b>gern</b> Filme. <b>mögen</b> goes with a noun: Ich <b>mag</b> Krimis.</p><table><tr><th></th><th>mögen</th><th>möchten (would like)</th></tr><tr><td>ich</td><td>mag</td><td>möchte</td></tr><tr><td>du</td><td>magst</td><td>möchtest</td></tr><tr><td>er / sie / es</td><td>mag</td><td>möchte</td></tr><tr><td>wir</td><td>mögen</td><td>möchten</td></tr><tr><td>ihr</td><td>mögt</td><td>möchtet</td></tr><tr><td>sie / Sie</td><td>mögen</td><td>möchten</td></tr></table><table><tr><th>gern</th><th>lieber</th><th>am liebsten</th></tr><tr><td>Ich sehe gern Serien.</td><td>Ich sehe lieber Filme.</td><td>Am liebsten gehe ich ins Kino.</td></tr></table>', title:'Superlativ: am schnellsten, der beste …', instr:'Ergänze den Superlativ.',
   html:'<p>The <b>Superlativ</b> has two forms. After a verb: <b>am</b> + adjective + <b>-sten</b>. Before a noun: <b>der / die / das</b> + adjective + <b>-ste</b>.</p>' +
   '<table><tr><th>Adjektiv</th><th>Komparativ</th><th>Superlativ</th></tr>' +
   '<tr><td>schnell</td><td>schneller</td><td>am schnell<span class="hl">sten</span></td></tr>' +
   '<tr><td>billig</td><td>billiger</td><td>am billig<span class="hl">sten</span></td></tr>' +
   '<tr><td>alt</td><td>älter</td><td>am ält<span class="hl">esten</span></td></tr>' +
   '<tr><td>kurz</td><td>kürzer</td><td>am kürz<span class="hl">esten</span></td></tr>' +
   '<tr><td>groß</td><td>größer</td><td>am größ<span class="hl">ten</span></td></tr>' +
   '<tr><td>gut</td><td>besser</td><td>am <span class="hl">besten</span></td></tr>' +
   '<tr><td>viel</td><td>mehr</td><td>am <span class="hl">meisten</span></td></tr>' +
   '<tr><td>gern</td><td>lieber</td><td>am <span class="hl">liebsten</span></td></tr>' +
   '<tr><td>hoch</td><td>höher</td><td>am <span class="hl">höchsten</span></td></tr>' +
   '<tr><td>nah</td><td>näher</td><td>am <span class="hl">nächsten</span></td></tr></table>' +
   '<div class="tip">After <b>d, t, s, ß, z, sch</b> add an extra <b>e</b>: am ält<b>e</b>sten, am nett<b>e</b>sten, am heiß<b>e</b>sten. Exceptions: am größten, and words in -end and -isch: am spannendsten, am praktischsten. Before a noun (Nominativ): <b>der</b> schnellste Laptop, <b>die</b> beste App, <b>das</b> billigste Handy. Which form? Ask: is a noun right after it? Then der / die / das …ste. If not, am …sten.</div>',
   items:[
    {t:'gap', q:'Von allen Geräten ist mein Smartphone ___. (wichtig)', a:['am wichtigsten|das wichtigste'], e:'After sein, without a noun: am + -sten → am wichtigsten.'},
    {t:'gap', q:'Welcher Film hat dir ___ gefallen? (gut, Superlativ)', a:['am besten'], e:'gut → besser → am besten.'},
    {t:'gap', q:'Ich sehe ___ Krimis. (gern, Superlativ)', a:['am liebsten'], e:'gern → lieber → am liebsten.'},
    {t:'gap', q:'Wer von euch telefoniert ___? (viel, Superlativ)', a:['am meisten'], e:'viel → mehr → am meisten.'},
    {t:'gap', q:'Der Bus ist schnell, der Zug ist schneller, aber das Flugzeug ist ___. (schnell)', a:['am schnellsten|das schnellste'], e:'Superlative after sein: am schnellsten.'},
    {t:'mc', q:'Das ist der ___ Laptop im Geschäft.', o:['billigste','am billigsten','billiger'], a:0, e:'A noun follows (Laptop) → der billigste.'},
    {t:'mc', q:'Welcher Star war ___?', o:['am nettesten','am nettsten','der nettest'], a:0, e:'nett ends in t → extra e: am nettesten.'},
    {t:'order', w:'Am liebsten sehe ich Komödien mit meinen Freunden', alt:['Am liebsten sehe ich mit meinen Freunden Komödien'], e:'Am liebsten in position 1, then the verb, then the subject.'}
  ], more:[
    {t:'gap', q:'Der Mount Everest ist der ___ Berg der Welt. (hoch)', a:['höchste'], e:'hoch → höher → am höchsten. With der + noun: der höchste Berg.', why:{'höchsten':'After der in the Nominativ singular the ending is -e: der höchste Berg.', 'hohe':'A superlative needs -st-: der höchste.'}},
    {t:'gap', q:'Im Dezember sind die Tage ___. (kurz, Superlativ)', a:['am kürzesten'], e:'kurz → kürzer → am kürzesten (umlaut, and -esten after z).'},
    {t:'mc', q:'Welches Café ist ___?', o:['am nächsten','am nahsten','am näher'], a:0, e:'nah is irregular: nah → näher → am nächsten.'},
    {t:'gap', q:'Das ist die ___ App für Deutsch. (gut)', a:['beste'], e:'die + superlative + noun: die beste App (ending -e).', why:{'besten':'After die (Nominativ singular) the ending is -e: die beste App.', 'am besten':'A noun follows (App), so use the article form: die beste.'}}
  ]},
 { id:'k3-g3', vid:{id:'UB0jMgUDrNk',t:'A2 Lesson 3: Konjunktion „dass“, Nebensatz',min:10}, easy:'<b>dass</b> = that. It starts a side clause, so the verb goes to the very end: Ich finde, <b>dass</b> das Internet praktisch <b>ist</b>. Typical before dass: ich finde, ich glaube, ich denke, ich weiß, ich hoffe, es ist wichtig. Always put a comma before dass. Don\'t mix it up with <b>das</b> (= the / that one).', vids:[{"id": "WV4E71qaQaw", "t": "weil, dass, ob: subordinating conjunctions, A2 (English)", "c": "lingoni GERMAN"}, {"id": "_YI4JF4Ywww", "t": "Phrases with dass-clauses, A2 (English)", "c": "lingoni GERMAN"}], a1t:'Word order: main clause and weil', a1:'<p>Main clause: the conjugated verb is in <b>position 2</b>. With <b>weil</b> (Kapitel 1) the verb goes to the <b>end</b>. <b>dass</b> works exactly like weil.</p><table><tr><th>Hauptsatz</th><th>Nebensatz (Verb am Ende)</th></tr><tr><td>Ich bleibe zu Hause,</td><td>weil ich müde <span class="vend">bin</span>.</td></tr><tr><td>Ich bleibe zu Hause,</td><td>weil ich morgen früh <span class="vend">aufstehe</span>.</td></tr><tr><td>Ich bleibe zu Hause,</td><td>weil ich lernen <span class="vend">muss</span>.</td></tr><tr><td>Ich bleibe zu Hause,</td><td>weil ich gestern lange <span class="vend">gearbeitet habe</span>.</td></tr></table><p>Separable verbs stay together at the end (aufstehe). With a modal verb or Perfekt, the conjugated verb is the very last word.</p>', title:'Nebensatz mit dass', instr:'Ergänze das Verb am Ende oder „das“ / „dass“.',
   html:'<p>With <b>dass</b> you say what you think, know, hope or what someone says. The <b>dass</b>-clause is a Nebensatz: the conjugated verb goes to the <b>end</b>.</p>' +
   '<table><tr><th>Hauptsatz</th><th>dass-Satz</th></tr>' +
   '<tr><td>Ich finde,</td><td>dass das Internet viele Vorteile <span class="vend">hat</span>.</td></tr>' +
   '<tr><td>Ich glaube,</td><td>dass Filme im Kino schöner <span class="vend">sind</span>.</td></tr>' +
   '<tr><td>Lena sagt,</td><td>dass sie mich heute <span class="vend">anruft</span>.</td></tr>' +
   '<tr><td>Es ist wichtig,</td><td>dass man Pausen <span class="vend">machen kann</span>.</td></tr>' +
   '<tr><td>Ich weiß,</td><td>dass du die Datei <span class="vend">gespeichert hast</span>.</td></tr></table>' +
   '<div class="tip">Typical verbs and phrases before dass: <b>finden, glauben, denken, meinen, wissen, hoffen, sagen</b>, <b>es ist wichtig / schön / schade, dass …</b>. In speaking you can also leave out dass: Ich glaube, der Film <b>ist</b> gut (then normal word order!). <b>das</b> or <b>dass</b>? If you can say <i>dieses</i> or <i>welches</i> instead, write <b>das</b>.</div>',
   items:[
    {t:'gap', q:'Ich glaube, dass das Kino am Dienstag billiger ___. (sein)', a:['ist'], e:'dass sends the verb to the end: …, dass das Kino billiger ist.', why:{'sind':'das Kino is singular → ist.'}},
    {t:'gap', q:'Lena schreibt, dass sie heute keine Zeit ___. (haben)', a:['hat'], e:'dass → verb at the end; sie (she) → hat.', why:{'habt':'habt is for ihr. sie (she) → hat.', 'haben':'sie (she, singular) → hat.'}},
    {t:'gap', q:'Ich hoffe, dass du mich morgen ___. (anrufen)', a:['anrufst'], e:'In a dass-clause a separable verb joins up at the end: anrufst.', why:{'rufst an':'At the end of a dass-clause the separable verb is one word: anrufst.', 'anrufen':'du needs the du-form: anrufst.'}},
    {t:'gap', q:'Es ist wichtig, dass man Pausen vom Handy ___. (machen)', a:['macht'], e:'man → 3rd person singular: macht, at the end.', why:{'machen':'The subject is man → macht.'}},
    {t:'mc', q:'Ich weiß, ___ du viel arbeitest.', o:['das','dass'], a:1, e:'The conjunction after ich weiß is dass (double s). das is an article or a pronoun.'},
    {t:'mc', q:'Welcher Satz ist richtig?', o:['Ich finde, dass ist das Internet toll.','Ich finde, dass das Internet toll ist.','Ich finde, das Internet ist dass toll.'], a:1, e:'dass → the verb (ist) goes to the end.'},
    {t:'gap', q:'Anil schreibt, dass er die Fotos schon ___ hat. (hochladen, Perfekt)', a:['hochgeladen'], e:'Perfekt of hochladen: hoch + ge + laden = hochgeladen.'},
    {t:'order', w:'Ich glaube, dass Kinder zu oft online sind', e:'dass → sind at the very end.'}
  ], more:[
    {t:'gap', q:'Meine Mutter findet, dass ich zu oft online ___. (sein)', a:['bin'], e:'ich → bin, at the end of the dass-clause.', why:{'ist':'The subject of the dass-clause is ich → bin.'}},
    {t:'mc', q:'___ ist mein neues Tablet.', o:['Das','Dass'], a:0, e:'Das ist … = This is …. Here das is a pronoun, not the conjunction dass.'},
    {t:'gap', q:'Ich denke, dass man ohne WLAN nicht arbeiten ___. (können)', a:['kann'], e:'Modal verb at the end: arbeiten kann.', why:{'können':'man → kann.'}},
    {t:'order', w:'Es ist schade, dass du nicht ins Kino kommst', e:'dass → the verb (kommst) goes to the end.'},
    {t:'gap', q:'Ich glaube, dass Anil gestern lange ___ ___. (arbeiten, Perfekt)', a:['gearbeitet','hat'], e:'Perfekt in a dass-clause: the participle first, then hat at the very end.', why:{'hat … gearbeitet':'In a dass-clause the conjugated verb goes last: gearbeitet hat.'}},
    {t:'gap', q:'Lena schreibt, dass sie am Wochenende in Berlin ___ ___. (sein, Perfekt)', a:['gewesen','ist'], e:'sein takes sein in the Perfekt: gewesen ist, at the end of the dass-clause.', why:{'gewesen … hat':'sein forms the Perfekt with sein: gewesen ist.', 'ist … gewesen':'In a dass-clause the conjugated verb goes last: gewesen ist.'}},
    {t:'gap', q:'Gestern ___ das Kino sehr voll, weil es einen neuen Krimi gab. (sein, Präteritum)', a:['war'], e:'sein in the past: das Kino → war.', why:{'ist':'ist is present. Gestern → war.'}},
    {t:'order', pre:'Ich finde es toll,', w:'dass du mir die Fotos geschickt hast', e:'dass + Perfekt: geschickt hast at the very end.'}
  ]}
],

hoeren: [
 { id:'k3-hb1', buch:{b:'KB', t:'1.22 und 1.23', note:'Kapitel 3, Aufgabe 2a (Umfrage, 2 Personen)'}, title:'Hören 1: Was haben Sie gestern online gemacht?', sit:'Eine Umfrage auf der Straße: Zwei Personen erzählen, welche Medien sie gestern benutzt haben.',
   items:[
    {t:'tf', q:'Person 1 liest morgens beim Frühstück die Zeitung.', a:true},
    {t:'tf', q:'Person 1 checkt die E-Mails nur im Büro.', a:false, e:'Mobil, mit dem Tablet oder dem Smartphone.'},
    {t:'mc', q:'Was hat Person 1 im Auto gemacht?', o:['ferngesehen','Radio gehört','E-Mails geschrieben'], a:1},
    {t:'tf', q:'Person 1 sieht fast nie fern.', a:true},
    {t:'mc', q:'Was hat Person 2 gestern im Internet gemacht?', o:['Songs heruntergeladen','eine Zeitung gelesen','eine DVD gekauft'], a:0},
    {t:'tf', q:'Bei Person 2 ist der Fernseher selten an.', a:false, e:'Eigentlich immer, aber die Person sieht oft nicht richtig hin.'},
    {t:'mc', q:'Was hat Person 2 online gekauft?', o:['Kinokarten für Samstag','ein E-Book','einen Laptop'], a:0}
   ]},
 { id:'k3-hb2', buch:{b:'KB', t:'1.29 bis 1.32', note:'Kapitel 3, Aufgabe 5a und b (4 Personen)'}, title:'Hören 2: Welches Gerät ist am wichtigsten?', sit:'Eine Radiosendung: Vier Personen sagen, welches Gerät für sie am wichtigsten ist.',
   items:[
    {t:'mc', q:'Person 1: Was ist wichtiger als der Laptop?', o:['das Smartphone','der Fernseher','die Spielekonsole'], a:0},
    {t:'mc', q:'Person 2: Was ist wichtiger als der Computer?', o:['das Handy','die Spielekonsole','das Radio'], a:1},
    {t:'tf', q:'Person 2 macht am Computer oft Hausaufgaben.', a:true},
    {t:'mc', q:'Person 3: Wofür ist der Computer wichtig?', o:['für die Arbeit','zum Skypen mit den Enkeln','für Computerspiele'], a:1},
    {t:'tf', q:'Für Person 3 ist der Fernseher genauso wichtig wie der Computer.', a:true},
    {t:'tf', q:'Person 4 hat ein Smartphone.', a:false, e:'Nur ein ganz normales Handy.'},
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
   text:'Mira_IN: Letzten Monat habe ich eine Woche ohne Handy gelebt. Am ersten Tag war ich total nervös, weil ich immer auf mein Handy schauen wollte. Aber nach drei Tagen habe ich gemerkt, dass ich ruhiger war. Ich habe mehr gelesen und besser geschlafen. Trotzdem: Für immer ohne Handy? Nein, danke!\n\nRavi.K: Ich finde, dass so eine Woche ohne Handy nicht realistisch ist. Ich studiere und arbeite nebenbei als Werkstudent. Meine Kollegen und meine Familie in Indien erreichen mich nur über das Handy. Ohne Handy kann ich nicht arbeiten. Aber abends um zehn mache ich alle Apps aus.\n\nOma_Gisela: Ich bin 71 und habe erst seit zwei Jahren ein Smartphone. Am wichtigsten ist für mich der Videochat mit meinen Enkeln in Kanada. Die Zeitung lese ich aber lieber auf Papier, das ist bequemer für meine Augen. Meine Enkel sagen, dass ich öfter online bin als sie!',
   gloss:[['nervös','nervous'],['merken','to notice'],['nebenbei','on the side'],['erreichen','to reach, to contact'],['der Enkel','grandchild']],
   items:[
    {t:'mc', q:'Wer hat eine Woche ohne Handy gelebt?', o:['Mira','Ravi','Gisela'], a:0},
    {t:'tf', q:'Mira war am ersten Tag ganz ruhig.', a:false, e:'„Am ersten Tag war ich total nervös.“'},
    {t:'tf', q:'Mira möchte für immer ohne Handy leben.', a:false},
    {t:'mc', q:'Wer braucht das Handy für die Arbeit?', o:['Mira','Ravi','Gisela'], a:1},
    {t:'tf', q:'Ravi macht abends um zehn alle Apps aus.', a:true},
    {t:'mc', q:'Was ist für Gisela am wichtigsten?', o:['die Zeitung auf Papier','der Videochat mit den Enkeln','das Fernsehen'], a:1},
    {t:'tf', q:'Gisela liest die Zeitung lieber auf dem Smartphone.', a:false, e:'Lieber auf Papier, das ist bequemer für ihre Augen.'}
   ]},
 { id:'k3-l2', title:'Lesen 2: Kinoprogramm für das Wochenende', kind:'Kinoprogramm · Kino am Schloss', instr:'Lies das Programm. Welcher Film passt? Richtig oder falsch?',
   text:'„Der lange Weg nach Hause“: Drama, 2 Std. 20 Min. Eine Familie aus Syrien beginnt ein neues Leben in Hamburg. Der längste Film im Programm, aber auch der schönste, sagen die Zuschauer. Freitag und Samstag um 20 Uhr.\n\n„Chaos im Büro“: Komödie, 95 Min. Ein Chef, zwei Praktikanten und ein Drucker, der nie funktioniert. Lustiger geht es nicht! Für die ganze Familie. Samstag und Sonntag um 17:30 Uhr.\n\n„Nachtzug“: Krimi, 1 Std. 50 Min. Im Nachtzug von München nach Berlin passiert ein Mord. Spannend bis zur letzten Minute. Ab 16 Jahren. Nur Freitag um 22:30 Uhr.\n\nAm Sonntag ist OmU-Tag: Alle Filme laufen im Original mit Untertiteln. Am Dienstag ist Kinotag: Alle Karten kosten nur 6 Euro statt 9,50 Euro. Karten gibt es online oder an der Kasse.',
   gloss:[['der Zuschauer','viewer, audience'],['der Mord','murder'],['OmU','original version with subtitles'],['die Kasse','ticket desk'],['statt','instead of']],
   items:[
    {t:'mc', q:'Welcher Film ist am längsten?', o:['Der lange Weg nach Hause','Chaos im Büro','Nachtzug'], a:0},
    {t:'mc', q:'Welcher Film passt für einen Nachmittag mit Kindern?', o:['Der lange Weg nach Hause','Chaos im Büro','Nachtzug'], a:1},
    {t:'tf', q:'„Nachtzug“ läuft auch am Samstag.', a:false, e:'Nur am Freitag um 22:30 Uhr.'},
    {t:'mc', q:'Wann sind die Karten am billigsten?', o:['am Freitag','am Sonntag','am Dienstag'], a:2},
    {t:'tf', q:'Am Sonntag kann man die Filme mit Untertiteln sehen.', a:true},
    {t:'tf', q:'Man kann die Karten nur online kaufen.', a:false}
   ]}
],

schreiben: [
 { id:'k3-w1', chk:[['\\bdass\\b','gi',1,'An opinion with „dass“ (Ich finde, dass …)'],['[a-zäöüß]+er als\\b','gi',1,'A comparison: -er … als'],['\\bam [a-zäöüß]+sten\\b','gi',1,'A superlative (am wichtigsten …)'],['(Vorteil|Nachteil)','i',1,'An advantage or a disadvantage']], title:'Schreiben 1: Ein Kommentar im Forum', min:40,
   task:'Im Forum „Eine Woche ohne Handy?“ (siehe Lesen 1) möchtest du auch deine Meinung schreiben (40 bis 60 Wörter).',
   points:['Welches Gerät ist für dich am wichtigsten? Warum?','Was machst du online? Wie lange pro Tag?','Was sind die Vorteile und Nachteile vom Handy? (Vergleich mit als)','Ist eine Woche ohne Handy eine gute Idee? (Ich finde, dass …)'],
   phrases:['Für mich ist … am wichtigsten, weil …','Ich bin jeden Tag ungefähr … Stunden online.','Ein Vorteil ist, dass …','Ein Nachteil ist, dass …','… ist praktischer als …','Ich finde (nicht), dass …','Meiner Meinung nach …'],
   model:'Für mich ist mein Smartphone am wichtigsten, weil ich damit mit meiner Familie in Nepal chatten kann. Ich bin jeden Tag ungefähr drei Stunden online. Ein Vorteil ist, dass man alles schnell findet. Ein Nachteil ist, dass man weniger schläft. Ein E-Book ist praktischer als ein Buch, aber ich lese lieber auf Papier. Ich finde, dass eine Woche ohne Handy eine gute Idee ist. Aber für mich ist das zu schwer.' },
 { id:'k3-w2', opt:true, chk:[['^\\s*(Hallo|Liebe|Lieber)\\b','m',1,'Greeting (Hallo …,)'],['(gesehen|geschaut|gestreamt)','i',1,'What you watched (Perfekt: … gesehen)'],['([a-zäöüß]+er als\\b|\\bam [a-zäöüß]+sten\\b)','gi',1,'A comparison or a superlative'],['\\bdass\\b','i',1,'An opinion with „dass“'],['(Grüße|Gruß|Bis bald)','i',1,'Closing (Viele Grüße)']], title:'Schreiben 2: Ein Filmtipp für eine Freundin', min:40,
   task:'Du hast am Wochenende einen Film gesehen. Schreib einer Freundin eine Nachricht (40 bis 60 Wörter).',
   points:['Welchen Film hast du gesehen? Wo? (Kino, Streaming, Fernsehen)','Was für ein Film ist das? Worum geht es? (kurz)','Wie war der Film? Was hat dir am besten gefallen?','Soll deine Freundin den Film auch sehen? Warum (nicht)?'],
   phrases:['Hallo …,','Am Samstag habe ich … gesehen.','Der Film ist eine Komödie / ein Krimi …','Es geht um …','Am besten hat mir … gefallen.','Der Film ist spannender als …','Ich glaube, dass dir der Film gefällt.','Viele Grüße'],
   model:'Hallo Mira,\nam Samstag habe ich mit Anil im Kino „Chaos im Büro“ gesehen. Das ist eine Komödie. Es geht um einen Chef und zwei Praktikanten in einer kleinen Firma. Der Film war lustiger als alle anderen Komödien in diesem Jahr! Am besten hat mir der Drucker gefallen, er funktioniert nie. Ich glaube, dass dir der Film gefällt. Am Dienstag ist Kinotag, dann kostet die Karte nur sechs Euro.\nViele Grüße\nJenisha' }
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
 { id:'k3-s4', opt:true, t:'talk', title:'Monolog: Mein Lieblingsfilm', sit:'Erzähl deinem Partner von deinem Lieblingsfilm oder deiner Lieblingsserie (1 bis 2 Minuten).',
   points:['Wie heißt der Film oder die Serie? Was für ein Film ist das?','Worum geht es? (kurz)','Wer spielt mit? Wer ist dein Lieblingsschauspieler?','Wie oft hast du ihn gesehen? Wo?','Warum gefällt er dir besser als andere Filme?'],
   model:'Mein Lieblingsfilm ist „3 Idiots“, eine Komödie aus Indien. Es geht um drei Freunde an einer Universität. Einer von ihnen findet, dass man nicht nur für Noten lernen soll. Der Film ist lustig, aber manchmal auch traurig. Ich habe ihn schon viermal gesehen, zuerst im Kino in Kathmandu und dann zu Hause. Er gefällt mir besser als viele andere Filme, weil er eine wichtige Botschaft hat: Man soll das machen, was man liebt.' }
],

aussprache: { id:'k3-aus', title:'b oder w?',
  html:'<p>German <b>w</b> sounds like English <b>v</b>: <b>W</b>asser = „Vasser“, <b>w</b>ichtig = „vichtig“. German <b>b</b> is like English b: <b>B</b>uch, <b>b</b>illig. Your lips touch for b, but for w your top teeth touch your bottom lip.</p><p>At the <b>end</b> of a word or word part, <b>b</b> sounds like <b>p</b>: gel<b>b</b> = „gelp“, Urlau<b>b</b> = „Urlaup“. And <b>v</b> is usually said like <b>f</b>: <b>V</b>ater, <b>v</b>iel. Only in foreign words is v like English v: <b>V</b>ideo, Kla<b>v</b>ier.</p><div class="tip">Practise in pairs: billig / willig, Bein / Wein, Bild / wild. Say them slowly and watch your lips in the phone camera.</div>',
  groups:[ {label:'w = [v]', words:['Wasser','wichtig','Wetter','wohnen','Werbung','schwer','Antwort','Wien','Wohnung','wann']},
           {label:'b = [b]', words:['Buch','Bild','billig','Beitrag','bequem','Bildschirm','aber','Bahn','leben','Bruder']} ],
  tongue:'Wir wollen wissen, warum Willi bei Wind und Wetter billige Bücher bestellt.',
  instr:'Welcher Buchstabe fehlt: b oder w? Sag das Wort dann laut.',
  items:[
   {t:'mc', q:'_ichtig (important)', o:['b','w'], a:1},
   {t:'mc', q:'_illig (cheap)', o:['b','w'], a:0},
   {t:'mc', q:'_erbung (advertising)', o:['b','w'], a:1},
   {t:'mc', q:'a_er (but)', o:['b','w'], a:0},
   {t:'mc', q:'Ant_ort (answer)', o:['b','w'], a:1},
   {t:'mc', q:'_equem (comfortable)', o:['b','w'], a:0},
   {t:'mc', q:'sch_er (heavy, difficult)', o:['b','w'], a:1},
   {t:'mc', q:'le_en (to live)', o:['b','w'], a:0}
  ]},

test: { id:'k3-test', items:[
 {t:'mc', q:'Womit kann man im Internet surfen?', o:['mit dem Radio','mit dem Smartphone','mit der Zeitung'], a:1, e:'You surf the internet with a smartphone: mit dem Smartphone.'},
 {t:'gap', q:'Ich habe ein paar Songs ___. (herunterladen, Partizip)', a:['heruntergeladen|runtergeladen'], e:'herunterladen → heruntergeladen. In everyday speech often runtergeladen.'},
 {t:'mc', q:'Welches Wort passt nicht?', o:['Komödie','Krimi','Ladegerät','Liebesfilm'], a:2, e:'Komödie, Krimi and Liebesfilm are kinds of film. das Ladegerät = charger.'},
 {t:'gap', q:'Mein Akku ist leer. Hast du ein ___?', a:['Ladegerät|Ladekabel'], e:'The battery is empty → you need a charger: ein Ladegerät.'},
 {t:'mc', q:'Ein Vorteil vom E-Book ist, dass …', o:['es schwerer ist.','man fast nichts tragen muss.','es teurer ist.'], a:1, e:'One e-book reader holds many books, so you carry almost nothing.'},
 {t:'gap', q:'Ein Laptop ist ___ als ein Tablet. (teuer)', a:['teurer'], e:'teuer → teurer: the e before r drops out.'},
 {t:'gap', q:'Mein Bruder ist ___ als ich. (jung)', a:['jünger'], e:'jung → jünger (umlaut).'},
 {t:'gap', q:'Heute ist das Wetter ___ als gestern. (gut)', a:['besser'], e:'gut → besser.'},
 {t:'mc', q:'Mein Handy ist genauso alt ___ dein Handy.', o:['als','wie'], a:1, e:'Same degree: genauso … wie.'},
 {t:'mc', q:'Ich sehe lieber Serien ___ Filme.', o:['als','wie'], a:0, e:'Comparative (lieber) + als.'},
 {t:'gap', q:'Welcher Film war ___? (spannend, Superlativ)', a:['am spannendsten|der spannendste'], e:'Superlative after sein: am spannendsten.'},
 {t:'gap', q:'Ich höre ___ Musik von Johnny Cash. (gern, Superlativ)', a:['am liebsten'], e:'gern → lieber → am liebsten.'},
 {t:'mc', q:'Das ist ___ Handy im Geschäft.', o:['das billigste','am billigsten','das billigere'], a:0, e:'A noun follows (Handy), so use the article form: das billigste Handy.'},
 {t:'gap', q:'Ich glaube, dass der Film um acht ___. (beginnen)', a:['beginnt'], e:'dass → verb at the end; der Film = er → beginnt.', why:{'beginnen':'der Film = er → beginnt.'}},
 {t:'mc', q:'Ich finde, ___ Kinokarten zu teuer sind.', o:['das','dass'], a:1, e:'After ich finde, the conjunction is dass (double s).'},
 {t:'gap', q:'Sie sagt, dass sie mich morgen ___. (anrufen)', a:['anruft'], e:'A separable verb at the end of a dass-clause is one word: anruft.', why:{'ruft an':'At the end of the dass-clause anrufen joins up: anruft.', 'anrufen':'sie (she) → anruft.'}},
 {t:'tf', q:'In „Wasser“ spricht man das w wie das englische v.', a:true, e:'German w sounds like English v: Wasser.'},
 {t:'tf', q:'In „gelb“ spricht man das b am Ende wie p.', a:true, e:'At the end of a word b sounds like p: gelb.'},
 {t:'mc', q:'Was bedeutet „OmU“ im Kinoprogramm?', o:['Der Film ist ohne Musik.','Der Film läuft im Original mit Untertiteln.','Der Film ist für Kinder.'], a:1, e:'OmU = Original mit Untertiteln: the film is in its original language with subtitles.'},
 {t:'order', w:'Ich hoffe, dass du heute Abend Zeit hast', e:'dass → hast at the very end.'}
]}
};

/* Book audio: track numbers from Klett's official transcript downloads (Netzwerk A2.1, CD 1) */
window.KAP[3].buch = [
  { b: 'KB', t: '1.22', note: 'Aufgabe 2a, Person 1' }, { b: 'KB', t: '1.23', note: 'Aufgabe 2a, Person 2' },
  { b: 'KB', t: '1.24', note: 'Aufgabe 4b, Gespräch 1' }, { b: 'KB', t: '1.25', note: 'Aufgabe 4b, Gespräch 2' }, { b: 'KB', t: '1.26', note: 'Aufgabe 4b, Gespräch 3' }, { b: 'KB', t: '1.27', note: 'Aufgabe 4b, Gespräch 4' },
  { b: 'KB', t: '1.28', note: 'Aufgabe 4c' },
  { b: 'KB', t: '1.29', note: 'Aufgabe 5a und b, Person 1' }, { b: 'KB', t: '1.30', note: 'Aufgabe 5a und b, Person 2' }, { b: 'KB', t: '1.31', note: 'Aufgabe 5a und b, Person 3' }, { b: 'KB', t: '1.32', note: 'Aufgabe 5a und b, Person 4' },
  { b: 'KB', t: '1.33', note: 'Aufgabe 6a (Aussprache)' }, { b: 'KB', t: '1.34', note: 'Aufgabe 6b (Aussprache)' },
  { b: 'KB', t: '1.35', note: 'Aufgabe 9b (Interview)' }, { b: 'KB', t: '1.36', note: 'Gut gesagt: Zeit gewinnen oder Wörter suchen' },
  { b: 'AB', t: '1.16', note: 'Übung 2b' }, { b: 'AB', t: '1.17', note: 'Übung 2c' }, { b: 'AB', t: '1.18', note: 'Übung 6a' }, { b: 'AB', t: '1.19', note: 'Übung 7a' },
  { b: 'AB', t: '1.20', note: 'Übung 12, Film 1' }, { b: 'AB', t: '1.21', note: 'Übung 12, Film 2' }, { b: 'AB', t: '1.22', note: 'Übung 12, Film 3' }, { b: 'AB', t: '1.23', note: 'Übung 12, Film 4' },
  { b: 'AB', t: '1.24 bis 1.29', note: 'Plattform 1, Hören Teil 1' }
];

/* Extra real-voice videos: DW "Nicos Weg" A2 (free, YouTube). Exercises + transcript on DW. */
window.KAP[3].dw = [
  { id: 'YMUUh71lMb0', t: 'Nicos Weg A2, Folge 29: Immer und überall', l: 'https://learngerman.dw.com/en/immer-und-%C3%BCberall/l-38165451' },
  { id: 'xuVnMMMztx0', t: 'Nicos Weg A2, Folge 30: Das Internet', l: 'https://learngerman.dw.com/en/das-internet/l-38162325' }
];

/* Core words: the must-know A2 words of this chapter. The rest is optional. */
window.KAP[3].core = ['k3-001','k3-002','k3-003','k3-005','k3-006','k3-007','k3-008','k3-010','k3-015','k3-017','k3-018',
  'k3-021','k3-022','k3-023','k3-025','k3-027','k3-030','k3-031','k3-033','k3-036','k3-037','k3-038',
  'k3-042','k3-045','k3-049','k3-051','k3-052','k3-053','k3-056','k3-057','k3-058','k3-059','k3-063','k3-064','k3-065','k3-066','k3-069','k3-070'];
