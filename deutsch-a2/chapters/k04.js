/* Kapitel 4: Große und kleine Gefühle. Original material written for this site. */
(window.KAP = window.KAP || {})[4] = {
n: 4, title: 'Große und kleine Gefühle', en: 'Big and small feelings', hours: 10,
intro: 'In diesem Kapitel geht es um Feste, Einladungen und Gefühle. Du lernst, wie man gratuliert, sich bedankt und auf eine Einladung antwortet. Du sagst mit „wenn“, was in einer Situation passiert (Wenn ich Zeit habe, komme ich.), und du lernst die Adjektivendungen nach der, die, das: der neue Kollege, mit dem kleinen Kind. Und du lernst Feste in Norddeutschland kennen, zum Beispiel die Kieler Woche.',
goals: [
 ['gratulieren und Glückwünsche schreiben', 'congratulate and write good wishes'],
 ['mich für eine Einladung oder ein Geschenk bedanken', 'thank someone for an invitation or a present'],
 ['auf eine Einladung antworten: zusagen oder absagen', 'reply to an invitation: accept or decline'],
 ['über Gefühle sprechen: Ich freue mich, ich bin traurig …', 'talk about feelings: I am happy, I am sad …'],
 ['Bedingungen nennen mit „wenn“', 'give conditions with “wenn” (if / when)'],
 ['Personen und Dinge genauer beschreiben: der neue Kollege', 'describe people and things more exactly: the new colleague'],
 ['Freude und Bedauern ausdrücken: Wie schön! Wie schade!', 'express joy and regret: How nice! What a pity!'],
 ['Informationen über ein Fest verstehen und einen Blogeintrag schreiben', 'understand information about a festival and write a blog post'],
 ['mit Gefühl sprechen: fröhlich, ärgerlich, traurig', 'speak with feeling: cheerful, annoyed, sad']
],
culture: { title: 'Landeskunde: Feste im Norden', html:
 '<p>Im Norden von Deutschland gibt es viele große Feste am Wasser. Das bekannteste ist die <b>Kieler Woche</b> in Kiel, immer in der letzten ganzen Woche im Juni. Sie ist das größte Segelfest der Welt: Tausende Segler kommen mit ihren Booten. Aber die meisten Besucher kommen wegen der Konzerte, der Stände mit Essen aus vielen Ländern und des großen Feuerwerks. Der Eintritt ist frei.</p>' +
 '<p>In Hamburg feiert man jedes Jahr im Mai den <b>Hafengeburtstag</b>: Viele Schiffe fahren durch den Hafen, es gibt Musik und Essen. Und in Bremen gibt es im Oktober den <b>Freimarkt</b>, ein sehr altes Volksfest mit Karussells, ähnlich wie das Oktoberfest in München. Die Leute rufen dort „Ischa Freimaak!“ (Bremer Dialekt für „Das ist ja Freimarkt!“).</p>' +
 '<p>Bei privaten Festen ist in Deutschland vieles anders als in Nepal oder Indien: Zu einer Geburtstagsparty bringt man ein kleines Geschenk oder Blumen mit. Achtung: Man gratuliert <b>nicht vor</b> dem Geburtstag, das bringt nach altem Glauben Pech! Wer Geburtstag hat, lädt oft selbst ein und bringt im Büro Kuchen für die Kollegen mit. Auf eine Einladung antwortet man, ob man kommt oder nicht, und zwar rechtzeitig. Und wer nicht kommen kann, sagt kurz, warum.</p>' },

vocab: [
 // Feste und Ereignisse
 {id:'k4-001', de:'das Fest', pl:'die Feste', en:'festival (e.g. Kieler Woche)', ex:'Die Kieler Woche ist ein großes Fest.', g:'Feste und Ereignisse'},
 {id:'k4-002', de:'feiern', f:'hat gefeiert', en:'to celebrate', ex:'Wir feiern am Samstag meinen Geburtstag.', g:'Feste und Ereignisse'},
 {id:'k4-003', de:'die Feier', pl:'die Feiern', en:'party, celebration (private)', ex:'Die Feier beginnt um 19 Uhr.', g:'Feste und Ereignisse'},
 {id:'k4-004', de:'die Hochzeit', pl:'die Hochzeiten', en:'wedding', ex:'Jonas und Mira laden uns zur Hochzeit ein.', g:'Feste und Ereignisse'},
 {id:'k4-005', de:'heiraten', f:'hat geheiratet', en:'to marry, to get married', ex:'Sie haben im Mai geheiratet.', g:'Feste und Ereignisse'},
 {id:'k4-006', de:'die Geburt', pl:'die Geburten', en:'birth', ex:'Herzlichen Glückwunsch zur Geburt eures Sohnes!', g:'Feste und Ereignisse'},
 {id:'k4-007', de:'das Baby', pl:'die Babys', en:'baby', ex:'Das Baby schläft endlich.', g:'Feste und Ereignisse'},
 {id:'k4-008', de:'der Schulanfang', en:'first day of school', ex:'Zum Schulanfang bekommen Kinder in Deutschland eine Schultüte.', g:'Feste und Ereignisse'},
 {id:'k4-009', de:'das Jubiläum', pl:'die Jubiläen', en:'anniversary (e.g. at work)', ex:'Frau Berger feiert ihr Jubiläum: 25 Jahre in der Firma.', g:'Feste und Ereignisse'},
 {id:'k4-010', de:'der Abschied', pl:'die Abschiede', en:'farewell', ex:'Zum Abschied haben die Kollegen eine kleine Feier gemacht.', g:'Feste und Ereignisse'},
 {id:'k4-011', de:'die Prüfung', pl:'die Prüfungen', en:'exam', ex:'Ich habe die Prüfung bestanden!', g:'Feste und Ereignisse'},
 {id:'k4-012', de:'bestehen', f:'hat bestanden', en:'to pass (an exam)', ex:'Wenn ich die Prüfung bestehe, feiern wir.', g:'Feste und Ereignisse'},
 {id:'k4-013', de:'das Ereignis', pl:'die Ereignisse', en:'event', ex:'Die Hochzeit war das schönste Ereignis im Jahr.', g:'Feste und Ereignisse'},
 {id:'k4-014', de:'das Feuerwerk', pl:'die Feuerwerke', en:'fireworks', ex:'Um Mitternacht gibt es ein Feuerwerk.', g:'Feste und Ereignisse'},
 {id:'k4-015', de:'der Stand', pl:'die Stände', en:'stall, stand', ex:'An diesem Stand gibt es Fischbrötchen.', g:'Feste und Ereignisse'},
 {id:'k4-016', de:'der Eintritt', en:'admission, entry (fee)', ex:'Der Eintritt ist frei.', g:'Feste und Ereignisse'},
 {id:'k4-017', de:'stattfinden', f:'es findet statt, hat stattgefunden', en:'to take place', ex:'Das Fest findet im Juni statt.', g:'Feste und Ereignisse'},
 {id:'k4-018', de:'der Besucher', pl:'die Besucher', en:'visitor', ex:'Jedes Jahr kommen sehr viele Besucher nach Kiel.', g:'Feste und Ereignisse'},
 // Einladen und Danken
 {id:'k4-019', de:'die Einladung', pl:'die Einladungen', en:'invitation', ex:'Vielen Dank für die Einladung!', g:'Einladen und Danken'},
 {id:'k4-020', de:'einladen', f:'er lädt ein, hat eingeladen', en:'to invite', ex:'Ich lade dich zu meiner Party ein.', g:'Einladen und Danken'},
 {id:'k4-021', de:'zusagen', f:'hat zugesagt', en:'to accept (an invitation)', ex:'Fast alle Kollegen haben zugesagt.', g:'Einladen und Danken'},
 {id:'k4-022', de:'absagen', f:'hat abgesagt', en:'to decline, to cancel', ex:'Leider muss ich absagen, ich bin krank.', g:'Einladen und Danken'},
 {id:'k4-023', de:'sich bedanken', f:'hat sich bedankt', en:'to say thank you', ex:'Ich möchte mich für das Geschenk bedanken.', g:'Einladen und Danken'},
 {id:'k4-024', de:'der Dank', en:'thanks', ex:'Vielen Dank für deine Hilfe!', g:'Einladen und Danken'},
 {id:'k4-025', de:'gratulieren', f:'hat gratuliert', en:'to congratulate', ex:'Ich gratuliere dir zum Geburtstag!', g:'Einladen und Danken'},
 {id:'k4-026', de:'der Glückwunsch', pl:'die Glückwünsche', en:'congratulations, good wishes', ex:'Herzlichen Glückwunsch zur Hochzeit!', g:'Einladen und Danken'},
 {id:'k4-027', de:'wünschen', f:'hat gewünscht', en:'to wish', ex:'Ich wünsche dir alles Gute!', g:'Einladen und Danken'},
 {id:'k4-028', de:'das Geschenk', pl:'die Geschenke', en:'present, gift', ex:'Das Geschenk ist für dich.', g:'Einladen und Danken'},
 {id:'k4-029', de:'schenken', f:'hat geschenkt', en:'to give (as a present)', ex:'Was schenkst du deiner Freundin?', g:'Einladen und Danken'},
 {id:'k4-030', de:'die Karte', pl:'die Karten', en:'card', ex:'Wir schreiben eine Karte zur Hochzeit.', g:'Einladen und Danken'},
 {id:'k4-031', de:'die Überraschung', pl:'die Überraschungen', en:'surprise', ex:'Die Party ist eine Überraschung für Lena.', g:'Einladen und Danken'},
 {id:'k4-032', de:'der Gast', pl:'die Gäste', en:'guest', ex:'Wir haben zwanzig Gäste eingeladen.', g:'Einladen und Danken'},
 {id:'k4-033', de:'mitbringen', f:'hat mitgebracht', en:'to bring (along)', ex:'Soll ich einen Salat mitbringen?', g:'Einladen und Danken'},
 {id:'k4-034', de:'vorbeikommen', f:'ist vorbeigekommen', en:'to drop by', ex:'Kommt doch am Sonntag vorbei!', g:'Einladen und Danken'},
 {id:'k4-035', de:'herzlich', en:'warm, warmly, cordial', ex:'Herzliche Grüße aus Ingolstadt!', g:'Einladen und Danken'},
 {id:'k4-036', de:'Alles Gute!', en:'All the best!', ex:'Alles Gute zum Geburtstag!', g:'Einladen und Danken'},
 {id:'k4-037', de:'Viel Glück!', en:'Good luck!', ex:'Viel Glück bei der Prüfung!', g:'Einladen und Danken'},
 // Gefühle
 {id:'k4-038', de:'das Gefühl', pl:'die Gefühle', en:'feeling', ex:'Das ist ein schönes Gefühl.', g:'Gefühle'},
 {id:'k4-039', de:'sich freuen (über + Akk.)', f:'hat sich gefreut', en:'to be happy (about)', ex:'Ich freue mich über dein Geschenk.', g:'Gefühle'},
 {id:'k4-040', de:'sich freuen (auf + Akk.)', f:'hat sich gefreut', en:'to look forward (to)', ex:'Wir freuen uns auf die Party!', g:'Gefühle'},
 {id:'k4-041', de:'sich ärgern (über + Akk.)', f:'hat sich geärgert', en:'to be annoyed (about)', ex:'Ich ärgere mich über den Regen.', g:'Gefühle'},
 {id:'k4-042', de:'die Freude', en:'joy', ex:'Vor Freude hat sie geweint.', g:'Gefühle'},
 {id:'k4-043', de:'die Angst', pl:'die Ängste', en:'fear', ex:'Hast du Angst vor der Prüfung?', g:'Gefühle'},
 {id:'k4-044', de:'froh', en:'glad (Ich bin froh, dass …)', ex:'Ich bin froh, dass du da bist.', g:'Gefühle'},
 {id:'k4-045', de:'glücklich', en:'happy', ex:'Die beiden sind sehr glücklich.', g:'Gefühle'},
 {id:'k4-046', de:'traurig', en:'sad', ex:'Wenn es lange regnet, bin ich oft traurig.', g:'Gefühle'},
 {id:'k4-047', de:'wütend', en:'angry, furious', ex:'Warum bist du so wütend?', g:'Gefühle'},
 {id:'k4-048', de:'ärgerlich', en:'annoyed; annoying (ärgerlich)', ex:'Das ist wirklich ärgerlich!', g:'Gefühle'},
 {id:'k4-049', de:'nervös', en:'nervous', ex:'Vor der Prüfung bin ich immer nervös.', g:'Gefühle'},
 {id:'k4-050', de:'aufgeregt', en:'excited, worked up', ex:'Am ersten Schultag ist das Kind sehr aufgeregt.', g:'Gefühle'},
 {id:'k4-051', de:'überrascht', en:'surprised', ex:'Lena war total überrascht.', g:'Gefühle'},
 {id:'k4-052', de:'stolz (auf + Akk.)', en:'proud (of)', ex:'Meine Eltern sind stolz auf mich.', g:'Gefühle'},
 {id:'k4-053', de:'enttäuscht', en:'disappointed', ex:'Ich war enttäuscht, weil niemand gekommen ist.', g:'Gefühle'},
 {id:'k4-054', de:'zufrieden', en:'satisfied, content', ex:'Mit dem Fest sind alle zufrieden.', g:'Gefühle'},
 {id:'k4-055', de:'die Laune', pl:'die Launen', en:'mood (gute / schlechte Laune)', ex:'Bei Sonne habe ich gute Laune.', g:'Gefühle'},
 {id:'k4-056', de:'lachen', f:'hat gelacht', en:'to laugh', ex:'Wir haben den ganzen Abend gelacht.', g:'Gefühle'},
 {id:'k4-057', de:'weinen', f:'hat geweint', en:'to cry', ex:'Bei Hochzeiten weint meine Mutter immer.', g:'Gefühle'},
 {id:'k4-058', de:'die Sorge', pl:'die Sorgen', en:'worry', ex:'Mach dir keine Sorgen!', g:'Gefühle'},
 {id:'k4-059', de:'das Heimweh', en:'homesickness', ex:'An Dashain habe ich oft Heimweh.', g:'Gefühle'},
 // Reaktionen
 {id:'k4-060', de:'Wie schön!', en:'How nice!', ex:'Ihr heiratet? Wie schön!', g:'Reaktionen'},
 {id:'k4-061', de:'Wie schade!', en:'What a pity!', ex:'Du kannst nicht kommen? Wie schade!', g:'Reaktionen'},
 {id:'k4-062', de:'So ein Pech!', en:'Such bad luck!', ex:'Dein Fahrrad ist kaputt? So ein Pech!', g:'Reaktionen'},
 {id:'k4-063', de:'So ein Glück!', en:'What luck!', ex:'Du hast eine Reise gewonnen? So ein Glück!', g:'Reaktionen'},
 {id:'k4-064', de:'Das tut mir leid.', en:'I am sorry.', ex:'Es tut mir leid, dass du krank bist.', g:'Reaktionen'},
 {id:'k4-065', de:'Wie unangenehm!', en:'How embarrassing! How awkward!', ex:'Ich habe seinen Namen vergessen. Wie unangenehm!', g:'Reaktionen'},
 {id:'k4-066', de:'Das freut mich!', en:'I am glad (to hear that)!', ex:'Du hast die Stelle bekommen? Das freut mich!', g:'Reaktionen'},
 {id:'k4-067', de:'Na und?', en:'So what?', ex:'Es regnet. Na und? Wir feiern trotzdem.', g:'Reaktionen'},
 {id:'k4-068', de:'der Wunsch', pl:'die Wünsche', en:'wish', ex:'Hast du einen Wunsch zum Geburtstag?', g:'Reaktionen'},
 {id:'k4-069', de:'gewinnen', f:'hat gewonnen', en:'to win', ex:'Er hat eine Reise nach Sevilla gewonnen.', g:'Reaktionen'},
 {id:'k4-070', de:'die Stimmung', pl:'die Stimmungen', en:'atmosphere (at an event)', ex:'Die Stimmung auf dem Fest war super.', g:'Reaktionen'}
],

grammar: [
 { id:'k4-g1', vid:{id:'TrYNDG5ipvc',t:'A2 Lesson 8: Konjunktion „wenn“, Nebensatz',min:10}, easy:'<b>wenn</b> = if or whenever. Like weil and dass, it sends the verb to the <b>end</b>: Ich komme, <b>wenn</b> ich Zeit <b>habe</b>. You can also start with the wenn-part. Then the main sentence starts with its verb, so two verbs meet at the comma: <b>Wenn</b> ich Zeit <b>habe</b>, <b>komme</b> ich. Pattern: verb , verb.', vids:[{"id": "4812WHY9R7Q", "t": "wenn, bevor, damit, obwohl, A2 (English)", "c": "lingoni GERMAN"}, {"id": "T3gxG9oAT04", "t": "if or when? als, wenn, ob, wann, A2 (English)", "c": "lingoni GERMAN"}], a1t:'Sentence bracket: modal verbs and separable verbs', a1:'<p>In a <b>main sentence</b> the verb that fits the person is in position 2, and the second part of the verb goes to the <b>end</b> (the „Satzklammer“).</p><table><tr><th></th><th>Position 2</th><th>…</th><th>Ende</th></tr><tr><td>Ich</td><td><b>kann</b></td><td>am Samstag nicht</td><td><b>kommen</b>.</td></tr><tr><td>Wir</td><td><b>laden</b></td><td>alle Kollegen</td><td><b>ein</b>.</td></tr><tr><td>Lena</td><td><b>hat</b></td><td>eine Party</td><td><b>gemacht</b>.</td></tr><tr><td>Am Sonntag</td><td><b>kommt</b></td><td>meine Familie</td><td><b>vorbei</b>.</td></tr></table><p>In a <b>side sentence</b> (weil, dass, wenn) both parts go to the end, and the verb that fits the person is last: …, weil ich nicht <b>kommen kann</b>. …, wenn ihr alle <b>einladet</b>.</p>', title:'Nebensatz mit wenn', instr:'Ergänze das Verb am Ende oder bilde den Satz mit „wenn“.',
   html:'<p><b>wenn</b> = <i>if</i> (a condition) or <i>whenever</i> (every time). The verb that fits the person goes to the <b>end</b> of the wenn-part.</p>' +
   '<table><tr><th>Hauptsatz</th><th>Nebensatz mit wenn</th></tr>' +
   '<tr><td>Ich komme gern,</td><td>wenn ich Zeit <span class="vend">habe</span>.</td></tr>' +
   '<tr><td>Wir feiern,</td><td>wenn du die Prüfung <span class="vend">bestehst</span>.</td></tr>' +
   '<tr><td>Ich bin traurig,</td><td>wenn ich meine Familie nicht sehen <span class="vend">kann</span>.</td></tr>' +
   '<tr><td>Ruf mich an,</td><td>wenn du in Kiel <span class="vend">ankommst</span>.</td></tr></table>' +
   '<table><tr><th>Nebensatz zuerst</th><th>Hauptsatz: Verb zuerst!</th></tr>' +
   '<tr><td>Wenn ich Zeit <span class="vend">habe</span>,</td><td><span class="hl">komme</span> ich gern.</td></tr>' +
   '<tr><td>Wenn es regnet,</td><td><span class="hl">bleiben</span> wir zu Hause.</td></tr>' +
   '<tr><td>Wenn Lena Geburtstag <span class="vend">hat</span>,</td><td><span class="hl">bringt</span> sie Kuchen mit.</td></tr></table>' +
   '<div class="tip">Trick: <b>verb , verb</b>. When the sentence starts with wenn, the comma stands between two verbs. Separable verbs stay together at the end: wenn du <b>ankommst</b>. For something that happened only <b>once in the past</b> German uses <b>als</b> (Als ich ein Kind war, …). You will learn that in Kapitel 9.</div>' +
    '<p>You can put a <b>dann</b> after the comma. It changes nothing, the verb still comes next: Wenn es regnet, <b>dann bleiben</b> wir zu Hause.</p>',
   items:[
    {t:'gap', q:'Ich komme zu deiner Party, wenn ich nicht arbeiten ___. (müssen)', a:['muss'], e:'wenn sends the verb to the end: …, wenn ich nicht arbeiten muss.', why:{'müssen':'ich → muss.', 'musst':'musst is for du. ich → muss.'}},
    {t:'gap', q:'Wenn das Wetter schön ___, gehen wir zum Hafen. (sein)', a:['ist'], e:'In the wenn-part the verb is last: Wenn das Wetter schön ist, …', why:{'sind':'das Wetter is singular → ist.'}},
    {t:'gap', q:'Ruf mich an, wenn du in Kiel ___. (ankommen)', a:['ankommst'], e:'A separable verb joins up at the end of a wenn-part: ankommst.', why:{'kommst an':'In a wenn-part the separable verb is one word at the end: ankommst.', 'ankommen':'du → ankommst.', 'ankommt':'ankommt is for er/sie. du → ankommst.'}},
    {t:'mc', q:'Wenn ich Zeit habe, ___', o:['ich komme gern.','komme ich gern.','gern ich komme.'], a:1, e:'After the wenn-part the main sentence starts with the verb: verb , verb.'},
    {t:'mc', q:'Ich bin immer nervös, ___ ich eine Prüfung habe.', o:['wenn','dass','denn'], a:0, e:'A condition / every time → wenn. dass gives content; denn gives a reason with normal word order.'},
    {t:'gap', q:'Wenn du Hilfe ___, sag es mir. (brauchen)', a:['brauchst'], e:'du → brauchst, at the end of the wenn-part.', why:{'brauchen':'du → brauchst.', 'braucht':'braucht is for er/sie/ihr. du → brauchst.'}},
    {t:'mc', q:'Welcher Satz ist richtig?', o:['Wenn es regnet, wir bleiben zu Hause.','Wenn es regnet, bleiben wir zu Hause.','Wenn regnet es, bleiben wir zu Hause.'], a:1, e:'wenn-part first → the main sentence starts with the verb: bleiben wir.'},
    {t:'order', w:'Wenn ich Geburtstag habe, backe ich einen Kuchen', e:'verb , verb: habe (end of the wenn-part), then backe (start of the main sentence).'}
  ], more:[
    {t:'gap', q:'Wir feiern, wenn du die Prüfung ___. (bestehen)', a:['bestehst'], e:'du → bestehst, at the end of the wenn-part.', why:{'bestehen':'du → bestehst.', 'besteht':'besteht is for er/sie/ihr. du → bestehst.'}},
    {t:'gap', q:'Wenn ihr Lust ___, kommt doch am Sonntag vorbei. (haben)', a:['habt'], e:'ihr → habt, at the end of the wenn-part.', why:{'haben':'ihr → habt.', 'hat':'hat is for er/sie. ihr → habt.'}},
    {t:'mc', q:'Wenn Anil Heimweh hat, ___ er seine Mutter an.', o:['ruft','anruft','rufen'], a:0, e:'Main sentence after the wenn-part: verb first, the prefix at the end: ruft … an.'},
    {t:'order', w:'Ich freue mich, wenn du mich besuchst', e:'wenn → besuchst goes to the end.'},
    {t:'gap', q:'Letztes Jahr ___ ich zur Kieler Woche gefahren. (Perfekt: haben oder sein?)', a:['bin'], e:'fahren is a movement → Perfekt with sein: ich bin gefahren.', why:{'habe':'Movement from A to B (fahren) → sein: ich bin gefahren.'}},
    {t:'gap', q:'Auf der Hochzeit ___ wir die ganze Nacht getanzt. (Perfekt: haben oder sein?)', a:['haben'], e:'tanzen is not a change of place → haben: wir haben getanzt.', why:{'sind':'tanzen takes haben: wir haben getanzt.'}},
    {t:'gap', q:'Lena ___ gestern Geburtstag und war sehr glücklich. (haben, Präteritum)', a:['hatte'], e:'haben in the past: sie hatte.', why:{'hat':'hat is present. gestern → hatte.'}},
    {t:'order', pre:'Ich war ein bisschen traurig,', w:'weil du nicht gekommen bist', e:'weil + Perfekt with sein: gekommen bist at the very end.'},
    {t:'mc', q:'Wenn du am Samstag Zeit hast, dann ___.', o:['wir gehen auf das Fest','gehen wir auf das Fest','auf das Fest wir gehen'], a:1, e:'After wenn …, dann the verb comes next: dann gehen wir.'}
  ]},
 { id:'k4-g2', vid:{id:'xxQf741CH-k',t:'A2 Lesson 5: Adjektivendungen, Nominativ',min:15}, easy:'Before a noun, an adjective needs an ending. After <b>der, die, das</b> it is easy: the ending is <b>-e</b> or <b>-en</b>. Nominativ: always <b>-e</b> (der neu<b>e</b> Kollege, die neu<b>e</b> Kollegin, das neu<b>e</b> Handy), only plural has <b>-en</b> (die neu<b>en</b> Kollegen). Akkusativ: the same, only masculine changes to <b>-en</b>: den neu<b>en</b> Kollegen.', vids:[{"id": "bKREZ6jxr6E", "t": "Adjective endings, Nominativ, A2 (English)", "c": "lingoni GERMAN"}, {"id": "s2GRqZEOybo", "t": "Adjective endings, Akkusativ, A2 (English)", "c": "lingoni GERMAN"}], a1t:'der, die, das in Nominativ and Akkusativ', a1:'<p>Nominativ = the subject (Who? What?). Akkusativ = the object (Whom? What?), for example after <b>haben, brauchen, kaufen, sehen, es gibt</b> and after <b>für, ohne</b>. Only <b>der</b> changes to <b>den</b>.</p><table><tr><th></th><th>maskulin</th><th>feminin</th><th>neutral</th><th>Plural</th></tr><tr><td>Nominativ</td><td>der / ein</td><td>die / eine</td><td>das / ein</td><td>die / –</td></tr><tr><td>Akkusativ</td><td><b>den</b> / <b>einen</b></td><td>die / eine</td><td>das / ein</td><td>die / –</td></tr></table><p>Der Kuchen ist lecker. → Ich esse <b>den</b> Kuchen. Die Party ist toll. → Ich mag die Party.</p>', title:'Adjektive nach der, die, das: Nominativ und Akkusativ', instr:'Ergänze die Endung: -e oder -en?',
   html:'<p>An adjective <b>after der, die, das</b> (and dieser, jeder, welcher) gets only two possible endings: <b>-e</b> or <b>-en</b>.</p>' +
   '<table><tr><th></th><th>maskulin</th><th>feminin</th><th>neutral</th><th>Plural</th></tr>' +
   '<tr><td>Nominativ</td><td>der neu<span class="hl">e</span> Kollege</td><td>die neu<span class="hl">e</span> Kollegin</td><td>das neu<span class="hl">e</span> Handy</td><td>die neu<span class="hl">en</span> Kollegen</td></tr>' +
   '<tr><td>Akkusativ</td><td>den neu<span class="hl">en</span> Kollegen</td><td>die neu<span class="hl">e</span> Kollegin</td><td>das neu<span class="hl">e</span> Handy</td><td>die neu<span class="hl">en</span> Kollegen</td></tr></table>' +
   '<p>Beispiele: <b>Der</b> klein<b>e</b> Park ist schön. Ich mag <b>den</b> klein<b>en</b> Park. <b>Die</b> bunt<b>en</b> Lichter sind toll.</p>' +
   '<div class="tip">Trick: <b>-e</b> appears only in five places: all of Nominativ singular plus Akkusativ feminin and neutral. Everything else is <b>-en</b>. After sein there is no ending: Der Park ist <b>schön</b>. But: der <b>schöne</b> Park.</div>',
   items:[
    {t:'gap', q:'Der neu___ Kollege heißt Anil.', a:['e'], e:'der + adjective in the Nominativ singular → -e: der neue Kollege.', why:{'en':'Nominativ singular after der: -e. -en is for Akkusativ masculine and plural.', 'er':'-er comes after ein (ein neuer Kollege). After der: -e.'}},
    {t:'gap', q:'Ich finde den blau___ Pullover schön.', a:['en'], e:'den = Akkusativ masculine → -en: den blauen Pullover.', why:{'e':'Akkusativ masculine (den) always takes -en: den blauen.', 'er':'After den the ending is -en.'}},
    {t:'gap', q:'Die klein___ Kinder spielen im Garten.', a:['en'], e:'Plural after die → -en: die kleinen Kinder.', why:{'e':'Kinder is plural. Plural after die: -en.'}},
    {t:'gap', q:'Das groß___ Feuerwerk beginnt um 23 Uhr.', a:['e'], e:'das, Nominativ singular → -e: das große Feuerwerk.', why:{'es':'-es comes after ein (ein großes). After das: -e.', 'en':'Nominativ singular after das: -e.'}},
    {t:'gap', q:'Hast du die lecker___ Torte gesehen?', a:['e'], e:'die Torte, Akkusativ feminine = like Nominativ: -e.', why:{'en':'die Torte is feminine singular. Akkusativ feminine stays -e.'}},
    {t:'mc', q:'Wir besuchen ___ Fest am Hafen.', o:['das alte','das alten','den alten'], a:0, e:'das Fest, Akkusativ neuter = same as Nominativ: das alte Fest.'},
    {t:'mc', q:'Ich habe ___ Freund von Lena eingeladen.', o:['der nette','den netten','den nette'], a:1, e:'der Freund in the Akkusativ → den + -en: den netten Freund.'},
    {t:'mc', q:'Wie findest du ___ Schuhe?', o:['die neue','die neuen','den neuen'], a:1, e:'Schuhe is plural → die neuen Schuhe.'}
  ], more:[
    {t:'gap', q:'Der rot___ Luftballon ist schon kaputt.', a:['e'], e:'der, Nominativ singular → -e.', why:{'en':'The balloon is the subject (Nominativ) → -e.'}},
    {t:'gap', q:'Wir brauchen den groß___ Tisch für die Party.', a:['en'], e:'den → -en: den großen Tisch.', why:{'e':'den (Akkusativ masculine) → -en.'}},
    {t:'gap', q:'Welches schön___ Kleid ziehst du an?', a:['e'], e:'welch- works like das: welches schöne Kleid (-e).', why:{'es':'welches already shows -es. The adjective takes -e.', 'en':'das Kleid, Akkusativ neuter → -e.'}},
    {t:'order', w:'Die neue Kollegin bringt einen Kuchen mit', e:'die neue Kollegin (Nominativ feminine -e); mitbringen splits: bringt … mit.'},
    {t:'gap', q:'Die neu___ Nachbarin heißt Mira.', a:['e'], e:'die + feminine noun in the Nominativ → -e.', why:{'en':'Nominativ singular after die: -e.'}},
    {t:'gap', q:'Ich kenne den nett___ Kellner im Café am Hafen.', a:['en'], e:'den (Akkusativ masculine) → -en.', why:{'e':'After den the ending is always -en.'}},
    {t:'gap', q:'Wir besuchen das groß___ Fest in Kiel.', a:['e'], e:'das in the Akkusativ = like the Nominativ → -e.', why:{'en':'das (neuter) in the Akkusativ stays -e.', 'es':'After das the adjective takes -e.'}},
    {t:'gap', q:'Die bunt___ Luftballons hängen schon an der Wand.', a:['en'], e:'Plural after die → -en.', why:{'e':'Luftballons is plural → -en.'}},
    {t:'gap', q:'Hast du den lang___ Brief von Oma gelesen?', a:['en'], e:'den (Akkusativ masculine) → -en.', why:{'e':'After den the ending is -en.'}},
    {t:'gap', q:'Dieser klein___ Kuchen ist für Lena.', a:['e'], e:'dieser works like der: Nominativ masculine → -e.', why:{'er':'dieser already ends in -er. The adjective takes -e.', 'en':'Nominativ singular → -e.'}},
    {t:'gap', q:'Jedes neu___ Baby bekommt in der Firma ein kleines Geschenk.', a:['e'], e:'jedes works like das: Nominativ neuter → -e.', why:{'es':'jedes already shows -es; the adjective takes -e.'}},
    {t:'gap', q:'Welche schön___ Karte schicken wir Jonas und Mira?', a:['e'], e:'welche (feminine singular, Akkusativ) works like die → -e.', why:{'en':'Karte is feminine singular → -e. Only the plural takes -en here.'}},
    {t:'gap', q:'Ich finde die alt___ Fotos von der Hochzeit toll.', a:['en'], e:'die + plural noun (Fotos) → -en.', why:{'e':'Fotos is plural → -en.'}},
    {t:'mc', q:'Wir laden ___ Kollegen zur Party ein.', o:['den neuen','der neue','den neue'], a:0, e:'einladen + Akkusativ: der Kollege → den neuen Kollegen (the noun gets -n too).'},
    {t:'mc', q:'___ Torte schmeckt super!', o:['Die leckere','Die leckeren','Der leckere'], a:0, e:'die Torte is the subject (Nominativ singular) → die leckere Torte.'},
    {t:'mc', q:'Wie findest du ___ Geschenke?', o:['die teuren','die teure','den teuren'], a:0, e:'Geschenke is plural → die teuren.'},
    {t:'mc', q:'Ich bringe ___ Salat mit.', o:['den grünen','das grüne','der grüne'], a:0, e:'der Salat in the Akkusativ → den grünen Salat.'},
    {t:'order', w:'Die Gäste bringen den leckeren Nachtisch mit', e:'den leckeren Nachtisch: Akkusativ masculine -en; mitbringen splits: bringen … mit.'}
  ]},
 { id:'k4-g3', vid:{id:'OXuWyGG6-Rg',t:'A2 Lesson 7: Adjektivendungen, Dativ',min:13}, easy:'Dativ is the easiest case for adjective endings: after <b>dem, der, dem, den</b> the ending is <b>always -en</b>. mit dem nett<b>en</b> Kollegen, mit der nett<b>en</b> Kollegin, mit dem klein<b>en</b> Kind, mit den klein<b>en</b> Kindern. Remember: the Dativ plural noun gets an extra <b>-n</b> too.', vids:[{"id": "G7hoAS2Zzzk", "t": "Adjective endings, Dativ, A2 (English)", "c": "lingoni GERMAN"}], a1t:'Dativ: articles and prepositions', a1:'<p>The Dativ answers <b>Wem?</b> (to whom) and comes after these prepositions: <b>aus, bei, mit, nach, seit, von, zu</b>, and after verbs like <b>helfen, danken, gratulieren, gefallen, gehören, schmecken</b>.</p><table><tr><th></th><th>maskulin</th><th>feminin</th><th>neutral</th><th>Plural</th></tr><tr><td>Nominativ</td><td>der</td><td>die</td><td>das</td><td>die</td></tr><tr><td>Dativ</td><td><b>dem</b></td><td><b>der</b></td><td><b>dem</b></td><td><b>den</b> + -n</td></tr><tr><td>Dativ (ein)</td><td>einem</td><td>einer</td><td>einem</td><td>–</td></tr></table><p>Ich gratuliere <b>dem</b> Kollegen. Ich danke <b>der</b> Chefin. Ich helfe <b>den</b> Kinder<b>n</b>. zu → <b>zum</b> (zu dem), <b>zur</b> (zu der).</p>', title:'Adjektive nach der, die, das: Dativ', instr:'Ergänze die Endung oder wähle die richtige Form.',
   html:'<p>In the <b>Dativ</b>, an adjective after der, die, das always ends in <b>-en</b>.</p>' +
   '<table><tr><th></th><th>maskulin</th><th>feminin</th><th>neutral</th><th>Plural</th></tr>' +
   '<tr><td>Dativ</td><td>mit dem nett<span class="hl">en</span> Kollegen</td><td>mit der nett<span class="hl">en</span> Kollegin</td><td>mit dem klein<span class="hl">en</span> Kind</td><td>mit den klein<span class="hl">en</span> Kinder<span class="hl">n</span></td></tr></table>' +
   '<p><b>All endings after der, die, das at a glance:</b></p>' +
   '<table><tr><th></th><th>maskulin</th><th>feminin</th><th>neutral</th><th>Plural</th></tr>' +
   '<tr><td>Nominativ</td><td>-e</td><td>-e</td><td>-e</td><td>-en</td></tr>' +
   '<tr><td>Akkusativ</td><td>-en</td><td>-e</td><td>-e</td><td>-en</td></tr>' +
   '<tr><td>Dativ</td><td>-en</td><td>-en</td><td>-en</td><td>-en</td></tr></table>' +
   '<div class="tip">Typical with Dativ: <b>zum</b> ersten Mal, <b>zum</b> 30. Geburtstag, <b>zur</b> bestandenen Prüfung, auf <b>dem</b> groß<b>en</b> Fest. Herzlichen Glückwunsch <b>zur</b> neu<b>en</b> Wohnung!</div>',
   items:[
    {t:'gap', q:'Ich fahre mit dem neu___ Fahrrad zur Arbeit.', a:['en'], e:'mit + Dativ; after dem the adjective ends in -en.', why:{'e':'Dativ after dem → always -en.', 'em':'The article (dem) already shows the Dativ; the adjective takes -en.'}},
    {t:'gap', q:'Herzlichen Glückwunsch zur bestanden___ Prüfung!', a:['en'], e:'zur = zu der (Dativ) → -en.', why:{'e':'zur = zu der → Dativ → -en.'}},
    {t:'gap', q:'Wir sprechen mit den nett___ Nachbarn.', a:['en'], e:'Dativ plural after den → -en (and the noun gets -n: Nachbarn).', why:{'e':'Dativ plural → -en.'}},
    {t:'mc', q:'Ich gratuliere ___ Kollegin.', o:['die neue','der neuen','den neuen'], a:1, e:'gratulieren + Dativ → der Kollegin: feminine Dativ = der, adjective -en.'},
    {t:'mc', q:'Das Geschenk ist von ___ Leuten aus dem Büro.', o:['den lieben','der lieben','die lieben'], a:0, e:'von + Dativ plural → den lieben Leuten.'},
    {t:'mc', q:'Wir feiern in ___ Restaurant am Hafen.', o:['das kleine','dem kleinen','dem kleine'], a:1, e:'in + Dativ (Wo?) → dem kleinen Restaurant.'},
    {t:'gap', q:'Bei dem schön___ Wetter ist die Stimmung super.', a:['en'], e:'bei + Dativ → dem schönen Wetter (-en).', why:{'e':'bei + Dativ → -en.'}},
    {t:'order', w:'Wir danken den lieben Gästen für die Geschenke', e:'danken + Dativ plural: den lieben Gästen (adjective -en, noun -n).'}
  ], more:[
    {t:'gap', q:'Herzlichen Glückwunsch zum neu___ Job!', a:['en'], e:'zum = zu dem (Dativ) → -en.', why:{'e':'zum = zu dem → Dativ → -en.'}},
    {t:'mc', q:'Er hilft ___ Frau mit dem Koffer.', o:['der alten','die alte','dem alten'], a:0, e:'helfen + Dativ; die Frau → der alten Frau.'},
    {t:'gap', q:'Ich wohne bei der nett___ Familie Schneider.', a:['en'], e:'bei + Dativ → der netten Familie (-en, also for feminine).', why:{'e':'bei + Dativ → -en, also for feminine nouns.'}},
    {t:'mc', q:'Welche Form ist Nominativ?', o:['der kleine Hund','dem kleinen Hund','den kleinen Hund'], a:0, e:'Nominativ: der kleine Hund. dem = Dativ, den = Akkusativ.'},
    {t:'gap', q:'Wir feiern mit den neu___ Kollegen.', a:['en'], e:'mit + Dativ plural → den neuen Kollegen.', why:{'e':'Dativ plural → -en.'}},
    {t:'gap', q:'Das klein___ Café am Hafen ist sehr gemütlich.', a:['e'], e:'das, Nominativ singular → -e.', why:{'en':'The café is the subject (Nominativ) → -e.', 'es':'After das the adjective takes -e.'}},
    {t:'gap', q:'Ich danke der lieb___ Nachbarin für die Blumen.', a:['en'], e:'danken + Dativ; der (feminine Dativ) → -en.', why:{'e':'danken takes Dativ: der lieben Nachbarin (-en).'}},
    {t:'gap', q:'Wir haben den ganz___ Abend gelacht.', a:['en'], e:'den ganzen Abend (a time phrase in the Akkusativ masculine) → -en.', why:{'e':'After den the ending is -en.'}},
    {t:'gap', q:'Auf dem groß___ Fest gab es Fischbrötchen.', a:['en'], e:'auf + Dativ (Wo?) → dem großen Fest.', why:{'e':'After dem the ending is -en.', 'es':'The article dem shows the case; the adjective takes -en.'}},
    {t:'gap', q:'Die nett___ Gäste bleiben bis Mitternacht.', a:['en'], e:'Plural (Gäste) after die → -en.', why:{'e':'Gäste is plural → -en.'}},
    {t:'gap', q:'Wie gefällt dir die neu___ Wohnung?', a:['e'], e:'die Wohnung is the subject here (Nominativ) → -e.', why:{'en':'die Wohnung is the subject (Nominativ): -e. dir is the Dativ.'}},
    {t:'gap', q:'Anil schreibt dem alt___ Freund aus Pokhara eine Karte.', a:['en'], e:'schreiben + Dativ (to whom?) → dem alten Freund.', why:{'e':'After dem the ending is -en.'}},
    {t:'gap', q:'Das ist ein Geschenk von der ganz___ Familie.', a:['en'], e:'von + Dativ → der ganzen Familie.', why:{'e':'von + Dativ → -en.'}},
    {t:'mc', q:'Ich gratuliere ___ Kind zum Geburtstag.', o:['dem kleinen','das kleine','den kleinen'], a:0, e:'gratulieren + Dativ; das Kind → dem kleinen Kind.'},
    {t:'mc', q:'Wir sitzen unter ___ Baum im Garten.', o:['dem alten','den alten','der alte'], a:0, e:'Wo? → Dativ; der Baum → unter dem alten Baum.'},
    {t:'mc', q:'Siehst du ___ Feuerwerk über dem Wasser?', o:['das schöne','dem schönen','das schönen'], a:0, e:'sehen + Akkusativ; das Feuerwerk → das schöne (same as the Nominativ).'},
    {t:'mc', q:'Nach ___ Party räumen wir zusammen auf.', o:['der langen','die lange','dem langen'], a:0, e:'nach + Dativ; die Party → der langen Party.'},
    {t:'order', w:'Wir gratulieren der netten Kollegin zur bestandenen Prüfung', e:'gratulieren + Dativ: der netten Kollegin; zur (= zu der) bestandenen Prüfung.'}
  ]}
],

hoeren: [
 { id:'k4-hb1', buch:{b:'KB', t:'1.37 bis 1.39', note:'Kapitel 4, Aufgabe 1b (3 Gespräche)'}, title:'Hören 1: Drei Feste, drei Gefühle', sit:'Drei kurze Gespräche: Menschen bereiten etwas vor oder feiern etwas. Was ist los?',
   items:[
    {t:'mc', q:'Gespräch 1: Was bereiten die Freunde vor?', o:['eine Hochzeit','ein Fest für ein Baby','einen Geburtstag'], a:1},
    {t:'tf', q:'Gespräch 1: Das Baby kommt in einer halben Stunde nach Hause.', a:true},
    {t:'tf', q:'Gespräch 1: Die Störche aus Papier haben sie im Geschäft gekauft.', a:false, e:'Sie haben die Störche selbst gemacht.'},
    {t:'mc', q:'Gespräch 2: Was ist heute für Raffael?', o:['sein erster Schultag','sein Geburtstag','sein letzter Schultag'], a:0},
    {t:'tf', q:'Gespräch 2: Raffael darf die Schultüte sofort aufmachen.', a:false, e:'Erst nach der Schule.'},
    {t:'mc', q:'Gespräch 3: Wie lange arbeitet Frau Berger schon in der Firma?', o:['15 Jahre','20 Jahre','25 Jahre'], a:2},
    {t:'tf', q:'Gespräch 3: Frau Berger bekommt ein Geschenk von der Geschäftsleitung.', a:true}
   ]},
 { id:'k4-hb2', buch:{b:'KB', t:'1.40 und 1.41', note:'Kapitel 4, Aufgabe 8a (Gespräch A und B)'}, title:'Hören 2: Björn in Kiel', sit:'Björn ist in Kiel. Zuerst telefoniert er mit Clara, dann trifft er einen alten Bekannten.',
   items:[
    {t:'tf', q:'Gespräch A: In Kiel hat es die ganze Zeit geregnet.', a:true},
    {t:'mc', q:'Wie geht es Björn?', o:['Er ist erkältet und hat Halsschmerzen.','Er hat Bauchschmerzen.','Es geht ihm super.'], a:0},
    {t:'tf', q:'Clara sagt: „Bleib lieber im Hotel.“', a:false, e:'Er soll rausgehen, dann wird seine Laune besser.'},
    {t:'mc', q:'Wie ist das Wetter jetzt?', o:['Es regnet immer noch.','Die Sonne scheint.','Es schneit.'], a:1},
    {t:'mc', q:'Gespräch B: Wie lange haben sich Björn und Matthias nicht gesehen?', o:['ein Jahr','fünf Jahre','zehn Jahre'], a:1},
    {t:'tf', q:'Der Vater von Matthias segelt.', a:true},
    {t:'mc', q:'Wann und wo treffen sie sich?', o:['um 19 Uhr im Hafenrestaurant','um 9 Uhr im Hotel','um 17 Uhr am Bahnhof'], a:0}
   ]},
 { id:'k4-hb3', opt:true, buch:{b:'AB', t:'1.30 bis 1.33', note:'Übung 3b (4 Nachrichten auf dem Anrufbeantworter)'}, title:'Hören 3: Antworten auf eine Einladung', sit:'Sonja hat zu ihrer Party eingeladen. Vier Freunde sprechen auf ihren Anrufbeantworter. Wer kommt, wer kommt nicht?',
   items:[
    {t:'mc', q:'Wann ist die Party?', o:['am Freitag','am Samstag','am Sonntag'], a:1},
    {t:'mc', q:'Nachricht 1: Wann kommt Momo?', o:['schon um 19 Uhr','erst um 21 Uhr','gar nicht'], a:1, e:'Momo kommt erst an diesem Tag aus dem Urlaub zurück.'},
    {t:'mc', q:'Nachricht 2: Was möchte Anja wissen?', o:['ob sie Patrick mitbringen kann','wann die Party beginnt','was sie mitbringen soll'], a:0},
    {t:'mc', q:'Nachricht 3: Warum kommt Emma nicht?', o:['Sie ist krank.','Ihr Vater feiert seinen 60. Geburtstag.','Sie muss arbeiten.'], a:1},
    {t:'tf', q:'Nachricht 4: Tom kann bis zum Ende der Party bleiben.', a:false, e:'Er muss um zehn gehen, weil er später noch arbeitet.'}
   ]},
 { id:'k4-hb4', opt:true, buch:{b:'AB', t:'1.34', note:'Übung 8c (Hannes und Anja)'}, title:'Hören 4: So ein Glück!', sit:'Hannes ruft Anja an. Er hat eine große Neuigkeit.',
   items:[
    {t:'mc', q:'Wer hat eine Reise gewonnen?', o:['Hannes','Anja'], a:0},
    {t:'mc', q:'Wohin geht die Reise?', o:['nach Kiel','nach Sevilla','nach Rom'], a:1},
    {t:'tf', q:'Anja braucht Geld für die Reise.', a:false, e:'Sie braucht kein Geld, nur Zeit.'},
    {t:'mc', q:'Wie viel hat Hannes für die Lose bezahlt?', o:['2 Euro','5 Euro','10 Euro'], a:2, e:'Fünf Lose, zwei Euro pro Stück.'},
    {t:'mc', q:'Wie lange bleiben sie in Sevilla?', o:['zwei Tage','vier Tage','eine Woche'], a:1}
   ]}
],
diktat: { id:'k4-dik', s:[
 'Vielen Dank für die Einladung!',
 'Leider kann ich am Samstag nicht kommen.',
 'Wenn ich Zeit habe, komme ich gern vorbei.',
 'Der neue Kollege bringt einen Kuchen mit.',
 'Herzlichen Glückwunsch zur bestandenen Prüfung!',
 'Ich freue mich schon auf das große Fest.'
]},

lesen: [
 { id:'k4-l1', title:'Lesen 1: Anils Blog von der Kieler Woche', kind:'Blog · anil-in-deutschland.de', instr:'Lies die drei Blogeinträge. Welche Überschrift passt? Richtig oder falsch?',
   text:'Freitag, 23. Juni\nIch bin in Kiel! Mein Kollege Jonas kommt aus Kiel und hat mich eingeladen. Leider hat es heute den ganzen Tag geregnet, und meine neuen Schuhe waren nach zehn Minuten nass. Wie ärgerlich! Wir sind dann in ein kleines Café gegangen und haben Fischbrötchen gegessen. Jonas sagt: „Wenn es in Kiel regnet, wartest du einfach zehn Minuten.“ Mal sehen …\n\nSamstag, 24. Juni\nHeute war der schönste Tag! Die Sonne hat geschienen, und am Hafen waren tausend Segelboote. An den vielen Ständen gab es Essen aus der ganzen Welt. Und dann habe ich etwas Tolles gefunden: einen Stand mit Momos aus Nepal! Der nette Koch kommt aus Pokhara. Wir haben eine halbe Stunde Nepali gesprochen. Ich war so glücklich!\n\nSonntag, 25. Juni\nHeute fahre ich zurück nach Ingolstadt. Ich bin ein bisschen traurig, weil die Tage so schnell vorbei waren. Gestern Abend gab es noch ein großes Feuerwerk über dem Wasser. Wenn ich nächstes Jahr Urlaub bekomme, fahre ich wieder hin, und dann nehme ich Jenisha und Sushil mit!',
   gloss:[['nass','wet'],['das Fischbrötchen','fish sandwich'],['das Segelboot','sailing boat'],['der Koch','cook'],['vorbei','over, past']],
   items:[
    {t:'mc', q:'Welche Überschrift passt zu Freitag?', o:['Regen und Fischbrötchen','Ein Stück Heimat','Abschied von Kiel'], a:0},
    {t:'mc', q:'Welche Überschrift passt zu Samstag?', o:['Regen und Fischbrötchen','Ein Stück Heimat','Abschied von Kiel'], a:1},
    {t:'mc', q:'Welche Überschrift passt zu Sonntag?', o:['Regen und Fischbrötchen','Ein Stück Heimat','Abschied von Kiel'], a:2},
    {t:'tf', q:'Anil ist allein nach Kiel gefahren und kennt dort niemanden.', a:false, e:'Sein Kollege Jonas kommt aus Kiel und hat ihn eingeladen.'},
    {t:'tf', q:'Am Freitag hat Anil sich über das Wetter geärgert.', a:true},
    {t:'mc', q:'Warum war Anil am Samstag so glücklich?', o:['Er hat einen Preis gewonnen.','Er hat einen Koch aus Nepal getroffen.','Er ist mit einem Segelboot gefahren.'], a:1},
    {t:'tf', q:'Anil möchte nächstes Jahr wieder zur Kieler Woche fahren.', a:true}
   ]},
 { id:'k4-l2', title:'Lesen 2: Eine Einladung und eine Dankeskarte', kind:'Einladung · Dankeskarte', instr:'Lies die Einladung und die Karte. Richtig oder falsch? Oder wähle die richtige Antwort.',
   text:'Liebe Kolleginnen und Kollegen,\nich werde 30! Das möchte ich mit euch feiern. Die Party ist am Freitag, 14. Juli, ab 19 Uhr in meinem Garten (Gartenweg 12). Für Essen und Getränke ist gesorgt. Wenn ihr wollt, könnt ihr gern einen Salat oder einen Nachtisch mitbringen. Bitte sagt mir bis Montag Bescheid, ob ihr kommt. Wenn es regnet, feiern wir im Keller, also keine Sorge!\nIch freue mich auf euch!\nLena\n\nLiebe Lena,\nvielen Dank für die wunderschöne Party! Das leckere Essen, die tolle Musik und die nette Stimmung … es war ein super Abend. Und den kleinen Kuchen in Form von einer 30 haben wir alle fotografiert! Entschuldige, dass ich so früh gegangen bin, aber ich musste am Samstag um sechs Uhr arbeiten.\nHerzliche Grüße\nMonika Berger',
   gloss:[['für etwas ist gesorgt','something is taken care of'],['der Nachtisch','dessert'],['Bescheid sagen','to let someone know'],['der Keller','basement, cellar'],['entschuldige','sorry, excuse me']],
   items:[
    {t:'mc', q:'Warum macht Lena eine Party?', o:['Sie hat Geburtstag.','Sie hat eine neue Wohnung.','Sie hat geheiratet.'], a:0},
    {t:'tf', q:'Die Gäste müssen Getränke mitbringen.', a:false, e:'Für Essen und Getränke ist gesorgt. Salat oder Nachtisch kann man mitbringen, wenn man will.'},
    {t:'mc', q:'Bis wann sollen die Kollegen antworten?', o:['bis Freitag','bis Montag','bis Samstag'], a:1},
    {t:'tf', q:'Wenn es regnet, gibt es keine Party.', a:false, e:'Dann feiern sie im Keller.'},
    {t:'tf', q:'Die Party hat Frau Berger gut gefallen.', a:true},
    {t:'mc', q:'Warum ist Frau Berger früh gegangen?', o:['Sie war krank.','Sie musste am nächsten Morgen früh arbeiten.','Die Musik war zu laut.'], a:1}
   ]}
],

schreiben: [
 { id:'k4-w1', chk:[['^\\s*(Liebe|Lieber|Hallo)\\b','m',1,'Greeting (Liebe Lena,)'],['(Dank|danke)','i',1,'Say thank you for the invitation'],['\\bwenn\\b','gi',1,'A sentence with „wenn“'],['(leider|gern|kommen)','i',1,'Say if you come (gern / leider)'],['(Grüße|Gruß|Bis bald)','i',1,'Closing (Viele Grüße)']], title:'Schreiben 1: Antwort auf eine Einladung', min:40,
   task:'Lena hat dich zu ihrer Geburtstagsparty eingeladen (siehe Lesen 2). Schreib ihr eine Antwort (40 bis 60 Wörter).',
   points:['Bedanke dich für die Einladung.','Sag, ob du kommst. Wenn nicht: Warum nicht?','Frag, was du mitbringen sollst, oder mach einen Vorschlag.','Schreib einen Satz mit „wenn“.'],
   phrases:['Liebe Lena,','vielen Dank für deine Einladung!','Ich komme sehr gern.','Leider kann ich nicht kommen, weil …','Soll ich … mitbringen?','Wenn du möchtest, bringe ich … mit.','Wenn ich früher fertig bin, …','Viele Grüße'],
   model:'Liebe Lena,\nvielen Dank für deine Einladung! Ich komme sehr gern, aber ich muss bis 19 Uhr arbeiten. Wenn ich pünktlich fertig bin, bin ich um halb acht bei dir. Soll ich etwas mitbringen? Wenn du möchtest, mache ich einen Nudelsalat mit Gemüse.\nIch freue mich auf die Party!\nViele Grüße\nAnil' },
 { id:'k4-w2', opt:true, chk:[['\\bwenn\\b','gi',1,'A sentence with „wenn“'],['\\b(der|die|das|den|dem) [a-zäöüß]+(e|en) [A-ZÄÖÜ]','g',2,'Adjectives after der/die/das (die bunten Lichter)'],['(freue|froh|glücklich|traurig|Heimweh|stolz|aufgeregt)','i',1,'A feeling'],['(feiert|feiern|Fest)','i',1,'What people do at the festival']], title:'Schreiben 2: Ein Blogeintrag über ein Fest', min:50,
   task:'Schreib einen Blogeintrag über ein Fest in deiner Heimat oder in deiner Stadt (50 bis 70 Wörter).',
   points:['Wie heißt das Fest? Wann und wo findet es statt?','Was machen die Leute? Was isst man?','Was gefällt dir am besten?','Wie fühlst du dich an diesem Fest? (Ich freue mich, wenn … / Ich habe Heimweh, wenn …)'],
   phrases:['Das wichtigste Fest in Nepal ist …','Es findet im … statt.','Die ganze Familie …','Man isst …','Am besten gefällt mir …','Wenn …, bin ich glücklich.','Wenn ich nicht zu Hause bin, habe ich Heimweh.'],
   model:'Das wichtigste Fest in Nepal ist Dashain. Es findet im Herbst statt und dauert fünfzehn Tage. Die ganze Familie kommt zusammen, und die jungen Leute bekommen von den Älteren Tika und Segen. Am besten gefallen mir die großen Schaukeln aus Bambus und die bunten Drachen am Himmel. Dieses Jahr feiere ich in Ingolstadt. Wenn ich mit meiner Familie telefoniere, bin ich glücklich, aber ich habe auch ein bisschen Heimweh.' }
],

sprechen: [
 { id:'k4-s1', t:'shadow', title:'Nachsprechen: Feste und Gefühle', lines:[
   'Herzlichen Glückwunsch zum Geburtstag!',
   'Vielen Dank für die Einladung, ich komme gern.',
   'Leider kann ich nicht kommen. Wie schade!',
   'Wenn ich Zeit habe, komme ich vorbei.',
   'Ich freue mich schon auf das Fest.',
   'Der neue Kollege ist wirklich nett.',
   'Du hast die Prüfung bestanden? Super!',
   'Das tut mir leid. Gute Besserung!' ]},
 { id:'k4-s2', opt:true, t:'cards', title:'Partner-Spiel: Fragen zu Festen', sit:'Wie Goethe A2, Sprechen Teil 1: Zieh eine Karte, frag deinen Partner, er oder sie antwortet. Dann tauscht ihr.', theme:'Thema: Feste und Gefühle',
   words:['Geburtstag?','Lieblingsfest?','Geschenk?','Party?','Hochzeit?','nervös?','Heimweh?','glücklich?','Feuerwerk?','Einladung?','Familie?','ärgern?'],
   model:[['Wie feierst du deinen Geburtstag?','Meistens koche ich für meine Freunde. Wenn das Wetter schön ist, grillen wir.'],['Was ist dein Lieblingsfest?','Mein Lieblingsfest ist Tihar, weil die ganze Stadt voller Lichter ist.'],['Wann bist du nervös?','Ich bin nervös, wenn ich eine Prüfung habe.'],['Worüber ärgerst du dich?','Ich ärgere mich, wenn der Bus zu spät kommt.']] },
 { id:'k4-s3', t:'role', title:'Rollenspiel: Eine Abschiedsparty planen', sit:'Wie Goethe A2, Sprechen Teil 3: Eure Kollegin Frau Schmid geht in Rente. Ihr plant zusammen eine kleine Feier im Büro. Sprecht über Tag, Uhrzeit, Essen und Geschenk und macht Vorschläge.',
   a:{ who:'Kollege/Kollegin A', tasks:['Mach einen Vorschlag für den Tag.','Sag, was du zum Essen machen kannst.','Schlag ein Geschenk vor.','Reagiere auf die Ideen von B (Gute Idee! / Ich weiß nicht …).'] },
   b:{ who:'Kollege/Kollegin B', tasks:['Reagiere auf den Tag. Wenn er nicht passt: Mach einen anderen Vorschlag.','Sag, was du mitbringst.','Mach einen anderen Vorschlag für das Geschenk.','Fasst zusammen: Wer macht was?'] },
   phrases:['Was hältst du von Freitag?','Am Freitag kann ich leider nicht. Wie wäre es mit Donnerstag?','Wenn alle Zeit haben, machen wir es um 15 Uhr.','Ich kann einen Kuchen backen.','Wir können ihr … schenken.','Gute Idee! / Das ist zu teuer.','Also: Du machst …, und ich …'],
   model:[{s:'A', t:'Frau Schmid geht bald in Rente. Wollen wir eine kleine Feier machen?'},{s:'B', t:'Ja, gern! Was hältst du von Freitag?'},{s:'A', t:'Freitag ist gut. Wenn alle Zeit haben, machen wir es um drei Uhr.'},{s:'B', t:'Super. Ich kann einen Apfelkuchen backen.'},{s:'A', t:'Und ich bringe Kaffee und Getränke mit. Was schenken wir ihr?'},{s:'B', t:'Sie liebt ihren Garten. Wie wäre es mit einem schönen Gutschein für das Gartencenter?'},{s:'A', t:'Gute Idee! Ich sammle das Geld. Und wir schreiben eine große Karte.'}] },
 { id:'k4-s4', opt:true, t:'talk', title:'Monolog: Mein schönstes Fest', sit:'Wie Goethe A2, Sprechen Teil 2: Erzähl deinem Partner von einem Fest, das du nie vergisst (1 bis 2 Minuten).',
   points:['Was für ein Fest war das? Wann und wo?','Wer war da?','Was habt ihr gemacht, gegessen, getrunken?','Was war das schönste Erlebnis?','Wie hast du dich gefühlt?'],
   model:'Das schönste Fest war die Hochzeit von meiner Cousine in Kathmandu vor drei Jahren. Die Hochzeit hat drei Tage gedauert, und über dreihundert Gäste waren da. Am ersten Tag haben die Frauen getanzt und gesungen. Es gab sehr viel leckeres Essen, zum Beispiel Dal Bhat, Sel Roti und Süßigkeiten. Am schönsten war der Moment, als meine Cousine in ihrem roten Kleid gekommen ist. Ich war sehr glücklich, aber ein bisschen traurig war ich auch, weil sie jetzt in einer anderen Stadt wohnt.' }
],

aussprache: { id:'k4-aus', title:'Mit Gefühl sprechen',
  html:'<p>In German, the <b>melody</b> shows your feeling. When you are happy or surprised, your voice goes <b>up</b> and is loud and fast: Wie <b>schön</b>! ↗ When you are sad or sorry, your voice goes <b>down</b> and is quiet and slow: Wie <b>schade</b>. ↘ When you are annoyed, you speak short and hard: So ein <b>Mist</b>! When something does not matter to you, the voice goes <b>up</b> at the end: Na <b>und</b>? ↗</p><p>Listen to Kursbuch track 1.43 to 1.45: the same sentence sounds fröhlich, ärgerlich, traurig or gestresst. Then try it yourself with „Heute regnet es schon wieder.“ in four different ways.</p><div class="tip">Practise in pairs: one person says a sentence with a feeling, the other guesses the feeling. Also try saying the word „Kuchen“ only, but happy, angry, sad, tired.</div>',
  groups:[ {label:'Freude ↗', words:['Super!','Wie schön!','Toll!','Das freut mich!','So ein Glück!','Herzlichen Glückwunsch!']},
           {label:'Bedauern / Ärger ↘', words:['Wie schade!','So ein Pech!','Das tut mir leid.','Wie unangenehm!','Oh nein!']},
           {label:'Gleichgültigkeit ↗', words:['Na und?','Und?','Na und? Ist doch egal.']} ],
  tongue:'Fröhliche Frösche feiern fünf Feste, aber Fritz findet Feiern furchtbar.',
  instr:'Was sagst du? Wähle die passende Reaktion und sag sie dann laut mit Gefühl.',
  items:[
   {t:'mc', q:'Dein Freund hat die Prüfung bestanden.', o:['Wie schade!','Super, herzlichen Glückwunsch!','Na und?'], a:1},
   {t:'mc', q:'Deine Freundin kann nicht zu deiner Party kommen.', o:['Wie schön!','Oh, wie schade!','Toll!'], a:1},
   {t:'mc', q:'Du hast den Namen deiner neuen Nachbarin vergessen.', o:['Wie unangenehm!','So ein Glück!','Das freut mich!'], a:0},
   {t:'mc', q:'Dein Kollege hat eine Reise gewonnen.', o:['So ein Pech!','So ein Glück!','Das tut mir leid.'], a:1},
   {t:'mc', q:'Deine Nachbarin ist krank.', o:['Das tut mir leid. Gute Besserung!','Super!','Na und?'], a:0},
   {t:'mc', q:'Jemand sagt: „Du hast einen Fehler gemacht.“ Du findest das nicht schlimm.', o:['Na und?','Wie schön!','Herzlichen Glückwunsch!'], a:0},
   {t:'tf', q:'Wenn man sich freut, geht die Stimme meistens nach oben.', a:true},
   {t:'tf', q:'„Wie schade!“ sagt man laut und schnell, mit der Stimme nach oben.', a:false, e:'Bedauern: eher leise und langsam, die Stimme geht nach unten.'}
  ]},

test: { id:'k4-test', items:[
 {t:'mc', q:'Was sagt man zur Hochzeit?', o:['Gute Besserung!','Herzlichen Glückwunsch!','Viel Glück bei der Prüfung!'], a:1, e:'For a wedding (or a birthday) you say: Herzlichen Glückwunsch!'},
 {t:'gap', q:'Vielen Dank für die ___! Ich komme gern. (invitation)', a:['Einladung'], e:'die Einladung = invitation.'},
 {t:'mc', q:'Ich kann leider nicht kommen. Ich muss ___.', o:['zusagen','absagen','einladen'], a:1, e:'You can’t come → absagen (to decline). zusagen = to accept.'},
 {t:'mc', q:'Welches Wort ist kein Gefühl?', o:['glücklich','traurig','Feuerwerk','wütend'], a:2, e:'glücklich, traurig and wütend are feelings. das Feuerwerk = fireworks.'},
 {t:'gap', q:'Ich freue mich ___ die Party am Samstag. (look forward to)', a:['auf'], e:'A future event (the party on Saturday) → sich freuen auf.', why:{'über':'über is for something that has already happened. Future → auf.', 'für':'sich freuen goes with auf (future) or über (now / past).'}},
 {t:'gap', q:'Ich ärgere mich ___ den Regen.', a:['über'], e:'sich ärgern über + Akkusativ: über den Regen.', why:{'auf':'sich ärgern always goes with über.'}},
 {t:'gap', q:'Wenn ich Zeit ___, komme ich. (haben)', a:['habe'], e:'wenn → the verb goes to the end; ich → habe.', why:{'hat':'ich → habe.', 'haben':'ich → habe.'}},
 {t:'mc', q:'Wenn es regnet, ___', o:['wir feiern im Keller.','feiern wir im Keller.','im Keller wir feiern.'], a:1, e:'wenn-part first → the main sentence starts with the verb: feiern wir.'},
 {t:'gap', q:'Ruf mich an, wenn du zu Hause ___. (ankommen)', a:['ankommst'], e:'A separable verb at the end of a wenn-part is one word: ankommst.', why:{'kommst an':'In a wenn-part the separable verb is one word: ankommst.', 'ankommen':'du → ankommst.'}},
 {t:'order', w:'Wenn ich nervös bin, trinke ich Tee', e:'verb , verb: bin (end of the wenn-part), trinke (start of the main sentence).'},
 {t:'gap', q:'Der klein___ Junge hat heute Schulanfang.', a:['e'], e:'der, Nominativ singular → -e.', why:{'en':'Nominativ singular → -e.', 'er':'-er comes after ein. After der: -e.'}},
 {t:'gap', q:'Ich habe den neu___ Kollegen eingeladen.', a:['en'], e:'den (Akkusativ masculine) → -en.', why:{'e':'After den the ending is -en.'}},
 {t:'gap', q:'Die bunt___ Lichter sind wunderschön.', a:['en'], e:'Plural → -en.', why:{'e':'Lichter is plural → -en.'}},
 {t:'mc', q:'Wie findest du ___ Kleid?', o:['das rote','das roten','den roten'], a:0, e:'das Kleid in the Akkusativ (neuter) → das rote.'},
 {t:'gap', q:'Wir feiern mit den lieb___ Nachbarn.', a:['en'], e:'mit + Dativ plural → -en.', why:{'e':'Dativ plural → -en.'}},
 {t:'mc', q:'Herzlichen Glückwunsch ___ neuen Wohnung!', o:['zum','zur','zu den'], a:1, e:'die Wohnung (feminine) → zu der = zur.'},
 {t:'mc', q:'Deine Freundin hat ihr Handy verloren. Du sagst:', o:['So ein Pech!','Wie schön!','So ein Glück!'], a:0, e:'Bad luck for her → So ein Pech!'},
 {t:'tf', q:'In Deutschland gratuliert man nicht vor dem Geburtstag.', a:true, e:'People say congratulating before the birthday brings bad luck.'},
 {t:'mc', q:'Was ist die Kieler Woche?', o:['ein großes Fest mit Segelbooten in Kiel','eine Woche Ferien für Schüler','ein Filmfestival in Berlin'], a:0, e:'The Kieler Woche is the world’s biggest sailing festival, in Kiel in June.'},
 {t:'tf', q:'Wenn man traurig ist, spricht man oft leise und langsam.', a:true, e:'Sad or sorry: quiet and slow, and the voice goes down.'}
]}
};

