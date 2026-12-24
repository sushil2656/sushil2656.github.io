/* Hören with the book, videos, podcasts and the short pronunciation rules.
   BUCH: one line per exercise with audio in Netzwerk A2 (old edition):
   book | exercise | track numbers (empty = printed next to the exercise in the book) | topic | in English | places in the tick list | x = extra
   The places are the ids of the ticks (k1-b0, k1-b1 …): never change them, answers are saved under these ids. */
{
  const B = {
    1: `KB|Aufgabe 1b|1.2–1.4|Drei Gespräche über Essen|Three conversations about food|0-2
KB|Aufgabe 2c|1.5|Im Kochkurs|At a cooking class|3
KB|Aufgabe 4a|1.6|Zwei Freunde kochen|Two friends are cooking|4
KB|Aufgabe 5a|1.7|Ein Koch im Radio|A cook on the radio|5
KB|Aufgabe 10b|1.10|Der falsche Tag|The wrong day|8
KB|Aufgabe 6a und b|1.8–1.9|Aussprache|Pronunciation|6-7|x
KB|Gut gesagt|1.11|Sie möchten zur Toilette|You need the toilet|9|x
AB|Übung 6|1.2|Vier kurze Sätze|Four short sentences|10|x
AB|Übung 7a|1.3|Ein Anruf vor dem Abendessen|A call before dinner|11|x
AB|Übung 9a|1.4–1.6|Drei kurze Gespräche|Three short conversations|12-14|x
AB|Übung 11a|1.7|Der Kühlschrank ist leer|The fridge is empty|15|x
AB|Übung 11b|1.8|Derselbe Dialog mit Pausen|The same dialogue with pauses|16|x
AB|Das kann ich nach Kapitel 1, R2|1.9|Ein Ausflug an den See|A trip to the lake|17|x`,
    2: `KB|Aufgabe 1b und c|1.12–1.16|Fünf Leute beim Klassentreffen|Five people at a class reunion|0-4
KB|Aufgabe 7a|1.20|Eva kommt zurück in die WG|Eva comes back to her shared flat|8
KB|Aufgabe 7c|1.21|Alles steht woanders|Everything is in a different place|9
KB|Aufgabe 6a und b|1.18–1.19|Aussprache: sp und st|Pronunciation: sp and st|6-7|x
KB|Gut gesagt|1.17|Sie sind überrascht|You are surprised|5|x
AB|Übung 3b|1.10|Ein Anrufer erzählt von der Schule|A caller talks about school|10|x
AB|Übung 3c|1.11|Noch eine Anruferin erzählt|Another caller talks|11|x
AB|Übung 6a und b|1.12–1.13|Aussprache: sp und st|Pronunciation: sp and st|12-13|x
AB|Übung 12b|1.14|Zwei Schüler und ihre Pläne|Two pupils and their plans|14|x
AB|Das kann ich nach Kapitel 2, R1|1.15|Zwei alte Schulfreunde|Two old school friends|15|x`,
    3: `KB|Aufgabe 2a|1.22–1.23|Umfrage: Medien gestern|Survey: media yesterday|0-1
KB|Aufgabe 4b|1.24–1.27|Vier Gespräche über Geräte und Filme|Four conversations about devices and films|2-5
KB|Aufgabe 4c|1.28|Laptop oder Tablet?|Laptop or tablet?|6
KB|Aufgabe 5a und b|1.29–1.32|Welches Gerät ist am wichtigsten?|Which device is the most important?|7-10
KB|Aufgabe 9b|1.35|Interview mit einem Fotografen|Interview with a photographer|13
AB|Plattform 1, Hören Teil 1|1.24–1.29|Prüfung üben: Nachrichten am Telefon|Exam practice: phone messages|23
KB|Aufgabe 6a und b|1.33–1.34|Aussprache|Pronunciation|11-12|x
KB|Gut gesagt|1.36|Zeit gewinnen|Playing for time|14|x
AB|Übung 2b und c|1.16–1.17|Eine SMS an die falsche Nummer|A text message to the wrong number|15-16|x
AB|Übung 6a|1.18|Fünf Namen|Five names|17|x
AB|Übung 7a|1.19|Radio: Pro und contra Internet|Radio: for and against the internet|18|x
AB|Übung 12|1.20–1.23|Vier Meinungen zu Filmen|Four opinions about films|19-22|x`,
    4: `KB|Aufgabe 1b|1.37–1.39|Drei Feste, drei Gefühle|Three celebrations, three feelings|0-2||k4-hb1
KB|Aufgabe 8a|1.40–1.41|Björn in Kiel|Björn in Kiel|3-4||k4-hb2
KB|Gut gesagt|1.42|Wie unangenehm!|How embarrassing!|5|x
KB|Aufgabe 9a bis c|1.43–1.45|Aussprache: mit Gefühl sprechen|Pronunciation: speaking with feeling|6-8|x
KB|Aufgabe 10a und b|1.46|„Ende Anfang“|“End, beginning”|9|x
AB|Übung 3b|1.30–1.33|Antworten auf eine Einladung|Answers to an invitation|10-13|x|k4-hb3
AB|Übung 8c|1.34|So ein Glück!|What luck!|14|x|k4-hb4
AB|Übung 9|1.35|Aussprache|Pronunciation|15|x
AB|Das kann ich nach Kapitel 4, R1|1.36–1.37|Werbung für zwei Feste|Adverts for two festivals|16-17|x`,
    5: `KB|Aufgabe 1b|1.47|Beim Friseur|At the hairdresser’s|0
KB|Aufgabe 3a und b|1.48|Schnell, der Zug!|Quick, the train!|1
KB|Aufgabe 3d|1.49|Am Fahrkartenschalter|At the ticket counter|2
KB|Aufgabe 5b|1.50|Feierabend in Wiesbaden|After work in Wiesbaden|3
KB|Aufgabe 12a|1.54–1.55|Zwei Anrufe in der Firma|Two calls to a company|7-8
KB|Aufgabe 10a und b|1.51–1.52|Aussprache: m und n|Pronunciation: m and n|4-5|x
KB|Gut gesagt|1.53|Am Telefon|On the phone|6|x
AB|Übung 1a|1.38–1.39|Zwei Gespräche bei der Arbeit|Two conversations at work|9-10|x
AB|Übung 7b|1.40|Vier Leute über ihren Beruf|Four people about their jobs|11|x
AB|Übung 10|1.41|Aussprache|Pronunciation|12|x
AB|Übung 12b|1.42–1.43|Zwei Anrufe im Büro|Two calls at the office|13-14|x
AB|Das kann ich nach Kapitel 5, R1|1.44|Ein Anruf in der Firma|A call to a company|15|x`,
    6: `KB|Aufgabe 1c|1.56–1.61|Unterwegs in München: sechs Situationen|Out and about in Munich: six situations|0-5
KB|Aufgabe 2|1.62|Leon kommt zu spät|Leon is late|6
KB|Aufgabe 13d und e|1.65|Mit dem Fahrrad an die Wolga|By bike to the Volga|9
KB|Plattform 2|1.66–1.69|Vier Feste|Four celebrations|10
AB|Plattform 2, Hören, Aufgabe 3|1.56–1.61|Prüfung üben: Ansagen im Radio|Exam practice: radio announcements|22
KB|Gut gesagt|1.63|Sie sind ungeduldig|You are getting impatient|7|x
KB|Aufgabe 9a|1.64|Aussprache: lange Wörter|Pronunciation: long words|8|x
AB|Übung 2|1.45–1.46|Zwei Anrufe: Ich komme später|Two calls: I will be late|11-12|x
AB|Übung 3|1.47–1.49|Wie kommst du zur Arbeit?|How do you get to work?|13-15|x
AB|Übung 7a|1.50|Viele Fragen vor dem Besuch|Many questions before a visit|16|x
AB|Übung 8a|1.51|Der Weg zum Arzt|The way to the doctor’s|17|x
AB|Übung 9a|1.52|Aussprache|Pronunciation|18|x
AB|Übung 12a|1.53|Sechs Verkehrsmittel|Six means of transport|19|x
AB|Übung 13b|1.54|Mit dem Rad von Berlin nach Russland|By bike from Berlin to Russia|20|x
AB|Plattform 2, Hören, Aufgabe 2a|1.55|Das Wetter am Wochenende|The weather at the weekend|21|x`,
    7: `KB|Aufgabe 1c||Drei Personen: Das habe ich gelernt|Three people: this is what I learned|0
KB|Aufgabe 10c und d||Radio: ein Café für Jung und Alt|Radio: a café for young and old|4
KB|Aufgabe 12a||Eine Präsentation: Vorleser|A short talk: people who read to others|5
KB|Aufgabe 9a und c||Aussprache: b, d und g|Pronunciation: b, d and g|2-3|x
KB|Gut gesagt||Sie verstehen etwas nicht|You do not understand something|1|x
AB|Übung 1a||Anruf bei der Volkshochschule|A call to the adult education centre|6|x
AB|Übung 3b||Radio-Umfrage: Prüfungen|Radio survey: exams|7|x
AB|Übung 6a||Interview: Sprachen im Beruf|Interview: languages at work|8|x
AB|Übung 9a||Aussprache|Pronunciation|9|x
AB|Übung 12b||Das Projekt „Vorleser“|The “Vorleser” project|10|x`,
    8: `KB|Aufgabe 1c||Sechs Leute und ihr Sport|Six people and their sport|0
KB|Aufgabe 3c und d||Fans beim Spiel, drei Szenen|Fans at a match, three scenes|1
KB|Aufgabe 8a und b||Conny und Sandra: Was machen wir?|Conny and Sandra: what shall we do?|3
KB|Aufgabe 8c||Conny und Sandra: der Plan|Conny and Sandra: the plan|4
KB|Aufgabe 13a||Geocaching in Luzern|Geocaching in Lucerne|5
KB|Aufgabe 7a und b||Aussprache: r und l|Pronunciation: r and l|2|x
KB|Gut gesagt||Sie haben keine Lust|You do not feel like it|9|x
AB|Übung 2a||Umfrage: Welchen Sport machen Sie?|Survey: which sport do you do?|6|x
AB|Übung 7a||Aussprache|Pronunciation|7|x
AB|Übung 8b||Eine Verabredung am Telefon|Arranging to meet, on the phone|8|x`,
    9: `KB|Aufgabe 2a||Fünf Personen: So wohne ich|Five people: this is how I live|0
KB|Aufgabe 3b||Die Nachbarin beschwert sich|The neighbour complains|1
KB|Aufgabe 11a und b||Ein Zuhause für die Kätzchen|A home for the kittens|3
AB|Plattform 3, Hören Teil 3, Aufgabe 3||Prüfung üben: eine Reise nach Berlin|Exam practice: a trip to Berlin|10
KB|Aufgabe 10a und b||Aussprache: Satzakzent|Pronunciation: the strongest word|2|x
AB|Übung 4a und b||Gespräche im Treppenhaus|Conversations on the stairs|4|x
AB|Übung 4c||Die Haustür|The front door|5|x
AB|Übung 7b bis d||Anne erzählt vom Wohnungstausch|Anne talks about swapping flats|6|x
AB|Übung 10a und b||Aussprache: Satzakzent|Pronunciation: the strongest word|7|x
AB|Das kann ich nach Kapitel 9, R2||Höfliche Bitten|Polite requests|8|x
AB|Plattform 3, Hören Teil 3, Aufgabe 2b||Was macht die Familie im Sommer?|What is the family doing in summer?|9|x`,
    10: `KB|Aufgabe 1d||Fünf Gespräche über Kultur|Five conversations about culture|0
KB|Aufgabe 3a||Musik im Auto|Music in the car|1
KB|Aufgabe 4a||Konzertkarten am Telefon|Concert tickets on the phone|2
KB|Aufgabe 11a||Der berühmte Nachbar|The famous neighbour|3
KB|Aufgabe 12b||Tiere in der Kunst|Animals in art|4
KB|Gut gesagt||„was“ statt „etwas“|“was” instead of “etwas”|10|x
AB|Übung 2b||Drei Gespräche über Städte|Three conversations about cities|5|x
AB|Übung 4c||Konzertkarten kaufen|Buying concert tickets|6|x
AB|Übung 11b||Aussprache: Rückfragen|Pronunciation: asking back|7|x
AB|Übung 12a und b||In der Galerie|At the gallery|8|x
AB|Übung 13b||Ein Bild zeichnen|Drawing a picture|9|x`,
    11: `KB|Aufgabe 1b||Opa erzählt aus seinem Leben|Grandpa talks about his life|0
KB|Aufgabe 3a und b||Radio-Umfrage: Keine Zeit|Radio survey: no time|1
KB|Aufgabe 7a und b||Eine Kajaktour planen|Planning a kayak tour|2
KB|Aufgabe 10a||Aussprache: Satzakzent|Pronunciation: the strongest word|9|x
KB|Gut gesagt||Auf was? Für wen?|Asking back about a thing or a person|10|x
AB|Übung 1c||Opa erzählt weiter|Grandpa goes on talking|3|x
AB|Übung 5c||Bitten, Wünsche, Ratschläge|Requests, wishes, advice|4|x
AB|Übung 8b||Verabredung zum Schwimmen|Arranging to go swimming|5|x
AB|Übung 10a||Aussprache: Satzakzent|Pronunciation: the strongest word|6|x
AB|Übung 13b||Ausdrücke mit „Zeit“|Expressions with “Zeit”|7|x
AB|Das kann ich nach Kapitel 11, R3||Zwei Leute ohne Zeit|Two people without time|8|x`,
    12: `KB|Aufgabe 2b||Drei Interviews über Bräuche|Three interviews about customs|0
KB|Aufgabe 4c||Interview mit einer Reiseleiterin|Interview with a tour guide|1
KB|Aufgabe 10b||Du oder Sie? Sechs kurze Dialoge|du or Sie? Six short dialogues|2
KB|Aufgabe 11b und c||Jenny und Nathan über Klischees|Jenny and Nathan about clichés|3
KB|Aufgabe 10a||Aussprache: Aussagen als Fragen|Pronunciation: statements as questions|7|x
KB|Gut gesagt||Das Du anbieten|Offering to say du|8|x
AB|Übung 3||Radio: Tipps für Einladungen|Radio: tips for invitations|4|x
AB|Übung 9a||Firmenausflug: Wer ist wer?|Company outing: who is who?|5|x
AB|Übung 10a und b||Aussprache: Aussagen als Fragen|Pronunciation: statements as questions|6|x`
  };
  window.BUCH = {};
  for (const n in B) window.BUCH[n] = B[n].split('\n').map(z => { const [b, ex, tr, t, en, at, x, pl] = z.split('|'), [a, e] = at.split('-').map(Number);
    return { b, ex, tr, t, en, x: !!x, play: pl ? window.KLETT.play[pl] : null, ids: Array.from({ length: (e || a) - a + 1 }, (_, i) => `k${n}-b${a + i}`) }; });

  /* one short film of Das Deutschlandlabor (DW and Goethe-Institut) and one slow Easy German video for every chapter */
  const V = {
    1: 'b6YQXICZhK4|Bio|5;OFSHdj_2FQA|Ordering in a restaurant|13', 2: 'jgdPdeQZ3T8|Schule|5;mxSqTdTYcxM|A day at school|15',
    3: '41rhm6Agvqs|Literatur|5;as23z7F6zJ0|At the cinema|10', 4: 'JVD29aQn6BY|Kuscheltiere|5;tNrwiUGHMiU|Emotions|17',
    5: '31h71lK8yDg|Organisation|5;kYEBu6dG2MM|A day in our office|9', 6: 'PNskYci3VyI|Auto|5;4ebH7pms42c|Asking for directions|9',
    7: ';nOAg4xyScmI|7 tips to understand fast German|17', 8: 'VfDOzaihbH8|Fußball|5;A5IQWuZ8Oug|A day in the Alps|18',
    9: 'isZUM7BuX_8|Wohnen|5;jlZjNcgItlY|A tour through our flat|18', 10: 'ZjVOgfS1DSo|Musik|5;7tmraY3TuYQ|A visit to the museum|10',
    11: '72Rtm64dpY4|Urlaub|5;u8M5d4XyNYQ|Our weekend|15', 12: 'g91Mu6L2UoM|Mentalität|4;ScseAJrBnH4|Coffee and cake|14', 13: ';CtxKpeYfKvw|At the pharmacy|14'
  };
  window.VIDEO = {};
  for (const n in V) window.VIDEO[n] = V[n].split(';').map((z, i) => { const [id, t, min] = z.split('|'); return id && { id, t, min: +min, s: i ? 'Slow German' : 'Das Deutschlandlabor', c: i ? 'Easy German' : 'DW Deutsch lernen' }; }).filter(Boolean);

  /* the pronunciation rule of the chapter in two or three plain sentences */
  window.KURZ = {
    1: 'ch has two sounds. After a, o, u and au it comes from the throat (acht). After all other letters it is soft, like a cat hissing (ich).',
    2: 'At the start of a word, sp sounds like schp and st like scht (Sport, Stunde). In the middle or at the end they sound like in English (Fenster, ist).',
    3: 'w sounds like the English v (Wasser). b is like the English b, but at the end of a word it sounds like p (gelb).',
    4: 'Your voice shows your feeling. Happy or surprised: up, loud and fast. Sad or sorry: down, quiet and slow.',
    5: 'For m your lips are closed, for n they are open. Listen to the endings: mit dem Zug, mit den Kindern.',
    6: 'Say long words in parts, starting from the back: Platz, Spielplatz, Kinderspielplatz. The first part is the loudest. The article comes from the last part.',
    7: 'At the end of a word b, d and g sound hard, like p, t and k: gelb, Hund, Tag. With a vowel after them they are soft again: Tage.',
    8: 'For l your tongue touches the place behind your front teeth. r comes from the throat, like a soft gargle. At the end, -er sounds like a short a: Spieler.',
    9: 'One word in every sentence is the strongest: the new or important one, mostly near the end. Say it louder and longer.',
    10: 'When you ask back, say the question word loud and let your voice go up: WANN kommt er? A normal question with wann, wo or wer goes down at the end.',
    11: 'Say the important word louder, longer and higher. Verbs that split have the stress on the first part: ANfangen, MITbringen.',
    12: 'You can ask a question without changing the word order. Just let your voice go up at the end: Du kommst morgen?',
    13: 'z always sounds like ts, as in cats: Zahn. s before a vowel buzzes, like the z in zoo: Sonne. ss and ß are sharp: Fuß.'
  };

  /* the page Podcasts & videos: what helps with listening, easiest first */
  const yt = 'https://www.youtube.com/', pl = id => yt + 'playlist?list=' + id, v = id => yt + 'watch?v=' + id;
  window.POD = [
    { t: 'Videos for learners', s: 'The best start. You see what happens, and you can read along.', l: [
      { t: 'Easy German', lv: 'A2', len: '10 to 15 min', d: 'Everyday situations in slow German, with German and English text on the screen.', u: pl('PLk1fjOl39-53Sy0xxIHKnQoZLHWb8rbl9'), more: ['Start with: Ordering in a restaurant', v('OFSHdj_2FQA')] },
      { t: 'Nicos Weg', lv: 'A2', len: '76 parts, 2 min each', d: 'A film story about Nico, who is new in Germany. Short parts, real actors, clear German.', u: pl('PLs7zUO7VPyJ7YxTq_g2Rcl3Jthd5bpTdY'), more: ['Or the whole film in one go, 1 h 52 min', v('Lg5P2w_Ro1c')] },
      { t: 'Das Deutschlandlabor', lv: 'A2', len: '20 films, 5 min each', d: 'Two reporters ask people about life in Germany: food, cars, holidays, music.', u: pl('PLs7zUO7VPyJ50sTVsDgfJV6_B3rFYtbFu'), more: ['Exercises for every film, free from Goethe', 'https://www.goethe.de/de/spr/ueb/dlb.html'] }] },
    { t: 'Slow podcasts', s: 'For the bus, the kitchen or a walk. Listen first, then read the text.', l: [
      { t: 'Learn German with Falk', lv: 'A1 to B1', len: '7 to 11 min', d: 'Falk talks slowly about everyday things and explains hard words in easy German.', u: pl('PLZkMSIuxsFpv_2d3n7Sy17iW9AKHzeifn'), more: ['Start with: Brot', v('RMEr_8WPI6Q')] },
      { t: 'Slow German: dialogues', lv: 'A2 to B1', len: 'short dialogues', d: 'Annik Rubens plays everyday situations, for example at the petrol station. The full text is free on the page.', u: 'https://slowgerman.com/category/dialog-2/', more: ['Start with: An der Tankstelle', 'https://slowgerman.com/2024/10/15/deutscher-dialog-an-der-tankstelle/'] },
      { t: 'nachrichtenleicht', lv: 'A2 to B1', len: 'about 1 min each', d: 'The news of the week in simple German, from the radio station Deutschlandfunk. Read it, listen to it, and look up hard words there.', u: 'https://www.nachrichtenleicht.de/' }] },
    { t: 'Just for fun', s: 'German children’s TV. Short sentences, but at normal speed.', l: [
      { t: 'Peppa Wutz', lv: 'from A2', len: '5 min each', d: 'Peppa Pig in German. The pictures explain almost everything.', u: yt + '@PeppaPigDeutschOffizieller' },
      { t: 'Die Sendung mit der Maus', lv: 'A2 to B1', len: '5 to 8 min each', d: 'How things are made, explained for children. Many Germans grew up with it.', u: yt + '@diemaus' }] }
  ];
  /* too hard before the end of A2 */
  window.PODLATER = [['Easy German Podcast', 'from B1', 'Two friends talk freely, at normal speed.', 'https://www.easygerman.org/podcast'], ['DW Top-Thema', 'B1', 'Short radio reports with a word list.', 'https://learngerman.dw.com/'], ['DW Langsam gesprochene Nachrichten', 'B2', 'The real news, spoken slowly.', 'https://learngerman.dw.com/']];
}
