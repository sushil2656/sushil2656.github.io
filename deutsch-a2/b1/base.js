/* B1, our own course: what the page needs besides the chapters (b1/kNN.js, made by deutsch-b1/gen.js). Loaded instead of the A2 files */
window.TOC1 = [
  [21, 'Endlich weg!', 'Time to get away'], [22, 'Alles neu, alles kaputt', 'New things, broken things'],
  [23, 'Damals und heute', 'Then and now'], [24, 'Arbeit gesucht', 'Looking for work'],
  [25, 'Nichts für die Tonne', 'Nothing for the bin'], [26, 'In zehn Jahren', 'In ten years'],
  [27, 'Dicke Luft', 'Trouble in the air'], [28, 'Gute Besserung!', 'Get well soon!'],
  [29, 'Bild und Ton', 'Pictures and sound'], [30, 'Gemeinsam', 'Together'],
  [31, 'Meine Stadt', 'My city'], [32, 'Was kostet die Welt?', 'What does the world cost?']
];
/* the colour of every chapter: the numbers are the colours of A2, mixed so that they fit the places */
window.COL1 = { 21: 6, 22: 3, 23: 12, 24: 5, 25: 9, 26: 7, 27: 4, 28: 8, 29: 10, 30: 1, 31: 11, 32: 2 };
/* A2 has these for its book, B1 has no book */
Object.assign(window, { HOERW: {}, BUCH: {}, KLETT: { play: {}, text: {} }, SATZ: {} });

