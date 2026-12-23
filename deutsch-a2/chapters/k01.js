/* Kapitel 1: Rund ums Essen. Original material written for this site. */
(window.KAP = window.KAP || {})[1] = {
n: 1, title: 'Rund ums Essen', en: 'All about food', hours: 9,
intro: 'In diesem Kapitel geht es um Essen: Was isst du gern, was kochst du, wie fühlst du dich, wenn das Essen gut oder schlecht ist? Du lernst, Gründe mit „weil“ zu nennen, auf negative Fragen mit „doch“ zu antworten, reflexive Verben wie „sich freuen“ und Possessivartikel im Dativ („mit meinem Bruder“).',
goals: [
 ['über Essgewohnheiten sprechen', 'talk about eating habits: Ich frühstücke meistens nicht.'],
 ['sagen, was ich gern esse und koche', 'say what I like to eat and cook'],
 ['mich und andere vorstellen', 'introduce myself and others: Das ist meine Freundin Jenisha.'],
 ['etwas begründen mit „weil“', 'give reasons with weil: …, weil ich keine Zeit habe.'],
 ['auf negative Fragen mit „doch“ antworten', 'answer negative questions with doch'],
 ['über Gefühle sprechen (sich freuen, sich ärgern)', 'talk about feelings with reflexive verbs'],
 ['Vermutungen äußern: Vielleicht … / Ich glaube, …', 'make guesses'],
 ['ein Restaurant beschreiben und bestellen', 'describe a restaurant and order food'],
 ['den Unterschied zwischen ch in „ich“ und „acht“ hören', 'hear the two ch sounds']
],
culture: { title: 'Landeskunde: Essen im Dunkeln und bayerische Brotzeit', html:
 '<p>In einem <b>Dunkelrestaurant</b> isst man in völliger Dunkelheit. Die Kellnerinnen und Kellner sind oft blind oder sehbehindert, denn sie finden sich ohne Licht sehr gut zurecht. Das erste Restaurant dieser Art öffnete 1999 in Zürich. Heute gibt es solche Restaurants auch in Berlin, Hamburg, Köln und Wien. Die Gäste sagen oft: „Ich schmecke viel mehr, wenn ich nichts sehe.“</p>' +
 '<p>In Bayern, also auch in Ingolstadt, gibt es die <b>Brotzeit</b>: eine kleine Mahlzeit mit Brot, Käse, Wurst, Radieschen und manchmal einer Brezel. Eine alte Regel sagt: Die Weißwurst isst man vor zwölf Uhr mittags. Viele Firmen haben eine <b>Kantine</b>, und in der Mittagspause isst man oft warm. Abends gibt es dann in vielen Familien nur ein „Abendbrot“, also Brot mit Belag.</p>' },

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
 {id:'k1-021', de:'die Zwiebel', pl:'die Zwiebeln', en:'onion', ex:'Beim Zwiebelschneiden muss ich weinen.', g:'Küche und Kochen'},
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
 { id:'k1-g1', vid:{id:'-rU7DBOPGXg',t:'A1 Lesson 35: Possessive articles in the dative',min:10}, easy:'After mit, bei, von, zu, aus, nach, seit (and verbs like helfen or danken), the word for my, your, his … gets the Dativ ending. Masculine and neuter: mein<b>em</b>. Feminine: mein<b>er</b>. Plural: mein<b>en</b> (and the noun gets -n). Trick: it ends like the Dativ article: d<b>em</b> → mein<b>em</b>, d<b>er</b> → mein<b>er</b>, d<b>en</b> → mein<b>en</b>.', vids:[{"id": "uJV9sM32F9U", "t": "Possessive articles in Dativ (English)", "c": "Five Minute German"}, {"id": "Xhw9jU7Yzmc", "t": "Possessivpronomen im Dativ (Deutsch)", "c": "Andrea Thionville"}], a1t:'Possessivartikel and the cases', a1:'<p>Which possessive goes with which person:</p><table><tr><th>Person</th><th>Possessiv</th><th>Beispiel</th></tr><tr><td>ich</td><td><b>mein</b></td><td>mein Bruder</td></tr><tr><td>du</td><td><b>dein</b></td><td>dein Bruder</td></tr><tr><td>er / es</td><td><b>sein</b></td><td>Anil und sein Bruder</td></tr><tr><td>sie (she)</td><td><b>ihr</b></td><td>Lena und ihr Bruder</td></tr><tr><td>wir</td><td><b>unser</b></td><td>unser Bruder</td></tr><tr><td>ihr (you all)</td><td><b>euer</b></td><td>euer Bruder</td></tr><tr><td>sie (they)</td><td><b>ihr</b></td><td>die Kinder und ihr Vater</td></tr><tr><td>Sie (formal)</td><td><b>Ihr</b></td><td>Ihr Bruder, Frau Berger?</td></tr></table><p>The endings are the same as <b>ein / kein</b>. All three cases together:</p><table><tr><th></th><th>maskulin</th><th>feminin</th><th>neutral</th><th>Plural</th></tr><tr><td>Nominativ (wer? was?)</td><td>mein</td><td>mein<span class="hl">e</span></td><td>mein</td><td>mein<span class="hl">e</span></td></tr><tr><td>Akkusativ (wen? was?)</td><td>mein<span class="hl">en</span></td><td>mein<span class="hl">e</span></td><td>mein</td><td>mein<span class="hl">e</span></td></tr><tr><td>Dativ (wem?)</td><td>mein<span class="hl">em</span></td><td>mein<span class="hl">er</span></td><td>mein<span class="hl">em</span></td><td>mein<span class="hl">en</span> …n</td></tr></table><p>Only <b>maskulin</b> changes in the Akkusativ. <b>Akkusativ</b> after: für, ohne, durch, gegen, um and most verbs (haben, sehen, kaufen, brauchen). <b>Dativ</b> after: mit, nach, aus, zu, von, bei, seit and verbs like helfen, danken, gefallen, schmecken, gehören.</p>', title:'Possessivartikel im Dativ', instr:'Ergänze den Possessivartikel im Dativ.',
   html:'<p>After a preposition with Dativ (<b>mit, bei, von, zu, aus, nach, seit</b>) or a Dativ verb (<b>helfen, danken, schmecken, gefallen, gehören</b>), the possessive article takes the <b>Dativ ending</b>. It is the same ending as <b>einem / einer / einem / -</b>.</p>' +
   '<table><tr><th></th><th>maskulin</th><th>feminin</th><th>neutral</th><th>Plural</th></tr><tr><td>Nominativ</td><td>mein Bruder</td><td>meine Mutter</td><td>mein Kind</td><td>meine Kinder</td></tr><tr><td><b>Dativ</b></td><td>mein<span class="hl">em</span> Bruder</td><td>mein<span class="hl">er</span> Mutter</td><td>mein<span class="hl">em</span> Kind</td><td>mein<span class="hl">en</span> Kinder<span class="hl">n</span></td></tr></table>' +
   '<p>Same for all of them: mein, dein, sein, ihr, unser, euer, ihr, Ihr. <i>unser</i> → unser<b>em</b>, <i>euer</i> → eur<b>em</b> (the e drops).</p>' +
   '<div class="tip">In Dativ plural the noun also gets an <b>-n</b>: mit meinen Freunde<b>n</b>, mit seinen Kinder<b>n</b>. Not when the plural already ends in -n or -s: mit meinen Eltern, mit unseren Autos.</div>' +
    '<p>The word can also stand <b>alone</b>, without a noun. Then it shows the gender: Ist das dein Löffel? – Ja, das ist <b>meiner</b>.</p><ul><li>der Löffel → <b>meiner</b></li><li>die Tasse → <b>meine</b></li><li>das Glas → <b>meins</b></li><li>die Teller (Plural) → <b>meine</b></li></ul>' +
   '<ul><li>Ich koche oft mit mein<b>er</b> Freundin.</li><li>Am Sonntag essen wir bei unser<b>en</b> Nachbarn.</li><li>Das Rezept ist von sein<b>em</b> Vater.</li><li>Schmeckt dein<b>em</b> Bruder das Essen?</li></ul>',
   items:[
    {t:'gap', q:'Ich gehe heute mit ___ Freundin ins Restaurant. (mein)', a:['meiner'], e:'mit + Dativ; die Freundin is feminine → mein + -er = meiner.', why:{'meine':'meine is Nominativ/Akkusativ. After mit (+ Dativ) feminine takes -er: meiner.', 'meinem':'-em is for der/das nouns. Freundin is feminine: meiner.', 'meinen':'meinen is Akkusativ masculine or Dativ plural. One Freundin (feminine) → meiner.'}},
    {t:'gap', q:'Am Wochenende essen wir bei ___ Eltern. (unser)', a:['unseren'], e:'bei + Dativ; Eltern is plural → unser + -en = unseren.', why:{'unsere':'unsere is Nominativ/Akkusativ plural. bei needs Dativ: plural -en → unseren.', 'unserem':'-em is singular (m/n). Eltern is plural: unseren.', 'unser':'bei + Dativ plural needs an ending: unseren.'}},
    {t:'gap', q:'Anil telefoniert mit ___ Bruder in Kathmandu. (sein)', a:['seinem'], e:'mit + Dativ; der Bruder is masculine → sein + -em = seinem.', why:{'seinen':'seinen is Akkusativ (or Dativ plural). mit + Dativ, der Bruder → seinem.', 'seiner':'-er is feminine Dativ. Bruder is masculine: seinem.', 'sein':'mit needs Dativ: der Bruder → seinem.'}},
    {t:'gap', q:'Lena wohnt seit zwei Jahren mit ___ Hund in Ingolstadt. (ihr)', a:['ihrem'], e:'mit + Dativ; der Hund is masculine → ihr + -em = ihrem.', why:{'ihren':'ihren is Akkusativ masculine. After mit use Dativ: ihrem Hund.', 'ihrer':'-er is for feminine nouns. der Hund → ihrem.', 'seinem':'Lena is a woman, so her = ihr: ihrem Hund.'}},
    {t:'gap', q:'Wie geht es ___ Kind? (Ihr)', a:['Ihrem'], e:'es geht + Dativ; das Kind is neuter → Ihrem. Formal Ihr (your) is written with a capital I.', why:{'ihr':'es geht + Dativ: das Kind → Ihrem.', 'ihren':'ihren is Akkusativ m. or Dativ plural. One Kind (neuter) → Ihrem.', 'ihrer':'-er is feminine. das Kind is neuter: Ihrem.'}},
    {t:'mc', q:'Das Essen schmeckt ___ Kindern.', o:['ihre','ihren','ihrem'], a:1, e:'schmecken + Dativ; plural Kindern → ihren (Dativ plural: article -en, noun -n).'},
    {t:'mc', q:'Der Kuchen ist von ___ Mutter.', o:['eurem','eure','eurer'], a:2, e:'die Mutter → Dativ: eurer (euer drops the e).'},
    {t:'mc', q:'Ich helfe ___ Bruder beim Kochen.', o:['meinen','meinem','meiner'], a:1, e:'helfen + Dativ; der Bruder → meinem.'}
  ], more:[
    {t:'gap', q:'Das Rezept habe ich von ___ Oma. (mein)', a:['meiner'], e:'von + Dativ; die Oma is feminine → meiner.', why:{'meine':'von needs Dativ. Feminine Dativ: meiner.', 'meinem':'-em is for der/das nouns. die Oma → meiner.'}},
    {t:'gap', q:'Kochst du oft mit ___ Freunden? (dein)', a:['deinen'], e:'mit + Dativ plural → deinen Freunden (article -en, noun -n).', why:{'deine':'deine is Nominativ/Akkusativ plural. mit + Dativ plural → deinen.', 'deinem':'-em is singular. Freunden is plural: deinen.'}},
    {t:'gap', q:'Wir bedanken uns bei ___ Lehrerin. (unser)', a:['unserer'], e:'bei + Dativ; die Lehrerin is feminine → unser + -er = unserer.', why:{'unsere':'bei needs Dativ. Feminine Dativ: unserer.', 'unserem':'-em is for der/das nouns. die Lehrerin → unserer.'}},
    {t:'gap', q:'Gehört das Messer ___ Mitbewohner? (dein)', a:['deinem'], e:'gehören + Dativ; der Mitbewohner is masculine → deinem.', why:{'deinen':'gehören takes Dativ, not Akkusativ: deinem.', 'dein':'gehören + Dativ: der Mitbewohner → deinem.'}},
    {t:'mc', q:'Ist das dein Glas? – Ja, das ist ___.', o:['meiner','meins','mein'], a:1, e:'das Glas → meins. Without a noun the word shows the gender.'}
  ]},
 { id:'k1-g2', vid:{id:'_hO3rtPz1x0',t:'ja, nein oder doch? Was ist richtig?',min:3}, easy:'<b>Ja</b> = yes to a normal question. <b>Nein</b> = no. <b>Doch</b> = yes, but only when the question has <b>nicht</b> or <b>kein</b> in it and you disagree with it. Isst du kein Fleisch? – <b>Doch!</b> (= Yes, I do eat meat.)', vids:[{"id": "4hy7eJEmwKU", "t": "Ja, nein, doch: wann sage ich was? (Deutsch)", "c": "Deutsch global"}], a1t:'nicht or kein?', a1:'<p><b>kein</b> negates a noun with <b>ein</b> or no article: Ich habe ein Auto. → Ich habe <b>kein</b> Auto. Ich esse Fleisch. → Ich esse <b>kein</b> Fleisch.</p><p><b>nicht</b> negates everything else: verbs, adjectives, nouns with der/die/das or a possessive: Ich koche <b>nicht</b>. Das ist <b>nicht</b> scharf. Das ist <b>nicht</b> mein Teller.</p><table><tr><th></th><th>maskulin</th><th>feminin</th><th>neutral</th><th>Plural</th></tr><tr><td>Nominativ</td><td>kein</td><td>keine</td><td>kein</td><td>keine</td></tr><tr><td>Akkusativ</td><td>kein<span class="hl">en</span></td><td>keine</td><td>kein</td><td>keine</td></tr><tr><td>Dativ</td><td>kein<span class="hl">em</span></td><td>kein<span class="hl">er</span></td><td>kein<span class="hl">em</span></td><td>kein<span class="hl">en</span></td></tr></table>', title:'Ja, nein oder doch?', instr:'Antworte mit Ja, Nein oder Doch.',
   html:'<p>Answering a <b>positive</b> question is easy: <b>Ja</b> or <b>Nein</b>.</p><p>But when the question is <b>negative</b> (with <b>nicht</b> or <b>kein</b>) and you want to say <b>yes, the opposite is true</b>, you say <span class="hl">Doch</span>.</p>' +
   '<table><tr><th>Frage</th><th>positive Antwort</th><th>negative Antwort</th></tr><tr><td>Isst du Fleisch?</td><td><b>Ja</b>, ich esse Fleisch.</td><td><b>Nein</b>, ich esse kein Fleisch.</td></tr><tr><td>Isst du <b>kein</b> Fleisch?</td><td><span class="hl">Doch</span>, ich esse Fleisch.</td><td><b>Nein</b>, ich esse kein Fleisch.</td></tr><tr><td>Hast du <b>nicht</b> gekocht?</td><td><span class="hl">Doch</span>, ich habe gekocht.</td><td><b>Nein</b>, ich habe nicht gekocht.</td></tr></table>' +
   '<div class="tip">Tip: After a negative question, <b>Ja</b> is almost never correct. Think: Doch = “Yes, actually I do!”</div>' +
    '<p><b>doch</b> has a second job: in the middle of a sentence it makes a request or an idea sound friendly. Komm <b>doch</b> mit! Probier <b>doch</b> mal die Suppe! Setz dich <b>doch</b>!</p>',
   items:[
    {t:'mc', q:'Trinkst du keinen Kaffee? (Du trinkst gern Kaffee.)', o:['Ja','Nein','Doch'], a:2, e:'Negative question (keinen), but your answer is positive → Doch.'},
    {t:'mc', q:'Magst du scharfes Essen? (Du magst es sehr.)', o:['Ja','Nein','Doch'], a:0, e:'Normal question, positive answer → Ja. Doch only answers a negative question.'},
    {t:'mc', q:'Hast du keinen Hunger? (Du hast keinen Hunger.)', o:['Ja','Nein','Doch'], a:1, e:'You agree with the negative: Nein, ich habe keinen Hunger.'},
    {t:'mc', q:'Kommt Jenisha nicht zum Essen? (Sie kommt.)', o:['Ja','Nein','Doch'], a:2, e:'Negative question (nicht), but she does come → Doch, sie kommt.'},
    {t:'mc', q:'Ist die Suppe nicht fertig? (Sie ist fertig.)', o:['Ja','Nein','Doch'], a:2, e:'nicht in the question, but the soup is ready → Doch, sie ist fertig.'},
    {t:'gap', q:'Isst du kein Gemüse? ___, ich esse viel Gemüse.', a:['Doch'], e:'kein-question, positive answer → Doch, ich esse viel Gemüse.'},
    {t:'gap', q:'Schmeckt dir das Curry? ___, es ist super.', a:['Ja'], e:'Normal question, positive answer → Ja.'},
    {t:'gap', q:'Hast du nicht reserviert? ___, ich habe es vergessen. Entschuldigung!', a:['Nein'], e:'You confirm the negative (you did not reserve) → Nein.'}
  ], more:[
    {t:'mc', q:'Kochst du heute? (Du kochst nicht.)', o:['Ja','Nein','Doch'], a:1, e:'Normal question, negative answer → Nein, ich koche heute nicht.'},
    {t:'gap', q:'Gibt es hier kein vegetarisches Gericht? ___, es gibt zwei.', a:['Doch'], e:'Negative question (kein), but there are two → Doch.'},
    {t:'mc', q:'Was klingt freundlich?', o:['Komm mit jetzt!','Komm doch mit!','Du kommst mit!'], a:1, e:'doch in the middle of a request makes it friendly.'}
  ]},
 { id:'k1-g3', vid:{id:'WGMXaRe6UKA',t:'B1 Lesson 1: Reflexive verbs and pronouns',min:11}, easy:'Some verbs need a small word for myself / yourself: ich freue <b>mich</b>, du freust <b>dich</b>, er freut <b>sich</b>. The small word always matches the person and comes right after the verb (ich freue <b>mich</b>). When ich, du, er … stands after the verb, the small word comes after it: Freust du <b>dich</b>? Heute fühle ich <b>mich</b> gut. Only er, sie, es and sie/Sie use <b>sich</b>.', vids:[{"id": "idPMk0PQ1Kc", "t": "Reflexive verbs in German (English)", "c": "lingoni GERMAN"}], a1t:'Personalpronomen in all cases', a1:'<p>Reflexive pronouns are the Akkusativ pronouns, except <b>sich</b> for er/sie/es and sie/Sie.</p><table><tr><th>Nominativ</th><th>Akkusativ</th><th>Dativ</th><th>Reflexiv</th></tr><tr><td>ich</td><td>mich</td><td>mir</td><td>mich</td></tr><tr><td>du</td><td>dich</td><td>dir</td><td>dich</td></tr><tr><td>er</td><td>ihn</td><td>ihm</td><td><span class="hl">sich</span></td></tr><tr><td>sie</td><td>sie</td><td>ihr</td><td><span class="hl">sich</span></td></tr><tr><td>es</td><td>es</td><td>ihm</td><td><span class="hl">sich</span></td></tr><tr><td>wir</td><td>uns</td><td>uns</td><td>uns</td></tr><tr><td>ihr</td><td>euch</td><td>euch</td><td>euch</td></tr><tr><td>sie / Sie</td><td>sie / Sie</td><td>ihnen / Ihnen</td><td><span class="hl">sich</span></td></tr></table><p>Beispiel: Ich sehe <b>ihn</b>. Ich helfe <b>ihm</b>. Er wäscht <b>sich</b>.</p>', title:'Reflexive Verben', instr:'Ergänze das Reflexivpronomen.',
   html:'<p>Some verbs need a <b>small word</b> (myself, yourself…). In English it often disappears, in German it must be there: <i>Ich freue <b>mich</b>.</i> = I am happy.</p>' +
   '<table><tr><th>Person</th><th>sich freuen</th></tr><tr><td>ich</td><td>freue <span class="hl">mich</span></td></tr><tr><td>du</td><td>freust <span class="hl">dich</span></td></tr><tr><td>er / sie / es</td><td>freut <span class="hl">sich</span></td></tr><tr><td>wir</td><td>freuen <span class="hl">uns</span></td></tr><tr><td>ihr</td><td>freut <span class="hl">euch</span></td></tr><tr><td>sie / Sie</td><td>freuen <span class="hl">sich</span></td></tr></table>' +
   '<p>Only <b>er/sie/es</b> and <b>sie/Sie</b> use <b>sich</b>. The others look like the normal Akkusativ pronouns.</p>' +
   '<p>Common ones: sich freuen <b>auf</b> (future) / <b>über</b> (now, past), sich ärgern über, sich fühlen, sich setzen, sich beeilen, sich entspannen, sich interessieren für, sich treffen, sich waschen, sich duschen.</p>' +
   '<div class="tip">Word order: the pronoun comes right after the verb that fits the person: Ich freue <b>mich</b> sehr. In a question or after inversion: Freust du <b>dich</b>? / Heute freue ich <b>mich</b>. In the Perfekt all reflexive verbs use <b>haben</b>: Ich habe <b>mich</b> gefreut.</div>' +
    '<p><b>mich or mir?</b> If there is a second object (the hands, the teeth, the jacket), the person changes to <b>Dativ</b>. Only two forms look different: mich → <b>mir</b>, dich → <b>dir</b>.</p>' +
    '<table><tr><th></th><th>one object: Akkusativ</th><th>person + thing: Dativ</th></tr><tr><td>ich</td><td>Ich wasche <span class="hl">mich</span>.</td><td>Ich wasche <span class="hl">mir</span> die Hände.</td></tr><tr><td>du</td><td>Du ziehst <span class="hl">dich</span> an.</td><td>Du ziehst <span class="hl">dir</span> die Jacke an.</td></tr><tr><td>er / sie / es</td><td>Er wäscht sich.</td><td>Er putzt sich die Zähne.</td></tr><tr><td>wir / ihr</td><td>Wir waschen uns. / Ihr wascht euch.</td><td>Wir putzen uns die Zähne. / Ihr putzt euch die Zähne.</td></tr><tr><td>sie / Sie</td><td>Sie waschen sich.</td><td>Sie putzen sich die Zähne.</td></tr></table>',
   items:[
    {t:'gap', q:'Ich freue ___ auf das Abendessen.', a:['mich'], e:'ich → mich. The small word matches the subject.'},
    {t:'gap', q:'Freust du ___ auf die Party?', a:['dich'], e:'du → dich. In a question it comes after the subject: Freust du dich?'},
    {t:'gap', q:'Lena ärgert ___ über den Kellner.', a:['sich'], e:'er / sie / es → sich. Lena = sie → sich.'},
    {t:'gap', q:'Setzt ___ bitte, das Essen ist fertig! (ihr)', a:['euch'], e:'ihr → euch. You tell several people (ihr) what to do: Setzt euch!'},
    {t:'gap', q:'Beim Kochen entspanne ich ___.', a:['mich'], e:'Beim Kochen is position 1, then the verb, then ich, then the small word: entspanne ich mich.'},
    {t:'order', w:'Ich freue mich über das Geschenk', e:'The small word (mich) comes right after the verb.'},
    {t:'order', w:'Heute fühle ich mich nicht gut', e:'Heute is position 1, then the verb, then ich, then the small word: fühle ich mich.'},
    {t:'mc', q:'Ich freue mich ___ den Urlaub im nächsten Monat.', o:['über','auf','für'], a:1, e:'Something in the future → sich freuen auf. sich freuen über is for something you already have.'}
  ], more:[
    {t:'gap', q:'Wir treffen ___ um acht vor dem Restaurant.', a:['uns'], e:'wir → uns: Wir treffen uns.'},
    {t:'gap', q:'Frau Berger, setzen Sie ___ doch!', a:['sich'], e:'Formal Sie → sich (lower case): Setzen Sie sich!'},
    {t:'gap', q:'Anil und Lena interessieren ___ für vegane Küche.', a:['sich'], e:'Anil und Lena = sie (plural) → sich.'},
    {t:'order', w:'Wir haben uns sehr gefreut', e:'These verbs take haben in the Perfekt; the small word follows haben: Wir haben uns gefreut.'},
    {t:'gap', q:'Vor dem Essen wasche ich ___ die Hände.', a:['mir'], e:'Person + thing (die Hände) → the person is Dativ: mir.', why:{'mich':'There is a second object (die Hände) → Dativ: mir.', 'sich':'sich is for er/sie/es and sie/Sie. ich → mir.'}},
    {t:'gap', q:'Hast du ___ schon die Zähne geputzt?', a:['dir'], e:'Person + thing (die Zähne) → Dativ: dir.', why:{'dich':'There is a second object (die Zähne) → Dativ: dir.'}},
    {t:'mc', q:'Welcher Satz ist richtig?', o:['Ich ziehe mich die Jacke an.','Ich ziehe mir die Jacke an.','Ich ziehe mir an die Jacke.'], a:1, e:'Person = Dativ (mir), thing = Akkusativ (die Jacke), an at the end.'}
  ]},
 { id:'k1-g4', vid:{id:'nymodKZcdpU',t:'A2 Lesson 4: weil (da) vs denn',min:13}, easy:'<b>weil</b> = because. After weil, the verb jumps to the very end: Ich bleibe zu Hause, weil ich krank <b>bin</b>. Always put a comma before weil. (denn also means because, but there the verb stays in position 2.)', vids:[{"id": "tieLjXTm3xc", "t": "Nebensatz mit weil, A2 (English)", "c": "Germany 4Students"}, {"id": "1euupeVi82o", "t": "weil vs denn: the verb position trick (English)", "c": "VisualGerman"}], a1t:'Word order in a normal sentence', a1:'<p>In a main sentence the verb that fits the person is always in <b>position 2</b>:</p><table><tr><th>1</th><th>2 (Verb)</th><th>…</th><th>End</th></tr><tr><td>Ich</td><td><span class="vend">koche</span></td><td>heute</td><td></td></tr><tr><td>Heute</td><td><span class="vend">koche</span></td><td>ich</td><td></td></tr><tr><td>Ich</td><td><span class="vend">stehe</span></td><td>um sieben</td><td>auf</td></tr><tr><td>Ich</td><td><span class="vend">möchte</span></td><td>Momos</td><td>kochen</td></tr><tr><td>Ich</td><td><span class="vend">habe</span></td><td>Momos</td><td>gekocht</td></tr></table><p><b>und, aber, oder, denn</b> do not change the word order (position 0): Ich koche, <b>denn</b> ich <span class="vend">habe</span> Hunger. <b>weil</b> is different: it sends the verb to the end.</p>', title:'Nebensatz mit weil', instr:'Verbinde die Sätze mit „weil“. Das Verb geht ans Ende.',
   html:'<p><b>weil</b> = because. It starts a <b>side sentence</b> (Nebensatz). In a Nebensatz the verb that fits the person goes to the <span class="vend">end</span>.</p>' +
   '<table><tr><th>Hauptsatz</th><th></th><th>Nebensatz: Verb am Ende</th></tr><tr><td>Ich koche selbst,</td><td>weil</td><td>das gesünder <span class="vend">ist</span>.</td></tr><tr><td>Er isst kein Fleisch,</td><td>weil</td><td>er Vegetarier <span class="vend">ist</span>.</td></tr><tr><td>Ich frühstücke nicht,</td><td>weil</td><td>ich keinen Hunger <span class="vend">habe</span>.</td></tr></table>' +
   '<ul><li>Separable verbs stay together at the end: …, weil ich früh <b>aufstehe</b>.</li><li>With a modal verb the modal is last: …, weil ich abnehmen <b>möchte</b>.</li><li>Perfekt: the helping verb is last: …, weil ich nichts gegessen <b>habe</b>.</li></ul>' +
   '<div class="tip">There is always a <b>comma</b> before weil. To answer a „Warum?“ question you can start with weil: Warum isst du so wenig? – Weil ich keinen Hunger habe. If the weil-part comes first, the main sentence starts with the verb: Weil es regnet, <b>bleiben</b> wir zu Hause.</div>',
   items:[
    {t:'order', pre:'Ich esse heute in der Kantine,', w:'weil ich keine Zeit zum Kochen habe', alt:['weil ich zum Kochen keine Zeit habe'], e:'weil sends the verb (habe) to the end.'},
    {t:'order', pre:'Lena trinkt keinen Kaffee,', w:'weil sie dann nicht schlafen kann', e:'Modal verb in a weil-part: the infinitive first, then kann at the very end.'},
    {t:'order', pre:'Wir sind müde,', w:'weil wir sehr früh aufgestanden sind', e:'Perfekt in a weil-part: Partizip, then sind at the very end.'},
    {t:'gap', q:'Ich bestelle die Suppe, weil sie nicht so scharf ___. (sein)', a:['ist'], e:'weil → verb at the end: …, weil sie nicht so scharf ist.', why:{'sind':'die Suppe = sie (singular) → ist.', 'ist sie':'After weil the verb does not come second: weil sie nicht so scharf ist.'}},
    {t:'gap', q:'Sie isst kein Brot, weil sie abnehmen ___. (möchten)', a:['möchte'], e:'Modal verb at the end of the weil-part: abnehmen möchte. sie (she) → möchte.', why:{'möchtet':'möchtet is for ihr. sie (she) → möchte.', 'möchten':'möchten is for wir / sie (they). sie (she) → möchte.'}},
    {t:'gap', q:'Ich habe Hunger, weil ich heute nicht ___ ___. (frühstücken, Perfekt)', a:['gefrühstückt','habe'], e:'Perfekt in a weil-part: Partizip first, then habe at the very end.', why:{'habe … gefrühstückt':'In a weil-part habe goes last: gefrühstückt habe.', 'hat … gefrühstückt':'Order and person: ich → gefrühstückt habe.'}},
    {t:'mc', q:'Welcher Satz ist richtig?', o:['Ich lerne Deutsch, weil ich möchte in Deutschland arbeiten.','Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.','Ich lerne Deutsch, weil möchte ich in Deutschland arbeiten.'], a:1, e:'weil sends the verb (möchte) to the very end, after the infinitive.'},
    {t:'mc', q:'Welcher Satz ist richtig?', o:['Weil es regnet, wir bleiben zu Hause.','Weil es regnet, bleiben wir zu Hause.','Weil regnet es, bleiben wir zu Hause.'], a:1, e:'Nebensatz first → the main sentence starts with the verb.'}
  ], more:[
    {t:'order', pre:'Anil kauft im Asia-Laden ein,', w:'weil es dort gute Gewürze gibt', e:'es gibt → in a weil-part gibt goes to the end.'},
    {t:'gap', q:'Er geht nicht ins Restaurant, weil er kein Geld ___. (haben)', a:['hat'], e:'weil → verb at the end; er → hat.', why:{'habt':'habt is for ihr. er → hat.', 'haben':'er needs the 3rd person form: hat.'}},
    {t:'gap', q:'Wir kochen zusammen, weil das mehr Spaß ___. (machen)', a:['macht'], e:'The subject is das (= es) → macht, at the end of the weil-part.', why:{'machen':'The subject is das (it), not wir: das macht Spaß.'}},
    {t:'gap', q:'Gestern ___ ich für meine Freunde Momos gekocht. (Perfekt: haben oder sein?)', a:['habe'], e:'kochen takes haben in the Perfekt: ich habe gekocht.', why:{'bin':'kochen is not a movement → haben: ich habe gekocht.'}},
    {t:'gap', q:'Nach dem Essen ___ wir noch an der Donau spazieren gegangen. (Perfekt: haben oder sein?)', a:['sind'], e:'gehen is a movement → Perfekt with sein: wir sind gegangen.', why:{'haben':'Movement from A to B (gehen) → sein: wir sind gegangen.'}},
    {t:'gap', q:'Ich ___ gestern Abend keinen Hunger. Ich habe vorher zu viel Kuchen gegessen. (haben, Präteritum)', a:['hatte'], e:'haben in the past: ich hatte. Germans say hatte more often than habe gehabt.', why:{'habe':'habe is present. Past (gestern) → hatte.'}},
    {t:'order', pre:'Ich war gestern sehr müde,', w:'weil ich nicht gut geschlafen habe', e:'weil + Perfekt: the Partizip (geschlafen) first, then habe at the very end.'}
  ]}
],

