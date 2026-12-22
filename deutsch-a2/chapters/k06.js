/* Kapitel 6: Ganz schön mobil. Original material written for this site. */
(window.KAP = window.KAP || {})[6] = {
n: 6, title: 'Ganz schön mobil', en: 'Always on the move', hours: 10,
intro: 'In diesem Kapitel bist du unterwegs: mit Bus und Bahn, mit dem Auto, mit dem Fahrrad und zu Fuß. Du fragst höflich nach Informationen (Können Sie mir sagen, wo der Bahnhof ist?), verstehst Wegbeschreibungen und erklärst selbst den Weg: durch den Park, über die Brücke, am Rathaus vorbei. Und du sprichst über deinen Weg zur Arbeit oder zur Uni.',
goals: [
 ['höflich nach Informationen fragen: Wissen Sie, ob …?', 'ask politely for information: Do you know if …?'],
 ['sagen, dass ich etwas nicht sicher weiß', 'say that I am not sure about something'],
 ['einen Weg beschreiben und Wegbeschreibungen verstehen', 'describe a route and understand directions'],
 ['Durchsagen in Bus und Bahn und Verkehrsmeldungen verstehen', 'understand announcements on buses and trains and traffic reports'],
 ['über meinen Weg zur Arbeit oder zur Uni sprechen', 'talk about my way to work or university'],
 ['Verkehrsmittel vergleichen und meine Meinung sagen', 'compare means of transport and give my opinion'],
 ['eine kleine Statistik beschreiben', 'describe a small statistic'],
 ['einen Zeitungsartikel verstehen', 'understand a newspaper article'],
 ['lange Wörter richtig aussprechen', 'pronounce long words correctly']
],
culture: { title: 'Landeskunde: Unterwegs in D-A-CH', html:
 '<p>Viele Menschen in Deutschland <b>pendeln</b>: Sie wohnen in einer Stadt und arbeiten in einer anderen. Das Auto ist immer noch das wichtigste Verkehrsmittel für den Weg zur Arbeit, aber in den Städten fahren immer mehr Menschen mit dem Fahrrad. Viele Firmen bieten ein <b>Dienstrad</b> (Jobrad) an: Man least ein Fahrrad oder E-Bike über die Firma und bezahlt weniger. In den großen Städten gibt es U-Bahn, S-Bahn, Straßenbahn und Busse, und mit dem <b>Deutschlandticket</b> kann man alle Nahverkehrsmittel in ganz Deutschland benutzen.</p>' +
 '<p>In der <b>Schweiz</b> ist die Bahn sehr pünktlich und sehr beliebt. Viele Schweizer haben ein <b>GA</b> (Generalabonnement): Damit kann man ein Jahr lang fast alle Züge, Busse und Schiffe im Land benutzen. In <b>Österreich</b> gibt es das <b>KlimaTicket</b>: ein Ticket für alle öffentlichen Verkehrsmittel in ganz Österreich.</p>' +
 '<p>Und mit dem Fahrrad auf Reisen? Sehr beliebt ist der <b>Donauradweg</b>. Er beginnt im Schwarzwald, führt an der Donau entlang durch Bayern, auch durch Ingolstadt, und dann weiter nach Österreich bis Wien und noch weiter. Viele Leute fahren jeden Tag 50 bis 70 Kilometer und übernachten in kleinen Pensionen oder auf Campingplätzen.</p>' },

vocab: [
 // Bus und Bahn
 {id:'k6-001', de:'das Verkehrsmittel', pl:'die Verkehrsmittel', en:'means of transport', ex:'Welches Verkehrsmittel benutzt du am meisten?', g:'Bus und Bahn'},
 {id:'k6-002', de:'öffentlich', en:'public', ex:'Ich fahre nur mit öffentlichen Verkehrsmitteln.', g:'Bus und Bahn'},
 {id:'k6-003', de:'die U-Bahn', pl:'die U-Bahnen', en:'underground, subway', ex:'Die U-Bahn kommt alle fünf Minuten.', g:'Bus und Bahn'},
 {id:'k6-004', de:'die S-Bahn', pl:'die S-Bahnen', en:'suburban train', ex:'Mit der S-Bahn bin ich in 20 Minuten am Flughafen.', g:'Bus und Bahn'},
 {id:'k6-005', de:'die Straßenbahn', pl:'die Straßenbahnen', en:'tram', ex:'Die Straßenbahn hält direkt vor meinem Haus.', g:'Bus und Bahn'},
 {id:'k6-006', de:'die Haltestelle', pl:'die Haltestellen', en:'stop (bus or tram stop)', ex:'Wo ist die nächste Haltestelle?', g:'Bus und Bahn'},
 {id:'k6-007', de:'der Halt', pl:'die Halte', en:'stop (on a route: nächster Halt)', ex:'Nächster Halt: Hauptbahnhof.', g:'Bus und Bahn'},
 {id:'k6-008', de:'die Linie', pl:'die Linien', en:'line, route', ex:'Nehmen Sie die Linie 16.', g:'Bus und Bahn'},
 {id:'k6-009', de:'einsteigen', f:'ist eingestiegen', en:'to get on', ex:'Bitte schnell einsteigen!', g:'Bus und Bahn'},
 {id:'k6-010', de:'aussteigen', f:'ist ausgestiegen', en:'to get off', ex:'An der nächsten Haltestelle müssen wir aussteigen.', g:'Bus und Bahn'},
 {id:'k6-011', de:'der Fahrplan', pl:'die Fahrpläne', en:'timetable (bus, train)', ex:'Laut Fahrplan kommt der Bus um 8.10 Uhr.', g:'Bus und Bahn'},
 {id:'k6-012', de:'der Automat', pl:'die Automaten', en:'(ticket) machine', ex:'Die Fahrkarte kaufst du am Automaten.', g:'Bus und Bahn'},
 {id:'k6-013', de:'pünktlich', en:'on time, punctual', ex:'Der Zug ist heute pünktlich.', g:'Bus und Bahn'},
 {id:'k6-014', de:'die Durchsage', pl:'die Durchsagen', en:'announcement', ex:'Hast du die Durchsage verstanden?', g:'Bus und Bahn'},
 {id:'k6-015', de:'der Flughafen', pl:'die Flughäfen', en:'airport', ex:'Wie komme ich zum Flughafen?', g:'Bus und Bahn'},
 {id:'k6-016', de:'pendeln', f:'ist gependelt', en:'to commute', ex:'Ravi pendelt jeden Tag von München nach Ingolstadt.', g:'Bus und Bahn'},
 {id:'k6-017', de:'unterwegs', en:'on the way, out and about', ex:'Ich bin den ganzen Tag unterwegs.', g:'Bus und Bahn'},
 // Mit dem Auto
 {id:'k6-018', de:'der Führerschein', pl:'die Führerscheine', en:'driving licence', ex:'Ich habe noch keinen Führerschein.', g:'Mit dem Auto'},
 {id:'k6-019', de:'der Verkehr', en:'traffic', ex:'Am Morgen ist sehr viel Verkehr.', g:'Mit dem Auto'},
 {id:'k6-020', de:'der Stau', pl:'die Staus', en:'traffic jam', ex:'Ich stehe schon eine halbe Stunde im Stau.', g:'Mit dem Auto'},
 {id:'k6-021', de:'der Unfall', pl:'die Unfälle', en:'accident', ex:'Nach einem Unfall ist die Straße gesperrt.', g:'Mit dem Auto'},
 {id:'k6-022', de:'die Ampel', pl:'die Ampeln', en:'traffic light', ex:'Die Ampel ist rot.', g:'Mit dem Auto'},
 {id:'k6-023', de:'die Kreuzung', pl:'die Kreuzungen', en:'crossroads, junction', ex:'An der Kreuzung fahren Sie links.', g:'Mit dem Auto'},
 {id:'k6-024', de:'abbiegen', f:'ist abgebogen', en:'to turn (off)', ex:'In 200 Metern rechts abbiegen.', g:'Mit dem Auto'},
 {id:'k6-025', de:'parken', f:'hat geparkt', en:'to park', ex:'Hier darf man nicht parken.', g:'Mit dem Auto'},
 {id:'k6-026', de:'der Parkplatz', pl:'die Parkplätze', en:'parking space; car park', ex:'In der Stadt findet man kaum einen Parkplatz.', g:'Mit dem Auto'},
 {id:'k6-027', de:'das Parkhaus', pl:'die Parkhäuser', en:'multi-storey car park', ex:'Ich stehe im Parkhaus am Bahnhof.', g:'Mit dem Auto'},
 {id:'k6-028', de:'tanken', f:'hat getankt', en:'to fill up (with fuel)', ex:'Ich muss noch tanken.', g:'Mit dem Auto'},
 {id:'k6-029', de:'das Navi', pl:'die Navis', en:'satnav', ex:'Das Navi zeigt einen anderen Weg.', g:'Mit dem Auto'},
 {id:'k6-030', de:'die Autobahn', pl:'die Autobahnen', en:'motorway', ex:'Auf der Autobahn ist Stau.', g:'Mit dem Auto'},
 {id:'k6-031', de:'die Baustelle', pl:'die Baustellen', en:'roadworks, construction site', ex:'Wegen einer Baustelle fahren die Autos langsam.', g:'Mit dem Auto'},
 {id:'k6-032', de:'gefährlich', en:'dangerous', ex:'Bei Schnee ist Radfahren gefährlich.', g:'Mit dem Auto'},
 {id:'k6-033', de:'der Fahrer / die Fahrerin', pl:'die Fahrer', en:'driver', ex:'Der Fahrer hat zu spät gebremst.', g:'Mit dem Auto'},
 // Der Weg
 {id:'k6-034', de:'der Weg', pl:'die Wege', en:'way, path', ex:'Können Sie mir den Weg zum Bahnhof erklären?', g:'Der Weg'},
 {id:'k6-035', de:'die Wegbeschreibung', pl:'die Wegbeschreibungen', en:'directions', ex:'Danke für die gute Wegbeschreibung!', g:'Der Weg'},
 {id:'k6-036', de:'geradeaus', en:'straight on', ex:'Gehen Sie immer geradeaus.', g:'Der Weg'},
 {id:'k6-037', de:'links / rechts', en:'left / right', ex:'Dann gehen Sie links.', g:'Der Weg'},
 {id:'k6-038', de:'durch (+ Akk.)', en:'through', ex:'Geh durch den Park.', g:'Der Weg'},
 {id:'k6-039', de:'über (+ Akk.)', en:'over, across', ex:'Gehen Sie über die Brücke.', g:'Der Weg'},
 {id:'k6-040', de:'an … vorbei (+ Dat.)', en:'past', ex:'Gehen Sie am Rathaus vorbei.', g:'Der Weg'},
 {id:'k6-041', de:'entlang (+ Akk.)', en:'along', ex:'Fahren Sie die Donau entlang.', g:'Der Weg'},
 {id:'k6-042', de:'gegenüber (von + Dat.)', en:'opposite', ex:'Die Apotheke ist gegenüber vom Bahnhof.', g:'Der Weg'},
 {id:'k6-043', de:'bis zu (+ Dat.)', en:'as far as, up to', ex:'Gehen Sie bis zur Ampel.', g:'Der Weg'},
 {id:'k6-044', de:'um … herum (+ Akk.)', en:'around', ex:'Wir sind um den See herumgefahren.', g:'Der Weg'},
 {id:'k6-045', de:'die Brücke', pl:'die Brücken', en:'bridge', ex:'Die Brücke geht über die Donau.', g:'Der Weg'},
 {id:'k6-046', de:'die Ecke', pl:'die Ecken', en:'corner', ex:'Das Café ist gleich um die Ecke.', g:'Der Weg'},
 {id:'k6-047', de:'das Rathaus', pl:'die Rathäuser', en:'town hall', ex:'Das Rathaus steht am Marktplatz.', g:'Der Weg'},
 {id:'k6-048', de:'die Sehenswürdigkeit', pl:'die Sehenswürdigkeiten', en:'sight, place of interest', ex:'Welche Sehenswürdigkeiten gibt es hier?', g:'Der Weg'},
 {id:'k6-049', de:'die Stadtbesichtigung', pl:'die Stadtbesichtigungen', en:'sightseeing tour', ex:'Am Samstag machen wir eine Stadtbesichtigung.', g:'Der Weg'},
 {id:'k6-050', de:'zu Fuß', en:'on foot', ex:'Zur Uni gehe ich zu Fuß.', g:'Der Weg'},
 {id:'k6-051', de:'die Entfernung', pl:'die Entfernungen', en:'distance', ex:'Die Entfernung ist nur zwei Kilometer.', g:'Der Weg'},
 {id:'k6-052', de:'weit', en:'far', ex:'Ist es weit bis zum Bahnhof?', g:'Der Weg'},
 {id:'k6-053', de:'in der Nähe', en:'nearby', ex:'Gibt es hier in der Nähe eine Bank?', g:'Der Weg'},
 // Mit dem Rad und auf Reisen
 {id:'k6-054', de:'das Fahrrad', pl:'die Fahrräder', en:'bicycle', ex:'Mit dem Fahrrad bin ich in zehn Minuten im Büro.', g:'Rad und Reise'},
 {id:'k6-055', de:'der Radweg', pl:'die Radwege', en:'cycle path', ex:'Der Radweg geht an der Donau entlang.', g:'Rad und Reise'},
 {id:'k6-056', de:'der Helm', pl:'die Helme', en:'helmet', ex:'Ohne Helm fahre ich nicht.', g:'Rad und Reise'},
 {id:'k6-057', de:'das Zelt', pl:'die Zelte', en:'tent', ex:'Auf der Radtour schlafen wir im Zelt.', g:'Rad und Reise'},
 {id:'k6-058', de:'übernachten', f:'hat übernachtet', en:'to stay overnight', ex:'Wir übernachten in einer kleinen Pension.', g:'Rad und Reise'},
 {id:'k6-059', de:'die Reise', pl:'die Reisen', en:'journey, trip', ex:'Gute Reise!', g:'Rad und Reise'},
 {id:'k6-060', de:'das Gepäck', en:'luggage', ex:'Ich nehme nur wenig Gepäck mit.', g:'Rad und Reise'},
 {id:'k6-061', de:'sich verfahren', f:'er verfährt sich, hat sich verfahren', en:'to get lost (driving / cycling)', ex:'Ohne Navi verfahre ich mich immer.', g:'Rad und Reise'},
 {id:'k6-062', de:'sicher', en:'sure; safe', ex:'Ich bin nicht sicher, ob der Bus heute fährt.', g:'Rad und Reise'},
 {id:'k6-063', de:'die Verbindung', pl:'die Verbindungen', en:'connection', ex:'Es gibt eine gute Verbindung nach München.', g:'Rad und Reise'},
 {id:'k6-064', de:'die Umfrage', pl:'die Umfragen', en:'survey', ex:'Laut einer Umfrage fahren viele Kollegen mit dem Rad.', g:'Rad und Reise'},
 {id:'k6-065', de:'das Prozent', pl:'die Prozente', en:'percent', ex:'30 Prozent kommen mit dem Bus.', g:'Rad und Reise'}
],

grammar: [
 { id:'k6-g1', vid:{id:'Rl1f9qLfob4',t:'A2 Lesson 16: Indirekte Fragesätze, ob',min:11}, easy:'A polite way to ask: start with <b>Können Sie mir sagen, …</b> / <b>Wissen Sie, …</b> and then add the question with the <b>verb at the end</b>. W-question: Wo <b>ist</b> der Bahnhof? → Können Sie mir sagen, <b>wo</b> der Bahnhof <b>ist</b>? Yes/no question: <b>Fährt</b> der Bus? → Wissen Sie, <b>ob</b> der Bus <b>fährt</b>? (ob = whether / if).', vids:[{"id": "WV4E71qaQaw", "t": "weil, dass, ob: subordinating conjunctions, A2 (English)", "c": "lingoni GERMAN"}, {"id": "5ahbDsOy178", "t": "Indirekte Fragen (in German, B1)", "c": "lingoni GERMAN"}], a1t:'W-questions and yes/no questions', a1:'<p><b>W-Fragen</b>: question word, then the verb in position 2. <b>Ja/Nein-Fragen</b>: the verb is in position 1.</p><table><tr><th>Fragewort</th><th>English</th><th>Beispiel</th></tr><tr><td>wo / wohin / woher</td><td>where / where to / where from</td><td>Wo ist die Haltestelle?</td></tr><tr><td>wann</td><td>when</td><td>Wann kommt der Bus?</td></tr><tr><td>wie / wie lange / wie viel</td><td>how / how long / how much</td><td>Wie lange dauert die Fahrt?</td></tr><tr><td>was / wer / welcher</td><td>what / who / which</td><td>Welche Linie fährt zum Bahnhof?</td></tr><tr><td>warum</td><td>why</td><td>Warum ist hier Stau?</td></tr></table><table><tr><th>Ja/Nein-Frage</th><th>Antwort</th></tr><tr><td><b>Fährt</b> der Bus zum Bahnhof?</td><td>Ja. / Nein.</td></tr><tr><td><b>Muss</b> ich umsteigen?</td><td>Ja, in Mannheim.</td></tr></table>', title:'Indirekte Fragen: Wissen Sie, wo …? Wissen Sie, ob …?', instr:'Mach aus der Frage eine indirekte Frage. Das Verb steht am Ende.',
   html:'<table><tr><th>Direkte Frage</th><th>Indirekte Frage (Verb am Ende)</th></tr>' +
   '<tr><td>Wo ist der Bahnhof?</td><td>Können Sie mir sagen, <b>wo</b> der Bahnhof <span class="vend">ist</span>?</td></tr>' +
   '<tr><td>Wann fährt der nächste Bus?</td><td>Wissen Sie, <b>wann</b> der nächste Bus <span class="vend">fährt</span>?</td></tr>' +
   '<tr><td>Wie komme ich zum Rathaus?</td><td>Können Sie mir sagen, <b>wie</b> ich zum Rathaus <span class="vend">komme</span>?</td></tr>' +
   '<tr><td><b>Fährt</b> der Bus zur Uni?</td><td>Wissen Sie, <b>ob</b> der Bus zur Uni <span class="vend">fährt</span>?</td></tr>' +
   '<tr><td><b>Muss</b> ich umsteigen?</td><td>Ich weiß nicht, <b>ob</b> ich umsteigen <span class="vend">muss</span>.</td></tr></table>' +
   '<p>Typical beginnings: <b>Können Sie mir sagen, …? Wissen Sie, …? Weißt du, …? Ich weiß nicht, … Ich frage mich, … Ich bin nicht sicher, …</b></p>' +
   '<div class="tip">W-question → keep the W-word. Yes/no question → use <b>ob</b>. Never „dass“ here! The question mark only stays when the whole sentence is a question (Wissen Sie, …?). After „Ich weiß nicht, …“ there is a full stop.</div>',
   items:[
    {t:'gap', q:'Wo ist die Haltestelle? → Können Sie mir sagen, wo die Haltestelle ___?', a:['ist'], e:'Indirect question: the verb goes to the end: …, wo die Haltestelle ist.', why:{'sind':'die Haltestelle is singular → ist.'}},
    {t:'gap', q:'Wann kommt der Zug? → Wissen Sie, wann der Zug ___?', a:['kommt'], e:'wann … the verb at the end: wann der Zug kommt.', why:{'kommen':'der Zug = er → kommt.'}},
    {t:'mc', q:'Fährt der Bus zum Flughafen? → Wissen Sie, ___ der Bus zum Flughafen fährt?', o:['dass','ob','wenn'], a:1, e:'A yes/no question becomes an indirect question with ob.'},
    {t:'mc', q:'Welcher Satz ist richtig?', o:['Weißt du, wo ist mein Schlüssel?','Weißt du, wo mein Schlüssel ist?','Weißt du, ob wo mein Schlüssel ist?'], a:1, e:'Indirect question → the verb (ist) goes to the end: wo mein Schlüssel ist.'},
    {t:'gap', q:'Muss ich umsteigen? → Ich weiß nicht, ob ich umsteigen ___.', a:['muss'], e:'ob → the verb goes to the end: ob ich umsteigen muss.', why:{'müssen':'ich → muss.', 'musst':'musst is for du. ich → muss.'}},
    {t:'mc', q:'Wie lange dauert die Fahrt? → Können Sie mir sagen, ___', o:['wie lange die Fahrt dauert?','wie lange dauert die Fahrt?','ob die Fahrt dauert?'], a:0, e:'The question word stays, the verb moves to the end: wie lange die Fahrt dauert.'},
    {t:'gap', q:'Kommt Leon heute? → Ich bin nicht sicher, ___ Leon heute kommt.', a:['ob'], e:'Yes/no question (Kommt Leon?) → ob.', why:{'dass':'You are not sure, it is a yes/no question → ob.', 'wenn':'wenn = if/when (a condition). For an indirect yes/no question use ob.', 'wann':'wann asks for a time. Kommt Leon? is a yes/no question → ob.'}},
    {t:'order', w:'Können Sie mir sagen, wann die nächste S-Bahn fährt?', e:'wann sends fährt to the end; the question mark stays because Können Sie …? is a question.'}
  ], more:[
    {t:'gap', q:'Wie viel kostet das Ticket? → Weißt du, wie viel das Ticket ___?', a:['kostet'], e:'wie viel … kostet at the end.', why:{'kosten':'das Ticket = es → kostet.'}},
    {t:'mc', q:'Ist hier ein Parkplatz frei? → Ich frage mich, ___ hier ein Parkplatz frei ist.', o:['ob','wo','dass'], a:0, e:'A yes/no question → ob.'},
    {t:'gap', q:'Wo steigen wir aus? → Weißt du, wo wir ___? (aussteigen)', a:['aussteigen'], e:'A separable verb at the end of an indirect question is one word: aussteigen.', why:{'steigen aus':'In an indirect question the separable verb is one word at the end: aussteigen.'}},
    {t:'order', w:'Ich weiß nicht, ob der Zug pünktlich ist', e:'ob → ist at the very end.'},
    {t:'gap', q:'Gestern ___ ich mit dem Fahrrad zur Arbeit gefahren. (Perfekt: haben oder sein?)', a:['bin'], e:'fahren is a movement → Perfekt with sein: ich bin gefahren.', why:{'habe':'fahren (from A to B) → sein: ich bin gefahren.'}},
    {t:'gap', q:'Wir ___ eine Stunde im Stau gestanden. (Perfekt)', a:['haben|sind'], e:'Standard German: haben gestanden. In Bavaria people also say: sind gestanden.'},
    {t:'gap', q:'Der Zug ___ heute zwanzig Minuten Verspätung. (haben, Präteritum)', a:['hatte'], e:'haben in the past: der Zug hatte Verspätung.', why:{'hat':'hat is present. Past → hatte.', 'war':'Verspätung goes with haben: der Zug hatte Verspätung.'}},
    {t:'order', pre:'Ich bin zu spät gekommen,', w:'weil der Bus nicht pünktlich war', e:'weil → the verb (war) goes to the very end.'}
  ]},
 { id:'k6-g2', vid:{id:'JsH6DAh0Pqw',t:'A1 Lesson 40: Wegbeschreibung (Directions)',min:9}, easy:'To describe a way, you need a few small words (prepositions). With <b>Akkusativ</b>: <b>durch</b> den Park (through), <b>über</b> die Brücke (across), die Straße <b>entlang</b> (along, comes after the noun!), <b>um</b> den See <b>herum</b> (around). With <b>Dativ</b>: <b>an</b> der Kirche <b>vorbei</b> (past), <b>bis zum / zur</b> Ampel (as far as), <b>gegenüber vom</b> Bahnhof (opposite).', vids:[{"id": "5fxhKb-dqBA", "t": "Asking for directions: nach dem Weg fragen", "c": "Learn German"}, {"id": "kC0tx8yCsm4", "t": "Asking for directions, formal (1 min)", "c": "lingoni GERMAN"}], a1t:'Wo? Wohin? Woher?', a1:'<p>Three different questions about place, and the words that answer them:</p><table><tr><th></th><th>Wo? (place, Dativ)</th><th>Wohin? (direction)</th><th>Woher? (origin, Dativ)</th></tr><tr><td>Stadt / Land</td><td>in München</td><td>nach München</td><td>aus München</td></tr><tr><td>Gebäude / Person</td><td>im Büro, bei Anil</td><td>ins Büro, zu Anil</td><td>aus dem Büro, von Anil</td></tr><tr><td>Platz</td><td>am Bahnhof</td><td>zum Bahnhof</td><td>vom Bahnhof</td></tr><tr><td>zu Hause</td><td>zu Hause</td><td>nach Hause</td><td>von zu Hause</td></tr></table><p><b>zu</b> + dem = <b>zum</b> (der, das), zu + der = <b>zur</b> (die). <b>an</b> + dem = <b>am</b>, <b>in</b> + dem = <b>im</b>, in + das = <b>ins</b>.</p>', title:'Den Weg beschreiben: durch, über, an … vorbei', instr:'Ergänze die Präposition oder den Artikel.',
   html:'<table><tr><th>Präposition</th><th>Kasus</th><th>Beispiel</th></tr>' +
   '<tr><td><b>durch</b> (through)</td><td>Akk.</td><td>Gehen Sie <b>durch den</b> Park.</td></tr>' +
   '<tr><td><b>über</b> (across, over)</td><td>Akk.</td><td>Fahren Sie <b>über die</b> Brücke.</td></tr>' +
   '<tr><td>… <b>entlang</b> (along)</td><td>Akk.</td><td>Gehen Sie <b>die</b> Hauptstraße <b>entlang</b>. Also correct, with Dativ: <b>am</b> Fluss <b>entlang</b>.</td></tr>' +
   '<tr><td><b>um</b> … <b>herum</b> (around)</td><td>Akk.</td><td>Wir fahren <b>um den</b> See <b>herum</b>.</td></tr>' +
   '<tr><td><b>an</b> … <b>vorbei</b> (past)</td><td>Dat.</td><td>Gehen Sie <b>am</b> Rathaus <b>vorbei</b>. (an dem)</td></tr>' +
   '<tr><td><b>bis zu</b> (as far as)</td><td>Dat.</td><td>Gehen Sie <b>bis zur</b> Ampel / <b>bis zum</b> Markt.</td></tr>' +
   '<tr><td><b>gegenüber</b> (opposite)</td><td>Dat.</td><td>Die Bank ist <b>gegenüber vom</b> Bahnhof / <b>gegenüber der</b> Post.</td></tr></table>' +
   '<p>A full description: Gehen Sie <b>geradeaus</b> <b>bis zur</b> Kreuzung. Dann <b>links</b> und <b>über die</b> Brücke. Gehen Sie <b>durch den</b> Park und <b>an der</b> Kirche <b>vorbei</b>. Die Haltestelle ist <b>gegenüber vom</b> Supermarkt.</p>' +
   '<div class="tip">Use the order: zuerst … dann … danach … am Ende. And use the imperative for strangers: <b>Gehen Sie</b> / <b>Fahren Sie</b>. For friends: <b>Geh</b> / <b>Fahr</b>.</div>',
   items:[
    {t:'gap', q:'Gehen Sie ___ den Park. (through)', a:['durch'], e:'durch + Akkusativ = through: durch den Park.', why:{'über':'über = over / across. Through a park → durch.', 'um':'um … herum = around. Through → durch.'}},
    {t:'gap', q:'Fahren Sie ___ die Brücke. (across)', a:['über'], e:'über + Akkusativ = across: über die Brücke.', why:{'durch':'You cross a bridge → über.'}},
    {t:'mc', q:'Gehen Sie ___ Rathaus vorbei.', o:['am','an das','um das'], a:0, e:'an … vorbei + Dativ: an dem = am Rathaus vorbei.'},
    {t:'mc', q:'Gehen Sie immer geradeaus bis ___ Ampel.', o:['zum','zur','zu die'], a:1, e:'bis zu + Dativ; die Ampel → zu der = zur.'},
    {t:'mc', q:'Fahren Sie die Donau ___.', o:['entlang','vorbei','durch'], a:0, e:'Along a river: die Donau entlang (entlang comes after the noun).'},
    {t:'gap', q:'Die Apotheke ist gegenüber ___ Bahnhof. (von + dem)', a:['vom|von dem|dem'], e:'gegenüber von + Dativ: von dem = vom Bahnhof. (gegenüber dem Bahnhof is also correct.)', why:{'von':'der Bahnhof is masculine: von dem = vom.', 'von der':'der Bahnhof is masculine: von dem = vom.'}},
    {t:'mc', q:'Wir sind ___ den See herumgefahren.', o:['um','durch','an'], a:0, e:'um … herum + Akkusativ = around: um den See herum.'},
    {t:'order', w:'Gehen Sie durch den Park und dann über die Brücke', alt:['Gehen Sie über die Brücke und dann durch den Park'], e:'durch + Akkusativ (den Park), über + Akkusativ (die Brücke).'}
  ], more:[
    {t:'gap', q:'Geh an ___ Kirche vorbei. (die)', a:['der'], e:'an … vorbei + Dativ; die Kirche → an der Kirche vorbei.', why:{'die':'an … vorbei takes the Dativ: der Kirche.', 'dem':'die Kirche is feminine → der.'}},
    {t:'gap', q:'Wir fahren durch ___ Stadt. (die)', a:['die'], e:'durch + Akkusativ; die Stadt stays die.', why:{'der':'durch takes the Akkusativ: die Stadt.'}},
    {t:'mc', q:'Das Café ist ___ der Post.', o:['gegenüber','entlang','durch'], a:0, e:'gegenüber + Dativ = opposite: gegenüber der Post.'},
    {t:'gap', q:'Fahr bis ___ Kreisverkehr und dann rechts. (zu + dem)', a:['zum|zu dem'], e:'bis zu + Dativ: zu dem = zum Kreisverkehr.', why:{'zur':'der Kreisverkehr is masculine → zum.', 'zu':'Join zu + dem: zum.'}}
  ]}
],

hoeren: [
 { id:'k6-hb1', buch:{b:'KB', t:'1.56 bis 1.62', note:'Kapitel 6, Aufgabe 1c (6 Geräusche und Durchsagen) und Aufgabe 2'}, title:'Hören 1: Unterwegs in München', sit:'Zuerst hörst du sechs kurze Situationen: Durchsagen, Verkehrsfunk, ein Navi, ein Telefon. Dann kommt Leon endlich an.',
   items:[
    {t:'mc', q:'Situation 1: Was hört man?', o:['eine Durchsage in Bus oder Bahn','eine Nachricht am Telefon','den Wetterbericht'], a:0},
    {t:'tf', q:'Situation 2: Nach einem Unfall gibt es am Isartor Stau.', a:true},
    {t:'mc', q:'Situation 3: Am Max-Weber-Platz kann man umsteigen in …', o:['die Trambahn','den Bus','die S-Bahn'], a:0},
    {t:'tf', q:'Situation 4: Man kann Leon am Handy erreichen.', a:false, e:'Die Nummer ist im Moment nicht erreichbar.'},
    {t:'mc', q:'Situation 5: Was sagt das Navi?', o:['In 200 Metern rechts abbiegen.','Links abbiegen.','Immer geradeaus.'], a:0},
    {t:'mc', q:'Aufgabe 2: Warum kommt Leon zu spät?', o:['Es war viel Verkehr, und am Isartor war Stau.','Er hat verschlafen.','Die U-Bahn hatte Verspätung.'], a:0},
    {t:'mc', q:'Wo hat Leon sein Auto geparkt?', o:['im Parkhaus','auf der Straße','vor dem Kino'], a:0},
    {t:'tf', q:'Die Person, die auf Leon wartet, hatte mit der U-Bahn auch Verspätung.', a:false, e:'Keine Verspätung, und die Straßenbahn ist auch gleich gekommen.'}
   ]},
 { id:'k6-hb2', buch:{b:'KB', t:'1.65', note:'Kapitel 6, Aufgabe 13d und e (Radio-Interview)'}, title:'Hören 2: Mit dem Fahrrad an die Wolga', sit:'Ein Radio-Interview mit dem Schriftsteller Christoph Brumme. Er fährt mit dem Fahrrad sehr weite Strecken.',
   items:[
    {t:'mc', q:'Wohin fährt Christoph Brumme mit dem Fahrrad?', o:['von Berlin nach Saratov an der Wolga','von Berlin nach Moskau','von Berlin ans Nordkap'], a:0},
    {t:'mc', q:'Wie oft hat er die Tour schon gemacht?', o:['zweimal','fünfmal','zehnmal'], a:1},
    {t:'tf', q:'Zuerst wollte er zu Fuß gehen.', a:true},
    {t:'mc', q:'Warum nimmt er ein E-Book mit?', o:['Es ist nicht so schwer wie Bücher.','Es ist billiger.','Er liest nur E-Books.'], a:0},
    {t:'mc', q:'Wie viele Kilometer fährt er ungefähr pro Tag?', o:['40','140','340'], a:1},
    {t:'mc', q:'Wo schläft er normalerweise?', o:['im Hotel','im Zelt im Wald','bei Freunden'], a:1},
    {t:'mc', q:'Was findet er auf der Tour am schönsten?', o:['den Kontakt mit den Menschen','das schnelle Fahren','die großen Städte'], a:0}
   ]},
 { id:'k6-hb3', opt:true, buch:{b:'AB', t:'1.45 bis 1.49', note:'Übung 2 (2 Telefonate) und Übung 3 (3 Personen)'}, title:'Hören 3: Zu spät! Und wie kommst du zur Arbeit?', sit:'Zwei Leute kommen zu spät und rufen an. Dann sagen drei Personen, wie sie zur Arbeit fahren.',
   items:[
    {t:'mc', q:'Telefonat 1: Warum ist Maria zu spät?', o:['Der Bus ist zu spät gekommen.','Sie stand im Stau.','Sie hat den Zug verpasst.'], a:0},
    {t:'tf', q:'Telefonat 1: Die andere Person soll schon die Kinokarten kaufen.', a:true},
    {t:'mc', q:'Telefonat 2: Warum ist Tom so spät?', o:['Er ist durch die Stadt gefahren, und überall war Stau.','Sein Auto war kaputt.','Er hat die Haltestelle nicht gefunden.'], a:0},
    {t:'mc', q:'Person 1 fährt mit der S-Bahn. Was ist der Nachteil?', o:['Die Fahrkarten sind teuer, und morgens muss sie oft stehen.','Sie steht oft im Stau.','Es ist gefährlich.'], a:0},
    {t:'tf', q:'Person 2: Bei Regen und Schnee ist Radfahren ein bisschen gefährlich.', a:true},
    {t:'mc', q:'Person 3 fährt mit dem Auto. Was ist stressig?', o:['der Stau und die vielen roten Ampeln','das Warten an der Haltestelle','die Musik im Radio'], a:0}
   ]},
 { id:'k6-hb4', opt:true, buch:{b:'AB', t:'1.56 bis 1.61', note:'Plattform 2, Hören, Aufgabe 3 (Beispiel + 5 Radioansagen)'}, title:'Prüfung üben: Radioansagen', sit:'Wie im Goethe-Zertifikat A2, Hören: Du hörst kurze Ansagen im Radio. Wähle die richtige Antwort.',
   items:[
    {t:'mc', q:'Ansage 1: Wo gibt es nach einem Unfall Stau?', o:['auf der A9 bei Dessau','auf der A7 bei Füssen','auf der A2'], a:0},
    {t:'mc', q:'Ansage 2: Wie wird das Wetter morgen Vormittag?', o:['sonnig','regnerisch','neblig'], a:0},
    {t:'mc', q:'Ansage 3: Wo soll man auf der Messe parken?', o:['am Eingang Ost','am Eingang West','am Eingang Nord'], a:2},
    {t:'mc', q:'Ansage 4: Was kann man im Gewinnspiel gewinnen?', o:['einen Reiseführer','eine CD','eine Reise'], a:0},
    {t:'mc', q:'Ansage 5: Wann stellt das Radio neue Kinofilme vor?', o:['um 16.30 Uhr','um 16.45 Uhr','um 17.05 Uhr'], a:1}
   ]}
],
diktat: { id:'k6-dik', s:[
 'Können Sie mir sagen, wo die Haltestelle ist?',
 'Ich weiß nicht, ob der Bus heute fährt.',
 'Gehen Sie durch den Park und über die Brücke.',
 'Am Rathaus gehen Sie links.',
 'Wegen eines Unfalls gibt es einen langen Stau.',
 'Ich fahre jeden Tag mit dem Fahrrad zur Uni.'
]},

lesen: [
 { id:'k6-l1', title:'Lesen 1: Wie kommen Sie zur Arbeit?', kind:'Zeitungsartikel · Ingolstädter Wochenblatt', instr:'Lies den Artikel. Richtig oder falsch? Oder wähle die richtige Antwort.',
   text:'Wie kommen die Mitarbeiter einer großen Firma in Ingolstadt jeden Morgen zur Arbeit? Das wollte unsere Zeitung wissen. Bei einer Umfrage unter 400 Mitarbeiterinnen und Mitarbeitern kam heraus: 45 Prozent fahren mit dem Auto, 30 Prozent mit dem Fahrrad, 20 Prozent mit Bus und Bahn und nur 5 Prozent gehen zu Fuß. Wir haben drei von ihnen gefragt.\n\nFrau Berger (58) arbeitet in der Personalabteilung und wohnt 25 Kilometer von der Firma entfernt. „Mit dem Bus brauche ich über eine Stunde, weil ich zweimal umsteigen muss. Mit dem Auto sind es 30 Minuten, wenn kein Stau ist. Aber ich überlege, ob ich mir ein E-Bike kaufe. Die Firma bezahlt einen Teil.“\n\nRavi (24) pendelt jeden Tag von München. „Ich fahre mit dem Regionalzug, das dauert ungefähr eine Stunde. Mit dem Deutschlandticket ist das nicht so teuer. Im Zug lese ich oder ich lerne Deutsch. Nur wenn der Zug Verspätung hat, ärgere ich mich.“\n\nMira (26) wohnt in der Altstadt. „Ich fahre mit dem Fahrrad, das sind nur zehn Minuten, am Fluss entlang und über die Brücke. Ich weiß nicht, warum so viele Kollegen mit dem Auto kommen. Sie stehen im Stau und suchen dann noch einen Parkplatz!“',
   gloss:[['die Umfrage','survey'],['herauskommen','to turn out (as a result)'],['entfernt','away (distance)'],['überlegen','to think about, consider'],['der Teil','part']],
   items:[
    {t:'mc', q:'Welches Verkehrsmittel benutzen die meisten Kollegen?', o:['das Auto','das Fahrrad','Bus und Bahn'], a:0},
    {t:'mc', q:'Wie viel Prozent gehen zu Fuß?', o:['5 Prozent','20 Prozent','30 Prozent'], a:0},
    {t:'tf', q:'Mit dem Bus ist Frau Berger schneller als mit dem Auto.', a:false, e:'Mit dem Bus braucht sie über eine Stunde, mit dem Auto 30 Minuten.'},
    {t:'tf', q:'Frau Berger möchte vielleicht ein E-Bike kaufen.', a:true},
    {t:'mc', q:'Was macht Ravi im Zug?', o:['Er schläft.','Er liest oder lernt Deutsch.','Er arbeitet am Laptop.'], a:1},
    {t:'mc', q:'Wie kommt Mira zur Arbeit?', o:['durch die Stadt mit dem Bus','am Fluss entlang mit dem Fahrrad','zu Fuß über den Marktplatz'], a:1},
    {t:'tf', q:'Mira versteht gut, warum ihre Kollegen mit dem Auto fahren.', a:false, e:'„Ich weiß nicht, warum so viele Kollegen mit dem Auto kommen.“'}
   ]},
 { id:'k6-l2', title:'Lesen 2: Der Weg zu Anils Party', kind:'Nachricht · WhatsApp', instr:'Lies Anils Wegbeschreibung. Wähle die richtige Antwort.',
   text:'Hi Jenisha, hi Sushil! Toll, dass ihr am Samstag zu meiner Party kommt! Hier der Weg vom Bahnhof zu mir. Ihr könnt den Bus Nummer 11 nehmen, aber zu Fuß sind es nur 15 Minuten, und der Weg ist schön.\n\nGeht aus dem Bahnhof raus und dann immer geradeaus, die Bahnhofstraße entlang bis zum Fluss. Geht über die Brücke und dann gleich links. Jetzt geht ihr durch einen kleinen Park. Am Ende vom Park seht ihr eine große Kirche. Geht an der Kirche vorbei und dann die zweite Straße rechts, das ist die Lindenstraße. Mein Haus ist die Nummer 8, gegenüber von der Bäckerei. Klingelt bei „Sharma“, ich wohne im dritten Stock.\n\nWenn ihr euch verlauft, ruft mich einfach an! Bis Samstag!',
   gloss:[['raus','out'],['der Fluss','river'],['klingeln','to ring the bell'],['der Stock','floor (of a building)'],['sich verlaufen','to get lost (on foot)']],
   items:[
    {t:'mc', q:'Wie kommen Jenisha und Sushil am besten zu Anil?', o:['Nur mit dem Taxi.','Mit dem Bus Nummer 11 oder zu Fuß.','Nur mit dem Fahrrad.'], a:1},
    {t:'mc', q:'Was kommt zuerst?', o:['der Park','die Brücke','die Kirche'], a:1},
    {t:'mc', q:'Wo ist der Park?', o:['vor der Brücke','gleich links nach der Brücke','hinter Anils Haus'], a:1},
    {t:'tf', q:'Man geht durch die Kirche.', a:false, e:'Man geht an der Kirche vorbei.'},
    {t:'mc', q:'Was ist gegenüber von Anils Haus?', o:['eine Bäckerei','eine Kirche','ein Park'], a:0},
    {t:'tf', q:'Anil wohnt im Erdgeschoss.', a:false, e:'Im dritten Stock.'}
   ]}
],

schreiben: [
 { id:'k6-w1', chk:[['^\\s*(Hallo|Liebe|Lieber|Hi)\\b','m',1,'Greeting (Hallo …,)'],['(geradeaus|links|rechts)','gi',2,'Directions: geradeaus / links / rechts'],['\\b(durch|über|vorbei|entlang|gegenüber|bis zum|bis zur)\\b','gi',2,'Two route prepositions (durch, über, an … vorbei …)'],['(Grüße|Gruß|Bis bald|Bis Samstag)','i',1,'Closing']], title:'Schreiben 1: Der Weg zu mir', min:40,
   task:'Eine Freundin besucht dich zum ersten Mal. Sie kommt mit dem Zug. Schreib ihr eine Nachricht mit dem Weg vom Bahnhof zu deiner Wohnung (40 bis 70 Wörter).',
   points:['Mit welchem Verkehrsmittel kann sie fahren? (Bus, zu Fuß …)','Wie ist der Weg? (geradeaus, links, rechts)','Was sieht sie unterwegs? (durch, über, an … vorbei)','Wo genau wohnst du? (gegenüber …, Stock, Klingel)'],
   phrases:['Hallo …,','vom Bahnhof kannst du den Bus Nummer … nehmen.','Zu Fuß sind es … Minuten.','Geh immer geradeaus bis zur …','Geh über die Brücke / durch den Park.','Geh an … vorbei.','Mein Haus ist gegenüber von …','Bis bald!'],
   model:'Hallo Mira,\nich freue mich, dass du kommst! Vom Bahnhof kannst du den Bus Nummer 11 nehmen, aber zu Fuß sind es nur 15 Minuten. Geh die Bahnhofstraße entlang bis zum Fluss und dann über die Brücke. Danach geh links durch den Park und an der Kirche vorbei. Dann die zweite Straße rechts. Ich wohne in der Lindenstraße 8, gegenüber von der Bäckerei, im dritten Stock.\nBis Samstag!\nJenisha' },
 { id:'k6-w2', opt:true, chk:[['(Auto|Bus|Bahn|Fahrrad|Rad|zu Fuß)','i',2,'Means of transport'],['\\b(weil|denn)\\b','i',1,'A reason (weil / denn)'],['(weiß (noch )?nicht|frage mich|nicht sicher)','i',1,'An indirect question (Ich weiß nicht, ob …)'],['(finde|Meinung|glaube)','i',1,'Your opinion']], title:'Schreiben 2: Mein Weg zur Uni', min:50,
   task:'Im Forum deiner Uni geht es um das Thema „Auto, Bahn oder Fahrrad?“. Schreib einen Beitrag (50 bis 70 Wörter).',
   points:['Wie kommst du zur Uni oder zur Arbeit? Wie lange brauchst du?','Was ist gut, was ist schlecht an deinem Verkehrsmittel?','Was weißt du noch nicht? (Ich weiß nicht, ob … / Ich frage mich, wie …)','Was ist deine Meinung: Welches Verkehrsmittel ist am besten in der Stadt?'],
   phrases:['Ich fahre jeden Tag mit … zur Uni.','Ich brauche ungefähr … Minuten.','Ein Vorteil ist, dass …','Leider …','Ich weiß noch nicht, ob …','Ich frage mich, warum …','Ich finde, in der Stadt ist … am besten, weil …'],
   model:'Ich fahre jeden Tag mit dem Fahrrad zur Uni. Ich brauche ungefähr zwölf Minuten, und der Weg geht an der Donau entlang. Ein Vorteil ist, dass das Fahrrad nichts kostet. Leider ist es im Winter kalt und manchmal gefährlich. Ich weiß noch nicht, ob ich im Januar lieber den Bus nehme. Ich finde, in der Stadt ist das Fahrrad am besten, weil man nie im Stau steht.' }
],

sprechen: [
 { id:'k6-s1', t:'shadow', title:'Nachsprechen: Unterwegs', lines:[
   'Entschuldigung, können Sie mir sagen, wo der Bahnhof ist?',
   'Wissen Sie, ob dieser Bus zur Uni fährt?',
   'Gehen Sie geradeaus und dann links.',
   'Gehen Sie über die Brücke und durch den Park.',
   'Die Haltestelle ist gegenüber vom Supermarkt.',
   'Ich stehe schon wieder im Stau!',
   'Ich bin nicht sicher, ob wir hier aussteigen müssen.',
   'Vielen Dank für Ihre Hilfe!' ]},
 { id:'k6-s2', opt:true, t:'cards', title:'Partner-Spiel: Fragen zum Verkehr', sit:'Wie Goethe A2, Sprechen Teil 1: Zieh eine Karte, frag deinen Partner, er oder sie antwortet. Dann tauscht ihr.', theme:'Thema: Verkehr und Wege',
   words:['Auto?','Fahrrad?','Führerschein?','Stau?','Bus?','zu Fuß?','Ticket?','Weg zur Uni?','Reise?','pünktlich?','Navi?','Urlaub?'],
   model:[['Hast du einen Führerschein?','Nein, noch nicht. In Nepal bin ich Motorrad gefahren, aber hier fahre ich Fahrrad.'],['Wie kommst du zur Uni?','Mit dem Bus, das dauert ungefähr zwanzig Minuten.'],['Bist du immer pünktlich?','Meistens. Aber wenn der Bus Verspätung hat, komme ich zu spät.'],['Benutzt du ein Navi?','Ja, auch zu Fuß. Ohne Navi verlaufe ich mich immer.']] },
 { id:'k6-s3', t:'role', title:'Rollenspiel: Nach dem Weg fragen', sit:'Person A ist neu in der Stadt und sucht die Post (oder die Bank, das Rathaus …). Person B kennt den Weg. Benutzt eine Karte oder zeichnet zusammen einen kleinen Plan.',
   a:{ who:'Fremde/r in der Stadt', tasks:['Sprich B höflich an (Entschuldigung, …).','Frag indirekt nach dem Weg (Können Sie mir sagen, wo …?).','Frag, ob es weit ist oder ob ein Bus fährt.','Wiederhole den Weg kurz und bedanke dich.'] },
   b:{ who:'Einwohner/in', tasks:['Erkläre den Weg (geradeaus, links, rechts).','Benutze mindestens zwei Präpositionen (durch, über, an … vorbei).','Sag, wie lange man braucht.','Wenn du etwas nicht sicher weißt: Ich bin nicht sicher, ob …'] },
   phrases:['Entschuldigung, können Sie mir helfen?','Können Sie mir sagen, wo die Post ist?','Wissen Sie, ob hier ein Bus fährt?','Gehen Sie geradeaus bis zur Ampel.','Dann über die Brücke und am Rathaus vorbei.','Das sind ungefähr zehn Minuten zu Fuß.','Ich bin nicht sicher, ob …','Also: geradeaus, dann … Vielen Dank!'],
   model:[{s:'A', t:'Entschuldigung, können Sie mir sagen, wo die Post ist?'},{s:'B', t:'Ja, gern. Gehen Sie hier geradeaus bis zur Ampel. Dann links und über die Brücke.'},{s:'A', t:'Ist das weit? Wissen Sie, ob ein Bus fährt?'},{s:'B', t:'Ich bin nicht sicher, ob der Bus heute fährt. Aber zu Fuß sind es nur zehn Minuten.'},{s:'A', t:'Gut, dann gehe ich zu Fuß. Und nach der Brücke?'},{s:'B', t:'Gehen Sie durch den Park und am Rathaus vorbei. Die Post ist gegenüber vom Rathaus.'},{s:'A', t:'Also: geradeaus, links, über die Brücke, durch den Park. Vielen Dank!'}] },
 { id:'k6-s4', opt:true, t:'talk', title:'Monolog: Mein Weg zur Uni oder zur Arbeit', sit:'Wie Goethe A2, Sprechen Teil 2: Erzähl deinem Partner, wie du jeden Tag zur Uni oder zur Arbeit kommst (1 bis 2 Minuten).',
   points:['Wie kommst du zur Uni oder zur Arbeit? Wie lange dauert es?','Wie ist der Weg? Was siehst du unterwegs?','Was ist gut, was ist schlecht?','Was hast du schon erlebt? (Stau, Verspätung …)','Wie war es in deiner Heimat?'],
   model:'Ich fahre jeden Morgen mit dem Bus zur Uni. Die Haltestelle ist direkt vor meinem Haus, und die Fahrt dauert ungefähr fünfzehn Minuten. Der Bus fährt über die Donau und am Theater vorbei. Gut ist, dass ich im Bus Vokabeln lernen kann. Schlecht ist, dass der Bus morgens sehr voll ist. Letzte Woche hatte er wegen einer Baustelle zwanzig Minuten Verspätung, und ich bin zu spät in die Vorlesung gekommen. In Kathmandu war es noch schlimmer: Dort gibt es jeden Tag Stau, und man fährt meistens mit dem Motorrad.' }
],

aussprache: { id:'k6-aus', title:'Lange Wörter',
  html:'<p>German loves long words, especially compound nouns (Komposita): <b>Navigations</b> + <b>gerät</b> = Navigationsgerät. Three rules help:</p><p>1. The <b>stress</b> is usually on the <b>first part</b>: <b>KIN</b>derspielplatz, <b>WOH</b>nungsschlüssel.<br>2. The <b>article</b> comes from the <b>last part</b>: der Platz → <b>der</b> Kinderspielplatz, die Stelle → <b>die</b> Haltestelle.<br>3. Practise <b>from the back</b>: Platz → Spielplatz → Kinderspielplatz. Then the long word feels easy.</p><div class="tip">Listen to Kursbuch track 1.64 and say each word after the speaker. Clap the parts: Wohnungs | schlüssel. A small „s“ often glues the parts together: Wohnung<b>s</b>schlüssel, Verkehr<b>s</b>mittel.</div>',
  groups:[ {label:'Lange Wörter', words:['Navigationsgerät','Kinderspielplatz','Verkehrsmittel','Wohnungsschlüssel','Stadtbesichtigung','Sehenswürdigkeit','Wegbeschreibung','Haltestelle']},
           {label:'Schwierige Laute', words:['Straßenbahn','Führerschein','Kreuzung','geradeaus','Brücke','Ampel','pünktlich','Verspätung']} ],
  tongue:'Am Hauptbahnhof hält heute höchstens halbstündlich ein historischer Straßenbahnzug.',
  instr:'Welcher Artikel passt? Der letzte Teil vom Wort entscheidet. Sag das Wort dann laut.',
  items:[
   {t:'mc', q:'___ Fahrkartenautomat (der Automat)', o:['der','die','das'], a:0},
   {t:'mc', q:'___ Bushaltestelle', o:['der','die','das'], a:1},
   {t:'mc', q:'___ Verkehrsmittel', o:['der','die','das'], a:2},
   {t:'mc', q:'___ Wohnungsschlüssel', o:['der','die','das'], a:0},
   {t:'mc', q:'___ Stadtbesichtigung', o:['der','die','das'], a:1},
   {t:'mc', q:'___ Navigationsgerät', o:['der','die','das'], a:2},
   {t:'tf', q:'Bei „Kinderspielplatz“ liegt der Akzent auf „Kin-“.', a:true},
   {t:'tf', q:'Das Wort „Haltestelle“ ist maskulin, weil „halten“ am Anfang steht.', a:false, e:'Der letzte Teil entscheidet: die Stelle → die Haltestelle.'}
  ]},

test: { id:'k6-test', items:[
 {t:'mc', q:'Wo wartet man auf den Bus?', o:['an der Haltestelle','im Parkhaus','an der Kreuzung'], a:0, e:'You wait for the bus at the stop: an der Haltestelle.'},
 {t:'gap', q:'Ich muss am Hauptbahnhof ___. Dann nehme ich die U-Bahn. (to change)', a:['umsteigen'], e:'Change to the U-Bahn → umsteigen (the infinitive after muss).'},
 {t:'mc', q:'Welches Wort passt nicht?', o:['Straßenbahn','U-Bahn','Führerschein','S-Bahn'], a:2, e:'Straßenbahn, U-Bahn and S-Bahn are transport. der Führerschein = driving licence.'},
 {t:'gap', q:'Auf der Autobahn ist ein langer ___. Wir stehen seit einer Stunde. (traffic jam)', a:['Stau'], e:'der Stau = traffic jam.'},
 {t:'mc', q:'Die Ampel ist rot. Man muss …', o:['warten.','abbiegen.','tanken.'], a:0, e:'A red light → you have to wait.'},
 {t:'gap', q:'Wissen Sie, wo der Bahnhof ___? (sein)', a:['ist'], e:'Indirect question → ist at the end.', why:{'sind':'der Bahnhof → ist.'}},
 {t:'mc', q:'Kommt der Zug pünktlich? → Wissen Sie, ___ der Zug pünktlich kommt?', o:['ob','dass','wo'], a:0, e:'A yes/no question → ob.'},
 {t:'mc', q:'Welcher Satz ist richtig?', o:['Können Sie mir sagen, wann fährt der Bus?','Können Sie mir sagen, wann der Bus fährt?','Können Sie mir sagen, ob wann der Bus fährt?'], a:1, e:'Indirect question → the verb (fährt) goes to the end.'},
 {t:'gap', q:'Ich weiß nicht, ob ich hier ___ muss. (aussteigen)', a:['aussteigen'], e:'A separable verb before the modal at the end: aussteigen muss.', why:{'aus':'The whole verb goes before muss: aussteigen muss.', 'steige aus':'In an ob-part: aussteigen muss at the end.'}},
 {t:'order', w:'Weißt du, wie lange die Fahrt dauert?', e:'wie lange … dauert at the end.'},
 {t:'gap', q:'Gehen Sie ___ den Park. (through)', a:['durch'], e:'through → durch + Akkusativ.', why:{'über':'Through a park → durch.'}},
 {t:'gap', q:'Fahren Sie ___ die Brücke. (across)', a:['über'], e:'across → über + Akkusativ.', why:{'durch':'Across a bridge → über.'}},
 {t:'mc', q:'Gehen Sie ___ Kirche vorbei.', o:['an der','an die','durch die'], a:0, e:'an … vorbei + Dativ; die Kirche → an der Kirche vorbei.'},
 {t:'mc', q:'Gehen Sie bis ___ Kreuzung.', o:['zum','zur','zu den'], a:1, e:'bis zu + Dativ; die Kreuzung → zu der = zur.'},
 {t:'gap', q:'Die Bank ist gegenüber ___ Bahnhof. (von + dem)', a:['vom|von dem|dem'], e:'gegenüber von + Dativ: von dem = vom Bahnhof.', why:{'von':'der Bahnhof is masculine: von dem = vom.'}},
 {t:'mc', q:'Gehen Sie die Hauptstraße ___.', o:['entlang','durch','vorbei'], a:0, e:'die Straße entlang = along the street.'},
 {t:'mc', q:'Welcher Artikel? ___ Kinderspielplatz', o:['der','die','das'], a:0, e:'In a compound the last word decides: der Spielplatz → der Kinderspielplatz.'},
 {t:'tf', q:'Mit dem Deutschlandticket kann man in ganz Deutschland Bus und Regionalzug fahren.', a:true, e:'The Deutschlandticket covers local buses, trams and regional trains in all of Germany (not ICE).'},
 {t:'mc', q:'Was ist ein „Jobrad“?', o:['ein Fahrrad über die Firma','ein Auto für die Arbeit','ein Ticket für den Bus'], a:0, e:'A Jobrad is a bike that you lease through your employer.'},
 {t:'order', w:'Ich fahre jeden Tag mit dem Fahrrad zur Arbeit', alt:['Ich fahre mit dem Fahrrad jeden Tag zur Arbeit'], e:'Usual order: time (jeden Tag), manner (mit dem Fahrrad), place (zur Arbeit).'}
]}
};

