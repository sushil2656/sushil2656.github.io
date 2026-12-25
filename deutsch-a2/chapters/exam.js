/* Practice exam in the format of the Goethe-Zertifikat A2, plus the bridge to B1. All texts and tasks are original.
   Listening uses the free official practice test of the Goethe-Institut (real voices), linked, not copied. */
window.EXAM = {
  links: {
    online: 'https://bfu.goethe.de/a2_mod_2MX5/hoeren.php',
    page: 'https://www.goethe.de/de/spr/prf/ueb/pa2.html',
    sets: [
      { t: 'Goethe practice exam 1', pdf: 'https://www.goethe.de/pro/relaunch/prf/materialien/A2/A2_Modellsatz_Erwachsene.pdf', au: 'https://goethemp4s.akamaized.net/resources/files/mp434/pruefungstraining_1_hoeren_a2_erwachsene.mp4' },
      { t: 'Goethe practice exam 2', pdf: 'https://www.goethe.de/pro/relaunch/prf/materialien/A2/A2_Uebungssatz_Erwachsene.pdf', au: 'https://goethemp4s.akamaized.net/resources/files/mp38/pruefungstraining_2_hoeren_a2_erwachsene.mp3' }
    ]
  },
  lesen: [
    { l: 'Teil 1', kind: 'Zeitung', instr: 'Sie lesen in einer Zeitung diesen Text. Wählen Sie für die Aufgaben 1 bis 5 die richtige Lösung a, b oder c.',
      html: '<h2>Guten Morgen mit Musik</h2><p>Wer morgens in Rosenheim mit der Linie 7 fährt, hat gute Laune. Denn den Bus fährt Paul Kern, und Paul Kern singt. „Angefangen hat es vor drei Jahren“, erzählt der 47-Jährige. „Das Radio im Bus war kaputt, und es war so still. Da habe ich einfach ein Lied gesungen. Zuerst haben die Leute komisch geschaut, aber dann haben alle geklatscht.“</p><p>Eigentlich ist Kern Koch. Fast zwanzig Jahre lang hat er in einem Hotel gearbeitet. Das Kochen hat ihm Spaß gemacht, aber er musste jeden Abend und jedes Wochenende arbeiten. „Ich habe meine zwei Söhne fast nie gesehen“, sagt er. Deshalb hat er mit 40 noch einmal etwas Neues gelernt und ist Busfahrer geworden. Heute fährt er meistens am Vormittag und ist um 14 Uhr zu Hause.</p><p>Eine Frau, die jeden Tag mit der Linie 7 zur Arbeit fährt, hat ein Video von ihm gemacht und ins Internet gestellt. Mehr als 200 000 Menschen haben es gesehen. Danach wollte sogar das Fernsehen einen Film über ihn machen. Kern hat Nein gesagt. „Ich bin kein Star“, meint er. „Ich möchte nur, dass die Leute mit guter Laune in den Tag gehen.“</p><p>Nur donnerstags bleibt es im Bus still. Am Abend singt Kern nämlich im Chor, und dafür braucht er seine Stimme.</p>',
      items: [
        { q: 'Paul Kern hat im Bus zum ersten Mal gesungen, weil', o: ['das Radio nicht funktioniert hat.', 'die Leute es wollten.', 'er Geburtstag hatte.'], a: 0, e: 'He says: *Das Radio im Bus war kaputt, und es war so still.* (The radio in the bus was broken, and it was so quiet.)' },
        { q: 'Warum hat er seinen Beruf gewechselt?', o: ['Das Hotel hat geschlossen.', 'Er hatte zu wenig Zeit für seine Familie.', 'Er hat nicht gern gekocht.'], a: 1, e: 'He says: *Ich habe meine zwei Söhne fast nie gesehen.* (I hardly ever saw my two sons.) He liked cooking, so the third answer is wrong.' },
        { q: 'Im Internet gibt es ein Video von Paul Kern. Das Video hat', o: ['einer von seinen Söhnen gemacht.', 'das Fernsehen gemacht.', 'eine Frau aus dem Bus gemacht.'], a: 2, e: 'The text says: *Eine Frau, die jeden Tag mit der Linie 7 zur Arbeit fährt, hat ein Video von ihm gemacht.* (A woman who takes line 7 every day made a video of him.)' },
        { q: 'Was erfährt man über das Fernsehen?', o: ['Kern wollte keinen Film.', 'Es hat einen Film über Kern gezeigt.', 'Kern hat dort gesungen.'], a: 0, e: 'The television wanted to make a film, but: *Kern hat Nein gesagt.* (Kern said no.)' },
        { q: 'Am Donnerstag', o: ['arbeitet Paul Kern nicht.', 'singt er im Bus nicht.', 'fährt er erst am Abend.'], a: 1, e: 'The text says: *Nur donnerstags bleibt es im Bus still.* (Only on Thursdays it stays quiet.) He drives the bus, but he saves his voice for the choir in the evening.' }
      ] },
    { l: 'Teil 2', kind: 'Informationstafel im Kaufhaus', instr: 'Lesen Sie die Aufgaben 6 bis 10 und den Text. In welchen Stock gehen Sie? Wählen Sie die richtige Lösung a, b oder c.',
      html: '<h2>Kaufhaus Seidl</h2><table class="xboard"><tr><th>5. Stock</th><td>Fernseher, Computer, Handys, Kameras, Restaurant, Toiletten, Kundenservice: Umtausch, Geschenkgutscheine</td></tr><tr><th>4. Stock</th><td>Möbel, Lampen, Teppiche, Bettwäsche, Handtücher, Geschirr, Küchengeräte</td></tr><tr><th>3. Stock</th><td>Kinderkleidung, Spielzeug, Bücher, Kalender, Schreibwaren und Schulsachen</td></tr><tr><th>2. Stock</th><td>Kleidung und Schuhe für Herren, Sportkleidung, Fahrräder, Campingartikel</td></tr><tr><th>1. Stock</th><td>Kleidung und Schuhe für Damen, Taschen, Koffer, Regenschirme, Friseur</td></tr><tr><th>Erdgeschoss</th><td>Uhren und Schmuck, Parfüm, Kosmetik, Zeitungen, Information, Fundbüro</td></tr><tr><th>Untergeschoss</th><td>Lebensmittel, Getränke, Blumen, Schuhreparatur, Schlüsseldienst</td></tr></table>',
      items: [
        { q: 'Sie fahren bald in den Urlaub und brauchen einen neuen Koffer.', o: ['1. Stock', '2. Stock', 'anderer Stock'], a: 0, e: '*Koffer* (suitcases) are on the 1st floor, next to *Taschen* (bags).' },
        { q: 'Eine Freundin hat Geburtstag. Sie möchten ihr einen Gutschein schenken.', o: ['3. Stock', '5. Stock', 'anderer Stock'], a: 1, e: '*Geschenkgutscheine* (gift vouchers) are on the 5th floor, at the customer service.' },
        { q: 'Ihre Tochter kommt in die Schule. Sie braucht Hefte und Stifte.', o: ['Erdgeschoss', '4. Stock', 'anderer Stock'], a: 2, e: '*Hefte und Stifte* are *Schulsachen* (things for school). They are on the 3rd floor, so the answer is *anderer Stock* (another floor).' },
        { q: 'Sie waren gestern im Kaufhaus und haben dort Ihren Schal verloren.', o: ['Erdgeschoss', '5. Stock', 'anderer Stock'], a: 0, e: 'You lost your scarf, so you need the *Fundbüro* (lost property office). It is on the ground floor: *Erdgeschoss*.' },
        { q: 'Sie möchten für Ihren Mitbewohner einen Schlüssel machen lassen.', o: ['2. Stock', '4. Stock', 'anderer Stock'], a: 2, e: 'The *Schlüsseldienst* makes keys. It is in the *Untergeschoss* (basement), so the answer is *anderer Stock* (another floor).' }
      ] },
    { l: 'Teil 3', kind: 'E-Mail', instr: 'Sie lesen eine E-Mail. Wählen Sie für die Aufgaben 11 bis 15 die richtige Lösung a, b oder c.',
      html: '<p>Liebe Elena,</p><p>vielen Dank für deine Nachricht! Entschuldige, dass ich erst heute antworte. Ich war zwei Wochen nicht zu Hause, weil ich meiner Schwester beim Umzug nach Leipzig geholfen habe.</p><p>Du fragst, wie meine neue Arbeit ist. Seit März bin ich in einer kleinen Firma, die Fahrräder verkauft. Ich beantworte die E-Mails von den Kunden und mache Fotos für die Internetseite. Die Kollegen sind nett, nur der Weg ist lang: Ich fahre jeden Morgen fast eine Stunde mit dem Zug. Deshalb suche ich jetzt eine Wohnung, die näher an der Firma ist.</p><p>Und nun zu deinem Besuch: Ich freue mich riesig, dass du im August kommst! Leider kann ich dich am Freitag nicht vom Flughafen abholen, denn ich muss bis 17 Uhr arbeiten. Nimm am besten den Bus 100, der fährt direkt zum Rathaus. Dort wartet mein Bruder auf dich. Du kennst ihn ja von meiner Geburtstagsfeier.</p><p>Am Samstag möchte ich mit dir auf das Stadtfest gehen. Es gibt Musik aus fünf Ländern, und der Eintritt ist frei. Wenn es regnet, besuchen wir einfach das neue Museum.</p><p>Noch eine Bitte: Kannst du mir den Tee mitbringen, den wir bei deiner Oma getrunken haben? Hier finde ich ihn nirgends.</p><p>Liebe Grüße<br>Marta</p>',
      items: [
        { q: 'Marta hat nicht sofort geantwortet, weil sie', o: ['krank war.', 'bei ihrer Schwester war.', 'umgezogen ist.'], a: 1, e: 'Marta writes: *… weil ich meiner Schwester beim Umzug nach Leipzig geholfen habe.* (… because I helped my sister move to Leipzig.) The sister moved, not Marta.' },
        { q: 'Was findet Marta an der neuen Arbeit nicht gut?', o: ['den langen Weg', 'die Kollegen', 'die E-Mails von den Kunden'], a: 0, e: 'Marta writes: *Die Kollegen sind nett, nur der Weg ist lang.* (The colleagues are nice, only the way to work is long.)' },
        { q: 'Wen trifft Elena am Freitag zuerst?', o: ['Marta', 'Martas Schwester', 'Martas Bruder'], a: 2, e: 'Marta has to work. She writes: *Dort wartet mein Bruder auf dich.* (My brother will be waiting for you there.)' },
        { q: 'Was machen die Freundinnen am Samstag bei Regen?', o: ['Sie gehen ins Museum.', 'Sie bleiben zu Hause.', 'Sie gehen trotzdem auf das Fest.'], a: 0, e: 'Marta writes: *Wenn es regnet, besuchen wir einfach das neue Museum.* (If it rains, we simply visit the new museum.)' },
        { q: 'Elena soll', o: ['Fotos machen.', 'Tee mitbringen.', 'ihre Oma besuchen.'], a: 1, e: 'Marta asks: *Kannst du mir den Tee mitbringen?* (Can you bring me the tea?) The grandmother is only the person who made it for them.' }
      ] },
    { l: 'Teil 4', kind: 'Anzeigen im Internet', match: 1, instr: 'Fünf Personen suchen im Internet nach Angeboten für die Freizeit. Lesen Sie die Aufgaben 16 bis 20 und die Anzeigen a bis f. Welche Anzeige passt zu welcher Person? Für eine Person gibt es keine Lösung. Markieren Sie dann X.',
      html: '<div class="xads"><div><b>a</b><h3>Kochen mit Freunden</h3><p>Internationale Küche, auch ohne Fleisch! Jeden Freitag von 18 bis 21 Uhr kochen und essen wir zusammen. 25 Euro pro Abend, alle Lebensmittel sind inklusive. Bitte online anmelden.</p></div><div><b>b</b><h3>Rad und Tat</h3><p>Fahrrad kaputt? In unserer offenen Werkstatt können Sie Ihr Rad selbst reparieren. Unser Team hilft Ihnen gern. Werkzeug kostenlos. Samstag 10 bis 16 Uhr.</p></div><div><b>c</b><h3>Schwimmschule Delfin</h3><p>Schwimmkurse für Kinder ab 5 Jahren in kleinen Gruppen. Montag bis Donnerstag, 15 bis 17 Uhr. Die Eltern können im Café warten.</p></div><div><b>d</b><h3>Wandern im Altmühltal</h3><p>Jeden Sonntag wandern wir zusammen 10 bis 15 Kilometer. Junge und ältere Leute sind dabei. Kostenlos und ohne Anmeldung. Treffpunkt: 9 Uhr am Bahnhof.</p></div><div><b>e</b><h3>Tanz dich fit!</h3><p>Salsa, Tango und mehr: Tanzkurse für Erwachsene. Du brauchst keinen Partner! Dienstag und Mittwoch um 20 Uhr. Die erste Stunde ist gratis.</p></div><div><b>f</b><h3>Sprachcafé Linde</h3><p>Deutsch, Spanisch, Arabisch: Wir treffen uns montags um 19 Uhr im Café Linde und sprechen einfach. Kein Unterricht, keine Lehrer. Sie bezahlen nur Ihr Getränk.</p></div></div>',
      items: [
        { q: 'Nina möchte in der Natur aktiv sein und neue Leute kennenlernen. Sie hat nur sonntags Zeit.', a: 'd', e: 'The ad says: *Jeden Sonntag wandern wir zusammen.* (Every Sunday we go hiking together.) That is outside, with other people, on her free day.' },
        { q: 'Herr Okafor lernt seit einem Jahr Deutsch. Er möchte mehr sprechen, aber keinen Kurs bezahlen.', a: 'f', e: 'In the *Sprachcafé* people just talk, and: *Sie bezahlen nur Ihr Getränk.* (You only pay for your drink.)' },
        { q: 'Familie Brandt sucht einen Schwimmkurs für ihre Tochter (7). Das Mädchen hat nur am Wochenende Zeit.', a: 'X', e: 'Ad c has swimming courses for children, but only *Montag bis Donnerstag*. The girl has time only at the weekend. So there is no solution: X.' },
        { q: 'Tim hat ein altes Rad gekauft, aber das Licht funktioniert nicht. Er möchte es selbst reparieren und braucht Hilfe.', a: 'b', e: 'The ad says: *In unserer offenen Werkstatt können Sie Ihr Rad selbst reparieren. Unser Team hilft Ihnen gern.* (You can repair your bike yourself, and our team helps you.)' },
        { q: 'Julia möchte abends tanzen lernen. Ihr Mann tanzt nicht gern, deshalb kommt sie allein.', a: 'e', e: 'The ad says: *Du brauchst keinen Partner!* (You don’t need a partner!) And the course is in the evening, at 8 pm.' }
      ] }
  ],
  schreiben: [
    { id: 'w1', l: 'Teil 1: SMS', min: 20, max: 30, instr: 'Sie möchten sich heute Abend mit Ihrem Freund Lukas treffen, aber Ihr Zug hat Verspätung. Schreiben Sie eine SMS an Lukas.', points: ['Entschuldigen Sie sich und sagen Sie, warum Sie zu spät kommen.', 'Schreiben Sie, wann Sie ankommen.', 'Nennen Sie einen Ort, wo Lukas warten kann.'], note: 'Schreiben Sie 20 bis 30 Wörter. Schreiben Sie zu allen drei Punkten.',
      model: 'Hallo Lukas,\ntut mir leid, mein Zug hat 30 Minuten Verspätung. Ich bin erst um halb acht da. Warte doch im Café am Bahnhof!\nBis gleich\nAnil' },
    { id: 'w2', l: 'Teil 2: E-Mail', min: 30, max: 40, instr: 'Sie haben im Zug Ihren Rucksack vergessen. Schreiben Sie eine E-Mail an Herrn Lang vom Fundbüro.', points: ['Sagen Sie, wann und wo Sie den Rucksack vergessen haben.', 'Beschreiben Sie den Rucksack.', 'Fragen Sie, wann Sie den Rucksack abholen können.'], note: 'das Fundbüro = lost property office. Schreiben Sie 30 bis 40 Wörter. Schreiben Sie zu allen drei Punkten.',
      model: 'Sehr geehrter Herr Lang,\ngestern habe ich im Zug von Nürnberg nach Ingolstadt meinen Rucksack vergessen. Er ist blau und groß. Meine Deutschbücher sind darin. Haben Sie ihn gefunden? Wann kann ich ihn abholen?\nMit freundlichen Grüßen\nAnil Sharma' }
  ],
  sprechen: [
    { id: 's1', l: 'Teil 1: Fragen', max: 4, title: 'Fragen zur Person', instr: 'Sie nehmen vier Karten und stellen mit diesen Karten vier Fragen. Ihr Partner oder Ihre Partnerin antwortet. Dann tauschen Sie.', cards: ['Geburtstag?', 'Wohnort?', 'Beruf?', 'Hobby?', 'Familie?', 'Sprachen?', 'Lieblingsessen?', 'Wochenende?', 'Reisen?', 'Musik?', 'Haustiere?', 'Deutschkurs?'],
      model: [['A', 'Wochenende? – Was machen Sie gern am Wochenende?'], ['B', 'Am Wochenende treffe ich meistens Freunde, oder wir kochen zusammen. Und wo wohnen Sie?'], ['A', 'Ich wohne in Ingolstadt, in einer kleinen Wohnung in der Nähe vom Bahnhof.']] },
    { id: 's2', l: 'Teil 2: Erzählen', max: 8, title: 'Von sich erzählen', instr: 'Sie bekommen eine Karte und erzählen etwas über Ihr Leben (1 bis 2 Minuten). Danach bekommen Sie noch ein oder zwei Fragen.', talk: [
        { t: 'Was machen Sie oft am Abend?', p: ['Mit wem?', 'Zu Hause oder draußen?', 'Kochen?', 'Fernsehen oder lesen?'], m: 'Unter der Woche komme ich um sechs nach Hause und bin oft müde. Zuerst koche ich etwas, meistens Reis mit Gemüse. Manchmal kocht auch meine Freundin. Nach dem Essen lerne ich eine halbe Stunde Deutsch. Dann sehe ich gern eine Serie, weil ich dabei neue Wörter höre. Am Freitag ist es anders: Da gehe ich mit Freunden aus, oder wir spielen Karten. Wenn das Wetter schön ist, gehen wir an die Donau.', f: ['Wann gehen Sie ins Bett?', 'Was machen Sie lieber: ausgehen oder zu Hause bleiben?'] },
        { t: 'Wie wohnen Sie?', p: ['Haus oder Wohnung?', 'Allein?', 'Lieblingsplatz?', 'Was gefällt Ihnen nicht?'], m: 'Ich wohne in einer Wohnung im dritten Stock. Sie ist nicht groß, aber hell. Ich wohne nicht allein, ich habe einen Mitbewohner aus Italien. Wir teilen uns die Küche und das Bad. Mein Lieblingsplatz ist der Balkon, denn dort trinke ich morgens meinen Kaffee. Mir gefällt nicht, dass die Straße laut ist. Später hätte ich gern eine größere Wohnung, die einen Garten hat.', f: ['Wie sind Ihre Nachbarn?', 'Möchten Sie lieber in der Stadt oder auf dem Land wohnen?'] }
      ] },
    { id: 's3', l: 'Teil 3: Planen', max: 8, title: 'Gemeinsam etwas planen', instr: 'Ihre Freundin Lena hat Geburtstag. Sie möchten am Samstag zusammen ein Geschenk kaufen. Finden Sie einen Termin. Schauen Sie nur auf Ihren eigenen Kalender!',
      cal: { A: [['9–11 Uhr', 'Deutschkurs'], ['11–12.30 Uhr', ''], ['12.30–14 Uhr', 'Mittagessen bei Oma'], ['14–16 Uhr', ''], ['16–18 Uhr', 'Fußball'], ['ab 18 Uhr', '']], B: [['bis 10 Uhr', 'ausschlafen'], ['10–12.30 Uhr', 'Wohnung putzen'], ['12.30–15.30 Uhr', ''], ['15.30–17 Uhr', 'Friseur'], ['17–19 Uhr', ''], ['ab 19 Uhr', 'Kino']] },
      sol: 'Es geht zwischen 14 und 15.30 Uhr. Auch 18 bis 19 Uhr ist möglich.',
      a: { who: 'Kalender A' }, b: { who: 'Kalender B' }, sit: 'Findet am Samstag einen Termin und kauft ein Geschenk für Lena.', model: [
        { s: 'A', t: 'Lena hat Geburtstag. Wollen wir am Samstag zusammen ein Geschenk kaufen? Hast du um elf Uhr Zeit?' },
        { s: 'B', t: 'Um elf geht es leider nicht, da muss ich die Wohnung putzen. Wie wäre es um halb eins?' },
        { s: 'A', t: 'Da bin ich bei meiner Oma zum Mittagessen. Aber um 14 Uhr habe ich Zeit.' },
        { s: 'B', t: '14 Uhr passt gut! Ich muss aber um halb vier beim Friseur sein.' },
        { s: 'A', t: 'Kein Problem, das reicht. Was sollen wir ihr schenken? Vielleicht ein Buch?' },
        { s: 'B', t: 'Sie hat schon so viele Bücher. Ich finde eine schöne Lampe besser.' },
        { s: 'A', t: 'Gute Idee! Dann treffen wir uns um 14 Uhr vor dem Kaufhaus.' },
        { s: 'B', t: 'Einverstanden. Bis Samstag!' }] }
  ],
  tips: {
    lesen: ['Read the questions first, then the text.', 'The question uses other words than the text. Look for the same meaning, not the same word.', 'Two wrong answers often use a word from the text. Check the whole sentence.', 'Teil 4: the time or the day usually decides. One person has no solution.', 'About 7 minutes for each part. Never leave a question empty.'],
    hoeren: ['Use the pause before each part: read the questions and mark the important words.', 'Teil 1 and Teil 4 play twice, Teil 2 and Teil 3 only once.', 'Listen for the answer at the end: speakers often change their mind (nein, doch lieber …).', 'You missed one? Guess, and listen to the next question.'],
    schreiben: ['Write at least one sentence for each of the three points. That is worth the most.', 'Text message: Hallo …, du, Bis gleich. Email: Sehr geehrte …, Sie, Mit freundlichen Grüßen.', 'Short, correct sentences beat long ones. One weil or dass is enough.', 'Keep 5 minutes to check: verb in position 2, capital letters for nouns, endings.'],
    sprechen: ['Speak to your partner, not to the examiner.', 'You didn’t understand? Say: Können Sie das bitte wiederholen? This costs no points.', 'Teil 2: say something about every word on the card, then add a reason with weil.', 'Teil 3: react first (Das geht leider nicht), then suggest something new (Wie wäre es um …?).']
  }
};