hoeren: [
 { id:'k1-hb1', buch:{b:'KB', t:'1.5', note:'Kapitel 1, Aufgabe 2c'}, title:'Hören 1: Im Kochkurs', sit:'Ein Koch begrüßt die Teilnehmer in seinem Kochkurs. Alle stellen sich kurz vor.',
   items:[
    {t:'tf', q:'Jean Leichter ist Küchenchef in einem Restaurant.', a:true},
    {t:'mc', q:'Warum macht Laura den Kurs?', o:['Sie ist Köchin von Beruf.','Sie kann nicht gut kochen und möchte es lernen.','Sie möchte backen lernen.'], a:1},
    {t:'tf', q:'Marco hat Kochen von seiner Mutter gelernt.', a:false, e:'von seiner Großmutter'},
    {t:'mc', q:'Was ist Marco von Beruf?', o:['Techniker','Koch','Student'], a:0},
    {t:'tf', q:'Tina hat früher abends oft Essen aus der Mikrowelle gegessen.', a:true},
    {t:'mc', q:'Was kann Cem besonders gut?', o:['kochen','grillen','Suppe machen'], a:1}
   ]},
 { id:'k1-hb2', buch:{b:'KB', t:'1.7', note:'Kapitel 1, Aufgabe 5a'}, title:'Hören 2: Ein Koch im Radio', sit:'Ein Radiomoderator spricht mit einem Koch über sein Leben.',
   items:[
    {t:'mc', q:'Wo hat der Koch heute sein Restaurant?', o:['in Hannover','in Garmisch','in Genf'], a:1},
    {t:'tf', q:'Seine Mutter kommt aus Frankreich.', a:true},
    {t:'mc', q:'Bei wem hat er kochen gelernt?', o:['bei seiner Mutter','bei seinem Onkel','in einer Kochschule'], a:1},
    {t:'tf', q:'In Genf war für ihn am Anfang alles leicht.', a:false, e:'Am Anfang war es schwer, alle haben so schnell gesprochen.'},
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
    {t:'tf', q:'Lena und Anil sind in einem Restaurant.', a:false, e:'Sie sind in der Kantine.'},
    {t:'tf', q:'Anil isst nie Schweinefleisch.', a:false, e:'„Doch, manchmal.“'},
    {t:'mc', q:'Warum nimmt Anil das Curry?', o:['Weil es billiger ist.','Weil er Reis vermisst.','Weil er Vegetarier ist.'], a:1},
    {t:'mc', q:'Was ist Dal Bhat?', o:['Reis mit Linsensuppe und Gemüse','Brot mit Käse','eine scharfe Nudelsuppe'], a:0},
    {t:'tf', q:'Lena hat heute nicht gefrühstückt.', a:true},
    {t:'mc', q:'Was macht Anil am Samstag?', o:['Er geht ins Restaurant.','Er kocht für seine Freunde.','Er arbeitet in der Kantine.'], a:1}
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
    {t:'tf', q:'Jonas hatte am Anfang ein bisschen Angst.', a:true},
    {t:'mc', q:'Wer hat Jonas zum Platz gebracht?', o:['eine blinde Kellnerin','seine Freundin Mira','ein Koch'], a:0},
    {t:'tf', q:'Die Gäste wählen ihr Essen von der Speisekarte.', a:false, e:'Sie bestellen ein Überraschungsmenü.'},
    {t:'mc', q:'Was war die Vorspeise?', o:['Fisch','Tofu','Salat'], a:1},
    {t:'tf', q:'Für Jonas hat das Essen im Dunkeln intensiver geschmeckt.', a:true},
    {t:'mc', q:'Wie viel kostet das Menü?', o:['19 Euro','39 Euro','49 Euro'], a:2}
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
    {t:'mc', q:'Warum ruft Frau Maier an?', o:['Sie möchte sich beschweren.','Sie möchte das Rezept für die Momos.','Sie lädt Anil ein.'], a:1},
    {t:'tf', q:'Frau Maier hat die Momos schon gegessen.', a:true},
    {t:'mc', q:'Wer hat am Sonntag Geburtstag?', o:['ihr Mann','ihre Tochter','Frau Maier'], a:1},
    {t:'mc', q:'Was möchte Frau Maier statt Fleisch nehmen?', o:['Fisch','Käse','Gemüse'], a:2},
    {t:'tf', q:'Frau Maier ist heute erst ab vier Uhr zu Hause.', a:true},
    {t:'write', q:'Wie ist ihre Telefonnummer? (nur Ziffern)', a:'01713920045|0171 3920045|0171 39 20 045|0171 39 20 0 45|0171 392 00 45|0171 392 0045|0171/3920045|0171-3920045|0171 / 3920045|01 71 39 20 04 5|0171 39 200 45|0171 39200 45'}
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
    {t:'mc', q:'Wer isst kein Fleisch?', o:['Mira','Herr Wagner','Priya'], a:0},
    {t:'mc', q:'Für wen ist das Frühstück die wichtigste Mahlzeit?', o:['Mira','Herr Wagner','Priya'], a:1},
    {t:'tf', q:'Mira isst in der Prüfungszeit gesünder.', a:false, e:'Dann isst sie oft Pizza.'},
    {t:'tf', q:'Herr Wagner kocht nie.', a:false, e:'„Am Abend kocht meine Frau, oder ich koche.“'},
    {t:'mc', q:'Worüber wundert sich Priya?', o:['über das deutsche Brot','dass ihre Kollegen allein vor dem Computer essen','über die hohen Preise'], a:1},
    {t:'tf', q:'Priya hat am Anfang nicht alle Gewürze gefunden.', a:true},
    {t:'mc', q:'Was macht Priya am Wochenende gern?', o:['Sie geht ins Restaurant.','Sie lädt Freunde zum Essen ein.','Sie macht Brotzeit.'], a:1}
   ]},
 { id:'k1-l2', title:'Lesen 2: Ein Rezept von Anil', kind:'Blog · „Anil kocht in Bayern“', instr:'Lies das Rezept und beantworte die Fragen.',
   text:'Gemüse-Momos für sechs Personen. Ihr braucht: 500 Gramm Mehl, Wasser, ein bisschen Salz, einen Kohl, zwei Karotten, zwei Zwiebeln, Knoblauch, frischen Ingwer, Öl und Gewürze.\n\nZuerst mischt ihr das Mehl mit Wasser und Salz. Der Teig muss weich sein. Dann lasst ihr ihn eine halbe Stunde liegen. In der Zeit schneidet ihr das Gemüse ganz klein und mischt es mit Knoblauch, Ingwer, Öl und Gewürzen.\n\nJetzt macht ihr aus dem Teig kleine, dünne Kreise. In die Mitte kommt ein Löffel Gemüse. Dann schließt ihr die Momos. Das ist am Anfang schwierig, aber nach zehn Momos könnt ihr es! Zum Schluss dämpft ihr die Momos fünfzehn Minuten.\n\nMein Tipp: Momos schmecken am besten mit einer scharfen Tomatensoße. Und kocht sie mit Freunden zusammen, weil das viel mehr Spaß macht. Guten Appetit!',
   gloss:[['der Teig','dough'],['der Kohl','cabbage'],['der Ingwer','ginger'],['der Kreis','circle'],['schließen','to close'],['dämpfen','to steam (cook over hot water)']],
   items:[
    {t:'tf', q:'Das Rezept ist für sechs Personen.', a:true},
    {t:'tf', q:'In den Momos ist Fleisch.', a:false},
    {t:'tf', q:'Der Teig muss eine Stunde liegen.', a:false, e:'eine halbe Stunde'},
    {t:'tf', q:'Zum Schluss brät man die Momos in der Pfanne.', a:false, e:'Man dämpft die Momos fünfzehn Minuten.'},
    {t:'mc', q:'Was ist der erste Schritt?', o:['das Gemüse schneiden','Mehl, Wasser und Salz mischen','die Momos schließen'], a:1},
    {t:'mc', q:'Was kommt in die Mitte von jedem Kreis?', o:['ein Löffel Gemüse','Tomatensoße','ein Stück Ingwer'], a:0},
    {t:'mc', q:'Warum soll man Momos mit Freunden kochen?', o:['weil es schneller geht','weil das mehr Spaß macht','weil man viel Teig braucht'], a:1}
   ]}
],

