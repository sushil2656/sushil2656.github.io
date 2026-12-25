/* Kapitel 4: Große und kleine Gefühle. Original material written for this site. */
(window.KAP = window.KAP || {})[4] = {
n: 4, title: 'Große und kleine Gefühle', en: 'Big and small feelings', hours: 10,
intro: "Geburtstag, Hochzeit, Abschied: In diesem Kapitel geht es um Feste und Gefühle. Du gratulierst, bedankst dich und antwortest auf eine Einladung. Und du sagst, was du machst, wenn du dich freust oder ärgerst.",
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
culture: { t: "Feste im Norden und Geburtstage", e: "Festivals in the north, and birthdays", p: [
 [
  ["In Kiel ist jedes Jahr im Juni die Kieler Woche.","In Kiel there is the Kieler Woche (Kiel Week) every year in June."],
  ["Dann kommen viele Segelboote und ungefähr drei Millionen Besucher.","Then many sailing boats and about three million visitors come."],
  ["Es gibt Musik, Essen aus vielen Ländern und ein großes Feuerwerk.","There is music, food from many countries and a big firework display."],
  ["Der Eintritt ist frei.","Admission is free."],
  ["Im Mai feiert der Hafen in Hamburg Geburtstag.","In May the harbour in Hamburg celebrates its birthday."],
  ["In Bremen gibt es im Oktober den Freimarkt.","In Bremen there is the Freimarkt in October."],
  ["Er ist ein bisschen wie das Oktoberfest in München.","It is a bit like the Oktoberfest in Munich."]
 ],
 [
  ["Und eine Geburtstagsparty bei Freunden?","And a birthday party at a friend’s place?"],
  ["Bring ein kleines Geschenk oder Blumen mit.","Bring a small present or flowers."],
  ["Gratuliere nie vor dem Geburtstag!","Never say happy birthday before the day!"],
  ["Viele Deutsche sagen: Das bringt Pech.","Many Germans say: that brings bad luck."],
  ["Im Büro bringt das Geburtstagskind den Kuchen selbst mit.","At the office the birthday person brings the cake."],
  ["Du kannst nicht kommen?","You can’t come?"],
  ["Dann antworte schnell und schreib kurz, warum.","Then answer quickly and write briefly why."]
 ]
] },

vocab: [
 // Feste und Ereignisse
 {id:'k4-001', de:'das Fest', pl:'die Feste', en:'festival (e.g. Kieler Woche)', ex:'Die Kieler Woche ist ein großes Fest.', g:'Feste und Ereignisse'},
 {id:'k4-002', de:'feiern', f:'hat gefeiert', en:'to celebrate', ex:'Wir feiern am Samstag meinen Geburtstag.', g:'Feste und Ereignisse'},
 {id:'k4-003', de:'die Feier', pl:'die Feiern', en:'party, celebration (private)', ex:'Die Feier beginnt um 19 Uhr.', g:'Feste und Ereignisse'},
 {id:'k4-004', de:'die Hochzeit', pl:'die Hochzeiten', en:'wedding', ex:'Jonas und Mira laden uns zur Hochzeit ein.', g:'Feste und Ereignisse'},
 {id:'k4-005', de:'heiraten', f:'hat geheiratet', en:'to marry, to get married', ex:'Sie haben im Mai geheiratet.', g:'Feste und Ereignisse'},
 {id:'k4-006', de:'die Geburt', pl:'die Geburten', en:'birth', ex:'Herzlichen Glückwunsch zur Geburt!', g:'Feste und Ereignisse'},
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
 {id:'k4-048', de:'ärgerlich', en:'annoyed; annoying', ex:'Das ist wirklich ärgerlich!', g:'Gefühle'},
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
 { id:'k4-g1', title:'Sätze mit wenn', instr:'Ergänze das Verb am Ende oder bilde den Satz mit „wenn“.',
   
  items:[
    {t:'gap', q:'Ich komme zu deiner Party, wenn ich nicht arbeiten ___. (müssen)', a:['muss'], e:'After *wenn* the verb goes to the end. For *ich* it is *muss*.', why:{'müssen':'*müssen* is the basic form. For *ich* it is *muss*.', 'musst':'*musst* goes with *du*. For *ich* it is *muss*.'}},
    {t:'gap', q:'Wenn das Wetter schön ___, gehen wir zum Hafen. (sein)', a:['ist'], e:'After *wenn* the verb goes to the end. *das Wetter* is one thing, so it is *ist*.', why:{'sind':'*sind* is for more than one. *das Wetter* is one thing, so it is *ist*.'}},
    {t:'gap', q:'Ruf mich an, wenn du in Kiel ___. (ankommen)', a:['ankommst'], e:'*ankommen* has two parts: *du kommst an*. After *wenn* they become one word at the end: *ankommst*.', why:{'kommst an':'That is right in a normal sentence. After *wenn* it is one word at the end: *ankommst*.', 'ankommen':'*ankommen* is the basic form. For *du* it is *ankommst*.', 'ankommt':'*ankommt* goes with *er* and *sie*. For *du* it is *ankommst*.'}},
    {t:'mc', q:'Wenn ich Zeit habe, ___', o:['ich komme gern.','komme ich gern.','gern ich komme.'], a:1, e:'When you start with *wenn*, the other part starts with its verb: *komme ich gern*.'},
    {t:'mc', q:'Ich bin immer nervös, ___ ich eine Prüfung habe.', o:['wenn','dass','denn'], a:0, e:'Every time when I have an exam, I am nervous. For "when" and "if" you say *wenn*.'},
    {t:'gap', q:'Wenn du Hilfe ___, sag es mir. (brauchen)', a:['brauchst'], e:'After *wenn* the verb goes to the end. For *du* it is *brauchst*.', why:{'brauchen':'*brauchen* is the basic form. For *du* it is *brauchst*.', 'braucht':'*braucht* goes with *er* and *sie*. For *du* it is *brauchst*.'}},
    {t:'mc', q:'Welcher Satz ist richtig?', o:['Wenn es regnet, wir bleiben zu Hause.','Wenn es regnet, bleiben wir zu Hause.','Wenn regnet es, bleiben wir zu Hause.'], a:1, e:'When you start with *wenn*, the other part starts with its verb: *bleiben wir zu Hause*.'},
    {t:'order', w:'Wenn ich Geburtstag habe, backe ich einen Kuchen', e:'The two verbs stand side by side, with a comma between them: *habe, backe*.'}
  ], more:[
    {t:'gap', q:'Wir feiern, wenn du die Prüfung ___. (bestehen)', a:['bestehst'], e:'After *wenn* the verb goes to the end. For *du* it is *bestehst*.', why:{'bestehen':'*bestehen* is the basic form. For *du* it is *bestehst*.', 'besteht':'*besteht* goes with *er* and *sie*. For *du* it is *bestehst*.'}},
    {t:'gap', q:'Wenn ihr Lust ___, kommt doch am Sonntag vorbei. (haben)', a:['habt'], e:'After *wenn* the verb goes to the end. For *ihr* it is *habt*.', why:{'haben':'*haben* goes with *wir* and *sie* (they). For *ihr* it is *habt*.', 'hat':'*hat* goes with *er* and *sie* (she). For *ihr* it is *habt*.'}},
    {t:'mc', q:'Wenn Anil Heimweh hat, ___ er seine Mutter an.', o:['ruft','anruft','rufen'], a:0, e:'The other part starts with its verb: *ruft*. The word *an* stands at the end.'},
    {t:'order', w:'Ich freue mich, wenn du mich besuchst', e:'After *wenn* the verb goes to the end. The verb here is *besuchst*.'},
    {t:'gap', q:'Letztes Jahr ___ ich zur Kieler Woche gefahren. (haben oder sein?)', a:['bin'], e:'*fahren* (to go) uses *sein* in the past, because you go from one place to another: *ich bin gefahren*.', why:{'habe':'You go from one place to another. Then you use *sein*: *ich bin gefahren*.'}},
    {t:'gap', q:'Auf der Hochzeit ___ wir die ganze Nacht getanzt. (haben oder sein?)', a:['haben'], e:'*tanzen* (to dance) uses *haben* in the past: *wir haben getanzt*.', why:{'sind':'*sind* is for going somewhere. Dancing uses *haben*: *wir haben getanzt*.'}},
    {t:'gap', q:'Lena ___ gestern Geburtstag und war sehr glücklich. (haben: past)', a:['hatte'], e:'This was yesterday. *sie hat* becomes *sie hatte* (she had).', why:{'hat':'*hat* is now. Yesterday it was *hatte*.'}},
    {t:'order', pre:'Ich war ein bisschen traurig,', w:'weil du nicht gekommen bist', e:'*bist* changes with the person, so it is the very last word: *gekommen bist*.'},
    {t:'mc', q:'Wenn du am Samstag Zeit hast, dann ___.', o:['wir gehen auf das Fest','gehen wir auf das Fest','auf das Fest wir gehen'], a:1, e:'After *dann* comes the verb: *dann gehen wir*.'}
  ]},
 { id:'k4-g2', title:'der neue Kollege, den neuen Kollegen', instr:'Ergänze die Endung: -e oder -en?',
   
  items:[
    {t:'gap', q:'Der neu___ Kollege heißt Anil.', a:['e'], e:'After *der* the ending is *‑e*: *der neue Kollege*.', why:{'en':'You need *‑en* after *den*: *Ich kenne den neuen Kollegen.* After *der* it is *‑e*.', 'er':'You need *‑er* after *ein*: *ein neuer Kollege*. After *der* it is *‑e*.'}},
    {t:'gap', q:'Ich finde den blau___ Pullover schön.', a:['en'], e:'After *den* the ending is always *‑en*: *den blauen Pullover*.', why:{'e':'You need *‑e* after *der*: *der blaue Pullover*. After *den* it is *‑en*.', 'er':'You need *‑er* after *ein*: *ein blauer Pullover*. After *den* it is *‑en*.'}},
    {t:'gap', q:'Die klein___ Kinder spielen im Garten.', a:['en'], e:'*Kinder* is plural (more than one child). In the plural the ending is always *‑en*.', why:{'e':'*‑e* is for one: *das kleine Kind*. Here there are several children, so it is *‑en*.'}},
    {t:'gap', q:'Das groß___ Feuerwerk beginnt um 23 Uhr.', a:['e'], e:'After *das* the ending is *‑e*: *das große Feuerwerk*.', why:{'es':'You need *‑es* after *ein*: *ein großes Feuerwerk*. After *das* it is *‑e*.', 'en':'You need *‑en* after *den* and in the plural. After *das* it is *‑e*.'}},
    {t:'gap', q:'Hast du die lecker___ Torte gesehen?', a:['e'], e:'It is one cake. After *die* with one thing the ending is *‑e*: *die leckere Torte*.', why:{'en':'You need *‑en* in the plural: *die leckeren Torten*. It is only one cake, so it is *‑e*.'}},
    {t:'mc', q:'Wir besuchen ___ Fest am Hafen.', o:['das alte','das alten','den alten'], a:0, e:'*Fest* is a das-word, and *das* never changes here. After *das* the ending is *‑e*: *das alte Fest*.'},
    {t:'mc', q:'Ich habe ___ Freund von Lena eingeladen.', o:['der nette','den netten','den nette'], a:1, e:'*Freund* is a der-word. You invite him, so *der* becomes *den*. After *den* the ending is *‑en*.'},
    {t:'mc', q:'Wie findest du ___ Schuhe?', o:['die neue','die neuen','den neuen'], a:1, e:'*Schuhe* is plural (two shoes). In the plural the ending is always *‑en*: *die neuen Schuhe*.'}
  ], more:[
    {t:'gap', q:'Der rot___ Luftballon ist schon kaputt.', a:['e'], e:'After *der* the ending is *‑e*: *der rote Luftballon*.', why:{'en':'You need *‑en* after *den*: *Ich sehe den roten Luftballon.* After *der* it is *‑e*.'}},
    {t:'gap', q:'Wir brauchen den groß___ Tisch für die Party.', a:['en'], e:'After *den* the ending is always *‑en*: *den großen Tisch*.', why:{'e':'You need *‑e* after *der*: *der große Tisch*. After *den* it is *‑en*.'}},
    {t:'gap', q:'Welches schön___ Kleid ziehst du an?', a:['e'], e:'*welches* works like *das*. After it the ending is *‑e*: *welches schöne Kleid*.', why:{'es':'*welches* has *‑es* already. The next word only gets *‑e*: *schöne*.', 'en':'You need *‑en* after *den* and in the plural. It is one dress, so it is *‑e*.'}},
    {t:'order', w:'Die neue Kollegin bringt einen Kuchen mit', e:'*Die neue Kollegin* comes first, then the verb *bringt*. The word *mit* goes to the end.'},
    {t:'gap', q:'Die neu___ Nachbarin heißt Mira.', a:['e'], e:'It is one neighbour. After *die* with one person the ending is *‑e*: *die neue Nachbarin*.', why:{'en':'You need *‑en* in the plural: *die neuen Nachbarinnen*. It is only one woman, so it is *‑e*.'}},
    {t:'gap', q:'Ich kenne den nett___ Kellner im Café am Hafen.', a:['en'], e:'After *den* the ending is always *‑en*: *den netten Kellner*.', why:{'e':'You need *‑e* after *der*: *der nette Kellner*. After *den* it is *‑en*.'}},
    {t:'gap', q:'Wir besuchen das groß___ Fest in Kiel.', a:['e'], e:'After *das* the ending is *‑e*: *das große Fest*.', why:{'en':'You need *‑en* after *den* and in the plural. After *das* it is *‑e*.', 'es':'You need *‑es* after *ein*: *ein großes Fest*. After *das* it is *‑e*.'}},
    {t:'gap', q:'Die bunt___ Luftballons hängen schon an der Wand.', a:['en'], e:'*Luftballons* is plural (more than one). In the plural the ending is always *‑en*.', why:{'e':'*‑e* is for one: *der bunte Luftballon*. Here there are several balloons, so it is *‑en*.'}},
    {t:'gap', q:'Hast du den lang___ Brief von Oma gelesen?', a:['en'], e:'After *den* the ending is always *‑en*: *den langen Brief*.', why:{'e':'You need *‑e* after *der*: *der lange Brief*. After *den* it is *‑en*.'}},
    {t:'gap', q:'Dieser klein___ Kuchen ist für Lena.', a:['e'], e:'*dieser* works like *der*. After it the ending is *‑e*: *dieser kleine Kuchen*.', why:{'er':'*dieser* has *‑er* already. The next word only gets *‑e*: *kleine*.', 'en':'You need *‑en* after *diesen* and in the plural. After *dieser* it is *‑e*.'}},
    {t:'gap', q:'Jedes neu___ Baby bekommt in der Firma ein kleines Geschenk.', a:['e'], e:'*jedes* works like *das*. After it the ending is *‑e*: *jedes neue Baby*.', why:{'es':'*jedes* has *‑es* already. The next word only gets *‑e*: *neue*.'}},
    {t:'gap', q:'Welche schön___ Karte schicken wir Jonas und Mira?', a:['e'], e:'*welche* works like *die*. It is one card, so the ending is *‑e*: *welche schöne Karte*.', why:{'en':'You need *‑en* in the plural: *welche schönen Karten*. It is only one card, so it is *‑e*.'}},
    {t:'gap', q:'Ich finde die alt___ Fotos von der Hochzeit toll.', a:['en'], e:'*Fotos* is plural (more than one). In the plural the ending is always *‑en*.', why:{'e':'*‑e* is for one: *das alte Foto*. Here there are several photos, so it is *‑en*.'}},
    {t:'mc', q:'Wir laden ___ Kollegen zur Party ein.', o:['den neuen','der neue','den neue'], a:0, e:'*Kollege* is a der-word. You invite him, so *der* becomes *den*. After *den* the ending is *‑en*.'},
    {t:'mc', q:'___ Torte schmeckt super!', o:['Die leckere','Die leckeren','Der leckere'], a:0, e:'It is one cake, and it tastes good. After *die* with one thing the ending is *‑e*: *die leckere Torte*.'},
    {t:'mc', q:'Wie findest du ___ Geschenke?', o:['die teuren','die teure','den teuren'], a:0, e:'*Geschenke* is plural (more than one). In the plural the ending is always *‑en*: *die teuren Geschenke*.'},
    {t:'mc', q:'Ich bringe ___ Salat mit.', o:['den grünen','das grüne','der grüne'], a:0, e:'*Salat* is a der-word. You bring it, so *der* becomes *den*. After *den* the ending is *‑en*.'},
    {t:'order', w:'Die Gäste bringen den leckeren Nachtisch mit', e:'*Die Gäste* comes first, then the verb *bringen*. The word *mit* goes to the end.'}
  ]},
 { id:'k4-g3', title:'mit dem neuen Kollegen', instr:'Ergänze die Endung oder wähle die richtige Form.',
   
  items:[
    {t:'gap', q:'Ich fahre mit dem neu___ Fahrrad zur Arbeit.', a:['en'], e:'After *mit dem* the ending is always *‑en*: *mit dem neuen Fahrrad*.', why:{'e':'You need *‑e* after *das*: *das neue Fahrrad*. After *mit dem* it is always *‑en*.', 'em':'*dem* has *‑em* already. The next word gets *‑en*: *neuen*.'}},
    {t:'gap', q:'Herzlichen Glückwunsch zur bestanden___ Prüfung!', a:['en'], e:'*zur* is short for *zu der*. After that the ending is always *‑en*: *zur bestandenen Prüfung*.', why:{'e':'You need *‑e* in *die bestandene Prüfung*. *zur* is short for *zu der*, and then it is *‑en*.'}},
    {t:'gap', q:'Wir sprechen mit den nett___ Nachbarn.', a:['en'], e:'After *mit den* the ending is always *‑en*: *mit den netten Nachbarn*.', why:{'e':'The ending *‑e* never comes after *den*. It is always *‑en*: *netten*.'}},
    {t:'mc', q:'Ich gratuliere ___ Kollegin.', o:['die neue','der neuen','den neuen'], a:1, e:'*gratulieren* (to congratulate) needs the Dativ. *die Kollegin* becomes *der Kollegin*, and the ending is *‑en*.'},
    {t:'mc', q:'Das Geschenk ist von ___ Leuten aus dem Büro.', o:['den lieben','der lieben','die lieben'], a:0, e:'*von* needs the Dativ. *Leute* is plural, so *die* becomes *den*, and the ending is *‑en*.'},
    {t:'mc', q:'Wir feiern in ___ Restaurant am Hafen.', o:['das kleine','dem kleinen','dem kleine'], a:1, e:'Where do we celebrate? You use the Dativ. *das Restaurant* becomes *dem Restaurant*, and the ending is *‑en*.'},
    {t:'gap', q:'Bei dem schön___ Wetter ist die Stimmung super.', a:['en'], e:'After *bei dem* the ending is always *‑en*: *bei dem schönen Wetter*.', why:{'e':'You need *‑e* after *das*: *das schöne Wetter*. After *bei dem* it is always *‑en*.'}},
    {t:'order', w:'Wir danken den lieben Gästen für die Geschenke', e:'*danken* (to thank) needs the Dativ: *den lieben Gästen*. What you thank them for comes last.'}
  ], more:[
    {t:'gap', q:'Herzlichen Glückwunsch zum neu___ Job!', a:['en'], e:'*zum* is short for *zu dem*. After that the ending is always *‑en*: *zum neuen Job*.', why:{'e':'You need *‑e* after *der*: *der neue Job*. *zum* is short for *zu dem*, and then it is *‑en*.'}},
    {t:'mc', q:'Er hilft ___ Frau mit dem Koffer.', o:['der alten','die alte','dem alten'], a:0, e:'*helfen* (to help) needs the Dativ. *die Frau* becomes *der Frau*, and the ending is *‑en*.'},
    {t:'gap', q:'Ich wohne bei der nett___ Familie Schneider.', a:['en'], e:'After *bei der* the ending is always *‑en*: *bei der netten Familie*.', why:{'e':'You need *‑e* after *die*: *die nette Familie*. After *bei der* it is *‑en*.'}},
    {t:'mc', q:'Welcher Satz ist richtig?', o:['Der kleine Hund schläft.','Dem kleinen Hund schläft.','Den kleinen Hund schläft.'], a:0, e:'The dog is the one who sleeps. So you use the normal form: *der kleine Hund*.'},
    {t:'gap', q:'Wir feiern mit den neu___ Kollegen.', a:['en'], e:'After *mit den* the ending is always *‑en*: *mit den neuen Kollegen*.', why:{'e':'The ending *‑e* never comes after *den*. It is always *‑en*: *neuen*.'}},
    {t:'gap', q:'Das klein___ Café am Hafen ist sehr gemütlich.', a:['e'], e:'Here is no *mit* or *in*. After *das* the ending is *‑e*: *das kleine Café*.', why:{'en':'You need *‑en* after *dem*: *in dem kleinen Café*. After *das* it is *‑e*.', 'es':'You need *‑es* after *ein*: *ein kleines Café*. After *das* it is *‑e*.'}},
    {t:'gap', q:'Ich danke der lieb___ Nachbarin für die Blumen.', a:['en'], e:'*danken* (to thank) needs the Dativ. After *der* in the Dativ the ending is *‑en*: *der lieben Nachbarin*.', why:{'e':'You need *‑e* after *die*: *die liebe Nachbarin*. After *danken* it is *der lieben Nachbarin*.'}},
    {t:'gap', q:'Wir haben den ganz___ Abend gelacht.', a:['en'], e:'After *den* the ending is always *‑en*: *den ganzen Abend* (all evening).', why:{'e':'The ending *‑e* never comes after *den*. It is always *‑en*: *ganzen*.'}},
    {t:'gap', q:'Auf dem groß___ Fest gab es Fischbrötchen.', a:['en'], e:'After *auf dem* the ending is always *‑en*: *auf dem großen Fest*.', why:{'e':'You need *‑e* after *das*: *das große Fest*. After *auf dem* it is *‑en*.', 'es':'You need *‑es* after *ein*: *ein großes Fest*. After *auf dem* it is *‑en*.'}},
    {t:'gap', q:'Die nett___ Gäste bleiben bis Mitternacht.', a:['en'], e:'*Gäste* is plural (more than one). In the plural the ending is always *‑en*.', why:{'e':'*‑e* is for one: *der nette Gast*. Here there are several guests, so it is *‑en*.'}},
    {t:'gap', q:'Wie gefällt dir die neu___ Wohnung?', a:['e'], e:'It is one flat, and there is no *mit* or *in*. After *die* the ending is *‑e*: *die neue Wohnung*.', why:{'en':'You need *‑en* after *in der*: *in der neuen Wohnung*. After *die* with one thing it is *‑e*.'}},
    {t:'gap', q:'Anil schreibt dem alt___ Freund aus Pokhara eine Karte.', a:['en'], e:'After *dem* the ending is always *‑en*: *dem alten Freund* (to the old friend).', why:{'e':'You need *‑e* after *der*: *der alte Freund*. After *dem* it is *‑en*.'}},
    {t:'gap', q:'Das ist ein Geschenk von der ganz___ Familie.', a:['en'], e:'After *von der* the ending is always *‑en*: *von der ganzen Familie*.', why:{'e':'You need *‑e* after *die*: *die ganze Familie*. After *von der* it is *‑en*.'}},
    {t:'mc', q:'Ich gratuliere ___ Kind zum Geburtstag.', o:['dem kleinen','das kleine','den kleinen'], a:0, e:'*gratulieren* (to congratulate) needs the Dativ. *das Kind* becomes *dem Kind*, and the ending is *‑en*.'},
    {t:'mc', q:'Wir sitzen unter ___ Baum im Garten.', o:['dem alten','den alten','der alte'], a:0, e:'Where are we sitting? You use the Dativ. *der Baum* becomes *dem Baum*, and the ending is *‑en*.'},
    {t:'mc', q:'Siehst du ___ Feuerwerk über dem Wasser?', o:['das schöne','dem schönen','das schönen'], a:0, e:'*Feuerwerk* is a das-word, and *das* stays the same after *sehen*. After *das* the ending is *‑e*.'},
    {t:'mc', q:'Nach ___ Party räumen wir zusammen auf.', o:['der langen','die lange','dem langen'], a:0, e:'*nach* needs the Dativ. *die Party* becomes *der Party*, and the ending is *‑en*.'},
    {t:'order', w:'Wir gratulieren der netten Kollegin zur bestandenen Prüfung', e:'*gratulieren* needs the Dativ: *der netten Kollegin*. The reason comes last: *zur bestandenen Prüfung*.'}
  ]}
],

hoeren: [
 { id:'k4-hb1', buch:{b:'KB', t:'1.37 bis 1.39', note:'Kapitel 4, Aufgabe 1b (3 Gespräche)'}, title:'Hören 1: Drei Feste, drei Gefühle', sit:'Drei kurze Gespräche: Menschen bereiten etwas vor oder feiern etwas. Was ist los?',
   items:[
    {t:'mc', q:'Gespräch 1: Was bereiten die Freunde vor?', o:['eine Hochzeit','ein Fest für ein Baby','einen Geburtstag'], a:1},
    {t:'tf', q:'Gespräch 1: Das Baby kommt in einer halben Stunde nach Hause.', a:true},
    {t:'tf', q:'Gespräch 1: Die Störche aus Papier haben sie im Geschäft gekauft.', a:false, e:'They made the storks themselves: *Sie haben die Störche selbst gemacht.*'},
    {t:'mc', q:'Gespräch 2: Was ist heute für Raffael?', o:['sein erster Schultag','sein Geburtstag','sein letzter Schultag'], a:0},
    {t:'tf', q:'Gespräch 2: Raffael darf die Schultüte sofort aufmachen.', a:false, e:'He has to wait until school is over: *erst nach der Schule*.'},
    {t:'mc', q:'Gespräch 3: Wie lange arbeitet Frau Berger schon in der Firma?', o:['15 Jahre','20 Jahre','25 Jahre'], a:2},
    {t:'tf', q:'Gespräch 3: Frau Berger bekommt ein Geschenk von der Geschäftsleitung.', a:true}
   ]},
 { id:'k4-hb2', buch:{b:'KB', t:'1.40 und 1.41', note:'Kapitel 4, Aufgabe 8a (Gespräch A und B)'}, title:'Hören 2: Björn in Kiel', sit:'Björn ist in Kiel. Zuerst telefoniert er mit Clara, dann trifft er einen alten Bekannten.',
   items:[
    {t:'tf', q:'Gespräch A: In Kiel hat es die ganze Zeit geregnet.', a:true},
    {t:'mc', q:'Wie geht es Björn?', o:['Er ist erkältet und hat Halsschmerzen.','Er hat Bauchschmerzen.','Es geht ihm super.'], a:0},
    {t:'tf', q:'Clara sagt: „Bleib lieber im Hotel.“', a:false, e:'It is the other way round. He should go out, because that will make him feel better.'},
    {t:'mc', q:'Wie ist das Wetter jetzt?', o:['Es regnet immer noch.','Die Sonne scheint.','Es schneit.'], a:1},
    {t:'mc', q:'Gespräch B: Wie lange haben sich Björn und Matthias nicht gesehen?', o:['ein Jahr','fünf Jahre','zehn Jahre'], a:1},
    {t:'tf', q:'Der Vater von Matthias segelt.', a:true},
    {t:'mc', q:'Wann und wo treffen sie sich?', o:['um 19 Uhr im Hafenrestaurant','um 9 Uhr im Hotel','um 17 Uhr am Bahnhof'], a:0}
   ]},
 { id:'k4-hb3', opt:true, buch:{b:'AB', t:'1.30 bis 1.33', note:'Übung 3b (4 Nachrichten auf dem Anrufbeantworter)'}, title:'Hören 3: Antworten auf eine Einladung', sit:'Sonja hat zu ihrer Party eingeladen. Vier Freunde sprechen auf ihren Anrufbeantworter. Wer kommt, wer kommt nicht?',
   items:[
    {t:'mc', q:'Wann ist die Party?', o:['am Freitag','am Samstag','am Sonntag'], a:1},
    {t:'mc', q:'Nachricht 1: Wann kommt Momo?', o:['schon um 19 Uhr','erst um 21 Uhr','gar nicht'], a:1, e:'Momo only comes back from holiday on that day, so Momo is late.'},
    {t:'mc', q:'Nachricht 2: Was möchte Anja wissen?', o:['ob sie Patrick mitbringen kann','wann die Party beginnt','was sie mitbringen soll'], a:0},
    {t:'mc', q:'Nachricht 3: Warum kommt Emma nicht?', o:['Sie ist krank.','Ihr Vater feiert seinen 60. Geburtstag.','Sie muss arbeiten.'], a:1},
    {t:'tf', q:'Nachricht 4: Tom kann bis zum Ende der Party bleiben.', a:false, e:'Tom has to leave at ten, because he is working later: *Er muss um zehn gehen.*'}
   ]},
 { id:'k4-hb4', opt:true, buch:{b:'AB', t:'1.34', note:'Übung 8c (Hannes und Anja)'}, title:'Hören 4: So ein Glück!', sit:'Hannes ruft Anja an. Er hat eine große Neuigkeit.',
   items:[
    {t:'mc', q:'Wer hat eine Reise gewonnen?', o:['Hannes','Anja'], a:0},
    {t:'mc', q:'Wohin geht die Reise?', o:['nach Kiel','nach Sevilla','nach Rom'], a:1},
    {t:'tf', q:'Anja braucht Geld für die Reise.', a:false, e:'She does not need any money, only time: *Sie braucht kein Geld, nur Zeit.*'},
    {t:'mc', q:'Wie viel hat Hannes für die Lose bezahlt?', o:['2 Euro','5 Euro','10 Euro'], a:2, e:'He bought five tickets for two euros each: that is ten euros.'},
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
    {t:'mc', q:'Welche Überschrift passt zu Freitag?', o:['Regen und Fischbrötchen','Ein Stück Heimat','Abschied von Kiel'], a:0, e:'On Friday it rained all day, and they ate *Fischbrötchen* (fish sandwiches) in a small café.'},
    {t:'mc', q:'Welche Überschrift passt zu Samstag?', o:['Regen und Fischbrötchen','Ein Stück Heimat','Abschied von Kiel'], a:1, e:'On Saturday he found a stand with momos from Nepal: that is *ein Stück Heimat* (a piece of home).'},
    {t:'mc', q:'Welche Überschrift passt zu Sonntag?', o:['Regen und Fischbrötchen','Ein Stück Heimat','Abschied von Kiel'], a:2, e:'On Sunday he goes back to Ingolstadt. *Abschied* means goodbye.'},
    {t:'tf', q:'Anil ist allein nach Kiel gefahren und kennt dort niemanden.', a:false, e:'He knows Jonas: *Mein Kollege Jonas kommt aus Kiel und hat mich eingeladen.* (My colleague Jonas is from Kiel and invited me.)'},
    {t:'tf', q:'Am Freitag hat Anil sich über das Wetter geärgert.', a:true, e:'It rained all day and his new shoes were wet: *Wie ärgerlich!* (How annoying!)'},
    {t:'mc', q:'Warum war Anil am Samstag so glücklich?', o:['Er hat einen Preis gewonnen.','Er hat einen Koch aus Nepal getroffen.','Er ist mit einem Segelboot gefahren.'], a:1, e:'Anil writes: *Der nette Koch kommt aus Pokhara. Wir haben eine halbe Stunde Nepali gesprochen.* (The nice cook is from Pokhara.)'},
    {t:'tf', q:'Anil möchte nächstes Jahr wieder zur Kieler Woche fahren.', a:true, e:'Anil writes: *Wenn ich nächstes Jahr Urlaub bekomme, fahre ich wieder hin.* (If I get time off next year, I will go there again.)'}
   ]},
 { id:'k4-l2', title:'Lesen 2: Eine Einladung und eine Dankeskarte', kind:'Einladung · Dankeskarte', instr:'Lies die Einladung und die Karte. Richtig oder falsch? Oder wähle die richtige Antwort.',
   text:'Liebe Kolleginnen und Kollegen,\nich werde 30! Das möchte ich mit euch feiern. Die Party ist am Freitag, 14. Juli, ab 19 Uhr in meinem Garten (Gartenweg 12). Für Essen und Getränke ist gesorgt. Wenn ihr wollt, könnt ihr gern einen Salat oder einen Nachtisch mitbringen. Bitte sagt mir bis Montag Bescheid, ob ihr kommt. Wenn es regnet, feiern wir im Keller, also keine Sorge!\nIch freue mich auf euch!\nLena\n\nLiebe Lena,\nvielen Dank für die wunderschöne Party! Das leckere Essen, die tolle Musik und die nette Stimmung … es war ein super Abend. Und den kleinen Kuchen in Form von einer 30 haben wir alle fotografiert! Entschuldige, dass ich so früh gegangen bin, aber ich musste am Samstag um sechs Uhr arbeiten.\nHerzliche Grüße\nMonika Berger',
   gloss:[['für etwas ist gesorgt','something is taken care of'],['der Nachtisch','dessert'],['Bescheid sagen','to let someone know'],['der Keller','basement, cellar'],['entschuldige','sorry, excuse me']],
   items:[
    {t:'mc', q:'Warum macht Lena eine Party?', o:['Sie hat Geburtstag.','Sie hat eine neue Wohnung.','Sie hat geheiratet.'], a:0, e:'Lena writes: *Ich werde 30!* (I am turning 30!) So it is her birthday.'},
    {t:'tf', q:'Die Gäste müssen Getränke mitbringen.', a:false, e:'They don’t have to: *Für Essen und Getränke ist gesorgt.* (Food and drinks are taken care of.)'},
    {t:'mc', q:'Bis wann sollen die Kollegen antworten?', o:['bis Freitag','bis Montag','bis Samstag'], a:1, e:'Lena writes: *Bitte sagt mir bis Montag Bescheid, ob ihr kommt.* (Please tell me by Monday if you are coming.)'},
    {t:'tf', q:'Wenn es regnet, gibt es keine Party.', a:false, e:'The party still takes place: *Wenn es regnet, feiern wir im Keller.* (If it rains, we will celebrate in the basement.)'},
    {t:'tf', q:'Die Party hat Frau Berger gut gefallen.', a:true, e:'Monika writes: *Es war ein super Abend.* (It was a great evening.)'},
    {t:'mc', q:'Warum ist Frau Berger früh gegangen?', o:['Sie war krank.','Sie musste am nächsten Morgen früh arbeiten.','Die Musik war zu laut.'], a:1, e:'Monika writes: *Ich musste am Samstag um sechs Uhr arbeiten.* (I had to work at six on Saturday.)'}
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
   model:[{s:'B', t:'Frau Schmid geht bald in Rente. Wollen wir eine kleine Feier machen?'},{s:'A', t:'Ja, gern! Was hältst du von Freitag?'},{s:'B', t:'Freitag ist gut. Wenn alle Zeit haben, machen wir es um drei Uhr.'},{s:'A', t:'Super. Ich kann einen Apfelkuchen backen.'},{s:'B', t:'Und ich bringe Kaffee und Getränke mit. Was schenken wir ihr?'},{s:'A', t:'Sie liebt ihren Garten. Wie wäre es mit einem schönen Gutschein für das Gartencenter?'},{s:'B', t:'Gute Idee! Ich sammle das Geld. Und wir schreiben eine große Karte.'}] },
 { id:'k4-s4', t:'talk', title:'Monolog: Mein schönstes Fest', sit:'Wie Goethe A2, Sprechen Teil 2: Erzähl deinem Partner von einem Fest, das du nie vergisst (1 bis 2 Minuten).',
   points:['Was für ein Fest war das? Wann und wo?','Wer war da?','Was habt ihr gemacht, gegessen, getrunken?','Was war das schönste Erlebnis?','Wie hast du dich gefühlt?'],
   model:'Das schönste Fest war die Hochzeit von meiner Cousine in Kathmandu vor drei Jahren. Die Hochzeit hat drei Tage gedauert, und über dreihundert Gäste waren da. Am ersten Tag haben die Frauen getanzt und gesungen. Es gab sehr viel leckeres Essen, zum Beispiel Dal Bhat, Sel Roti und Süßigkeiten. Am schönsten war der Moment, als meine Cousine in ihrem roten Kleid gekommen ist. Ich war sehr glücklich, aber ein bisschen traurig war ich auch, weil sie jetzt in einer anderen Stadt wohnt.' }
],

aussprache: { id:'k4-aus', title:'Mit Gefühl sprechen',
  groups:[ {label:'Freude ↗', words:['Super!','Wie schön!','Toll!','Das freut mich!','So ein Glück!','Herzlichen Glückwunsch!']},
           {label:'Bedauern / Ärger ↘', words:['Wie schade!','So ein Pech!','Das tut mir leid.','Wie unangenehm!','Oh nein!']},
           {label:'Gleichgültigkeit ↗', words:['Na und?','Und?','Na und? Ist doch egal.']} ],
  tongue:'Fröhliche Frösche feiern fünf Feste, aber Fritz findet Feiern furchtbar.',
  instr:'Was sagst du? Wähle die passende Reaktion und sag sie dann laut mit Gefühl.',
  items:[
   {t:'mc', q:'Dein Freund hat die Prüfung bestanden.', o:['Wie schade!','Super, herzlichen Glückwunsch!','Na und?'], a:1, e:'This is good news, so you say *Herzlichen Glückwunsch!* (Congratulations!) with a happy voice.'},
   {t:'mc', q:'Deine Freundin kann nicht zu deiner Party kommen.', o:['Wie schön!','Oh, wie schade!','Toll!'], a:1, e:'This is sad for you, so you say *Wie schade!* (What a pity!) Your voice is quiet and goes down.'},
   {t:'mc', q:'Du hast den Namen deiner neuen Nachbarin vergessen.', o:['Wie unangenehm!','So ein Glück!','Das freut mich!'], a:0, e:'You feel bad about it, so you say *Wie unangenehm!* (How embarrassing!)'},
   {t:'mc', q:'Dein Kollege hat eine Reise gewonnen.', o:['So ein Pech!','So ein Glück!','Das tut mir leid.'], a:1, e:'A free trip is good luck: *So ein Glück!* *Pech* is bad luck.'},
   {t:'mc', q:'Deine Nachbarin ist krank.', o:['Das tut mir leid. Gute Besserung!','Super!','Na und?'], a:0, e:'She is ill, so you say *Gute Besserung!* (Get well soon!)'},
   {t:'mc', q:'Jemand sagt: „Du hast einen Fehler gemacht.“ Du findest das nicht schlimm.', o:['Na und?','Wie schön!','Herzlichen Glückwunsch!'], a:0, e:'It does not matter to you, so you say *Na und?* (So what?)'},
   {t:'tf', q:'Wenn man sich freut, geht die Stimme meistens nach oben.', a:true, e:'When you are happy, your voice goes up. It is loud and fast.'},
   {t:'tf', q:'„Wie schade!“, sagt man laut und schnell, mit der Stimme nach oben.', a:false, e:'*Wie schade!* means that you are sorry. So your voice is quiet and slow, and it goes down.'}
  ]},

test: { id:'k4-test', items:[
 {t:'mc', q:'Was sagt man zur Hochzeit?', o:['Gute Besserung!','Herzlichen Glückwunsch!','Viel Glück bei der Prüfung!'], a:1, e:'For a wedding or a birthday you say *Herzlichen Glückwunsch!* (Congratulations!)', ea:'What do you say at a wedding? Congratulations!'},
 {t:'gap', q:'Vielen Dank für die ___! Ich komme gern. (E…)', a:['Einladung'], e:'*die Einladung* is the invitation. You thank somebody for it.', ea:'Thank you very much for the invitation! I’d love to come.'},
 {t:'mc', q:'Ich kann leider nicht kommen. Ich muss ___.', o:['zusagen','absagen','einladen'], a:1, e:'You can’t come, so you say no: *absagen*. When you say yes, it is *zusagen*.', ea:'Unfortunately I can’t come. I have to say no.'},
 {t:'mc', q:'Welches Wort ist kein Gefühl?', o:['glücklich','traurig','Feuerwerk','wütend'], a:2, e:'*glücklich* (happy), *traurig* (sad) and *wütend* (angry) are feelings. *das Feuerwerk* means fireworks.', ea:'Which word is not a feeling? happy, sad, fireworks, angry'},
 {t:'gap', q:'Ich freue mich schon ___ die Party am nächsten Samstag.', a:['auf'], e:'The party comes later, so you say *sich freuen auf*. For something that you have now you say *über*.', why:{'über':'*über* is for something that you have now. The party comes later, so it is *auf*.', 'für':'*sich freuen* never goes with *für*. The party comes later, so it is *auf*.'}, ea:'I am already looking forward to the party next Saturday.'},
 {t:'gap', q:'Ich ärgere mich ___ den Regen.', a:['über'], e:'You learn the small word with the verb: *sich ärgern über* (to be annoyed about).', why:{'auf':'*auf* goes with *sich freuen*. But it is always *sich ärgern über*.'}, ea:'I am annoyed about the rain.'},
 {t:'gap', q:'Wenn ich Zeit ___, komme ich. (haben)', a:['habe'], e:'After *wenn* the verb goes to the end. For *ich* it is *habe*.', why:{'hat':'*hat* goes with *er* and *sie*. For *ich* it is *habe*.', 'haben':'*haben* is the basic form. For *ich* it is *habe*.'}, ea:'If I have time, I will come.'},
 {t:'mc', q:'Wenn es regnet, ___', o:['wir feiern im Keller.','feiern wir im Keller.','im Keller wir feiern.'], a:1, e:'When you start with *wenn*, the other part starts with its verb: *feiern wir*.', ea:'If it rains, we will celebrate in the basement.'},
 {t:'gap', q:'Ruf mich an, wenn du zu Hause ___. (ankommen)', a:['ankommst'], e:'*ankommen* has two parts: *du kommst an*. After *wenn* they become one word at the end: *ankommst*.', why:{'kommst an':'That is right in a normal sentence. After *wenn* it is one word at the end: *ankommst*.', 'ankommen':'*ankommen* is the basic form. For *du* it is *ankommst*.'}, ea:'Call me when you get home.'},
 {t:'order', w:'Wenn ich nervös bin, trinke ich Tee', e:'The two verbs stand side by side, with a comma between them: *bin, trinke*.', ea:'When I am nervous, I drink tea.'},
 {t:'gap', q:'Der klein___ Junge hat heute Schulanfang.', a:['e'], e:'After *der* the ending is *‑e*: *der kleine Junge*.', why:{'en':'You need *‑en* after *den*: *Ich sehe den kleinen Jungen.* After *der* it is *‑e*.', 'er':'You need *‑er* after *ein*: *ein kleiner Junge*. After *der* it is *‑e*.'}, ea:'The little boy starts school today.'},
 {t:'gap', q:'Ich habe den neu___ Kollegen eingeladen.', a:['en'], e:'After *den* the ending is always *‑en*: *den neuen Kollegen*.', why:{'e':'You need *‑e* after *der*: *der neue Kollege*. After *den* it is *‑en*.'}, ea:'I invited the new colleague.'},
 {t:'gap', q:'Die bunt___ Lichter sind wunderschön.', a:['en'], e:'*Lichter* is plural (more than one). In the plural the ending is always *‑en*.', why:{'e':'*‑e* is for one: *das bunte Licht*. Here there are several lights, so it is *‑en*.'}, ea:'The colourful lights are beautiful.'},
 {t:'mc', q:'Wie findest du ___ Kleid?', o:['das rote','das roten','den roten'], a:0, e:'*Kleid* is a das-word, and *das* stays the same here. After *das* the ending is *‑e*: *das rote Kleid*.', ea:'What do you think of the red dress?'},
 {t:'gap', q:'Wir feiern mit den lieb___ Nachbarn.', a:['en'], e:'After *mit den* the ending is always *‑en*: *mit den lieben Nachbarn*.', why:{'e':'The ending *‑e* never comes after *den*. It is always *‑en*: *lieben*.'}, ea:'We are celebrating with our dear neighbours.'},
 {t:'mc', q:'Herzlichen Glückwunsch ___ neuen Wohnung!', o:['zum','zur','zu den'], a:1, e:'*Wohnung* is a die-word. *zu der* gets short: *zur*.', ea:'Congratulations on your new flat!'},
 {t:'mc', q:'Deine Freundin hat ihr Handy verloren. Du sagst:', o:['So ein Pech!','Wie schön!','So ein Glück!'], a:0, e:'Losing your phone is bad luck: *So ein Pech!* Good luck is *Glück*.', ea:'Your friend has lost her phone. You say: What bad luck!'},
 {t:'tf', q:'In Deutschland gratuliert man nicht vor dem Geburtstag.', a:true, e:'In Germany people think that it brings bad luck. So you wait until the birthday.', ea:'In Germany you don’t say happy birthday before the day.'},
 {t:'mc', q:'Was ist die Kieler Woche?', o:['ein großes Fest mit Segelbooten in Kiel','eine Woche Ferien für Schüler','ein Filmfestival in Berlin'], a:0, e:'It is a big sailing festival. It takes place in Kiel, in the north of Germany, every June.', ea:'What is the Kieler Woche? A big festival with sailing boats in Kiel.'},
 {t:'tf', q:'Wenn man traurig ist, spricht man oft leise und langsam.', a:true, e:'When you are sad, your voice is quiet and slow, and it goes down.', ea:'When people are sad, they often speak quietly and slowly.'}
]}
};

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
