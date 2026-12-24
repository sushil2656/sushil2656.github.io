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
        { q: 'Paul Kern hat im Bus zum ersten Mal gesungen, weil', o: ['das Radio nicht funktioniert hat.', 'die Leute es wollten.', 'er Geburtstag hatte.'], a: 0, e: 'The text says: Das Radio im Bus war kaputt.' },
        { q: 'Warum hat er seinen Beruf gewechselt?', o: ['Das Hotel hat geschlossen.', 'Er hatte zu wenig Zeit für seine Familie.', 'Er hat nicht gern gekocht.'], a: 1, e: 'He worked every evening and hardly ever saw his sons. He did like cooking.' },
        { q: 'Im Internet gibt es ein Video von Paul Kern. Das Video hat', o: ['einer von seinen Söhnen gemacht.', 'das Fernsehen gemacht.', 'eine Frau aus dem Bus gemacht.'], a: 2, e: 'Eine Frau, die jeden Tag mit der Linie 7 fährt.' },
        { q: 'Was erfährt man über das Fernsehen?', o: ['Kern wollte keinen Film.', 'Es hat einen Film über Kern gezeigt.', 'Kern hat dort gesungen.'], a: 0, e: 'Kern hat Nein gesagt.' },
        { q: 'Am Donnerstag', o: ['arbeitet Paul Kern nicht.', 'singt er im Bus nicht.', 'fährt er erst am Abend.'], a: 1, e: 'Thursdays it stays quiet in the bus: he needs his voice for the choir.' }
      ] },
    { l: 'Teil 2', kind: 'Informationstafel im Kaufhaus', instr: 'Lesen Sie die Aufgaben 6 bis 10 und den Text. In welchen Stock gehen Sie? Wählen Sie die richtige Lösung a, b oder c.',
      html: '<h2>Kaufhaus Seidl</h2><table class="xboard"><tr><th>5. Stock</th><td>Fernseher, Computer, Handys, Kameras, Restaurant, Toiletten, Kundenservice: Umtausch, Geschenkgutscheine</td></tr><tr><th>4. Stock</th><td>Möbel, Lampen, Teppiche, Bettwäsche, Handtücher, Geschirr, Küchengeräte</td></tr><tr><th>3. Stock</th><td>Kinderkleidung, Spielzeug, Bücher, Kalender, Schreibwaren und Schulsachen</td></tr><tr><th>2. Stock</th><td>Kleidung und Schuhe für Herren, Sportkleidung, Fahrräder, Campingartikel</td></tr><tr><th>1. Stock</th><td>Kleidung und Schuhe für Damen, Taschen, Koffer, Regenschirme, Friseur</td></tr><tr><th>Erdgeschoss</th><td>Uhren und Schmuck, Parfüm, Kosmetik, Zeitungen, Information, Fundbüro</td></tr><tr><th>Untergeschoss</th><td>Lebensmittel, Getränke, Blumen, Schuhreparatur, Schlüsseldienst</td></tr></table>',
      items: [
        { q: 'Sie fahren bald in den Urlaub und brauchen einen neuen Koffer.', o: ['1. Stock', '2. Stock', 'anderer Stock'], a: 0, e: 'Koffer are on the 1st floor.' },
        { q: 'Eine Freundin hat Geburtstag. Sie möchten ihr einen Gutschein schenken.', o: ['3. Stock', '5. Stock', 'anderer Stock'], a: 1, e: 'Geschenkgutscheine: customer service, 5th floor.' },
        { q: 'Ihre Tochter kommt in die Schule. Sie braucht Hefte und Stifte.', o: ['Erdgeschoss', '4. Stock', 'anderer Stock'], a: 2, e: 'Schreibwaren und Schulsachen are on the 3rd floor.' },
        { q: 'Sie waren gestern im Kaufhaus und haben dort Ihren Schal verloren.', o: ['Erdgeschoss', '5. Stock', 'anderer Stock'], a: 0, e: 'Fundbüro = lost property office, ground floor.' },
        { q: 'Sie möchten für Ihren Mitbewohner einen Schlüssel machen lassen.', o: ['2. Stock', '4. Stock', 'anderer Stock'], a: 2, e: 'Schlüsseldienst: Untergeschoss (basement).' }
      ] },
    { l: 'Teil 3', kind: 'E-Mail', instr: 'Sie lesen eine E-Mail. Wählen Sie für die Aufgaben 11 bis 15 die richtige Lösung a, b oder c.',
      html: '<p>Liebe Elena,</p><p>vielen Dank für deine Nachricht! Entschuldige, dass ich erst heute antworte. Ich war zwei Wochen nicht zu Hause, weil ich meiner Schwester beim Umzug nach Leipzig geholfen habe.</p><p>Du fragst, wie meine neue Arbeit ist. Seit März bin ich in einer kleinen Firma, die Fahrräder verkauft. Ich beantworte die E-Mails von den Kunden und mache Fotos für die Internetseite. Die Kollegen sind nett, nur der Weg ist lang: Ich fahre jeden Morgen fast eine Stunde mit dem Zug. Deshalb suche ich jetzt eine Wohnung, die näher an der Firma ist.</p><p>Und nun zu deinem Besuch: Ich freue mich riesig, dass du im August kommst! Leider kann ich dich am Freitag nicht vom Flughafen abholen, denn ich muss bis 17 Uhr arbeiten. Nimm am besten den Bus 100, der fährt direkt zum Rathaus. Dort wartet mein Bruder auf dich. Du kennst ihn ja von meiner Geburtstagsfeier.</p><p>Am Samstag möchte ich mit dir auf das Stadtfest gehen. Es gibt Musik aus fünf Ländern, und der Eintritt ist frei. Wenn es regnet, besuchen wir einfach das neue Museum.</p><p>Noch eine Bitte: Kannst du mir den Tee mitbringen, den wir bei deiner Oma getrunken haben? Hier finde ich ihn nirgends.</p><p>Liebe Grüße<br>Marta</p>',
      items: [
        { q: 'Marta hat nicht sofort geantwortet, weil sie', o: ['krank war.', 'bei ihrer Schwester war.', 'umgezogen ist.'], a: 1, e: 'She helped her sister move to Leipzig. The sister moved, not Marta.' },
        { q: 'Was findet Marta an der neuen Arbeit nicht gut?', o: ['den langen Weg', 'die Kollegen', 'die E-Mails von den Kunden'], a: 0, e: 'Nur der Weg ist lang.' },
        { q: 'Wen trifft Elena am Freitag zuerst?', o: ['Marta', 'Martas Schwester', 'Martas Bruder'], a: 2, e: 'Dort wartet mein Bruder auf dich.' },
        { q: 'Was machen die Freundinnen am Samstag bei Regen?', o: ['Sie gehen ins Museum.', 'Sie bleiben zu Hause.', 'Sie gehen trotzdem auf das Fest.'], a: 0, e: 'Wenn es regnet, besuchen wir das neue Museum.' },
        { q: 'Elena soll', o: ['Fotos machen.', 'Tee mitbringen.', 'ihre Oma besuchen.'], a: 1, e: 'Kannst du mir den Tee mitbringen …?' }
      ] },
    { l: 'Teil 4', kind: 'Anzeigen im Internet', match: 1, instr: 'Fünf Personen suchen im Internet nach Angeboten für die Freizeit. Lesen Sie die Aufgaben 16 bis 20 und die Anzeigen a bis f. Welche Anzeige passt zu welcher Person? Für eine Person gibt es keine Lösung. Markieren Sie dann X.',
      html: '<div class="xads"><div><b>a</b><h3>Kochen mit Freunden</h3><p>Internationale Küche, auch ohne Fleisch! Jeden Freitag von 18 bis 21 Uhr kochen und essen wir zusammen. 25 Euro pro Abend, alle Lebensmittel sind inklusive. Bitte online anmelden.</p></div><div><b>b</b><h3>Rad und Tat</h3><p>Fahrrad kaputt? In unserer offenen Werkstatt können Sie Ihr Rad selbst reparieren. Unser Team hilft Ihnen gern. Werkzeug kostenlos. Samstag 10 bis 16 Uhr.</p></div><div><b>c</b><h3>Schwimmschule Delfin</h3><p>Schwimmkurse für Kinder ab 5 Jahren in kleinen Gruppen. Montag bis Donnerstag, 15 bis 17 Uhr. Die Eltern können im Café warten.</p></div><div><b>d</b><h3>Wandern im Altmühltal</h3><p>Jeden Sonntag wandern wir zusammen 10 bis 15 Kilometer. Junge und ältere Leute sind dabei. Kostenlos und ohne Anmeldung. Treffpunkt: 9 Uhr am Bahnhof.</p></div><div><b>e</b><h3>Tanz dich fit!</h3><p>Salsa, Tango und mehr: Tanzkurse für Erwachsene. Du brauchst keinen Partner! Dienstag und Mittwoch um 20 Uhr. Die erste Stunde ist gratis.</p></div><div><b>f</b><h3>Sprachcafé Linde</h3><p>Deutsch, Spanisch, Arabisch: Wir treffen uns montags um 19 Uhr im Café Linde und sprechen einfach. Kein Unterricht, keine Lehrer. Sie bezahlen nur Ihr Getränk.</p></div></div>',
      items: [
        { q: 'Nina möchte in der Natur aktiv sein und neue Leute kennenlernen. Sie hat nur sonntags Zeit.', a: 'd', e: 'Walking together every Sunday.' },
        { q: 'Herr Okafor lernt seit einem Jahr Deutsch. Er möchte mehr sprechen, aber keinen Kurs bezahlen.', a: 'f', e: 'Sprachcafé: you only pay for your drink.' },
        { q: 'Familie Brandt sucht einen Schwimmkurs für ihre Tochter (7). Das Mädchen hat nur am Wochenende Zeit.', a: 'X', e: 'The swimming course in c is only Monday to Thursday → no solution.' },
        { q: 'Tim hat ein altes Rad gekauft, aber das Licht funktioniert nicht. Er möchte es selbst reparieren und braucht Hilfe.', a: 'b', e: 'Open workshop: repair it yourself, with help.' },
        { q: 'Julia möchte abends tanzen lernen. Ihr Mann tanzt nicht gern, deshalb kommt sie allein.', a: 'e', e: 'Du brauchst keinen Partner, 8 pm.' }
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
  topics: [
    { id: 'b1-zu', l: 'zu + Infinitiv', title: 'Es macht Spaß, Deutsch zu lernen', easy: 'You already know <b>um … zu</b>. In B1 many more words are followed by <b>zu + infinitive</b>: Es macht Spaß, … Ich habe Lust, … Ich versuche, … Ich habe vergessen, … It is like English “to”: I try <b>to</b> learn.',
      html: '<table><tr><th>Beginning</th><th>zu + infinitive at the end</th></tr><tr><td>Es ist schön,</td><td>dich <b>zu sehen</b>.<span class="tr">It is nice to see you.</span></td></tr><tr><td>Ich habe keine Lust,</td><td>heute <b>zu kochen</b>.<span class="tr">I don’t feel like cooking today.</span></td></tr><tr><td>Ich habe vergessen,</td><td>Milch <b>einzukaufen</b>.<span class="tr">I forgot to buy milk.</span></td></tr><tr><td>Sie versucht,</td><td>jeden Tag <b>zu lernen</b>.<span class="tr">She tries to study every day.</span></td></tr></table><div class="tip">No <b>zu</b> after können, müssen, wollen, dürfen, sollen, möchte: Ich muss <b>lernen</b>.</div>',
      items: [
        { t: 'gap', q: 'Es ist gesund, viel Wasser ___ trinken.', a: ['zu'], e: 'Es ist gesund, … zu + infinitive.' },
        { t: 'mc', q: 'Ich habe vergessen, dich ___.', o: ['anrufen', 'anzurufen', 'zu anrufen'], a: 1, e: 'anrufen can be split → an-zu-rufen.' },
        { t: 'mc', q: 'Ich muss heute lange ___.', o: ['zu arbeiten', 'arbeiten', 'gearbeitet'], a: 1, e: 'After a modal verb there is no zu.' },
        { t: 'mc', q: 'Hast du Lust, ins Kino ___?', o: ['zu gehen', 'gehen', 'gehst'], a: 0, e: 'Lust haben, … zu + infinitive.' },
        { t: 'order', w: 'Ich versuche, mehr Deutsch zu sprechen', e: 'zu + infinitive stands at the end.' },
        { t: 'order', w: 'Es macht Spaß, mit dir zu lernen', e: 'zu + infinitive stands at the end.' }] },
    { id: 'b1-praet', l: 'Präteritum', title: 'Er ging, sie sagte: Geschichten lesen', easy: 'When you <b>speak</b>, you use the Perfekt (ich habe gesagt). In <b>newspapers and stories</b> you read the Präteritum (er <b>sagte</b>). You know war, hatte, ging, kam. For B1 you must <b>understand</b> many more. Regular verbs: just add <b>-te</b>.',
      html: '<table><tr><th></th><th>regular: sagen</th><th>irregular: gehen</th></tr><tr><td>ich</td><td>sag<b>te</b></td><td>g<b>i</b>ng</td></tr><tr><td>du</td><td>sag<b>test</b></td><td>g<b>i</b>ngst</td></tr><tr><td>er / sie / es</td><td>sag<b>te</b></td><td>g<b>i</b>ng</td></tr><tr><td>wir</td><td>sag<b>ten</b></td><td>g<b>i</b>ngen</td></tr><tr><td>ihr</td><td>sag<b>tet</b></td><td>g<b>i</b>ngt</td></tr><tr><td>sie / Sie</td><td>sag<b>ten</b></td><td>g<b>i</b>ngen</td></tr></table><p>Often in texts: gab (geben), sah (sehen), fand (finden), blieb (bleiben), fuhr (fahren), nahm (nehmen), schrieb (schreiben), sprach (sprechen).</p><div class="tip">ich and er / sie / es always have the <b>same form</b>: ich sagte, er sagte. ich fuhr, er fuhr.</div>',
      items: [
        { t: 'gap', q: 'Früher ___ Frau Berger in Köln. (wohnen)', a: ['wohnte'], e: 'Regular: wohn + te.' },
        { t: 'mc', q: '„Der Mann nahm den letzten Zug.“ nahm kommt von …', o: ['nennen', 'nehmen', 'kommen'], a: 1, e: 'nehmen → nahm → hat genommen.' },
        { t: 'mc', q: '„Sie fuhr nach Wien.“ Wie sagt man das normalerweise beim Sprechen?', o: ['Sie hat nach Wien gefahren.', 'Sie wird nach Wien fahren.', 'Sie ist nach Wien gefahren.'], a: 2, e: 'fahren, going somewhere → Perfekt with sein.' },
        { t: 'gap', q: 'Wir ___ gestern den ganzen Abend. (tanzen, Präteritum)', a: ['tanzten'], e: 'wir → tanz + ten.' },
        { t: 'mc', q: '„Es blieb lange still.“ blieb kommt von …', o: ['bleiben', 'lieben', 'beleben'], a: 0, e: 'bleiben → blieb → ist geblieben.' },
        { t: 'mc', q: 'Er ___ mir einen Brief.', o: ['schreibte', 'schrieb', 'geschrieben'], a: 1, e: 'schreiben is irregular → schrieb.' }] },
    { id: 'b1-kon', l: 'Wenn ich … hätte', title: 'Wenn ich Zeit hätte, würde ich reisen', easy: 'You know <b>Ich hätte gern</b> and <b>Ich würde gern</b>. Now put them in one sentence with <b>wenn</b>: something that is <b>not real</b>. <b>Wenn</b> ich reich <b>wäre, würde</b> ich eine Weltreise machen. = If I were rich, I would …',
      html: '<table><tr><th>wenn part (verb at the end)</th><th>main part (verb first)</th></tr><tr><td>Wenn ich mehr Zeit <b>hätte</b>,</td><td><b>würde</b> ich Gitarre lernen.<span class="tr">If I had more time, I would learn the guitar.</span></td></tr><tr><td>Wenn das Wetter besser <b>wäre</b>,</td><td><b>könnten</b> wir draußen essen.<span class="tr">If the weather were better, we could eat outside.</span></td></tr></table><table><tr><th>real</th><th>not real</th></tr><tr><td>Wenn ich Zeit <b>habe</b>, <b>komme</b> ich.<span class="tr">If I have time, I will come.</span></td><td>Wenn ich Zeit <b>hätte</b>, <b>würde</b> ich <b>kommen</b>.<span class="tr">If I had time, I would come.</span></td></tr></table><div class="tip">haben → hätte, sein → wäre, können → könnte. Most other verbs: <b>würde + infinitive</b>.</div>',
      items: [
        { t: 'gap', q: 'Wenn ich ein Auto ___, würde ich dich abholen. (haben)', a: ['hätte'], e: 'Not real → hätte.' },
        { t: 'gap', q: 'Wenn es wärmer ___, würden wir schwimmen gehen. (sein)', a: ['wäre'], e: 'Not real → wäre.' },
        { t: 'mc', q: 'Wenn ich du wäre, ___.', o: ['ich würde warten', 'würde ich warten', 'würde ich zu warten'], a: 1, e: 'After the wenn part the main part starts with the verb.' },
        { t: 'mc', q: 'Was ___ du machen, wenn du viel Geld hättest?', o: ['würdest', 'wirst', 'wärst'], a: 0, e: 'du → würdest + infinitive.' },
        { t: 'mc', q: 'Ich bin krank. Wenn ich gesund wäre, ___ ich arbeiten.', o: ['kann', 'konnte', 'könnte'], a: 2, e: 'können → könnte.' },
        { t: 'order', w: 'Wenn ich Zeit hätte, würde ich mehr lesen', e: 'hätte at the end of the first part, würde directly after the comma.' }] },
    { id: 'b1-pass', l: 'Passiv', title: 'Hier wird gebaut: das Passiv', easy: 'In the passive the <b>action</b> is important, not the person: Das Brot <b>wird gebacken</b> = the bread is (being) baked. Form: <b>werden + Partizip</b>. You know both parts already!',
      html: '<table><tr><th>Active: who does it?</th><th>Passive: what happens?</th></tr><tr><td>Der Bäcker <b>backt</b> das Brot.<span class="tr">The baker bakes the bread.</span></td><td>Das Brot <b>wird gebacken</b>.<span class="tr">The bread is baked.</span></td></tr><tr><td>Man <b>repariert</b> die Fahrräder.<span class="tr">Somebody repairs the bicycles.</span></td><td>Die Fahrräder <b>werden repariert</b>.<span class="tr">The bicycles are repaired.</span></td></tr></table><table><tr><th></th><th>werden</th></tr><tr><td>er / sie / es</td><td>wird</td></tr><tr><td>sie (Plural)</td><td>werden</td></tr></table><div class="tip">werden has three jobs: Ich <b>werde Arzt</b> (become), Ich <b>werde kommen</b> (future), Das Haus <b>wird gebaut</b> (passive). Look at the second word!</div>',
      items: [
        { t: 'gap', q: 'Die Tür ___ jeden Tag um 20 Uhr geschlossen. (werden, Präsens)', a: ['wird'], e: 'die Tür → wird + Partizip.' },
        { t: 'gap', q: 'Hier ___ viele Sprachen gesprochen. (werden, Präsens)', a: ['werden'], e: 'viele Sprachen = plural → werden.' },
        { t: 'mc', q: 'Der Kaffee wird frisch ___.', o: ['kochen', 'gekocht', 'kocht'], a: 1, e: 'werden + Partizip: gekocht.' },
        { t: 'mc', q: 'Was bedeutet „Hier wird nicht geraucht“?', o: ['Man darf hier nicht rauchen.', 'Niemand hat hier geraucht.', 'Hier raucht jemand.'], a: 0, e: 'You see this on signs: no smoking here.' },
        { t: 'mc', q: 'Welcher Satz ist Passiv?', o: ['Sie wird Ärztin.', 'Er wird morgen kommen.', 'Das Haus wird verkauft.'], a: 2, e: 'wird + Partizip (verkauft) = passive.' },
        { t: 'order', w: 'Das Paket wird morgen geliefert', alt: ['Morgen wird das Paket geliefert'], e: 'wird in position 2, the Partizip at the end.' }] },
    { id: 'b1-rel', l: 'mit dem, für die', title: 'Der Freund, mit dem ich lerne', easy: 'Relativsätze again. If the verb needs a <b>preposition</b>, it goes to the <b>front</b>: Ich lerne <b>mit</b> einem Freund. → Das ist der Freund, <b>mit dem</b> ich lerne. The preposition decides the case, as always.',
      html: '<table><tr><th></th><th>m</th><th>f</th><th>n</th><th>Plural</th></tr><tr><td>Nominativ</td><td>der</td><td>die</td><td>das</td><td>die</td></tr><tr><td>Akkusativ</td><td>den</td><td>die</td><td>das</td><td>die</td></tr><tr><td>Dativ</td><td>dem</td><td>der</td><td>dem</td><td><b>denen</b></td></tr></table><p>Der Bus, <b>auf den</b> ich warte, kommt nicht. (warten auf + Akkusativ)<span class="tr">The bus I am waiting for is not coming.</span><br>Die Kollegin, <b>mit der</b> ich arbeite, ist nett. (mit + Dativ)<span class="tr">The colleague I work with is nice.</span></p><div class="tip">Only one form is new: <b>denen</b> in the Dativ plural: die Freunde, mit <b>denen</b> ich reise.</div>',
      items: [
        { t: 'mc', q: 'Das ist der Kollege, mit ___ ich oft esse.', o: ['den', 'dem', 'der'], a: 1, e: 'mit + Dativ, masculine → dem.' },
        { t: 'mc', q: 'Die Frau, mit ___ er spricht, ist meine Chefin.', o: ['der', 'die', 'dem'], a: 0, e: 'mit + Dativ, feminine → der.' },
        { t: 'gap', q: 'Der Zug, auf ___ wir warten, hat Verspätung.', a: ['den'], e: 'warten auf + Akkusativ, masculine → den.' },
        { t: 'gap', q: 'Die Freunde, mit ___ ich Fußball spiele, sind aus Nepal.', a: ['denen'], e: 'mit + Dativ, plural → denen.' },
        { t: 'mc', q: 'Das Fest, auf ___ wir uns freuen, ist im Juli.', o: ['dem', 'das', 'die'], a: 1, e: 'sich freuen auf + Akkusativ, neuter → das.' },
        { t: 'order', w: 'Das ist die Firma, für die ich arbeite', e: 'für + Akkusativ: für die, the verb at the end.' }] }
  ],
  next: [
    ['Take the exam or a class test', 'The free Goethe practice exams show you exactly where you stand. 75 of 100 or more is a comfortable A2.'],
    ['Keep the words alive', 'Ten minutes of Review a day. B1 uses about twice as many words, and these are the base.'],
    ['Listen to real German every day', 'Nicos Weg B1 and Langsam gesprochene Nachrichten by Deutsche Welle are free.'],
    ['Then start your B1 course', 'For example Netzwerk neu B1 or the next class at your school. The five topics here will come back in the first months.']
  ]
};
Object.assign(window.EN = window.EN || {}, {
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
