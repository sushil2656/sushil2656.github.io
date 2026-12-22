/* Listening made easier: the words to know before each book track, videos with real actors for Kapitel 7 to 12,
   and direct links where Klett offers a track or a transcript openly on its own pages. */
{
  const W = {
    'k1-hb1': 'der Teilnehmer=participant|sich vorstellen=to introduce oneself|die Großmutter=grandmother|der Techniker=technician|die Mikrowelle=microwave|grillen=to barbecue',
    'k1-hb2': 'der Moderator=presenter|das Schiff=ship|der Anfang=beginning|schwer=difficult|die Natur=nature|Ski fahren=to ski',
    'k1-hb3': 'warten=to wait|absagen=to cancel|der Unfall=accident|vielleicht=maybe|der Mittwoch=Wednesday|falsch=wrong',
    'k2-hb1': 'das Klassentreffen=class reunion|die Kunst=art|das Studium=university studies|aufhören=to stop, to quit|der Altenpfleger=carer for the elderly|der Studienplatz=place at university',
    'k2-hb2': 'unterwegs=travelling, on the way|der Mitbewohner=flatmate|die Tasse=cup|der Kühlschrank=fridge|das Regal=shelf|die Uhr=clock',
    'k3-hb1': 'die Umfrage=survey|die Zeitung=newspaper|das Büro=office|herunterladen=to download|der Fernseher=TV set|selten=rarely',
    'k3-hb2': 'das Gerät=device|wichtig=important|die Spielekonsole=games console|die Hausaufgabe=homework|der Enkel=grandchild|genauso … wie=just as … as',
    'k3-hb3': 'der Fotograf=photographer|die Landschaft=landscape|das Licht=light|zu spät=too late|die Freizeit=free time|am häufigsten=most often',
    'k3-hb4': 'die Nachricht=message|mitbringen=to bring along|der Termin=appointment|der Kunde=customer|sich treffen=to meet|kosten=to cost',
    'k4-hb1': 'vorbereiten=to prepare|der Storch=stork (it “brings” babies)|das Papier=paper|die Schultüte=cone of sweets for the first school day|die Firma=company|die Geschäftsleitung=management',
    'k4-hb2': 'regnen=to rain|erkältet=having a cold|die Halsschmerzen=sore throat|die Sonne=sun|segeln=to sail|der Hafen=harbour',
    'k4-hb3': 'die Einladung=invitation|der Anrufbeantworter=answering machine|mitbringen=to bring along|erst=only, not before|krank=ill|bleiben=to stay',
    'k4-hb4': 'die Neuigkeit=news|gewinnen=to win|die Reise=trip|das Los=lottery ticket|bezahlen=to pay|bleiben=to stay',
    'k5-hb1': 'der Schalter=ticket desk|das Gleis=platform|umsteigen=to change trains|die Hinfahrt=outward journey|das Abteil=compartment|der Gang=aisle',
    'k5-hb2': 'das Rechnungsprogramm=billing software|der Drucker=printer|die Telefonnummer=phone number|der Kollege=colleague|höflich=polite|vorbeikommen=to come by',
    'k5-hb3': 'der Feierabend=end of the working day|müde=tired|das Theaterstück=play|der Spaziergang=walk|die Altstadt=old town|vorschlagen=to suggest',
    'k5-hb4': 'die Durchwahl=extension number|zurückrufen=to call back|erreichen=to reach|ab=from … on|bis=until|der Nachmittag=afternoon',
    'k6-hb1': 'die Durchsage=announcement|der Unfall=accident|der Stau=traffic jam|umsteigen=to change|abbiegen=to turn|das Parkhaus=multi-storey car park',
    'k6-hb2': 'der Schriftsteller=writer|die Strecke=route, distance|zu Fuß=on foot|schwer=heavy|das Zelt=tent|der Kontakt=contact',
    'k6-hb3': 'verpassen=to miss (a train)|überall=everywhere|der Nachteil=disadvantage|stehen=to stand|der Schnee=snow|die Ampel=traffic light',
    'k6-hb4': 'die Ansage=announcement|das Wetter=weather|neblig=foggy|die Messe=trade fair|das Gewinnspiel=prize competition|der Reiseführer=travel guide',
    'k7-hb1': 'der Vater=father|dauern=to take (time)|beruflich=for work|die Aussprache=pronunciation|der Garten=garden|kaputtgehen=to break, here: to die',
    'k7-hb2': 'die Prüfung=exam|schlafen=to sleep|schriftlich=written|mündlich=oral|verpassen=to miss|fehlen=to be missing',
    'k7-hb3': 'verlieren=to lose|die Handtasche=handbag|der Kurs=course|die Tochter=daughter|enden=to end|der Anfänger=beginner',
    'k7-hb4': 'unterrichten=to teach|verdienen=to earn|das Gehalt=salary|die Stelle=job|der Flugbegleiter=flight attendant|unregelmäßig=irregular',
    'k8-hb1': 'der Sportschuh=trainer|die Halle=sports hall|der Helm=helmet|anfangen=to start|frei=free|der Rücken=back',
    'k8-hb2': 'sportlich=sporty|vorschlagen=to suggest|der Klettergarten=climbing park|die Radtour=bike tour|zuerst=first|am Ende=in the end',
    'k8-hb3': 'ausfallen=to be cancelled|absagen=to cancel|der Chef=boss|der Vormittag=morning|der See=lake|geschlossen=closed',
    'k8-hb4': 'das Rad=bike|die Arbeit=work|joggen=to jog|das Schwimmbad=swimming pool|der Spaß=fun|anstrengend=tiring',
    'k9-hb1': 'ärgerlich=annoyed|klingeln=to ring the bell|sich entschuldigen=to apologise|die Erklärung=explanation|der Vermieter=landlord|die Polizei=police',
    'k9-hb2': 'die Katze=cat|das Kätzchen=kitten|die Allergie=allergy|umziehen=to move house|erlauben=to allow|das Zuhause=home',
    'k9-hb3': 'das Treppenhaus=stairwell|stören=to disturb|die Papiertonne=paper bin|der Schlüssel=key|der Kinderwagen=pram|abschließen=to lock',
    'k9-hb4': 'tauschen=to swap|voll=full|teuer=expensive|die Treppe=stairs|aufräumen=to tidy up|putzen=to clean',
    'k10-hb1': 'der Sitzplatz=seat|der Stehplatz=standing place|vorne=at the front|die Mitte=middle|die Kreditkarte=credit card|schicken=to send',
    'k10-hb2': 'die Galerie=gallery|das Bild=picture|gefallen=to please, to like|bunt=colourful|kreativ=creative|die Skulptur=sculpture',
    'k10-hb3': 'der Sender=radio station|stören=to disturb|lieber=rather|klassische Musik=classical music|die Lieblingsmusik=favourite music|das Konzert=concert',
    'k10-hb4': 'das Bauwerk=building|der Schauspieler=actor|der Fernsehturm=TV tower|warten=to wait|der Besuch=visit|fertig=finished',
    'k11-hb1': 'die Fahrkarte=ticket|das Kajak=kayak|reservieren=to book|der Apfelkuchen=apple cake|die Prüfung=exam|sich kümmern um=to take care of',
    'k11-hb2': 'die Krankenschwester=nurse|das Geschäft=shop|nach Hause=home (to)|frei haben=to have the day off|neben=next to, besides|das Pferd=horse',
    'k11-hb3': 'der Großvater=grandfather|der Kiosk=kiosk|kennenlernen=to get to know|fliegen=to fly|damals=back then|das Heimweh=homesickness',
    'k11-hb4': 'sich verabreden=to arrange to meet|schwimmen=to swim|losfahren=to set off|letztes Jahr=last year|normalerweise=normally|suchen=to look for',
    'k12-hb1': 'der Reiseführer=travel guide|der Fehler=mistake|sofort=straight away|die Nase=nose|sich die Nase putzen=to blow one’s nose|der Tipp=tip',
    'k12-hb2': 'das Klischee=stereotype|pünktlich=on time|der Berg=mountain|die Erfahrung=experience|die Autobahn=motorway|überraschen=to surprise',
    'k12-hb3': 'der Gast=guest|die Einladung=invitation|das Geschenk=present|sich bedanken=to say thank you|die Hochzeit=wedding|absagen=to cancel',
    'k12-hb4': 'der Brauch=custom|der Maibaum=maypole|aufstellen=to put up|das Erntedankfest=harvest festival|die Musikgruppe=band|gar nichts=nothing at all'
  };
  window.HOERW = Object.fromEntries(Object.entries(W).map(([k, v]) => [k, v.split('|').map(x => x.split('='))]));
  /* DW "Nicos Weg" A2 on YouTube: ids checked with YouTube, all can be embedded */
  const N = { 7: [['J7j31w8UT2c', 4, 'Sprichst du Deutsch?'], ['Xw7Kv0o5a1Y', 11, 'Generationen']],
    8: [['Nvm2oVmhAQQ', 26, 'Im Verein'], ['_AQEm1Q_HYU', 72, 'Ich bin Fußballfan'], ['8tgE0aw2Z1s', 25, 'Das macht mir Spaß!']],
    9: [['i4IJP4s14k8', 14, 'Nachbarschaft'], ['5Qu4i1syMyg', 42, 'Auf Wohnungssuche'], ['vjAr8ESS224', 43, 'Der Umzug']],
    10: [['eyA-znUsG6s', 56, 'Theater und Konzerte'], ['_SDkhbcFNEY', 53, 'Kulturkalender'], ['Y5BG4HPbqQ0', 68, 'Ich bin Schauspieler']],
    11: [['8e_ukBPtxww', 22, 'Freizeitstress'], ['oEWakpD2JaQ', 21, 'Alltag und Freizeit'], ['RDO_hbD3x80', 45, 'Das Leben heute und damals']],
    12: [['qSJVQ_fDU1o', 58, 'Ein Jahr – viele Feste'], ['8kxxx2A0EEQ', 60, 'So feiern wir!'], ['Qrso_HEyc1Q', 16, 'Anders als ihr']] };
  for (const n in N) KAP[n].dw = N[n].map(([id, f, t]) => ({ id, t: `Nicos Weg A2, Folge ${f}: ${t}` }));
  /* Kapitel 4 is Klett's sample chapter: its tracks are free on the publisher's pages */
  const M = 'https://www.klett-sprachen.de/_files_media/downloads/', kb = (n, x = '') => ['1.' + n, `${M}${n}_KB_Netzwerk_A2_1${x}.mp3`], ab = (n, x = '') => ['1.' + n, `${M}${n}_AB_Netzwerk_A2_1${x}.mp3`];
  window.KLETT = { play: { 'k4-hb1': [kb(37), kb(38, '_Korr_080712'), kb(39)], 'k4-hb2': [kb(40), kb(41)], 'k4-hb3': [ab(30), ab(31), ab(32), ab(33)], 'k4-hb4': [ab(34, '_Korr')] },
    text: { KB1: 'https://www.klett-sprachen.de/download/2145/NEZ_A2.1_KB_TS.pdf', AB1: 'https://www.klett-sprachen.de/download/250/NEZ_A2.1_AB_TS.pdf', KB2: 'https://www.klett-sprachen.de/downloads/4046/transkriptionen/pdf', AB2: 'https://www.klett-sprachen.de/downloads/4043/transkriptionen/pdf' } };
}
