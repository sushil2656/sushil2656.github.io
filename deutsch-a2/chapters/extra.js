/* Cross-chapter extras: which skill each test question checks, and one Goethe-style formal e-mail (Schreiben Teil 2) per chapter. */
(() => {
  const KAP = window.KAP;
  /* test question -> skill: w = Wortschatz, gN = grammar topic N, a = Aussprache, l = Landeskunde */
  const SKILL = {
    1: 'w w w w w g1 g1 g1 g2 g2 g3 g3 g3 g4 g4 g4 a g2 w w',
    2: 'w w w w w g1 g1 g1 g1 g2 g2 g2 g3 g3 g3 g3 g3 a a g1',
    3: 'w w w w w g1 g1 g1 g1 g1 g2 g2 g2 g3 g3 g3 a a w g3',
    4: 'w w w w w w g1 g1 g1 g1 g2 g2 g2 g2 g3 g3 w l l a',
    5: 'w w w w w w g1 g1 g1 g1 g1 g2 g2 g2 g3 g3 g3 a l g3',
    6: 'w w w w w g1 g1 g1 g1 g1 g2 g2 g2 g2 g2 g2 a l l w'
  };
  for (const n in SKILL) SKILL[n].split(' ').forEach((s, i) => { if (KAP[n].test.items[i]) KAP[n].test.items[i].s = s; });

  const formal = [
    ['Sehr geehrte[rn]? (Frau|Herr|Damen)|Liebe[r]? (Frau|Herr)', 'i', 1, 'A formal greeting'],
    ['(Mit freundlichen Grüßen|Freundliche Grüße|Viele Grüße)', 'i', 1, 'A formal closing'],
    ['\\b(Sie|Ihnen|Ihre[nmrs]?|Ihr)\\b', '', 1, 'The polite form with a capital letter (Sie, Ihnen, Ihr)']
  ];
  const X = {
    1: { task: ['Sie haben im Restaurant „Donaublick“ einen Tisch reserviert. Schreiben Sie eine E-Mail an die Chefin, Frau Huber (30 bis 40 Wörter).', 'You have reserved a table at the restaurant "Donaublick". Write an email to the owner, Frau Huber (30 to 40 words).'],
      points: [['Sagen Sie, warum Sie schreiben: Es kommen mehr Gäste.', 'Say why you are writing: more guests are coming.'], ['Fragen Sie nach vegetarischem Essen.', 'Ask about vegetarian food.'], ['Bitten Sie um eine Antwort.', 'Ask for a reply.']],
      phrases: [['Sehr geehrte Frau Huber,', 'Dear Ms Huber,'], ['ich habe für … einen Tisch reserviert.', 'I have reserved a table for …'], ['Wir sind jetzt … Personen.', 'There are now … of us.'], ['Haben Sie auch vegetarische Gerichte?', 'Do you also have vegetarian dishes?'], ['Können Sie mir bitte kurz antworten?', 'Could you please send me a short reply?'], ['Mit freundlichen Grüßen', 'Yours sincerely']],
      model: ['Sehr geehrte Frau Huber,\nich habe für Samstag um 19 Uhr einen Tisch für vier Personen reserviert. Leider muss ich das ändern, weil wir jetzt sechs Personen sind. Haben Sie auch vegetarische Gerichte? Können Sie mir bitte kurz antworten?\nMit freundlichen Grüßen\nAnil Sharma', 'Dear Ms Huber,\nI have reserved a table for four people for Saturday at 7 pm. Unfortunately I have to change this because there are now six of us. Do you also have vegetarian dishes? Could you please send me a short reply?\nYours sincerely\nAnil Sharma'],
      chk: [['(Personen|Gäste|Leute)', 'i', 1, 'How many guests are coming'], ['vegetarisch|ohne Fleisch|Vegetarier', 'i', 1, 'Vegetarian food'], ['antwort|schreiben Sie|Bescheid', 'i', 1, 'Ask for a reply']] },
    2: { task: ['Sie können morgen nicht zum Deutschkurs kommen. Schreiben Sie eine E-Mail an Ihre Kursleiterin, Frau Wolf (30 bis 40 Wörter).', 'You cannot come to the German class tomorrow. Write an email to your teacher, Frau Wolf (30 to 40 words).'],
      points: [['Entschuldigen Sie sich und sagen Sie, warum Sie nicht kommen.', 'Apologise and say why you are not coming.'], ['Fragen Sie nach den Hausaufgaben.', 'Ask about the homework.'], ['Sagen Sie, wann Sie wieder kommen.', 'Say when you will be back.']],
      phrases: [['Sehr geehrte Frau Wolf,', 'Dear Ms Wolf,'], ['leider kann ich morgen nicht zum Kurs kommen, weil …', 'unfortunately I can’t come to the class tomorrow because …'], ['Es tut mir leid.', 'I am sorry.'], ['Welche Hausaufgaben soll ich machen?', 'Which homework should I do?'], ['Am … bin ich wieder da.', 'I will be back on …'], ['Mit freundlichen Grüßen', 'Yours sincerely']],
      model: ['Sehr geehrte Frau Wolf,\nleider kann ich morgen nicht zum Kurs kommen, weil ich einen Termin beim Arzt habe. Es tut mir leid. Können Sie mir bitte sagen, welche Hausaufgaben ich machen soll? Am Donnerstag bin ich wieder da.\nMit freundlichen Grüßen\nAnil Sharma', 'Dear Ms Wolf,\nunfortunately I can’t come to the class tomorrow because I have a doctor’s appointment. I am sorry. Could you please tell me which homework I should do? I will be back on Thursday.\nYours sincerely\nAnil Sharma'],
      chk: [['(weil|denn|deshalb)', 'i', 1, 'The reason (weil …)'], ['Hausaufgabe|Aufgabe|Übung', 'i', 1, 'The homework'], ['(Montag|Dienstag|Mittwoch|Donnerstag|Freitag|Woche|wieder)', 'i', 1, 'When you will be back']] },
    3: { task: ['Sie haben im Internet einen Laptop gekauft, aber er funktioniert nicht. Schreiben Sie eine E-Mail an den Kundenservice (30 bis 40 Wörter).', 'You bought a laptop online but it does not work. Write an email to customer service (30 to 40 words).'],
      points: [['Sagen Sie, was Sie wann gekauft haben.', 'Say what you bought and when.'], ['Beschreiben Sie das Problem.', 'Describe the problem.'], ['Fragen Sie, was Sie jetzt machen sollen.', 'Ask what you should do now.']],
      phrases: [['Sehr geehrte Damen und Herren,', 'Dear Sir or Madam,'], ['am … habe ich bei Ihnen … gekauft.', 'on … I bought … from you.'], ['Leider funktioniert … nicht.', 'Unfortunately … does not work.'], ['Kann ich das Gerät zurückschicken?', 'Can I send the device back?'], ['Was soll ich jetzt machen?', 'What should I do now?'], ['Mit freundlichen Grüßen', 'Yours sincerely']],
      model: ['Sehr geehrte Damen und Herren,\nam Montag habe ich bei Ihnen einen Laptop gekauft. Leider funktioniert der Bildschirm nicht, er bleibt schwarz. Kann ich das Gerät zurückschicken, oder können Sie es reparieren? Was soll ich jetzt machen?\nMit freundlichen Grüßen\nAnil Sharma', 'Dear Sir or Madam,\non Monday I bought a laptop from you. Unfortunately the screen does not work, it stays black. Can I send the device back, or can you repair it? What should I do now?\nYours sincerely\nAnil Sharma'],
      chk: [['(gekauft|bestellt)', 'i', 1, 'What you bought (Perfekt)'], ['(funktioniert|kaputt|Problem|geht nicht|defekt)', 'i', 1, 'The problem'], ['\\?', '', 1, 'A question: what now?']] },
    4: { task: ['Ihr Chef, Herr Brandt, hat Sie zum Sommerfest eingeladen, aber Sie können nicht kommen. Schreiben Sie ihm eine E-Mail (30 bis 40 Wörter).', 'Your boss, Herr Brandt, has invited you to the summer party but you cannot come. Write him an email (30 to 40 words).'],
      points: [['Danken Sie für die Einladung.', 'Say thank you for the invitation.'], ['Sagen Sie ab und nennen Sie einen Grund.', 'Decline and give a reason.'], ['Wünschen Sie allen ein schönes Fest.', 'Wish everybody a nice party.']],
      phrases: [['Sehr geehrter Herr Brandt,', 'Dear Mr Brandt,'], ['vielen Dank für die Einladung zum …', 'thank you very much for the invitation to …'], ['Leider kann ich nicht kommen, weil …', 'Unfortunately I can’t come because …'], ['Das ist wirklich schade.', 'That is a real pity.'], ['Ich wünsche Ihnen und allen Kollegen …', 'I wish you and all colleagues …'], ['Mit freundlichen Grüßen', 'Yours sincerely']],
      model: ['Sehr geehrter Herr Brandt,\nvielen Dank für die Einladung zum Sommerfest. Leider kann ich nicht kommen, weil meine Schwester an diesem Tag heiratet. Das ist wirklich schade. Ich wünsche Ihnen und allen Kollegen einen schönen Abend und viel Spaß!\nMit freundlichen Grüßen\nAnil Sharma', 'Dear Mr Brandt,\nthank you very much for the invitation to the summer party. Unfortunately I can’t come because my sister is getting married that day. That is a real pity. I wish you and all colleagues a lovely evening and lots of fun!\nYours sincerely\nAnil Sharma'],
      chk: [['(Dank|danke)', 'i', 1, 'Thanks for the invitation'], ['(kann|können) .*nicht|absagen', 'i', 1, 'You can’t come'], ['(weil|denn)', 'i', 1, 'The reason (weil …)'], ['wünsche|Spaß|schönes|schönen', 'i', 1, 'Good wishes']] },
    5: { task: ['Sie haben am Dienstag ein Vorstellungsgespräch, aber Sie brauchen einen anderen Termin. Schreiben Sie eine E-Mail an Frau Berger aus der Personalabteilung (30 bis 40 Wörter).', 'You have a job interview on Tuesday but need a different date. Write an email to Frau Berger in HR (30 to 40 words).'],
      points: [['Danken Sie für die Einladung zum Gespräch.', 'Say thank you for the invitation to the interview.'], ['Sagen Sie, warum Sie am Dienstag nicht können.', 'Say why you can’t come on Tuesday.'], ['Schlagen Sie einen neuen Termin vor.', 'Suggest a new date.']],
      phrases: [['Sehr geehrte Frau Berger,', 'Dear Ms Berger,'], ['vielen Dank für die Einladung zum Vorstellungsgespräch.', 'thank you very much for the invitation to the interview.'], ['Am Dienstag habe ich leider …', 'On Tuesday I unfortunately have …'], ['Ist auch ein Termin am … möglich?', 'Would an appointment on … also be possible?'], ['Ich freue mich auf das Gespräch.', 'I am looking forward to the interview.'], ['Mit freundlichen Grüßen', 'Yours sincerely']],
      model: ['Sehr geehrte Frau Berger,\nvielen Dank für die Einladung zum Vorstellungsgespräch. Am Dienstag habe ich leider eine wichtige Prüfung an der Universität. Haben Sie auch am Mittwoch oder am Donnerstag Zeit? Ich freue mich auf das Gespräch.\nMit freundlichen Grüßen\nAnil Sharma', 'Dear Ms Berger,\nthank you very much for the invitation to the interview. On Tuesday I unfortunately have an important exam at university. Do you also have time on Wednesday or Thursday? I am looking forward to the interview.\nYours sincerely\nAnil Sharma'],
      chk: [['(Dank|danke)', 'i', 1, 'Thanks for the invitation'], ['(leider|weil|denn)', 'i', 1, 'Why Tuesday is not possible'], ['(Montag|Mittwoch|Donnerstag|Freitag|Woche|Termin)', 'i', 1, 'A new date']] },
    6: { task: ['Sie haben eine Jahreskarte für den Bus gekauft, aber die Karte ist nicht angekommen. Schreiben Sie eine E-Mail an das Kundenzentrum (30 bis 40 Wörter).', 'You bought a yearly bus pass but it has not arrived. Write an email to the customer centre (30 to 40 words).'],
      points: [['Sagen Sie, was Sie wann bestellt haben.', 'Say what you ordered and when.'], ['Fragen Sie, wann die Karte kommt.', 'Ask when the pass will arrive.'], ['Fragen Sie, wie Sie bis dahin fahren können.', 'Ask how you can travel until then.']],
      phrases: [['Sehr geehrte Damen und Herren,', 'Dear Sir or Madam,'], ['vor zwei Wochen habe ich … bestellt.', 'two weeks ago I ordered …'], ['Können Sie mir sagen, wann …?', 'Can you tell me when …?'], ['Ich weiß nicht, ob …', 'I don’t know whether …'], ['Vielen Dank für Ihre Hilfe.', 'Thank you very much for your help.'], ['Mit freundlichen Grüßen', 'Yours sincerely']],
      model: ['Sehr geehrte Damen und Herren,\nvor zwei Wochen habe ich eine Jahreskarte bestellt, aber sie ist noch nicht angekommen. Können Sie mir sagen, wann die Karte kommt? Ich weiß auch nicht, ob ich bis dahin ein normales Ticket kaufen muss. Vielen Dank für Ihre Hilfe.\nMit freundlichen Grüßen\nAnil Sharma', 'Dear Sir or Madam,\ntwo weeks ago I ordered a yearly pass but it has not arrived yet. Can you tell me when the pass will come? I also don’t know whether I have to buy a normal ticket until then. Thank you very much for your help.\nYours sincerely\nAnil Sharma'],
      chk: [['(bestellt|gekauft)', 'i', 1, 'What you ordered (Perfekt)'], ['(sagen|weiß|wissen)[^.!?]*, (wann|ob|wie|wo)', 'i', 1, 'An indirect question (…, wann … / ob …)'], ['(Ticket|Fahrkarte|fahren)', 'i', 1, 'How you can travel until then']] }
  };
  const EN = window.EN = window.EN || {};
  EN['Prüfungstraining: E-Mail (Sie)'] = 'Exam practice: formal email';
  for (const n in X) {
    const x = X[n], id = `k${n}-w3`;
    const put = ([de, en]) => { if (!EN[de]) EN[de] = en; return de; };
    x.model[0].split('\n').forEach((l, i) => put([l, x.model[1].split('\n')[i]]));
    KAP[n].schreiben.push({ id, opt: true, exam: true, title: 'Prüfungstraining: E-Mail (Sie)', task: put(x.task), points: x.points.map(put), phrases: x.phrases.map(put), model: x.model[0], min: 30, chk: [...x.chk, ...formal] });
  }
})();