window.BRIDGE = {
  can: [
    ['Ich kann erzählen, was gestern passiert ist.', 'I can say what happened yesterday.', 'k2-grammatik/2', 'Kapitel 2, From A1'],
    ['Ich kann Gründe nennen: weil, denn, deshalb.', 'I can give reasons.', 'k1-grammatik/4', 'Kapitel 1, 7, 8'],
    ['Ich setze das Verb nach weil, dass, wenn ans Ende.', 'I put the verb at the end after weil, dass, wenn.', 'k3-grammatik/3', 'Kapitel 3 and 4'],
    ['Ich kann Dinge vergleichen: größer als, am besten.', 'I can compare things.', 'k3-grammatik/1', 'Kapitel 3'],
    ['Die Endungen von Adjektiven sind meistens richtig.', 'My adjective endings are mostly right.', 'k4-grammatik/2', 'Kapitel 4 and 5'],
    ['Ich kann höflich fragen und Ratschläge geben.', 'I can ask politely and give advice.', 'k9-grammatik/1', 'Kapitel 7, 9, 11'],
    ['Ich kann Wünsche äußern: Ich hätte gern …', 'I can express wishes.', 'k11-grammatik/1', 'Kapitel 11'],
    ['Ich kann Relativsätze bilden: der Mann, den …', 'I can make relative sentences (the man who …).', 'k12-grammatik/2', 'Kapitel 10 and 12'],
    ['Ich kann in 15 Minuten eine kurze E-Mail schreiben.', 'I can write a short email in 15 minutes.', 'pruefung-schreiben', 'practice exam'],
    ['Ich kann zwei Minuten über mich sprechen.', 'I can talk about myself for two minutes.', 'pruefung-sprechen', 'practice exam']
  ],
  /* the lesson and the video of each topic are in chapters/gram.js, the text comes from pipeline/gram/b1.txt */
  topics: [
    { id: 'b1-zu', l: 'zu + Infinitiv', title: 'Es macht Spaß, Deutsch zu lernen',
      items: [
        { t: 'gap', q: 'Es ist gesund, viel Wasser ___ trinken.', a: ['zu'], e: 'After *Es ist gesund* (it is healthy) you need *zu* before the second verb.' },
        { t: 'mc', q: 'Ich habe vergessen, dich ___.', o: ['anrufen', 'anzurufen', 'zu anrufen'], a: 1, e: '*anrufen* has two parts. *zu* goes in the middle, and it is all one word: *anzurufen*.' },
        { t: 'mc', q: 'Ich muss heute lange ___.', o: ['zu arbeiten', 'arbeiten', 'gearbeitet'], a: 1, e: 'There is no *zu* after *müssen*. The second verb stays in its basic form.' },
        { t: 'mc', q: 'Hast du Lust, ins Kino ___?', o: ['zu gehen', 'gehen', 'gehst'], a: 0, e: 'After *Hast du Lust* (do you feel like) you need *zu* and the basic form.' },
        { t: 'order', w: 'Ich versuche, mehr Deutsch zu sprechen', e: 'After *Ich versuche* (I try) comes a comma. *zu sprechen* goes to the end.' },
        { t: 'order', w: 'Es macht Spaß, mit dir zu lernen', e: 'After *Es macht Spaß* (it is fun) comes a comma. *zu lernen* goes to the end.' }] },
    { id: 'b1-praet', l: 'Präteritum', title: 'Er ging, sie sagte: Geschichten lesen',
      items: [
        { t: 'gap', q: 'Früher ___ Frau Berger in Köln. (wohnen: past)', a: ['wohnte'], e: '*wohnen* is regular, so you add -te: *wohnte*.' },
        { t: 'mc', q: '„Der Mann nahm den letzten Zug.“ nahm kommt von …', o: ['nennen', 'nehmen', 'kommen'], a: 1, e: '*nahm* (took) comes from *nehmen* (to take).' },
        { t: 'mc', q: '„Sie fuhr nach Wien.“ Wie sagt man das normalerweise beim Sprechen?', o: ['Sie hat nach Wien gefahren.', 'Sie wird nach Wien fahren.', 'Sie ist nach Wien gefahren.'], a: 2, e: '*fuhr* comes from *fahren*. She went from one place to another, so you say *ist gefahren* when you talk.' },
        { t: 'gap', q: 'Wir ___ gestern den ganzen Abend. (tanzen: past in a story)', a: ['tanzten'], e: '*tanzen* is regular. After *wir* you add -ten: *tanzten*.' },
        { t: 'mc', q: '„Es blieb lange still.“ blieb kommt von …', o: ['bleiben', 'lieben', 'beleben'], a: 0, e: '*blieb* (stayed) comes from *bleiben* (to stay).' },
        { t: 'mc', q: 'Er ___ mir einen Brief.', o: ['schreibte', 'schrieb', 'geschrieben'], a: 1, e: '*schreiben* is irregular. There is no -te, but another vowel: *schrieb* (wrote).' }] },
    { id: 'b1-kon', l: 'Wenn ich … hätte', title: 'Wenn ich Zeit hätte, würde ich reisen',
      items: [
        { t: 'gap', q: 'Wenn ich ein Auto ___, würde ich dich abholen. (haben)', a: ['hätte'], e: 'I have no car, so it is not real. Then you need *hätte*.' },
        { t: 'gap', q: 'Wenn es wärmer ___, würden wir schwimmen gehen. (sein)', a: ['wäre'], e: 'It is not warm, so it is not real. Then you need *wäre*.' },
        { t: 'mc', q: 'Wenn ich du wäre, ___.', o: ['ich würde warten', 'würde ich warten', 'würde ich zu warten'], a: 1, e: 'After the part with *wenn* comes a comma, and then the verb comes first: *würde ich warten*.' },
        { t: 'mc', q: 'Was ___ du machen, wenn du viel Geld hättest?', o: ['würdest', 'wirst', 'wärst'], a: 0, e: 'It is not real. With *du* it is *würdest*, and *machen* stays in its basic form.' },
        { t: 'mc', q: 'Ich bin krank. Wenn ich gesund wäre, ___ ich arbeiten.', o: ['kann', 'konnte', 'könnte'], a: 2, e: 'I am ill, so it is not real. Then you need the form with two dots: *könnte* (could).' },
        { t: 'order', w: 'Wenn ich Zeit hätte, würde ich mehr lesen', e: '*hätte* goes to the end of the first part. After the comma comes *würde*.' }] },
    { id: 'b1-pass', l: 'Passiv', title: 'Hier wird gebaut: das Passiv',
      items: [
        { t: 'gap', q: 'Die Tür ___ jeden Tag um 20 Uhr geschlossen. (werden: today, not the past)', a: ['wird'], e: 'It is one door, so you need *wird*. The ge-form *geschlossen* stands at the end.' },
        { t: 'gap', q: 'Hier ___ viele Sprachen gesprochen. (werden: today, not the past)', a: ['werden'], e: '*viele Sprachen* means more than one, so you need *werden*.' },
        { t: 'mc', q: 'Der Kaffee wird frisch ___.', o: ['kochen', 'gekocht', 'kocht'], a: 1, e: 'After *wird* you need the ge-form: *gekocht*.' },
        { t: 'mc', q: 'Was bedeutet „Hier wird nicht geraucht“?', o: ['Man darf hier nicht rauchen.', 'Niemand hat hier geraucht.', 'Hier raucht jemand.'], a: 0, e: 'You see this on signs. It means: no smoking here.' },
        { t: 'mc', q: 'In welchem Satz macht jemand etwas, aber man sagt nicht, wer es macht?', o: ['Sie wird Ärztin.', 'Er wird morgen kommen.', 'Das Haus wird verkauft.'], a: 2, e: '*wird* + the ge-form *verkauft*: the house is being sold. The sentence does not say who sells it.' },
        { t: 'order', w: 'Das Paket wird morgen geliefert', alt: ['Morgen wird das Paket geliefert'], e: '*wird* stands in place 2, and the ge-form *geliefert* goes to the end.' }] },
    { id: 'b1-rel', l: 'mit dem, für die', title: 'Der Freund, mit dem ich lerne',
      items: [
        { t: 'mc', q: 'Das ist der Kollege, mit ___ ich oft esse.', o: ['den', 'dem', 'der'], a: 1, e: 'It is *der Kollege*. After *mit* you need Dativ, so *der* becomes *dem*.' },
        { t: 'mc', q: 'Die Frau, mit ___ er spricht, ist meine Chefin.', o: ['der', 'die', 'dem'], a: 0, e: 'It is *die Frau*. After *mit* you need Dativ, so *die* becomes *der*.' },
        { t: 'gap', q: 'Der Zug, auf ___ wir warten, hat Verspätung.', a: ['den'], e: 'It is *der Zug*. After *warten auf* you need Akkusativ, so *der* becomes *den*.' },
        { t: 'gap', q: 'Die Freunde, mit ___ ich Fußball spiele, sind aus Nepal.', a: ['denen'], e: '*die Freunde* is plural. After *mit* you need the new form *denen*.' },
        { t: 'mc', q: 'Das Fest, auf ___ wir uns freuen, ist im Juli.', o: ['dem', 'das', 'die'], a: 1, e: 'It is *das Fest*. After *sich freuen auf* you need Akkusativ, and *das* stays *das*.' },
        { t: 'order', w: 'Das ist die Firma, für die ich arbeite', e: '*für* stands before *die*, and the verb goes to the end.' }] }
  ],
  next: [
    ['Take the exam or a class test', 'The free Goethe practice exams show you exactly where you stand. 75 of 100 or more is a comfortable A2.'],
    ['Keep the words alive', 'Ten minutes of Review a day. B1 uses about twice as many words, and these are the base.'],
    ['Listen to real German every day', 'Nicos Weg B1 and Langsam gesprochene Nachrichten by Deutsche Welle are free.'],
    ['Then start the B1 course on this site', 'Twelve chapters, built the same way as A2. The five topics here all come back there, so you already know the beginning.']
  ]
};
Object.assign(window.EN = window.EN || {}, {
  'Hallo Lukas,': 'Hi Lukas,',
  'tut mir leid, mein Zug hat 30 Minuten Verspätung. Ich bin erst um halb acht da. Warte doch im Café am Bahnhof!': "I'm sorry, my train is 30 minutes late. I won't be there until half past seven. Why don't you wait in the café at the station?",
  'Sehr geehrter Herr Lang,': 'Dear Mr Lang,',
  'gestern habe ich im Zug von Nürnberg nach Ingolstadt meinen Rucksack vergessen. Er ist blau und groß. Meine Deutschbücher sind darin. Haben Sie ihn gefunden? Wann kann ich ihn abholen?': 'yesterday I left my backpack on the train from Nuremberg to Ingolstadt. It is big and blue. My German books are in it. Have you found it? When can I pick it up?',
  'Lena hat Geburtstag. Wollen wir am Samstag zusammen ein Geschenk kaufen? Hast du um elf Uhr Zeit?': 'It is Lena’s birthday. Shall we buy a present together on Saturday? Do you have time at eleven?',
  'Um elf geht es leider nicht, da muss ich die Wohnung putzen. Wie wäre es um halb eins?': 'I’m afraid eleven doesn’t work, I have to clean the flat then. How about half past twelve?',
  'Da bin ich bei meiner Oma zum Mittagessen. Aber um 14 Uhr habe ich Zeit.': 'I’m having lunch at my grandma’s then. But I have time at 2 pm.',
  '14 Uhr passt gut! Ich muss aber um halb vier beim Friseur sein.': '2 pm suits me! But I have to be at the hairdresser’s at half past three.',
  'Kein Problem, das reicht. Was sollen wir ihr schenken? Vielleicht ein Buch?': 'No problem, that’s enough. What shall we give her? Maybe a book?',
  'Sie hat schon so viele Bücher. Ich finde eine schöne Lampe besser.': 'She already has so many books. I think a nice lamp is better.',
  'Gute Idee! Dann treffen wir uns um 14 Uhr vor dem Kaufhaus.': 'Good idea! Then we’ll meet at 2 pm in front of the department store.',
  'Einverstanden. Bis Samstag!': 'Agreed. See you on Saturday!',
  'Findet am Samstag einen Termin und kauft ein Geschenk für Lena.': 'Find a time on Saturday and buy a present for Lena.'
});
for (const c of window.BRIDGE.can) window.EN[c[0]] = c[1];
