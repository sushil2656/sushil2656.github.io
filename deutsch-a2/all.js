window.A2_V = '71, 2 January 2027';
/* daily.js */
/* The question of the day. One small question, the same for both learners.
   Used by the site (app.js) and by the daily notification (sender in the repo folder deutsch-a2-push).
   Each entry: [question, [right, wrong, wrong], why (English; the first sentence says the right answer and what it means), German sentence, its English, hook = second line of the notification]
   Monday word, Tuesday gap, Wednesday riddle, Thursday der/die/das, Friday saying, Saturday trap, Sunday word. */
(function (root) {
  const W = [
    ['Was heißt „der Feierabend“?', ['the time after work', 'a party in the evening', 'a public holiday'], '*der Feierabend* is the time after work. You have Feierabend when your working day is over. No party needed.', 'Ich habe um fünf Uhr Feierabend.', 'I finish work at five.', 'It sounds like a party. Is it one?'],
    ['Was heißt „umziehen“?', ['to move to a new home', 'to travel around', 'to pull something'], '*umziehen* means to move to a new home. Careful: *sich umziehen* is to change your clothes.', 'Wir ziehen im März nach München um.', 'We are moving to Munich in March.', 'You need boxes and strong friends for it.'],
    ['Was heißt „pünktlich“?', ['on time', 'pointed', 'exact in maths'], '*pünktlich* means on time. Very useful in Germany: come five minutes early and you are pünktlich.', 'Der Bus kommt heute pünktlich.', 'The bus is on time today.', 'Germans love it. Trains often forget it.'],
    ['Was heißt „die Quittung“?', ['the receipt', 'the end of a job', 'the question'], '*die Quittung* is the receipt. It looks like “to quit”, but it has nothing to do with it. You often need it when you want to return something.', 'Brauchen Sie eine Quittung?', 'Do you need a receipt?', 'You hear this word in almost every shop.'],
    ['Was heißt „sich freuen auf“?', ['to look forward to', 'to be free on', 'to be angry about'], '*sich freuen auf* means to look forward to something. It comes later. For something that is already here, use *über*: Ich freue mich *über* das Geschenk (I am happy about the present).', 'Ich freue mich auf das Wochenende.', 'I am looking forward to the weekend.', 'You do this every Thursday.'],
    ['Was heißt „die Verspätung“?', ['the delay', 'the late dinner', 'the promise'], '*die Verspätung* is the delay. It comes from *spät* (late). You see this word at every German train station.', 'Der Zug hat zehn Minuten Verspätung.', 'The train is ten minutes late.', 'Deutsche Bahn knows this word very well.'],
    ['Was heißt „abholen“?', ['to pick up', 'to hold on', 'to drop off'], '*abholen* means to pick up. The word splits in a sentence: Ich *hole* dich *ab* (I will pick you up).', 'Ich hole dich um acht Uhr ab.', 'I will pick you up at eight.', 'Someone at the station would like you to do it.'],
    ['Was heißt „der Vorschlag“?', ['the suggestion', 'the blow', 'the starter in a restaurant'], '*der Vorschlag* is the suggestion. To make one is *einen Vorschlag machen*. The starter in a restaurant is *die Vorspeise*.', 'Das ist ein guter Vorschlag.', 'That is a good suggestion.', 'Say it when you have a good idea for tonight.'],
    ['Was heißt „kündigen“?', ['to end a contract or a job', 'to be kind', 'to announce a party'], '*kündigen* means to end a contract or a job. You can kündigen a job, a flat or a phone contract.', 'Er hat seine Wohnung gekündigt.', 'He has given notice on his flat.', 'Careful: a very serious word at work.'],
    ['Was heißt „das Gemüse“?', ['vegetables', 'a museum', 'the mood'], '*das Gemüse* means vegetables. English says vegetables are fresh. In German it is one thing: Das Gemüse *ist* frisch.', 'Ich esse jeden Tag Gemüse.', 'I eat vegetables every day.', 'Your mother wants you to eat more of it.'],
    ['Was heißt „zufrieden“?', ['satisfied', 'at peace with a friend', 'frozen'], '*zufrieden* means satisfied. It goes with *mit*: Ich bin zufrieden *mit* der Arbeit (I am satisfied with the work).', 'Ich bin mit meiner Wohnung zufrieden.', 'I am happy with my flat.', 'How you feel after today’s lesson.'],
    ['Was heißt „die Ausbildung“?', ['job training', 'the education ministry', 'a picture on the wall'], '*die Ausbildung* is job training. It usually takes two to three and a half years, partly at a company and partly at a vocational school.', 'Sie macht eine Ausbildung zur Köchin.', 'She is training to be a cook.', 'Many people in Germany start their career with it.'],
    ['Was heißt „sich beeilen“?', ['to hurry', 'to be ill', 'to apologise'], '*sich beeilen* means to hurry. The small word changes with the person: ich beeile *mich*, du beeilst *dich*.', 'Beeil dich, der Bus kommt!', 'Hurry up, the bus is coming!', 'You have ten seconds. Go!'],
    ['Was heißt „die Rechnung“?', ['the bill', 'the right side', 'the rain'], '*die Rechnung* is the bill. In a restaurant say: *Die Rechnung, bitte!* (The bill, please!) or *Zahlen, bitte!* (We would like to pay.)', 'Können Sie mir bitte die Rechnung bringen?', 'Could you bring me the bill, please?', 'It comes at the end of every good dinner.'],
    ['Was heißt „verpassen“?', ['to miss (a bus, a film)', 'to pass a test', 'to pack a present'], '*verpassen* means to miss a bus or a film. If you are sad without a person, it is *vermissen*: Ich vermisse dich (I miss you).', 'Ich habe den Bus verpasst.', 'I missed the bus.', 'Don’t do this with today’s question.'],
    ['Was heißt „der Termin“?', ['the appointment', 'the end of a film', 'the airport'], '*der Termin* is the appointment. To make one is *einen Termin machen* or *einen Termin vereinbaren*. For the doctor you almost always need one.', 'Ich habe morgen einen Termin beim Arzt.', 'I have a doctor’s appointment tomorrow.', 'Without it nothing happens in a German office.'],
    ['Was heißt „günstig“?', ['good value, cheap', 'jealous', 'windy'], '*günstig* means good value, cheap. It sounds nicer than *billig*. Something *billig* can also be of bad quality.', 'Die Wohnung ist günstig und ruhig.', 'The flat is good value and quiet.', 'The best word on a price tag.'],
    ['Was heißt „der Haushalt“?', ['the housework, the household', 'the house stop', 'the front door'], '*der Haushalt* is the housework, and also the household. *den Haushalt machen* means to cook, clean and wash.', 'Wir machen den Haushalt zusammen.', 'We do the housework together.', 'Who does more of it: you or your partner?'],
    ['Was heißt „erreichen“?', ['to reach', 'to get rich', 'to explain'], '*erreichen* means to reach. You can reach a person by phone, a train or a goal.', 'Sie erreichen mich unter dieser Nummer.', 'You can reach me at this number.', 'You will do this with A2 soon.'],
    ['Was heißt „die Gewohnheit“?', ['the habit', 'the flat', 'the health'], '*die Gewohnheit* is the habit. Don’t mix it up with *die Wohnung* (flat) and *die Gesundheit* (health).', 'Lernen am Morgen ist eine gute Gewohnheit.', 'Studying in the morning is a good habit.', 'A small question every day is a good one.'],
    ['Was heißt „gemütlich“?', ['cosy', 'with vegetables', 'brave'], '*gemütlich* means cosy. A sofa, a café and an evening with friends can all be gemütlich.', 'Das Café ist klein und gemütlich.', 'The café is small and cosy.', 'Sofa, tea, blanket. Which word is it?'],
    ['Was heißt „die Erfahrung“?', ['the experience', 'the journey', 'the invention'], '*die Erfahrung* is the experience. You see it in job ads all the time: *Haben Sie Erfahrung?* (Do you have experience?)', 'Ich habe zwei Jahre Erfahrung im Büro.', 'I have two years of office experience.', 'Every job ad asks for it.'],
    ['Was heißt „sich entscheiden“?', ['to decide', 'to separate', 'to excuse yourself'], '*sich entscheiden* means to decide. It goes with *für*: Ich entscheide mich *für* die Pizza (I decide on the pizza).', 'Ich habe mich für den blauen Mantel entschieden.', 'I decided on the blue coat.', 'Pizza or pasta? You have to do this now.'],
    ['Was heißt „der Umweg“?', ['the detour', 'the environment', 'the pavement'], '*der Umweg* is the detour, a longer way. *der Weg* is the way. If you have to go around something, it is *der Umweg*.', 'Wir haben einen Umweg gemacht.', 'We took a longer way round.', 'Google Maps sometimes sends you on one.']
  ];
  const P = [
    ['Ich warte ___ den Bus.', ['auf', 'für', 'an'], '*warten auf* means to wait for. English says for the bus, German says *auf* den Bus.', 'Ich warte schon zehn Minuten auf den Bus.', 'I have been waiting for the bus for ten minutes.', 'für is a trap. Or is it?'],
    ['Ich fahre ___ dem Zug nach Wien.', ['mit', 'bei', 'für'], '*mit dem Zug* means by train. German always says *mit*: mit dem Auto (by car), mit der U-Bahn (by underground).', 'Ich fahre mit dem Zug nach Wien.', 'I am going to Vienna by train.', 'One small word is missing. Which one?'],
    ['Ich lerne Deutsch, ___ ich in Deutschland arbeiten will.', ['weil', 'denn', 'dass'], '*weil* means because, and the verb *will* stands at the very end. *denn* also means because, but there the verb does not go to the end. *dass* means that.', 'Ich lerne Deutsch, weil ich in Deutschland arbeiten will.', 'I am learning German because I want to work in Germany.', 'Look where the verb is. It gives you the answer.'],
    ['Gestern ___ ich nach Hause gegangen.', ['bin', 'habe', 'hatte'], 'You went from one place to another. Then the past needs *sein*: ich *bin* gegangen.', 'Gestern bin ich zu Fuß nach Hause gegangen.', 'Yesterday I walked home.', 'bin or habe? Movement helps you.'],
    ['Kannst du ___ helfen?', ['mir', 'mich', 'ich'], 'After *helfen* you always say mir, dir, ihm, ihr: Ich helfe *dir*, du hilfst *mir*.', 'Kannst du mir bitte helfen?', 'Can you help me, please?', 'You need this sentence every week.'],
    ['Als Kind ___ ich nicht schwimmen.', ['konnte', 'kann', 'könnte'], 'It is about the past, so it is *konnte* (was able to). With two dots, *könnte* is for polite questions: *Könntest du mir helfen?*', 'Als Kind konnte ich nicht schwimmen.', 'As a child I couldn’t swim.', 'Two dots change everything.'],
    ['München ist größer ___ Ingolstadt.', ['als', 'wie', 'dann'], 'After *größer* (bigger) comes *als*. If two things are the same, use *wie*: so groß *wie* (as big as).', 'München ist größer als Ingolstadt.', 'Munich is bigger than Ingolstadt.', 'als or wie? Even some Germans get it wrong.'],
    ['Ich interessiere mich ___ Musik.', ['für', 'in', 'an'], '*sich interessieren für* means to be interested in. English says in, German says *für*.', 'Ich interessiere mich für Musik und Technik.', 'I am interested in music and technology.', 'In English it is "in". In German it is …'],
    ['Das ist der Kollege, ___ mir immer hilft.', ['der', 'den', 'dem'], '*Der Kollege* helps me. He is the one who does something, so it stays *der*.', 'Das ist der Kollege, der mir immer hilft.', 'That is the colleague who always helps me.', 'Who helps whom? Then it is easy.'],
    ['Ich stelle die Tasse auf ___ Tisch.', ['den', 'dem', 'der'], 'You move the cup to the table: auf *den* Tisch. After that it is there and does not move: Die Tasse steht auf *dem* Tisch.', 'Ich stelle die Tasse auf den Tisch.', 'I put the cup on the table.', 'Wohin or wo? Decide first, then choose.'],
    ['___ du bitte das Fenster zumachen?', ['Könntest', 'Konntest', 'Kannte'], '*Könntest du …?* is a polite way to ask: could you …? For people you don’t know well it is *Könnten Sie …?*', 'Könntest du bitte das Fenster zumachen?', 'Could you close the window, please?', 'It is cold. Ask nicely.'],
    ['Das Brot ___ jeden Morgen frisch gebacken.', ['wird', 'kann', 'hat'], '*wird gebacken* means is baked. It is not important who bakes the bread.', 'Das Brot wird jeden Morgen frisch gebacken.', 'The bread is baked fresh every morning.', 'We don’t know who the baker is. That is the hint.']
  ];
  const R = [
    ['Ich habe viele Seiten, aber ich bin kein Haus. Was bin ich?', ['ein Buch', 'ein Fenster', 'ein Berg'], '*das Buch* is the book. *die Seite* is the page, but also the side.', 'Das Buch hat dreihundert Seiten.', 'The book has three hundred pages.', 'A riddle. Read it twice.'],
    ['Man braucht mich, wenn es regnet. Was bin ich?', ['der Regenschirm', 'die Sonnenbrille', 'der Kühlschrank'], '*der Regenschirm* is the umbrella. It is made of *der Regen* (rain) and *der Schirm* (screen, umbrella).', 'Nimm einen Regenschirm mit, es regnet.', 'Take an umbrella, it is raining.', 'Look out of the window. Do you need me today?'],
    ['Ich bin immer kalt und voll mit Essen. Was bin ich?', ['der Kühlschrank', 'der Herd', 'der Teller'], '*der Kühlschrank* is the fridge. It is made of *kühl* (cool) and *der Schrank* (cupboard).', 'Die Milch steht im Kühlschrank.', 'The milk is in the fridge.', 'You visited me today. Probably twice.'],
    ['Ich habe vier Beine, aber ich kann nicht laufen. Was bin ich?', ['der Stuhl', 'der Hund', 'das Fahrrad'], '*der Stuhl* is the chair. *das Bein* is the leg. Tables and chairs have legs in German too.', 'Der Stuhl ist kaputt, er hat nur drei Beine.', 'The chair is broken, it only has three legs.', 'Maybe you are sitting on the answer.'],
    ['Mit mir kommst du in deine Wohnung. Was bin ich?', ['der Schlüssel', 'der Löffel', 'der Briefkasten'], '*der Schlüssel* is the key. With it you open *das Schloss* (the lock).', 'Ich habe meinen Schlüssel vergessen.', 'I forgot my key.', 'Forget me and you sleep outside.'],
    ['Ich komme jeden Morgen und wecke dich. Was bin ich?', ['der Wecker', 'der Bäcker', 'der Koffer'], '*der Wecker* is the alarm clock. *wecken* is to wake somebody up. *aufwachen* is to wake up on your own.', 'Der Wecker klingelt um sechs Uhr.', 'The alarm clock rings at six.', 'Nobody likes me on Monday.'],
    ['Ich fahre unter der Stadt. Was bin ich?', ['die U-Bahn', 'das Flugzeug', 'das Schiff'], '*die U-Bahn* is the underground. The name is short for *Untergrundbahn* (underground train).', 'Wir nehmen die U-Bahn zum Hauptbahnhof.', 'We take the underground to the main station.', 'Munich has me. Ingolstadt doesn’t.'],
    ['Der Arzt schreibt mich, die Apotheke liest mich. Was bin ich?', ['das Rezept', 'die Zeitung', 'die Postkarte'], '*das Rezept* is the prescription from your doctor. Today it is usually on your health card: *das E-Rezept*. *das Rezept* is also a recipe for cooking.', 'Ich hole das Rezept beim Arzt und gehe dann in die Apotheke.', 'I get the prescription from the doctor and then go to the pharmacy.', 'I also live in cookbooks. Strange, right?'],
    ['Du packst mich vor jeder Reise. Was bin ich?', ['der Koffer', 'der Teppich', 'der Kuchen'], '*der Koffer* is the suitcase. *einen Koffer packen* is to pack a suitcase.', 'Mein Koffer ist zu schwer.', 'My suitcase is too heavy.', 'I am always too heavy at the airport.'],
    ['Ich habe Zahlen, aber ich kann nicht rechnen. Ich zeige dir die Zeit. Was bin ich?', ['die Uhr', 'die Küche', 'die Rechnung'], '*die Uhr* is the clock or the watch. To ask for the time you say: *Wie viel Uhr ist es?* (What time is it?)', 'Die Uhr geht fünf Minuten vor.', 'The clock is five minutes fast.', 'Tick, tock. What am I?'],
    ['Im Sommer habe ich Blätter, im Winter keine. Was bin ich?', ['der Baum', 'das Heft', 'die Blume im Zimmer'], '*der Baum* is the tree. *das Blatt*, *die Blätter*: a leaf on a tree, but also a sheet of paper.', 'Die Blätter am Baum werden im Herbst gelb.', 'The leaves on the tree turn yellow in autumn.', 'I get a new look four times a year.'],
    ['Man isst mich morgens in Bayern mit Weißwurst. Was bin ich?', ['die Brezel', 'die Pizza', 'die Banane'], '*die Brezel* is the pretzel. In Bavaria people say *die Breze*. You eat the Weißwurst with *süßer Senf* (sweet mustard).', 'Ich nehme eine Brezel mit Butter.', 'I will have a pretzel with butter.', 'Salty, brown and very Bavarian.']
  ];
  const G = [
    ['Der, die oder das: ___ Mädchen?', ['das', 'die', 'der'], 'It is *das* Mädchen (the girl). Words that end in *-chen* are always *das*: das Brötchen (the bread roll), das Hähnchen (the chicken). *der Kuchen* (the cake) is different: there -chen is part of the word itself.', 'Das Mädchen spielt im Park.', 'The girl is playing in the park.', 'Think about the ending, not about the girl.'],
    ['Der, die oder das: ___ Wohnung?', ['die', 'der', 'das'], 'It is *die* Wohnung (the flat). Words that end in *-ung* are *die*: die Rechnung (the bill), die Übung (the exercise).', 'Die Wohnung hat drei Zimmer.', 'The flat has three rooms.', 'The last three letters tell you everything.'],
    ['Der, die oder das: ___ Kartoffelsalat?', ['der', 'die', 'das'], 'It is *der* Kartoffelsalat (the potato salad). The last part decides, and it is *der* Salat.', 'Der Kartoffelsalat schmeckt super.', 'The potato salad tastes great.', 'Two words in one. Which one is the boss?'],
    ['Der, die oder das: ___ Freundschaft?', ['die', 'das', 'der'], 'It is *die* Freundschaft (the friendship). Words that end in *-schaft* are always *die*: die Mannschaft (the team).', 'Unsere Freundschaft ist mir wichtig.', 'Our friendship is important to me.', 'A beautiful word. But which article?'],
    ['Der, die oder das: ___ Auto?', ['das', 'der', 'die'], 'It is *das* Auto (the car). Most words that end in *-o* are *das*: das Büro (the office), das Kino (the cinema), das Foto (the photo).', 'Das Auto steht vor dem Haus.', 'The car is in front of the house.', 'Easy? Then answer in three seconds.'],
    ['Der, die oder das: ___ Möglichkeit?', ['die', 'das', 'der'], 'It is *die* Möglichkeit (the possibility). Words that end in *-heit* or *-keit* are always *die*: die Krankheit (the illness).', 'Es gibt noch eine andere Möglichkeit.', 'There is another possibility.', 'Look at the end: -keit.'],
    ['Der, die oder das: ___ Montag?', ['der', 'das', 'die'], 'It is *der* Montag (Monday). All days, months and seasons are *der*: der Mai (May), der Sommer (summer).', 'Der Montag ist mein freier Tag.', 'Monday is my day off.', 'All seven days have the same article.'],
    ['Der, die oder das: ___ Essen?', ['das', 'die', 'der'], 'It is *das* Essen (the food). If you write a verb with a capital letter, it is always *das*: das Lernen (learning), das Schwimmen (swimming).', 'Das Essen ist fertig!', 'The food is ready!', 'A verb with a capital letter. What now?'],
    ['Der, die oder das: ___ Universität?', ['die', 'der', 'das'], 'It is *die* Universität (the university). Words that end in *-tät* are always *die*: die Qualität (the quality).', 'Die Universität ist im Zentrum.', 'The university is in the centre.', 'It ends in -tät, and that is a rule.'],
    ['Der, die oder das: ___ Ergebnis?', ['das', 'der', 'die'], 'It is *das* Ergebnis (the result). Most words that end in *-nis* are *das*: das Zeugnis (the school report). A few are different: *die* Erlaubnis (the permission).', 'Das Ergebnis kommt morgen.', 'The result comes tomorrow.', 'A hard one. Your partner might know it.'],
    ['Der, die oder das: ___ Information?', ['die', 'das', 'der'], 'It is *die* Information (the information). Words that end in *-tion* or *-sion* are *die*: die Station (the station), die Diskussion (the discussion).', 'Die Information ist wichtig.', 'The information is important.', 'English has it too, just without the problem.'],
    ['Der, die oder das: ___ Fernseher?', ['der', 'das', 'die'], 'It is *der* Fernseher (the TV). Machines that end in *-er* are *der*: der Computer, der Wecker (the alarm clock), der Drucker (the printer).', 'Der Fernseher ist zu laut.', 'The TV is too loud.', 'It is in your living room. Say its article.']
  ];
  const I = [
    ['„Ich drücke dir die Daumen!“ Was wünsche ich dir?', ['good luck', 'a good massage', 'a good night'], 'It means: good luck! The words say “I press my thumbs for you”. In English you cross your fingers.', 'Morgen hast du die Prüfung? Ich drücke dir die Daumen!', 'You have the exam tomorrow? Fingers crossed!', 'Germans do this with their thumbs.'],
    ['„Das ist mir wurst.“ Was heißt das?', ['I don’t care', 'I am hungry', 'That is my sausage'], 'It means: I don’t care. Only say it to friends. The normal way is *Das ist mir egal.* (I don’t mind.)', 'Pizza oder Pasta? Das ist mir wurst.', 'Pizza or pasta? I don’t mind.', 'Yes, it is really about a sausage.'],
    ['„Ich verstehe nur Bahnhof.“ Was ist das Problem?', ['I understand nothing', 'I missed the train', 'I live at the station'], 'It means: I understand nothing. The words say “I only understand train station”.', 'Er spricht so schnell. Ich verstehe nur Bahnhof.', 'He speaks so fast. I don’t understand a thing.', 'You feel like this in every German office.'],
    ['„Du hast Tomaten auf den Augen!“ Was heißt das?', ['You don’t see something obvious', 'You are tired', 'You cook very well'], 'It means: you don’t see something obvious. You say it when the thing is right in front of somebody.', 'Hier liegt doch der Schlüssel! Hast du Tomaten auf den Augen?', 'The key is right here! Are you blind?', 'Tomatoes. On your eyes. Why?'],
    ['„Alles in Butter.“ Wie ist die Situation?', ['everything is fine', 'everything is dirty', 'everything is expensive'], 'It means: everything is fine. You say it to friends. The normal way is *Alles in Ordnung.*', 'Keine Sorge, alles in Butter.', 'Don’t worry, everything is fine.', 'In Germany even good news has butter in it.'],
    ['„Er hat einen Kater.“ Er war gestern auf einer Party. Was hat er?', ['a hangover', 'a new car', 'a cold'], 'He has a hangover: he drank too much, and now his head hurts. *der Kater* is also a male cat.', 'Nach der Party hatte ich einen Kater.', 'After the party I had a hangover.', 'It is a cat. But it makes your head hurt.'],
    ['„Da liegt der Hund begraben.“ Was heißt das?', ['That is the real problem', 'The dog is asleep', 'It is a quiet place'], 'It means: that is the real problem. The words say “that is where the dog is buried”.', 'Er hat keine Zeit zum Lernen. Da liegt der Hund begraben.', 'He has no time to study. That is the real problem.', 'No dog was hurt for this question.'],
    ['„Jetzt haben wir den Salat!“ Wie ist die Situation?', ['something went wrong', 'dinner is ready', 'it is healthy'], 'It means: something went wrong. You say it when a mess happens and you saw it coming.', 'Ich habe es dir gesagt. Jetzt haben wir den Salat!', 'I told you so. Now we are in a mess!', 'Bad news with vegetables.'],
    ['„Ich habe die Nase voll.“ Was heißt das?', ['I have had enough', 'I have a cold', 'I smell something'], 'It means: I have had enough. With a real cold you say: *Meine Nase ist zu.* (My nose is blocked.)', 'Ich habe die Nase voll vom Regen.', 'I am fed up with the rain.', 'Your nose is full. But not from a cold.'],
    ['„Das ist nicht mein Bier.“ Was heißt das?', ['That is none of my business', 'I ordered wine', 'I don’t drink'], 'It means: that is none of my business. Only say it to friends. The normal way is *Das ist nicht mein Problem.* (That is not my problem.)', 'Ihr Streit? Das ist nicht mein Bier.', 'Their argument? None of my business.', 'Of course Germans say it with beer.'],
    ['„Übung macht den Meister.“ Was heißt das?', ['practice makes perfect', 'the teacher is a master', 'sport is healthy'], 'It means: practice makes perfect. *die Übung* is the exercise or the practice. If you practise a lot, you become a *Meister* (master).', 'Lern jeden Tag ein bisschen. Übung macht den Meister.', 'Study a little every day. Practice makes perfect.', 'This one is about you.'],
    ['„Wir sitzen im selben Boot.“ Was heißt das?', ['We are in the same situation', 'We are on holiday', 'We are lost'], 'It means: we are in the same situation. It is almost the same as in English, so it is easy to remember.', 'Du lernst auch Deutsch? Wir sitzen im selben Boot.', 'You are learning German too? We are in the same boat.', 'You and your study partner, every day.']
  ];
  const F = [
    ['Du bekommst ein „Gift“ auf Deutsch. Was ist das?', ['poison', 'a present', 'a voucher'], '*das Gift* means poison. It only looks like the English word gift. A present is *das Geschenk*.', 'Vorsicht, das ist Gift!', 'Careful, that is poison!', 'Would you like a Gift? Think first.'],
    ['Es ist „halb drei“. Wie spät ist es?', ['2:30', '3:30', '3:00'], '*halb drei* means 2:30. It is half of the way to three, so half past two.', 'Der Film beginnt um halb drei.', 'The film starts at half past two.', 'One hour wrong and you miss the train.'],
    ['Was heißt „bekommen“?', ['to get', 'to become', 'to come back'], '*bekommen* means to get. It looks like become, but to become is *werden*.', 'Ich bekomme einen Kaffee, bitte.', 'I will have a coffee, please.', '„Ich bekomme ein Schnitzel.“ Don’t panic.'],
    ['Dein „Chef“ möchte mit dir sprechen. Wer ist das?', ['your boss', 'the cook', 'the waiter'], '*der Chef* is the boss. It looks like chef, but the cook is *der Koch*.', 'Mein Chef ist heute nicht im Büro.', 'My boss is not in the office today.', 'Good news: nobody has to cook.'],
    ['Du brauchst ein „Handy“. Was ist das?', ['a mobile phone', 'something practical', 'a glove'], '*das Handy* is a mobile phone. The word looks English, but only German uses it for a phone. The English word handy is *praktisch* in German.', 'Mein Handy ist leer.', 'My phone battery is empty.', 'You are holding it right now.'],
    ['Du suchst den Bahnhof: „___ ist der Bahnhof?“', ['Wo', 'Wer', 'Wohin'], '*wo* means where, and *wer* means who. It feels the wrong way round in English.', 'Wo ist hier die Toilette?', 'Where is the toilet here?', 'wer or wo? The classic mistake. Not today.'],
    ['Was heißt „also“ auf Deutsch meistens?', ['so, therefore', 'also, too', 'always'], '*also* means so. It looks English, but for the English word also you say *auch*.', 'Ich bin krank, also bleibe ich zu Hause.', 'I am ill, so I am staying at home.', 'It looks English. It isn’t.'],
    ['Ein Brief von der „Bank“. Und im Park: Was ist dort eine „Bank“?', ['a bench', 'a cash machine', 'a small lake'], '*die Bank* in the park is a bench. It is one word with two meanings. For money: *die Bank, die Banken*. To sit on: *die Bank, die Bänke*.', 'Wir sitzen auf der Bank im Park.', 'We are sitting on the bench in the park.', 'There is no money at this one.'],
    ['Du sagst: „Ich bin heiß.“ Warum lachen die Leute?', ['It sounds like "I am sexy"', 'It is too polite', 'It means "I am angry"'], '*Ich bin heiß* sounds like “I am sexy”. If you just feel hot, say *Mir ist heiß* or *Mir ist warm*.', 'Mir ist heiß. Können wir das Fenster öffnen?', 'I am hot. Can we open the window?', 'Don’t say this one to your boss.'],
    ['Was kostet „einundzwanzig“ Euro?', ['21 €', '12 €', '201 €'], '*einundzwanzig* is 21. German says the small number first: *ein-und-zwanzig*, one and twenty.', 'Das macht einundzwanzig Euro, bitte.', 'That is twenty-one euros, please.', 'Read it from the right. Or from the left?'],
    ['Du bist im „Gymnasium“. Was machst du dort?', ['I go to school', 'I do sport', 'I visit a doctor'], '*das Gymnasium* is a school for pupils from about 10 to 18. For sport you go to *das Fitnessstudio*.', 'Meine Nichte geht aufs Gymnasium.', 'My niece goes to grammar school.', 'Leave your sports shoes at home.'],
    ['Eine Kollegin sagt: „Mahlzeit!“ Was sagst du?', ['Mahlzeit!', 'Gute Nacht!', 'Gute Besserung!'], '*Mahlzeit!* is a hello at work around lunchtime. You simply say it back: *Mahlzeit!*', 'Mahlzeit! Gehst du auch in die Kantine?', 'Hello! Are you going to the canteen too?', 'It happens every day at twelve in the office.']
  ];
  const KIND = { w: 'Word of the day', p: 'Fill the gap', r: 'Riddle', g: 'Der, die or das?', i: 'German saying', f: 'Watch the trap' };
  const num = ymd => Math.floor(Date.UTC(+ymd.slice(0, 4), +ymd.slice(5, 7) - 1, +ymd.slice(8, 10)) / 864e5);
  const START = num('2026-12-21'); /* a Monday */
  function daily(ymd) {
    const d = num(ymd) - START, n = ((d % 84) + 84) % 84, wk = Math.floor(n / 7), day = n % 7;
    const [k, x] = [['w', W[wk]], ['p', P[wk]], ['r', R[wk]], ['g', G[wk]], ['i', I[wk]], ['f', F[wk]], ['w', W[12 + wk]]][day];
    const at = (n * 7 + wk) % 3, o = x[1].slice(1); o.splice(at, 0, x[1][0]);
    return { d: ymd, k, kind: KIND[k], q: x[0], o, a: at, e: x[2], de: x[3], en: x[4], hook: x[5] };
  }
  const api = { daily, sets: { W, P, R, G, I, F } };
  if (typeof module === 'object' && module.exports) module.exports = api; else root.DAILY = api;
})(this);

;
/* art.js */
/* Illustrations. Every scene is 1200 x 600 with its subject in the middle third, so a phone can crop the sides.
   Light always comes from the upper right: shadow planes sit on the left. */
{
  let uid = 0;
  const grad = (id, a, b, x = 0) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x ? 1 : 0}" y2="${x ? 0 : 1}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const R = (x, y, w, h, f, r = 0, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"${r ? ` rx="${r}"` : ''} ${o}/>`;
  const C = (x, y, r, f, o = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${o}/>`;
  const E = (x, y, a, b, f, o = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${o}/>`;
  const P = (d, f, o = '') => `<path d="${d}" fill="${f}" ${o}/>`;
  const L = (d, s, w, o = '') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
  const at = (x, y, s, h) => `<g transform="translate(${x} ${y}) scale(${s})">${h}</g>`;
  const cloud = (x, y, s, f = '#fff', o = .85) => at(x, y, s, `<g opacity="${o}">${P('M-70 20a26 26 0 0 1 8-50 38 38 0 0 1 70-14 30 30 0 0 1 46 20 23 23 0 0 1 6 44z', f)}</g>`);
  const tree = (x, y, s, a, b, t = '#6b4a35') => at(x, y, s, `${E(6, 2, 42, 7, '#000', 'opacity=".12"')}${P('M-6 0c2-26 1-46-2-66h16c-3 22-3 42 0 66z', t)}${C(0, -96, 42, a)}${C(-28, -72, 28, a)}${C(30, -76, 30, a)}${P('M-54-66a28 28 0 0 1 20-34 42 42 0 0 1 14-34c-12 40 6 78 52 86-14 12-44 6-52 4-16 6-34-4-34-22z', b)}${C(20, -112, 9, '#fff', 'opacity=".16"')}`);
  const pine = (x, y, s, a, b) => at(x, y, s, `${R(-5, -14, 10, 16, '#5d4333')}${P('M0-150l28 48H14l28 44H20l32 46H-52l32-46h-22l28-44h-14z', a)}${P('M0-150v138h-52l32-46h-22l28-44h-14z', b)}`);
  const win = (x, y, w, h, f, fr = '#fff') => `${R(x - 3, y - 3, w + 6, h + 6, fr, 2)}${R(x, y, w, h, f)}${P(`M${x} ${y + h}L${x + w * .7} ${y}H${x + w * .3}L${x} ${y + h * .45}z`, '#fff', 'opacity=".22"')}${R(x + w / 2 - 1.5, y, 3, h, fr)}`;
  const house = (x, y, w, h, wall, sh, roof, rs, gl = '#8fb7cf', n = 2) => {
    const rh = w * .52; let o = P(`M${x} ${y}v${-h}l${w / 2} ${-rh} ${w / 2} ${rh}v${h}z`, wall) + P(`M${x} ${y}v${-h}l${w / 2} ${-rh}l6 6L${x + w * .2} ${y - h}v${h}z`, sh);
    o += P(`M${x - 9} ${y - h + 7}L${x + w / 2} ${y - h - rh - 11}L${x + w + 9} ${y - h + 7}l-7 9L${x + w / 2} ${y - h - rh + 7}L${x - 2} ${y - h + 16}z`, roof) + P(`M${x - 9} ${y - h + 7}L${x + w / 2} ${y - h - rh - 11}v18L${x - 2} ${y - h + 16}z`, rs);
    const cw = w / (n * 2 + 1), rows = Math.max(1, Math.floor(h / 52));
    for (let r = 0; r < rows; r++) for (let i = 0; i < n; i++) o += win(x + cw * (1 + 2 * i), y - h + 14 + r * 50, cw, 26, gl);
    return o + win(x + w / 2 - 9, y - h - rh * .48, 18, 20, gl);
  };
  const flag = (x, y, c) => P(`M${x} ${y}h26l-13 30z`, c);
  const bunting = (x1, y1, x2, y2, dip, cols, n) => { let o = L(`M${x1} ${y1}Q${(x1 + x2) / 2} ${dip * 2 - (y1 + y2) / 2} ${x2} ${y2}`, '#fff', 3), qx = (x1 + x2) / 2, qy = dip * 2 - (y1 + y2) / 2;
    for (let i = 1; i < n; i++) { const t = i / n, x = (1 - t) ** 2 * x1 + 2 * t * (1 - t) * qx + t * t * x2, y = (1 - t) ** 2 * y1 + 2 * t * (1 - t) * qy + t * t * y2; o += flag(x - 13, y, cols[i % cols.length]); } return o; };

  const SC = {
    /* 1 market stall */
    1: k => `<defs>${grad(k + 'a', '#ffd9a8', '#fff3df')}${grad(k + 'b', '#c98a52', '#a4683a')}${grad(k + 'c', '#f0c894', '#e2ab70')}</defs>
      ${R(0, 0, 1200, 600, `url(#${k}a)`)}${C(860, 150, 62, '#fff6dc')}${C(860, 150, 96, '#fff6dc', 'opacity=".35"')}${cloud(330, 110, 1.1, '#fff', .75)}${cloud(1040, 90, .9, '#fff', .7)}${cloud(120, 170, .8, '#fff', .6)}
      ${house(20, 440, 130, 150, '#f6c79b', '#e4ac7c', '#b9583a', '#98432b')}${house(150, 440, 120, 200, '#fbe3c0', '#ecca9c', '#a84d35', '#873a28')}${house(268, 440, 140, 160, '#f3b48b', '#dd9a70', '#c46142', '#a04a31')}${house(405, 440, 120, 215, '#fff0d8', '#f0d5ae', '#9b4632', '#7c3526')}${house(690, 440, 130, 205, '#fbdcb4', '#ecc291', '#b9583a', '#98432b')}${house(816, 440, 140, 150, '#f3b48b', '#dd9a70', '#9b4632', '#7c3526')}${house(952, 440, 118, 195, '#fff0d8', '#f0d5ae', '#c46142', '#a04a31')}${house(1066, 440, 140, 150, '#f6c79b', '#e4ac7c', '#a84d35', '#873a28')}
      ${P('M0 436h1200v164H0z', `url(#${k}c)`)}${[0, 1, 2, 3].map(r => Array.from({ length: 13 }, (_, i) => E(i * 100 + (r % 2) * 50, 470 + r * 38, 34 + r * 4, 6 + r, '#d49c62', 'opacity=".38"')).join('')).join('')}
      ${tree(120, 500, 1.35, '#8fae4c', '#73933a')}${tree(1090, 505, 1.45, '#9bb850', '#7d9a3e')}
      ${E(600, 540, 290, 20, '#8d5a30', 'opacity=".3"')}
      ${R(368, 200, 14, 330, '#8a5736')}${R(818, 200, 14, 330, '#a56c45')}
      ${R(382, 252, 436, 150, '#7d3d27')}${R(382, 252, 436, 40, '#5f2c1b', 0, 'opacity=".6"')}
      ${[430, 520, 610, 700].map((x, i) => L(`M${x + 20} 252v${34 + i % 2 * 12}`, '#e9c79b', 3) + (i % 2 ? P(`M${x + 6} 298q14-16 28 0l4 44q-18 12-36 0z`, '#d8743c') : E(x + 20, 312, 15, 28, '#b04a31') + E(x + 25, 306, 4, 14, '#d77a58'))).join('')}
      ${R(350, 392, 500, 18, '#dba46b', 4)}${R(350, 410, 500, 120, `url(#${k}b)`)}${[0, 1, 2, 3, 4].map(i => R(350 + i * 100, 410, 3, 120, '#8a5530', 0, 'opacity=".5"')).join('')}
      ${[[366, '#e2452f', '#f57a5c'], [462, '#f59a23', '#ffc25e'], [558, '#7fae3b', '#a9d05b'], [654, '#f5cf3f', '#ffe58a'], [750, '#b23a5e', '#dc6d8b']].map(([x, c, l]) => [0, 1, 2, 3].map(i => C(x + 11 + i * 20, 366, 13, c) + C(x + 15 + i * 20, 362, 4, l)).join('') + [0, 1, 2].map(i => C(x + 21 + i * 20, 350, 13, c) + C(x + 25 + i * 20, 346, 4, l)).join('') + R(x - 4, 370, 90, 26, '#e7b67d', 3) + R(x - 4, 381, 90, 3, '#b97d47') + R(x - 4, 370, 14, 26, '#c98f58', 3)).join('')}
      ${R(540, 436, 120, 62, '#3d4a3a', 5)}${R(546, 442, 108, 50, '#4c5c48', 3)}<text x="600" y="476" text-anchor="middle" font-family="Gabarito,Figtree,sans-serif" font-size="27" font-weight="700" fill="#fff8e6">Markt</text>
      ${(() => { let o = ''; for (let i = 0; i < 10; i++) { const x = 336 + i * 52.8, c = i % 2 ? '#fff6e8' : '#d9482b', s = i % 2 ? '#ecd9bf' : '#b83719'; o += P(`M${370 + i * 46} 150h46L${x + 52.8} 236H${x}z`, c) + P(`M${x} 236h52.8v10a26.4 22 0 0 1-52.8 0z`, s); } return o; })()}
      ${R(366, 142, 468, 12, '#a93518', 5)}
      ${E(300, 548, 60, 9, '#8d5a30', 'opacity=".3"')}${[[262, 532, 34], [318, 536, 28], [292, 498, 26]].map(([x, y, r]) => E(x, y, r, r * .78, '#ec7a24') + E(x, y, r * .5, r * .78, '#f6953f') + E(x - r * .55, y, r * .3, r * .7, '#d4641a') + R(x - 3, y - r * .98, 6, 11, '#5c7a2c', 2)).join('')}
      ${E(916, 552, 66, 9, '#8d5a30', 'opacity=".3"')}${[[886, '#e2587f', '#f08aa6'], [946, '#f3b52b', '#ffd769']].map(([x, c, l]) => [[-18, -66], [0, -80], [18, -66], [-8, -58], [10, -56]].map(([a, b]) => L(`M${x} 512L${x + a} ${512 + b}`, '#5f8a37', 4) + C(x + a, 512 + b, 12, c) + C(x + a + 2, 510 + b, 5, l)).join('') + P(`M${x - 26} 500h52l-7 50h-38z`, '#9fb4b8') + P(`M${x - 26} 500h16l4 50h-13z`, '#7e959a')).join('')}`,

    /* 2 schoolhouse in autumn */
    2: k => `<defs>${grad(k + 'a', '#ffe08a', '#fff7da')}${grad(k + 'b', '#c9b04a', '#a8902f')}${grad(k + 'c', '#fffaf0', '#f6e6c4')}</defs>
      ${R(0, 0, 1200, 600, `url(#${k}a)`)}${C(800, 130, 54, '#fffdf0')}${C(800, 130, 88, '#fffdf0', 'opacity=".4"')}${cloud(260, 120, 1.2, '#fff', .9)}${cloud(1010, 150, 1, '#fff', .85)}
      ${P('M0 400Q180 300 380 370T760 340t440 40v220H0z', '#e9cf73')}${P('M0 440Q240 360 520 420t680-30v210H0z', '#dabb52')}
      ${[60, 150, 240, 930, 1010, 1100, 1170].map((x, i) => pine(x, 432 - (i % 3) * 8, .72 + (i % 2) * .16, '#a49a3c', '#8a8130')).join('')}
      ${P('M0 480q300-60 600-40t600 20v140H0z', `url(#${k}b)`)}
      ${P('M560 470h80q40 60 150 130H410q110-70 150-130z', '#f8e9c0')}${P('M560 470h26q-20 70-90 130h-86q110-70 150-130z', '#ead39b')}
      ${R(330, 270, 540, 204, `url(#${k}c)`)}${R(330, 270, 540, 14, '#dcc592', 0, 'opacity=".7"')}${P('M306 276l44-84h500l44 84z', '#b8542f')}${P('M306 276l44-84h40l-40 84z', '#954021')}${[0, 1, 2].map(i => L(`M${330 - i * -14} ${254 - i * 20}H${872 - i * 14}`, '#9c4424', 3, 'opacity=".5"')).join('')}
      ${[356, 422, 488, 672, 738, 804].map(x => win(x, 300, 40, 56, '#8cb4bd') + win(x, 388, 40, 56, '#7aa5b0')).join('')}
      ${P('M548 474V190l52-62 52 62v284z', '#fff4d8')}${P('M548 474V190l52-62v346h-34z', '#f0dcae')}${P('M536 196l64-80 64 80-10 8-54-66-54 66z', '#a84a28')}${P('M536 196l64-80v22l-54 66z', '#873718')}${R(597, 80, 6, 40, '#7a6a4a')}${P('M603 82q22-10 40 2v22q-18-10-40 0z', '#e0a21b')}
      ${C(600, 232, 27, '#8a6a34')}${C(600, 232, 22, '#fffdf4')}${L('M600 232v-14M600 232l11 6', '#4a3a1e', 4)}
      <text x="600" y="294" text-anchor="middle" font-family="Gabarito,Figtree,sans-serif" font-size="21" font-weight="700" fill="#8a5a1a">Schule</text>
      ${win(576, 312, 48, 50, '#8cb4bd')}${P('M568 474v-66a32 32 0 0 1 64 0v66z', '#8c4a26')}${P('M573 474v-64a27 27 0 0 1 27-27v91z', '#a85d33')}${C(608, 432, 3.5, '#ffe08a')}${R(552, 470, 96, 8, '#e6d3a3')}${R(544, 478, 112, 9, '#d3bc85')}
      ${tree(236, 486, 1.7, '#f0932b', '#d77a1a')}${tree(958, 484, 1.75, '#e8702a', '#cb5719')}${tree(90, 520, 1.5, '#f4b63a', '#dc9b22')}${tree(1110, 524, 1.5, '#f4b63a', '#dc9b22')}
      ${[[180, 540], [260, 560], [330, 532], [890, 548], [980, 566], [1050, 540], [420, 572], [800, 572]].map(([x, y], i) => P(`M${x} ${y}q9-10 18 0q-9 10-18 0z`, ['#e8702a', '#f4b63a', '#c9531c'][i % 3])).join('')}
      ${E(430, 556, 74, 9, '#6b5310', 'opacity=".28"')}${R(384, 538, 78, 15, '#3f8c86', 3)}${R(384, 538, 12, 15, '#2f6c67', 3)}${R(376, 522, 82, 16, '#e9604a', 3)}${R(376, 522, 12, 16, '#c4452f', 3)}${R(390, 508, 70, 14, '#f7d774', 3)}
      ${E(772, 560, 66, 9, '#6b5310', 'opacity=".28"')}${P('M726 556v-62a46 46 0 0 1 92 0v62q0 6-8 6h-76q-8 0-8-6z', '#3f8c86')}${P('M726 556v-62a46 46 0 0 1 34-44q-14 60 0 112h-26q-8 0-8-6z', '#2f6c67')}${L('M756 450q0-20 16-20t16 20', '#2f6c67', 7)}${R(742, 514, 60, 38, '#55aaa3', 9)}${R(766, 510, 12, 14, '#f7d774', 3)}`,

    /* 3 desk by the window */
    3: k => `<defs>${grad(k + 'a', '#bfe2fb', '#a5d3f5')}${grad(k + 'b', '#6fb6ec', '#d9f0ff')}${grad(k + 'c', '#e4b98a', '#c9966a')}${grad(k + 'd', '#2d6fae', '#4b9ee0')}</defs>
      ${R(0, 0, 1200, 600, `url(#${k}a)`)}
      ${R(382, 60, 436, 330, '#fff', 8)}${R(396, 74, 408, 302, `url(#${k}b)`)}${C(720, 140, 30, '#fff8d8')}${cloud(500, 150, .8)}${cloud(660, 205, .55, '#fff', .8)}
      ${[[396, 250, 56, '#8fbfe4'], [446, 210, 44, '#7eb2dc'], [486, 262, 70, '#94c4e8'], [552, 226, 40, '#7eb2dc'], [588, 270, 62, '#8fbfe4'], [646, 236, 50, '#7eb2dc'], [692, 264, 64, '#94c4e8'], [752, 220, 52, '#7eb2dc']].map(([x, y, w, c]) => R(x, y, w, 376 - y, c) + [0, 1, 2].map(r => [0, 1].map(i => R(x + 8 + i * (w / 2 - 4), y + 12 + r * 24, 9, 12, '#e8f6ff', 1)).join('')).join('')).join('')}${P('M577 226V130l-6-6 6-30 6 30-6 6 6 96z', '#5f98c8')}${E(577, 160, 13, 7, '#5f98c8')}
      ${R(594, 60, 12, 330, '#fff')}${R(382, 214, 436, 10, '#fff')}${R(366, 384, 468, 18, '#eaf5fd', 4)}
      ${P('M340 40h96q6 180-40 330h-56z', '#f7fbff')}${P('M340 40h34q0 180-14 330h-20z', '#d6e9f7')}${P('M860 40h-96q-6 180 40 330h56z', '#f7fbff')}${P('M860 40h-18q0 200 8 330h10z', '#d6e9f7')}${R(320, 30, 560, 12, '#3c7db8', 6)}
      ${R(60, 170, 220, 14, '#8a6446', 3)}${R(60, 300, 220, 14, '#8a6446', 3)}${[[76, 90, 20, '#e8604c'], [98, 104, 16, '#f3b52b'], [116, 82, 24, '#2f7fc4'], [142, 98, 18, '#fff'], [162, 88, 22, '#45a58c']].map(([x, y, w, c]) => R(x, y, w, 170 - y, c, 2) + R(x, y + 12, w, 5, '#000', 0, 'opacity=".12"')).join('')}${R(200, 130, 66, 40, '#d9824a', 6)}${C(248, 150, 11, '#6d3a1c')}${R(208, 140, 26, 20, '#f7d9a8', 3)}${[[80, 226, 26, '#f3b52b'], [108, 214, 18, '#2f7fc4'], [128, 232, 22, '#e8604c']].map(([x, y, w, c]) => R(x, y, w, 300 - y, c, 2)).join('')}${tree(226, 302, .62, '#5bab6b', '#45905a', '#c26a43')}
      ${R(930, 130, 200, 140, '#fff', 6)}${R(942, 142, 176, 116, '#ffd873')}${P('M942 258l52-60 34 34 30-40 60 66z', '#ef8a4a')}${C(1080, 172, 14, '#fff')}
      ${P('M0 452h1200v148H0z', `url(#${k}c)`)}${R(0, 446, 1200, 14, '#f0cfa6')}${[500, 545].map(y => L(`M0 ${y}q300-14 600 0t600 0`, '#b98558', 2, 'opacity=".5"')).join('')}
      ${E(600, 492, 210, 13, '#8d5f39', 'opacity=".35"')}${R(438, 252, 324, 210, '#24364a', 14)}${R(450, 264, 300, 184, `url(#${k}d)`, 5)}
      ${R(466, 280, 168, 108, '#fff', 8)}${R(474, 288, 152, 92, '#9ed3f7', 5)}${P('M474 380l46-40 30 22 34-30 42 48z', '#5aa86b')}${C(600, 308, 9, '#fff3b8')}${C(550, 334, 21, '#fff', 'opacity=".95"')}${P('M543 323l19 11-19 11z', '#1668b8')}
      ${[[280, '#ffd873'], [318, '#f7a3b8'], [356, '#a7e0b4']].map(([y, c]) => R(646, y, 90, 30, '#ffffff', 7, 'opacity=".95"') + C(661, y + 15, 9, c) + R(676, y + 8, 50, 5, '#9db9d2', 2) + R(676, y + 18, 34, 5, '#c5d7e6', 2)).join('')}${R(466, 400, 270, 9, '#fff', 4, 'opacity=".35"')}${R(466, 400, 130, 9, '#ffd873', 4)}${C(596, 404, 9, '#fff')}${R(466, 420, 70, 14, '#fff', 7, 'opacity=".5"')}
      ${P('M400 462h400l26 26q2 6-6 6H380q-8 0-6-6z', '#d8e3ec')}${P('M374 488h452q2 6-6 6H380q-8 0-6-6z', '#a9bccb')}${R(560, 466, 80, 9, '#b7c8d5', 3)}
      ${E(310, 520, 78, 10, '#8d5f39', 'opacity=".35"')}${L('M250 510v-40a58 58 0 0 1 116 0v40', '#e8604c', 13)}${R(236, 474, 32, 48, '#33475c', 14)}${R(348, 474, 32, 48, '#33475c', 14)}${R(246, 480, 10, 34, '#4d667f', 5)}
      ${E(890, 520, 52, 8, '#8d5f39', 'opacity=".35"')}${P('M850 436h72v60q0 22-22 22h-28q-22 0-22-22z', '#fff')}${P('M850 436h20v82q-20-2-20-22z', '#d3e2ee')}${L('M922 452q24 0 22 20t-24 20', '#fff', 9)}${E(886, 437, 36, 7, '#6b3f22')}${L('M874 420q-8-12 0-22t0-20M898 420q-8-12 0-22t0-20', '#fff', 5, 'opacity=".7"')}
      ${at(1010, 440, 1, R(-30, -2, 66, 116, '#24364a', 11, 'transform="rotate(8)"') + R(-24, 6, 54, 96, '#eaf5fd', 5, 'transform="rotate(8)"') + R(-16, 14, 32, 18, '#2f7fc4', 6, 'transform="rotate(8)"') + R(-4, 38, 28, 16, '#a7e0b4', 6, 'transform="rotate(8)"') + R(-16, 60, 34, 16, '#2f7fc4', 6, 'transform="rotate(8)"'))}
      ${tree(140, 520, 1.1, '#4fa264', '#3b8650', '#c26a43')}${R(112, 480, 58, 46, '#f3b52b', 6)}${R(112, 480, 16, 46, '#d3961a', 6)}`,

    /* 4 garden party at dusk */
    4: k => `<defs>${grad(k + 'a', '#e986ad', '#ffe0c9')}${grad(k + 'b', '#7aa06a', '#54804f')}${grad(k + 'c', '#fff', '#ffe6ef')}</defs>
      ${R(0, 0, 1200, 600, `url(#${k}a)`)}${C(840, 300, 74, '#fff2d0')}${C(840, 300, 116, '#fff2d0', 'opacity=".35"')}${cloud(300, 130, 1.1, '#fff', .45)}${cloud(980, 150, 1.2, '#fff', .4)}
      ${P('M0 400Q200 290 420 370T820 350t380 20v230H0z', '#c98aa6')}${P('M0 440q260-70 560-30t640-20v210H0z', '#8d9a76')}
      ${house(230, 440, 150, 110, '#fff0e4', '#f1d2c4', '#a8456a', '#8a3355', '#ffe08a')}
      ${tree(120, 470, 2.1, '#5f9160', '#48774d')}${tree(1080, 474, 2.2, '#5f9160', '#48774d')}${tree(950, 446, 1.2, '#74a26b', '#5b8857')}
      ${P('M0 476q300-40 620-24t580 12v136H0z', `url(#${k}b)`)}
      ${R(196, 160, 10, 330, '#6b4a4a')}${R(994, 160, 10, 330, '#7d5858')}
      ${L('M200 166Q600 330 1000 166', '#7a4a5a', 3)}${Array.from({ length: 11 }, (_, i) => { const t = (i + 1) / 12, x = 200 + 800 * t, y = 166 + 2 * t * (1 - t) * 164; return C(x, y + 13, 20, '#fff0b8', 'opacity=".4"') + R(x - 3, y - 2, 6, 8, '#7a4a5a') + C(x, y + 13, 9, '#fff3c0'); }).join('')}
      ${bunting(200, 200, 1000, 200, 262, ['#fff', '#d63a72', '#ffd257', '#49a89a'], 15)}
      ${[[452, 330, '#d63a72', '#f083a7'], [408, 372, '#ffd257', '#ffe9a6'], [486, 390, '#49a89a', '#86cfc4'], [762, 340, '#ffd257', '#ffe9a6'], [806, 384, '#d63a72', '#f083a7'], [724, 388, '#fff', '#fff']].map(([x, y, c, l]) => L(`M${x} ${y + 38}q-8 40 ${x < 600 ? 10 : -10} 96`, '#fff', 2, 'opacity=".8"') + E(x, y, 29, 36, c) + P(`M${x - 5} ${y + 42}h10l-5-8z`, c) + E(x + 10, y - 14, 6, 10, l, 'opacity=".9"')).join('')}
      ${E(600, 560, 250, 16, '#2f4a30', 'opacity=".35"')}${R(400, 500, 12, 60, '#8a5a48')}${R(788, 500, 12, 60, '#a56f5a')}
      ${P('M372 462h456l14 66q-24 14-48 0t-48 0-48 0-48 0-50 0-50 0-48 0-48 0-48 0-48 0z', `url(#${k}c)`)}${P('M372 462h60l-6 66q-24 14-48 0z', '#f4c6d7')}${E(600, 462, 230, 13, '#fff')}
      ${E(600, 458, 92, 10, '#e9b9ca')}${R(526, 400, 148, 56, '#fff', 10)}${R(526, 400, 34, 56, '#f2d3df', 10)}${P('M526 412q0-14 12-14h124q12 0 12 14v8q-12 14-24 0-12 16-25 0-12 16-25 0-12 16-25 0-12 16-25 0-12 14-24 0z', '#d63a72')}${R(552, 352, 96, 48, '#fff', 9)}${R(552, 352, 24, 48, '#f2d3df', 9)}${P('M552 362q0-12 10-12h76q10 0 10 12v6q-12 12-24 0-12 12-24 0-12 12-24 0-12 12-24 0z', '#f39bb8')}${[574, 600, 626].map((x, i) => R(x - 3, 326, 6, 26, ['#49a89a', '#ffd257', '#49a89a'][i], 2) + E(x, 316, 5, 9, '#ffb03a') + E(x, 318, 2.5, 5, '#fff6cf') + C(x, 316, 15, '#fff0b8', 'opacity=".35"')).join('')}
      ${P('M428 420h34l-4 34h-26z', '#ffd257')}${P('M476 426h30l-4 28h-22z', '#49a89a')}${R(700, 404, 62, 50, '#49a89a', 4)}${R(700, 404, 16, 50, '#358578', 4)}${R(726, 404, 11, 50, '#ffd257')}${P('M731 404q-26-26-26-8t26 8q26-26 26-8t-26 8z', '#ffd257')}
      ${E(300, 552, 60, 8, '#2f4a30', 'opacity=".35"')}${R(254, 492, 74, 56, '#d63a72', 4)}${R(254, 492, 18, 56, '#b02657', 4)}${R(286, 492, 12, 56, '#fff')}${P('M292 492q-28-28-28-8t28 8q28-28 28-8t-28 8z', '#fff')}${R(320, 512, 44, 38, '#ffd257', 4)}${R(338, 512, 8, 38, '#d63a72')}
      ${[[880, 548], [910, 560], [130, 556], [1090, 560], [1050, 548], [180, 570]].map(([x, y], i) => L(`M${x} ${y + 12}v-16`, '#3f6b3f', 3) + C(x, y - 8, 7, i % 2 ? '#fff' : '#ffd257') + C(x, y - 8, 3, '#d63a72')).join('')}`,

    /* 5 train station */
    5: k => `<defs>${grad(k + 'a', '#c5efe8', '#eefbf8')}${grad(k + 'b', '#dfe9e6', '#b9cbc6')}${grad(k + 'c', '#fff', '#e7f1ef')}</defs>
      ${R(0, 0, 1200, 600, `url(#${k}a)`)}${C(780, 170, 44, '#fffbe0')}${cloud(420, 190, .8)}${cloud(640, 140, .7, '#fff', .8)}
      ${[[150, 300, 80], [240, 250, 60], [310, 290, 90], [410, 262, 50], [470, 300, 90], [570, 270, 54], [640, 306, 80], [730, 256, 60], [800, 296, 90], [900, 270, 60], [970, 304, 90]].map(([x, y, w], i) => R(x, y, w, 420 - y, i % 2 ? '#a5d8cf' : '#b8e2da')).join('')}
      ${P('M0 420V190Q600-150 1200 190v230h-46V214Q600-90 46 214v206z', '#1f6f66')}${P('M0 190Q600-150 1200 190v22Q600-126 0 212z', '#17554e')}${[150, 300, 450, 600, 750, 900, 1050].map(x => { const y = 214 - 304 * (1 - ((x - 600) / 554) ** 2) * .5; return R(x - 4, y - 6, 8, 420 - y, '#3b8d83', 0, 'opacity=".55"'); }).join('')}${L('M60 280Q600 10 1140 280', '#3b8d83', 6, 'opacity=".6"')}
      ${R(0, 420, 1200, 26, '#6e7f7b')}${R(0, 440, 1200, 14, '#4f5d5a')}
      ${E(600, 446, 560, 10, '#22302d', 'opacity=".4"')}
      ${P('M150 428V268q0-20 20-20h800q70 0 110 62 34 52 34 92 0 26-24 26z', `url(#${k}c)`)}${P('M150 380h960q6 20 4 30-4 18-24 18H150z', '#0f8f80')}${P('M150 380h960l3 10H150z', '#fff', 'opacity=".5"')}${P('M984 270q60 6 92 60 10 16 14 26H1000q-16 0-16-16z', '#1e3f45')}${P('M1010 274l30 80h-18l-36-82z', '#fff', 'opacity=".2"')}${R(150, 248, 800, 8, '#cddcd8')}
      ${[184, 266, 440, 522, 604, 778, 860].map((x, i) => R(x, 280, 66, 62, '#1e3f45', 9) + P(`M${x + 10} 342l34-62h16l-34 62z`, '#fff', 'opacity=".16"') + (i % 3 !== 1 ? C(x + 33, 316, 11, ['#f2c29b', '#c98d68', '#8d5c41'][i % 3]) + P(`M${x + 14} 342q0-18 19-18t19 18z`, ['#f3b52b', '#e8604c', '#7fc7bc'][i % 3]) + P(`M${x + 21} 316q0-14 12-14t12 14q-6-7-12-7t-12 7z`, '#3a2a22') : '')).join('')}
      ${[348, 686].map(x => R(x, 270, 74, 152, '#dcebe7', 7) + R(x + 5, 276, 31, 146, '#fff', 4) + R(x + 38, 276, 31, 146, '#fff', 4) + R(x + 11, 288, 20, 58, '#1e3f45', 4) + R(x + 43, 288, 20, 58, '#1e3f45', 4) + C(x + 37, 372, 5, '#f3b52b')).join('')}${C(1084, 398, 9, '#fff6c9')}
      ${P('M0 454h1200v146H0z', `url(#${k}b)`)}${R(0, 454, 1200, 12, '#fff')}${Array.from({ length: 30 }, (_, i) => R(i * 42, 478, 26, 7, '#f3b52b', 2)).join('')}${[520, 562].map(y => R(0, y, 1200, 2, '#9fb3ae', 0, 'opacity=".7"')).join('')}
      ${R(594, 176, 12, 330, '#17554e')}${R(588, 500, 24, 12, '#17554e', 3)}${R(528, 196, 144, 50, '#14514a', 7)}<text x="600" y="231" text-anchor="middle" font-family="Gabarito,Figtree,sans-serif" font-size="29" font-weight="700" fill="#fff">Gleis 5</text>${C(600, 146, 46, '#17554e')}${C(600, 146, 38, '#fff')}${Array.from({ length: 12 }, (_, i) => `<rect x="598" y="112" width="4" height="8" fill="#17554e" transform="rotate(${i * 30} 600 146)"/>`).join('')}${L('M600 146v-23M600 146l17 10', '#17554e', 5)}${C(600, 146, 4, '#e8604c')}
      ${E(460, 566, 62, 8, '#2c3f3b', 'opacity=".3"')}${L('M440 474v-22h34v22', '#7a3324', 6)}${R(414, 472, 86, 90, '#e8604c', 10)}${R(414, 472, 22, 90, '#c4452f', 10)}${R(448, 472, 7, 90, '#f7907e')}${R(474, 472, 7, 90, '#f7907e')}${R(420, 560, 12, 8, '#3a2a22', 3)}${R(482, 560, 12, 8, '#3a2a22', 3)}${C(470, 516, 11, '#ffe08a')}
      ${E(748, 566, 70, 8, '#2c3f3b', 'opacity=".3"')}${L('M724 508v-14q0-8 8-8h30q8 0 8 8v14', '#5b3a22', 7)}${R(690, 506, 116, 56, '#9a6238', 8)}${R(690, 506, 28, 56, '#7d4c29', 8)}${R(690, 528, 116, 6, '#6b4023')}${R(740, 522, 16, 18, '#f3b52b', 3)}
      ${[180, 1000].map(x => E(x, 556, 110, 8, '#2c3f3b', 'opacity=".25"') + R(x - 96, 500, 192, 12, '#0f8f80', 4) + R(x - 96, 470, 192, 12, '#13a392', 4) + R(x - 80, 482, 8, 72, '#17554e') + R(x + 72, 482, 8, 72, '#17554e')).join('')}`,

    /* 6 tram, bike and hills */
    6: k => `<defs>${grad(k + 'a', '#bfe6ee', '#f3fbe6')}${grad(k + 'b', '#9bcb6b', '#74ae4a')}${grad(k + 'c', '#8b9891', '#717e77')}</defs>
      ${R(0, 0, 1200, 600, `url(#${k}a)`)}${C(820, 130, 48, '#fff6c4')}${C(820, 130, 78, '#fff6c4', 'opacity=".4"')}${cloud(330, 120, 1.1)}${cloud(1040, 170, .9, '#fff', .8)}${cloud(90, 200, .8, '#fff', .7)}
      ${P('M0 340l150-120 110 70 150-160 170 170 120-90 150 110 130-90 220 130v240H0z', '#a9d3c8')}${P('M410 130l170 170h-90l-60-80-60 40z', '#8dc0b4')}${P('M410 130l34 34-20 22-16-14-22 20-14-18z', '#fff')}
      ${P('M0 400Q200 290 420 350t420-20 360 40v230H0z', `url(#${k}b)`)}${P('M0 430q300-60 620-30t580-10v210H0z', '#6aa343')}
      ${[70, 130, 1070, 1130].map((x, i) => pine(x, 392 + (i % 2) * 14, .8, '#4a8a4a', '#39733c')).join('')}
      ${house(190, 446, 116, 120, '#fff3d6', '#ecd9b0', '#c25a3c', '#9d452c')}${house(302, 446, 104, 165, '#f6cf8a', '#e2b668', '#a84d35', '#873a28')}${house(404, 446, 112, 130, '#fbe9e0', '#ebcfc1', '#c25a3c', '#9d452c')}${house(700, 446, 108, 158, '#fff3d6', '#ecd9b0', '#a84d35', '#873a28')}${house(806, 446, 116, 124, '#c6dfd9', '#a9c9c1', '#c25a3c', '#9d452c')}${house(920, 446, 104, 160, '#f6cf8a', '#e2b668', '#a84d35', '#873a28')}
      ${P('M566 446V250l40-70 40 70v196z', '#fffaf0')}${P('M566 446V250l40-70v266z', '#ecdfc6')}${P('M556 256l50-92 50 92z', '#3e8a72')}${P('M556 256l50-92v92z', '#2e6d5a')}${R(603, 134, 6, 32, '#b98a2a')}${R(596, 144, 20, 5, '#b98a2a')}${C(606, 288, 17, '#b98a2a')}${C(606, 288, 13, '#fff')}${L('M606 288v-8M606 288l6 3', '#4a3a1e', 3)}${win(596, 330, 20, 40, '#8fb7cf')}
      ${tree(520, 452, .9, '#5a9c46', '#478536')}${tree(690, 452, .8, '#7bb555', '#629b41')}
      ${R(0, 446, 1200, 154, `url(#${k}c)`)}${R(0, 440, 1200, 14, '#dfe5d8')}${L('M0 520h1200', '#a9b5ae', 4)}${L('M0 532h1200', '#5e6a64', 4)}${Array.from({ length: 13 }, (_, i) => R(i * 100 + 10, 574, 54, 7, '#f4f7ee', 3)).join('')}
      ${L('M0 236q600 34 1200 0', '#4b5c55', 3)}${L('M600 254l-26 26 26 22 26-22z', '#4b5c55', 4)}
      ${E(600, 536, 280, 10, '#2f3a35', 'opacity=".4"')}${P('M340 516V340q0-34 34-34h452q34 0 34 34v176q0 10-10 10H350q-10 0-10-10z', '#fbfdf6')}${P('M340 516v-74h520v74q0 10-10 10H350q-10 0-10-10z', '#4b9a34')}${P('M340 442h40v84h-30q-10 0-10-10z', '#3a7e27')}${R(340, 436, 520, 8, '#f6c53d')}${P('M352 306h496q-6-14-22-14H374q-16 0-22 14z', '#3a7e27')}
      ${R(352, 326, 58, 96, '#234039', 10)}${R(790, 326, 58, 96, '#234039', 10)}${[424, 566, 708].map((x, i) => R(x, 326, 68, 80, '#234039', 7) + P(`M${x + 8} 406l38-80h16l-38 80z`, '#fff', 'opacity=".15"') + C(x + 34, 372, 12, ['#c98d68', '#f2c29b', '#8d5c41'][i]) + P(`M${x + 14} 406q0-22 20-22t20 22z`, ['#f6c53d', '#e8604c', '#fff'][i]) + P(`M${x + 21} 370q0-13 13-13t13 13q-7-6-13-6t-13 6z`, '#33241c')).join('')}${[500, 642].map(x => R(x, 322, 58, 194, '#dfe9dc', 6) + R(x + 5, 330, 22, 180, '#2f5149', 4) + R(x + 31, 330, 22, 180, '#2f5149', 4)).join('')}
      ${R(544, 272, 112, 24, '#20302b', 5)}<text x="600" y="290" text-anchor="middle" font-family="Gabarito,Figtree,sans-serif" font-size="17" font-weight="700" fill="#f6c53d">6  Altstadt</text>${C(362, 470, 8, '#fff6c4')}${C(838, 470, 8, '#fff6c4')}${[420, 470, 730, 780].map(x => C(x, 526, 15, '#2b3531') + C(x, 526, 6, '#93a19a')).join('')}
      ${E(250, 572, 80, 7, '#2f3a35', 'opacity=".35"')}${C(206, 542, 29, 'none', 'stroke="#1f2a26" stroke-width="6"')}${C(300, 542, 29, 'none', 'stroke="#1f2a26" stroke-width="6"')}${L('M206 542l26-44h46l22 44M232 498l22 44h-48M254 542l24-44M226 490h20M278 498l-4-20h18', '#e8604c', 6)}${C(254, 542, 6, '#1f2a26')}${P('M286 470h34l-5 24h-24z', '#c99355')}
      ${E(990, 574, 116, 8, '#2f3a35', 'opacity=".35"')}${P('M890 566v-28q0-14 18-17l28-4 24-34q6-9 18-9h54q12 0 20 9l26 32 18 4q14 3 14 18v29z', '#f6c53d')}${P('M890 566v-20h220v20z', '#dca521')}${P('M948 518l20-28q4-6 10-6h20v34zM1006 484h24q8 0 12 6l22 28h-58z', '#234039')}${[936, 1062].map(x => C(x, 566, 20, '#1f2a26') + C(x, 566, 9, '#c6d0ca')).join('')}`,

    /* 7 study room in the evening */
    7: k => `<defs>${grad(k + 'a', '#4a3a86', '#7a5cb8')}${grad(k + 'b', '#1f2a5c', '#e58b7e')}${grad(k + 'c', '#c98a5a', '#a4683f')}</defs>
      ${R(0, 0, 1200, 600, `url(#${k}a)`)}${R(0, 452, 1200, 148, '#3a2b68')}
      ${R(398, 56, 404, 262, '#efe4ff', 8)}${R(412, 70, 376, 234, `url(#${k}b)`)}${[[450, 110], [520, 92], [580, 130], [700, 98], [742, 140], [640, 86]].map(([x, y]) => C(x, y, 2.4, '#fff')).join('')}${C(720, 128, 24, '#fff3cf')}${C(710, 122, 20, '#2f3466')}
      ${P('M412 304v-62h34v-26h30v40h26v-58l22-24 22 24v44h34v-30h42v44h30v-62h36v38h30v-22h40v32h30v62z', '#2b2656')}${[[424, 256], [456, 230], [516, 214], [530, 240], [586, 230], [606, 252], [668, 222], [686, 246], [738, 240], [752, 262]].map(([x, y]) => R(x, y, 8, 11, '#ffd257')).join('')}${R(597, 70, 6, 234, '#efe4ff')}${R(386, 304, 428, 16, '#d9c8f6', 4)}
      ${[[60, 150], [60, 270], [870, 150], [870, 270]].map(([x, y], s) => R(x, y, 270, 14, '#2d2154', 3) + Array.from({ length: 11 }, (_, i) => { const h = 58 + (i * 37 + s * 19) % 34, w = 18; return i === 7 && s % 2 ? '' : R(x + 14 + i * 22, y - h, w, h, ['#ffb84d', '#e8604c', '#69c5b4', '#f4ecff', '#5b8def', '#ff9cc2'][(i + s * 2) % 6], 2) + R(x + 14 + i * 22, y - h + 10, w, 5, '#241a48', 0, 'opacity=".28"'); }).join('')).join('')}
      ${R(842, 344, 170, 96, '#fff7e2', 4)}${[[852, 352, '#ffd257'], [904, 352, '#ff9cc2'], [956, 352, '#8fe0cf'], [852, 398, '#9cc4ff'], [904, 398, '#ffd257'], [956, 398, '#ffb38a']].map(([x, y, c], i) => `<g transform="rotate(${(i % 3 - 1) * 4} ${x + 22} ${y + 18})">${R(x, y, 44, 36, c, 2)}${L(`M${x + 8} ${y + 13}h28M${x + 8} ${y + 22}h18`, '#4b3a7a', 3)}</g>`).join('')}
      ${E(600, 580, 420, 14, '#1b1238', 'opacity=".4"')}${R(180, 456, 840, 26, `url(#${k}c)`, 6)}${R(180, 476, 840, 8, '#7d4b2b')}${R(230, 482, 26, 100, '#8a5432')}${R(944, 482, 26, 100, '#a4683f')}
      ${P('M330 456l-90 0 60-190h80z', '#ffe9a8', 'opacity=".16"')}${R(268, 446, 84, 10, '#241a48', 5)}${L('M310 446l-26-78 58-66', '#241a48', 9)}${P('M322 286l50 34-16 22q-34 4-52-22z', '#ffd257')}${C(338, 326, 12, '#fff6d0')}
      ${P('M480 440h240l20 16H460z', '#cfc4e8')}${R(494, 306, 212, 136, '#2a2050', 10)}${R(504, 316, 192, 116, '#fbf7ff', 4)}${R(516, 328, 74, 48, '#c3a8ff', 4)}${C(553, 346, 9, '#6439b3')}${P('M537 370q0-14 16-14t16 14z', '#6439b3')}${L('M604 336h76M604 350h58M604 364h68', '#9b8abf', 5)}${R(516, 390, 124, 10, '#e6dcfa', 5)}${R(516, 390, 84, 10, '#38b48b', 5)}${R(516, 408, 60, 12, '#ffc83d', 6)}
      ${R(768, 434, 118, 22, '#e8604c', 3)}${R(776, 412, 104, 22, '#69c5b4', 3)}${R(764, 390, 110, 22, '#ffb84d', 3)}${[[768, 434, 118], [776, 412, 104], [764, 390, 110]].map(([x, y, w]) => R(x + w - 10, y + 3, 10, 16, '#fff7e8')).join('')}
      ${R(398, 408, 44, 48, '#fff', 6)}${L('M398 420q-20 2-18 16t18 10', '#fff', 7)}${R(398, 428, 44, 8, '#ff9cc2')}${L('M412 398q-8-12 2-22t0-22M428 398q-8-12 2-22t0-22', '#fff', 4, 'opacity=".5"')}
      ${P('M930 456l-8-52h52l-8 52z', '#f4ecff')}${P('M948 404q-44-10-40-62 36 6 40 62zM950 404q-10-60 14-82 20 40-14 82zM952 404q10-44 46-44-4 42-46 44z', '#4fae7c')}`,

    /* 8 stadium under the mountains */
    8: k => `<defs>${grad(k + 'a', '#ff9f7d', '#ffe6c4')}${grad(k + 'b', '#5fae4f', '#3f8f3c')}</defs>
      ${R(0, 0, 1200, 600, `url(#${k}a)`)}${C(740, 150, 50, '#fff4d6')}${C(740, 150, 82, '#fff4d6', 'opacity=".4"')}${cloud(320, 110, 1.1, '#fff', .8)}${cloud(1010, 130, .9, '#fff', .7)}
      ${P('M0 330l170-150 130 100 170-170 160 160 140-110 150 130 130-80 150 110v200H0z', '#d98a86')}${P('M470 110l160 160h-84l-60-70-54 46z', '#c2706f')}${P('M470 110l36 36-22 20-16-14-20 18-14-24z', '#fff')}
      ${P('M0 340q600-90 1200 0v110H0z', '#8c2a30')}${P('M0 352q600-90 1200 0v98H0z', '#b63a3c')}
      ${[0, 1, 2, 3].map(r => Array.from({ length: 48 }, (_, i) => { const x = 12 + i * 25 + (r % 2) * 12, y = 372 + r * 20 - 45 * (1 - ((x - 600) / 600) ** 2) + 6; return C(x, y, 8, ['#ffd257', '#fff', '#ffb38a', '#7c1d26', '#f2c29b', '#fff'][(i * 5 + r * 3) % 6]); }).join('')).join('')}
      ${[150, 1050].map(x => R(x - 5, 130, 10, 290, '#5e2530') + R(x - 54, 96, 108, 52, '#4a1c26', 6) + [0, 1, 2, 3].map(i => C(x - 38 + i * 25, 112, 8, '#fff6cf') + C(x - 38 + i * 25, 133, 8, '#fff6cf')).join('')).join('')}
      ${R(0, 432, 1200, 14, '#f7ece2')}${P('M0 446h1200v154H0z', `url(#${k}b)`)}${[0, 2, 4, 6].map(i => P(`M${i * 150} 446h150l-30 154h-190z`, '#fff', 'opacity=".07"')).join('')}${L('M0 470h1200', '#fff', 4, 'opacity=".8"')}${E(600, 640, 300, 90, 'none', 'stroke="#fff" stroke-width="4" opacity=".8"')}
      ${R(492, 200, 216, 96, '#3b1620', 10)}${R(502, 210, 196, 76, '#24101a', 6)}<text x="600" y="265" text-anchor="middle" font-family="Gabarito,Figtree,sans-serif" font-size="52" font-weight="700" fill="#ffd257">2 : 1</text>${R(520, 296, 10, 60, '#3b1620')}${R(670, 296, 10, 60, '#3b1620')}
      ${P('M430 470V336h340v134', 'none', 'stroke="#fff" stroke-width="10" stroke-linejoin="round"')}${Array.from({ length: 13 }, (_, i) => L(`M${456 + i * 24} 342V466`, '#fff', 1.6, 'opacity=".55"')).join('')}${[362, 386, 410, 434, 458].map(y => L(`M436 ${y}H764`, '#fff', 1.6, 'opacity=".55"')).join('')}
      ${E(606, 562, 62, 9, '#1d4a22', 'opacity=".45"')}${C(600, 508, 54, '#fff')}${P('M600 486l22 16-8 25h-28l-8-25z', '#2b1b22')}${P('M600 454q22 1 36 13l-14 11-22-8-22 8-14-11q14-12 36-13zM648 484q8 18 5 38l-15-4-6-22zM552 484q-8 18-5 38l15-4 6-22zM628 555q-28 14-56 0l8-13h40z', '#2b1b22')}${P('M546 508a54 54 0 0 0 54 54 54 54 0 0 1-32-97 54 54 0 0 0-22 43z', '#000', 'opacity=".1"')}
      ${P('M300 470v-56q0-24 24-24h20q24 0 24 24v56z', '#ffd257')}${C(334, 368, 20, '#c98d68')}${P('M314 366q0-22 20-22t20 22q-10-8-20-8t-20 8z', '#33241c')}${L('M306 410l-26-42M362 410l26-42', '#ffd257', 13)}${C(279, 366, 7, '#c98d68')}${C(389, 366, 7, '#c98d68')}${R(308, 470, 20, 44, '#2f4a8a')}${R(340, 470, 20, 44, '#2f4a8a')}${R(306, 510, 24, 9, '#fff', 4)}${R(338, 510, 24, 9, '#fff', 4)}
      ${P('M832 470v-56q0-24 24-24h20q24 0 24 24v56z', '#fff')}${R(832, 420, 68, 12, '#d43a3f')}${C(866, 368, 20, '#f2c29b')}${P('M845 372q-4-30 21-30t21 30l5 16q-12-4-10-22-14 0-22-8-4 12-15 14z', '#8a4a26')}${L('M838 410l-24-44M894 410l24-44', '#fff', 13)}${C(813, 364, 7, '#f2c29b')}${C(919, 364, 7, '#f2c29b')}${R(840, 470, 20, 44, '#d43a3f')}${R(872, 470, 20, 44, '#d43a3f')}${R(838, 510, 24, 9, '#33241c', 4)}${R(870, 510, 24, 9, '#33241c', 4)}`,

    /* 9 the house with all the neighbours */
    9: k => { const room = (x, y, w, h, wall, inner) => R(x, y, w, h, wall) + P(`M${x} ${y}h${w}v14h-${w}z`, '#000', 'opacity=".07"') + R(x, y + h - 10, w, 10, '#b98352') + inner;
      const kid = (x, y, skin, hair, top) => `${P(`M${x - 17} ${y}v-32q0-14 14-14h6q14 0 14 14v32z`, top)}${C(x, y - 60, 14, skin)}${P(`M${x - 15} ${y - 60}q0-17 15-17t15 17q-7-7-15-7t-15 7z`, hair)}`;
      return `<defs>${grad(k + 'a', '#cfe3a0', '#fdf8d8')}${grad(k + 'b', '#a8c65a', '#7fa63e')}</defs>
      ${R(0, 0, 1200, 600, `url(#${k}a)`)}${C(880, 110, 44, '#fffbe0')}${C(880, 110, 72, '#fffbe0', 'opacity=".5"')}${cloud(300, 110, 1)}${cloud(1050, 150, .8, '#fff', .8)}
      ${house(60, 520, 130, 190, '#f1e3b4', '#dccb95', '#8b6a3a', '#6f532c')}${house(196, 520, 120, 140, '#d9b98a', '#c2a072', '#a05a35', '#814525')}${house(890, 520, 130, 160, '#f1e3b4', '#dccb95', '#a05a35', '#814525')}${house(1026, 520, 130, 215, '#d9b98a', '#c2a072', '#8b6a3a', '#6f532c')}
      ${P('M0 520h1200v80H0z', `url(#${k}b)`)}${tree(350, 528, 1, '#8fb24a', '#72953a')}${tree(866, 528, .9, '#a4c258', '#84a344')}
      ${P('M396 116L600 24l204 92z', '#a34f35')}${P('M396 116L600 24v92z', '#833c27')}${R(690, 34, 30, 52, '#7a4a34')}${R(684, 28, 42, 10, '#5f3827', 2)}${C(600, 84, 17, '#fdf3cf')}${R(598, 67, 4, 34, '#a34f35')}
      ${R(404, 112, 392, 412, '#6b5a3a')}
      ${room(414, 120, 182, 126, '#ffe9a8', win(520, 140, 50, 46, '#9fcbe0') + P('M432 236v-34h56v34z', '#7a56b8') + R(428, 190, 64, 16, '#8d69cc', 5) + kid(462, 206, '#c98d68', '#2b1f1a', '#e8604c') + R(500, 206, 30, 30, '#4a3a28', 3) + C(515, 221, 9, '#cfc4a8') + L('M506 194q6-10 0-18M522 196q6-10 0-18', '#4a3a28', 3))}
      ${room(604, 120, 182, 126, '#cfe7f2', win(626, 140, 46, 46, '#fdf3cf') + R(690, 170, 82, 66, '#b27a4c', 3) + R(690, 200, 82, 4, '#8d5c36') + [['#e8604c', 698], ['#ffd257', 714], ['#5b8def', 730], ['#69b56b', 746]].map(([c, x]) => R(x, 174, 12, 26, c)).join('') + kid(660, 236, '#f2c29b', '#9a5a2c', '#5b8def'))}
      ${room(414, 254, 182, 126, '#f6cfc4', R(430, 316, 96, 10, '#8d5c36', 3) + R(438, 326, 6, 44, '#8d5c36') + R(512, 326, 6, 44, '#8d5c36') + R(446, 296, 22, 20, '#fff', 3) + R(484, 300, 26, 16, '#ffc83d', 3) + kid(560, 370, '#8d5c41', '#1f1714', '#69b56b') + win(452, 266, 44, 24, '#9fcbe0'))}
      ${room(604, 254, 182, 126, '#e6dcf5', win(700, 270, 60, 50, '#9fcbe0') + P('M622 370v-30q0-12 12-12h56q12 0 12 12v30z', '#d98a3c') + R(616, 344, 92, 16, '#e79c50', 7) + P('M640 344q-4-22 14-24l2-9 8 7 9-7 1 12q8 8 2 21z', '#2b2622') + L('M676 340q14-2 12-18', '#2b2622', 5) + C(657, 324, 2, '#ffd257') + C(667, 324, 2, '#ffd257'))}
      ${room(414, 388, 182, 132, '#dcebc2', R(432, 424, 70, 86, '#b08a55', 3) + R(438, 430, 58, 74, '#c59f69', 3) + C(488, 468, 4, '#5f4527') + [[520, 480, 56], [526, 450, 44]].map(([x, y, w]) => R(x, y, w, 30, '#d9a25f', 2) + R(x + w / 2 - 4, y, 8, 30, '#f3d9a8')).join(''))}
      ${room(604, 388, 182, 132, '#ffdfb0', win(624, 408, 44, 44, '#9fcbe0') + kid(700, 510, '#e8b48f', '#cfcfcf', '#606a12') + R(730, 476, 40, 34, '#a34f35', 3) + P('M750 476q-26-10-18-38 20 8 18 38zM750 476q22-6 24-36-24 6-24 36z', '#5a9c46'))}
      ${R(596, 112, 8, 412, '#6b5a3a')}${R(404, 246, 392, 8, '#6b5a3a')}${R(404, 380, 392, 8, '#6b5a3a')}
      ${E(600, 566, 190, 10, '#3c5a1c', 'opacity=".35"')}${kid(534, 562, '#f2c29b', '#5a3420', '#fff')}${R(560, 516, 58, 44, '#d9a25f', 3)}${R(585, 516, 8, 44, '#f3d9a8')}${P('M640 562v-24q0-12 14-12h40q12 0 12 12v24h-9v-16h-38v16z', '#c98a4b')}${C(712, 526, 13, '#c98a4b')}${P('M704 518l-6 16 10-2zM722 520l12 6-12 6z', '#8d5c36')}${C(715, 523, 2.2, '#2b1f1a')}${L('M640 534q-14-4-12-18', '#c98a4b', 6)}`; },

    /* 10 on stage */
    10: k => { const beam = (x, a, b, c) => P(`M${x} 60L${a} 470H${b}z`, c, 'opacity=".22"'), head = (x, y, s, c) => at(x, y, s, C(0, -34, 17, c) + P('M-32 40v-26q0-26 26-26h12q26 0 26 26v26z', c));
      return `<defs>${grad(k + 'a', '#3b0f52', '#b5359f')}${grad(k + 'b', '#7d1f8c', '#4a1259')}</defs>
      ${R(0, 0, 1200, 600, `url(#${k}a)`)}${[[200, 120], [260, 220], [120, 280], [960, 200], [1040, 120], [1110, 280], [330, 160], [880, 130]].map(([x, y], i) => C(x, y, 10 + i % 3 * 8, ['#ffd257', '#ff8fd0', '#8fd8ff'][i % 3], 'opacity=".22"')).join('')}
      ${R(330, 70, 540, 390, '#2a0a3d', 12)}${R(346, 86, 508, 358, '#4b1661', 6)}${C(600, 250, 130, '#8d2a9b')}${C(600, 250, 98, '#c14bb8')}${C(600, 250, 64, '#ffb84d')}
      ${beam(400, 330, 520, '#ffe9a8')}${beam(600, 500, 700, '#fff')}${beam(800, 690, 880, '#8fd8ff')}
      ${R(300, 36, 600, 26, '#1b0628', 6)}${Array.from({ length: 12 }, (_, i) => L(`M${312 + i * 50} 38l24 22 24-22`, '#5d2a72', 3)).join('')}${[400, 500, 600, 700, 800].map((x, i) => P(`M${x - 14} 60h28l8 24h-44z`, '#1b0628') + E(x, 84, 20, 6, ['#ffe9a8', '#ff8fd0', '#fff', '#ffd257', '#8fd8ff'][i])).join('')}
      ${R(250, 452, 700, 30, '#6e1f7f', 4)}${R(250, 474, 700, 70, `url(#${k}b)`)}${Array.from({ length: 14 }, (_, i) => C(275 + i * 50, 492, 6, '#ffd257')).join('')}
      ${[[262, 330], [868, 330]].map(([x, y]) => R(x, y, 70, 122, '#1b0628', 6) + C(x + 35, y + 34, 20, '#5d2a72') + C(x + 35, y + 34, 9, '#1b0628') + C(x + 35, y + 86, 25, '#5d2a72') + C(x + 35, y + 86, 11, '#1b0628')).join('')}
      ${C(766, 418, 36, '#fff')}${C(766, 418, 29, '#e8604c')}${E(712, 396, 28, 8, '#ffd257')}${L('M712 396v56', '#e9d7f2', 4)}${E(822, 388, 26, 7, '#ffd257')}${L('M822 388v64', '#e9d7f2', 4)}${R(730, 370, 32, 24, '#fff', 4)}${R(774, 370, 32, 24, '#fff', 4)}${P('M746 372v-26q0-20 20-20t20 20v26z', '#69c5b4')}${C(766, 306, 18, '#8d5c41')}${P('M747 304q0-20 19-20t19 20q-9-8-19-8t-19 8z', '#1f1714')}${L('M748 350l-26 34M784 350l28 28', '#8d5c41', 8)}
      ${P('M420 452l8-60h-6v-34q0-22 22-22h16q22 0 22 22v34h-6l8 60h-22l-8-48-10 48z', '#2f4a8a')}${P('M422 392v-34q0-22 22-22h16q22 0 22 22v34z', '#ffd257')}${C(452, 314, 19, '#f2c29b')}${P('M432 312q-2-22 20-22t20 22q-6-10-20-10t-20 10z', '#c9702e')}${L('M390 398l100-44', '#8d4a24', 9)}${P('M384 418q-22-10-10-30 12-14 26-4 12-10 22 4 8 24-14 30-12 8-24 0z', '#e8604c')}${L('M426 352l-20 40M480 352l-6 16', '#f2c29b', 8)}
      ${P('M570 452l14-70q-8-50 16-50t16 50l14 70z', '#fff')}${P('M578 412q22 12 44 0l8 40h-60z', '#ffd9f3')}${C(600, 306, 21, '#c98d68')}${P('M578 314q-6-32 22-32t22 32l6 32q-16 0-16-26-14 2-24-8-4 26-16 34z', '#2b1410')}${L('M588 344l-44-46', '#c98d68', 9)}${L('M612 346l22-14-12-16', '#c98d68', 9)}${R(616, 304, 9, 20, '#1b0628', 4, 'transform="rotate(-28 620 314)"')}${C(614, 304, 7, '#d8c8e2')}
      ${[[500, 210], [690, 200], [540, 160], [660, 262]].map(([x, y], i) => at(x, y, .9, `${E(0, 0, 9, 7, '#ffd257')}${L('M8 0v-34' + (i % 2 ? 'l16 6' : ''), '#ffd257', 4)}`)).join('')}
      ${[40, 130, 215, 310, 395, 480, 570, 655, 745, 835, 920, 1010, 1095, 1175].map((x, i) => head(x, 572 + (i % 3) * 8, 1.15, ['#2a0a3d', '#35104c', '#200730'][i % 3])).join('')}${[[180, 540], [360, 536], [520, 548], [700, 538], [880, 540], [1050, 536]].map(([x, y]) => L(`M${x} ${y + 40}v-52`, '#200730', 14) + C(x, y - 16, 10, '#200730')).join('')}${R(688, 496, 24, 40, '#1b0628', 4)}${R(691, 500, 18, 30, '#ffb3ea', 2)}`; },

    /* 11 the big clock over the lake */
    11: k => { const t = (x, y, s, a, b, extra = '') => tree(x, y, s, a, b) + extra;
      return `<defs>${grad(k + 'a', '#22307a', '#f3a88f')}${grad(k + 'b', '#5a78c9', '#263b86')}</defs>
      ${R(0, 0, 1200, 600, `url(#${k}a)`)}${[[90, 70], [200, 130], [320, 60], [420, 120], [820, 80], [930, 140], [1040, 60], [1130, 120], [260, 200], [980, 220]].map(([x, y], i) => C(x, y, 2 + i % 2, '#fff', 'opacity=".9"')).join('')}${cloud(230, 170, .9, '#f7c4c4', .5)}${cloud(990, 180, .9, '#f7c4c4', .5)}
      ${P('M0 400l160-130 130 90 150-130 160 100 150-90 160 130 130-90 160 120v80H0z', '#6d6fb4')}${P('M0 420q300-70 600-20t600-20v60H0z', '#3d4d97')}
      ${C(600, 200, 158, '#16225a')}${C(600, 200, 148, '#ffc83d')}${C(600, 200, 132, '#fffaf0')}${Array.from({ length: 12 }, (_, i) => `<g transform="rotate(${i * 30} 600 200)">${R(i % 3 ? 597 : 595, 76, i % 3 ? 6 : 10, i % 3 ? 14 : 24, '#2d479f', 3)}</g>`).join('')}
      ${P('M600 200L600 92A108 108 0 0 1 693.5 254z', '#dfe6ff')}${L('M600 200V108', '#1f3479', 9)}${L('M600 200l62 36', '#1f3479', 12)}${L('M600 200l-40 88', '#e8604c', 4)}${C(600, 200, 12, '#e8604c')}${C(600, 200, 5, '#fff')}
      ${P('M0 428h1200v172H0z', `url(#${k}b)`)}${E(600, 452, 150, 12, '#ffd98a', 'opacity=".45"')}${[[520, 476, 160], [560, 496, 90], [240, 470, 120], [840, 480, 140], [120, 540, 110], [960, 552, 150], [440, 580, 130]].map(([x, y, w]) => R(x, y, w, 4, '#fff', 2, 'opacity=".35"')).join('')}
      ${P('M0 418q180-30 380 8l-40 22H0z', '#3f7d5c')}${P('M1200 414q-190-26-390 12l40 22h350z', '#8d5f3c')}
      ${t(330, 432, .95, '#ff9cc2', '#ee7aab')}${t(236, 436, 1.15, '#69b56b', '#4f9a55')}${t(866, 432, .95, '#f59a3c', '#dd7a26')}${at(962, 436, 1.15, P('M-6 0c2-26 1-46-2-66h16c-3 22-3 42 0 66z', '#5b4232') + L('M0-60l-30-42M0-60l28-48M2-64v-62M-16-84l-22-6M14-86l24-8M2-100l-14-20M2-104l14-18', '#5b4232', 6) + C(-30, -104, 7, '#fff') + C(28, -110, 7, '#fff') + C(2, -128, 7, '#fff') + E(4, 0, 40, 7, '#fff'))}
      ${E(600, 556, 200, 10, '#14235c', 'opacity=".45"')}${P('M420 516q180 44 360 0-14 46-70 46H490q-56 0-70-46z', '#e8604c')}${P('M420 516q180 44 360 0l-4 12q-176 40-352 0z', '#ffc83d')}
      ${P('M520 528v-34q0-20 20-20h12q20 0 20 20v38z', '#69c5b4')}${C(546, 454, 18, '#c98d68')}${P('M527 454q0-20 19-20t19 20q-9-8-19-8t-19 8z', '#2b1410')}
      ${P('M640 532v-38q0-20 20-20h12q20 0 20 20v34z', '#fff')}${C(666, 454, 18, '#f2c29b')}${P('M646 460q-4-28 20-28t20 28l4 20q-12-2-10-22-14 0-22-8-4 10-12 10z', '#8a4a26')}
      ${L('M566 496l28 10M486 546l126-60', '#2b1f1a', 6)}${E(478, 550, 20, 8, '#ffc83d', 'transform="rotate(-25 478 550)"')}${L('M646 496l-20 14', '#f2c29b', 7)}`; },

    /* 12 a village festival: maypole, dancers from two countries */
    12: k => { const fw = (x, w, h, wall, beam, roof) => `${R(x, 440 - h, w, h, wall)}${P(`M${x - 16} ${440 - h}l${w / 2 + 16}-86 ${w / 2 + 16} 86z`, roof)}${L(`M${x} ${440 - h / 2}h${w}M${x + 5} ${440 - h}v${h}M${x + w - 5} ${440 - h}v${h}M${x + w / 2} ${440 - h}v${h}M${x} ${440 - h}l${w / 2} ${h / 2}M${x + w} ${440 - h}l${-w / 2} ${h / 2}`, beam, 8)}${R(x + w * .16, 440 - h * .4, w * .2, h * .24, '#ffe08a', 3)}${R(x + w * .64, 440 - h * .4, w * .2, h * .24, '#ffe08a', 3)}${E(x + w * .26, 440 - h * .13, w * .14, 7, '#ff7a6b')}${E(x + w * .74, 440 - h * .13, w * .14, 7, '#ff7a6b')}`;
      const lamp = (x, y, c) => L(`M${x} ${y - 14}v8`, '#7a3d1c', 2) + E(x, y + 8, 15, 17, c) + L(`M${x - 8} ${y - 6}q-5 14 0 28M${x + 8} ${y - 6}q5 14 0 28`, '#fff', 1.5, 'opacity=".5"');
      return `<defs>${grad(k + 'a', '#ffb56b', '#ffe9c9')}</defs>${R(0, 0, 1200, 600, `url(#${k}a)`)}${C(842, 128, 52, '#fff3d6')}${cloud(270, 116, 1, '#fff', .8)}${cloud(980, 92, .9, '#fff', .8)}
      ${P('M0 350q180-90 360-30t380-20 460-10v160H0z', '#e9a36a')}${P('M0 400q300-60 600-10t600-14v80H0z', '#a9b665')}
      ${fw(120, 190, 150, '#fff6e6', '#8c4b27', '#c4562f')}${fw(330, 150, 126, '#ffe3c2', '#7a3d1c', '#a8452a')}${fw(730, 150, 126, '#fff6e6', '#8c4b27', '#c4562f')}${fw(900, 190, 150, '#ffe3c2', '#7a3d1c', '#a8452a')}
      ${P('M0 436h1200v164H0z', '#d98f56')}${P('M0 436h1200v14H0z', '#c67b45')}${E(600, 528, 300, 40, '#e7a873')}
      ${Array.from({ length: 11 }, (_, i) => P(`M592 ${476 - i * 38}l16-14v19l-16 14z`, '#2f6fd1')).join('') && `${R(592, 60, 16, 452, '#fff')}${Array.from({ length: 11 }, (_, i) => P(`M592 ${500 - i * 40}l16-16v18l-16 16z`, '#3b7fd9')).join('')}`}
      ${E(600, 126, 74, 14, '#3f7d3f')}${E(600, 121, 58, 8, '#ffb56b')}${[-62, -34, 0, 34, 62].map((d, i) => C(600 + d, 132 - Math.abs(d) * .08, 7, ['#e8432e', '#ffc83d', '#fff', '#ffc83d', '#e8432e'][i])).join('')}
      ${P('M600 14l26 52h-52z', '#3f7d3f')}${P('M600 34l34 48h-68z', '#4f9a4f')}
      ${L('M538 130Q470 250 452 372M568 136Q530 260 522 380M632 136Q670 260 678 380M662 130Q730 250 748 372', '#fff', 0)}${L('M540 132q-26 90-6 150', '#e8432e', 6)}${L('M566 138q-16 70 4 120', '#ffc83d', 6)}${L('M634 138q16 70-4 120', '#2e9e8f', 6)}${L('M660 132q26 90 6 150', '#e8432e', 6)}
      ${L('M0 170Q150 262 300 214T592 176', '#7a3d1c', 3)}${L('M1200 170Q1050 262 900 214T608 176', '#7a3d1c', 3)}
      ${lamp(400, 214, '#e8432e')}${lamp(480, 204, '#ffc83d')}${lamp(316, 226, '#2e9e8f')}${lamp(230, 240, '#ffc83d')}${lamp(130, 240, '#e8432e')}${lamp(720, 204, '#2e9e8f')}${lamp(800, 214, '#e8432e')}${lamp(884, 226, '#ffc83d')}${lamp(970, 240, '#2e9e8f')}${lamp(1070, 240, '#ffc83d')}
      ${E(490, 556, 56, 9, '#b56a38', 'opacity=".5"')}${E(710, 556, 56, 9, '#b56a38', 'opacity=".5"')}
      ${L('M478 552v-46M504 552v-46', '#40424f', 15)}${P('M462 512v-72q0-22 22-22h14q22 0 22 22v72z', '#2f6fd1')}${P('M480 418h22l-11 26z', '#fff')}${L('M516 440l58-20', '#2f6fd1', 14)}${L('M466 440l-26 40', '#2f6fd1', 14)}${C(576, 419, 8, '#c98d68')}${C(439, 484, 8, '#c98d68')}${C(491, 392, 25, '#c98d68')}${P('M465 392q0-30 26-30t26 30q-10-10-26-10t-26 10z', '#2b1410')}${P('M466 376l8-34q18-10 34 2l10 32q-26-12-52 0z', '#e8432e')}${L('M474 356l8 8 8-9 8 9 8-7', '#ffc83d', 3)}
      ${L('M700 552v-26M722 552v-26', '#f2c29b', 11)}${P('M682 536l14-66h30l16 66q-30 12-60 0z', '#2e9e8f')}${P('M698 536l5-58h16l7 58q-14 5-28 0z', '#fff')}${P('M692 474v-34q0-20 18-20h4q18 0 18 20v34z', '#7a2338')}${P('M700 420h22v16q-11 8-22 0z', '#fff')}${L('M696 438l-66-18', '#f2c29b', 11)}${L('M730 438l28 38', '#f2c29b', 11)}${C(711, 394, 25, '#f2c29b')}${P('M685 398q-2-34 26-34t26 34q-8-16-26-18-18 2-26 18z', '#d8923a')}${L('M688 380q22-14 46 0', '#d8923a', 9)}${[694, 711, 728].map((x, i) => C(x, 372 + (i === 1 ? -4 : 0), 5, '#fff')).join('')}
      ${[[483, 394], [499, 394], [703, 397], [719, 397]].map(([x, y]) => C(x, y, 2.6, '#2b1410')).join('')}${L('M484 403q7 7 14 0M704 406q7 7 14 0', '#7a2338', 2.6)}`; },

    /* 14 the extra chapter: pharmacy, clothes shop and hotel on one street, rain on the left, sun on the right */
    14: k => { const win = (x, y, w, h) => R(x, y, w, h, '#fff', 4) + R(x + 5, y + 5, w - 10, h - 10, '#ffe7a8', 2), shirt = (x, y, c) => P(`M${x - 24} ${y}l14-8q10 8 20 0l14 8 8 22-14 5v35h-36v-35l-14-5z`, c);
      return `<defs>${grad(k + 'a', '#8fb4d6', '#ffe3bf', 1)}${grad(k + 'b', '#6b7f94', '#55687c')}</defs>${R(0, 0, 1200, 600, `url(#${k}a)`)}${C(1010, 118, 56, '#ffd75e')}${C(1010, 118, 88, '#ffd75e', 'opacity=".3"')}${cloud(200, 120, 1.5, '#e8eff6', 1)}${cloud(350, 88, 1.1, '#dfe8f1', 1)}
      ${[90, 130, 170, 215, 260, 300, 345, 390].map((x, i) => L(`M${x} ${166 + i % 3 * 18}l-10 30`, '#fff', 4, 'opacity=".75"')).join('')}
      ${P('M0 470V330h110v-50h90v60h90v130zM910 470V310h120v-40h80v70h90v130z', '#a9bccd')}
      ${R(306, 190, 190, 290, '#fff6e6')}${R(306, 176, 190, 20, '#c9574a')}${[322, 382, 442].map(x => win(x, 202, 40, 42)).join('')}${R(306, 252, 190, 38, '#c3282d')}${C(338, 271, 13, '#fff')}${P('M334 261h8v6h6v8h-6v6h-8v-6h-6v-8h6z', '#c3282d')}<text x="358" y="279" font-family="Gabarito,Arial,sans-serif" font-weight="700" font-size="22" fill="#fff">Apotheke</text>${R(320, 346, 92, 100, '#cfe6ee', 4)}${[[332, 402, 16, '#2e9e8f'], [354, 392, 18, '#fff'], [380, 406, 20, '#ffc83d']].map(([x, y, w, c]) => R(x, y, w, 446 - y, c, 3)).join('')}${R(428, 346, 54, 134, '#7a2a2a', 4)}${C(472, 416, 4, '#ffd75e')}
      ${R(508, 150, 210, 330, '#f3c6a5')}${P('M500 156l113-70 113 70z', '#8c4b52')}${[528, 592, 656].map(x => win(x, 180, 42, 56)).join('')}${P('M508 270h210l14 40H494z', '#fff')}${[0, 1, 2, 3].map(i => P(`M${520 + i * 56} 270h26l${2 + i * 2} 40h-30z`, '#3f7fb5')).join('')}${R(524, 322, 128, 128, '#fdf7ec', 4)}${L('M534 344h108', '#8a6a4a', 4)}${shirt(562, 360, '#e8604c')}${shirt(616, 360, '#2f6fd1')}${R(664, 322, 42, 158, '#5b3a45', 4)}${C(672, 404, 4, '#ffd75e')}
      ${R(730, 120, 180, 360, '#dfe7d3')}${R(722, 106, 196, 20, '#5c7a5a')}${[748, 800, 852].map(x => win(x, 146, 40, 48) + win(x, 212, 40, 48)).join('')}${R(748, 280, 144, 38, '#2f4a3c', 6)}<text x="820" y="308" text-anchor="middle" font-family="Gabarito,Arial,sans-serif" font-weight="800" font-size="27" letter-spacing="3" fill="#ffd75e">HOTEL</text>${P('M770 480V360q0-20 20-20h60q20 0 20 20v120z', '#7b5a3c')}${R(782, 354, 34, 126, '#cfe6ee', 3)}${R(824, 354, 34, 126, '#cfe6ee', 3)}
      ${R(0, 470, 1200, 130, `url(#${k}b)`)}${R(0, 470, 1200, 20, '#cdd6de')}${[110, 330, 550, 770, 990].map(x => R(x, 540, 110, 9, '#fff', 4, 'opacity=".6"')).join('')}
      ${R(930, 414, 54, 62, '#ffc83d', 6)}${R(930, 404, 54, 18, '#e8ab1c', 6)}${R(940, 428, 34, 6, '#4a3500', 3)}${P('M946 444h22v14h-22zM946 444l11 8 11-8', '#fff')}
      ${L('M452 520v-34M470 520v-34', '#2b3a55', 11)}${P('M438 490v-46q0-18 18-18h10q18 0 18 18v46z', '#e8604c')}${C(461, 404, 19, '#c98d68')}${P('M442 406q-2-24 19-24t19 24q-8-10-19-10t-19 10z', '#2b1410')}${L('M480 446l18-26', '#e8604c', 10)}${L('M500 440V350', '#5b3a45', 4)}${P('M436 354q8-54 64-58 56 4 64 58-11-12-22 0-10-12-21 0-10-12-21 0-11-12-22 0-10-12-21 0-10-12-21 0z', '#ffc83d')}
      ${L('M696 520v-34M714 520v-34', '#40424f', 11)}${P('M682 490v-46q0-18 18-18h10q18 0 18 18v46z', '#2e9e8f')}${C(705, 404, 19, '#f2c29b')}${P('M686 410q-4-30 19-30t19 30l3 16q-10-2-8-18-14 0-22-8-3 8-11 10z', '#8a4a26')}${L('M726 446l12 34', '#2e9e8f', 10)}${R(728, 484, 44, 36, '#b5476b', 6)}${L('M740 484v-8h20v8', '#7a2a48', 4)}
      ${[[455, 405], [468, 405], [699, 406], [712, 406]].map(([x, y]) => C(x, y, 2.3, '#2b1410')).join('')}${L('M456 412q5 5 11 0M700 413q5 5 11 0', '#7a2338', 2.3)}`; },
    /* landscape: login, start and chapters that are not open yet */
    /* 13 the summit: A2 reached, the next mountain is B1 */
    13: k => `<defs>${grad(k + 'a', '#16323f', '#f7b267')}${grad(k + 'b', '#2f7d74', '#174a4a')}</defs>${R(0, 0, 1200, 600, `url(#${k}a)`)}
      ${C(780, 300, 78, '#ffe08a')}${C(780, 300, 116, '#ffe08a', 'opacity=".28"')}${cloud(300, 150, 1.1, '#fff', .35)}${cloud(980, 130, 1, '#fff', .35)}
      ${P('M640 470L900 190l70 62 60-40 230 250v60H640z', '#5a8a94')}${P('M900 190l70 62-26 34-24-22-30 34-34-22-30 30z', '#fff')}${L('M900 190v-54', '#fff', 5)}${P('M902 136h50l-12 15 12 15h-50z', '#fff')}
      ${P('M0 480l170-170 130 110 120-90 180 170z', '#3f6f7a')}${P('M150 600L560 196q26-22 54 0l440 404z', `url(#${k}b)`)}${P('M560 196q26-22 54 0l70 64-34 30-30-26-36 40-34-34-40 34-22-36z', '#fff')}
      ${L('M330 600q190-40 210-96t-50-80 90-70 20-60', '#ffe9b8', 9, 'stroke-dasharray="2 20"')}
      ${L('M604 186V44', '#6b4a35', 8)}${P('M608 46h128l-26 36 26 36H608z', '#ffc83d')}<text x="632" y="97" font-family="Gabarito,Arial,sans-serif" font-weight="800" font-size="44" fill="#382800">${window.LEVEL === 'B1' ? 'B1' : 'A2'}</text>
      ${L('M548 190v22M566 190v22', '#2b3a55', 9)}${P('M540 192v-34q0-14 14-14h6q14 0 14 14v34z', '#e8604c')}${C(557, 128, 15, '#c98d68')}${P('M542 128q0-17 15-17t15 17q-7-6-15-6t-15 6z', '#2b1410')}${L('M572 154l28-22', '#e8604c', 9)}${L('M542 156l-24-28', '#e8604c', 9)}
      ${L('M650 206v18M666 206v18', '#2b3a55', 9)}${P('M642 208v-34q0-14 14-14h5q14 0 14 14v34z', '#69c5b4')}${C(659, 144, 15, '#f2c29b')}${P('M643 150q-4-24 16-24t17 24l2 14q-9-1-7-16-12 0-18-7-3 8-10 9z', '#8a4a26')}${L('M644 170l-34-26', '#69c5b4', 9)}${L('M674 172l26-30', '#69c5b4', 9)}
      ${[60, 130, 210, 960, 1050, 1130].map((x, i) => pine(x, 604, 1 + (i % 3) * .2, '#1f5a50', '#174640')).join('')}${[[480, 90], [700, 60], [430, 60], [820, 96], [520, 40]].map(([x, y], i) => C(x, y, 3 + i % 2, '#fff', 'opacity=".8"')).join('')}`,
    0: k => `<defs>${grad(k + 'a', '#9fd8ef', '#fdf3d3')}${grad(k + 'b', '#6fc3c9', '#a9e0d6')}${grad(k + 'c', '#8ccb62', '#5fa345')}</defs>
      ${R(0, 0, 1200, 600, `url(#${k}a)`)}${C(780, 150, 52, '#fff8d6')}${C(780, 150, 86, '#fff8d6', 'opacity=".4"')}${cloud(300, 130, 1.2)}${cloud(1000, 110, 1, '#fff', .8)}${cloud(560, 90, .7, '#fff', .7)}
      ${P('M0 370l170-170 120 100 170-190 180 200 130-110 140 120 120-90 170 140v230H0z', '#a4cfdc')}${P('M460 110l180 200h-90l-70-90-60 60z', '#86b8c9')}${P('M460 110l44 49-24 24-18-18-26 24-14-26z', '#fff')}${P('M170 200l32 27-24 16-16-12-20 14-8-9z', '#fff')}${P('M770 200l28 24-20 14-16-12-20 8z', '#fff')}
      ${P('M0 380q220-70 460-20t740-40v120H0z', '#8bbf7f')}${[40, 100, 160, 220, 960, 1020, 1080, 1140].map((x, i) => pine(x, 384 - (i % 3) * 10, .62 + (i % 2) * .14, '#4f8f5f', '#3d7750')).join('')}
      ${P('M260 392h700q60 40-20 70T560 476 250 450q-50-30 10-58z', `url(#${k}b)`)}${[[420, 420, 120], [600, 440, 160], [760, 414, 90]].map(([x, y, w]) => R(x, y, w, 4, '#fff', 2, 'opacity=".55"')).join('')}
      ${at(700, 392, .62, house(-190, 0, 110, 90, '#fff3d6', '#ecd9b0', '#c25a3c', '#9d452c') + house(-80, 0, 100, 110, '#f6cf8a', '#e2b668', '#a84d35', '#873a28') + P('M36 0v-190l30-56 30 56V0z', '#fffaf0') + P('M36 0v-190l30-56V0z', '#ecdfc6') + P('M28-184l38-76 38 76z', '#3e8a72') + P('M28-184l38-76v76z', '#2e6d5a') + house(110, 0, 116, 84, '#fbe9e0', '#ebcfc1', '#c25a3c', '#9d452c'))}
      ${at(470, 430, 1, P('M-34 0h68l-12 16h-44z', '#b0532f') + P('M-2-4v-60l34 50z', '#fff') + P('M-6-8v-44l-22 40z', '#ffe3a3') + R(-4, -66, 3, 68, '#6b4a35'))}
      ${P('M0 460q260-40 560 4t640-24v160H0z', `url(#${k}c)`)}${P('M700 600q-20-50-120-66t-70-40 90-40l10 4q-60 18-40 34t110 34 130 74z', '#fbeecb')}
      ${tree(150, 520, 1.8, '#5da04b', '#48873b')}${tree(1050, 526, 1.9, '#5da04b', '#48873b')}${tree(290, 500, 1, '#7fb95a', '#66a045')}${pine(930, 520, 1.1, '#3f8454', '#316c45')}
      ${[[360, 540], [420, 566], [860, 556], [800, 540], [250, 572], [980, 580]].map(([x, y], i) => L(`M${x} ${y + 12}v-14`, '#3f7a34', 3) + C(x, y - 6, 7, ['#fff', '#f6c53d', '#e8604c'][i % 3])).join('')}`
  };
  if (window.ART1) Object.assign(SC, window.ART1({ grad, R, C, E, P, L, at, cloud, tree, pine, win, house, flag, bunting })); // the chapters of B1 (b1/art.js)
  window.SCENE = n => `<svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${(SC[n] || SC[0])('s' + (++uid))}</svg>`;

  /* spot drawings for the seven steps: 96 x 96, coloured by the chapter (c = strong, t = tint) */
  const c = 'var(--spot)', d = 'var(--spotd)', y = '#ffc83d', w = '#fff', i = 'var(--spoti)', x = 'var(--spotx)'; // i = lines on white paper, x = writing on c and d: dark in dark mode too
  const SP = {
    woerter: `${R(20, 22, 46, 58, d, 9, 'transform="rotate(-12 43 51)"')}${R(32, 18, 48, 60, w, 9, 'transform="rotate(8 56 48)"')}<g transform="rotate(8 56 48)">${R(40, 28, 32, 24, c, 5)}${C(56, 40, 7, y)}${R(42, 60, 28, 5, i, 2.5, 'opacity=".55"')}${R(42, 68, 18, 5, i, 2.5, 'opacity=".3"')}</g>`,
    grammatik: `${R(14, 54, 32, 28, d, 6)}${R(50, 54, 32, 28, c, 6)}${R(32, 22, 32, 28, y, 6)}${R(14, 54, 32, 7, w, 3, 'opacity=".25"')}${R(50, 54, 32, 7, w, 3, 'opacity=".3"')}${R(32, 22, 32, 7, w, 3, 'opacity=".5"')}<text x="48" y="44" text-anchor="middle" font-family="Gabarito,sans-serif" font-weight="700" font-size="14" fill="#5a3d00">der</text><text x="30" y="75" text-anchor="middle" font-family="Gabarito,sans-serif" font-weight="700" font-size="14" fill="${x}">die</text><text x="66" y="75" text-anchor="middle" font-family="Gabarito,sans-serif" font-weight="700" font-size="14" fill="${x}">das</text>`,
    hoeren: `${L('M22 58V46a26 26 0 0 1 52 0v12', d, 8)}${R(12, 50, 20, 30, c, 9)}${R(64, 50, 20, 30, c, 9)}${R(26, 54, 8, 22, y, 4)}${R(62, 54, 8, 22, y, 4)}${L('M44 60v10M52 56v18', d, 5)}`,
    lesen: `${P('M48 28q-14-10-36-8v50q22-2 36 8z', w)}${P('M48 28q14-10 36-8v50q-22-2-36 8z', w)}${P('M48 28q-14-10-36-8v50q22-2 36 8z', i, 'opacity=".14"')}${L('M12 20q22-2 36 8 14-10 36-8M12 70q22-2 36 8 14-10 36-8', c, 6)}${L('M20 34q12 0 20 5M20 46q12 0 20 5M56 39q8-5 20-5M56 51q8-5 20-5', i, 4, 'opacity=".55"')}${P('M66 18v26l6-6 6 6V17z', y)}`,
    schreiben: `${R(16, 18, 50, 62, w, 7)}${L('M26 34h28M26 46h22M26 58h14', i, 4, 'opacity=".5"')}<g transform="rotate(40 64 50)">${R(57, 14, 14, 50, y, 3)}${R(57, 14, 5, 50, '#e0a21b', 2)}${R(57, 10, 14, 10, c, 3)}${P('M57 64h14l-7 14z', '#f6dcb4')}${P('M61.500 73h5L64 78z', i)}</g>`,
    sprechen: `${P('M14 20h42q8 0 8 8v20q0 8-8 8H34L20 68V56h-6q-8 0-8-8V28q0-8 8-8z', c)}${P('M50 42h30q8 0 8 8v16q0 8-8 8h-4v12L64 74H50q-8 0-8-8V50q0-8 8-8z', y)}${[20, 34, 48].map(v => C(v, 38, 4, x)).join('')}${L('M54 54h22M54 63h14', '#7a5300', 4)}`,
    test: `${P('M30 14h14l8 30-14 6zM66 14H52l-8 30 14 6z', d)}${C(48, 60, 25, y)}${C(48, 60, 18, '#fff', 'opacity=".45"')}${L('M39 60l7 7 12-14', i, 6)}`,
    buch: `${R(18, 22, 60, 54, d, 8)}${R(24, 28, 48, 26, w, 4)}${C(38, 41, 7, c)}${C(58, 41, 7, c)}${C(38, 41, 2.5, w)}${C(58, 41, 2.5, w)}${R(30, 60, 36, 10, y, 4)}`,
    notizen: `${R(20, 14, 56, 68, w, 7)}${R(20, 14, 12, 68, c, 5)}${L('M42 32h24M42 44h24M42 56h16', i, 4, 'opacity=".5"')}`,
    ueberblick: `${P('M12 26l24-8 24 8 24-8v52l-24 8-24-8-24 8z', w)}${P('M36 18l24 8v52l-24-8z', c, 'opacity=".35"')}${L('M20 60q14-20 28-10t26-14', i, 4, 'stroke-dasharray="1 9"')}${P('M66 22a11 11 0 0 1 11 11q0 8-11 18-11-10-11-18a11 11 0 0 1 11-11z', y)}${C(66, 33, 4, i)}`,
    fehler: `${C(46, 50, 32, w)}${C(46, 50, 32, c, 'opacity=".25"')}${C(46, 50, 21, w)}${C(46, 50, 11, c)}${L('M46 50L74 22', i, 5)}${P('M70 14l4 9 9 4-9 7-8-8z', y)}`,
    gear: `<g fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"><path d="M18 28h60M18 48h60M18 68h60"/></g>${C(60, 28, 10, y)}${C(34, 48, 10, y)}${C(66, 68, 10, y)}`,
    cup: `<path d="M28 26H16c0 16 6 23 17 25M68 26h12c0 16-6 23-17 25" fill="none" stroke="${y}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M26 16h44v22c0 14-9 23-22 23S26 52 26 38z" fill="${y}"/><path d="M42 58h12v14H42z" fill="${c}"/><path d="M32 71h32a4 4 0 0 1 4 4v7H28v-7a4 4 0 0 1 4-4z" fill="${c}"/><path d="M48 25l3.600 7.300 8 1.200-5.800 5.600 1.400 8-7.200-3.800-7.200 3.800 1.400-8-5.800-5.600 8-1.200z" fill="${w}"/>`,
    frage: `${R(14, 16, 68, 56, c, 18)}<path d="M36 68h22L44 86z" fill="${c}"/><path d="M38 38c0-14 21-14 21-1 0 9-11 8-11 17" fill="none" stroke="${y}" stroke-width="8" stroke-linecap="round"/>${C(48, 64, 5, y)}`,
    mix: `${R(12, 34, 34, 34, c, 9, 'transform="rotate(-10 29 51)"')}${R(46, 26, 38, 38, y, 10, 'transform="rotate(10 65 45)"')}<g transform="rotate(-10 29 51)">${C(22, 44, 3.500, x)}${C(36, 58, 3.500, x)}${C(29, 51, 3.500, x)}</g><g transform="rotate(10 65 45)">${C(56, 36, 4, i)}${C(74, 54, 4, i)}${C(56, 54, 4, i)}${C(74, 36, 4, i)}</g>`
  };
  window.SPOT = n => `<svg class="spot" viewBox="0 0 96 96" aria-hidden="true">${SP[n] || SP.ueberblick}</svg>`;

  /* small things along the route on the start page */
  const BITS = {
    tree: tree(50, 96, .62, 'var(--mt1)', 'var(--mt2)'), pines: pine(34, 96, .6, 'var(--mp1)', 'var(--mp2)') + pine(68, 96, .46, 'var(--mp1)', 'var(--mp2)'),
    house: at(50, 96, .62, house(-54, 0, 108, 66, '#fff3d6', '#ecd9b0', '#c25a3c', '#9d452c')),
    church: at(50, 96, .5, house(-66, 0, 84, 60, '#fff3d6', '#ecd9b0', '#c25a3c', '#9d452c') + P('M18 0v-120l22-42 22 42V0z', '#fffaf0') + P('M18 0v-120l22-42V0z', '#ecdfc6') + P('M10-114l30-60 30 60z', '#3e8a72') + P('M10-114l30-60v60z', '#2e6d5a')),
    lake: E(50, 80, 48, 15, '#8fd3da') + R(24, 76, 24, 3, '#fff', 1.500, 'opacity=".7"') + R(52, 84, 18, 3, '#fff', 1.500, 'opacity=".7"') + at(58, 74, .5, P('M-34 0h68l-12 16h-44z', '#b0532f') + P('M-2-4v-60l34 50z', '#fff') + P('M-6-8v-44l-22 40z', '#ffe3a3')),
    mill: P('M38 96l5-50h14l5 50z', '#fffaf0') + P('M38 96l5-50h6l-2 50z', '#ecdfc6') + P('M41 47q9-14 18 0z', '#c25a3c') + L('M50 48L26 30M50 48l18-24M50 48l24 18M50 48L32 72', '#8a6446', 4)
  };
  window.BIT = n => `<svg viewBox="0 0 100 100" aria-hidden="true">${BITS[n]}</svg>`;
}

;
/* app.js */
/* Deutsch zu zweit (A2 and B1): app logic. Chapters live in chapters/kNN.js as window.KAP[n]. */
{
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const KAP = window.KAP || {};
window.EN = Object.assign(window.EN || {}, {"Ergänze, wähle oder ordne. Einige Fragen sind Wiederholung.": "Fill in, choose or put in order. Some questions repeat older topics.", "Wortschatz": "Vocabulary", "Grammatik": "Grammar", "Hören": "Listening", "Lesen": "Reading", "Schreiben": "Writing", "Sprechen und Aussprache": "Speaking and pronunciation", "Aussprache": "Pronunciation", "Kapiteltest": "Chapter test", "Notizen": "Notes", "Lerne die Wörter in kleinen Portionen. Die App fragt sie später wieder ab, kurz bevor du sie vergisst.": "Learn the words in small portions. The app asks you again later, just before you would forget them.", "Lies die Regel und die Beispiele laut. Dann mach die Übung. Öffne eine Regel nach der anderen.": "Read the rule and the examples out loud. Then do the exercise. Open one rule after another.", "Lies den Text einmal ganz, ohne Wörterbuch. Dann beantworte die Fragen.": "Read the whole text once without a dictionary. Then answer the questions.", "Schreib einen kurzen Text. Nutze die Sätze rechts als Hilfe und lass ihn danach korrigieren.": "Write a short text. Use the sentences as help and get it corrected afterwards.", "So lernst du dieses Kapitel": "How to study this chapter", "Geh die Schritte der Reihe nach durch. Plane zwei bis drei Sitzungen: zuerst Wörter und Grammatik, dann Hören und Lesen, am Ende Schreiben, Sprechen und den Test.": "Go through the steps in order. Plan two or three sessions: first words and grammar, then listening and reading, finally writing, speaking and the test.", "Landeskunde": "Life in Germany", "Deine Schritte": "Your steps", "Das kannst du nach diesem Kapitel": "What you can do after this chapter", "Hake ab, was du schon sicher kannst. Ehrlich sein lohnt sich.": "Tick what you can already do confidently. Being honest pays off.", "Erst nur hören, dann die Fragen lesen, dann noch einmal hören. Das Transkript erst am Ende öffnen.": "First just listen, then read the questions, then listen again. Open the transcript only at the end.", "Richtig oder falsch? Oder wähle die richtige Antwort.": "True or false? Or choose the right answer.", "Hör den Satz und schreib ihn. Satzzeichen sind egal, Wörter und Umlaute nicht.": "Listen to the sentence and write it. Punctuation doesn't matter, words and umlauts do.", "Sprechen lernt man nur durch Sprechen. Macht die Partner-Aufgaben zusammen, laut, und tauscht danach die Rollen.": "You only learn to speak by speaking. Do the partner tasks together, out loud, then swap roles.", "Hör zu und sprich jeden Satz direkt nach.": "Listen and repeat each sentence straight away.", "Sprich 1 bis 2 Minuten. Stoppe die Zeit mit dem Handy.": "Speak for 1 to 2 minutes. Time yourself with your phone.", "Der Kapiteltest mischt alles: Wörter, Grammatik, Lesen. Ab 70 % ist das Kapitel bestanden. Mach ihn am Ende, ohne Hilfe.": "The chapter test mixes everything: words, grammar, reading. 70 % or more and you pass the chapter. Do it at the end, without help (English help is hidden here).", "„Korrektur-Prompt kopieren“ kopiert Aufgabe und Text. Füge ihn in Claude oder ChatGPT ein und du bekommst eine Korrektur mit Erklärungen.": "\"Copy correction prompt\" copies the task and your text. Paste it into Claude or ChatGPT to get a correction with explanations.", "Antippen fügt den Satz ein.": "Tap to insert the sentence.", "Nützliche Sätze": "Useful sentences", "Mustertext zeigen": "Show model text", "Beispiel-Dialog": "Example dialogue", "Beispiel-Fragen und Antworten": "Example questions and answers", "Beispiel": "Example", "Transkript": "Transcript", "Aufgaben": "Tasks", "Zungenbrecher": "Tongue twister", "Hör genau": "Listen carefully", "Welcher Laut?": "Which sound?", "Diktat": "Dictation", "Übung": "Exercise", "richtig": "true", "falsch": "false", "Wörter-Hilfe:": "Word help:", "Alles, was du im Kurs oder hier lernst. Wird automatisch gespeichert.": "Everything you learn in class or here. Saved automatically.", "Eigene Wörter kommen in deine Wiederholung.": "Your own words go into your review.", "Hör zu und sprich jeden Satz direkt nach. Mit dem Mikro prüft dein Browser, ob er dich versteht.": "Listen and repeat each sentence straight away. With the mic, your browser checks whether it understands you."});
/* English for the practice sentences: "question || answer" (chapters/satz.js) */
/* an ending like -te stays on one line */
/* the extra chapter brings its own word help */
if (window.K13) { for (const k in window.K13.hw) window.HOERW[k] = window.K13.hw[k].split('|').map(x => x.split('=')); }
/* two courses on one site, the page loads only one of them (index.html): A2 has the chapters 1 to 13 (the 13th is ours, the book has 12), B1 is our own course with the numbers 21 to 32, shown as 1 to 12 */
const LV = window.LEVEL === 'B1' ? 'B1' : 'A2', isB1 = LV === 'B1', NR = n => n > 20 ? n - 20 : +n, LAST = isB1 ? 32 : 12;
/* A2 without the Netzwerk book (Settings): Hören then works like in B1, with our own story and dialogues */
let NOBOOK = false, ASKBOOK = false; const ownWay = K => !!K.own || (NOBOOK && !isB1 && !K.extra);
if (isB1 && !Object.keys(KAP).length) { localStorage.setItem('a2:lv', 'A2'); location.reload(); } /* offline and never opened: back to A2 */
const KN = n => (window.KAP[n] || {}).extra ? 'Extra' : 'Kapitel ' + NR(n);
const NBH = h => typeof h === 'string' ? h.replace(/(^|[\s(+>„/])-(?=(?:<[^>]+>)?[a-zäöü]{1,4}(?![a-zäöüß]))/g, '$1\u2011') : h;
/* every grammar topic: its plain English name and its video */
for (const K of Object.values(KAP)) for (const g of K.grammar || []) { const G = window.GRAM[g.id]; if (G) { window.EN[g.title] = G.t; g.vid = G.v; } }
/* der Kunde, but den Kunden and dem Kunden: the word lists show this form */
const NFORM = { 'der Kunde / die Kundin': 'Kunden', 'der Bote / die Botin': 'Boten', 'der Werkstudent / die Werkstudentin': 'Werkstudenten', 'der Nachbar / die Nachbarin': 'Nachbarn', 'der Automat': 'Automaten', 'der Geldautomat': 'Geldautomaten', 'der Elefant': 'Elefanten', 'der Gedanke': 'Gedanken', 'der Vorname': 'Vornamen', 'der Familienname': 'Familiennamen' };
if (!isB1) for (const K of Object.values(KAP)) for (const v of K.vocab) if (NFORM[v.de]) v.n = NFORM[v.de];
for (const g of [...Object.values(KAP).map(K => K.aussprache), ...((window.BRIDGE || {}).topics || [])]) { const s = (window.SATZ || {})[g.id], G = window.GRAM[g.id]; window.EN[g.title] = G.t; g.vid = G.v; if (s) g.items.forEach((it, i) => { it.en = s[i]; }); }
/* the word count a text needs comes from its task */
for (const K of Object.values(KAP)) for (const x of K.schreiben || []) { const m = /\((\d+) bis (\d+) Wörter\)/.exec(x.task); if (m) { x.min = +m[1]; x.max = +m[2]; } }
for (const K of Object.values(KAP)) for (const g of K.grammar || []) { const s = (window.SATZ || {})[g.id]; if (s) [...g.items, ...g.more || []].forEach((it, i) => { it.en = s[i]; }); }
const enQ = it => (it.en || '').split('||')[0], enA = it => (it.en || '').split('||').pop();
const trk = t => (/^\d/.test(t) ? 'Track ' : '') + esc(t); // book audio: a track number, or the exercise it belongs to
const askEn = v => { const w = String(v.de).replace(/^(der|die|das|sich)\s+/, '').toLowerCase().slice(0, 5); return String(v.en).replace(/\s*\(([^)]*)\)/g, (m, x) => /[äöüß…→]/.test(x) || x.toLowerCase().includes(w) ? '' : m).replace(/:\s*es \S+$/, ''); };
/* A German text where every sentence opens its English under it. splitS cuts both texts into the same sentences (checked for all texts: tests/satz.js) */
const splitS = (t, de) => t.split('\n').flatMap((line, i) => { const out = i ? ['\n'] : []; let cur = ''; const W = line.split(/(?<=[.!?…]["“”’)]*)\s+/);
  W.forEach((w, j) => { cur += (cur ? ' ' : '') + w; const nx = W[j + 1]; if (nx && (/^[a-zäöü]/.test(nx) || (de ? /(^|[\s(])(z|Dr|Nr|ca|St|Std|Min|usw|bzw)\.$/.test(w) || /(^|\s)\d{1,2}\.$/.test(w) && !/^„/.test(nx) : /(^|[\s(])(Dr|Mr|Ms|Mrs|No|min|St)\.$/.test(w)) || /^[A-Z]\.$/.test(w) && /^\(/.test(nx))) return; out.push(cur); cur = ''; }); return out; });
/* What stands like a label at the start of a paragraph is bold: who speaks, the day, the floor, the headline. hd = every paragraph is a small notice with its own first words */
const LAB = /^(?:\d\. |[a-g]\) )?(?:[„“"][^“”"]{2,40}[“”"]|[^.!?:„“”"]{1,56}|[^.!?:„“”"]{2,20}[„“"][^“”"]{2,40}[“”"]):(?=\s)/; // a label of more than three words that stands alone in its text is a normal sentence
const QH = /^[^.!?:„“”"]{3,30}\?(?=\s)/;
const leadOf = (p, first, hd, all) => { const l = p.split('\n')[0]; let m;
  if (p.includes('\n') && l.length < 46 && /\d/.test(l) || first && !p.includes('\n') && p.length < 60 && !/[.!?,…]$/.test(p)) return l;
  if (hd && (m = l.match(/^[^,:?!.]{2,45}[,:?!.]/))) return m[0];
  if ((m = l.match(LAB)) && !/\s(ist|sind|is|are)\s/.test(m[0]) && (m[0].split(' ').length < 4 || all.filter(q => LAB.test(q)).length > 1)) return m[0];
  if (all && (m = l.match(QH)) && all.filter(q => QH.test(q)).length > 1) return m[0];
  m = l.match(/^[a-g]\) [^.!?:]{1,60}[.!?](?=\s|$)/) || l.match(/^[^.!?:(]{2,24} \(\d\d\)/) || l.match(/^[^.!?:]{5,45}\.(?= [A-ZÄÖÜ][a-zäöüß]+: )/); return m ? m[0] : ''; };
const nbu = h => h.replace(/(\d) (Uhr|Euro|Cent|Prozent|Kilo|Kilometer|Meter|Quadratmeter|Grad|Jahre|Jahren|Minuten|Stunden|Std|Min|min|h|am|pm|euros|years)\b/g, '$1\u00a0$2'); // "15 Uhr" stays on one line
const escL = (t, lead) => nbu(lead && t.startsWith(lead) ? `<b>${esc(lead)}</b>${esc(t.slice(lead.length))}` : esc(t));
const tapS = ([de, en], lead) => !en || de === en ? escL(de, lead) : `<span class="ts" role="button" tabindex="0" aria-expanded="false" data-act="ts" lang="de">${escL(de, lead)}</span><span class="te" lang="en" hidden>${esc(en)}</span>`;
const tapP = (de, en, lead) => { const a = splitS(de, 1), b = splitS(en || ''); return `<p>${a.length === b.length ? a.map((x, i) => x === '\n' ? '<br>' : tapS([x, b[i]], !i && lead)).join(' ') : escL(de, lead).replace(/\n/g, '<br>')}</p>`; };
const tapHint = '<p class="taph">Tap a sentence to see it in English.</p>';
const T = de => { const e = window.EN[de]; return esc(de).replace(/E-Mail/g, 'E\u2011Mail') + (e && e !== de ? `<span class="tr">${esc(e)}</span>` : ''); };
const enOn = () => localStorage.getItem('a2:en') !== '0';
function applyEN() { document.body.classList.toggle('en', enOn()); document.querySelectorAll('#enBtn,[data-act="en"]').forEach(b => { b.setAttribute('aria-pressed', enOn()); b.title = enOn() ? 'English help on (tap to hide)' : 'English help off (tap to show)'; }); }
const TOC = window.TOC1 || [
  [1, 'Rund ums Essen', 'All about food'], [2, 'Nach der Schulzeit', 'School years and education'],
  [3, 'Medien im Alltag', 'Media in everyday life'], [4, 'Große und kleine Gefühle', 'Feelings and celebrations'],
  [5, 'Was machen Sie beruflich?', 'Jobs and train travel'], [6, 'Ganz schön mobil', 'Transport and mobility'],
  [7, 'Gelernt ist gelernt!', 'Learning, exams, training'], [8, 'Sportlich, sportlich!', 'Sport and fans'],
  [9, 'Zusammen leben', 'Living together, neighbours'], [10, 'Gute Unterhaltung!', 'Music, art, entertainment'],
  [11, 'Wie die Zeit vergeht!', 'Time and wishes'], [12, 'Typisch, oder?', 'Culture and clichés']
];
const SECS = [['ueberblick', 'Überblick', 'flag'], ['woerter', 'Wortschatz', 'cards'], ['grammatik', 'Grammatik', 'layers'], ['hoeren', 'Hören', 'head'], ['lesen', 'Lesen', 'book'], ['schreiben', 'Schreiben', 'pen'], ['sprechen', 'Sprechen', 'mic'], ['test', 'Test', 'check'], ['notizen', 'Notizen', 'note']];
const LABEL = { woerter: 'Wortschatz', grammatik: 'Grammatik', hoeren: 'Hören', lesen: 'Lesen', schreiben: 'Schreiben', sprechen: 'Sprechen', aussprache: 'Aussprache', test: 'Kapiteltest' };
const IC = {
  home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>', book: '<path d="M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2z"/><path d="M22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z"/>',
  cards: '<rect x="3" y="7" width="13" height="14" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v11"/>', flag: '<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>', head: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="5" height="7" rx="2"/><rect x="16" y="14" width="5" height="7" rx="2"/>',
  pen: '<path d="M4 20l4-1L19 8l-3-3L5 16z"/><path d="M14 7l3 3"/>', mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/>',
  tick: '<path d="M5 13l5 5 9-11"/>', check: '<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>', note: '<path d="M6 3h9l4 4v14H6z"/><path d="M9 12h7M9 16h5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>',
  chev: '<path d="M6 9l6 6 6-6"/>', right: '<path d="M9 6l6 6-6 6"/>', play: '<path d="M7 4l13 8-13 8z"/>', arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', back: '<path d="M19 12H5M11 6l-6 6 6 6"/>', fire: '<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-7 1 1 2 2 3 4 0-3 0-5 0-7z"/>',
  bell: '<path d="M6 17V11a6 6 0 0 1 12 0v6l1.5 2h-15z"/><path d="M10 21h4"/>', cup: '<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 14v4M8 21h8M9 21c0-2 1-3 3-3s3 1 3 3"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>', users: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20a7 7 0 0 1 14 0"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14a5 5 0 0 1 5 5"/>'
};
const applyTheme = () => { let t = ''; try { t = localStorage.getItem('a2:theme') || ''; } catch (e) { } if (t) document.documentElement.dataset.theme = t; else delete document.documentElement.dataset.theme; };
applyTheme();
const CH_COL = Array(13).fill('var(--teal)');
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${IC[n] || ''}</svg>`;
const artFor = n => window.SCENE(KAP[n] ? n > LAST ? 14 : n : 0), spot = k => window.SPOT(k);
const SECEN = { woerter: 'Vocabulary', grammatik: 'Grammar', hoeren: 'Listening', lesen: 'Reading', schreiben: 'Writing', sprechen: 'Speaking', test: 'Chapter test', notizen: 'Notes', ueberblick: 'Overview' };
const SECINFO = {
  woerter: ['Wortschatz', 'The important words first. Tap, listen, tick. Then the quiz.'],
  grammatik: ['Grammatik', 'Read the short lesson, try the quick checks, then practise. One topic at a time.'],
  hoeren: ['Hören', 'First our story, then the tracks of your book.'],
  lesen: ['Lesen', 'Read once without a dictionary, then answer.'],
  schreiben: ['Schreiben', 'Write one short text, then compare it with a good answer.'],
  sprechen: ['Sprechen', 'Say the sentences, play the dialogue, talk about yourself.'],
  test: ['Kapiteltest', 'Everything mixed. You see the English only after your answer. 70 % to pass.'],
  notizen: ['Notizen', 'The words you need most and one short rule for each topic. Copy it into your notebook or print it.'],
  ueberblick: ['Überblick', 'What this chapter is about, and a bit of culture.']
};
// where a long word may break on a small phone
const SHY = 'Vorstellungs-gespräch Klassen-treffen Geschäfts-leitung Hals-schmerzen Anruf-beantworter Rechnungs-programm Telefon-nummer vorbei-kommen Lieblings-musik normaler-weise Sehenswürdig-keit Studenten-wohnheim zusammen-wohnen Sprach-nachricht Haupt-darsteller Geburtstags-feier Bank-kauf Program-mierer Kranken-pfleger Kranken-schwester Werk-student Großraum-wagen Weg-beschreibung Stadt-besichtigung Aufmerk-samkeit Schau-spieler Vor-bereitung konzen-trieren ent-schuldigen be-schweren interes-sieren Verbindungs-wörter Wechsel-präpositionen Possessiv-artikel Positions-verben Geschwindigkeits-beschränkung Umwelt-verschmutzung Gebrauchs-anweisung Bedienungs-anleitung entgegen-gekommen entgegen-kommen Kaffee-maschine Wahrschein-lich Ent-schuldigung neunzehnhundert-achtundneunzig Kranken-versicherung Arbeits-vertrag Nachbar-schaft Aufenthalts-erlaubnis'.split(' ').map(w => [new RegExp(w.replace('-', ''), 'gi'), w.indexOf('-')]);
const shy = h => SHY.reduce((t, [re, i]) => t.replace(re, m => m.slice(0, i) + '\u00AD' + m.slice(i)), h);
const LH = (o) => `<header class="lh"><div class="lhin"><a class="lback" href="${o.back}" aria-label="${esc(o.backL)}">${ic('back')}<span>${esc(o.backL)}</span></a><div class="lt"><h1>${shy(o.title)}</h1>${o.sub ? `<p>${o.sub}</p>` : ''}</div><span class="lspot">${spot(o.spot)}</span></div></header>`;
const secHead = (k, K) => { if (!SECINFO[k]) return ''; const sub = K && k === 'hoeren' && (K.extra || ownWay(K)) ? ownWay(K) ? STORY[K.n] ? 'First our story, then listening like in the exam.' : 'Write what you hear, then watch the videos.' : 'Short films with real people. Watch, then answer.' : SECINFO[k][1]; const m = K && MINS(K), t = m ? (k === 'sprechen' ? m.sprechen + m.aussprache : m[k]) : 0;
  return LH({ back: '#k' + K.n, backL: KN(K.n), title: `${esc(SECINFO[k][0])}<small class="hen">${SECEN[k]}</small>`, sub: `${esc(sub)}${t ? ` About ${t} min.` : ''}`, spot: k }); };
/* one small step at a time: a lesson is a row of slides with one Next button */
const slides = (key, list) => { A.sl = { key, list, i: 0 }; return `<nav class="stepper" aria-label="Steps">${list.map((s, i) => `<button data-act="slide" data-i="${i}" class="${s.x ? 'xt' : ''}">${s.en ? `<span lang="de">${esc(s.l)}<small lang="en">${esc(s.en)}</small></span>` : esc(s.l)}</button>`).join('')}</nav><div class="stage">${list.map((s, i) => `<section class="slide" data-s="${i}" hidden>${s.h}</section>`).join('')}</div>`; };
async function markSteps() { setBar(); const S = A.sl; if (!S || !$('.stepper')) return; const p = await getDoc('prog-k' + CUR.n); $$('.stepper button').forEach((b, i) => { const d = S.list[i] && S.list[i].d; b.classList.toggle('done', !!(d && d(p))); }); }
/* a table must never be cut off: first a little tighter, and if it is still too wide it can be swiped, with the first column fixed */
/* small English under the German table headings, once per table */
const TH = { Nominativ: 'who does it', Akkusativ: 'who or what', Dativ: 'to / with whom', Genitiv: 'whose', Frage: 'question', 'positive Antwort': 'yes-answer', 'negative Antwort': 'no-answer', Possessiv: 'my, your …', Beispiel: 'example', Beispiele: 'examples', Reflexiv: 'myself …', Hauptsatz: 'main sentence', 'Nebensatz: Verb am Ende': 'side sentence: verb at the end', 'Nebensatz (Verb am Ende)': 'side sentence (verb at the end)', 'Nebensatz mit wenn': 'the if / when part', 'Nebensatz zuerst': 'side sentence first', 'Nebensatz (position 1)': 'side sentence', 'Hauptsatz: Verb zuerst!': 'main sentence: verb first!', 'dass-Satz': 'the that-part', Typ: 'type', Partizip: 'form for the Perfekt', Bedeutung: 'meaning', Fall: 'case', Kasus: 'case', Adjektiv: 'adjective', Gegenteil: 'opposite', Komparativ: 'more …, -er', Superlativ: 'most …, -est', Vergleich: 'comparing', gern: 'like', lieber: 'prefer', 'am liebsten': 'like best', Ende: 'end', Präsens: 'now', Fragewort: 'question word', 'Ja/Nein-Frage': 'yes / no question', Antwort: 'answer', 'Direkte Frage': 'direct question', 'Indirekte Frage (Verb am Ende)': 'polite question (verb at the end)', Präposition: 'preposition', 'mit von + Dativ': 'with von', 'Wer?': 'who?', 'Wem? (Dativ)': 'to whom?', 'Was? (Akkusativ)': 'what?', 'könnte (höflich)': 'could (polite)', Infinitiv: 'basic verb', 'Präteritum (er / sie)': 'past in writing', Perfekt: 'past in speaking', Nomen: 'noun', Relativsatz: 'who / that part', Sache: 'thing', können: 'can', müssen: 'must', dürfen: 'be allowed to', wollen: 'want', sollen: 'should', möchten: 'would like', mögen: 'like', sein: 'be', haben: 'have', werden: 'become', 'sich freuen': 'be happy', sollte: 'should', möchte: 'would like', könnte: 'could' };
function fitTables() {
  $$('.ltab th:not([data-t])').forEach(t => { t.dataset.t = 1; const e = TH[t.textContent.replace(/\u00AD/g, '').trim()]; if (e) t.insertAdjacentHTML('beforeend', `<span class="tr" lang="en">${e}</span>`); });
  const T = $$('.ltab').filter(t => t.offsetParent), box = t => t.parentElement, wide = t => t.offsetWidth - box(t).clientWidth > 1; T.forEach(t => { t.classList.remove('tight'); box(t).classList.remove('swipe', 'end'); });
  const w = T.filter(wide); w.forEach(t => t.classList.add('tight')); w.filter(wide).forEach(t => box(t).classList.add('swipe'));
}
document.addEventListener('toggle', fitTables, true); window.addEventListener('resize', fitTables); if (document.fonts) document.fonts.ready.then(fitTables);
document.addEventListener('scroll', e => { const t = e.target; if (!t.classList) return; const left = t.scrollWidth - t.clientWidth - t.scrollLeft; if (t.classList.contains('swipe')) t.classList.toggle('end', left <= 3); else if (t.classList.contains('stepper')) t.classList.toggle('fit', left <= 22); }, true);
function goSlide(i, quiet) {
  const S = A.sl; if (!S) return; i = Math.max(0, Math.min(S.list.length - 1, i)); S.i = i; if (!XR.play) stopSpeak();
  $$('.slide').forEach((x, k) => { x.hidden = k !== i; if (k !== i) $$('iframe', x).forEach(f => f.remove()); });
  const pills = $$('.stepper button'); pills.forEach((b, k) => { b.classList.toggle('on', k === i); if (k === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
  const gr = S.list[i].g2; if (gr) { $$('.stepper button').forEach((b, k) => { b.hidden = S.list[k].g2 !== gr; }); $$('.grp2 button').forEach(b => { b.classList.toggle('on', +b.dataset.g === gr); b.setAttribute('aria-pressed', +b.dataset.g === gr); }); }
  try { sessionStorage.setItem('a2:sl:' + S.key, i); } catch (e) { }
  const nx = S.list[i + 1], b = $('#nextbtn'), more = nx && (!nx.x || S.list[i].x);
  $('#backbtn').hidden = i === 0;
  if (more) { b.removeAttribute('href'); b.dataset.act = 'snext'; b.setAttribute('role', 'button'); b.tabIndex = 0; b.innerHTML = `<span>Next<small>${esc(nx.l)}</small></span>${ic('arrow')}`; }
  else { b.href = S.end.href; delete b.dataset.act; b.removeAttribute('role'); b.innerHTML = nbLabel(S.end); }
  const xb = $('#xbtn'); if (xb) xb.hidden = more || !nx; setBar();
  /* everything is in place: now measure, once */
  const sp = $('.stepper'), on = pills[i]; if (sp && on) { const l = on.offsetLeft - (sp.clientWidth - on.offsetWidth) / 2, rest = sp.scrollWidth - sp.clientWidth, fit = rest <= 2 || l >= rest - 22; sp.scrollLeft = l; sp.classList.toggle('fit', fit); }
  fitTables(); if (!quiet) scrollTo({ top: 0, behavior: 'instant' });
}
/* the bar at the bottom stays quiet until the task on this page is done */
async function setBar() {
  const bar = $('.nextbar'), S = A.sl, K = KAP[CUR.n]; if (!bar) return; const s = S && S.list[S.i], lab = o => { bar.classList.toggle('quiet', o); const l = $('#nextbtn[data-act=snext] span'); if (l && l.firstChild) l.firstChild.textContent = o ? 'Skip to' : 'Next'; };
  const el = s && $(`.slide[data-s="${S.i}"]`), todo = el && !!$('.ex li[data-i]:not(.ok):not(.bad)', el); /* Extra questions on this page that have no answer yet */
  if (!K) { if (s && s.hand) lab(true); else if (s && el && $('[data-xq],[data-xh],[data-act=xrow]', el)) lab(!!$('[data-xq]:not(:disabled),[data-xh]:not(:disabled),[data-act=xrow]', el) && !s.d()); else if (s) lab(false); return; }
  const p = await getDoc('prog-k' + CUR.n), open = s ? s.x && !s.q && todo || !!(s.q && s.d && !s.d(p)) : CUR.sec === 'test' && !exDone(K.test.id)(p); lab(open);
  $$('.mine').forEach(m => { const ta = $(`textarea[data-w="${m.dataset.mine}"]`), v = ta ? ta.value.trim() : ''; m.innerHTML = v ? `<p class="kick">Your text</p><p>${esc(v).replace(/\n/g, '<br>')}</p>` : '<p class="note">You have not written anything yet. Go one step back and try it first.</p>'; });
}
async function startSlides(end) {
  const S = A.sl; if (!S) return; S.end = end; const p = await getDoc('prog-k' + CUR.n); let i = -1;
  try { const v = sessionStorage.getItem('a2:sl:' + S.key); if (v !== null) i = +v; } catch (e) { }
  /* the goal is shown first only while the section is new, after that open the first thing to do */
  if (i < 0 || i >= S.list.length) i = S.list[0].g && !S.list.some(x => !x.g && x.d && x.d(p)) ? 0 : Math.max(0, S.list.findIndex(x => !x.g && !x.x && x.d && !x.d(p)));
  await markSteps(); goSlide(i, true);
}
const nbLabel = e => { const bk = /^Back/.test(e.label), t = `<span>${esc(e.label)}${e.sub ? `<small>${esc(e.sub)}</small>` : ''}</span>`; return bk ? ic('back') + t : t + ic('arrow'); };
const exDone = id => p => ((p.ex || {})[id] || 0) >= .7;
const trHead = () => `<p class="xnote"><span class="optb">Extra</span> Write whole sentences, like in class with a teacher. It doesn't count for your progress.</p>`;
const optHead = () => `<p class="xnote"><span class="optb">Extra</span> Only if you have time. It doesn't count for your progress.</p>`;
const PARTS = ['woerter', 'grammatik', 'hoeren', 'lesen', 'schreiben', 'sprechen', 'aussprache', 'test'];
const pad = n => String(n).padStart(2, '0');
/* the day ends at 4 in the morning, not at midnight: who studies late is still on the same day (question of the day, streak, minutes, duel) */
const NIGHT = 4 * 36e5, dayOf = t => ymd(new Date(t - NIGHT));
const ymd = (d = new Date(Date.now() - NIGHT)) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const addDays = (s, n) => { const [y, m, d] = s.split('-').map(Number); return ymd(new Date(y, m - 1, d + n)); };
const dayDiff = (a, b) => Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 864e5);
const MONTHS = 'January February March April May June July August September October November December'.split(' '); /* the browser's own date words need 200 ms on a phone the first time */
const fmtDate = s => { const [y, m, d] = s.split('-').map(Number); return `${d} ${MONTHS[m - 1]} ${y}`; };

/* ---------------- storage: Firebase (synced) or this browser (local) ---------------- */
const A = { mode: 'local', fb: null, fs: null, uid: null, name: '', cache: {}, seed: {}, base: {}, sent: {}, got: {}, pend: {}, unsure: {}, tm: {}, at: {}, busy: {}, again: {}, late: {}, dirty: {}, board: [], sets: {} };
const CFG = window.FIREBASE_CONFIG && window.FIREBASE_CONFIG.apiKey ? window.FIREBASE_CONFIG : null;
const PEOPLE = (window.A2_PEOPLE || ['Sushil', 'Jenisha']);
const GUESTS = (window.A2_GUESTS || ['Teacher']);
const isGuest = () => A.solo || GUESTS.includes(A.name); /* A.solo = somebody who was let in: own progress, no duel */

function dref(n) { return A.fs.doc('users/' + A.uid + '/data/' + n); }
function lsKey(n) { return 'a2:' + A.uid + ':' + n; }
const clone = o => JSON.parse(JSON.stringify(o));
const isObj = x => !!x && typeof x === 'object' && !Array.isArray(x);
/* same content? (_t only names the last saves) */
function same(a, b) {
  if (a === b) return true; if (!a || !b || typeof a !== 'object' || typeof b !== 'object' || Array.isArray(a) !== Array.isArray(b)) return false;
  const k = Object.keys(a).filter(x => x !== '_t'), l = Object.keys(b).filter(x => x !== '_t'); return k.length === l.length && k.every(x => x in b && same(a[x], b[x]));
}
/* two devices changed the same document: b = what both started from, l = this device, s = server. Nobody's work gets lost */
const ADDS = ['xp', 'sec', 's', 'wq', 'n', 'wk', 'b'];
function merge3(b, l, s, key, up) {
  if (same(l, s) || same(l, b)) return s; if (same(s, b)) return l;
  if (isObj(l) && isObj(s) && !('e' in l && 'i' in l)) { const o = {}, x = isObj(b) ? b : {}; for (const k of new Set([...Object.keys(s), ...Object.keys(l)])) { const v = merge3(x[k], l[k], s[k], k, key); if (v !== undefined) o[k] = v; } return o; }
  if (Array.isArray(l) && Array.isArray(s)) { const id = x => isObj(x) ? x.id || (x.s || '') + (x.q || '') + (x.at || '') || JSON.stringify(x) : JSON.stringify(x), was = new Set((Array.isArray(b) ? b : []).map(id)), mine = new Set(l.map(id)), out = s.filter(x => mine.has(id(x)) || !was.has(id(x))).map(x => { const i = id(x), y = l.find(z => id(z) === i), z = (Array.isArray(b) ? b : []).find(z => id(z) === i); return y && !same(y, z) ? y : x; }), got = new Set(s.map(id)); return [...out, ...l.filter(x => !got.has(id(x)) && !was.has(id(x)))]; }
  if (typeof l === 'number' && typeof s === 'number') { if (up === 'ex') return Math.max(l, s); if (ADDS.includes(key) || up === 'wk') return Math.round((s + l - (+b || 0)) * 100) / 100; }
  return l === undefined ? s : l;
}
/* The device keeps its own copy of everything, so the site opens at once and never waits for the server.
   a2:me = whose copy it is. a2:m:<uid>:<doc> = { v: the data, b: last version of the server, s: version on its way }; b and s are only there while the server has not confirmed. */
const MIR = {
  on: true, pre: () => 'a2:m:' + A.uid + ':',
  put(n) {
    if (!MIR.on || A.mode !== 'cloud' || !A.uid) return; const v = A.cache[n] || A.seed[n]; if (!v) return; const x = { v };
    if (A.dirty[n] || A.busy[n] || A.sent[n]) { x.b = A.base[n] || {}; if (A.sent[n]) x.s = A.sent[n]; }
    try { localStorage.setItem(MIR.pre() + n, JSON.stringify(x)); } catch (e) { MIR.on = false; MIR.clear(); }
  },
  board() { if (MIR.on && A.uid) try { localStorage.setItem('a2:mb:' + A.uid, JSON.stringify(A.board)); } catch (e) { } },
  own() { if (MIR.on && A.full && A.name) try { localStorage.setItem('a2:me', JSON.stringify({ v: 1, uid: A.uid, name: A.name, solo: A.solo ? 1 : 0 })); } catch (e) { } },
  /* what is saved here; changes that never reached the server are still marked as open */
  read() {
    try {
      const me = JSON.parse(localStorage.getItem('a2:me') || 'null'); if (!me || me.v !== 1 || !me.uid || !me.name) return false;
      const pre = 'a2:m:' + me.uid + ':', seed = {}, base = {}, dirty = {}, sent = {}; let k = 0;
      for (let i = 0; i < localStorage.length; i++) { const key = localStorage.key(i); if (!key.startsWith(pre)) continue; const n = key.slice(pre.length), x = JSON.parse(localStorage.getItem(key)); seed[n] = x.v; k++; if (x.b) { base[n] = x.b; dirty[n] = 1; if (x.s) sent[n] = x.s; } else base[n] = clone(x.v); }
      if (!k) return false; Object.assign(A, { uid: me.uid, name: me.name, solo: !!me.solo, seed, base, dirty, sent, full: true }); try { A.board = JSON.parse(localStorage.getItem('a2:mb:' + me.uid) || '[]') || []; } catch (e) { } return true;
    } catch (e) { return false; }
  },
  /* a login on a device where something was still open */
  left() { const pre = MIR.pre(), out = {}; try { for (const k of Object.keys(localStorage)) if (k.startsWith(pre)) { const x = JSON.parse(localStorage.getItem(k)); if (x && x.b) out[k.slice(pre.length)] = x; } } catch (e) { } A.open = out; },
  /* open changes stay on the device until this person logs in here again */
  leave() { try { for (const k of Object.keys(localStorage)) if (/^a2:(me$|mb:)/.test(k) || /^a2:m:/.test(k) && !(JSON.parse(localStorage.getItem(k)) || {}).b) localStorage.removeItem(k); } catch (e) { } },
  clear() { try { for (const k of Object.keys(localStorage)) if (/^a2:(me$|m:|mb:)/.test(k)) localStorage.removeItem(k); } catch (e) { } }
};
/* a version from the server: take it over, or put it together with what is still open on this device. true = something changed here */
/* the version that the server's copy s and this device have in common: the last save of ours that s knows */
const known = (s, sent, base) => { const t = String(s._t || '').split(','), x = (sent || []).find(x => t.includes(x.t)); return x ? x.v : base; };
function take(n, s) {
  if (A.busy[n]) { A.late[n] = s; return false; } /* a save is on its way: it reads the server's version itself, this one is looked at right after it */
  const l = A.cache[n] || A.seed[n], b = known(s, A.sent[n], A.base[n]); A.base[n] = s; A.sent[n] = null; delete A.unsure[n];
  const set = v => { if (!l) A.seed[n] = v; else { for (const k in l) if (!(k in v)) delete l[k]; Object.assign(l, v); } };
  if (!l) { set(clone(s)); MIR.put(n); return true; }
  if (same(l, s)) { A.dirty[n] = 0; MIR.put(n); return false; }
  if (!A.dirty[n]) { set(clone(s)); MIR.put(n); return true; }
  if (b && same(b, s)) { MIR.put(n); return false; }
  set(clone(merge3(b || {}, clone(l), s))); if (same(l, s)) A.dirty[n] = 0; else { A.dirty[n] = 1; save(n); } MIR.put(n); return true;
}
/* The server said no although this person may read: its rules were just changed, or the login pass of this device is an old one. Get a new pass and ask again, a few times */
const RETRY = {};
function retry(what, e, f) {
  if (!/permission/.test((e || {}).code || '')) return; const u = A.uid, n = RETRY[what] = (RETRY[what] || 0) + 1; if (n > 8) return;
  setTimeout(async () => { const c = A.fb && A.fb.auth().currentUser; if (!c || u !== A.uid) return; try { await c.getIdToken(true); } catch (x) { } if (u === A.uid) f(); }, Math.min(60000, 2000 * 2 ** (n - 1)));
}
/* All progress arrives in ONE request instead of one request per document. The same listener then keeps it fresh */
function loadAll() {
  if (!A.early) { A.seed = {}; A.base = {}; A.full = false; for (const n in A.open || {}) { const x = A.open[n]; A.seed[n] = x.v; A.base[n] = x.b; A.dirty[n] = 1; if (x.s) A.sent[n] = x.s; } A.open = null; } A.col = false; let gone = true, here; A.all = new Promise(r => { here = r; }); /* the whole list has arrived */
  return new Promise(res => {
    const done = () => { clearTimeout(tm); res(); }, tm = setTimeout(done, 6000);
    try {
      A.fs.collection('users/' + A.uid + '/data').onSnapshot({ includeMetadataChanges: true }, q => {
        A.col = true; const off = q.metadata.fromCache; if (off) A.live = false; /* no contact: changes wait on the device, so an old version never overwrites a newer one */
        /* back in contact with the server: look at everything once, afterwards only at what changes */
        const list = !off && gone ? q.docs : q.docChanges({ includeMetadataChanges: true }).filter(c => c.type !== 'removed').map(c => c.doc); let ch = false;
        for (const d of list) { const n = d.id; if (d.metadata.hasPendingWrites || off) { if (!A.cache[n] && !A.seed[n]) { A.seed[n] = clone(d.data()); A.base[n] = clone(d.data()); } continue; } if (take(n, clone(d.data()))) ch = true; }
        const all = !off && gone; gone = off; if (!off) { A.full = true; if (all) A.unsure = {}; MIR.own(); if (!A.live) { A.live = true; flushAll(); pushBoard(true); } if (ch) stale2(); done(); here(); } else if (navigator.onLine === false) done();
      }, async e => { retry('all', e, () => { A.early = true; /* keep what is on this device */ loadAll().then(() => { if (A.full) setSync('synced'); }); }); A.col = false; A.all = null; if (A.early) { for (const n of new Set([...Object.keys(A.seed), ...Object.keys(A.cache)])) { const x = await fetchDoc(n, true); if (x) take(n, x); watchDoc(n); } } else A.full = false; A.live = true; done(); flushAll(); pushBoard(true); });
    } catch (e) { done(); }
  });
}
async function fetchDoc(n, force) {
  for (let i = 0; i < 3 && (force || !A.full); i++) { try { const s = await dref(n).get(); A.got[n] = 1; return s.exists ? clone(s.data()) : {}; } catch (e) { await sleep(700 * (i + 1)); } }
  return null;
}
function getDoc(n) {
  if (A.cache[n]) return Promise.resolve(A.cache[n]);
  if (A.mode === 'cloud' && (A.seed[n] || A.full)) { A.cache[n] = A.seed[n] || {}; delete A.seed[n]; return Promise.resolve(A.cache[n]); }
  if (A.pend[n]) return A.pend[n];
  return A.pend[n] = (async () => {
    let v = {}; const u = A.uid;
    if (A.mode === 'cloud') { const s = await Promise.race([fetchDoc(n), A.all || new Promise(() => { })]); if (u !== A.uid) return {}; if (A.cache[n] || A.seed[n] || A.full) { delete A.pend[n]; return getDoc(n); } /* the big listener was faster */ if (s) { v = s; A.base[n] = clone(s); } else A.unsure[n] = true; }
    else { try { v = JSON.parse(localStorage.getItem(lsKey(n)) || '{}') || {}; } catch (e) { v = {}; } }
    A.cache[n] = v; delete A.pend[n]; if (A.mode === 'cloud' && !A.col) watchDoc(n); return v;
  })();
}
/* only when the one big listener is not possible: one listener per document */
function watchDoc(n) {
  try { dref(n).onSnapshot(s => { if (!s.exists || s.metadata.hasPendingWrites || s.metadata.fromCache) return; A.got[n] = 1; take(n, clone(s.data())); }, () => { }); } catch (e) { }
}
function save(n, delay = 800) {
  const v = A.cache[n] || A.seed[n]; if (!v) return;
  if (A.mode !== 'cloud') { try { localStorage.setItem(lsKey(n), JSON.stringify(v)); } catch (e) { if (!save.full) { save.full = 1; toast('The storage of this browser is full. New work is not saved.'); } } return; }
  A.dirty[n] = 1; MIR.put(n); if (A.unsure[n]) { setSync('offline: will sync later', true); return; } /* the server's version is not known: put together with it as soon as it comes */
  const at = Date.now() + delay; if (A.tm[n] && A.at[n] <= at) return; /* a save is already coming sooner */
  clearTimeout(A.tm[n]); A.at[n] = at; A.tm[n] = setTimeout(() => flush(n), delay);
}
async function flush(n) {
  clearTimeout(A.tm[n]); A.tm[n] = 0; if (!A.dirty[n]) return;
  if (!A.fs || A.unsure[n] || !(A.col ? A.live : A.got[n])) return; /* the server's version is not known yet: it stays on the device and goes out right after that */
  if (A.busy[n]) { A.again[n] = 1; return; }
  const v = A.cache[n] || A.seed[n], u = A.uid, ref = dref(n), base = A.base[n]; A.busy[n] = 1; A.dirty[n] = 0; setSync('saving…');
  const id = Math.random().toString(36).slice(2, 9), ids = t => [id, ...String(t || '').split(',').filter(Boolean)].slice(0, 40).join(','), out = clone(v); out._t = ids(v._t);
  const sent = A.sent[n] = [{ t: id, v: out }, ...(A.sent[n] || [])].slice(0, 4); MIR.put(n); let w, ok = 0;
  /* read, put together, write, in one step. A plain set() would wait in Firebase's own queue without a connection and later overwrite what another device saved in between */
  try {
    await A.fs.runTransaction(async t => { const d = await t.get(ref), s = d.exists ? clone(d.data()) : null; w = out; if (!s) { t.set(ref, out); return; }
      const b = known(s, sent, base); if (b === out) { w = s; return; } if (!b || !same(b, s)) { w = clone(merge3(b || {}, out, s)); w._t = ids(s._t); } t.set(ref, w); }); ok = 1;
  } catch (e) { if (u === A.uid) { A.dirty[n] = 1; setSync('offline, retrying…', true); setTimeout(() => flush(n), 4000 + Math.random() * 3000); } }
  if (u !== A.uid) return; A.busy[n] = 0; const late = A.late[n]; delete A.late[n]; let ch = false;
  if (ok) { ch = take(n, w); setSync('synced'); if (n === 'push') wake(); } if (late) ch = take(n, late) || ch; if (ch) stale2(); MIR.put(n); if (A.again[n]) { A.again[n] = 0; flush(n); }
}
function flushAll() { if (A.mode === 'cloud') for (const n in A.dirty) if (A.dirty[n]) flush(n); }
/* the server knew something newer (you studied on another device): show it, but never pull a page away from somebody who is working on it */
let staleT;
function stale2() { clearTimeout(staleT); if (Date.now() - lastAct < 700) { staleT = setTimeout(stale2, 400); return; } staleT = setTimeout(async () => { const h = location.hash.replace(/^#/, ''); if (!A.shown || FC || $('.finmodal') || $('#helpbox:not([hidden])')) return; if (h === 'duell') return showDuel(true);
  if (h === 'frage') { const x = $('#dailypage [data-act=dq]:not([disabled])'); if (x && ((await getDoc('daily')).a || {})[x.dataset.d]) showDaily(x.dataset.d); return; } /* already answered on another device */
  if (!/^(|start|fortschritt|k\d+)$/.test(h)) return; const y = scrollY; route(true).then(() => scrollTo(0, y)); }, 60); }
/* just opened: the server may still have something newer. Wait for it, but not long */
async function caught(ms = 2500) { for (const end = Date.now() + ms; A.mode === 'cloud' && !A.live && navigator.onLine !== false && Date.now() < end;) await sleep(80); }
function setSync(t, bad) { const s = $('#sync'); s.textContent = t; s.classList.toggle('err', !!bad); }
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') { flushAll(); pushBoard(true); } });
addEventListener('pagehide', flushAll);

/* shared board: everyone signed in sees each other's summary */
let boardLast = '', boardTm;
const SK6 = ['woerter', 'grammatik', 'hoeren', 'lesen', 'schreiben', 'sprechen'];
const skillPct = prs => SK6.map(k => Math.round(Object.values(prs).reduce((a, p) => a + stepVal(p, k), 0) / Object.keys(prs).length * 100));
async function boardData() {
  const st = await getDoc('stats'), day = await dayRec(), sk = await streak();
  const ch = {}, prs = {}; let wd = 0; for (const n of Object.keys(KAP)) { prs[n] = await chProg(+n); ch[n] = pcOf(prs[n].pct); wd += Object.keys((await cardPool(+n)).s.c).length; }
  /* what the other course has is kept in the own record, so it does not get lost on the board */
  const L = st.lv = st.lv || {}, sk1 = skillPct(prs); L[LV] = { ch: { ...ch }, wd, sk: sk1 }; const o = L[isB1 ? 'A2' : 'B1'] || {}; Object.assign(ch, { ...o.ch, ...ch });
  return { wd: wd + (o.wd || 0), sk: isB1 ? o.sk || [0, 0, 0, 0, 0, 0] : sk1, sk1: isB1 ? sk1 : o.sk || null, name: A.name, streak: sk.n, todayMin: Math.floor((day.s || 0) / 60), date: ymd(), totalMin: Math.floor((st.sec || 0) / 60), xp: st.xp || 0, ch, ...await duelData() };
}
/* The sender of the notifications, if it can be called (window.A2_PUSH in firebase-config.js, see .github/a2-push/worker.mjs): then a message arrives at once. Without it the sender finds the message by itself. */
async function wake() { if (!window.A2_PUSH || A.mode !== 'cloud') return; try { await fetch(window.A2_PUSH, { method: 'POST', headers: { Authorization: 'Bearer ' + await A.fb.auth().currentUser.getIdToken() } }); } catch (e) { } }
function pushBoard(now) {
  LINE.touch();
  if (!A.uid || isGuest()) return; /* nobody is logged in yet */
  clearTimeout(boardTm);
  boardTm = setTimeout(async () => {
    const u = A.uid; if (!u || isGuest()) return; const b = await boardData(); if (u !== A.uid) return; const s = JSON.stringify(b);
    if (s === boardLast) return; boardLast = s;
    if (A.mode === 'cloud') { if (!A.fs || !A.live) { boardLast = ''; return; } try { await A.fs.doc('board/' + A.uid).set(b); if (A.wake) { A.wake = 0; wake(); } } catch (e) { boardLast = ''; } }
    else { try { localStorage.setItem('a2:board:' + A.uid, s); } catch (e) { } A.board = localBoard(); }
  }, now ? 0 : 4000);
}
function localBoard() { const out = []; for (const p of PEOPLE) { try { const v = JSON.parse(localStorage.getItem('a2:board:' + p.toLowerCase()) || 'null'); if (v) out.push({ id: p.toLowerCase(), ...v }); } catch (e) { } } return out; }

/* ---------------- days, xp, streak, time ---------------- */
async function dayRec(d = ymd()) { const m = await getDoc('days-' + d.slice(0, 7)); m.d = m.d || {}; return m.d[String(+d.slice(8))] = m.d[String(+d.slice(8))] || {}; }
async function peekDay(d) { const m = await getDoc('days-' + d.slice(0, 7)); return (m.d || {})[String(+d.slice(8))] || {}; }
const STREAK_SEC = 600;
async function streak() {
  const t = ymd(); const todayOk = ((await peekDay(t)).s || 0) >= STREAK_SEC;
  let d = todayOk ? t : addDays(t, -1), n = 0;
  for (let i = 0; i < 400; i++) { if (((await peekDay(d)).s || 0) >= STREAK_SEC) { n++; d = addDays(d, -1); } else break; }
  return { n, todayOk };
}
const lvlOf = xp => { let n = 1; while (xp >= 50 * n * (n + 1)) n++; return n; };
const lvlStart = n => 50 * n * (n - 1);
function confetti(n = 60) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const box = document.createElement('div'); box.className = 'confetti'; const cols = ['#ffc53d', '#2f6fd6', '#79a9ff', '#e8673a', '#2bb3a3', '#ffffff'];
  for (let i = 0; i < n; i++) { const c = document.createElement('i'); c.style.left = Math.random() * 100 + 'vw'; c.style.background = cols[i % cols.length]; c.style.animationDelay = Math.random() * .4 + 's'; c.style.setProperty('--dx', (Math.random() * 160 - 80) + 'px'); c.style.setProperty('--r', (Math.random() * 720 - 360) + 'deg'); box.appendChild(c); }
  document.body.appendChild(box); setTimeout(() => box.remove(), 2600);
}
async function addXP(x, kind) {
  if (!A.uid) return;
  const day = await dayRec(), st = await getDoc('stats');
  const before = lvlOf(st.xp || 0);
  LINE.points(x); day.xp = (day.xp || 0) + x; st.xp = (st.xp || 0) + x; if (KAP[CUR.n]) { if (isB1) st.curb = CUR.n; else st.cur = CUR.n; } /* the start card follows the chapter you really work in */
  if (lvlOf(st.xp) > before) { confetti(90); setTimeout(() => toast(`Level up! You are now level ${lvlOf(st.xp)}.`), 300); }
  updateLevel();
  if (kind) day[kind] = (day[kind] || 0) + 1;
  save('days-' + ymd().slice(0, 7), 20000); save('stats', 20000); pushBoard();
}
async function updateLevel() {
  const el = $('#lvl'); if (!el || !A.uid) return; const st = await getDoc('stats'), xp = st.xp || 0, n = lvlOf(xp);
  el.textContent = `Level ${n} · ${xp} XP`;
}
let lastAct = Date.now();
for (const ev of ['pointerdown', 'keydown', 'scroll', 'input', 'touchstart']) addEventListener(ev, () => { lastAct = Date.now(); }, { passive: true, capture: true });
setInterval(async () => {
  if (!A.uid || document.visibilityState !== 'visible') return;
  if (Date.now() - lastAct > 120000 && !TTS.busy && Date.now() > (A.until || 0)) return;
  const day = await dayRec(), st = await getDoc('stats');
  LINE.tick(); day.s = (day.s || 0) + 15; st.sec = (st.sec || 0) + 15; if (isB1) st.secB = (st.secB || 0) + 15;
  save('days-' + ymd().slice(0, 7), 30000); save('stats', 30000);
  if (day.s % 60 === 0) { pushBoard(); updateToday(); }
}, 15000);

/* ---------------- speech ---------------- */
const TTS = { voices: [], busy: false, run: 0, rate: 1 };
function loadVoices() {
  if (!('speechSynthesis' in window)) return;
  const all = speechSynthesis.getVoices().filter(v => /^de(-|_|$)/i.test(v.lang));
  const pref = v => (/de-DE/i.test(v.lang) ? 0 : 1) - (/premium|neural|natural|online/i.test(v.name) ? 3 : /enhanced|erweitert|google/i.test(v.name) ? 2 : /anna|helena|petra|markus|yannick|katja|conrad/i.test(v.name) ? 1 : 0) + (/eloquence|compact|espeak|grandpa|grandma|rocko|shelley|flo|reed|sandy/i.test(v.name) ? 2 : 0);
  TTS.voices = all.sort((a, b) => pref(a) - pref(b));
  const want = localStorage.getItem('a2:voice'), i = TTS.voices.findIndex(v => v.name === want);
  if (i > 0) TTS.voices.unshift(TTS.voices.splice(i, 1)[0]);
}
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
/* our own natural voices: VOICE = a story or a dialogue in one file with the start of every line, VOX = single sentences (file name = fingerprint of the text) */
const VOICE = window.VOICE || {}, VOX = new Set((window.VOX || '').match(/.{7}/g) || []);
const fpr = t => { let h = 0x811c9dc5, g = 5381; for (const c of String(t).replace(/\s+/g, ' ').trim()) { const x = c.codePointAt(0); h = Math.imul(h ^ x, 16777619) >>> 0; g = (Math.imul(g, 33) ^ x) >>> 0; } return (h.toString(36).padStart(7, '0') + g.toString(36)).slice(0, 7); };
const hasVox = t => VOX.has(fpr(t));
const FILL = window.FILL || {}; /* phrases with a gap: the full example */
function speakOne(text, v = 0, rate = 1) {
  if (hasVox(text)) return playKey('~' + fpr(text), rate * TTS.rate);
  return new Promise(res => {
    if (!('speechSynthesis' in window)) { toast('Your browser has no speech output.'); return res(); }
    const u = new SpeechSynthesisUtterance(text); u.lang = 'de-DE';
    const vs = TTS.voices; if (vs.length) u.voice = vs[v % vs.length];
    if (vs.length < 2 && v % 2) u.pitch = 0.75;
    u.rate = Math.max(0.5, Math.min(1.4, rate * TTS.rate * 0.95));
    let done = false; const fin = () => { if (!done) { done = true; res(); } };
    u.onend = fin; u.onerror = fin; setTimeout(fin, 2000 + text.length * 160 / u.rate);
    speechSynthesis.speak(u);
  });
}
/* real human word recordings (Wikimedia Commons), see audio.js. Vocabulary never uses the computer voice. */
const AUD = window.AUDIO || {}, VIA = window.AUDIO_VIA || {};
const wordKey = de => String(de).replace(/^(der|die|das)\s+/, '').replace(/\s*\(.*?\)\s*/g, ' ').trim();
const recKeys = de => { const k = wordKey(de); return AUD[k] ? [k] : VIA[k] || []; };
const hasRec = de => recKeys(de).length > 0;
const recUrl = k => { const m = /^(..)\d+(?: (.*))?$/.exec(AUD[k]), f = m[2] || 'De-' + encodeURIComponent(k) + '.ogg'; return `https://upload.wikimedia.org/wikipedia/commons/transcoded/${m[1][0]}/${m[1]}/${f}/${f}.mp3`; };
/* the words of an open lesson are kept on the device: they start at once and also work offline */
const HOLD = {};
async function warm(list) {
  if (!('caches' in window)) return; const run = warm.run = (warm.run || 0) + 1;
  try { const c = await caches.open('a2-words');
    for (const k of new Set(list.flatMap(recKeys))) { if (run !== warm.run) return; if (HOLD[k]) continue;
      const u = recUrl(k); let x = await c.match(u); if (!x) { x = await fetch(u); if (!x.ok) { if (x.status === 429) return; continue; } await c.put(u, x.clone()); }
      HOLD[k] = URL.createObjectURL(await x.blob()); } } catch (e) { }
}
/* one player for everything: once a tap has started it, an iPhone also lets it play the next word */
const PLAYER = new Audio(); let playEnd = null;
function playKey(k, rate = 1) {
  return new Promise(res => {
    if (playEnd) playEnd(false); const long = k[0] === '~', late = () => { if (long && !PLAYER.paused && !PLAYER.ended && PLAYER.currentTime > 0) t = setTimeout(late, 5000); /* a talk of a minute */ else fin(!PLAYER.paused || PLAYER.ended); }; let t = setTimeout(late, long ? 20000 : 7000);
    const fin = playEnd = ok => { if (playEnd !== fin) return; playEnd = null; clearTimeout(t); PLAYER.onended = PLAYER.onerror = null; res(ok); };
    PLAYER.onended = () => fin(true); PLAYER.onerror = () => fin(false); PLAYER.src = HOLD[k] || (k[0] === '~' ? 'audio/s/' + k.slice(1) + '.mp3' : recUrl(k)); PLAYER.defaultPlaybackRate = PLAYER.playbackRate = rate; PLAYER.play().catch(() => fin(false));
  });
}
/* a story or a dialogue: play, pause, jump to a line */
const TALK = { id: '', to: 0, rate: 1, pos: {} };
const talkUrl = id => HOLD['=' + id] || 'audio/' + VOICE[id].f;
/* the file is kept on the device: it starts at once and also works offline */
async function warmTalk(ids) {
  if (!('caches' in window)) return;
  try { const c = await caches.open('a2-audio'); for (const id of ids) { if (!VOICE[id] || HOLD['=' + id]) continue; const u = 'audio/' + VOICE[id].f; let x = await c.match(u); if (!x) { x = await fetch(u); if (x.status !== 200) continue; await c.put(u, x.clone()); } HOLD['=' + id] = URL.createObjectURL(await x.blob()); } } catch (e) { }
}
/* the same for the single sentences of a page */
async function warmVox(texts) {
  if (!('caches' in window)) return; const run = warmVox.run = (warmVox.run || 0) + 1;
  try { const c = await caches.open('a2-audio'); for (const t of new Set(texts)) { const k = '~' + fpr(t); if (run !== warmVox.run) return; if (!hasVox(t) || HOLD[k]) continue; const u = `audio/s/${k.slice(1)}.mp3`; let x = await c.match(u); if (!x) { x = await fetch(u); if (x.status !== 200) continue; await c.put(u, x.clone()); } HOLD[k] = URL.createObjectURL(await x.blob()); } } catch (e) { }
}
const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const talkEl = id => $(`.talk[data-talk="${CSS.escape(id)}"]`);
function talkShow(id, on) {
  const el = talkEl(id), V = VOICE[id]; if (!el) return; const t = on ? PLAYER.currentTime : TALK.pos[id] || 0; el.classList.toggle('on', !!on);
  $('.tkb', el).setAttribute('aria-label', on ? 'Pause' : 'Play'); $('.tkr', el).value = Math.round(t / V.d * 1000); $('.tkr', el).style.setProperty('--p', t / V.d * 100 + '%'); $('.tkt', el).textContent = `${mmss(t)} / ${mmss(V.d)}`;
  let i = -1; if (on) V.s.forEach((x, k) => { if (t >= x - .05) i = k; }); const L = $$('.tkl', el); if (L[i] && !L[i].classList.contains('now') && el.dataset.text === '1' && !TALK.to) { const r = L[i].getBoundingClientRect(); if (r.bottom > innerHeight - 90 || r.top < 70) scrollBy({ top: r.top - innerHeight * .35, behavior: 'smooth' }); } L.forEach((x, k) => x.classList.toggle('now', k === i));
}
function talkPlay(id, from, to = 0) {
  stopSpeak(); const run = TTS.run; TTS.busy = true; TALK.id = id; TALK.to = to; PLAYER.src = talkUrl(id); let set = !from;
  const go = () => { if (!set && PLAYER.readyState) { set = true; PLAYER.currentTime = from; } };
  const fin = playEnd = () => { if (playEnd !== fin) return; playEnd = null; TALK.pos[id] = to ? to : PLAYER.ended ? 0 : PLAYER.currentTime; ['onended', 'onerror', 'ontimeupdate', 'onloadedmetadata', 'onpause'].forEach(k => PLAYER[k] = null); talkShow(id, false); };
  PLAYER.onloadedmetadata = go; PLAYER.onended = () => { fin(); TTS.busy = false; }; PLAYER.onpause = () => { if (!PLAYER.ended && run === TTS.run) { fin(); TTS.busy = false; } };
  PLAYER.onerror = () => { fin(); TTS.busy = false; toast('The sound did not load. Are you online?'); };
  PLAYER.ontimeupdate = () => { go(); if (!set) return; if (to && PLAYER.currentTime >= to - .06) { PLAYER.pause(); return; } talkShow(id, true); };
  PLAYER.defaultPlaybackRate = PLAYER.playbackRate = TALK.rate; if ('mediaSession' in navigator && window.MediaMetadata) { const el = talkEl(id); navigator.mediaSession.metadata = new MediaMetadata({ title: el ? el.dataset.name : 'Deutsch', artist: 'Deutsch ' + LV, artwork: [{ src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' }] }); }
  const el = talkEl(id); if (el) el.classList.add('on'); PLAYER.play().catch(() => { if (playEnd === fin) { fin(); TTS.busy = false; } });
}
/* T = { id, title, en, sit, lines: [[who, German, English]], items, kick, prev } */
function talkHTML(t) {
  const V = VOICE[t.id]; if (!V) return '';
  return `<div class="card talk" data-talk="${esc(t.id)}" data-text="0" data-name="${esc(t.title)}">${t.kick ? `<p class="tkk">${t.kick}</p>` : ''}<h2 lang="de">${esc(t.title)}</h2>${t.en ? `<p class="tken">${esc(t.en)}</p>` : ''}${t.prev ? `<p class="sit"><b>So far:</b> ${esc(t.prev)}</p>` : ''}${t.sit ? `<p class="sit">${t.sit}</p>` : ''}
    <div class="tkp"><button class="tkb" data-act="tkplay" aria-label="Play">${ic('play')}<i></i></button><div class="tkm"><input class="tkr" type="range" min="0" max="1000" value="0" aria-label="Position"><span class="tkt">0:00 / ${mmss(V.d)}</span></div><button class="tks" data-act="tkrate" aria-label="Speed">${TALK.rate === 1 ? '1×' : 'slow'}</button></div>
    ${t.exam ? '' : `<p class="note tkh">First listen without the text. Then open it and read along.</p>
    <button class="btn ghost full tkx" data-act="tktext">Show the text</button>
    <div class="tkls" hidden><p class="taph">Tap a line to hear it again and see it in English.</p>${t.lines.map(([w, de, en], i) => `<button class="tkl${w === 'N' ? ' nar' : ''}" data-act="tkline" data-i="${i}">${w === 'N' ? '' : `<b lang="de">${esc(w)}</b>`}<span lang="de">${esc(de)}</span><em lang="en">${esc(en || '')}</em></button>`).join('')}<button class="btn ghost full" data-act="tken">Show all in English</button></div>`}</div>`;
}
async function playRec(de) { const run = TTS.run; for (const k of recKeys(de)) { if (run !== TTS.run) return false; if (!await playKey(k)) return false; } return run === TTS.run; }
/* true when the word was played to the end */
async function sayWord(de) {
  stopSpeak(); const run = TTS.run; TTS.busy = true; let ok = false;
  if (hasRec(de)) { ok = await playRec(de); if (!ok && run === TTS.run) toast('The recording did not load. Are you online?'); }
  else { await speakOne(de); ok = true; }
  if (run !== TTS.run) return false; TTS.busy = false; return ok;
}
/* plurals and Perfekt forms have recordings too; without one it stays quiet */
const formRec = t => hasRec(t) ? t : (x => hasRec(x) ? x : '')(String(t || '').replace(/\s*\(.*?\)/g, '').trim().split(/\s+/).pop());
const sayForm = t => { const x = formRec(t); return x ? sayWord(x) : stopSpeak(); };
const sayW = (de, label = 'Listen') => `<button class="say${hasRec(de) ? ' real' : ''}" data-act="sayw" data-w="${esc(de)}" aria-label="${esc(label)}: ${esc(de)}" title="${hasRec(de) ? 'Real voice' : 'Computer voice'}"></button>`;
function stopSpeak() { if (playEnd) { const f = playEnd; PLAYER.pause(); f(false); } TTS.run++; TTS.busy = false; if ('speechSynthesis' in window) speechSynthesis.cancel(); $$('.say.playing').forEach(b => b.classList.remove('playing')); }
async function playLines(lines, btn, gap = 350) {
  stopSpeak(); const run = TTS.run; TTS.busy = true; btn && btn.classList.add('playing');
  const voiceOf = {}; let nv = 0;
  for (const l of lines) {
    if (run !== TTS.run) break;
    const who = l.s || '_'; if (!(who in voiceOf)) voiceOf[who] = l.v ?? nv++;
    await speakOne(l.t, voiceOf[who], l.r || 1);
    await sleep(l.pause ?? gap);
  }
  if (run === TTS.run) { TTS.busy = false; btn && btn.classList.remove('playing'); }
}
/* \b does not know ä, ö, ü and ß; old phones without lookbehind keep the plain pattern */
const chkRe = (p, f) => { const L = '[A-Za-zÄÖÜäöüß0-9]'; try { return new RegExp(p.replace(/\\b/g, `(?:(?<!${L})(?=${L})|(?<=${L})(?!${L}))`), f); } catch (e) { return new RegExp(p, f); } };

/* ---------------- text helpers ---------------- */
const fold = s => s.normalize('NFC').toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
const norm = s => String(s ?? '').normalize('NFC').trim().replace(/[„“”"‚‘’']/g, '').replace(/\s+/g, ' ').replace(/[.!?,;:]+$/, '').trim();
function judge(given, ans) {
  const g = norm(given); if (!g) return 0;
  for (const a of String(ans).split('|')) {
    const n = norm(a);
    if (g === n) return 2;
    if (g.toLowerCase() === n.toLowerCase() || fold(g) === fold(n)) return 1;
  }
  return 0;
}
/* vocabulary answers: brackets, slashes and dots in the headword are optional */
const deForms = de => {
  const strip = x => x.replace(/\([^)]*\)/g, ' ').replace(/\+\s*(Akk|Dat)\.?/g, ' ').replace(/…/g, ' ').replace(/\s+/g, ' ').trim();
  const open = x => x.replace(/\+\s*(Akk|Dat)\.?/g, ' ').replace(/[()…]/g, ' ').replace(/\s+/g, ' ').trim();
  const sh = /^(der|die|das) \S+ \(([A-ZÄÖÜ][a-zäöüß]+)\)$/.exec(de); /* die Mathematik (Mathe) */
  const both = /^der \/ die (\S+)$/.exec(de); return [...new Set([de, ...(both ? ['der ' + both[1], 'die ' + both[1]] : []), ...(sh ? [sh[1] + ' ' + sh[2]] : []), ...(/\+ (Akk|Dat)|…/.test(de) ? [de.replace(/\s*\(?\s*\+ (Akk|Dat)\.\)?/, '').replace(/[()]/g, ''), de.replace(/[()]/g, ''), de.replace(/\s*\([^)]*\)/, '').replace(/ …/g, ''), de.replace(/\s*\([^)]*\)/, '')] : []), ...String(de).split(' / ')].flatMap(x => [x, strip(x), open(x)]).filter(Boolean))];
};
const glossKeys = en => String(en).replace(/\([^)]*\)/g, ' ').split(/[,;:]/).map(x => x.trim().toLowerCase().replace(/^(to|a|an|the)\s+/, '')).filter(x => x.length > 1);
const lev = (a, b) => { const d = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { let p = d[0]; d[0] = i; for (let j = 1; j <= b.length; j++) { const t = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = t; } } return d[b.length]; };
/* r: 2 right, 1 right but check spelling, 0 wrong. alt: another correct German word for the same English. */
function gradeWord(given, v) {
  const forms = deForms(v.de).join('|'), r = judge(given, forms); if (r) return { r, msg: r === 1 ? 'Check capitals and umlauts.' : '' };
  const g = norm(given); if (!g) return { r: 0, msg: '' };
  if (/^(\(sich\)|sich) /.test(v.de) && judge(g, deForms(v.de).map(f => f.replace(/^sich /, '')).join('|'))) return { r: 1, msg: 'Right. Learn it together with sich.' };
  if (v.pl && /^die /i.test(g) && judge(g, v.pl)) return { r: 0, msg: 'That is the plural. This card asks for one: the singular.' };
  const keys = glossKeys(v.en);
  const alt = allVocab().concat(window.A2W || []).find(x => x.de !== v.de && judge(g, deForms(x.de).join('|')) && glossKeys(x.en).some(k => keys.includes(k)));
  if (alt && twin(alt.de, v.de)) return { r: 0, alt };
  const o = ALSO[v.de] || ALSO[v.de.split(' / ')[0]]; if (o && judge(g, o[0])) { const L = o[0].split('|'), t = L.find(x => judge(g, x)), w = L.find(x => new RegExp('^(der|die|das) ' + t + '$').test(x)); return { r: 0, alt: { de: w || t } }; }
  if (alt) return { r: 0, msg: `„${alt.de}“ = ${alt.en}.` }; /* the same English word, another meaning */
  const m = /^(der|die|das)\s+(.*)$/.exec(v.de);
  if (m) { const gm = /^(?:(der|die|das)\s+)?(.*)$/i.exec(g);
    if (deForms(v.de).some(f => { const x = /^(der|die|das)\s+(.*)$/.exec(f); return x && fold(x[2]) === fold(gm[2]); })) return { r: 0, msg: gm[1] ? `The word is right, but the article is ${m[1]}, not ${gm[1].toLowerCase()}.` : `The word is right. Learn it with its article: ${m[1]}.` }; }
  const oth = allVocab().concat(window.A2W || []).find(x => x.de !== v.de && judge(g, deForms(x.de).join('|')) === 2); if (oth) return { r: 0, msg: `„${oth.de}“ = ${oth.en}.` }; /* another word, not a slip */
  const low = g.toLowerCase(), pre = g.length > 4 && deForms(v.de).map(f => f.toLowerCase()).find(f => /^(ab|an|auf|aus|be|ein|ent|er|los|mit|nach|statt|teil|über|um|unter|ver|vor|weg|zu|zurück|zusammen)$/.test(f.endsWith(low) ? f.slice(0, -low.length) : '')); if (pre) return { r: 0, msg: `Nearly: the front part is missing. It is ${pre.slice(0, -low.length)} + ${low}.` };
  if (g.length > 4 && deForms(v.de).some(f => lev(fold(g), fold(f)) <= 2)) return { r: 0, msg: 'Very close. Compare the spelling.' };
  return { r: 0, msg: '' };
}
/* words with really the same meaning. Two words can have the same English and another meaning: liegen and lügen are both „to lie“ */
const TWINS = new Set('sich setzen=(sich) setzen;reservieren=buchen;zusammenwohnen=zusammenleben;das Poster=das Plakat;das Handy=das Mobiltelefon;benutzen=verwenden;spannend=aufregend;lustig=witzig;billig=günstig;finden=meinen;glauben=meinen;einschalten=anmachen;zusagen=annehmen;absagen=ablehnen;ärgerlich=nervig;nervig=blöd;aussehen=wirken;dumm=blöd;wunderbar=großartig;das Gleis=der Bahnsteig;der Platz=der Sitzplatz;vereinbaren=ausmachen;vorhaben=planen;einpacken=packen;ruhig=leise;die Hilfe=die Unterstützung;unbedingt=auf jeden Fall;der Wettbewerb=der Wettkampf;die Ausdauer=die Kondition;der Stock=das Stockwerk;reden=sprechen;reden=sich unterhalten;sprechen=sich unterhalten;bieten=anbieten;das Benehmen=das Verhalten;sich entscheiden=sich entschließen;sich entscheiden=beschließen;sich entschließen=beschließen;die Rundreise=die Rundfahrt;gucken=schauen;gucken=zuschauen;schauen=zuschauen;beobachten=zuschauen;das Andenken=das Souvenir;entspannt=locker;die Strecke=die Distanz;merken=feststellen;das Gebiet=die Region;der Start=der Beginn;Bescheid geben=Bescheid sagen;dorthin=dahin;sich aufhalten=sich befinden;die Technik=die Technologie;die Taste=der Knopf;festlegen=festsetzen;die Anleitung=die Gebrauchsanweisung;die Auswahl=die Wahl;das Sonderangebot=die Aktion;gratis=kostenlos;anschaffen=besorgen;die Quittung=der Kassenbon;die Quittung=der Beleg;der Kassenbon=der Beleg;verlangen=fordern;kaputtgehen=brechen;kaputtmachen=brechen;überprüfen=kontrollieren;herausfinden=erfahren;herausfinden=feststellen;der Grund=die Begründung;ständig=dauernd;überhaupt nicht=gar nicht;nutzen=gebrauchen;nutzen=einsetzen;nutzen=anwenden;gebrauchen=anwenden;einsetzen=anwenden;gebrauchen=einsetzen;das Netz=das Netzwerk;überlegen=nachdenken;der Fachmann=der Experte;daher=deswegen;die Urkunde=das Zertifikat;neulich=kürzlich;anfangs=zunächst;geschehen=sich ereignen;geschehen=vorkommen;sich ereignen=vorkommen;das Unglück=die Katastrophe;die Wirklichkeit=die Realität;merkwürdig=seltsam;hinterher=nachher;die Anzeige=die Annonce;die Stärke=die Kraft;anstellen=beschäftigen;die Abteilung=der Bereich;der Leiter=der Direktor;annehmen=akzeptieren;vergeblich=umsonst;die Arbeitsstelle=die Beschäftigung;die Beschäftigung=die Tätigkeit;die Beschäftigung=die Aktivität;die Tätigkeit=die Aktivität;erforderlich=nötig;die Mappe=der Ordner;betreuen=pflegen;betreuen=sorgen;betreuen=achten;sorgen=pflegen;sorgen=achten;spülen=abwaschen;die Mülltonne=der Abfalleimer;das Material=der Stoff;reichen=ausreichen;reichen=genügen;ausreichen=genügen;höchstens=maximal;der Dreck=der Schmutz;sinnvoll=vernünftig;brennen=verbrennen;die Gaststätte=die Kneipe;gering=niedrig;etwa=ungefähr;vor allem=besonders;vermutlich=voraussichtlich;vermuten=schätzen;ernst=ernsthaft;der Vortrag=das Referat;der Verwandte=der Angehörige;fair=gerecht;klären=regeln;unterstützen=fördern;die Unterstützung=die Förderung;der Patient=der Kranke;wieso=weshalb;die Behandlung=die Therapie;stoppen=stehen bleiben;übertragen=senden;beliebt=populär;der Bericht=die Reportage;ankündigen=bekannt geben;die Abbildung=die Darstellung;das Detail=die Einzelheit;wählen=aussuchen;verhaften=festnehmen;das Verbrechen=die Tat;rauf=aufwärts;runter=abwärts;die Geschwindigkeit=das Tempo;der Flur=der Gang;innen=drin;sich etwas leisten=sich leisten;rechnen=berechnen;das Fest=die Feier;der Lehrling=der Auszubildende;worum=worüber;die Etage=der Stock;die Etage=das Stockwerk;der Augenblick=der Moment;geschehen=passieren;sich ereignen=passieren;vermutlich=wahrscheinlich;voraussichtlich=wahrscheinlich;nutzen=benutzen;nutzen=verwenden;gebrauchen=benutzen;gebrauchen=verwenden;einsetzen=benutzen;einsetzen=verwenden;anwenden=benutzen;anwenden=verwenden;überprüfen=checken;kontrollieren=checken;merken=bemerken;die Distanz=die Entfernung;die Strecke=die Entfernung;die Broschüre=der Prospekt;die Änderung=die Veränderung;das Gebiet=die Gegend;die Umgebung=die Gegend;der Empfang=die Rezeption;untersagt=verboten;der Sitz=der Platz;der Sitz=der Sitzplatz;die Ansage=die Durchsage;ausschalten=ausmachen;überflüssig=unnötig;der Rabatt=die Ermäßigung;der Monitor=der Bildschirm;gelingen=klappen;der Pfleger=der Krankenpfleger;die Gelegenheit=die Möglichkeit;die Gelegenheit=die Chance;annehmen=zusagen;die Arbeitsstelle=die Stelle;die Arbeitsstelle=der Arbeitsplatz;erforderlich=notwendig;nötig=notwendig;der Dienst=die Schicht;betreuen=aufpassen;achten=aufpassen;der Abfall=der Müll;still=ruhig;still=leise;die Frucht=das Obst;die Nachspeise=der Nachtisch;mittlerweile=inzwischen;aufschreiben=notieren;versäumen=verpassen;besprechen=diskutieren;das Verhältnis=die Beziehung;zumindest=mindestens;zumindest=wenigstens;die Klinik=das Krankenhaus;klagen=sich beschweren;die Medizin=das Medikament;siegen=gewinnen;die Kamera=der Fotoapparat;furchtbar=schrecklich;das Magazin=die Zeitschrift;der Hörer=der Zuhörer;gucken=ansehen;schauen=ansehen;die Abbildung=das Bild;farbig=bunt;die Erzählung=die Geschichte;wählen=auswählen;der Pass=der Reisepass;die Versammlung=die Besprechung;sich beteiligen=teilnehmen;die Vorschrift=die Regel;die Botschaft=die Nachricht;jedoch=allerdings;die Atmosphäre=die Stimmung;dekorieren=schmücken;nirgendwo=nirgends;drin=drinnen;eilen=sich beeilen;das Portemonnaie=die Geldbörse;der Ofen=der Backofen;das Unglück=der Unfall;produzieren=herstellen;aussuchen=auswählen;verpacken=einpacken;verpacken=packen;die Reklame=die Werbung;besorgen=holen'.split(';'));
const twin = (a, b) => { const k = x => x.replace(/^\((.*?)\) /, '$1 ').replace(/\s*\([^)]*\)/g, '').replace(/^sich /, '').split(' / ')[0].trim(), A = k(a), B = k(b); return A === B || (twin.s = twin.s || new Set([...TWINS].map(p => p.split('=').map(k).sort().join('=')))).has([A, B].sort().join('=')); };
/* right words that are not cards of the site */
const ALSO = { wieso: ['warum|weshalb', 'warum'], 'Verzeihung!': ['Entschuldigung|Entschuldigung!', 'Entschuldigung'], bloß: ['nur'], dauernd: ['immer|ständig'], nachher: ['später|danach'], 'das Krankenhaus': ['die Klinik|Klinik', 'die Klinik'], 'die Prüfung': ['der Test|das Examen|die Klausur|Test|Examen|Klausur', 'der Test'], 'der Müll': ['der Abfall|Abfall', 'der Abfall'], 'das Hauptgericht': ['die Hauptspeise|Hauptspeise', 'die Hauptspeise'], 'das Badezimmer': ['das Bad|Bad', 'das Bad'], 'das Sofa': ['die Couch|Couch', 'die Couch'], 'der Stift': ['der Kugelschreiber|der Kuli|Kugelschreiber|Kuli', 'der Kugelschreiber'], 'schrecklich': ['furchtbar', 'furchtbar'], 'notwendig': ['nötig', 'nötig'], 'großartig': ['toll|super|wunderbar', 'toll'], 'die Auskunft': ['die Information|Information', 'die Information'], 'herstellen': ['produzieren', 'produzieren'], 'notieren': ['aufschreiben', 'aufschreiben'], 'täglich': ['jeden Tag', 'jeden Tag'], 'wöchentlich': ['jede Woche', 'jede Woche'], 'klappen': ['funktionieren', 'funktionieren'], 'der Karton': ['die Kiste|die Schachtel|die Box|Kiste|Schachtel|Box', 'die Kiste'], 'passieren': ['geschehen', 'geschehen'], 'blöd': ['doof|dumm', 'doof'], 'der / die Angestellte': ['der Mitarbeiter|die Mitarbeiterin|Mitarbeiter|Mitarbeiterin', 'der Mitarbeiter'], 'die Geldbörse': ['das Portemonnaie|der Geldbeutel|das Portmonee|Portemonnaie|Geldbeutel|Portmonee', 'das Portemonnaie'], 'der Pullover': ['der Pulli|Pulli', 'der Pulli'], 'das Medikament': ['die Medizin|das Arzneimittel|Medizin|Arzneimittel', 'die Medizin'], 'der Arzt': ['der Doktor|Doktor', 'der Doktor'], 'deswegen': ['deshalb|darum|daher', 'deshalb'], 'nun': ['jetzt', 'jetzt'], 'anfangs': ['am Anfang|zuerst', 'am Anfang'], 'bisher': ['bis jetzt', 'bis jetzt'], 'fliehen': ['flüchten', 'flüchten'], 'merkwürdig': ['komisch|seltsam', 'komisch'], 'hinterher': ['danach|nachher|später', 'danach'], 'das Poster': ['das Plakat|Plakat', 'das Plakat'], 'die Nachricht': ['die Mitteilung|Mitteilung', 'die Mitteilung'], 'der Bahnsteig': ['das Gleis|Gleis', 'das Gleis'], 'das Gehalt': ['der Lohn|Lohn', 'der Lohn'], 'der Backofen': ['der Ofen|Ofen', 'der Ofen'], 'das Gericht': ['das Essen|die Speise|Essen|Speise', 'das Essen'], 'reservieren': ['buchen', 'buchen'], 'probieren': ['kosten', 'kosten'], 'das Stockwerk': ['der Stock|die Etage|Stock|Etage', 'der Stock'], 'reden': ['sprechen', 'sprechen'], 'das Brötchen': ['die Semmel|Semmel', 'die Semmel'], 'das Fest': ['die Feier|die Party|Feier|Party', 'die Feier'], 'versuchen': ['probieren', 'probieren'], 'der Magen': ['der Bauch|Bauch', 'der Bauch'], 'anfangen (mit + Dat.)': ['beginnen', 'beginnen'], gemeinsam: ['zusammen'], 'der Nachtisch': ['die Nachspeise|das Dessert|Nachspeise|Dessert', 'die Nachspeise'], glücklich: ['froh'], meistens: ['meist|normalerweise'], lecker: ['köstlich'], 'das Handy': ['das Smartphone|Smartphone', 'das Smartphone'], deshalb: ['darum|deswegen'], benutzen: ['nutzen|verwenden'], einschalten: ['anschalten|anmachen'], 'die Mannschaft': ['das Team|Team', 'das Team'], 'der Verein': ['der Club|der Klub|Club|Klub', 'der Club'], 'die Ermäßigung': ['der Rabatt|Rabatt', 'der Rabatt'], 'das Lied': ['der Song|Song', 'der Song'], 'die Feier': ['die Party|Party', 'die Party'], 'die Party': ['die Feier|die Fete|Feier', 'die Feier'], bereits: ['schon'], daher: ['deshalb|deswegen|darum'], 'die Mülltonne': ['der Mülleimer|Mülleimer', 'der Mülleimer'], ausreichend: ['genug'], 'die Gaststätte': ['das Restaurant|das Lokal|Restaurant', 'das Restaurant'], reinigen: ['putzen|sauber machen'], 'der Rechner': ['der Computer|der PC|Computer', 'der Computer'], 'die Konfitüre': ['die Marmelade|Marmelade', 'die Marmelade'], 'die Nachspeise': ['das Dessert|Dessert', 'das Dessert'], 'das Hähnchen': ['das Hühnchen|Hühnchen', 'das Hühnchen'], 'die Zeitschrift': ['das Magazin|Magazin', 'das Magazin'], 'die Mailbox': ['die Mobilbox|Mobilbox', 'die Mobilbox'], manchmal: ['ab und zu'], froh: ['glücklich'], häufig: ['oft'], sofort: ['gleich'], 'plötzlich': ['auf einmal'], anfangen: ['beginnen'], kriegen: ['bekommen'], 'wütend': ['böse|sauer', 'böse'], 'der Stock': ['die Etage|Etage', 'die Etage'], 'der Aufzug': ['der Fahrstuhl|der Lift|Fahrstuhl|Lift', 'der Fahrstuhl'], 'der Chef': ['der Boss|Boss', 'der Boss'], 'die Bibliothek': ['die Bücherei|Bücherei', 'die Bücherei'], 'das Fahrrad': ['das Rad|Rad', 'das Rad'], 'die Fahrkarte': ['das Ticket|der Fahrschein|Ticket|Fahrschein', 'das Ticket'], 'die Besprechung': ['das Meeting|Meeting', 'das Meeting'] };
const synHint = (alt, v) => `„${alt.de}“ is right too. I am looking for another word: it starts with „${v.de.replace(/^(der|die|das|sich)\s+/, '').replace(/^\(sich\)\s*/, '')[0]}“.`;
/* the example sentence with the word blanked out, as a hint */
function clozeOf(v) {
  if (!v.ex) return ''; const bare = x => String(x || '').replace(/^(der|die|das|sich)\s+/, '');
  for (const f of deForms(v.de).map(bare)) { if (f.length < 3) continue; const i = v.ex.toLowerCase().indexOf(f.toLowerCase()); if (i < 0) continue;
    const a = v.ex[i - 1], z = v.ex[i + f.length]; if ((a && /[a-zäöüß]/i.test(a)) || (z && /[a-zäöüß]/i.test(z))) continue; return v.ex.slice(0, i) + '_____' + v.ex.slice(i + f.length); }
  return '';
}
/* a verb changes in its example, so it cannot be blanked out: then the English sentence shows which meaning it is */
const hintOf = v => clozeOf(v) || (v.ex && (window.EN || {})[v.ex] ? 'Like in: ' + window.EN[v.ex] : '');
const words = s => fold(String(s)).replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(Boolean);
function artClass(de) { const m = /^(der|die|das)\s/.exec(de); return m ? 'art-' + m[1] : ''; }
const deHTML = de => String(de).split(' / ').map(x => { const m = /^(der|die|das)(\s.*)?$/.exec(x); return m ? `<span class="art-${m[1]}">${m[1]}</span>${esc(m[2] || '')}` : esc(x); }).join(' / ').replace(/\([^()]{2,14}\)/g, m => m.replace(/ /g, '\u00a0')); /* "(für + Akk.)" stays on one line */
const toast = (t) => {
  const q = toast.q = toast.q || []; if (q.includes(t)) return; q.push(t); if (q.length > 3) q.splice(1, 1); if (toast.busy) return;
  const next = () => { const m = q.shift(); const el = $('#toast'); if (!m) { toast.busy = 0; el.classList.remove('on'); return; } toast.busy = 1; el.textContent = m; el.classList.add('on'); toast.tm = setTimeout(next, q.length ? 1700 : 2200); };
  next();
};
toast.clear = () => { clearTimeout(toast.tm); toast.busy = 0; toast.q = []; $('#toast').classList.remove('on'); };
const sayBtn = (t, label = 'Anhören') => `<button class="say" data-act="say" data-t="${esc(t)}" aria-label="${esc(label)}"></button>`;

/* ---------------- SRS (simplified SM-2) ---------------- */
function schedule(c, q) {
  c = Object.assign({ e: 2.5, i: 0, r: 0, l: 0 }, c || {});
  const t = ymd();
  if (q === 0) { c.r = 0; c.l++; c.i = 0; c.e = Math.max(1.3, c.e - 0.2); c.d = t; return c; }
  if (c.r === 0) c.i = q === 3 ? 3 : 1;
  else if (c.r === 1) c.i = q === 1 ? 2 : q === 2 ? 3 : 6;
  else c.i = Math.max(c.i + 1, Math.round(c.i * (q === 1 ? 1.2 : q === 2 ? c.e : c.e * 1.3)));
  c.e = Math.max(1.3, c.e + (q === 1 ? -0.15 : q === 3 ? 0.15 : 0));
  c.r++; c.d = addDays(t, c.i); return c;
}
function allCards(n) { const K = KAP[n]; return K ? K.vocab : []; }
async function cardPool(n) { const s = await getDoc('srs-k' + n); s.c = s.c || {}; s.custom = s.custom || []; return { s, cards: [...allCards(n), ...s.custom] }; }
async function dueCards() {
  const t = ymd(), out = [], seen = {};
  for (const n of Object.keys(KAP)) { const { s, cards } = await cardPool(+n); for (const c of cards) { const st = s.c[c.id]; if (!st || st.d > t) continue;
    const k = fold(c.de); if (seen[k]) { seen[k].twins.push({ n: +n, id: c.id }); continue; } out.push(seen[k] = { n: +n, c, twins: [] }); } }
  return out;
}
const isCore = (K, v) => !K.core || K.core.includes(v.id);
const req = a => a.filter(x => !x.opt);
const optOf = a => a.filter(x => x.opt);
/* time estimates for the core path (minutes) */
function MINS(K) {
  const sp = { shadow: 6, role: 10, cards: 8, talk: 8 };
  const m = {
    woerter: Math.round(coreOf(K).length * 0.7),
    grammatik: K.grammar.reduce((a, g) => a + 5 + Math.round((g.items.length + buildOf(g).length) * 0.45), 0),
    hoeren: (STORY[K.n] ? 8 : 0) + (ownWay(K) ? talksOf(K).length * 9 + 5 : K.extra ? req(K.hoeren).length * 9 + 5 : window.BUCH[K.n].filter(r => !r.x).length * 5),
    lesen: req(K.lesen).length * 9,
    schreiben: req(K.schreiben).reduce((a, x) => a + (x.max <= 30 ? 7 : x.min < 40 ? 12 : 15), 0),
    sprechen: req(K.sprechen).reduce((a, x) => a + (sp[x.t] || 8), 0),
    aussprache: 6,
    test: Math.round(K.test.items.length * 0.5)
  };
  m.total = PARTS.reduce((a, k) => a + m[k], 0);
  return m;
}
const fmtH = m => { const q = Math.round(m / 15) / 4, h = Math.floor(q), f = q - h; return (h ? h : '') + (f === .25 ? '¼' : f === .5 ? '½' : f === .75 ? '¾' : '') + ' h'; }, leftH = m => m < 8 ? 'a few minutes left' : 'about ' + fmtH(m) + ' left';
const CORE = new Map(), coreOf = K => CORE.get(K) || (CORE.set(K, K.vocab.filter(v => isCore(K, v))), CORE.get(K)); /* asked for all the time, never changes */
/* our own story, one episode in every chapter, and our own short dialogues */
const STORY = Object.fromEntries(Object.entries(window.STORY || {}).filter(([n]) => VOICE[`k${n}-story`])), avg = a => a.reduce((x, y) => x + y, 0) / a.length;
const talksOf = K => ((window.TALKS || {})[K.n] || []).concat(K.hoeren.filter(h => h.lines && !h.buch)).filter(h => VOICE[h.id]);
const ownVal = (K, p) => { const t = talksOf(K); return t.length ? t.reduce((a, h) => a + Math.min(1, ((p.ex || {})[h.id] || 0) / .7), 0) / t.length : 0; };
async function chProg(n) {
  const K = KAP[n]; const p = await getDoc('prog-k' + n), s = await getDoc('srs-k' + n);
  const ex = p.ex || {}, c = s.c || {};
  const sc = ids => ids.length ? ids.reduce((a, id) => a + ((ex[id] || 0) >= 0.7 ? 1 : (ex[id] || 0)), 0) / ids.length : 1;
  const parts = {
    woerter: coreOf(K).reduce((a, v) => a + (c[v.id] ? 1 : (p.vh || {})[v.id] ? .5 : 0), 0) / coreOf(K).length, /* heard = half, right in the quiz = all */
    grammatik: sc(K.grammar.flatMap(g => buildOf(g).length ? [g.id, g.id + '-b'] : [g.id])),
    hoeren: ownWay(K) ? sc([...(STORY[n] ? ['k' + n + '-story'] : []), ...talksOf(K).map(h => h.id), K.diktat.id]) : avg([...(STORY[n] ? [sc(['k' + n + '-story'])] : []), Math.max(bookVal(K, p), sc([...req(K.hoeren).map(h => h.id), K.diktat.id]), ownVal(K, p))]), /* the story, and the list for the book or our own listening */
    lesen: sc(req(K.lesen).map(x => x.id)),
    schreiben: !isB1 && !K.extra && !p.wv && (p.w || {})[req(K.schreiben)[0].id] ? 1 /* finished before 26 Dec 2026, when there was only one normal text */ : req(K.schreiben).filter(w => (p.w || {})[w.id]).length / req(K.schreiben).length,
    sprechen: req(K.sprechen).filter(x => (p.s || {})[x.id]).length / req(K.sprechen).length,
    aussprache: sc([K.aussprache.id]),
    test: sc([K.test.id])
  };
  for (const k of PARTS) if ((p.stx || {})[k]) parts[k] = 1; /* a finished step stays finished, also when the course changes */
  return { parts, pct: PARTS.reduce((a, k) => a + parts[k], 0) / PARTS.length };
}

/* ---------------- exercises ---------------- */
function itemHTML(set, it, i) {
  const nm = set.id + '-' + i;
  let h = ''; const eb = ' <button class="qen" data-act="qen" aria-label="Show English for this question">EN</button>', et = it.en ? `${eb}<span class="tr">${esc(enQ(it))}</span>` : '';
  if (it.t === 'gap') {
    const parts = it.q.split('___'); h = parts.map((p, k) => esc(p) + (k < parts.length - 1 ? `<input class="gap" data-g="${k}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="${k < parts.length - 2 ? 'next' : 'done'}" aria-label="Gap ${k + 1}" style="width:${Math.max(4, (String(it.a[k]).split('|')[0].length + 2))}ch">` : '')).join(''); if (et) h = `<div class="q hs">${h}${et}</div>`;
  } else if (it.t === 'mc' || it.t === 'tf') {
    const o = it.t === 'tf' ? ['richtig', 'falsch'] : it.o, mixO = it.t === 'mc' && !o.includes('Nein') && (set.free || /-(g\d+(-x)?|test)$/.test(set.id)), ord = o.map((_, k) => k);
    const hs = it.en && !window.EN[it.q], qh = hs ? esc(it.q) + et : T(it.q); h = `<div class="q${hs ? ' hs' : ''}">${qh}${!hs && set.quiet && qh.includes('class="tr"') ? eb : ''}${set.easy && it.t === 'mc' && o.length > 2 ? ' <button class="qen half" data-act="half" aria-label="Take away one wrong answer">Take one away</button>' : ''}</div><div class="opts">${(mixO ? shuffle(ord) : ord).map(k => `<label class="opt"><input type="radio" name="${esc(nm)}" value="${k}"><span>${esc(o[k])}</span></label>`).join('')}</div>`;
  } else if (it.t === 'order') {
    const toks = it.w.split(' ').concat(it.x || []);
    h = `${it.say ? set.free ? '<div class="q oq">Say it in German: tap the words in the right order. Some words are wrong here.</div>' : '' : `<div class="q hs oq"><span>Put the words in order.</span>${et}</div>`}${it.pre ? `<div${it.say ? ' class="bpre" lang="de"' : ''}>${esc(it.pre)}</div>` : ''}${it.say ? `<div class="q bsay" lang="en">${esc(it.say)}</div>${helpP(it.h)}` : ''}<div class="order"><div class="ans" aria-label="Your answer"></div><div class="pool">${shuffle(toks).map(w => `<button class="tile" data-act="tile">${esc(w)}</button>`).join('')}</div></div>`;
  } else if (it.t === 'dik') {
    h = `<div class="row">${sayBtn(it.s, 'Play sentence')}<button class="btn sm ghost" data-act="say" data-t="${esc(it.s)}" data-r="0.7">slow</button></div><input class="gap" style="width:100%;text-align:left;margin-top:6px" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="What do you hear?">`;
  } else if (it.t === 'write') {
    h = `<div>${T(it.q)}</div><input class="gap" style="width:100%;text-align:left;margin-top:6px"${/^\d{5,}$/.test(String(it.a).split('|')[0]) ? ' inputmode="tel"' : ''} autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="Answer">`;
  } else if (it.t === 'tr') h = `${it.pre ? `<div class="bpre" lang="de">${esc(it.pre)}</div>` : ''}<div class="q bsay" lang="en">${esc(it.q)}</div>${it.n ? `<p class="note">${esc(it.n)}</p>` : ''}${helpP(it.h)}<textarea class="gap tra" rows="2" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="Auf Deutsch …" aria-label="The sentence in German"></textarea>`;
  const tp = it._src ? topicOf(it, it._src) : null;
  return `<li data-i="${i}"${set.free && it.t === 'order' && it.en ? ' class="showtr"' : ''}>${tp ? `<p class="from">${KN(tp.n)}<span> · ${esc(tp.title)}</span></p>` : ''}${h}<div class="fb"></div></li>`;
}
function exHTML(set, opts = {}) {
  A.sets[set.id] = set; const n = set.items.length;
  return `<section class="ex${set.noen ? ' noen' : ''}${set.quiet ? ' quiet' : ''}" data-set="${esc(set.id)}" data-q="0">${set.title ? `<h3>${T(set.title)}</h3>` : ''}${set.instr ? `<p class="instr">${T(set.instr)}</p>` : ''}
  <div class="qhead"><span class="qn">Question 1 of ${n}</span><span class="best" data-best="${esc(set.id)}"></span></div>
  <div class="dots">${set.items.map((_, i) => `<button data-act="qgo" data-i="${i}" aria-label="Question ${i + 1}"></button>`).join('')}</div>
  <ol class="items">${set.items.map((it, i) => itemHTML(set, it, i)).join('')}</ol>
  <div class="exbar">${UML}<button class="btn" data-act="qcheck">Check</button><button class="btn" data-act="qnext" hidden>Next</button><button class="btn teal" data-act="check" hidden>See result</button></div>
  <div class="result" hidden><div class="ring"><b class="score"></b></div><h4 class="rhead"></h4><p class="rnote"></p><div class="skills"></div><div class="row"><button class="btn teal" data-act="fixbad">Fix my mistakes</button><button class="btn ghost" data-act="showall">See all answers</button><button class="btn ghost" data-act="reset">Start again</button></div></div></section>`;
}
/* one question at a time */
const isDone = li => li.classList.contains('ok') || li.classList.contains('bad');
function nextUndone(lis, i) { for (let k = 1; k <= lis.length; k++) { const j = (i + k) % lis.length; if (!isDone(lis[j])) return j; } return -1; }
function markItem(sec, li, i, ok) { const d = $$('.dots>button', sec)[i]; if (d) { d.classList.toggle('ok', ok); d.classList.toggle('bad', !ok); } $$('input,textarea,.tile', li).forEach(x => x.disabled = true); }
function setQ(sec, i, focus) {
  const lis = $$('.items>li', sec), n = lis.length; if (!n) return; i = Math.max(0, Math.min(n - 1, i)); sec.dataset.q = i;
  lis.forEach((li, k) => li.classList.toggle('cur', k === i));
  $$('.dots>button', sec).forEach((d, k) => d.classList.toggle('cur', k === i));
  $('.qn', sec).textContent = `Question ${i + 1} of ${n}`;
  const done = isDone(lis[i]), nx = nextUndone(lis, i);
  const cb = $('[data-act=qcheck]', sec); cb.hidden = done; cb.textContent = 'Check'; delete cb.dataset.sure; $('.uml', sec).hidden = done || !$('.gap', lis[i]);
  $('[data-act=qnext]', sec).hidden = !done || nx < 0;
  $('[data-act=check]', sec).hidden = !(done && nx < 0);
  if (focus) { const f = done ? $('.exbar .btn:not([hidden])', sec) : $('input:not([type=radio]),textarea,.tile', lis[i]); if (f) f.focus({ preventScroll: true }); }
}
const gapLeft = li => $$('.gap', li).find(x => !x.value.trim());
const isEmpty = li => $('input[type=radio]', li) ? !$('input:checked', li) : $('.order', li) ? !$('.ans .tile', li) : !!gapLeft(li);
function qCheck(sec, key) {
  const set = A.sets[sec.dataset.set], i = +sec.dataset.q, li = $$('.items>li', sec)[i]; if (!li || isDone(li)) return;
  if (isEmpty(li)) { const b = $('[data-act=qcheck]', sec); if (key || !b.dataset.sure || Date.now() - b.dataset.sure < 800) { if (!key && !b.dataset.sure) { b.dataset.sure = Date.now(); b.textContent = 'I don\'t know, show me'; } const f = gapLeft(li); if (f) f.focus(); return; } }
  const it = set.items[i], ok = checkItem(li, it, set); markItem(sec, li, i, ok); saveDraft(sec); setQ(sec, i, true);
  li.classList.add(ok ? 'pulse' : 'shake'); $('.exbar', sec).scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  if (!set.early) noteMistake(it._src || set.id, it, ok, set.id === 'fehler');
}
function qNext(sec) { const lis = $$('.items>li', sec), nx = nextUndone(lis, +sec.dataset.q); if (nx >= 0) setQ(sec, nx, true); if (sec.getBoundingClientRect().top < 0) sec.scrollIntoView({ block: 'start', behavior: 'smooth' }); }
const topicOf = (it, id) => { const src = (it && (it.rl || it._src)) || id, m = /^k(\d+)-(?:g(\d+)|test)/.exec(src || ''); if (!m) return null; const n = +m[1], g = m[2] || (/^g(\d)/.exec(it.s || '') || [])[1]; return g && KAP[n] && KAP[n].grammar[g - 1] ? { n, g: +g, title: KAP[n].grammar[g - 1].title, href: `#k${n}-grammatik/${g}` } : null; };
const lifeOf = n => `#k${n}-ueberblick/2`; /* the text "Life in Germany" */
const SKN = { w: 'Wortschatz', a: 'Aussprache', l: 'Landeskunde' };
function showResult(sec, ok, n) {
  const set = A.sets[sec.dataset.set], pc = Math.round(ok / n * 100);
  sec.classList.add('fin'); sec.classList.remove('all'); $('.result', sec).hidden = false; $('.exbar', sec).hidden = true;
  $('.score', sec).textContent = `${ok}/${n}`; $('.ring', sec).style.setProperty('--p', pc);
  const free = set && set.free, test = set && /-test$/.test(set.id), first = sec.dataset.fixed;
  $('.rhead', sec).textContent = first && test ? 'Mistakes fixed' : free && ok < n ? 'Weiter so!' : ok === n ? 'Perfekt!' : pc >= 70 ? 'Gut gemacht!' : pc >= 45 ? 'Fast geschafft' : 'Noch einmal!';
  $('.rnote', sec).textContent = first && test ? `Your test score stays ${first}/${n}. Start again when you want a new score.` : set && set.nb && ok < n ? 'This is only a preview, so mistakes are fine. Read the rule once more.' : set && set.early ? 'This was extra practice. Every question still comes back on its day.' : free && ok < n ? `${n - ok} will come back tomorrow.` : ok === n ? 'Everything right.' : set && /-(t|x|mix)$/.test(set.id) ? 'Fix the red ones now, while you still remember why.' : pc >= 70 ? 'Passed. Fix the red ones now, while you still remember why.' : test ? 'You need 70 %. Fix your mistakes first, then start again.' : 'You need 70 %. Fix your mistakes, then you are there.';
  if (sec.contains(document.activeElement)) setTimeout(() => { const x = $$('.result .btn', sec).find(y => y.offsetParent); if (x) x.focus({ preventScroll: true }); }, 60);
  $('[data-act=fixbad]', sec).hidden = ok === n; $('[data-act=fixbad]', sec).textContent = `Fix my ${n - ok} mistake${n - ok === 1 ? '' : 's'}`;
  if (test && !first) {
    const K = KAP[+set.id.match(/^k(\d+)/)[1]], by = {};
    $$('.items>li', sec).forEach((li, i) => { const s = set.items[i].s || 'w'; (by[s] = by[s] || [0, 0])[1]++; if (li.classList.contains('ok')) by[s][0]++; });
    $('.skills', sec).innerHTML = '<p class="rnote">Your result by topic. Tap a topic to learn it again.</p>' + Object.keys(by).map(s => { const g = /^g(\d)/.exec(s), [a, b] = by[s], t = g ? K.grammar[g[1] - 1].title : SKN[s], href = g ? `#k${K.n}-grammatik/${g[1]}` : s === 'w' ? `#k${K.n}-woerter` : s === 'a' ? `#k${K.n}-aussprache` : lifeOf(K.n);
      return `<a class="sk${a === b ? ' full' : ''}" href="${href}"><span>${T(t)}</span><span class="bar"><i style="width:${a / b * 100}%"></i></span><b>${a}/${b}</b></a>`; }).join('');
  }
}
/* reopen only the wrong questions */
function fixBad(sec) {
  const set = A.sets[sec.dataset.set], lis = $$('.items>li', sec); let first = -1;
  lis.forEach((li, i) => { if (!li.classList.contains('bad')) return; if (first < 0) first = i;
    const tmp = document.createElement('ol'); tmp.innerHTML = itemHTML(set, set.items[i], i); li.replaceWith(tmp.firstElementChild); const d = $$('.dots>button', sec)[i]; d.classList.remove('bad', 'ok'); });
  if (!sec.dataset.fixed) sec.dataset.fixed = lis.filter(li => li.classList.contains('ok')).length || '0';
  sec.classList.remove('fin', 'all'); $('.result', sec).hidden = true; $('.exbar', sec).hidden = false; saveDraft(sec, 0); setQ(sec, first, true); sec.scrollIntoView({ block: 'start', behavior: 'smooth' });
}
function initEx(sec) {
  const set = A.sets[sec.dataset.set]; if (!set) return;
  let d = null; try { d = A.uid ? JSON.parse(localStorage.getItem(draftKey(set.id)) || 'null') : null; } catch (e) { }
  if (d && d.h ? d.h !== setHash(set) : d && d.v && d.v.length !== set.items.length) d = null; /* the questions have changed since */
  if (d && d.f) { sec.dataset.fixed = d.f; sec.dataset.xp = 1; }
  if (d && d.v) $$('.items>li', sec).forEach((li, i) => { const it = set.items[i], x = d.v[i]; if (x == null || !it) return;
    if (it.t === 'mc' || it.t === 'tf') { const r = $(`input[value="${x}"]`, li); if (r) r.checked = true; }
    else if (it.t === 'order') { for (const w of x) { const t = $$('.pool .tile', li).find(b => b.textContent === w); if (t) $('.ans', li).appendChild(t); } }
    else $$('.gap', li).forEach((inp, k) => { inp.value = x[k] || ''; if (inp.matches('.tra')) setTimeout(grow, 0, inp); });
    if ((d.m || []).includes(i)) li.dataset.own = 1; });
  const lis = $$('.items>li', sec);
  if (d && d.c) { let ok = 0; lis.forEach((li, i) => { const r = checkItem(li, set.items[i], set); markItem(sec, li, i, r); if (r) ok++; }); sec.dataset.xp = 1; setQ(sec, 0); showResult(sec, ok, lis.length); return; }
  for (const i of (d && d.k) || []) if (lis[i]) markItem(sec, lis[i], i, checkItem(lis[i], set.items[i], set));
  const first = lis.findIndex(li => !isDone(li)); setQ(sec, first < 0 ? 0 : first);
}
/* drafts: typed answers survive leaving the page (saved on this device) */
const setHash = set => { let h = 7; for (const c of set.items.map(it => it.t === 'dik' ? it.s : itemKey(it)).join('~')) h = (h * 31 + c.charCodeAt(0)) | 0; return h; };
const draftKey = id => 'a2:' + A.uid + ':draft:' + id;
function saveDraft(sec, checked) {
  if (!sec || !A.uid) return; const set = A.sets[sec.dataset.set]; if (!set) return;
  const lis = $$('.items>li', sec);
  const v = lis.map((li, i) => { const it = set.items[i];
    if (it.t === 'mc' || it.t === 'tf') { const c = $('input:checked', li); return c ? +c.value : null; }
    if (it.t === 'order') return $$('.ans .tile', li).map(b => b.textContent);
    return $$('.gap', li).map(x => x.value); });
  const m = lis.map((li, i) => li.dataset.own ? i : -1).filter(i => i >= 0), k = lis.map((li, i) => isDone(li) ? i : -1).filter(i => i >= 0);
  let old = {}; try { old = JSON.parse(localStorage.getItem(draftKey(set.id)) || '{}') || {}; } catch (e) { }
  try { localStorage.setItem(draftKey(set.id), JSON.stringify({ v, k, c: checked ?? old.c ?? 0, h: setHash(set), f: sec.dataset.fixed || undefined, m: m.length ? m : undefined })); } catch (e) { }
}
function restoreDrafts(root = document) { for (const sec of $$('section.ex', root)) initEx(sec); }
document.addEventListener('input', e => { const sec = e.target.closest && e.target.closest('section.ex'); if (sec) saveDraft(sec); if (e.target.matches && e.target.matches('.tra')) grow(e.target); });
const grow = t => { if (!t.offsetParent) return; t.style.height = 'auto'; t.style.height = t.scrollHeight + 'px'; };
let tapped = 0; /* a tap or number key answers at once, arrow keys only move */
document.addEventListener('pointerdown', e => { if (e.target.closest && e.target.closest('.opt')) tapped = Date.now(); }, true);
document.addEventListener('change', e => { const sec = e.target.closest && e.target.closest('section.ex'); if (!sec) return; saveDraft(sec);
  if (e.target.type === 'radio' && Date.now() - tapped < 1500) { const li = e.target.closest('li'); if (li && li.classList.contains('cur') && !isDone(li)) qCheck(sec); } });
document.addEventListener('keydown', e => { if (!/^[1-4]$/.test(e.key) || FC || e.metaKey || e.ctrlKey || e.altKey || e.target.matches('input:not([type=radio]),textarea,select')) return;
  const sec = $$('section.ex:not(.fin)').find(x => { const r = x.getBoundingClientRect(); return r.bottom > 120 && r.top < innerHeight - 120; }), li = sec && $('li.cur', sec); if (!li || isDone(li)) return; const o = $$('.opt input', li)[+e.key - 1]; if (o) { e.preventDefault(); tapped = Date.now(); o.click(); } });
document.addEventListener('keydown', e => { if (e.key !== 'Enter' || !e.target.matches || !e.target.matches('section.ex input,section.ex .tra')) return; e.preventDefault(); const sec = e.target.closest('section.ex'); const b = $('.exbar .btn:not([hidden])', sec); if (b) b.dataset.act === 'qcheck' ? qCheck(sec, true) : b.click(); });
async function checkSet(sec) {
  const set = A.sets[sec.dataset.set]; let ok = 0;
  $$('.items>li', sec).forEach((li, i) => { const r = checkItem(li, set.items[i], set); markItem(sec, li, i, r); if (r) ok++; });
  saveDraft(sec, 1);
  const sc = ok / set.items.length; showResult(sec, ok, set.items.length);
  if (set.free) { if (!sec.dataset.xp) { sec.dataset.xp = 1; addXP(ok * 2); } if (sc === 1) confetti(50); if (set.done) set.done(sc); updateDueBadge(); return; }
  const n = +set.id.match(/^k(\d+)/)[1]; const p = await getDoc('prog-k' + n); p.ex = p.ex || {};
  if (!sec.dataset.xp) { sec.dataset.xp = 1; addXP(ok * 2); if (ok) $('.rnote', sec).insertAdjacentHTML('beforebegin', `<span class="xpb">+${ok * 2} XP</span>`); }
  if (sec.dataset.fixed && set.id === KAP[n].test.id) { /* only the first try counts in a test */ }
  else if (sc > (p.ex[set.id] || 0)) { p.ex[set.id] = Math.round(sc * 100) / 100; save('prog-k' + n); pushBoard(); }
  fillBests(sec); refreshTabs();
  if (sc === 1) confetti(50);
}
function resetSet(sec) { const set = A.sets[sec.dataset.set]; try { localStorage.setItem(draftKey(set.id), 'null'); } catch (e) { } const tmp = document.createElement('div'); tmp.innerHTML = exHTML(set); const nw = tmp.firstElementChild; sec.replaceWith(nw); initEx(nw); fillBests(); setQ(nw, 0, true); }
async function fillBests(root = document) {
  for (const el of $$('[data-best]', root)) {
    const id = el.dataset.best, nm = id.match(/^k(\d+)/); if (!nm) continue; const n = +nm[1]; const p = await getDoc('prog-k' + n);
    const b = (p.ex || {})[id]; el.textContent = b != null ? `Best: ${Math.round(b * 100)} %` : '';
  }
}
/* word by word: what differs from the right sentence */
function diffHTML(given, want) {
  const cl = x => x.replace(/[.,!?;:„“"]/g, ''), g = norm(given).split(' ').map(cl), left = g.slice();
  return want.split(' ').map(w => { const i = left.indexOf(cl(w)); if (i >= 0) { left.splice(i, 1); return esc(w); } return `<mark>${esc(w)}</mark>`; }).join(' ');
}
const dot = t => /[.!?…]$/.test(t) ? '' : '.';
/* an ending may be typed as "e", "-e" or as the whole word */
const HY = /^[-–‑\s]+/;
function judgeGap(v, ans, before, after) {
  const g = v.replace(HY, ''), r = judge(g, ans); if (r) return r;
  const a = /[A-Za-zÄÖÜäöüß]+$/.exec(before), z = /^[a-zäöüß]+/.exec(after); if (!a && !z) return 0;
  return judge(g, String(ans).split('|').map(x => (a ? a[0] : '') + x + (z ? z[0] : '')).join('|'));
}
/* a sentence built from tiles gets the right mark at the end */
const endOf = it => /[.!?…]$/.test(it.w) ? '' : it.en ? /\?$/.test(enA(it)) ? '?' : '.' : /^(W(er|en|em|as|ann|ie|o|arum|ohin|oher|elche[rsnm]?)|Wo(r|f|m|v|z)[a-zü]+|(K[aö]nn|Wärst|Würde|Hätte|Hast|Bist|Weißt|Kennst|Freust|Wissen Sie|Haben Sie)\S*)\s/.test(it.pre || it.w) ? '?' : '.';
/* the whole German sentence of a "build it" question */
const fullOf = it => it.w[0].toUpperCase() + it.w.slice(1) + (it.m || isB1 && (/[?!](?=\s*(?:\([^)]*\))?\s*$)/.exec(it.say || '') || [])[0] || '.');
/* words that help with a question: "ready = fertig; to invite = einladen" */
const helpP = h => h ? `<p class="trh">${h.split('; ').map(x => { const [en, de] = x.split(' = '); return `<span>${esc(en)} = <b lang="de">${esc(de)}</b></span>`; }).join('')}</p>` : '';
/* an explanation: *x* is a German word, shown bold */
const xpl = s => esc(s).replace(/(^|[\s(+>])-(?=[a-zäöü]{1,4}\b)/g, '$1\u2011').replace(/\*([^*]+)\*/g, '<b lang="de">$1</b>');
const apo = s => s.replace(/[’‘`´]/g, "'").toLowerCase(), whyOf = (it, given) => { const W = it.why; if (!W) return ''; const g = given.replace(HY, ''); return W[g] || (Object.entries(W).find(([k]) => apo(k) === apo(g)) || [])[1] || ''; };
const lackOf = (got, forms, cl) => forms.map(f => { const g = cl(got).split(' '); return f.split(' ').filter(w => { const i = g.indexOf(cl(w)); if (i < 0) return true; g.splice(i, 1); return false; }); }).sort((a, b) => a.length - b.length)[0].map(w => `*${w.replace(/[.,!?]$/, '')}*`);
/* Hören, after a wrong answer: the words that were said there */
function saidHTML(id, [i, j]) {
  const sn = /^k(\d+)-story$/.exec(id), t = sn ? STORY[sn[1]] : Object.keys(KAP).flatMap(n => talksOf(KAP[n])).find(x => x.id === id); if (!t || !t.lines) return ''; const L = t.lines.map(l => Array.isArray(l) ? l : [l.s, l.t, EN[l.t]]).slice(i, j + 1); if (!L.length || L.length > 4) return '';
  return `<div class="said">${L.map(([w, de, en]) => `<p lang="de">${w === 'N' ? '' : `<b>${esc(w)}:</b> `}${esc(de)}${en ? `<span class="tr" lang="en">${esc(en)}</span>` : ''}</p>`).join('')}</div>`;
}
function checkItem(li, it, set) {
  let ok = 0, sol = '', given = '', almost = 0, head = '', mine = '', e2 = '', note = it.e;
  if (it.t === 'gap') {
    const ins = $$('input', li); let all = 2;
    const seg = it.q.split('___'); ins.forEach((inp, k) => { const r = judgeGap(inp.value, it.a[k], seg[k], seg[k + 1]); all = Math.min(all, r); inp.classList.toggle('no', !r); });
    ok = all > 0; almost = all === 1; given = ins.map(x => x.value.trim()).join(' … ');
    /* Lena's instead of Lenas: judge() does not look at apostrophes, but this lesson is about them */
    if (ok && /['’‘`´]/.test(given) && whyOf(it, given)) { ok = 0; ins.forEach(x => x.classList.add('no')); }
    const parts = it.q.replace(/\s*\([^()]*\)\s*$/, '').split('___'); sol = parts.map((p, k) => esc(p) + (k < parts.length - 1 ? `<mark>${esc(String(it.a[k]).split('|')[0])}</mark>` : '')).join('');
  } else if (it.t === 'mc' || it.t === 'tf') {
    const c = $('input:checked', li), right = it.t === 'mc' ? it.a : it.a ? 0 : 1, o = it.t === 'tf' ? ['richtig', 'falsch'] : it.o;
    ok = c && +c.value === right; given = c ? o[+c.value] : ''; sol = it.q.split('___').length === 2 && !/[.?!]$/.test(o[right]) ? it.q.replace(/\s*\([^()]*\)\s*$/, '').split('___').map(esc).join(`<mark>${esc(o[right])}</mark>`) : `<mark>${esc(o[right])}</mark>`;
    $$('.opt', li).forEach(x => x.classList.toggle('right', +$('input', x).value === right));
  } else if (it.t === 'order') {
    const got = $$('.ans .tile', li).map(b => b.textContent).join(' ');
    const cl = x => norm(x).toLowerCase().replace(/[.,!?]/g, '');
    const A1 = [it.w, ...(it.alt || [])].map(cl), sorted = x => x.split(' ').sort().join(' ');
    ok = A1.some(w => w === cl(got)); if (!ok && it.say && got && set) { const g = Object.values(KAP).flatMap(k => k.grammar).find(g => set.id === g.id + '-b'), tr = g && transOf(g).find(x => x.q === it.say); ok = !!tr && trForms(tr).some(f => tr.k[f] !== '!' && cl(f) === cl(got)); }
    if (!ok && it.say && got) {
      const bad = [...new Set(got.split(' '))].filter(x => (it.x || []).includes(x)), same = A1.some(w => sorted(w) === sorted(cl(got))), lack = same ? [] : lackOf(got, [it.w, ...(it.alt || [])], cl);
      $$('.ans .tile', li).forEach(b => b.classList.toggle('wt', !same && bad.includes(b.textContent))); if (bad.length && !same) li.classList.add('wts');
      if (same) { head = 'Your words are right. The order is not'; e2 = it.o; } else if (bad.length) { head = `Not quite. Look at ${bad.map(x => `„${esc(x.replace(/[.,!?]$/, ''))}“`).join(' and ')}`; e2 = bad.map(x => (it.y || {})[x]).filter(Boolean).join('\n'); } else if (lack.length) head = lack.length > 1 ? 'Not quite. Some words are missing' : 'Not quite. A word is missing';
      if (it.o && lack.length > bad.length) e2 = (e2 ? e2 + '\n' : '') + `You still need ${lack.join(', ')}.`;
    }
    if (it.say) { const full = fullOf(it); sol = `<mark>${esc(full)}</mark>${hasVox(full) ? sayBtn(full) : ''}`; } else sol = (it.pre ? esc(it.pre) + ' ' : '') + `<mark>${esc(it.w)}</mark>${endOf(it)}`;
  } else if (it.t === 'dik') {
    const r = judgeDik($('input', li).value, it.s); ok = r.ok; almost = r.almost; head = r.head || ''; sol = r.sol;
  } else if (it.t === 'write') {
    const v = $('input', li).value; ok = judge(v, it.a) > 0 || /^\d{5,}$/.test(String(it.a).split('|')[0]) && v.replace(/[\s\/().-]/g, '') === String(it.a).split('|')[0]; sol = `<mark>${esc(String(it.a).split('|')[0])}</mark>`;
  }
  if (it.t === 'tr') {
    const v = $('.gap', li).value.trim(), r = judgeTr(v, it), own = !r.ok && !!li.dataset.own, say = hasVox(r.best) ? sayBtn(r.best) : '', cm = (r.miss || []).length, ex = r.extra || [];
    ok = r.ok || own; almost = r.ok && !r.other && (r.caps || cm || ex.length || r.apo || r.dot); sol = (r.ok && (r.other || !almost) ? esc(r.best) : v ? diffSeq(v, r.best) : `<mark>${esc(r.best)}</mark>`) + say;
    if (own) { head = 'Counted as right'; mine = '<p class="own">Saved in „Sentences to check“ on the <a href="#wiederholen">Review page</a>. Ask your teacher if it is really right.</p>'; } else if (r.other) { head = 'Right!'; sol = `<small>With the grammar of this lesson:</small>${sol}`; } else if (r.form) head = 'Good German, but look at the task: it wants another form';
    else if (almost) head = r.caps ? `Right, but check capitals${cm || ex.length ? ', umlauts and commas' : ' and umlauts'}` : cm && ex.length ? 'Right, but look at the commas' : cm ? `Right, only the comma${cm > 1 ? 's are' : ' is'} missing` : ex.length ? `Right, but there is no comma ${ex.length > 1 ? 'here' : 'after „' + esc((rawWords(v).find(x => canon(x.t).w.includes(ex[0])) || { t: ex[0] }).t) + '“'}` : r.apo ? 'Right, only the ’ is missing' : 'Right, but a number like 10. needs its dot';
    else if (!ok && v) { const n = sol.split('<mark>').length - 1; head = r.order ? 'Your words are right. The order is not' : r.space ? 'Almost! Look at the spaces: one word or two?' : (r.off < 3 ? 'Almost! ' : 'Not quite. ') + (n ? 'Look at the marked word' + (n > 1 ? 's' : '') : 'Compare the two sentences'); }
    if (!ok && v && !r.form) mine = '<p class="own">Another word or order can be right too. <button class="lnk" data-act="mine">My sentence is right</button></p>';
    /* the explanation speaks about the sentence of the lesson. Is another right sentence shown? Then show both */
    const st = x => [...x.matchAll(/([a-zäöüß]*\*[^*]+\*(?:[a-zäöüß]+\*[^*]+\*)?[a-zäöüß]*)|(?:^|\s)= ([a-zäöüß]{3,})/gi)].map(m => (m[1] || m[2]).replace(/\*/g, '')), has = (s, w) => (' ' + words(s).join(' ') + ' ').includes(' ' + words(w).join(' ') + ' '), other2 = !ok && v && r.model && it.e.split('\n').some(x => { const l = st(x).filter(w => has(r.model, w)); return l.length && l.some(w => !has(r.best, w)); });
    if (other2) { sol += `<small class="lsn">The sentence of this lesson:</small>${esc(r.model)}`; note = it.e; } else note = it.e.split('\n').map(x => eFor(x, r.best)).filter((x, i, l) => x && l.indexOf(x) === i).join('\n') || (isB1 ? it.e : '');
    if (ok && it.f) { const m0 = it.f[0], bad = x => st(x).some(w => w.length > 1 && has(m0, w) && !has(r.best, w)) || [...x.matchAll(/\b(?:not|no) \*?([a-zäöüß]+)\*?/g)].some(m => has(v, m[1]) && !has(m0, m[1])) || [...x.matchAll(/ is \*?(er|sie|es)\b/g)].some(m => !has(r.best, m[1])); note = note.split('\n').filter(x => !bad(x)).join('\n'); } /* accepted in other words: nothing that speaks against it */
    if (!ok && v && !r.form) { const own1 = r.slip || youHint(it.q, v) || slipHint(v, r.best, r.model); if (own1) note = own1 + (note ? '\n' + note : ''); }
  }
  let ord = it.t === 'order' && it.say ? (it.e || '').split('\n').filter(Boolean) : null; /* Build sentences */
  if (isB1 && it.r && (ord || it.t === 'tr')) { const sec = li.closest('section.ex') || li, seen = sec._r = sec._r || {}, me = li.dataset.i || 0, show = !ok && (seen[it.r] == null || seen[it.r] === me); if (show) seen[it.r] = me; else { note = note.split('\n').filter(x => x !== it.r).join('\n'); if (ord) ord = ord.filter(x => x !== it.r); } } /* the general rule: once, at the first mistake */
  else if (ord && ok) ord = ord.slice(0, 1);
  else if (ord && ord.length > 2) { const sec = li.closest('section.ex') || li, me = li.dataset.i || 0; if (sec._g == null) sec._g = me; if (sec._g !== me) ord = ord.slice(0, 2); }
  li.classList.toggle('ok', !!ok); li.classList.toggle('bad', !ok);
  const why = (!ok || almost) && whyOf(it, given), tp = !ok && topicOf(it, set && set.id), here = set && /-g\d+(-[xbt])?$/.test(set.id);
  /* "Build sentences" and "Translate": first what was wrong, then the whole sentence in short points, in "Build sentences" the word order last */
  const eqs = x => [...String(x).replace(/\*/g, '').matchAll(/([\wäöüÄÖÜß]+) = ([\wäöüÄÖÜß]+)/g)].map(m => [m[1], m[2]].sort().join('=').toLowerCase()), told = new Set(eqs(e2)), fresh = x => { const q = eqs(x); return !q.length || !told.has(q[0]); }; /* one explanation for a word is enough */
  const pts = ord && it.o ? [...ord.filter(fresh).map(xpl), ...(e2 === it.o ? [] : [`<span class="pl">Word order:</span> ${xpl(it.o)}`])] : ord ? ord.length > 1 || e2 ? [...(e2 || '').split('\n').filter(Boolean), ...ord].map(xpl) : null : it.t === 'tr' && note.includes('\n') ? note.split('\n').map(xpl) : null, first = why || (ord && !it.o && pts ? '' : e2) || (pts ? '' : ord ? ord.join('\n') : note);
  $('.fb', li).innerHTML = `<b>${head || (ok ? almost ? 'Right, but check capitals and umlauts' : 'Richtig!' : 'Not quite')}</b>${ok && !almost && !it.say && it.t !== 'tr' ? '' : `<p class="sol">${sol}</p>`}${it.en || it.ea || it.t === 'dik' && window.EN[it.s] ? `<p class="tr">${esc(it.en ? enA(it) : it.ea || window.EN[it.s])}</p>` : ''}${first ? first.split('\n').map(x => `<p class="why">${xpl(x)}</p>`).join('') : ''}${pts ? `<ul class="pts">${pts.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}${mine}${!ok && it.at && set && VOICE[set.id] ? saidHTML(set.id, it.at) + `<button class="lnk tka" data-act="tkat" data-id="${esc(set.id)}" data-i="${it.at[0]}" data-j="${it.at[1]}">${ic('head')} Listen to this part again</button>` : ''}${tp && !here ? `<a class="rl" href="${tp.href}">See the rule: ${esc(tp.title)} ${ic('right')}</a>` : ''}${!ok && it.s === 'l' ? `<a class="rl" href="${lifeOf(+(/^k(\d+)/.exec(it._src || set.id) || [0, 1])[1])}">Read the text: Life in Germany ${ic('right')}</a>` : ''}`;
  return !!ok;
}

/* "Build the sentence": English is given, the learner builds the German sentence (chapters/build.js). e = why it is like that (one point per line), o = why in this order, y = why not this tile, h = help words. r = one text for all (B1) */
const buildOf = g => { const b = (window.BUILD || {})[g.id]; if (!b) return []; if (!b.ok) { b.ok = 1; b.items.forEach(it => { if (it.e && b.r) { it.r = b.r; it.e += '\n' + b.r; } else it.e = it.e || b.r; }); } return b.items; };
/* "Translate": English is given, the learner types the whole German sentence. All of A2 has its own sentences (chapters/trans.js), B1 uses the ones from "Build the sentence". */
/* <forms> pipeline/trans/gen.js reads this part too.
   [a/b] = one of them, (x) = may be left out, {a;b} = in any order, || = another right sentence,
   ||~ = right, but without the grammar of the lesson, ||! = good German, but the task asks for another form.
   ^ich > koche > {+heute;+mit Lena} > &weil … = subject, verb, the rest. + can also stand first, & is a part with its own verb, ~ is sich. */
const perm = a => a.length < 2 ? [a] : a.flatMap((x, i) => perm(a.filter((_, j) => j !== i)).map(r => [x, ...r]));
const capital = s => s && s[0].toUpperCase() + s.slice(1);
const openF = p => {
  const put = (m, x) => openF(p.slice(0, m.index) + x + p.slice(m.index + m[0].length)), b = /\{([^}]*)\}/.exec(p); if (b) return perm(b[1].split(';')).flatMap(x => put(b, x.join(' ')));
  const m = /\[([^\]]*)\]|\(([^)]*)\)/.exec(p); return m ? (m[1] != null ? m[1].split('/') : ['', m[2]]).flatMap(x => put(m, x)) : [p.replace(/\s+/g, ' ').replace(/ (?=[.,!?])/g, '').trim()];
};
const movesOf = p => {
  const i = p.indexOf('^'); if (i < 0) return [p];
  const end = /[!?]$/.test(p) ? p.slice(-1) : '.', [s, v, ...mid] = p.slice(i + 1).replace(/[.!?]$/, '').split('>').map(x => x.trim()), cl = mid.filter(x => x[0] === '&').map(x => x.slice(1)), bare = x => x.replace(/^[+~]/, ''), out = [];
  const rows = mid.filter(x => x[0] !== '&').reduce((A, x) => { const P = x[0] === '{' ? perm(x.slice(1, -1).split(';').map(y => y.trim())) : [[x]]; return A.flatMap(a => P.map(b => [...a, ...b])); }, [[]]);
  const put = (first, r, tail) => out.push(p.slice(0, i) + [first, v, ...r.map(bare)].join(' ') + tail.map(x => ', ' + x).join('') + end), turn = r => r[0] && r[0][0] === '~' ? [[r[0], s, ...r.slice(1)], [s, ...r]] : [[s, ...r]];
  for (const r of rows) {
    put(s, r, cl); r.forEach((x, k) => { if (x[0] === '+') for (const y of turn(r.filter((_, j) => j !== k))) put(bare(x).replace(/^\(([^()]*)\)$/, '$1'), y, cl); });
    if (cl.length) for (const y of turn(r)) put(cl[0] + ',', y, cl.slice(1));
  }
  return out;
};
/* every right sentence of a question, the first one is the model. it.k = its sign (~ or !) */
const trForms = it => {
  if (!it.f) { it.f = []; it.k = {}; for (const a of it.a.split('||')) { if (it.f.length && !it.m0) it.m0 = it.f.length; const k = /^[~!]/.test(a) ? a[0] : '', p = (k ? a.slice(1) : a).trim(); for (const x of movesOf(p).flatMap(openF)) { const s = p[0] === '^' ? capital(x) : x; if (!(s in it.k)) { it.k[s] = k; it.f.push(s); } } } }
  if (!it.m0) it.m0 = it.f.length; return it.f;
};
/* </forms> */
const TRN = window.TRANS || {}, TRB = {}, MORE = window.MORE || { T: {}, O: {} }; /* MORE: other right answers (pipeline/more) */
{ const add = (id, L) => { const m = MORE.O[id]; if (m) (L || []).forEach(it => { if (it.t === 'order' && m[it.w]) it.alt = [...(it.alt || []), ...m[it.w]]; }); };
  for (const K of Object.values(KAP)) { K.grammar.forEach(g => { add(g.id, g.items); add(g.id + '-x', g.more); }); add(K.test.id, K.test.items); } }
const withMore = (id, L) => { const m = MORE.T[id]; if (m && !L.ok) { L.forEach(it => { if (m[it.q]) it.a += '||' + m[it.q]; }); L.ok = 1; } return L; };
/* the writing check knows many typical mistakes: use it for one sentence too, but only when its advice fits the right sentence */
/* the question says who is asked: (du), (Sie), (ihr) */
const youHint = (q, v) => { const sie = /\((?:[^()]*, ?)?Sie(?:,[^()]*)?\)/.test(q || ''), du = /\((?:[^()]*, ?)?du(?:,[^()]*)?\)/.test(q || ''); if (sie && !du && /(^|\s)(du|dich|dir|dein\w*)(?=[\s,.!?]|$)/i.test(v)) return 'The question says (Sie), so here it is *Sie*, not *du*.'; if (du && !sie && /\S\s+(Sie|Ihnen|Ihr(e[nmrs]?)?)(?=[\s,.!?]|$)/.test(v) && /(^|\s)(Sie|Ihnen)(?=[\s,.!?]|$)/.test(v) && !/(^|\s)(du|dich|dir|dein\w*)(?=[\s,.!?]|$)/i.test(v)) return 'The question says (du), so here it is *du*, not *Sie*.'; return ''; };
const slipHint = (v, best, model) => { const L = findHints(v), B = findHints(best).map(x => x[1]), low = x => words(x).join(' '), b = ' ' + low(best) + ' ' + low(model || '') + ' ';
  for (let [m, x] of L) { const af = /^After (als|wenn|wann|ob|dass|weil|trotzdem|seit) the verb goes/.exec(x); if (af && !b.includes(' ' + af[1] + ' ')) { const y = ['als', 'wenn', 'ob', 'dass', 'weil', 'obwohl', 'da'].find(y => b.includes(' ' + y + ' ')); if (!y) continue; x = x.replace(new RegExp('\\b' + af[1] + '\\b', 'g'), y); } if (/^A small word is missing/.test(x) && ![...x.matchAll(/[:?] ([^.?:]+)\./g)].some(q => b.includes(' ' + low(q[1]) + ' '))) continue; if (B.includes(x) || b.includes(' ' + low(m) + ' ') || /capital|comma|greeting|sentence with|e-mail|dots change|last line/i.test(x)) continue; const f = /^(?:It is |Look at the endings|After |To whom|Where)/.test(x) && /[:?] ([^:?]+)\.$/.exec(x); const two = /: ([^:.]+)\. After haben, sehen, kaufen … it is ([^.]+)\.$/.exec(x); if (two && ![two[1], two[2]].some(y => b.includes(' ' + low(y) + ' '))) continue; if (f && !two && !/…|,/.test(f[1]) && !b.includes(' ' + low(f[1]) + ' ')) continue; return x; } return ''; };
const transOf = g => withMore(g.id, TRN[g.id] || (TRB[g.id] = TRB[g.id] || buildOf(g).map(it => ({ t: 'tr', q: it.say, pre: it.pre, a: [it.w, ...(it.alt || [])].map(w => fullOf({ w, m: it.m, say: it.say })).join('||'), e: it.e, r: it.r }))));
/* The same sentence in another way: im / in dem, 7 / sieben, um sieben / um sieben Uhr, and words with the same meaning */
const SAME = Object.fromEntries('gerne gern,rad fahrrad,raeder fahrraeder,telefon handy,smartphone handy,telefone handys,telefonen handys,smartphones handys,pc computer,rechner computer,deswegen deshalb,darum deshalb,daher deshalb,wieso warum,weshalb warum,alleine allein,mama mutter,mutti mutter,papa vater,vati vater,oma grossmutter,opa grossvater,sonnabend samstag,selber selbst,anstatt statt,umso desto,lebe wohne,lebst wohnst,lebt wohnt,leben wohnen,lebte wohnte,lebten wohnten,gelebt gewohnt,wecke weck,wasche wasch,buecherei bibliothek,kopfweh kopfschmerzen'.split(',').map(x => x.split(' '))), CARD = {}, ORD = {};
{
  const a = 'null eins zwei drei vier fuenf sechs sieben acht neun zehn elf zwoelf dreizehn vierzehn fuenfzehn sechzehn siebzehn achtzehn neunzehn'.split(' '), z = 'zwanzig dreissig vierzig fuenfzig sechzig siebzig achtzig neunzig'.split(' ');
  for (let n = 0; n < 100; n++) { const w = n < 20 ? a[n] : (n % 10 ? (n % 10 === 1 ? 'ein' : a[n % 10]) + 'und' : '') + z[Math.floor(n / 10) - 2]; CARD[w] = n; for (const o of { 1: ['erst'], 3: ['dritt'], 7: ['siebt', 'siebent'], 8: ['acht'] }[n] || [w + (n < 20 ? 't' : 'st')]) for (const e of ['e', 'en', 'er', 'es', 'em']) ORD[o + e] = n; }
}
const SHORT = 'in dem im,an dem am,bei dem beim,von dem vom,zu dem zum,zu der zur,in das ins,an das ans,auf das aufs,für das fürs,durch das durchs,um das ums,über das übers,unter das unters,vor das vors,hinter das hinters'.split(',').map(x => { const w = x.split(' '); return [w[0] + ' ' + w[1], w[2]]; }), SHORTR = SHORT.map(([l, k]) => [new RegExp('(, *)?\\b' + fold(l) + '\\b', 'g'), fold(k)]);
/* w = the words in one common form, c = after which of them there is a comma (or a full stop) */
function canon(s, long) { /* long = leave in dem, für das as they are */
  let t = fold(String(s).replace(/[’‘`´]/g, "'").replace(/\s+/g, ' ')).replace(/(\d)[:.]00\b/g, '$1').replace(/\b(geht|gibt)s\b/g, '$1 es').replace(/'s\b/g, ' es').replace(/\bein uhr\b/g, 'eins uhr').replace(/\b(zuhause|daheim)\b/g, 'zu hause').replace(/\b(nachhause|heim)\b/g, 'nach hause').replace(/\bnoch ?(ein ?)?mals?\b/g, 'noch einmal').replace(/\be[ -]?mail/g, 'mail').replace(/\bso ?was\b/g, 'so etwas').replace(/\b([us])[ -]?bahn/g, '$1bahn').replace(/\bda(rum|her)(?=,| dass| zu )/g, 'da$1x').replace(/\b(da|seitdem)(?= (ich|du|er|sie|es|wir|ihr|man|der|die|das|den|dem|ein|eine|kein|keine|mein|meine|dein|deine|sein|seine|ihre|unser|unsere|diese[rsnm]?|herr|frau|niemand|alle|viele|heute|morgen|keinen|meinen|lena|anil|mira|jonas)\b)/g, (m, x) => x === 'da' ? 'weil' : 'seit');
  if (!long) for (const [r, k] of SHORTR) t = t.replace(r, (m, c) => c ? m : k); /* not after a comma: das Haus, in dem ich wohne */
  const w = [], c = new Set();
  for (const x of t.match(/[a-z]+|\d+\.(?= *[a-z])|\d+|[,;:.!?–—]/g) || []) {
    if (/^[a-z]/.test(x)) { if (x === 'uhr' && w.length && (w[w.length - 1][0] === '#' || w[w.length - 1] in CARD)) continue; w.push(SAME[x] || x); } else if (/^\d/.test(x)) w.push('#' + x); else if (w.length) c.add(w.length - 1);
  }
  c.delete(w.length - 1); return { w, c };
}
/* digits become the word that the other sentence has at that number, and the other way round */
const digits = (T, F) => T.map(x => { if (F.includes(x)) return x; if (x[0] === '#') { const n = +x.slice(1); return !x.endsWith('.') && F.find(f => CARD[f] === n) || F.find(f => ORD[f] === n) || x; } const c = '#' + CARD[x], o = '#' + ORD[x] + '.'; return F.includes(c) ? c : F.includes(o) ? o : x; });
/* bitte can stand in many places */
const noBitte = x => { const i = x.w.indexOf('bitte'), c = new Set(); for (const k of x.c) if (k < i - 1) c.add(k); else if (k > i) c.add(k - 1); return { w: x.w.filter((_, j) => j !== i), c, free: i - 1 }; };
/* T = what the learner wrote, F = a right sentence: null, or the commas that are missing (miss) or too many (extra) */
function fits(T, F) {
  const tb = T.w.includes('bitte'), fb = F.w.includes('bitte'); if (fb && !tb) return null;
  const t = tb ? noBitte(T) : T, f = fb ? noBitte(F) : F, a = digits(t.w, f.w); if (a.length !== f.w.length || a.some((x, i) => x !== f.w[i])) return null;
  const L = f.w.length, free = i => i === t.free || i === f.free || /^(und|oder)$/.test(f.w[i + 1]) || i === L - 3 && f.w[i + 1] === 'zu' || i === L - 2 && /^[a-z]{2,8}zu[a-z]{3,}n$/.test(f.w[i + 1]); /* keine Zeit(,) zu packen */
  return { miss: [...f.c].filter(i => !t.c.has(i) && !free(i)), extra: [...t.c].filter(i => !f.c.has(i) && !free(i)).map(i => t.w[i]) };
}
/* a dictation: digits count like the words (um 7 Uhr), and a small slip gets its name */
function judgeDik(v, s) {
  /* [word, place in the sentence]; IT-Firma are two words */
  const tok = x => String(x).normalize('NFC').replace(/[’‘`´]/g, "'").replace(/(\d)[:.]00\b/g, '$1').split(/\s+/).flatMap((w, i) => w.split(/[-‑–—]+/).map(y => [y.replace(/^[^A-Za-zÄÖÜäöüß\d]+|[^A-Za-zÄÖÜäöüß\d.]+$/g, ''), i])).map(([w, i]) => [/^\d+\.$/.test(w) ? w : w.replace(/\.+$/, ''), i]).filter(x => x[0]);
  const G = tok(v).map(x => x[0]), WI = tok(s), W = WI.map(x => x[0]), num = (g, w) => /^\d+\.?$/.test(g) && (CARD[fold(w)] === parseInt(g, 10) || ORD[fold(w)] === parseInt(g, 10)), same = (g, w) => fold(g) === fold(w) || num(g, w), n = G.length, m = W.length, q = w => ': <span lang="de">' + esc(w) + '</span>';
  /* which words belong together: as few changes as possible */
  const C = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0)), near = (g, w) => { const a = g.toLowerCase(), b = w.toLowerCase(); return Math.min(1, lev(a, b) / Math.max(a.length, b.length) * 1.6); };
  for (let i = n; i >= 0; i--) for (let j = m; j >= 0; j--) if (i < n || j < m) C[i][j] = Math.min(i < n && j < m ? C[i + 1][j + 1] + (same(G[i], W[j]) ? 0 : .2 + near(G[i], W[j])) : 99, i < n ? C[i + 1][j] + 1 : 99, j < m ? C[i][j + 1] + 1 : 99);
  const bad = [], miss = [], more = [], mark = {}; let caps = 0, dot = '';
  for (let i = 0, j = 0; i < n || j < m;) {
    if (i < n && j < m && C[i][j] === C[i + 1][j + 1] + (same(G[i], W[j]) ? 0 : .2 + near(G[i], W[j]))) { if (!same(G[i], W[j])) { bad.push([G[i], W[j]]); mark[j] = 1; } else if (G[i] !== W[j] && !(num(G[i], W[j]) && (/\.$/.test(G[i]) || !(fold(W[j]) in ORD) || fold(W[j]) in CARD))) { if (num(G[i], W[j])) dot = G[i]; caps = 1; mark[j] = 1; } i++; j++; }
    else if (j < m && C[i][j] === C[i][j + 1] + 1) { miss.push(W[j]); mark[j] = 1; j++; } else more.push(G[i++]);
  }
  const sol = s.split(/\s+/).map((w, i) => WI.some((x, j) => x[1] === i && mark[j]) ? `<mark>${esc(w)}</mark>` : esc(w)).join(' ');
  if (n && (!bad.length && !miss.length && !more.length || judge(v, s) || words(v).join(' ') === words(s).join(' '))) return { ok: true, almost: caps > 0 || bad.length + miss.length + more.length > 0, sol, head: dot ? `Right, but here the number needs a dot: ${esc(dot)}.` : '' };
  if (!n) return { ok: false, sol };
  let head = ''; const off = bad.length + miss.length + more.length;
  if (G.map(fold).join('') === W.map(fold).join('')) head = 'Almost! Look at the spaces: one word or two?';
  else if (off === 1 && bad.length) {
    const [g, w] = bad[0], a = g.toLowerCase(), b = w.toLowerCase(), d = lev(a, b), so = x => [...x].sort().join('');
    head = d === 1 && b.length > 2 ? b.length > a.length ? 'Almost! One letter is missing' + q(w) : b.length < a.length ? 'Almost! One letter is too many' + q(w) : 'Almost! One letter is different' + q(w) : d === 2 && so(a) === so(b) ? 'Almost! Two letters are the wrong way round' + q(w) : d < 3 && b.length > 4 ? 'Almost! Look at the spelling' + q(w) : 'Only one word is not right' + q(w);
  } else if (off === 1) head = miss.length ? 'Almost! One word is missing' + q(miss[0]) : 'Almost! One word is too many' + q(more[0]);
  else if (off < 4 && off < m / 2) head = 'Not quite. Look at the marked words';
  return { ok: false, head, sol };
}
const LINK = 'weil denn dass ob wenn als obwohl deshalb trotzdem damit bevor aber sondern also'.split(' '), linksOf = w => w.filter(x => LINK.includes(x) || x === 'um' && w.includes('zu')).sort().join(' ');
/* the words as they are written, s = first word of a sentence */
const rawWords = x => { let s = 1; return x.split(/\s+/).filter(Boolean).map(w => { const o = { t: w.replace(/[.,!?;:„“"–—]/g, ''), s }; s = /\D[.!?:]$/.test(w) ? 1 : 0; return o; }).filter(o => o.t); };
const BIGW = /^(rad|fahrrad|handy|telefon|smartphone|pc|computer|rechner|mail|email|e-mail|mama|mutti|papa|vati|oma|opa|sonnabend)$/;
/* a small letter or an umlaut that is not right */
function capsOff(v, f) {
  const V = rawWords(v), F = rawWords(f), low = x => /^[a-zäöü]/.test(x), off = (a, b) => !b || fold(a.t) !== fold(b.t) ? low(a.t) && BIGW.test(a.t) : a.s ? low(a.t) || a.t.slice(1) !== b.t.slice(1) : b.s ? a.t.slice(1) !== b.t.slice(1) : a.t !== b.t;
  return V.length === F.length ? V.some((x, i) => off(x, F[i])) : V.some(x => off(x, F.find(y => y.t === x.t) || F.find(y => fold(y.t) === fold(x.t))));
}
const SLIPS = [['das', 'dass', '*dass* with ss joins two sentences: Ich glaube, *dass* …'], ['dass', 'das', 'Here it is *das* with one s. *dass* only joins two sentences.'], ['wann', 'wenn', '*wann* is only for questions. Here it is *wenn*.'], ['wenn', 'wann', 'You ask about the time: *wann*.'], ['wenn', 'als', 'One time in the past: *als*.'], ['als', 'wenn', 'if, every time, or in the future: *wenn*.'], ['als', 'wie', 'The same: so … *wie*.'], ['wie', 'als', 'Here it is *als*: after a word with -er (größer *als*), and for one time in the past (*Als* ich ein Kind war).'], ['wenn', 'ob', 'if = whether, yes or no? Then it is *ob*.'], ['ob', 'wenn', '*ob* = whether. Here it is *wenn*.'], ['trotzdem', 'obwohl', 'although, with the verb at the end = *obwohl*. trotzdem = anyway.'], ['seit', 'weil', 'since = because: *weil* (or *da*). seit is only for time.'], ['sondern', 'aber', 'aber = but. *sondern* comes only after nicht or kein.'], ['aber', 'sondern', 'not this, but that: *sondern*.'], ['seitdem', 'seit', '*seit* + a time: seit einem Jahr. seitdem = since then.'], ['seit', 'vor', 'ago = *vor*.'], ['vor', 'seit', 'It still goes on: *seit*.'], ['fuer', 'seit', 'It started in the past and still goes on: *seit*.']];
const SPOKEN = [[/(?:^|\s)(über|von|gegen|mit|auf|an|für|um|vor|zu) was\b/i, /wor?(über|von|gegen|mit|auf|an|für|um|vor|zu)\b/i, 'People say it like this when they talk. Better, and right in writing: one word with *wo-*.'], [/\bwegen (dem|meinem|deinem|einem|seinem|ihrem|unserem)\b/i, /\bwegen (des|meines|deines|eines|seines|ihres|unseres)\b/i, 'Many people say *wegen dem* when they talk. In writing it is *wegen des*.'], [/\b(ohne|statt|um)\b(?!.*\bzu\b)/i, /\b(ohne|statt|anstatt|um)\b.*(\bzu\b|zu[a-zäöü]+en\b)/i, 'After *ohne*, *um* and *statt* you need *zu* before the verb.'], [/\b(da|weil) (des|der|dem|den|meiner?s?)\b(?=[^,]*$)/i, /\bwegen\b/i, 'Before a thing it is *wegen*. weil and da need a verb.']];
/* what is right or wrong with a translation */
function judgeTr(v, it) {
  const F = trForms(it), C = it.c || (it.c = F.map(canon)), T = canon(v), TL = canon(v, 1), raw = words(v).join(' '), plain = F.filter(f => !it.k[f]);
  const near = L => { const D = L.map(f => { const c = C[F.indexOf(f)].w; return [lev(digits(T.w, c), c), f]; }), m = Math.min(...D.map(x => x[0])); return D.filter(x => x[0] === m).map(([d, f]) => [d + lev(v.toLowerCase(), f.toLowerCase()) / 1000, f]).sort((a, b) => a[0] - b[0])[0]; };
  const M = F.slice(0, it.m0 || 1); /* the sentence of the lesson */
  if (!T.w.length) return { ok: 0, best: F[0], off: 9 };
  const hit = F.map((f, i) => { const r = fits(T, C[i]) || fits(TL, C[i]); return r && { ...r, f, k: it.k[f], s: (it.k[f] ? 100 : 0) + (r.miss.length + r.extra.length) * 2 + (words(f).join(' ') === raw ? 0 : 1) }; }).filter(Boolean).sort((a, b) => a.s - b.s)[0];
  if (hit && hit.k === '!') return { ok: 0, form: 1, best: near(plain)[1] };
  if (hit && hit.k) return { ok: 1, other: 1, best: near(M)[1] };
  if (hit && /(^|\? )Weil [^,]*$/.test(hit.f) && /(^|\? *)da\b/i.test(v)) return { ok: 0, best: hit.f, off: 1, slip: 'The answer to *Warum?* starts with *weil*, not with da.' };
  if (hit) return { ok: 1, best: hit.f, miss: hit.miss, extra: hit.extra, caps: capsOff(v, hit.f), apo: hit.f.includes('’') && !/[’‘`´']/.test(v), dot: /\d (?=[A-ZÄÖÜ][a-zä]+)/.test(v) && !/\d+ Uhr/.test(v) && C[F.indexOf(hit.f)].w.some(x => x in ORD) };
  /* the same letters, only the spaces are not right: auf gestanden */
  const jn = F.find((f, i) => it.k[f] !== '!' && C[i].w.join('') === T.w.join('')); if (jn) return { ok: 0, best: jn, off: 1, space: 1 };
  /* the nearest right sentence: first one with the same words, then one with the same linking word (weil, dass …) */
  const some = F.filter(f => it.k[f] !== '!'), sorted = w => [...w].sort().join(' '), w = f => C[F.indexOf(f)].w, same0 = some.filter(f => sorted(digits(T.w, w(f))) === sorted(w(f))), m0 = C[0].w,
    /* Trotzdem das Handy neu ist, ich habe nicht Durst: the same words as another right sentence, but it is the word that is wrong */
    noK = T.w.includes('nicht') && !T.w.some(x => /^kein/.test(x)) && m0.some(x => /^kein/.test(x)) && !m0.includes('nicht'), noO = T.w.includes('trotzdem') && !T.w.includes('obwohl') && M.some(f => w(f).includes('obwohl') && lev(T.w.map(x => x === 'trotzdem' ? 'obwohl' : x), w(f)) < 2), same = noK || noO ? [] : same0, l = linksOf(T.w), link = some.filter(f => linksOf(w(f)) === l), [d, b] = near(same.length ? same : link.length && !noK && !noO ? link : noK || noO ? M : some), best0 = d < w(b).length * 0.7 ? b : F[0];
  /* a typical mix-up: das for dass, wann for wenn. With the other word the sentence is right, or nearly */
  let best = best0, off = Math.floor(d), slip = '';
  if (!same.length) for (const [a, z, text] of SLIPS) T.w.forEach((x, i) => { if (x !== a) return; const W = [...T.w]; W[i] = z; const D = some.map(f => [lev(digits(W, w(f)), w(f)), f]).sort((p, q) => p[0] - q[0])[0]; if (D[0] <= 2 && D[0] < off && w(D[1]).includes(z) && !(w(D[1]).includes(a) && a !== 'das' && a !== 'dass')) { off = D[0] + 1; best = D[1]; slip = text; } });
  if (!slip) for (const [re, need, text] of SPOKEN) if (re.test(v) && need.test(best)) { slip = text; break; }
  { const p = near(plain.length ? plain : F); if (it.k[best] === '~' && p[0] <= d + 1.01 && !same.length && w(p[1]).length < w(best).length) best = p[1]; }
  return { ok: 0, best, off, order: same.length > 0, slip, model: M.includes(best) ? best === F[0] ? '' : F[0] : near(M)[1] };
}
/* the text explains weil, but the sentence that is shown has denn: then the line for denn */
const LINKE = { weil: 'After weil the verb goes to the end: weil ich krank *bin*.', denn: 'After denn the normal order stays: denn ich *bin* krank.', dass: 'After dass the verb goes to the end: dass er krank *ist*.', wenn: 'After wenn the verb goes to the end: wenn ich krank *bin*.', als: 'After als the verb goes to the end: als ich klein *war*.', obwohl: 'After obwohl the verb goes to the end: obwohl es kalt *ist*.', trotzdem: 'The verb comes right after trotzdem: trotzdem *gehe* ich.', deshalb: 'The verb comes right after deshalb: deshalb *gehe* ich.', also: 'The verb comes right after also (= so): also *gehe* ich.' };
const eFor = (e, best) => { const names = (t, more) => (t.toLowerCase().match(new RegExp(`(^|[^a-zäöüß])(weil|denn|dass|wenn|als|obwohl|trotzdem|deshalb|deswegen|darum|daher${more})(?![a-zäöüß])`, 'g')) || []).map(x => x.replace(/^[^a-zäöüß]/, '').replace(/^(deswegen|darum|daher)$/, 'deshalb')), a = names(e || '', ''), b = names(best, '|also'); return !a.length || a.some(x => b.includes(x)) ? e : LINKE[b[0]] || ''; };
/* the right sentence, with every word marked that is wrong, missing or in another place, and every missing comma */
function diffSeq(given, want) {
  for (const [l, k] of SHORT) { const L = new RegExp('(^| )' + l + '(?= )', 'i'), S = new RegExp('(^| )' + k + '(?= )', 'i'), put = x => (m, a) => a + (a ? x : capital(x)); if (S.test(given) && !S.test(want) && L.test(want)) given = given.replace(S, put(l)); else if (L.test(given) && !L.test(want) && S.test(want)) given = given.replace(L, put(k)); }
  const G = given.replace(/[„“”"]/g, '').split(/\s+/).filter(Boolean), W = want.split(' '), all = canon(want).w, k = x => digits(canon(x).w, all).join(' '), c = x => x.replace(/[.,!?;:„“"]/g, ''), gk = G.map(k), wk = W.map(k), n = G.length, m = W.length, L = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0)), hit = {}, small = x => /^[a-zäöü]/.test(x);
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = gk[i] === wk[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  for (let i = 0, j = 0; i < n && j < m;) { if (gk[i] === wk[j]) { const a = c(G[i]), b = c(W[j]); if (a === b || j && /[.!?]$/.test(W[j - 1]) && a.slice(1) === b.slice(1) || fold(a) !== fold(b) && (/^\d/.test(a) || small(a) === small(b))) hit[j] = G[i]; i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; }
  return W.map((w, j) => {
    if (hit[j] == null && !(wk[j] === 'uhr' || wk[j] === 'bitte' && gk.includes('bitte'))) return `<mark>${esc(w)}</mark>`;
    const e = /[,.;:!?]$/.exec(w); return e && j < m - 1 && hit[j] && !/[,.;:!?–]$/.test(hit[j]) && !/^(und|oder)$/.test(wk[j + 1]) ? `${esc(w.slice(0, -1))}<mark>${e[0]}</mark>` : esc(w);
  }).join(' ');
}
/* the page cannot know every right sentence: the learner can say that theirs is right too. It goes to a list on the Review page, for the teacher */
async function mineRight(li) {
  const sec = li.closest('section.ex'), set = A.sets[sec.dataset.set], i = +li.dataset.i, it = set.items[i], q = itemKey(it), s = it._src || set.id; li.dataset.own = 1; checkItem(li, it, set); markItem(sec, li, i, true); saveDraft(sec);
  const d = await getDoc('mist'), x = (d.l || []).findIndex(x => x.s === s && x.q === q); if (x >= 0) { d.l.splice(x, 1); save('mist'); updateDueBadge(); }
  const c = await getDoc('check'), v = $('.gap', li).value.trim(); c.l = c.l || []; if (v && !c.l.some(x => x.s === s && x.q === q && x.v === v)) { c.l.push({ s, q, v, at: Date.now() }); if (c.l.length > 100) c.l.shift(); save('check'); }
}
/* ---------------- mistakes come back: 1, 3, then 7 days ---------------- */
const itemKey = it => (it.pre || '') + (it.q || it.w || '') + (it.t === 'mc' ? '|' + it.o.join('/') : '');
function findItem(src, key) {
  const m = /^k(\d+)-/.exec(src), K = m && KAP[+m[1]]; if (!K) return null;
  const sets = [...K.grammar.flatMap(g => [[g.id, g.items], [g.id + '-x', g.more || []], [g.id + '-b', buildOf(g)], [g.id + '-t', transOf(g)]]), ['k' + K.n + '-mix', TRN['k' + K.n + '-mix'] || []], [K.test.id, K.test.items], [K.aussprache.id, K.aussprache.items]];
  const l = (sets.find(x => x[0] === src) || [])[1]; return l ? l.find(it => itemKey(it) === key) || null : null;
}
async function noteMistake(src, it, ok, practising) {
  if (!A.uid || !findItem(src, itemKey(it))) return;
  const d = await getDoc('mist'); if (!d.l) { d.l = []; d.v55 = 1; } const q = itemKey(it), x = d.l.find(x => x.s === src && x.q === q);
  if (!ok) { if (x) { x.d = addDays(ymd(), 1); x.r = 0; } else d.l.push({ s: src, q, d: addDays(ymd(), 1), r: 0 }); if (d.l.length > 200) d.l.shift(); }
  else if (x && practising && x.d <= ymd()) { x.r = (x.r || 0) + 1; if (x.r > 2) d.l.splice(d.l.indexOf(x), 1); else x.d = addDays(ymd(), x.r === 1 ? 3 : 7); }
  else return;
  save('mist'); updateDueBadge();
}
async function dueMistakes() {
  const d = await getDoc('mist'), t = ymd(); if (d.l && !d.v55) { d.l = d.l.filter(x => !/-t$/.test(x.s)); d.v55 = 1; save('mist'); } /* once, v55: the old "Translate" refused many right sentences */
  if (d.l) d.l = d.l.filter(x => !KAP[+(/^k(\d+)-/.exec(x.s) || [])[1]] || findItem(x.s, x.q)); /* questions of the other course stay */
  return (d.l || []).filter(x => x.d <= t).map(mistItem).filter(Boolean);
}
/* a saved question, ready to be asked again. Word order questions of a chapter test have their English only after the answer: here it stands above the words */
function mistItem(x) { const it = findItem(x.s, x.q); return it && { ...it, _src: x.s, ...(it.t === 'order' && !it.say && !it.en && it.ea ? { en: it.ea } : {}) }; }
const backOn = d => { const n = dayDiff(ymd(), d); return n <= 1 ? 'tomorrow' : `in ${n} days`; };
/* what is waiting for another day, the next one first */
async function waiting() { const t = ymd(); return ((await getDoc('mist')).l || []).filter(x => x.d > t && findItem(x.s, x.q)).sort((a, b) => a.d < b.d ? -1 : a.d > b.d ? 1 : 0); }
/* questions from grammar the learner has already practised, all topics mixed */
async function mixedItems(n = 10) {
  const pools = [];
  for (const k of Object.keys(KAP)) { const p = await getDoc('prog-k' + k); for (const g of KAP[k].grammar) if ((p.ex || {})[g.id] != null) pools.push(shuffle([...g.items.map(it => ({ ...it, _src: g.id })), ...(g.more || []).map(it => ({ ...it, _src: g.id + '-x' })), ...((p.ex || {})[g.id + '-b'] != null ? buildOf(g) : []).map(it => ({ ...it, _src: g.id + '-b' }))])); }
  if (!pools.length) return []; const out = []; for (let i = 0; out.length < n && i < 40; i++) for (const p of shuffle(pools)) { if (out.length >= n) break; if (p[i]) out.push(p[i]); }
  return shuffle(out);
}

/* ---------------- views ---------------- */
const main = () => $('#main');
function chapterLink(n, sec) { return '#k' + n + (sec ? '-' + sec : ''); }
const STEPS = ['woerter', 'grammatik', 'hoeren', 'lesen', 'schreiben', 'sprechen', 'test'];
const stepVal = (pr, k) => k === 'sprechen' ? (pr.parts.sprechen + pr.parts.aussprache) / 2 : pr.parts[k];
const stepMin = (K, k) => { const m = MINS(K); return k === 'sprechen' ? m.sprechen + m.aussprache : m[k]; };
function stepSub(K, k) {
  const r = a => req(a).length;
  const d = { woerter: `${coreOf(K).length} important words`, grammatik: `${K.grammar.length} topics`, hoeren: ownWay(K) ? talksOf(K).length ? `${(STORY[K.n] ? 1 : 0) + talksOf(K).length} pieces` : 'dictation, videos' : K.extra ? `${r(K.hoeren)} films` : `${window.BUCH[K.n].filter(x => !x.x).length} exercises`, lesen: `${r(K.lesen)} texts`,
    schreiben: `${r(K.schreiben)} ${r(K.schreiben) > 1 ? 'texts' : 'text'}`, sprechen: `${sayList(K).length} sentences`, test: `${K.test.items.length} questions` }[k];
  return `${d} · ${stepMin(K, k)} min`;
}
/* 100 % only when really everything is done */
const pcOf = x => x >= .99999 ? 100 : Math.min(99, Math.round(x * 100));
const nextStep = pr => STEPS.find(k => stepVal(pr, k) < 1);

async function curChapter(prs) {
  const ns = Object.keys(KAP).map(Number), st = await getDoc('stats'), open = n => prs[n].pct < 1;
  const at = isB1 && st.curb || st.cur; /* one place for each course */
  if (at && KAP[at]) { if (open(at)) return at; const nx = ns.find(n => n > at && open(n)); if (nx) return nx; }
  if (!ns.some(open)) return ns[ns.length - 1];
  const begun = ns.filter(n => prs[n].pct > 0 && open(n)).sort((a, b) => prs[b].pct - prs[a].pct)[0];
  return begun || ns.find(open) || 1;
}
async function showHome() {
  setNav(''); main().className = 'full';
  const set = await getDoc('settings'), day = await dayRec(), sk = await streak();
  const goal = set.goal || 60, due = (await dueCards()).length, mist = (await dueMistakes()).length;
  const prs = {}; for (const n of Object.keys(KAP)) prs[n] = await chProg(+n);
  const cur = await curChapter(prs), pr = prs[cur], K = KAP[cur], ns = nextStep(pr);
  const mins = Math.floor((day.s || 0) / 60), pc = pcOf(pr.pct), allDone = window.EXAM && Object.values(prs).every(x => x.pct >= 1);
  const hr = new Date().getHours(), greet = hr < 4 ? 'Guten Abend' : hr < 11 ? 'Guten Morgen' : hr < 18 ? 'Hallo' : 'Guten Abend';
  world(cur); A.map = { cur, prs, w: 0 }; const xv = window.EXAM ? await xBest() : null;
  const anyw = (await Promise.all(Object.keys(KAP).map(n => cardPool(+n)))).some(x => Object.keys(x.s.c).length), mix = (await mixedItems(1)).length;
  main().innerHTML = `
  <section class="hero"><div class="scene">${artFor(cur)}</div>
    <div class="panel"><div class="pin"><p class="hi">${greet}, ${esc(A.name)}!</p>
      <h1>${esc(K.title)}</h1><p class="ps">${KN(cur)} · ${esc(K.en)}</p><p class="ps">${pc} % done</p><div class="bar"><i style="width:${pc}%"></i></div>
      <a class="btn sun big" href="${allDone ? '#pruefung' : chapterLink(cur, ns || '')}">${ns ? spot(ns) : ''}<span>${allDone ? 'Zur Prüfung<small>All chapters done. Now the practice exam.</small>' : pc ? 'Weiter · go on' : 'Los geht’s · let’s go'}${ns ? `<small>${LABEL[ns]} (${SECEN[ns].toLowerCase()}), <span class="nbr">${stepMin(K, ns)} min</span></small>` : ''}</span>${ic('arrow')}</a></div></div></section>
  <section class="daily">
    <a class="dt" href="#fortschritt"><span class="today" style="--p:${Math.min(100, Math.round(mins / goal * 100))}"><b id="todayMin">${mins}</b></span><span><b>Today</b><small>goal ${goal} min</small></span></a>
    <a class="dt${due ? ' hot' : ''}" href="#wiederholen">${spot('woerter')}<span><b>Words</b><small>${due ? `${due} to review` : anyw ? 'all reviewed' : 'none learned yet'}</small></span></a>
    <a class="dt${mist ? ' hot' : ''}" href="${mist ? '#fehler' : mix ? '#mix' : '#k' + cur + '-grammatik'}">${spot(mist ? 'fehler' : 'mix')}<span><b>${mist ? 'Try again' : 'Mix'}</b><small>${mist ? `${mist} question${mist === 1 ? '' : 's'}` : mix ? 'quick quiz' : 'opens after grammar'}</small></span></a>
    <div class="dt"><span class="flame">${ic('fire')}</span><span><b>${sk.n ? `${sk.n} day${sk.n === 1 ? '' : 's'}` : 'Streak'}</b><small>${sk.todayOk ? 'done today' : sk.n || mins ? `${Math.max(1, 10 - mins)} min left` : '10 min a day'}</small></span></div>
  </section>
  <section id="together"></section>
  <section class="journey"><div class="jhead"><h2>Your journey through ${LV}</h2><p>${isB1 ? 'Twelve stops, then the exam.' : 'Twelve stops, one extra chapter, then the exam.'} Tap one to open it.</p></div><div id="map"></div>
    <div class="goal" data-c="x">${KAP[13] ? `<a class="gcard e" data-c="13" href="#k13"><span class="gpic">${window.SCENE(14)}</span><span class="gt"><small>Extra chapter</small><b lang="de">${esc(KAP[13].title)}</b><em>${prs[13].pct >= 1 ? 'finished' : prs[13].pct ? Math.round(prs[13].pct * 100) + ' %' : 'doctor, clothes, hotel, offices'}</em></span>${ic('right')}</a>` : ''}<a class="gcard b" href="#podcasts"><span class="gpic">${spot('hoeren')}</span><span class="gt"><small>Every day</small><b>Podcasts & videos</b><em>understand real German</em></span>${ic('right')}</a>${window.EXAM ? `<a class="gcard" href="#pruefung"><span class="gpic">${window.SCENE(13)}</span><span class="gt"><small>The goal</small><b>Goethe ${LV} practice exam</b><em>${xv ? isB1 ? `${xv.n} of 4 parts passed` : `${xv.tot} of 100 points` : 'all four parts, with points'}</em></span>${ic('right')}</a>` : ''}${isB1 ? `<button class="gcard b" data-act="level" data-l="A2"><span class="gb1">A2</span><span class="gt"><small>The course before</small><b>Back to A2</b><em>review words and grammar</em></span>${ic('right')}</button>` : `<a class="gcard b" href="#b1"><span class="gb1">B1</span><span class="gt"><small>After A2</small><b>The bridge to B1</b><em>are you ready?</em></span>${ic('right')}</a>`}</div></section>`;
  drawMap(); await renderDuel();
}
/* the route: medallions on a winding path, redrawn when the width changes */
function drawMap() {
  const el = $('#map'), M = A.map; if (!el || !M) return; const w = el.clientWidth; if (!w || w === M.w) return; M.w = w;
  const wide = w >= 820, cols = w >= 1100 ? 4 : 3, pts = [], rowH = wide ? 282 : 142;
  TOC.forEach(([n], i) => { if (wide) { const r = Math.floor(i / cols), c = i % cols, x = (r % 2 ? cols - 1 - c : c); pts.push([(x + .5) / cols * w, 92 + r * rowH + (c % 2 ? 26 : 0)]); } else pts.push([w * (i % 2 ? .74 : .26), 84 + i * rowH]); });
  const H = pts[pts.length - 1][1] + (wide ? 160 : 104);
  const seg = (a, b) => { if (wide && Math.abs(a[0] - b[0]) < 5) { const s = a[0] > w / 2 ? 1 : -1, o = Math.min(w / cols * .56, 154); return `C${a[0] + s * o} ${a[1] + 20} ${b[0] + s * o} ${b[1] - 20} ${b[0]} ${b[1]}`; } if (wide) { const m = (a[0] + b[0]) / 2; return `C${m} ${a[1]} ${m} ${b[1]} ${b[0]} ${b[1]}`; } const m = (a[1] + b[1]) / 2; return `C${a[0]} ${m} ${b[0]} ${m} ${b[0]} ${b[1]}`; };
  const path = to => `M${pts[0][0]} ${pts[0][1]}` + pts.slice(1, to).map((p, i) => seg(pts[i], p)).join('');
  const bits = ['tree', 'church', 'pines', 'lake', 'house', 'mill'], reach = Math.max(1, NR(M.cur));
  const deco = pts.map((p, i) => { const b = bits[i % 6]; if (wide) { const c = i % cols; return c === cols - 1 ? '' : `<span class="bit" style="left:${(p[0] + pts[i + 1][0]) / 2 - 45}px;top:${Math.min(p[1], pts[i + 1][1]) + 42}px">${BIT(b)}</span>`; } return i === 11 ? '' : `<span class="bit" style="${i % 2 ? 'left:3%' : 'right:3%'};top:${p[1] + 34}px">${BIT(b)}</span>`; }).join('');
  el.style.height = H + 'px'; el.className = wide ? 'wide' : '';
  el.innerHTML = `<svg class="way" width="${w}" height="${H}" aria-hidden="true"><path class="w0" d="${path(12)}"/><path class="w1" d="${path(12)}"/>${reach > 1 ? `<path class="w2" d="${path(reach)}"/>` : ''}</svg>${deco}` + TOC.map(([n, t, en], i) => {
    const K = KAP[n], pr = M.prs[n], pc = K ? pcOf(pr.pct) : 0, st = !K ? 'soon' : pc >= 100 ? 'done' : n === M.cur ? 'cur' : '', [x, y] = pts[i];
    const lab = `<span class="sl"><small>Kapitel ${NR(n)}</small><b lang="de">${esc(t)}</b><i class="men">${esc(en)}</i><em>${!K ? 'coming next' : pc >= 100 ? 'finished' : pc ? pc + ' %' : fmtH(MINS(K).total)}</em></span>`;
    return `<${K ? `a href="#k${n}"` : 'div'} class="stop ${st}${!wide && i % 2 ? ' flip' : ''}" data-n="${n}" data-c="${colOf(n)}" style="top:${y}px;${wide ? `left:${x}px` : i % 2 ? `right:${w - x}px` : `left:${x}px`}"><span class="med" style="--p:${pc}"><span class="mi">${K ? `<img src="icons/map/${n}.webp" width="256" height="256" alt="" decoding="async">` : `<b>${NR(n)}</b>`}</span>${pc >= 100 ? `<i class="mk">${ic('tick')}</i>` : ''}</span>${lab}</${K ? 'a' : 'div'}>`; }).join('');
  placePins();
}
function placePins() {
  const M = A.map; if (!$('#map') || !M || isGuest()) return; $$('.pinp').forEach(x => x.remove());
  const me = A.name, seen = {}; const list = (A.board || []).filter(b => b.name && b.name !== me).map(b => { const ch = b.ch && typeof b.ch === 'object' ? b.ch : {}, mine = Object.keys(KAP).map(Number), on = mine.filter(n => +ch[n] > 0 && +ch[n] < 100).pop() || mine.find(n => !(+ch[n] >= 100)); return isB1 && !mine.some(n => +ch[n] > 0) ? null : [b.name, on || mine[0]]; }).filter(Boolean);
  [[me, M.cur], ...list].slice(0, 3).forEach(([nm, n]) => { const m = $(`.stop[data-n="${n}"] .med`); if (!m) return; const k = seen[n] = (seen[n] || 0) + 1; m.insertAdjacentHTML('beforeend', `<span class="pinp p${PEOPLE.indexOf(nm) === 1 ? 2 : 1} s${k}" title="${esc(nm)} is here">${esc(nm[0])}</span>`); });
}
addEventListener('resize', () => { clearTimeout(drawMap.t); drawMap.t = setTimeout(drawMap, 120); });
const world = n => { document.body.dataset.c = KAP[n] ? colOf(n) : 0; };
/* every chapter has its colour; B1 mixes them so that they fit its places */
function colOf(n) { return n > 20 ? window.COL1[n] || NR(n) : n; }

async function showProgress() {
  setNav('fortschritt');
  const st = await getDoc('stats'), set = await getDoc('settings'), day = await dayRec(), sk = await streak();
  const pcts = {}; for (const n of Object.keys(KAP)) pcts[n] = pcOf((await chProg(+n)).pct);
  const totalH = (isB1 ? st.secB || 0 : (st.sec || 0) - (st.secB || 0)) / 3600, target = isB1 ? set.targetB || 160 : set.targetH || 150, pace = await pace7();
  const left = Math.max(0, target - totalH), eta = pace > 0.01 ? addDays(ymd(), Math.ceil(left / pace)) : null;
  const prs = {}; for (const n of Object.keys(KAP)) prs[n] = await chProg(+n);
  const next = await curChapter(prs);
  A.myCh = pcts;
  const sk6 = skillPct(prs).map((v, i) => [SK6[i], v]);
  const xp = st.xp || 0, lv = lvlOf(xp), lp = Math.round((xp - lvlStart(lv)) / (lvlStart(lv + 1) - lvlStart(lv)) * 100);
  let words = 0, tracks = 0, chDone = 0, perfect = 0;
  for (const n of Object.keys(KAP)) { const { s } = await cardPool(+n); words += Object.keys(s.c).length; const p = await getDoc('prog-k' + n); tracks += Object.values(p.bd || {}).filter(Boolean).length + ['k' + n + '-story', ...talksOf(KAP[n]).map(h => h.id)].filter(id => (p.ex || {})[id] >= .7).length; if (pcts[n] >= 100) chDone++; if ((p.ex || {})[KAP[n].test.id] >= 1) perfect++; }
  const BEN = { 'Erste Wörter': 'First words', 'Wortschatz 100': 'Vocabulary 100', 'Ohrwurm': 'Catchy tune', 'Drei Tage': 'Three days', 'Eine Woche': 'One week', 'Fleißig': 'Hard-working', 'Kapitel geschafft': 'Chapter done', 'Perfekt': 'Perfect' };
  const BADGES = [['Erste Wörter', '10 words learned', words >= 10, 'cards'], ['Wortschatz 100', '100 words learned', words >= 100, 'cards'], ['Ohrwurm', '5 listening pieces done', tracks >= 5, 'head'], ['Drei Tage', '3-day streak', sk.n >= 3, 'fire'],
    ['Eine Woche', '7-day streak', sk.n >= 7, 'fire'], ['Fleißig', '10 hours studied', totalH >= 10, 'clock'], ['Kapitel geschafft', 'a chapter at 100 %', chDone >= 1, 'flag'], ['Perfekt', '100 % in a chapter test', perfect >= 1, 'check']];
  main().innerHTML = LH({ back: '#', backL: 'Start', title: 'Progress', sub: `Level ${lv} · ${xp} XP · ${lvlStart(lv + 1) - xp} XP to level ${lv + 1}`, spot: 'test' }) + `<div class="page">
  <div class="stats"><div class="stat"><b>${Math.floor((day.s || 0) / 60)}<i>min</i></b><small>today · ${day.xp || 0} XP</small></div>
    <div class="stat"><b>${totalH < 1 ? Math.round(totalH * 60) + '<i>min</i>' : totalH.toFixed(1) + '<i>h</i>'}</b><small>of ${target} h to ${LV}</small></div>
    <div class="stat"><b>${words}</b><small>words learned</small></div><div class="stat"><b>${sk.n}</b><small>day streak</small></div></div>
  <p class="note">${pace > 0.01 && await days7() >= 3 ? `At your pace (${(pace * 60).toFixed(0)} min a day) you reach ${LV} around ${fmtDate(eta)}.` : 'Study on three days and your finish date appears here.'} Time only counts while you actively study.</p>
  <p class="note">Why ${target} hours? The main steps here take about ${Math.round(Object.values(KAP).reduce((a, K) => a + STEPS.reduce((b, k) => b + stepMin(K, k), 0), 0) / 60)} hours. The rest is extra steps, review, videos and a class or a book.</p>
  ${isGuest() ? `<h2>Your ${LV} skills</h2><div class="card skl">${sk6.map(([k, v]) => `<div class="sk"><span class="ssp">${spot(k)}</span><span>${LABEL[k]}</span><span class="bar"><i style="width:${v}%"></i></span><b>${v} %</b></div>`).join('')}</div>` : '<div id="race"></div>'}
  <p class="note">The Goethe ${LV} exam tests Hören, Lesen, Schreiben and Sprechen equally. Keep these four close together.${window.EXAM ? ' <a href="#pruefung">Then try the practice exam.</a>' : ''}</p>
  <h2>Badges</h2><p class="note">${BADGES.filter(b => b[2]).length} of ${BADGES.length} badges unlocked.</p>
  <div class="bgrid">${BADGES.map(([t, d, ok, i]) => `<div class="bdg ${ok ? 'on' : ''}"><span class="bi">${ic(i)}</span><b lang="de">${t}</b><span class="tr">${BEN[t]}</span><small>${d}</small></div>`).join('')}</div></div>`;
  A.mine = { ch: pcts, sk: sk6.map(x => x[1]), wd: words + (((st.lv || {})[isB1 ? 'A2' : 'B1'] || {}).wd || 0), xp, totalMin: Math.floor((st.sec || 0) / 60), streak: sk.n }; renderRace();
}
/* Progress page: both learners side by side. Whoever leads a line gets the crown colour, the most lines wins. */
async function renderRace() {
  const el = $('#race'); if (!el || !A.mine) return; const s = await duelState(), o = s.ot, me = A.mine, other = o.none ? null : o, nm = [A.name, o.name], P = nm.map(pNo);
  const avg = c => Math.round(Object.keys(KAP).reduce((a, n) => a + Math.max(0, Math.min(100, +(c || {})[n] || 0)), 0) / Object.keys(KAP).length), done = c => Object.keys(KAP).filter(n => +(c || {})[n] >= 100).length, hrs = m => m < 60 ? `${m} min` : `${(m / 60).toFixed(1)} h`;
  const pc = x => x + ' %', row = (t, a, b, f = x => x, hint = '') => { const no = b == null, x = num(a), y = num(b), top = f === pc ? 100 : Math.max(x, y, 1), w = v => v ? Math.max(4, Math.round(v / top * 100)) : 0;
    return { t, r: y ? x / y : 0, lead: no || x === y ? 0 : x > y ? 1 : 2, h: `<div class="rrow" role="group" aria-label="${esc(`${t}: ${nm[0]} ${f(x)}, ${nm[1]} ${no ? 'not known yet' : f(y)}`)}"><b class="${!no && x > y ? 'win' : ''}">${f(x)}</b><span class="rt">${t}${hint ? `<small>${hint}</small>` : ''}</span><b class="${!no && y > x ? 'win' : ''}">${no ? '–' : f(y)}</b><span class="rb l"><i class="p${P[0]}" style="width:${w(x)}%"></i></span><span class="rb"><i class="p${P[1]}" style="width:${no ? 0 : w(y)}%"></i></span></div>` }; };
  const ob = other || {}, obsk = isB1 ? ob.sk1 || [0, 0, 0, 0, 0, 0] : ob.sk, get = (k, d) => other ? ob[k] == null ? d : ob[k] : null;
  const A1 = [row('Course done', avg(me.ch), other ? avg(ob.ch) : null, pc), row('Chapters finished', done(me.ch), other ? done(ob.ch) : null), row('Words learned', me.wd, get('wd', null)), row('Study time', me.totalMin, get('totalMin', 0), hrs), row('Day streak', me.streak, other ? liveStreak(ob) : null), row('XP in total', me.xp, get('xp', 0)), row('XP this week', s.my, other ? s.his : null)];
  const A2 = SK6.map((k, i) => row(LABEL[k], me.sk[i], other && Array.isArray(obsk) ? obsk[i] : null, pc, SECEN[k]));
  const all = [...A1, ...A2], w1 = all.filter(x => x.lead === 1).length, w2 = all.filter(x => x.lead === 2).length, on = esc(o.name), old = other && !Array.isArray(ob.sk);
  const say = !other ? `${on} has not studied here yet. As soon as ${on} starts, you see both of you here.` : w1 === w2 ? (w1 ? `${w1} to ${w2}. Nobody is ahead!` : 'All even. Who makes the first move?') : w1 > w2 ? `You lead ${w1} to ${w2}. Keep it up!` : `${on} leads ${w2} to ${w1}.`;
  const best = other && (all.filter(x => x.lead === 2 && x.r).sort((a, b) => b.r - a.r)[0] || all.find(x => x.lead === 2));
  el.innerHTML = `<h2>${esc(A.name)} and ${on}</h2><div class="card race"><div class="vs"><div>${avatar(A.name, w1 > w2)}<b>${w1}</b><small>${esc(A.name)}</small></div><div>${avatar(o.name, w2 > w1)}<b>${other ? w2 : '–'}</b><small>${on}</small></div></div>
    <p class="dl">${say}</p><p class="note">One point for every line below, for whoever is ahead.${best ? ` Your next chance: ${best.t}.` : ''}</p>${A1.map(x => x.h).join('')}</div>
    <h2>Skills</h2><div class="card race">${A2.map(x => x.h).join('')}${old ? `<p class="note">${on} has to open the site once, then the words and skills appear here too.</p>` : ''}</div>
    <h2>Chapter by chapter</h2><div class="card"><div class="rch">${Object.keys(KAP).map(n => { const a = num(me.ch[n]), b = other ? num((ob.ch || {})[n]) : 0; return `<a href="#k${n}" aria-label="${esc(`${KN(n)}: ${nm[0]} ${a} %, ${nm[1]} ${b} %`)}"><span><i class="p${P[0]}" style="height:${Math.min(100, a)}%"></i><i class="p${P[1]}" style="height:${Math.min(100, b)}%"></i></span><b>${n > LAST ? '+' : NR(n)}</b></a>`; }).join('')}</div><p class="rleg"><i class="p${P[0]}"></i>${esc(A.name)}<i class="p${P[1]}"></i>${on}</p></div>
    <a class="topic" href="#duell" style="margin-top:18px"><span class="tn">${spot('cup')}</span><span class="t"><b>Weekly duel</b><small>Who gets more XP this week? ${s.left === 1 ? 'Last day' : `${s.left} days left`}.</small></span>${ic('right')}</a>`;
}
async function days7() { let n = 0; for (let i = 0; i < 7; i++) if (((await peekDay(addDays(ymd(), -i))).s || 0) > 300) n++; return n; }
async function pace7() {
  let s = 0; for (let i = 0; i < 7; i++) s += (await peekDay(addDays(ymd(), -i))).s || 0;
  return s / 3600 / 7;
}
function renderBoard(only) {
  placePins(); renderRace(); if (!only) renderDuel();
  const el = $('#board'); if (!el) return;
  const me = A.board.find(b => b.id === A.uid), st = A.cache.stats, dc = (A.cache['days-' + ymd().slice(0, 7)] || {}).d || {}; if (me && st) Object.assign(me, { ch: A.myCh || me.ch, xp: st.xp || 0, totalMin: Math.floor((st.sec || 0) / 60), date: ymd(), todayMin: Math.floor(((dc[String(+ymd().slice(8))] || {}).s || 0) / 60) });
  const list = A.board.filter(b => PEOPLE.includes(b.name)).sort((a, b) => (a.name || '').localeCompare(b.name || ''));
  if (!list.length) { el.innerHTML = '<p class="note">No data yet. As soon as you both study, your progress appears here.</p>'; return; }
  el.innerHTML = list.map(b => {
    const today = b.date === ymd() ? b.todayMin : 0;
    const ch = b.ch && typeof b.ch === 'object' ? b.ch : {};
    return `<div class="mate"><div class="hd"><span class="av p${PEOPLE.indexOf(b.name) === 1 ? 2 : 1}">${esc((b.name || '?')[0])}</span><h3>${esc(b.name || 'Someone')}</h3><span class="sk">${liveStreak(b) ? liveStreak(b) + '-day streak' : ''}</span></div>
      <div class="note">Today ${esc(+today || 0)} min · total ${+b.totalMin < 60 ? esc(+b.totalMin || 0) + ' min' : esc((+b.totalMin / 60).toFixed(1)) + ' h'} · ${esc(+b.xp || 0)} XP</div>
      <div class="mch">${Object.keys(KAP).map(n => { const v = Math.max(0, Math.min(100, +ch[n] || 0)); return `<span data-c="${colOf(n)}" title="${KN(n)}: ${v} %"><i style="height:${v}%"></i><b>${n > LAST ? '+' : NR(n)}</b></span>`; }).join('')}</div></div>`;
  }).join('');
}
async function updateToday() {
  const m = $('#todayMin'); if (!m) return; const day = await dayRec(); m.textContent = Math.floor((day.s || 0) / 60);
}
function setNav(h) { $$('[data-nav]').forEach(a => a.classList.toggle('on', a.dataset.nav === h)); updateDueBadge(); }
async function updateDueBadge() { const n = (await dueCards()).length + (await dueMistakes()).length; $$('[data-due]').forEach(b => { b.hidden = !n; b.textContent = n; }); }

/* ---- chapter ---- */
let CUR = { n: 0, sec: '' };
async function chapterHome(K) {
  const pr = await chProg(K.n), pc = pcOf(pr.pct), cur = nextStep(pr);
  const left = STEPS.reduce((a, k) => a + stepMin(K, k) * (1 - Math.min(1, stepVal(pr, k))), 0);
  const tile = (k, l, sub, o = {}) => `<a class="st${o.done ? ' done' : ''}${o.cur ? ' cur' : ''}${o.mini ? ' mini' : ''}" href="${o.href || chapterLink(K.n, k)}">${spot(k)}<span class="stt"><b>${l}</b>${SECEN[k] && !o.mini ? `<em class="sen">${SECEN[k]}</em>` : ''}<small>${sub}</small>${o.v > 0 && !o.done ? `<span class="bar"><i style="width:${Math.round(o.v * 100)}%"></i></span>` : ''}</span>${o.done ? `<i class="mk">${ic('tick')}</i>` : o.cur ? `<span class="go">${o.v ? 'Go on' : 'Start'} ${ic('arrow')}</span>` : ''}</a>`;
  return `<section class="hero ch"><div class="scene">${artFor(K.n)}</div><div class="panel"><div class="pin"><a class="lback" href="#">${ic('back')}<span>All chapters</span></a>
    <h1>${esc(K.title)}</h1><p class="ps">${KN(K.n)} · ${esc(K.en)}</p><div class="bar"><i style="width:${pc}%"></i></div><p class="ps" id="pct">${pc} % · ${pc >= 100 ? 'finished' : leftH(left)}</p></div></div></section>
  <section class="tiles">${STEPS.map(k => { const v = stepVal(pr, k); return tile(k, LABEL[k], stepSub(K, k), { v, done: v >= 1, cur: k === cur }); }).join('')}</section>
  <section class="tiles minis">${tile('notizen', 'Notes', 'One sheet to copy or print', { mini: 1 })}${tile('ueberblick', 'About', 'Goals and life in Germany', { mini: 1 })}${tile('buch', 'Podcasts', 'And videos: listen more', { mini: 1, href: '#podcasts' })}</section>`;
}
async function showChapter(n, sec, sub) {
  const K = KAP[n]; if (sec === 'buch') sec = 'hoeren'; CUR = { n, sec }; setNav('');
  world(n); A.sl = null; main().className = sec ? 'lesson' : 'full'; document.body.classList.toggle('inles', !!sec);
  const p = await getDoc('prog-k' + n); if (sec && p.last !== sec) { p.last = sec; save('prog-k' + n, 5000); }
  if (!sec) { main().innerHTML = await chapterHome(K); if (!p.fin) { const pr = await chProg(n); if (pr.pct >= 1) celebrate(n, pr); } return; } /* the last word can also be learned on the Review page */
  const tabSec = sec === 'aussprache' ? 'sprechen' : sec, at = STEPS.indexOf(tabSec);
  let nx = at >= 0 && at < STEPS.length - 1 ? { href: chapterLink(n, STEPS[at + 1]), label: 'Next: ' + LABEL[STEPS[at + 1]] } : { href: '#k' + n, label: 'Back to ' + (K.extra ? 'the overview' : KN(n)) };
  main().innerHTML = `<div id="sec" class="s-${tabSec}"></div><div class="nextbar"><div class="nbin"><button class="btn ghost" id="backbtn" data-act="sback" hidden>${ic('back')}<span class="bl">Back</span></button><button class="btn ghost" id="xbtn" data-act="snext" hidden>Extra</button><a class="btn" id="nextbtn" href="${nx.href}">${nbLabel(nx)}</a></div></div>`;
  const r = await (VIEWS[tabSec] || VIEWS.ueberblick)(K, $('#sec'), sub);
  if (r && r.href) { nx = r; const b = $('#nextbtn'); b.href = r.href; b.innerHTML = nbLabel(r); }
  restoreDrafts($('#sec')); fillBests(); setBar();
  if (sec === 'sprechen') tkLoad(); if (A.sl) { await startSlides(nx); if (sec === 'aussprache') goSlide(A.sl.list.findIndex(x => x.a)); }
}
async function celebrate(n, pr) {
  const p = await getDoc('prog-k' + n); p.stx = p.stx || {}; let changed = 0;
  for (const k of PARTS.filter(k => pr.parts[k] >= 1)) if (!p.stx[k]) { p.stx[k] = 1; changed = 1; addXP(20); toast(`${LABEL[k]} geschafft! +20 XP`); confetti(30); }
  if (pr.pct >= 1 && !p.fin) { p.fin = ymd(); changed = 1; addXP(100); setTimeout(() => finishModal(n), 900); }
  if (changed) save('prog-k' + n);
}
function finishModal(n) {
  const K = KAP[n], nx = KAP[n + 1]; confetti(140);
  const d = document.createElement('div'); d.className = 'finmodal'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Chapter finished');
  d.innerHTML = `<div class="fincard"><div class="stamp"><span>${K.extra ? 'Alltag' : 'Kapitel'}</span><b>${K.extra ? '+' : pad(NR(n))}</b><span>geschafft</span></div>
    <h2>${K.extra ? 'Extra-Kapitel' : KN(n)} geschafft!</h2><p>${esc(K.title)} is done. You get <b>+100 XP</b> and a stamp${K.extra ? '' : ' on your route'}.</p>
    <p class="note">Keep reviewing the words for a few days, and tick the "After this chapter you can" list honestly.</p>
    <div class="row">${nx ? `<a class="btn teal" href="#k${n + 1}" data-act="finclose">Start ${nx.extra ? 'the extra chapter' : KN(n + 1)} ${ic('arrow')}</a>` : !window.EXAM ? '' : `<a class="btn teal" href="#pruefung" data-act="finclose">To the practice exam ${ic('arrow')}</a>`}<button class="btn ghost" data-act="finclose">Close</button></div></div>`;
  document.body.appendChild(d); $('.btn', d).focus();
}
async function refreshTabs() {
  if (!CUR.n) return; const pr = await chProg(CUR.n); celebrate(CUR.n, pr); markSteps();
}
const VCH = 'Learn German';
async function watchHTML(K, g, lead = 'Watch this first', chan = VCH) {
  const p = await getDoc('prog-k' + K.n), seen = (p.vw || {})[g.id];
  return `<div class="watch${seen ? ' seen' : ''}"><button class="vthumb" data-act="vplay" data-id="${esc(g.vid.id)}" data-g="${esc(g.id)}" aria-label="Play video: ${esc(g.vid.t)}" style="background-image:url('https://i.ytimg.com/vi/${esc(g.vid.id)}/hqdefault.jpg')"><span class="pbtn">${ic('play')}</span><span class="vdur">${g.vid.min} min</span></button>
    <div class="wmeta"><b>${esc(lead)}${seen ? ' ✓' : ''}</b><small>${esc(g.vid.t)} · ${esc(chan)} on YouTube</small></div></div>`;
}
const REC = !!(navigator.mediaDevices && window.MediaRecorder && (!MediaRecorder.isTypeSupported || ['audio/mp4', 'audio/webm', 'audio/ogg'].some(t => MediaRecorder.isTypeSupported(t))));
const blockStart = x => x.opt ? optHead() : '';

/* ---------------- the writing check: typical A2 mistakes the page can find on its own. Quiet when unsure ----------------
   The words come from the chapters plus the lists here. tests/lists.js: 29 wrong sentences must get a hint, all right sentences of the site none. */
/* nouns from the chapters in small letters, without words that also exist small (arm, morgen, essen …) */
let _sn; const smallNouns = () => { if (_sn) return _sn; const low = new Set('abend arm bank bar bitte dank dick eis ende essen fest frage früh fuß gern gut halt hof ihr klasse kosten laut leben leid los mal montags mut morgen muss nacht ort paar rat recht reise rock runde sagen schade schuld sicher spitze stark steuer tag tanz teil treffen trotz weg wert wette zeit zug band karte kasse kochen ski'.split(' ').filter(w => !/^(abend|bank|eis|ende|fest|frage|hof|karte|kasse|klasse|ort|reise|tag|zeit|zug|nacht|ski|fuß|teil)$/.test(w)));
  Object.keys(window.EN || {}).forEach(s => { for (const m of s.matchAll(/(?<![A-Za-zÄÖÜäöüß-])[a-zäöüß]{3,}(?![A-Za-zÄÖÜäöüß-])/g)) low.add(m[0]); });
  _sn = new Set(); for (const n of [...Object.keys(genders().g), ...genders().pl]) { const l = n.toLowerCase(); if (!low.has(l)) _sn.add(l); }
  return _sn; };
/* der, die or das: from the chapter words plus the common A1 nouns; nouns with two genders stay out */
const A1N = { m: 'Kaffee Tee Saft Käse Reis Apfel Tisch Stuhl Schrank Computer Laptop Kurs Lehrer Freund Bruder Vater Sohn Mann Hund Bahnhof Zug Bus Park Garten Balkon Urlaub Geburtstag Film Text Satz Brief Name Beruf Job Chef Kollege Monat Morgen Abend Tag Sommer Winter Herbst Frühling Salat Kuchen Fisch Wein Supermarkt Markt Flughafen Unfall Preis Plan Schlüssel Führerschein Rucksack Pass Computerkurs Deutschkurs Spaziergang Koffer Laden Platz Weg Fernseher Mantel Pullover Rock Schuh Fehler Fuß Kopf Arm Baum Ball Berg See Fluss Kalender Besuch Ausflug Termin Kunde Junge Nachbar Student Mensch Herr Onkel Opa Arzt Kellner Verkäufer Künstler Sänger Gast', f: 'Wohnung Küche Lampe Tür Straße Stadt Schule Universität Uni Arbeit Firma Frau Freundin Schwester Mutter Tochter Familie Katze Woche Stunde Minute Uhr Nacht Prüfung Aufgabe Hausaufgabe Frage Antwort Sprache Übung Nummer Telefonnummer Adresse Party Feier Einladung Reise Fahrkarte Karte Suppe Milch Butter Banane Tomate Kartoffel Tasse Musik Zeitung Heizung Toilette Dusche Brille Tasche Zeit Pause Heimat Hochzeit E-Mail Nachricht Idee Bahn Jacke Hose Bluse Flasche Blume Tante Oma Cousine Kollegin Lehrerin Chefin Nachbarin Ärztin Kundin Bibliothek Apotheke Bäckerei Post Brücke Ecke Stelle Lust', n: 'Fernsehen Haus Zimmer Bett Bad Fenster Sofa Bild Buch Handy Telefon Auto Fahrrad Rad Kino Restaurant Café Geschäft Hotel Büro Geld Problem Wort Kind Mädchen Land Dorf Wochenende Jahr Frühstück Mittagessen Abendessen Essen Brot Ei Fleisch Gemüse Obst Wasser Bier Geschenk Konzert Museum Schwimmbad Studium Paket Formular Ticket Internet Foto Gespräch Spiel Wetter Kleid Hemd Glas Theater Krankenhaus Leben Tier Baby Motorrad Schiff Flugzeug Regal' };
/* more than one: the common A1 nouns */
const A1P = Object.fromEntries('Kind Kinder,Bruder Brüder,Schwester Schwestern,Freund Freunde,Freundin Freundinnen,Kollege Kollegen,Kollegin Kolleginnen,Sohn Söhne,Tochter Töchter,Vater Väter,Mutter Mütter,Mann Männer,Frau Frauen,Hund Hunde,Katze Katzen,Haus Häuser,Buch Bücher,Zimmer Zimmer,Auto Autos,Handy Handys,Foto Fotos,Freundin Freundinnen,Stuhl Stühle,Tisch Tische,Schrank Schränke,Garten Gärten,Apfel Äpfel,Kurs Kurse,Film Filme,Brief Briefe,Satz Sätze,Text Texte,Name Namen,Beruf Berufe,Job Jobs,Chef Chefs,Monat Monate,Abend Abende,Morgen Morgen,Tag Tage,Sommer Sommer,Winter Winter,Kuchen Kuchen,Salat Salate,Fisch Fische,Supermarkt Supermärkte,Markt Märkte,Flughafen Flughäfen,Unfall Unfälle,Preis Preise,Plan Pläne,Schlüssel Schlüssel,Rucksack Rucksäcke,Pass Pässe,Laptop Laptops,Computer Computer,Lehrer Lehrer,Lehrerin Lehrerinnen,Zug Züge,Bus Busse,Park Parks,Koffer Koffer,Laden Läden,Platz Plätze,Weg Wege,Mantel Mäntel,Pullover Pullover,Schuh Schuhe,Fehler Fehler,Fuß Füße,Kopf Köpfe,Arm Arme,Baum Bäume,Ball Bälle,Berg Berge,Fluss Flüsse,Termin Termine,Kunde Kunden,Junge Jungen,Nachbar Nachbarn,Student Studenten,Mensch Menschen,Onkel Onkel,Arzt Ärzte,Gast Gäste,Wohnung Wohnungen,Küche Küchen,Lampe Lampen,Tür Türen,Straße Straßen,Stadt Städte,Schule Schulen,Firma Firmen,Familie Familien,Woche Wochen,Stunde Stunden,Minute Minuten,Nacht Nächte,Prüfung Prüfungen,Aufgabe Aufgaben,Hausaufgabe Hausaufgaben,Frage Fragen,Antwort Antworten,Sprache Sprachen,Übung Übungen,Nummer Nummern,Party Partys,Einladung Einladungen,Reise Reisen,Karte Karten,Suppe Suppen,Tomate Tomaten,Kartoffel Kartoffeln,Tasse Tassen,Tasche Taschen,Pause Pausen,Nachricht Nachrichten,Idee Ideen,Jacke Jacken,Hose Hosen,Flasche Flaschen,Blume Blumen,Tante Tanten,Fenster Fenster,Bett Betten,Bild Bilder,Wort Wörter,Land Länder,Dorf Dörfer,Wochenende Wochenenden,Jahr Jahre,Problem Probleme,Ei Eier,Geschenk Geschenke,Restaurant Restaurants,Geschäft Geschäfte,Hotel Hotels,Kleid Kleider,Hemd Hemden,Mädchen Mädchen,Tier Tiere,Spiel Spiele,Stelle Stellen,E-Mail E-Mails'.split(',').map(x => x.split(' ')));
let _gd; const genders = () => { if (_gd) return _gd; const g = {}, pn = { ...A1P }, two = new Set(['See', 'Band', 'Teil', 'Leiter', 'Steuer', 'Tor', 'Gehalt', 'Schild']), only = new Set(), pl = new Set('Leute Eltern Kinder Freunde Kollegen Hausaufgaben Blumen Getränke Ferien Geschwister Tage Wochen Monate Jahre Stunden Großeltern Möbel Lebensmittel'.split(' ')), put = (n, x) => { if (g[n] && g[n] !== x) two.add(n); g[n] = x; };
  for (const k in A1N) A1N[k].split(' ').forEach(n => put(n, k)); for (const k in A1P) if (A1P[k] !== k) pl.add(A1P[k]);
  for (const K of Object.values(window.KAP)) for (const v of K.vocab) { for (const m of v.de.matchAll(/(?:^|\/ )(der|die|das) ([A-ZÄÖÜ][a-zäöüß]{2,})(?![A-Za-zäöüß-])/g)) if (/^(Pl|die .*Leute)/.test(v.pl || '') || !/\(Pl/.test(v.de)) put(m[2], { der: 'm', die: 'f', das: 'n' }[m[1]]); const q = /^die ([A-ZÄÖÜ][a-zäöüß]{2,})/.exec(v.pl || ''), s = /^(?:der|die|das) ([A-ZÄÖÜ][a-zäöüß]{2,})$/.exec(v.de); if (q) pl.add(q[1]); if (q && s) pn[s[1]] = q[1]; if (!v.pl && s && /plural/.test(v.en)) { pl.add(s[1]); only.add(s[1]); } }
  two.forEach(n => delete g[n]); only.forEach(n => delete g[n]); return _gd = { g, pl, pn, two }; };
const WEAK = new Set('Kollege Kunde Junge Herr Nachbar Student Mensch Name Tourist Patient Polizist Praktikant Assistent Neffe Bote Werkstudent Automat Pädagoge Gedanke'.split(' '));
/* first parts of long words: Wohn-, Haupt-, Geburtstags- */
let _fp; const isFirst = x => { if (!_fp) { _fp = new Set('haupt neben vor nach mit über unter um aus ein an ab auf rück hoch zwischen früh fern lieblings sonder extra mini super selbst zusammen wieder innen außen voll teilzeit vollzeit silvester weihnachts sprach schul kinder eltern deutsch englisch groß alt neu tiefkühl kühl abend mittag morgen sonn mon diens donners frei sams bio online werk mitbewohner nudel gemüse obst kirsch erdbeer schoko käse pizza hühner spül bade ess wohn schlaf wasch kranken fahr flug zahn haar'.split(' ')); const { g, pl } = genders(); for (const n of [...Object.keys(g), ...pl]) _fp.add(n.toLowerCase()); for (const v of verbsOf().inf) _fp.add(v.replace(/e?n$/, '')); adjOf('gut'); for (const a of _ad) _fp.add(a); }
  const l = x.toLowerCase().replace(/-$/, ''); return ['', 's', 'es', 'n', 'en', 'e', 'er'].some(e => l.endsWith(e) && _fp.has(e ? l.slice(0, -e.length) : l)); };
/* what a noun can be: g = gender of the word for one, c = its cases (n, a, d, g), p = its cases when it is more than one */
const _nn = {}; const nounOf = w => { if (w in _nn) return _nn[w]; if (/^(Herzens?|(?:Fremd|Deutsch|Bekannt|Verwandt|Erwachsen|Jugendlich|Angestellt|Krank|Tot|Arbeitslos|Reisend|Beamt|Verlobt|Behindert|Obdachlos|Selbstständig|Alt|Klein|Groß|Neu|Freiwillig|Verletzt|Schwanger|Süß|Gut|Best)e[nrsm]?)$/.test(w)) return _nn[w] = null; const { g, pl, pn, two } = genders(), of = x => {
    if (two.has(x)) return null;
    const s = g[x] && !(pn[x] === undefined && pl.has(x)) ? g[x] : g[x] || '', same = s && s !== 'f' && (pn[x] ? pn[x] === x : /(er|el|en|chen|lein)$/.test(x)), wk = !s && [x.slice(0, -1), x.slice(0, -2)].find(y => /n$/.test(x) && g[y] === 'm' && (y + 'n' === x || y + 'en' === x) && (WEAK.has(y) || pn[y] === x)), p = pl.has(x) || same;
    if (!s && !wk && !p && !(/n$/.test(x) && pl.has(x.slice(0, -1)))) return null;
    return { g: s || (wk ? 'm' : ''), c: s ? WEAK.has(x) ? 'n' : 'nadg' : wk ? 'adg' : '', p: p ? 'nag' + (/[ns]$/.test(x) ? 'd' : '') : /n$/.test(x) && pl.has(x.slice(0, -1)) ? 'd' : '', pl: pn[x], s: x }; };
  const k = w.replace(/^.+-(?=[A-ZÄÖÜ])/, ''); let r = of(w) || of(k);
  for (let i = 3; !r && i <= k.length - 3; i++) { const t = capital(k.slice(i)); if ((t.length > 3 || /^(Tag|Zug|Weg|Bad)$/.test(t)) && !/^(Aufwand|Antwort)$/.test(k) && isFirst(k.slice(0, i))) r = of(t); }
  if (r && !(w in g || pl.has(w)) && r.p === 'd' && !r.c || r && !g[w] && !pl.has(w) && verbsOf().inf.has(w.toLowerCase())) r = null;
  if (!r && k.length > 5 && !/(sprung|schwung)$/i.test(k)) { if (/(ung|heit|keit|schaft|tät|[st]ion|erin|istin|entin)$/.test(k)) r = { g: 'f', c: 'nadg', p: '', pl: k + (/in$/.test(k) ? 'nen' : 'en'), s: k }; else if (/(ungen|heiten|keiten|schaften|täten|[st]ionen|innen)$/.test(k)) r = { g: '', c: '', p: 'nagd', s: k }; }
  return _nn[w] = r; };
/* verb forms: inf = kochen, fin = koche, kochst, kocht, kochte …, part = gekocht */
const A1V = 'gehen geht ging gegangen,kommen kommt kam gekommen,fahren fährt fuhr gefahren,fliegen fliegt flog geflogen,bleiben bleibt blieb geblieben,essen isst aß gegessen,trinken trinkt trank getrunken,nehmen nimmt nahm genommen,sehen sieht sah gesehen,lesen liest las gelesen,sprechen spricht sprach gesprochen,schreiben schreibt schrieb geschrieben,schlafen schläft schlief geschlafen,treffen trifft traf getroffen,helfen hilft half geholfen,geben gibt gab gegeben,laufen läuft lief gelaufen,vergessen vergisst vergaß vergessen,tragen trägt trug getragen,waschen wäscht wusch gewaschen,finden findet fand gefunden,denken denkt dachte gedacht,bringen bringt brachte gebracht,kennen kennt kannte gekannt,stehen steht stand gestanden,liegen liegt lag gelegen,sitzen sitzt saß gesessen,heißen heißt hieß geheißen,beginnen beginnt begann begonnen,bekommen bekommt bekam bekommen,verstehen versteht verstand verstanden,fangen fängt fing gefangen,rufen ruft rief gerufen,schließen schließt schloss geschlossen,ziehen zieht zog gezogen,steigen steigt stieg gestiegen,laden lädt lud geladen,lassen lässt ließ gelassen,halten hält hielt gehalten,fallen fällt fiel gefallen,gefallen gefällt gefiel gefallen,verlieren verliert verlor verloren,gewinnen gewinnt gewann gewonnen,singen singt sang gesungen,schwimmen schwimmt schwamm geschwommen,backen backt backte gebacken,tun tut tat getan,wissen weiß wusste gewusst,werden wird wurde geworden,bieten bietet bot geboten,bitten bittet bat gebeten,scheinen scheint schien geschienen', A1R = 'arbeiten wohnen leben lernen machen kaufen kochen spielen brauchen suchen fragen antworten sagen hören reden erzählen zeigen besuchen bezahlen kosten warten putzen tanzen reisen lieben hoffen glauben danken gratulieren duschen telefonieren studieren öffnen verkaufen bestellen feiern holen stellen legen leihen lachen weinen rauchen parken surfen joggen wandern spazieren frühstücken schmecken gehören passen fehlen dauern passieren regnen schneien benutzen buchen mieten sparen planen organisieren reparieren kümmern interessieren freuen ärgern fühlen entspannen erinnern bewerben beeilen setzen unterhalten schicken wünschen probieren gucken schauen packen malen üben erklären wiederholen verdienen arrangieren träumen hängen kaputtgehen';
const VPRE = 'auf aus an ab ein mit vor zu zurück weg um statt teil fern herunter hoch nach fest los her hin vorbei weiter zusammen kennen', MODAL = /^(kann|kannst|können|könnt|muss|musst|müssen|müsst|will|willst|wollen|wollt|möchte|möchtest|möchten|möchtet|soll|sollst|sollen|sollt|darf|darfst|dürfen|dürft|konnte|konntest|konnten|konntet|musste|musstest|mussten|musstet|wollte|wolltest|wollten|wolltet|sollte|solltest|sollten|solltet|durfte|durftest|durften|durftet|könnte|könntest|könnten|könntet|würde|würdest|würden|würdet)$/, AUX = /^(habe|hast|hat|haben|habt|bin|bist|ist|sind|seid|war|warst|waren|wart|hatte|hattest|hatten|hattet|wäre|wärst|wären|hätte|hättest|hätten)$/;
let _vf; const verbsOf = () => { if (_vf) return _vf; const inf = new Set(['sein', 'haben', 'können', 'müssen', 'wollen', 'dürfen', 'mögen']), fin = new Set(['mag', 'magst', 'mögen', 'mochte', 'mochten']), part = new Set(['gewesen', 'gehabt']), sep = new RegExp(`^(${VPRE.split(' ').sort((a, b) => b.length - a.length).join('|')})(?=[a-zäöüß]{4,}$)`);
  const base = {}, add = (i, er, past, pp) => {
    const m = sep.exec(i), pre = m && (base[i.slice(m[0].length)] || pp && new RegExp('^' + m[0] + 'ge').test(pp)) ? m[0] : '', b = i.slice(pre.length), k = base[b] || {}; er = er || k.er; past = past || k.past; const st = b.replace(/e?n$/, ''), e = /([td]|chn|ffn|tm|gn)$/.test(st) ? 'e' : '', e3 = er || st + e + 't', d2 = /t$/.test(e3) ? e3.replace(/t$/, '') : e3, had = base[b], F = [/eln$/.test(b) ? st.slice(0, -2) + 'le' : st + 'e', e3, st + e + 't', b, (/[sßxz]$/.test(d2) ? d2 : d2) + (/[sßxz]$/.test(d2) ? 't' : e && !er ? 'st' : 'st')];
    if (past) F.push(past, past + (/e$/.test(past) ? 'n' : 'en'), past + 'st'); else F.push(st + e + 'te', st + e + 'ten', st + e + 'test');
    if (!base[b]) base[b] = { er, past }; for (const f of F) { fin.add(f); if (pre) fin.add(pre + f); } inf.add(i); inf.add(b); if (pre) inf.add(pre + 'zu' + b); if (pp) part.add(pp); else if (!had) part.add((pre || '') + (/^(be|ver|er|ent|zer|emp|ge|miss)|ieren$/.test(b) ? '' : 'ge') + st + e + 't'); };
  A1V.split(',').forEach(x => add(...x.split(' '))); A1R.split(' ').forEach(x => add(x));
  for (const K of Object.values(window.KAP)) for (const v of K.vocab) { if (!/^(hat|ist|er|es) /.test(v.f || '')) continue; const i = v.de.replace(/^\(?sich\)? /, '').replace(/ *[(,\/].*$/, '').split(' ').pop(), pp = (/(?:hat|ist)(?: \(?sich\)?)? ([a-zäöüß]+)$/.exec(v.f) || [])[1], er = (/^(?:er|es) ([a-zäöüß]+)/.exec(v.f) || [])[1]; if (/^[a-zäöüß]+n$/.test(i)) { const m = sep.exec(i); add(i, er && !m ? er : er && m && !base[i.slice(m[0].length)] ? er : '', '', pp); } }
  return _vf = { inf, fin, part }; };
const isInf = w => verbsOf().inf.has(w) || (m => m && verbsOf().inf.has(m[2]))(/^(zurück|auf|aus|an|ab|ein|mit|vor|zu|weg|um|her|hin|nach|los|fest|weiter|zusammen)([a-zäöüß]{4,})$/.exec(w)), isPart = w => verbsOf().part.has(w) || /^(auf|aus|an|ab|ein|mit|vor|zu|zurück|weg|um|her|hin|nach|statt|teil)?ge[a-zäöüß]{3,}(t|en)$/.test(w) && !/^(gegen|gestern|gern|genau|gerade|gesund|gemeinsam|gemütlich|gefährlich|geben|gehen|gehören|gefallen|gewinnen|genießen|getrennt|gesamt|geehrte[nr]?)$/.test(w);
/* describing words without ending */
let _ad; const ADJ0 = 'gut schlecht groß klein neu alt jung schön hässlich toll super nett freundlich lieb interessant spannend langweilig lustig wichtig schwierig leicht einfach lang kurz teur günstig hoh niedrig schnell langsam früh spät warm kalt heiß kühl hell dunkl laut leis ruhig modern romantisch perfekt wunderbar herrlich gemütlich berühmt bekannt beliebt frisch gesund krank müde rot blau grün gelb schwarz weiß braun grau bunt dick dünn schlank stark schwach arm reich voll leer sauber schmutzig nass trocken scharf süß sauer lecker fremd deutsch englisch indisch nepalesisch italienisch französisch spanisch chinesisch türkisch erst zweit dritt viert fünft letzt nächst ander halb ganz einzig eigen best best verschieden richtig falsch frei ideal typisch besonder ordentlich elegant blond ledig nervös fröhlich fleißig klug dumm stolz breit schmal eng weit tief rund schwer rein echt'.split(' ');
const adjOf = w => { if (!_ad) { _ad = new Set(ADJ0); for (const K of Object.values(window.KAP)) for (const v of K.vocab) if (/^[a-zäöüß]{3,}$/.test(v.de) && !v.f && !/^(online|früher|damals|lieber|öfter|unterwegs|geradeaus|entlang|auswendig|hoffentlich|plötzlich|jemand|niemand|etwas|nichts|alles|damit|obwohl|überall|selten|meistens|fit|satt|froh)$/.test(v.de)) _ad.add(v.de); for (const x of [..._ad]) if (/[^e]e$/.test(x)) { _ad.delete(x); _ad.add(x.slice(0, -1)); } }
  if (_ad.has(w) && !/^(super|deutsch|englisch|ganz|teur|hoh|müd|leis|bös)$/.test(w)) return ''; const m = /^([a-zäöüß]+?)(e|en|er|es|em)$/.exec(w); if (!m) return null;
  for (const e of ['e', 'en', 'er', 'es', 'em']) if (w.endsWith(e)) { const s = w.slice(0, -e.length), t = [s, s.replace(/er$/, ''), s.replace(/e?st$/, '')], u = t.map(x => x.replace(/ä/, 'a').replace(/ö/, 'o').replace(/ü/, 'u')); if ([...t, ...u].some(x => _ad.has(x)) || /^(ge[a-zäöüß]{3,}(t|en)|ver[a-zäöüß]{3,}(t|en)|be[a-zäöüß]{3,}t)$/.test(s)) return e; } return null; };
/* der, die, das, ein, mein …: which cases are possible for m, f, n and p (more than one) */
const DCASE = { er: { m: 'n', f: 'dg', p: 'g' }, e: { f: 'na', p: 'na' }, es: { n: 'na', m: 'g' }, en: { m: 'a', p: 'd' }, em: { m: 'd', n: 'd' } }, ECASE = { '': { m: 'n', n: 'na' }, e: { f: 'na', p: 'na' }, en: { m: 'a', p: 'd' }, em: { m: 'd', n: 'd' }, er: { f: 'dg', p: 'g' }, es: { m: 'g', n: 'g' } };
const DEND = { m: { n: 'er', a: 'en', d: 'em' }, f: { n: 'e', a: 'e', d: 'er' }, n: { n: 'es', a: 'es', d: 'em' }, p: { n: 'e', a: 'e', d: 'en' } }, EEND = { m: { n: '', a: 'en', d: 'em' }, f: { n: 'e', a: 'e', d: 'er' }, n: { n: '', a: '', d: 'em' }, p: { n: 'e', a: 'e', d: 'en' } }, DER = { m: 'der', f: 'die', n: 'das', p: 'die' }, DERD = { er: 'der', e: 'die', es: 'das', en: 'den', em: 'dem' };
const detOf = w => { const l = w.toLowerCase(); let m = /^(?:d(er|ie|as|en|em))$/.exec(l); if (m) return { k: 'd', s: 'd', e: { ie: 'e', as: 'es' }[m[1]] || m[1] }; m = /^(dies|jed|welch)(er|e|es|en|em)$/.exec(l); if (m) return { k: 'd', s: m[1], e: m[2] }; m = /^(ein|kein|mein|dein|sein|ihr|unser|euer|eur)(|e|en|em|er)$/.exec(l); return m && !(m[1] === 'eur' && !m[2]) ? { k: 'e', s: m[1], e: m[2], pron: l === 'ihr' || l === 'sein' } : null; };
const adjEnd = (k, x, c) => x === 'p' || c === 'd' || c === 'g' || x === 'm' && c === 'a' ? 'en' : k === 'd' ? 'e' : { m: 'er', f: 'e', n: 'es' }[x];
const PCASE = { mit: 'd', bei: 'd', von: 'd', aus: 'd', zu: 'd', nach: 'd', seit: 'd', für: 'a', ohne: 'a', durch: 'a', gegen: 'a', um: 'a', in: 'ad', an: 'ad', auf: 'ad', vor: 'ad', hinter: 'ad', über: 'ad', unter: 'ad', neben: 'ad', zwischen: 'ad' }, SHORTP = { im: 'in em', am: 'an em', zum: 'zu em', vom: 'von em', beim: 'bei em', zur: 'zu er', ins: 'in es', ans: 'an es' }, JOIN = { 'in dem': 'im', 'an dem': 'am', 'zu dem': 'zum', 'zu der': 'zur', 'bei dem': 'beim', 'von dem': 'vom', 'in das': 'ins', 'an das': 'ans' };
const MASS = /^(Spaß|Kaffee|Tee|Arbeit|Zeit|Angst|Stress|Hunger|Durst|Musik|Liebe|Sport|Glück|Geld|Fieber|Urlaub|Lust|Platz|Besuch|Ruhe|Hilfe|Kunst|Kultur|Leute|Kinder|Frauen|Männer|Freunde|Deutsch)$/, TIMEN = /(Pause|Ferien|Urlaub|Tag|Abend|Morgen|Nachmittag|Vormittag|Nacht|Woche|Monat|Jahr|Wochenende|Stunde|Minute|Mal|Moment|Sommer|Winter|Frühling|Herbst|tag)$/, PLACEN = /(bahn|balkon|straße|flur|steig|platz|sofa|bank|treppe|markt|party|fest|boden|hof|terrasse|stuhl)$/i, PERSON = /(bruder|vater|sohn|mann|freund|chef|arzt|lehrer|nachbar|kollege|onkel|opa|kunde|junge|herr|gast|mensch|student|sänger|kellner|verkäufer|künstler|partner|cousin|neffe|hund|patient|tourist|trainer|besuch)$/i;
const PRONS = 'ich du er sie es wir ihr man', isPron = w => ` ${PRONS} `.includes(` ${w.toLowerCase()} `) && (w === w.toLowerCase() || !/^[A-ZÄÖÜ]{2}/.test(w));
/* a text in clauses: words, the sign before them, their place in the text */
const clausesOf = t => { const L = [], T = [...t.matchAll(/[A-Za-zÄÖÜäöüß][A-Za-zÄÖÜäöüß'’-]*|\d+(?:[.:,]\d+)*|[^\sA-Za-zÄÖÜäöüß\d]|\n/g)]; let c = { w: [], i: [], pre: '' }; const end = p => { if (c.w.length) L.push(c); c = { w: [], i: [], pre: p }; };
  T.forEach(m => { if (/^[A-Za-zÄÖÜäöüß\d]/.test(m[0])) { if (/^(und|oder|aber|denn|sondern)$/i.test(m[0])) end(m[0].toLowerCase()); else { c.w.push(m[0]); c.i.push(m.index); } } else if (/[.!?;:,()\n–„“"…]/.test(m[0])) end(m[0]); }); end(''); return L.map(c => ({ ...c, at: (a, b) => t.slice(c.i[a], c.i[b] + c.w[b].length) })); };
/* der neue Kollege: from word k on. S = the cases that fit, '' = this can never be right */
const groupOf = (c, k) => { const w = c.w, sh = SHORTP[w[k].toLowerCase()], D = sh ? { k: 'd', s: 'd', e: sh.split(' ')[1], sh: 1 } : detOf(w[k]); if (!D) return null; let j = k + 1; const A = [];
  while (j < w.length && j < k + 5 && /^[a-zäöüß]/.test(w[j])) { if (/^(sehr|ganz|so|zu|besonders|wirklich|echt|total)$/.test(w[j])) { j++; continue; } const e = adjOf(w[j]); if (e === null) return null; A.push([j, e]); j++; }
  if (j >= w.length || !/^[A-ZÄÖÜ]/.test(w[j])) return null; const N = nounOf(w[j]); if (!N || /^(Frau|Herrn?|Familie)$/.test(w[j]) && /^[A-ZÄÖÜ]/.test(w[j + 1] || '')) return null;
  const F = (D.k === 'd' ? DCASE : ECASE)[D.e]; let S = '', S0 = ''; for (const [x, cs] of [[N.g, N.c], ['p', D.s === 'ein' || D.s === 'jed' ? '' : N.p]]) for (const y of (F[x] || '')) { if (!cs.includes(y)) { if (x === 'p' ? N.p : N.c === 'n') S0 += y; continue; } if (A.every(([, e]) => e === adjEnd(D.k, x, y))) S += y; else S0 += y; }
  return { k, j, D, A, N, S, S0, prep: sh ? sh.split(' ')[0] : (w[k - 1] || '').toLowerCase() in PCASE && !(/^für$/i.test(w[k - 1]) && w.slice(0, k).some(x => /^was$/i.test(x))) ? w[k - 1].toLowerCase() : '' }; };
/* one thing (m, f, n) or more than one (p)? meine Kollegen = p */
const pOf = ({ D, N }) => N.g && N.c && !(D.e === 'e' && N.g !== 'f' && N.p.includes('n') && !/^(ein|jed)$/.test(D.s) && (!N.c.includes('n') || !N.pl || N.pl === N.s)) ? N.g : 'p';
/* the same words in the right form for case y */
const formOf = (c, G, y) => { const { D, A, N } = G, w = c.w, x = pOf(G), e = (D.k === 'd' ? DEND : EEND)[x][y]; let d = D.s === 'd' ? DERD[e] : (D.s === 'euer' && e ? 'eur' : D.s) + e; if (/^[A-ZÄÖÜ]/.test(w[G.k]) && w[G.k].toLowerCase().startsWith('ihr')) d = capital(d);
  let n = w[G.j]; if (x === 'p' && y === 'd' && !/[ns]$/.test(n)) n += 'n'; if (x === 'm' && WEAK.has(N.s) && y !== 'n' && N.c === 'n') n += /e$|r$/.test(n) ? 'n' : 'en';
  const adj = A.map(([i, e0]) => (e0 ? w[i].slice(0, -e0.length) : w[i]) + adjEnd(D.k, x, y)), t = [d, ...adj, n].join(' '); if (!G.prep || y === 'n') return t; const p = `${G.prep} ${d}`; return (JOIN[p] && D.s === 'd' ? JOIN[p] : p) + ' ' + [...adj, n].join(' '); };
const VACC = /^(habe|hast|hat|haben|habt|hatte|hattest|hatten|hätte|hättest|hätten|gibt|gab)$|^(brauch|kauf|such|nehm|nimm|mach|ess|iss|trink|bring|back|koch|seh|sieh|find|verkauf|bekomm|vergess|vergiss|besuch|kenn|les|lies|schreib|bestell|trag|träg|miet|hol|schenk|zeig|reparier|lern|hör|treff|triff|plan|organisier|reservier|buch|leih|verlier|verlor|abhol|mitbring|kauft|öffn|putz|wasch|wäsch|empfehl|empfiehl|besorg|benutz|probier|anruf|ruf|einlad|lad|läd|frag)(e|st|t|en|et|est|te|ten|n)?$|^(gekauft|gebacken|vergessen|verloren|gefunden|gesehen|genommen|gebracht|getrunken|gegessen|gelesen|geschrieben|bestellt|gemietet|geholt|abgeholt|getroffen|besucht|gemacht|verkauft|bekommen|gehabt|repariert|angerufen|eingeladen|gefragt|mitgebracht)$|^(mag|magst|mögen|mögt|mochte|möchte|möchtest|möchten)$/, VDAT = /^(helf|hilf|half|geholf|dank|gedank|gratulier|gefall|gefäll|gehör|schmeck|geschmeck|antwort|geantwort|pass|gepass|fehl|folg|gefolg|zuhör)/, OBJP = /^(mich|dich|ihn|uns|euch|mir|dir|ihm|ihnen|sich)$/;
/* no movement: wohnen, liegen … and put something somewhere: legen, stellen */
const STAY = /^(wohn(e|st|t|en)|gewohnt|leb(e|st|t|en)|gelebt|bleib(e|st|t|en)|geblieben|lieg(e|st|t|en)|lag(en)?|gelegen|sitz(e|t|en)|saß(en)?|gesessen|steh(e|st|t|en)|stand(en)?|gestanden)$/, PUT = /^(leg(e|st|t|en)|gelegt|stell(e|st|t|en)|gestellt)$/, GIVE = /^(geb(e|en|t)|gib(s?t)?|gab|gegeben|schenk(e|st|t|en)|geschenkt|zeig(e|st|t|en)|gezeigt|schick(e|st|t|en)|geschickt|kauf(e|st|t|en)|gekauft|bring(e|st|t|en)|gebracht|erklär(e|st|t|en)|erklärt|leih(e|st|t|en)|geliehen|wünsch(e|t|en)|schreib(e|st|t|en)|geschrieben|erzähl(e|st|t|en)|erzählt)$/;
const VE = '(e|st|t|en|et|est|te|ten|n)?$', VPREP = [[new RegExp('^(wart' + VE.slice(0, -1) + '|gewartet)$'), 'auf', 'a'], [/^(freu(e|st|t|en)|gefreut)$/, 'auf', 'a'], [/^(freu(e|st|t|en)|gefreut|ärger(e|st|t|n)|ärgre|geärgert|sprech(e|t|en)|sprich(s?t)|gesprochen|red(e|est|et|en)|lach(e|st|t|en)|diskutier(e|st|t|en)|beschwer(e|st|t|en))$/, 'über', 'a'], [/^(denk(e|st|t|en)|dachte|gedacht|erinner(e|st|t|n)|gewöhn(e|st|t|en))$/, 'an', 'a'], [/^(aufpasse?n?|aufgepasst|konzentrier(e|st|t|en)|antwort(e|est|et|en))$/, 'auf', 'a'], [/^(teilnehmen|teilgenommen)$/, 'an', 'd']];
/* articles and endings: mit den Bus, ein großen Firma, ich habe mein Rucksack */
const groupHints = t => { const out = [], LL = clausesOf(t); for (const c of LL) { const w = c.w, low = w.map(x => x.toLowerCase()), lv = low.filter((x, i) => i === 0 || /^[a-zäöüß]/.test(w[i])), subj = low.findIndex((x, i) => /^(ich|du|er|wir|man)$/.test(x) || /^sie$/.test(x) || x === 'ihr' && !/^[A-ZÄÖÜ]/.test(w[i + 1] || 'A') && /(t|seid)$/.test((low[i + 1] || '') + '' ) || x === 'ihr' && i > 0 && /^(habt|seid|könnt|müsst|wollt|möchtet|braucht|kauft|macht|nehmt|sucht)$/.test(low[i - 1]) || x === 'es' && /^(gibt|gab)$/.test(low[i + 1] || low[i - 1] || '') || (i === 0 || i === 1 && low[0] === 'bitte') && /^(bring|kauf|nimm|hol|mach|back|schick|iss|trink|koch|bestell|schreib|lies|pack|such|zieh|öffne|probier|leih|reservier|buch|besorg)e?$/.test(x));
  for (let k = 0; k < w.length; k++) { const G = groupOf(c, k); if (!G) continue; if (/^(wegen|trotz)$/.test(low[k - 1] || '')) { if (!/g/.test(G.S)) out.push([c.i[k - 1], c.at(k - 1, G.j), 'After wegen and trotz: des for der and das, der for die. wegen des Wetters, wegen der Arbeit. When they talk, many people say wegen dem Wetter.']); k = G.j; continue; } const { D, N, S, S0, prep, j, A } = G, at = prep && !D.sh ? k - 1 : k, say = (m) => { const f = c.at(at, j); if (!m.endsWith(` ${f}.`)) out.push([c.i[at], f, m]); k = j; }, x = pOf(G), nom = x === 'p' ? `${w[j]} is more than one` : `It is ${DER[x]} ${N.s === w[j] || !N.c.includes('n') ? N.c.includes('n') ? w[j] : [...WEAK].find(y => w[j].startsWith(y)) || w[j] : w[j]}`;
    if (!prep) {
      const G2 = j + 1 < w.length && groupOf(c, j + 1), FAM = /^(Mutter|Schwester|Tochter|Frau|Freundin|Oma|Tante|Chefin|Kollegin|Lehrerin|Eltern|Freunde|Freunden|Kinder|Kind)$/, gift = k > 0 && subj !== k && (PERSON.test(w[j]) || FAM.test(w[j])) && lv.some(v => GIVE.test(v)) && (G2 ? !G2.prep && /a/.test(G2.S) && !TIMEN.test(w[G2.j]) : /^(Blumen|Geld|Schokolade|Bücher|Fotos|Bilder|Geschenke)$/.test(w[j + 1] || ''));
      if (gift && !/d/.test(S) && (/a/.test(S) || !S) && low.slice(0, k).some(x => /^(ich|du|er|sie|wir|ihr|man)$/.test(x))) { say(`To whom? ${formOf(c, G, 'd')}.`); continue; }
      if (D.pron && !S || c.pre === ',' && k === 0 && D.k === 'd' && D.s === 'd') continue;
      if (!S) { if (D.s === 'd' && !A.length && (MASS.test(w[j]) || D.e === 'es' && /^(ist|war|sind|dass|ob|weil|wenn|ich|du|er|sie|wir|macht|mag)$/.test(low[k - 1] || ''))) continue; const obj = subj >= 0 && low.some(v => VACC.test(v)); say(S0 ? /[na]/.test(S0) || !N.c ? `Look at the endings: ${formOf(c, G, /a/.test(S0) && !/n/.test(S0) || obj ? 'a' : 'n')}.` : `Look at the endings: ${formOf(c, G, 'd')}.` : x === 'm' ? `${nom}: ${formOf(c, G, 'n')}. After haben, sehen, kaufen … it is ${formOf(c, G, 'a')}.` : `${nom}, so say: ${formOf(c, G, 'n')}.`); continue; }
      if (S === 'n' && x === 'm' && k === 0 && /^(und|oder)$/.test(c.pre) && LL[LL.indexOf(c) - 1] && (j === w.length - 1 || j === w.length - 2 && (isPart(low[j + 1]) || isInf(low[j + 1])))) { const P = LL[LL.indexOf(c) - 1], q = P.w, ql = q.map(v => v.toLowerCase()), g0 = groupOf(P, 0), own = /^(ich|du|er|sie|wir|man|es|ihr)$/.test(ql[0]) || g0 && /n/.test(g0.S) && VACC.test(ql[g0.j + 1] || '') || /^(ich|du|er|wir|man)$/.test(ql[1] || '') || /^(ich|du|er|wir|man)$/.test(ql[2] || '');
        if (own && /^[A-ZÄÖÜ]/.test(q[q.length - 1]) && ql.some(v => VACC.test(v)) && !ql.some(v => VDAT.test(v) || /^(bin|bist|ist|sind|seid|war|waren|heiß\w*|werd\w*|wird|wurde|bleib\w*)$/.test(v)) && !(groupOf(P, q.length - 2) || {}).prep) { say(`${nom}. After haben, nehmen, kaufen and most other verbs, der becomes den: ${formOf(c, G, 'a')}.`); continue; } }
      if (/a/.test(S) && !/d/.test(S) && k > 0 && !TIMEN.test(w[j])) {
        if (S === 'a' && x === 'm' && lv.some(v => VDAT.test(v) && !/^(antwort|geantwort|pass|gepass|folg|gefolg)/.test(v))) { say(`After helfen, danken, gehören, gefallen and schmecken: ${formOf(c, G, 'd')}.`); continue; } }
      /* ich habe mein Rucksack: only when ich, du, er … is there, so this can't be the person who does it */
      if (k === 0 && TIMEN.test(w[j])) continue;
      if (S === 'n' && x === 'm' && subj >= 0 && subj !== k && !/^(als|wie)$/.test(low[k - 1] || '') && !(D.e === 'er' && /^[A-ZÄÖÜ]/.test(w[k - 1] || '') && k > 1) && !(low[subj] === 'sie' && PERSON.test(w[j])) && !AUX.test(low[j + 1] || '') && !MODAL.test(low[j + 1] || '')) {
        const V = low.filter((v, i) => i !== k && !(i > k && i <= j)), mod = V.some(v => MODAL.test(v)), last = low[low.length - 1], vs = mod && verbsOf().inf.has(last) ? [last] : V; if (V.some(v => VDAT.test(v)) || !vs.some(v => VACC.test(v) || mod && /^(möcht|will|woll)/.test(v)) || vs.some(v => /^(bin|bist|ist|sind|seid|war|warst|waren|heiß\w*|werd\w*|wird|wurde\w*|bleib\w*|sein|glaub\w*|weiß)$/.test(v))) continue;
        const v = low.some(x => /^(gibt|gab)$/.test(x)) ? 'es gibt' : 'haben, nehmen, kaufen and most other verbs'; say(`${nom}. After ${v}, der becomes den: ${formOf(c, G, 'a')}.`); }
      continue; }
    /* after a small word: mit, für, in … (not: am liebsten Krimis, zum Reden) */
    if (D.sh && !A.length && verbsOf().inf.has(low[j])) continue;
    if (low[k] === 'am' && A.length && /sten$/.test(low[j - 1]) && !/^(nächsten|letzten|ersten)$/.test(low[j - 1])) continue;
    if (/^(um|ohne)$/.test(prep) && low.includes('zu') || prep === 'seit' && /n/.test(S)) continue;
    const vp = prep.length < 5 && VPREP.find(([v, p]) => p === prep && low.some(x => v.test(x))), need = vp && !(vp[2] === 'a' && prep === 'auf' && PLACEN.test(w[j])) && !TIMEN.test(w[j]) && !/^(Stelle|Ende|Anfang|Schluss)$/.test(w[j]) ? vp[2] : PCASE[prep]; if ([...S].some(y => need.includes(y))) {
      if (need !== 'ad' || S.length !== 1 && /a/.test(S) && /d/.test(S) || TIMEN.test(w[j]) || low[k - 2] === 'bis') continue; const end = low[low.length - 1], more = low.some((v, i) => i !== k - 1 && i !== k && (v in PCASE || v in SHORTP) && !/^(mit|bei|von|nach|zu|seit|für|ohne)$/.test(v));
      if (/a/.test(S) && prep !== 'über' && !(prep === 'auf' && !PLACEN.test(w[j]) && w[j] !== 'Tisch') && !/^(ein|auf|hin|her|um|vor|an|aus)$/.test(end)) { if (lv.some(v => STAY.test(v)) || prep !== 'auf' && lv.some(v => /^wart(e|est|et|en)$/.test(v)) || prep === 'in' && j === w.length - 1 && lv.some(v => /^(bin|bist|ist|sind|seid|war|warst|waren|arbeite|arbeitest|arbeitet|studiere|studiert)$/.test(v)) || prep === 'in' && lv.some(v => /^(gearbeitet|gewohnt)$/.test(v))) say(`Where? ${formOf(c, G, 'd')}. You stay in one place.`); }
      else if (/d/.test(S) && !more && !/^(vor|her|hin|spazieren|schwimmen|essen|einkaufen|um|weiter|los|joggen|tanzen)$/.test(end) && !low.some(v => /^(es|um|was|wie)$/.test(v))) { if (lv.some(v => PUT.test(v)) && !low.some(v => /^(mich|dich|sich|uns|euch|mir|dir)$/.test(v)) && k > 1 && (j === w.length - 1 || PUT.test(end)) || prep === 'in' && !/^(Nacht|Zukunft|Regel|Gruppe|Regen|Natur|Dunkeln)$/.test(w[j]) && !low.slice(0, k).some(x => /^(zu|zum|zur|nach)$/.test(x)) && subj >= 0 && lv.some(v => /^(gehe|gehst|geht|gehen|gegangen)$/.test(v)) && (j === w.length - 1 || /^(gehen|gegangen)$/.test(end) && j === w.length - 2)) say(`Where to? ${formOf(c, G, 'a')}. You go or put something there.`); }
      continue; }
    if (need === 'ad') { say(S0 && [...S0].some(y => need.includes(y)) ? `Look at the endings. Where? ${formOf(c, G, 'd')}. Where to? ${formOf(c, G, 'a')}.` : TIMEN.test(w[j]) ? `${nom}. When? ${formOf(c, G, 'd')}.` : `${nom}. Where? ${formOf(c, G, 'd')}. Where to? ${formOf(c, G, 'a')}.`); continue; }
    const b = vp && need !== PCASE[prep] ? `${{ auf: /^(freu|gefreut)/.test(low.find(x => vp[0].test(x))) ? 'sich freuen' : 'warten', an: need === 'd' ? 'teilnehmen' : 'denken', über: 'sprechen, sich freuen, sich ärgern' }[prep]} ${prep}` : prep, was = DER[x], now = DERD[DEND[x][need]];
    say(S0.includes(need) ? x === 'p' && !/[ns]$/.test(w[j]) && need === 'd' ? `After ${b}, more than one thing or person gets an -n: ${formOf(c, G, need)}.` : `Look at the endings: ${formOf(c, G, need)}.` : `${nom}. After ${b}, ${was === now ? 'it stays ' + was : was + ' becomes ' + now}: ${formOf(c, G, need)}.`); } }
  return out; };
/* weil mein Zug hat Verspätung: the verb is not at the end */
const endHints = t => { const { fin, inf } = verbsOf(), out = []; for (const c of clausesOf(t)) { const w = c.w, low = w.map(x => x.toLowerCase()), k = low.findIndex((x, i) => /^(weil|dass|wenn|ob|obwohl)$/.test(x) || i === 0 && /^(als|damit|bevor|nachdem)$/.test(x)); if (k < 0) continue; let j = k + 1, many = 0; if (j >= w.length) continue;
    if (/^(ich|du|er|sie|es|wir|ihr|man|das|alles|jemand|niemand)$/.test(low[j]) && !(low[j] === 'das' && /^[A-ZÄÖÜ]/.test(w[j + 1] || ''))) { many = /^(sie|wir)$/.test(low[j]); if (low[j] === 'ihr' && /^[A-ZÄÖÜ]/.test(w[j + 1] || '')) { many = 1; j++; } j++; }
    else if (detOf(w[j]) || SHORTP[low[j]]) { if (SHORTP[low[j]]) continue; j++; while (j < w.length && /^[a-zäöüß]/.test(w[j]) && adjOf(w[j]) !== null) j++; if (!/^[A-ZÄÖÜ]/.test(w[j] || '')) continue; const N = nounOf(w[j]); many = N && !!N.p; j++; }
    else if (/^[A-ZÄÖÜ]/.test(w[j]) && low[k] !== 'als') { many = 1; j++; if (/^[A-ZÄÖÜ]/.test(w[j] || '')) j++; } else continue;
    const v = w[j], rest = w.slice(j + 1), last = low[low.length - 1]; if (!v || !rest.length || !/^[a-zäöüß]/.test(v)) continue; const aux = AUX.test(v) || /^(werde|wirst|wird|werden|werdet|wurde|wurden)$/.test(v), mod = MODAL.test(v); if (!aux && !mod && !(fin.has(v) && (many || !inf.has(v)))) continue;
    if (MODAL.test(last) || AUX.test(last) || /^(wird|werden|wurde|wurden|können|müssen|wollen|dürfen|sollen)$/.test(last)) continue; if (!aux && !mod && !/^geh(e|st|t|en)$/.test(v) && (fin.has(last) || inf.has(last) || isPart(last))) continue; if (/^(als|wie)$/.test(rest[0])) continue;
    const pre = VPRE.split(' ').includes(last) && !aux && !mod, ok = rest.length < 8 && !rest.some(x => /^(ich|du|er|wir|man|dann|weil|dass|wenn)$/.test(x)); out.push([c.i[k], c.at(k, w.length - 1), `After ${low[k]} the verb goes to the very end${ok ? ': ' + [low[k], ...w.slice(k + 1, j), ...((pre ? rest.slice(0, -1) : rest).length > 1 ? ['…'] : pre ? rest.slice(0, -1) : rest), (pre ? last : '') + v].join(' ') : ', like: weil ich keine Zeit habe'}.`]); }
  return out; };
/* Ich möchte essen Fleisch. Ich habe gekauft ein Auto: the second verb is not at the end */
/* kannst … anrufst, möchte gehe: a personal form after möchte, kann … (not: heute, gern, meine) */
const isFin = w => { const { inf, fin } = verbsOf(), m = /^(zurück|auf|aus|an|ab|ein|mit|vor|zu|weg|um|her|hin|nach|los|fest|weiter|zusammen)([a-zäöüß]{4,})$/.exec(w); return !detOf(w) && !isInf(w) && !isPart(w) && adjOf(w) === null && !AUX.test(w) && !MODAL.test(w) && !/^(heute|gerne?|leise|laute|teile|reise|weit|bald|fast|erst|nicht|selbst|sonst|leicht|echt|recht|zuerst|jetzt|dort|oft|seit|mit|statt|trotz|meist|meiste|halt|liebe|bitte|danke|ende|frage|suche|hilfe|feste|macht|spät|rate|bis|falls|gut|kalt|alt)$/.test(w) && (fin.has(w) || !!m && fin.has(m[2])); };
const secondHints = t => { const { inf, fin } = verbsOf(), out = []; for (const c of clausesOf(t)) { const w = c.w, low = w.map(x => x.toLowerCase()); if (/^(weil|dass|wenn|ob|obwohl|als|damit|bevor|nachdem)$/.test(low[0])) continue; const m = low.findIndex((x, i) => i < 4 && (MODAL.test(x) || AUX.test(x))); if (m < 0) continue; const mod = MODAL.test(low[m]), wrong = mod ? w.findIndex((x, i) => i > m && /^[a-zäöüß]/.test(x) && isFin(x) && !(i === w.length - 1 && isInf(low[i - 1] || ''))) : -1;
    if (wrong > 0) { out.push([c.i[m], c.at(m, wrong), 'After kann, muss, möchte, will and soll the last verb does not change: Ich kann nicht kommen.']); continue; }
    const sein = /^(bin|bist|ist|sind|seid|war|waren)$/.test(low[m]);
    for (let q = m + 1; q < w.length - 1; q++) { if (!/^[a-zäöüß]/.test(w[q]) || detOf(w[q])) continue; if (mod ? !isInf(w[q]) : !isPart(w[q]) || w[q] === 'geboren') continue; if (!mod && sein && !/^(gegangen|gefahren|gekommen|geflogen|geblieben|gereist|umgezogen|aufgestanden|angekommen|eingeschlafen|gelaufen|geschwommen|gewandert)$/.test(w[q])) continue;
      const a = w.slice(q + 1), n = a[0], nl = n.toLowerCase(); if (w[q] === 'sein' && /^[A-ZÄÖÜ]/.test(n) || n === 'sein' && a.length < 2 || /^(als|wie|ohne|zu|bitte)$/.test(nl) && !(nl === 'zu' && /^(dem|der|den|einem|einer|(?:mein|dein|sein|ihr|unser|eur)(?:em|er|en)|mir|dir|uns|euch|Hause|Fuß)$/.test(a[1] || ''))) break; if (a.some(x => /^[a-zäöüß]/.test(x) && (inf.has(x) || fin.has(x) && !/^(meine|heute|gern|leise|laute|teile|reise)$/.test(x) || isPart(x) || AUX.test(x) || MODAL.test(x)) && !detOf(x))) break;
      if (!(nl in PCASE || nl in SHORTP || detOf(n) || /^[A-ZÄÖÜ\d]/.test(n) && !/^(Sie|Ihnen)$/.test(n) || /^(heute|morgen|gestern|hier|dort|jetzt|zusammen|lange|gut|schlecht|spät|früh|mich|dich|ihn|uns|euch|mir|dir|ihm|viel|viele|bis)$/.test(nl)) || /^an (meiner|deiner|seiner|ihrer|eurer|unserer) Stelle/i.test(a.join(' '))) break;
      out.push([c.i[q], c.at(q, w.length - 1), `Two verbs: the second one goes to the very end: ${groupHints(a.join(' ')).length ? w.slice(0, q).join(' ') + ' …' : '… ' + a.join(' ')} ${w[q]}.`]); break; } }
  return out; };
/* ich geht, du kommt, meine Eltern wohnt, mein Bruder wohnen */
const PASTT = /(tat|bat|bot|hielt|riet|trat|ritt|schnitt|galt|stritt|litt)$/, ONE = /^(ist|hat|war|hatte|kann|muss|will|mag|weiß|wird|darf|soll|möchte|konnte|musste|wollte|sollte|durfte|wurde)$/, PTEXT = { ich: 'With ich the verb ends in -e: ich mache, ich gehe. And: ich bin, ich habe, ich möchte.', du: 'With du the verb ends in -st: du machst, du hast, du kannst. And: du bist.', er: 'With er, sie, es and man the verb ends in -t: er macht, sie geht. And: er ist, er hat, er kann.', wir: 'With wir the verb ends in -en: wir machen, wir haben. And: wir sind.', ihr: 'With ihr the verb ends in -t: ihr macht, ihr habt. And: ihr seid.' };
const badVerb = (p, v) => { const { fin, inf } = verbsOf(); if (!(fin.has(v) || AUX.test(v) || MODAL.test(v) || /^(wird|werden|werde|wirst|werdet)$/.test(v))) return 0;
  if (p === 'ich') return /^(ist|bist|sind|seid|hat|hast)$/.test(v) || /(st|en|ern|eln)$/.test(v) || /t$/.test(v) && !PASTT.test(v);
  if (p === 'du') return !/(st|ßt|zt|xt)$/.test(v) && v !== 'weißt';
  if (p === 'wir') return !/n$/.test(v) && !/^(sind|seid)$/.test(v) || v === 'bin' || v === 'seid';
  if (p === 'ihr') return /(en|ern|eln)$/.test(v) || /^(sind|ist|bist|hat|hast|kann|muss|will)$/.test(v);
  return /^(seid|bin|bist|hast|habt|kannst|musst|willst|darfst|sollst|magst|wirst|möchtest)$/.test(v) || p !== 'es' && /^(sind|möchten)$/.test(v) || p !== 'es' && /(en|ern|eln)$/.test(v) || inf.has(v + 'n') && /[^t]e$/.test(v) || /te$/.test(v) && fin.has(v + 'te') || /st$/.test(v) && fin.has(v.slice(0, -2) + 't') && !inf.has(v.slice(0, -1) + 'en'); };
const G_f = /^(Mutter|Schwester|Tochter|Freundin|Chefin|Kollegin|Lehrerin|Cousine)$/;
const personHints = t => { const { fin, inf } = verbsOf(), out = [], L = clausesOf(t); L.forEach((c, q) => { const w = c.w, low = w.map(x => x.toLowerCase()), main = /^$|[.!?\n:“„]/.test(c.pre) || /^(und|aber|denn)$/.test(c.pre) && !L.slice(Math.max(0, q - 1), q).some(d => d.pre === ',' || /^(weil|dass|wenn|ob|obwohl|als)$/i.test(d.w[0])); if (/^(weil|dass|wenn|ob|obwohl|als|damit|bevor|nachdem|während|seit|bis)$/.test(low[0])) return;
    const add = (a, b, m) => out.push([c.i[a], c.at(a, b), m]);
    /* Ich geht … */
    const P = L[q - 1], pair = c.pre === 'und' && P && !P.w.some((x, i) => (i || !nounOf(x)) && !detOf(x) && (fin.has(x.toLowerCase()) || AUX.test(x.toLowerCase()) || MODAL.test(x.toLowerCase())));
    if (main && !pair && /^(ich|du|er|es|man|wir|ihr)$/.test(low[0]) && w[1] && /^[a-zäöüß]/.test(w[1]) && !(low[0] === 'ihr' && (detOf(w[1]) || adjOf(w[1]) !== null || !/^(kommen|gehen|haben|sind|machen|können|müssen|wollen|möchten|wohnen|lernen|arbeiten|spielen|kaufen|fahren|sollen|dürfen|ist|hat|kann|muss)$/.test(w[1]) || /(gefehlt|gefallen|geholfen|geschmeckt|gehört|gratuliert|passiert|gesagt|gegeben|geschenkt|gezeigt|geschickt)/.test(t.slice(c.i[0]).split(/[.!?]/)[0]))) && badVerb(low[0], w[1]) && !(isInf(w[1]) && w.some((x, i) => i !== 1 && (ONE.test(x) || MODAL.test(x))))) return add(0, 1, PTEXT[low[0] === 'es' || low[0] === 'man' ? 'er' : low[0]]);
    /* Hat du …, Morgen gehe wir … */
    const v = low.findIndex((x, i) => i < 4 && (i === 0 || /^[a-zäöüß]/.test(w[i])) && (fin.has(x) || AUX.test(x) || MODAL.test(x)) && !(i === 0 && /^[A-ZÄÖÜ]/.test(w[0]) && smallNouns().has(x))), p = low[v + 1];
    if (v >= 0 && p && /^(ich|du|er|es|man|wir|ihr)$/.test(p) && !low.slice(0, v).some(x => /^(ich|du|er|es|man|wir|sie|ihr)$/.test(x)) && !(p === 'ihr' && !(v === 0 && !/und|aber|,/.test(c.pre) && !VDAT.test(low[0]) && /^[a-zäöüß]/.test(w[v + 2] || '') && !detOf(w[v + 2]) && adjOf(w[v + 2]) === null)) && !(v === 0 && !main) && badVerb(p, low[v]) && !(low[v] === 'bitte')) return add(v, v + 1, PTEXT[p === 'es' || p === 'man' ? 'er' : p]);
    /* Meine Eltern wohnt …, Mein Bruder wohnen … */
    if (!main || c.pre === 'und') return; let j = -1, many = 0, one = 0; const num = /^(viele|alle|beide|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|manche|einige)$/.test(low[0]);
    if (num) { let i = 1; while (i < w.length && /^[a-zäöüß]/.test(w[i]) && adjOf(w[i]) !== null) i++; const N = nounOf(w[i] || ''); if (N && N.p.includes('n') && !/^(Euro|Prozent|Kilo|Liter|Uhr)$/.test(w[i])) { j = i; many = 1; } }
    else { const G = groupOf(c, 0); if (G && !G.prep && G.D.s !== 'welch' && /n/.test(G.S)) { j = G.j; many = pOf(G) === 'p'; one = !many && (G.S === 'n' && G.N.g === 'm' || /^(Mutter|Schwester|Tochter|Freundin|Oma|Tante|Chefin|Kollegin|Lehrerin|Cousine|Familie)$/.test(w[j])); } }
    const y = w[j + 1]; if (j < 0 || !y || !/^[a-zäöüß]/.test(y) || w.length < j + 3 && !/[.!?]/.test((L[q + 1] || { pre: '.' }).pre || '.')) return;
    if (/^[A-ZÄÖÜ]/.test(w[j + 2] || '') && (!nounOf(w[j + 2]) && w[j + 2] !== 'Englisch' && w[j + 2] !== 'Deutsch' || /^(Oma|Opa|Mama|Papa|Frau|Herr|Tante|Onkel)$/.test(w[j + 2]))) return;
    if (low.slice(j + 2).some((x, i) => /^(ich|du|er|es|man|wir|ihr|sie)$/.test(x) || (m => m && !m.prep && /n/.test(m.S) && !(one && m.S !== 'n') && !(many && m.S !== 'n' && !PERSON.test(w[m.j]) && /^(Eltern|Kinder|Freunde|Leute|Kollegen|Großeltern|Geschwister|Nachbarn|Menschen)$/.test(w[j])))(groupOf(c, j + 2 + i)))) return;
    if (many && (ONE.test(y) || /t$/.test(y) && fin.has(y) && !PASTT.test(y) && !isPart(y))) return add(0, j + 1, 'More than one person or thing: the verb ends in -en, or it is sind: Meine Eltern wohnen …, die Kinder sind …');
    if (one && (/^(sind|haben|waren|hatten|werden)$/.test(y) ? PERSON.test(w[j]) || w[j] === 'Familie' || /(in|er)$/.test(w[j]) && G_f.test(w[j]) : /^(können|müssen|wollen|möchten)$/.test(y) || inf.has(y) && fin.has(y))) add(0, j + 1, 'One person or thing: the verb ends in -t: Mein Bruder wohnt … And: ist, hat, kann.'); });
  /* Ich und meine Freundin geht */
  L.forEach((c, q) => { const P = L[q - 1]; if (!P || c.pre !== 'und' || !/^$|[.!?\n]/.test(P.pre)) return; const G0 = groupOf(P, 0), okP = /^ich$/i.test(P.w.join(' ')) || G0 && G0.j === P.w.length - 1 && /n/.test(G0.S) && (PERSON.test(P.w[G0.j]) || G_f.test(P.w[G0.j])) || P.w.length === 1 && /^(Lena|Anil|Jenisha|Sushil|Paul|Rosa|Jonas|Mira|Ram)$/.test(P.w[0]), G = groupOf(c, 0), j = G && /n/.test(G.S) ? G.j : /^(ich|du|er|sie)$/.test(c.w[0].toLowerCase()) || /^[A-ZÄÖÜ][a-zäöüß]+$/.test(c.w[0]) && !nounOf(c.w[0]) ? 0 : -1, y = c.w[j + 1]; if (okP && j >= 0 && y && (ONE.test(y) || /[^s]t$/.test(y) && fin.has(y) && !PASTT.test(y) && !isPart(y) || c.w[0] === 'ich' && !/^ich$/i.test(P.w.join(' ')) && (/^(bin|habe)$/.test(y) || /[^t]e$/.test(y) && fin.has(y)))) out.push([P.i[0], t.slice(P.i[0], c.i[j + 1] + y.length), 'Two people: the verb ends in -en: Meine Freundin und ich gehen … And: wir sind, wir haben.']); });
  return out; };
/* der wohnt neben mir: der, die, das in the middle, verb at the end */
const relHints = t => { const { fin } = verbsOf(), out = [], L = clausesOf(t); L.forEach((c, q) => { const P = L[q - 1], w = c.w, n = P && P.w[P.w.length - 1]; if (!P || c.pre !== ',' || !/^(der|die|das)$/.test(w[0]) || w.length < 3 || !/^[A-ZÄÖÜ]/.test(n)) return; const N = nounOf(n), y = w[1], last = w[w.length - 1]; if (!N || !(AUX.test(y) || MODAL.test(y) || fin.has(y)) || AUX.test(last) || MODAL.test(last) || fin.has(last) && last !== 'heute') return;
    if (/^(ist|sind|war|waren|kann|können)$/.test(y) || (w[0] === 'das' ? N.g !== 'n' || /^(geht|macht|klingt|hat|wird|gefällt|wäre|heißt)$/.test(y) : w[0] === 'der' ? N.g !== 'm' : !(N.g === 'f' || N.p))) return; out.push([P.i[P.w.length - 1], `${n}, ${c.at(0, w.length - 1)}`, `der, die or das after a comma: the verb goes to the very end: ${n}, ${[w[0], ...w.slice(2), y].join(' ')}.`]); });
  return out; };
/* An eurer Stelle ich würde: after the first part comes the verb */
const FIRST = /^(dann|danach|heute|morgen|gestern|jetzt|leider|zuerst|manchmal|deshalb|trotzdem|deswegen|darum|vielleicht|später|dort|hier|abends|morgens|mittags|normalerweise|natürlich|endlich|plötzlich|außerdem|oft|meistens|nachher|vorher|bald|übermorgen|hoffentlich|eigentlich|früher|immer)$/, FIRSTN = /^(jede[nrs]?|nächste[nrs]?|letzte[nrs]?|diese[nrs]?)$/;
const firstHints = t => { const { fin } = verbsOf(), out = [], L = clausesOf(t); L.forEach((c, q) => { if (c.pre && !/[.!?\n:,]|und|aber|denn|oder/.test(c.pre)) return; const w = c.w, low = w.map(x => x.toLowerCase()); let j = 0, pp = 0; if (c.pre === ',' && !/^(deshalb|trotzdem|darum|deswegen|dann|danach)$/.test(low[0])) return;
    const group = () => { if (FIRSTN.test(low[j]) && nounOf(w[j + 1] || '')) { j += 2; pp = 1; return 1; } if (low[j] in PCASE || low[j] in SHORTP) { if (low[j] === 'zum' && w[j + 1] === 'Beispiel') { j += 2; return 1; } let i = j + 1; if (/^(welch|was|wie|wo)/.test(low[i] || '')) return 0; while (i < w.length && i < j + 5 && !(/^[A-ZÄÖÜ]/.test(w[i]) && !/^(Ich|Sie|Ihr|Ihre[mnr]?)$/.test(w[i]))) { if (/^[a-zäöüß]/.test(w[i]) && !detOf(w[i]) && adjOf(w[i]) === null && !/^(zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf|paar|ein|halb)$/.test(w[i])) return 0; i++; } if (i >= w.length || i >= j + 5) return 0; j = i + 1; pp = 1; return 1; } return 0; };
    if (FIRST.test(low[0])) { j = 1; if (/^(heute|morgen|gestern)$/.test(low[0]) && /^(Abend|Morgen|Nachmittag|Vormittag|Mittag|Nacht|früh)$/.test(w[1] || '')) j = 2; } else if (!group()) return; while (j < w.length && group()); if (j === 0) return;
    let p = w[j], v = w[j + 1], e = j + 1, C = c; if (!p && L[q + 1] && L[q + 1].pre === ',' && (pp || /^(dann|danach|heute|morgen|gestern|jetzt)$/.test(low[0]))) { C = L[q + 1]; p = C.w[0]; v = C.w[1]; e = 1; }
    if (j === 1 && e === 2 && w[1] && FIRST.test(low[0])) { const G = groupOf(c, 1), y = G && /n/.test(G.S) && w[G.j + 1]; if (y && (AUX.test(y) || MODAL.test(y) || fin.has(y)) && !isInf(y)) { out.push([c.i[0], c.at(0, G.j + 1), `The verb is always the second part: ${w[0]} ${y} ${c.at(1, G.j)} …`]); return; } } /* Plötzlich der Hund ist weggelaufen */
    if (!p || !v || !/^(ich|du|er|sie|es|wir|ihr|man)$/.test(p) || !(AUX.test(v) || MODAL.test(v) || fin.has(v))) return; const st = c.at(0, j - 1); out.push([c.i[0], t.slice(c.i[0], C.i[e] + v.length), `The verb is always the second part: ${j < 2 || FIRSTN.test(low[0]) ? st : '…'} ${v} ${p} …`]); });
  return out; };
/* zwei Kinds, zwei Kind */
const manyHints = t => { const { pn, pl } = genders(), out = []; for (const m of t.matchAll(/(?<![A-Za-zÄÖÜäöüß])(zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf|viele|mehrere|beide|meine|deine|seine|ihre|unsere|die) ((?:[a-zäöüß]+(?:e|en) )?)([A-ZÄÖÜ][a-zäöüß]+)(?![A-Za-zÄÖÜäöüß-])/g)) { const n = m[3], s = /s$/.test(n) && !pl.has(n) && !genders().g[n] ? n.slice(0, -1) : '', num = !/^(meine|deine|seine|ihre|unsere|die)$/i.test(m[1]) && !/\b(um|ab|bis|gegen|nach|vor|seit|von|halb) $/i.test(t.slice(0, m.index)) && nounOf(n); if (m[2] && adjOf(m[2].trim()) === null) continue;
    const p = s && pn[s] && pn[s] !== n ? pn[s] : num && !/^viele$/.test(m[1]) | (/^viele$/.test(m[1]) && !/^(Post|Kraft|Not)$/.test(n) && !MASS.test(n)) && pn[n] && pn[n] !== n && !pl.has(n) && !/^(Prozent|Euro|Kilo|Liter|Grad|Uhr|Mann|Kaffee|Tee|Bier|Wasser|Saft|Salat|Wein|Fisch|Abend|Glas|Stück|Paar)$/.test(n) ? pn[n] : ''; if (p) out.push([m.index, m[0], `More than one ${s || n}: ${p}.`]); }
  return out; };
/* in Zug: a small word is missing */
const bareHints = t => { const out = []; for (const m of t.matchAll(/(?<![A-Za-zÄÖÜäöüß])(in|an|auf|mit|zu(?! Bett)|bei|von|aus|vor|neben|hinter|unter) (Zug|Bus|Park|Garten|Bahnhof|Supermarkt|Kino|Restaurant|Büro|Hotel|Küche|Schule|Wohnung|Zimmer|Auto|Rucksack|Tasche|Café|Kurs|Krankenhaus|Laden|Geschäft|Firma|Keller|Kühlschrank|Schrank|Bett|Museum|Theater|Bahn|Tisch|Stuhl|Straßenbahn|Arzt|Fahrrad|Flugzeug|Taxi|Universität|Uni|Apotheke|Deutschkurs|Stadt|Bank|Sofa|Fenster|Tür|Wand)(?![A-Za-zÄÖÜäöüß-])(?! (?:und|oder|\d|[A-ZÄÖÜ]))/g)) { const [all, p, n] = m, N = nounOf(n); if (new RegExp(`${n} $`).test(t.slice(0, m.index)) || p === 'mit' && /[A-ZÄÖÜ][a-zäöüß-]+ $/.test(t.slice(0, m.index))) continue; if (!N || !N.g || /^(von|aus) $/.test(p) || new RegExp(`von ${n} zu ${n}`).test(t)) continue; const d = DEND[N.g].d, a = DEND[N.g].a, j = e => (JOIN[`${p} ${DERD[e]}`] || `${p} ${DERD[e]}`) + ' ' + n; const vb = p === 'auf' && /\bwart(e|est|et|en)\b|\bgewartet\b/.test(t) ? a : p === 'an' && /\b(nimmt|nehme[nt]?|nimmst|teilnehmen|teilgenommen)\b/.test(t) ? d : ''; out.push([m.index, all, vb ? `A small word is missing: ${p} ${vb === d ? 'ein' + { er: 'er', em: 'em' }[d] : DERD[a]} ${n}.` : PCASE[p] === 'ad' ? `A small word is missing. Where? ${j(d)}. Where to? ${j(a)}.` : `A small word is missing: ${j(d)}.`]); }
  return out; };
const GROW = '(?:toll|schön|gut|groß|klein|neu|alt|nett|interessant|langweilig|lustig|wichtig|schwierig|leicht|einfach|lang|kurz|teur|günstig|berühmt|romantisch|perfekt|wunderbar|schlecht|jung|freundlich|gemütlich|modern|ruhig|spannend|traurig|warm|kalt|heiß|lieb|besonder|super|anstrengend|stressig|fantastisch)', ONEN = '(Abend|Tag|Morgen|Nachmittag|Film|Kurs|Ausflug|Urlaub|Reise|Party|Stadt|Hotel|Restaurant|Buch|Konzert|Geschenk|Idee|Fest|Wochenende|Wohnung|Zimmer|Mann|Frau|Kind|Lehrer|Lehrerin|Freund|Freundin|Haus|Woche|Jahr|Spiel|Job|Chef|Chefin|Kollege|Kollegin|Land|Garten|Hund|Katze|Lied|Problem|Frage|Prüfung|Test|Feier|Hochzeit|Erfahrung|Auto|Handy|Laptop)';
/* zusamen, Addresse: a double letter is missing or too much. And words that many people write wrong. Not more: a word the page does not know is not a mistake */
const SPELL = Object.fromEntries('bischen bisschen,bißchen bisschen,vileicht vielleicht,villeicht vielleicht,viellecht vielleicht,warscheinlich wahrscheinlich,wahrscheinlig wahrscheinlich,nähmlich nämlich,interresant interessant,intressant interessant,intresant interessant,interresiere interessiere,intressiere interessiere,geburstag Geburtstag,gebrutstag Geburtstag,geburtztag Geburtstag,wochende Wochenende,wochenede Wochenende,resturant Restaurant,restorant Restaurant,restaurent Restaurant,apoteke Apotheke,bibliotek Bibliothek,schwimbad Schwimmbad,garnicht gar_nicht,wieviel wie_viel,zuviel zu_viel,vielendank vielen_Dank,ausserdem außerdem,heisst heißt,heisse heiße,weiss weiß,gross groß,grosse große,strasse Straße,tschüß tschüss,dreissig dreißig,fuss Fuß,spass Spaß,gruss Gruß,grüsse Grüße,grüssen Grüßen,draussen draußen,telephon Telefon,mitwoch Mittwoch,dinstag Dienstag,sontag Sonntag,sammstag Samstag,febuar Februar,dezembar Dezember,schreibn schreiben,kanst kannst,must musst,muß muss,mußt musst,daß dass,sehn sehen,gehn gehen,nemen nehmen,faren fahren,erlich ehrlich,ungefär ungefähr,natührlich natürlich,natürlig natürlich,freundlisch freundlich,deutch Deutsch,duetsch Deutsch,englich Englisch,manchaml manchmal,anrufn anrufen,helfn helfen,termien Termin,tehma Thema,schuhle Schule,früstück Frühstück,frühstuck Frühstück,mitagessen Mittagessen,einladug Einladung,wonung Wohnung,wohnug Wohnung,fahrad Fahrrad,gesitzt gesessen,gegeht gegangen,gekommt gekommen,geesst gegessen,getrinkt getrunken,gefahrt gefahren,geschreibt geschrieben,gelest gelesen,geseht gesehen,gefindet gefunden,gebringt gebracht,gedenkt gedacht,gebleibt geblieben,geschlaft geschlafen,geschwimmt geschwommen,gesprecht gesprochen,gehelft geholfen,getrefft getroffen'.split(',').map(x => x.split(' ').map(y => y.replace(/_/g, ' '))));
let _sw; const spellHints = t => { if (!_sw) { const { inf, fin, part } = verbsOf(), { g, pl } = genders(), put = x => { if (x.length > 3) _sw.add(x); }; _sw = new Set();
    Object.keys(window.EN || {}).forEach(s => (s.match(/[A-Za-zÄÖÜäöüß]+/g) || []).forEach(put)); for (const K of Object.values(window.KAP)) for (const v of K.vocab) (`${v.de} ${v.f || ''} ${v.pl || ''} ${v.ex || ''}`.match(/[A-Za-zÄÖÜäöüß]+/g) || []).forEach(put); [...inf, ...fin, ...part, ...Object.keys(g), ...pl].forEach(put); 'vielleicht wahrscheinlich nämlich interessant Donnerstag Mittwoch Dienstag Samstag Sonntag Restaurant Fahrrad zusammen kommen bekommen treffen immer Zimmer Adresse können konnte konnten könnte könnten müssen musste mussten müsste müssten wollen wollte sollen sollte sollten dürfen wissen wusste würde'.split(' ').forEach(put); }
  const out = [], { g, pl } = genders(), has = x => _sw.has(x) || _sw.has(x.toLowerCase()) || _sw.has(capital(x)); for (const m of t.matchAll(/(?<![A-Za-zÄÖÜäöüß.@/-])[A-Za-zÄÖÜäöüß]{3,}(?![A-Za-zÄÖÜäöüß@/-])/g)) { const w = m[0], x = w.toLowerCase(), big = /^[A-ZÄÖÜ]/.test(w), start = !m.index || /[.!?\n„“"]\s*$/.test(t.slice(0, m.index)), fix = SPELL[x]; if (fix) { out.push([m.index, w, `Check the spelling: ${big ? capital(fix) : fix}.`]); continue; }
    if (x.length < 5 || has(x) || nounOf(w) || isPart(x) || isInf(x) || adjOf(x) !== null || /^(metal|haste|allee|idee)$/.test(x)) continue; const C = new Set(); for (let i = 1; i < x.length; i++) { if (x[i] === x[i - 1]) C.add(x.slice(0, i) + x.slice(i + 1)); else if (/[bdfgklmnprst]/.test(x[i]) && x[i + 1] !== x[i]) C.add(x.slice(0, i) + x[i] + x.slice(i)); }
    const L = [...C].filter(y => has(y)), y = L[0], N = y && capital(y), noun = y && !!(g[N] || pl.has(N) || nounOf(N)), day = /(tag|woch)$/.test(y || ''); if (L.length !== 1 || big && !start && !noun && !day) continue; out.push([m.index, w, `Check the spelling: ${noun || day || big ? N : y}.`]); }
  return out; };
const ALWAYS = /^(nepal|deutschland|indien|italien|österreich|spanien|frankreich|kathmandu|ingolstadt|münchen|berlin|hamburg|montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|januar|februar|april|juni|juli|august|september|oktober|november|dezember|fußball|tennis|jenisha|sushil)$/;
const HINTS = [
  [t => { const m = [...t.matchAll(/([A-Za-zÄÖÜäöüß]+) (weil|dass|wenn|ob|obwohl) /g)].find(m => !/^(und|oder|aber|auch|immer|nur|als|besonders|vor|außer|so|selbst|vielleicht|mal|ohne|anstatt|statt|denn)$/i.test(m[1])); return m && m[0].trim(); }, 'Put a comma before weil, dass, wenn, ob and obwohl.'],
  [/(?:^|[.!?\n]\s*)(?:Wenn|Weil|Als|Obwohl|Bevor|Nachdem) [^.,!?\n]+, (?:ich|du|er|sie|es|wir|ihr|man) [a-zäöüß]+/, 'After a first part with wenn, weil, als … the next part starts with its verb: Wenn ich Zeit habe, komme ich.'],
  [endHints], [secondHints], [firstHints], [groupHints], [personHints], [relHints], [manyHints], [bareHints], [spellHints],
  [/\bdass (ist|sind|war|waren|hat|kann|geht|macht|klingt|wäre|wird|muss|gefällt|kostet|stimmt|freut)\b/, 'Before the verb it is das with one s: Ich denke, das ist gut. Or with dass, and the verb at the end: Ich denke, dass das gut ist.'],
  [/\b([Ii]ch|[Ee]r|[Ww]ir|[Dd]u|[Mm]an|[Ss]ie) (verstehe|verstehst|versteht|verstehen|kenne|kennst|kennt|kennen|mag|magst|mögen|habe|hat|haben|sehe|sieht|finde|findet|finden|brauche|braucht|brauchen|kaufe|kauft|esse|lese|liest|nehme|nimmt) nicht (die|das|den|meine?n?|deine?n?|seine?n?|ihre?n?|unsere?n?|dich|mich|ihn|diese[sn]?) [^.,!?\n]*(?=[.!?\n]|$)/, 'nicht goes after the thing: Ich verstehe die Aufgabe nicht.'],
  [/\b(arbeite|arbeitest|arbeitet|arbeiten|gearbeitet|jobbe|jobbt) als (ein|eine) [A-ZÄÖÜ][a-zäöüß]+/, 'No ein before a job: Ich arbeite als Lehrer.'],
  [/\b([Ii]ch bin|[Ee]r ist|[Ss]ie ist|[Dd]u bist|(?:[Vv]ater|[Bb]ruder|[Mm]ann) ist) (ein|eine) (Student|Studentin|Lehrer|Lehrerin|Arzt|Ärztin|Ingenieur|Ingenieurin|Kellner|Kellnerin|Verkäufer|Verkäuferin|Krankenschwester|Krankenpfleger|Koch|Köchin|Praktikant|Praktikantin|Hausfrau|Schüler|Schülerin|Programmierer|Programmiererin)(?=\s*[.!?\n]|\s*$| und )/, 'No ein before a job: Ich bin Student. Sie ist Lehrerin.'],
  [/(?<!\b(?:der|die|das|den|dem|des|so|sehr) )\b(viele|wenige) (Milch|Arbeit|Zeit|Geld|Wasser|Kaffee|Tee|Musik|Spaß|Stress|Glück|Obst|Gemüse|Fleisch|Brot|Zucker|Reis|Hunger|Durst|Platz|Erfahrung|Regen|Schnee|Sport|Lärm|Müll|Verkehr|Energie|Butter|Käse|Salz|Hilfe)\b/, 'You cannot count it, so it is viel without -e: viel Zeit, viel Arbeit.'],
  [/\bviel (Freunde|Leute|Kinder|Menschen|Bücher|Fragen|Probleme|Sachen|Fotos|Wörter|Touristen|Autos|Länder|Städte|Geschenke|Hausaufgaben|Freundinnen|Kollegen|Filme|Prüfungen|Fehler|Termine|Tage|Blumen)\b/, 'More than one, so it is viele: viele Leute, viele Fragen.'],
  [/\b(zum|zur|im|am|vom|beim|ins) (mein|dein|sein|ihr|unser|eur|euer|ein|kein|dies)(e|en|em|er|es)?\b(?! anderen)/, 'zum = zu dem, im = in dem. So take only one: zu meinem Geburtstag, in meinem Zimmer.'],
  [/\b(genauso|nicht so|so) (gut|alt|groß|klein|teuer|billig|schnell|schön|jung|lang|schwer|interessant|wichtig|viel|warm|kalt|nett|gern) als\b/, 'After so and genauso say wie: so groß wie ich.'],
  [/\b[Nn]ach (die|der|den|dem|das) (Schweiz|Türkei|USA|Niederlande|Niederlanden|Slowakei|Ukraine|Mongolei)\b|\b[Ii]n (Schweiz|Türkei|USA|Niederlande)\b/, 'Some countries have die. Where to? in die Schweiz, in die USA. Where? in der Schweiz, in den USA.'],
  [/\b(aus|in|nach|von) (der|dem|die|das|den) (Nepal|Indien|Deutschland|Österreich|Italien|Spanien|Frankreich|England|Berlin|München|Ingolstadt|Kathmandu|Hamburg|Köln|Wien|Europa|Asien)\b/, 'No der, die or das before towns and most countries: aus Nepal, in Berlin.'],
  [/\b(fahre|fährst|fährt|fahren|fliege|fliegst|fliegt|fliegen|gefahren|geflogen)\b[^.,!?\n]* in (Nepal|Indien|Deutschland|Österreich|Italien|Spanien|Frankreich|England|Berlin|München|Ingolstadt|Kathmandu|Hamburg|Köln|Wien|Europa|Asien)(?=\s*[.!?\n]|\s*$)|\bin (Nepal|Indien|Deutschland|Österreich|Italien|Spanien|Frankreich|England|Berlin|München|Ingolstadt|Kathmandu|Hamburg|Köln|Wien|Europa|Asien) (fahren|fliegen|gefahren|geflogen)\b/, 'Where to? nach Nepal, nach Berlin. in Nepal = you are there.'],
  [/\b(bin|bist|ist|sind|war|waren|bleibe|bleibst|bleibt|bleiben|arbeite) (?:ich |du |er |sie |wir |heute |morgen |gern |oft |gestern |lieber |am [A-Z][a-z]+ ){0,3}nach Hause(?=\s*[.,!?\n]|\s*$)/, 'You are there, so it is zu Hause. nach Hause = you go there.'],
  [/\b(lade|lädst|lädt|laden)\b[^.,!?\n]*(?<!(?:mit|von|bei|zu) )\b(mir|dir|ihm|ihnen|Ihnen)\b[^.,!?\n]*\bein(?=\s*[.,!?\n]|\s*$| zu)|(?<!(?:mit|von|bei|zu) )\b(mir|dir|ihm|ihnen|Ihnen)\b [^.,!?\n]*\b(einladen|eingeladen)\b|\b(mir|dir|ihm|ihnen|Ihnen) (einladen|eingeladen)\b/, 'einladen goes with dich, ihn, Sie: Ich lade dich ein.'],
  [/\b(rufe|rufst|ruft|rufen|rief)\b[^.,!?\n]*(?<!(?:mit|von|bei|zu) )\b(mir|dir|ihm|ihnen|Ihnen)\b[^.,!?\n]*\ban(?=\s*[.,!?\n]|\s*$)|(?<!(?:mit|von|bei|zu) )\b(mir|dir|ihm|ihnen|Ihnen) (?:[a-zäöü]+ ){0,3}(anrufen|angerufen)\b/, 'anrufen goes with dich, ihn, Sie: Ich rufe dich an.'],
  [/\b(besuche|besucht|besuchen|frage|fragst|liebe|treffe|kenne) (?:ich |du |er |sie |wir )?(dir|ihm|ihnen|Ihnen)\b(?! (?:einen?|das|die|den))/, 'This verb goes with dich, ihn, Sie: Ich besuche dich.'],
  [/\b([Ww]ünsche|[Ww]ünscht) (?:ich |er |sie )?(dich|ihn|Sie|sie)\b|\b[Ww]ünschen (?:wir )?(dich|ihn)\b/, 'wünschen goes with dir, ihm, Ihnen: Ich wünsche dir alles Gute.'],
  [t => { const G = /^(leihe|leihst|leiht|leihen|geliehen|sage|sagst|sagt|sagen|gesagt|schreibe|schreibst|schreibt|schreiben|geschrieben|gebe|gibst|gibt|geben|gegeben|zeige|zeigst|zeigt|zeigen|gezeigt|erkläre|erklärst|erklären|erklärt|erzähle|erzählst|erzählt|erzählen|schenke|schenkst|schenkt|schenken|geschenkt|empfehle|empfehlen|empfohlen)$/; for (const c of clausesOf(t)) { const l = c.w.map(x => x.toLowerCase()), k = l.findIndex(x => x === 'mich' || x === 'dich'); if (k < 1 && !(k === 1) || k < 0 || !l.some(x => G.test(x)) || l[k - 1] in PCASE || /^(ab|an|auf|ein|um|krank|vor|zu|hin|her)$/.test(l[l.length - 1])) continue; const s = l.find(x => /^(ich|du|er|sie|wir|ihr|man)$/.test(x)); if (l[k] === 'dich' && /^(ich|er|sie|wir|man)$/.test(s || '') || l[k] === 'mich' && /^(du|er|sie|ihr|man)$/.test(s || '') || l[k] === 'mich' && k === 1 && /^(sag|zeig|gib|schreib|erklär|erzähl)e?$/.test(l[0])) return c.at(Math.max(0, k - 1), k); } return null; }, 'You say, give or show it to somebody, so it is mir or dir: Kannst du mir das erklären?'],
  [t => { const m = /(?:^|[.!?\n]\s*)Wann (?:ich|du|er|sie|es|wir|ihr|man|mein|meine) [^.,!?\n]+, ([^.!?\n]*)/.exec(t); return m && !/(weiß|wissen|wusste|sag|frag|egal|erklär|klar|vergess)/.test(m[1]) ? m[0].split(',')[0].replace(/^[.!?\s]+/, '') : null; }, 'wann is only for questions. One time in the past: Als ich ein Kind war, … Every time or in the future: Wenn ich Zeit habe, …'],
  [/\b[Ii][mn] \d{1,2}\. (Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember)\b/, 'A date goes with am: am 5. Mai.'],
  [/\bstudier(e|st|t|en)\b[^.,!?\n]*\bin der (Universität|Uni|Hochschule)\b/, 'studieren goes with an: Ich studiere an der Universität.'],
  [/\b(lerne|lernst|lernt|lernen|kenne|kennt|kennen)\b[^.,!?\n]* für (ein|eine|einen|zwei|drei|vier|fünf|sechs|\d+) (Jahre?|Monate?|Wochen?|Tage?)\b/, 'It started in the past and still goes on: seit zwei Jahren.'],
  [/\b([Ii]ch habe|[Ee]r hat|[Ss]ie hat|[Dd]u hast) (\d+|zwanzig|dreißig) Jahre( alt\b|(?=\s*[.,!?\n]|\s*$| und ))/, 'Your age goes with sein: Ich bin 25 Jahre alt.'],
  [/\b(bin|ist|bist) (\d+|zwanzig|dreißig) Jahre(?=\s*[.,!?\n]|\s*$| und )/, 'Say: Ich bin 25 Jahre alt. Or only: Ich bin 25.'],
  [/\b([Ww]eil|[Ww]enn|ob|obwohl) (bin|bist|ist|sind|seid|habe|hast|hat|haben|habt|war|waren|hatte|hatten|kann|kannst|können|muss|musst|müssen|will|willst|wollen|möchte|möchtest|möchten|darf|dürfen|soll|sollen|gibt) (ich|du|er|sie|es|wir|ihr|man|Sie)\b/, 'After weil, wenn and ob comes the person, and the verb goes to the very end: weil ich arbeiten muss.'],
  [t => { const m = /(?:^|[.!?\n]\s*)(Ich|Er|Wir|Du|Man) (gern|gerne|oft|immer|heute|nicht|manchmal|jetzt|morgen|gestern|auch|leider|normalerweise|meistens|nie) ([a-zäöüß]+)/.exec(t); return m && (AUX.test(m[3]) || MODAL.test(m[3]) || verbsOf().fin.has(m[3])) ? [m[0].replace(/^[.!?\s]+/, ''), `The verb is always the second part: ${m[1]} ${m[3]} … ${m[2]}.`] : null; }],
  [/\b(habe|hast|hat|haben|trinke|trinkst|trinkt|trinken|esse|isst|essen|brauche|braucht|brauchen|kaufe|kauft|kaufen) (?:ich |du |er |sie |wir )?nicht (?!Deutsch|Englisch|Geburtstag|Recht)[A-ZÄÖÜ][a-zäöüß]+(?=\s*[.!?\n]|\s*$)/, 'nicht + a thing without der or ein becomes kein: Ich habe keine Zeit.'],
  [t => { const m = /\b(habe|hast|hat|haben|brauche|brauchst|braucht|brauchen|suche|suchst|sucht|suchen|kaufe|kaufst|kauft|nehme|nimmt|möchte) (?:(?:ich|du|er|sie|wir|heute|morgen|leider|jetzt|auch|am [A-ZÄÖÜ][a-z]+|um \d+ Uhr) ){0,2}(Termin|Wohnung|Auto|Handy|Laptop|Job|Bruder|Schwester|Freund|Freundin|Hund|Katze|Computer|Zimmer|Problem|Frage|Idee|Geschenk|Ticket|Fahrkarte|Fahrrad|Einladung|Unfall)(?=\s*[.,!?\n]|\s*$| (?:in|bei|mit|für|am|um|und|zu)(?![a-zäöüß]))/.exec(t), N = m && nounOf(m[2]); return N && N.g ? [m[0], `A small word is missing: ${{ m: 'einen', f: 'eine', n: 'ein' }[N.g]} ${m[2]}.`] : null; }],
  [/\b([Ii]ch bin|bin ich|[Dd]u bist|bist du|[Ww]ir sind|sind wir)\b(?:(?!\b(?:und|oder|habe|hast|haben)\b)[^.,!?\n])*\b(gearbeitet|gegessen|getrunken|gekauft|gemacht|gelernt|gesehen|gehört|gelesen|geschrieben|geschlafen|gekocht|gespielt|gelebt|getroffen|besucht|gefunden|genommen|gesprochen|geholfen|gewartet|bekommen|verstanden|vergessen|studiert|getanzt|gefeiert|telefoniert|gefrühstückt|geduscht)\b(?! worden)/, 'This one goes with haben: Ich habe gearbeitet.'],
  [/^(?:Hallo|Hi|Liebe|Lieber|Sehr geehrte[r]?) [^,\n]{2,40}, +(Ich|Wir|Am|Heute|Vielen|Danke|Kannst|Hast|Wie|Es|Mir|Leider|Gestern|Du|Könnten|Können|Bist|Wenn|Weil|Hier|Das|Mein|Meine)\b/, 'After the greeting and a comma, go on with a small letter: Liebe Lena, vielen Dank …'],
  [t => { const m = /[a-zäöüß\d]+ aber (?:ich|du|er|sie|es|wir|ihr|man|das|leider|dann|heute|morgen|jetzt|am|trotzdem|(?:der|die|mein|meine|unser|unsere|sein|seine) [A-ZÄÖÜ][a-zäöüß]+|das [A-ZÄÖÜ][a-zäöüß]+) ([a-zäöüß]+)/.exec(t), a = m && m[1]; return m && (AUX.test(a) || MODAL.test(a) || verbsOf().fin.has(a)) && !/^(ist|sind|war|waren|habe|hat|haben|kann|muss|will|bin|geht|gibt|kommt|möchte|finde|weiß|wird) aber/.test(m[0]) ? m[0] : null; }, 'Put a comma before aber: Das Essen war teuer, aber es war gut.'],
  [/\b(glaube|denke|finde|hoffe|weiß|sagt|meine|schade|wichtig|toll|schön), das (die|der|ich|du|er|sie|es|wir|ihr|man) /i, 'After a comma like this you need dass with ss: Ich glaube, dass …'],
  [/\b(denke|glaube|hoffe) das (ist|sind|ich|du|er|sie|es|wir|man|die|der)\b/, 'Comma, then dass with ss, and the verb at the end: Ich denke, dass das gut ist.'],
  [/\b(bitte|bitten|hoffen|glauben|denken|finden|sagen|gesagt|gehört) ?(dich|Sie|euch)?, das (ich|du|er|sie|Sie|wir|ihr|man|die|der)\b/, 'After a comma like this you need dass with ss: Ich bitte dich, dass …'],
  [/\b(weißt|weiß|wissen|sagen|fragen|frage|gesagt|erklären|zeigen)( (du|Sie|ihr|nicht|mir|uns|ihm|ihn|sie|auch|bitte|noch)){0,3},? (wo|wann|wie|warum|wohin|woher|wer|was|wie viel|wie lange) (ist|sind|hat|haben|kann|muss|kostet|fährt|kommt|beginnt|geht|gibt|war|bist|kommst|macht|heißt|wohnt|arbeitet) [^.,!?\n]+/i, 'A question inside another sentence: a comma before it, and the verb at the very end: Weißt du, wo der Bahnhof ist?'],
  [/\b(mit|bei|von|aus|zu) (das|die|eine|mein|dein|unser) (?=[A-ZÄÖÜ])/i, t => { const m = /\b(mit|bei|von|aus|zu) (das|die|eine|mein|dein|unser) ([A-ZÄÖÜ][A-Za-zÄÖÜäöüß-]+)/i.exec(t); return m && !nounOf(m[3]) ? m[0] : null; }, 'After mit, bei, von, aus and zu it is dem, der or den: mit dem Bus, mit meiner Freundin, mit den Kollegen.'],
  [/\b(ohne|für|durch) (dem|einem|einer|meinem|meiner|deinem|deiner|seinem|seiner|ihrem|ihrer) (?=[A-ZÄÖÜ])/i, t => { const m = /\b(ohne|für|durch) (dem|einem|einer|meinem|meiner|deinem|deiner|seinem|seiner|ihrem|ihrer) ([A-ZÄÖÜ][A-Za-zÄÖÜäöüß-]+)/i.exec(t); return m && !nounOf(m[3]) ? m[0] : null; }, 'After ohne, für and durch it is den, die or das: ohne meinen Laptop, für meine Familie.'],
  [/\b(habe|hast|hat|haben|habt)\b(?:(?!\b(?:bin|bist|ist|sind|seid|war|waren|und|oder)\b)[^.,!?\n])*\b(gegangen|gekommen|geblieben|geworden|gewesen|aufgestanden|angekommen|gereist|eingeschlafen)\b/, 'Going somewhere, staying, becoming and falling asleep go with sein: ich bin gegangen, ich bin Koch geworden.'],
  [t => { const m = /\b(habe|hast|hat|haben|habt)\b([^.,!?\n]*)\b(gefahren|geflogen)\b/.exec(t); return m && !/\b(ein|eine|einen|den|das|die|(mein|dein|sein|ihr|unser)\w*) /.test(m[2]) ? m[0] : null; }, 'Going somewhere goes with sein: ich bin gefahren.'],
  [t => { const m = /\b([Ii]ch habe|habe ich|du hast|hast du|wir haben|haben wir)\b[^.,!?\n]*\bgeboren\b/.exec(t); return m && !/(Kind|Sohn|Tochter|Baby|Mädchen|Jungen|Zwillinge)/.test(m[0]) ? m[0] : null; }, 'geboren goes with sein: Ich bin in Nepal geboren.'],
  [/\b(ist|sind|war|waren) (viel )?(gut|billig|schnell|groß|alt|teuer|klein|schön|wichtig|praktisch|jung|interessant) als\b/, 'Before als the word needs -er: besser als, billiger als, größer als.'],
  [/(?<!\b(?:nicht|nichts|nie|kein\w*) )\bmehr (gut|billig|schnell|groß|alt|teuer|schön|klein|wichtig|interessant|gern|leicht|schwer|einfach|lang|kalt|warm|jung|praktisch|spannend|langweilig|schwierig)\b/, 'German does not say „mehr gut“. Add -er: besser, billiger, schneller.'],
  [/\b(besser|größer|schneller|billiger|teurer|älter|jünger|mehr|lieber|kleiner|schöner|wichtiger|praktischer|interessanter|kälter|wärmer|heißer|länger|kürzer|höher|näher|leichter|schwerer|schwieriger|einfacher|netter|weniger|öfter|früher|später|ruhiger|lauter|leiser|langsamer|gesünder|stärker|freundlicher|moderner|günstiger|lustiger|langweiliger|ärmer|reicher|dicker|dünner|schlanker|gemütlicher) wie\b/, 'After besser, größer, schneller … say als: besser als.'],
  [/\b[Ii]ch (interessiere|ärgere|wundere|bewerbe) (für|über|um)\b/, 'This verb needs mich: Ich interessiere mich für …'],
  [/\b(gebe|gibst|gibt|geben|zeige|zeigst|zeigt|schenke|leihe|schicke|bringe|kaufe|sage|erkläre) (?:ich |du |er |sie |wir )?(mir|dir|ihm|uns|euch|Ihnen) (es|ihn)\b(?! ?(?:nicht )?[a-zäöü]* ?(?:gut|schlecht))/, 'es and ihn come first: Ich gebe es dir.'],
  [/\ban (die|das|den|eine?|einen) [A-ZÄÖÜ][a-zäöüß]+ vorbei\b/, 'an … vorbei goes with dem or der: an der Kirche vorbei, am Park vorbei.'],
  [/\bhätt(e|est|en)(?: ich| du| er| sie| wir)? gerne?\b[^.,!?\n]* sein(?=\s*[.,!?\n]|\s*$)/, 'I would like to be = Ich wäre gern: Ich wäre gern in Spanien.'],
  [/, da (?:ich|du|er|es|wir|man|(?:der|die|das|mein|meine|unser|unsere) [A-ZÄÖÜ][a-zäöüß]+) (?:bin|bist|ist|sind|habe|hast|hat|haben|kann|kannst|können|muss|musst|müssen|will|war|waren) [a-zäöüßA-ZÄÖÜ][^.,!?\n]*(?=[.!?\n]|$)/, 'da (= because) is like weil, the verb goes to the end: da ich keine Zeit habe.'],
  [/\bnämlich (?:ich|es|er|sie|wir|man|das) (?:ist|sind|bin|habe|hat|haben|kostet|war|kann|muss|macht)\b/, 'nämlich comes after the verb: Es ist nämlich teuer.'],
  [/\b(?:für|ohne|mit|bei|von|gegen|über|an|auf|frage|treffe|kenne|besuche|[Ii]ch habe|habe ich) Herr [A-ZÄÖÜ][a-zäöüß]+/, 'Here it is Herrn: mit Herrn Weber, ich frage Herrn Weber.'],
  [/\bfreu(?:e|st|t|en) (?:mich|dich|sich|uns|euch) (?:sehr )?an (?:das|die|den|dem|der|deine?n?)\b/, 'It comes later: sich freuen auf. You have it already: sich freuen über.'],
  [/\bfreue (?!mich)(auf|über|sehr)\b/, 'sich freuen needs mich: Ich freue mich auf …'],
  [/\b(freue|interessiere|ärgere|fühle|beeile|erinnere|kümmere|entspanne|setze|treffe) mir\b/, 'This verb goes with mich, not mir: Ich freue mich, ich fühle mich gut.'],
  [/\b(gratuliere|danke|helfe|antworte|gefällt|schmeckt|gehört|hilf|hilfst du|helfen Sie|hilft) (dich|mich|ihn)\b|\b(mich|dich|ihn) ((bitte|vielleicht|heute|morgen|mal|kurz|dabei|damit|auch|gern|da|bei|mit|beim|der|dem|den|meiner|meinen|[A-ZÄÖÜ][a-zäöüß]+) ){0,4}(helfen|geholfen|danken|gratulieren)\b/, 'After helfen, danken, gefallen and schmecken it is mir, dir, ihm: Kannst du mir helfen?'],
  [t => { for (const c of clausesOf(t)) { const l = c.w.map(x => x.toLowerCase()); if (!l.some(x => /^(helfe|hilfst|hilft|helfen|helft|half|geholfen|danke|gratuliere)$/.test(x)) || !/^(ich|du|wir|er|man)$/.test(l.find(x => /^(ich|du|wir|er|man)$/.test(x)) || '') || l.some(x => /^(mir|dir|ihm|uns|euch|ihnen|für|zu)$/.test(x))) continue; for (let k = 0; k < c.w.length; k++) { const G = groupOf(c, k); if (G && !G.prep && /n/.test(G.S) && !/d/.test(G.S) && !TIMEN.test(c.w[G.j])) return [c.at(k, G.j), `After helfen and danken: ${formOf(c, G, 'd')}.`]; } } return null; }],
  [/\b(wart(?:e|est|et|en)|gewartet)\b(?: [a-zäöüß]+){0,3} für (?!(?:eine|zwei|drei|vier|fünf|zehn|\d+) (?:Stunde|Minute|Tag|Woche))[^.,!?\n]*/i, 'to wait for = warten auf: Ich warte auf den Bus.'],
  [/\b(interessier(?:e|st|t|en))\b(?: (?:mich|dich|sich|uns|euch|sehr|auch|nicht|er|sie|ich|du|wir|ihr|Sie)){1,3} (über|in|an|auf|um|von|mit)\b [^.,!?\n]*/, 'to be interested in = sich interessieren für: Ich interessiere mich für Musik.'],
  [t => { const m = /\b(träum(?:e|st|t|en)|geträumt)\b(?: [a-zäöüß]+){0,3} (über|auf|an|für) [^.,!?\n]*/.exec(t); return m && m[0]; }, 'to dream of = träumen von: Ich träume von einer Reise.'],
  [/\bfreu(?:e|st|t|en)\b(?: (?:mich|dich|sich|uns|euch|sehr|schon|auch|er|sie|ich|du|wir|ihr|Sie)){1,4} (?:für|zu) (?:(?:das|die|den|dem|der|deine?n?|Ihre?n?|eure?n?|unsere?n?|meine?n?) )?(?:[a-zäöü]+ )?(?:Wochenende|Ferien|Urlaub|Party|Reise|Sommer|Geschenk|Besuch|Konzert|Film|Abend|Essen|Treffen|Fest|Einladung|Nachricht|Feier|Antwort|Kurs|Ausflug|Geburtstag|Hochzeit|Prüfung)/, 'It comes later: sich freuen auf (Ich freue mich auf das Wochenende). You have it already: sich freuen über.'],
  [/\b(kümmer(?:e|st|t|n|en))\b(?: (?:mich|dich|sich|uns|euch|gut|auch|er|sie|ich|du|wir)){1,3} (für|über|auf|an|mit)\b/, 'to look after = sich kümmern um: Ich kümmere mich um meinen Bruder.'],
  [/\b(erinner(?:e|st|t|n|en))\b(?: (?:mich|dich|sich|uns|euch|gern|noch|gut|oft|er|sie|ich|du|wir)){1,4} (über|auf|von|für|zu)\b/, 'to remember = sich erinnern an: Ich erinnere mich an den Urlaub.'],
  [/\b(denk(?:e|st|t|en))\b(?: (?:ich|du|er|sie|wir|oft|immer|viel|gern|auch|jeden|Tag)){0,3} (auf|für|zu)\b(?! (?:mich|dich))/, 'to think of = denken an: Ich denke an dich.'],
  [/\bverliebt? (?:mich |sich |dich )?mit\b/, 'to fall in love with = sich verlieben in: Sie hat sich in Jonas verliebt.'],
  [/\bAngst (von|für|über|auf|an)\b/, 'to be afraid of = Angst haben vor: Ich habe Angst vor der Prüfung.'],
  [/\b[Ii]ch suche für (eine?n?) ([a-zäöüß]+ )?(Wohnung|Job|Stelle|Zimmer|Arbeit|Laptop|Handy|Auto|Kurs)(?=\s*[.,!?\n]|\s*$| in )/, 'to look for = suchen, without für: Ich suche eine Wohnung.'],
  [/\b[Aa]ntwort(?:e|est|et|en) (?:[a-z]+ )?(?:zu|an|für) (?:deine|Ihre|die|den|deinen|das)\b/, 'to answer something = antworten auf: Ich antworte auf deine E-Mail.'],
  [/\b(wäre|wärst|wären) gern(?:e)? (?:mehr|viel|genug) [A-ZÄÖÜ][a-zäöüß]+|\b(wäre|wärst|wären) (?:ich |du |er |sie |wir )?gern(?:e)? (?:[a-zäöüß]+ )?(?:einen|ein Auto|ein Haus|ein Handy|ein Zimmer|ein Buch|eine Wohnung|eine Pause|eine Jacke) ?[A-Za-zÄÖÜäöüß]*/, 'You want to have it, so it is hätte: Ich hätte gern mehr Zeit. wäre = would be.'],
  [t => { for (const m of t.matchAll(/([^.!?\n]*?)([A-ZÄÖÜ][a-zäöüß]+), wer ([a-zäöüß]+[^.,!?\n]*)(?![^.!\n]*\?)/g)) if (/[a-zäöüß]/.test(m[1]) && !/(weiß|wisse|wusste|wer |plan|liste|frag|sag|erzähl|erklär|zeig|versteh|hör|rat|egal|klar|seh|sieh|vergess|überleg|interessier|merk|find|entscheid)/i.test(m[1] + m[2])) return `${m[2]}, wer ${m[3]}`; return null; }, 'After a person or a thing it is not wer. Say der, die or das like the word before: eine Band, die aus England kommt.'],
  [/\b([Nn]iemand|[Kk]einer|[Nn]ichts) (hat|ist|kann|will|muss|war|kommt|weiß|möchte|geht|hilft|kennt|versteht)\b[^.,!?\n]*\bnicht\b(?! (?:nur|so|sehr|viel|mehr|genug))[^.,!?\n]*/, 'niemand and nichts already say no, so there is no nicht: Niemand hat gesessen.'],
  [/(?:^|[.!?\n]\s*)Ein Tag (?=(?:ich|du|er|sie|wir|[a-zäöüß]+ (?:ich|du|er|sie|wir)) )/, 'One day in a story = eines Tages, then the verb: Eines Tages haben wir …'],
  [/(?<!\b[Ii]mmer )\b[Ww]enn (?:ich|er|sie|wir|es) (?:[a-zäöüß\d]+ Jahre alt|klein|jung|(?:noch )?ein Kind|Kinder?) (?:war|waren|hatte)\b/, 'One time in the past it is als: als ich acht Jahre alt war.'],
  [t => { const m = /(?:^|[,.!?\n]\s*)[Uu]m ([^.,!?\n]*)/g; for (const x of t.matchAll(m)) { const w = x[1].trim().split(/\s+/), l = w[w.length - 1]; if (w.length < 9 && w.length > 1 && /^[a-zäöüß]+$/.test(l) && isInf(l) && !/^(auf|aus|an|ab|ein|mit|vor|zurück|weg|um|teil|hin|her|nach|los|fern)zu/.test(l) && !w.includes('zu') && !/^(\d|[a-zäöüß]+ Uhr|halb|eins|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf|so)/.test(x[1]) && !w.some(y => AUX.test(y) || MODAL.test(y) || isPron(y) && /^(ich|du|er|wir|man)$/.test(y))) return x[0].replace(/^[^A-Za-zÄÖÜäöü]+/, '').trim(); } return null; }, 'in order to = um … zu: zu stands before the last verb. Ich lerne, um die Prüfung zu schaffen.'],
  [/\b[Ee]in (Fest|Buch|Land|Spiel|Lied|Hotel|Restaurant|Haus|Kleid|Auto|Tier|Dorf|Zimmer|Hobby|Café|Museum|Essen), dass (?:ich|du|er|sie|wir|man|es)\b/, 'You say more about a das-word: das with one s. Ein Buch, das ich mag.'],
  [t => { const m = /([A-ZÄÖÜ][a-zäöüß]+), der (ich|du|wir|man) [^.,!?\n]*/.exec(t), N = m && nounOf(m[1]); return N && N.g === 'm' && !/(helf|half|dank|gefall|gehör|vertrau|gratul)/.test(m[0]) ? m[0] : null; }, 'der Mann, but you do something with him: der becomes den. Der Mann, den ich besuche.'],
  [/\bso [a-zäöüß]+, das (?:ich|du|er|sie|es|wir|man|ihr|mir|mich)\b/, 'so … that = so …, dass, with ss: so glücklich, dass ich geweint habe.'],
  [/\bhandel(?:t|te|n) über\b/, 'to be about = handeln von: Der Film handelt von einem Dorf.'],
  [t => { for (const m of t.matchAll(/\b(etwas|nichts|viel|wenig) ([A-ZÄÖÜ][a-zäöüß]+)(?![A-Za-zÄÖÜäöüß])/g)) { const x = m[2].toLowerCase(); if (!nounOf(m[2]) && adjOf(x) === '' && !/^(deutsch|englisch|neu)$/.test(x)) return m[0]; } return null; }, 'After etwas, nichts and viel: a big letter and -es. etwas Schönes, viel Gutes.'],
  [/\b[Ee]in (Bekannte|Verwandte|Deutsche|Erwachsene|Jugendliche|Angestellte|Kranke|Fremde)\b/, 'A man: ein Bekannter, ein Deutscher. A woman: eine Bekannte, eine Deutsche.'],
  [/\b([Aa]lles), das (?:ich|du|er|sie|wir|man|ihr|es|mir|mich|ihm|ihr)\b/, 'After alles say was: alles, was ich brauche.'],
  [/(?:^|[.!?\n]\s*)Wer [^.,!?\n]+, er [a-zäöüß]+/, 'After the first part with wer the verb comes at once: Wer Zeit hat, kann kommen.'],
  [/(?:^|[.!?\n]\s*)Als (?:Kind|Jugendlicher|Jugendliche|Student|Studentin|Baby) (?:ich|er|sie|wir|es|du) [a-zäöüß]+/, 'The verb is always the second part: Als Kind wollte ich …'],
  [t => { for (const c of clausesOf(t)) { const w = c.w, l = w[w.length - 1]; if (c.pre === 'denn' && w.length > 2 && /^(ich|du|er|sie|es|wir|man)$/.test(w[0]) && !AUX.test(w[1]) && !MODAL.test(w[1]) && !verbsOf().fin.has(w[1]) && (AUX.test(l) || MODAL.test(l))) return 'denn ' + c.at(0, w.length - 1); } return null; }, 'After denn the normal order stays: denn ich bin auch nervös.'],
  [/\bhatte(?:st|n|t)?\b(?:(?!\b(?:war|waren|und|oder)\b)[^.,!?\n])*\b(?:gegangen|gekommen|geblieben|geworden|gewesen|aufgestanden|aufgewacht|angekommen|eingeschlafen|gereist)\b/, 'Going somewhere, staying and waking up go with sein, so here it is war: Ich war nach Hause gegangen.'],
  [/\bnicht (kein|keine|keinen|keinem|keiner|niemand|nichts)\b/, 'One word for no is enough: Ich habe kein Geld.'],
  [new RegExp(`\\b([Ee]s|[Dd]as|[Ee]r|[Ss]ie) (ist|war|wird|wäre)( sehr| so| wirklich| echt| ganz)? ${GROW}(er|e|es|en) ${ONEN}(?![A-Za-zÄÖÜäöüß-])`), t => { const m = new RegExp(`\\b(?:[Ee]s|[Dd]as|[Ee]r|[Ss]ie) (?:ist|war|wird|wäre)( sehr| so| wirklich| echt| ganz)? (${GROW}(?:er|e|es|en)) ${ONEN}(?![A-Za-zÄÖÜäöüß-])`).exec(t), N = m && nounOf(m[3]); return N && N.g ? [m[0], `ein or eine is missing: ein${N.g === 'f' ? 'e' : ''}${m[1] || ''} ${m[2].replace(/(er|es|en|e)$/, '')}${{ m: 'er', f: 'e', n: 'es' }[N.g]} ${m[3]}.`] : null; }],
  [/(?:^|\n)(?:Liebe|Lieber|Hallo|Sehr geehrte)[^\n]*,\s*\n+\s*(Ich|Vielen|Danke|Wir|Es|Leider|Heute|Am|Das|Mein|Meine)\b/, 'After the greeting and a comma, go on with a small letter: Liebe Lena, vielen Dank …'],
  [/(Grüße|Grüßen|Gruß),/, 'No comma after Viele Grüße or Mit freundlichen Grüßen.'],
  [t => { const m = /[a-zäöüß]{3,}[.!?] ([a-zäöü]+)/.exec(t); return m && m[0]; }, 'Start a new sentence with a capital letter.'],
  [t => { if (!/Sehr geehrte|Mit freundlichen Grüßen/.test(t)) return null; const m = /\b(du|dir|dich|dein|deine|deinen|deiner)\b/.exec(t); return m && m[0]; }, 'A formal e-mail uses Sie, Ihnen and Ihr, not du.'],
  [t => { const v = verbsOf(), { g, pl } = genders(), L = [...t.matchAll(/(?<![A-Za-zÄÖÜäöüß.@/-])[a-zäöüß]{3,}(?![A-Za-zÄÖÜäöüß@/-])/g)].filter(m => { const x = m[0], N = capital(x), before = t.slice(0, m.index), after = t.slice(m.index + x.length); if (ALWAYS.test(x)) return 1; if (x === 'heim' && !/\b(das|ein|im|ins|dem) $/i.test(before)) return 0; if (!smallNouns().has(x) || v.inf.has(x) || v.fin.has(x)) return 0;
      if (!g[N] && pl.has(N) && !/(er|s)$/.test(x)) return /\b(die|viele|alle|keine|zwei|drei|vier|fünf|sechs|zehn|mit|(?:mein|dein|sein|ihr|unser)en?) $/i.test(before) && adjOf(x) === null && !/^ [A-ZÄÖÜ]/.test(after);
      return !(v.inf.has(x + 'en') || v.inf.has(x + 'n') || /^(fest|plus|minus|super|wegen)$/.test(x)) || /\b(der|die|das|den|dem|ein|eine|einen|einem|(?:mein|dein|sein|ihr|unser|kein)(?:e|en|em|er)?) $/i.test(before) && !/^ [A-ZÄÖÜ]/.test(after); });
    return L.length ? [L[0][0], `Things, people and names start with a capital letter: ${[...new Set(L.map(m => capital(m[0])))].slice(0, 5).join(', ')}.`] : null; }],
  [/\b(möchte|möchtest|möchten|kann|kannst|können|muss|musst|müssen|will|willst|wollen|soll|sollst|sollen|darf|dürfen)\b(?![^.,!?\n]*\b(etwas|nichts|viel|genug|was)\b)[^.,!?\n]* zu [a-zäöüß]+(en|ern|eln)(?=\s*[.,!?\n]|\s*$)/, 'No zu after möchte, kann, muss, will, soll and darf: Ich möchte kommen.'],
  [/(?:^|[.!?\n]\s*)(Wann|Wo|Warum|Wohin|Woher|Wie) (ich|du|er|sie|es|wir|ihr|man) [a-zäöüß]+[^,?]*\?/, 'In a question the verb comes right after the question word: Wann kommst du?'],
  [/\b(seit|vor|nach|in) (\d+|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|zwölf|vielen|paar) (Jahre|Monate|Tage)\b/, 'After seit, vor, nach and in there is an -n at the end: seit zwei Jahren, vor drei Tagen, in zwei Monaten.'],
  [/\b[Ii]ch (bin|habe) (arbeite|gehe|lerne|wohne|komme|mache|esse|spreche|fahre|kaufe|treffe|spiele)\b/, 'Only one verb here. I am working = Ich arbeite.'],
  [/\b([Ii]n|[Ii]m|[Aa]n|[Uu]m|bei) (Montag|Dienstag|Mittwoch|Donnerstag|Freitag|Samstag|Sonntag)\b/, 'Days go with am: am Montag.'],
  [/\b(am|an|in|im|bei|auf) (\d{1,2}([.:]\d\d)?|eins|ein|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf) Uhr\b/, 'The time goes with um: um 8 Uhr.'],
  [/\b([Aa]m|[Aa]n|[Uu]m|[Ii]n) (Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember)\b/, 'Months go with im: im Mai. A date goes with am: am 3. Mai.'],
  [/\b[Ii]n (19|20)\d\d\b/, 'No in before a year: 2024 or im Jahr 2024.'],
  [/\b(in|im|bei|zum|zur|an|ins) Hause\b/, 'You are there: zu Hause. You go there: nach Hause.'],
  [/\b(gehe|gehst|geht|gehen|gegangen|fahre|fährst|fährt|fahren|gefahren|komme|kommst|kommt|kommen|gekommen) (?:ich |du |er |sie |wir )?zu Hause\b(?! (?:vorbei|an))|\bzu Hause (gegangen|gehen|gefahren|fahren|gekommen|geflogen|laufen|gelaufen)\b/, 'You go there, so it is nach Hause. zu Hause = you are there already.'],
  [/\bSehr geehrte (Herr|Damen und Herr)\b(?!en)|\bSehr geehrter? Damen\b(?! und Herren)|\bSehr geehrter (Frau|Damen)\b|\bLiebe (Herr|Anil|Jonas|Paul|Lukas)\b|\bLieber (Frau|Lena|Mira|Jenisha)\b|\bSehr geehrten? Herrn\b/, 'The greeting follows the person: Sehr geehrter Herr …, Sehr geehrte Frau …, Lieber Jonas, Liebe Lena.'],
  [/\bMit freundlichen? (Grüße|Gruß|Grüsse|Grüssen)\b|\bMit freundliche Grüßen\b/i, 'It is always: Mit freundlichen Grüßen (or: Mit freundlichem Gruß).'],
  [/\n\s*(viele|liebe|schöne|herzliche|mit freundlichen) [Gg]rüßen?\s*(\n|$)/, 'The last line starts with a capital letter: Viele Grüße.'],
  [/\b([Vv]iele[n]? [Dd]anke|[Vv]iele Dank|[Vv]iel Dank)\b/, 'It is always: vielen Dank.'],
  [/\bnicht (ein|eine|einen) (?!paar|bisschen|einzig|wenig)[a-zäöüßA-ZÄÖÜ]+(?![^.!?\n]*\?)/, 'nicht + ein becomes kein: Ich habe keinen Termin.'],
  [t => { const m = /^\s*((Liebe[r]?|Hallo|Sehr geehrte[r]?) [^,!\n]{2,40})\n/.exec(t); return m && !/Grüße/.test(m[1]) && m[1]; }, 'Put a comma after the greeting: Liebe Lena,'],
  [t => { if (!/Sehr geehrte|Mit freundlichen Grüßen/.test(t)) return null; const m = /\b(können|könnten|haben|hätten|möchten|würden|sind|kommen|schicken|sagen|geben) sie\b(?= (mir|mich|bitte|uns|noch|auch|am|eine?n?|Zeit|das|den|die))|\b(für|auf|über|von|mit) (ihre|ihren|ihrer|ihnen|ihrem) ?(Hilfe|Antwort|Einladung|E-Mail|Mail|Hotel|Kurs|Verein)?/.exec(t); return m && m[0]; }, 'The polite you has a capital letter: Können Sie …, für Ihre Hilfe, mit Ihnen.'],
  [/\b(fur|uber|konnen|mussen|zuruck|spater|nachste|nachsten|Grusse|grusse|Tschuss|tschuss|schon Grüße|fruher|Fruhstuck|Prufung|Kuche|naturlich|gluck|Gluck)\b/, 'The dots change the word: für, über, können, zurück, später, Grüße. No ä, ö, ü on your keyboard? Write ue, oe, ae or hold the key.'],
  [t => /^Hallo\b/.test(t.trim()) && /Mit freundlichen Grüßen/.test(t) ? 'Hallo … Mit freundlichen Grüßen' : null, 'A formal last line with a friendly greeting. Use Sehr geehrte Frau … or Viele Grüße.']
];
/* for JavaScript ä, ö, ü and ß are no letters: a word border that knows them */
HINTS.forEach(h => { if (h[0] instanceof RegExp) h[0] = new RegExp(h[0].source.replace(/\\b/g, '(?:(?<![\\wÄÖÜäöüß])(?=[\\wÄÖÜäöüß])|(?<=[\\wÄÖÜäöüß])(?![\\wÄÖÜäöüß]))'), h[0].flags); });
/* [[found words, English text]] in the order of the text, one hint for one place */
const findHints = t => { const out = []; HINTS.forEach(h => { const own = typeof h[1] === 'function', f = own ? h[1] : h[0], msg = own ? h[2] : h[1]; if (own && !h[0].test(t)) return; const r = typeof f === 'function' ? f(t) : (f.exec(t) || [])[0]; if (!r || Array.isArray(r) && !r.length) return;
    const L = Array.isArray(r) ? Array.isArray(r[0]) ? r : [[t.indexOf(r[0]), r[0], r[1]]] : [[Math.max(0, t.indexOf(r)), r, msg]]; L.forEach(([i, m, x]) => { const m2 = m.replace(/^[^A-Za-zÄÖÜäöü\d]+/, '').trim(); if (!out.some(o => o[2] === x && o[1] === m2)) out.push([i, m2, x]); }); });
  return out.sort((a, b) => a[0] - b[0]).map(o => o.slice(1)); };
window.A2_findHints = findHints;
const NOHINT = '<p class="note nohint">I found no typical mistake. That does not mean that there is none. Compare with the model answer, or copy your text for Claude or ChatGPT.</p>';

const isExam = x => !!x.max && x.max <= 40 && x.points.length === 3;
const VIEWS = {
  async ueberblick(K, el, sub) {
    const p = await getDoc('prog-k' + K.n), can = p.can || {}; if (sub) A.jump = '#life'; /* #k6-ueberblick/2: the way from the chapter test */
    el.innerHTML = secHead('ueberblick', K) + `<div class="page"><p class="lead">${T(K.intro)}</p>
    <h2>After this chapter you can</h2><p class="note">Tick what you can already do confidently.</p>
    <div class="can card">${K.goals.map((g, i) => `<label><input type="checkbox" data-act="can" data-i="${i}" ${can[i] ? 'checked' : ''}><span>${esc(g[0])}<br><small class="note">${esc(g[1])}</small></span></label>`).join('')}</div>
    <h2 id="life">Life in Germany</h2><div class="culture card text"><h3 lang="de">${esc(K.culture.t)}<span class="tr" lang="en">${esc(K.culture.e)}</span></h3>${tapHint}${(typeof K.culture.p[0][0] === 'string' ? [K.culture.p] : K.culture.p).map(p => `<p>${p.map(tapS).join(' ')}</p>`).join('')}</div></div>`;
    return sub ? { href: `#k${K.n}-test`, label: 'To the chapter test' } : { href: '#k' + K.n, label: 'Back to ' + (K.extra ? 'the overview' : KN(K.n)) };
  },

  async woerter(K, el) {
    const { s } = await cardPool(K.n), p = await getDoc('prog-k' + K.n), core = coreOf(K), extra = K.vocab.filter(v => !isCore(K, v)), parts = wordParts(core);
    const known = core.filter(v => s.c[v.id]).length, hrd = core.filter(v => heard(v, p, s)).length, all = p => core.every(v => heard(v, p, s));
    const les = (g, x) => ({ l: g.l, en: topicEn(g.l), g2: x ? 2 : 1, ...(x ? { x: 1 } : { q: 1 }), d: p => g.w.every(v => heard(v, p, s)), h: `<div class="card wles"><div class="wlh"><h2 lang="de">${esc(g.t).replace(/ (\d)$/, '\u00a0$1').replace(/ · /g, '\u00a0· ')}<small lang="en">${esc(topicEn(g.t)).replace(/ · /g, '\u00a0· ')}</small></h2><b class="wn">${g.w.filter(v => heard(v, p, s)).length}/${g.w.length}</b></div>
      <p class="sit">Tap a word, listen and say it out loud. Then it gets its tick.</p>${g === parts[0] ? '<p class="note"><span class="art-der">der</span> is blue, <span class="art-die">die</span> is pink, <span class="art-das">das</span> is green. Learn every noun with its little word.</p>' : ''}<div class="wrows">${g.w.map(v => wRow(v, p, s)).join('')}</div>${g.w.some(v => wForms(v).some(([l]) => l === 'In texts')) ? '<p class="note"><b>In texts</b> is the past form in books and news. <b>Past</b> is the form for speaking.</p>' : ''}${akkDat(g.w)}
      <div class="row wtools"><button class="btn sm" data-act="hearall">${ic('play')} Play all</button><button class="btn sm ghost" data-act="wcover" aria-pressed="false">Hide the English</button></div></div>` });
    const L = parts.map(g => les(g));
    L.push({ l: 'Quiz', g2: 1, q: 1, d: p => (p.wq || 0) > 0 && all(p), h: `<div class="card learn"><h2>Now test yourself</h2><p class="sit">Random words from this chapter: hear them, understand them, write them. Every right word is learned, and the points count in the ranking.</p>
      <div class="big3"><b>${known}<i>/${core.length}</i></b><span>words learned${known < core.length ? ` · ${core.length - known} to go` : ''}</span></div><div class="bar"><i style="width:${Math.round(known / core.length * 100)}%"></i></div>
      ${hrd < 5 ? '<p class="note" id="qlock">Listen to at least 5 words first. Then the quiz opens.</p>' : ''}<div class="two2"><button class="btn sun big" data-act="wquiz" data-n="5" ${hrd < 5 ? 'disabled' : ''}>5 words<small>2 minutes</small></button><button class="btn big" data-act="wquiz" data-n="10" ${hrd < 5 ? 'disabled' : ''}>10 words<small>4 minutes</small></button></div>
      <p class="note legend"><span><i class="wtk h">${ic('tick')}</i> heard</span> <span><i class="wtk k">${ic('tick')}</i> learned, right in the quiz</span></p></div>${await wordRank()}` });
    const tg = (act, sp, b, sm) => `<button class="gt3" data-act="${act}">${spot(sp)}<b>${b}</b><small>${sm}</small></button>`;
    L.push({ l: 'Games', g2: 1, x: 1, h: optHead() + `<div class="games g2">${tg('artikel', 'grammatik', 'der, die, das', 'choose the article')}${tg('forms', 'schreiben', 'Forms', 'plural and Perfekt')}</div>` });
    L.push(...wordParts(extra).map(g => les(g, 1)));
    const gb = (g, b, n, t) => `<button data-act="wgrp" data-g="${g}"><b>${b}</b><small>${n} · ${t}</small></button>`;
    el.innerHTML = secHead('woerter', K) + `<div class="grp2">${gb(1, 'Important words', core.length, 'learn these')}${gb(2, 'Extra words', extra.length, 'if you have time')}</div>` + slides('k' + K.n + '-words', L); warm(core.map(v => v.de));
  },

  async grammatik(K, el, sub) {
    const i = sub ? +sub - 1 : -1, g = K.grammar[i], mid = 'k' + K.n + '-mix', mix = TRN[mid];
    if (mix && i === K.grammar.length) {
      const M = window.GRAM[mid];
      el.innerHTML = LH({ back: `#k${K.n}-grammatik`, backL: 'Grammatik', title: esc(M.t), sub: `${mix.length} new sentences, like in class`, spot: 'grammatik' }) + slides(mid, [{ l: 'Small helpers', d: p => (p.ex || {})[mid] !== undefined, h: `<div class="card les">${lesson(M.l)}</div>` },
        { l: 'Translate', q: 1, d: exDone(mid), h: exHTML({ id: mid, title: '', instr: 'Write whole sentences in German.', items: mix }) }]);
      return { href: chapterLink(K.n, 'hoeren'), label: 'Next: Hören' };
    }
    if (!g) {
      const p = await getDoc('prog-k' + K.n), dn = g => exDone(g.id)(p), first = K.grammar.findIndex(g => !dn(g)), go = first < 0 ? 0 : first;
      el.innerHTML = secHead('grammatik', K) + `<div class="page topics">${K.grammar.map((g, i) => `<a class="topic${dn(g) ? ' done' : ''}${i === first ? ' cur' : ''}" href="#k${K.n}-grammatik/${i + 1}"><span class="tn">${dn(g) ? ic('tick') : i + 1}</span><span class="t"><b>${esc(g.title)}</b>${EN[g.title] ? `<em class="ten">${esc(EN[g.title])}</em>` : ''}<small>${g.items.length} questions<span class="best" data-best="${esc(g.id)}"></span></small></span>${ic('right')}</a>`).join('')}${mix ? `<a class="topic${dn({ id: mid }) ? ' done' : ''}" href="#k${K.n}-grammatik/${K.grammar.length + 1}"><span class="tn">${dn({ id: mid }) ? ic('tick') : K.grammar.length + 1}</span><span class="t"><b>${esc(window.GRAM[mid].t)}</b><small><span class="optb">Extra</span> ${mix.length} sentences to write<span class="best" data-best="${mid}"></span></small></span>${ic('right')}</a>` : ''}</div>`;
      return { href: `#k${K.n}-grammatik/${go + 1}`, label: first < 0 ? 'Look at topic 1 again' : `Start topic ${go + 1}`, sub: K.grammar[go].title };
    }
    const L = [], les = window.GRAM[g.id] || {};
    L.push({ l: 'Rule', d: p => (p.ex || {})[g.id] !== undefined, h: `<div class="card les">${lesson(les.l)}${les.g ? `<p class="gname">${ownWay(K) || NOBOOK ? 'Your teacher calls' : 'Your book and your teacher call'} this <b lang="de">${esc(les.g)}</b>.</p>` : ''}</div>${g.vid ? `<div class="card gvid">${await watchHTML(K, g, 'Extra: the same topic as a video', g.vid.ch)}</div>` : ''}` });
    L.push({ l: 'Practise', q: 1, d: exDone(g.id), h: exHTML({ id: g.id, title: '', instr: g.instr, items: g.items }) });
    if (buildOf(g).length) L.push({ l: 'Build sentences', q: 1, d: exDone(g.id + '-b'), h: exHTML({ id: g.id + '-b', title: '', instr: 'Say it in German: tap the words in the right order. Some words are wrong here.', say: 1, items: buildOf(g) }) });
    if (transOf(g).length) L.push({ l: 'Translate', x: 1, d: exDone(g.id + '-t'), h: trHead() + exHTML({ id: g.id + '-t', title: '', instr: TRN[g.id] ? 'Write these sentences in German.' : 'The same sentences again, now without tiles. Write them in German.', items: transOf(g) }) });
    if (g.more && g.more.length) L.push({ l: 'More practice', x: 1, d: exDone(g.id + '-x'), h: optHead() + exHTML({ id: g.id + '-x', title: '', instr: 'Ergänze, wähle oder ordne. Einige Fragen sind Wiederholung.', items: g.more }) });
    el.innerHTML = LH({ back: `#k${K.n}-grammatik`, backL: `Grammatik ${i + 1} of ${K.grammar.length}`, title: esc(g.title), sub: esc(EN[g.title] || ''), spot: 'grammatik' }) + slides(g.id, L);
    return i < K.grammar.length - 1 ? { href: `#k${K.n}-grammatik/${i + 2}`, label: 'Next topic', sub: K.grammar[i + 1].title } : { href: chapterLink(K.n, 'hoeren'), label: 'Next: Hören' };
  },

  /* Hören: one page that says what to play and which exercise to do in the book. Films and own questions are extra */
  async hoeren(K, el) {
    const p = await getDoc('prog-k' + K.n), S = STORY[K.n], sid = 'k' + K.n + '-story', own = talksOf(K);
    const L = [...(S ? [{ l: 'Story', q: 1, d: exDone(sid), h: talkHTML({ id: sid, title: S.t, en: S.en, kick: `The story · Episode ${NR(K.n)}`, prev: S.p, lines: S.l }) + `<div class="tkq">${exHTML({ id: sid, title: '', instr: '', items: S.q, quiet: true, easy: true })}</div>` }] : []),
    ...(ownWay(K) ? await ownSlides(K, p) : K.extra ? await filmSlides(K, p) : [
      { l: 'Your book', q: 1, d: p => bookVal(K, p) >= 1, h: ASKBOOK ? bookAsk : bookHTML(K, p) },
      ...moreSlide(K),
      { l: 'Videos', x: 1, h: optHead() + await videoHTML(K) },
      { l: 'Extra questions', x: 1, h: `<p class="xnote"><span class="optb">Extra</span> Only if you have time.</p><div class="card"><h2>Check yourself</h2><p class="sit">More questions about some of the book tracks. Look at the words, play the track again, then answer.</p>${K.hoeren.filter(h => h.buch).map(h => trackFold(K, h)).join('')}
        <details class="fold"><summary><span>Diktat<small>Write what you hear</small></span></summary>${diktatHTML(K)}</details></div>` }])];
    el.innerHTML = secHead('hoeren', K) + slides('k' + K.n + '-listen', L); warmTalk([sid]).then(() => warmTalk(own.map(h => h.id))); warmVox(K.diktat.s); warm((K.extra ? req(K.hoeren) : K.hoeren).flatMap(h => ((window.HOERW || {})[h.id] || []).map(w => w[0])));
  },

  async lesen(K, el) {
    const en = window.EN || {};
    const talks = talksOf(K).length ? [] : K.hoeren.filter(h => h.lines && !h.buch), L = [...req(K.lesen), ...optOf(K.lesen)].map((x, i) => { const paras = x.text.split('\n\n');
      return { l: x.opt ? 'Extra text' : 'Text ' + (i + 1), x: !!x.opt, q: 1, d: exDone(x.id), h: `${blockStart(x)}<div class="two" data-v="t"><div class="pswitch"><button data-act="pv" data-v="t">Text</button><button data-act="pv" data-v="q">Questions</button></div><div class="tx"><div class="text"><div class="meta">${T(x.kind)}</div><h2>${T(x.title)}</h2>${tapHint}${paras.map((p, j) => tapP(p, en[p], leadOf(p, !j, x.hd, paras))).join('')}</div>
      ${x.gloss ? `<details class="fold"><summary>Word help</summary><p class="gloss">${x.gloss.map(g => `<b>${esc(g[0])}</b> = ${esc(g[1])}`).join(' · ')}</p></details>` : ''}
      ${paras.some(p => en[p]) ? `<details class="fold tr"><summary>The whole text in English</summary>${paras.map((p, j) => `<p>${escL(en[p] || '', leadOf(en[p] || '', !j, x.hd, paras.map(q => en[q] || ''))).replace(/\n/g, '<br>')}</p>`).join('')}</details>` : ''}
      <button class="btn full toq" data-act="pv" data-v="q">Go to the questions ${ic('arrow')}</button></div><div class="stick">${exHTML({ id: x.id, title: '', instr: x.instr, items: x.items, quiet: true })}</div></div>` }; });
    if (talks.length) L.push({ l: 'Dialogues', x: 1, h: `${optHead()}<div class="card"><h2>Read them out loud together</h2><p class="sit">Each of you takes a role. Then answer the questions.</p>${talks.map(h => `<details class="fold"><summary><span>${noNr(T(h.title))}</span></summary><p class="sit">${T(h.sit)}</p><div class="script dlg">${h.lines.map(l => `<p><b>${esc(l.s)}:</b> ${T(l.t)}</p>`).join('')}</div>${exHTML({ id: h.id, title: '', instr: h.instr || 'Richtig oder falsch? Oder wähle die richtige Antwort.', items: h.items, quiet: true, easy: true })}</details>`).join('')}</div>` });
    el.innerHTML = secHead('lesen', K) + slides('k' + K.n + '-lesen', L);
  },

  async schreiben(K, el) {
    const w = await getDoc('write-k' + K.n), p = await getDoc('prog-k' + K.n); w.t = w.t || {};
    el.innerHTML = secHead('schreiben', K) + slides('k' + K.n + '-schreiben', [...req(K.schreiben), ...optOf(K.schreiben)].flatMap((x, i) => { const d = p => (p.w || {})[x.id], o = !!x.opt, no = o ? 'Extra ' + (i - req(K.schreiben).length + 1) + ': ' : req(K.schreiben).length > 1 ? (i + 1) + ': ' : ''; return [{ l: no + (no ? 'write' : 'Write'), x: o, q: 1, d, h: `${blockStart(x)}<div class="wgrid"><div class="card"><h2>${T(x.title)}</h2>
      <p class="task">${T(x.task)}</p><ul class="points">${x.points.map(pt => `<li>${T(pt)}</li>`).join('')}</ul>
      ${isB1 && x.exam ? `<p class="note xmk"><b>Like the real exam, Teil ${x.min < 50 ? 3 : /^Deine Meinung/.test(x.title) ? 2 : 1}:</b> about ${x.min} words${x.min < 50 ? ', with Sie' : ''}. Take ${x.min < 50 ? 15 : 25} minutes. The examiner looks at four things: every point of the task, the connection of your sentences, your words and your grammar.</p>` : ''}${isExam(x) ? `<p class="note xmk"><b>Like the real exam, Teil ${x.max <= 30 ? 1 : 2}:</b> 5 points for the three points of the task, 5 points for the language. Greeting and name count as words. Under ${x.max <= 30 ? 10 : 15} words you get 0. <button class="lnk" data-act="xneed" data-i="2">What the exam wants</button></p>` : ''}
      <details class="fold"><summary>Useful phrases</summary><p class="note">Tap one to insert it.</p><div class="chipz">${x.phrases.map(f => `<button data-act="ins" data-id="${esc(x.id)}" data-t="${esc(f)}">${T(f)}</button>`).join('')}</div></details></div>
      <div class="card paper"><textarea lang="de" spellcheck="true" autocorrect="off" data-w="${esc(x.id)}" aria-label="Your text" placeholder="Write here (at least ${x.min} words)…${KEYS.matches ? '' : '&#10;Hold a, o, u or s for ä, ö, ü, ß.'}">${esc(w.t[x.id] || '')}</textarea>
      ${x.chk ? `<ul class="wchk" data-chk="${esc(x.id)}">${x.chk.map(c => `<li>${esc(c[3])}</li>`).join('')}</ul>` : ''}
      <div class="whint" data-hint="${esc(x.id)}" role="status"></div>
      <div class="wrow"><span class="note" data-wc="${esc(x.id)}"></span>${d(p) ? '<span class="donebadge">done</span>' : ''}<button class="btn sm" data-act="wdone" data-id="${esc(x.id)}">I'm finished</button></div></div></div>` },
      { l: no + (no ? 'compare' : 'Compare'), x: o, h: `<div class="card"><h2>Compare</h2><p class="sit">Read both texts. What is different?</p><div class="mine" data-mine="${esc(x.id)}"></div><p class="kick">A good answer</p><div class="script">${x.model.split('\n').map(l => `<p>${T(l)}</p>`).join('')}</div></div>
      <div class="card"><h2>Get every mistake explained</h2><p class="sit">The ticks only show that you covered the task, and the hints find typical mistakes, not all of them. Copy your text with the task and paste it into Claude or ChatGPT.</p><button class="btn" data-act="wcopy" data-id="${esc(x.id)}">Copy for correction</button></div>` }]; }));
    $$('textarea[data-w]', el).forEach(ta => { const upd = () => { const n = ta.value.trim().split(/\s+/).filter(Boolean).length; const x = K.schreiben.find(x => x.id === ta.dataset.w); $(`[data-wc="${ta.dataset.w}"]`, el).textContent = x && x.max ? `${n} words (${x.min} to ${x.max})` : `${n} / ${x ? x.min : ''} words`;
        const ul = $(`[data-chk="${ta.dataset.w}"]`, el);
        if (x && x.chk && ul) x.chk.forEach((c, i) => { const f = c[1].includes('g') ? c[1] : c[1] + 'g'; const hits = (ta.value.match(chkRe(c[0], f)) || []).length; ul.children[i].classList.toggle('ok', hits >= c[2]); });
        const live = document.activeElement === ta && !document.hidden, tx = live ? ta.value.replace(/[^.!?\n]*$/, '') : ta.value, hs = tx.trim() ? findHints(tx) : [], hb = $(`[data-hint="${ta.dataset.w}"]`, el); hb.innerHTML = !hs.length && !live && n > 4 ? NOHINT : hs.map(([m, msg]) => `<p>${ic('bulb')}<span><q>${esc(m.length > 60 ? m.slice(0, 58) + '…' : m)}</q>${esc(msg)}</span></p>`).join(''); }; upd(); ta.addEventListener('blur', () => afterTap(upd));
      ta.addEventListener('input', () => { upd(); w.t[ta.dataset.w] = ta.value; save('write-k' + K.n, 1500); }); });
  },

  /* Sprechen: the sentences, one dialogue, then about yourself. The text you need is on the page at once */
  async sprechen(K, el) {
    const p = await getDoc('prog-k' + K.n), done = p.s || {}, X = K.aussprache, S = sayList(K), sh = K.sprechen.find(x => x.t === 'shadow');
    const ttl = x => T(x.title).replace(/(Rollenspiel|Monolog|Mini-Präsentation|Partner-Spiel|Role play|Monologue|Talk|Mini presentation|Partner game): ([a-zäöü]?)/g, (m, a, c) => c.toUpperCase());
    const fin = x => `<div class="row fin1"><button class="btn${done[x.id] ? ' ghost' : ''}" data-act="sdone" data-id="${esc(x.id)}">${done[x.id] ? 'Done again' : 'Mark as done'}</button>${done[x.id] ? '<span class="donebadge">done</span>' : ''}</div>`;
    const say = (t, L, how) => `<div class="card wles"><div class="wlh"><h2>${t}</h2><span class="wn">${L.filter(x => (p.z || {})[x.k]).length}/${L.length}</span></div>${how ? `<p class="sit">${how}</p>` : ''}<div class="wrows">${L.map(x => `<div class="wr${(p.z || {})[x.k] ? ' known' : ''}" data-act="sent" data-k="${x.k}"><button class="say" aria-label="Listen: ${esc(x.de)}"></button><div class="st1">${x.top ? `<small>${esc(x.top)}</small>` : ''}<b lang="de">${esc(x.de)}</b><span class="tr">${esc(x.en)}</span></div><i class="wtk">${ic('tick')}</i></div>`).join('')}</div></div>`;
    const role = x => `<div class="card"><h2>${ttl(x)}</h2><ol class="how2"><li>Read it out loud together. Each of you takes one role.</li><li>Swap roles.</li><li>Once more without looking. You can change what you say.</li></ol>
      <div class="two2 mt"><button class="btn ghost" data-act="playx" data-x="${esc(x.id)}">${ic('play')} Listen</button><button class="btn teal" data-act="solo" data-x="${esc(x.id)}">${ic('mic')} Practise alone</button></div>
      <div class="script dlg">${x.model.map(l => `<p><b>${esc(l.s)}:</b> ${T(l.t)}</p>`).join('')}</div>
      <details class="fold"><summary>Play it freely, without the text</summary><p class="sit">${T(x.sit)}</p><div class="roles">${[['A', x.a], ['B', x.b]].map(([l, r]) => `<div class="role"><h4>${l}${/^Person [AB]$/.test(r.who) ? '' : ': ' + T(r.who).replace(/Person [AB]: /g, '')}</h4><ul class="tk">${r.tasks.map(t => `<li data-act="tk">${T(t)}</li>`).join('')}</ul></div>`).join('')}</div>
        <p class="kick">Useful phrases. Tap one to hear it${x.phrases.some(f => FILL[f]) ? ' in a full sentence' : ''}.</p><div class="chipz">${x.phrases.map(f => `<button data-act="say" data-t="${esc(f)}">${T(f)}${FILL[f] ? `<small hidden>${esc(FILL[f])}</small>` : ''}</button>`).join('')}</div></details>${chatFold(x)}${fin(x)}</div>`;
    const talk = x => `<div class="card"><h2>${ttl(x)}</h2><p class="sit">${K.own ? 'Like Teil 2 of the exam: a short presentation of about three minutes, in five steps.' : 'Like Teil 2 of the exam: you talk about yourself for one to two minutes.'}</p>
      <h3>1. Read the example out loud</h3><div class="script"><p>${esc(x.model)}</p></div><div class="row"><button class="btn sm ghost" data-act="playx" data-x="${esc(x.id)}">${ic('play')} Listen</button></div>${(window.EN || {})[x.model] ? `<details class="fold tr"><summary>In English</summary><p>${esc(window.EN[x.model])}</p></details>` : ''}
      <h3>2. Now you: ${K.own ? 'go through these steps' : 'answer these questions'}</h3><p class="note">${K.own ? 'Three or four' : 'One or two'} sentences for each. Tap it when you have said it.</p><ul class="tk">${x.points.map(t => `<li data-act="tk">${T(t)}</li>`).join('')}</ul>
      <h3>3. Say it all in one go</h3>${REC ? `<p class="note">Without reading. Record yourself, then listen.</p><div class="recrow"><button class="btn teal" data-act="rec" data-max="${K.own ? 180 : 90}">${ic('mic')} Record ${K.own ? '3 minutes' : '90 seconds'}</button><span class="recout"></span></div>` : `<p class="note">Without reading, for ${K.own ? 'about three' : 'one to two'} minutes.</p>`}<h3>4. Listen and check yourself</h3><ul class="tk"><li data-act="tk">I spoke for ${K.own ? 'about three minutes' : 'one minute or more'}.</li><li data-act="tk">I answered every point.</li><li data-act="tk">I used <b lang="de">weil</b> or <b lang="de">dass</b>, with the verb at the end.</li><li data-act="tk">I used no English words.</li></ul>${fin(x)}</div>${needLink('s')}`;
    const cards = x => `<div class="card"><h2>${ttl(x)}</h2><p class="sit">${T(x.sit)}</p><div class="kcard" id="kc-${esc(x.id)}"><span class="th">${T(x.theme)}</span><span class="wd">?</span></div><button class="btn teal" data-act="draw" data-x="${esc(x.id)}">Draw a card</button>
      <details class="fold"><summary>Example questions and answers</summary><div class="script${isB1 ? ' dlg' : ''}">${x.model.map(q => isB1 ? q.map((t, i) => `<p><b>${'AB'[i]}:</b> ${T(t)}</p>`).join('') : `<p><b>${T(q[0])}</b><br>${T(q[1])}</p>`).join('')}</div></details>${fin(x)}</div>`;
    const slide = x => ({ l: { role: /^Zusammen planen/.test(x.title) ? 'Plan together' : 'Dialogue', talk: K.own ? 'Presentation' : 'About you', cards: 'Cards' }[x.t], x: !!x.opt, q: 1, d: p => (p.s || {})[x.id], h: blockStart(x) + { role, talk, cards }[x.t](x) });
    const word = w => `<button class="chip" data-act="${hasRec(w) ? 'sayw' : 'say'}" data-w="${esc(w)}" data-t="${esc(w)}">${ic('play')} ${esc(w)}</button>`;
    const L = [{ l: 'Sentences', q: 1, d: p => (p.s || {})[sh.id], h: `${say('You must be able to say', S.filter(x => x.top), 'Tap a sentence, listen, and repeat it out loud.')}${say('More useful sentences', S.filter(x => !x.top))}<div class="card"><h2>Now without looking</h2><p class="sit">You see the English and say the German sentence.${REC ? ' Record it, then you hear yourself and the example.' : ''} What was hard comes back at the end.</p><button class="btn teal full" data-act="saygo">${ic('mic')} Practise all ${S.length} sentences</button><p class="note">The voices here are made by a computer. For real German, repeat after the people in ${ownWay(K) || NOBOOK ? 'the videos' : 'your book tracks and the videos'}.</p></div>` },
      ...req(K.sprechen).filter(x => x !== sh).map(slide),
      { l: 'Pronunciation', a: 1, q: 1, d: exDone(X.id), h: `<div class="card"><h2>${T(X.title)}</h2><div class="les aus">${lesson(window.GRAM[X.id].l)}</div></div><div class="card"><h2>Now say the words</h2><p class="sit">Tap a word, listen, and repeat it out loud.</p>${X.groups.map(g => `<h3>${T(g.label)}</h3><div class="chips wch">${g.words.map(word).join('')}</div>`).join('')}
        ${X.tongue ? `<h3>Zungenbrecher<span class="tr">Tongue twister</span></h3><div class="row twist">${sayBtn(X.tongue)}<b lang="de">${T(X.tongue)}</b></div>` : ''}</div>${exHTML({ id: X.id, title: '', instr: X.instr, items: X.items })}` },
      ...optOf(K.sprechen).map(slide)];
    L.filter(s => s.x && s.l === 'Dialogue').forEach(s => { s.l = 'Dialogue 2'; });
    el.innerHTML = secHead('sprechen', K) + slides('k' + K.n + '-speak', L); warmVox([...S.map(x => x.de), X.tongue || '', ...K.sprechen.filter(x => x.t === 'role').flatMap(x => x.model.map(l => l.t)), ...K.sprechen.filter(x => x.t === 'talk').map(x => x.model)]);
  },

  async notizen(K, el) {
    const nt = await getDoc('notes-k' + K.n), { s } = await cardPool(K.n);
    el.innerHTML = `<div class="noprint">${secHead('notizen', K)}</div><div class="page">` + sheetHTML(K) + `<div class="noprint"><h2>My notes</h2><p class="note">Your own notes from class. Saved automatically.</p>
      <textarea id="notes" style="min-height:300px" autocorrect="off" spellcheck="false" aria-label="Notes">${esc(nt.text || '')}</textarea>
      <h2>My words</h2><p class="note">Your own words go into your review.</p>
      <form id="addw" class="settings" style="margin-top:0;gap:8px"><input id="nwde" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="German, e.g. der Kochlöffel" required aria-label="German">
      <input id="nwen" autocomplete="off" autocapitalize="off" placeholder="English, e.g. wooden spoon" required aria-label="English"><button class="btn">Add word</button></form>
      <div class="vlist" style="margin-top:12px" id="mywords">${s.custom.map(v => vItem(v, s.c[v.id], true)).join('') || '<p class="note">No words of your own yet.</p>'}</div></div></div>`; fitTables();
    $('#notes').addEventListener('input', e => { nt.text = e.target.value; nt.at = Date.now(); save('notes-k' + K.n, 1500); });
    $('#addw').addEventListener('submit', async e => { e.preventDefault(); const de = $('#nwde').value.trim().replace(/\s+/g, ' '), en = $('#nwen').value.trim().replace(/\s+/g, ' '); if (!de || !en) return;
      if ([...s.custom, ...K.vocab].some(v => fold2(v.de) === fold2(de) || fold(v.de) === fold(de))) return toast(`You already have „${de}“ in this chapter.`);
      const v = { id: 'k' + K.n + '-u' + Date.now().toString(36), de, en, g: 'Meine Wörter' }; s.custom.push(v); s.c[v.id] = schedule(null, 2); s.c[v.id].d = ymd(); save('srs-k' + K.n);
      toast('Saved. It is in your review from today.'); await VIEWS.notizen(K, el); updateDueBadge(); });
    return { href: '#k' + K.n, label: 'Back to ' + (K.extra ? 'the overview' : KN(K.n)) };
  },

  async test(K, el) {
    const l = K.test.items.filter(x => x.s === 'l').length;
    el.innerHTML = `${secHead('test', K)}<div class="page">${l ? `<a class="rl life" href="${lifeOf(K.n)}">${l > 1 ? `${['', '', 'Two', 'Three', 'Four'][l] || l} questions are` : 'One question is'} about life in Germany. Read the short text first ${ic('right')}</a>` : ''}${exHTML({ id: K.test.id, title: '', items: K.test.items, noen: true })}</div>`;
  }
};
/* one page per chapter for the notebook: the important words and the grammar, nothing else */
const red = t => esc(t).replace(/\*([^*]+)\*/g, '<em>$1</em>');
/* a grammar lesson or a note, see chapters/gram.js for the line codes */
function lesson(txt) {
  let out = '', box = '', kind = '', fold = 0, L = []; const inl = t => red(t).replace(/\{([^}]+)\}/g, '<small lang="en">$1</small>'), cells = l => l.split('|').map(c => inl(c.trim().replace(/\},\s+/g, '} ')));
  const add = h => { if (box) box += h; else out += h; };
  const end = () => {
    if (!L.length) return; let h = '';
    if (kind === '|') h = `<div class="ntw"><table class="nt ltab${L.some(l => l[1] === '=') ? ' ls' : ''}">${L.map(l => l[1] === '!' ? `<tr>${cells(l.slice(2)).map(c => `<th>${c}</th>`).join('')}</tr>` : l[1] === '=' ? `<tr class="te"><td colspan="9"><small lang="en">${inl(l.slice(2).trim())}</small></td></tr>` : `<tr>${cells(l.slice(1)).map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
    else if (kind === '>') h = `<ul class="ne">${L.map(l => { const [de, en] = cells(l.slice(1)); return `<li><b lang="de">${de}</b> <span>${en || ''}</span></li>`; }).join('')}</ul>`;
    else if (kind === 'x') h = `<ul class="xy">${L.map(l => { const [no, yes, why] = cells(l.slice(1)); return `<li><s lang="de">${no}</s><b lang="de">${yes}</b>${why ? `<span>${why}</span>` : ''}</li>`; }).join('')}</ul>`;
    else if (kind === '-') h = `<ul class="lb">${L.map(l => `<li>${inl(l.slice(1).trim())}</li>`).join('')}</ul>`;
    /* a quick check: one tap, then the answer and the reason. No points */
    else if (kind === '?') h = `<div class="qc"><p class="kick">Quick check</p>${L.map(l => { const [q, o, why] = l.slice(1).split('|').map(x => x.trim()); return `<div class="qci"><p class="qq" lang="de">${inl(q).replace('___', '<i class="gp">\u00a0</i>')}</p><div class="row">${o.split(' / ').map(x => `<button class="chip" lang="de" data-act="qc"${/^\*.*\*$/.test(x) ? ' data-r="1"' : ''}>${esc(x.replace(/\*/g, ''))}</button>`).join('')}</div><p class="qw" role="status" hidden>${inl(why || '')}</p></div>`; }).join('')}</div>`;
    add(h); L = [];
  };
  const unbox = () => { if (box) { out += box + '</div>'; box = ''; } }, unfold = () => { if (fold) { out += '</div></details>'; fold = 0; } };
  for (let l of (txt || '').trim().split('\n')) {
    l = l.trim(); if (!l) continue; const a1 = l[0] === '~', from = a1 && l.match(/^~(\d+)/); if (a1) l = l.replace(/^~\d*\s*/, ''); // ~ from A1, ~4 from Kapitel 4
    if (!a1 && box) { end(); unbox(); } else if (a1 && !box) { end(); box = '<div class="a1k"><p class="kick">You know this from ' + (from ? 'Kapitel ' + from[1] : 'A1') + '</p>'; }
    const k = '|>-?'.includes(l[0]) ? l[0] : /^x /.test(l) ? 'x' : ''; if (!k || k !== kind || l[1] === '!') end(); kind = k;
    if (k) { L.push(l); continue; }
    if (l[0] === '+') { unfold(); out += `<details class="fold"><summary>${inl(l.slice(1).trim())}</summary><div>`; fold = 1; continue; }
    add(l[0] === '#' ? `<h3>${inl(l.slice(1).trim())}</h3>` : l[0] === '!' ? `<p class="nm">${inl(l.slice(1).trim())}</p>` : `<p>${inl(l)}</p>`);
  }
  end(); unbox(); unfold(); return out;
}
// what "+ Akk." and "+ Dat." behind a word mean, only if one of the words has it
function akkDat(ws) {
  const has = c => ws.some(v => v.de.includes('+ ' + c + '.')), t = [has('Akk') && '<b>+ Akk.</b> After it you say den, die, das.', has('Dat') && '<b>+ Dat.</b> After it you say dem, der, den.'].filter(Boolean);
  return t.length ? `<p class="note akd">${t.join('<br>')}</p>` : '';
}
const NOTE_W = {"1":"k1-011 k1-012 k1-037 k1-056 k1-057 k1-058 k1-054 k1-059 k1-060 k1-015 k1-017 k1-020 k1-031 k1-055 k1-066 k1-067 k1-068 k1-069 k1-025 k1-049 k1-052 k1-053","2":"k2-007 k2-006 k2-008 k2-009 k2-031 k2-017 k2-030 k2-042 k2-043 k2-046 k2-069 k2-026 k2-027 k2-066 k2-052 k2-053 k2-054 k2-055 k2-056 k2-057 k2-058 k2-024 k2-067 k2-068","3":"k3-002 k3-007 k3-015 k3-010 k3-031 k3-038 k3-042 k3-056 k3-057 k3-064 k3-021 k3-023 k3-030 k3-033 k3-065 k3-066 k3-051 k3-052 k3-053 k3-059 k3-063","4":"k4-004 k4-019 k4-032 k4-028 k4-026 k4-038 k4-043 k4-002 k4-005 k4-020 k4-021 k4-022 k4-025 k4-023 k4-017 k4-045 k4-046 k4-044 k4-052 k4-051 k4-053 k4-061 k4-064","5":"k5-001 k5-018 k5-020 k5-021 k5-024 k5-015 k5-028 k5-038 k5-042 k5-043 k5-044 k5-046 k5-019 k5-023 k5-036 k5-041 k5-045 k5-047 k5-056 k5-058 k5-059 k5-039","6":"k6-001 k6-006 k6-011 k6-018 k6-020 k6-021 k6-022 k6-023 k6-034 k6-046 k6-045 k6-009 k6-010 k6-024 k6-016 k6-013 k6-032 k6-036 k6-037 k6-050 k6-052 k6-053","7":"k7-001 k7-002 k7-009 k7-015 k7-033 k7-036 k7-044 k7-047 k7-030 k7-003 k7-004 k7-005 k7-006 k7-007 k7-010 k7-026 k7-032 k7-042 k7-054 k7-020 k7-021 k7-037 k7-027","8":"k8-005 k8-006 k8-020 k8-021 k8-025 k8-037 k8-040 k8-043 k8-044 k8-048 k8-047 k8-052 k8-022 k8-023 k8-017 k8-019 k8-035 k8-036 k8-039 k8-042 k8-051 k8-041 k8-030 k8-033","9":"k9-023 k9-001 k9-002 k9-003 k9-006 k9-007 k9-009 k9-012 k9-015 k9-028 k9-039 k9-016 k9-021 k9-024 k9-026 k9-031 k9-036 k9-051 k9-022 k9-029 k9-030 k9-046 k9-047 k9-049","10":"k10-002 k10-005 k10-016 k10-021 k10-022 k10-023 k10-027 k10-040 k10-041 k10-044 k10-048 k10-039 k10-003 k10-043 k10-038 k10-026 k10-050 k10-012 k10-013 k10-017 k10-045 k10-046 k10-047","11":"k11-013 k11-015 k11-017 k11-020 k11-023 k11-025 k11-043 k11-002 k11-004 k11-005 k11-009 k11-022 k11-024 k11-029 k11-041 k11-032 k11-038 k11-039 k11-049 k11-008 k11-027 k11-046","12":"k12-003 k12-007 k12-009 k12-036 k12-037 k12-039 k12-044 k12-012 k12-018 k12-019 k12-020 k12-021 k12-022 k12-024 k12-025 k12-026 k12-033 k12-041 k12-004 k12-006 k12-014 k12-029 k12-040 k12-032","13":"k13-001 k13-002 k13-004 k13-007 k13-024 k13-025 k13-030 k13-035 k13-047 k13-064 k13-067 k13-076 k13-077 k13-078 k13-092 k13-005 k13-006 k13-026 k13-036 k13-037 k13-048 k13-066 k13-065 k13-079 k13-027","21":"k21-001 k21-002 k21-013 k21-014 k21-015 k21-016 k21-017 k21-018 k21-031 k21-039 k21-052 k21-055 k21-003 k21-004 k21-005 k21-008 k21-037 k21-038 k21-041 k21-044 k21-045 k21-053 k21-054 k21-006","22":"k22-002 k22-003 k22-005 k22-006 k22-011 k22-020 k22-035 k22-036 k22-044 k22-046 k22-047 k22-051 k22-007 k22-008 k22-009 k22-010 k22-021 k22-022 k22-032 k22-034 k22-045 k22-048 k22-024 k22-059 k22-060","23":"k23-001 k23-002 k23-003 k23-007 k23-008 k23-011 k23-018 k23-019 k23-030 k23-032 k23-045 k23-059 k23-006 k23-010 k23-024 k23-033 k23-035 k23-037 k23-049 k23-050 k23-046 k23-055 k23-057 k23-058","24":"k24-001 k24-002 k24-004 k24-005 k24-010 k24-011 k24-012 k24-019 k24-021 k24-026 k24-027 k24-045 k24-047 k24-009 k24-023 k24-029 k24-048 k24-052 k24-053 k24-006 k24-024 k24-025 k24-049 k24-050","25":"k25-002 k25-003 k25-004 k25-005 k25-006 k25-007 k25-021 k25-024 k25-025 k25-043 k25-063 k25-009 k25-010 k25-011 k25-023 k25-026 k25-027 k25-028 k25-054 k25-062 k25-066 k25-067 k25-008 k25-064","26":"k26-001 k26-002 k26-004 k26-006 k26-009 k26-024 k26-025 k26-037 k26-046 k26-047 k26-059 k26-003 k26-005 k26-012 k26-021 k26-045 k26-048 k26-049 k26-050 k26-019 k26-023 k26-007 k26-031 k26-043","27":"k27-001 k27-002 k27-007 k27-020 k27-021 k27-029 k27-039 k27-009 k27-011 k27-024 k27-025 k27-026 k27-027 k27-028 k27-036 k27-043 k27-044 k27-003 k27-004 k27-038 k27-052 k27-051 k27-062 k27-063 k27-064","28":"k28-001 k28-002 k28-004 k28-006 k28-007 k28-016 k28-028 k28-036 k28-037 k28-051 k28-055 k28-018 k28-019 k28-020 k28-029 k28-032 k28-034 k28-046 k28-048 k28-050 k28-052 k28-054 k28-013 k28-015 k28-049","29":"k29-002 k29-005 k29-010 k29-018 k29-020 k29-023 k29-024 k29-033 k29-038 k29-039 k29-041 k29-042 k29-004 k29-006 k29-019 k29-027 k29-036 k29-037 k29-048 k29-049 k29-050 k29-051 k29-052 k29-056 k29-058","30":"k30-004 k30-007 k30-008 k30-009 k30-010 k30-011 k30-017 k30-021 k30-028 k30-037 k30-039 k30-042 k30-048 k30-049 k30-052 k30-053 k30-005 k30-006 k30-012 k30-020 k30-036 k30-050 k30-057 k30-058 k30-062","31":"k31-001 k31-002 k31-003 k31-004 k31-006 k31-008 k31-009 k31-022 k31-023 k31-024 k31-025 k31-027 k31-028 k31-045 k31-052 k31-011 k31-021 k31-030 k31-041 k31-054 k31-029 k31-036 k31-037 k31-043","32":"k32-002 k32-005 k32-009 k32-010 k32-012 k32-014 k32-024 k32-035 k32-037 k32-039 k32-040 k32-041 k32-006 k32-007 k32-008 k32-011 k32-015 k32-028 k32-049 k32-056 k32-022 k32-023 k32-029 k32-054 k32-055"}; /* made by pipeline/notes.js */
function sheetHTML(K) {
  const nouns = v => /^(der|die|das)\s/.test(v.de), W = { n: [], v: [], x: [] }; const pick = new Set((NOTE_W[K.n] || '').split(' ')); coreOf(K).filter(v => pick.has(v.id)).forEach(v => W[nouns(v) ? 'n' : v.f ? 'v' : 'x'].push(v)); const ord = v => ['der', 'die', 'das'].indexOf(v.de.split(' ')[0]); W.n.sort((a, b) => ord(a) - ord(b));
  const pl = v => shy(esc(v.pl || '')), tab = (h, rows) => `<div class="ntw"><table class="nt nw c${h.length}"><tr>${h.map(x => `<th>${x}</th>`).join('')}</tr>${rows.join('')}</table></div>`;
  return `<article class="sheet" id="sheet">
    <header class="shead"><div><p class="kick">${KN(K.n)}</p><h2>${esc(K.title)}<small>${esc(K.en)}</small></h2></div><button class="btn sm noprint" data-act="print">${ic('note')} Print</button></header>
    <section><h3><span class="sn">1</span> Wortschatz <small>words</small></h3>
      ${W.n.length ? `<h4>Nomen <small>nouns</small></h4>${tab(['Nomen', 'Plural', 'English'], W.n.map(v => `<tr><td><b>${shy(deHTML(v.de))}</b>${v.n ? `<small>den, dem ${esc(v.n)}</small>` : ''}</td><td>${v.pl ? `<i class="lab">Plural: </i>${pl(v)}` : ''}</td><td>${esc(v.en)}</td></tr>`))}` : ''}
      ${W.v.length ? `<h4>Verben <small>verbs</small></h4>${tab(['Verb', 'Past (Perfekt)', 'English'], W.v.map(v => `<tr><td><b>${esc(v.de)}</b></td><td>${wForms(v).map(([l, t]) => l === 'Present' ? `<span class="pr"><i class="lab">Present: </i>${esc(t)}</span>` : `<span class="pa"><i class="lab${l === 'In texts' ? ' it' : ''}">${l}: </i>${esc(t)}</span>`).reverse().join('')}</td><td>${esc(v.en)}</td></tr>`))}` : ''}
      ${W.x.length ? `<h4>Andere Wörter <small>other words</small></h4>${tab(['Deutsch', 'English'], W.x.map(v => `<tr><td><b>${esc(v.de)}</b></td><td>${esc(v.en)}</td></tr>`))}` : ''}${akkDat([...W.v, ...W.x])}<p class="note noprint">These are the most important words. <a href="#k${K.n}-woerter">All words of the chapter</a></p>
    </section>
    <section><h3><span class="sn">2</span> Grammatik <small>grammar</small></h3>
      ${K.grammar.map((g, i) => `<div class="gn les"><h4>${i + 1}. ${esc(g.title)}${EN[g.title] ? `<small>${esc(EN[g.title])}</small>` : ''}</h4>${lesson((window.GRAM[g.id] || {}).n)}</div>`).join('')}
    </section>
  </article>`;
}
function vItem(v, st, own, cls = '') {
  const lvl = !st ? 'new' : st.i >= 21 ? 'known' : st.i >= 7 ? 'good' : 'learning';
  const more = [esc(formText(v)), v.ex ? `<i>${T(v.ex)}</i>` : ''].filter(Boolean).join('<br>');
  return `<div class="vi ${cls}" data-k="${esc(v.de + ' ' + v.en)}" data-act="vopen">${sayW(v.de)}<div class="w">${deHTML(v.de)}</div><span class="e">${esc(v.en)}</span><span class="st ${lvl}" title="${lvl}"></span>${more ? `<div class="x">${more}</div>` : ''}${own ? `<button class="bx wx" data-act="wdel" data-id="${esc(v.id)}" aria-label="Delete this word">×</button>` : ''}</div>`;
}

/* ---- speaking alone: record yourself, or let the page play your partner ---- */
let recOn = null;
async function recordInto(b) {
  if (recOn) { if (recOn.stop) recOn.stop(); return; } recOn = {};
  const out = b.nextElementSibling, label = b.innerHTML; stopSpeak(); let st;
  try { st = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { recOn = null; toast('Allow the microphone to record yourself.'); return; }
  const mr = new MediaRecorder(st), parts = []; let left = +b.dataset.max; recOn = mr;
  const show = () => { b.innerHTML = `Stop · ${left} s`; }; show(); b.classList.add('live');
  const tm = setInterval(() => { if (--left <= 0 || !b.isConnected) mr.stop(); else show(); lastAct = Date.now(); }, 1000);
  mr.ondataavailable = e => parts.push(e.data);
  mr.onstop = () => { clearInterval(tm); recOn = null; st.getTracks().forEach(t => t.stop()); b.innerHTML = label; b.classList.remove('live'); const au = document.createElement('audio'); au.controls = true; au.src = URL.createObjectURL(new Blob(parts, { type: mr.mimeType })); out.replaceChildren(au); if (+b.dataset.max > 60) toast('Listen to yourself. What would you say better?'); };
  mr.start();
}
/* one short answer in a practice window: the first tap starts, the second one stops. then(url) gets the sound, '' when it was silent, null without a microphone.
   The sound stays on this device and is gone with the next answer */
let RC1 = null;
const oneOff = () => { if (RC1) { const o = RC1; RC1 = null; o.end(null); } };
async function recOne(b, then, sec = 25) {
  if (RC1) return RC1.stop(); stopSpeak(); let st = null, tm = 0, mr = null, over = false, got = false; const parts = [], label = b.innerHTML, at = Date.now();
  const end = v => { if (over) return; over = true; clearInterval(tm); if (st) st.getTracks().forEach(t => t.stop()); RC1 = null; if (b.isConnected) { b.innerHTML = label; b.classList.remove('live'); } if (v !== null) then(v); };
  const halt = () => { clearInterval(tm); if (mr.state === 'recording') mr.stop(); setTimeout(() => { if (!got) end(''); }, 1500); }; /* no sound comes back: never leave the button hanging */
  RC1 = { end, stop: () => { if (mr && Date.now() - at > 900) halt(); } }; const me = RC1;
  try { st = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { end(null); toast('Allow the microphone to record yourself. Without it, tap the button below.'); return; }
  if (RC1 !== me || !b.isConnected) { st.getTracks().forEach(t => t.stop()); return; }
  try { mr = new MediaRecorder(st); mr.start(); } catch (e) { end(null); toast('This browser cannot record. Tap the button below.'); return; } let left = sec; const show = () => { b.innerHTML = `<i class="rdot"></i> Stop <small>${left} s</small>`; }; show(); b.classList.add('live');
  tm = setInterval(() => { if (!b.isConnected) return end(null); if (--left <= 0) halt(); else show(); lastAct = Date.now(); }, 1000);
  mr.ondataavailable = e => parts.push(e.data);
  mr.onstop = async () => { got = true; clearInterval(tm); st.getTracks().forEach(t => t.stop()); if (over) return; const blob = new Blob(parts, { type: mr.mimeType }), l = await loudOf(blob); if (HOLD['~me']) URL.revokeObjectURL(HOLD['~me']); HOLD['~me'] = URL.createObjectURL(blob); end(l >= 0 && l < .006 ? '' : HOLD['~me']); };
}
/* was there a voice? The loudest part of the recording, 0 to 1; -1 when this browser cannot read its own recording */
async function loudOf(blob) {
  try { const C = window.OfflineAudioContext || window.webkitOfflineAudioContext, a = await new C(1, 44100, 44100).decodeAudioData(await blob.arrayBuffer()), x = a.getChannelData(0), w = Math.round(a.sampleRate * .1); let m = 0;
    for (let i = 0; i + w <= x.length; i += w) { let e = 0; for (let k = i; k < i + w; k += 4) e += x[k] * x[k]; m = Math.max(m, Math.sqrt(e * 4 / w)); } return m; } catch (e) { return -1; }
}
/* first you, then the example. The two buttons play one of them again */
async function playDuo(de, only) {
  stopSpeak(); const run = TTS.run; TTS.busy = true;
  for (const k of only ? [only] : ['me', 'ex']) { if (run !== TTS.run || !FC) return; const b = $(`.duo [data-k=${k}]`, FC.el); if (b) b.classList.add('playing');
    if (k === 'me') { const ok = await playKey('~me'); if (!ok && run === TTS.run && !only) { if (b) b.classList.remove('playing'); TTS.busy = false; return; } } else await speakOne(de, 0);
    if (b) b.classList.remove('playing'); if (run === TTS.run && !only) await sleep(300); }
  if (run === TTS.run) TTS.busy = false;
}
const duoHTML = (de, en) => `<div class="prog">First you, then the example</div><div class="face me"><div class="line2" lang="de">${esc(de)}</div>${en ? `<div class="note" lang="en">${esc(en)}</div>` : ''}<div class="duo"><button data-k="me">${ic('play')} You</button><button data-k="ex">${ic('play')} Example</button></div></div>${sttHTML()}`;
const silentHTML = en => `<div class="prog">Nothing to hear</div><div class="face me"><div class="en" lang="en">${esc(en)}</div><p class="note">Your recording is silent. Speak closer to the microphone and a little louder.</p></div>`;
function duoOn(de) { $$('.duo [data-k]', FC.el).forEach(b => b.onclick = () => playDuo(de, b.dataset.k)); sttOn(de); playDuo(de); }

/* extra, switched on by the learner: the phone writes what it hears. Always possible with the microphone key of the keyboard, on a computer also with the browser's own speech recognition */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition, byTouch = () => !matchMedia('(pointer:fine)').matches, ownSR = () => !!SR && !byTouch() && !navigator.standalone;
const sttOpen = () => { try { return localStorage.getItem('a2:stt') !== '0'; } catch (e) { return true; } };
const sttHTML = () => `<details class="fold stt"${sttOpen() ? ' open' : ''}><summary>Check: does the ${byTouch() ? 'phone' : 'computer'} understand you?</summary><p class="note">${ownSR() ? 'Tap the button and say the sentence again. Your browser sends the sound to its own speech service.' : 'Tap the field, then the microphone key on your German keyboard, and say the sentence again.'} It is only a help, not a mark: a ${byTouch() ? 'phone' : 'computer'} makes mistakes too.</p>${ownSR() ? `<button class="btn sm ghost" data-stt>${ic('mic')} Speak now</button>` : ''}<textarea class="gap" rows="2" lang="de" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="Here you see your words …" aria-label="What was understood"></textarea><div class="sttr" role="status"></div></details>`;
const EINS = 'null eins zwei drei vier fünf sechs sieben acht neun zehn elf zwölf dreizehn vierzehn fünfzehn sechzehn siebzehn achtzehn neunzehn'.split(' '), ZEHN = ', , zwanzig dreißig vierzig fünfzig sechzig siebzig achtzig neunzig'.split(' ');
const numWord = n => n < 20 ? EINS[n] : n < 100 ? (n % 10 ? (n % 10 === 1 ? 'ein' : EINS[n % 10]) + 'und' : '') + ZEHN[Math.floor(n / 10)] : String(n);
const heardKey = w => fold(w).replace(/[^a-z0-9]/g, '').replace(/^\d{1,2}$/, n => fold(numWord(+n))).replace(/^eine?$/, 'eins');
/* the words of the example that were understood, in their order */
function heardWords(de, said) {
  const W = de.split(/\s+/).filter(x => /[\wäöüß]/i.test(x)), a = W.map(heardKey), b = said.replace(/(\d)[.:](\d)/g, '$1 Uhr $2').split(/\s+/).map(heardKey).filter(Boolean), L = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const ok = new Set(); let i = 0, j = 0; while (i < a.length && j < b.length) { if (a[i] === b[j]) { ok.add(i); i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; }
  return { W, ok };
}
function sttOn(de) {
  const box = $('.stt', FC.el); if (!box) return; const ta = $('textarea', box), out = $('.sttr', box);
  const show = () => { const v = ta.value.trim(); if (!v) { out.innerHTML = ''; return; } const { W, ok } = heardWords(de, v); out.innerHTML = `<p lang="de">${W.map((w, i) => `<span class="${ok.has(i) ? 'y' : 'n'}">${esc(w)}</span>`).join(' ')}</p><p class="note">${ok.size === W.length ? 'Every word was understood. Great!' : `${ok.size} of ${W.length} words were understood. Say the marked words again, slowly and clearly.`}</p>`; };
  ta.addEventListener('input', show); ta.addEventListener('focus', () => stopSpeak());
  box.addEventListener('toggle', () => { try { localStorage.setItem('a2:stt', box.open ? '1' : '0'); } catch (e) { } });
  const b = $('[data-stt]', box); if (b) b.onclick = () => { stopSpeak(); const r = new SR(); r.lang = 'de-DE'; r.interimResults = false; b.classList.add('live'); const off = () => b.classList.remove('live'); r.onresult = e => { ta.value = [...e.results].map(x => x[0].transcript).join(' '); show(); }; r.onerror = e => { off(); toast(e.error === 'no-speech' ? 'I heard nothing. Try again.' : 'The browser could not listen. Type or dictate into the field.'); }; r.onend = off; try { r.start(); } catch (e) { off(); } };
}
/* a role play for the voice chat of ChatGPT or Claude: they play the other person */
function chatText(K, x) {
  const E = window.EN || {}, en = t => E[t] || t, r = o => [en(o.who).replace(/^Person [AB]:? ?/, ''), ...(o.tasks || []).map(en)].filter(Boolean).join(' / ');
  return `Let's do a role play in German. I am learning German, level ${LV}. I am Person A, you are Person B.\n\nThe scene: ${en(x.sit).replace(/[^.!?:]*swap roles[^.!?]*[.!?]/gi, '').trim()}\n\nPerson A (me): ${r(x.a)}\n\nPerson B (you): ${r(x.b)}\n\nRules:\n- Speak only German, with easy ${LV} words and short sentences.\n- Say only one or two sentences, then wait for my answer.\n- Do not correct me while we talk.\n- When I say "Stopp", or after about ten turns, stop the role play. Then tell me in simple English my three most important mistakes and the right German sentences.\n\nYou start.`;
}
const chatFold = x => `<details class="fold"><summary><span>Talk to ChatGPT or Claude<small>They play the other person and answer you in German</small></span></summary><ol class="how2"><li>Open one of them. The role play is already written in the text field. Send it.</li><li>Then tap the voice button next to the text field, and speak German.</li><li>Say “Stopp” at the end. You get your three most important mistakes.</li></ol><div class="row vch"><button class="btn sm" data-act="vchat" data-to="gpt" data-x="${esc(x.id)}">ChatGPT</button><button class="btn sm" data-act="vchat" data-to="claude" data-x="${esc(x.id)}">Claude</button><button class="btn sm ghost" data-act="vchat" data-to="copy" data-x="${esc(x.id)}">Copy the text</button></div><p class="note">You play A, they play B. You need a free account there, and it works best with their app on the phone.</p></details>`;
async function voiceChat(K, id, to) {
  const x = K && K.sprechen.find(x => x.id === id); if (!x) return; const t = chatText(K, x);
  if (to !== 'copy') open((to === 'claude' ? 'https://claude.ai/new?q=' : 'https://chatgpt.com/?q=') + encodeURIComponent(t), '_blank', 'noopener');
  try { await navigator.clipboard.writeText(t); toast(to === 'copy' ? 'Copied. Paste it into ChatGPT or Claude.' : 'The text is also copied. Paste it if the field is empty.'); } catch (e) { if (to === 'copy') toast('Copy failed.'); }
}
function startSolo(K, id) {
  const x = K.sprechen.find(x => x.id === id), who = [...new Set(x.model.map(l => l.s))]; let me = '', i = 0, said = 0;
  const F = openFocus('Practise alone');
  const pick = () => { F.prog(0, 1, ' '); F.step(`<div class="prog">${T(x.sit)}</div><div class="face"><div class="en">Who are you?</div><p class="note">The computer plays the ${who.length > 2 ? 'others' : 'other person'}.${REC ? ' You record your answers, then you hear yourself and the example: 10 XP. Without recording: 5 XP.' : ''}</p></div>`, who.map(w => `<button class="btn full" data-w="${esc(w)}">${esc(w)}${w === 'A' || w === 'B' ? ': ' + esc(x[w.toLowerCase()].who) : ''}</button>`).join('')); $$('[data-w]', FC.el).forEach(b => b.onclick = () => { me = b.dataset.w; i = 0; said = 0; turn(); }); };
  const turn = async () => {
    if (!FC) return; const l = x.model[i]; F.prog(i, x.model.length);
    if (!l) { const all = x.model.filter(l => l.s === me).length, xp = said && said * 2 >= all ? 10 : 5; addXP(xp); getDoc('prog-k' + CUR.n).then(p => { p.s = p.s || {}; if (!p.s[id]) { p.s[id] = true; save('prog-k' + CUR.n); refreshTabs(); pushBoard(); } }); F.prog(1, 1, ' '); F.step(doneCard('Gut gesprochen!', `${said ? `You recorded ${said} of ${all} answers. ` : ''}Now swap roles, and try it without looking at the example.`, xp), '<button class="btn full" id="sw">Swap roles</button><button class="btn ghost" data-act="fclose">Done</button>'); $('#sw').onclick = () => { me = who[(who.indexOf(me) + 1) % who.length]; i = 0; said = 0; turn(); }; return; }
    if (l.s !== me) { F.step(`<div class="prog">${esc(l.s)} says</div><div class="face"><div class="line2">${T(l.t)}</div>${sayBtn(l.t)}</div>`, '<button class="btn full" id="go">My turn</button>'); $('#go').onclick = () => { i++; turn(); }; $('#go').focus(); speakOne(l.t, 1); return; }
    const en = (window.EN || {})[l.t] || '', on = () => { i++; turn(); }, ask = en || 'Answer in your own words.'; let counted = false;
    const after = url => { if (!FC) return; if (url && !counted) { counted = true; said++; }
      F.step(url ? duoHTML(l.t, en) : silentHTML(ask), url ? '<button class="btn full" id="go">Continue</button><button class="btn ghost" id="rec">Record again</button>' : '<button class="btn full" id="rec">Record again</button><button class="btn ghost" id="go">Show an example</button>');
      $('#go').onclick = url ? on : show; $('#rec').onclick = e => recOne(e.currentTarget, after); if (url) { $('#go').focus(); duoOn(l.t); } };
    const show = () => { oneOff(); F.step(`<div class="prog">Listen and compare</div><div class="face me"><div class="line2" lang="de">${esc(l.t)}</div>${sayBtn(l.t)}${en ? `<div class="note" lang="en">${esc(en)}</div>` : ''}</div>`, '<button class="btn full" id="go">Continue</button>'); $('#go').onclick = on; $('#go').focus(); speakOne(l.t, 0); };
    F.step(`<div class="prog">Your turn, ${esc(me)}. Say it out loud</div><div class="face me"><div class="en" lang="en">${esc(ask)}</div></div>`, REC ? `<button class="btn full" id="rec">${ic('mic')} Record my answer</button><button class="btn ghost" id="go">Show an example</button>` : '<button class="btn full" id="go">Show an example</button>');
    $('#go').onclick = show; const r = $('#rec'); if (r) r.onclick = () => recOne(r, after); (r || $('#go')).focus();
  };
  pick();
}

/* ---- focus mode: practice takes the whole screen, nothing else to look at ---- */
let FC = null;
let stale = history.state && history.state.f ? location.hash : false; /* the browser's Back button closes a practice session first */
addEventListener('popstate', () => { if (helpBack) { helpBack = 0; return; } if (!$('#helpbox').hidden) { $('#helpbox').hidden = true; if (!FC || location.hash === FC.h) return; } if (FC && location.hash === FC.h) closeFocus(false, true); else if (stale !== false) { const same = location.hash === stale; stale = false; if (same) history.back(); } else if (!FC && history.state && (history.state.f || history.state.h)) history.back(); /* an old step of the help or a quiz: go past it */ });
function openFocus(label, onClose) {
  if (!(history.state && history.state.f)) history.pushState({ f: 1 }, '');
  closeFocus(true); stopSpeak();
  const d = document.createElement('div'); d.className = 'focus'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', label);
  d.innerHTML = `<div class="fhead"><button class="fx" data-act="fclose" aria-label="Close practice">×</button><div class="bar"><i style="width:0"></i></div><span class="fcount"></span></div><div class="fbody"></div><div class="ffoot"></div>`;
  document.body.appendChild(d); document.body.classList.add('focusing'); $('#umlauts').hidden = true;
  let drawn = 0; new MutationObserver(() => { drawn = Date.now(); }).observe($('.ffoot', d), { childList: true }); /* the second tap of a double tap must not hit the button that has just appeared */
  d.addEventListener('click', e => { if (e.isTrusted && e.target.closest('.ffoot,.qo,.arts') && Date.now() - drawn < 350) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
  const fit = () => { const v = window.visualViewport; if (v) { d.style.height = v.height + 'px'; d.style.top = v.offsetTop + 'px'; } };
  if (window.visualViewport) { visualViewport.addEventListener('resize', fit); visualViewport.addEventListener('scroll', fit); fit(); }
  stale = false; FC = { el: d, onClose, h: location.hash, off: () => { if (window.visualViewport) { visualViewport.removeEventListener('resize', fit); visualViewport.removeEventListener('scroll', fit); } } };
  return {
    prog(a, b, t) { $('.bar i', d).style.width = Math.round(a / Math.max(1, b) * 100) + '%'; $('.fcount', d).textContent = t || `${Math.min(a + 1, b)}/${b}`; },
    step(body, foot) { const f = $('.ffoot', d); f.className = 'ffoot'; f.innerHTML = foot || ''; const x = $('.fbody', d); x.innerHTML = `<div class="fc">${body}</div>`; x.scrollTop = 0; },
    say(ok, html, foot) { const f = $('.ffoot', d); f.className = 'ffoot ' + (ok ? 'ok' : 'bad'); f.innerHTML = `<div class="fmsg">${html}</div>${foot}`; }
  };
}
function closeFocus(silent, back) { if (!FC) return; const f = FC; oneOff(); stale = back ? false : f.h; FC = null; f.off(); f.el.remove(); document.body.classList.remove('focusing'); stopSpeak(); if (!silent && f.onClose) f.onClose(); }
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && $('.finmodal')) { const x = $$('.finmodal [data-act=finclose]').pop(); if (x) x.click(); return; }
  if (e.key === 'Escape' && FC && $('#helpbox').hidden) closeFocus();
  if (e.key !== 'Tab') return; const box = $('.finmodal') || (FC && $('#helpbox').hidden ? FC.el : null); if (!box) return; /* Tab stays inside the open window */
  const f = $$('button,a[href],input', box).filter(x => !x.disabled && x.offsetParent && x.tabIndex >= 0); if (!f.length) return; const a = f[0], z = f[f.length - 1], on = document.activeElement;
  if (!box.contains(on) || (e.shiftKey ? on === a : on === z)) { e.preventDefault(); (e.shiftKey ? z : a).focus(); }
});
const UML = '<div class="uml">' + ['ä', 'ö', 'ü', 'ß'].map(c => `<button type="button" data-ch="${c}" tabindex="-1">${c}</button>`).join('') + '</div>';
const doneCard = (big, text, xp) => `<div class="face done"><div class="tick">${ic('check')}</div><div class="de">${big}</div><p>${text}</p>${xp ? `<span class="xpb">+${xp} XP</span>` : ''}</div>`;
/* one typed question: shows the field, grades it, explains, then goes on */
function askTyped(F, o) {
  F.step(`<div class="prog">${o.top}</div><div class="face"><div class="en">${o.ask}</div>${o.sub ? `<div class="note">${o.sub}</div>` : ''}<input id="fin" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="German">${UML}<div id="fhint" class="note" role="status"></div></div>`,
    `<button class="btn full" id="fchk">Check</button>${o.skip === false ? '' : '<button class="btn ghost" id="fno">I don\'t know</button>'}`);
  const inp = $('#fin'); inp.focus(); let closed = false;
  const check = skip => {
    if (closed) return; if (!skip && !inp.value.trim()) { inp.focus(); return; }
    const g = skip ? { r: 0, msg: '' } : o.grade(inp.value);
    if (g.alt) { $('#fhint').textContent = synHint(g.alt, o.v); inp.select(); return; }
    closed = true; if (o.seen) o.seen(g.r); inp.disabled = true; inp.classList.add(g.r ? 'good' : 'no', g.r ? 'pulse' : 'shake'); $('.uml', FC.el).hidden = true; $('#fhint').textContent = '';
    if (o.speak) sayForm(o.speak);
    F.say(g.r, `<b>${g.r === 2 ? 'Richtig!' : g.r ? 'Right' : skip ? 'Here it is' : 'Not quite'}</b> <span class="big">${o.answer}</span>${g.msg ? `<p>${esc(g.msg)}</p>` : ''}${o.more ? `<p>${o.more}</p>` : ''}`,
      `<button class="btn full" id="fgo">Continue</button>${!g.r && !skip ? '<button class="btn ghost" id="fover">I was right</button>' : g.r === 2 && o.easy ? '<button class="btn ghost" id="feasy">Too easy</button>' : ''}`);
    $('#fgo').onclick = () => o.done(g.r); $('#fgo').focus();
    if ($('#fover')) $('#fover').onclick = () => o.done(2);
    if ($('#feasy')) $('#feasy').onclick = () => o.done(3);
  };
  $('#fchk').onclick = () => check(false); if ($('#fno')) $('#fno').onclick = () => check(true);
  inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); check(false); } };
}

/* ---- Hören: the list for the book, films, own questions ---- */
const BOOKN = { KB: ['Kursbuch', 'course book'], AB: ['Arbeitsbuch', 'workbook'] };
const noNr = t => t.replace(/(Hören|Listening) \d: /g, '');
const bookOn = (r, p) => r.ids.every(id => (p.bd || {})[id]);
const bookVal = (K, p) => { const R = (window.BUCH[K.n] || []).filter(r => !r.x); return R.length ? R.filter(r => bookOn(r, p)).length / R.length : 0; };
const playChips = pl => pl ? `<div class="chips pch">${pl.map(([n, u]) => `<a class="chip" href="${esc(u)}" target="_blank" rel="noopener">${ic('play')} ${esc(n)}</a>`).join('')}</div>` : '';
/* one group of exercises: tap a row to tick it */
function bookRows(K, p, b, x) {
  const R = window.BUCH[K.n], I = R.map((r, i) => i).filter(i => R[i].b === b && R[i].x === x), n = I.filter(i => bookOn(R[i], p)).length;
  return I.length ? `<div class="wles"><div class="wlh"><h2 lang="de">${BOOKN[b][0]}<small lang="en">${BOOKN[b][1]}</small></h2><span class="wn">${n}/${I.length}</span></div><div class="wrows">${I.map(i => { const r = R[i], on = bookOn(r, p);
    return `<label class="wr bt${on ? ' known' : ''}${r.tr ? '' : ' nt0'}">${r.tr ? `<span class="tno"><small>Track</small><b>${esc(r.tr)}</b></span>` : ''}<span class="st1"><b lang="de">${esc(r.ex)}</b><span lang="de">${esc(r.t)}</span><span class="tr">${esc(r.en)}</span></span><input type="checkbox" data-act="bt" data-i="${i}"${on ? ' checked' : ''}><i class="wtk">${ic('tick')}</i></label>${playChips(r.play)}`; }).join('')}</div></div>` : '';
}
/* asked once, the first time somebody opens Hören */
const bookAsk = `<div class="card bask"><h2>Do you have the book?</h2><p class="sit">The <b>old Netzwerk A2</b> from Klett (not “Netzwerk neu”): Kursbuch and Arbeitsbuch.</p><div class="bk2"><button class="btn teal" data-act="book" data-v="1">Yes, I have the book</button><button class="btn ghost" data-act="book" data-v="0">No, I don’t have it</button></div><p class="note"><b>With the book:</b> here you see which tracks to play. <b>Without it:</b> you listen to our own dialogues on this page. You can change this at any time.</p></div>`;
function bookHTML(K, p) {
  const own = p.ba || [], tx = window.KLETT.text, no = K.n < 7 ? 1 : 2, nr = !!window.BUCH[K.n][0].tr, ab = window.BUCH[K.n].some(r => !r.x && r.b === 'AB');
  return `<div class="card"><h2>Listen with your Netzwerk book</h2><ol class="how2"><li><b>Play the track.</b> It is on the CD in your book, or free <a href="https://www.klett-sprachen.de/netzwerk/r-1/187#reiter=mediathek&niveau=A2" target="_blank" rel="noopener">from Klett</a> with the code on page 2 of the book.${nr ? '' : ' The track number is printed next to the exercise, beside the small CD symbol.'}${window.BUCH[K.n].some(r => r.play) ? ' In this chapter some tracks also play here: tap the small buttons.' : ''}</li><li><b>Do the exercise in the book.</b> Listen twice: first only for the topic, then for the answers.</li><li><b>Tick it here.</b> You get 15 XP.</li></ol>
    <details class="fold"><summary>Too fast? Read along</summary><p>Klett has the text of every track, free as a PDF: <a href="${esc(tx['KB' + no])}" target="_blank" rel="noopener">Kursbuch</a> and <a href="${esc(tx['AB' + no])}" target="_blank" rel="noopener">Arbeitsbuch</a>, Kapitel ${K.n}. Listen first, then read along, then listen once more without the text.</p></details><p class="note nob">No book? <button class="lnk" data-act="book" data-v="0">I don’t have the book</button></p></div>
  <div class="card">${bookRows(K, p, 'KB', false)}</div>${ab ? `<div class="card">${bookRows(K, p, 'AB', false)}</div>` : ''}
  <details class="fold card"><summary><span>More tracks<small>Workbook and pronunciation. Only if you have time</small></span></summary>${bookRows(K, p, 'KB', true)}${bookRows(K, p, 'AB', true)}${own.length ? `<p class="kick">Your own tracks</p><ul class="blist">${own.map(x => `<li class="${(p.bd || {})[x.id] ? 'done' : ''}"><label><input type="checkbox" data-act="bown" data-id="${esc(x.id)}" ${(p.bd || {})[x.id] ? 'checked' : ''}><span class="bt"><b>${trk(x.t)}</b>${x.note ? `<small>${esc(x.note)}</small>` : ''}</span></label><button class="bx" data-act="bdel" data-id="${esc(x.id)}" aria-label="Remove">×</button></li>`).join('')}</ul>` : ''}</details>${goalCard(K, p)}`;
}
/* the four things you should understand after the chapter */
const needLink = k => !window.NEED ? '' : `<button class="topic xneed" data-act="xneed" data-i="${k === 'h' ? 0 : 1}"><span class="tn">${LV}</span><span class="t"><b>What the exam wants in ${k === 'h' ? 'Hören' : 'Sprechen'}</b><small>All parts, example sentences and a checklist</small></span>${ic('right')}</button>`;
const goalCard = (K, p) => `<div class="card zcard"><h2>Do you understand this now?</h2><p class="sit">Imagine somebody says it to you. Tick what you understand.</p><div class="can">${window.ZIEL[K.n].h.map(([t, de], i) => `<label><input type="checkbox" data-z="h${i}" ${(p.z || {})['h' + i] ? 'checked' : ''}><span><b>${cap(t)}</b><span class="zx">${T(de)}</span></span></label>`).join('')}</div></div>${needLink('h')}`;
const hoerWords = h => { const w = (window.HOERW || {})[h.id]; return w ? `<p class="kick">Know these words first. Tap to hear them.</p><div class="hw">${w.map(([d, e]) => hasRec(d) ? `<button data-act="sayw" data-w="${esc(d)}" aria-label="Listen: ${esc(d)}"><b lang="de">${shy(deHTML(d))}</b><small>${esc(e)}</small></button>` : `<span><b lang="de">${shy(deHTML(d))}</b><small>${esc(e)}</small></span>`).join('')}</div>` : ''; };
const hoerSet = h => exHTML({ id: h.id, title: '', instr: h.instr || 'Richtig oder falsch? Oder wähle die richtige Antwort.', items: h.items, quiet: true, easy: true });
const trackFold = (K, h) => `<details class="fold"><summary><span>${noNr(T(h.title))}<small>${BOOKN[h.buch.b][0]}, ${trk(h.buch.t)}</small></span></summary><p class="sit">${T(h.sit)}</p>${hoerWords(h)}${playChips(window.KLETT.play[h.id])}${hoerSet(h)}</details>`;
const diktatHTML = K => exHTML({ id: K.diktat.id, title: '', instr: '', items: K.diktat.s.map(s => ({ t: 'dik', s })) });
const watchHow = '<ol class="how2"><li>First time: just watch. Who is there, and what happens?</li><li>Second time: turn on the German subtitles.</li><li>Say two or three German sentences about it.</li></ol>';
async function videoHTML(K) {
  const V = [...(K.dw || []).map((d, i) => { const [a, b] = d.t.split(', '); return { g: `k${K.n}-dw${i}`, id: d.id, s: a, t: b, min: 2, c: 'DW Deutsch lernen', l: d.l }; }), ...window.VIDEO[K.n].map(v => ({ ...v, g: `k${K.n}-${v.id}` }))];
  return `<div class="card"><h2>Watch and understand</h2>${watchHow}${(await Promise.all(V.map(async v => await watchHTML(K, { id: v.g, vid: v }, v.s, v.c) + (v.l ? `<p class="dwl"><a href="${esc(v.l)}" target="_blank" rel="noopener">Exercises and text for this film ${ic('right')}</a></p>` : '')))).join('')}</div><a class="topic xneed" href="#podcasts"><span class="tn">${ic('head')}</span><span class="t"><b>Podcasts and videos</b><small>What else helps you to understand more</small></span>${ic('right')}</a>`;
}
/* our own short pieces: like the exam, or if you have no book here */
const moreEn = h => (h.en || EN[h.title] || '').replace(/^(Listening \d+|Exam practice): /, '').replace(/^./, c => c.toUpperCase());
function moreSlide(K) {
  const own = talksOf(K); if (!own.length) return [];
  return [{ l: 'More to listen', x: 1, d: p => ownVal(K, p) >= 1, h: `<p class="xnote"><span class="optb">Extra</span> ${K.extra ? 'Good practice for the exam.' : 'Good practice for the exam, or if you have no book here.'}</p>${own.map(h => `<details class="fold tkf"><summary><span><span lang="de">${esc(noNr(h.title))}</span><small>${esc(moreEn(h))}${h.kind ? ' · ' + esc(h.kind) : ''}</small></span></summary>${talkHTML({ id: h.id, title: noNr(h.title), en: moreEn(h), sit: T(h.sit), lines: h.lines.map(l => Array.isArray(l) ? l : [l.s, l.t, EN[l.t]]) })}${exHTML({ id: h.id, title: '', instr: '', items: h.items, quiet: true, easy: true })}<p class="note">Done? Now read it out loud together. Each of you takes a role.</p></details>`).join('')}` }];
}
/* B1 (and A2 for people without the book): our story, two or three listening texts like in the exam, the Diktat, and films as an extra */
async function ownSlides(K, p) {
  const back = NOBOOK && !isB1 && !K.extra ? '<p class="note nob">You learn without the book. <button class="lnk" data-act="book" data-v="1">I have the book now</button></p>' : '';
  return [...talksOf(K).map((h, i) => ({ l: 'Listening ' + (i + 1), q: 1, d: exDone(h.id), h: talkHTML({ id: h.id, title: noNr(h.title), en: isB1 ? EN[h.title] : moreEn(h), kick: h.kind || 'A conversation', sit: T(h.sit), lines: h.lines.map(l => Array.isArray(l) ? l : [l.s, l.t, EN[l.t]]) }) + `<div class="tkq">${exHTML({ id: h.id, title: '', instr: '', items: h.items, quiet: true, easy: true })}</div>${i ? '' : back}` })),
    { l: 'Diktat', q: 1, d: exDone(K.diktat.id), h: `<div class="card"><h2>Diktat</h2><p class="sit">Listen and write the sentence. Punctuation does not matter, words and umlauts do.${hasVox(K.diktat.s[0]) ? '' : ' (Computer voice.)'}</p></div>${diktatHTML(K)}${goalCard(K, p)}` },
    ...((window.VIDEO[K.n] || []).length ? [{ l: 'Videos', x: 1, h: optHead() + await videoHTML(K) }] : [])];
}
/* the extra chapter has no book: films with questions */
async function filmSlides(K, p) {
  const one = async h => ({ l: h.title, x: !!h.opt, q: 1, d: exDone(h.id), h: `${blockStart(h)}<div class="card"><h2>${T(h.title)}</h2><p class="sit">${T(h.sit)}</p>${hoerWords(h)}${await watchHTML(K, { id: h.id, vid: h.yt }, 'Watch, then answer', h.yt.c)}</div>${hoerSet(h)}` });
  return [...await Promise.all(req(K.hoeren).map(one)), { l: 'Diktat', q: 1, d: exDone(K.diktat.id), h: `<div class="card"><h2>Diktat</h2><p class="sit">Listen and write the sentence. Punctuation does not matter, words and umlauts do.${hasVox(K.diktat.s[0]) ? '' : ' (Computer voice.)'}</p></div>${diktatHTML(K)}${goalCard(K, p)}` },
    ...moreSlide(K), ...await Promise.all(optOf(K.hoeren).map(one)), { l: 'More videos', x: 1, h: optHead() + await videoHTML(K) }];
}

/* ---- Sprechen: the sentences of a chapter, first the four you must know ---- */
function sayList(K) {
  const E = window.EN || {}, top = window.ZIEL[K.n].s.map(([t, de], i) => ({ k: 's' + i, top: cap(t), de, en: E[de] || '' })), sh = K.sprechen.find(x => x.t === 'shadow');
  return [...top, ...sh.lines.map((de, i) => ({ k: 'l' + i, de, en: E[de] || '' })).filter(x => !top.some(y => y.de === x.de))];
}
/* all sentences ticked, or practised without looking: this step is done */
async function sayDone(K) {
  const p = await getDoc('prog-k' + K.n), sh = K.sprechen.find(x => x.t === 'shadow'), first = !(p.s || {})[sh.id];
  if (first) { p.s = p.s || {}; p.s[sh.id] = true; addXP(10); save('prog-k' + K.n); pushBoard(); refreshTabs(); } return first;
}
/* English on the screen, you say the German sentence; what was hard comes back at the end */
/* the points ticked while speaking stay on this device */
const tkKey = () => 'a2:' + A.uid + ':tk:' + CUR.n, tkId = b => { const c = b.closest('.slide'); return (c ? c.dataset.s : '') + ':' + $$('.tk li', c || document).indexOf(b); };
function tkSave(b) { try { const o = JSON.parse(localStorage.getItem(tkKey()) || '{}'); if (b.classList.contains('ok')) o[tkId(b)] = 1; else delete o[tkId(b)]; localStorage.setItem(tkKey(), JSON.stringify(o)); } catch (e) { } }
function tkLoad() { try { const o = JSON.parse(localStorage.getItem(tkKey()) || '{}'); $$('.slide .tk li').forEach(b => { if (o[tkId(b)]) b.classList.add('ok'); }); } catch (e) { } }
function startSay(K) {
  const all = shuffle(sayList(K)), q = [...all]; let ok = 0;
  const F = openFocus('Say it without looking', async () => { if ($('.s-sprechen')) { const end = A.sl && A.sl.end; await VIEWS.sprechen(K, $('#sec')); await startSlides(end); } });
  const next = () => {
    if (!FC) return; const x = q[0]; if (!x) return end(); F.prog(ok, all.length, `${q.length} to go`);
    const en = x.en || x.top, foot = '<button class="btn full" id="yes">I said it</button><button class="btn ghost" id="no">Not yet</button>';
    const rate = () => { $('#yes').onclick = async () => { ok++; q.shift(); const p = await getDoc('prog-k' + K.n); p.z = p.z || {}; if (!p.z[x.k]) { p.z[x.k] = true; save('prog-k' + K.n); } next(); };
      $('#no').onclick = () => { q.push(q.shift()); next(); }; $('#yes').focus(); };
    const show = () => { oneOff(); F.step(`<div class="prog">Listen and compare</div><div class="face me"><div class="line2" lang="de">${esc(x.de)}</div>${sayBtn(x.de)}<div class="note" lang="en">${esc(en)}</div></div>`, foot); rate(); speakOne(x.de, 0); };
    const after = url => { if (!FC) return; if (url) { F.step(duoHTML(x.de, en), foot); rate(); duoOn(x.de); return; } F.step(silentHTML(en), '<button class="btn full" id="rec">Record again</button><button class="btn ghost" id="go">Show the sentence</button>'); $('#rec').onclick = e => recOne(e.currentTarget, after); $('#go').onclick = show; };
    F.step(`<div class="prog">Say it in German, out loud</div><div class="face me"><div class="en" lang="en">${esc(en)}</div></div>`, REC ? `<button class="btn full" id="rec">${ic('mic')} Record</button><button class="btn ghost" id="go">Show the sentence</button>` : '<button class="btn full" id="go">Show the sentence</button>');
    $('#go').onclick = show; const r = $('#rec'); if (r) r.onclick = () => recOne(r, after); (r || $('#go')).focus();
  };
  const end = async () => { const first = await sayDone(K); F.prog(1, 1, ' '); F.step(doneCard('Gut gesprochen!', `You said all ${all.length} sentences without looking.`, first ? 10 : 0), '<button class="btn full" data-act="fclose">Done</button><button class="btn ghost" data-act="saygo">Once more</button>'); };
  next();
}
/* ---- the important words as small lessons ---- */
const GEN = { 'In der Natur': 'In nature', 'Küche und Kochen': 'Kitchen and cooking', 'Geschmack': 'Taste', 'Essgewohnheiten': 'Eating habits', 'Im Restaurant': 'At the restaurant', 'Gefühle': 'Feelings', 'Mehr Wörter': 'More words', 'Kleine Wörter': 'Little words', 'Familie': 'Family', 'Familie und Liebe': 'Family and love', 'Aussehen und Charakter': 'Looks and character', 'Körper und Gesundheit': 'Body and health', 'Geld und Kaufen': 'Money and shopping', 'Lernen und Arbeiten': 'Learning and working', 'Gute Entscheidungen': 'Good decisions', 'Beim Arzt': 'At the doctor’s', 'Der Körper': 'The body', 'In der Apotheke': 'At the pharmacy', 'Kleidung kaufen': 'Buying clothes', 'Im Hotel': 'At the hotel', 'Das Wetter': 'The weather', 'Umwelt': 'The environment', 'Post und Amt': 'Post and offices', 'Schule': 'School', 'Fächer': 'School subjects', 'Im Zimmer': 'In the room', 'Positionsverben': 'Verbs of position', 'Neu in der Stadt': 'New in town', 'Medien und Geräte': 'Media and devices', 'Mit Medien': 'Using media', 'Film und Kino': 'Film and cinema', 'Meinung und Vergleich': 'Opinions and comparing', 'Feste und Ereignisse': 'Celebrations and events', 'Einladen und Danken': 'Inviting and thanking', 'Reaktionen': 'Reactions', 'Berufe': 'Jobs', 'Arbeit': 'Work', 'Mit der Bahn': 'By train', 'Am Telefon': 'On the phone', 'Bus und Bahn': 'Bus and train', 'Mit dem Auto': 'By car', 'Der Weg': 'Finding the way', 'Rad und Reise': 'Cycling and travel', 'Lernen': 'Learning', 'Prüfung': 'Exams', 'Rat und Hilfe': 'Advice and help', 'Arbeitsalltag': 'Everyday work', 'Präsentation': 'Giving a talk', 'Jung und Alt': 'Young and old', 'Sport': 'Sport', 'Fans und Spiele': 'Fans and matches', 'Sich verabreden': 'Arranging to meet', 'Ausflug': 'A day trip', 'Haus und Wohnung': 'House and flat', 'Umzug': 'Moving house', 'Nachbarn und Konflikte': 'Neighbours and conflicts', 'Tiere': 'Animals', 'Erzählen': 'Telling a story', 'Musik': 'Music', 'Konzertkarten': 'Concert tickets', 'Bühne und Film': 'Stage and film', 'Zeitung': 'Newspaper', 'Kunst und Bilder': 'Art and pictures', 'Wer und was': 'Who and what', 'Zeit': 'Time', 'Lebensphasen': 'Stages of life', 'Wünsche': 'Wishes', 'Verben mit Präposition': 'Verbs with a preposition', 'Zusammen planen': 'Planning together', 'Sprichwörter': 'Proverbs', 'Feste und Bräuche': 'Celebrations and customs', 'Benehmen': 'Manners', 'du oder Sie': 'du or Sie (informal or formal)', 'Kulturen und Klischees': 'Cultures and clichés', 'Ziele und Verbinden': 'Goals and linking words' };
Object.assign(GEN, window.GENX);
const topicEn = t => t.split(' · ').map(x => { const m = /^(.*?)( \d+)?$/.exec(x); return (GEN[m[1]] || '') + (m[2] || ''); }).join(' · ');
/* themes of 4 to 8 words: long themes are cut, very short ones join the one before */
function wordParts(list) {
  const by = [], out = []; list.forEach(v => { let g = by.find(x => x.g === v.g); if (!g) by.push(g = { g: v.g, w: [] }); g.w.push(v); });
  by.forEach(g => { const a = out[out.length - 1]; if (a && g.w.length < 4) { a.w.push(...g.w); a.t += ' · ' + g.g; a.l = a.t; } else out.push({ t: g.g, l: g.g, w: [...g.w] }); });
  out.forEach(g => { if (g.t.split(' · ').length > 3) g.t = g.l = 'Mehr Wörter'; });
  const R = out.flatMap(g => { const n = Math.ceil(g.w.length / 8), z = Math.ceil(g.w.length / n); return Array.from({ length: n }, (_, i) => ({ t: g.t + (n > 1 ? ` ${i + 1}` : ''), l: g.l + (n > 1 ? ` ${i + 1}` : ''), w: g.w.slice(i * z, i * z + z) })); });
  R.filter(g => /^Mehr Wörter/.test(g.t)).forEach((g, i, a) => { g.t = g.l = 'Mehr Wörter' + (a.length > 1 ? ' ' + (i + 1) : ''); }); return R;
}
const heard = (v, p, s) => !!((p.vh || {})[v.id] || s.c[v.id]);
/* the forms of a word with a clear name: plural, he / she form when it is irregular, past */
function wForms(v) {
  const o = v.pl ? [['Plural', v.pl]] : [], f = v.f || ''; if (v.n) o.push(['den, dem', v.n]); if (/^fem\.: /.test(f)) { const [a, b] = f.slice(6).split(', '); o.push(['Woman', a]); if (b) o.push(['Women', b]); return o; }
  for (const x of f ? f.split(', ') : []) o.push([/^(er|es|sie) /.test(x) ? 'Present' : f.includes(', ') && !/^(hat|ist) /.test(x) ? 'In texts' : 'Past', x]); return o;
}
const formText = v => wForms(v).map(([l, t]) => `${l}: ${t}`).join(' · ');
/* a picture for words that can be shown, see chapters/pics.js */
const PIC = window.PIC || {}, picOf = v => { const w = v.de.replace(/^(der|die|das) /, '').replace(/ \(.*?\)/g, '').trim(), m = /^k(\d+)/.exec(v.id); return PIC[(m ? m[1] : '') + ':' + w] || PIC[w]; };
/* these pictures are nearly black: in dark mode they stand on a light plate */
const DARKP = /busts-in-silhouette|speaking-head|footprints|paw-prints|musical-note|hole|graduation-cap|electric-plug/;
const picImg = (v, cls = 'pic') => { const p = picOf(v); return p ? `<img class="${cls}${DARKP.test(p) ? ' dkp' : ''}" src="pics/${p}.svg" alt="" width="44" height="44" loading="lazy" decoding="async">` : ''; };
function wRow(v, p, s) {
  const fm = t => { const x = formRec(t); return x ? `<button class="wf" data-act="sayw" data-w="${esc(x)}" aria-label="Listen: ${esc(t)}">${shy(esc(t))}</button>` : `<span class="wf">${shy(esc(t))}</span>`; }, F = wForms(v);
  return `<div class="wr${s.c[v.id] ? ' known' : heard(v, p, s) ? ' heard' : ''}" data-act="hear" data-id="${esc(v.id)}"><div class="wl"><button class="say real" aria-label="Listen: ${esc(v.de)}"></button>${picImg(v)}</div>
    <div class="wt"><b lang="de">${shy(deHTML(v.de))}</b><span class="e">${esc(v.en)}</span>${F.length ? `<div class="wfs">${F.map(([l, t]) => `<div><small>${l}</small><span lang="de">${fm(t)}</span></div>`).join('')}</div>` : ''}${v.ex ? `<p class="wex" lang="de">${shy(T(v.ex))}</p>` : ''}</div><i class="wtk">${ic('tick')}</i></div>`;
}
/* one tap: play the word, tick it, count it */
async function hearRow(row) {
  const K = KAP[CUR.n], v = K && K.vocab.find(x => x.id === row.dataset.id); if (!v) return false;
  $$('.wr.now').forEach(x => x.classList.remove('now')); row.classList.add('now'); const said = sayWord(v.de); /* the tick never waits for the sound */
  if (!/heard|known/.test(row.className)) row.classList.add('heard');
  const p = await getDoc('prog-k' + K.n), { s } = await cardPool(K.n); p.vh = p.vh || {};
  if (!heard(v, p, s)) { p.vh[v.id] = 1; save('prog-k' + K.n, 2500); addXP(1, 'c');
    if ($('#qlock') && $$('.wr.heard,.wr.known').length >= 5) { $('#qlock').remove(); $$('[data-act=wquiz]').forEach(x => { x.disabled = false; }); }
    const box = row.closest('.wles'), rows = $$('.wr', box), n = rows.filter(x => /heard|known/.test(x.className)).length, c = $('.wn', box); if (c) c.textContent = `${n}/${rows.length}`;
    if (n === rows.length) { confetti(25); refreshTabs(); } }
  const ok = await said; row.classList.remove('now'); return ok;
}

/* ---- the word quiz: 5 or 10 random words, points for the ranking ---- */
async function quizPool(K) {
  const out = [], seen = new Set();
  for (const n of K ? [K.n] : Object.keys(KAP).map(Number)) { const { s } = await cardPool(n), p = await getDoc('prog-k' + n);
    for (const v of KAP[n].vocab) { const k = fold(v.de); if (heard(v, p, s) && !seen.has(k)) { seen.add(k); out.push({ v, n, known: !!s.c[v.id] }); } } }
  return out;
}
/* three wrong meanings: same kind of word, clearly different in English */
const SYN = ['bekannt berühmt', 'früher damals', 'froh glücklich fröhlich', 'wütend ärgerlich böse sauer', 'traurig unglücklich', 'Abschluss Schulabschluss', 'probieren ausprobieren', 'häufig öfter oft', 'Feier Fest Party', 'Stelle Arbeitsplatz Job Arbeit', 'üblich typisch normal', 'Laune Stimmung', 'Beruf Job Arbeit', 'Wagen Auto', 'Nachricht Mitteilung', 'Gericht Speise Mahlzeit Essen', 'lecker köstlich', 'Fahrkarte Ticket Karte', 'Geschenk Präsent', 'Bild Gemälde Foto', 'Künstler Maler', 'antworten beantworten', 'Ratschlag Tipp', 'ansehen anschauen', 'Reise Ausflug', 'Straßenbahn U-Bahn S-Bahn', 'sich wundern überraschen',
  ...(isB1 ? ['Täter Verbrecher Einbrecher Dieb', 'Verbrechen Tat', 'Müll Abfall', 'Abfalleimer Mülleimer', 'Lehre Ausbildung Lehrstelle', 'Lehrling Azubi', 'nutzen benutzen gebrauchen verwenden nützen anwenden einsetzen', 'Beschäftigung Tätigkeit Job Arbeitsstelle Stelle Beruf', 'Gebrauchsanweisung Bedienungsanleitung Anleitung', 'Geschwindigkeit Tempo', 'vermutlich voraussichtlich wahrscheinlich offenbar', 'Dreck Schmutz Staub', 'kürzlich neulich vorhin', 'Knopf Taste', 'Gehalt Lohn Einkommen Einnahme', 'Referat Vortrag Rede', 'erhalten bekommen kriegen empfangen', 'eilen beeilen', 'Quittung Beleg Kassenbon', 'Gasthaus Gaststätte Wirtshaus Restaurant', 'Konfitüre Marmelade', 'gratis kostenlos umsonst', 'Andenken Souvenir', 'ereignen geschehen passieren vorkommen', 'Verzeihung! Entschuldigung', 'Heim Zuhause', 'Couch Sofa Sessel', 'gucken schauen ansehen zuschauen beobachten', 'Zone Gebiet Bereich Gegend Region', 'zurzeit nun mittlerweile', 'erforderlich nötig notwendig', 'benötigen brauchen', 'Beginn Anfang Start', 'Realität Wirklichkeit', 'Pille Tablette Medikament Schmerzmittel Medizin', 'Infektion Entzündung Krankheit', 'Angehörige Verwandte', 'Wettervorhersage Wetterbericht', 'genügen reichen ausreichen', 'Auftritt Aufführung Vorstellung', 'populär beliebt', 'Wohnort Wohnsitz', 'betreuen pflegen sorgen kümmern', 'Metropole Großstadt', 'Hallenbad Schwimmbad', 'Passagier Fahrgast', 'Abbildung Bild Darstellung Gemälde', 'Lebensmittel Nahrungsmittel', 'Nachspeise Dessert Nachtisch', 'abwaschen spülen', 'Versammlung Treffen Sitzung Besprechung', 'Erlaubnis Genehmigung', 'genehmigen erlauben', 'verlangen fordern auffordern', 'überzeugen überreden', 'begreifen verstehen', 'Netz Netzwerk Internet', 'Steward Flugbegleiter', 'total völlig absolut komplett', 'sauer böse ärgerlich wütend', 'Rechner Computer', 'Reform Änderung Veränderung', 'Meinung Ansicht Standpunkt Überzeugung', 'Fachmann Spezialist Profi Experte', 'Bauernhof Hof', 'Unglück Unfall Katastrophe', 'Gewissen Verständnis', 'verständlich eindeutig deutlich', 'Vermietung Miete', 'sich trennen scheiden', 'abmachen vereinbaren verabreden', 'Verabredung Treffen Termin', 'Abonnement Vertrag', 'Schriftsteller Autor', 'Erzählung Geschichte Roman', 'Rückkehr Rückfahrt', 'losfahren abfahren', 'sicher bestimmt garantieren', 'Unterkunft Pension Hotel', 'Distanz Entfernung Strecke', 'Reklame Werbung', 'Drogerie Apotheke', 'Absicht Plan Ziel', 'Methode Weise Art', 'Betrag Summe', 'leiten führen', 'Leitung Direktor Chef', 'Kranke Patient', 'heilen gesund', 'Zahncreme Zahnpasta', 'besorgen kaufen anschaffen', 'leihen ausleihen', 'klagen beschweren reklamieren', 'Zuschlag Gebühr', 'Dokument Unterlagen Papier'] : [])].map(x => x.split(' '));
const near2 = (a, b) => { const w = x => String(x).replace(/^(der|die|das|sich)\s+/, '').split(/[\s(/]/)[0], p = w(a), q = w(b); return SYN.some(g => g.includes(p) && g.includes(q)); };
function quizOptions(v, n) {
  /* a verb stands between verbs, a noun between nouns, a sentence (Viel Glück!) between sentences, a group of words (zu Fuß) between groups */
  const kind = x => { const w = x.de.replace(/\s*\([^)]*\)/g, '').split(' / ')[0].trim(); return /^(der|die|das)\s|^[A-ZÄÖÜ][a-zäöüß]+$/.test(w) ? 'n' : /^to /.test(x.en) ? 'v' : /[.!?]$/.test(w) ? 's' : /\s/.test(w) ? 'g' : 'o'; }, key = new Set(glossKeys(v.en)), used = new Set([v.en]), out = [];
  const near = shuffle(KAP[n].vocab), far = shuffle(allVocab());
  for (const x of [...near.filter(x => kind(x) === kind(v)), ...far.filter(x => kind(x) === kind(v)), ...near]) {
    if (out.length === 3) break; if (used.has(x.en) || x.de === v.de || near2(x.de, v.de) || glossKeys(x.en).some(k => key.has(k))) continue; used.add(x.en); glossKeys(x.en).forEach(k => key.add(k)); out.push(x.en); }
  return shuffle([v.en, ...out]);
}
async function wordRank() {
  if (isGuest()) return ''; const d = await getDoc('words'), m = mondayOf(ymd()), o = partner(), nm = o ? o.name : PEOPLE.find(p => p !== A.name) || 'Partner', me = num((d.wk || {})[m]), his = o ? num((o.wq || {})[m]) : 0, top = Math.max(me, his, 1);
  const li = [[A.name, me, 1], [nm, his, 0]].sort((a, b) => b[1] - a[1]).map(([n, v, my], i) => `<li><span class="pl">${v ? i + 1 : '–'}</span>${avatar(n, v && !i && me !== his)}<span class="t"><b>${my ? 'You' : esc(n)}</b><span class="rb"><i class="p${pNo(n)}" style="width:${v ? Math.max(6, v / top * 100) : 0}%"></i></span></span><b class="pt">${v}</b></li>`).join('');
  const say = !me && !his ? (m in (d.wk || {}) ? 'No points yet. Try once more!' : 'No quiz yet this week. Who starts?') : me > his ? 'You are in front!' : me === his ? 'A draw. The next quiz decides.' : `${his - me} points to catch ${esc(nm)}.`;
  return `<div class="card wrank"><h2>Word ranking</h2><ol>${li}</ol><p class="note">${say} It starts again every Monday.</p></div>`;
}
/* three other words of the chapter for a picture: the same kind of word, another picture */
function picOptions(v, n) {
  const kind = d => /^(der|die|das)\s/.test(d) ? 'n' : 'x', me = picOf(v), seen = new Set([me]);
  const o = shuffle(KAP[n].vocab.filter(x => x.de !== v.de && x.de.length < 25 && picOf(x) && picOf(x) !== me)).sort((a, b) => (kind(a.de) !== kind(v.de)) - (kind(b.de) !== kind(v.de))).filter(x => !seen.has(picOf(x)) && seen.add(picOf(x)));
  return shuffle([v.de, ...o.slice(0, 3).map(x => x.de)]);
}
async function startQuiz(K, size) {
  const pool = await quizPool(K); if (pool.length < 5) return toast('Listen to at least 5 words in a chapter first.');
  const a = shuffle(pool.filter(x => !x.known)), b = shuffle(pool.filter(x => x.known)), nNew = Math.min(a.length, Math.max(Math.ceil(size * .7), size - b.length));
  const q = [...a.slice(0, nNew), ...b.slice(0, size - nNew)], total = q.length;
  q.forEach((x, i) => { x.k = x.v.de.length > 24 ? 'mean' : x.known ? ['type', 'hear', 'type', 'pic'][i % 4] : ['hear', 'type', 'pic', 'mean'][i % 4]; if (x.k === 'pic' && !picOf(x.v)) x.k = 'mean'; });
  shuffle(q); warm(q.map(x => x.v.de)); const miss = []; let i = 0, right = 0, pts = 0, xp = 0, banked = 0, paidP = 0, paidX = 0, pend = null;
  /* the points count also when the quiz is closed before the end */
  const bank = async full => { if (banked) return; banked = full; const dp = pts - paidP, dx = xp - paidX; if (!full && !dp && !dx) return; paidP = pts; paidX = xp; const d = await getDoc('words'), m = mondayOf(ymd()), was = num((d.wk || {})[m]); d.wk = Object.fromEntries(Object.entries({ ...(d.wk || {}), [m]: was + dp }).sort().slice(-8)); if (full) d.n = (d.n || 0) + 1; save('words', 0);
    if (K && full) { const p = await getDoc('prog-k' + K.n); p.wq = (p.wq || 0) + 1; save('prog-k' + K.n); } if (dx) await addXP(dx); pushBoard(true); };
  const late = () => { if (!pend) return; const [x, r] = pend; pend = null; x.cnt = 1; if (x.again) again(x, r); else score(x, r); }; /* closed after the answer and before „Continue“ */
  const away = () => { if (document.hidden) { if (!FC) return document.removeEventListener('visibilitychange', away); late(); bank(0); } }; document.addEventListener('visibilitychange', away); /* the phone closes the app: the points are safe */
  const F = openFocus('Word quiz', async () => { document.removeEventListener('visibilitychange', away); late(); const open = !banked && pts; await bank(0); if (open) toast(`+${pts} points saved.`); if (K) VIEWS.woerter(K, $('#sec')).then(() => { startSlides({ href: chapterLink(K.n, 'grammatik'), label: 'Next: Grammatik' }); refreshTabs(); }); else if (location.hash === '#wiederholen') showReview(); updateDueBadge(); });
  const mark = async (x, ok) => { /* right = learned; a known word that went wrong comes back in the review today */
    const { s } = await cardPool(x.n), c = s.c[x.v.id];
    if (ok && (!c || c.d <= ymd())) s.c[x.v.id] = schedule(c, 2); else if (!ok && c) c.d = ymd(); else return; save('srs-k' + x.n);
  };
  const score = (x, r) => { const p = !r ? 0 : x.k === 'type' ? r === 1 ? 10 : 15 : 10; if (r) { right++; pts += p; xp += x.k === 'type' ? 3 : 2; } else miss.push(x); return mark(x, r); };
  const done = (x, r) => { pend = null; if (!x.cnt) score(x, r); if (!r) q.push({ ...x, again: 1, cnt: 0 }); next(); };
  /* a wrong word comes once more at the end. Right now = learned, and it is in the review tomorrow. No points */
  const again = async (x, r) => { if (r) { const { s } = await cardPool(x.n); s.c[x.v.id] = schedule(s.c[x.v.id], 1); s.c[x.v.id].d = addDays(ymd(), 1); save('srs-k' + x.n); } };
  const done2 = async (x, r) => { pend = null; if (!x.cnt) await again(x, r); next(); };
  const pick = x => {
    const v = x.v, hear = x.k === 'hear', pic = x.k === 'pic', key = pic ? 'de' : 'en';
    F.step(`<div class="prog">${pic ? 'What is this in German?' : hear ? 'Listen. What does it mean?' : 'What does it mean?'}</div><div class="face qf">${pic ? picImg(v, 'pic big') + `<small class="pen">${esc(askEn(v))}</small>` : hear ? `<button class="say real huge" data-act="sayw" data-w="${esc(v.de)}" aria-label="Listen again"></button><div class="de" id="qw" hidden lang="de">${deHTML(v.de)}</div><button class="lk" id="qs">I can't listen now</button>` : `<div class="de" lang="de">${deHTML(v.de)}</div>`}</div><div class="qo"${pic ? ' lang="de"' : ''}>${(pic ? picOptions(v, x.n) : quizOptions(v, x.n)).map(o => `<button data-o="${esc(o)}">${pic ? deHTML(o) : esc(o)}</button>`).join('')}</div>`, '');
    if (hear) { sayWord(v.de); $('#qs').onclick = () => { $('#qw').hidden = false; $('#qs').hidden = true; }; }
    $$('.qo button', FC.el).forEach(b => b.onclick = () => {
      const ok = b.dataset.o === v[key]; pend = [x, ok ? 2 : 0]; $$('.qo button', FC.el).forEach(y => { y.disabled = true; if (y.dataset.o === v[key]) y.classList.add('good'); }); if (!ok) b.classList.add('no', 'wrong'); if (hear) { $('#qw').hidden = false; $('#qs').hidden = true; } else sayWord(v.de);
      F.say(ok, `${pic ? '' : picImg(v)}<b>${ok ? 'Richtig!' : 'Not quite'}</b> <span class="big">${deHTML(v.de)}</span><p>${esc(v.en)}</p>${v.ex ? `<p class="wex" lang="de">${T(v.ex)}</p>` : ''}`, '<button class="btn full" id="fgo">Continue</button>'); $('#fgo').onclick = () => (x.again ? done2 : done)(x, ok ? 2 : 0); $('#fgo').focus();
    });
  };
  const next = () => {
    if (i >= q.length) return finish(); const x = q[i++], v = x.v; F.prog(i - 1, q.length, x.again ? 'once more' : `${i}/${total}`);
    if (x.k !== 'type') return pick(x);
    askTyped(F, { v, top: 'Write it in German' + (/^(der|die|das)\s/.test(v.de) ? ', with the article' : ''), ask: esc(askEn(v)), sub: esc(hintOf(v)), answer: deHTML(v.de), speak: v.de, grade: g => gradeWord(g, v), seen: r => { pend = [x, r]; }, done: r => (x.again ? done2 : done)(x, r) });
  };
  const finish = async () => {
    await bank(1); if (!FC) return;
    F.prog(1, 1, `${total}/${total}`); if (right === total) confetti(90); else if (right / total >= .7) confetti(40);
    const say = right === total ? 'Perfekt! Every word right.' : right / total >= .7 ? total - right === 1 ? 'Sehr gut! One word to look at again.' : 'Sehr gut! Only a few to look at again.' : right / total >= .4 ? 'A good start. Listen to the words below once more.' : 'Listen to the words again, then try once more.';
    F.step(`<div class="face done"><div class="de">${right}/${total}</div><p>${say}</p><div class="xps"><span class="xpb">+${pts} points</span>${xp ? `<span class="xpb">+${xp} XP</span>` : ''}</div></div>
      ${miss.length ? `<div class="card qmiss"><h2>Look at these again</h2>${miss.map(x => `<div class="mw">${sayW(x.v.de)}<span><b lang="de">${deHTML(x.v.de)}</b><small>${esc(x.v.en)}</small></span></div>`).join('')}</div>` : ''}${await wordRank()}`, `<button class="btn full" id="qagain">${K && pool.length > size ? `Next ${size} words` : 'Play again'}</button><button class="btn ghost" data-act="fclose">Done</button>`);
    $('#qagain').onclick = () => { closeFocus(); startQuiz(K, size); };
  };
  next();
}
function startArtikel(K) {
  const nouns = shuffle(K.vocab.filter(v => /^(der|die|das)\s/.test(v.de) && v.pl !== v.de)).slice(0, 20), miss = [];
  const F = openFocus('der, die, das', () => startSlides(A.sl && A.sl.end)); let i = 0, ok = 0;
  const ask = async () => {
    if (i >= nouns.length) {
      addXP(ok); if (ok === nouns.length) confetti(50); F.prog(1, 1, `${nouns.length}/${nouns.length}`);
      const { s } = await cardPool(K.n); let back = 0; for (const v of miss) if (s.c[v.id]) { s.c[v.id].d = ymd(); back++; } if (back) save('srs-k' + K.n);
      F.step(doneCard(`${ok}/${nouns.length}`, miss.length ? `Look at these again: ${miss.map(v => deHTML(v.de.split(' / ')[0])).join(', ')}.` : 'Every article right. Stark!', ok), '<button class="btn full" data-act="artikel">Again</button><button class="btn ghost" data-act="fclose">Done</button>'); return;
    }
    const v = nouns[i], [art, ...rest] = v.de.split(' / ')[0].split(' ');
    F.prog(i, nouns.length);
    F.step(`<div class="prog">Which article?</div><div class="face"><div class="de">${esc(rest.join(' '))}</div><div class="note">${esc(v.en)}</div></div>
      <div class="arts">${['der', 'die', 'das'].map(a => `<button class="art-${a}" data-a="${a}">${a}</button>`).join('')}</div>`, '');
    $$('[data-a]', FC.el).forEach(b => b.onclick = () => {
      const good = b.dataset.a === art; if (good) ok++; else miss.push(v);
      $$('[data-a]', FC.el).forEach(x => { x.disabled = true; x.classList.toggle('good', x.dataset.a === art); }); if (!good) b.classList.add('no', 'shake'); else b.classList.add('pulse');
      sayWord(v.de.split(' / ')[0]); i++;
      F.say(good, `<b>${good ? 'Richtig!' : 'Not quite'}</b> <span class="big">${deHTML(v.de)}</span>${v.pl ? `<p>Plural: ${esc(v.pl)}</p>` : ''}`, '<button class="btn full" id="fgo">Continue</button>'); $('#fgo').onclick = ask; $('#fgo').focus();
    });
  };
  ask();
}
/* plurals and Perfekt forms: what the exam really asks for */
function startForms(K) {
  const q = shuffle(K.vocab.flatMap(v => { const pf = /(hat \/ ist|hat|ist) ([^,;]+)$/.exec(v.f || ''); return pf ? [{ v, k: 'Perfekt', a: pf[1] + ' ' + pf[2], aux: pf[1] }] : v.pl && /^die /.test(v.pl) && v.pl !== v.de ? [{ v, k: 'Plural', a: v.pl }] : []; })
    .sort(() => Math.random() - .5)).slice(0, 12);
  if (!q.length) return toast('No forms to practise here.');
  const F = openFocus('Plural and Perfekt', () => startSlides(A.sl && A.sl.end)); let i = 0, ok = 0; const n = q.length, seen = new Set();
  const ask = () => {
    if (i >= q.length) { addXP(ok); if (ok === n) confetti(50); F.prog(1, 1, `${n}/${n}`); F.step(doneCard(`${ok}/${n}`, 'right on the first try. A few minutes of this every day makes the forms automatic.', ok), '<button class="btn full" data-act="forms">Again</button><button class="btn ghost" data-act="fclose">Done</button>'); return; }
    const x = q[i++]; F.prog(Math.min(i - 1, n), n);
    askTyped(F, { v: x.v, top: x.k === 'Plural' ? 'Plural, with die' : 'Perfekt, with hat or ist', ask: esc(x.v.de), sub: esc(x.v.en), answer: esc(x.a), speak: x.a, more: x.v.ex ? `<span class="wex" lang="de">${T(x.v.ex)}</span>` : '',
      grade: g => { const r = judge(g, x.aux === 'hat / ist' ? [x.a, x.a.replace('hat / ist', 'hat'), x.a.replace('hat / ist', 'ist')].join('|') : x.a); if (r) return { r, msg: r === 1 ? 'Check capitals and umlauts.' : '' }; const bare = x.a.replace(/^(hat \/ ist|\S+) /, '');
        return { r: 0, msg: fold(norm(g)) === fold(bare) ? (x.k === 'Plural' ? 'Right word. Add the article: die.' : `Right form, but say it with ${x.aux}.`) : x.aux && x.aux.length < 4 && fold(norm(g)) === fold((x.aux === 'hat' ? 'ist ' : 'hat ') + bare) ? `Right form, but this verb takes ${x.aux}.` : '' }; },
      done: r => { if (r && !seen.has(x)) ok++; if (!r) { seen.add(x); q.push(x); } ask(); } });
  };
  ask();
}

/* ---- review ---- */
/* where a sentence comes from: k5-g2-t = Kapitel 5, Grammatik 2 */
const srcName = s => { const m = /^k(\d+)-(?:g(\d+))?/.exec(s || ''); return m ? `${+m[1] > 20 ? 'B1' : 'A2'}, ${m[1] === '13' ? 'Mitten im Alltag' : KN(+m[1])}, Grammatik${m[2] ? ' ' + m[2] : ''}` : ''; };
const dayMon = t => new Date(+t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
async function showReview() {
  setNav('wiederholen'); stopSpeak(); CUR = { n: 0, sec: '' };
  const set = await getDoc('settings'), mode = set.rmode || 'tippen', due = await dueCards(), mist = await dueMistakes(), mix = await mixedItems(1);
  const wait = await waiting(), later = wait.length, back = later ? backOn(wait[0].d) : '';
  const ck = ((await getDoc('check')).l || []).slice().reverse(), ckRow = x => `<li><p lang="de"><b>${esc(x.v)}</b></p><p>${esc(x.q)}</p><p class="note"><span>${esc(srcName(x.s))} · ${dayMon(x.at)}</span><button class="lnk" data-act="ckdel" data-at="${+x.at}" aria-label="Remove: ${esc(x.v)}">Remove</button></p></li>`;
  const card = (href, act, sp, t, sub, n) => { const el = href ? 'a' : act ? 'button' : 'div'; return `<${el}${href ? ` href="${href}"` : act ? ` data-act="${act}"` : ''} class="rcard${n ? ' hot' : ''}">${spot(sp)}<span class="t"><b>${t}</b><small>${sub}</small></span>${n ? `<span class="cnt">${n}</span>` : el === 'div' ? '' : ic('right')}</${el}>`; }; /* no arrow when there is nothing to open */
  main().innerHTML = LH({ back: '#', backL: 'Start', title: 'Review', sub: 'A few minutes here every day is what makes it stick.', spot: 'woerter' }) + `<div class="page">
    <div class="rcards">
    ${card('', 'review', 'woerter', 'Words', due.length ? `${due.length} due · about ${Math.max(1, Math.round(due.length / 5))} min` : 'Nothing due right now. New words come from the chapters.', due.length)}
    ${card('', 'quizall', 'frage', 'Word quiz', '10 random words from all your chapters, with points', '')}
    ${card(mist.length || later ? '#fehler' : '', '', 'fehler', 'Questions you got wrong', mist.length ? 'Try them again today' : later ? `${later} waiting, the next one comes back ${back}` : 'Nothing here. When you answer a question wrong, it comes here.', mist.length)}
    ${card(mix.length ? '#mix' : '', '', 'mix', 'Mixed grammar', mix.length ? '10 questions from everything you have practised' : 'Opens after your first grammar exercise', '')}
    ${card('#podcasts', '', 'buch', 'Podcasts & videos', 'More to listen to, for the bus or the kitchen', '')}
    </div>
    ${ck.length ? `<div class="card ckl"><div class="wlh"><h2>Sentences to check</h2><span class="wn">${ck.length}</span></div><p class="sit">You said that these sentences are right too. Copy them and ask your teacher, Claude or ChatGPT.</p><ul>${ck.slice(0, 3).map(ckRow).join('')}</ul>${ck.length > 3 ? `<details class="fold"><summary>${ck.length - 3} more</summary><ul>${ck.slice(3).map(ckRow).join('')}</ul></details>` : ''}<button class="btn" data-act="ckcopy">Copy all</button></div>` : ''}
    <div class="rmode"><span class="note">How do you want to review words?</span><div class="modes"><button class="btn sm ${mode === 'tippen' ? 'on' : ''}" data-act="rmode" data-m="tippen">Type the word</button><button class="btn sm ${mode === 'erkennen' ? 'on' : ''}" data-act="rmode" data-m="erkennen">Just recognise</button></div></div></div>`;
}
/* ---- podcasts and videos: what to listen to next to the book ---- */
async function showPod() {
  setNav(''); const day = await dayRec(), out = (t, u, c, l) => `<a class="${c}" href="${esc(u)}" target="_blank" rel="noopener"${l ? ` aria-label="${esc(l)}"` : ''}>${t}</a>`;
  main().innerHTML = LH({ back: '#', backL: 'Start', title: 'Podcasts & videos', sub: `What to watch and hear next to ${isB1 || NOBOOK ? 'this course' : 'your book'}. Easiest first.`, spot: 'hoeren' }) + `<div class="page pod">
  <div class="card"><h2>Ten minutes a day</h2><ol class="how2"><li><b>Just listen.</b> What is it about? Who is talking?</li><li><b>Listen again with the German text</b> or German subtitles. Look up three words, not more.</li><li><b>Say three German sentences</b> about it, out loud.</li></ol>
    <p class="note">The right level: you understand about 7 of 10 words. Too fast? Set the speed to 0.75.</p>${isGuest() ? '' : `<button class="btn teal full" data-act="pod10"${day.pod ? ' disabled' : ''}>${day.pod ? 'Done for today' : 'I listened for 10 minutes today'}</button>`}</div>
  ${window.POD.map((g, i) => `<h2>${i + 1}. ${esc(g.t)}</h2><p class="note">${esc(g.s)}</p>${g.l.map(x => `<div class="card podc"><div class="wlh"><h3>${esc(x.t)}</h3><span class="wn">${esc(x.lv)}</span></div><p>${esc(x.d)}</p><p class="note">${esc(x.len)}</p><div class="row">${out(`Open ${ic('right')}`, x.u, 'btn sm', 'Open ' + x.t)}${x.more ? out(esc(x.more[0]), x.more[1], 'lnk') : ''}</div></div>`).join('')}`).join('')}
  <h2>${window.POD.length + 1}. The real exam</h2><p class="note">From about chapter 6 on, once a month.</p>${window.EXAM ? `<a class="topic" href="#pruefung-hoeren">` : `<a class="topic" href="https://bfu.goethe.de/b1_mod/index.php" target="_blank" rel="noopener">`}<span class="tn">${LV}</span><span class="t"><b>Goethe practice sets</b><small>The official listening tests, free, with points</small></span>${ic('right')}</a>
  <h2>Not yet</h2><div class="card"><p class="sit">Good, but too hard before the end of ${LV}:</p><ul class="points">${window.PODLATER.map(([t, lv, d, u]) => `<li>${out(esc(t), u, 'lnk')} (${esc(lv)}). ${esc(d)}</li>`).join('')}</ul></div></div>`;
}
async function startReview() {
  const mode = (await getDoc('settings')).rmode || 'tippen', q = shuffle(await dueCards()), total = q.length; let done = 0, okc = 0;
  if (!total) return toast('Nothing due. Learn new words in a chapter first.');
  const F = openFocus('Review words', () => { showReview(); updateDueBadge(); });
  const rate = async (item, r) => {
    for (const t of [{ n: item.n, id: item.c.id }, ...item.twins]) { const { s } = await cardPool(t.n); s.c[t.id] = schedule(s.c[t.id], r); save('srs-k' + t.n); }
    addXP(1, 'c'); if (r === 0) q.push(item); else { done++; if (!item.miss) okc++; } if (r === 0) item.miss = 1; next();
  };
  const next = () => {
    F.prog(done, total, q.length ? `${q.length} to go` : `${done}/${total}`);
    if (!q.length) { if (okc === total) confetti(60); F.step(doneCard('Fertig!', `${okc} of ${total} right on the first try.`, total), '<button class="btn full" data-act="fclose">Done</button>'); updateDueBadge(); return; }
    const item = q.shift(), v = item.c;
    if (mode === 'erkennen') {
      F.step(`<div class="prog">Do you know it? · ${KN(item.n)}</div><div class="face"><div class="de">${deHTML(v.de)}</div>${sayW(v.de)}<div id="back" hidden>${formText(v) ? `<div class="note">${esc(formText(v))}</div>` : ''}<div class="en">${esc(v.en)}</div>${v.ex ? `<div class="ex" lang="de">${T(v.ex)}</div>` : ''}</div></div>`, '<button class="btn full" id="show">Show answer</button>');
      sayWord(v.de);
      $('#show').onclick = () => { $('#back').hidden = false; $('.ffoot', FC.el).innerHTML = `<div class="rate"><button class="btn ghost" data-q="0">Forgot<small>again now</small></button><button class="btn ghost" data-q="1">Hard<small>soon</small></button><button class="btn" data-q="2">Good<small>later</small></button><button class="btn ghost" data-q="3">Easy<small>much later</small></button></div>`; $$('[data-q]', FC.el).forEach(b => b.onclick = () => rate(item, +b.dataset.q)); $('[data-q="2"]', FC.el).focus(); }; $('#show').focus();
    } else askTyped(F, { v, top: `${KN(item.n)}${/^(der|die|das)\s/.test(v.de) ? ' · with the article' : ''}`, ask: esc(v.en), sub: esc(hintOf(v)), answer: deHTML(v.de), speak: v.de, easy: true, more: v.ex ? `<span class="wex" lang="de">${T(v.ex)}</span>` : '', grade: x => gradeWord(x, v), done: r => rate(item, r === 1 ? 1 : r) });
  };
  next();
}
async function showPractice(kind, fresh, early) {
  setNav('wiederholen'); CUR = { n: 0, sec: '' };
  const mist = kind === 'fehler', key = 'a2:' + A.uid + ':free:' + kind; let items = null, wait = [];
  try { const o = JSON.parse(localStorage.getItem(key) || 'null'), d = JSON.parse(localStorage.getItem(draftKey(kind)) || 'null'); /* go on with a set that is only half done */
    if (o && !fresh && o.d === ymd() && d && !d.c && (d.k || []).length) { items = o.l.map(mistItem); if (items.some(x => !x)) items = null; else early = !!o.e; } } catch (e) { }
  if (!items) { items = !mist ? await mixedItems(10) : early ? shuffle(await waiting()).slice(0, 15).map(mistItem) : shuffle(await dueMistakes()).slice(0, 15); try { localStorage.setItem(key, JSON.stringify({ d: ymd(), e: early ? 1 : 0, l: items.map(x => ({ s: x._src, q: itemKey(x) })) })); localStorage.removeItem(draftKey(kind)); } catch (e) { } }
  if (mist && !items.length) wait = await waiting();
  /* early = before its day: the dates of the questions stay as they are */
  const row = x => { const it = mistItem(x), de = it.t !== 'tr' && !it.say && !it.en || it.t === 'gap' || it.t === 'mc' || it.t === 'tf', q = it.t === 'order' ? it.say || it.en || it.w.split(' ').sort().join(' / ') : it.q, tp = topicOf(it, x.s); return `<li><p lang="${de ? 'de' : 'en'}"><b>${esc(q)}</b></p><p class="note"><span>${KN(+/^k(\d+)/.exec(x.s)[1])}${tp ? ' · ' + esc(tp.title) : ''} · comes back ${backOn(x.d)}</span></p></li>`; };
  main().innerHTML = LH({ back: '#wiederholen', backL: 'Review', title: mist ? 'Questions you got wrong' : 'Mixed grammar', sub: mist ? 'You answered these wrong before. Get one right three times over about ten days and it leaves the list.' : 'All topics mixed. First think: which rule do I need? You see it after your answer.', spot: mist ? 'fehler' : 'mix' }) + `<div class="page">${items.length ? exHTML({ id: kind, free: true, early: !!early, items }) : wait.length ? `<div class="card ckl"><div class="wlh"><h2>Nothing to repeat today</h2><span class="wn">${wait.length} waiting</span></div><p class="sit">You can practise early. The questions still come back on their day.</p><button class="btn teal" data-act="early">Practise ${wait.length > 15 ? '15 of them' : wait.length > 1 ? 'them' : 'it'} now</button><ul>${wait.slice(0, 8).map(row).join('')}</ul>${wait.length > 8 ? `<details class="fold"><summary>${wait.length - 8} more</summary><ul>${wait.slice(8).map(row).join('')}</ul></details>` : ''}</div>` : `<p class="empty">${mist ? 'Nothing here. When you answer a question wrong, it comes here.' : 'Do your first grammar exercise, then this opens.'}</p>`}</div>`;
  restoreDrafts();
}

/* ---- settings ---- */
async function showSettings() {
  setNav('einstellungen'); const s = await getDoc('settings');
  main().innerHTML = `${LH({ back: '#', backL: 'Start', title: 'Settings', spot: 'gear' })}<div class="page settings">${ADMIN.on ? `<div class="card" id="pplcard">${ADMIN.card()}</div>` : ''}${await pushCard()}<div class="card"><h2>Course</h2><p class="note">Both courses share your login${isGuest() ? ' and your points' : ', your points and the duel'}. Tap A2 or B1 at the top of the start page to change it too.</p><div class="modes">${['A2', 'B1'].map(l => `<button class="btn sm ${l === LV ? 'on' : ''}" data-act="level" data-l="${l}">${l}</button>`).join('')}</div></div>${isB1 ? '' : `<div class="card"><h2>Your book</h2><p class="note">Do you learn with the book Netzwerk A2? Then Hören also shows its tracks. Without the book you hear our own dialogues instead.</p><div class="modes">${[[1, 'With the book'], [0, 'Without a book']].map(([v, l]) => `<button class="btn sm ${v === +!NOBOOK ? 'on' : ''}" data-act="book" data-v="${v}">${l}</button>`).join('')}</div></div>`}<div class="card"><h2>Studying</h2>
    <label>Daily goal in minutes<select id="sGoal">${[20, 30, 45, 60, 90, 120, 150].map(v => `<option ${v === (s.goal || 60) ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
    <label>${isB1 ? 'Hours goal to reach B1 (usually 150 to 200 after A2)' : 'Hours goal to reach A2 (usually 150 to 200 if you already know A1)'}<input id="sTarget" type="number" min="20" max="400" value="${isB1 ? s.targetB || 160 : s.targetH || 150}"></label>
    <label>Voice of your device (only for the few sentences without a recording)<select id="sVoice">${TTS.voices.length ? TTS.voices.map((v, i) => `<option value="${esc(v.name)}" ${i === 0 ? 'selected' : ''}>${esc(v.name)}${i === 0 && !localStorage.getItem('a2:voice') ? ' (best found)' : ''}</option>`).join('') : '<option>none found</option>'}</select></label>
    <label>Voice speed<select id="sRate">${[['0.8', 'slow'], ['0.9', 'a bit slower'], ['1', 'normal']].map(([v, l]) => `<option value="${v}" ${String(s.rate || 1) === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
        <div class="row"><button class="btn ghost" data-act="say" data-t="Hallo! Ich bin deine Stimme für Deutsch. Klingt das gut?">Test the voice</button></div>
    <details class="vtip"><summary>Make the voice of your device sound more natural</summary><ul>
      <li><b>iPhone / iPad:</b> Settings › Accessibility › Read & Speak (older: Spoken Content) › Voices › German › download <b>Anna (Premium)</b> or <b>(Enhanced)</b>. Then pick it above.</li>
      <li><b>Mac:</b> System Settings › Accessibility › Spoken Content › System voice › Manage Voices › German › Anna (Premium).</li>
      <li><b>Android:</b> Settings › Google speech services (Text-to-speech) › Install voice data › Deutsch, and choose a high-quality voice.</li>
      <li><b>Windows / Edge:</b> Microsoft Edge has natural online German voices (Katja, Conrad, “Online (Natural)”). Open the site in Edge.</li></ul></details>
    <p class="note"><b>The stories, the dialogues and most sentences</b> are spoken by natural computer voices, made only for this site (Qwen3-TTS, free licence Apache 2.0). They are not real people.</p><p class="note"><b>${isB1 ? 'Nearly every' : 'Every'} vocabulary word</b> is spoken by a real person. The recordings come from Wikimedia Commons, the free library behind Wikipedia and Wiktionary.</p><details class="vtip"><summary>Who recorded the words?</summary><p class="note">${(window.AUDIO_BY || []).map(([a, l]) => `${esc(a)} (${esc(l)})`).join(' · ')}. <a href="https://commons.wikimedia.org/wiki/Category:German_pronunciation" target="_blank" rel="noopener">All files and licences on Wikimedia Commons</a></p></details><p class="note">The extra grammar videos are from free YouTube channels (${isB1 ? 'YourGermanTeacher, Herr Ferguson, EasyDeutschEN, Learn German with Anja, Herr Antrim and others' : 'Learn German, YourGermanTeacher, Coffee Break Languages, Herr Antrim'}). They explain in English.</p></div>
    <div class="card"><h2>Look</h2><p class="note">Light, dark, or follow your phone's setting.</p><div class="modes">${[['', 'Auto'], ['light', 'Light'], ['dark', 'Dark']].map(([v, l]) => `<button class="btn sm ${(localStorage.getItem('a2:theme') || '') === v ? 'on' : ''}" data-act="theme" data-v="${v}">${l}</button>`).join('')}</div></div>
    <div class="card"><h2>English help</h2><p class="note">Shows English translations under the German lesson texts. In the chapter test you see the English only after your answer.</p><button class="enbtn" data-act="en" aria-pressed="${enOn()}" style="padding-left:0"><span class="sw"><i></i></span><span>Show English translations</span></button></div>
    <div class="card"><h2>Account</h2><p>Signed in as <b>${esc(A.name)}</b> ${A.mode === 'cloud' ? '(synced across all devices)' : '(saved in this browser only)'}. <span class="note">Status: ${esc($('#sync').textContent)}</span></p>
    ${A.mode === 'cloud' ? '<div id="gcard"></div>' : ''}<div class="row"><button class="btn ghost" data-act="logout">Log out</button><button class="btn ghost" data-act="export">Copy my data (backup)</button></div>${A.mode === 'cloud' ? `${ADMIN.on ? '' : `<p class="note">${esc(PEOPLE[0])} runs this site and sees when you visit it, on what device and browser, in which time zone, how long you study, your points and your finished chapters.</p>`}<p class="note"><a href="datenschutz.html">Privacy notice</a></p>` : ''}${A.solo ? '<div class="row"><button class="btn ghost sm" data-act="jerase">Delete my account and all my progress</button></div>' : ''}${window.A2_V ? `<p class="note">Version ${esc(window.A2_V)}</p>` : ''}</div></div>`;
  GO.fill();
  const upd = () => { s.goal = +$('#sGoal').value; const tg = $('#sTarget').value = Math.min(400, Math.max(20, +$('#sTarget').value || 150)); s[isB1 ? 'targetB' : 'targetH'] = tg; s.rate = +$('#sRate').value; TTS.rate = s.rate; const vs = $('#sVoice'); if (vs && TTS.voices.length && vs.value !== TTS.voices[0].name) { localStorage.setItem('a2:voice', vs.value); loadVoices(); } save('settings'); toast('Saved'); };
  $$('.settings select:not(#sPush), .settings input').forEach(x => x.addEventListener('change', upd));
}

/* ---------------- quick help (free: local word list + hand-off to ChatGPT / Claude / dictionary) ---------------- */
/* little words that are grammar, not vocabulary */
const helpList = txt => { const o = {}; txt.split('\n').forEach(l => { const [w, a, b, h] = l.split('|'); w.split(',').forEach(x => { const k = x.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); o[k] = o[k] ? [o[k][0] + ' · ' + a, o[k][1] + ' · ' + b, o[k][2] || h] : [a, b, h]; }); }); return o; };
const HELPW = helpList(`nach hause|nach Hause|home (you go there)
zu hause|zu Hause|at home (you are there)
was|was|what. The English “was” = war
in|in|in. im = in dem (where?), ins = in das (where to?)|k2-grammatik/3
weil|weil|because (verb at the end)|k1-grammatik/4
dass|dass|that (verb at the end)|k3-grammatik/3
wenn|wenn|if, when(ever) (verb at the end)|k4-grammatik/1
als|als|when (once in the past); than|k9-grammatik/2
ob|ob|if, whether|k6-grammatik/1
denn|denn|because (normal word order)|k7-grammatik/1
deshalb|deshalb|that is why (then the verb)|k8-grammatik/1
trotzdem|trotzdem|still, anyway (then the verb)|k8-grammatik/1
obwohl|obwohl|although (verb at the end)|k12-grammatik/3
damit|damit|so that; with it|k12-grammatik/1
um|um … zu|in order to; um also: at (time), around|k12-grammatik/1
der,die,das|der, die, das|the (die also for more than one); that, who (after a comma)|k10-grammatik/3
den|den|the (der-word, you have it or do something with it)|k3-grammatik/2
dem|dem|the (after mit, von, bei, zu …)|k2-grammatik/3
is,are|ist, sind (sein)|is, are
ist,sind,bin,bist,seid|ist, sind (sein)|is, are, am
the|der, die, das|the
wegen|wegen|because of (+ a thing)
doch|doch|yes! (after a negative question)|k1-grammatik/2
man|man|you, people, one|k10-grammatik/2
jemand|jemand|somebody|k10-grammatik/2
niemand|niemand|nobody|k10-grammatik/2
etwas|etwas|something|k10-grammatik/2
nichts|nichts|nothing|k10-grammatik/2
hatte,hatten,hattest|hatte (haben)|had
war,waren,warst|war (sein)|was, were
hätte,hätten,hättest|hätte (haben)|would have: Ich hätte gern …|k11-grammatik/1
wäre,wären,wärst|wäre (sein)|would be|k11-grammatik/1
würde,würden,würdest|würde + infinitive|would|k11-grammatik/1
könnte,könnten,könntest|könnte (können)|could: a polite question|k9-grammatik/1
konnte,konnten,konntest|konnte (können)|was able to, could (past)|k2-grammatik/1
musste,mussten|musste (müssen)|had to|k2-grammatik/1
durfte,durften|durfte (dürfen)|was allowed to|k2-grammatik/1
wollte,wollten|wollte (wollen)|wanted to|k2-grammatik/1
sollte,sollten,solltest|sollte (sollen)|should; was supposed to|k7-grammatik/2
ging,gingen|ging (gehen)|went|k9-grammatik/3
gegangen|ist gegangen (gehen)|went, has gone
gekommen|ist gekommen (kommen)|came, has come
gefahren|ist gefahren (fahren)|went (by car, train), drove
geblieben|ist geblieben (bleiben)|stayed
gewesen|ist gewesen (sein)|was, has been
gehabt|hat gehabt (haben)|had
gemacht|hat gemacht (machen)|did, made
gesagt|hat gesagt (sagen)|said
gegessen|hat gegessen (essen)|ate, has eaten
getrunken|hat getrunken (trinken)|drank
geschrieben|hat geschrieben (schreiben)|wrote, has written
gelesen|hat gelesen (lesen)|read (past)
gesehen|hat gesehen (sehen)|saw, has seen
gegeben|hat gegeben (geben)|gave, has given
genommen|hat genommen (nehmen)|took, has taken
gefunden|hat gefunden (finden)|found
gekauft|hat gekauft (kaufen)|bought
gewohnt|hat gewohnt (wohnen)|lived
gearbeitet|hat gearbeitet (arbeiten)|worked
getroffen|hat getroffen (treffen)|met
geschlafen|hat geschlafen (schlafen)|slept
went|ging, ist gegangen (gehen)|went|k9-grammatik/3
was,were|war, waren (sein)|was, were
had|hatte, hatten (haben)|had
kam,kamen|kam (kommen)|came|k9-grammatik/3
fand,fanden|fand (finden)|found, thought|k9-grammatik/3
gab|gab (geben)|gave; es gab = there was|k9-grammatik/3
sah,sahen|sah (sehen)|saw|k9-grammatik/3
wird,wirst,werde,werden|werden|to become; will (future)|k5-grammatik/3
worauf|worauf?|what … for / on?|k11-grammatik/3
wofür|wofür?|what … for?|k11-grammatik/3
den|den|the (der words): Ich sehe den Bus. Also: mit den Kindern = with the children|k2-grammatik/3
dem|dem|the (der and das words) after mit, von, bei, zu, in …: mit dem Bus|k2-grammatik/3
im,am|im, am|in the, at the, on the (in dem, an dem)|k2-grammatik/3
ins,ans|ins, ans|to the, into the (in das, an das)|k2-grammatik/3
zum,zur|zum, zur|to the: zum Arzt, zur Post|k6-grammatik/2
einen|einen|a, an (der words): Ich brauche einen Stift.|k5-grammatik/1
einem,einer|einem, einer|a, an after mit, von, bei, zu, in …: mit einem Freund, mit einer Freundin|k5-grammatik/2
mit|mit|with. After it you say dem, der, den: mit dem Bus|k5-grammatik/2
ohne|ohne|without. After it you say den, die, das: ohne den Hund|k5-grammatik/2
mich,dich,sich|mich, dich, sich|myself, yourself, himself …|k1-grammatik/3
mir,dir|mir, dir|(to) me, (to) you: Gib mir das Buch!|k8-grammatik/2
ihm,ihnen|ihm, ihnen|(to) him, (to) them|k8-grammatik/2
nicht,kein,keine,keinen|nicht, kein|not, no: Ich komme nicht. Ich habe keine Zeit.|k13-grammatik/5
bis|bis|until|k7-grammatik/4
ab|ab|from … on: ab Montag|k7-grammatik/4`);
if (isB1) Object.assign(HELPW, helpList(`obwohl|obwohl|although (verb at the end)|k22-grammatik/1
wegen|wegen|because of: wegen des Regens|k22-grammatik/3
trotz|trotz|in spite of: trotz des Regens|k22-grammatik/3
während|während|while (verb at the end); during: während des Festes|k27-grammatik/3
seit,seitdem|seit, seitdem|since|k27-grammatik/3
sobald|sobald|as soon as (verb at the end)|k27-grammatik/3
solange|solange|as long as (verb at the end)|k27-grammatik/3
bevor|bevor|before (verb at the end)|k27-grammatik/2
nachdem|nachdem|after (verb at the end)|k27-grammatik/2
sodass|sodass; so … dass|so that, so … that (verb at the end)|k23-grammatik/3
da|da|because, since (verb at the end); there|k25-grammatik/1
ohne|ohne; ohne … zu|without; without …ing|k21-grammatik/3
statt,anstatt|statt; statt … zu|instead of; instead of …ing|k21-grammatik/3
lassen,lässt,lasst,ließ|lassen|to let; etwas machen lassen = to have something done|k21-grammatik/2
weder,noch|weder … noch|neither … nor (noch alone: still, yet)|k28-grammatik/3
entweder|entweder … oder|either … or|k28-grammatik/3
sowohl|sowohl … als auch|both … and|k28-grammatik/3
zwar|zwar … aber|it's true that … but|k28-grammatik/3
einerseits,andererseits|einerseits … andererseits|on the one hand … on the other hand|k28-grammatik/3
brauchen,brauche,brauchst,braucht|nicht brauchen zu|don't need to: Du brauchst nicht zu warten.|k28-grammatik/2
wird,werden,werde,wirst|werden|will: Ich werde dir helfen. · something is done: Hier wird gebaut.|k30-grammatik/1
wurde,wurden|wurde (werden)|became; was done: Das Haus wurde 1990 gebaut.|k30-grammatik/1
innerhalb|innerhalb von|within|k30-grammatik/3
außerhalb,ausserhalb|außerhalb von|outside|k30-grammatik/3
einige,manche|einige, manche|a few, some|k30-grammatik/4
je,desto,umso|je …, desto …|the more …, the more …|k32-grammatik/1
hätte,hätten,hättest|hätte (haben)|would have: Hätte ich das gewusst! If only I had known!|k32-grammatik/3
wäre,wären,wärst|wäre (sein)|would be: Wenn ich Chefin wäre …|k24-grammatik/2
würde,würden,würdest|würde|would|k24-grammatik/2
könnte,könnten,könntest|könnte (können)|could, would be able to|k24-grammatik/1
müsste,müssten,müsstest|müsste (müssen)|would have to|k24-grammatik/1
dürfte,dürften|dürfte (dürfen)|would be allowed to|k24-grammatik/1
dafür,darauf,daran,darum,davon,dazu|dafür, darauf, damit …|for it, on it, with it …|k24-grammatik/3
darüber|darüber|about it, about that|k24-grammatik/3
meiner,meins,deiner,deins,seiner,ihrer|meiner, meins|mine, yours, his, hers|k31-grammatik/1
rauf,runter,raus,rein|rauf, runter, raus, rein|up, down, out, in|k31-grammatik/4
dem,denen|dem, denen|mit dem Bus = by bus; der Freund, dem ich vertraue = the friend I trust|k26-grammatik/3
des,eines|des, eines|of the, of a: das Display des Handys = the screen of the phone|k22-grammatik/2
nicht|nicht|not: Ich komme heute nicht.|k29-grammatik/2
damit|damit|with it; so that (verb at the end)|k24-grammatik/3
mal,doch,eben|doch, mal, eben|small words full of feeling|k27-grammatik/4
bestimmt,wahrscheinlich,vermutlich|bestimmt, wahrscheinlich|surely, probably|k26-grammatik/2
ziemlich,völlig|ziemlich, völlig|quite, completely|k29-grammatik/4`));
/* grammar lessons in the word help: found by their name in grammar books, in German or English */
const GNAME = { dative: 'dativ', accusative: 'akkusativ', genitive: 'genitiv genitiven', nominative: 'nominativ', perfect: 'perfekt', past: 'perfekt prateritum', preterite: 'prateritum', imperfect: 'prateritum', pluperfect: 'plusquamperfekt', subjunctive: 'konjunktiv', conditional: 'konjunktiv bedingungssatze', passive: 'passiv', relative: 'relativsatze relativsatz', comparative: 'komparativ', comparison: 'komparativ superlativ', superlative: 'superlativ', reflexive: 'reflexive', imperative: 'imperativ', command: 'imperativ', infinitive: 'infinitiv', adjective: 'adjektive adjektiv', adjectives: 'adjektive adjektiv', future: 'futur', pronoun: 'pronomen', pronouns: 'pronomen', preposition: 'prapositionen praposition', prepositions: 'prapositionen praposition', modal: 'modalverben', possessive: 'possessivartikel', connector: 'konnektoren nebensatz', connectors: 'konnektoren nebensatz', conjunction: 'konnektoren nebensatz', conjunctions: 'konnektoren nebensatz', negation: 'nicht', participle: 'partizip', compound: 'komposita', date: 'datum', dates: 'datum', question: 'fragen', questions: 'fragen', article: 'possessivartikel artikel', verbs: 'verben', partikel: 'modalpartikeln', particle: 'modalpartikeln' };
const GMORE = { 'k13-g4': 'Datum', 'k13-g5': 'Negation mit nicht und kein', 'k5-g3': 'Futur mit werden', 'k10-g1': 'Fragen mit was für ein', 'k7-g4': 'Präpositionen der Zeit' };
const ruleHits = k => { if (k.length < 4) return []; const ws = k.split(' '); if (ws.length > 3) return []; const w = ws.flatMap(x => GNAME[x] ? GNAME[x].split(' ') : ws.length < 2 || x.length > 3 ? [x] : []); return Object.keys(KAP).flatMap(n => KAP[n].grammar.map((g, i) => [g, (window.GRAM || {})[g.id] || {}, `k${n}-grammatik/${i + 1}`, +n]))
  .filter(([g, x]) => { const t = ((x.g || '') + ' ' + (GMORE[g.id] || '')).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().split(/[^a-z]+/); return w.some(a => t.some(b => b.startsWith(a))); }); };
const PASTEN = Object.fromEntries('went go,gone go,was be,were be,been be,had have,did do,done do,bought buy,brought bring,thought think,knew know,known know,took take,taken take,gave give,given give,got get,came come,saw see,seen see,ate eat,eaten eat,drank drink,drunk drink,wrote write,written write,spoke speak,spoken speak,said say,told tell,found find,lost lose,left leave,met meet,paid pay,sold sell,sent send,slept sleep,stood stand,sat sit,ran run,read read,heard hear,felt feel,kept keep,made make,meant mean,put put,broke break,broken break,chose choose,chosen choose,drove drive,driven drive,fell fall,fallen fall,flew fly,flown fly,forgot forget,forgotten forget,grew grow,grown grow,rode ride,rang ring,sang sing,swam swim,taught teach,threw throw,understood understand,wore wear,won win,woke wake,began begin,begun begin,became become,built build,caught catch,cost cost,cut cut,hurt hurt,spent spend,stole steal,stolen steal,held hold,hung hang,lay lie,laid lay,lent lend'.split(',').map(x => x.split(' ')));
const allVocab = () => Object.keys(KAP).flatMap(n => KAP[n].vocab); /* never write the chapter number into v.n: that is the form den, dem */
const fold2 = x => fold(String(x)).replace(/^(der|die|das|to|sich)\s+/, '').trim();
function helpSearch(q) {
  const box = $('#hres'); const f = fold2(q); if (f.length < 2) { box.innerHTML = ''; return; }
  /* dots on ä ö ü do not matter, forms (Gäste, ging) count, the start of a word beats the middle */
  const p1 = x => String(x).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/ß/g, 'ss').replace(/^(der|die|das|den|dem|des|eine?|eine[nrms]|to|sich|\(sich\))\s+/, '').trim(), k = p1(q), k2 = fold2(q);
  const ws = k.split(/[^a-z]+/).filter(Boolean), small = HELPW[k] || (ws.length > 1 && ws.length < 4 ? ws.map(w => HELPW[w]).find(Boolean) : undefined); const base = [k, ...(PASTEN[k] ? [PASTEN[k]] : []), ...(/ed$/.test(k) ? [k.slice(0, -2), k.slice(0, -1), k.slice(0, -3)] : [])]; const hits = [...allVocab(), ...(isB1 ? window.A2W || [] : [])].map(v => { const de = p1(v.de), d2 = fold2(v.de), w = p1([v.pl || '', v.f || ''].join(' ')).split(/[^a-z]+/), en = p1(v.en), ew = en.split(/[^a-z]+/);
    const wf = fold2([v.pl || '', v.f || ''].join(' ')).split(/[^a-z]+/), sc = de === k || d2 === k2 ? 0 : w.includes(k) || k2.length > 2 && wf.includes(k2) ? 1 : de.split(/[^a-z]+/).includes(k) || ew.some(x => base.includes(x)) ? 2 : k.length < 3 ? 9 : de.startsWith(k) || d2.startsWith(k2) ? 3 : ew.some(x => x.startsWith(k)) ? 4 : k.length > 3 && !small && de.includes(k) ? 5 : 9; return [sc, v]; })
    .filter((x, i, all) => x[0] < 9 && !(PASTEN[k] && x[0] > 1 && !glossKeys(x[1].en).includes(PASTEN[k]) && (small || all.some(y => glossKeys(y[1].en).includes(PASTEN[k]))))).sort((a, b) => a[0] - b[0]).slice(0, 5).map(x => x[1]);
  const rules = (small && HELPW[k] && k.includes(' ') ? [] : ruleHits(k)).filter(x => !small || x[2] !== small[2]).slice(0, 6);
  box.innerHTML = (small ? `<div class="hhit"><div><div class="w" lang="de">${esc(small[0])}</div><div class="e">${esc(small[1])}</div>${small[2] ? `<a class="rl" href="#${small[2]}">See the rule${isB1 && /^k\d-|^k1[0-3]-/.test(small[2]) ? ' (in the A2 course)' : ''} ${ic('right')}</a>` : ''}</div></div>` : '') + rules.map(([g, x, h, n]) => `<div class="hhit"><div><div class="w" lang="de">${esc(g.title)}</div><div class="e">${esc((x.t || '').replace(/^./, c => c.toUpperCase()))}</div><a class="rl" href="#${h}">${KN(n)}: open the lesson ${ic('right')}</a></div></div>`).join('') + (hits.length ? hits.map(v => `<div class="hhit">${sayW(v.de)}<div><div class="w">${deHTML(v.de)}${formText(v) ? ` <span class="note">${esc(formText(v))}</span>` : ''}</div><div class="e">${esc(v.en)}</div>${v.ex ? `<div class="x">${T(v.ex)}<span class="note">${v.a2 ? 'A2, ' + (v.a2 === 13 ? 'Extra' : 'Kapitel ' + v.a2) : KN(+/^k(\d+)/.exec(v.id)[1])}</span></div>` : ''}</div></div>`).join('')
    : small || rules.length ? '' : '<p class="note">Not in your chapter words yet.</p>');
}
/* something is deleted only with a second tap */
function sure2(b, text) { if (!b.dataset.sure) { b.dataset.sure = Date.now(); const old = b.innerHTML; b.textContent = text; b.classList.add('sure'); setTimeout(() => { if (b.isConnected) { b.innerHTML = old; delete b.dataset.sure; b.classList.remove('sure'); } }, 5000); return false; } return Date.now() - b.dataset.sure > 350; }
function closeHelp() { const b = $('#helpbox'); if (b.hidden) return; b.hidden = true; if (history.state && history.state.h) { helpBack = 1; history.back(); } }
let helpBack = 0;
function openHelp() {
  if (!(history.state && history.state.h)) history.pushState({ ...(history.state || {}), h: 1 }, '');
  const sel = String(getSelection ? getSelection() : '').trim().slice(0, 200);
  const b = $('#helpbox'); b.hidden = false; const q = $('#hq'); if (sel) q.value = sel; helpSearch(q.value); q.focus(); q.select();
}
function askOut(to) {
  const q = $('#hq').value.trim(); if (!q) { toast('Type a word or question first.'); $('#hq').focus(); return; }
  if (to === 'dict') return open('https://www.dict.cc/?s=' + encodeURIComponent(q), '_blank', 'noopener');
  const where = CUR.n && CUR.n <= LAST && !isB1 && !NOBOOK ? `, Netzwerk A2 Kapitel ${CUR.n}` : '';
  const prompt = `I am learning German at ${LV} level${where}. Answer briefly and simply in English, with 2 short German example sentences. My question: ${q}`;
  open((to === 'claude' ? 'https://claude.ai/new?q=' : 'https://chatgpt.com/?q=') + encodeURIComponent(prompt), '_blank', 'noopener');
}
document.addEventListener('input', e => { if (e.target.id === 'hq') helpSearch(e.target.value); });
document.addEventListener('input', e => { if (!e.target.classList.contains('tkr')) return; const id = e.target.closest('.talk').dataset.talk, t = e.target.value / 1000 * VOICE[id].d; TALK.to = 0; TALK.pos[id] = t; if (playEnd && TALK.id === id && !PLAYER.paused) PLAYER.currentTime = t; else talkShow(id, false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeHelp(); });
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.ts')) { e.preventDefault(); e.target.click(); } });

/* ---------------- events ---------------- */
/* Next is a link without an address while it only turns a page: Enter and Space must work too. A double tap is one step */
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat && e.target.id === 'nextbtn' && e.target.dataset.act) { e.preventDefault(); e.target.click(); } });
let nextAt = 0;
document.addEventListener('click', e => { if (!e.isTrusted || !e.target.closest('#nextbtn')) return; if (Date.now() - nextAt < 350) { e.preventDefault(); e.stopImmediatePropagation(); } else nextAt = Date.now(); }, true);
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const act = b.dataset.act, K = KAP[CUR.n];
  if (act === 'sayw') { e.preventDefault(); $$('.say.playing').forEach(x => x.classList.remove('playing')); b.classList.add('playing'); const run0 = TTS.run + 1; await sayWord(b.dataset.w); if (TTS.run === run0) b.classList.remove('playing'); }
  else if (act === 'say') { e.preventDefault(); stopSpeak(); b.classList.add('playing'); const ful = $('small[hidden]', b); if (ful) ful.hidden = false; TTS.busy = true; const run = TTS.run; await speakOne(b.dataset.t in FILL && !hasVox(b.dataset.t) ? FILL[b.dataset.t] : b.dataset.t, 0, +b.dataset.r || 1); if (run === TTS.run) { b.classList.remove('playing'); TTS.busy = false; } }
  else if (act === 'sayall') { stopSpeak(); const run = TTS.run; b.classList.add('playing'); for (const w of b.dataset.t.split('. ')) { if (run !== TTS.run) break; if (hasRec(w)) await playRec(w); else await speakOne(w); if (run !== TTS.run) break; await sleep(450); } b.classList.remove('playing'); }
  else if (act === 'play') { const h = K.hoeren.find(x => x.id === b.dataset.h); const sel = b.parentElement.querySelector('select'); playLines(h.lines.map(l => ({ ...l, r: +sel.value })), b); }
  else if (act === 'playx') { const x = K.sprechen.find(x => x.id === b.dataset.x); playLines(x.t === 'talk' ? [{ s: 'A', t: x.model }] : x.model, b); }
  else if (act === 'stop') stopSpeak();
  else if (act === 'tkplay') { const id = b.closest('.talk').dataset.talk; if (playEnd && TALK.id === id && !PLAYER.paused) stopSpeak(); else talkPlay(id, TALK.pos[id] || 0); }
  else if (act === 'tkline') { const el = b.closest('.talk'), id = el.dataset.talk, i = +b.dataset.i, V = VOICE[id]; b.classList.add('en'); talkPlay(id, V.s[i], V.s[i + 1] || 0); }
  else if (act === 'tkat') { const id = b.dataset.id, V = VOICE[id], i = +b.dataset.i; talkPlay(id, V.s[i], V.s[+b.dataset.j + 1] || 0); }
  else if (act === 'tktext') { const el = b.closest('.talk'), on = el.dataset.text !== '1'; el.dataset.text = on ? '1' : '0'; $('.tkls', el).hidden = !on; b.textContent = on ? 'Hide the text' : 'Show the text'; }
  else if (act === 'tken') { const el = b.closest('.talk'), on = !el.classList.contains('allen'); el.classList.toggle('allen', on); b.textContent = on ? 'Hide the English' : 'Show all in English'; }
  else if (act === 'tkrate') { TALK.rate = TALK.rate === 1 ? .8 : 1; $$('.tks').forEach(x => x.textContent = TALK.rate === 1 ? '1×' : 'slow'); PLAYER.defaultPlaybackRate = PLAYER.playbackRate = TALK.rate; }
  else if (act === 'qc') {
    const box = b.closest('.qci'), ok = $('[data-r]', box), good = b === ok, gp = $('.gp', box), w = $('.qw', box);
    $$('.chip', box).forEach(x => { x.disabled = true; x.classList.toggle('ok', x === ok); x.classList.toggle('no', x === b && !good); });
    if (gp) { gp.textContent = ok.textContent; gp.classList.add('in'); } w.insertAdjacentHTML('afterbegin', `<b>${good ? 'Right.' : 'Not yet.'}</b> `); w.hidden = false;
  }
  else if (act === 'en') toggleEN();
  else if (act === 'ts') { const e = b.nextElementSibling, open = e.hidden, y = b.getBoundingClientRect().top; $$('.ts.on', b.closest('.text')).forEach(x => { x.classList.remove('on'); x.setAttribute('aria-expanded', 'false'); x.nextElementSibling.hidden = true; });
    if (open) { e.hidden = false; b.classList.add('on'); b.setAttribute('aria-expanded', 'true'); } let d = b.getBoundingClientRect().top - y; const nb = $('.nextbar'), low = e.getBoundingClientRect().bottom - d - Math.min(innerHeight, nb ? nb.getBoundingClientRect().top : innerHeight) + 14; if (open && low > 0) d += low; if (d) scrollBy({ top: d, behavior: 'instant' }); }
  else if (act === 'level') setLevel(b.dataset.l);
  else if (act === 'theme') { try { if (b.dataset.v) localStorage.setItem('a2:theme', b.dataset.v); else localStorage.removeItem('a2:theme'); } catch (err) { } applyTheme(); showSettings(); }
  else if (act === 'print') window.print();
  else if (act === 'bt') { const r = window.BUCH[CUR.n][+b.dataset.i], p = await getDoc('prog-k' + CUR.n); p.bd = p.bd || {}; p.bx = p.bx || {}; r.ids.forEach(id => { p.bd[id] = b.checked; }); if (b.checked && r.ids.some(id => !p.bx[id])) { r.ids.forEach(id => { p.bx[id] = 1; }); addXP(15, 'b'); confetti(40); toast('+15 XP. Gut gehört!'); }
    save('prog-k' + CUR.n); b.closest('.wr').classList.toggle('known', b.checked); const box = b.closest('.wles'); $('.wn', box).textContent = `${$$('.wr.known', box).length}/${$$('.wr', box).length}`; pushBoard(); refreshTabs(); }
  else if (act === 'bown') { const p = await getDoc('prog-k' + CUR.n); p.bd = p.bd || {}; p.bd[b.dataset.id] = b.checked; save('prog-k' + CUR.n); b.closest('li').classList.toggle('done', b.checked); }
  else if (act === 'bdel') { const p = await getDoc('prog-k' + CUR.n); p.ba = (p.ba || []).filter(x => x.id !== b.dataset.id); save('prog-k' + CUR.n); b.closest('li').remove(); }
  else if (act === 'sent') { const x = sayList(K).find(x => x.k === b.dataset.k), p = await getDoc('prog-k' + CUR.n); stopSpeak(); $$('.wr.now').forEach(y => y.classList.remove('now')); b.classList.add('now'); speakOne(x.de, 0).then(() => b.classList.remove('now')); p.z = p.z || {};
    if (!p.z[x.k]) { p.z[x.k] = true; save('prog-k' + CUR.n); b.classList.add('known'); const box = b.closest('.wles'); $('.wn', box).textContent = `${$$('.wr.known', box).length}/${$$('.wr', box).length}`; if (sayList(K).every(y => p.z[y.k]) && await sayDone(K)) toast('+10 XP. Now try them without looking!'); } }
  else if (act === 'saygo') startSay(K);
  else if (act === 'pod10') { const day = await dayRec(); if (day.pod) return; day.pod = true; b.disabled = true; b.textContent = 'Done for today'; confetti(30); toast('+10 XP. See you tomorrow!'); addXP(10); }
  else if (act === 'check') checkSet(b.closest('.ex'));
  else if (act === 'qcheck') qCheck(b.closest('.ex'));
  else if (act === 'mine') mineRight(b.closest('li'));
  else if (act === 'qnext') qNext(b.closest('.ex'));
  else if (act === 'qgo') { const sec = b.closest('.ex'); if (!sec.classList.contains('fin')) setQ(sec, +b.dataset.i, true); }
  else if (act === 'showall') { const sec = b.closest('.ex'); sec.classList.toggle('all'); b.textContent = sec.classList.contains('all') ? 'Hide answers' : 'See all answers'; }
  else if (act === 'vplay') {
    const w = b.closest('.watch'); const fr = document.createElement('iframe');
    fr.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(b.dataset.id)}?autoplay=1&rel=0&playsinline=1`;
    fr.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; fr.allowFullscreen = true; fr.title = 'Video'; fr.className = 'vframe';
    b.replaceWith(fr);
    const mins = parseInt(($('.vdur', b) || {}).textContent) || 5; A.until = Date.now() + mins * 66000;
    if (navigator.onLine === false) return toast('This film needs the internet.');
    if (!CUR.n) return;
    const p = await getDoc('prog-k' + CUR.n); p.vw = p.vw || {};
    if (!p.vw[b.dataset.g]) { p.vw[b.dataset.g] = 1; save('prog-k' + CUR.n); addXP(5); toast('+5 XP for watching'); }
    if (!w.classList.contains('seen')) $('.wmeta b', w).append(' ✓'); w.classList.add('seen');
  }
  else if (act === 'tog') { const t = $(`[data-tog="${b.dataset.t}"]`); if (t) { t.hidden = !t.hidden; b.classList.toggle('on', !t.hidden); } }
  else if (act === 'vopen') { if (!e.target.closest('.say')) b.classList.toggle('open'); }
  else if (act === 'slide') { goSlide(+b.dataset.i); if (b.dataset.red) { const c = $(`.slide[data-s="${b.dataset.i}"]`), t = c && $('.two', c), li = c && $('.xq li.bad', c); if (t) t.dataset.v = 'q'; if (li) scrollTo({ top: Math.max(0, li.getBoundingClientRect().top + scrollY - 130), behavior: 'instant' }); } }
  else if (act === 'snext') { e.preventDefault(); goSlide(A.sl.i + 1); }
  else if (act === 'sback') goSlide(A.sl.i - 1);
  else if (act === 'pv') { b.closest('.two').dataset.v = b.dataset.v; scrollTo({ top: 0, behavior: 'instant' }); }
  else if (act === 'fixbad') fixBad(b.closest('.ex'));
  else if (act === 'early') { await showPractice('fehler', true, true); scrollTo(0, 0); }
  else if (act === 'reset') { const sec = b.closest('.ex'); if (sec.dataset.set === 'mix') showPractice('mix', true); else resetSet(sec); }
  else if (act === 'finclose') { const m = $('.finmodal'); if (m) m.remove(); }
  else if (act === 'help') { $('#helpbox').hidden ? openHelp() : closeHelp(); }
  else if (act === 'helpx') closeHelp();
  else if (act === 'ask') askOut(b.dataset.to);
  else if (act === 'half') { const li = b.closest('li'), it = A.sets[b.closest('.ex').dataset.set].items[+li.dataset.i], w = shuffle($$('.opt', li).filter(o => +$('input', o).value !== it.a && !$('input', o).checked))[0]; if (w && !isDone(li)) w.hidden = true; b.remove(); }
  else if (act === 'tk') { b.classList.toggle('ok'); tkSave(b); }
  else if (act === 'qen') { b.closest('li').classList.toggle('showtr'); b.classList.toggle('on'); }
  else if (act === 'tile') { const ord = b.closest('.order'); const inAns = b.parentElement.classList.contains('ans'); (inAns ? $('.pool', ord) : $('.ans', ord)).appendChild(b); saveDraft(b.closest('section.ex')); }
  else if (act === 'can') { const p = await getDoc('prog-k' + CUR.n); p.can = p.can || {}; p.can[b.dataset.i] = b.checked; save('prog-k' + CUR.n); }
  else if (act === 'hear') hearRow(b);
  else if (act === 'wdel') { if (!sure2(b, 'Delete?')) return; const { s } = await cardPool(CUR.n), i = s.custom.findIndex(v => v.id === b.dataset.id); if (i >= 0) { s.custom.splice(i, 1); delete s.c[b.dataset.id]; save('srs-k' + CUR.n); toast('Deleted.'); await VIEWS.notizen(K, $('#sec')); updateDueBadge(); } }
  else if (act === 'newver') { b.disabled = true; flushAll(); for (let i = 0; i < 20 && (Object.values(A.dirty).some(Boolean) || Object.values(A.busy).some(Boolean)); i++) await sleep(150); fresh(true); }
  else if (act === 'trclose') b.parentElement.hidden = true;
  else if (act === 'wgrp') { const g = +b.dataset.g, p = await getDoc('prog-k' + CUR.n), I = A.sl.list.map((x, i) => i).filter(i => A.sl.list[i].g2 === g); if (A.sl.list[A.sl.i].g2 !== g) goSlide(I.find(i => A.sl.list[i].d && !A.sl.list[i].d(p)) ?? I[0]); }
  else if (act === 'hearall') { for (const x of $$('.wr', b.closest('.wles'))) { x.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); if (!await hearRow(x)) break; await sleep(500); } }
  else if (act === 'wcover') { const on = b.closest('.wles').classList.toggle('cover'); b.setAttribute('aria-pressed', on); b.textContent = on ? 'Show the English' : 'Hide the English'; }
  else if (act === 'wquiz') startQuiz(K, +b.dataset.n);
  else if (act === 'quizall') startQuiz(null, 10);
  else if (act === 'artikel') startArtikel(K);
  else if (act === 'forms') startForms(K);
  else if (act === 'review') startReview();
  else if (act === 'fclose') closeFocus();
  else if (act === 'xneed') { try { sessionStorage.setItem('a2:sl:' + XS + 'wissen', b.dataset.i); } catch (err) { } location.hash = 'pruefung-wissen'; }
  else if (act === 'solo') startSolo(K, b.dataset.x);
  else if (act === 'vchat') voiceChat(K, b.dataset.x, b.dataset.to);
  else if (act === 'rec') recordInto(b);
  else if (act === 'book') { const s = await getDoc('settings'); s.book = +b.dataset.v; NOBOOK = !s.book; ASKBOOK = false; save('settings'); if ($('.settings')) { toast('Saved'); await showSettings(); } else { await route(); toast(NOBOOK ? 'Without the book: listen to our own dialogues' : 'Now you see the tracks of your book'); } }
  else if (act === 'ckdel') { const d = await getDoc('check'); d.l = (d.l || []).filter(x => +x.at !== +b.dataset.at); save('check'); showReview(); }
  else if (act === 'ckcopy') {
    const l = (await getDoc('check')).l || [], txt = `Sentences to check, German ${LV}\nI wrote these sentences on my learning site. The site did not know them. Is each one right? If not: what is the right sentence, and why? Please explain in easy English.\n\n${l.map((x, i) => `${i + 1}. ${srcName(x.s)} (${dayMon(x.at)})\nEnglish: ${x.q}\nMy German: ${x.v}`).join('\n\n')}`;
    try { await navigator.clipboard.writeText(txt); toast('Copied. Now send it to your teacher or paste it into Claude.'); } catch (err) { toast('Copy failed.'); }
  }
  else if (act === 'rmode') { const s = await getDoc('settings'); s.rmode = b.dataset.m; save('settings'); showReview(); }
  else if (act === 'ins') { const ta = $(`textarea[data-w="${b.dataset.id}"]`); ta.focus(); ta.setRangeText((ta.value && !/\s$/.test(ta.value.slice(0, ta.selectionStart)) ? ' ' : '') + b.dataset.t, ta.selectionStart, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input')); }
  else if (act === 'wdone') {
    const ta = $(`textarea[data-w="${b.dataset.id}"]`); const x = K.schreiben.find(x => x.id === b.dataset.id); const n = ta.value.trim().split(/\s+/).filter(Boolean).length;
    if (n < x.min) return toast(`${x.min - n} more words to go.`);
    const miss = (x.chk || []).filter(c => (ta.value.match(chkRe(c[0], c[1].includes('g') ? c[1] : c[1] + 'g')) || []).length < c[2]).map(c => c[3] + (c[2] > 1 && !/^(Two|Three|One)/.test(c[3]) ? ` (at least ${c[2]})` : '')), hb = $(`[data-hint="${x.id}"]`);
    if (miss.length && b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = 'Finish anyway'; const o = $('.wmiss', hb.parentElement); if (o) o.remove(); hb.insertAdjacentHTML('beforebegin', `<div class="whint wmiss" role="status"><p>${ic('bulb')}<span><q>I could not find: ${esc(miss.join(' · '))}</q>Add it, or tap “Finish anyway” if you said it in other words.</span></p></div>`); return; }
    const om = $('.wmiss', hb.parentElement); if (om) om.remove(); b.dataset.sure = ''; b.textContent = "I'm finished";
    const p = await getDoc('prog-k' + CUR.n); p.w = p.w || {}; if (!p.w[x.id]) { if (!req(K.schreiben).some(y => p.w[y.id])) p.wv = 2; p.w[x.id] = true; addXP(15); } save('prog-k' + CUR.n); { const nh = findHints(ta.value).length; toast(nh ? `Saved. Look at the ${nh > 1 ? nh + ' hints' : 'hint'} below your text.` : 'Great, saved!'); } refreshTabs(); pushBoard();
  }
  else if (act === 'wcopy') {
    const ta = $(`textarea[data-w="${b.dataset.id}"]`); const x = K.schreiben.find(x => x.id === b.dataset.id);
    const txt = `Du bist meine Deutschlehrerin. Ich lerne Deutsch auf Niveau ${LV}. Korrigiere meinen Text bitte.\n1) Zeig den korrigierten Text.\n2) Liste jeden Fehler: falsch → richtig, mit einer kurzen Erklärung auf Englisch.\n3) Sag, ob ich alle Punkte der Aufgabe erfüllt habe.\n4) Gib mir 2 Sätze auf A2-Niveau, die meinen Text besser machen.${isExam(x) ? '\n5) Bewerte den Text wie beim Goethe-Zertifikat A2: Aufgabenerfüllung und Sprache, jeweils 5, 3,5, 2, 0,5 oder 0 Punkte.' : x.exam ? '\n5) Bewerte den Text wie beim Goethe-Zertifikat B1: Aufgabenerfüllung, Kohärenz, Wortschatz und Strukturen.' : ''}\n\nAufgabe: ${x.task}\nPunkte: ${x.points.join('; ')}\n\nMein Text:\n${ta.value}`;
    try { await navigator.clipboard.writeText(txt); toast('Copied. Now paste it into Claude or ChatGPT.'); } catch (err) { ta.select(); toast('Copy failed. The text is selected.'); }
  }
  else if (act === 'sdone') { const p = await getDoc('prog-k' + CUR.n); p.s = p.s || {}; if (!p.s[b.dataset.id]) addXP(10); p.s[b.dataset.id] = true; save('prog-k' + CUR.n); toast('Great, keep going!'); refreshTabs(); pushBoard(); if (!b.nextElementSibling) b.insertAdjacentHTML('afterend', '<span class="donebadge">done</span>'); }
  else if (act === 'draw') { const x = K.sprechen.find(x => x.id === b.dataset.x); const kc = $('#kc-' + x.id + ' .wd'); let w; do { w = x.words[Math.floor(Math.random() * x.words.length)]; } while (x.words.length > 1 && w === kc.dataset.w); kc.dataset.w = w; kc.innerHTML = T(w); }
  else if (act === 'glogin') GO.login(); else if (act === 'glink') GO.link(); else if (act === 'gunlink') GO.unlink();
  else if (act === 'logout') { if (PUSH.can() && Notification.permission === 'granted') { await PUSH.off(); await flush('push'); } flushAll(); if (A.mode === 'cloud') { b.disabled = true; for (let i = 0; i < 30 && Object.values(A.busy).some(Boolean); i++) await sleep(100); for (let i = 0; i < 80 && !A.fb; i++) await sleep(100); if (!A.fb) { b.disabled = false; toast('No connection. Please try again when you are online.'); return; } MIR.leave(); MIR.on = false; try { await A.fb.auth().signOut(); } catch (err) { } } else { try { localStorage.removeItem('a2:who'); } catch (err) { } } try { Object.keys(sessionStorage).filter(k => k.startsWith('a2:sl:')).forEach(k => sessionStorage.removeItem(k)); } catch (err) { } location.hash = ''; location.reload(); }
  else if (act === 'export') { /* an iPhone wants the copy to start at the tap, even when the text is not ready yet */
    const make = async () => { for (const k of ['settings', 'stats', 'exam', 'exam2', 'examb', 'daily', 'duel', 'mist', 'check', 'words', ...[...Array(13)].map((_, i) => i + 1).concat([...Array(12)].map((_, i) => i + 21)).flatMap(n => ['prog-k', 'srs-k', 'write-k', 'notes-k'].map(x => x + n))]) await getDoc(k);
      for (let d = ymd().slice(0, 7); d >= '2026-12'; d = addDays(d + '-01', -1).slice(0, 7)) await getDoc('days-' + d); return JSON.stringify(A.cache); };
    let ok = 0; try { await navigator.clipboard.write([new ClipboardItem({ 'text/plain': make().then(t => new Blob([t], { type: 'text/plain' })) })]); ok = 1; } catch (err) { try { await navigator.clipboard.writeText(await make()); ok = 1; } catch (e2) { } }
    toast(ok ? 'Copied. Paste it into a note or a file and keep it.' : 'Copy failed');
  }
});
document.addEventListener('change', e => { if (e.target.matches('[data-act="rate"]')) { /* applied on next play */ } });

/* umlaut bar */
let lastField = null;
const FIELD = 'input[type=text],input:not([type]),input[type=search],textarea', VV = window.visualViewport, KEYS = matchMedia('(pointer:fine)');
document.addEventListener('focusin', e => { const t = e.target; if (!t.matches(FIELD) || t.closest('.login')) return;
  lastField = t; const x = t.closest('.ex'); $('#umlauts').hidden = !!(t.closest('.focus') || x) || !KEYS.matches; document.body.classList.add('typing'); if (x) setTimeout(aboveKeys, 350); });
/* the keyboard of a phone lies on top of the page: keep the question and its Check button above it */
function aboveKeys() {
  const a = document.activeElement, x = a && a.matches(FIELD) && a.closest('.ex'), up = !!VV && document.documentElement.clientHeight - VV.height > 120;
  document.body.classList.toggle('kb', up && !!x); if (!x) return; if (!up) { $('.exbar', x).scrollIntoView({ block: 'nearest' }); return; }
  document.body.style.setProperty('--kb', Math.round(document.documentElement.clientHeight - VV.height) + 'px');
  const over = $('.exbar', x).getBoundingClientRect().bottom + 14 - VV.offsetTop - VV.height; if (over > 0) scrollBy({ top: over, behavior: 'smooth' });
}
if (VV) VV.addEventListener('resize', aboveKeys);
/* a click takes the focus out of a text field before it reaches its button: whatever then moves on the page waits until the click is over */
let tapOn = false; document.addEventListener('pointerdown', () => { tapOn = true; }, true); for (const e of ['pointerup', 'pointercancel']) document.addEventListener(e, () => { tapOn = false; }, true);
const afterTap = (f, n = 0) => setTimeout(() => tapOn && n < 60 ? afterTap(f, n + 1) : f(), 40);
document.addEventListener('focusout', () => setTimeout(() => afterTap(() => { const a = document.activeElement; if (!a || !a.matches('input:not([type=radio]):not([type=checkbox]),textarea')) { $('#umlauts').hidden = true; document.body.classList.remove('typing', 'kb'); } }), 110));
document.addEventListener('pointerdown', e => { const b = e.target.closest('[data-ch]'); if (!b || !lastField) return; e.preventDefault(); lastField.setRangeText(b.dataset.ch, lastField.selectionStart, lastField.selectionEnd, 'end'); lastField.dispatchEvent(new Event('input', { bubbles: true })); lastField.focus(); });

/* ---------------- Goethe practice exam and the bridge to B1 (data: chapters/exam.js) ---------------- */
/* XN = questions in Lesen and in Hören, XM = points for each part */
const BR = window.BRIDGE, XN = isB1 ? 30 : 20, XM = isB1 ? 100 : 25, XB = isB1 ? 'examb' : 'exam', XALL = !isB1 && window.EXAM2 ? ['exam', 'exam2'] : [XB];
/* A2 has two exams. EX = the open one, XE = its number, XD = where its answers are saved, XS = its places in the browser. What does not belong to one exam (ticks, bridge to B1) is always in XB */
let XE = 1, EX = window.EXAM, XD = XB, XS = isB1 ? 'xb-' : 'x-';
function pickExam(n) { XE = XALL[n - 1] ? +n : 1; XD = XALL[XE - 1]; if (XE === 2) { EX = { ...window.EXAM, ...window.EXAM2 }; XS = 'x2-'; } else { EX = window.EXAM; XS = isB1 ? 'xb-' : 'x-'; } }
try { pickExam(+localStorage.getItem('a2:ex') || 1); } catch (e) { }
/* its listening texts, as soon as they have a voice */
const xTalks = () => ((window.TALKS || {})[XE === 2 ? 'ex2' : 'ex'] || []).filter(t => VOICE[t.id]);
const XP = [['lesen', 'Lesen', isB1 ? 65 : 30], ['hoeren', 'Hören', isB1 ? 40 : 30], ['schreiben', 'Schreiben', isB1 ? 60 : 30], ['sprechen', 'Sprechen', 15]];
const xDoc = async (n = XD) => { const d = await getDoc(n); d.a = d.a || {}; d.r = d.r || {}; d.s = d.s || {}; d.t = d.t || {}; d.b = d.b || {}; d.c = d.c || {}; return d; };
const rnd = x => Math.round(x * 100) / 100;
/* points out of 25 for each part, null while a part is still open */
function xPoints(d) {
  const all = (ids) => ids.every(i => d.s[i] != null) ? ids.reduce((a, i) => a + d.s[i], 0) : null, w = all(['w1', 'w2']);
  if (isB1) { const pc = n => n == null ? null : Math.round(n / XN * 100); return { lesen: pc(d.r.lesen), hoeren: pc(d.r.hoeren), schreiben: all(['w1', 'w2', 'w3']), sprechen: all(['s1', 's2', 's3', 's4']) }; }
  return { lesen: d.r.lesen == null ? null : rnd(d.r.lesen * 1.25), hoeren: d.r.hoeren == null ? null : rnd(d.r.hoeren * 1.25), schreiben: w == null ? null : rnd(Math.round(w) * 1.25), sprechen: all(['s1', 's2', 's3', 's4']) };
}
function xVerdict(p) {
  const v = Object.values(p); if (v.some(x => x == null)) return null; if (isB1) { const n = v.filter(x => x >= 60).length; return { n, ok: n === 4 }; } const wr = p.lesen + p.hoeren + p.schreiben, tot = wr + p.sprechen;
  return { tot: rnd(tot), wr: rnd(wr), ok: tot >= 60 && wr >= 45 && p.sprechen >= 15 };
}
/* the better result of the two exams, for the card on the home page */
async function xBest() { let b = null; for (const n of XALL) { const v = xVerdict(xPoints(await xDoc(n))); if (v && (!b || (isB1 ? v.n > b.n : v.tot > b.tot))) b = v; } return b; }
const xLeft = k => { try { return +(localStorage.getItem('a2:' + A.uid + ':' + XS + 't:' + k) || 0); } catch (e) { return 0; } };
const xSet = (k, v) => { try { if (v) localStorage.setItem('a2:' + A.uid + ':' + XS + 't:' + k, v); else localStorage.removeItem('a2:' + A.uid + ':' + XS + 't:' + k); } catch (e) { } };
setInterval(() => { const e = $('.xclock'); if (!e) return; const end = xLeft(e.dataset.k); if (!end) { e.hidden = true; return; } const s = Math.round((end - Date.now()) / 1000); e.hidden = false; e.classList.toggle('low', s < 300);
  e.textContent = s > 0 ? `${Math.floor(s / 60)}:${pad(s % 60)}` : 'Time is up'; if (s > 0) A.until = Date.now() + 60000; }, 500);
const xTips = k => `<details class="fold card"><summary>Tips for this part</summary><ul class="points">${EX.tips[k].map(t => `<li>${esc(t)}</li>`).join('')}</ul></details>`;
/* rough self marking: honest steps instead of single points */
const xRate = (id, max, val, lb) => { const st = lb ? [1, .8, .6, .3].map((f, i) => [f, ...lb[i]]) : [[1, 'Very good', 'everything said, few mistakes'], [.8, 'Good', 'everything said, some mistakes'], [.6, 'Okay', 'one thing missing or many mistakes'], [.3, 'Difficult', 'only a few sentences']];
  return `<div class="xrate" data-id="${id}">${st.map(([f, b, sm]) => { const v = Math.round(max * f); return `<button data-act="xrate" data-v="${v}" class="${val === v ? 'on' : ''}"><b>${b}</b><small>${sm}</small><i>${v} / ${max}</i></button>`; }).join('')}</div>`; };
/* writing: the two criteria of the Goethe marking sheet, with its fixed steps */
const XCR = [['e', 'The task', [[5, 'All three points are clear', 'and du or Sie fits'], [3.5, 'Two points are clear', 'or one is clear and two are only half there'], [2, 'One point is clear', 'and one is half there'], [.5, 'Only a little fits', ''], [0, 'Off topic or far too short', '']]],
  ['s', 'The language', [[5, 'Easy to read', 'small mistakes only'], [3.5, 'Several mistakes', 'but everything is clear'], [2, 'Several mistakes', 'and some parts are hard to understand'], [.5, 'Hard to understand', 'in most parts'], [0, 'Not clear at all', '']]]];
/* B1: the four criteria of the marking sheet in two steps, 40 + 40 + 20 points */
const XCRB = [['e', 'The task', [[1, 'Everything is there', 'every point, well connected, right greeting'], [.75, 'Almost everything', 'one point is short'], [.5, 'Half of it', 'or the sentences are not connected'], [.25, 'Only a little fits', ''], [0, 'Off topic or far too short', 'then the whole text gets 0']]],
  ['s', 'The language', [[1, 'Very good', 'different words, longer sentences, few mistakes'], [.75, 'Good', 'some mistakes, but everything is clear'], [.5, 'Simple', 'short sentences or many mistakes, still clear'], [.25, 'Hard to understand', 'in some parts'], [0, 'Not clear', 'in most parts']]]];
const xRate2 = (x, s) => (isB1 ? XCRB : XCR).map(([c, t, st], k) => `<p class="kick xk">${t}</p><div class="xrate xr1" data-id="${x.id + c}" data-sum="${x.id}">${st.map(([v0, b, sm]) => { const m = isB1 ? x.pts[k] : 5, v = isB1 ? v0 * m : v0; return `<button data-act="xrate" data-v="${v}" class="${s[x.id + c] === v ? 'on' : ''}"><b>${b}</b><small>${sm}</small><i>${v} / ${m}</i></button>`; }).join('')}</div>`).join('');
/* the answers of a question: matching has letters, the rest has its own answers. A2 matching: a to f and X */
const xOpts = (T1, it) => T1.match ? [...(T1.match === 1 ? 'abcdefX' : T1.match)] : it.o, xRight = (T1, it) => typeof it.a === 'string' ? xOpts(T1, it).indexOf(it.a) : it.a;
const hOpts = (t, it) => it.t === 'tf' ? (isB1 ? ['Richtig', 'Falsch'] : ['Ja', 'Nein']) : it.t === 'who' ? t.who : it.o, hRight = it => it.t === 'tf' ? (it.a ? 0 : 1) : it.a;
/* after the exam: the numbers of the wrong answers, a tap opens the part */
const redOnes = (P, a, L) => { let no = 0; const o = P.map((rs, i) => { const w = rs.map((r, j) => a[no + j] === r ? 0 : no + j + 1).filter(Boolean); no += rs.length; return w.length ? `<button class="lnk" data-act="slide" data-red="1" data-i="${i}"><b>${esc(L[i].l.replace(/ · .*/, ''))}</b>: ${w.length > 1 ? 'questions' : 'question'} ${w.join(', ')}</button>` : ''; }).join(''); return o ? `<div class="redo"><p class="note">Wrong answers. Tap to look at them:</p>${o}</div>` : ''; };
const lessonHTML = (cls, back, k) => `<div id="sec" class="s-${cls}"></div><div class="nextbar"><div class="nbin"><button class="btn ghost" id="backbtn" data-act="sback" hidden>${ic('back')}<span class="bl">Back</span></button>${k ? `<span class="xclock" data-k="${k}" hidden></span>` : ''}${k === 'hoeren' ? `<button class="xclock" id="xrb" data-act="xrp" hidden>${ic('play')}<i></i><span></span></button>` : ''}<button class="btn ghost" id="xbtn" data-act="snext" hidden>Extra</button><a class="btn" id="nextbtn" href="${back}"></a></div></div>`;
/* one answer of a listening question: a word or a picture */
const hOpt = (t, it, o, j, q, my, right, fin) => `<label class="opt${it.t === 'pic' ? ' pc' : ''}${fin && j === right ? ' right' : ''}"><input type="radio" name="h${q}" data-xh="${q}" value="${j}" ${my === j ? 'checked' : ''} ${fin ? 'disabled' : ''}><span>${it.t === 'pic' ? `<b>${'abc'[j]}</b><img src="pics/${it.p[j]}.svg" alt="${esc(o)}" width="72" height="72">${fin ? `<small>${esc(o)}</small>` : ''}` : it.t === 'mc' && !isB1 ? `<b>${'abc'[j]}</b>${esc(o)}` : esc(o)}</span></label>`;
/* Teil 2: nine pictures and five lines. Tap a line, then its picture; every picture fits only once */
const LET = 'abcdefghi';
function hMatch(t, from, me, fin) {
  const cur = fin ? -1 : t.items.findIndex((_, i) => me[from + i] == null), own = j => t.items.findIndex((_, i) => me[from + i] === j), right = j => t.items.findIndex(it => it.a === j);
  return `<div class="xpics">${t.pics.map(([p, w], j) => { const ex = t.ex[1] === j, i = ex ? -1 : own(j), r = right(j), cap = ex ? t.ex[0] : fin ? w : i >= 0 ? t.items[i].q : ''; return `<button ${ex || fin ? 'disabled' : `data-act="xpic" data-j="${j}"`} class="${ex ? 'exa' : ''}${i >= 0 ? ' pme' : ''}${fin && r >= 0 ? ' pok' : ''}"><b>${LET[j]}</b><img src="pics/${p}.svg" alt="${esc(w)}" width="72" height="72"><small>${ex ? '<i>Beispiel</i> ' : ''}${esc(cap)}</small></button>`; }).join('')}</div>
    <ol class="xq xl" start="${from + 1}">${t.items.map((it, i) => { const my = me[from + i], ok = my === it.a; return `<li data-n="${from + i + 1}" class="${fin ? ok ? 'ok' : 'bad' : ''}">${fin ? `<div class="xrow"><i>${from + i + 1}</i><span>${esc(it.q)}</span><em>${my != null && !ok ? `<s>${LET[my]}</s> ` : ''}${LET[it.a]}</em></div>${ok ? '' : `<button class="lnk tka" data-act="tkat" data-id="${esc(t.id)}" data-i="${it.at[0]}" data-j="${it.at[1]}">${ic('head')} Listen to this part again</button>`}` : `<button class="xrow${i === cur ? ' on' : ''}" data-act="xrow" data-q="${from + i}" aria-pressed="${i === cur}"><i>${from + i + 1}</i><span>${esc(it.q)}</span><em>${my != null ? LET[my] : ''}</em></button>`}</li>`; }).join('')}</ol>${fin ? '' : '<p class="note xexa">Tap a line, then its picture.</p>'}`;
}

/* Hören like in the real exam: one long recording runs by itself and the page follows it. VOICE[…].m = [second, Teil, number, kind], see voices/exam.py */
const XR = { on: false, play: false, t: 0, at: -1, lock: null };
const xrV = () => isB1 ? null : VOICE[(XE === 2 ? 'ex2' : 'ex') + '-full'], xrKey = () => 'a2:' + A.uid + ':' + XS + 'run';
const xrPos = () => { try { return +(localStorage.getItem(xrKey()) || 0); } catch (e) { return 0; } };
const xrKeep = t => { try { if (t > 3) localStorage.setItem(xrKey(), Math.floor(t)); else localStorage.removeItem(xrKey()); } catch (e) { } };
const xrMin = s => `${Math.max(1, Math.round(s / 60))} min`;
function xrText(teil, nr, kind, left) {
  const s = `<b>${Math.max(1, Math.ceil(left))} s</b>`;
  return kind === 'i' ? 'Instructions' : kind === 'r' ? `${nr ? `Read question ${nr}` : teil === 2 ? 'Look at the pictures' : 'Read the questions'} ${s}` : kind === 'a' ? `Choose your answer ${s}` : kind === 'e' ? 'The end. Check your answers' : `Listen${nr ? ` to number ${nr}` : ''} <i>${teil === 2 || teil === 3 ? 'only once' : kind === '2' ? 'second time' : 'first time'}</i>`;
}
/* everything on the page that depends on the second we are at */
function xrShow() {
  const V = xrV(), box = $('.s-hoeren'); if (!V || !box) return; box.classList.toggle('xr', XR.on); const b = $('#xrb'); if (b) { b.hidden = !XR.on; b.classList.toggle('on', XR.play); b.setAttribute('aria-label', XR.play ? 'Pause' : 'Go on'); const t = mmss(Math.max(0, V.d - XR.t)); if ($('span', b).textContent !== t) $('span', b).textContent = t; }
  if (!XR.on) return $$('.xq li.now', box).forEach(l => l.classList.remove('now'));
  let i = 0; while (i + 1 < V.m.length && V.m[i + 1][0] <= XR.t + .05) i++; const [from, teil, nr, kind] = V.m[i], to = V.m[i + 1] ? V.m[i + 1][0] : V.d;
  $$('.xnow', box).forEach(e => { const k = +e.dataset.t, h = k < teil ? 'This part is over' : k > teil ? 'This part comes later' : XR.play ? xrText(teil, nr, kind, to - XR.t) : 'Paused. Go on with the button below'; if (e.dataset.h !== h) { e.dataset.h = h; $('span', e).innerHTML = h; } e.classList.toggle('cur', k === teil); $('i.p', e).style.width = k === teil ? Math.min(100, (XR.t - from) / (to - from) * 100) + '%' : 0; });
  if (i === XR.at) return; const old = V.m[XR.at] || [0, 0, 0]; XR.at = i;
  if (teil !== old[1] && XR.play) { const S = A.sl, k = S ? S.list.findIndex(x => x.teil === teil) : -1; if (k >= 0 && S.i !== k) goSlide(k); }
  $$('.xq li', box).forEach(l => l.classList.toggle('now', !!nr && +l.dataset.n === nr));
  if (!nr && kind === 'r' && XR.play && A.sl && A.sl.list[A.sl.i].teil === teil) { const c = $('.slide:not([hidden]) .xhq', box); if (c) scrollTo({ top: c.getBoundingClientRect().top + scrollY - 84, behavior: 'smooth' }); }
  if (nr && nr !== old[2] && XR.play && A.sl && A.sl.list[A.sl.i].teil === teil) { const l = $('.xq li.now', box); if (l) { const r = l.getBoundingClientRect(); if (r.top < 100 || r.bottom > innerHeight - 110) l.scrollIntoView({ block: 'center', behavior: 'smooth' }); } }
}
/* the phone must not go dark while the exam runs */
async function xrLock(on) { try { if (!on) { const l = XR.lock; XR.lock = null; if (l) await l.release(); } else if ('wakeLock' in navigator && !XR.lock) { XR.lock = await navigator.wakeLock.request('screen'); XR.lock.addEventListener('release', () => { XR.lock = null; }); } } catch (e) { } }
document.addEventListener('visibilitychange', () => { if (!document.hidden && XR.play) { xrLock(true); XR.t = PLAYER.currentTime; xrShow(); } });
function xrRun(from) {
  stopSpeak(); const V = xrV(), run = TTS.run; XR.on = XR.play = true; XR.t = from; XR.at = -1; TTS.busy = true; let set = !from, kept = from;
  const off = () => { ['onended', 'onerror', 'ontimeupdate', 'onloadedmetadata', 'onpause', 'onplay'].forEach(k => PLAYER[k] = null); };
  const stop = () => { XR.play = false; xrKeep(XR.t); xrLock(false); if (run === TTS.run) TTS.busy = false; xrShow(); };
  const fin = playEnd = () => { if (playEnd !== fin) return; playEnd = null; off(); stop(); }; /* another sound starts, or the page is left */
  PLAYER.onloadedmetadata = () => { if (!set) { set = true; PLAYER.currentTime = from; } };
  PLAYER.ontimeupdate = () => { if (!set) { if (PLAYER.readyState) { set = true; PLAYER.currentTime = from; } return; } if (PLAYER.seeking) return; XR.t = PLAYER.currentTime; lastAct = Date.now(); if (Math.abs(XR.t - kept) > 4) { kept = XR.t; xrKeep(kept); } xrShow(); };
  /* pause and play also come from the lock screen or the headphones */
  PLAYER.onpause = () => { if (!PLAYER.ended && playEnd === fin) stop(); }; PLAYER.onplay = () => { if (playEnd !== fin) return; XR.play = true; TTS.busy = true; xrLock(true); xrShow(); };
  PLAYER.onended = () => { if (playEnd !== fin) return; playEnd = null; off(); stop(); XR.on = false; XR.t = 0; xrKeep(0); xrShow(); const S = A.sl, k = S ? S.list.findIndex(x => x.hand) : -1; if (k >= 0) goSlide(k); toast('The listening part is over. Hand in your answers.'); };
  PLAYER.onerror = () => { if (playEnd !== fin) return; fin(); toast('The sound did not load. Are you online?'); };
  PLAYER.src = 'audio/' + V.f; PLAYER.defaultPlaybackRate = PLAYER.playbackRate = 1;
  if ('mediaSession' in navigator && window.MediaMetadata) navigator.mediaSession.metadata = new MediaMetadata({ title: `Exam ${XE}, Hören`, artist: 'Deutsch ' + LV, artwork: [{ src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' }] });
  PLAYER.play().catch(() => { if (playEnd === fin) fin(); }); xrLock(true); xrShow();
}
const xrStart = at => { const V = xrV(); return `<div class="card"><h2>Four parts, 20 questions</h2><p class="sit">Like in the real exam: one tap, then everything runs by itself. You get time to read. Teil 1 and Teil 4 play twice, Teil 2 and Teil 3 only once.</p><div class="xgo">${at ? `<button class="btn full big" data-act="xrgo" data-at="${at}">Go on, ${xrMin(V.d - at)} left</button><button class="btn full ghost" data-act="xrgo" data-at="0">Start from the beginning</button><button class="btn full ghost" data-act="xroff">Stop it and practise freely</button>` : `<button class="btn full big" data-act="xrgo" data-at="0">Start the exam, ${xrMin(V.d)}</button>`}</div><p class="note" style="text-align:center;margin:12px 0 0">${at ? 'You can stop at any time and go on later.' : 'Headphones help. Or tap Next and practise freely: then you play every text yourself, as often as you like.'}</p></div>${xTips('hoeren')}`; };
const xStart = (k, min, what) => `<div class="card"><h2>${what}</h2><p class="sit">Do it like in the real exam: no dictionary, no phone, no English. The answers come at the end.</p><button class="btn full big" data-act="xgo" data-k="${k}" data-min="${min}">Start the ${min} minutes</button><p class="note" style="text-align:center;margin:12px 0 0">Or tap Next and work without a clock.</p></div>${xTips(k)}`;

async function showExam(k) {
  XR.on = XR.play = false; const d = await xDoc(), p = xPoints(d), v = xVerdict(p); CUR = { n: 0, sec: '' }; setNav(''); document.body.dataset.c = 'x'; A.sl = null;
  if (!k) {
    main().className = 'full'; const open = XP.find(x => p[x[0]] == null), n = XP.filter(x => p[x[0]] != null).length;
    const got = Object.values(p).reduce((a, x) => a + (x || 0), 0), st = []; for (const x of XALL) { const q = xPoints(await xDoc(x)), w = xVerdict(q), c = Object.values(q).filter(y => y != null).length; st.push(w ? isB1 ? `${w.n} of 4 passed` : `${w.tot} of 100 points` : c ? `${c} of 4 parts done` : 'not started'); }
    main().innerHTML = `<section class="hero ch"><div class="scene">${window.SCENE(13)}</div><div class="panel"><div class="pin"><a class="lback" href="#">${ic('back')}<span>All chapters</span></a>
      <h1>${LV} practice exam${XALL[1] ? ' ' + XE : ''}</h1><p class="ps">${v ? isB1 ? `${v.n} of 4 parts passed` : `${v.tot} of 100 points · ${v.ok ? 'passed' : 'not passed yet'}` : n ? `${n} of 4 parts done${isB1 ? '' : ` · ${rnd(got)} points so far`}` : `Four parts like in the Goethe exam, about ${isB1 ? '3 hours' : '1 hour 45 minutes'}. You can stop after each part.`}</p><div class="bar"><i style="width:${v ? isB1 ? v.n * 25 : Math.min(100, v.tot) : n * 25}%"></i></div></div></div></section>
    ${XALL[1] ? `<div class="xpick" role="group" aria-label="Which exam?">${XALL.map((_, i) => `<button data-act="xpick" data-n="${i + 1}" class="${XE === i + 1 ? 'on' : ''}" aria-pressed="${XE === i + 1}"><b>Exam ${i + 1}</b><small>${st[i]}</small></button>`).join('')}</div>` : ''}
    <section class="tiles x4">${XP.map(([id, l, m]) => { const x = p[id], cur = open && open[0] === id; const okp = x != null && x >= XM * .6; return `<a class="st${okp ? ' done' : ''}${cur ? ' cur' : ''}" href="#pruefung-${id}">${spot(id)}<span class="stt"><b>${l}</b><small>${x != null ? `${x} of ${XM} points` : m + ' minutes'}</small></span>${okp ? `<i class="mk">${ic('tick')}</i>` : cur ? `<span class="go">Start ${ic('arrow')}</span>` : ''}</a>`; }).join('')}</section>
    <div class="page">${v ? `<div class="card xres ${v.ok ? 'ok' : ''}"><div class="ring" style="--p:${isB1 ? v.n * 25 : v.tot}"><b class="score">${isB1 ? v.n + '/4' : v.tot}</b></div><div><h2>${v.ok ? 'Bestanden!' : 'Noch nicht ganz'}</h2><p>${isB1 ? `${XP.map(x => `${x[1]} <b>${p[x[0]]}</b>`).join(', ')}. You need 60 in every part.` : `Lesen, Hören and Schreiben: <b>${v.wr} of 75</b> (you need 45). Sprechen: <b>${p.sprechen} of 25</b> (you need 15).`}</p><p class="note">${v.ok ? 'Schreiben and Sprechen are your own marks, so stay a little careful.' : `Start with your weakest part: ${XP.reduce((a, x) => p[x[0]] < p[a[0]] ? x : a)[1]}.`}</p></div></div>` : ''}
      <a class="topic" href="#pruefung-wissen"${v ? ' style="margin-top:20px"' : ''}><span class="tn">${LV}</span><span class="t"><b>What you must know</b><small>${isB1 ? 'Hören, Sprechen and Schreiben' : 'Hören, Sprechen, Schreiben and Lesen'}: every part, example sentences, checklist</small></span>${ic('right')}</a>
      <h2>How the real exam works</h2><div class="card"><ul class="points xfacts"><li><b>4 parts, ${XM} points each.</b> Lesen ${XP[0][2]} min, Hören ${XP[1][2]} min, Schreiben ${XP[2][2]} min, Sprechen about 15 min with a partner.</li>${isB1 ? '<li><b>You need 60 points in every part.</b> You can take the four parts together or on different days, and repeat only the part that went wrong.</li><li><b>Words:</b> Goethe has an official word list for B1. Every new word on it is in this course, as an important word or an extra word of a chapter.</li>' : '<li><b>You pass with 60 of 100.</b> At least 45 of 75 in the first three parts together, and at least 15 of 25 in Sprechen.</li>'}<li>No dictionary and no phone.</li></ul><p class="note">${isB1 ? 'The four parts above are' : 'Exam 1 and Exam 2 above are'} our own. They have the same form as the Goethe exam, but they are not from the Goethe-Institut.</p></div>
      <h2>Two official exams, free</h2><div class="card"><p class="sit">Official papers from the Goethe-Institut with audio. Print them, or read them on the laptop, and sit at a table with a clock.</p><div class="vids">${EX.links.sets.map(s => `<div class="vid xset"><span class="t"><b>${esc(s.t)}</b><small>all four parts</small></span><a class="btn sm" href="${s.pdf}" target="_blank" rel="noopener">Paper</a><a class="btn sm ghost" href="${s.au}" target="_blank" rel="noopener">Audio</a></div>`).join('')}</div><p class="note">Links not working? Everything is on the <a href="${EX.links.page}" target="_blank" rel="noopener">Goethe practice page</a>.</p></div>
      ${isB1 ? '' : `<a class="topic" href="#b1" style="margin-top:20px"><span class="tn">B1</span><span class="t"><b>What comes next: the bridge to B1</b><small>Five B1 topics in simple English</small></span>${ic('right')}</a>`}
      ${n ? '<p style="text-align:center;margin-top:24px"><button class="btn sm ghost" data-act="xclear">Take the exam again from zero</button></p>' : ''}</div>`;
    return;
  }
  if (k === 'wissen') {
    main().className = 'lesson'; document.body.classList.add('inles'); main().innerHTML = lessonHTML('wissen', '#pruefung'); const N = window.NEED, dn = await xDoc(XB); dn.n = dn.n || {};
    $('#sec').innerHTML = LH({ back: '#pruefung', backL: 'Practice exam', title: 'What you must know', sub: 'For the Goethe ' + LV + ' exam: what you have to understand, say and write.', spot: 'test' }) + slides(XS + 'wissen', Object.entries(N).map(([id, x]) => ({ l: x.l, d: () => x.can.every((_, i) => dn.n[id + i]), h: `<div class="card"><h2>${x.l}</h2><p class="sit">${x.head}</p><ol class="xparts">${x.parts.map(([t, a, b, c]) => `<li><small>${t}</small><b>${esc(a)}</b><span>${esc(b)}</span><span class="must">${ic('tick')} ${esc(c)}</span></li>`).join('')}</ol><p class="note">${esc(x.note)}</p></div>
      <div class="card"><h2>${id === 'hoeren' ? 'Sentences you should understand' : id === 'sprechen' ? 'Sentences you should be able to say' : id === 'lesen' ? 'Sentences like in the texts' : 'Sentences you should be able to write'}</h2><ul class="xsent">${x.sent.map(([t, de]) => `<li><small>${cap(t)}</small>${T(de)}</li>`).join('')}</ul></div>
      <div class="card"><h2>Check yourself</h2><p class="sit">Tick only what you can do without help. The empty ones are your homework.</p><div class="can">${x.can.map((t, i) => `<label><input type="checkbox" data-xn="${id + i}" ${dn.n[id + i] ? 'checked' : ''}><span>${esc(t)}</span></label>`).join('')}</div></div>` })));
    await startSlides({ href: '#pruefung', label: 'Go to the practice exam' }); return;
  }
  const inf = XP.find(x => x[0] === k); if (!inf) { location.hash = 'pruefung'; return; } const at = XP.indexOf(inf), nx = XP[at + 1];
  main().className = 'lesson'; document.body.classList.add('inles'); main().innerHTML = lessonHTML(k, '#pruefung', k);
  const head = LH({ back: '#pruefung', backL: 'Practice exam', title: inf[1], sub: `Part ${at + 1} of 4 · ${inf[2]} minutes · ${XM} points`, spot: k }), done = p[k] != null, L = [];
  if (k === 'lesen') {
    const fin = d.r.lesen != null; let no = 0;
    if (!fin) L.push({ l: 'Start', d: () => !!xLeft('lesen') || Object.keys(d.a).length > 0, h: xStart('lesen', inf[2], isB1 ? 'Five parts, 30 questions' : 'Four texts, 20 questions') });
    EX.lesen.forEach((T1, ti) => { const from = no; no += T1.items.length;
      L.push({ l: T1.l + (fin ? ` · ${T1.items.filter((it, i) => d.a[from + i] === xRight(T1, it)).length}/${T1.items.length}` : ''), d: () => fin ? T1.items.every((it, i) => d.a[from + i] === xRight(T1, it)) : T1.items.every((_, i) => d.a[from + i] != null), h: `<div class="two" data-v="t"><div class="pswitch"><button data-act="pv" data-v="t">Text</button><button data-act="pv" data-v="q">Questions</button></div><div class="tx"><div class="text" lang="de"><div class="meta">${esc(T1.kind)}</div>${T1.html}</div><button class="btn full toq" data-act="pv" data-v="q">Go to the questions ${ic('arrow')}</button></div>
        <div class="stick"><div class="card noen" lang="de"><p class="instr">${esc(T1.instr)}</p><ol class="xq${T1.match ? T1.match === 1 ? ' m' : ' m m6' : T1.tf ? ' tf' : ''}" start="${from + 1}">${T1.items.map((it, i) => { const q = from + i, opts = xOpts(T1, it), me = d.a[q], right = xRight(T1, it);
          return `<li class="${fin ? me === right ? 'ok' : 'bad' : ''}"><div class="q"><i>${q + 1}</i><span>${esc(it.q)}</span></div><div class="opts">${opts.map((o, j) => `<label class="opt${fin && j === right ? ' right' : ''}"><input type="radio" name="x${q}" data-xq="${q}" value="${j}" ${me === j ? 'checked' : ''} ${fin ? 'disabled' : ''}><span>${T1.match || T1.tf ? '' : `<b>${'abc'[j]}</b>`}${esc(o)}</span></label>`).join('')}</div>${fin ? `<p class="xwhy" lang="en">${me === right ? '' : me == null ? '<b>No answer.</b> ' : '<b>Not quite.</b> '}${xpl(it.e)}</p>` : ''}</li>`; }).join('')}</ol></div></div></div>` }); });
    L.push({ l: fin ? 'Result' : 'Hand in', hand: !fin, h: fin ? `<div class="card xres"><div class="ring" style="--p:${d.r.lesen / XN * 100}"><b class="score">${d.r.lesen}/${XN}</b></div><div><h2>${p.lesen} of ${XM} points</h2><p>${d.r.lesen >= XN * .8 ? isB1 ? 'Strong! That is well above the 60 points you need.' : 'Strong! Reading will carry you in the exam.' : d.r.lesen >= XN * .6 ? 'Enough to pass. Look at the red ones and find the place in the text.' : 'Read the red ones again and find the right place in the text. Then do two Lesen texts from the chapters.'}</p>${redOnes(EX.lesen.map(T1 => T1.items.map(it => xRight(T1, it))), d.a, L)}<button class="btn sm ghost" data-act="xagain" data-k="lesen">Do Lesen again</button></div></div>` : `<div class="card"><h2>Finished?</h2><p class="sit" id="xcount"></p><button class="btn full big" data-act="xhand">Hand in and see my points</button></div>` });
    $('#sec').innerHTML = head + slides(XS + 'lesen', L); if (fin && A.xfin) { try { sessionStorage.setItem('a2:sl:' + XS + 'lesen', L.length - 1); } catch (e) { } A.xfin = 0; }
  }
  if (k === 'hoeren') {
    /* our own listening part: 4 Teile; Goethe's free test is one slide further */
    /* exam 1 got new texts on 25 Dec 2026: answers to the old questions go away, the points stay */
    if (XD === 'exam' && d.hv !== 2) { const had = Object.keys(d.h || {}).length || d.hx != null; d.h = {}; delete d.hx; d.hv = 2; if (had) save(XD); }
    const X = xTalks(), me = d.h = d.h || {}, fin = d.hx != null, RV = X.length && !fin ? xrV() : null, at = RV ? xrPos() : 0; let no = 0; XR.on = !!at; XR.t = at; XR.at = -1;
    if (X.length) {
      if (!fin) L.push({ l: 'Start', d: () => !!xLeft('hoeren') || Object.keys(me).length > 0, h: RV ? xrStart(at) : xStart('hoeren', inf[2], `Four parts, ${XN} questions`) });
      X.forEach((t, ti) => { const from = no; no += t.items.length;
        L.push({ l: 'Teil ' + (ti + 1) + (fin ? ` · ${t.items.filter((it, i) => me[from + i] === (t.pics ? it.a : hRight(it))).length}/${t.items.length}` : ''), teil: ti + 1, d: () => fin ? t.items.every((it, i) => me[from + i] === (t.pics ? it.a : hRight(it))) : t.items.every((_, i) => me[from + i] != null), h: `${talkHTML({ id: t.id, title: t.title, en: t.kind, sit: t.de ? `<span lang="de">${esc(t.de)}</span><span class="tr">${esc(t.sit)}</span>` : esc(t.sit), lines: t.lines, exam: !fin })}${RV ? `<div class="xnow" data-t="${ti + 1}"><span></span><i class="p"></i></div>` : ''}<div class="card noen xhq" lang="de"${t.pics ? ` data-m="${ti}" data-from="${from}"` : ''}>${t.pics ? hMatch(t, from, me, fin) + '</div>' : `<ol class="xq" start="${from + 1}">${t.items.map((it, i) => { const q = from + i, opts = hOpts(t, it), right = hRight(it), my = me[q];
          return `<li data-n="${q + 1}" class="${fin ? my === right ? 'ok' : 'bad' : ''}"><div class="q"><i>${q + 1}</i><span>${esc(it.q)}</span></div><div class="opts${it.t === 'pic' ? ' ps' : it.t === 'who' || opts.length > 3 ? ' two' : ''}">${opts.map((o, j) => hOpt(t, it, o, j, q, my, right, fin)).join('')}</div>${fin && my !== right ? `<button class="lnk tka" data-act="tkat" data-id="${esc(t.id)}" data-i="${it.at[0]}" data-j="${it.at[1]}">${ic('head')} Listen to this part again</button>` : ''}</li>`; }).join('')}</ol></div>`}` }); });
      L.push({ l: fin ? 'Result' : 'Hand in', hand: !fin, h: fin ? `<div class="card xres"><div class="ring" style="--p:${d.hx / XN * 100}"><b class="score">${d.hx}/${XN}</b></div><div><h2>${p.hoeren} of ${XM} points</h2><p>${d.hx >= XN * .8 ? 'Strong! You understand more than you need for the exam.' : d.hx >= XN * .6 ? 'Enough to pass. Go back to the red ones and listen to that part again.' : 'Go back to the red ones, listen to that part again and open the text.'}</p>${redOnes(X.map(t => t.items.map(it => t.pics ? it.a : hRight(it))), me, L)}<button class="btn sm ghost" data-act="xhagain">Do Hören again</button></div></div>` : `<div class="card"><h2>Finished?</h2><p class="sit" id="xhcount"></p><button class="btn full big" data-act="xhhand">Hand in and see my points</button></div>` });
    }
    L.push({ l: X.length ? 'Goethe test' : 'Listen', x: !!X.length, d: () => d.hx == null && d.r.hoeren != null, h: `<div class="card"><h2>Real voices from the Goethe-Institut</h2><p class="sit">Goethe has a free online test with the original recordings, so it sounds just like the real exam: 4 parts, ${XN} questions, ${inf[2]} minutes.</p><ol class="how2"><li>Put on headphones and open the test. It opens in a new tab.</li><li>Do Teil 1 to 4. Teil 1 and 4 may play twice, Teil 2 and 3 only once.</li><li>Look how many of the ${XN} were right, then come back here.</li></ol><a class="btn full big" style="margin-top:18px" href="${EX.links.online}" target="_blank" rel="noopener">Open the listening test ${ic('arrow')}</a></div>${xTips('hoeren')}` });
    if (!fin) L.push({ l: 'My points', x: !!X.length, d: () => d.r.hoeren != null, h: `<div class="card"><h2>How many of ${XN} were right?</h2><div class="xnum"><button data-act="xnum" data-v="-1" aria-label="One less">−</button><b id="xn">${d.r.hoeren ?? XN * .6}</b><button data-act="xnum" data-v="1" aria-label="One more">+</button></div><button class="btn full big" data-act="xhsave">${d.r.hoeren != null ? 'Change my points' : 'Save my points'}</button><p class="note" id="xhn" style="text-align:center;margin:12px 0 0">${d.r.hoeren != null ? `Saved: ${p.hoeren} of ${XM} points.` : ''}</p></div>
      <div class="card"><h2>Not happy yet?</h2><p class="sit">Listen again and read along with the transcript at the end of the practice paper. That helps more than a new test.</p><div class="row">${EX.links.sets.map((s, i) => `<a class="btn sm ghost" href="${s.pdf}" target="_blank" rel="noopener">Paper ${i + 1}</a><a class="btn sm ghost" href="${s.au}" target="_blank" rel="noopener">Audio ${i + 1}</a>`).join('')}</div></div>` });
    $('#sec').innerHTML = head + slides(XS + 'hoeren', L); if (X.length) { warmTalk(X.map(t => t.id)); xhCount(d); xrShow(); } if (fin && A.xfin) { try { sessionStorage.setItem('a2:sl:' + XS + 'hoeren', X.length); } catch (e) { } A.xfin = 0; }
  }
  if (k === 'schreiben') {
    if (!done) L.push({ l: 'Start', d: () => !!xLeft('schreiben') || !!(d.t.w1 || d.t.w2), h: xStart('schreiben', inf[2], isB1 ? 'Three texts' : 'Two short texts') });
    EX.schreiben.forEach(x => L.push({ l: x.l, d: () => (d.t[x.id] || '').trim().split(/\s+/).length >= x.min, h: `<div class="wgrid"><div class="card" lang="de"><p class="task">${esc(x.instr)}</p>${x.quote ? `<div class="script xquote"><p><b>${esc(x.quote[0])}:</b> „${esc(x.quote[1])}“</p></div>` : ''}<ul class="points">${x.points.map(t => `<li>${esc(t)}</li>`).join('')}</ul><p class="note">${esc(x.note)}</p></div>
      <div class="card paper"><textarea data-xw="${x.id}" aria-label="Your text" spellcheck="false" autocorrect="off" placeholder="Write here…${KEYS.matches ? '' : '&#10;Hold a, o, u or s for ä, ö, ü, ß.'}">${esc(d.t[x.id] || '')}</textarea><div class="wrow"><span class="note" data-xc="${x.id}"></span></div></div></div>` }));
    EX.schreiben.forEach((x, i) => L.push({ l: 'Check ' + (i + 1), d: () => d.s[x.id] != null, h: `<div class="card"><h2>${esc(x.l)}</h2><div class="xmine" data-id="${x.id}"></div><p class="kick">A good answer</p><div class="script" lang="de">${x.model.split('\n').map(l => `<p>${T(l)}</p>`).join('')}</div></div>
      <div class="card"><h2>How good is your text?</h2><p class="sit">Copy it for Claude or ChatGPT: you get every mistake explained and points like in the exam. Or compare it yourself and choose. These are the two things real examiners mark.</p><button class="btn sm" data-act="xcopy" data-id="${x.id}">Copy for correction</button>${xRate2(x, d.s)}</div>` }));
    $('#sec').innerHTML = head + slides(XS + 'schreiben', L);
    $$('[data-xw]').forEach(ta => { const x = EX.schreiben.find(x => x.id === ta.dataset.xw), upd = () => { const n = ta.value.trim().split(/\s+/).filter(Boolean).length; $(`[data-xc="${x.id}"]`).textContent = x.max ? `${n} words (${x.min} to ${x.max})` : `${n} of about ${x.min} words`; const hs = ta.value.trim() ? findHints(ta.value) : []; $(`.xmine[data-id="${x.id}"]`).innerHTML = ta.value.trim() ? `<div class="mine"><p class="kick">Your text · ${n} words</p><p lang="de">${esc(ta.value.trim()).replace(/\n/g, '<br>')}</p></div>${hs.length ? `<div class="whint">${hs.map(([m, msg]) => `<p>${ic('bulb')}<span><q>${esc(m.length > 60 ? m.slice(0, 58) + '…' : m)}</q>${esc(msg)}</span></p>`).join('')}</div>` : NOHINT}${n < x.min ? `<p><b>Too short:</b> you have ${n} words, you need ${x.min}.</p>` : ''}<p class="note">The site finds only some mistakes. Check it yourself: Is the name right? Is there something about every point? Then compare with the good answer.</p>` : '<p class="note">You have not written this text yet. Go back and try it first.</p>'; };
      upd(); ta.addEventListener('input', () => { d.t[x.id] = ta.value; save(XD, 1500); upd(); markSteps(); }); });
  }
  if (k === 'sprechen') {
    const dlg = (x, open) => `<details class="fold"${open ? ' open' : ''}><summary>Example</summary><div class="script" lang="de">${x.model.map(l => `<p><b>${l.s}:</b> ${T(l.t)}</p>`).join('')}</div></details>`, pts = x => `<ul class="points xpts" lang="de">${x.pts.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`;
    const cal = (n, c, day) => `<details class="fold xcal"><summary>Kalender ${n}: ${day || 'Samstag'}</summary><table>${c.map(([h, t]) => `<tr><th>${esc(h)}</th><td>${t ? esc(t) : '<i>frei</i>'}</td></tr>`).join('')}</table></details>`;
    EX.sprechen.forEach(x => { let b = '';
      if (isB1) b = x.talk ? x.talk.map(t => `<div class="xtalk" lang="de"><b>${esc(t.t)}</b><ol>${t.p.map(y => `<li>${esc(y.replace(/^Folie \d: /, ''))}</li>`).join('')}</ol></div>${REC ? `<div class="recrow"><button class="btn teal" data-act="rec" data-max="180">${ic('mic')} Record 3 minutes</button><span class="recout"></span></div>` : ''}<details class="fold"><summary>Example and extra questions</summary><div class="script" lang="de">${t.m.map((l, i) => `<p><b>${i + 1}.</b> ${T(l)}</p>`).join('')}<p><b>Fragen:</b> ${esc(t.f.join(' '))}</p></div></details>`).join('') : pts(x) + (x.id === 's1' ? `<button class="btn teal" data-act="xsolo">${ic('mic')} Practise alone</button>` : '') + dlg(x);
      else if (x.id === 's1') b = `<div class="xcards" id="xcards">${xDraw(x)}</div><button class="btn teal" data-act="xdraw">Four new cards</button><details class="fold"><summary>Example</summary><div class="script" lang="de">${x.model.map(l => `<p><b>${l[0]}:</b> ${T(l[1])}</p>`).join('')}</div></details>`;
      else if (x.id === 's2') b = x.talk.map((t, i) => `<div class="xtalk" lang="de"><b>${esc(t.t)}</b><ul>${t.p.map(y => `<li>${esc(y)}</li>`).join('')}</ul></div>${REC ? `<div class="recrow"><button class="btn teal" data-act="rec" data-max="120">${ic('mic')} Record 2 minutes</button><span class="recout"></span></div>` : ''}<details class="fold"><summary>Example and extra questions</summary><div class="script" lang="de"><p>${T(t.m)}</p><p><b>Fragen:</b> ${esc(t.f.join(' '))}</p></div></details>`).join('');
      else if (x.id === 's3') b = `<p class="note">Together: one opens calendar A, the other calendar B. Alone: practise with the computer.</p>${cal('A', x.cal.A, x.day)}${cal('B', x.cal.B, x.day)}<button class="btn teal" data-act="xsolo">${ic('mic')} Practise alone</button><details class="fold"><summary>Solution and example</summary><p lang="de">${esc(x.sol)}</p><div class="script" lang="de">${x.model.map(l => `<p><b>${l.s}:</b> ${T(l.t)}</p>`).join('')}</div></details>`;
      L.push({ l: x.l, d: () => d.s[x.id] != null, h: `<div class="card"><h2 lang="de">${esc(x.title)}</h2><p class="sit" lang="de">${esc(x.instr)}</p>${b}</div><div class="card"><h2>How did it go?</h2><p class="sit">Better: let your partner choose for you.</p>${xRate(x.id, x.max, d.s[x.id])}</div>${x.id === 's1' ? xTips('sprechen') : ''}` }); });
    L.push({ l: 'Aussprache', d: () => d.s.s4 != null, h: `<div class="card"><h2>Your pronunciation</h2><p class="sit">In the exam it counts for all three parts together. An accent is fine. The question is only: can people understand you easily? Ask your partner, or listen to your recording.</p>${xRate('s4', isB1 ? 16 : 5, d.s.s4, [['Very easy to understand', 'an accent is no problem'], ['Easy to understand', 'some sounds are wrong'], ['Mostly clear', 'sometimes you have to ask again'], ['Hard to understand', 'many words are not clear']])}</div>` });
    $('#sec').innerHTML = head + slides(XS + 'sprechen', L);
  }
  await startSlides((k === 'lesen' && !done) || (k === 'hoeren' && d.hx == null && xTalks().length) ? { href: '#pruefung', label: 'Hand in later', sub: 'your answers stay saved' } : nx ? { href: '#pruefung-' + nx[0], label: 'Next: ' + nx[1] } : { href: '#pruefung', label: 'See my result' }); xCount(d);
}
const xDraw = x => shuffle(x.cards).slice(0, 4).map(c => `<span lang="de"><small>Fragen zur Person</small>${esc(c)}</span>`).join('');
function xhCount(d) { const e = $('#xhcount'); if (!e) return; const n = Object.keys(d.h || {}).length; e.textContent = n >= XN ? `All ${XN} questions have an answer.` : `${n} of ${XN} questions have an answer. A guess is better than an empty box.`; }
function xCount(d) { const e = $('#xcount'); if (!e) return; const n = Array.from({ length: XN }, (_, i) => d.a[i]).filter(x => x != null).length; e.textContent = n === XN ? `All ${XN} questions have an answer.` : `${n} of ${XN} questions have an answer. A guess is better than an empty box.`; }

async function showBridge() {
  const d = await xDoc(XB); CUR = { n: 0, sec: '' }; setNav(''); document.body.dataset.c = 'x'; A.sl = null; main().className = 'lesson'; document.body.classList.add('inles'); main().innerHTML = lessonHTML('b1', '#');
  const have = BR.can.filter((_, i) => d.c[i]).length;
  const L = [{ l: 'Ready?', d: () => BR.can.every((_, i) => d.c[i]), h: `<div class="card"><h2>Are you ready for B1?</h2><p class="sit">Tick what you can do without help. Not sure? Open the chapter and do that exercise again.</p><div class="can">${BR.can.map((c, i) => `<div class="xcan"><label><input type="checkbox" data-xc2="${i}" ${d.c[i] ? 'checked' : ''}><span>${T(c[0])}</span></label><a href="#${c[2]}">${esc(c[3])}</a></div>`).join('')}</div><p class="note" id="xready"></p></div>` },
    ...await Promise.all(BR.topics.map(async g => ({ l: g.l, d: () => (d.b[g.id] || 0) >= .7, h: `<div class="card"><p class="kick">B1 preview</p><h2>${T(g.title)}</h2><div class="les">${lesson(window.GRAM[g.id].l)}</div></div><div class="card gvid">${await watchHTML({ n: 0 }, g, 'Extra: the same topic as a video', g.vid.ch)}</div>${exHTML({ id: g.id, free: true, nb: 1, title: '', instr: 'Ergänze oder wähle die richtige Antwort.', items: g.items, done: sc => { if (sc > (d.b[g.id] || 0)) { d.b[g.id] = rnd(sc); save(XB); } markSteps(); } })}` }))),
    { l: 'What now?', h: `<div class="card"><h2>After A2</h2><ol class="xnext">${BR.next.map(([t, s]) => `<li><b>${esc(t)}</b><span>${esc(s)}</span></li>`).join('')}</ol><div class="row"><button class="btn" data-act="level" data-l="B1">Open the B1 course</button><a class="btn ghost" href="#pruefung">Practice exam</a></div></div>` }];
  $('#sec').innerHTML = LH({ back: '#', backL: 'All chapters', title: 'The bridge to B1', sub: 'Check your A2, then look at five topics that B1 starts with.', spot: 'grammatik' }) + slides('b1', L);
  restoreDrafts($('#sec')); await startSlides({ href: '#', label: 'Back to start' }); xReady(d);
}
function xReady(d) { const e = $('#xready'); if (!e) return; const n = BR.can.filter((_, i) => d.c[i]).length; e.textContent = n >= 8 ? `${n} of 10: you are ready for B1.` : `${n} of 10. With 8 ticks you can start B1 with a good feeling.`; }
document.addEventListener('change', async e => { const t = e.target; if (!t.dataset) return;
  if (t.dataset.xh) { const d = await xDoc(); d.h = d.h || {}; d.h[t.dataset.xh] = +t.value; save(XD, 1500); xhCount(d); markSteps(); }
  if (t.dataset.xq) { const d = await xDoc(); d.a[t.dataset.xq] = +t.value; save(XD, 1500); xCount(d); markSteps(); }
  if (t.dataset.z) { const p = await getDoc('prog-k' + CUR.n); p.z = p.z || {}; p.z[t.dataset.z] = t.checked; save('prog-k' + CUR.n); markSteps(); }
  if (t.dataset.xn) { const d = await xDoc(XB); d.n = d.n || {}; d.n[t.dataset.xn] = t.checked; save(XB); markSteps(); }
  if (t.dataset.xc2) { const d = await xDoc(XB); d.c[t.dataset.xc2] = t.checked; save(XB); xReady(d); markSteps(); } });
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-act^=x]'); if (!b) return; const act = b.dataset.act, d = await xDoc();
  if (act === 'xgo') { xSet(b.dataset.k, Date.now() + b.dataset.min * 60000); goSlide(1); }
  else if (act === 'xhand') {
    const n = EX.lesen.flatMap(x => x.items.map(it => xRight(x, it))).reduce((a, r, i) => a + (d.a[i] === r ? 1 : 0), 0);
    if (!Object.keys(d.a).length) return toast('Answer the questions first.');
    d.r.lesen = n; save(XD); xSet('lesen'); addXP(20 + n); if (n >= XN * .6) confetti(60); A.xfin = 1; await showExam('lesen'); scrollTo(0, 0);
  }
  else if (act === 'xhhand') {
    const n = xTalks().flatMap(x => x.items).reduce((a, it, i) => a + (d.h[i] === hRight(it) ? 1 : 0), 0); if (!Object.keys(d.h).length) return toast('Answer the questions first.');
    d.hx = n; d.r.hoeren = n; save(XD); xSet('hoeren'); XR.on = false; xrKeep(0); addXP(20 + n); if (n >= XN * .6) confetti(60); stopSpeak(); A.xfin = 1; await showExam('hoeren'); scrollTo(0, 0);
  }
  else if (act === 'xrow') { $$('.xrow', b.closest('.xl')).forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); }
  else if (act === 'xpic') {
    const box = b.closest('.xhq'), t = xTalks()[+box.dataset.m], from = +box.dataset.from, on = $('.xrow.on', box); d.h = d.h || {}; const j = +b.dataset.j, had = t.items.findIndex((_, i) => d.h[from + i] === j);
    if (had >= 0) delete d.h[from + had]; /* a second tap takes the picture back, with another line open it moves there */
    if (on && +on.dataset.q !== from + had) d.h[on.dataset.q] = j; save(XD, 1500); box.innerHTML = hMatch(t, from, d.h, false); xhCount(d); markSteps();
  }
  else if (act === 'xrgo') xrRun(+b.dataset.at);
  else if (act === 'xrp') { if (XR.play) PLAYER.pause(); else if (playEnd && !PLAYER.ended && PLAYER.src.endsWith(xrV().f)) PLAYER.play().catch(() => { }); else xrRun(XR.t); }
  else if (act === 'xroff') { stopSpeak(); xrKeep(0); try { sessionStorage.setItem('a2:sl:' + XS + 'hoeren', 1); } catch (err) { } showExam('hoeren'); }
  else if (act === 'xpick') { pickExam(+b.dataset.n); try { localStorage.setItem('a2:ex', XE); } catch (err) { } const y = scrollY; await showExam(''); scrollTo(0, y); }
  else if (act === 'xhagain') { if (!sure2(b, 'Really delete these answers? Tap again')) return; xrKeep(0); d.h = {}; delete d.hx; delete d.r.hoeren; save(XD); try { sessionStorage.removeItem('a2:sl:' + XS + 'hoeren'); } catch (err) { } showExam('hoeren'); }
  else if (act === 'xagain') { if (!sure2(b, 'Really delete these answers? Tap again')) return; d.a = {}; delete d.r.lesen; save(XD); try { sessionStorage.removeItem('a2:sl:' + XS + 'lesen'); } catch (err) { } showExam('lesen'); }
  else if (act === 'xnum') { const x = $('#xn'); x.textContent = Math.max(0, Math.min(XN, +x.textContent + +b.dataset.v)); }
  else if (act === 'xhsave') { const first = d.r.hoeren == null; d.r.hoeren = +$('#xn').textContent; save(XD); if (first) addXP(30); $('#xhn').textContent = `Saved: ${xPoints(d).hoeren} of ${XM} points.`; b.textContent = 'Change my points'; markSteps(); }
  else if (act === 'xrate') { const w = b.closest('.xrate'), first = d.s[w.dataset.id] == null; d.s[w.dataset.id] = +b.dataset.v; const su = w.dataset.sum; if (su) { if (d.s[su + 'e'] != null && d.s[su + 's'] != null) d.s[su] = d.s[su + 'e'] ? d.s[su + 'e'] + d.s[su + 's'] : 0; } save(XD); if (first) addXP(15); $$('button', w).forEach(x => x.classList.toggle('on', x === b)); if (/^w/.test(w.dataset.id) && EX.schreiben.every(x => d.s[x.id] != null)) xSet('schreiben'); markSteps(); }
  else if (act === 'xdraw') $('#xcards').innerHTML = xDraw(EX.sprechen[0]);
  else if (act === 'xsolo') startSolo(EX, isB1 ? 's1' : 's3');
  else if (act === 'xcopy') { const x = EX.schreiben.find(x => x.id === b.dataset.id), txt = `Du bist Prüferin für das Goethe-Zertifikat ${LV} (Schreiben, ${x.l}). Korrigiere meinen Text bitte.\n1) Zeig den korrigierten Text.\n2) Liste jeden Fehler: falsch → richtig, mit einer kurzen Erklärung auf Englisch.\n3) Sag, ob ich ${isB1 ? 'die ganze Aufgabe' : 'alle drei Punkte'} erfüllt habe.\n4) Bewerte ehrlich wie beim Goethe-Zertifikat ${LV}: ${!isB1 ? 'Aufgabenerfüllung und Sprache, jeweils 5, 3,5, 2, 0,5 oder 0 Punkte.' : x.id === 'w3' ? 'Erfüllung und Kohärenz je 0 bis 4 Punkte, Wortschatz und Strukturen je 0 bis 6 Punkte.\n5) Zeig mir einen Satz, den ich noch besser sagen kann.' : 'Erfüllung, Kohärenz, Wortschatz und Strukturen, jeweils 10, 7,5, 5, 2,5 oder 0 Punkte.\n5) Zeig mir zwei Sätze, die ich noch besser sagen kann.'}\n\nAufgabe: ${x.instr}${x.quote ? ' „' + x.quote[1] + '“' : ''}\nPunkte: ${x.points.join(' ')}\n${x.note}\n\nMein Text:\n${d.t[x.id] || ''}`;
    try { await navigator.clipboard.writeText(txt); toast('Copied. Now paste it into Claude or ChatGPT.'); } catch (err) { toast('Copy failed.'); } }
  else if (act === 'xclear') { if (!b.dataset.sure) { b.dataset.sure = Date.now(); b.textContent = 'Really delete my answers and points? Tap again'; return; } if (Date.now() - b.dataset.sure < 1200) return; d.a = {}; d.r = {}; d.s = {}; d.t = {}; d.h = {}; delete d.hx; save(XD); xrKeep(0); XP.forEach(x => { xSet(x[0]); try { sessionStorage.removeItem('a2:sl:' + XS + x[0]); } catch (err) { } }); showExam(); scrollTo(0, 0); }
});

/* ---------------- the duel: one week, two learners, most XP wins ---------------- */
const mondayOf = s => { const [y, m, d] = s.split('-').map(Number); return addDays(s, -((new Date(y, m - 1, d).getDay() + 6) % 7)); };
const STAKES = [['kocht am Sonntag.', 'cooks on Sunday.'], ['macht den Abwasch.', 'does the dishes.'], ['bezahlt den Kaffee.', 'pays for the coffee.'], ['macht das Frühstück.', 'makes breakfast.'], ['putzt das Bad.', 'cleans the bathroom.'], ['spricht einen Abend nur Deutsch.', 'speaks only German for one evening.']];
const NUDGES = [['Los, du schaffst das!', 'Come on, you can do it!'], ['Ich hole dich ein!', 'I’m catching up with you!'], ['Super gemacht!', 'Well done!'], ['Heute gewinne ich!', 'Today I win!'], ['Lernen wir zusammen?', 'Shall we study together?'], ['Danach trinken wir einen Kaffee!', 'After that we’ll have a coffee!']];
/* what the partner may see about my weeks and days; everything is counted from my own day records */
async function duelData() {
  const t = ymd(), first = addDays(mondayOf(t), -77), wk = {}, days = {}, act = [];
  for (let d = t, i = 0; d >= first; d = addDays(d, -1), i++) { const r = await peekDay(d), m = mondayOf(d); if (r.xp) wk[m] = (wk[m] || 0) + r.xp; if (i < 7 && (r.xp || r.s)) days[d] = [r.xp || 0, Math.floor((r.s || 0) / 60)]; if ((r.s || 0) >= STREAK_SEC) act.push(d); }
  const q = await getDoc('daily'), a = (q.a || {})[t], s = await getDoc('duel');
  const w = (await getDoc('words')).wk || {}, wq = Object.fromEntries(Object.entries(w).sort().slice(-2));
  return { wk, days, act, wq, dq: a ? { d: t, ok: a.ok ? 1 : 0 } : null, stakes: s.stakes || {}, nudges: (s.nudges || []).filter(x => Date.now() - x.at < 2 * 864e5), nudge: s.nudge || null };
}
const partner = () => (A.board || []).find(b => b.name && b.name !== A.name && PEOPLE.includes(b.name));
const num = x => Math.max(0, Math.round(+x || 0)), cap = s => s[0].toUpperCase() + s.slice(1);
const pNo = nm => PEOPLE.indexOf(nm) === 1 ? 2 : 1;
const avatar = (nm, win) => `<span class="av p${pNo(nm)}">${esc(nm[0])}${win ? `<i class="crown" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/></svg></i>` : ''}</span>`;
async function duelState() {
  const me = await boardData(), ot = partner() || { name: PEOPLE.find(p => p !== A.name) || 'Partner', none: 1 }, t = ymd(), m = mondayOf(t);
  const X = (b, w) => num((b.wk || {})[w]), my = X(me, m), his = X(ot, m), left = 7 - dayDiff(m, t);
  const firstOf = b => Object.keys(b.wk || {}).sort()[0] || '9';
  const weeks = [...new Set([...Object.keys(me.wk || {}), ...Object.keys(ot.wk || {})])].filter(w => /^\d{4}-\d\d-\d\d$/.test(w) && w < m && ot.wk && w >= firstOf(me) && w >= firstOf(ot)).sort();
  const won = weeks.filter(w => X(me, w) > X(ot, w)).length, lost = weeks.filter(w => X(me, w) < X(ot, w)).length;
  const oa = Array.isArray(ot.act) ? ot.act : [], both = d => me.act.includes(d) && oa.includes(d);
  let team = 0, d = both(t) ? t : addDays(t, -1); while (both(d)) { team++; d = addDays(d, -1); }
  /* a stake holds from its week on, until somebody chooses another one */
  const stakeOf = w => [me, ot].flatMap(b => Object.entries(b.stakes || {})).filter(([k, x]) => k <= w && x && STAKES[x.i]).sort((a, b) => b[0].localeCompare(a[0]) || num(b[1].at) - num(a[1].at)).map(x => x[1])[0] || null;
  return { me, ot, t, m, my, his, left, won, lost, team, teamToday: both(t), stake: stakeOf(m), stakeOf, X };
}
/* a saved streak only counts if there was study today or yesterday */
const liveStreak = b => { const t = ymd(), a = Array.isArray(b.act) ? b.act : [b.date]; return a.includes(t) || a.includes(addDays(t, -1)) ? num(b.streak) : 0; };
const leftTxt = n => n === 1 ? 'last day' : `${n} days left`;
function duelLine(s) {
  const o = esc(s.ot.name), d = s.my - s.his;
  if (s.ot.none || !s.ot.wk) return `${o} has not opened the new version yet.${s.my ? '' : ' A good moment to take the lead.'}`;
  if (!s.my && !s.his) return 'A fresh week, 0 to 0. Who starts?';
  if (!d) return 'A draw! The next exercise decides.';
  if (d > 0) return `You are ${d} XP ahead. ${s.left === 1 ? 'Hold on until tonight!' : `${o} can still catch you.`}`;
  return `${o} is ${-d} XP ahead. ${-d <= 10 ? 'A few exercises are enough to catch up.' : -d <= 60 ? 'One lesson is enough to catch up.' : 'A lesson or a chapter test gives the most.'}`;
}
const tug = s => { const v = s.my + s.his ? Math.max(8, Math.min(92, s.my / (s.my + s.his) * 100)) : 50; return `<div class="tug" role="img" aria-label="${s.my} to ${s.his} XP"><i class="p${pNo(s.me.name)}" style="width:${v}%"></i><i class="p${pNo(s.ot.name)}" style="width:${100 - v}%"></i></div>`; };
const sides = s => `<div class="vs"><div>${avatar(s.me.name, s.my > s.his)}<b>${s.my}</b><small>You<i> · XP</i></small></div><div>${avatar(s.ot.name, s.his > s.my)}<b>${s.his}</b><small>${esc(s.ot.name)}<i> · XP</i></small></div></div>`;
/* all points since the first day, for both */
const totals = s => { const a = num(s.me.xp), b = num(s.ot.xp), no = s.ot.none; return `<div class="tot" role="group" aria-label="${esc(`Total score: you ${a} XP, ${s.ot.name} ${no ? 'not known yet' : b + ' XP'}`)}"><b class="${no || a >= b ? 'win' : ''}">${a}</b><span>Total score</span><b class="${!no && b >= a ? 'win' : ''}">${no ? '–' : b}</b></div>`; };
/* the two cards on Home */
async function dailyCard() {
  const q = window.DAILY.daily(ymd()), a = ((await getDoc('daily')).a || {})[q.d], o = !isGuest() && partner(), od = o && o.dq && o.dq.d === q.d ? o.dq : null;
  return `<a class="qday${a ? ' done' : ''}" href="#frage"><span class="k">${a ? a.ok ? 'Richtig! +10 XP' : 'Answered' : 'Question of the day'}</span><b lang="de">${esc(q.q)}</b><small>${a ? `The answer: ${esc(q.o[q.a])}` : od ? `${esc(o.name)} has already answered` : 'One tap, ten seconds, +10 XP'}</small>${a && a.ok ? `<i class="mk">${ic('tick')}</i>` : `<span class="go">${ic('arrow')}</span>`}</a>`;
}
async function duelCard() { const s = await duelState(); return `<a class="dcard" href="#duell"><span class="k">Weekly duel <em>${leftTxt(s.left)}</em></span>${sides(s)}${tug(s)}<small>${duelLine(s)}</small>${totals(s)}</a>`; }
const NMAX = 5; /* messages a day */
/* My messages of today and where they are. The sender notes in board/push whose notifications are switched on and which message has arrived. */
function sentList(ot, list) {
  const st = A.pst || {}, on = (st.on || {})[ot.id], got = num(((st.got || {})[ot.id] || {}).n), o = esc(ot.name), h = new Date().getHours() + new Date().getMinutes() / 60, left = NMAX - list.length;
  return `${list.length ? `<div class="sentl">${list.map(n => { const ok = n.at <= got; return `<p${ok ? ' class="ok"' : ''}><b lang="de">${esc(NUDGES[n.i][0])}</b><small>${ok ? ic('tick') : ''}${new Date(n.at).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })} ${ok ? `on ${o}’s phone` : !on ? `on ${o}’s start page` : h < 7.5 || h >= 22 ? 'arrives at 7:30' : 'on its way'}</small></p>`; }).join('')}</div>` : ''}
    <p class="note" style="margin-bottom:0">${left < 1 ? 'That was number five. More tomorrow.' : `${on ? `Arrives on ${o}’s phone as a notification${window.A2_PUSH ? '' : ', usually within a minute'}.` : `${o} sees it on the start page.${on === 0 ? ` Notifications are not switched on yet on ${o}’s phone.` : ''}`} ${list.length ? left + ' left today.' : 'Up to five a day.'}`}</p>`;
}
async function nudgeBand() {
  const o = partner(), all = ((o && o.nudges) || []).filter(n => n && NUDGES[n.i] && Date.now() - n.at < 2 * 864e5); if (!all.length) return '';
  const s = await getDoc('duel'), list = all.filter(n => n.at > (s.seen || 0)).slice(-3); if (!list.length) return '';
  return `<div class="nband">${avatar(o.name)}<div class="says"><small>${esc(o.name)} says</small>${list.map(n => `<p><b lang="de">${esc(NUDGES[n.i][0])}</b><span class="tr">${esc(NUDGES[n.i][1])}</span></p>`).join('')}</div><button class="bx" data-act="nseen" data-at="${Math.max(...list.map(n => num(n.at)))}" aria-label="Close">×</button></div>`;
}
const PHONE = () => /iPhone|iPad|iPod|Android/.test(navigator.userAgent);
async function pushAsk() { let no = 0; try { no = localStorage.getItem('a2:nopush'); } catch (e) { } if (no || !PUSH.can() || !A.pushKey || Notification.permission === 'denied') return ''; if (Notification.permission === 'granted' && ((await getDoc('push')).subs || {})[PUSH.dev()]) return '';
  return `<div class="nband ask"><span class="nb">${ic('bell')}</span><p><b>Notifications on this ${PHONE() ? 'phone' : 'device'}?</b><small>One small question a day, and the messages from ${esc((partner() || {}).name || 'your partner')}.</small></p><button class="btn sm" data-act="pushon">Yes, please</button><button class="bx" data-act="nopush" aria-label="No, thanks">×</button></div>`; }
const guestBand = () => `<div class="nband ask gb"><p><b>You are in the teacher login</b><small>Points and answers here don’t count for ${esc(PEOPLE.join(' or '))}.</small></p><button class="btn sm" data-act="logout">Change login</button></div>`;
async function renderDuel() {
  if ($('#together')) { const [n, p, q, d] = await Promise.all([nudgeBand(), pushAsk(), dailyCard(), isGuest() ? '' : duelCard()]), el = $('#together'); if (!el) return; const h = `${A.solo ? '' : isGuest() ? guestBand() : ADMIN.band() || n || p}<div class="tg${d ? '' : ' one'}">${q}${d}</div>`; if (el._h !== h) { el._h = h; el.innerHTML = h; } weekWinner(); }
  else if ($('#duelpage')) showDuel(true);
}
async function showDuel(quiet) {
  if (isGuest()) { location.hash = ''; return; }
  if (!quiet) setNav('duell'); const s = await duelState(), o = esc(s.ot.name), D = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'], dx = (b, i) => num(((b.days || {})[addDays(s.m, i)] || [])[0]);
  const top = Math.max(30, ...D.flatMap((_, i) => [dx(s.me, i), dx(s.ot, i)])), last = addDays(s.m, -7), lm = s.X(s.me, last), lo = s.X(s.ot, last), sd = await getDoc('duel'), sent = (sd.nudges || []).filter(x => NUDGES[x.i] && dayOf(x.at) === s.t);
  const [nb, scr, open] = [await nudgeBand(), scrollY, !!$('#duelpage details[open]')]; if (quiet && !$('#duelpage')) return;
  main().innerHTML = LH({ back: '#', backL: 'Start', title: 'Weekly duel<small class="hen">Das Duell</small>', sub: `Most XP from Monday to Sunday wins. ${cap(leftTxt(s.left))}.`, spot: 'cup' }) + `<div class="page" id="duelpage">${nb}
  <div class="card dbig">${sides(s)}${tug(s)}<p class="dl">${duelLine(s)}</p>
    <div class="wdays">${D.map((n, i) => { const a = dx(s.me, i), b = dx(s.ot, i), on = addDays(s.m, i) === s.t; return `<div class="${on ? 'on' : ''}" title="${n}: you ${a}, ${o} ${b} XP"><span><i class="p${pNo(s.me.name)}" style="height:${a ? Math.max(8, a / top * 100) : 0}%"></i><i class="p${pNo(s.ot.name)}" style="height:${b ? Math.max(8, b / top * 100) : 0}%"></i></span><small>${n}</small></div>`; }).join('')}</div>${totals(s)}</div>
  <div class="tri"><div class="stat"><b>${s.won}<i>:</i>${s.lost}</b><small>weeks won, you and ${o}</small></div><div class="stat"><b>${s.team}</b><small>${s.team === 1 ? 'day' : 'days'} in a row you both studied${s.team && !s.teamToday ? ', keep it today' : ''}</small></div>
    <div class="stat"><b>${lm || lo ? `${lm}<i>:</i>${lo}` : '–'}</b><small>${lm || lo ? lm === lo ? 'last week, a draw' : `last week, ${lm > lo ? 'you' : o} won` : 'last week, no points'}</small></div></div>
  ${await wordRank()}
  <h2>What is at stake?</h2><div class="card"><p class="stk" lang="de">Wer verliert, <b>${s.stake ? esc(STAKES[s.stake.i][0]) : '…'}</b></p>${s.stake ? `<span class="tr">The loser ${esc(STAKES[s.stake.i][1])}</span>` : '<span class="tr">The loser …</span><p class="note" style="margin:4px 0 0">Choose one. It counts for both of you.</p>'}
    ${s.stake ? '<details class="fold"' + (open ? ' open' : '') + '><summary>Change it</summary>' : ''}<div class="chips">${STAKES.map(([d, e], i) => `<button class="chip${s.stake && s.stake.i === i ? ' on' : ''}" data-act="stake" data-i="${i}"><span lang="de">${esc(d.replace('.', ''))}</span><span class="tr">${esc(e.replace('.', ''))}</span></button>`).join('')}</div>${s.stake ? '</details>' : ''}</div>
  <h2>Send ${o} a message</h2><div class="card"><div class="nudges">${NUDGES.map(([d, e], i) => `<button data-act="nudge" data-i="${i}" ${sent.length >= NMAX ? 'disabled' : ''}><b lang="de">${esc(d)}</b><span class="tr">${esc(e)}</span></button>`).join('')}</div>${sentList(s.ot, sent)}</div>
  <h2>How you get points</h2><div class="card"><ul class="points"><li><b>Question of the day:</b> 10 XP</li><li><b>Each finished lesson step:</b> 20 XP</li><li><b>Word quiz:</b> 2 or 3 XP for every right word</li><li><b>Exercises, texts and speaking:</b> from 1 XP</li><li><b>A finished chapter:</b> 100 XP</li></ul></div>
  <h2>You two</h2><div class="pair" id="board"></div></div>`;
  if (quiet) scrollTo(0, scr); renderBoard(true);
}
/* Monday: who won last week? Shown once. */
async function weekWinner() {
  if (isGuest() || !partner() || $('.finmodal')) return; const s = await duelState(), last = addDays(s.m, -7), sd = await getDoc('duel'); if (sd.ws === last || !s.ot.wk || ![s.me, s.ot].every(b => Object.keys(b.wk || {}).some(w => w <= last))) return;
  const a = s.X(s.me, last), b = s.X(s.ot, last); if (!$('#together') || $('.finmodal') || !a && !b) return; const o = esc(s.ot.name), win = a > b;
  const stake = s.stakeOf(last);
  const d = document.createElement('div'); d.className = 'finmodal wwin'; d.dataset.w = last; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Last week’s result');
  d.innerHTML = `<div class="fincard"><div class="wav">${avatar(a === b ? s.me.name : win ? s.me.name : s.ot.name, a !== b)}</div><h2>${a === b ? 'Unentschieden!' : win ? 'Du hast gewonnen!' : `${o} hat gewonnen!`}</h2><p>${a === b ? `A draw with ${a} XP each.` : `Last week ended ${Math.max(a, b)} to ${Math.min(a, b)} XP.`}</p>${stake && a !== b ? `<p class="stk" lang="de">Wer verliert, <b>${esc(STAKES[stake.i][0])}</b></p><span class="tr">The loser ${esc(STAKES[stake.i][1])}</span><p class="note">${win ? `So it is ${o}’s turn.` : 'So it is your turn.'}</p>` : ''}<button class="btn sun big full" data-act="finclose">New week, new duel</button></div>`;
  document.body.appendChild(d); $('button', d).focus(); if (win) confetti(90);
}
async function showDaily(day) {
  setNav(''); const q = window.DAILY.daily(day || ymd()), doc = await getDoc('daily'); doc.a = doc.a || {}; const a = doc.a[q.d], o = !isGuest() && partner(), od = o && o.dq && o.dq.d === q.d ? o.dq : null;
  const past = Array.from({ length: 6 }, (_, i) => window.DAILY.daily(addDays(q.d, -i - 1))).filter(x => doc.a[x.d]);
  main().innerHTML = LH({ back: '#', backL: 'Start', title: 'Frage des Tages<small class="hen">Question of the day</small>', sub: q.kind, spot: 'frage' }) + `<div class="page" id="dailypage"><div class="card dq"><h2 lang="de">${esc(q.q)}</h2>
    <div class="dqo">${q.o.map((x, i) => `<button data-act="dq" data-i="${i}" data-d="${q.d}" ${a ? 'disabled' : ''} class="${a ? i === q.a ? 'ok' : a.v === i ? 'bad' : '' : ''}">${esc(x)}</button>`).join('')}</div>
    ${a ? `<div class="dqr ${a.ok ? 'ok' : ''}" role="status"><b>${a.ok ? 'Richtig! +10 XP' : 'Not quite. +2 XP for trying'}</b><p>${xpl(q.e)}</p><p class="ex1" lang="de">${esc(q.de)}<span lang="en">${esc(q.en)}</span></p></div>${isGuest() && !A.solo ? `<p class="note">You are in the teacher login. This answer does not count for ${esc(PEOPLE.join(' or '))}.</p>` : ''}
    ${o ? `<div class="dqp">${avatar(o.name)}<p>${od ? od.ok ? `${esc(o.name)} got it right too.`.replace(' too', a.ok ? ' too' : '') : a.ok ? `${esc(o.name)} got it wrong. This one goes to you!` : `${esc(o.name)} got it wrong as well.` : `${esc(o.name)} has not answered yet.`}</p><a class="btn sm ghost" href="#duell">See the weekly duel</a></div>` : ''}${q.d === ymd() ? `<a class="btn full big" href="#">Continue learning ${ic('arrow')}</a>` : '<button class="btn sun full big" data-act="dqtoday">Today’s question</button>'}` : `<p class="note" style="margin:16px 0 0">${od ? `${esc(o.name)} has already answered. You will see the result after your answer.` : 'You have one try. A new question comes tomorrow.'}</p>`}</div>
    ${past.length ? `<details class="fold card"><summary>Questions from the last few days</summary><div class="dqpast">${past.map(x => `<p><i class="${doc.a[x.d].ok ? 'ok' : 'bad'}">${doc.a[x.d].ok ? '✓' : '✕'}</i><span><b lang="de">${esc(x.q)}</b><br>${esc(x.o[x.a])}<small>${xpl(x.e)}</small></span></p>`).join('')}</div></details>` : ''}</div>`;
}
/* ---------------- the daily notification (Web Push). The sender runs on GitHub, see .github/a2-push ---------------- */
const PUSH = {
  can: () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window && A.mode === 'cloud' && !isGuest(),
  dev: () => { let d = localStorage.getItem('a2:dev'); if (!d) { d = 'd' + Math.random().toString(36).slice(2, 12); localStorage.setItem('a2:dev', d); } return d; },
  want: v => { if (v === undefined) return localStorage.getItem('a2:pushon') === '1'; if (v) { localStorage.setItem('a2:pushon', '1'); localStorage.removeItem('a2:nopush'); } else localStorage.removeItem('a2:pushon'); }, /* this device wants it, also when the server had to drop its address */
  bytes: s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)),
  reg: () => Promise.race([navigator.serviceWorker.ready, sleep(8000).then(() => { throw new Error('sw'); })]),
  async on() { /* called straight from the tap: iPhones only show the question then */
    const p = await Notification.requestPermission(); if (p !== 'granted') { toast(p === 'denied' ? 'Notifications are blocked. You can allow them in your phone settings.' : 'No problem. You can turn it on later in Settings.'); return false; }
    try { await PUSH.sync(true); PUSH.want(1); toast('Done! Your notifications are on.'); return true; } catch (e) { toast('That did not work. Please try again in a moment.'); return false; }
  },
  async sync(make) {
    if (!PUSH.can() || !A.pushKey || Notification.permission !== 'granted') return; const d = await getDoc('push'), id = PUSH.dev(); d.subs = d.subs || {}; if (!make && !d.subs[id] && !PUSH.want()) return;
    const r = await PUSH.reg(); let s = await r.pushManager.getSubscription(); const key = PUSH.bytes(A.pushKey);
    if (s && s.options.applicationServerKey && String(new Uint8Array(s.options.applicationServerKey)) !== String(key)) { await s.unsubscribe(); s = null; }
    s = s || await r.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: key }); const j = s.toJSON(), old = d.subs[id];
    if (!old || old.e !== j.endpoint || old.p !== j.keys.p256dh) { d.subs[id] = { e: j.endpoint, p: j.keys.p256dh, a: j.keys.auth, at: Date.now() }; if (d.h == null) d.h = 18; save('push', 0); }
  },
  async off() { PUSH.want(0); const d = await getDoc('push'), id = PUSH.dev(); if (d.subs && d.subs[id]) { delete d.subs[id]; save('push', 0); } try { const s = await (await PUSH.reg()).pushManager.getSubscription(); if (s) await s.unsubscribe(); } catch (e) { } },
  /* a real test: the sender sees the wish and sends one to every device of this learner */
  async test() { const d = await getDoc('push'); d.test = Date.now(); save('push', 0); }
};
async function pushCard() {
  if (isGuest()) return ''; const iOS = /iPhone|iPad|iPod/.test(navigator.userAgent), app = matchMedia('(display-mode: standalone)').matches || navigator.standalone, d = await getDoc('push');
  let h; const on = PUSH.can() && Notification.permission === 'granted' && d.subs && d.subs[PUSH.dev()];
  if (iOS && !app) h = '<ol class="how2"><li>In Safari tap Share, then <b>Add to Home Screen</b>.</li><li>Open the site from the new icon and log in once.</li><li>Come back to this page there and turn the notification on.</li></ol>';
  else if (!PUSH.can()) h = '<p class="note">This browser cannot show notifications. Try Chrome, Edge or Safari.</p>';
  else if (!A.pushKey) h = '<p class="note">Almost ready. The sender still has to be switched on, then the button appears here.</p>';
  else if (Notification.permission === 'denied') h = '<p class="note">Notifications are blocked for this site. Allow them in your phone or browser settings, then come back.</p>';
  else if (!on) h = '<button class="btn" data-act="pushon">Turn it on</button>';
  else h = `<label>When?<select id="sPush">${[[7.5, 'Morning, 7:30'], [12, 'Lunch break, 12:00'], [18, 'After work, 18:00'], [20, 'Evening, 20:00']].map(([v, l]) => `<option value="${v}" ${v === (d.h ?? 18) ? 'selected' : ''}>${l}</option>`).join('')}</select></label><div class="row"><button class="btn ghost" data-act="pushtest">Send me a test</button><button class="btn ghost" data-act="pushoff">Turn it off</button></div>`;
  return `<div class="card" id="pushcard"><h2>Notifications</h2><p class="note">Once a day a small riddle, word or saying arrives on this ${PHONE() ? 'phone' : 'device'}. Already answered? Then you get the score of your duel. Messages from ${esc((partner() || {}).name || 'your partner')} arrive too, between 7:30 and 22:00.</p>${h}</div>`;
}
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-act]'); if (!b) return; const act = b.dataset.act;
  if (act === 'pushon') { b.disabled = true; const ok = await PUSH.on(); b.disabled = false; if (ok || Notification.permission === 'denied') { if ($('#pushcard')) $('#pushcard').outerHTML = await pushCard(); else renderDuel(); } }
  else if (act === 'nopush') { try { localStorage.setItem('a2:nopush', 1); } catch (x) { } renderDuel(); toast('You can turn it on later in Settings.'); }
  else if (act === 'pushtest') { b.disabled = true; await PUSH.test(); toast(window.A2_PUSH ? 'On its way to your phone.' : 'On its way. It takes up to a minute.'); await sleep(20000); b.disabled = false; }
  else if (act === 'pushoff') { await PUSH.off(); localStorage.setItem('a2:nopush', '1'); $('#pushcard').outerHTML = await pushCard(); toast('Notifications are off'); }
  else if (act === 'nseen') { const s = await getDoc('duel'); s.seen = +b.dataset.at; save('duel'); b.closest('.nband').remove(); }
  else if (act === 'stake') { const s = await getDoc('duel'); s.stakes = Object.fromEntries(Object.entries(s.stakes || {}).sort().slice(-4)); s.stakes[mondayOf(ymd())] = { i: +b.dataset.i, at: Date.now() }; $$('#duelpage details').forEach(x => x.open = false); save('duel'); await showDuel(true); pushBoard(true); }
  else if (act === 'nudge') { const now = Date.now(); if (now - (A.nat || 0) < 2000) return; A.nat = now; const s = await getDoc('duel'), i = +b.dataset.i, t = ymd(); s.nudges = (s.nudges || []).filter(x => now - x.at < 2 * 864e5); if (s.nudges.filter(x => dayOf(x.at) === t).length >= NMAX) return; s.nudge = { i, at: now }; s.nudges.push(s.nudge); save('duel'); await showDuel(true); A.wake = 1; pushBoard(true); toast('Sent!'); }
  else if (act === 'dqtoday') { await showDaily(); scrollTo(0, 0); }
  else if (act === 'finclose' && b.closest('.wwin')) { const s = await getDoc('duel'); s.ws = b.closest('.wwin').dataset.w; save('duel'); }
  else if (act === 'dq') { if (A.dqw) return; A.dqw = 1; b.classList.add('wait'); await caught(); A.dqw = 0; const q = window.DAILY.daily(b.dataset.d), doc = await getDoc('daily'); doc.a = doc.a || {}; if (doc.a[q.d]) return showDaily(q.d); const v = +b.dataset.i, ok = v === q.a; doc.a[q.d] = { v, ok }; save('daily', 0); await addXP(ok ? 10 : 2); if (ok) confetti(40); await showDaily(q.d); pushBoard(true); }
});
document.addEventListener('change', async e => { if (e.target.id !== 'sPush') return; e.stopPropagation(); const d = await getDoc('push'); d.h = +e.target.value; save('push', 0); toast('Saved'); });
if ('serviceWorker' in navigator) navigator.serviceWorker.addEventListener('message', e => { if (!e.data || !e.data.go) return; if (location.hash === e.data.go) route(); else location.hash = e.data.go; });
/* opened again on another day: show the new day */
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && A.uid && A.day && A.day !== ymd() && ['', '#', '#frage', '#duell'].includes(location.hash) && !$('.focus')) route(); });

/* ---------------- routing ---------------- */
async function route(ev) {
  if (!A.uid) return; A.day = ymd();
  if (fresh()) return; if (ev !== true) { stopSpeak(); toast.clear(); } closeFocus(true); if ($('.finmodal')) $('.finmodal').remove(); if (A.shown) stale = false; A.until = 0; $('#umlauts').hidden = true; main().className = ''; document.body.classList.remove('inles', 'kb'); document.body.dataset.c = 0; A.map = null;
  let h = location.hash.slice(1); try { h = decodeURIComponent(h); } catch (e) { h = ''; }
  const m = /^k(\d+)(?:-([a-z]+))?(?:\/(\d+))?$/.exec(h);
  if (m && !KAP[+m[1]] && (+m[1] > 20 ? !isB1 && +m[1] < 33 : isB1 && +m[1] > 0 && +m[1] < 14)) return setLevel(isB1 ? 'A2' : 'B1', h);
  if (m && KAP[+m[1]]) await showChapter(+m[1], SECS.some(s => s[0] === m[2]) || m[2] === 'buch' || m[2] === 'aussprache' ? m[2] : '', m[3]);
  else if (/^pruefung(-|$)/.test(h) && window.EXAM) await showExam(h.slice(9));
  else if (h === 'b1' && !isB1) await showBridge();
  else if (h === 'duell' || h === 'frage') { CUR = { n: 0, sec: '' }; await (h === 'frage' ? showDaily() : showDuel()); }
  else if (h === 'fortschritt') { CUR = { n: 0, sec: '' }; await showProgress(); }
  else if (h === 'podcasts') { CUR = { n: 0, sec: '' }; await showPod(); }
  else if (h === 'wiederholen') await showReview();
  else if (h === 'einstellungen') await showSettings();
  else if (h === 'leute') { setNav('einstellungen'); CUR = { n: 0, sec: '' }; ADMIN.page(); }
  else if (h === 'fehler' || h === 'mix') { CUR = { n: 0, sec: '' }; }
  else { CUR = { n: 0, sec: '' }; await showHome(); }
  if (h === 'fehler' || h === 'mix') await showPractice(h);
  if (m && ['hoeren', 'lesen'].includes(m[2])) A.until = Date.now() + (m[2] === 'lesen' ? 5 : 12) * 60000;
  scrollTo(0, 0); A.shown = true; if (A.jump) { const e = $(A.jump); A.jump = ''; if (e) scrollTo(0, e.getBoundingClientRect().top + scrollY - 84); }
}
addEventListener('hashchange', route);
/* A2 or B1: save everything, then open the page again with the other course */
async function setLevel(l, h = '') {
  if (l === LV) return; stopSpeak(); try { localStorage.setItem('a2:lv', l); } catch (e) { return toast('Your browser does not save anything here, so the course cannot change.'); }
  flushAll(); for (let i = 0; i < 15 && Object.values(A.dirty).some(Boolean); i++) await sleep(100);
  history.replaceState(null, '', location.pathname + (h ? '#' + h : '')); location.reload();
}
/* the two courses at the top of the page: the yellow one is open */
{ const b = $('.brand'); if (b) b.outerHTML = `<div class="brand lvs">${['A2', 'B1'].map(l => l === LV ? `<a class="logo" href="#" aria-label="Start, ${l} course">${l}</a>` : `<button class="logo off" data-act="level" data-l="${l}" aria-label="Open the ${l} course">${l}</button>`).join('')}</div>`; }

/* ---------------- login ---------------- */
async function afterLogin() {
  document.body.classList.remove('out'); document.body.classList.toggle('guest', isGuest());
  if (A.mode === 'cloud' && !A.early) {
    MIR.left(); await loadAll();
    if (!A.col) for (const n of ['settings', 'stats', 'mist', ...XALL, 'days-' + ymd().slice(0, 7), ...Object.keys(KAP).flatMap(k => ['prog-k' + k, 'srs-k' + k])]) getDoc(n); /* one by one, but all at the same time */
  }
  const s = await getDoc('settings'); TTS.rate = s.rate || 1; LINE.open(); if (A.solo && s.book == null) s.book = 0; /* new people: our own listening, the book is a choice in Settings */ NOBOOK = s.book === 0; ASKBOOK = s.book == null;
  if (A.mode === 'cloud') {
    if (isGuest()) { }
    else if (!PEOPLE.includes(A.name) && s.name) A.name = s.name;
    else if (!PEOPLE.includes(A.name)) {
      main().innerHTML = `<div class="login local"><div class="scene">${window.SCENE(0)}</div><div class="lcard"><div class="band"><h1>Who are you?</h1><p>Only needed once.</p></div><div class="who2">${PEOPLE.map(p => `<button data-p="${esc(p)}">${esc(p)}</button>`).join('')}</div></div></div>`;
      await new Promise(r => $$('[data-p]').forEach(b => b.onclick = () => { A.name = b.dataset.p; r(); }));
      s.name = A.name; save('settings', 0);
    } else if (s.name !== A.name) { s.name = A.name; save('settings', 0); }
    MIR.own();
  }
  updateLevel();
  if (A.mode === 'cloud') { if (!A.early) { setSync('synced'); watchBoard(); } } else { setSync('this device only'); A.board = localBoard(); }
  pushBoard(true);
  await route();
}
function watchBoard() {
  if (isGuest()) return;
  A.fs.collection('board').onSnapshot(snap => { A.board = snap.docs.map(d => ({ id: d.id, ...d.data() })).filter(b => b.id !== 'push'); MIR.board(); const k = snap.docs.find(d => d.id === 'push'), had = A.pushKey; A.pst = k ? k.data() : {}; A.pushKey = A.pst.key || ''; if (A.pushKey && !had) PUSH.sync().catch(() => { }); renderBoard(); }, e => retry('board', e, watchBoard));
}
function loginLocal() {
  document.body.classList.add('out');
  main().innerHTML = `<div class="login local"><div class="scene">${window.SCENE(0)}</div><div class="lcard"><div class="band"><h1>Who is studying?</h1><p>Progress is saved in this browser.</p></div>
    <div class="who2">${PEOPLE.map(p => `<button data-p="${esc(p)}">${esc(p)}</button>`).join('')}</div></div></div>`;
  $$('[data-p]').forEach(b => b.onclick = () => { A.uid = b.dataset.p.toLowerCase(); A.name = b.dataset.p; try { localStorage.setItem('a2:who', A.name); } catch (e) { } afterLogin(); });
}
function loadScript(src) { return new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.async = false; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
async function bootCloud() {
  const v = '10.14.1', base = `https://www.gstatic.com/firebasejs/${v}/`;
  await Promise.all(['app', 'auth', 'firestore'].map(x => loadScript(base + 'firebase-' + x + '-compat.js'))); /* side by side, run in this order */
  A.fb = firebase; if (!firebase.apps || !firebase.apps.length) firebase.initializeApp(CFG); A.fs = firebase.firestore(); A.mode = 'cloud';
  try { A.fs.enablePersistence({ synchronizeTabs: true }).catch(() => { }); } catch (e) { }
  firebase.auth().onAuthStateChanged(async u => {
    if (u && GO.stray(u)) return COME.come(u);
    if (u) {
      setTimeout(GO.fill, 0); ADMIN.start(u);
      if (A.early && u.uid === A.uid) { loadAll().then(() => setSync('synced')); watchBoard(); return; }
      if (A.uid) { MIR.leave(); wipe(); }
      A.uid = u.uid;
      const un = unOf(u); A.name = USERS[un] || u.displayName || un || 'Me';
      afterLogin();
    } else { if (A.uid) { MIR.leave(); wipe(); } showCloudLogin(); }
  });
}
function wipe() { Object.assign(A, { solo: false, early: false, live: false, full: false, col: false, uid: null, name: '', cache: {}, seed: {}, base: {}, sent: {}, got: {}, dirty: {}, busy: {}, again: {}, late: {}, pend: {}, unsure: {}, all: null, board: [], mine: null }); }
const USERS = window.A2_USERS || { sushil1: 'Sushil', jenisha1: 'Jenisha' };
const DOM = '@deutsch-a2.app', mailOf = u => u + DOM;
/* only our own addresses are usernames: sushil1@gmail.com is somebody else */
const unOf = u => { const m = (u.email || '').toLowerCase(); return m.endsWith(DOM) ? m.slice(0, -DOM.length) : ''; };
/* Login with Google: a second key to a username, or a new person who asks to join (COME).
   GO.cred keeps the Google login in memory until somebody with a username has logged in once, then the two are connected. */
const GO = {
  cred: null,
  has: u => (u && u.providerData || []).find(p => p && p.providerId === 'google.com'),
  stray: u => !!GO.has(u) && !USERS[unOf(u)],
  drop: u => u.delete().catch(() => A.fb.auth().signOut()).catch(() => { }),
  prov() { const p = new A.fb.auth.GoogleAuthProvider(); p.setCustomParameters({ prompt: 'select_account' }); return p; },
  why(e) { const c = e && e.code || '';
    return /cancelled-popup/.test(c) ? '' : /popup-closed|user-cancelled/.test(c) ? 'The Google window was closed before you finished.' : /popup-blocked/.test(c) ? 'Your browser blocked the Google window. Allow pop-ups for this site and try again.' : /already-in-use|email-already/.test(c) ? 'This Google account is already connected to another username.' : /already-linked/.test(c) ? 'This username already has a Google account. Disconnect it first in Settings.' : /network/.test(c) ? 'No connection. Please try again when you are online.' : 'Google did not work here (' + (c.replace('auth/', '') || 'error') + ').'; },
  async login() { /* the Google window must open directly from the tap: no waiting before it */
    const err = x => { const l = $('#lerr'); if (l) l.textContent = x; }; err(''); LINE.fresh = true;
    try { const r = await A.fb.auth().signInWithPopup(GO.prov()); if (GO.stray(r.user)) GO.cred = r.credential; }
    catch (e) { const w = GO.why(e); if (w) err(w + ' You can always use your username.'); }
  },
  async join() { const c = GO.cred; if (!c) return; GO.cred = null; /* after the username login */
    try { await A.fb.auth().currentUser.linkWithCredential(c); toast('Google is connected. Next time one tap is enough.'); } catch (e) { toast(GO.why(e)); } GO.fill(); },
  async link() { try { await A.fb.auth().currentUser.linkWithPopup(GO.prov()); toast('Google is connected'); } catch (e) { const w = GO.why(e); if (w) toast(w); } GO.fill(); },
  async unlink() { try { await A.fb.auth().currentUser.unlink('google.com'); toast('Google is disconnected'); } catch (e) { toast(GO.why(e)); } GO.fill(); },
  btn: (act, t) => `<button type="button" class="btn gbtn" data-act="${act}"><svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg><span>${t}</span></button>`,
  fill() { const el = $('#gcard'); if (!el) return; const u = A.fb && A.fb.auth().currentUser, g = GO.has(u);
    el.innerHTML = `<h3>Login with Google</h3>` + (!u ? '<p class="note">You can connect Google here as soon as you are online.</p>' : A.solo ? `<p class="note">You log in with <b>${esc((g || {}).email || 'Google')}</b>.</p>` : g ? `<p class="note">Connected${g.email ? ' with <b>' + esc(g.email) + '</b>' : ''}. Your username and password still work too.</p><div class="row"><button class="btn ghost sm" data-act="gunlink">Disconnect Google</button></div>` : `<p class="note">Connect your Google account to <b>${esc(unOf(u) || A.name)}</b>. Then you can log in with one tap and keep all your progress.</p>${GO.btn('glink', 'Connect Google')}`); }
};
/* the line of each person in people/<uid>: name, last time, and the last visits. Only sushil1 can read all lines (Firestore rules).
   lv = { c: course, v: [visits] }; a visit = { i: id, s: start, e: last sign of life, a: seconds on learning pages, x: XP, d: device and browser, z: time zone of the device (the rough region; no IP address, no exact place), c: course, n: 1 = with a fresh login }.
   The visits of this device wait in localStorage until the server has them. Claude's own checks in its app are not visits. */
const LINE = {
  t: 0, v: null, busy: false, fresh: false, ref: uid => A.fs.doc('people/' + (uid || A.uid)), test: /\bClaude\//.test(navigator.userAgent),
  key: () => 'a2:' + A.uid + ':vis', kept() { try { return JSON.parse(localStorage.getItem(LINE.key()) || '[]') || []; } catch (e) { return []; } },
  keep() { const v = LINE.v; if (v) try { localStorage.setItem(LINE.key(), JSON.stringify([...LINE.kept().filter(x => x.i !== v.i), v].slice(-20))); } catch (e) { } },
  dev() { const u = navigator.userAgent, app = matchMedia('(display-mode: standalone)').matches || navigator.standalone; return (/iPhone|iPod/.test(u) ? 'iPhone' : /iPad/.test(u) || /Macintosh/.test(u) && navigator.maxTouchPoints > 1 ? 'iPad' : /Android/.test(u) ? 'Android' : /Macintosh/.test(u) ? 'Mac' : /Windows/.test(u) ? 'Windows' : 'computer') + ', ' + (app ? 'Home Screen app' : /Edg/.test(u) ? 'Edge' : /OPR\//.test(u) ? 'Opera' : /SamsungBrowser/.test(u) ? 'Samsung browser' : /Firefox|FxiOS/.test(u) ? 'Firefox' : /Chrome|CriOS/.test(u) ? 'Chrome' : /Safari/.test(u) ? 'Safari' : 'other browser'); },
  zone() { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { return ''; } },
  /* back within half an hour on this device = the same visit */
  open() {
    if (A.mode !== 'cloud' || !A.uid || LINE.test) return; const now = Date.now(), old = LINE.kept().pop();
    if (old && now - old.e < 18e5 && !LINE.fresh) LINE.v = { ...old, e: now }; else LINE.v = { i: now.toString(36) + Math.random().toString(36).slice(2, 5), s: now, e: now, a: 0, x: 0, d: LINE.dev(), z: LINE.zone(), c: LV, ...(LINE.fresh ? { n: 1 } : {}) };
    LINE.fresh = false; LINE.uid = A.uid; LINE.t = 0; LINE.keep();
  },
  mine: () => LINE.v && LINE.uid === A.uid,
  tick() { if (!LINE.mine()) return; if (Date.now() - LINE.v.e > 18e5) LINE.open(); LINE.v.e = Date.now(); if (CUR.n || /^#(frage|fehler|mix|wiederholen|pruefung|b1|podcasts)/.test(location.hash)) LINE.v.a += 15; LINE.keep(); LINE.touch(); },
  points(x) { if (!LINE.mine()) return; LINE.v.x += Math.round(x); LINE.v.e = Date.now(); LINE.keep(); },
  async touch() {
    if (LINE.busy || !LINE.mine() || !A.fs || !A.live || Date.now() - LINE.t < (document.visibilityState === 'hidden' ? 1e4 : 18e4)) return; const u = A.uid, was = LINE.t, solo = A.solo, ref = LINE.ref(); LINE.t = Date.now(); LINE.busy = true;
    try {
      const st = await getDoc('stats'), pc = await Promise.all(Object.keys(KAP).map(n => chProg(+n))); if (u !== A.uid) return;
      const L = (st.lv || {})[isB1 ? 'A2' : 'B1'] || {}, ch = pc.filter(p => p.pct >= .995).length + Object.values(L.ch || {}).filter(v => v >= 100).length, out = LINE.kept();
      const d = { name: A.name.slice(0, 30), last: Math.max(...out.map(x => x.e), 0) || Date.now(), min: Math.floor((st.sec || 0) / 60), xp: Math.round(st.xp || 0), ch };
      await A.fs.runTransaction(async t => { const q = await t.get(ref), was = q.exists ? (q.data().lv || {}).v || [] : [], ids = new Set(out.map(x => x.i)); d.lv = { c: LV, v: [...was.filter(x => !ids.has(x.i)), ...out].sort((a, b) => a.s - b.s).slice(-60) }; if (solo) t.update(ref, d); else t.set(ref, d, { merge: true }); });
      if (u === A.uid) { const sent = new Set(out.map(x => x.i)); try { localStorage.setItem(LINE.key(), JSON.stringify(LINE.kept().filter(x => x.i === LINE.v.i || !sent.has(x.i)))); } catch (e) { } }
    } catch (e) { if (u === A.uid && !/permission/.test(e.code || '')) LINE.t = was; } finally { LINE.busy = false; }
  }
};
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && LINE.mine()) { if (Date.now() - LINE.v.e > 18e5) LINE.open(); else { LINE.v.e = Date.now(); LINE.keep(); } LINE.touch(); } });
/* Somebody with a Google account that belongs to no username: ask for a name, wait until sushil1 lets them in, then learn with their own progress */
const COME = {
  off: null, u: null, raw: false, /* raw = has not asked yet: nothing is kept */
  page(h, p, body) { document.body.classList.add('out'); main().innerHTML = `<div class="login"><div class="scene">${window.SCENE(0)}</div><div class="lcard"><div class="band"><h1>${h}</h1><p>${p}</p></div><div class="jn">${body}</div></div></div>`; },
  out: '<button class="btn ghost full" data-act="jout">Use another account</button>',
  async come(u) {
    COME.u = u; const mine = A.early && A.uid === u.uid; let d;
    try { d = await LINE.ref(u.uid).get(mine ? undefined : { source: 'server' }); }
    catch (e) {
      if (mine && !/permission/.test(e.code || '')) return COME.go(u, null);
      if (mine) { MIR.clear(); wipe(); }
      if (/permission/.test(e.code || '')) { /* the rules do not know new people (yet): as before, only usernames */ if (Date.now() - Date.parse((u.metadata || {}).creationTime || 0) < 6e5) return GO.drop(u); GO.cred = null; return A.fb.auth().signOut(); }
      COME.page('No connection', 'I could not check your account.', '<button class="btn teal full" data-act="jagain">Try again</button>' + COME.out); return;
    }
    const x = d.exists ? d.data() : null; if (x && x.ok) return COME.go(u, x);
    if (mine) { MIR.clear(); wipe(); }
    x ? COME.wait(u, x) : COME.ask(u);
  },
  go(u, x) { if (COME.off) { COME.off(); COME.off = null; } GO.cred = null; setTimeout(GO.fill, 0);
    if (A.early && A.uid === u.uid) { loadAll().then(() => { setSync('synced'); LINE.touch(); }); return; }
    if (A.uid) { MIR.leave(); wipe(); } A.uid = u.uid; A.solo = true; A.name = (x && x.name) || 'Me'; afterLogin().then(() => LINE.touch()); },
  ask(u) { COME.raw = true; const first = (u.displayName || '').trim().split(/\s+/)[0].slice(0, 30);
    COME.page('Welcome!', 'Learn German A2 and B1, free of charge.', `<form id="jf" novalidate><label>Your first name<input id="jn" maxlength="30" autocomplete="given-name" value="${esc(first)}" required></label>
      <p class="note">${esc(PEOPLE[0])} runs this site and lets new people in. ${esc(PEOPLE[0])} sees your name, your Google email address, when you visit the site, on what device and browser, in which time zone, how long you study, your points and your finished chapters. Your answers and texts stay private in your account. <a href="datenschutz.html" target="_blank" rel="noopener">Privacy notice</a></p>
      <p class="err" id="jerr" role="alert"></p><button class="btn teal">Ask to join</button></form><button class="btn ghost full" data-act="jhave">I already have a username</button>${COME.out}`);
    $('#jf').onsubmit = async e => { e.preventDefault(); const name = $('#jn').value.trim().replace(/\s+/g, ' ').slice(0, 30), er = t => { $('#jerr').textContent = t; }; if (!name) return er('Please write your first name.'); er('');
      try { await LINE.ref(u.uid).set({ name, mail: u.email || '', at: Date.now(), ok: false }); COME.wait(u, { name }); } catch (x) { er('That did not work. Please try again.'); } }; },
  wait(u, x) { COME.raw = false; COME.page(`Hi ${esc(x.name)}!`, x.no ? `${esc(PEOPLE[0])} has not let you in.` : `${esc(PEOPLE[0])} has your request. As soon as you are let in, the course opens here.`, `${x.no ? '' : '<p class="note">You can close this page and come back later. Please tell ' + esc(PEOPLE[0]) + ' that you have asked.</p><button class="btn teal full" data-act="jagain">Check again</button><button class="btn ghost full" data-act="jundo">Take my request back</button>'}${COME.out}`);
    if (!COME.off) COME.off = LINE.ref(u.uid).onSnapshot(d => { if (d.metadata.hasPendingWrites || d.metadata.fromCache) return; /* only what the server says counts */ const y = d.exists && d.data(); if (y && y.ok) COME.go(u, y); }, () => { }); },
  stop() { if (COME.off) { COME.off(); COME.off = null; } },
  /* the person's own wish: everything on the server and on this device goes, then the login itself */
  async erase(b) {
    if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = 'Yes, delete everything for ever'; return; }
    const u = A.fb && A.fb.auth().currentUser; if (!u || !A.solo) return toast('No connection. Please try again when you are online.');
    try { await u.reauthenticateWithPopup(GO.prov()); } catch (e) { const w = GO.why(e); if (w) toast(w); return; }
    b.disabled = true; b.textContent = 'Deleting …'; const id = u.uid;
    try { MIR.on = false; for (const n in A.tm) clearTimeout(A.tm[n]); wipe(); const q = await A.fs.collection('users/' + id + '/data').get(); await Promise.all(q.docs.map(d => d.ref.delete())); await LINE.ref(id).delete(); MIR.clear(); try { Object.keys(localStorage).filter(k => k.startsWith('a2:' + id + ':')).forEach(k => localStorage.removeItem(k)); } catch (e) { } await u.delete(); location.hash = ''; location.reload(); }
    catch (e) { document.body.classList.add('out'); main().innerHTML = '<p class="loading">Not everything could be deleted. Please open the page again and try once more.</p>'; }
  }
};
document.addEventListener('click', async e => { const b = e.target.closest('[data-act^=j]'); if (!b) return; const act = b.dataset.act, u = A.fb && A.fb.auth().currentUser;
  if (act === 'jerase') return COME.erase(b); if (!u) return;
  if (act === 'jagain') COME.come(u);
  else if (act === 'jout') { COME.stop(); GO.cred = null; if (COME.raw) await GO.drop(u); else await A.fb.auth().signOut(); }
  else if (act === 'jundo' || act === 'jhave') { COME.stop(); if (act === 'jundo') GO.cred = null; try { if (act === 'jundo') await LINE.ref(u.uid).delete(); } catch (x) { } await GO.drop(u); } });
/* Settings, "People" (#leute): only for sushil1. The rules of the database refuse everybody else, this is not only hidden */
const ADMIN = {
  on: false, list: null, err: '', off: null,
  start(u) { if (ADMIN.off) { ADMIN.off(); ADMIN.off = null; } ADMIN.list = null; ADMIN.on = unOf(u) === (window.A2_ADMIN || 'sushil1'); if (ADMIN.on) ADMIN.listen(); },
  listen() { if (ADMIN.off) ADMIN.off();
    ADMIN.off = A.fs.collection('people').onSnapshot(q => { ADMIN.err = ''; ADMIN.list = q.docs.map(d => ({ id: d.id, ...d.data() })); ADMIN.show(); }, async e => { ADMIN.err = e.code || 'error'; ADMIN.show(); retry('people', e, ADMIN.listen); try { ADMIN.mail = (await A.fb.auth().currentUser.getIdTokenResult()).claims.email || 'none'; ADMIN.show(); } catch (x) { } }); },
  asks: () => (ADMIN.list || []).filter(p => !p.ok && !p.no && p.mail),
  show() { if ($('#leute')) ADMIN.page(true); else if ($('#together')) renderDuel(); const x = $('#pplcard'); if (x) x.innerHTML = ADMIN.card(); },
  band() { const n = ADMIN.on ? ADMIN.asks() : []; return n.length ? `<div class="nband ask gb"><p><b>${n.length === 1 ? esc(n[0].name) + ' wants to join' : n.length + ' people want to join'}</b><small>You decide who can use the site.</small></p><a class="btn sm" href="#leute">Look</a></div>` : ''; },
  card() { const n = ADMIN.asks().length; return `<h2>People</h2><p class="note">See who was here and when, and let new people in.${n ? ` <b>${n} ${n === 1 ? 'person is' : 'people are'} waiting.</b>` : ''}</p><a class="btn sm" href="#leute">Open the list</a>`; },
  when(t) { if (!t) return 'not here yet'; const d = dayOf(t), h = new Date(t).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }), n = dayDiff(d, ymd()); return n <= 0 ? `today, ${h}` : n === 1 ? `yesterday, ${h}` : n < 14 ? `${n} days ago` : fmtDate(d); },
  page(quiet) {
    if (!ADMIN.on) { main().innerHTML = LH({ back: '#einstellungen', backL: 'Settings', title: 'People', spot: 'gear' }) + `<div class="page"><div class="card"><p>${A.early && !A.fb ? 'Connecting …' : 'Only ' + esc(PEOPLE[0]) + ' can open this page.'}</p></div></div>`; if (A.early && !A.fb) setTimeout(() => { if (location.hash === '#leute') ADMIN.page(true); }, 1500); return; }
    const all = ADMIN.list || [], core = p => !p.mail, asks = ADMIN.asks(), inn = all.filter(p => core(p) || p.ok).sort((a, b) => num(b.last) - num(a.last)), no = all.filter(p => p.no && !p.ok), y = scrollY, open = !!$('#leute details[open]');
    const hm = t => new Date(t).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }), day = t => { const d = new Date(t), x = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, now = new Date(), n = dayDiff(x, `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`); return n <= 0 ? 'Today' : n === 1 ? 'Yesterday' : fmtDate(x); };
    const place = z => { const [a, ...b] = String(z).split('/'), c = (b.pop() || a).replace(/_/g, ' '); return b.length || a !== c ? `${c} time zone, ${a}` : `${c} time zone`; };
    const pa = p => `<span class="pa">${esc((p.name || '?')[0].toUpperCase())}</span>`;
    const vis = inn.flatMap(p => (((p.lv || {}).v) || []).map(v => ({ ...v, p }))).sort((a, b) => b.s - a.s);
    const line = v => { const m = Math.round(num(v.a) / 60), did = v.a >= 60 || v.x > 0; return `<li class="${did ? 'did' : ''}"><div class="ph">${pa(v.p)}<p><b>${esc(v.p.name)}</b><small>${v.n ? 'logged in' : 'opened the site'} · ${esc(v.d || '')}${v.z ? `<br>${esc(place(v.z))}` : ''}</small></p><span class="pl"><b>${hm(v.s)}${v.e - v.s >= 6e4 ? '–' + hm(v.e) : ''}</b>${did ? `studied ${Math.max(1, m)} min${v.x > 0 ? `, ${num(v.x)} XP` : ''}` : 'did not study'}</span></div></li>`; };
    const days = l => { let last = '', h = ''; for (const v of l) { const d = day(v.s); if (d !== last) { h += `${last ? '</ul>' : ''}<h3>${d}</h3><ul>`; last = d; } h += line(v); } return h + (last ? '</ul>' : ''); };
    const row = p => `<li><div class="ph">${pa(p)}<p><b>${esc(p.name)}</b><small>${core(p) ? 'username' : esc(p.mail)}</small></p><span class="pl">${p.ok || core(p) ? 'last here<br>' + ADMIN.when(p.last) : 'asked<br>' + ADMIN.when(p.at)}</span></div>${core(p) ? '' : `<div class="pb">${p.ok ? `<button class="btn ghost sm" data-act="pno" data-id="${esc(p.id)}">Close the access</button>` : `<button class="btn teal sm" data-act="pyes" data-id="${esc(p.id)}">Let in</button>${p.no ? '' : `<button class="btn ghost sm" data-act="pno" data-id="${esc(p.id)}">No</button>`}`}</div>`}</li>`;
    main().innerHTML = LH({ back: '#einstellungen', backL: 'Settings', title: 'People', sub: 'Who was here, and when. Only you can see this page.', spot: 'gear' }) + `<div class="page" id="leute">${ADMIN.err ? `<div class="card"><p>${/permission/.test(ADMIN.err) ? `Firebase does not give me the list yet. I ${RETRY.people > 8 ? 'have tried several times' : 'keep trying, please leave this page open for a minute'}.</p><p class="note">For Claude: ${esc(ADMIN.err)}, login ${esc(ADMIN.mail || '…')}, try ${RETRY.people || 1}, progress ${esc($('#sync').textContent)}` : 'No connection. The list comes as soon as you are online.'}</p></div>` : !ADMIN.list ? '<div class="card"><p>Loading …</p></div>' : `
      ${asks.length ? `<h2>Waiting for you</h2><div class="card ppl"><ul>${asks.map(row).join('')}</ul></div>` : ''}
      <h2>Visits</h2><div class="card ppl">${vis.length ? days(vis.slice(0, 20)) + (vis.length > 20 ? `<details class="fold"${open ? ' open' : ''}><summary>Older visits</summary>${days(vis.slice(20))}</details>` : '') : '<p class="note">No visit yet since this list started on 28 December 2026.</p>'}<p class="note">The region comes from the clock of the device, for example Berlin for all of Germany. It is not the exact place.</p></div>
      <h2>Who can use the site</h2><div class="card ppl"><ul>${inn.map(row).join('')}</ul></div>
      ${no.length ? `<h2>No access</h2><div class="card ppl"><ul>${no.map(row).join('')}</ul></div>` : ''}
      <h2>How to invite somebody</h2><div class="card"><p>Send them the link. They tap <b>Continue with Google</b> and write their name. You see them here and tap <b>Let in</b>.</p><div class="row"><button class="btn sm" data-act="plink">Copy the link</button></div><p class="note">They have their own progress. They do not see you, Jenisha or your duel.</p></div>`}</div>`;
    if (quiet) scrollTo(0, y); }
};
document.addEventListener('click', async e => { const b = e.target.closest('[data-act=pyes],[data-act=pno],[data-act=plink]'); if (!b) return; const act = b.dataset.act;
  if (act === 'plink') { try { await navigator.clipboard.writeText(location.origin + location.pathname); toast('Copied'); } catch (x) { toast('Copy failed.'); } return; }
  const yes = act === 'pyes'; b.disabled = true; try { await LINE.ref(b.dataset.id).update({ ok: yes, no: !yes }); toast(yes ? 'Let in. The course opens on their side now.' : 'Done'); } catch (x) { b.disabled = false; toast('That did not work. Are you online?'); } });
function showCloudLogin() {
  document.body.classList.add('out');
  main().innerHTML = `<div class="login"><div class="scene">${window.SCENE(0)}</div><div class="lcard"><div class="band"><h1>Deutsch zu zweit</h1><p>A2 and B1: two learners, one journey through German.</p></div>
    ${GO.cred ? '<div class="gnew" role="status"><b>One last step</b>Log in once with your username and password. After that, Google opens your progress with one tap.</div>' : ''}<form id="lf" novalidate><label>Username<input id="lu" autocomplete="username" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="e.g. sushil1" required></label>
    <label>Password<input id="lp" type="password" autocomplete="current-password" placeholder="••••••" required></label>
    <p class="err" id="lerr" role="alert"></p><button class="btn teal">Log in</button>${GO.cred ? '' : `<p class="gor"><span>or</span></p>${GO.btn('glogin', 'Continue with Google')}`}<p class="hint">${GO.cred ? '' : 'New here? Continue with Google and ask to join.<br>'}<a href="datenschutz.html">Privacy notice</a></p></form></div></div>`;
  $('#lf').addEventListener('submit', async e => {
    e.preventDefault(); $('#lerr').textContent = '';
    const u = $('#lu').value.trim().toLowerCase(), pw = $('#lp').value;
    if (!USERS[u]) { $('#lerr').textContent = 'This username does not exist.'; return; }
    const auth = A.fb.auth();
    LINE.fresh = true; try { await auth.signInWithEmailAndPassword(mailOf(u), pw); GO.join(); }
    catch (err) {
      const c = err && err.code || '';
      if (/user-not-found|invalid-credential|invalid-login/.test(c)) {
        try { await auth.createUserWithEmailAndPassword(mailOf(u), pw); GO.join(); return; }
        catch (e2) { $('#lerr').textContent = /email-already-in-use/.test(e2.code || '') ? 'Wrong password.' : /weak-password/.test(e2.code || '') ? 'The password needs at least 6 characters.' : 'Login failed (' + (e2.code || 'error') + ').'; return; }
      }
      $('#lerr').textContent = /wrong-password/.test(c) ? 'Wrong password.' : /too-many/.test(c) ? 'Too many attempts. Please wait a moment.' : 'Login failed (' + (c || 'error') + ').';
    }
  });
}
applyEN();
const toggleEN = () => { try { localStorage.setItem('a2:en', enOn() ? '0' : '1'); } catch (e) { } applyEN(); toast(enOn() ? 'English help on' : 'German only'); };
$('#enBtn').addEventListener('click', toggleEN);
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  const SW = navigator.serviceWorker, had = !!SW.controller; let seen = had, asked = Date.now();
  window.addEventListener('load', () => SW.register('sw.js', { updateViaCache: 'none' }).catch(() => { }));
  /* look for a new version whenever the site is opened again, also when the phone kept the page in memory */
  const look = () => { if (document.visibilityState !== 'visible' || Date.now() - asked < 60000) return; asked = Date.now(); SW.getRegistration().then(x => x && x.update()).catch(() => { }); };
  document.addEventListener('visibilitychange', look); addEventListener('pageshow', look); setInterval(look, 600000);
  for (const t of ['pointerdown', 'keydown']) addEventListener(t, () => { A.touched = true; }, { once: true, capture: true });
  /* the page was just opened: switch at once. Somebody is already working: show the bar, and switch when they go to another page */
  SW.addEventListener('controllerchange', () => { if (!seen) { seen = true; return; } A.newer = true; if (!(!A.touched && !FC && fresh())) newBar(); });
}
if (/[?&]v=/.test(location.search)) history.replaceState(null, '', location.pathname + location.hash);
function newBar() { if ($('#newbar')) return; const d = document.createElement('div'); d.id = 'newbar'; d.setAttribute('role', 'status'); d.innerHTML = '<span>A new version is ready.</span><button class="btn sm sun" data-act="newver">Update</button>'; document.body.appendChild(d); }
function fresh(force) { if (!A.newer) return false; if (!force && !(A.mode === 'cloud' && MIR.on) && (Object.values(A.dirty).some(Boolean) || Object.values(A.busy).some(Boolean))) { flushAll(); return false; } A.newer = false; location.reload(); return true; }
/* German must stay German: if a browser translates the page anyway, say how to stop it */
{
  const warn = () => { if ($('#trbar') || !(/translated-/.test(document.documentElement.className) || document.querySelectorAll('main font').length > 2)) return; const d = document.createElement('div'); d.id = 'trbar'; d.className = 'notranslate'; d.setAttribute('translate', 'no'); d.innerHTML = '<b>Your browser is translating the German words.</b><span>Turn translation off for this page: tap the page menu in the address bar and choose “Show original”.</span><button class="btn sm sun" data-act="trclose">OK</button>'; document.body.appendChild(d); };
  new MutationObserver(warn).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] }); setInterval(warn, 4000);
}
window.addEventListener('online', () => { setSync('online'); flushAll(); });
window.addEventListener('offline', () => setSync('offline: will sync later'));
(async () => {
  if (CFG && MIR.read()) { /* been here before: open at once from this device, the server catches up behind it */
    A.mode = 'cloud'; A.early = true; await afterLogin(); await new Promise(r => requestAnimationFrame(() => setTimeout(r, 30)));
    for (;;) { try { await bootCloud(); return; } catch (e) { setSync('offline: will sync later'); await new Promise(r => { const t = setTimeout(r, 30000); addEventListener('online', () => { clearTimeout(t); r(); }, { once: true }); }); } }
  }
  setTimeout(() => { const l = $('#main > .loading'); if (l && l.textContent === 'Loading…') l.textContent = 'Still loading, the connection is slow …'; }, 7000);
  if (CFG) for (;;) { try { await bootCloud(); return; } catch (e) { /* never start a second, local copy of the progress: it would not be synced */
    document.body.classList.add('out'); main().innerHTML = '<p class="loading">No connection to the login. I try again in a moment …</p>'; await new Promise(r => { const t = setTimeout(r, 8000); addEventListener('online', () => { clearTimeout(t); r(); }, { once: true }); }); } }
  let who = null; try { who = localStorage.getItem('a2:who'); } catch (e) { }
  if (who && PEOPLE.includes(who)) { A.uid = who.toLowerCase(); A.name = who; afterLogin(); } else loginLocal();
})();
}