/* Book audio: track numbers from Klett's official transcript downloads (Netzwerk A2.1, CD 1) */
window.KAP[6].buch = [
  { b: 'KB', t: '1.56', note: 'Aufgabe 1c, Situation 1' }, { b: 'KB', t: '1.57', note: 'Aufgabe 1c, Situation 2' }, { b: 'KB', t: '1.58', note: 'Aufgabe 1c, Situation 3' },
  { b: 'KB', t: '1.59', note: 'Aufgabe 1c, Situation 4' }, { b: 'KB', t: '1.60', note: 'Aufgabe 1c, Situation 5' }, { b: 'KB', t: '1.61', note: 'Aufgabe 1c, Situation 6' },
  { b: 'KB', t: '1.62', note: 'Aufgabe 2' }, { b: 'KB', t: '1.63', note: 'Gut gesagt: Sie sind ungeduldig.' },
  { b: 'KB', t: '1.64', note: 'Aufgabe 9a (Aussprache: lange Wörter)' }, { b: 'KB', t: '1.65', note: 'Aufgabe 13d und e (Interview)' },
  { b: 'KB', t: '1.66 bis 1.69', note: 'Plattform 2: Feste in D-A-CH (4 Szenen)' },
  { b: 'AB', t: '1.45', note: 'Übung 2, Telefonat 1' }, { b: 'AB', t: '1.46', note: 'Übung 2, Telefonat 2' },
  { b: 'AB', t: '1.47', note: 'Übung 3, Person 1' }, { b: 'AB', t: '1.48', note: 'Übung 3, Person 2' }, { b: 'AB', t: '1.49', note: 'Übung 3, Person 3' },
  { b: 'AB', t: '1.50', note: 'Übung 7a' }, { b: 'AB', t: '1.51', note: 'Übung 8a' }, { b: 'AB', t: '1.52', note: 'Übung 9a (Aussprache)' }, { b: 'AB', t: '1.53', note: 'Übung 12a' },
  { b: 'AB', t: '1.54', note: 'Übung 13b (Interview)' },
  { b: 'AB', t: '1.55', note: 'Plattform 2, Hören, Aufgabe 2a' }, { b: 'AB', t: '1.56 bis 1.61', note: 'Plattform 2, Hören, Aufgabe 3' }
];