schreiben: [
 { id:'k1-w1', chk:[['^\\s*(Liebe|Hallo)\\b','m',1,'Greeting (Liebe Lena, …)'],['dank','i',1,'Say thank you (vielen Dank …)'],['\\bweil\\b','i',1,'A reason with „weil“'],['\\?','',1,'A question (Soll ich … mitbringen?)'],['(Grüße|Gruß|Bis bald|Bis Samstag)','i',1,'Closing (Viele Grüße)']], title:'Schreiben 1: Eine Einladung beantworten', min:35,
   task:'Deine Kollegin Lena lädt dich am Samstag um 19 Uhr zum Essen ein. Sie kocht bayerisch. Schreib ihr eine E-Mail (35 bis 50 Wörter).',
   points:['Bedanke dich für die Einladung.','Sag, ob du kommst.','Erzähl, was du (nicht) essen kannst oder magst, und warum (weil …).','Frag, was du mitbringen sollst.'],
   phrases:['Liebe Lena,','vielen Dank für deine Einladung!','Ich komme sehr gern.','Ich freue mich schon auf den Abend.','Leider esse ich kein …, weil …','Soll ich etwas mitbringen?','Viele Grüße'],
   model:'Liebe Lena,\nvielen Dank für deine Einladung! Ich komme sehr gern am Samstag. Ich freue mich schon auf das bayerische Essen. Leider esse ich kein Rindfleisch, weil das in meiner Familie nicht üblich ist. Aber Schweinebraten probiere ich gern! Soll ich etwas mitbringen? Vielleicht einen Nachtisch?\nViele Grüße\nAnil' },
 { id:'k1-w2', opt:true, chk:[['(morgens|mittags|abends)','gi',2,'Times of day (morgens, mittags, abends)'],['\\bweil\\b','gi',2,'„weil“ at least twice'],['\\b(mich|dich|sich|uns|euch)\\b','i',1,'A reflexive verb (ich freue mich, ich wundere mich …)'],['Gericht','i',1,'A typical dish (Ein typisches Gericht …)']], title:'Schreiben 2: Meine Essgewohnheiten', min:50,
   task:'Ein deutsches Online-Magazin sucht Texte: „Was isst man bei dir zu Hause?“ Schreib einen kurzen Text (50 bis 80 Wörter).',
   points:['Was isst du morgens, mittags und abends?','Was ist ein typisches Gericht aus deinem Land?','Was ist in Deutschland anders? Was findest du gut oder schwierig?','Benutze mindestens zweimal „weil“ und ein reflexives Verb.'],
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
 { id:'k1-s5', t:'role', title:'Rollenspiel: Auf der Party bei Anil', sit:'Ihr seid zu dritt oder zu zweit auf Anils Dal-Bhat-Party. A stellt eine Person vor (oder sich selbst). B vermutet etwas über die Person und fragt nach. Tauscht dann die Rollen.',
   a:{ who:'Du stellst vor', tasks:['Stell deine Freundin / deinen Freund vor: Name, Herkunft, Beruf.','Sag, was sie / er gern isst.','Antworte auf die Vermutungen: Ja, genau. / Nein, … / Doch, …','Frag B: Und woher kennst du Anil?'] },
   b:{ who:'Du vermutest', tasks:['Begrüße die beiden.','Vermute etwas: Vielleicht … / Ich glaube, … / Ist sie vielleicht …?','Frag nach (eine negative Frage: Isst du kein …?).','Erzähl, woher du Anil kennst.'] },
   phrases:['Darf ich vorstellen? Das ist meine Freundin Jenisha.','Das ist Jonas, ein Freund von mir.','Freut mich! / Sehr angenehm.','Ich glaube, du kommst auch aus Nepal, oder?','Vielleicht bist du Studentin?','Isst du kein Fleisch? – Doch, aber nur Hähnchen.','Woher kennst du Anil?','Wir arbeiten zusammen.'],
   model:[{s:'A', t:'Hallo Lena! Darf ich vorstellen? Das ist meine Freundin Jenisha.'},{s:'B', t:'Hallo Jenisha, freut mich! Ich glaube, du kommst auch aus Nepal, oder?'},{s:'A', t:'Ja, genau. Sie kommt aus Kathmandu.'},{s:'B', t:'Und vielleicht studierst du hier in Ingolstadt?'},{s:'A', t:'Nein, sie macht eine Ausbildung zur Pflegefachfrau.'},{s:'B', t:'Toll! Isst du kein Dal Bhat? Dein Teller ist leer.'},{s:'A', t:'Doch, sie hat schon zwei Teller gegessen!'},{s:'B', t:'Ha! Ich kenne Anil übrigens von der Arbeit. Wir sind Kollegen.'}] },
 { id:'k1-s4', opt:true, t:'talk', title:'Monolog: Ein Restaurant vorstellen', sit:'Stell deinem Partner dein Lieblingsrestaurant oder Lieblingscafé vor (1 bis 2 Minuten). Der Partner stellt danach zwei Fragen.',
   points:['Wie heißt es, wo ist es?','Was für Essen gibt es dort?','Was isst du dort am liebsten?','Warum gehst du gern dorthin? (weil …)','Wie sind die Preise?'],
   model:'Mein Lieblingsrestaurant heißt „Himalaya“ und ist in der Altstadt von Ingolstadt. Dort gibt es nepalesisches und indisches Essen. Am liebsten esse ich dort Momos mit scharfer Soße. Ich gehe gern dorthin, weil das Essen fast wie zu Hause schmeckt und weil die Kellner sehr freundlich sind. Die Preise sind nicht so hoch. Ein Hauptgericht kostet etwa zwölf Euro. Ich freue mich immer, wenn Freunde mitkommen.' }
],

aussprache: { id:'k1-aus', title:'ch wie in „ich“ oder ch wie in „acht“',
  html:'<p>German has two ch sounds.</p><ul><li><b>ich-Laut</b> [ç]: soft, like a cat hissing. After <b>e, i, ä, ö, ü, ei, eu, äu</b> and after <b>l, n, r</b>. Also in the ending <b>-ig</b> (in South Germany often said like -ik).</li><li><b>ach-Laut</b> [x]: from the back of the throat. Only after <b>a, o, u, au</b>.</li></ul><div class="tip">Trick for the ich-Laut: say a long „j“ as in „ja“ and blow harder without voice. Plural can change the sound: das Buch [x] → die Bücher [ç]. die Nacht [x] → die Nächte [ç].</div>',
  groups:[ {label:'ich-Laut', words:['ich','mich','dich','Milch','Küche','nicht','Gericht','Bücher','Nächte','zwanzig','richtig']},
           {label:'ach-Laut', words:['acht','Nachtisch','Woche','kochen','Buch','Kuchen','Knoblauch','auch','Bauch','doch']} ],
  tongue:'Acht Köche kochen nachts in der Küche, doch ich möchte Kuchen.',
  instr:'Welcher ch-Laut ist es? Hör dir das Wort mit dem Lautsprecher-Knopf in der Liste oben an, wenn du unsicher bist.',
  items:[
   {t:'mc', q:'Küche', o:['wie in „ich“','wie in „acht“'], a:0},
   {t:'mc', q:'kochen', o:['wie in „ich“','wie in „acht“'], a:1},
   {t:'mc', q:'Milch', o:['wie in „ich“','wie in „acht“'], a:0, e:'after l → ich-Laut'},
   {t:'mc', q:'Kuchen', o:['wie in „ich“','wie in „acht“'], a:1},
   {t:'mc', q:'Gericht', o:['wie in „ich“','wie in „acht“'], a:0},
   {t:'mc', q:'Knoblauch', o:['wie in „ich“','wie in „acht“'], a:1, e:'after au → ach-Laut'},
   {t:'mc', q:'Bücher', o:['wie in „ich“','wie in „acht“'], a:0, e:'after ü → ich-Laut'},
   {t:'mc', q:'Nachtisch', o:['wie in „ich“','wie in „acht“'], a:1}
  ]},

test: { id:'k1-test', items:[
 {t:'mc', q:'Hier steht, wie man ein Essen kocht. Was ist das?', o:['die Rechnung','das Rezept','das Gericht'], a:1, e:'das Rezept = recipe, die Rechnung = bill, das Gericht = dish.'},
 {t:'mc', q:'Die Suppe ist zu ___. Ich brauche Wasser!', o:['süß','salzig','satt'], a:1, e:'salzig = salty, so you need water. süß = sweet, satt = full.'},
 {t:'gap', q:'Danke, ich möchte nichts mehr. Ich bin ___. (nicht mehr hungrig)', a:['satt'], e:'satt = full after eating: Ich bin satt.'},
 {t:'mc', q:'Welches Wort passt nicht?', o:['süß','sauer','selten','salzig'], a:2, e:'süß, sauer and salzig say how food tastes. selten = rarely.'},
 {t:'mc', q:'Am Ende im Restaurant sagt man:', o:['Die Speisekarte, bitte!','Die Rechnung, bitte!','Der Nachtisch, bitte!'], a:1, e:'At the end you pay: Die Rechnung, bitte! (or: Zahlen, bitte!)'},
 {t:'gap', q:'Ich fahre mit ___ Bruder nach München. (mein)', a:['meinem'], e:'mit + Dativ; der Bruder (m) → meinem.', why:{'meinen':'mit takes Dativ: der Bruder → meinem.', 'meiner':'-er is feminine. Bruder is masculine: meinem.', 'mein':'mit + Dativ needs an ending: meinem.'}},
 {t:'gap', q:'Das Geschenk ist von ___ Eltern. (unser)', a:['unseren'], e:'von + Dativ plural → unseren Eltern.', why:{'unsere':'von needs Dativ. Plural Dativ → unseren.', 'unserem':'Eltern is plural → unseren.'}},
 {t:'gap', q:'Sie spricht oft mit ___ Mutter. (ihr)', a:['ihrer'], e:'mit + Dativ; die Mutter (f) → ihrer.', why:{'ihre':'mit needs Dativ. Feminine Dativ → ihrer.', 'ihrem':'-em is for der/das nouns. die Mutter → ihrer.'}},
 {t:'mc', q:'Hast du keinen Durst? (Du hast Durst.)', o:['Ja','Nein','Doch'], a:2, e:'Negative question (keinen), positive answer → Doch.'},
 {t:'mc', q:'Kommst du nicht mit? (Du kommst nicht mit.)', o:['Ja','Nein','Doch'], a:1, e:'You agree with the negative: Nein, ich komme nicht mit.'},
 {t:'gap', q:'Wir freuen ___ auf die Ferien.', a:['uns'], e:'wir → uns: Wir freuen uns.'},
 {t:'gap', q:'Ärgerst du ___ über das Wetter?', a:['dich'], e:'du → dich: Ärgerst du dich?'},
 {t:'mc', q:'Ich freue mich ___ dein Geschenk. Danke!', o:['auf','über','für'], a:1, e:'Something you already got (the present) → sich freuen über.'},
 {t:'order', pre:'Ich frühstücke nicht,', w:'weil ich morgens keinen Hunger habe', e:'weil → the verb (habe) at the end.'},
 {t:'order', pre:'Er kommt zu spät,', w:'weil er den Bus verpasst hat', e:'Perfekt in a weil-part: Partizip, then hat at the very end.'},
 {t:'mc', q:'Welcher Satz ist richtig?', o:['Ich koche selbst, weil es ist billiger.','Ich koche selbst, weil es billiger ist.','Ich koche selbst, weil billiger es ist.'], a:1, e:'weil → the verb (ist) at the end: weil es billiger ist.'},
 {t:'tf', q:'In „Kuchen“ spricht man ch wie in „ich“.', a:false, e:'After a, o, u, au, ch is the throat sound (Kuchen). After i, e, ä, ö, ü it is soft (ich).'},
 {t:'mc', q:'Isst du gern Fisch? Nein, ich esse ___ Fisch.', o:['nicht','kein','keinen'], a:2, e:'der Fisch → Akkusativ: keinen.'},
 {t:'gap', q:'Er hat großen ___. Er möchte etwas trinken.', a:['Durst'], e:'He wants to drink → der Durst. Hunger is for food.'},
 {t:'mc', q:'Was sagt der Kellner?', o:['Was darf ich Ihnen bringen?','Was kostet das?','Ich bin satt.'], a:0, e:'Was darf ich Ihnen bringen? is the waiter’s polite question.'}
]}
};