/* Book audio: track numbers from Klett's official transcript downloads (Netzwerk A2.1, CD 1) */
window.KAP[4].buch = [
  { b: 'KB', t: '1.37', note: 'Aufgabe 1b, Gespräch 1' }, { b: 'KB', t: '1.38', note: 'Aufgabe 1b, Gespräch 2' }, { b: 'KB', t: '1.39', note: 'Aufgabe 1b, Gespräch 3' },
  { b: 'KB', t: '1.40', note: 'Aufgabe 8a, Gespräch A' }, { b: 'KB', t: '1.41', note: 'Aufgabe 8a, Gespräch B' },
  { b: 'KB', t: '1.42', note: 'Gut gesagt: Wie unangenehm!' },
  { b: 'KB', t: '1.43', note: 'Aufgabe 9a (Aussprache)' }, { b: 'KB', t: '1.44', note: 'Aufgabe 9b (Aussprache)' }, { b: 'KB', t: '1.45', note: 'Aufgabe 9c (Aussprache)' },
  { b: 'KB', t: '1.46', note: 'Aufgabe 10a und b (Lied)' },
  { b: 'AB', t: '1.30', note: 'Übung 3b, Nachricht 1' }, { b: 'AB', t: '1.31', note: 'Übung 3b, Nachricht 2' }, { b: 'AB', t: '1.32', note: 'Übung 3b, Nachricht 3' }, { b: 'AB', t: '1.33', note: 'Übung 3b, Nachricht 4' },
  { b: 'AB', t: '1.34', note: 'Übung 8c' }, { b: 'AB', t: '1.35', note: 'Übung 9 (Aussprache)' },
  { b: 'AB', t: '1.36', note: 'Das kann ich nach Kapitel 4, R1, Text 1' }, { b: 'AB', t: '1.37', note: 'Das kann ich nach Kapitel 4, R1, Text 2' }
];