/* Extra real-voice videos: DW "Nicos Weg" A2 (free, YouTube). Exercises + transcript on DW. */
window.KAP[6].dw = [
  { id: 'rTgkeG4IJJw', t: 'Nicos Weg A2, Folge 17: Unterwegs', l: 'https://learngerman.dw.com/en/unterwegs/l-38217733' },
  { id: 'qqxSuoX0gzw', t: 'Nicos Weg A2, Folge 20: Der Ticketautomat', l: 'https://learngerman.dw.com/en/der-ticketautomat/l-38214793' },
  { id: 'T3CrZNcK51w', t: 'Nicos Weg A2, Folge 54: Eine Stadtbesichtigung', l: 'https://learngerman.dw.com/en/eine-stadtbesichtigung/l-38232941' }
];

/* Core words: the must-know A2 words of this chapter. The rest is optional. */
window.KAP[6].core = ['k6-001','k6-002','k6-003','k6-005','k6-006','k6-009','k6-010','k6-011','k6-013','k6-016',
  'k6-018','k6-019','k6-020','k6-021','k6-022','k6-023','k6-024','k6-025','k6-026','k6-029','k6-032',
  'k6-034','k6-036','k6-037','k6-038','k6-039','k6-040','k6-041','k6-042','k6-043','k6-045','k6-046','k6-050','k6-052','k6-053',
  'k6-054','k6-059','k6-062'];