{
  const EN = window.EN = window.EN || {};
  const split = L => L.map(x => { const [t, de, en] = x.split('¦'); EN[de] = en; return [t, de]; });
  /* the page Podcasts & videos, easiest first */
  const yt = 'https://www.youtube.com/', pl = id => yt + 'playlist?list=' + id, v = id => yt + 'watch?v=' + id;
  window.POD = [
    { t: 'Videos for learners', s: 'You see what happens, and you can read along.', l: [
      { t: 'Nicos Weg B1', lv: 'B1', len: '76 parts, 2 min each', d: 'The story of Nico goes on: work, friends, problems and plans. Real actors, clear German.', u: pl('PLs7zUO7VPyJ5razSfhOUVbTv9q6SAuPx-'), more: ['Or the whole film in one go, 1 h 54 min', v('LkufozluseI')] },
      { t: 'Easy German for B1', lv: 'B1', len: '10 to 20 min', d: 'People on the street say what they think. Normal speed, with German and English text on the screen.', u: pl('PLk1fjOl39-53yooogv6RaJAK29mx7nz1d'), more: ['Start with: What is your dream holiday?', v('ffQ0THOm6ek')] },
      { t: 'Jojo sucht das Glück', lv: 'B1 to B2', len: '33 parts, 3 min each', d: 'A small soap about Jojo from Brazil who comes to Cologne. Love, trouble and a flat share.', u: pl('PLs7zUO7VPyJ5q8vaO9vohSzNntbYvItJR') }] },
    { t: 'Podcasts', s: 'For the bus, the kitchen or a walk. Listen first, then read the text.', l: [
      { t: 'Slow German', lv: 'B1', len: '5 to 10 min', d: 'Annik Rubens talks slowly about life and culture in Germany. The full text is free on the page.', u: 'https://slowgerman.com/' },
      { t: 'nachrichtenleicht', lv: 'A2 to B1', len: 'about 1 min each', d: 'The news of the week in simple German, from the radio station Deutschlandfunk. Read it, listen to it, and look up hard words there.', u: 'https://www.nachrichtenleicht.de/' },
      { t: 'DW Top-Thema', lv: 'B1', len: '3 min each', d: 'Two new radio reports every week, with a word list and questions.', u: 'https://learngerman.dw.com/' },
      { t: 'Easy German Podcast', lv: 'from B1', len: '30 min', d: 'Cari and Manuel talk freely, like friends in a café. Hard at first, normal after a month.', u: 'https://www.easygerman.org/podcast' }] },
    { t: 'Just for fun', s: 'German TV for children explains the world in short sentences, but at normal speed.', l: [
      { t: 'Die Sendung mit der Maus', lv: 'from A2', len: '5 to 8 min each', d: 'How are things made? Many Germans grew up with it, and adults watch it too.', u: yt + '@diemaus' }] }
  ];
  window.PODLATER = [['DW Langsam gesprochene Nachrichten', 'B2', 'The real news, spoken slowly.', 'https://learngerman.dw.com/'], ['Ticket nach Berlin', 'B2', 'A game show for learners: two teams travel through Germany.', pl('PLs7zUO7VPyJ4d4Qrm14DUNGjW0TX_LXQn')]];
  /* what the Goethe-Zertifikat B1 asks for, with example sentences */
  window.NEED = {
    hoeren: { l: 'Hören', head: '40 minutes, 30 questions',
      parts: [
        ['Teil 1', '5 short texts: announcements, voicemail, radio', 'You hear each text twice. Two questions for each: right or wrong, and a, b or c.', 'Get the main point, and one detail: a time, a place, a reason.'],
        ['Teil 2', '1 longer talk, for example a tour or a welcome speech', 'You hear it once. Five questions with a, b or c.', 'Follow a speaker who explains something step by step.'],
        ['Teil 3', '1 conversation between two people', 'You hear it once. Seven sentences: right or wrong?', 'Follow an everyday chat at normal speed.'],
        ['Teil 4', '1 discussion on the radio with three people', 'You hear it twice. Eight sentences: who says it?', 'Understand who has which opinion.']],
      sent: split(['a change on the way¦Der Zug fällt aus, bitte nehmen Sie den Bus vor dem Bahnhof.¦The train is cancelled, please take the bus in front of the station.', 'a rule¦Auch wer Teilzeit arbeitet, hat ein Recht auf Urlaub.¦People who work part-time have a right to holidays too.', 'a reason¦Wir haben uns für das Dorf entschieden, weil die Mieten hier niedriger sind.¦We decided on the village because the rents are lower here.', 'an opinion¦Ich bin der Meinung, dass man Kindern mehr Zeit geben sollte.¦I think that children should be given more time.', 'a doubt¦Das klingt gut, aber ich glaube nicht, dass es funktioniert.¦That sounds good, but I don’t think it works.', 'a contrast¦Einerseits spart man Geld, andererseits braucht man viel Zeit.¦On the one hand you save money, on the other hand you need a lot of time.', 'the next step¦Nachdem wir den Keller gesehen haben, gehen wir nach oben.¦After we have seen the cellar, we will go upstairs.', 'something you should do¦Sie müssten uns bis Donnerstag Bescheid sagen.¦You would have to let us know by Thursday.']),
      can: ['I understand announcements and messages, even with one or two new words.', 'I can follow a person who explains something for five minutes.', 'I can follow a chat between two people at normal speed.', 'In a discussion I notice who is for it and who is against it.', 'I read the questions before I listen and mark the important words.', 'I don’t stop when I miss a word. I listen on.'],
      note: 'Each part counts 100 points, you need 60. Teil 2 and Teil 3 play only once: read the questions first. Practise with our listening texts and with the free Goethe tests.' },
    sprechen: { l: 'Sprechen', head: 'About 15 minutes with a partner, 15 minutes to prepare',
      parts: [
        ['Teil 1', 'Plan something together, about 3 minutes', 'You get a situation and four points, for example a visit in hospital or a farewell party.', 'Suggest something, give your opinion, react to your partner and agree in the end.'],
        ['Teil 2', 'A short presentation, about 3 minutes', 'You choose one of two topics and get five slides: topic, your experience, your home country, advantages and disadvantages with your opinion, the end.', 'Speak alone and clearly, one step after the other.'],
        ['Teil 3', 'Talk about the presentations, about 2 minutes', 'You say something about your partner’s talk, ask one question, and answer questions about yours.', 'React in one or two sentences and ask a real question.']],
      sent: split(['suggest something¦Wie wäre es, wenn wir am Samstag alle zusammen kochen?¦How about all cooking together on Saturday?', 'say no politely¦Das ist eine gute Idee, aber ich habe einen anderen Vorschlag.¦That’s a good idea, but I have another suggestion.', 'agree¦Einverstanden, dann machen wir es so.¦Agreed, then let’s do it like that.', 'start your presentation¦Ich möchte heute über das Thema „Urlaub zu Hause“ sprechen.¦Today I would like to talk about the topic “holidays at home”.', 'say what comes next¦Zuerst erzähle ich von meinen Erfahrungen, danach nenne ich Vorteile und Nachteile.¦First I will tell you about my experiences, then I will name advantages and disadvantages.', 'give your opinion¦Meiner Meinung nach ist das für Familien sehr praktisch.¦In my opinion that is very practical for families.', 'finish¦Vielen Dank fürs Zuhören. Haben Sie noch Fragen?¦Thank you for listening. Do you have any questions?', 'react to a presentation¦Deine Präsentation hat mir gut gefallen. Darf ich dich noch etwas fragen?¦I liked your presentation. May I ask you something?']),
      can: ['I can suggest something and say why.', 'I can say no politely and make a better suggestion.', 'I can talk for three minutes with five steps.', 'I can name two advantages and two disadvantages.', 'I can ask a question about my partner’s topic.', 'I can go on when I don’t know a word: I say it in another way.'],
      note: 'The examiners look at: Did you do the task? Do you react to your partner? Are your words and grammar good enough? Can they understand you easily? Small mistakes and an accent are fine.' },
    schreiben: { l: 'Schreiben', head: '60 minutes, three texts',
      parts: [
        ['Teil 1', 'Email to a friend, about 80 words', 'Three points, with du: describe something, give a reason, suggest something.', 'Write to every point, with a greeting and an end. Take about 20 minutes.'],
        ['Teil 2', 'Your opinion in a forum, about 80 words', 'You read a short comment and write what you think about it.', 'Say your opinion, give two reasons and an example. Take about 25 minutes.'],
        ['Teil 3', 'Formal email, about 40 words', 'With Sie, for example to a teacher or your boss: say sorry, ask for something, cancel.', 'Polite and short. Take about 15 minutes.']],
      sent: split(['tell a friend¦Stell dir vor, gestern ist mir etwas Verrücktes passiert!¦Imagine, something crazy happened to me yesterday!', 'give a reason¦Das hat mir besonders gefallen, weil alle mitgemacht haben.¦I especially liked that because everybody joined in.', 'suggest a meeting¦Hast du Lust, am Wochenende vorbeizukommen?¦Do you feel like coming over at the weekend?', 'your opinion¦Ich finde die Meinung nur zum Teil richtig.¦I only partly agree with the opinion.', 'connect two ideas¦Einerseits ist es praktisch, andererseits kostet es viel Geld.¦On the one hand it is practical, on the other hand it costs a lot of money.', 'an example¦Meine Nachbarin zum Beispiel hat gar kein Auto.¦My neighbour, for example, has no car at all.', 'say sorry, formal¦Leider kann ich morgen nicht zum Unterricht kommen, da ich krank bin.¦Unfortunately I can’t come to class tomorrow because I am ill.', 'ask politely¦Könnten Sie mir bitte sagen, welche Hausaufgaben wir haben?¦Could you please tell me what homework we have?']),
      can: ['I write two or three sentences for every point.', 'I connect my sentences: weil, obwohl, deshalb, trotzdem, außerdem.', 'I never mix du and Sie.', 'I know a greeting and an end for a friend and for an office.', 'I can say my opinion and give two reasons.', 'I read my text once more: verb, endings, capital letters.'],
      note: 'The examiners look at four things: every point of the task, the connection of your sentences, your words, your grammar. If a text does not fit the task at all, it gets 0 points. You need 60 of 100 points.' }
  };
}