/* Book audio: track numbers from Klett's official transcript downloads (Netzwerk A2.1, CD 1) */
window.KAP[1].buch = [
  { b: 'KB', t: '1.2', note: 'Aufgabe 1b, Person 1' }, { b: 'KB', t: '1.3', note: 'Aufgabe 1b, Person 2' }, { b: 'KB', t: '1.4', note: 'Aufgabe 1b, Person 3' },
  { b: 'KB', t: '1.5', note: 'Aufgabe 2c' }, { b: 'KB', t: '1.6', note: 'Aufgabe 4a' }, { b: 'KB', t: '1.7', note: 'Aufgabe 5a' },
  { b: 'KB', t: '1.8', note: 'Aufgabe 6a (Aussprache)' }, { b: 'KB', t: '1.9', note: 'Aufgabe 6b (Aussprache)' }, { b: 'KB', t: '1.10', note: 'Aufgabe 10b' },
  { b: 'KB', t: '1.11', note: 'Gut gesagt: Sie möchten zur Toilette' },
  { b: 'AB', t: '1.2', note: 'Übung 6' }, { b: 'AB', t: '1.3', note: 'Übung 7a' }, { b: 'AB', t: '1.4', note: 'Übung 9a (1)' }, { b: 'AB', t: '1.5', note: 'Übung 9a (2)' },
  { b: 'AB', t: '1.6', note: 'Übung 9a (3)' }, { b: 'AB', t: '1.7', note: 'Übung 11a' }, { b: 'AB', t: '1.8', note: 'Übung 11b' }
];

/* Core words: the must-know A2 words of this chapter. The rest is optional (many are A1). */
window.KAP[1].core = ['k1-011','k1-012','k1-013','k1-014','k1-015','k1-016','k1-017','k1-020','k1-025','k1-026','k1-027','k1-028','k1-030','k1-031','k1-032',
  'k1-033','k1-034','k1-037','k1-041','k1-045','k1-046','k1-047','k1-048','k1-049','k1-052','k1-053','k1-054','k1-055','k1-056','k1-057','k1-058','k1-059','k1-060','k1-064',
  'k1-066','k1-067','k1-068','k1-069','k1-070'];

/* Extra real-voice videos: DW "Nicos Weg" A2 (free, YouTube). Exercises + transcript on DW. */
window.KAP[1].dw = [
  { id: 'G9QmyF9kswg', t: 'Nicos Weg A2, Folge 34: Die Karte, bitte!', l: 'https://learngerman.dw.com/en/die-karte-bitte/l-38211417' },
  { id: '0AcRBW-jZd8', t: 'Nicos Weg A2, Folge 35: Was darf es sein?', l: 'https://learngerman.dw.com/en/was-darf-es-sein/l-38217319' }
];