/* Extra real-voice videos: DW "Nicos Weg" A2 (free, YouTube). Exercises + transcript on DW. */
window.KAP[4].dw = [
  { id: '3E5-72iBE-g', t: 'Nicos Weg A2, Folge 57: Feste und Feiertage', l: 'https://learngerman.dw.com/en/feste-und-feiertage/l-38263408' },
  { id: 'ucwxX2lkbVM', t: 'Nicos Weg A2, Folge 59: Was passiert, wenn …?', l: 'https://learngerman.dw.com/en/was-passiert-wenn/l-38263473' },
  { id: 'f2H3Nn06sZw', t: 'Nicos Weg A2, Folge 61: Herzlichen Glückwunsch!', l: 'https://learngerman.dw.com/en/herzlichen-gl%C3%BCckwunsch/l-38260975' }
];

/* Core words: the must-know A2 words of this chapter. The rest is optional. */
window.KAP[4].core = ['k4-001','k4-002','k4-003','k4-004','k4-005','k4-011','k4-012','k4-017',
  'k4-019','k4-020','k4-021','k4-022','k4-023','k4-025','k4-026','k4-027','k4-028','k4-029','k4-032','k4-033',
  'k4-038','k4-039','k4-040','k4-041','k4-043','k4-044','k4-045','k4-046','k4-049','k4-051','k4-052','k4-053','k4-055',
  'k4-060','k4-061','k4-062','k4-064','k4-069'];
