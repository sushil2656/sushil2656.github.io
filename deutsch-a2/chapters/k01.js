/* Kapitel 1: Rund ums Essen. Original material written for this site. */
(window.KAP = window.KAP || {})[1] = {
n: 1, title: 'Rund ums Essen', en: 'All about food', hours: 9,
intro: "Essen ist jeden Tag ein Thema. In diesem Kapitel erzählst du, was du gern isst und kochst. Du bestellst im Restaurant, sagst deine Meinung und erklärst, warum dir etwas schmeckt oder nicht.",
goals: [
 ['über Essgewohnheiten sprechen', 'talk about eating habits: Ich frühstücke meistens nicht.'],
 ['sagen, was ich gern esse und koche', 'say what I like to eat and cook'],
 ['mich und andere vorstellen', 'introduce myself and others: Das ist meine Freundin Jenisha.'],
 ['etwas begründen mit „weil“', 'give reasons with weil: …, weil ich keine Zeit habe.'],
 ['auf negative Fragen mit „doch“ antworten', 'answer negative questions with doch'],
 ['über Gefühle sprechen (sich freuen, sich ärgern)', 'talk about feelings: I am happy, I am annoyed'],
 ['Vermutungen äußern: Vielleicht … / Ich glaube, …', 'make guesses'],
 ['ein Restaurant beschreiben und bestellen', 'describe a restaurant and order food'],
 ['den Unterschied zwischen ch in „ich“ und „acht“ hören', 'hear the two ch sounds']
],
culture: { t: "Essen im Dunkeln und Brotzeit", e: "Eating in the dark, and Brotzeit", p: [
 [
  ["In manchen Restaurants ist es ganz dunkel.","In some restaurants it is completely dark."],
  ["Die Gäste sehen nichts, auch nicht ihr Essen.","The guests see nothing, not even their food."],
  ["Die Kellner sind oft blind und finden alles ohne Licht.","The waiters are often blind and find everything without light."],
  ["Das erste Restaurant war 1999 in Zürich.","The first restaurant was in Zurich in 1999."],
  ["Heute gibt es so etwas auch in Berlin und in anderen Städten.","Today you find them in Berlin and in other cities too."],
  ["Viele Gäste sagen: „Im Dunkeln schmecke ich viel mehr.“","Many guests say: “In the dark I taste much more.”"]
 ],
 [
  ["In Bayern isst man gern eine Brotzeit: Brot, Käse, Wurst und oft eine Brezel.","In Bavaria people like a Brotzeit: bread, cheese, sausage and often a pretzel."],
  ["Weißwurst isst man dort am Morgen, vor zwölf Uhr.","There you eat Weißwurst (white sausage) in the morning, before twelve o’clock."],
  ["Mittags essen viele Leute warm, zum Beispiel in der Kantine.","At lunchtime many people have a hot meal, for example in the canteen."],
  ["Am Abend gibt es oft nur Brot.","In the evening there is often just bread."],
  ["Das heißt dann „Abendbrot“.","That is called “Abendbrot” (evening bread)."]
 ]
] },

vocab: [
 // Küche und Kochen
 {id:'k1-001', de:'der Topf', pl:'die Töpfe', en:'pot', ex:'Das Wasser kocht im Topf.', g:'Küche und Kochen'},
 {id:'k1-002', de:'die Pfanne', pl:'die Pfannen', en:'pan', ex:'Ich brate die Eier in der Pfanne.', g:'Küche und Kochen'},
 {id:'k1-003', de:'das Messer', pl:'die Messer', en:'knife', ex:'Das Messer ist sehr scharf.', g:'Küche und Kochen'},
 {id:'k1-004', de:'die Gabel', pl:'die Gabeln', en:'fork', ex:'Kannst du mir bitte eine Gabel geben?', g:'Küche und Kochen'},
 {id:'k1-005', de:'der Löffel', pl:'die Löffel', en:'spoon', ex:'Suppe isst man mit dem Löffel.', g:'Küche und Kochen'},
 {id:'k1-006', de:'der Teller', pl:'die Teller', en:'plate', ex:'Der Teller ist leer. Es hat geschmeckt!', g:'Küche und Kochen'},
 {id:'k1-007', de:'die Schüssel', pl:'die Schüsseln', en:'bowl', ex:'Der Salat ist in der großen Schüssel.', g:'Küche und Kochen'},
 {id:'k1-008', de:'der Herd', pl:'die Herde', en:'stove', ex:'Der Topf steht auf dem Herd.', g:'Küche und Kochen'},
 {id:'k1-009', de:'der Backofen', pl:'die Backöfen', en:'oven', ex:'Die Pizza ist noch im Backofen.', g:'Küche und Kochen'},
 {id:'k1-010', de:'der Kühlschrank', pl:'die Kühlschränke', en:'fridge', ex:'Die Milch ist im Kühlschrank.', g:'Küche und Kochen'},
 {id:'k1-011', de:'das Rezept', pl:'die Rezepte', en:'recipe', ex:'Hast du ein gutes Rezept für Momos?', g:'Küche und Kochen'},
 {id:'k1-012', de:'die Zutat', pl:'die Zutaten', en:'ingredient', ex:'Für das Rezept brauchst du nur fünf Zutaten.', g:'Küche und Kochen'},
 {id:'k1-013', de:'das Gewürz', pl:'die Gewürze', en:'spice', ex:'Ohne Gewürze schmeckt Dal nicht.', g:'Küche und Kochen'},
 {id:'k1-014', de:'kochen', f:'hat gekocht', en:'to cook; to boil', ex:'Am Wochenende kochen wir zusammen.', g:'Küche und Kochen'},
 {id:'k1-015', de:'braten', f:'er brät, hat gebraten', en:'to fry, to roast', ex:'Er brät das Gemüse in Öl.', g:'Küche und Kochen'},
 {id:'k1-016', de:'backen', f:'er backt, hat gebacken', en:'to bake', ex:'Meine Oma backt jeden Sonntag einen Kuchen.', g:'Küche und Kochen'},
 {id:'k1-017', de:'schneiden', f:'hat geschnitten', en:'to cut', ex:'Schneid bitte die Zwiebeln klein.', g:'Küche und Kochen'},
 {id:'k1-018', de:'schälen', f:'hat geschält', en:'to peel', ex:'Zuerst schälst du die Kartoffeln.', g:'Küche und Kochen'},
 {id:'k1-019', de:'mischen', f:'hat gemischt', en:'to mix', ex:'Misch das Mehl mit dem Wasser.', g:'Küche und Kochen'},
 {id:'k1-020', de:'probieren', f:'hat probiert', en:'to try (food), to sample', ex:'Probier mal! Ist es zu scharf?', g:'Küche und Kochen'},
 {id:'k1-021', de:'die Zwiebel', pl:'die Zwiebeln', en:'onion', ex:'Von Zwiebeln muss ich immer weinen.', g:'Küche und Kochen'},
 {id:'k1-022', de:'der Knoblauch', en:'garlic', ex:'Ich mag viel Knoblauch im Essen.', g:'Küche und Kochen'},
 {id:'k1-023', de:'das Mehl', en:'flour', ex:'Für den Teig brauchst du Mehl und Wasser.', g:'Küche und Kochen'},
 {id:'k1-024', de:'das Öl', pl:'die Öle', en:'oil', ex:'Gib ein bisschen Öl in die Pfanne.', g:'Küche und Kochen'},
 // Geschmack
 {id:'k1-025', de:'scharf', en:'spicy (also: sharp)', ex:'Das Curry ist mir zu scharf.', g:'Geschmack'},
 {id:'k1-026', de:'süß', en:'sweet', ex:'Der Kuchen ist sehr süß.', g:'Geschmack'},
 {id:'k1-027', de:'sauer', en:'sour', ex:'Die Zitrone ist sauer.', g:'Geschmack'},
 {id:'k1-028', de:'salzig', en:'salty', ex:'Die Suppe ist zu salzig.', g:'Geschmack'},
 {id:'k1-029', de:'bitter', en:'bitter', ex:'Kaffee ohne Zucker ist bitter.', g:'Geschmack'},
 {id:'k1-030', de:'lecker', en:'tasty, delicious', ex:'Mmh, das ist richtig lecker!', g:'Geschmack'},
 {id:'k1-031', de:'schmecken', f:'hat geschmeckt', en:'to taste (good): es schmeckt', ex:'Schmeckt dir das Essen?', g:'Geschmack'},
 {id:'k1-032', de:'riechen', f:'hat gerochen', en:'to smell', ex:'Hier riecht es nach frischem Brot.', g:'Geschmack'},
 // Essgewohnheiten
 {id:'k1-033', de:'die Mahlzeit', pl:'die Mahlzeiten', en:'meal', ex:'Das Mittagessen ist meine wichtigste Mahlzeit.', g:'Essgewohnheiten'},
 {id:'k1-034', de:'frühstücken', f:'hat gefrühstückt', en:'to have breakfast', ex:'Ich frühstücke meistens um sieben.', g:'Essgewohnheiten'},
 {id:'k1-035', de:'das Mittagessen', en:'lunch', ex:'Das Mittagessen gibt es in der Kantine.', g:'Essgewohnheiten'},
 {id:'k1-036', de:'das Abendessen', en:'dinner', ex:'Zum Abendessen gibt es Reis mit Gemüse.', g:'Essgewohnheiten'},
 {id:'k1-037', de:'das Gericht', pl:'die Gerichte', en:'dish', ex:'Dal Bhat ist ein typisches Gericht aus Nepal.', g:'Essgewohnheiten'},
 {id:'k1-038', de:'das Gemüse', en:'vegetables', ex:'Ich esse jeden Tag Gemüse.', g:'Essgewohnheiten'},
 {id:'k1-039', de:'das Obst', en:'fruit', ex:'Obst ist gesund.', g:'Essgewohnheiten'},
 {id:'k1-040', de:'das Fleisch', en:'meat', ex:'Isst du kein Fleisch?', g:'Essgewohnheiten'},
 {id:'k1-041', de:'der Vegetarier', pl:'die Vegetarier', en:'vegetarian (male)', ex:'Mein Bruder ist Vegetarier.', g:'Essgewohnheiten'},
 {id:'k1-042', de:'die Vegetarierin', pl:'die Vegetarierinnen', en:'vegetarian (female)', ex:'Sie ist seit drei Jahren Vegetarierin.', g:'Essgewohnheiten'},
 {id:'k1-043', de:'vegan', en:'vegan', ex:'Gibt es hier auch etwas Veganes?', g:'Essgewohnheiten'},
 {id:'k1-044', de:'die Süßigkeiten', en:'sweets (plural)', ex:'Kinder lieben Süßigkeiten.', g:'Essgewohnheiten'},
 {id:'k1-045', de:'gesund', en:'healthy', ex:'Ich möchte gesünder essen.', g:'Essgewohnheiten'},
 {id:'k1-046', de:'ungesund', en:'unhealthy', ex:'Jeden Tag Pommes ist ungesund.', g:'Essgewohnheiten'},
 {id:'k1-047', de:'der Hunger', en:'hunger', ex:'Ich habe großen Hunger.', g:'Essgewohnheiten'},
 {id:'k1-048', de:'der Durst', en:'thirst', ex:'Hast du Durst? Hier ist Wasser.', g:'Essgewohnheiten'},
 {id:'k1-049', de:'satt', en:'full (after eating)', ex:'Danke, ich bin satt.', g:'Essgewohnheiten'},
 {id:'k1-050', de:'die Kantine', pl:'die Kantinen', en:'canteen (at work)', ex:'In der Kantine ist das Essen billig.', g:'Essgewohnheiten'},
 {id:'k1-051', de:'die Brotzeit', en:'snack / cold meal (Bavaria)', ex:'Um zehn machen wir Brotzeit.', g:'Essgewohnheiten'},
 {id:'k1-052', de:'selten', en:'rarely', ex:'Ich esse selten Fisch.', g:'Essgewohnheiten'},
 {id:'k1-053', de:'meistens', en:'mostly, usually', ex:'Meistens koche ich selbst.', g:'Essgewohnheiten'},
 // Im Restaurant
 {id:'k1-054', de:'die Speisekarte', pl:'die Speisekarten', en:'menu', ex:'Könnten wir bitte die Speisekarte haben?', g:'Im Restaurant'},
 {id:'k1-055', de:'bestellen', f:'hat bestellt', en:'to order', ex:'Ich bestelle die Gemüsesuppe.', g:'Im Restaurant'},
 {id:'k1-056', de:'die Vorspeise', pl:'die Vorspeisen', en:'starter', ex:'Als Vorspeise nehme ich einen Salat.', g:'Im Restaurant'},
 {id:'k1-057', de:'das Hauptgericht', pl:'die Hauptgerichte', en:'main course', ex:'Das Hauptgericht war super.', g:'Im Restaurant'},
 {id:'k1-058', de:'der Nachtisch', pl:'die Nachtische', en:'dessert', ex:'Zum Nachtisch gibt es Eis.', g:'Im Restaurant'},
 {id:'k1-059', de:'die Rechnung', pl:'die Rechnungen', en:'bill', ex:'Die Rechnung, bitte!', g:'Im Restaurant'},
 {id:'k1-060', de:'das Trinkgeld', en:'tip (money for the waiter)', ex:'In Deutschland gibt man etwa zehn Prozent Trinkgeld.', g:'Im Restaurant'},
 {id:'k1-061', de:'der Kellner', pl:'die Kellner', en:'waiter', ex:'Der Kellner bringt die Getränke.', g:'Im Restaurant'},
 {id:'k1-062', de:'die Kellnerin', pl:'die Kellnerinnen', en:'waitress', ex:'Die Kellnerin ist sehr freundlich.', g:'Im Restaurant'},
 {id:'k1-063', de:'der Gast', pl:'die Gäste', en:'guest', ex:'Heute Abend sind viele Gäste da.', g:'Im Restaurant'},
 {id:'k1-064', de:'reservieren', f:'hat reserviert', en:'to reserve, to book', ex:'Ich möchte einen Tisch für zwei reservieren.', g:'Im Restaurant'},
 {id:'k1-065', de:'dunkel', en:'dark', ex:'Im Dunkelrestaurant ist es ganz dunkel.', g:'Im Restaurant'},
 // Gefühle
 {id:'k1-066', de:'sich freuen auf', f:'hat sich gefreut', en:'to look forward to', ex:'Ich freue mich auf das Wochenende.', g:'Gefühle'},
 {id:'k1-067', de:'sich freuen über', f:'hat sich gefreut', en:'to be happy about', ex:'Sie freut sich über das Geschenk.', g:'Gefühle'},
 {id:'k1-068', de:'sich ärgern über', f:'hat sich geärgert', en:'to be annoyed about', ex:'Er ärgert sich über den kalten Kaffee.', g:'Gefühle'},
 {id:'k1-069', de:'sich fühlen', f:'hat sich gefühlt', en:'to feel', ex:'Ich fühle mich heute nicht gut.', g:'Gefühle'},
 {id:'k1-070', de:'sich wundern', f:'hat sich gewundert', en:'to be surprised, to be amazed', ex:'Ich wundere mich, dass du kein Fleisch isst.', g:'Gefühle'},
 {id:'k1-071', de:'sich setzen', f:'hat sich gesetzt', en:'to sit down', ex:'Setzen Sie sich bitte!', g:'Gefühle'},
 {id:'k1-072', de:'sich beeilen', f:'hat sich beeilt', en:'to hurry', ex:'Beeil dich, das Essen wird kalt!', g:'Gefühle'},
 {id:'k1-073', de:'sich entspannen', f:'hat sich entspannt', en:'to relax', ex:'Beim Kochen kann ich mich entspannen.', g:'Gefühle'},
 {id:'k1-074', de:'glücklich', en:'happy', ex:'Nach dem Essen bin ich glücklich.', g:'Gefühle'},
 {id:'k1-075', de:'traurig', en:'sad', ex:'Warum bist du so traurig?', g:'Gefühle'},
 {id:'k1-076', de:'wütend', en:'angry, furious', ex:'Der Gast ist wütend, weil das Essen kalt ist.', g:'Gefühle'},
 {id:'k1-077', de:'überrascht', en:'surprised', ex:'Ich bin überrascht: Das ist ja lecker!', g:'Gefühle'}
],

grammar: [
 { id:'k1-g1', title:'mein, dein, sein nach mit, bei, von', instr:'Ergänze mein, dein, sein … in der richtigen Form.',
   
  items:[
    {t:'gap', q:'Ich gehe heute mit ___ Freundin ins Restaurant. (mein)', a:['meiner'], e:'*mit* needs the Dativ. *Freundin* is a die-word, so *mein* becomes *meiner*.', why:{'meine':'*meine* is the normal form: *Das ist meine Freundin.* After *mit* it becomes *meiner*.', 'meinem':'*meinem* goes with der-words and das-words. *Freundin* is a die-word, so it is *meiner*.', 'meinen':'*meinen* is for more than one person here. It is only one girlfriend, so it is *meiner*.'}},
    {t:'gap', q:'Am Wochenende essen wir bei ___ Eltern. (unser)', a:['unseren'], e:'*bei* needs the Dativ. *Eltern* (parents) is plural, so *unser* becomes *unseren*.', why:{'unsere':'*unsere* is the normal form: *Das sind unsere Eltern.* After *bei* it becomes *unseren*.', 'unserem':'*unserem* is for one person. *Eltern* (parents) is plural, so it is *unseren*.', 'unser':'After *bei* the word needs an ending. *Eltern* is plural, so it is *unseren*.'}},
    {t:'gap', q:'Anil telefoniert mit ___ Bruder in Kathmandu. (sein)', a:['seinem'], e:'*mit* needs the Dativ. *Bruder* is a der-word, so *sein* becomes *seinem*.', why:{'seinen':'*seinen* is right in *Er besucht seinen Bruder.* After *mit* it is *seinem*.', 'seiner':'*seiner* goes with die-words. *Bruder* is a der-word, so it is *seinem*.', 'sein':'After *mit* the word needs an ending. *Bruder* is a der-word, so it is *seinem*.'}},
    {t:'gap', q:'Lena wohnt seit zwei Jahren mit ___ Hund in Ingolstadt. (ihr)', a:['ihrem'], e:'*mit* needs the Dativ. *Hund* is a der-word, so *ihr* becomes *ihrem*.', why:{'ihren':'*ihren* is right in *Sie sucht ihren Hund.* After *mit* it is *ihrem*.', 'ihrer':'*ihrer* goes with die-words. *Hund* is a der-word, so it is *ihrem*.', 'seinem':'The ending is right. But Lena is a woman, so you say *ihr* (her): *ihrem Hund*.'}},
    {t:'gap', q:'Wie geht es ___ Kind? (Ihr)', a:['Ihrem'], e:'*Wie geht es …?* needs the same endings as *mit*. *Kind* is a das-word, so it is *Ihrem*. The formal *Ihr* (your) has a big I.', why:{'ihr':'After *Wie geht es …?* the word needs an ending. *Kind* is a das-word, so it is *Ihrem*.', 'ihren':'*Ihren* is for more than one child. Here it is one child, so it is *Ihrem*.', 'ihrer':'*Ihrer* goes with die-words. *Kind* is a das-word, so it is *Ihrem*.'}},
    {t:'mc', q:'Das Essen schmeckt ___ Kindern.', o:['ihre','ihren','ihrem'], a:1, e:'*schmecken* (to taste good) needs the same endings as *mit*. *Kindern* is plural, so it is *ihren*.'},
    {t:'mc', q:'Der Kuchen ist von ___ Mutter.', o:['eurem','eure','eurer'], a:2, e:'*von* needs the Dativ. *Mutter* is a die-word, so the ending is *‑er*. *euer* loses one e: *eurer*.'},
    {t:'mc', q:'Ich helfe ___ Bruder beim Kochen.', o:['meinen','meinem','meiner'], a:1, e:'*helfen* (to help) needs the same endings as *mit*. *Bruder* is a der-word, so it is *meinem*.'}
  ], more:[
    {t:'gap', q:'Das Rezept habe ich von ___ Oma. (mein)', a:['meiner'], e:'*von* needs the Dativ. *Oma* is a die-word, so *mein* becomes *meiner*.', why:{'meine':'*meine* is the normal form: *Das ist meine Oma.* After *von* it becomes *meiner*.', 'meinem':'*meinem* goes with der-words and das-words. *Oma* is a die-word, so it is *meiner*.'}},
    {t:'gap', q:'Kochst du oft mit ___ Freunden? (dein)', a:['deinen'], e:'*mit* needs the Dativ. *Freunden* is plural, so *dein* becomes *deinen*.', why:{'deine':'*deine* is the normal form: *Das sind deine Freunde.* After *mit* it becomes *deinen Freunden*.', 'deinem':'*deinem* is for one person. *Freunden* is plural, so it is *deinen*.'}},
    {t:'gap', q:'Wir bedanken uns bei ___ Lehrerin. (unser)', a:['unserer'], e:'*bei* needs the Dativ. *Lehrerin* is a die-word, so *unser* becomes *unserer*.', why:{'unsere':'*unsere* is the normal form: *Das ist unsere Lehrerin.* After *bei* it becomes *unserer*.', 'unserem':'*unserem* goes with der-words and das-words. *Lehrerin* is a die-word, so it is *unserer*.'}},
    {t:'gap', q:'Gehört das Messer ___ Mitbewohner? (dein)', a:['deinem'], e:'*gehören* (to belong to) needs the same endings as *mit*. *Mitbewohner* is a der-word, so it is *deinem*.', why:{'deinen':'*deinen* is right in *Ich kenne deinen Mitbewohner.* After *gehören* it is *deinem*.', 'dein':'After *gehören* the word needs an ending. *Mitbewohner* is a der-word, so it is *deinem*.'}},
    {t:'mc', q:'Ist das dein Glas? – Ja, das ist ___.', o:['meiner','meins','mein'], a:1, e:'*Glas* is a das-word. Without the noun you say *meins* (mine).'}
  ]},
 { id:'k1-g2', title:'Ja, nein oder doch?', instr:'Antworte mit Ja, Nein oder Doch.',
   
  items:[
    {t:'mc', q:'Trinkst du keinen Kaffee? (Du trinkst gern Kaffee.)', o:['Ja','Nein','Doch'], a:2, e:'There is *keinen* in the question, and your answer is yes. So you say *Doch*.'},
    {t:'mc', q:'Magst du scharfes Essen? (Du magst es sehr.)', o:['Ja','Nein','Doch'], a:0, e:'There is no *nicht* and no *kein* in the question. Your answer is yes, so you say *Ja*.'},
    {t:'mc', q:'Hast du keinen Hunger? (Du hast keinen Hunger.)', o:['Ja','Nein','Doch'], a:1, e:'Your answer is no: *Nein, ich habe keinen Hunger.* (No, I am not hungry.)'},
    {t:'mc', q:'Kommt Jenisha nicht zum Essen? (Sie kommt.)', o:['Ja','Nein','Doch'], a:2, e:'There is *nicht* in the question, but she is coming. So you say *Doch*.'},
    {t:'mc', q:'Ist die Suppe nicht fertig? (Sie ist fertig.)', o:['Ja','Nein','Doch'], a:2, e:'There is *nicht* in the question, but the soup is ready. So you say *Doch*.'},
    {t:'gap', q:'Isst du kein Gemüse? ___, ich esse viel Gemüse.', a:['Doch'], e:'There is *kein* in the question, and your answer is yes. So you say *Doch*.'},
    {t:'gap', q:'Schmeckt dir das Curry? ___, es ist super.', a:['Ja'], e:'There is no *nicht* and no *kein* in the question. Your answer is yes, so you say *Ja*.'},
    {t:'gap', q:'Hast du nicht reserviert? ___, ich habe es vergessen. Entschuldigung!', a:['Nein'], e:'You did not book a table. So the answer is no: *Nein*.'}
  ], more:[
    {t:'mc', q:'Kochst du heute? (Du kochst nicht.)', o:['Ja','Nein','Doch'], a:1, e:'There is no *nicht* and no *kein* in the question. Your answer is no, so you say *Nein*.'},
    {t:'gap', q:'Gibt es hier kein vegetarisches Gericht? ___, es gibt zwei.', a:['Doch'], e:'There is *kein* in the question, but there are two dishes. So you say *Doch*.'},
    {t:'mc', q:'Was klingt freundlich?', o:['Komm mit jetzt!','Komm doch mit!','Du kommst mit!'], a:1, e:'With *doch* in the middle, a request sounds friendly: *Komm doch mit!* (Why don’t you come along!)'}
  ]},
 { id:'k1-g3', title:'Ich freue mich: mich, dich, sich', instr:'Ergänze mich, dich, sich …',
   
  items:[
    {t:'gap', q:'Ich freue ___ auf das Abendessen.', a:['mich'], e:'The small word for *ich* is *mich*: *ich freue mich*.'},
    {t:'gap', q:'Freust du ___ auf die Party?', a:['dich'], e:'The small word for *du* is *dich*: *du freust dich*.'},
    {t:'gap', q:'Lena ärgert ___ über den Kellner.', a:['sich'], e:'Lena is *sie* (she). The small word for *sie* is *sich*.'},
    {t:'gap', q:'Setzt ___ bitte, das Essen ist fertig! (ihr)', a:['euch'], e:'You are talking to several friends (*ihr*). The small word for *ihr* is *euch*: *Setzt euch!*'},
    {t:'gap', q:'Beim Kochen entspanne ich ___.', a:['mich'], e:'The small word for *ich* is *mich*. It comes after *ich*: *entspanne ich mich*.'},
    {t:'order', w:'Ich freue mich über das Geschenk', e:'The small word *mich* comes right after the verb: *Ich freue mich …*'},
    {t:'order', w:'Heute fühle ich mich nicht gut', e:'First the verb, then *ich*, then *mich*: *Heute fühle ich mich …*'},
    {t:'mc', q:'Ich freue mich ___ den Urlaub im nächsten Monat.', o:['über','auf','für'], a:1, e:'The holiday comes later, so you say *auf*. You use *über* for something that you have now.'}
  ], more:[
    {t:'gap', q:'Wir treffen ___ um acht vor dem Restaurant.', a:['uns'], e:'The small word for *wir* is *uns*: *wir treffen uns*.'},
    {t:'gap', q:'Frau Berger, setzen Sie ___ doch!', a:['sich'], e:'The small word for *Sie* is *sich*. It has a small s: *Setzen Sie sich!*'},
    {t:'gap', q:'Anil und Lena interessieren ___ für vegane Küche.', a:['sich'], e:'Anil and Lena are *sie* (they). The small word for *sie* is *sich*.'},
    {t:'order', w:'Wir haben uns sehr gefreut', e:'The small word *uns* comes right after *haben*: *Wir haben uns gefreut.*'},
    {t:'gap', q:'Vor dem Essen wasche ich ___ die Hände.', a:['mir'], e:'You name a part of the body (*die Hände*). Then *mich* becomes *mir*.', why:{'mich':'*Ich wasche mich* is right without *die Hände*. When you name the hands, it is *mir*.', 'sich':'*sich* goes with *er*, *sie* and *Sie*. For *ich* it is *mir* here.'}},
    {t:'gap', q:'Hast du ___ schon die Zähne geputzt?', a:['dir'], e:'You name a part of the body (*die Zähne*). Then *dich* becomes *dir*.', why:{'dich':'*Du wäschst dich* is right. But when you name the teeth, it is *dir*.'}},
    {t:'mc', q:'Welcher Satz ist richtig?', o:['Ich ziehe mich die Jacke an.','Ich ziehe mir die Jacke an.','Ich ziehe mir an die Jacke.'], a:1, e:'You name a piece of clothing (*die Jacke*), so it is *mir*. The word *an* goes to the end.'}
  ]},
 { id:'k1-g4', title:'Sätze mit weil', instr:'Verbinde die Sätze mit „weil“. Das Verb geht ans Ende.',
   
  items:[
    {t:'order', pre:'Ich esse heute in der Kantine,', w:'weil ich keine Zeit zum Kochen habe', alt:['weil ich zum Kochen keine Zeit habe'], e:'After *weil* the verb goes to the end. The verb here is *habe*.'},
    {t:'order', pre:'Lena trinkt keinen Kaffee,', w:'weil sie dann nicht schlafen kann', e:'There are two verbs. *kann* changes with the person, so it is the very last word: *schlafen kann*.'},
    {t:'order', pre:'Wir sind müde,', w:'weil wir sehr früh aufgestanden sind', e:'There are two verbs. *sind* changes with the person, so it is the very last word: *aufgestanden sind*.'},
    {t:'gap', q:'Ich bestelle die Suppe, weil sie nicht so scharf ___. (sein)', a:['ist'], e:'After *weil* the verb goes to the end. *die Suppe* is one thing (*sie*), so it is *ist*.', why:{'sind':'*sind* is for more than one. *die Suppe* is one thing, so it is *ist*.', 'ist sie':'*sie* is already in the sentence. At the end you only need the verb: *ist*.'}},
    {t:'gap', q:'Sie isst kein Brot, weil sie abnehmen ___. (möchten)', a:['möchte'], e:'It is one woman (*sie* = she), so you say *möchte*. It is the very last word.', why:{'möchtet':'*möchtet* goes with *ihr*. For *sie* (she) it is *möchte*.', 'möchten':'*möchten* goes with *wir* and *sie* (they). For *sie* (she) it is *möchte*.'}},
    {t:'gap', q:'Ich habe Hunger, weil ich heute nicht ___ ___. (frühstücken: past)', a:['gefrühstückt','habe'], e:'*habe* changes with the person, so it is the very last word: *gefrühstückt habe*.', why:{'habe … gefrühstückt':'The words are right. But after *weil* the word *habe* comes last: *gefrühstückt habe*.', 'hat … gefrühstückt':'*hat* goes with *er* and *sie*. For *ich* it is *habe*, and it comes last.'}},
    {t:'mc', q:'Welcher Satz ist richtig?', o:['Ich lerne Deutsch, weil ich möchte in Deutschland arbeiten.','Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.','Ich lerne Deutsch, weil möchte ich in Deutschland arbeiten.'], a:1, e:'After *weil* the verb that changes goes to the very end: *arbeiten möchte*.'},
    {t:'mc', q:'Welcher Satz ist richtig?', o:['Weil es regnet, wir bleiben zu Hause.','Weil es regnet, bleiben wir zu Hause.','Weil regnet es, bleiben wir zu Hause.'], a:1, e:'When you start with *weil*, the other part starts with its verb: *bleiben wir*.'}
  ], more:[
    {t:'order', pre:'Anil kauft im Asia-Laden ein,', w:'weil es dort gute Gewürze gibt', e:'After *weil* the verb goes to the end. The verb here is *gibt*.'},
    {t:'gap', q:'Er geht nicht ins Restaurant, weil er kein Geld ___. (haben)', a:['hat'], e:'After *weil* the verb goes to the end. For *er* it is *hat*.', why:{'habt':'*habt* goes with *ihr*. For *er* it is *hat*.', 'haben':'*haben* is the basic form. For *er* it is *hat*.'}},
    {t:'gap', q:'Wir kochen zusammen, weil das mehr Spaß ___. (machen)', a:['macht'], e:'*das* (that) is one thing, like *es*. So you say *macht*: *weil das mehr Spaß macht*.', why:{'machen':'*machen* goes with *wir*. But here *das* makes fun, so it is *macht*.'}},
    {t:'gap', q:'Gestern ___ ich für meine Freunde Momos gekocht. (haben oder sein?)', a:['habe'], e:'*kochen* (to cook) uses *haben* in the past: *ich habe gekocht*.', why:{'bin':'*bin* is for going somewhere: *ich bin gegangen*. Cooking uses *haben*: *ich habe gekocht*.'}},
    {t:'gap', q:'Nach dem Essen ___ wir noch an der Donau spazieren gegangen. (haben oder sein?)', a:['sind'], e:'*gehen* (to go) uses *sein* in the past, because you go from one place to another: *wir sind gegangen*.', why:{'haben':'You go from one place to another. Then you use *sein*: *wir sind gegangen*.'}},
    {t:'gap', q:'Ich ___ gestern Abend keinen Hunger. Ich habe vorher zu viel Kuchen gegessen. (haben: past)', a:['hatte'], e:'This was yesterday. *ich habe* becomes *ich hatte* (I had).', why:{'habe':'*habe* is now. Yesterday it was *hatte*.'}},
    {t:'order', pre:'Ich war gestern sehr müde,', w:'weil ich nicht gut geschlafen habe', e:'*habe* changes with the person, so it is the very last word: *geschlafen habe*.'}
  ]}
],

hoeren: [
 { id:'k1-hb1', buch:{b:'KB', t:'1.5', note:'Kapitel 1, Aufgabe 2c'}, title:'Hören 1: Im Kochkurs', sit:'Ein Koch begrüßt die Teilnehmer in seinem Kochkurs. Alle stellen sich kurz vor.',
   items:[
    {t:'tf', q:'Jean Leichter ist Küchenchef in einem Restaurant.', a:true},
    {t:'mc', q:'Warum macht Laura den Kurs?', o:['Sie ist Köchin von Beruf.','Sie kann nicht gut kochen und möchte es lernen.','Sie möchte backen lernen.'], a:1},
    {t:'tf', q:'Marco hat Kochen von seiner Mutter gelernt.', a:false, e:'He learned it from his grandmother: *von seiner Großmutter*.'},
    {t:'mc', q:'Was ist Marco von Beruf?', o:['Techniker','Koch','Student'], a:0},
    {t:'tf', q:'Tina hat früher abends oft Essen aus der Mikrowelle gegessen.', a:true},
    {t:'mc', q:'Was kann Cem besonders gut?', o:['kochen','grillen','Suppe machen'], a:1}
   ]},
 { id:'k1-hb2', buch:{b:'KB', t:'1.7', note:'Kapitel 1, Aufgabe 5a'}, title:'Hören 2: Ein Koch im Radio', sit:'Ein Radiomoderator spricht mit einem Koch über sein Leben.',
   items:[
    {t:'mc', q:'Wo hat der Koch heute sein Restaurant?', o:['in Hannover','in Garmisch','in Genf'], a:1},
    {t:'tf', q:'Seine Mutter kommt aus Frankreich.', a:true},
    {t:'mc', q:'Bei wem hat er kochen gelernt?', o:['bei seiner Mutter','bei seinem Onkel','in einer Kochschule'], a:1},
    {t:'tf', q:'In Genf war für ihn am Anfang alles leicht.', a:false, e:'It was difficult at first, because everybody spoke so fast: *Am Anfang war es schwer.*'},
    {t:'mc', q:'Wo hat er immer Englisch gesprochen?', o:['im Restaurant in Hannover','auf einem Schiff','in Garmisch'], a:1},
    {t:'tf', q:'Er arbeitet in Garmisch, weil er gern in der Natur ist und Ski fährt.', a:true}
   ]},
 { id:'k1-hb3', opt:true, buch:{b:'KB', t:'1.10', note:'Kapitel 1, Aufgabe 10b'}, title:'Hören 3: Der falsche Tag', sit:'Ein Mann hat gekocht und wartet auf Lisa. Aber sie kommt nicht.',
   items:[
    {t:'tf', q:'Lisa hat angerufen und abgesagt.', a:false},
    {t:'tf', q:'Der Mann denkt zuerst, vielleicht hatte Lisa einen Unfall.', a:true},
    {t:'mc', q:'Welcher Tag ist heute wirklich?', o:['Dienstag','Mittwoch','Donnerstag'], a:1},
    {t:'mc', q:'Wann kommt Lisa zum Essen?', o:['heute','morgen','nächste Woche'], a:1}
   ]},
 { id:'k1-h1', opt:true, title:'Hören 1: Was gibt es heute?', sit:'Anil und Lena sind Kollegen. Sie stehen in der Kantine in Ingolstadt und schauen auf das Tagesmenü.',
   lines:[
    {s:'Lena', t:'Hallo Anil! Na, was nimmst du heute?'},
    {s:'Anil', t:'Hallo Lena. Ich weiß noch nicht. Es gibt Schweinebraten mit Knödeln oder Gemüsecurry mit Reis.'},
    {s:'Lena', t:'Isst du kein Schweinefleisch?'},
    {s:'Anil', t:'Doch, manchmal. Aber heute nehme ich das Curry, weil ich Reis vermisse. In Nepal essen wir fast jeden Tag Reis.'},
    {s:'Lena', t:'Jeden Tag? Wirklich?'},
    {s:'Anil', t:'Ja, Dal Bhat. Das ist Reis mit Linsensuppe und Gemüse. Meistens zweimal am Tag.'},
    {s:'Lena', t:'Interessant! Ich nehme den Braten. Ich habe großen Hunger, weil ich heute Morgen nicht gefrühstückt habe.'},
    {s:'Anil', t:'Du frühstückst nicht? Das ist aber nicht gesund.'},
    {s:'Lena', t:'Ich weiß. Aber morgens habe ich nie Zeit. Ich trinke nur schnell einen Kaffee.'},
    {s:'Anil', t:'Dann komm doch am Samstag zu mir. Ich koche Dal Bhat für meine Freunde. Du bist auch eingeladen!'},
    {s:'Lena', t:'Oh, wie schön! Da freue ich mich. Ist es sehr scharf?'},
    {s:'Anil', t:'Keine Sorge, ich mache es nicht so scharf.'}
   ],
   items:[
    {t:'tf', q:'Lena und Anil sind in einem Restaurant.', a:false, e:'They are in the canteen at work: *in der Kantine*.'},
    {t:'tf', q:'Anil isst nie Schweinefleisch.', a:false, e:'He does eat pork sometimes: *Doch, manchmal.*', at:[2,3]},
    {t:'mc', q:'Warum nimmt Anil das Curry?', o:['Weil es billiger ist.','Weil er Reis vermisst.','Weil er Vegetarier ist.'], a:1, at:[3,3]},
    {t:'mc', q:'Was ist Dal Bhat?', o:['Reis mit Linsensuppe und Gemüse','Brot mit Käse','eine scharfe Nudelsuppe'], a:0, at:[5,5]},
    {t:'tf', q:'Lena hat heute nicht gefrühstückt.', a:true, at:[6,6]},
    {t:'mc', q:'Was macht Anil am Samstag?', o:['Er geht ins Restaurant.','Er kocht für seine Freunde.','Er arbeitet in der Kantine.'], a:1, at:[9,9]}
   ]},
 { id:'k1-h2', opt:true, title:'Hören 2: Im Dunkelrestaurant', sit:'Jonas war gestern zum ersten Mal in einem Dunkelrestaurant. Er erzählt seiner Freundin Mira davon am Telefon.',
   lines:[
    {s:'Mira', t:'Und? Wie war es im Dunkelrestaurant?'},
    {s:'Jonas', t:'Total spannend! Am Anfang hatte ich ein bisschen Angst, weil man wirklich gar nichts sieht.'},
    {s:'Mira', t:'Und wie findet man seinen Platz?'},
    {s:'Jonas', t:'Die Kellnerin hat uns geholfen. Sie ist blind und kennt das Restaurant perfekt. Wir haben die Hand auf ihre Schulter gelegt und sind ihr gefolgt.'},
    {s:'Mira', t:'Und das Essen? Wusstet ihr, was ihr esst?'},
    {s:'Jonas', t:'Nein, das ist ja das Lustige. Man bestellt ein Überraschungsmenü. Ich habe gedacht, die Vorspeise ist Fisch, aber es war Tofu!'},
    {s:'Mira', t:'Ha! Und hast du alles gegessen?'},
    {s:'Jonas', t:'Ja, aber mit den Fingern. Ich habe meine Gabel dreimal verloren. Und ich habe mich gewundert: Das Essen hat viel intensiver geschmeckt.'},
    {s:'Mira', t:'Das möchte ich auch mal probieren. Ist es teuer?'},
    {s:'Jonas', t:'Ein bisschen. Das Menü kostet neunundvierzig Euro. Aber es ist ein Erlebnis. Ich gehe sicher wieder hin.'}
   ],
   items:[
    {t:'tf', q:'Jonas hatte am Anfang ein bisschen Angst.', a:true, at:[1,1]},
    {t:'mc', q:'Wer hat Jonas zum Platz gebracht?', o:['eine blinde Kellnerin','seine Freundin Mira','ein Koch'], a:0, at:[3,3]},
    {t:'tf', q:'Die Gäste wählen ihr Essen von der Speisekarte.', a:false, e:'They get a surprise menu: *ein Überraschungsmenü*.', at:[5,5]},
    {t:'mc', q:'Was war die Vorspeise?', o:['Fisch','Tofu','Salat'], a:1, at:[5,5]},
    {t:'tf', q:'Für Jonas hat das Essen im Dunkeln intensiver geschmeckt.', a:true, at:[7,7]},
    {t:'mc', q:'Wie viel kostet das Menü?', o:['19 Euro','39 Euro','49 Euro'], a:2, at:[9,9]}
   ]},
 { id:'k1-h3', opt:true, title:'Hören 3: Eine Nachricht auf der Mailbox', sit:'Frau Maier, Anils Nachbarin, spricht auf seine Mailbox.',
   lines:[
    {s:'Frau Maier', t:'Hallo Herr Sharma, hier ist Gerda Maier aus dem zweiten Stock.'},
    {s:'Frau Maier', t:'Ich wollte mich noch einmal für die Momos bedanken. Sie waren wirklich köstlich! Mein Mann und ich haben uns sehr gefreut.'},
    {s:'Frau Maier', t:'Ich habe eine Bitte: Können Sie mir das Rezept geben? Am Sonntag hat meine Tochter Geburtstag, und ich möchte die Momos für die Gäste machen.'},
    {s:'Frau Maier', t:'Ich habe aber eine Frage. Kann ich auch Gemüse statt Fleisch nehmen? Meine Tochter ist nämlich Vegetarierin.'},
    {s:'Frau Maier', t:'Rufen Sie mich doch bitte zurück. Meine Nummer ist null eins sieben eins, drei neun, zwei null, null vier fünf. Oder klingeln Sie einfach bei mir. Ich bin heute ab vier Uhr zu Hause. Vielen Dank und bis bald!'}
   ],
   items:[
    {t:'mc', q:'Warum ruft Frau Maier an?', o:['Sie möchte sich beschweren.','Sie möchte das Rezept für die Momos.','Sie lädt Anil ein.'], a:1, at:[2,2]},
    {t:'tf', q:'Frau Maier hat die Momos schon gegessen.', a:true, at:[1,1]},
    {t:'mc', q:'Wer hat am Sonntag Geburtstag?', o:['ihr Mann','ihre Tochter','Frau Maier'], a:1, at:[2,2]},
    {t:'mc', q:'Was möchte Frau Maier statt Fleisch nehmen?', o:['Fisch','Käse','Gemüse'], a:2, at:[3,3]},
    {t:'tf', q:'Frau Maier ist heute erst ab vier Uhr zu Hause.', a:true, at:[4,4]},
    {t:'write', q:'Wie ist ihre Telefonnummer? (nur Ziffern)', a:'01713920045|0171 3920045|0171 39 20 045|0171 39 20 0 45|0171 392 00 45|0171 392 0045|0171/3920045|0171-3920045|0171 / 3920045|01 71 39 20 04 5|0171 39 200 45|0171 39200 45', at:[4,4]}
   ]}
],
diktat: { id:'k1-dik', s:[
 'Ich frühstücke meistens um sieben Uhr.',
 'Am Wochenende kochen wir zusammen.',
 'Isst du kein Fleisch?',
 'Ich freue mich auf das Abendessen.',
 'Er bestellt die Suppe, weil sie nicht scharf ist.',
 'Die Rechnung, bitte!'
]},

lesen: [
 { id:'k1-l1', title:'Lesen 1: Drei Menschen, drei Esstypen', kind:'Online-Magazin · Rubrik „Essen & Leben“', instr:'Wer ist das? Lies die Texte und beantworte die Fragen.',
   text:'Mira, 26, Studentin aus Regensburg: „Ich bin seit zwei Jahren Vegetarierin. Fleisch esse ich nicht mehr, weil ich Tiere liebe und weil ich gesünder leben möchte. Ich koche fast jeden Tag selbst, meistens Gemüse mit Reis oder Nudeln. Nur in der Prüfungszeit esse ich oft schnell eine Pizza. Dann ärgere ich mich ein bisschen über mich selbst.“\n\nHerr Wagner, 58, Busfahrer aus Ingolstadt: „Bei mir gibt es um sechs Uhr Frühstück, das ist für mich die wichtigste Mahlzeit: Brot, Wurst, Käse und ein großer Kaffee. Mittags mache ich nur eine kurze Brotzeit im Bus. Am Abend kocht meine Frau, oder ich koche. Am liebsten esse ich Schweinebraten mit Knödeln. Gesund? Na ja, nicht immer.“\n\nPriya, 31, Ingenieurin aus Bangalore, lebt in München: „In meiner Familie essen wir immer zusammen. Das vermisse ich in Deutschland. Meine Kollegen essen oft allein vor dem Computer. Darüber wundere ich mich immer noch. Am Wochenende lade ich deshalb gern Freunde ein und koche indisches Essen. Am Anfang war es schwierig, weil ich nicht alle Gewürze gefunden habe. Jetzt kenne ich zwei gute Asia-Läden.“',
   gloss:[['seit','since / for'],['die Prüfungszeit','exam period'],['vermissen','to miss'],['der Laden','shop'],['deshalb','that is why']],
   items:[
    {t:'mc', q:'Wer isst kein Fleisch?', o:['Mira','Herr Wagner','Priya'], a:0, e:'Mira says: *Fleisch esse ich nicht mehr.* (I don’t eat meat any more.)'},
    {t:'mc', q:'Für wen ist das Frühstück die wichtigste Mahlzeit?', o:['Mira','Herr Wagner','Priya'], a:1, e:'Herr Wagner says about breakfast: *Das ist für mich die wichtigste Mahlzeit.* (That is the most important meal for me.)'},
    {t:'tf', q:'Mira isst in der Prüfungszeit gesünder.', a:false, e:'It is the other way round. In exam time she often eats a quick pizza: *Nur in der Prüfungszeit esse ich oft schnell eine Pizza.*'},
    {t:'tf', q:'Herr Wagner kocht nie.', a:false, e:'He does cook: *Am Abend kocht meine Frau, oder ich koche.* (In the evening my wife cooks, or I cook.)'},
    {t:'mc', q:'Worüber wundert sich Priya?', o:['über das deutsche Brot','dass ihre Kollegen allein vor dem Computer essen','über die hohen Preise'], a:1, e:'Priya says: *Meine Kollegen essen oft allein vor dem Computer. Darüber wundere ich mich immer noch.* (I am still surprised about that.)'},
    {t:'tf', q:'Priya hat am Anfang nicht alle Gewürze gefunden.', a:true, e:'Priya says: *Am Anfang war es schwierig, weil ich nicht alle Gewürze gefunden habe.* (At first it was difficult because I didn’t find all the spices.)'},
    {t:'mc', q:'Was macht Priya am Wochenende gern?', o:['Sie geht ins Restaurant.','Sie lädt Freunde zum Essen ein.','Sie macht Brotzeit.'], a:1, e:'Priya says: *Am Wochenende lade ich deshalb gern Freunde ein.* (That is why I like to invite friends at the weekend.)'}
   ]},
 { id:'k1-l2', title:'Lesen 2: Ein Rezept von Anil', kind:'Blog · „Anil kocht in Bayern“', instr:'Lies das Rezept und beantworte die Fragen.',
   text:'Gemüse-Momos für sechs Personen. Ihr braucht: 500 Gramm Mehl, Wasser, ein bisschen Salz, einen Kohl, zwei Karotten, zwei Zwiebeln, Knoblauch, frischen Ingwer, Öl und Gewürze.\n\nZuerst mischt ihr das Mehl mit Wasser und Salz. Der Teig muss weich sein. Dann lasst ihr ihn eine halbe Stunde liegen. In der Zeit schneidet ihr das Gemüse ganz klein und mischt es mit Knoblauch, Ingwer, Öl und Gewürzen.\n\nJetzt macht ihr aus dem Teig kleine, dünne Kreise. In die Mitte kommt ein Löffel Gemüse. Dann schließt ihr die Momos. Das ist am Anfang schwierig, aber nach zehn Momos könnt ihr es! Zum Schluss dämpft ihr die Momos fünfzehn Minuten.\n\nMein Tipp: Momos schmecken am besten mit einer scharfen Tomatensoße. Und kocht sie mit Freunden zusammen, weil das viel mehr Spaß macht. Guten Appetit!',
   gloss:[['der Teig','dough'],['der Kohl','cabbage'],['der Ingwer','ginger'],['der Kreis','circle'],['schließen','to close'],['dämpfen','to steam (cook over hot water)']],
   items:[
    {t:'tf', q:'Das Rezept ist für sechs Personen.', a:true, e:'The first line says: *Gemüse-Momos für sechs Personen.* (Vegetable momos for six people.)'},
    {t:'tf', q:'In den Momos ist Fleisch.', a:false, e:'There is only *Gemüse* (vegetables) in the momos: *einen Kohl, zwei Karotten, zwei Zwiebeln …*'},
    {t:'tf', q:'Der Teig muss eine Stunde liegen.', a:false, e:'It is only half an hour: *Dann lasst ihr ihn eine halbe Stunde liegen.*'},
    {t:'tf', q:'Zum Schluss brät man die Momos in der Pfanne.', a:false, e:'You steam them: *Zum Schluss dämpft ihr die Momos fünfzehn Minuten.* (At the end you steam the momos for fifteen minutes.)'},
    {t:'mc', q:'Was ist der erste Schritt?', o:['das Gemüse schneiden','Mehl, Wasser und Salz mischen','die Momos schließen'], a:1, e:'Look for *Zuerst* (first): *Zuerst mischt ihr das Mehl mit Wasser und Salz.* (First you mix the flour with water and salt.)'},
    {t:'mc', q:'Was kommt in die Mitte von jedem Kreis?', o:['ein Löffel Gemüse','Tomatensoße','ein Stück Ingwer'], a:0, e:'The text says: *In die Mitte kommt ein Löffel Gemüse.* (A spoonful of vegetables goes in the middle.)'},
    {t:'mc', q:'Warum soll man Momos mit Freunden kochen?', o:['weil es schneller geht','weil das mehr Spaß macht','weil man viel Teig braucht'], a:1, e:'Look at his tip: *Und kocht sie mit Freunden zusammen, weil das viel mehr Spaß macht.* (… because that is much more fun.)'}
   ]}
],

schreiben: [
 { id:'k1-w1', chk:[['^\\s*(Liebe|Hallo)\\b','m',1,'Greeting (Liebe Lena, …)'],['dank','i',1,'Say thank you (vielen Dank …)'],['\\bweil\\b','i',1,'A reason with „weil“'],['\\?','',1,'A question (Soll ich … mitbringen?)'],['(Grüße|Gruß|Bis bald|Bis Samstag)','i',1,'Closing (Viele Grüße)']], title:'Schreiben 1: Eine Einladung beantworten', min:35,
   task:'Deine Kollegin Lena lädt dich am Samstag um 19 Uhr zum Essen ein. Sie kocht bayerisch. Schreib ihr eine E-Mail (35 bis 50 Wörter).',
   points:['Bedanke dich für die Einladung.','Sag, ob du kommst.','Erzähl, was du (nicht) essen kannst oder magst, und warum (weil …).','Frag, was du mitbringen sollst.'],
   phrases:['Liebe Lena,','vielen Dank für deine Einladung!','Ich komme sehr gern.','Ich freue mich schon auf den Abend.','Leider esse ich kein …, weil …','Soll ich etwas mitbringen?','Viele Grüße'],
   model:'Liebe Lena,\nvielen Dank für deine Einladung! Ich komme sehr gern am Samstag. Ich freue mich schon auf das bayerische Essen. Leider esse ich kein Rindfleisch, weil wir das in meiner Familie nicht essen. Aber Schweinebraten probiere ich gern! Soll ich etwas mitbringen? Vielleicht einen Nachtisch?\nViele Grüße\nAnil' },
 { id:'k1-w2', opt:true, chk:[['(morgens|mittags|abends)','gi',2,'Times of day (morgens, mittags, abends)'],['\\bweil\\b','gi',2,'„weil“ at least twice'],['\\b(mich|dich|sich|uns|euch)\\b','i',1,'ich freue mich or ich ärgere mich'],['Gericht','i',1,'A typical dish (Ein typisches Gericht …)']], title:'Schreiben 2: Meine Essgewohnheiten', min:50,
   task:'Ein deutsches Online-Magazin sucht Texte: „Was isst man bei dir zu Hause?“ Schreib einen kurzen Text (50 bis 80 Wörter).',
   points:['Was isst du morgens, mittags und abends?','Was ist ein typisches Gericht aus deinem Land?','Was ist in Deutschland anders? Was findest du gut oder schwierig?','Benutze zweimal „weil“ und einmal „ich freue mich“ oder „ich ärgere mich“.'],
   phrases:['Morgens esse ich meistens …','Mittags gibt es bei uns …','Ein typisches Gericht aus Nepal ist …','In Deutschland isst man oft …','Ich finde das gut, weil …','Ich wundere mich manchmal, dass …','Am liebsten esse ich …'],
   model:'Ich komme aus Nepal und wohne jetzt in Ingolstadt. Ein typisches Gericht aus Nepal ist Dal Bhat, also Reis mit Linsensuppe und Gemüse. Zu Hause essen wir es meistens zweimal am Tag. Morgens trinken wir nur Tee. In Deutschland frühstücke ich jetzt oft Brot mit Käse, weil das schnell geht. Mittags esse ich in der Kantine. Ich wundere mich manchmal, dass man abends nur Brot isst. Am Wochenende koche ich nepalesisch, weil ich das Essen von meiner Mutter vermisse.' }
],

sprechen: [
 { id:'k1-s1', t:'shadow', title:'Nachsprechen: Rund ums Essen', lines:[
   'Ich habe Hunger. Wollen wir etwas essen?',
   'Isst du kein Fleisch? Doch, aber nur selten.',
   'Ich freue mich schon auf das Abendessen.',
   'Ich koche gern, weil ich mich dabei entspanne.',
   'Könnten wir bitte die Speisekarte haben?',
   'Das schmeckt wirklich lecker!',
   'Danke, ich bin satt.',
   'Die Rechnung, bitte. Zusammen oder getrennt?' ]},
 { id:'k1-s2', opt:true, t:'cards', title:'Partner-Spiel: Fragen und Antworten', sit:'Wie in der Prüfung (Goethe A2, Sprechen Teil 1): Zieh eine Karte. Stell deinem Partner eine Frage mit dem Wort. Er oder sie antwortet in ganzen Sätzen. Dann tauscht ihr.', theme:'Thema: Essen und Trinken',
   words:['Frühstück?','Lieblingsessen?','kochen?','Restaurant?','Fleisch?','scharf?','Wochenende?','Getränk?','Süßigkeiten?','Kantine?','Gewürze?','Einladung?'],
   model:[['Was isst du zum Frühstück?','Meistens esse ich ein Brot mit Käse und trinke einen Tee.'],['Was ist dein Lieblingsessen?','Mein Lieblingsessen sind Momos, weil sie so lecker sind.'],['Kochst du gern?','Ja, ich koche gern, vor allem am Wochenende.'],['Isst du kein Fleisch?','Doch, ich esse gern Hähnchen. Aber Rindfleisch esse ich nicht.']] },
 { id:'k1-s3', t:'role', title:'Rollenspiel: Im Restaurant', sit:'Einer ist Gast, einer arbeitet im Restaurant. Spielt die Situation zweimal und tauscht die Rollen.',
   a:{ who:'Gast', tasks:['Begrüße die Kellnerin / den Kellner.','Frag nach einem Gericht ohne Fleisch.','Bestell ein Getränk und ein Hauptgericht.','Beschwer dich höflich: Das Essen ist kalt.','Bezahl und gib Trinkgeld.'] },
   b:{ who:'Kellner / Kellnerin', tasks:['Begrüße den Gast und gib ihm die Speisekarte.','Empfiehl zwei vegetarische Gerichte.','Frag nach dem Getränk.','Entschuldige dich und bring neues Essen.','Bring die Rechnung (z. B. 23,80 €).'] },
   phrases:['Guten Abend, ein Tisch für zwei, bitte.','Haben Sie auch etwas ohne Fleisch?','Ich hätte gern …','Entschuldigung, mein Essen ist leider kalt.','Das tut mir leid. Ich bringe Ihnen sofort ein neues.','Zahlen, bitte!','Das macht 23,80 Euro.','Stimmt so.'],
   model:[{s:'Kellnerin', t:'Guten Abend! Hier ist die Speisekarte.'},{s:'Gast', t:'Danke. Haben Sie auch etwas ohne Fleisch?'},{s:'Kellnerin', t:'Ja, die Gemüselasagne oder die Käsespätzle. Beides ist sehr beliebt.'},{s:'Gast', t:'Dann hätte ich gern die Käsespätzle und ein Wasser, bitte.'},{s:'Kellnerin', t:'Gern.'},{s:'Gast', t:'Entschuldigung, mein Essen ist leider kalt.'},{s:'Kellnerin', t:'Oh, das tut mir leid. Ich bringe Ihnen sofort ein neues.'},{s:'Gast', t:'Zahlen, bitte!'},{s:'Kellnerin', t:'Das macht dreiundzwanzig Euro achtzig.'},{s:'Gast', t:'Machen Sie fünfundzwanzig Euro. Stimmt so.'}] },
 { id:'k1-s5', opt:true, t:'role', title:'Rollenspiel: Auf der Party bei Anil', sit:'Ihr seid zu dritt oder zu zweit auf Anils Dal-Bhat-Party. A stellt eine Person vor (oder sich selbst). B vermutet etwas über die Person und fragt nach. Zu dritt antwortet die dritte Person selbst. Tauscht dann die Rollen.',
   a:{ who:'Du stellst vor', tasks:['Stell deine Freundin / deinen Freund vor: Name, Herkunft, Beruf.','Sag, was sie / er gern isst.','Antworte auf die Vermutungen: Ja, genau. / Nein, … / Doch, …','Frag B: Und woher kennst du Anil?'] },
   b:{ who:'Du vermutest', tasks:['Begrüße die beiden.','Vermute etwas: Vielleicht … / Ich glaube, … / Ist sie vielleicht …?','Frag nach (eine negative Frage: Isst du kein …?).','Erzähl, woher du Anil kennst.'] },
   phrases:['Darf ich vorstellen? Das ist meine Freundin Jenisha.','Das ist Jonas, ein Freund von mir.','Freut mich! / Sehr angenehm.','Ich glaube, du kommst auch aus Nepal, oder?','Vielleicht bist du Studentin?','Isst du kein Fleisch? – Doch, aber nur Hähnchen.','Woher kennst du Anil?','Wir arbeiten zusammen.'],
   model:[{s:'A', t:'Hi Lena! Darf ich vorstellen? Das ist meine Freundin Jenisha.'},{s:'B', t:'Freut mich, Jenisha! Ich glaube, du kommst auch aus Nepal, oder?'},{s:'Jenisha', t:'Ja, genau. Ich komme aus Kathmandu.'},{s:'B', t:'Studierst du vielleicht hier in Ingolstadt?'},{s:'Jenisha', t:'Nein, ich mache eine Ausbildung zur Pflegefachfrau.'},{s:'B', t:'Toll! Aber dein Teller ist leer. Isst du kein Dal Bhat?'},{s:'Jenisha', t:'Doch, ich habe schon zwei Teller gegessen!'},{s:'A', t:'Und woher kennst du Anil?'},{s:'B', t:'Von der Arbeit. Wir sind Kollegen.'}] },
 { id:'k1-s4', t:'talk', title:'Monolog: Ein Restaurant vorstellen', sit:'Stell deinem Partner dein Lieblingsrestaurant oder Lieblingscafé vor (1 bis 2 Minuten). Der Partner stellt danach zwei Fragen.',
   points:['Wie heißt es, wo ist es?','Was für Essen gibt es dort?','Was isst du dort am liebsten?','Warum gehst du gern dorthin? (weil …)','Wie sind die Preise?'],
   model:'Mein Lieblingsrestaurant heißt „Himalaya“ und ist in der Altstadt von Ingolstadt. Dort gibt es nepalesisches und indisches Essen. Am liebsten esse ich dort Momos mit scharfer Soße. Ich gehe gern dorthin, weil das Essen fast wie zu Hause schmeckt und weil die Kellner sehr freundlich sind. Die Preise sind nicht so hoch. Ein Hauptgericht kostet etwa zwölf Euro. Ich freue mich immer, wenn Freunde mitkommen.' }
],

aussprache: { id:'k1-aus', title:'ch wie in „ich“ oder ch wie in „acht“',
  groups:[ {label:'ich-Laut', words:['ich','mich','dich','Milch','Küche','nicht','Gericht','Bücher','Nächte','zwanzig','richtig']},
           {label:'ach-Laut', words:['acht','Nachtisch','Woche','kochen','Buch','Kuchen','Knoblauch','auch','Bauch','doch']} ],
  tongue:'Acht Köche kochen nachts in der Küche, doch ich möchte Kuchen.',
  instr:'Welcher ch-Laut ist es? Bist du nicht sicher? Dann tippe oben auf das Wort und hör es dir an.',
  items:[
   {t:'mc', q:'Küche', o:['wie in „ich“','wie in „acht“'], a:0, e:'After ü the ch is soft, like in *ich*.'},
   {t:'mc', q:'kochen', o:['wie in „ich“','wie in „acht“'], a:1, e:'After o the ch comes from the throat, like in *acht*.'},
   {t:'mc', q:'Milch', o:['wie in „ich“','wie in „acht“'], a:0, e:'After l the ch is soft, like in *ich*.'},
   {t:'mc', q:'Kuchen', o:['wie in „ich“','wie in „acht“'], a:1, e:'After u the ch comes from the throat, like in *acht*.'},
   {t:'mc', q:'Gericht', o:['wie in „ich“','wie in „acht“'], a:0, e:'After i the ch is soft, like in *ich*.'},
   {t:'mc', q:'Knoblauch', o:['wie in „ich“','wie in „acht“'], a:1, e:'After au the ch comes from the throat, like in *acht*.'},
   {t:'mc', q:'Bücher', o:['wie in „ich“','wie in „acht“'], a:0, e:'After ü the ch is soft. One *Buch* has the throat sound, but two *Bücher* have the soft sound.'},
   {t:'mc', q:'Nachtisch', o:['wie in „ich“','wie in „acht“'], a:1, e:'After a the ch comes from the throat, like in *acht*.'}
  ]},

test: { id:'k1-test', items:[
 {t:'mc', q:'Hier steht, wie man ein Essen kocht. Was ist das?', o:['die Rechnung','das Rezept','das Gericht'], a:1, e:'*das Rezept* tells you how to cook something. *die Rechnung* is the bill, *das Gericht* is the dish.', ea:'This tells you how to cook a dish. What is it? The recipe.'},
 {t:'mc', q:'Die Suppe ist zu ___. Ich brauche Wasser!', o:['süß','salzig','satt'], a:1, e:'*salzig* means salty, so you need water. *süß* means sweet, *satt* means full.', ea:'The soup is too salty. I need water!'},
 {t:'gap', q:'Danke, ich möchte nichts mehr. Ich bin ___. (nicht mehr hungrig)', a:['satt'], e:'*satt* means that you have eaten enough: *Ich bin satt.* (I am full.)', ea:'Thank you, I don’t want any more. I am full.'},
 {t:'mc', q:'Welches Wort passt nicht?', o:['süß','sauer','selten','salzig'], a:2, e:'*süß* (sweet), *sauer* (sour) and *salzig* (salty) say how food tastes. *selten* means rarely.', ea:'Which word does not fit? sweet, sour, rarely, salty'},
 {t:'mc', q:'Am Ende im Restaurant sagt man:', o:['Die Speisekarte, bitte!','Die Rechnung, bitte!','Der Nachtisch, bitte!'], a:1, e:'At the end you want to pay: *Die Rechnung, bitte!* (The bill, please!)', ea:'At the end in a restaurant you say: The bill, please!'},
 {t:'gap', q:'Ich fahre mit ___ Bruder nach München. (mein)', a:['meinem'], e:'*mit* needs the Dativ. *Bruder* is a der-word, so *mein* becomes *meinem*.', why:{'meinen':'*meinen* is right in *Ich besuche meinen Bruder.* After *mit* it is *meinem*.', 'meiner':'*meiner* goes with die-words. *Bruder* is a der-word, so it is *meinem*.', 'mein':'After *mit* the word needs an ending. *Bruder* is a der-word, so it is *meinem*.'}, ea:'I am going to Munich with my brother.'},
 {t:'gap', q:'Das Geschenk ist von ___ Eltern. (unser)', a:['unseren'], e:'*von* needs the Dativ. *Eltern* (parents) is plural, so *unser* becomes *unseren*.', why:{'unsere':'*unsere* is the normal form. After *von* it becomes *unseren*.', 'unserem':'*unserem* is for one person. *Eltern* is plural, so it is *unseren*.'}, ea:'The present is from our parents.'},
 {t:'gap', q:'Sie spricht oft mit ___ Mutter. (ihr)', a:['ihrer'], e:'*mit* needs the Dativ. *Mutter* is a die-word, so *ihr* becomes *ihrer*.', why:{'ihre':'*ihre* is the normal form: *Das ist ihre Mutter.* After *mit* it becomes *ihrer*.', 'ihrem':'*ihrem* goes with der-words and das-words. *Mutter* is a die-word, so it is *ihrer*.'}, ea:'She often talks to her mother.'},
 {t:'mc', q:'Hast du keinen Durst? (Du hast Durst.)', o:['Ja','Nein','Doch'], a:2, e:'There is *keinen* in the question, and your answer is yes. So you say *Doch*.', ea:'Aren’t you thirsty? Yes, I am!'},
 {t:'mc', q:'Kommst du nicht mit? (Du kommst nicht mit.)', o:['Ja','Nein','Doch'], a:1, e:'You are not coming. So the answer is no: *Nein, ich komme nicht mit.*', ea:'Aren’t you coming along? No.'},
 {t:'gap', q:'Wir freuen ___ auf die Ferien.', a:['uns'], e:'The small word for *wir* is *uns*: *wir freuen uns*.', ea:'We are looking forward to the holidays.'},
 {t:'gap', q:'Ärgerst du ___ über das Wetter?', a:['dich'], e:'The small word for *du* is *dich*: *du ärgerst dich*.', ea:'Are you annoyed about the weather?'},
 {t:'mc', q:'Ich freue mich ___ dein Geschenk. Danke!', o:['auf','über','für'], a:1, e:'You have the present already. Then you say *sich freuen über*. For something that comes later you say *auf*.', ea:'I am happy about your present. Thank you!'},
 {t:'order', pre:'Ich frühstücke nicht,', w:'weil ich morgens keinen Hunger habe', e:'After *weil* the verb goes to the end. The verb here is *habe*.', ea:'…, because I am not hungry in the morning.'},
 {t:'order', pre:'Er kommt zu spät,', w:'weil er den Bus verpasst hat', e:'*hat* changes with the person, so it is the very last word: *verpasst hat*.', ea:'…, because he missed the bus.'},
 {t:'mc', q:'Welcher Satz ist richtig?', o:['Ich koche selbst, weil es ist billiger.','Ich koche selbst, weil es billiger ist.','Ich koche selbst, weil billiger es ist.'], a:1, e:'After *weil* the verb goes to the end: *weil es billiger ist*.', ea:'I cook for myself because it is cheaper.'},
 {t:'tf', q:'In „Kuchen“ spricht man ch wie in „ich“.', a:false, e:'After a, o, u and au the ch comes from the throat: *Kuchen*. In *ich* the ch is soft.', ea:'In “Kuchen” you say ch like in “ich”.'},
 {t:'mc', q:'Isst du gern Fisch? Nein, ich esse ___ Fisch.', o:['nicht','kein','keinen'], a:2, e:'*Fisch* is a der-word, and you eat it. So *kein* becomes *keinen*: *Ich esse keinen Fisch.*', ea:'Do you like fish? No, I don’t eat fish.'},
 {t:'gap', q:'Er hat großen ___. Er möchte etwas trinken.', a:['Durst'], e:'He wants to drink, so he is thirsty: *Durst*. When you want to eat, you have *Hunger*.', ea:'He is very thirsty. He would like to drink something.'},
 {t:'mc', q:'Was sagt der Kellner?', o:['Was darf ich Ihnen bringen?','Was kostet das?','Ich bin satt.'], a:0, e:'*Was darf ich Ihnen bringen?* is what a waiter says: What can I bring you?', ea:'What does the waiter say? What can I bring you?'}
]}
};

/* Core words: the must-know A2 words of this chapter. The rest is optional (many are A1). */
window.KAP[1].core = ['k1-011','k1-012','k1-013','k1-014','k1-015','k1-016','k1-017','k1-020','k1-025','k1-026','k1-027','k1-028','k1-030','k1-031','k1-032',
  'k1-033','k1-034','k1-037','k1-041','k1-045','k1-046','k1-047','k1-048','k1-049','k1-052','k1-053','k1-054','k1-055','k1-056','k1-057','k1-058','k1-059','k1-060','k1-064',
  'k1-066','k1-067','k1-068','k1-069','k1-070'];

/* Extra real-voice videos: DW "Nicos Weg" A2 (free, YouTube). Exercises + transcript on DW. */
window.KAP[1].dw = [
  { id: 'G9QmyF9kswg', t: 'Nicos Weg A2, Folge 34: Die Karte, bitte!', l: 'https://learngerman.dw.com/en/die-karte-bitte/l-38211417' },
  { id: '0AcRBW-jZd8', t: 'Nicos Weg A2, Folge 35: Was darf es sein?', l: 'https://learngerman.dw.com/en/was-darf-es-sein/l-38217319' }
];
