/* Dinel-configurator van Ebora (Frank 25-12-2026: "voor Dinel een configurator bouwen op basis van de prijslijst").
 * Data: data/configurator.json (scripts/dinel_configurator_publiceer.py). Deze app kent geen series of bedragen: alle keuzes,
 * regels en prijzen komen uit het model (dinel_model.py). bereken()/fouten()/code() rekenen gelijk aan de Python-versie;
 * scripts/dinel_configurator_test.py vergelijkt beide. Alle bedragen in de data zijn Ebora-verkoopprijzen.
 */
(function () {
  "use strict";
  const S = window.DINEL || {};
  const TALEN = [["nl", "Nederlands"], ["en", "English"], ["de", "Deutsch"]];
  const T = {
    nl: {
      situatie: "Uw situatie", situatieUitleg: "Met deze antwoorden bepalen wij welke sensor het beste past. Alleen de eerste vraag is verplicht.", vDoel: "Wat wilt u weten?", vHoog: "Hoe hoog is de tank of silo?", vHoogStort: "Hoe hoog is de silo?", vTemp: "Hoe warm wordt het product, ook bij reiniging?", vEx: "Hangt de sensor in een explosiegevaarlijke zone (ATEX)?", vContact: "Mag de sensor het product raken?", vEig: "Wat geldt voor uw tank of product?",
      ja: "Ja", nee: "Nee", maaktNiet: "Maakt niet uit", contactloos: "Liever contactloos", tot: "Tot {n}", van85: "60 tot 85 °C", van100: "85 tot 100 °C", boven100: "100 tot 150 °C", meer20: "Meer dan 20 m", vooraf: "Voor {m} staan de gebruikelijke bijzonderheden al aan. Klopt er een niet, zet die dan uit.", toonAdvies: "Toon advies", kleeftNiet: "{m} hecht ook aan, maar geleidt niet. Volgens Dinel is aanhechting vooral bij geleidende media een bezwaar.",
      onsAdvies: "Ons advies", zijMeten: "Continu meten vanuit de zijkant kan bij Dinel alleen met een druksensor onderin, en die past hier niet. Kies voor een sensor van bovenaf, of voor een niveauschakelaar in de zijkant.", vPlek: "Waar komt de sensor op de tank?", plekken: ["Weet ik nog niet", "Van bovenaf", "In de zijkant of onderin"], wPlek: ["Geschikt voor montage van bovenaf", "Geschikt voor montage in de zijkant"], nietPlek: ["Niet voor montage van bovenaf", "Niet voor montage in de zijkant"], lengteZij: "In de zijkant raadt Dinel deze elektrode aan tot {n} mm. Langer alleen van bovenaf.", meekijkId: "Meekijk-ID", samenTitel: "Samen kijken met Ebora", samenVul: "Of vul het nummer in dat u van ons kreeg", samenPh: "4 cijfers", samenMee: "Meedoen", samenCijfers: "Vul de 4 cijfers in die u van ons kreeg.", samenWachtKlant: "Wacht op de klant", eboraVraagt: "Ebora vraagt", zegHet: "Geef uw antwoord aan de telefoon.", weetNiet: "Weet ik niet", samenKnop: "Nummer krijgen", samenUitleg: "Bel ons eerst op {t}. Daarna lopen we de configurator samen met u door.", samenVerbinden: "Verbinden…", samenNoem: "Noem dit nummer aan de telefoon. Nog niet gebeld? Bel ons eerst op {t}. Alleen uw keuzes worden gedeeld, niet wat u in het formulier invult.", samenWacht: "Wacht op Ebora", samenEr: "Ebora kijkt mee", samenKlant: "U kijkt mee met de klant", samenWeg: "De ander is niet verbonden", samenNiet: "Niet gevonden. Klopt het nummer, en staat de pagina bij de ander nog open?", samenStop: "Stoppen", samenFout: "Samen kijken lukt nu niet. Bel {t}, dan helpen wij u verder.", artikelnr: "Ebora-artikelnummer", codeVraag: "Hebt u al een bestelcode of kenmerk?", codePh: "DLM-35N-21-G3/4-I-B-E300-K2 of DN-…", kenmerk: "Kenmerk", kenmerkUitleg: "Bewaar dit kenmerk om later met deze keuzes verder te gaan.", kenmerkKopieer: "Kopieer kenmerk", kenmerkFout: "Dit kenmerk klopt niet. Controleer de letters en cijfers; de O, 0, I en 1 komen er niet in voor.", kenmerkOud: "Dit kenmerk bevat een keuze die niet meer leverbaar is. De rest is overgenomen.", codeKnop: "Openen", codeFout: "Deze code herkennen wij niet. Controleer de code of kies hieronder een serie.", codeRest: "Niet herkend in deze code: {x}.", codeToch: "Openen met wat wel herkend is", codeDeel: "Nog niet compleet: kies wat er ontbreekt.", alleKop: "Alle series", alleUitleg: "Kies direct een serie. Weet u nog niet welke past? Begin dan bij uw medium.", bekijk: "Bekijk de {s}", kopVoorwaarden: "Alleen onder deze voorwaarden", bronD: "volgens Dinel", bronE: "toelichting Ebora", trechter: "Met geluidstrechter", waarom: "Waarom deze?", alternatieven: "Andere mogelijkheden, in onze volgorde van voorkeur", kiesAls: "Kies deze als {x}.", zelfde: "Zelfde meetprincipe als de {s}.", vWand: "Waarvan is de tankwand?", wand: ["Weet ik niet", "Metaal", "Kunststof of glas"], wWand: "Meet door de tankwand heen, dus geen gat nodig", wWandLet: "Werkt alleen door een wand van kunststof of glas", wGoed: "Goed geschikt voor {m}, volgens Dinel", wMits: "Onder voorwaarden geschikt voor {m}", wEig: "Kan tegen: {x}", wLet: "Alleen onder voorwaarden bij: {x}", wHoog: "Haalbaar bij uw hoogte ({h})", cipWarm: "Reinigen (CIP) gebeurt vaak bij 70 tot 85 °C. Kies de hoogste temperatuur die voorkomt.", wGoedkoop: "Voordeligste passende keuze", wContact: "Meet zonder het product te raken", wEx: "Leverbaar in een ATEX-uitvoering", wHeet: "Leverbaar voor hoge temperatuur", wNodig: "Prijs is inclusief het benodigde niveaurelais", richt: "ongeveer {p} bij uw situatie", kiesDeze: "Kies {s}", wijzig: "Situatie aanpassen", zonder: "Zonder \"{x}\" passen er {n} series.", adviesKeuze: "Ons advies bij uw situatie", nietEx: "Niet voor een ATEX-zone", nietHeet: "Niet geschikt voor deze temperatuur", mailAdvies: "Het advies is een eerste keuze op basis van de Dinel-tabellen. Twijfelt u, mail ons gerust.",
      opnieuw: "Opnieuw beginnen", mailOns: "Vragen? Mail ons", distributeur: "Distributeur van", titel: "Dinel-configurator",
      sub: "Stel uw niveaumeter, niveauschakelaar of sensor samen, met bestelcode en prijs", vorige: "← Vorige stap", voet: "Productgegevens: Dinel, prijslijst {j}",
      offlineTitel: "Tijdelijk niet beschikbaar", offline: "De configurator kon niet laden. Mail ons gerust: ", bestelcode: "Bestelcode", prijs: "Prijs", verder: "Verder",
      kiesSerie: "Kies een serie", alles: "Alles", doel: "Doel", medium: "Medium", branche: "Of kies eerst uw branche", brancheKort: "Branche", kiesMedium: "Welk medium gaat u meten?", zoek: "Zoek uw medium, bijvoorbeeld melk of diesel",
      zoekLeeg: "Niet gevonden. Kies een branche of ga naar alle series.", alleSeries: "Alle series bekijken", anders: "Mijn medium staat er niet bij", goed: "Goed geschikt voor {m}", redelijk: "Onder voorwaarden geschikt voor {m}", voor: "Aanbevolen voor {m}", mits: "Onder voorwaarden voor {m}", nietVoor: "Niet geschikt voor {m}",
      bijzonder: "Bijzonderheden van uw tank of medium", bijzonderNoot: "U ziet alleen series die Dinel hiervoor geschikt vindt.", principes: "Vergelijk de meetprincipes", plus: "Voordelen", min: "Nadelen", brandbaar: "{m} is brandbaar. Hangt de sensor in een explosiegevaarlijke zone, kies dan een ATEX-uitvoering.", stofex: "Stof van {m} kan explosief zijn. Hangt de sensor in een explosiegevaarlijke zone, kies dan een ATEX-uitvoering.",
      controle: "Let op: Dinel noemt deze elektrode voor {m} {n}. Wij kijken graag met u mee.", nietGeschikt: "niet geschikt", voorwaarden: "alleen onder voorwaarden geschikt", bron: "Geschiktheid volgens de toepassingentabel van Dinel. Eigenschappen van het medium zijn een indicatie.", voeding: "Voeding en uitlezing", montage: "Montage en aansluiting", exzone: "Alleen ATEX", geenSerie: "Geen serie past bij deze keuzes. Zet een filter uit of mail ons.",
      vanaf: "vanaf", geenMeerprijs: "geen meerprijs", nietMogelijk: "Niet mogelijk met uw eerdere keuze", opAanvraag: "prijs op aanvraag", exBtw: "excl. btw",
      lengteUitleg: "Vul de lengte in, van {a} tot {b} mm.", lengteVast: "Kies een lengte.", bereikUitleg: "Vul het meetbereik in, van {a} tot {b} meter.",
      bereikStap: "Kies een standaardbereik, of vul een ander bereik in (van {a} tot {b} meter, meerprijs {p}).", bereikFabriek: "Zonder instelmogelijkheid ligt het bereik af fabriek vast. Vul de maximale afstand in, van {a} tot {b} meter.",
      kabelUitleg: "{n} m kabel is inbegrepen.", kabelMeter: "De kabel wordt per meter berekend ({p} per meter).", kabelExtra: "Extra kabel: {p} per meter.", buiten: "Vul een waarde in tussen {a} en {b}.",
      toebehoren: "Toebehoren", toebehorenUitleg: "Passend bij uw keuze. U kunt er meerdere aanvinken.", geenToebehoren: "Geen toebehoren", configuratie: "Uw configuratie", serie: "Serie",
      prijsNoot: "Ebora-prijs {j}, excl. btw en verzending. Levertijd {l}.", aanvraagNoot: "Voor deze uitvoering ontvangt u een offerte op maat.", kopieer: "Kopieer bestelcode", gekopieerd: "Gekopieerd",
      direct: "Deze uitvoering staat in onze webshop", directKnop: "Direct bestellen", datablad: "Productinformatie", kenmerken: "Kenmerken", totaal: "Totaal",
      aanvraagTitel: "Offerte aanvragen", aanvraagIntro: "Vul uw gegevens in; u ontvangt zo snel mogelijk een offerte van Ebora.", aanhef: "Aanhef", aanhefOpties: ["Dhr.", "Mevr.", "-"], voornaam: "Voornaam", achternaam: "Achternaam",
      bedrijf: "Bedrijf", land: "Land", landPh: "bijv. Nederland", email: "E-mail", emailPh: "naam@bedrijf.nl", telefoon: "Telefoon", optioneel: "optioneel", aantal: "Aantal", bericht: "Bericht", berichtPh: "Toepassing, medium, temperatuur, druk …",
      akkoord: ["Ik ga akkoord met de verwerking van mijn gegevens volgens de ", "privacyverklaring", " van Ebora."], knop: "Offerte aanvragen", bezig: "Bezig met versturen…", bedankt: "Bedankt!",
      bedanktTekst: "Uw aanvraag is verstuurd (referentie {r}). U ontvangt zo snel mogelijk een offerte van ons.", mislukt: "Versturen is niet gelukt",
    },
    en: {
      situatie: "Your situation", situatieUitleg: "Your answers determine which sensor suits best. Only the first question is required.", vDoel: "What do you want to know?", vHoog: "How high is the tank or silo?", vHoogStort: "How high is the silo?", vTemp: "How hot does the product get, including during cleaning?", vEx: "Is the sensor in a hazardous area (ATEX)?", vContact: "May the sensor touch the product?", vEig: "What applies to your tank or product?",
      ja: "Yes", nee: "No", maaktNiet: "No preference", contactloos: "Preferably non-contact", tot: "Up to {n}", van85: "60 to 85 °C", van100: "85 to 100 °C", boven100: "100 to 150 °C", meer20: "More than 20 m", vooraf: "The usual conditions for {m} are already switched on. Switch off any that do not apply.", toonAdvies: "Show advice", kleeftNiet: "{m} also sticks, but is not conductive. According to Dinel, build-up is mainly a problem with conductive media.",
      onsAdvies: "Our advice", zijMeten: "With Dinel, continuous measurement from the side is only possible with a pressure sensor at the bottom, which does not suit this situation. Choose a sensor from above, or a level switch in the side wall.", vPlek: "Where will the sensor be fitted on the tank?", plekken: ["Not known yet", "From above", "In the side or at the bottom"], wPlek: ["Suitable for mounting from above", "Suitable for mounting in the side wall"], nietPlek: ["Not for mounting from above", "Not for mounting in the side wall"], lengteZij: "In the side wall Dinel recommends this electrode up to {n} mm. Longer only from above.", meekijkId: "Session ID", samenTitel: "View together with Ebora", samenVul: "Or enter the number you received from us", samenPh: "4 digits", samenMee: "Join", samenCijfers: "Enter the 4 digits you received from us.", samenWachtKlant: "Waiting for the customer", eboraVraagt: "Ebora asks", zegHet: "Please answer on the phone.", weetNiet: "I do not know", samenKnop: "Get a number", samenUitleg: "Please call us first on {t}. We will then go through the configurator together with you.", samenVerbinden: "Connecting…", samenNoem: "Mention this number on the phone. Not called yet? Please call us first on {t}. Only your choices are shared, not what you enter in the form.", samenWacht: "Waiting for Ebora", samenEr: "Ebora is viewing with you", samenKlant: "You are viewing with the customer", samenWeg: "The other side is not connected", samenNiet: "Not found. Is the number correct and is the page still open on the other side?", samenStop: "Stop", samenFout: "Viewing together is not possible right now. Call {t} and we will help you.", artikelnr: "Ebora article number", codeVraag: "Do you already have an order code or reference?", codePh: "DLM-35N-21-G3/4-I-B-E300-K2 or DN-…", kenmerk: "Reference", kenmerkUitleg: "Keep this reference to continue with these choices later.", kenmerkKopieer: "Copy reference", kenmerkFout: "This reference is not correct. Check the letters and digits; O, 0, I and 1 are never used.", kenmerkOud: "This reference contains a choice that is no longer available. The rest has been restored.", codeKnop: "Open", codeFout: "We do not recognise this code. Check the code or choose a series below.", codeRest: "Not recognised in this code: {x}.", codeToch: "Open with what was recognised", codeDeel: "Not complete yet: choose what is missing.", alleKop: "All series", alleUitleg: "Choose a series directly. Not sure which one suits? Then start with your medium.", bekijk: "View the {s}", kopVoorwaarden: "Only under these conditions", bronD: "according to Dinel", bronE: "explanation by Ebora", trechter: "With horn adapter", waarom: "Why this one?", alternatieven: "Other options, in our order of preference", kiesAls: "Choose this one if {x}.", zelfde: "Same measuring principle as the {s}.", vWand: "What is the tank wall made of?", wand: ["I do not know", "Metal", "Plastic or glass"], wWand: "Measures through the tank wall, so no hole needed", wWandLet: "Only works through a plastic or glass wall", wGoed: "Well suited for {m}, according to Dinel", wMits: "Conditionally suitable for {m}", wEig: "Can handle: {x}", wLet: "Only conditionally with: {x}", wHoog: "Feasible at your height ({h})", cipWarm: "Cleaning (CIP) is often done at 70 to 85 °C. Choose the highest temperature that occurs.", wGoedkoop: "Most economical suitable choice", wContact: "Measures without touching the product", wEx: "Available in an ATEX version", wHeet: "Available for high temperature", wNodig: "Price includes the required level relay", richt: "about {p} in your situation", kiesDeze: "Choose {s}", wijzig: "Change situation", zonder: "Without \"{x}\", {n} series are suitable.", adviesKeuze: "Our advice for your situation", nietEx: "Not for an ATEX area", nietHeet: "Not suitable for this temperature", mailAdvies: "This advice is a first choice based on the Dinel tables. If in doubt, please mail us.",
      opnieuw: "Start again", mailOns: "Questions? Mail us", distributeur: "Distributor of", titel: "Dinel configurator",
      sub: "Configure your level meter, level switch or sensor, with order code and price", vorige: "← Previous step", voet: "Product data: Dinel, price list {j}",
      offlineTitel: "Temporarily unavailable", offline: "The configurator could not load. Please mail us: ", bestelcode: "Order code", prijs: "Price", verder: "Continue",
      kiesSerie: "Choose a series", alles: "All", doel: "Purpose", medium: "Medium", branche: "Or choose your industry first", brancheKort: "Industry", kiesMedium: "Which medium will you measure?", zoek: "Search your medium, for example milk or diesel",
      zoekLeeg: "Not found. Choose an industry or go to all series.", alleSeries: "View all series", anders: "My medium is not listed", goed: "Well suited for {m}", redelijk: "Conditionally suitable for {m}", voor: "Recommended for {m}", mits: "Conditional for {m}", nietVoor: "Not suitable for {m}",
      bijzonder: "Special conditions of your tank or medium", bijzonderNoot: "Only series that Dinel considers suitable are shown.", principes: "Compare the measuring principles", plus: "Advantages", min: "Disadvantages", brandbaar: "{m} is flammable. If the sensor is in a hazardous area, choose an ATEX version.", stofex: "Dust of {m} may be explosive. If the sensor is in a hazardous area, choose an ATEX version.",
      controle: "Please note: Dinel rates this electrode for {m} as {n}. We are happy to advise.", nietGeschikt: "not suitable", voorwaarden: "only conditionally suitable", bron: "Suitability according to the Dinel application table. Medium properties are indicative.", voeding: "Supply and display", montage: "Mounting and connection", exzone: "ATEX only", geenSerie: "No series matches these choices. Switch off a filter or mail us.",
      vanaf: "from", geenMeerprijs: "no surcharge", nietMogelijk: "Not possible with your earlier choice", opAanvraag: "price on request", exBtw: "excl. VAT",
      lengteUitleg: "Enter the length, from {a} to {b} mm.", lengteVast: "Choose a length.", bereikUitleg: "Enter the measuring range, from {a} to {b} metres.",
      bereikStap: "Choose a standard range, or enter another range (from {a} to {b} metres, surcharge {p}).", bereikFabriek: "Without set-up controls the range is fixed at the factory. Enter the maximum distance, from {a} to {b} metres.",
      kabelUitleg: "{n} m cable is included.", kabelMeter: "The cable is charged per metre ({p} per metre).", kabelExtra: "Extra cable: {p} per metre.", buiten: "Enter a value between {a} and {b}.",
      toebehoren: "Accessories", toebehorenUitleg: "Matching your choice. You can tick several.", geenToebehoren: "No accessories", configuratie: "Your configuration", serie: "Series",
      prijsNoot: "Ebora price {j}, excl. VAT and shipping. Delivery time {l}.", aanvraagNoot: "You will receive a tailored quotation for this version.", kopieer: "Copy order code", gekopieerd: "Copied",
      direct: "This version is available in our web shop", directKnop: "Order directly", datablad: "Product information", kenmerken: "Specifications", totaal: "Total",
      aanvraagTitel: "Request a quotation", aanvraagIntro: "Enter your details; you will receive a quotation from Ebora as soon as possible.", aanhef: "Salutation", aanhefOpties: ["Mr", "Ms", "-"], voornaam: "First name", achternaam: "Last name",
      bedrijf: "Company", land: "Country", landPh: "e.g. Germany", email: "E-mail", emailPh: "name@company.com", telefoon: "Phone", optioneel: "optional", aantal: "Quantity", bericht: "Message", berichtPh: "Application, medium, temperature, pressure …",
      akkoord: ["I agree to the processing of my data according to Ebora's ", "privacy statement", "."], knop: "Request quotation", bezig: "Sending…", bedankt: "Thank you!",
      bedanktTekst: "Your request has been sent (reference {r}). You will receive a quotation from us as soon as possible.", mislukt: "Sending failed",
    },
    de: {
      situatie: "Ihre Situation", situatieUitleg: "Mit diesen Antworten bestimmen wir den passenden Sensor. Nur die erste Frage ist erforderlich.", vDoel: "Was möchten Sie wissen?", vHoog: "Wie hoch ist der Behälter oder das Silo?", vHoogStort: "Wie hoch ist das Silo?", vTemp: "Wie heiß wird das Produkt, auch bei der Reinigung?", vEx: "Befindet sich der Sensor in einem explosionsgefährdeten Bereich (ATEX)?", vContact: "Darf der Sensor das Produkt berühren?", vEig: "Was gilt für Ihren Behälter oder Ihr Produkt?",
      ja: "Ja", nee: "Nein", maaktNiet: "Egal", contactloos: "Lieber berührungslos", tot: "Bis {n}", van85: "60 bis 85 °C", van100: "85 bis 100 °C", boven100: "100 bis 150 °C", meer20: "Mehr als 20 m", vooraf: "Die üblichen Besonderheiten für {m} sind bereits eingeschaltet. Schalten Sie aus, was nicht zutrifft.", toonAdvies: "Empfehlung anzeigen", kleeftNiet: "{m} haftet ebenfalls an, ist aber nicht leitfähig. Laut Dinel ist Anhaftung vor allem bei leitfähigen Medien problematisch.",
      onsAdvies: "Unsere Empfehlung", zijMeten: "Kontinuierliches Messen von der Seite ist bei Dinel nur mit einem Drucksensor unten möglich, und der passt hier nicht. Wählen Sie einen Sensor von oben oder einen Füllstandschalter in der Seitenwand.", vPlek: "Wo wird der Sensor am Behälter montiert?", plekken: ["Noch nicht bekannt", "Von oben", "In der Seite oder unten"], wPlek: ["Geeignet für die Montage von oben", "Geeignet für die Montage in der Seitenwand"], nietPlek: ["Nicht für die Montage von oben", "Nicht für die Montage in der Seitenwand"], lengteZij: "In der Seitenwand empfiehlt Dinel diese Elektrode bis {n} mm. Länger nur von oben.", meekijkId: "Sitzungs-ID", samenTitel: "Gemeinsam mit Ebora ansehen", samenVul: "Oder geben Sie die Nummer ein, die Sie von uns erhalten haben", samenPh: "4 Ziffern", samenMee: "Teilnehmen", samenCijfers: "Geben Sie die 4 Ziffern ein, die Sie von uns erhalten haben.", samenWachtKlant: "Warten auf den Kunden", eboraVraagt: "Ebora fragt", zegHet: "Bitte antworten Sie am Telefon.", weetNiet: "Weiß ich nicht", samenKnop: "Nummer erhalten", samenUitleg: "Rufen Sie uns zuerst unter {t} an. Danach gehen wir den Konfigurator gemeinsam mit Ihnen durch.", samenVerbinden: "Verbinden…", samenNoem: "Nennen Sie diese Nummer am Telefon. Noch nicht angerufen? Rufen Sie uns zuerst unter {t} an. Nur Ihre Auswahl wird geteilt, nicht Ihre Eingaben im Formular.", samenWacht: "Warten auf Ebora", samenEr: "Ebora sieht mit", samenKlant: "Sie sehen beim Kunden mit", samenWeg: "Die andere Seite ist nicht verbunden", samenNiet: "Nicht gefunden. Stimmt die Nummer und ist die Seite auf der anderen Seite noch geöffnet?", samenStop: "Beenden", samenFout: "Gemeinsames Ansehen ist gerade nicht möglich. Rufen Sie {t} an, wir helfen Ihnen weiter.", artikelnr: "Ebora-Artikelnummer", codeVraag: "Haben Sie bereits einen Bestellcode oder ein Kennzeichen?", codePh: "DLM-35N-21-G3/4-I-B-E300-K2 oder DN-…", kenmerk: "Kennzeichen", kenmerkUitleg: "Mit diesem Kennzeichen können Sie später mit dieser Auswahl weitermachen.", kenmerkKopieer: "Kennzeichen kopieren", kenmerkFout: "Dieses Kennzeichen stimmt nicht. Bitte prüfen; O, 0, I und 1 kommen nicht vor.", kenmerkOud: "Dieses Kennzeichen enthält eine nicht mehr lieferbare Auswahl. Der Rest wurde übernommen.", codeKnop: "Öffnen", codeFout: "Diesen Code erkennen wir nicht. Bitte prüfen oder unten eine Serie wählen.", codeRest: "Im Code nicht erkannt: {x}.", codeToch: "Mit dem Erkannten öffnen", codeDeel: "Noch nicht vollständig: Bitte Fehlendes wählen.", alleKop: "Alle Serien", alleUitleg: "Wählen Sie direkt eine Serie. Noch unsicher? Beginnen Sie mit Ihrem Medium.", bekijk: "{s} ansehen", kopVoorwaarden: "Nur unter diesen Bedingungen", bronD: "laut Dinel", bronE: "Erläuterung von Ebora", trechter: "Mit Schalltrichter", waarom: "Warum dieses Gerät?", alternatieven: "Weitere Möglichkeiten, in der Reihenfolge unserer Empfehlung", kiesAls: "Wählen Sie dieses, wenn {x}.", zelfde: "Gleiches Messprinzip wie das {s}.", vWand: "Woraus besteht die Behälterwand?", wand: ["Weiß ich nicht", "Metall", "Kunststoff oder Glas"], wWand: "Misst durch die Behälterwand, keine Bohrung nötig", wWandLet: "Funktioniert nur durch eine Wand aus Kunststoff oder Glas", wGoed: "Laut Dinel gut geeignet für {m}", wMits: "Bedingt geeignet für {m}", wEig: "Geeignet bei: {x}", wLet: "Nur bedingt bei: {x}", wHoog: "Machbar bei Ihrer Höhe ({h})", cipWarm: "Die Reinigung (CIP) erfolgt oft bei 70 bis 85 °C. Wählen Sie die höchste vorkommende Temperatur.", wGoedkoop: "Günstigste passende Wahl", wContact: "Misst ohne Produktberührung", wEx: "In ATEX-Ausführung lieferbar", wHeet: "Für hohe Temperaturen lieferbar", wNodig: "Preis inklusive des erforderlichen Niveaurelais", richt: "etwa {p} in Ihrer Situation", kiesDeze: "{s} wählen", wijzig: "Situation anpassen", zonder: "Ohne \"{x}\" passen {n} Serien.", adviesKeuze: "Unsere Empfehlung für Ihre Situation", nietEx: "Nicht für einen ATEX-Bereich", nietHeet: "Nicht für diese Temperatur geeignet", mailAdvies: "Diese Empfehlung ist eine erste Wahl anhand der Dinel-Tabellen. Im Zweifel mailen Sie uns gerne.",
      opnieuw: "Neu beginnen", mailOns: "Fragen? Mailen Sie uns", distributeur: "Distributor von", titel: "Dinel-Konfigurator",
      sub: "Konfigurieren Sie Ihr Füllstandmessgerät, Ihren Füllstandschalter oder Sensor, mit Bestellcode und Preis", vorige: "← Vorheriger Schritt", voet: "Produktdaten: Dinel, Preisliste {j}",
      offlineTitel: "Vorübergehend nicht verfügbar", offline: "Der Konfigurator konnte nicht geladen werden. Mailen Sie uns gerne: ", bestelcode: "Bestellcode", prijs: "Preis", verder: "Weiter",
      kiesSerie: "Wählen Sie eine Serie", alles: "Alle", doel: "Zweck", medium: "Medium", branche: "Oder wählen Sie zuerst Ihre Branche", brancheKort: "Branche", kiesMedium: "Welches Medium möchten Sie messen?", zoek: "Suchen Sie Ihr Medium, zum Beispiel Milch oder Diesel",
      zoekLeeg: "Nicht gefunden. Wählen Sie eine Branche oder alle Serien.", alleSeries: "Alle Serien ansehen", anders: "Mein Medium ist nicht dabei", goed: "Gut geeignet für {m}", redelijk: "Bedingt geeignet für {m}", voor: "Empfohlen für {m}", mits: "Bedingt für {m}", nietVoor: "Nicht geeignet für {m}",
      bijzonder: "Besonderheiten Ihres Behälters oder Mediums", bijzonderNoot: "Es werden nur Serien gezeigt, die Dinel dafür als geeignet einstuft.", principes: "Messprinzipien vergleichen", plus: "Vorteile", min: "Nachteile", brandbaar: "{m} ist entzündlich. Befindet sich der Sensor in einem explosionsgefährdeten Bereich, wählen Sie eine ATEX-Ausführung.", stofex: "Staub von {m} kann explosionsfähig sein. Befindet sich der Sensor in einem explosionsgefährdeten Bereich, wählen Sie eine ATEX-Ausführung.",
      controle: "Bitte beachten: Dinel stuft diese Elektrode für {m} als {n} ein. Wir beraten Sie gerne.", nietGeschikt: "nicht geeignet", voorwaarden: "nur bedingt geeignet", bron: "Eignung gemäß der Anwendungstabelle von Dinel. Medieneigenschaften sind Richtwerte.", voeding: "Versorgung und Anzeige", montage: "Montage und Anschluss", exzone: "Nur ATEX", geenSerie: "Keine Serie passt zu dieser Auswahl. Schalten Sie einen Filter aus oder mailen Sie uns.",
      vanaf: "ab", geenMeerprijs: "ohne Aufpreis", nietMogelijk: "Mit Ihrer vorherigen Auswahl nicht möglich", opAanvraag: "Preis auf Anfrage", exBtw: "zzgl. MwSt.",
      lengteUitleg: "Geben Sie die Länge ein, von {a} bis {b} mm.", lengteVast: "Wählen Sie eine Länge.", bereikUitleg: "Geben Sie den Messbereich ein, von {a} bis {b} Meter.",
      bereikStap: "Wählen Sie einen Standardbereich oder geben Sie einen anderen ein (von {a} bis {b} Meter, Aufpreis {p}).", bereikFabriek: "Ohne Einstellelemente ist der Bereich ab Werk fest. Geben Sie den maximalen Abstand ein, von {a} bis {b} Meter.",
      kabelUitleg: "{n} m Kabel sind inbegriffen.", kabelMeter: "Das Kabel wird pro Meter berechnet ({p} pro Meter).", kabelExtra: "Zusätzliches Kabel: {p} pro Meter.", buiten: "Geben Sie einen Wert zwischen {a} und {b} ein.",
      toebehoren: "Zubehör", toebehorenUitleg: "Passend zu Ihrer Auswahl. Mehrere möglich.", geenToebehoren: "Kein Zubehör", configuratie: "Ihre Konfiguration", serie: "Serie",
      prijsNoot: "Ebora-Preis {j}, zzgl. MwSt. und Versand. Lieferzeit {l}.", aanvraagNoot: "Für diese Ausführung erhalten Sie ein individuelles Angebot.", kopieer: "Bestellcode kopieren", gekopieerd: "Kopiert",
      direct: "Diese Ausführung ist in unserem Webshop erhältlich", directKnop: "Direkt bestellen", datablad: "Produktinformation", kenmerken: "Technische Daten", totaal: "Gesamt",
      aanvraagTitel: "Angebot anfordern", aanvraagIntro: "Geben Sie Ihre Daten ein; Sie erhalten schnellstmöglich ein Angebot von Ebora.", aanhef: "Anrede", aanhefOpties: ["Herr", "Frau", "-"], voornaam: "Vorname", achternaam: "Nachname",
      bedrijf: "Firma", land: "Land", landPh: "z. B. Deutschland", email: "E-Mail", emailPh: "name@firma.de", telefoon: "Telefon", optioneel: "optional", aantal: "Menge", bericht: "Nachricht", berichtPh: "Anwendung, Medium, Temperatur, Druck …",
      akkoord: ["Ich bin mit der Verarbeitung meiner Daten gemäß der ", "Datenschutzerklärung", " von Ebora einverstanden."], knop: "Angebot anfordern", bezig: "Wird gesendet…", bedankt: "Vielen Dank!",
      bedanktTekst: "Ihre Anfrage wurde gesendet (Referenz {r}). Sie erhalten schnellstmöglich ein Angebot von uns.", mislukt: "Senden fehlgeschlagen",
    },
  };
  let data = null, taal = "nl", model = null, k = {}, toe = new Set(), toeGezien = false, stap = "branche";
  let branche = null, medium = null, zoekterm = "";      // null = nog niet gekozen, "" = alle / staat er niet bij
  const legeSituatie = () => ({ doel: "", plek: "", ex: false, temp: 60, hoog: null, contactloos: false, wand: "", eig: new Set() });
  let sit = legeSituatie(), sitGezien = false, adviesX = null;      // adviesX = de uitvoering achter het gekozen advies
  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, tekst) => { const e = document.createElement(tag); if (cls) e.className = cls; if (tekst != null) e.textContent = tekst; return e; };
  const t = (s, v) => { let x = (T[taal] || T.nl)[s]; if (typeof x === "string" && v) Object.keys(v).forEach((n) => { x = x.replace("{" + n + "}", v[n]); }); return x; };
  const lab = (o) => (o && (o[taal] || o.nl)) || "";
  const euro = (x) => "€ " + x.toLocaleString(taal === "en" ? "en-GB" : "nl-NL", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const getal = (x) => String(x).replace(".", taal === "en" ? "." : ",");
  const rond = (x) => Math.round((x + 1e-9) * 100) / 100;
  const verkoop = rond;

  // ── model en rekenen (gelijk aan dinel_model.py) ──────────────────────────────────────────────
  // ── medium: geschiktheid volgens de Dinel-toepassingentabel (2 goed, 1 onder voorwaarden, 0 niet) ──
  const med = () => (medium ? data.media.find((m) => m.id === medium) : null);
  const medNaam = () => { const n = lab(med().naam); return taal === "de" || /^[A-Z][a-z]*[A-Z]/.test(n) ? n : n[0].toLowerCase() + n.slice(1); };
  const oordeel = (m, el) => { const r = (data.geschikt[med().rij] || {})[m.id]; if (!r) return el == null ? 0 : null; if (el == null) return Math.max(...Object.values(r)); return r[el] != null ? r[el] : r["*"] != null ? r["*"] : null; };
  const past = (als, x) => Object.keys(als).every((s) => als[s].includes(x[s]));
  const segm = (m, key) => m.segmenten.find((s) => s.key === key);
  const optie = (m, key, code) => { const s = segm(m, key); return s && s.opties.find((o) => o.code === code); };
  const heeftKabel = (m, x) => !!m.kabel && past(m.kabel.alleen, x);
  const lengteVan = (m, x) => m.lengte && (m.lengte.per[x.el] || m.lengte.per["*"]);
  const optiePrijs = (o, x) => { const a = (o.prijsAls || []).find((p) => past(p.als, x)); return a ? a.prijs : o.prijs; };
  const heeftBereik = (m, x) => !!m.bereik && (!m.bereik.optioneel || past(m.bereik.alleen, x));
  function botst(m, key, o, x) {      // regels van optie o tegen de al gemaakte keuzes in x
    for (const s of Object.keys(o.alleen || {})) if (s !== key && x[s] != null && segm(m, s) && !o.alleen[s].includes(x[s])) return true;
    for (const s of Object.keys(o.niet || {})) if (s !== key && x[s] != null && o.niet[s].includes(x[s])) return true;
    return false;
  }
  function verenigbaar(m, key, o, x) {
    if (botst(m, key, o, x)) return false;
    const met = Object.assign({}, x, { [key]: o.code });
    return m.segmenten.every((s) => { if (s.key === key || x[s.key] == null) return true; const p = optie(m, s.key, x[s.key]); return !p || !botst(m, s.key, p, met); });
  }
  function haalbaar(m, x) {           // is er nog een complete uitvoering mogelijk?
    const open = m.segmenten.find((s) => x[s.key] == null);
    if (!open) return true;
    return open.opties.some((o) => verenigbaar(m, open.key, o, x) && haalbaar(m, Object.assign({}, x, { [open.key]: o.code })));
  }
  const mogelijk = (m, key, o, x) => { const y = Object.assign({}, x); delete y[key]; return verenigbaar(m, key, o, y) && haalbaar(m, Object.assign(y, { [key]: o.code })); };
  function kabelIncl(m, x) { const a = (m.kabel.inclAls || []).find((p) => past(p.als, x)); return a ? a.incl : m.kabel.incl; }
  const kabelPrijs = (m, x) => m.kabel.prijzen.find((p) => past(p.als, x)).prijs;
  function bereken(m, x) {            // prijs, of null = op aanvraag / nog niet compleet
    let som = m.basis || 0;
    for (const s of m.segmenten) { const o = optie(m, s.key, x[s.key]); if (!o) return null; som += optiePrijs(o, x); }
    if (m.lengte) {
      const p = lengteVan(m, x);
      if (!p || x.E == null) return null;
      if (p.vast) { const v = p.vast.find((y) => y.mm === x.E); if (!v) return null; som += v.prijs; }
      else { som += x.E / 10 * p.p10; (p.kop || []).forEach((q) => { if (x.E > q.boven) som += (Math.ceil(x.E / q.stuk) - 1) * q.prijs; }); }
    }
    if (m.bereik && m.bereik.stappen && !m.bereik.stappen.includes(x.R)) som += m.bereik.afwijkend;
    if (heeftKabel(m, x)) {
      const meer = Math.max(0, (x.K || 0) - kabelIncl(m, x));
      if (meer) { const v = kabelPrijs(m, x); if (v == null) return null; som += meer * v; }
    }
    return som;
  }
  function codeVan(m, x) {
    const d = Object.assign({}, x), af = m.afgeleid || {};
    Object.keys(af).forEach((n) => {
      const a = af[n];
      if (a.map) d[n] = a.map[x[a.seg]] || "?";
      else if (a.kabel) d[n] = heeftKabel(m, x) && x.K ? a.kabel + x.K : "";
      else if (a.bereik) d[n] = x.R && past(m.bereik.alleen, x) ? a.bereik + String(x.R).padStart(4, "0") : "";
    });
    if (x.R != null) d.R = String(x.R).padStart(4, "0");
    return m.code.replace(/\{(\w+)\}/g, (_, n) => (d[n] != null ? d[n] : "?"));
  }
  window.DINEL_REKEN = { bereken, codeVan, haalbaar, mogelijk };      // voor dinel_configurator_test.py

  // ── stappen ──────────────────────────────────────────────────────────────────────────────────
  function stappen() {
    const begin = ["branche"].concat(branche ? ["medium", "situatie"] : [], ["model"]);      // zonder branche ("alle series"): meteen naar de series
    if (!model) return begin;
    const l = begin.concat(model.segmenten.map((s) => s.key));
    if (model.lengte) l.push("E");
    if (heeftBereik(model, k)) l.push("R");
    if (heeftKabel(model, k)) l.push("K");
    if (toebehorenLijst().length) l.push("toebehoren");
    return l.concat("klaar");
  }
  const gekozen = (s) => (s === "branche" ? branche != null : s === "medium" ? medium != null : s === "situatie" ? sitGezien : s === "model" ? !!model : s === "toebehoren" ? toeGezien : s === "klaar" ? false : k[s] != null);
  const stapTitel = (s) => (s === "branche" ? t("brancheKort") : s === "medium" ? t("medium") : s === "situatie" ? t("situatie") : s === "model" ? t("serie") : s === "klaar" ? t("configuratie") : s === "toebehoren" ? t("toebehoren") : s === "E" ? lab(model.lengte.titel) : s === "R" ? lab(model.bereik.titel) : s === "K" ? lab(model.kabel.titel) : lab(segm(model, s).titel));
  function opschonen() {              // na een wijziging: keuzes die niet meer kunnen vervallen, enige mogelijkheid invullen
    const x = {};
    model.segmenten.forEach((s) => {
      const o = optie(model, s.key, k[s.key]);
      if (o && verenigbaar(model, s.key, o, x) && haalbaar(model, Object.assign({}, x, { [s.key]: o.code }))) x[s.key] = o.code;
    });
    model.segmenten.forEach((s) => {
      if (x[s.key] != null) return;
      const vrij = s.opties.filter((o) => mogelijk(model, s.key, o, x));
      if (vrij.length === 1) x[s.key] = vrij[0].code;
    });
    const p = lengteVan(model, x);
    if (k.E != null && p && (p.vast ? p.vast.some((v) => v.mm === k.E) : k.E >= p.min && k.E <= p.max)) x.E = k.E;
    if (p && p.vast && p.vast.length === 1) x.E = p.vast[0].mm;
    if (k.R != null && heeftBereik(model, x)) { const g = bereikGrens(x); if (k.R >= g[0] && k.R <= g[1]) x.R = k.R; }
    if (k.K != null && heeftKabel(model, x)) x.K = k.K;
    k = x;
    const geldig = new Set(toebehorenLijst().map((a) => a.code));
    toe.forEach((c) => { if (!geldig.has(c)) toe.delete(c); });
  }
  function bereikGrens(x) { const b = model.bereik; return b.per ? b.per[x[b.per.seg]] || [1, 1000] : [b.min, b.max]; }
  function volgende() {
    const l = stappen();
    let i = l.indexOf(stap) + 1;
    while (i < l.length - 1 && !["E", "R", "K", "toebehoren"].includes(l[i]) && gekozen(l[i]) && segm(model, l[i]).opties.filter((o) => mogelijk(model, l[i], o, k)).length === 1) i++;
    if (l[i] === "E" && lengteVan(model, k) && lengteVan(model, k).vast && lengteVan(model, k).vast.length === 1) i++;
    stap = l[Math.min(i, l.length - 1)];
    teken();
    document.querySelector(".configpaneel").scrollTop = 0;
  }

  // ── tekenen ──────────────────────────────────────────────────────────────────────────────────
  const stapKop = () => stap === "branche" || stap === "medium" ? t("kiesMedium") : stap === "model" ? t(med() && sit.doel !== "overig" ? "onsAdvies" : "kiesSerie") : stapTitel(stap);
  const tekenStap = (doos) => ({ branche: tekenBranches, medium: tekenMedia, situatie: tekenSituatie, model: tekenSeries, E: tekenLengte, R: tekenBereik, K: tekenKabel, toebehoren: tekenToebehoren, klaar: tekenKlaar }[stap] || tekenSegment)(doos);
  function teken() {
    const l = stappen();
    if (!l.includes(stap)) stap = l[l.length - 1];
    const nav = $("stappen");
    nav.textContent = "";
    l.forEach((s, i) => {
      const b = el("button", "stapblok" + (s === stap ? " actief" : "") + (gekozen(s) ? " klaar" : ""));
      b.type = "button"; b.title = stapTitel(s); b.append(el("span", null, String(i + 1)));
      b.setAttribute("aria-label", (i + 1) + ". " + b.title);
      b.disabled = i > 0 && !l.slice(0, i).every(gekozen);
      b.onclick = () => { stap = s; teken(); };
      nav.append(b);
    });
    tekenCode(); tekenHeld(); tekenSamen(); tekenVragen();
    $("terug").hidden = stap === "branche";
    $("stap-uitleg").hidden = true;
    $("stap-titel").textContent = stapKop();
    const doos = $("opties");
    doos.textContent = ""; doos.className = "opties";
    tekenStap(doos); tekenTweede(doos);
  }
  function uitleg(tekst) { const u = $("stap-uitleg"); u.hidden = false; u.textContent = tekst; }
  function tekenCode() {
    const b = $("bestelcode");
    b.hidden = !model;
    if (!model) return;
    b.textContent = "";
    const c = el("span", "bestelcode-code");
    codeVan(model, k).split("").forEach((ch) => c.append(el("span", ch === "?" ? "bc-open" : ch === "-" ? "bc-streep" : "bc-gekozen", ch === "?" ? "·" : ch)));
    b.append(el("span", "bestelcode-label", t("bestelcode") + ":"), c);
    const compleet = stappen().slice(0, -1).filter((s) => s !== "toebehoren").every(gekozen);
    if (compleet && S.toonPrijs) { const p = bereken(model, k); b.append(el("span", "bestelcode-noot", p == null ? t("opAanvraag") : t("prijs") + ": " + euro(verkoop(p)) + " " + t("exBtw"))); }
  }
  // ── blauwe vlak: gekozen serie, anders een wisselende foto; bij "alle series" de hele lijst ──────
  let dia = null;
  function tekenHeld() {
    const h = $("held"), lijst = $("serielijst"), alles = stap === "model" && !med();
    lijst.hidden = !alles; h.hidden = alles;
    document.querySelector(".beeldpaneel").classList.toggle("met-lijst", alles);
    if (alles) { stopDia(); h.textContent = ""; return tekenSerielijst(lijst); }
    if (model) {
      stopDia(); h.textContent = ""; h.classList.remove("dia");
      if (model.foto) { const i = el("img", "actief"); i.src = model.foto; i.alt = "Dinel " + model.id; h.append(i); }
      return;
    }
    const ms = data ? data.modellen.filter((m) => m.foto && (!med() || oordeel(m) > 0)) : [], sleutel = medium + "|" + taal;
    if (dia && dia.sleutel === sleutel || !ms.length) return;
    stopDia(); h.textContent = ""; h.classList.add("dia");
    const b = el("button", "dia-knop"), n = el("span", "dia-naam"), s2 = el("span", "dia-soort"), o = el("span", "dia-onder");
    b.type = "button"; o.append(n, s2);
    dia = { sleutel, nr: -1, klok: 0 };
    const toon = () => {
      dia.nr = (dia.nr + 1) % ms.length;
      const m = ms[dia.nr], i = el("img"), oud = b.querySelectorAll("img");
      i.alt = ""; i.onload = () => { i.classList.add("actief"); oud.forEach((x) => { x.classList.remove("actief"); setTimeout(() => x.remove(), 700); }); n.textContent = "Dinel " + m.id; s2.textContent = lab(m.naam); };
      i.onerror = () => i.remove();        // foto niet op te halen: de vorige blijft gewoon staan
      i.src = m.foto; b.prepend(i);
      b.setAttribute("aria-label", t("bekijk", { s: "Dinel " + m.id }));
      b.onclick = () => directNaar(m);
    };
    b.append(o); h.append(b); toon();
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) dia.klok = setInterval(() => { if (!document.hidden && !b.matches(":hover, :focus-visible")) toon(); }, 3500);
  }
  function stopDia() { if (dia) clearInterval(dia.klok); dia = null; }
  function directNaar(m) { if (!med()) { branche = medium = ""; } stap = "model"; kiesSerie(m, null); }
  function tekenSerielijst(doos) {
    if (doos.dataset.taal === taal) return;
    doos.dataset.taal = taal; doos.textContent = "";
    doos.append(el("h3", null, t("alleKop")));
    data.groepen.forEach((g) => {
      const ms = data.modellen.filter((m) => m.groep === g.id), r2 = el("div", "serie-raster");
      if (!ms.length) return;
      ms.forEach((m) => { const b = el("button", "serie-tegel"), f = el("span", "serie-foto"); b.type = "button"; b.title = lab(m.naam); if (m.foto) { const i = el("img"); i.src = m.foto; i.alt = ""; f.append(i); } b.append(f, el("span", null, m.id)); b.onclick = () => directNaar(m); r2.append(b); });
      doos.append(el("h4", null, lab(g.naam)), r2);
    });
  }

  // ── kenmerk: alles wat gekozen is in een korte code (Frank 26-12: klant belt, wij zien hetzelfde) ──
  // Geen server nodig: de keuzes zitten in de code zelf. Volgorde uit data.kenmerk (dinel_kenmerk_tabel.json, alleen aanvullen).
  // Opbouw: versie 3 bits, daarna medium, situatie, serie, keuzes en toebehoren; laatste 2 tekens zijn controle.
  const KM = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ", KM_DOEL = ["", "meten", "schakelen", "overig"], KM_TEMP = [60, 85, 100, 150], KM_WAND = ["", "metaal", "kunststof"], KM_PLEK = ["", "boven", "zij"];
  const kmControle = (x) => { let s = 7; for (const c of x) s = (s * 33 + KM.indexOf(c) + 1) % 1021; return KM[s >> 5] + KM[s & 31]; };
  function maakKenmerk() {
    const tb = data.kenmerk, m = med();
    if (!tb || (!m && !model) || (m && !tb.media.includes(m.id))) return "";      // bv. medium dat intern met Claude is opgezocht
    let b = ""; const zet = (n, l) => { b += n.toString(2).padStart(l, "0"); };
    zet(1, 3); zet(m ? 1 : 0, 1);
    if (m) {
      zet(tb.media.indexOf(m.id), 8); zet(KM_DOEL.indexOf(sit.doel), 2); zet(sit.hoog ? HOOGTES.indexOf(sit.hoog) + 1 : 0, 3);
      const gewoon = !sit.ex && sit.temp === 60 && !sit.contactloos && !sit.wand; zet(gewoon ? 0 : 1, 1);
      if (!gewoon) { zet(sit.ex ? 1 : 0, 1); zet(KM_TEMP.indexOf(sit.temp), 2); zet(sit.contactloos ? 1 : 0, 1); zet(KM_WAND.indexOf(sit.wand), 2); }
      const zelfde = sit.eig.size === m.vooraf.length && m.vooraf.every((e) => sit.eig.has(e)); zet(zelfde ? 0 : 1, 1);
      if (!zelfde) for (let n = 0; n < 24; n++) zet(tb.eig[n] && sit.eig.has(tb.eig[n]) ? 1 : 0, 1);
      zet(sitGezien ? 1 : 0, 1);
    }
    zet(model ? 1 : 0, 1);
    if (model) {
      zet(tb.series.indexOf(model.id), 6);
      const kz = tb.keuzes[model.id]; Object.keys(kz).forEach((g) => zet(k[g] == null ? 0 : kz[g].indexOf(k[g]) + 1, tb.bits[model.id][g]));
      zet(k.E == null ? 0 : 1, 1); if (k.E != null) { const t10 = k.E % 10 === 0; zet(t10 ? 1 : 0, 1); zet(t10 ? k.E / 10 : k.E, t10 ? 12 : 16); }
      zet(k.R == null ? 0 : 1, 1); if (k.R != null) zet(k.R, 10);
      zet(k.K == null ? 0 : 1, 1); if (k.K != null) zet(k.K, 9);
      const lijst = [...toe].map((c) => tb.toe[model.id].indexOf(c)).filter((n) => n >= 0).sort((x, y) => x - y).slice(0, 15);
      zet(lijst.length ? 1 : 0, 1); if (lijst.length) { zet(lijst.length, 4); lijst.forEach((n) => zet(n, 6)); }
      zet(toeGezien && stap !== "toebehoren" ? 1 : 0, 1);
    }
    if (m && sit.plek) zet(KM_PLEK.indexOf(sit.plek), 2);      // altijd als laatste: oude kenmerken hebben dit niet
    while (b.length % 5) b += "0";
    let x = ""; for (let n = 0; n < b.length; n += 5) x += KM[parseInt(b.slice(n, n + 5), 2)];
    return "DN-" + (x + kmControle(x)).match(/.{1,4}/g).join("-");
  }
  const lijktKenmerk = (x) => /^DN[-\s]?[2-9A-Z]/i.test(x.trim());
  function leesKenmerk(invoer) {       // -> toestand, of null als het niet klopt
    const x = invoer.toUpperCase().replace(/[^0-9A-Z]/g, "").replace(/^DN/, ""), rest = x.slice(0, -2), tb = data.kenmerk;
    if (x.length < 5 || [...x].some((c) => !KM.includes(c)) || kmControle(rest) !== x.slice(-2)) return null;
    const b = [...rest].map((c) => KM.indexOf(c).toString(2).padStart(5, "0")).join(""); let p = 0;
    const lees = (l) => { const v = b.slice(p, p + l); p += l; if (v.length < l) throw new Error("te kort"); return parseInt(v, 2); };
    try {
      if (lees(3) !== 1) return null;
      const r = { medium: "", sit: legeSituatie(), sitGezien: false, model: null, k: {}, toe: [], toeGezien: false, mist: false };
      if (lees(1)) {
        r.medium = tb.media[lees(8)]; const m = data.media.find((y) => y.id === r.medium); if (!m) return null;
        r.sit.doel = KM_DOEL[lees(2)]; const h = lees(3); r.sit.hoog = h ? HOOGTES[h - 1] : null;
        if (lees(1)) { r.sit.ex = !!lees(1); r.sit.temp = KM_TEMP[lees(2)]; r.sit.contactloos = !!lees(1); r.sit.wand = KM_WAND[lees(2)] || ""; }
        r.sit.eig = new Set(m.vooraf); if (lees(1)) { r.sit.eig = new Set(); for (let n = 0; n < 24; n++) if (lees(1) && tb.eig[n]) r.sit.eig.add(tb.eig[n]); }
        r.sitGezien = !!lees(1);
      }
      if (lees(1)) {
        const serie = tb.series[lees(6)]; r.model = data.modellen.find((y) => y.id === serie); if (!r.model) return null;
        const kz = tb.keuzes[r.model.id];
        Object.keys(kz).forEach((g) => { const n = lees(tb.bits[r.model.id][g]); if (!n) return; if (optie(r.model, g, kz[g][n - 1])) r.k[g] = kz[g][n - 1]; else r.mist = true; });
        if (lees(1)) r.k.E = lees(1) ? lees(12) * 10 : lees(16);
        if (lees(1)) r.k.R = lees(10);
        if (lees(1)) r.k.K = lees(9);
        if (lees(1)) { const n = lees(4); for (let i = 0; i < n; i++) r.toe.push(tb.toe[r.model.id][lees(6)]); }
        r.toeGezien = !!lees(1);
      }
      if (r.medium && b.length - p >= 2) r.sit.plek = KM_PLEK[lees(2)] || "";
      return r;
    } catch (e) { return null; }
  }
  function openKenmerk(r) {            // zelfde scherm als bij de klant
    const m = data.media.find((y) => y.id === r.medium);
    branche = m ? m.branches[0] : ""; medium = r.medium; nieuwBegin(); sit = r.sit; sitGezien = r.sitGezien; model = r.model; k = Object.assign({}, r.k);
    let mist = r.mist;
    if (model) { opschonen(); mist = mist || Object.keys(r.k).some((g) => k[g] !== r.k[g]); r.toe.forEach((c) => { if (toebehorenLijst().some((a) => a.code === c)) toe.add(c); else mist = true; }); toeGezien = r.toeGezien; }
    stap = model ? stappen().slice(0, -1).find((q) => !gekozen(q)) || "klaar" : sitGezien ? "model" : "situatie";
    teken(); document.querySelector(".configpaneel").scrollTop = 0;
    if (mist) uitleg(t("kenmerkOud"));
  }
  function kenmerkRegel() {            // alleen op het laatste scherm en als samen kijken niet lukt (Frank 26-12)
    const kn = maakKenmerk(); if (!kn) return null;
    const b = el("p", "kenmerk-regel prijs-noot"), c = el("strong", "kenmerk-code", kn), kp = el("button", "link-knop", t("kenmerkKopieer"));
    kp.type = "button"; kp.title = t("kenmerkUitleg");
    kp.onclick = async () => { try { await navigator.clipboard.writeText(kn); kp.textContent = t("gekopieerd"); } catch (e) { const s2 = getSelection(), g = document.createRange(); g.selectNodeContents(c); s2.removeAllRanges(); s2.addRange(g); } };
    b.append(t("kenmerk") + ": ", c, " ", kp, el("span", "klein", t("kenmerkUitleg")));
    return b;
  }
  window.DINEL_KENMERK = { maak: maakKenmerk, lees: leesKenmerk, open: openKenmerk, toestand: () => ({ medium: medium || "", sit: Object.assign({}, sit, { eig: [...sit.eig].sort() }), sitGezien, model: model && model.id, k: Object.assign({}, k), toe: [...toe].sort(), toeGezien, stap }) };

  // ── samen kijken: klant en medewerker op hetzelfde scherm (Frank 26-12), verbinding in samen.js ──
  const samen = { kanaal: null, nr: "", ik: Math.random().toString(36).slice(2, 10), n: 0, laatst: "", online: false, anderen: {}, gast: false, fout: "", bezig: false, klok: 0, sinds: 0, hoi: 0, vraag: null, vraagKlaar: 0, antw: null, beantwoord: {}, klantTaal: "", taalWeg: "", tweede: true };
  const eigenMedium = () => !!med() && !data.kenmerk.media.includes(medium);      // intern met Claude opgezocht: de website kent het niet
  const staatNu = () => ({ b: branche, m: medium, s: { d: sit.doel, q: sit.plek, x: sit.ex, t: sit.temp, h: sit.hoog, c: sit.contactloos, w: sit.wand, e: [...sit.eig].sort() }, g: sitGezien, o: model ? model.id : null, k: Object.keys(k).sort().map((q) => [q, k[q]]), a: [...toe].sort(), z: toeGezien, p: stap });
  const staatTekst = (o) => { try { return JSON.stringify([o.b, o.m, o.s.d, o.s.q, o.s.x, o.s.t, o.s.h, o.s.c, o.s.w, o.s.e, o.g, o.o, o.k, o.a, o.z, o.p]); } catch (e) { return ""; } };
  function zetStaat(o) {               // alleen waarden die in de configurator bestaan; al het andere wordt geweigerd
    if (!o || typeof o !== "object" || !o.s || typeof o.s !== "object") return false;
    const m = o.o == null ? null : data.modellen.find((q) => q.id === o.o), nl = (x) => x === null || x === "";
    if (m === undefined || !(nl(o.b) || data.branches.some((q) => q.id === o.b)) || !(nl(o.m) || data.media.some((q) => q.id === o.m))) return false;
    const vak = {}, oudeStap = stap, s = o.s, lijst = (x) => (Array.isArray(x) ? x.slice(0, 40) : []);
    document.querySelectorAll("#opties [id^='f-']").forEach((i) => { vak[i.id] = i.type === "checkbox" ? i.checked : i.value; });      // half ingevuld formulier niet kwijtraken
    if (medium !== o.m || branche !== o.b) { branche = o.b; medium = o.m; nieuwBegin(); }
    sit = { doel: data.doelen.some((d) => d.id === s.d) ? s.d : "", plek: ["boven", "zij"].includes(s.q) ? s.q : "", ex: s.x === true, temp: KM_TEMP.includes(s.t) ? s.t : 60, hoog: HOOGTES.includes(s.h) ? s.h : null, contactloos: s.c === true, wand: ["metaal", "kunststof"].includes(s.w) ? s.w : "", eig: new Set(lijst(s.e).filter((i) => data.eigenschappen.some((e) => e.id === i))) };
    if (model !== m) adviesX = null;
    sitGezien = o.g === true; model = m; k = {}; toe = new Set(); toeGezien = false;
    if (m) {
      lijst(o.k).forEach((q) => {
        if (!Array.isArray(q)) return;
        const [g, w] = q;
        if (["E", "R", "K"].includes(g) ? Number.isInteger(w) && w > 0 && w <= 100000 : typeof g === "string" && typeof w === "string" && segm(m, g) && optie(m, g, w)) k[g] = w;
      });
      opschonen();
      const kan = new Set(toebehorenLijst().map((a) => a.code));
      lijst(o.a).forEach((c) => { if (kan.has(c)) toe.add(c); });
      toeGezien = o.z === true;
    }
    const l = stappen();
    const eerst = l.findIndex((q) => !gekozen(q)), wil = l.indexOf(o.p);      // nooit verder dan wat er is ingevuld
    stap = l[wil < 0 || eerst >= 0 && wil > eerst ? Math.max(0, eerst) : wil];
    teken();
    if (stap !== oudeStap) document.querySelector(".configpaneel").scrollTop = 0;
    Object.keys(vak).forEach((i) => { const v = $(i); if (v) { if (v.type === "checkbox") v.checked = vak[i]; else v.value = vak[i]; } });
    return true;
  }
  // elk bericht: wie (i), rol (r: e = Ebora, k = klant), taal (l) en, van Ebora, de vraag die de klant te zien krijgt (q)
  function samenStuur(soort, extra) {
    if (!samen.kanaal) return;
    samen.taalWeg = taal;
    samen.kanaal.stuur(Object.assign({ i: samen.ik, a: soort, r: S.intern ? "e" : "k", l: taal }, S.intern ? { q: samen.vraag } : {}, soort === "staat" ? { n: samen.n, d: staatNu() } : {}, extra || {}));
  }
  const vraagSleutel = (id) => { const L = window.DINEL_VRAGENLIJST, eigen = (x) => Object.prototype.hasOwnProperty.call(L, x); if (eigen(id)) return id; return Object.keys(L).sort((x, y) => y.length - x.length).find((x) => data.eigenschappen.some((e) => e.id === id) && id.startsWith(x)) || null; };
  const vraagTekst = (id, tl, n) => { const v = window.DINEL_VRAGENLIJST[vraagSleutel(id)]; return (v[tl] || v.nl).map((x) => x.replace("{n}", n)); };
  function samenBericht(d) {
    if (typeof d.i !== "string" || d.i.length > 12 || d.i === samen.ik) return;
    const nieuw = !samen.anderen[d.i], begin = (o) => !!o && o.b === null && !o.o;
    if (d.a === "weg") delete samen.anderen[d.i]; else samen.anderen[d.i] = Date.now();
    if (d.a === "hoi") samenStuur(samen.n && !eigenMedium() ? "staat" : "leef");
    else if (d.a === "staat" && nieuw) samenStuur("leef");
    if (S.intern && d.r === "k" && Object.prototype.hasOwnProperty.call(T, d.l) && d.l !== samen.klantTaal) { samen.klantTaal = d.l; if (samen.n) teken(); else tekenVragen(); }
    // nieuwste wijziging wint; tegelijk gewijzigd: vaste volgorde, zodat beide kanten op hetzelfde uitkomen
    if (d.a === "staat" && Number.isInteger(d.n) && d.n > 0 && d.n < 1e9 && (d.n > samen.n || d.n === samen.n && d.i > samen.ik)) {
      if (samen.gast && !S.intern && !samen.n && begin(d.d) && !begin(staatNu())) { samen.n = d.n; samen.laatst = ""; }      // klant had al gekozen en Ebora begint net: keuzes van de klant houden
      else if (staatTekst(d.d) === staatTekst(staatNu()) || zetStaat(d.d)) { samen.n = d.n; samen.laatst = staatTekst(staatNu()); }
    }
    if (!S.intern && d.r === "e" && "q" in d) {        // vraag van Ebora: alleen een naam uit de vaste lijst, de tekst komt uit vragen.js
      const q = d.q, goed = q && typeof q === "object" && typeof q.i === "string" && q.i.length < 60 && Number.isInteger(q.s) && vraagSleutel(q.i) ? { i: q.i, s: q.s, n: KM_TEMP.includes(q.n) ? q.n : "" } : null;
      if ((goed && goed.s) !== (samen.vraag && samen.vraag.s) && !(goed && goed.s <= samen.vraagKlaar)) { samen.vraag = goed; tekenVragen(); if (goed) $("slim").scrollIntoView({ block: "nearest", behavior: "smooth" }); }
    }
    if (S.intern && d.a === "antwoord" && samen.vraag && d.s === samen.vraag.s && ["ja", "nee", "onbekend", "boven", "zij", "meten", "schakelen"].includes(d.w)) { samen.antw = { id: samen.vraag.i, n: samen.vraag.n, w: d.w }; samen.beantwoord[samen.vraag.i] = d.w; samen.vraag = null; samenStuur("leef"); tekenVragen(); }
    tekenSamen();
  }
  function samenTik() {                // eigen wijziging doorgeven; elke 6 s laten weten dat we er nog zijn
    if (!samen.kanaal) return;
    const nu = staatTekst(staatNu()), tijd = Date.now();
    if (samen.online && nu !== samen.laatst && (samen.n || !samen.gast) && !eigenMedium()) { samen.laatst = nu; samen.n++; samenStuur("staat"); }
    if (samen.online && (tijd - samen.hoi > 6000 || samen.taalWeg !== taal)) { samen.hoi = tijd; samenStuur(samen.n ? "leef" : "hoi"); }
    const oud = klantErbij();
    Object.keys(samen.anderen).forEach((i) => { if (tijd - samen.anderen[i] > 20000) delete samen.anderen[i]; });
    if (oud !== klantErbij()) tekenVragen();
    tekenSamen();
  }
  const klantErbij = () => !!samen.kanaal && Object.keys(samen.anderen).length > 0;
  const samenLeeg = () => ({ n: 0, laatst: "", online: false, anderen: {}, fout: "", hoi: 0, vraag: null, vraagKlaar: 0, antw: null, beantwoord: {}, klantTaal: "", taalWeg: taal });
  function samenOpen(nr, gast) {
    if (samen.kanaal) samenStop();
    Object.assign(samen, samenLeeg(), { nr, gast, sinds: Date.now() });
    samen.kanaal = window.DINEL_KANAAL(nr, samenBericht, (aan) => { const eerst = aan && !samen.online; samen.online = aan; if (eerst) { samen.hoi = Date.now(); samenStuur("hoi"); } tekenSamen(); });
    clearInterval(samen.klok); samen.klok = setInterval(samenTik, 300);
    tekenSamen();
  }
  async function samenBegin() {        // vrij nummer zoeken: reageert er iemand, dan is het in gebruik
    samen.bezig = true; samen.fout = ""; tekenSamen();
    for (let p = 0; p < 5; p++) {
      const nr = String(1000 + Math.floor(Math.random() * 9000)), tot = Date.now() + 9000;
      let bezet = false, aan = false;
      const proef = window.DINEL_KANAAL(nr, () => { bezet = true; }, (x) => { if (x && !aan) { aan = true; proef.stuur({ i: samen.ik, a: "hoi" }); } });
      while (!aan && Date.now() < tot) await new Promise((r) => setTimeout(r, 100));
      if (aan) await new Promise((r) => setTimeout(r, 900));
      proef.stop();
      if (!aan) break;
      if (!bezet) { samen.bezig = false; return samenOpen(nr, false); }
    }
    samen.bezig = false; samen.fout = "samenFout"; tekenSamen();
  }
  function samenStop() {
    if (samen.kanaal) { samen.vraag = null; samenStuur("weg"); samen.kanaal.stop(); }
    clearInterval(samen.klok); const tweede = !!andereTaal(); samen.kanaal = null; samen.nr = ""; Object.assign(samen, samenLeeg(), { beantwoord: samen.beantwoord });      // antwoorden uit het gesprek blijven staan na ophangen
    tekenSamen(true); if (tweede) teken(); else tekenVragen();
  }
  window.addEventListener("pagehide", () => { if (samen.kanaal) samenStuur("weg"); });
  const isMeekijk = (x) => /^\s*\d{4}\s*$/.test(x);
  const metTel = (cls, sleutel) => { const p = el("p", cls), [a, b] = t(sleutel).split("{t}"), l = el("a", null, S.telefoon); l.href = "tel:" + S.telefoon.replace(/[^+\d]/g, ""); p.append(a); if (b != null) p.append(l, b); return p; };
  let samenBeeld = "";
  function tekenSamen(altijd) {        // bovenaan in het blauwe vlak
    const b = $("samen"), er = klantErbij(), zoekt = samen.kanaal && samen.gast && !samen.n, lang = zoekt && Date.now() - samen.sinds > 7000, ander = S.intern && er && samen.klantTaal && samen.klantTaal !== taal;
    const beeld = [taal, samen.nr, samen.bezig, samen.online, er, zoekt, lang, samen.fout && samen.fout + maakKenmerk(), !!samen.kanaal, eigenMedium(), ander && samen.klantTaal].join("|");
    if (!altijd && beeld === samenBeeld) return;      // niet hertekenen terwijl iemand typt
    samenBeeld = beeld; b.textContent = ""; b.className = "samen" + (samen.kanaal ? " aan" : "") + (er && !zoekt ? " samen-er" : "");
    const knop = (cls, x, doe) => { const q = el("button", cls, x); q.type = "button"; q.onclick = doe; return q; };
    const invul = (label, ph, knopnaam, doe) => {
      const f = el("form", "meekijken"), l = el("label", null, label), i = el("input", "form-invoer"), k2 = el("button", "samen-knop", knopnaam), fout = el("p", "meekijk-fout");
      i.type = "text"; i.id = l.htmlFor = "meekijk-invoer"; i.placeholder = ph; i.autocomplete = "off"; i.spellcheck = false; k2.type = "submit"; fout.setAttribute("role", "alert");
      f.onsubmit = (ev) => { ev.preventDefault(); fout.textContent = ""; if (!i.value.trim()) return i.focus(); if (isMeekijk(i.value)) return samenOpen(i.value.trim(), true); fout.textContent = doe(i.value) || ""; };
      f.append(l, i, k2, fout); return f;
    };
    if (samen.kanaal) {
      const tk = !samen.online ? "samenVerbinden" : lang ? "samenNiet" : zoekt ? "samenVerbinden" : er ? (S.intern ? "samenKlant" : "samenEr") : samen.gast ? "samenWeg" : S.intern ? "samenWachtKlant" : "samenWacht";
      const st = el("span", "samen-stand", t(tk)), rij = el("div", "samen-rij"); st.setAttribute("role", "status");
      rij.append(el("strong", "samen-nr", samen.nr), knop("link-knop", t("samenStop"), samenStop));
      b.append(el("span", "samen-kop", t("meekijkId")), rij, st);
      if (!samen.gast && !er) b.append(S.intern ? el("p", "prijs-noot", "Geef dit nummer door aan de klant. De klant vult het op de website in, bovenaan in het blauwe vlak.") : metTel("prijs-noot", "samenNoem"));
      if (ander) { const l = el("label", "samen-taal"), v = el("input"); v.type = "checkbox"; v.checked = samen.tweede; v.onchange = () => { samen.tweede = v.checked; teken(); }; l.append(v, "De klant kijkt in het " + { nl: "Nederlands", en: "Engels", de: "Duits" }[samen.klantTaal] + ". Toon ook die teksten."); b.append(l); }
      if (S.intern && eigenMedium()) b.append(el("p", "let-op", "Dit medium is met Claude opgezocht en staat niet op de website. De klant ziet dit scherm daarom niet. Kies samen het medium uit de lijst dat er het meest op lijkt."));
      return;
    }
    b.append(el("span", "samen-kop", S.intern ? "Samen kijken met de klant" : t("samenTitel")));
    const maak = knop(S.intern ? "samen-los" : "samen-knop", samen.bezig ? t("samenVerbinden") : S.intern ? "Of maak een nummer voor de klant" : t("samenKnop"), samenBegin); maak.disabled = samen.bezig;
    if (S.intern) {
      b.append(invul("Nummer van de klant", "Meekijk-ID, 4 cijfers", "Meekijken", (w) => { const r = leesKenmerk(w); if (!r) return "Dit klopt niet. Een Meekijk-ID heeft 4 cijfers."; openKenmerk(r); }), maak);
      if (samen.fout) b.append(el("p", "meekijk-fout", "Verbinden lukt nu niet. Probeer het zo nog eens, of vraag de klant om het kenmerk."));
    } else {
      b.append(metTel("prijs-noot", samen.fout || "samenUitleg"), maak, invul(t("samenVul"), t("samenPh"), t("samenMee"), () => t("samenCijfers")));
      const kr = samen.fout && kenmerkRegel(); if (kr) b.append(kr);
    }
  }
  window.DINEL_SAMEN = { staat: staatNu, zet: zetStaat, info: () => ({ nr: samen.nr, n: samen.n, online: samen.online, anderen: Object.keys(samen.anderen).length, klantTaal: samen.klantTaal, vraag: samen.vraag && samen.vraag.i }) };

  // ── intern: kijkt de klant in een andere taal, dan staat die tekst er klein onder (Frank 26-12) ──
  const andereTaal = () => (S.intern && samen.kanaal && samen.tweede && samen.klantTaal && samen.klantTaal !== taal ? samen.klantTaal : "");
  function tekenTweede(doos) {         // zelfde scherm nog eens tekenen in de andere taal, buiten beeld, en de verschillen erbij zetten
    const a = andereTaal(); if (!a) return;
    const mij = [taal, laatsteAdvies, knopTekst, toeGezien], u = $("stap-uitleg"), uit = [u.hidden, u.textContent], b = el("div", "opties"), letters = (x) => x.replace(/[^\p{L}]/gu, "").toLowerCase();
    let titel = "", uitl = "", gelukt = false;
    try {
      taal = a; u.textContent = ""; u.hidden = true;
      if (stap === "klaar") S.intern = false;           // geen tweede offertevak: alleen de samenvatting wordt vergeleken
      titel = stapKop(); tekenStap(b); uitl = u.hidden ? "" : u.textContent; gelukt = true;
    } catch (e) { console.warn("tweede taal", e); }
    finally { S.intern = true; [taal, laatsteAdvies, knopTekst, toeGezien] = mij; u.hidden = uit[0]; u.textContent = uit[1]; }
    if (!gelukt) return;
    const erbij = (na, x) => { const s2 = el("span", "andere-taal", x.trim()); s2.lang = a; na.after(s2); }, werk = [];
    const paar = (x, y) => {
      if (x.nodeType === 3 && y.nodeType === 3) { if (letters(y.textContent) && letters(x.textContent) !== letters(y.textContent)) werk.push([x, y.textContent]); return; }
      if (x.nodeType !== 1 || y.nodeType !== 1 || x.tagName !== y.tagName || /^(INPUT|SELECT|TEXTAREA|SVG|IMG)$/i.test(x.tagName) || x.classList.contains("ai-vak")) return;
      const p = [...x.childNodes], q = [...y.childNodes]; if (p.length === q.length) p.forEach((c, n) => paar(c, q[n]));
    };
    if (stap === "klaar") { const x = doos.querySelector(".samenvatting-kaart"), y = b.querySelector(".samenvatting-kaart"); if (x && y) paar(x, y); } else paar(doos, b);
    werk.forEach(([x, y]) => erbij(x, y));
    const kop = $("stap-titel"); if (letters(titel) !== letters(kop.textContent)) erbij(kop.firstChild, titel);
    if (uitl && !u.hidden && u.firstChild && letters(uitl) !== letters(u.textContent)) erbij(u.firstChild, uitl);
  }

  // ── intern: slimme vragen per stap. Het advies rekent uit welke vragen iets kunnen veranderen ──
  function pasVraagToe(id, w) {        // antwoord van de klant (of een klik van de medewerker) verwerken in de situatie
    if (S.intern && id.startsWith("v-")) { samen.beantwoord[id] = w; if (samen.vraag && samen.vraag.i === id) { samen.vraag = null; samenStuur("leef"); } return tekenVragen(); }
    if (w === "onbekend") return;
    if (id === "plek" && ["boven", "zij"].includes(w)) sit.plek = w;
    else if (id === "doel" && doelen().some((d) => d.id === w)) sit.doel = w;
    else if (id === "ex") sit.ex = w === "ja";
    else if (id === "los") sit.contactloos = w === "ja";
    else if (id === "warm") { if (w === "ja") sit.temp = KM_TEMP[Math.min(KM_TEMP.length - 1, KM_TEMP.indexOf(sit.temp) + 1)]; }
    else if (id === "wand") { if (w === "ja") sit.wand = "metaal"; }
    else if (data.eigenschappen.some((e) => e.id === id)) { if (w === "ja") sit.eig.add(id); else sit.eig.delete(id); }
    else return;
    teken();
  }
  const VRAAG_KNOPPEN = (id) => (id === "plek" ? ["boven", "zij"] : id === "doel" ? doelen().map((d) => d.id).filter((x) => x !== "overig") : ["ex", "los", "warm", "wand"].includes(id) || id.startsWith("v-") || data.eigenschappen.some((e) => e.id === id) ? ["ja", "nee"] : []);
  const antwoordTekst = (w) => ({ ja: t("ja"), nee: t("nee"), onbekend: t("weetNiet"), boven: t("plekken")[1], zij: t("plekken")[2] }[w] || lab((data.doelen.find((d) => d.id === w) || {}).naam));
  // verder in gesprek na de configuratie: productgroepen die bij de branche horen; stortgoed heeft eigen vragen
  const VERDER = { voeding: ["afsluiter", "druktemp", "kijkglas"], water: ["flow", "analyse", "leiding"], chemie: ["leiding", "afsluiter", "veilig"], petro: ["slang", "veilig", "filter"], farma: ["afsluiter", "kijkglas", "druktemp"], verwarming: ["stoom", "druktemp", "veilig"], transport: ["slang", "filter", "flow"], bouw: ["slangafsluiter", "perslucht", "afsluiter"], machine: ["perslucht", "druktemp", "filter"], kunststof: ["perslucht", "slangafsluiter", "filter"] };
  const verderVragen = () => ["v-storing"].concat((med() && med().stort ? ["slangafsluiter", "perslucht", "filter"] : VERDER[branche] || ["afsluiter", "flow", "druktemp"]).map((x) => "v-" + x), "v-project").map((id) => ({ id, verder: true, knoppen: ["ja", "nee"] }));
  function gespreksnotitie() {
    const r = Object.keys(samen.beantwoord).filter((id) => id.startsWith("v-")).map((id) => "- " + vraagTekst(id, "nl", "")[0] + " " + { ja: "Ja", nee: "Nee", onbekend: "Weet de klant niet" }[samen.beantwoord[id]]);
    return ["Gespreksnotitie Dinel-configurator, " + new Date().toLocaleDateString("nl-NL"), (med() ? "Medium: " + med().naam.nl + ". " : "") + (model ? "Bestelcode: " + codeVan(model, k) : "")].concat(r).join("\n");
  }
  let vraagKlok = 0;
  function slimmeVragen() {            // [{id, controle, knoppen: [antwoord], doe}], belangrijkste eerst
    const uit = [], mm = med(), vast = (...l) => l.map((id) => ({ id }));
    if (stap === "branche" || stap === "medium") return vast("puur", "doel", "vervang").map((v) => (v.id === "doel" ? { id: "doel", open: true } : v));
    if ((stap === "situatie" || stap === "model") && mm) {
      if (!sit.doel) return [{ id: "doel", knoppen: VRAAG_KNOPPEN("doel") }];
      if (sit.doel === "overig") return [];
      const nu = rangschik(sit), top = nu[0] && nu[0].m.id, ids = nu.map((c) => c.m.id);
      if (!sit.plek) uit.push({ id: "plek", gewicht: 2000, knoppen: ["boven", "zij"] });
      if (sit.doel === "meten" && !sit.hoog) uit.push({ id: mm.stort ? "hoogsilo" : "hoog", gewicht: 1000, naar: stap === "model" });
      const proef = (id, anders, w, factor, controle) => {      // alleen vragen wat het advies kan veranderen; het scherm laat zien wat er verandert
        const dan = rangschik(Object.assign({}, sit, anders)), t2 = dan[0] && dan[0].m.id, weg = ids.filter((i) => !dan.some((c) => c.m.id === i));
        if (t2 === top && !weg.length) return;
        uit.push({ id, controle, geen: !t2, gewicht: ((t2 !== top ? 100 : 0) + weg.length) * factor, knoppen: [w] });
      };
      if (!sit.ex) proef("ex", { ex: true }, "ja", mm.brandbaar || mm.stofex ? 5 : 1);
      const warm = KM_TEMP[KM_TEMP.indexOf(sit.temp) + 1];
      if (warm) proef("warm", { temp: warm }, "ja", hygienisch(sit) ? 4 : 1);
      if (!sit.contactloos) proef("los", { contactloos: true }, "ja", 0.4);
      if (sit.doel === "schakelen" && !sit.wand) proef("wand", { wand: "metaal" }, "ja", 1);
      eigLijst().forEach((e) => {
        const eig = new Set(sit.eig);
        if (eig.has(e.id)) { eig.delete(e.id); proef(e.id, { eig }, "nee", 0.3, true); }
        else { eig.add(e.id); proef(e.id, { eig }, "ja", e.id.startsWith("liquid-gases") || e.id.startsWith("aggressive") ? 0.2 : 1); }
      });
      // wat de klant al beantwoordde niet nog eens vragen
      return uit.filter((v) => !["nee", "ja"].includes(samen.beantwoord[v.id])).sort((a, b) => b.gewicht - a.gewicht).slice(0, 5);
    }
    if (stap === "klaar") return vast("stuks", "wanneer", "mail").concat(verderVragen());
    return window.DINEL_VRAGENLIJST["k-" + stap] ? vast("k-" + stap) : [];
  }
  function tekenVragen() {             // onderaan in het blauwe vlak
    const b = $("slim");
    clearTimeout(vraagKlok);
    if (!data) return;
    if (!S.intern) {                   // website: de vraag die Ebora nu laat zien, met antwoordknoppen
      const q = samen.kanaal && samen.vraag; b.textContent = ""; b.hidden = !q; if (!q) return;
      const kn = el("div", "slim-knoppen"), klaar = (w) => { samen.vraagKlaar = q.s; samen.vraag = null; samenStuur("antwoord", { s: q.s, w }); tekenVragen(); pasVraagToe(q.i, w); };
      const l = VRAAG_KNOPPEN(q.i); if (l.length) l.concat("onbekend").forEach((w) => { const k2 = el("button", "slim-knop", antwoordTekst(w)); k2.type = "button"; k2.onclick = () => klaar(w); kn.append(k2); });
      const [v, w] = vraagTekst(q.i, taal, q.n);
      b.append(el("h3", null, t("eboraVraagt")), el("strong", "slim-vraag", v), el("p", "klein", w), l.length ? kn : el("p", "prijs-noot", t("zegHet")));
      b.setAttribute("role", "status"); return;
    }
    vraagKlok = setTimeout(() => {     // na het tekenen: het scherm mag er niet op wachten
      const l = slimmeVragen(), ol = el("ol"), ol2 = el("ol"), a = andereTaal(), er = klantErbij();
      if (samen.vraag && !l.some((v) => v.id === samen.vraag.i)) { samen.vraag = null; samenStuur("leef"); }      // niet meer van belang: ook bij de klant weg
      b.textContent = ""; b.hidden = !l.length && !samen.antw;
      if (samen.antw) { const p = el("p", "klant-antwoord"); p.append(el("strong", null, "Klant antwoordt: " + antwoordTekst(samen.antw.w)), el("span", "klein", vraagTekst(samen.antw.id, taal, samen.antw.n)[0])); b.append(p); }
      l.forEach((v) => {
        const li = el("li"), n = sit.temp, [vr, wr] = vraagTekst(v.id, taal, n), tip = window.DINEL_VRAGENLIJST[vraagSleutel(v.id)].tip;
        li.append(el("strong", null, (v.controle ? "Even controleren: " : "") + (v.controle ? klein(vr) : vr)), el("span", "klein", wr + (v.id === "wanneer" ? " De levertijd is " + lab(S.levertijd) + "." : "") + (v.geen ? " Let op: dan past geen enkele serie en is overleg met Dinel nodig." : "")), ...(tip ? [el("span", "klein slim-tip", "Tip: " + tip)] : []));
        if (a) { const x = vraagTekst(v.id, a, n), s2 = el("span", "andere-taal"); s2.lang = a; s2.append(el("strong", null, x[0]), " " + x[1]); li.append(s2); }
        const kv = el("div", "slim-knoppen");
        (v.knoppen || []).forEach((w) => { const kn = el("button", "slim-knop" + (v.verder && samen.beantwoord[v.id] === w ? " gekozen" : ""), v.controle ? "Nee, klopt niet" : v.id === "plek" ? (w === "boven" ? "Van bovenaf" : "Zijkant") : antwoordTekst(w)); kn.type = "button"; kn.onclick = () => pasVraagToe(v.id, w); kv.append(kn); });
        if (v.naar) { const kn = el("button", "slim-knop", "Invullen"); kn.type = "button"; kn.onclick = () => { stap = "situatie"; teken(); }; kv.append(kn); }
        if (er) {                        // vinkje: vraag op het scherm van de klant zetten, in de taal van de klant
          const lb = el("label", "toon-klant"), c = el("input"); c.type = "checkbox"; c.checked = !!samen.vraag && samen.vraag.i === v.id;
          c.onchange = () => { samen.antw = null; samen.vraag = c.checked ? { i: v.id, n, s: Date.now() % 1e9 } : null; samenStuur("leef"); tekenVragen(); };
          lb.append(c, "Toon bij de klant"); kv.append(lb);
        }
        if (kv.childNodes.length) li.append(kv);
        if (v.verder && samen.beantwoord[v.id] === "onbekend") kv.append(el("span", "klein", "Klant weet het niet"));
        (v.verder ? ol2 : ol).append(li);
      });
      if (l.length) b.append(el("h3", null, "Vraag dit aan de klant"), el("p", "prijs-noot", er ? "De klant ziet een vraag alleen als u het vinkje zet." : "Alleen u ziet deze vragen."), ol);
      if (ol2.childNodes.length) {
        b.append(el("h3", "slim-verder", "Verder in gesprek"), el("p", "prijs-noot", "De configuratie is klaar. Met deze vragen hoort u wat de klant nog meer nodig heeft."), ol2);
        if (Object.keys(samen.beantwoord).some((id) => id.startsWith("v-"))) {
          const kn = el("button", "link-knop", "Kopieer gespreksnotitie"); kn.type = "button";
          kn.onclick = async () => { const x = gespreksnotitie(); try { await navigator.clipboard.writeText(x); } catch (e) { const h = el("textarea"); h.value = x; document.body.append(h); h.select(); document.execCommand("copy"); h.remove(); } kn.textContent = "Gekopieerd"; };
          b.append(kn);
        }
      }
    }, 30);
  }
  window.DINEL_VRAGEN = () => slimmeVragen().map((v) => { const [vraag, waarom] = vraagTekst(v.id, taal, sit.temp); return { id: v.id, vraag, waarom, knoppen: v.knoppen || [] }; });

  // ── volledige bestelcode invoeren ────────────────────────────────────────────────────────────
  const schoonCode = (x) => x.trim().toUpperCase().replace(/[\u2010-\u2015]/g, "-").replace(/^DINEL\s+/, "").replace(/\s+/g, "").replace(/"/g, "");
  // schrijfwijzen van anderen: draad voluit bij ULM/ULS, G1-1/2, M12 voor de connector, E=100mm (zelfde als dinel_codes.py)
  function andersGeschreven(x) {
    const draad = { "01": "3/4", "02": "1", "06": "1,5", "10": "2,25" };
    return x.replace(/G1-1\/2/g, "G1,5").replace(/G2-1\/4/g, "G2,25").replace(/E=(\d+)(MM)?/, "E$1").replace(/^((?:CLS|DLS|DLM|ULM|ULS|CPS|GPLS|HLM)-.*?)-M12(?=-|$)/, "$1-C")
      .replace(/^(UL[MS]-(?:53|70)[^-]*-)(\d\d)-G(3\/4|1,5|2,25|1)(?=-)/, (h, a, b, g) => (draad[b] === g ? a + b + "-G" : h));
  }
  const leesCode = (invoer) => leesExact(schoonCode(invoer)) || leesExact(andersGeschreven(schoonCode(invoer)));
  function leesExact(doel) {           // exacte Dinel-code -> {model, keuzes}, of null
    const ont = (x) => x.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
    for (const m of data.modellen) {
      if (!doel.startsWith(schoonCode(m.id))) continue;
      const namen = [], af = m.afgeleid || {};
      const rx = m.code.split(/(\{\w+\})/).map((d) => {
        const q = d.match(/^\{(\w+)\}$/);
        if (!q) return ont(schoonCode(d));
        const g = q[1], a = af[g], codes = (l) => "(" + l.map(schoonCode).sort((x, y) => y.length - x.length).map(ont).join("|") + ")";
        namen.push(g);
        if (a && a.map) return codes(Object.values(a.map));
        if (a) return "((?:" + ont(schoonCode(a.kabel || a.bereik)) + "\\d+)?)";
        const sg = segm(m, g);
        return sg ? codes(sg.opties.map((o) => o.code)) : "(\\d+)";
      }).join("");
      const v = doel.match(new RegExp("^" + rx + "$"));
      if (!v) continue;
      const x = {}, later2 = [];
      namen.forEach((g, n) => {
        const w = v[n + 1], a = af[g];
        if (a && a.map) later2.push([a, w]);
        else if (a) { if (w) x[a.kabel ? "K" : "R"] = Number(w.slice(schoonCode(a.kabel || a.bereik).length)); }
        else if (segm(m, g)) x[g] = segm(m, g).opties.find((o) => schoonCode(o.code) === w).code;
        else x[g] = Number(w);
      });
      later2.forEach(([a, w]) => { const k2 = Object.keys(a.map).filter((c) => schoonCode(a.map[c]) === w); if (x[a.seg] == null && k2.length === 1) x[a.seg] = k2[0]; });
      return { model: m, keuzes: x };
    }
    return null;
  }
  window.DINEL_REKEN.leesCode = leesCode;
  function openCode(m, x, toeCodes) {            // naar het overzicht, of naar de eerste keuze die nog ontbreekt
    branche = medium = ""; nieuwBegin(); model = m; k = Object.assign({}, x); opschonen(); toeGezien = true;
    (toeCodes || []).forEach((c) => { if (toebehorenLijst().some((a) => a.code === c)) toe.add(c); });
    stap = stappen().slice(0, -1).find((q) => !gekozen(q)) || "klaar";
    teken(); document.querySelector(".configpaneel").scrollTop = 0;
    if (stap !== "klaar") uitleg(t("codeDeel"));
  }
  function codeVak() {
    const f = el("form", "code-vak"), l = el("label", null, t("codeVraag")), rij = el("div", "hulp-invoer"), i = el("input", "form-invoer"), b = el("button", "knop-verder", t("codeKnop")), uit = el("div", "code-uit");
    i.type = "text"; i.id = l.htmlFor = "code-invoer"; i.placeholder = t("codePh"); i.autocomplete = "off"; i.spellcheck = false; b.type = "submit"; uit.setAttribute("role", "alert");
    f.onsubmit = async (ev) => {
      ev.preventDefault(); uit.textContent = "";
      if (!i.value.trim()) return i.focus();
      if (isMeekijk(i.value)) return samenOpen(i.value.trim(), true);
      if (lijktKenmerk(i.value)) { const r = leesKenmerk(i.value); if (r) return openKenmerk(r); uit.append(el("p", null, t("kenmerkFout"))); return; }
      const g = leesCode(i.value);
      if (g) return openCode(g.model, g.keuzes);
      if (S.intern) {                  // vrij getypte of oude schrijfwijze: de server leest ruimer (dinel_codes.py)
        b.disabled = true;
        try {
          const d = await vraagServer("api/code", { code: i.value }), m = data.modellen.find((x) => x.id === d.model);
          if (!d.rest) return openCode(m, d.keuzes, d.toebehoren);
          uit.append(el("p", null, t("codeRest", { x: d.rest }))); const o = el("button", "link-knop", t("codeToch")); o.type = "button"; o.onclick = () => openCode(m, d.keuzes, d.toebehoren); uit.append(o);
        } catch (e) { uit.append(el("p", null, e.message)); }
        b.disabled = false; return;
      }
      uit.append(el("p", null, t("codeFout")));
    };
    rij.append(i, b); f.append(l, rij, uit);
    return f;
  }
  function kaart(titel, oms, nu, klik, x) {
    x = x || {};
    const b = el("button", "kaart" + (nu ? " gekozen" : "") + (x.blok ? " geblokkeerd" : "") + (x.meer ? " meer" : ""));
    b.type = "button";
    if (x.media) { const m = el("div", "media"), i = el("img"); i.src = x.media; i.alt = ""; i.loading = "lazy"; m.append(i); b.append(m); }
    if (x.meer) b.append(el("span", "vinkje"));
    const d = el("div", "details"), n = el("div", "naam");
    if (x.code) n.append(el("span", "code-chip", x.code));
    n.append(titel); d.append(n);
    if (oms) d.append(el("div", "oms" + (x.omsKlasse ? " " + x.omsKlasse : ""), oms));
    if (x.plusmin) d.append(plusMin(x.plusmin));
    if (x.meta) d.append(el("div", "model-meta", x.meta));
    if (x.blok) d.append(el("div", "blokkade", x.blok));
    b.append(d);
    if (x.prijs) b.append(el("span", "meerprijs", x.prijs));
    b.setAttribute("aria-pressed", nu ? "true" : "false");
    if (x.blok) b.setAttribute("aria-disabled", "true");
    b.onclick = () => { if (!x.blok) klik(); };
    return b;
  }
  function chips(doos, titel, opties, nu, zet) {
    const r = el("div", "bereik-suggesties filterrij");
    r.append(el("span", "filterlabel", titel));
    opties.forEach(([c, n]) => { const b = el("button", nu === c ? "actief" : "", n); b.type = "button"; b.setAttribute("aria-pressed", nu === c ? "true" : "false"); b.onclick = () => { zet(c); teken(); }; r.append(b); });
    doos.append(r);
  }
  function plusMin(pm) {               // spans: staat ook binnen een knop
    const b = el("span", "plusmin");
    [["plus", "+"], ["min", "−"]].forEach(([c, teken]) => pm[c].forEach((x) => { const r = el("span", "pm-regel pm-" + c), i = el("span", "pm-teken", teken); i.setAttribute("aria-label", t(c)); r.append(i, el("span", null, lab(x))); b.append(r); }));
    return b;
  }
  function kiesBranche(b) { if (branche !== b) { branche = b; medium = null; nieuwBegin(); } volgendeStart(); }
  function kiesMedium(m) { if (medium !== m) { medium = m; nieuwBegin(); } volgendeStart(); }
  function nieuwBegin() { model = null; k = {}; toe = new Set(); toeGezien = false; adviesX = null; laatsteAdvies = null; samen.antw = null; samen.beantwoord = {}; antwoorden = {}; antwoordenOpen = false; verwerkt = ""; voorAanpassing = null; sit = legeSituatie(); sitGezien = false; if (medium) sit.eig = new Set(med().vooraf); }
  function volgendeStart() { const l = stappen(); stap = l[l.indexOf(stap) + 1]; teken(); document.querySelector(".configpaneel").scrollTop = 0; }
  const mediumKaart = (m) => kaart(lab(m.naam), m.kenmerken.map(lab).join(" · "), medium === m.id, () => { if (!m.branches.includes(branche)) { branche = m.branches[0]; medium = null; } stap = "medium"; kiesMedium(m.id); });
  function tekenBranches(doos) {
    const rij = el("div", "zoekrij"), i = el("input", "form-invoer"), uit = el("div", "opties raster-2"), tegels = el("div", "opties raster-2");
    const tk = el("h3", "tussenkop", t("branche"));
    i.type = "search"; i.placeholder = t("zoek"); i.setAttribute("aria-label", t("zoek")); i.value = zoekterm;
    const kaal = (x) => x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const zoeken = () => {
      zoekterm = i.value; uit.textContent = "";
      const q = kaal(zoekterm.trim());
      tegels.hidden = tk.hidden = !!q; if (doos.querySelector(".direct-rij")) doos.querySelector(".direct-rij").hidden = !!q;
      if (!q) return;
      const l = data.media.filter((m) => !m.variant && TALEN.some(([c]) => kaal(m.naam[c]).includes(q)));
      l.slice(0, 12).forEach((m) => uit.append(mediumKaart(m)));
      if (!l.length) uit.append(el("p", "prijs-noot", t("zoekLeeg")));
      if (S.intern && q.length > 2) uit.append(zoekAi(zoekterm.trim()));
    };
    i.oninput = zoeken;
    rij.append(i);
    data.branches.forEach((b) => { const n = data.media.filter((m) => m.branches.includes(b.id) && !m.variant); tegels.append(kaart(lab(b.naam), n.slice(0, 4).map((m) => lab(m.naam)).join(", ") + (n.length > 4 ? " …" : ""), branche === b.id, () => kiesBranche(b.id))); });
    const alle = el("button", "knop-alle", t("alleSeries")); alle.type = "button"; alle.onclick = () => { branche = ""; medium = ""; nieuwBegin(); volgendeStart(); };
    const direct = el("div", "direct-rij"); direct.append(codeVak(), alle);
    doos.append(rij, uit);
    const eerder = S.intern ? data.media.filter((m) => m.ai && !m.variant) : [];
    if (eerder.length) { const e = el("div", "eerder"), r = el("div", "bereik-suggesties"); eerder.forEach((m) => { const b = el("button", "", lab(m.naam)); b.type = "button"; b.onclick = () => { branche = m.branches[0]; medium = null; stap = "medium"; kiesMedium(m.id); }; r.append(b); }); e.append(el("p", "prijs-noot", "Eerder opgezocht met Claude (gegevens en bronnen zijn bewaard):"), r); doos.append(e); }
    doos.append(direct, tk, tegels);
    zoeken();
  }
  // ── intern: onbekend medium laten opzoeken door Claude (dinel_medium_ai.py) ───────────────────
  function zoekAi(naam, kort) {         // kort = knop bij een andere betekenis
    const b = el("div", kort ? "ai-anders" : "ai-vak"), k1 = el("button", kort ? "klant-knop" : "knop-verder", kort ? naam : "Zoek \"" + naam + "\" op met Claude"), f = el("p", "prijs-noot", kort ? "" : "Staat het medium er niet goed bij? Claude zoekt de eigenschappen op. Dat duurt ongeveer een halve minuut en hoeft maar een keer per medium.");
    k1.type = "button"; f.setAttribute("role", "status");
    k1.onclick = async () => {
      k1.disabled = true; k1.textContent = "Claude zoekt…"; f.textContent = "Even geduld, dit duurt meestal 20 tot 60 seconden.";
      try {
        const d = await vraagServer("api/medium", { naam });
        if (!data.media.some((m) => m.id === d.medium.id)) data.media.push(d.medium);
        branche = d.medium.branches[0]; medium = null; stap = "medium"; kiesMedium(d.medium.id);
      } catch (e) { f.textContent = e.message; k1.disabled = false; k1.textContent = "Opnieuw zoeken"; }
    };
    b.append(k1, f);
    return b;
  }
  const wakker = async () => { if (S.wakker && !(await S.wakker())) throw new Error("de Dinel-configurator start niet; open hem opnieuw via het dashboardoverzicht"); };
  async function vraagServer(pad, body) {
    if (pad === "api/offerte") await wakker();      // eerst zeker weten dat hij draait: een offerte sturen we maar een keer
    const r = await fetch(pad, body ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) } : { cache: "no-store" }).catch((e) => { throw pad === "api/offerte" ? Object.assign(new Error("de verbinding viel weg. Kijk eerst in Logic4 of de offerte toch is gemaakt"), { onzeker: true }) : e; }), d = await r.json();
    if (!d.ok) throw Object.assign(new Error(d.fout || "niet gelukt"), { onzeker: d.onzeker });
    return d;
  }
  function aiBlok(m) {                 // wat Claude vond, met bronnen: de medewerker kan het nakijken
    const a = m.ai, b = el("div", "ai-vak");
    b.append(el("h4", null, "Opgezocht door Claude op " + a.op + " (zekerheid: " + a.zekerheid + ")"), ...(a.aanname ? [el("p", "let-op", "Aanname: " + a.aanname + " Klopt dit niet, typ dan een preciezere omschrijving.")] : []), el("p", null, a.uitleg), el("p", null, "Beoordeeld volgens de Dinel-tabel als: " + a.als.join(", ").toLowerCase() + "." + (a.temperatuur ? " Temperatuur: " + a.temperatuur + "." : "")));
    if (a.let_op.length) b.append(...regels("min", "!", a.let_op));
    if ((a.vragen || []).length) {
      const v = el("div", "klantvragen"), ol = el("ol"), kn = el("button", "link-knop", "Vragen kopiëren voor een mail");
      a.vragen.forEach((x) => { const li = el("li"); li.append(el("strong", null, x.vraag)); if (x.waarom) li.append(el("span", "klein", x.waarom)); const i = invoer(antwoorden[x.vraag] || "", (w) => { antwoorden[x.vraag] = w; knopTekst(); }); i.className = "form-invoer antwoord"; i.maxLength = 500; i.placeholder = "Antwoord van de klant"; i.setAttribute("aria-label", "Antwoord op: " + x.vraag); li.append(i); ol.append(li); });
      kn.type = "button"; kn.onclick = async () => { try { await navigator.clipboard.writeText(tekst); kn.textContent = "Gekopieerd"; } catch (e) { const h = el("textarea"); h.value = tekst; document.body.append(h); h.select(); kn.textContent = document.execCommand("copy") ? "Gekopieerd" : "Kopiëren lukt niet, selecteer de tekst zelf"; h.remove(); } };
      const tekst = a.vragen.map((x, n) => (n + 1) + ". " + x.vraag).join(String.fromCharCode(10));
      const inv = el("button", "link-knop"), noot = el("p", "prijs-noot", "Klik onderaan op Advies aanpassen en tonen: Claude verwerkt de antwoorden in het advies. Je ziet daarna wat er is veranderd en kunt het terugdraaien. Vul geen namen van klanten of personen in.");
      const zetOpen = () => { v.classList.toggle("open", antwoordenOpen); noot.hidden = !antwoordenOpen; inv.setAttribute("aria-expanded", String(antwoordenOpen)); inv.textContent = antwoordenOpen ? "Antwoorden verbergen" : Object.values(antwoorden).some((w) => w.trim()) ? "Antwoorden van de klant bekijken" : "Antwoorden van de klant invullen"; };
      inv.type = "button"; inv.onclick = () => { antwoordenOpen = !antwoordenOpen; zetOpen(); if (antwoordenOpen) ol.querySelector("input").focus(); };
      const knoppen = el("div", "vraag-knoppen"); knoppen.append(inv, kn); zetOpen();
      v.append(el("h4", null, "Vraag dit na bij de klant"), ol, noot, knoppen); b.append(v);
    }
    if ((a.anders || []).length) b.append(el("p", null, "Bedoel je iets anders? Klik dan hier:"), ...a.anders.map((x) => zoekAi(x, true)));
    const p = el("p", "prijs-noot", a.bronnen.length ? "Bronnen: " : "Geen bronnen gevonden: controleer dit zelf.");
    a.bronnen.forEach((x, n) => { const l = el("a", null, x.titel); l.href = x.url; l.target = "_blank"; l.rel = "noopener noreferrer"; p.append(n ? ", " : "", l); });
    const o = el("button", "link-knop", "Klopt dit niet? Opnieuw opzoeken"); o.type = "button";
    o.onclick = async () => {
      o.disabled = true; o.textContent = "Claude zoekt opnieuw…";
      try { const d = await vraagServer("api/medium", { naam: m.naam.nl, opnieuw: true }); data.media = data.media.filter((x) => x.id !== m.id && x.id !== d.medium.id).concat(d.medium); branche = d.medium.branches[0]; medium = null; stap = "medium"; kiesMedium(d.medium.id); }
      catch (e) { o.disabled = false; o.textContent = "Niet gelukt: " + e.message + " Nogmaals proberen"; }
    };
    b.append(p, o);
    return b;
  }
  function tekenMedia(doos) {
    doos.classList.add("raster-2");
    data.media.filter((m) => m.branches.includes(branche) && !m.variant).forEach((m) => doos.append(mediumKaart(m)));
    doos.append(kaart(t("anders"), t("alleSeries"), medium === "", () => kiesMedium("")));
  }
  function uitklap(titel, open, vul) { const d = el("details", "uitklap"), s = el("summary", null, titel); d.open = open; d.append(s); vul(d); return d; }
  // ── situatie en advies: welke serie past, en waarom ──────────────────────────────────────────
  const HOOGTES = [1, 2, 3, 6, 10, 20, 30];                                            // 30 = meer dan 20 m
  const hoogteTekst = (h) => (h === 30 ? t("meer20") : t("tot", { n: h + " m" }));
  const eigLijst = () => { const mm = med(); return data.eigenschappen.filter((e) => !mm || mm.situatie && !e.stort || !mm.situatie && e.stort === mm.stort); };
  const klein = (x) => (taal === "de" ? x : x[0].toLowerCase() + x.slice(1));
  const eigNamen = (l) => l.map((e) => klein(lab(e.naam))).join(" · ");
  function plekMag(m, plek, key, code) {      // montage volgens het datablad; Dinel zegt er niets over = niet uitsluiten
    const g = m.montage; if (!plek || !g) return true;
    const w = key && g[key] && g[key][code] || g.serie;
    return w.includes(plek === "boven" ? "b" : "z");
  }
  function geschiktVoor(m, s) {
    if (m.doel !== "overig" && !plekMag(m, s.plek)) return false;
    if (s.doel && m.doel !== s.doel || s.ex && !m.atex || s.contactloos && !m.contactloos || s.wand === "metaal" && m.doorwand || med() && !oordeel(m)) return false;
    // 0 = Dinel raadt het af; geen oordeel (undefined) = wel tonen, met de voorwaarde "navragen". Behalve bij explosief stof.
    if (m.doel !== "overig" && !data.eigenschappen.every((e) => !s.eig.has(e.id) || e.series[m.id] > 0 || e.series[m.id] === undefined && !e.id.startsWith("flammable"))) return false;
    return !(s.temp > m.tmax) || (segm(m, "perf") || { opties: [] }).opties.some((o) => o.code.includes("T"));
  }
  const perfPast = (m, s, code) => (code[0] === "X") === !!s.ex && code.includes("T") === s.temp > m.tmax;
  const hygienisch = (s) => [...s.eig].some((i) => i.startsWith("hygienic"));
  const triClamp = (m) => (segm(m, "proc") || { opties: [] }).opties.some((o) => o.code.startsWith("Cl"));
  function voorbeeld(m, s) {          // goedkoopste uitvoering die bij de situatie past: {x, prijs, w}; null = kan niet
    const meten = m.doel === "meten", h = meten ? s.hoog || 1 : 0, perf = segm(m, "perf"), els = segm(m, "el");
    let beste = null;
    (perf ? perf.opties.map((o) => o.code).filter((c) => perfPast(m, s, c)) : [null]).forEach((pc) => (els ? els.opties.map((o) => o.code).filter((c) => plekMag(m, s.plek, "el", c)) : [null]).forEach((ec) => {
      const w = !med() ? 2 : ec == null ? oordeel(m) : oordeel(m, ec) || 0;
      if (!w) return;
      const x = {}, zet = (key, c) => { const o = optie(m, key, c); if (!o || !mogelijk(m, key, o, x)) return false; x[key] = c; return true; };
      if (pc != null && !zet("perf", pc) || ec != null && !zet("el", ec)) return;
      const p = lengteVan(m, x);
      if (m.lengte && !p) return;
      if (p && p.vast) { if (meten) return; x.E = p.vast[0].mm; } else if (p) { if (h * 1000 > p.max) return; x.E = Math.max(p.min, h * 1000); }
      for (const g of m.segmenten) {
        if (x[g.key] != null) continue;
        const cl = g.key === "proc" && hygienisch(s) && g.opties.some((o) => o.code.startsWith("Cl") && mogelijk(m, g.key, o, x));      // hygiënisch: met Tri-Clamp
        const l = g.opties.filter((o) => mogelijk(m, g.key, o, x) && plekMag(m, s.plek, g.key, o.code) && (!cl || o.code.startsWith("Cl")) && (g.key !== "bereikmax" || parseInt(o.code, 10) >= h)).sort((a, b) => (optiePrijs(a, x) == null ? 1e9 : optiePrijs(a, x)) - (optiePrijs(b, x) == null ? 1e9 : optiePrijs(b, x)));
        if (!l.length) return;
        x[g.key] = l[0].code;
      }
      if (heeftBereik(m, x)) {
        const b = m.bereik, g = b.per ? b.per[x[b.per.seg]] || [1, 1000] : [b.min, b.max];
        x.R = Math.max(g[0], h * 10);
        if (b.stappen) x.R = b.stappen.find((r) => r >= x.R) || x.R;
        if (x.R > g[1]) return;
      }
      if (heeftKabel(m, x)) { const n = Math.max(kabelIncl(m, x) || 1, m.bereik && !m.bereik.per ? h : 1); x.K = m.kabel.keuze ? m.kabel.keuze.find((c) => c >= n) || m.kabel.keuze[m.kabel.keuze.length - 1] : n; }
      let prijs = bereken(m, x);
      const extra = m.nodig && data.toebehoren.find((a) => a.code === m.nodig);
      if (prijs != null && extra) prijs += extra.prijs;
      const c = { x, prijs, w }, r = (y) => (y.prijs == null ? 1e9 : y.prijs);
      if (!beste || c.w > beste.w || c.w === beste.w && r(c) < r(beste)) beste = c;
    }));
    return beste;
  }
  function rangschik(s) {
    const mm = med(), vk = mm && data.voorkeur[mm.rij], uit = [];
    data.modellen.filter((m) => geschiktVoor(m, s)).forEach((m) => {
      const v = voorbeeld(m, s);
      if (!v) return;
      const eig = data.eigenschappen.filter((e) => s.eig.has(e.id));
      uit.push({ m, x: v.x, prijs: v.prijs, w: v.w, goed: eig.filter((e) => e.series[m.id] === 2), mits: eig.filter((e) => e.series[m.id] !== 2), voorkeur: !!vk && m.doel === "meten" === (data.modellen.find((q) => q.id === vk.series[0]).doel === "meten") && vk.series.includes(m.id), principe: data.principes.find((q) => q.series.includes(m.id)) });
    });
    // volgorde: 1 zo min mogelijk voorwaarden (geen oordeel van Dinel telt dubbel, hygiënisch zonder Tri-Clamp half), 2 gemaakt voor deze toepassing, 3 eerst van elk meetprincipe de voordeligste, 4 prijs
    const p = (c) => (c.prijs == null ? 1e9 : c.prijs);
    uit.forEach((c) => { c.straf = c.mits.reduce((n, e) => n + (e.series[c.m.id] === 1 ? 1 : 2), 0) + (hygienisch(s) && !triClamp(c.m) && !c.m.doorwand ? 0.5 : 0) + (c.w === 1 ? 1 : 0) + (c.m.doorwand && s.wand !== "kunststof" ? 1 : 0); });
    uit.sort((a, b) => a.straf - b.straf || b.voorkeur - a.voorkeur || p(a) - p(b));
    uit.forEach((c, i) => { c.broer = uit.slice(0, i).find((q) => q.principe === c.principe) || null; });
    return uit.sort((a, b) => a.straf - b.straf || b.voorkeur - a.voorkeur || !!a.broer - !!b.broer || p(a) - p(b));
  }
  window.DINEL_ADVIES = (mediumId, s) => { const oud = medium; medium = mediumId; const r = rangschik(Object.assign({ doel: "", ex: false, temp: 60, hoog: null, contactloos: false }, s, { eig: new Set(s.eig || (med() || { vooraf: [] }).vooraf) })); medium = oud; return r.map((c) => ({ id: c.m.id, prijs: c.prijs, x: c.x, code: codeVan(c.m, c.x) })); };
  const doelen = () => data.doelen.filter((d) => data.modellen.some((m) => m.doel === d.id && (!med() || oordeel(m) > 0)));
  function tekenSituatie(doos) {
    const mm = med(), ds = doelen();
    if (ds.length === 1) sit.doel = ds[0].id;
    uitleg((mm ? lab(mm.naam) + ": " + mm.kenmerken.map(lab).join(", ") + ". " : "") + t("situatieUitleg"));
    if (S.intern && mm && mm.ai) doos.append(aiBlok(mm));
    const vraag = (tekst, opties, nu, zet) => {
      const v = el("div", "vraag"), r = el("div", "bereik-suggesties");
      v.setAttribute("role", "group"); v.setAttribute("aria-label", tekst);
      opties.forEach(([w, n]) => { const aan = nu instanceof Set ? nu.has(w) : nu === w, b = el("button", aan ? "actief" : "", n); b.type = "button"; b.setAttribute("aria-pressed", String(aan)); b.onclick = () => { zet(w); sitGezien = false; teken(); }; r.append(b); });
      v.append(el("h4", null, tekst), r); doos.append(v);
      return v;
    };
    vraag(t("vDoel"), ds.map((d) => [d.id, lab(d.naam)]), sit.doel, (w) => { sit.doel = w; });
    if (sit.doel) {
      if (sit.doel !== "overig") vraag(t("vPlek"), KM_PLEK.map((c, i) => [c, t("plekken")[i]]), sit.plek, (w) => { sit.plek = w; });
      if (sit.doel === "meten") vraag(t(mm && mm.stort ? "vHoogStort" : "vHoog"), HOOGTES.map((h) => [h, hoogteTekst(h)]), sit.hoog, (w) => { sit.hoog = sit.hoog === w ? null : w; });
      const vt = vraag(t("vTemp"), [[60, t("tot", { n: "60 °C" })], [85, t("van85")], [100, t("van100")], [150, t("boven100")]], sit.temp, (w) => { sit.temp = w; });
      if (sit.temp === 60 && [...sit.eig].some((i) => i.startsWith("hygienic"))) vt.append(el("p", "let-op", t("cipWarm")));
      const ex = vraag(t("vEx"), [[false, t("nee")], [true, t("ja")]], sit.ex, (w) => { sit.ex = w; });
      if (mm && (mm.brandbaar || mm.stofex)) ex.append(el("p", "let-op", t(mm.brandbaar ? "brandbaar" : "stofex", { m: mm.brandbaar ? lab(mm.naam) : medNaam() })));
      if (sit.doel !== "overig") {
        if (sit.doel === "schakelen" && data.modellen.some((m) => m.doorwand && (!mm || oordeel(m) > 0))) vraag(t("vWand"), ["", "metaal", "kunststof"].map((c, i) => [c, t("wand")[i]]), sit.wand, (w) => { sit.wand = w; });
        vraag(t("vContact"), [[false, t("maaktNiet")], [true, t("contactloos")]], sit.contactloos, (w) => { sit.contactloos = w; });
        const v = vraag(t("vEig"), eigLijst().map((e) => [e.id, lab(e.naam)]), sit.eig, (w) => { if (sit.eig.has(w)) sit.eig.delete(w); else sit.eig.add(w); });
        if (mm && mm.kleeft && !mm.stort && !mm.vooraf.some((i) => i.startsWith("sticking"))) v.append(el("p", "prijs-noot", t("kleeftNiet", { m: lab(mm.naam) })));
        if (mm && mm.vooraf.length) v.append(el("p", "prijs-noot", t("vooraf", { m: medNaam() })));
      }
    }
    const k2 = el("button", "knop-verder", t(mm && sit.doel !== "overig" ? "toonAdvies" : "verder")); k2.type = "button"; k2.disabled = !sit.doel;
    k2.onclick = async () => {
      if (antwoordSleutel() && antwoordSleutel() !== verwerkt && sit.doel !== "overig") {      // eerst de antwoorden van de klant verwerken
        k2.disabled = true; k2.textContent = "Antwoorden verwerken…"; melding.textContent = "Dit duurt meestal 10 tot 20 seconden.";
        try { await verwerkAntwoorden(); } catch (e) { verwerkt = antwoordSleutel(); k2.disabled = false; k2.textContent = "Toon advies zonder de antwoorden"; melding.textContent = "Antwoorden verwerken is niet gelukt: " + e.message; return; }
      }
      sitGezien = true; volgendeStart();
    };
    const melding = el("p", "prijs-noot"); melding.setAttribute("role", "status");
    knopTekst = () => { k2.textContent = antwoordSleutel() && antwoordSleutel() !== verwerkt && sit.doel !== "overig" ? "Advies aanpassen en tonen" : t(mm && sit.doel !== "overig" ? "toonAdvies" : "verder"); };
    knopTekst();
    doos.append(k2, melding);
  }
  let knopTekst = () => {};
  function sitTekst() {
    const r = [];
    if (sit.doel) r.push(lab(data.doelen.find((d) => d.id === sit.doel).naam));
    if (sit.plek && sit.doel !== "overig") r.push(klein(t("plekken")[KM_PLEK.indexOf(sit.plek)]));
    if (sit.doel === "meten" && sit.hoog) r.push(klein(hoogteTekst(sit.hoog)));
    if (sit.doel) r.push(sit.temp === 60 ? klein(t("tot", { n: "60 °C" })) : t({ 85: "van85", 100: "van100", 150: "boven100" }[sit.temp]));
    if (sit.ex) r.push("ATEX");
    if (sit.contactloos) r.push(klein(t("contactloos")));
    if (sit.doel === "schakelen" && sit.wand) r.push(t("vWand").replace("?", "") + ": " + t("wand")[sit.wand === "metaal" ? 1 : 2].toLowerCase());
    const e = sit.doel === "overig" ? [] : data.eigenschappen.filter((q) => sit.eig.has(q.id));
    if (e.length) r.push(eigNamen(e));
    return r.join(", ");
  }
  let antwoorden = {}, antwoordenOpen = false;      // intern, optie: wat de klant antwoordde op de vragen bij een opgezocht medium (vraag -> antwoord)
  let laatsteAdvies = null;            // intern: wat er geadviseerd is, voor het logboek
  function adviesInfo(gekozen) {
    let wie = ""; try { wie = localStorage.getItem("dinel-medewerker") || ""; } catch (e) { /* geen opslag */ }
    return { medium: medium || "", situatie: Object.assign({}, sit, { eig: [...sit.eig] }), situatie_tekst: sitTekst(), advies: laatsteAdvies || [], gekozen, medewerker: wie, kenmerk: maakKenmerk(), antwoorden: Object.keys(antwoorden).filter((v) => antwoorden[v].trim()).map((v) => ({ vraag: v, antwoord: antwoorden[v].trim() })) };
  }
  function kiesSerie(m, x) {
    if (S.intern && laatsteAdvies && med()) vraagServer("api/advies-gekozen", { advies: adviesInfo(m.id) }).catch(() => { /* logboek mag nooit in de weg zitten */ }); if (model !== m) { model = m; k = {}; toe = new Set(); toeGezien = false; opschonen(); } adviesX = x || null; volgende(); }
  const prijsMeta = (c) => (S.toonPrijs && c.prijs != null ? " · " + t("richt", { p: euro(verkoop(Math.round(c.prijs))).replace(/[.,]00$/, "").replace(" ", "\u00a0") }) : "");
  // ── wat betekent "onder voorwaarden"? uitleg per medium, elektrode en bijzonderheid (dinel_voorwaarden.py) ──
  function voorwaarden(m, elCode) {
    const v = data.voorwaarden, uit = [], zet = (kop, n) => { if (n == null) return; const [bron, x] = v.tekst[n]; const al = uit.find((u) => u.tekst === lab(x)); if (al) al.kop += ", " + klein(kop); else uit.push({ kop, tekst: lab(x), bron }); };
    if (med()) {
      const rij = med().rij, w = elCode == null ? oordeel(m) : oordeel(m, elCode);
      const dubbel = rij === "zuur" && data.eigenschappen.some((e) => e.id.startsWith("aggressive") && sit.eig.has(e.id) && e.series[m.id] === 1);      // zelfde voorwaarde staat al bij 'Sterke zuren'
      if (dubbel) { /* zie hieronder */ } else if (oordeel(m) === 1) zet(lab(med().naam), (v.medium[m.id] || {})[rij]);
      else if (w === 1) zet(lab(segm(m, "el").titel) + " " + elCode, ((v.el[m.id] || {})[rij] || {})[elCode]);
    }
    if (["ULM-70", "ULM-54"].includes(m.id) && data.eigenschappen.some((e) => sit.eig.has(e.id) && e.series[m.id] > 0)) zet(t("trechter"), v.trechter);
    if (m.doel !== "overig") data.eigenschappen.forEach((e) => { if (sit.eig.has(e.id) && e.series[m.id] !== 2 && e.series[m.id] !== 0) zet(lab(e.naam), e.series[m.id] === 1 ? (v.eig[m.id] || {})[e.id] : v.onbekend); });
    return uit;
  }
  const voorwaardeRegels = (l) => l.map((x) => { const r = el("span", "pm-regel pm-min"), s2 = el("span"); s2.append(el("strong", null, x.kop + ": "), x.tekst + " ", el("em", "bron-merk", "(" + t("bron" + x.bron) + ")")); r.append(el("span", "pm-teken", "!"), s2); return r; });
  const voorwaardeBlok = (l) => (l.length ? [el("span", "voorwaarde-kop", t("kopVoorwaarden") + ":"), ...voorwaardeRegels(l)] : []);
  function redenen(c, eerste, alle) {
    const ja = [], let_ = [];
    if (c.w === 2) ja.push(t("wGoed", { m: medNaam() }));
    let_.push(...voorwaarden(c.m, c.x.el));
    if (c.voorkeur) ja.push(lab(data.voorkeur[med().rij].tekst));
    if (c.goed.length) ja.push(t("wEig", { x: eigNamen(c.goed) }));
    if (sit.plek && c.m.montage) ja.push(t("wPlek")[sit.plek === "boven" ? 0 : 1]);
    if (sit.contactloos) ja.push(t("wContact"));
    if (c.m.doorwand) { if (sit.wand === "kunststof") ja.push(t("wWand")); else if (!let_.length) let_.push({ kop: t("vWand").replace("?", ""), tekst: t("wWandLet"), bron: "D" }); }
    if (sit.ex) ja.push(t("wEx"));
    if (sit.temp > c.m.tmax) ja.push(t("wHeet"));
    if (sit.doel === "meten" && sit.hoog) ja.push(t("wHoog", { h: klein(hoogteTekst(sit.hoog)) }));
    if (eerste && c.prijs != null && alle.length > 1 && alle.every((a) => a.prijs == null || a.prijs >= c.prijs)) ja.push(t("wGoedkoop"));
    if (c.m.nodig) ja.push(t("wNodig"));
    return { ja, let_ };
  }
  const regels = (cls, teken, l) => l.map((x) => { const r = el("span", "pm-regel pm-" + cls); r.append(el("span", "pm-teken", teken), el("span", null, x)); return r; });
  // ── antwoorden van de klant verwerken: Claude vertaalt ze naar eigenschappen en situatie, het advies blijft vaste logica ──
  const gevuld = () => Object.keys(antwoorden).filter((v) => antwoorden[v].trim()).map((v) => ({ vraag: v, antwoord: antwoorden[v].trim() }));
  const antwoordSleutel = () => { const m = med(); return S.intern && m && m.ai && gevuld().length ? JSON.stringify(gevuld()) : ""; };
  let verwerkt = "", voorAanpassing = null;
  async function verwerkAntwoorden() {
    const oud = { medium, temp: sit.temp, eig: new Set(sit.eig) }, begin = voorAanpassing || oud;
    const d = await vraagServer("api/antwoorden", { medium: begin.medium, antwoorden: gevuld(), situatie: Object.assign({}, sit, { temp: begin.temp, eig: [...begin.eig] }) });
    if (medium !== oud.medium) return;             // intussen een ander medium gekozen
    if (!data.media.some((m) => m.id === d.medium.id)) data.media.push(d.medium);
    voorAanpassing = begin; medium = d.medium.id; sit.temp = d.temp; sit.eig = new Set(d.eig); verwerkt = antwoordSleutel(); model = null; k = {}; adviesX = null;
  }
  function aangepastBlok() {
    const x = med() && med().ai && med().ai.aangepast;
    if (!S.intern || !x) return null;
    const b = el("div", "aangepast"), o = el("button", "link-knop", "Aanpassing terugdraaien");
    b.append(el("h4", null, x.echt.length ? "Advies aangepast aan de antwoorden van de klant" : "De antwoorden veranderen niets aan het advies"));
    if (x.echt.length) b.append(...regels("plus", "✓", x.echt));
    x.uitleg.forEach((u) => b.append(el("p", "klein", u.wat + ": " + u.waarom)));
    if (x.onduidelijk.length) b.append(el("span", "voorwaarde-kop", "Nog onduidelijk:"), ...regels("min", "!", x.onduidelijk));
    if (voorAanpassing) { o.type = "button"; o.onclick = () => { medium = voorAanpassing.medium; sit.temp = voorAanpassing.temp; sit.eig = new Set(voorAanpassing.eig); voorAanpassing = null; verwerkt = antwoordSleutel(); teken(); }; b.append(o); }
    return b;
  }
  function tekenAdvies(doos) {
    const alle = rangschik(sit), top = alle[0];
    if (S.intern) laatsteAdvies = alle.map((c, n) => ({ serie: c.m.id, waarom: redenen(c, n === 0, alle).ja, uitvoering: codeVan(c.m, c.x), prijs: c.prijs == null ? null : Math.round(c.prijs), let_op: redenen(c, false, alle).let_.map((x) => x.kop + ": " + x.tekst + " (" + t("bron" + x.bron) + ")") }));
    uitleg(lab(med().naam) + ". " + sitTekst() + ".");
    const w = el("button", "link-knop", t("wijzig")); w.type = "button"; w.onclick = () => { stap = "situatie"; teken(); };
    doos.append(w);
    const ab = aangepastBlok(); if (ab) doos.append(ab);
    if (!top) {
      doos.append(el("p", "let-op", t(sit.doel === "meten" && sit.plek === "zij" && rangschik(Object.assign({}, sit, { plek: "" })).length ? "zijMeten" : "geenSerie")));
      const opties = data.eigenschappen.filter((e) => sit.eig.has(e.id)).map((e) => [lab(e.naam), { eig: new Set([...sit.eig].filter((i) => i !== e.id)) }, () => sit.eig.delete(e.id)]);
      if (sit.plek) opties.push([t("plekken")[KM_PLEK.indexOf(sit.plek)], { plek: "" }, () => { sit.plek = ""; }]);
      if (sit.contactloos) opties.push([t("contactloos"), { contactloos: false }, () => { sit.contactloos = false; }]);
      opties.forEach(([n, anders, doe]) => { const a = rangschik(Object.assign({}, sit, anders)).length; if (!a) return; const b = el("button", "link-knop", t("zonder", { x: n, n: a })); b.type = "button"; b.onclick = () => { doe(); teken(); }; doos.append(b); });
      return;
    }
    // het advies
    const r = redenen(top, true, alle), a = el("div", "advieskaart"), kop = el("div", "advies-kop"), tekst = el("div", "details");
    if (top.m.foto) { const f = el("div", "media"), i = el("img"); i.src = top.m.foto; i.alt = "Dinel " + top.m.id; f.append(i); kop.append(f); }
    tekst.append(el("span", "advies-label", t("onsAdvies")), el("h3", null, "Dinel " + top.m.id), el("p", "oms", lab(top.m.tekst)), el("p", "model-meta", lab(top.m.naam) + prijsMeta(top)));
    kop.append(tekst);
    const b = el("button", "knop-verder", t("kiesDeze", { s: top.m.id })); b.type = "button"; b.onclick = () => kiesSerie(top.m, top.x);
    const kol = el("div", "advies-kolommen"), l1 = el("div"), l2 = el("div");
    l1.append(el("h4", null, t("waarom")), ...regels("plus", "✓", r.ja));
    l2.append(el("h4", null, t("min")), ...regels("min", "−", top.m.plusmin.min.map(lab)));
    kol.append(l1, l2); a.append(kop, kol);
    if (r.let_.length) { const vb = el("div", "voorwaarde-vak"); vb.append(...voorwaardeBlok(r.let_)); a.append(vb); }
    a.append(b); doos.append(a);
    // alle andere mogelijkheden, open en genummerd in volgorde van voorkeur (Frank 25-12)
    if (alle.length > 1) doos.append(el("div", "groep", t("alternatieven")));
    alle.slice(1).forEach((c, n) => {
      const uitl = c.broer ? t("zelfde", { s: c.broer.m.id }) : t("kiesAls", { x: lab(c.principe.kies) });
      const kt = kaart("Dinel " + c.m.id, uitl, model === c.m, () => kiesSerie(c.m, c.x), { code: String(n + 2), media: c.m.foto, meta: lab(c.m.naam) + prijsMeta(c) }), d = kt.querySelector(".details"), r2 = redenen(c, false, alle);
      const plus = r2.ja.filter((x) => c.voorkeur && x === lab(data.voorkeur[med().rij].tekst)).concat(c.m.plusmin.plus.map(lab)).slice(0, 2);
      d.append(...regels("plus", "+", plus), ...voorwaardeBlok(r2.let_), ...(r2.let_.length ? [] : regels("min", "−", c.m.plusmin.min.slice(0, 1).map(lab))));
      doos.append(kt);
    });
    doos.append(principesBlok(), el("p", "prijs-noot", t("mailAdvies") + " " + t("bron")));
  }
  const principesBlok = () => uitklap(t("principes"), false, (d) => { const r = el("div", "principes"); data.principes.forEach((p) => { const v = el("div", "principe"); v.append(el("h4", null, lab(p.naam)), el("p", "model-meta", p.series.join(", ")), plusMin(p)); r.append(v); }); d.append(r); });
  function tekenSeries(doos) {
    if (med() && sit.doel !== "overig") return tekenAdvies(doos);
    uitleg(branche === "" ? t("alleUitleg") : (med() ? lab(med().naam) + ". " : "") + sitTekst() + ". " + (med() ? t("bron") : ""));
    const w = el("button", "link-knop", t("wijzig")); w.type = "button"; w.onclick = () => { stap = "situatie"; teken(); };
    if (branche !== "") doos.append(w);
    doos.append(principesBlok());
    const r = el("div", "opties raster-2"), ms = data.modellen.filter((m) => geschiktVoor(m, sit) && (sit.doel === "overig" || voorbeeld(m, sit)));
    const zet = (titel, lijst) => { if (!lijst.length) return; r.append(el("div", "groep", titel)); lijst.forEach((m) => { const kt = kaart("Dinel " + m.id, lab(m.tekst), model === m, () => kiesSerie(m, null), { media: m.foto, plusmin: m.plusmin, meta: lab(m.naam) + (m.atex ? " · ATEX" : "") + (S.toonPrijs && m.vanaf ? " · " + t("vanaf") + " " + euro(m.vanaf) : "") }); kt.querySelector(".details").append(...voorwaardeBlok(med() ? voorwaarden(m) : [])); r.append(kt); }); };
    if (med()) { zet(t("goed", { m: medNaam() }), ms.filter((m) => oordeel(m) === 2)); zet(t("redelijk", { m: medNaam() }), ms.filter((m) => oordeel(m) === 1)); }
    else data.groepen.forEach((g) => zet(lab(g.naam), ms.filter((m) => m.groep === g.id)));
    if (!ms.length) r.append(el("p", "prijs-noot", t("geenSerie")));
    doos.append(r);
  }
  function tekenSegment(doos) {
    const s = segm(model, stap);
    const vrij = s.opties.filter((o) => mogelijk(model, s.key, o, eerder(s.key)));
    const laagst = Math.min(...vrij.map((o) => optiePrijs(o, Object.assign({}, k, { [s.key]: o.code }))));
    const verschil = vrij.some((o) => optiePrijs(o, Object.assign({}, k, { [s.key]: o.code })) !== laagst);
    const mm = med();
    if (mm && s.key === "perf" && model.atex && (mm.brandbaar || mm.stofex)) uitleg(t(mm.brandbaar ? "brandbaar" : "stofex", { m: mm.brandbaar ? lab(mm.naam) : medNaam() }));
    // elektroden: ons advies eerst, daarna aanbevolen, onder voorwaarden en ongeschikt
    const rang = (o) => (adviesX && adviesX.el === o.code ? 3 : oordeel(model, o.code) == null ? 1 : oordeel(model, o.code)) + (vrij.includes(o) ? 10 : 0);
    (mm && s.key === "el" ? s.opties.slice().sort((a, b) => rang(b) - rang(a)) : s.opties).forEach((o) => {
      const w = mm && s.key === "el" ? oordeel(model, o.code) : null;
      const advies = !!adviesX && ["perf", "el", "bereikmax"].includes(s.key) && adviesX[s.key] === o.code && vrij.length > 1;
      const veto = !plekMag(model, sit.plek, s.key, o.code) ? t("nietPlek")[sit.plek === "boven" ? 0 : 1] : s.key !== "perf" ? "" : sit.ex && o.code[0] !== "X" ? t("nietEx") : sit.temp > model.tmax && !o.code.includes("T") ? t("nietHeet") : "";
      const kan = vrij.includes(o) && !veto, d = optiePrijs(o, Object.assign({}, k, { [s.key]: o.code })) - laagst;
      const kt = kaart(lab(o.label), advies ? t("adviesKeuze") : w == null ? "" : t(["nietVoor", "mits", "voor"][w], { m: medNaam() }), k[s.key] === o.code, () => { k[s.key] = o.code; k = Object.assign(eerder(s.key), { [s.key]: o.code }, later(s.key)); opschonen(); volgende(); },
        { code: o.code, omsKlasse: advies ? "oordeel-advies" : w == null ? "" : "oordeel-" + w, blok: kan ? "" : veto || t("nietMogelijk"), prijs: !S.toonPrijs || !kan || !verschil ? "" : d < 0.005 ? t("geenMeerprijs") : "+ " + euro(verkoop(d)) });
      if (w === 1 && kan) { const n = oordeel(model) === 1 ? (data.voorwaarden.medium[model.id] || {})[mm.rij] : ((data.voorwaarden.el[model.id] || {})[mm.rij] || {})[o.code]; if (n != null) { const [bron, x] = data.voorwaarden.tekst[n]; kt.querySelector(".details").append(...voorwaardeRegels([{ kop: t("kopVoorwaarden"), tekst: lab(x), bron }])); } }
      doos.append(kt);
    });
  }
  function eerder(key) { const x = {}; for (const s of model.segmenten) { if (s.key === key) break; if (k[s.key] != null) x[s.key] = k[s.key]; } return x; }
  function later(key) { const x = {}; let na = false; model.segmenten.forEach((s) => { if (na && k[s.key] != null) x[s.key] = k[s.key]; if (s.key === key) na = true; }); ["E", "R", "K"].forEach((n) => { if (k[n] != null) x[n] = k[n]; }); return x; }
  function invoerRij(doos, eenheid, waarde, a, b, omzet, zet) {
    const rij = el("form", "hulp-invoer"), i = el("input", "form-invoer"), v = el("button", "knop-verder", t("verder")), f = el("p", "uitkomst");
    i.type = "text"; i.inputMode = "decimal"; i.setAttribute("aria-label", stapTitel(stap) + " (" + eenheid + ")"); i.value = waarde == null ? "" : getal(waarde); v.type = "submit"; f.setAttribute("role", "alert");
    rij.append(i, el("span", "invoer-eenheid", eenheid), v);
    rij.onsubmit = (ev) => {
      ev.preventDefault();
      const w = parseFloat(i.value.trim().replace(",", "."));
      if (!isFinite(w) || w < a || w > b) { f.textContent = t("buiten", { a: getal(a), b: getal(b) }); i.focus(); return; }
      zet(omzet(w)); volgende();
    };
    doos.append(rij, f);
    setTimeout(() => i.focus({ preventScroll: true }), 0);
  }
  function snel(doos, lijst, nu, tekst, zet) {
    const r = el("div", "bereik-suggesties");
    lijst.forEach((w) => { const b = el("button", nu === w ? "actief" : "", tekst(w)); b.type = "button"; b.onclick = () => { zet(w); volgende(); }; r.append(b); });
    doos.append(r);
  }
  function tekenLengte(doos) {
    const p = lengteVan(model, k), kort = sit.plek === "zij" && ["DLS-35", "DLS-27"].includes(model.id) ? { 20: 300, 21: 200, 22: 200, 25: 200 }[k.el] : 0;
    if (kort) doos.append(el("p", "let-op", t("lengteZij", { n: kort })));
    if (p.vast) { uitleg(t("lengteVast")); return snel(doos, p.vast.map((v) => v.mm), k.E, (w) => w + " mm", (w) => { k.E = w; }); }
    uitleg(t("lengteUitleg", { a: p.min, b: p.max }));
    snel(doos, [100, 200, 300, 500, 750, 1000, 1500, 2000, 3000, 5000, 10000, 20000].filter((w) => w >= p.min && w <= p.max).slice(0, 9), k.E, (w) => w + " mm", (w) => { k.E = w; });
    invoerRij(doos, "mm", k.E, p.min, p.max, (w) => Math.round(w), (w) => { k.E = w; });
  }
  function tekenBereik(doos) {
    const b = model.bereik, g = bereikGrens(k), m = (w) => getal(w / 10) + " m";
    const std = b.stappen || (b.per ? [g[0], Math.round(g[1] / 2), g[1]] : [10, 20, 25, 40, 50, 60, 100, 160, 250, 400, 600, 1000]);
    uitleg(t(b.stappen ? "bereikStap" : b.per ? "bereikFabriek" : "bereikUitleg", { a: getal(g[0] / 10), b: getal(g[1] / 10), p: euro(verkoop(b.afwijkend || 0)) }));
    snel(doos, std, k.R, m, (w) => { k.R = w; });
    invoerRij(doos, "m", k.R == null ? null : k.R / 10, g[0] / 10, g[1] / 10, (w) => Math.round(w * 10), (w) => { k.R = w; });
  }
  function tekenKabel(doos) {
    const kb = model.kabel, incl = kabelIncl(model, k), p = kabelPrijs(model, k);
    uitleg(incl ? t("kabelUitleg", { n: incl }) + (p && S.toonPrijs ? " " + t("kabelExtra", { p: euro(verkoop(p)) }) : "") : t("kabelMeter", { p: euro(verkoop(p)) }));
    const std = kb.keuze || [incl || 5, 5, 10, 15, 20, 25, 30, 50].filter((w, i, l) => l.indexOf(w) === i && w >= (incl || 1) && w <= kb.max);
    snel(doos, std, k.K, (w) => w + " m", (w) => { k.K = w; });
    if (!kb.keuze) invoerRij(doos, "m", k.K, 1, kb.max, (w) => Math.ceil(w), (w) => { k.K = w; });
  }

  // ── toebehoren: passend bij schroefdraad, connector en uitgang van de gekozen uitvoering ──────
  function toebehorenLijst() {
    if (!model) return [];
    const draad = model.segmenten.map((s) => (optie(model, s.key, k[s.key]) || {}).draad).find(Boolean) || model.draad || "";
    return (data.toebehoren || []).filter((a) => a.series.includes(model.id) && (!a.draad || a.draad === draad) && (!a.als || past(a.als, k)));
  }
  function tekenToebehoren(doos) {
    toeGezien = true;
    uitleg(t("toebehorenUitleg"));
    let g = "";
    toebehorenLijst().forEach((a) => { if (a.groep !== g) { g = a.groep; doos.append(el("div", "groep", t(g))); } doos.append(kaart(lab(a.label), "", toe.has(a.code), () => { if (toe.has(a.code)) toe.delete(a.code); else toe.add(a.code); teken(); }, { meer: true, media: a.foto, prijs: S.toonPrijs ? euro(verkoop(a.prijs)) : "" })); });
    const v = el("button", "knop-verder", t("verder")); v.type = "button"; v.onclick = volgende;
    doos.append(v);
  }

  // ── overzicht ────────────────────────────────────────────────────────────────────────────────
  function samenvatting() {
    const r = med() ? [[t("medium"), lab(med().naam) + " (" + med().kenmerken.map(lab).join(", ") + ")"]] : [];
    if (sit.doel) r.push([t("situatie"), sitTekst()]);
    r.push([t("serie"), "Dinel " + model.id + ": " + lab(model.naam)]);
    model.segmenten.forEach((s) => r.push([lab(s.titel), lab(optie(model, s.key, k[s.key]).label)]));
    if (k.E != null) r.push([lab(model.lengte.titel), k.E + " mm"]);
    if (k.R != null) r.push([lab(model.bereik.titel), getal(k.R / 10) + " m"]);
    if (k.K != null) r.push([lab(model.kabel.titel), k.K + " m"]);
    return r;
  }
  const gekozenToe = () => toebehorenLijst().filter((a) => toe.has(a.code));
  function prijsTotaal() { const p = bereken(model, k); return p == null ? null : rond(verkoop(p) + gekozenToe().reduce((s, a) => s + verkoop(a.prijs), 0)); }
  function lijstItems(rijen) { const ul = el("ul", "samenvatting-lijst"); rijen.forEach(([a, b]) => { const li = el("li", "samenvatting-item"); li.append(el("span", "samenvatting-label", a), el("span", "samenvatting-waarde", b)); ul.append(li); }); return ul; }
  function toeLijst(l) {              // gekozen toebehoren met een klein fotootje
    const ul = el("ul", "samenvatting-lijst toe-lijst");
    l.forEach((a) => { const li = el("li", "samenvatting-item"), f = el("span", "toe-foto"); if (a.foto) { const i = el("img"); i.src = a.foto; i.alt = ""; f.append(i); } li.append(f, el("span", "toe-naam", lab(a.label)), el("span", "toe-prijs", S.toonPrijs ? euro(verkoop(a.prijs)) : "")); ul.append(li); });
    return ul;
  }
  function tekenKlaar(doos) {
    doos.className = "laatste-stap";
    const c = codeVan(model, k), ks = el("div", "samenvatting-kaart"), kop = el("h3", null, t("bestelcode") + ": " + c), kn = el("button", "link-knop", t("kopieer"));
    kn.type = "button";
    kn.onclick = async () => { try { await navigator.clipboard.writeText(c); kn.textContent = t("gekopieerd"); } catch (e) { /* geen toegang tot klembord */ } };
    ks.append(kop, kn, lijstItems(samenvatting()));
    const anr = (data.artikelnr || {})[c];
    const kr = kenmerkRegel(); if (kr) kn.after(kr);
    if (anr) kn.after(el("p", "prijs-noot", t("artikelnr") + ": " + anr + (S.intern ? " (staat klaar om te importeren in Logic4)" : "")));
    const p = bereken(model, k), extra = gekozenToe(), pt = el("div", "prijs-totaal");
    if (extra.length) ks.append(el("div", "groep", t("toebehoren")), toeLijst(extra));
    if (S.toonPrijs && p != null) { const b = el("span", "prijs-vast", euro(prijsTotaal())); b.append(el("small", null, " " + t("exBtw"))); pt.append(b); ks.append(pt, el("p", "prijs-noot", t("prijsNoot", { j: data.prijsjaar, l: lab(S.levertijd) }))); }
    else { pt.append(el("span", "prijs-aanvraag", t("opAanvraag"))); ks.append(pt, el("p", "prijs-noot", t("aanvraagNoot"))); }
    const ws = data.webshop[c];
    if (ws && S.artikelUrl) { const b = el("div", "webshop-blok"), a = el("a", "knop-bestellen", t("directKnop")); a.href = S.artikelUrl.replace("{id}", ws.id); a.target = "_top"; b.append(el("p", null, t("direct") + " (" + ws.code + ")."), a); ks.append(b); }
    const w = med() && k.el != null ? oordeel(model, k.el) : null;
    const vw = med() ? voorwaarden(model, k.el) : [];
    if (vw.length) { const vb = el("div", "voorwaarde-vak"); vb.append(...voorwaardeBlok(vw)); kn.after(vb); }
    if (w === 0 || (w === 1 && !vw.length)) kn.after(el("p", "let-op", t("controle", { m: medNaam(), n: t(w ? "voorwaarden" : "nietGeschikt") })));
    const pr = data.principes.find((q) => q.series.includes(model.id));
    ks.append(el("div", "groep", t("plus") + " / " + t("min").toLowerCase()), plusMin(model.plusmin));
    if (pr) ks.append(uitklap(lab(pr.naam), false, (d) => d.append(plusMin(pr))));
    if (model.specs.length) ks.append(el("div", "groep", t("kenmerken")), lijstItems(model.specs.map((s) => [lab(s[0]), lab(s[1])])));
    if (S.intern && p != null && S.lijstFactor > 0 && S.inkoopFactor > 0) { const lijst = rond(p * S.lijstFactor); ks.append(el("p", "prijs-noot", "Alleen intern zichtbaar, zonder toebehoren: onze inkoopprijs " + euro(rond(lijst * S.inkoopFactor)) + ", brutoprijs Dinel " + euro(lijst) + ".")); }
    const ouder = new URLSearchParams(location.search).get("ouder") || "";      // contactformulier alvast laden
    if (window.parent !== window && (S.ouderOrigins || []).includes(ouder)) window.parent.postMessage({ type: "ebora-dinel-laatste-stap" }, ouder);
    doos.append(ks, S.intern ? internKaart() : aanvraagKaart(c));
  }

  // ── interne versie (dinel_dashboard.py): artikel direct in Logic4 aanmaken ─────────────────────
  const off = { aan: false, klant: null, contacten: [], contact: "", aantal: "1", toe: {}, referentie: "", opmerking: "", levertijd: "7", keuzes: null };
  function rijInvoer(label, i) { const g = el("div", "form-groep"), l = el("label", null, label); i.classList.add("form-invoer"); i.id = l.htmlFor = "i-" + label.toLowerCase().replace(/[^a-z]+/g, "-"); g.append(l, i); return g; }
  function invoer(waarde, zet, soort) { const i = el(soort === "vak" ? "textarea" : "input"); if (soort !== "vak") i.type = "text"; if (soort === "getal") i.inputMode = "decimal"; i.value = waarde; i.oninput = () => zet(i.value); return i; }
  function keuze(opties, waarde, zet) { const s2 = el("select"); opties.forEach(([w, n]) => { const o = el("option", null, n); o.value = String(w); s2.append(o); }); s2.value = String(waarde); s2.onchange = () => zet(s2.value); return s2; }
  function offerteVak(extra, bij) {     // klant, contactpersoon en aantallen; bij() = knoptekst bijwerken
    const vak = el("div", "offerte-vak"), lab1 = el("label", "vinkregel"), v = el("input"), bin = el("div");
    v.type = "checkbox"; v.checked = off.aan;
    lab1.append(v, " Ook meteen een offerte maken in Logic4"); vak.append(lab1, bin);
    const teken2 = () => {
      bin.textContent = ""; bij();
      if (!off.aan) return;
      if (!off.klant) {
        const z = el("form", "hulp-invoer"), i = invoer("", () => {}), b = el("button", "knop-verder", "Zoek"), uit = el("div", "klant-lijst");
        i.classList.add("form-invoer"); i.placeholder = "Klantnaam, debiteurnummer of e-mail"; i.setAttribute("aria-label", i.placeholder); b.type = "submit"; uit.setAttribute("role", "status");
        z.onsubmit = async (ev) => {
          ev.preventDefault(); b.disabled = true; uit.textContent = "Zoeken…";
          try {
            const d = await vraagServer("api/klanten", { zoek: i.value }); uit.textContent = d.klanten.length ? "" : "Geen klant gevonden. Maak de debiteur eerst aan in Debiteur & Artikel.";
            d.klanten.forEach((x) => { const kb = el("button", "klant-knop", x.naam + (x.plaats ? ", " + x.plaats : "") + " (" + x.id + ")" + (x.status_naam ? " · " + x.status_naam : "")); kb.type = "button"; kb.onclick = () => { off.klant = x; off.contact = ""; off.contacten = null; teken2(); }; uit.append(kb); });
          } catch (e) { uit.textContent = e.message; }
          b.disabled = false;
        };
        z.append(i, b); bin.append(z, uit);
        return;
      }
      const kr = el("p", "klant-gekozen", off.klant.naam + (off.klant.plaats ? ", " + off.klant.plaats : "") + " (" + off.klant.id + ") "), w = el("button", "link-knop", "Andere klant");
      w.type = "button"; w.onclick = () => { off.klant = null; teken2(); }; kr.append(w); bin.append(kr);
      if (!off.keuzes) { bin.append(el("p", "prijs-noot", "Gegevens laden…")); vraagServer("api/offerte-keuzes").then((d) => { off.keuzes = d; teken2(); }).catch((e) => { bin.lastChild.textContent = e.message; }); return; }
      if (!off.contacten) { bin.append(el("p", "prijs-noot", "Contactpersonen laden…")); const id = off.klant.id; vraagServer("api/contacten", { debtor_id: id }).then((d) => { if (off.klant && off.klant.id === id) { off.contacten = d.contacten; teken2(); } }).catch((e) => { bin.lastChild.textContent = e.message; }); return; }
      let ik = ""; try { ik = localStorage.getItem("dinel-medewerker") || ""; } catch (e) { /* geen opslag */ }
      if (!off.medewerker) off.medewerker = ik;
      bin.append(rijInvoer("Contactpersoon", keuze([["", off.contacten.length ? "Kies een contactpersoon" : "Geen contactpersonen bij deze klant"]].concat(off.contacten.map((x) => [x.id, x.naam + (x.email ? " (" + x.email + ")" : "")]), off.contacten.length ? [["geen", "Zonder contactpersoon"]] : []), off.contact, (x) => { off.contact = x; })));
      bin.append(rijInvoer("Aantal", invoer(off.aantal, (x) => { off.aantal = x; }, "getal")));
      extra.forEach((a) => { if (off.toe[a.code] == null) off.toe[a.code] = "1"; bin.append(rijInvoer("Aantal " + lab(a.label), invoer(off.toe[a.code], (x) => { off.toe[a.code] = x; }, "getal"))); });
      bin.append(rijInvoer("Levertijd", keuze([["", "Nog niet invullen"]].concat(off.keuzes.levertijden), off.levertijd, (x) => { off.levertijd = x; })));
      bin.append(rijInvoer("Referentie van de klant", invoer(off.referentie, (x) => { off.referentie = x; })));
      bin.append(rijInvoer("Medewerker", keuze([["", "Kies je naam"]].concat(off.keuzes.medewerkers), off.medewerker, (x) => { off.medewerker = x; try { localStorage.setItem("dinel-medewerker", x); } catch (e) { /* geen opslag */ } })));
      bin.append(rijInvoer("Opmerking voor de klant (komt op de offerte)", invoer(off.opmerking, (x) => { off.opmerking = x; }, "vak")));
    };
    v.onchange = () => { off.aan = v.checked; teken2(); };
    teken2();
    return vak;
  }
  function offerteFout(extra) {
    const goed = (x) => { const n = parseFloat(String(x).replace(",", ".")); return n > 0 && n <= 10000; };
    if (!off.klant) return "Kies eerst de klant voor de offerte.";
    if (!off.contacten || !off.keuzes) return "Wacht tot de gegevens van de klant geladen zijn.";
    if (!off.contact && off.contacten.length) return "Kies een contactpersoon, of kies \"Zonder contactpersoon\".";
    if (!goed(off.aantal) || !extra.every((a) => goed(off.toe[a.code]))) return "Vul bij elk artikel een aantal in.";
    if (!off.medewerker) return "Kies je naam bij Medewerker.";
    return "";
  }
  function internKaart() {
    const kk = el("div", "aanvraag-kaart"), knop = el("button", "knop-aanvraag"), keuzes = el("div", "intern-keuzes"), uit = el("div", "uitkomst-intern"), extra = gekozenToe();
    let artikel = null, toeKlaar = null, klaar = false;      // wat al gedaan is: opnieuw proberen maakt nooit iets dubbel
    knop.type = "button"; uit.setAttribute("role", "status");
    const tekstKnop = () => { if (!klaar) knop.textContent = artikel && off.aan ? "Offerte aanmaken" : off.aan ? "Artikel en offerte aanmaken" : "Artikel aanmaken in Logic4"; };
    const regel = (x, cls) => uit.append(el("p", cls || "", x));
    const toeTekst = (l) => l.map((x) => "• " + x.naam + ": " + (x.fout ? "niet gelukt, " + x.fout : x.bestaat ? "bestaat al, artikel " + x.artikelcode + (x.status ? " (" + x.status + ")" : "") : "aangemaakt, artikel " + x.artikelcode) + ((x.todos || []).length ? "\n   nog doen: " + x.todos.join("; ") : "")).join("\n");
    const basis = () => ({ advies: adviesInfo(model.id), model: model.id, keuzes: k, toebehoren: extra.map((a) => a.code) });
    const slot = (aan) => { knop.disabled = aan; keuzes.querySelectorAll("button").forEach((b) => { b.disabled = aan; }); vak.querySelectorAll("input,select,textarea,button").forEach((b) => { b.disabled = aan; }); };
    const afronden = async () => {      // artikel is er; nu zo nodig de offerte
      keuzes.textContent = "";
      const mis = (toeKlaar || []).filter((x) => x.fout);
      if (mis.length) { toeKlaar = null; throw new Error("niet alle toebehoren zijn gelukt" + (off.aan ? "; de offerte is nog niet gemaakt" : "") + ". Klik nogmaals om alleen de toebehoren opnieuw te proberen."); }
      if (off.aan) {
        const f = offerteFout(extra); if (f) throw new Error(f);
        knop.textContent = "Offerte maken…";
        const cp = off.contacten.find((x) => String(x.id) === off.contact);
        const d = await vraagServer("api/offerte", { advies: adviesInfo(model.id), code: codeVan(model, k), artikelcode: artikel.artikelcode, klant: off.klant.naam, samenvatting: samenvatting().filter(([a]) => a !== t("medium") && a !== t("situatie")), debtor_id: off.klant.id, user_id: off.medewerker, levertijd_id: off.levertijd, referentie: off.referentie, klant_opmerking: off.opmerking,
          contact_id: cp ? cp.id : null, contact_naam: cp && cp.naam, contact_telefoon: cp && cp.telefoon, contact_email: cp && cp.email,
          regels: [{ product_id: artikel.product_id, aantal: off.aantal }].concat(extra.map((a, n) => ({ product_id: toeKlaar[n].product_id, aantal: off.toe[a.code] }))) });
        regel("Offerte " + (d.offerte_id || d.id || "") + " aangemaakt voor " + off.klant.naam + (d.totaal != null ? ", totaal " + euro(Number(d.totaal)) + " excl. btw" : "") + ".", "gelukt");
        { const p = el("p"); if (d.advies_pdf) { const l = el("a", null, "Adviesrapport openen (pdf)"); l.href = "api/advies-pdf?offerte=" + d.offerte_id; l.target = "_blank"; l.rel = "noopener"; p.append(l, " · opgeslagen in Dashboard\\Dinel\\Adviezen bij offertes"); } else p.textContent = "Het adviesrapport (pdf) is niet gelukt. De gegevens zijn wel bewaard in het logboek."; uit.append(p); }
        if ((d.waarschuwingen || []).length) regel("Nog nakijken:\n• " + d.waarschuwingen.join("\n• "));
      }
      klaar = true; knop.textContent = "Klaar ✓"; slot(true);
    };
    const doe = async (werk) => {
      if (off.aan) { const f = offerteFout(extra); if (f) { uit.textContent = f; return; } }
      slot(true); knop.textContent = "Bezig…"; uit.textContent = "";
      try { await werk(); } catch (e) {
        regel("Niet gelukt: " + e.message, "mislukt"); slot(false); tekstKnop();
        if (e.onzeker) { klaar = true; knop.disabled = true; knop.textContent = "Kijk eerst in Logic4"; }
      }
    };
    const alleenToe = async () => { if (toeKlaar) return; toeKlaar = extra.length ? (await vraagServer("api/artikel-aanmaken", Object.assign(basis(), { alleen_toebehoren: true }))).toebehoren : []; if (toeKlaar.length) regel("Toebehoren:\n" + toeTekst(toeKlaar)); };
    const maak = async (bevestig) => {
      if (artikel) { await alleenToe(); return afronden(); }
      await wakker();
      const r = await fetch("api/artikel-aanmaken", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.assign(basis(), { bevestig })) }), d = await r.json();
      if (d.bestaat) {
        regel("Deze uitvoering staat al in Logic4. Gebruik liever het bestaande artikel.");
        keuzes.textContent = "";
        d.bestaat.forEach((x) => { const b = el("button", "klant-knop", "Gebruik artikel " + x.code + " (" + x.naam + ")"); b.type = "button"; b.onclick = () => doe(async () => { artikel = { product_id: x.id, artikelcode: x.code }; regel("Bestaand artikel " + x.code + " gebruikt."); await alleenToe(); await afronden(); }); keuzes.append(b); });
        const n = el("button", "link-knop", "Toch een nieuw artikel aanmaken"); n.type = "button"; n.onclick = () => doe(() => maak(true)); keuzes.append(n);
        slot(false); knop.disabled = true; tekstKnop();
        return;
      }
      if (!d.ok) throw new Error(d.fout || r.statusText);
      artikel = d; toeKlaar = d.toebehoren || [];
      regel("Aangemaakt: artikel " + d.artikelcode + " (ProductId " + d.product_id + ")." + (d.todos.length ? "\nNog doen:\n• " + d.todos.join("\n• ") : ""), "gelukt");
      if (toeKlaar.length) regel("Toebehoren:\n" + toeTekst(toeKlaar));
      await afronden();
    };
    knop.onclick = () => doe(() => maak(false));
    const vak = offerteVak(extra, tekstKnop);
    kk.append(el("h3", null, "Artikel aanmaken in Logic4"), el("p", null, "Maakt deze uitvoering aan met het eerste vrije artikelnummer: prijs " + data.prijsjaar + ", leverancier Dinel, foto, teksten NL/EN/DE en kenmerken. " + (extra.length ? "Elk gekozen toebehoren wordt een apart artikel; wat al in Logic4 staat, wordt niet opnieuw aangemaakt." : "Gekozen toebehoren worden aparte artikelen als ze nog niet bestaan.")), vak, knop, keuzes, uit);
    return kk;
  }

  // ── aanvraag (via het Logic4-contactformulier van de pagina eromheen, anders per mail) ─────────
  function veld(naam, type, verplicht, ph) {
    const g = el("div", "form-groep"), i = el(type === "textarea" ? "textarea" : "input", "form-invoer"), l = el("label", null, t(naam) + (verplicht ? " *" : ""));
    if (type !== "textarea") i.type = type;
    i.name = naam; i.id = l.htmlFor = "f-" + naam; i.required = !!verplicht; if (ph) i.placeholder = ph;
    g.append(l, i); g.invoer = i;
    return g;
  }
  function aanvraagTekst(c, ref) {
    const oud = taal; taal = "nl";
    const p = prijsTotaal(), r = ["Dinel-configurator, aanvraag " + ref, "", "Bestelcode: " + codeVan(model, k)].concat(maakKenmerk() ? ["Kenmerk: " + maakKenmerk()] : []);
    samenvatting().forEach(([a, b]) => r.push(a + ": " + b));
    gekozenToe().forEach((a) => r.push("Toebehoren: " + a.code + " (" + lab(a.label) + ")"));
    if (med()) voorwaarden(model, k.el).forEach((x) => r.push("Voorwaarde " + x.kop + ": " + x.tekst + " (" + t("bron" + x.bron) + ")"));
    r.push("Prijs " + data.prijsjaar + ": " + (p == null ? "op aanvraag" : euro(p) + " excl. btw (Ebora-verkoopprijs)"));
    if ((data.artikelnr || {})[codeVan(model, k)]) r.push("Ebora-artikelnummer: " + data.artikelnr[codeVan(model, k)] + " (kan nog te importeren zijn in Logic4)");
    if (data.webshop[codeVan(model, k)]) r.push("Staat in de webshop: artikel " + data.webshop[codeVan(model, k)].code);
    taal = oud;
    r.push("", "Aantal: " + (c.aantal || "1"), "Aanhef: " + (c.aanhef || "-"), "Naam: " + [c.voornaam, c.achternaam].filter(Boolean).join(" "), "Land: " + (c.land || "-"), "Taal klant: " + taal.toUpperCase(), "Privacy-akkoord: " + (c.akkoord === "ja" ? "ja" : "nee"));
    const q = new URLSearchParams(location.search);
    if (q.get("artikel") || q.get("pagina")) r.push("", "Vanaf artikel: " + [q.get("artikel"), q.get("artikelnaam"), q.get("pagina")].filter(Boolean).join(", "));
    if (c.bericht) r.push("", "Bericht van de klant:", c.bericht);
    return r.join("\n");
  }
  function viaOuderpagina(c, ref) {
    const doel = new URLSearchParams(location.search).get("ouder") || "";
    if (window.parent === window || !(S.ouderOrigins || []).includes(doel)) return null;
    return new Promise((klaar, fout) => {
      let w;
      const wacht = (ms) => { clearTimeout(w); w = setTimeout(() => { window.removeEventListener("message", ontvang); fout(new Error("geen antwoord van de pagina")); }, ms); };
      function ontvang(ev) {
        const m = ev.data || {};
        if (ev.origin !== doel || ev.source !== window.parent || m.referentie !== ref) return;
        if (m.type === "ebora-dinel-bezig") return wacht(45000);
        if (m.type !== "ebora-dinel-antwoord") return;
        clearTimeout(w); window.removeEventListener("message", ontvang);
        if (m.ok) klaar(); else fout(new Error(m.fout || "formulier niet gevonden"));
      }
      wacht(5000);
      window.addEventListener("message", ontvang);
      window.parent.postMessage({ type: "ebora-dinel-aanvraag", referentie: ref, taal, naam: [c.voornaam, c.achternaam].filter(Boolean).join(" "), bedrijf: c.bedrijf || "", email: c.email || "", telefoon: c.telefoon || "", land: c.land || "", bericht: aanvraagTekst(c, ref) }, doel);
    });
  }
  function aanvraagKaart(code) {
    const kk = el("div", "aanvraag-kaart"), f = el("form", "aanvraag-form");
    const g = el("div", "form-groep"), sel = el("select", "form-invoer"), gl = el("label", null, t("aanhef")); sel.name = "aanhef"; sel.id = gl.htmlFor = "f-aanhef";
    t("aanhefOpties").forEach((o) => sel.append(el("option", null, o))); g.append(gl, sel);
    const r1 = el("div", "form-rij"), r2 = el("div", "form-rij"), aantal = veld("aantal", "number", true); aantal.invoer.min = "1"; aantal.invoer.value = "1";
    r1.append(veld("voornaam", "text", true), veld("achternaam", "text", true)); r2.append(veld("telefoon", "tel", false, t("optioneel")), aantal);
    const akk = el("div", "form-akkoord"), v = el("input"), l = el("label"), [a1, a2, a3] = t("akkoord"), pa = el("a", null, a2);
    v.type = "checkbox"; v.name = "akkoord"; v.value = "ja"; v.required = true; v.id = l.htmlFor = "f-akkoord"; pa.href = S.privacyUrl; pa.target = "_blank"; pa.rel = "noopener noreferrer"; l.append(a1, pa, a3); akk.append(v, l);
    const knop = el("button", "knop-aanvraag", t("knop")), uit = el("p", "uitkomst"); knop.type = "submit"; uit.setAttribute("role", "alert");
    f.append(g, r1, veld("bedrijf", "text", true), veld("land", "text", true, t("landPh")), veld("email", "email", true, t("emailPh")), r2, veld("bericht", "textarea", false, t("berichtPh")), akk, knop, uit);
    f.onsubmit = async (ev) => {
      ev.preventDefault();
      const c = Object.fromEntries(new FormData(f).entries()), n = new Date(), p = (x) => String(x).padStart(2, "0");
      const ref = "DI-" + n.getFullYear() + p(n.getMonth() + 1) + p(n.getDate()) + "-" + p(n.getHours()) + p(n.getMinutes()) + p(n.getSeconds());
      const via = viaOuderpagina(c, ref);
      if (!via) { location.href = "mailto:" + S.contactEmail + "?subject=" + encodeURIComponent("Aanvraag Dinel " + code + " (" + ref + ")") + "&body=" + encodeURIComponent(aanvraagTekst(c, ref)); return; }
      knop.disabled = true; knop.textContent = t("bezig"); uit.textContent = "";
      try { await via; const klaar = el("div", "aanvraag-klaar"); klaar.append(el("div", "klaar-vink"), el("h4", null, t("bedankt")), el("p", null, t("bedanktTekst", { r: ref }))); f.replaceWith(klaar); }
      catch (e) { knop.disabled = false; knop.textContent = t("knop"); uit.textContent = t("mislukt") + " (" + e.message + "). " + S.contactEmail; }
    };
    kk.append(el("h3", null, t("aanvraagTitel")), el("p", null, t("aanvraagIntro")), f);
    return kk;
  }

  // ── taal en start ────────────────────────────────────────────────────────────────────────────
  function vasteTeksten() {
    document.documentElement.lang = taal; document.title = t("titel") + " | Ebora";
    document.querySelectorAll("[data-t]").forEach((e) => { e.textContent = t(e.getAttribute("data-t"), { j: data ? data.prijsjaar : "" }); });
    $("taal-code").textContent = taal.toUpperCase();
    const m = $("taal-menu"); m.textContent = "";
    TALEN.forEach(([c, n]) => { const b = el("button", c === taal ? "actief" : ""); b.type = "button"; b.append(el("span", "taal-code", c.toUpperCase()), n); b.onclick = () => { taal = c; m.hidden = true; $("taal-knop").setAttribute("aria-expanded", "false"); vasteTeksten(); teken(); }; m.append(b); });
  }
  async function start() {
    const q = new URLSearchParams(location.search), w = q.get("taal") || q.get("lang") || (navigator.language || "nl").slice(0, 2);
    taal = T[w] ? w : "en";
    vasteTeksten();
    $("taal-knop").onclick = () => { const m = $("taal-menu"); m.hidden = !m.hidden; $("taal-knop").setAttribute("aria-expanded", String(!m.hidden)); };
    document.addEventListener("click", (ev) => { if (!$("taal-menu").hidden && !ev.target.closest(".taal-keuze")) { $("taal-menu").hidden = true; $("taal-knop").setAttribute("aria-expanded", "false"); } });      // ernaast tikken sluit het menu
    $("opnieuw").onclick = () => { model = null; k = {}; toe = new Set(); toeGezien = false; branche = medium = null; zoekterm = ""; nieuwBegin(); stap = "branche"; teken(); };
    $("terug").onclick = () => { if (branche === "" && stap === "model") { branche = medium = null; nieuwBegin(); stap = "branche"; return teken(); } const l = stappen(); stap = l[Math.max(0, l.indexOf(stap) - 1)]; teken(); };
    $("zij-mail").href = "mailto:" + S.contactEmail;
    try { const r = await fetch(S.dataUrl, { cache: "no-cache" }); if (!r.ok) throw new Error(String(r.status)); data = await r.json(); }
    catch (e) { $("offline").hidden = false; $("offline-contact").textContent = t("offline") + S.contactEmail; return; }
    window.DINEL_DATA = data;
    vasteTeksten();
    const mq = data.media.find((x) => x.id === q.get("medium")), bq = data.branches.find((x) => x.id === q.get("branche"));
    if (mq) { branche = mq.branches[0]; medium = mq.id; nieuwBegin(); stap = "situatie";
      try {                            // link uit het logboek: zelfde situatie, meteen het advies
        const z = JSON.parse(q.get("situatie") || "null");
        if (z && data.doelen.some((d) => d.id === z.doel)) { sit = Object.assign(legeSituatie(), { doel: z.doel, plek: ["boven", "zij"].includes(z.plek) ? z.plek : "", ex: !!z.ex, temp: [60, 85, 100, 150].includes(z.temp) ? z.temp : 60, hoog: HOOGTES.includes(z.hoog) ? z.hoog : null, contactloos: !!z.contactloos, wand: ["metaal", "kunststof"].includes(z.wand) ? z.wand : "", eig: new Set((z.eig || []).filter((i) => data.eigenschappen.some((e) => e.id === i))) }); sitGezien = true; stap = "model"; }
      } catch (e) { /* onleesbare link: gewoon bij de situatie beginnen */ }
    } else if (bq) { branche = bq.id; stap = "medium"; }
    const m = data.modellen.find((x) => x.id === q.get("model"));
    if (m) { if (!mq) branche = medium = ""; sitGezien = true; model = m; opschonen(); stap = "model"; volgende(); }
    document.body.classList.toggle("intern", !!S.intern);
    $("app").hidden = false;
    const km = q.get("kenmerk") && leesKenmerk(q.get("kenmerk"));      // link met kenmerk
    if (km) openKenmerk(km); else teken();
    if (window.parent !== window) {
      const meld = () => window.parent.postMessage({ type: "ebora-dinel-hoogte", hoogte: document.documentElement.scrollHeight, smal: window.innerWidth <= 760 }, "*");
      document.addEventListener("keydown", (ev) => { if (ev.key === "Escape") window.parent.postMessage({ type: "ebora-dinel-esc" }, "*"); });
      try { new ResizeObserver(meld).observe(document.body); } catch (e) { /* oude browser */ }
    }
  }
  start();
})();
