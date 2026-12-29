/* Dinel-configurator van Ebora (Frank 25-12-2026: "voor Dinel een configurator bouwen op basis van de prijslijst").
 * Data: data/configurator.json (scripts/dinel_configurator_publiceer.py). Deze app kent geen series of bedragen: alle keuzes,
 * regels en prijzen komen uit het model (dinel_model.py). bereken()/fouten()/code() rekenen gelijk aan de Python-versie;
 * scripts/dinel_configurator_test.py vergelijkt beide. Alle bedragen in de data zijn Ebora-verkoopprijzen.
 */
(function () {
  "use strict";
  const S = window.DINEL || {};
  // extra talen (Frans, Spaans, Italiaans, Pools): configurator_samen/talen.js; zonder dat bestand blijft het bij Nederlands, Engels en Duits
  const TL = window.EBORA_TALEN || { LIJST: {}, is: () => false, laad: () => Promise.resolve(), scherm: (T, x) => T[x] || T.nl, label: (o, x) => (o && (o[x] || o.nl || o.en)) || "", tekst: (x) => x, begin: (x) => (["nl", "en", "de"].includes(x) ? x : "en"), noot() {}, bel: () => "" };
  const TALEN = [["nl", "Nederlands"], ["en", "English"], ["de", "Deutsch"]].concat(Object.entries(TL.LIJST));
  const T = {
    nl: {
      situatie: "Uw situatie", situatieUitleg: "Met deze antwoorden bepalen wij welke sensor het beste past. Alleen de eerste vraag is verplicht.", vDoel: "Wat wilt u weten?", vHoog: "Hoe hoog is de tank of silo?", vHoogStort: "Hoe hoog is de silo?", vTemp: "Hoe warm wordt het product, ook bij reiniging?", vEx: "Hangt de sensor in een explosiegevaarlijke zone (ATEX)?", vContact: "Mag de sensor het product raken?", vEig: "Wat geldt voor uw tank of product?",
      ja: "Ja", nee: "Nee", maaktNiet: "Maakt niet uit", contactloos: "Liever contactloos", tot: "Tot {n}", van85: "60 tot 85 °C", van100: "85 tot 100 °C", boven100: "100 tot 150 °C", meer20: "Meer dan 20 m", vooraf: "Voor {m} staan de gebruikelijke bijzonderheden al aan. Klopt er een niet, zet die dan uit.", toonAdvies: "Toon advies", kleeftNiet: "{m} hecht ook aan, maar geleidt niet. Volgens Dinel is aanhechting vooral bij geleidende media een bezwaar.",
      onsAdvies: "Ons advies", zijMeten: "Een druksensor onderin in de tankwand past niet bij deze situatie. Kies voor een sensor van bovenaf.", vPlek: "Waar komt de sensor op de tank?", plekken: ["Weet ik nog niet", "Van bovenaf", "In de zijkant"], plekMeten: "Onderin in de tankwand (druksensor)", plekUitleg: "Een druksensor aan een kabel hangt ook van bovenaf in de vloeistof.", wPlek: ["Geschikt voor montage van bovenaf", "Geschikt voor montage in de zijkant"], nietPlek: ["Niet voor montage van bovenaf", "Niet voor montage in de zijkant"], lengteZij: "In de zijkant raadt Dinel deze elektrode aan tot {n} mm. Langer alleen van bovenaf.", eisHeet: "Bij stoom en heet water is de uitvoering voor hoge temperatuur nodig", eisEl: { vol: "Hier is een volledig gecoate elektrode nodig", gecoat: "Hier is een gecoate elektrode nodig", kaal: "Hier is een ongecoate elektrode nodig", kabel: "Hier is een kabelelektrode nodig", ptfe: "Hier is de uitvoering met PTFE nodig", fpm: "Hier is FPM of PTFE nodig" }, artikelnr: "Ebora-artikelnummer", codeVraag: "Hebt u al een bestelcode of kenmerk?", codePh: "DLM-35N-21-G3/4-I-B-E300-K2 of DN-…", kenmerk: "Kenmerk", kenmerkUitleg: "Bewaar dit kenmerk om later met deze keuzes verder te gaan.", kenmerkKopieer: "Kopieer kenmerk", kenmerkFout: "Dit kenmerk klopt niet. Controleer de letters en cijfers; de O, 0, I en 1 komen er niet in voor.", kenmerkOud: "Dit kenmerk bevat een keuze die niet meer leverbaar is. De rest is overgenomen.", codeKnop: "Openen", codeFout: "Deze code herkennen wij niet. Controleer de code of kies hieronder een serie.", codeRest: "Niet herkend in deze code: {x}.", codeToch: "Openen met wat wel herkend is", codeDeel: "Nog niet compleet: kies wat er ontbreekt.", alleKop: "Alle series", alleUitleg: "Kies direct een serie. Weet u nog niet welke past? Begin dan bij uw medium.", bekijk: "Bekijk de {s}", kopVoorwaarden: "Alleen onder deze voorwaarden", bronD: "volgens Dinel", bronE: "toelichting Ebora", trechter: "Met geluidstrechter", waarom: "Waarom deze?", aGelijken: "Deze {n} zijn voor uw situatie even geschikt. Bekijk de verschillen en kies wat u het beste uitkomt.", elKort: "Deze elektrode is er tot {n} m, te kort voor uw tank", geenEl: "Hierbij is geen geschikte elektrode voor uw situatie", verplicht: "Verplicht", kiesEen: "Kies er een om verder te gaan.", eerstDoel: "Kies eerst wat u wilt weten.", kiesStart: "Wat weet u al?", zoekStart: "Bijv. melk, schuim of roerwerk", weetNiet: "Weet u het product of de sensor nog niet?", weetNietUitleg: "Begin dan met uw tank. Klik aan wat er speelt, wij zoeken de sensor erbij.", beginSit: "Begin met uw situatie", uwTank: "Uw tank", sitKaart: "Hiermee beginnen. Wij zoeken de sensor die hiertegen kan.", tankVan: "Tank van {x}", situatieZonder: "Vul in wat u weet, de rest mag u overslaan. Alleen wat u wilt weten is verplicht.", vSoort: "Wat zit er in de tank?", soortVloei: "Vloeistof of pasta", soortStort: "Korrels of poeder", weetMedium: "Weet u welk product erin zit?", voorlopig: "Dit advies is nog voorlopig. Met het product erbij controleren wij ook of de sensor ertegen kan.", wBreed: "Past bij de meeste vloeistoffen", wBreedStort: "Past bij de meeste soorten korrels en poeder", aSmal: "Past bij minder soorten producten", vwSmal: "Past maar bij een deel van de producten. Geef het product door, dan controleren wij het.", vDrukL: "Hoe hoog wordt de druk in de leiding?", drukUitlegL: "De hoogste druk die kan voorkomen, ook bij een drukstoot of een gesloten afsluiter.", drukGeenL: "Geen druk", mediumLeeg: "Niet gevonden. Ga gerust verder; wij kijken het na.", situatieLos: "Met medium, temperatuur en druk controleren wij of deze sensor past. Weet u iets niet, sla het dan over.", bereikLaag: "Te laag voor de druk die u noemde", nietPassend: "Past niet bij uw antwoorden", debiet: "Meet van {a} tot {b} m³/h", vDruk: "Hoe hoog wordt de druk in de tank?", drukUitleg: "De druk boven de vloeistof, ook bij reinigen of stomen. De druk van de vloeistof zelf telt niet mee.", drukOpen0: "Geen druk (open tank)", drukTot: "Tot {n} bar", drukEl: "Mag bij deze temperatuur tot {n} bar", drukEl0: "Alleen voor een tank zonder druk", wDruk: "Kan de druk aan: tot {n} bar bij deze temperatuur", achter: "Waarom niet bovenaan?", aEis: "Alleen onder voorwaarden bij {x}", aOnbekend: "Dinel geeft geen oordeel over: {x}", aClamp: "Geen hygiënische Tri-Clamp-aansluiting", aMedium: "Minder geschikt voor {m}", aDruk: "Dinel noemt geen hoogste druk voor deze uitvoering", aWand: "Werkt alleen door een kunststof wand", aVoorkeur: "Minder gericht op deze toepassing", aBroer: "Meet op dezelfde manier als de {s}, die eerder in de lijst staat", aDuur: "Duurder: {d} meer", aGoedkoop: "Wel {d} goedkoper", aAanvraag: "Prijs alleen op aanvraag", aGelijk: "Vrijwel gelijkwaardig aan ons advies", alternatieven: "Andere mogelijkheden, in onze volgorde van voorkeur", kiesAls: "Kies deze als {x}.", zelfde: "Zelfde meetprincipe als de {s}.", wandUitleg: "Capacitieve en geleidende sensoren gebruiken een metalen wand als tweede elektrode. Bij kunststof, glas of beton is daar iets extra's voor nodig.", wandOpen: "Het is niet bekend waarvan de tankwand is. Bij kunststof, glas of beton heeft deze sensor iets extra's nodig", vVorm: "Is het een liggende ronde tank?", vBuiten: "Staat de tank buiten, of is hij open?", vDamp: "Slaat er in de tank veel waterdamp neer?", vormLig: "Liggende ronde tank", buitenJa: "Buiten of open", dampJa: "Veel condens", aMontage: "Vraagt bij uw tank een extra voorziening", vWand: "Waarvan is de tankwand?", wand: ["Weet ik niet", "Metaal", "Kunststof of glas", "Beton"], wWand: "Meet door de tankwand heen, dus geen gat nodig", wWandLet: "Werkt alleen door een wand van kunststof of glas", wGoed: "Goed geschikt voor {m}, volgens Dinel", wMits: "Onder voorwaarden geschikt voor {m}", wEig: "Kan tegen: {x}", wLet: "Alleen onder voorwaarden bij: {x}", wHoog: "Haalbaar bij uw hoogte ({h})", cipWarm: "Reinigen (CIP) gebeurt vaak bij 70 tot 85 °C. Kies de hoogste temperatuur die voorkomt.", wGoedkoop: "Voordeligste passende keuze", wContact: "Meet zonder het product te raken", wEx: "Leverbaar in een ATEX-uitvoering", wHeet: "Leverbaar voor hoge temperatuur", wNodig: "Prijs is inclusief het benodigde niveaurelais", richt: "ongeveer {p} bij uw situatie", kiesDeze: "Kies {s}", wijzig: "Situatie aanpassen", zonder: "Zonder \"{x}\" passen er {n} series.", adviesKeuze: "Ons advies bij uw situatie", nietEx: "Niet voor een ATEX-zone", nietHeet: "Niet geschikt voor deze temperatuur", mailAdvies: "Het advies is een eerste keuze op basis van de Dinel-tabellen. Twijfelt u, mail ons gerust.",
      opnieuw: "Opnieuw beginnen", mailOns: "Vragen? Mail ons", distributeur: "Distributeur van", titel: "Dinel-configurator",
      sub: "Stel uw niveaumeter, niveauschakelaar of sensor samen, met bestelcode en prijs", vorige: "← Vorige stap", voet: "Productgegevens: Dinel, prijslijst {j}",
      offlineTitel: "Tijdelijk niet beschikbaar", offline: "De configurator kon niet laden. Mail ons gerust: ", bestelcode: "Bestelcode", prijs: "Prijs", verder: "Verder",
      kiesSerie: "Kies een serie", alles: "Alles", doel: "Doel", medium: "Medium", branche: "Of kies eerst uw branche", brancheKort: "Branche", kiesMedium: "Welk medium gaat u meten?", zoek: "Zoek uw medium, bijvoorbeeld melk of diesel",
      zoekLeeg: "Niet gevonden. Begin met uw situatie of kies een branche.", alleSeries: "Alle series bekijken", anders: "Mijn medium staat er niet bij", goed: "Goed geschikt voor {m}", redelijk: "Onder voorwaarden geschikt voor {m}", voor: "Aanbevolen voor {m}", mits: "Onder voorwaarden voor {m}", nietVoor: "Niet geschikt voor {m}",
      bijzonder: "Bijzonderheden van uw tank of medium", bijzonderNoot: "U ziet alleen series die Dinel hiervoor geschikt vindt.", principes: "Vergelijk de meetprincipes", plus: "Voordelen", min: "Nadelen", brandbaar: "{m} is brandbaar. Hangt de sensor in een explosiegevaarlijke zone, kies dan een ATEX-uitvoering.", stofex: "Stof van {m} kan explosief zijn. Hangt de sensor in een explosiegevaarlijke zone, kies dan een ATEX-uitvoering.",
      controle: "Let op: Dinel noemt deze elektrode voor {m} {n}. Wij kijken graag met u mee.", nietGeschikt: "niet geschikt", voorwaarden: "alleen onder voorwaarden geschikt", bron: "Geschiktheid volgens de toepassingentabel van Dinel. Eigenschappen van het medium zijn een indicatie.", voeding: "Voeding en uitlezing", montage: "Montage en aansluiting", exzone: "Alleen ATEX", geenSerie: "Geen serie past bij deze keuzes. Zet een filter uit of mail ons.",
      vanaf: "vanaf", geenMeerprijs: "geen meerprijs", nietMogelijk: "Niet mogelijk met uw eerdere keuze", opAanvraag: "prijs op aanvraag", exBtw: "excl. btw",
      lengteUitleg: "Vul de lengte in, van {a} tot {b} mm.", lengteVast: "Kies een lengte.", bereikUitleg: "Vul het meetbereik in, van {a} tot {b} meter.",
      bereikStap: "Kies een standaardbereik, of vul een ander bereik in (van {a} tot {b} meter, meerprijs {p}).", bereikFabriek: "Zonder instelmogelijkheid ligt het bereik af fabriek vast. Vul de maximale afstand in, van {a} tot {b} meter.",
      kabelUitleg: "{n} m kabel is inbegrepen.", kabelMeter: "De kabel wordt per meter berekend ({p} per meter).", kabelExtra: "Extra kabel: {p} per meter.", buiten: "Vul een waarde in tussen {a} en {b}.",
      toebehoren: "Toebehoren", mediumOpen: "Nog niet opgegeven", oudType: "{x} wordt niet meer gemaakt", oudOpvolger: "Volgens Dinel is dit de opvolger. Kijk of lengte en aansluiting hetzelfde zijn.", oudUnit: "De opvolger is {y}. Kies eerst uw sensor, daarna vindt u hem bij Toebehoren.", typeGevonden: "Dinel-types", tweeKaart: "Hiervoor zijn altijd twee sensoren nodig", tweeKop: "Twee sensoren: minimum en maximum", tweeUitleg: "De pompregeling schakelt tussen een laag en een hoog niveau. Wij rekenen daarom twee sensoren, en montagedelen ook dubbel.", tweeCode: "De tweede sensor krijgt bestelcode {c}, omdat voor het minimum en het maximum een ander contact nodig is.", tweeLengte: "Lengte van de tweede sensor", tweeLengteUitleg: "Zelfde lengte als de eerste sensor? Dan hoeft u niets te wijzigen. Bij montage van bovenaf is de sensor voor het minimum langer.",
      sensorMin: "Sensor voor het minimum", sensorMax: "Sensor voor het maximum", sensorTwee: "Tweede sensor", sensorBeide: "Sensoren voor het minimum en het maximum", aantalSets: "Aantal sets", setUitleg: "Een set is twee sensoren met de gekozen toebehoren.",
      cTweeO: "Twee sensoren: maakcontact (O) voor het minimum en verbreekcontact (C) voor het maximum", cTweeStel: "Stel bij de montage de sensor voor het minimum in als maakcontact (O) en die voor het maximum als verbreekcontact (C)", cTweeLengte: "Beide sensoren zijn {n} mm lang. Bij montage van bovenaf hoort de sensor voor het minimum langer te zijn", cTweeOm: "De sensor voor het minimum (O) is korter dan die voor het maximum (C). Bij montage van bovenaf hoort dat andersom",
      toebehorenUitleg: "Passend bij uw keuze. U kunt er meerdere aanvinken.", geenToebehoren: "Geen toebehoren", configuratie: "Uw configuratie", serie: "Serie",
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
      onsAdvies: "Our advice", zijMeten: "A pressure sensor low in the tank wall does not suit this situation. Choose a sensor from above.", vPlek: "Where will the sensor be fitted on the tank?", plekken: ["Not known yet", "From above", "In the side"], plekMeten: "Low in the tank wall (pressure sensor)", plekUitleg: "A pressure sensor on a cable is also lowered into the liquid from above.", wPlek: ["Suitable for mounting from above", "Suitable for mounting in the side wall"], nietPlek: ["Not for mounting from above", "Not for mounting in the side wall"], lengteZij: "In the side wall Dinel recommends this electrode up to {n} mm. Longer only from above.", eisHeet: "Steam and hot water require the high-temperature version", eisEl: { vol: "A fully coated electrode is required here", gecoat: "A coated electrode is required here", kaal: "An uncoated electrode is required here", kabel: "A rope electrode is required here", ptfe: "The PTFE version is required here", fpm: "FPM or PTFE is required here" }, artikelnr: "Ebora article number", codeVraag: "Do you already have an order code or reference?", codePh: "DLM-35N-21-G3/4-I-B-E300-K2 or DN-…", kenmerk: "Reference", kenmerkUitleg: "Keep this reference to continue with these choices later.", kenmerkKopieer: "Copy reference", kenmerkFout: "This reference is not correct. Check the letters and digits; O, 0, I and 1 are never used.", kenmerkOud: "This reference contains a choice that is no longer available. The rest has been restored.", codeKnop: "Open", codeFout: "We do not recognise this code. Check the code or choose a series below.", codeRest: "Not recognised in this code: {x}.", codeToch: "Open with what was recognised", codeDeel: "Not complete yet: choose what is missing.", alleKop: "All series", alleUitleg: "Choose a series directly. Not sure which one suits? Then start with your medium.", bekijk: "View the {s}", kopVoorwaarden: "Only under these conditions", bronD: "according to Dinel", bronE: "explanation by Ebora", trechter: "With horn adapter", waarom: "Why this one?", aGelijken: "These {n} are equally suitable for your situation. Look at the differences and choose what suits you best.", elKort: "This electrode is available up to {n} m, too short for your tank", geenEl: "No suitable electrode for your situation with this version", verplicht: "Required", kiesEen: "Choose one to continue.", eerstDoel: "First choose what you want to know.", kiesStart: "What do you know already?", zoekStart: "E.g. milk, foam or agitator", weetNiet: "Do you not know the product or the sensor yet?", weetNietUitleg: "Then start with your tank. Click what applies and we will find the sensor.", beginSit: "Start with your situation", uwTank: "Your tank", sitKaart: "Start with this. We will find a sensor that can handle it.", tankVan: "Tank made of {x}", situatieZonder: "Fill in what you know, you may skip the rest. Only what you want to know is required.", vSoort: "What is in the tank?", soortVloei: "Liquid or paste", soortStort: "Granules or powder", weetMedium: "Do you know which product is in it?", voorlopig: "This advice is still provisional. Once we know the product, we also check whether the sensor can withstand it.", wBreed: "Suits most liquids", wBreedStort: "Suits most kinds of granules and powder", aSmal: "Suits fewer kinds of products", vwSmal: "Suits only some of the products. Tell us the product and we will check it.", vDrukL: "How high does the pressure in the pipe get?", drukUitlegL: "The highest pressure that can occur, also with a pressure surge or a closed valve.", drukGeenL: "No pressure", mediumLeeg: "Not found. Feel free to continue; we will check it.", situatieLos: "With the medium, temperature and pressure we check whether this sensor fits. If you do not know something, just skip it.", bereikLaag: "Too low for the pressure you stated", nietPassend: "Does not match your answers", debiet: "Measures from {a} to {b} m³/h", vDruk: "How high does the pressure in the tank get?", drukUitleg: "The pressure above the liquid, also during cleaning or steaming. The pressure of the liquid itself does not count.", drukOpen0: "No pressure (open tank)", drukTot: "Up to {n} bar", drukEl: "Suitable up to {n} bar at this temperature", drukEl0: "Only for a tank without pressure", wDruk: "Withstands the pressure: up to {n} bar at this temperature", achter: "Why not at the top?", aEis: "Only under conditions with {x}", aOnbekend: "Dinel gives no verdict on: {x}", aClamp: "No hygienic Tri-Clamp connection", aMedium: "Less suitable for {m}", aDruk: "Dinel does not state a maximum pressure for this version", aWand: "Only works through a plastic wall", aVoorkeur: "Less focused on this application", aBroer: "Measures in the same way as the {s}, which is higher in the list", aDuur: "More expensive: {d} more", aGoedkoop: "But {d} cheaper", aAanvraag: "Price on request only", aGelijk: "Practically equal to our advice", alternatieven: "Other options, in our order of preference", kiesAls: "Choose this one if {x}.", zelfde: "Same measuring principle as the {s}.", wandUitleg: "Capacitive and conductive sensors use a metal wall as second electrode. With plastic, glass or concrete something extra is needed.", wandOpen: "The material of the tank wall is not known. With plastic, glass or concrete this sensor needs something extra", vVorm: "Is it a horizontal round tank?", vBuiten: "Is the tank outdoors or open?", vDamp: "Does a lot of water vapour condense in the tank?", vormLig: "Horizontal round tank", buitenJa: "Outdoors or open", dampJa: "Heavy condensation", aMontage: "Needs an extra provision for your tank", vWand: "What is the tank wall made of?", wand: ["I do not know", "Metal", "Plastic or glass", "Concrete"], wWand: "Measures through the tank wall, so no hole needed", wWandLet: "Only works through a plastic or glass wall", wGoed: "Well suited for {m}, according to Dinel", wMits: "Conditionally suitable for {m}", wEig: "Can handle: {x}", wLet: "Only conditionally with: {x}", wHoog: "Feasible at your height ({h})", cipWarm: "Cleaning (CIP) is often done at 70 to 85 °C. Choose the highest temperature that occurs.", wGoedkoop: "Most economical suitable choice", wContact: "Measures without touching the product", wEx: "Available in an ATEX version", wHeet: "Available for high temperature", wNodig: "Price includes the required level relay", richt: "about {p} in your situation", kiesDeze: "Choose {s}", wijzig: "Change situation", zonder: "Without \"{x}\", {n} series are suitable.", adviesKeuze: "Our advice for your situation", nietEx: "Not for an ATEX area", nietHeet: "Not suitable for this temperature", mailAdvies: "This advice is a first choice based on the Dinel tables. If in doubt, please mail us.",
      opnieuw: "Start again", mailOns: "Questions? Mail us", distributeur: "Distributor of", titel: "Dinel configurator",
      sub: "Configure your level meter, level switch or sensor, with order code and price", vorige: "← Previous step", voet: "Product data: Dinel, price list {j}",
      offlineTitel: "Temporarily unavailable", offline: "The configurator could not load. Please mail us: ", bestelcode: "Order code", prijs: "Price", verder: "Continue",
      kiesSerie: "Choose a series", alles: "All", doel: "Purpose", medium: "Medium", branche: "Or choose your industry first", brancheKort: "Industry", kiesMedium: "Which medium will you measure?", zoek: "Search your medium, for example milk or diesel",
      zoekLeeg: "Not found. Start with your situation or choose an industry.", alleSeries: "View all series", anders: "My medium is not listed", goed: "Well suited for {m}", redelijk: "Conditionally suitable for {m}", voor: "Recommended for {m}", mits: "Conditional for {m}", nietVoor: "Not suitable for {m}",
      bijzonder: "Special conditions of your tank or medium", bijzonderNoot: "Only series that Dinel considers suitable are shown.", principes: "Compare the measuring principles", plus: "Advantages", min: "Disadvantages", brandbaar: "{m} is flammable. If the sensor is in a hazardous area, choose an ATEX version.", stofex: "Dust of {m} may be explosive. If the sensor is in a hazardous area, choose an ATEX version.",
      controle: "Please note: Dinel rates this electrode for {m} as {n}. We are happy to advise.", nietGeschikt: "not suitable", voorwaarden: "only conditionally suitable", bron: "Suitability according to the Dinel application table. Medium properties are indicative.", voeding: "Supply and display", montage: "Mounting and connection", exzone: "ATEX only", geenSerie: "No series matches these choices. Switch off a filter or mail us.",
      vanaf: "from", geenMeerprijs: "no surcharge", nietMogelijk: "Not possible with your earlier choice", opAanvraag: "price on request", exBtw: "excl. VAT",
      lengteUitleg: "Enter the length, from {a} to {b} mm.", lengteVast: "Choose a length.", bereikUitleg: "Enter the measuring range, from {a} to {b} metres.",
      bereikStap: "Choose a standard range, or enter another range (from {a} to {b} metres, surcharge {p}).", bereikFabriek: "Without set-up controls the range is fixed at the factory. Enter the maximum distance, from {a} to {b} metres.",
      kabelUitleg: "{n} m cable is included.", kabelMeter: "The cable is charged per metre ({p} per metre).", kabelExtra: "Extra cable: {p} per metre.", buiten: "Enter a value between {a} and {b}.",
      toebehoren: "Accessories", mediumOpen: "Not specified yet", oudType: "{x} is no longer produced", oudOpvolger: "According to Dinel this is the successor. Check that length and connection are the same.", oudUnit: "The successor is {y}. Choose your sensor first, then you will find it under Accessories.", typeGevonden: "Dinel types", tweeKaart: "This always needs two sensors", tweeKop: "Two sensors: minimum and maximum", tweeUitleg: "The pump control switches between a low and a high level. We therefore include two sensors, and mounting parts twice as well.", tweeCode: "The second sensor gets order code {c}, because the minimum and the maximum need a different contact.", tweeLengte: "Length of the second sensor", tweeLengteUitleg: "Same length as the first sensor? Then there is nothing to change. When mounted from above, the sensor for the minimum is longer.",
      sensorMin: "Sensor for the minimum", sensorMax: "Sensor for the maximum", sensorTwee: "Second sensor", sensorBeide: "Sensors for the minimum and the maximum", aantalSets: "Number of sets", setUitleg: "One set is two sensors with the chosen accessories.",
      cTweeO: "Two sensors: normally open (O) for the minimum and normally closed (C) for the maximum", cTweeStel: "During installation, set the sensor for the minimum to normally open (O) and the one for the maximum to normally closed (C)", cTweeLengte: "Both sensors are {n} mm long. When mounted from above, the sensor for the minimum should be longer", cTweeOm: "The sensor for the minimum (O) is shorter than the one for the maximum (C). When mounted from above, it should be the other way round",
      toebehorenUitleg: "Matching your choice. You can tick several.", geenToebehoren: "No accessories", configuratie: "Your configuration", serie: "Series",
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
      onsAdvies: "Unsere Empfehlung", zijMeten: "Ein Drucksensor unten in der Behälterwand passt nicht zu dieser Situation. Wählen Sie einen Sensor von oben.", vPlek: "Wo wird der Sensor am Behälter montiert?", plekken: ["Noch nicht bekannt", "Von oben", "In der Seite"], plekMeten: "Unten in der Behälterwand (Drucksensor)", plekUitleg: "Ein Drucksensor am Kabel wird ebenfalls von oben in die Flüssigkeit gehängt.", wPlek: ["Geeignet für die Montage von oben", "Geeignet für die Montage in der Seitenwand"], nietPlek: ["Nicht für die Montage von oben", "Nicht für die Montage in der Seitenwand"], lengteZij: "In der Seitenwand empfiehlt Dinel diese Elektrode bis {n} mm. Länger nur von oben.", eisHeet: "Bei Dampf und Heißwasser ist die Hochtemperatur-Ausführung nötig", eisEl: { vol: "Hier ist eine vollständig beschichtete Elektrode nötig", gecoat: "Hier ist eine beschichtete Elektrode nötig", kaal: "Hier ist eine unbeschichtete Elektrode nötig", kabel: "Hier ist eine Seilelektrode nötig", ptfe: "Hier ist die PTFE-Ausführung nötig", fpm: "Hier ist FPM oder PTFE nötig" }, artikelnr: "Ebora-Artikelnummer", codeVraag: "Haben Sie bereits einen Bestellcode oder ein Kennzeichen?", codePh: "DLM-35N-21-G3/4-I-B-E300-K2 oder DN-…", kenmerk: "Kennzeichen", kenmerkUitleg: "Mit diesem Kennzeichen können Sie später mit dieser Auswahl weitermachen.", kenmerkKopieer: "Kennzeichen kopieren", kenmerkFout: "Dieses Kennzeichen stimmt nicht. Bitte prüfen; O, 0, I und 1 kommen nicht vor.", kenmerkOud: "Dieses Kennzeichen enthält eine nicht mehr lieferbare Auswahl. Der Rest wurde übernommen.", codeKnop: "Öffnen", codeFout: "Diesen Code erkennen wir nicht. Bitte prüfen oder unten eine Serie wählen.", codeRest: "Im Code nicht erkannt: {x}.", codeToch: "Mit dem Erkannten öffnen", codeDeel: "Noch nicht vollständig: Bitte Fehlendes wählen.", alleKop: "Alle Serien", alleUitleg: "Wählen Sie direkt eine Serie. Noch unsicher? Beginnen Sie mit Ihrem Medium.", bekijk: "{s} ansehen", kopVoorwaarden: "Nur unter diesen Bedingungen", bronD: "laut Dinel", bronE: "Erläuterung von Ebora", trechter: "Mit Schalltrichter", waarom: "Warum dieses Gerät?", aGelijken: "Diese {n} sind für Ihre Situation gleich gut geeignet. Vergleichen Sie die Unterschiede und wählen Sie, was Ihnen am besten passt.", elKort: "Diese Elektrode gibt es bis {n} m, zu kurz für Ihren Behälter", geenEl: "Hierzu gibt es keine geeignete Elektrode für Ihre Situation", verplicht: "Pflichtangabe", kiesEen: "Wählen Sie eine Option, um fortzufahren.", eerstDoel: "Wählen Sie zuerst, was Sie wissen möchten.", kiesStart: "Was wissen Sie schon?", zoekStart: "Z. B. Milch, Schaum oder Rührwerk", weetNiet: "Kennen Sie das Produkt oder den Sensor noch nicht?", weetNietUitleg: "Dann beginnen Sie mit Ihrem Behälter. Klicken Sie an, was zutrifft, wir suchen den Sensor dazu.", beginSit: "Mit Ihrer Situation beginnen", uwTank: "Ihr Behälter", sitKaart: "Hiermit beginnen. Wir suchen einen Sensor, der damit zurechtkommt.", tankVan: "Behälter aus {x}", situatieZonder: "Geben Sie an, was Sie wissen, den Rest dürfen Sie überspringen. Nur was Sie wissen möchten, ist erforderlich.", vSoort: "Was ist im Behälter?", soortVloei: "Flüssigkeit oder Paste", soortStort: "Granulat oder Pulver", weetMedium: "Wissen Sie, welches Produkt darin ist?", voorlopig: "Diese Empfehlung ist noch vorläufig. Kennen wir das Produkt, prüfen wir auch, ob der Sensor es verträgt.", wBreed: "Passt zu den meisten Flüssigkeiten", wBreedStort: "Passt zu den meisten Arten von Granulat und Pulver", aSmal: "Passt zu weniger Produktarten", vwSmal: "Passt nur zu einem Teil der Produkte. Nennen Sie uns das Produkt, dann prüfen wir es.", vDrukL: "Wie hoch wird der Druck in der Leitung?", drukUitlegL: "Der höchste Druck, der auftreten kann, auch bei einem Druckstoß oder geschlossener Armatur.", drukGeenL: "Kein Druck", mediumLeeg: "Nicht gefunden. Machen Sie ruhig weiter; wir prüfen es.", situatieLos: "Mit Medium, Temperatur und Druck prüfen wir, ob dieser Sensor passt. Was Sie nicht wissen, überspringen Sie einfach.", bereikLaag: "Zu niedrig für den genannten Druck", nietPassend: "Passt nicht zu Ihren Angaben", debiet: "Misst von {a} bis {b} m³/h", vDruk: "Wie hoch wird der Druck im Behälter?", drukUitleg: "Der Druck über der Flüssigkeit, auch beim Reinigen oder Dämpfen. Der Druck der Flüssigkeit selbst zählt nicht mit.", drukOpen0: "Kein Druck (offener Behälter)", drukTot: "Bis {n} bar", drukEl: "Darf bei dieser Temperatur bis {n} bar", drukEl0: "Nur für einen Behälter ohne Druck", wDruk: "Hält dem Druck stand: bis {n} bar bei dieser Temperatur", achter: "Warum nicht ganz oben?", aEis: "Nur bedingt geeignet bei {x}", aOnbekend: "Dinel macht keine Aussage zu: {x}", aClamp: "Kein hygienischer Tri-Clamp-Anschluss", aMedium: "Weniger geeignet für {m}", aDruk: "Dinel nennt keinen Höchstdruck für diese Ausführung", aWand: "Funktioniert nur durch eine Kunststoffwand", aVoorkeur: "Weniger auf diese Anwendung ausgerichtet", aBroer: "Misst auf dieselbe Weise wie der {s}, der weiter oben steht", aDuur: "Teurer: {d} mehr", aGoedkoop: "Aber {d} günstiger", aAanvraag: "Preis nur auf Anfrage", aGelijk: "Nahezu gleichwertig mit unserer Empfehlung", alternatieven: "Weitere Möglichkeiten, in der Reihenfolge unserer Empfehlung", kiesAls: "Wählen Sie dieses, wenn {x}.", zelfde: "Gleiches Messprinzip wie das {s}.", wandUitleg: "Kapazitive und konduktive Sensoren nutzen eine Metallwand als zweite Elektrode. Bei Kunststoff, Glas oder Beton ist dafür etwas Zusätzliches nötig.", wandOpen: "Das Material der Behälterwand ist nicht bekannt. Bei Kunststoff, Glas oder Beton braucht dieser Sensor etwas Zusätzliches", vVorm: "Ist es ein liegender runder Behälter?", vBuiten: "Steht der Behälter im Freien oder ist er offen?", vDamp: "Kondensiert im Behälter viel Wasserdampf?", vormLig: "Liegender runder Behälter", buitenJa: "Im Freien oder offen", dampJa: "Viel Kondensat", aMontage: "Benötigt bei Ihrem Behälter eine zusätzliche Vorrichtung", vWand: "Woraus besteht die Behälterwand?", wand: ["Weiß ich nicht", "Metall", "Kunststoff oder Glas", "Beton"], wWand: "Misst durch die Behälterwand, keine Bohrung nötig", wWandLet: "Funktioniert nur durch eine Wand aus Kunststoff oder Glas", wGoed: "Laut Dinel gut geeignet für {m}", wMits: "Bedingt geeignet für {m}", wEig: "Geeignet bei: {x}", wLet: "Nur bedingt bei: {x}", wHoog: "Machbar bei Ihrer Höhe ({h})", cipWarm: "Die Reinigung (CIP) erfolgt oft bei 70 bis 85 °C. Wählen Sie die höchste vorkommende Temperatur.", wGoedkoop: "Günstigste passende Wahl", wContact: "Misst ohne Produktberührung", wEx: "In ATEX-Ausführung lieferbar", wHeet: "Für hohe Temperaturen lieferbar", wNodig: "Preis inklusive des erforderlichen Niveaurelais", richt: "etwa {p} in Ihrer Situation", kiesDeze: "{s} wählen", wijzig: "Situation anpassen", zonder: "Ohne \"{x}\" passen {n} Serien.", adviesKeuze: "Unsere Empfehlung für Ihre Situation", nietEx: "Nicht für einen ATEX-Bereich", nietHeet: "Nicht für diese Temperatur geeignet", mailAdvies: "Diese Empfehlung ist eine erste Wahl anhand der Dinel-Tabellen. Im Zweifel mailen Sie uns gerne.",
      opnieuw: "Neu beginnen", mailOns: "Fragen? Mailen Sie uns", distributeur: "Distributor von", titel: "Dinel-Konfigurator",
      sub: "Konfigurieren Sie Ihr Füllstandmessgerät, Ihren Füllstandschalter oder Sensor, mit Bestellcode und Preis", vorige: "← Vorheriger Schritt", voet: "Produktdaten: Dinel, Preisliste {j}",
      offlineTitel: "Vorübergehend nicht verfügbar", offline: "Der Konfigurator konnte nicht geladen werden. Mailen Sie uns gerne: ", bestelcode: "Bestellcode", prijs: "Preis", verder: "Weiter",
      kiesSerie: "Wählen Sie eine Serie", alles: "Alle", doel: "Zweck", medium: "Medium", branche: "Oder wählen Sie zuerst Ihre Branche", brancheKort: "Branche", kiesMedium: "Welches Medium möchten Sie messen?", zoek: "Suchen Sie Ihr Medium, zum Beispiel Milch oder Diesel",
      zoekLeeg: "Nicht gefunden. Beginnen Sie mit Ihrer Situation oder wählen Sie eine Branche.", alleSeries: "Alle Serien ansehen", anders: "Mein Medium ist nicht dabei", goed: "Gut geeignet für {m}", redelijk: "Bedingt geeignet für {m}", voor: "Empfohlen für {m}", mits: "Bedingt für {m}", nietVoor: "Nicht geeignet für {m}",
      bijzonder: "Besonderheiten Ihres Behälters oder Mediums", bijzonderNoot: "Es werden nur Serien gezeigt, die Dinel dafür als geeignet einstuft.", principes: "Messprinzipien vergleichen", plus: "Vorteile", min: "Nachteile", brandbaar: "{m} ist entzündlich. Befindet sich der Sensor in einem explosionsgefährdeten Bereich, wählen Sie eine ATEX-Ausführung.", stofex: "Staub von {m} kann explosionsfähig sein. Befindet sich der Sensor in einem explosionsgefährdeten Bereich, wählen Sie eine ATEX-Ausführung.",
      controle: "Bitte beachten: Dinel stuft diese Elektrode für {m} als {n} ein. Wir beraten Sie gerne.", nietGeschikt: "nicht geeignet", voorwaarden: "nur bedingt geeignet", bron: "Eignung gemäß der Anwendungstabelle von Dinel. Medieneigenschaften sind Richtwerte.", voeding: "Versorgung und Anzeige", montage: "Montage und Anschluss", exzone: "Nur ATEX", geenSerie: "Keine Serie passt zu dieser Auswahl. Schalten Sie einen Filter aus oder mailen Sie uns.",
      vanaf: "ab", geenMeerprijs: "ohne Aufpreis", nietMogelijk: "Mit Ihrer vorherigen Auswahl nicht möglich", opAanvraag: "Preis auf Anfrage", exBtw: "zzgl. MwSt.",
      lengteUitleg: "Geben Sie die Länge ein, von {a} bis {b} mm.", lengteVast: "Wählen Sie eine Länge.", bereikUitleg: "Geben Sie den Messbereich ein, von {a} bis {b} Meter.",
      bereikStap: "Wählen Sie einen Standardbereich oder geben Sie einen anderen ein (von {a} bis {b} Meter, Aufpreis {p}).", bereikFabriek: "Ohne Einstellelemente ist der Bereich ab Werk fest. Geben Sie den maximalen Abstand ein, von {a} bis {b} Meter.",
      kabelUitleg: "{n} m Kabel sind inbegriffen.", kabelMeter: "Das Kabel wird pro Meter berechnet ({p} pro Meter).", kabelExtra: "Zusätzliches Kabel: {p} pro Meter.", buiten: "Geben Sie einen Wert zwischen {a} und {b} ein.",
      toebehoren: "Zubehör", mediumOpen: "Noch nicht angegeben", oudType: "{x} wird nicht mehr hergestellt", oudOpvolger: "Laut Dinel ist dies der Nachfolger. Prüfen Sie, ob Länge und Anschluss gleich sind.", oudUnit: "Der Nachfolger ist {y}. Wählen Sie zuerst Ihren Sensor, danach finden Sie ihn unter Zubehör.", typeGevonden: "Dinel-Typen", tweeKaart: "Hierfür sind immer zwei Sensoren nötig", tweeKop: "Zwei Sensoren: Minimum und Maximum", tweeUitleg: "Die Pumpensteuerung schaltet zwischen einem niedrigen und einem hohen Füllstand. Wir rechnen deshalb zwei Sensoren und auch die Montageteile doppelt.", tweeCode: "Der zweite Sensor erhält den Bestellcode {c}, weil Minimum und Maximum einen anderen Kontakt brauchen.", tweeLengte: "Länge des zweiten Sensors", tweeLengteUitleg: "Gleiche Länge wie der erste Sensor? Dann müssen Sie nichts ändern. Bei Montage von oben ist der Sensor für das Minimum länger.",
      sensorMin: "Sensor für das Minimum", sensorMax: "Sensor für das Maximum", sensorTwee: "Zweiter Sensor", sensorBeide: "Sensoren für Minimum und Maximum", aantalSets: "Anzahl Sets", setUitleg: "Ein Set besteht aus zwei Sensoren mit dem gewählten Zubehör.",
      cTweeO: "Zwei Sensoren: Schließer (O) für das Minimum und Öffner (C) für das Maximum", cTweeStel: "Stellen Sie bei der Montage den Sensor für das Minimum als Schließer (O) und den für das Maximum als Öffner (C) ein", cTweeLengte: "Beide Sensoren sind {n} mm lang. Bei Montage von oben sollte der Sensor für das Minimum länger sein", cTweeOm: "Der Sensor für das Minimum (O) ist kürzer als der für das Maximum (C). Bei Montage von oben sollte es umgekehrt sein",
      toebehorenUitleg: "Passend zu Ihrer Auswahl. Mehrere möglich.", geenToebehoren: "Kein Zubehör", configuratie: "Ihre Konfiguration", serie: "Serie",
      prijsNoot: "Ebora-Preis {j}, zzgl. MwSt. und Versand. Lieferzeit {l}.", aanvraagNoot: "Für diese Ausführung erhalten Sie ein individuelles Angebot.", kopieer: "Bestellcode kopieren", gekopieerd: "Kopiert",
      direct: "Diese Ausführung ist in unserem Webshop erhältlich", directKnop: "Direkt bestellen", datablad: "Produktinformation", kenmerken: "Technische Daten", totaal: "Gesamt",
      aanvraagTitel: "Angebot anfordern", aanvraagIntro: "Geben Sie Ihre Daten ein; Sie erhalten schnellstmöglich ein Angebot von Ebora.", aanhef: "Anrede", aanhefOpties: ["Herr", "Frau", "-"], voornaam: "Vorname", achternaam: "Nachname",
      bedrijf: "Firma", land: "Land", landPh: "z. B. Deutschland", email: "E-Mail", emailPh: "name@firma.de", telefoon: "Telefon", optioneel: "optional", aantal: "Menge", bericht: "Nachricht", berichtPh: "Anwendung, Medium, Temperatur, Druck …",
      akkoord: ["Ich bin mit der Verarbeitung meiner Daten gemäß der ", "Datenschutzerklärung", " von Ebora einverstanden."], knop: "Angebot anfordern", bezig: "Wird gesendet…", bedankt: "Vielen Dank!",
      bedanktTekst: "Ihre Anfrage wurde gesendet (Referenz {r}). Sie erhalten schnellstmöglich ein Angebot von uns.", mislukt: "Senden fehlgeschlagen",
    },
  };
  let data = null, taal = "nl", model = null, k = {}, toe = new Set(), e2 = null, toeGezien = false, stap = "branche";
  let branche = null, medium = null, zoekterm = "";      // null = nog niet gekozen, "" = alle / staat er niet bij
  const legeSituatie = () => ({ doel: "", plek: "", ex: false, temp: 60, tv: false, druk: null, hoog: null, contactloos: false, wand: "", vorm: "", buiten: false, damp: false, direct: false, zonder: false, soort: "", eig: new Set() });      // zonder = begonnen met de situatie, medium nog niet bekend (Frank 27-12)
  // direct = de klant koos zelf een serie: alleen vragen wat voor die serie telt
  let sit = legeSituatie(), sitGezien = false, adviesX = null;      // adviesX = de uitvoering achter het gekozen advies
  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, tekst) => { const e = document.createElement(tag); if (cls) e.className = cls; if (tekst != null) e.textContent = tekst; return e; };
  const t = (s, v) => { let x = TL.scherm(T, taal)[s]; if (typeof x === "string" && v) Object.keys(v).forEach((n) => { x = x.replace("{" + n + "}", v[n]); }); return x; };
  const lab = (o) => TL.label(o, taal);
  const euro = (x) => "€ " + x.toLocaleString(taal === "en" ? "en-GB" : "nl-NL", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const getal = (x) => String(x).replace(".", taal === "en" ? "." : ",");
  const rond = (x) => Math.round((x + 1e-9) * 100) / 100;
  const verkoop = rond;

  // ── model en rekenen (gelijk aan dinel_model.py) ──────────────────────────────────────────────
  // ── medium: geschiktheid volgens de Dinel-toepassingentabel (2 goed, 1 onder voorwaarden, 0 niet) ──
  const med = () => (medium ? data.media.find((m) => m.id === medium) : null);
  const isStort = (s) => (med() ? med().stort : (s || sit).soort === "stort"), adviesKan = () => (!!med() || sit.zonder) && sit.doel !== "overig";
  // medium onbekend: bij welk deel van de producten (vloeistof of stortgoed) mag deze serie of elektrode volgens Dinels tabel? 0 tot 1
  const dekCache = {};
  function dekking(m, el, stort) {
    const sl = [m.id, el, stort].join("|"); if (dekCache[sl] != null) return dekCache[sl];
    const l = data.media.filter((x) => !x.situatie && !x.variant && x.rij !== "gas" && x.stort === stort), n = l.filter((x) => { const g = (data.geschikt[x.rij] || {})[m.id]; return g && (el != null && g[el] != null ? g[el] : Math.max(...Object.values(g))) > 0; }).length;
    return dekCache[sl] = n / l.length;
  }
  const smal = (m, el, s) => (med() || !s.zonder || m.doel === "overig" ? 0 : Math.round((1 - dekking(m, el, isStort(s))) * 4) / 2);      // strafpunten 0 tot 2
  const medNaam = () => { const n = lab(med().naam); return taal === "de" || /^[A-Z][a-z]*[A-Z]/.test(n) ? n : n[0].toLowerCase() + n.slice(1); };
  // druk- en flowsensoren (dinel_overig.py): [cijfer, voorwaarden, reden bij 0]. Regelaars raken het product niet.
  const raakt = (m) => m.groep !== "regel";
  function overig(m) {
    const x = data.overig.cijfer[medium]; if (x && x[m.id]) return x[m.id];
    const mm = med(), g = mm.kenmerken.map((q) => q.nl).join(), oud = Object.values((data.geschikt[mm.rij] || {})[m.id] || {})[0] || 0;      // intern opgezocht medium: op de kenmerken
    if (m.id === "PCU-100") return [2, [], null];
    if (["QOS-35", "FCU-400"].includes(m.id) || mm.stort) return [mm.stort ? 0 : oud, [], null];
    if (m.id === "EFM-115" && g.includes("niet geleidend")) return [0, [], data.overig.gelNiet];
    return [1, (m.id === "EFM-115" && g.includes("nauwelijks") ? [data.overig.gelMits] : []).concat(data.overig.ongenoemd), null];
  }
  const bereikBar = (o) => parseFloat(o.label.nl.split(" - ")[1].replace(",", "."));      // eind van het drukbereik van de PPM-35
  function waaromNiet(m) {             // reden waarom een druk- of flowsensor niet bij de antwoorden past, of ""
    const o = med() && overig(m); if (o && !o[0]) return o[2] == null ? t("nietVoor", { m: medNaam() }) : lab(data.overig.tekst[o[2]][2]);
    if (raakt(m) && sit.temp > m.tmax && !sit.tv) return t("nietHeet") + " (" + t("tot", { n: m.tmax + " °C" }).toLowerCase() + ")";
    if (drukTekort(m, model === m ? k : {}, sit)) return t("drukEl", { n: drukMax(m, model === m ? k : {}, sit.temp) });
    return sit.ex && !m.atex ? t("nietEx") : "";
  }
  const oordeel = (m, el) => { if (m.doel === "overig") return overig(m)[0]; const r = (data.geschikt[med().rij] || {})[m.id]; if (!r) return el == null ? 0 : null; if (el == null) return Math.max(...Object.values(r)); return r[el] != null ? r[el] : r["*"] != null ? r["*"] : null; };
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
    // zonder branche ("alle series"): meteen naar de series; medium, temperatuur en druk vragen wij dan na de serie (Frank 26-12: altijd vragen)
    const begin = ["branche"].concat(branche ? ["medium", "situatie"] : sit.zonder ? ["situatie"] : [], ["model"], !branche && !sit.zonder && model && raakt(model) ? ["situatie"] : []);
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
  // Aanpassen mag geen andere keuzes kosten (Frank 26-12): alleen wat niet meer kan vervalt, en wie al bij het einde was komt daar meteen terug
  let compleet = false, bericht = "", vorige = null, adviesTop = "", voorafNu = []; const gezien = new Set();
  const bewaar = () => { if (model || sit.doel) vorige = { model, k: Object.assign({}, k), toe: [...toe], e2, toeGezien, sit, vooraf: voorafNu }; };
  function neemOver(x) {               // keuzes uit een andere serie: zelfde onderdeel met dezelfde omschrijving; ons advies gaat voor
    if (!vorige || !vorige.model) return;
    model.segmenten.forEach((s) => { const w = vorige.model.segmenten.some((q) => q.key === s.key) && optie(vorige.model, s.key, vorige.k[s.key]), o = w && s.opties.find((q) => q.label.nl === w.label.nl);
      if (o && (vorige.model === model || !x || x[s.key] == null || x[s.key] === o.code) && !nietMogelijk(model, sit, s.key, o.code)) k[s.key] = o.code; });
    ["E", "R", "K"].forEach((n) => { if (vorige.k[n] != null) k[n] = vorige.k[n]; });
    toe = new Set(vorige.toe); e2 = vorige.e2; toeGezien = vorige.toeGezien;
  }
  function meldVerlies(oud) {
    const l = Object.keys(oud).filter((q) => oud[q] != null && k[q] !== oud[q] && stappen().includes(q));
    if (l.length) bericht = (bericht ? bericht + " " : "") + C.t("veranderd", { x: l.map(stapTitel).join(", ") });
  }
  function naSituatie(blijf) {         // blijf = beantwoord vanuit de eindcontrole: dan ook op dezelfde plek blijven
    const paneel = document.querySelector(".configpaneel"), plek = [paneel.scrollTop, window.scrollY], l = adviesKan() ? rangschik(sit) : null; sitGezien = true; stap = "model";
    if (model) {
      const nu = l && l.find((c) => c.m === model);
      if (l ? nu : geschiktVoor(model, sit) && (sit.doel === "overig" || !!voorbeeld(model, sit))) {
        const oud = Object.assign({}, k), veto = () => model.segmenten.forEach((s) => { if (k[s.key] != null && nietMogelijk(model, sit, s.key, k[s.key])) delete k[s.key]; });
        veto(); opschonen(); veto(); meldVerlies(oud);
        if (nu) { if (adviesX) adviesX = nu.x; if (adviesTop && l[0].m.id !== adviesTop && !evenGoed(nu, l[0])) bericht = C.t("ander_advies", { x: "Dinel " + model.id, b: "Dinel " + l[0].m.id }) + (bericht ? " " + bericht : ""); adviesTop = l[0].m.id; }
        stap = stappen().find((q) => !gekozen(q));
      } else { const waarom = model.doel === "overig" ? waaromNiet(model) : ""; bewaar(); bericht = (waarom ? waarom.replace(/\.$/, "") + ". " : "") + C.t("past_niet", { x: "Dinel " + model.id }); model = null; k = {}; toe = new Set(); e2 = null; toeGezien = false; adviesX = null; sit.direct = false; }
    }
    teken(); if (blijf && stap === "klaar") { paneel.scrollTop = plek[0]; window.scrollTo(0, plek[1]); } else paneel.scrollTop = 0;
  }
  function zetMedium(id) { medium = id; branche = med().branches[0]; sit.zonder = false; voorafNu = med().vooraf; sit.eig = new Set([...sit.eig, ...voorafNu]); }
  function mediumZoek(na) {            // medium zoeken zonder de rest van de keuzes te verliezen
    const v = el("div", "vraag"), i = el("input", "form-invoer"), uit = el("div", "bereik-suggesties"), kaal = (x) => x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    v.setAttribute("role", "group"); v.setAttribute("aria-label", t("kiesMedium")); i.type = "search"; i.placeholder = t("zoek"); i.setAttribute("aria-label", t("zoek"));
    i.oninput = () => {
      const q = kaal(i.value.trim()); uit.textContent = ""; if (!q) return;
      const l = data.media.filter((m) => !m.variant && TALEN.some(([c]) => { const n = kaal(TL.label(m.naam, c)); return n.includes(q) || stam(n).includes(stam(q)); })).sort((x, y) => kaal(lab(y.naam)).startsWith(q) - kaal(lab(x.naam)).startsWith(q)).slice(0, 8);
      l.forEach((m) => { const b = el("button", "", lab(m.naam)); b.type = "button"; b.onclick = () => { zetMedium(m.id); na(); }; uit.append(b); });
      if (!l.length) uit.append(el("p", "prijs-noot", t("mediumLeeg")));
    };
    v.append(el("h4", null, t("kiesMedium")), i, uit); return v;
  }
  // een vraag uit 'Uw situatie' op het eindscherm beantwoorden
  const kortVraag = (tekst, opties, nu, zet) => () => {
    const v = el("div", "vraag"), r = el("div", "bereik-suggesties"); v.setAttribute("role", "group"); v.setAttribute("aria-label", tekst);
    opties.forEach(([w, n]) => { const b = el("button", nu === w ? "actief" : "", n); b.type = "button"; b.setAttribute("aria-pressed", String(nu === w)); b.onclick = () => { zet(w); naSituatie(true); }; r.append(b); });
    v.append(el("h4", null, tekst), r); return v;
  };
  function volgende() {
    const l = stappen(); gezien.add(stap);
    let i = l.indexOf(stap) + 1;
    if (compleet) i = l.findIndex((q) => !gekozen(q)); else while (i < l.length - 1 && gekozen(l[i]) && gezien.has(l[i]) || i < l.length - 1 && !["E", "R", "K", "toebehoren"].includes(l[i]) && gekozen(l[i]) && (l[i] === "situatie" || segm(model, l[i]).opties.filter((o) => mogelijk(model, l[i], o, k)).length === 1)) i++;
    if (!compleet && l[i] === "E" && lengteVan(model, k) && lengteVan(model, k).vast && lengteVan(model, k).vast.length === 1) i++;
    stap = l[Math.min(i, l.length - 1)];
    teken();
    document.querySelector(".configpaneel").scrollTop = 0;
  }

  // ── tekenen ──────────────────────────────────────────────────────────────────────────────────
  const stapKop = () => stap === "branche" ? t("kiesStart") : stap === "medium" ? t("kiesMedium") : stap === "model" ? t(adviesKan() ? "onsAdvies" : "kiesSerie") : stapTitel(stap);
  const tekenStap = (doos) => ({ branche: tekenBranches, medium: tekenMedia, situatie: tekenSituatie, model: tekenSeries, E: tekenLengte, R: tekenBereik, K: tekenKabel, toebehoren: tekenToebehoren, klaar: tekenKlaar }[stap] || tekenSegment)(doos);
  function teken() {
    if (window.EBORA_VOORRAAD) window.EBORA_VOORRAAD.weg();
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
    tekenCode(); tekenHeld();
    $("terug").hidden = stap === "branche";
    $("stap-uitleg").hidden = true;
    $("stap-titel").textContent = stapKop();
    const doos = $("opties");
    doos.textContent = ""; doos.className = "opties";
    if (window.EBORA_DOCUMENTEN) window.EBORA_DOCUMENTEN.type(model ? model.id : "");
    tekenStap(doos); if (bericht) { doos.prepend(el("p", "let-op", bericht)); bericht = ""; } if (samen) samen.naTeken();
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
    const h = $("held"), lijst = $("serielijst"), alles = stap === "model" && !med() && !sit.zonder;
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
  const DRUKKEN = [0, 1, 2, 5, 10, 25, 50, 100];      // bar; volgorde ligt vast (kenmerk), alleen achteraan aanvullen
  const KM = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ", KM_DOEL = ["", "meten", "schakelen", "overig"], KM_TEMP = [60, 85, 100, 150], KM_WAND = ["", "metaal", "kunststof", "beton"], KM_PLEK = ["", "boven", "zij"];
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
      const lijst = [...toe].map((c) => tb.toe[model.id].indexOf(c)).filter((n) => n >= 0).sort((x, y) => x - y).slice(0, 14), l2 = lengte2(); if (l2 != null) lijst.push(63);
      zet(lijst.length ? 1 : 0, 1); if (lijst.length) { zet(lijst.length, 4); lijst.forEach((n) => zet(n, 6)); if (l2 != null) zet(l2, 16); }
      zet(toeGezien && stap !== "toebehoren" ? 1 : 0, 1);
    }
    const tank = m && (sit.vorm || sit.buiten || sit.damp);
    if (m && (sit.plek || sit.druk != null || tank)) zet(KM_PLEK.indexOf(sit.plek), 2);      // altijd als laatste: oude kenmerken hebben dit niet
    if (m && (sit.druk != null || tank)) zet(DRUKKEN.indexOf(sit.druk) + 1, 5);      // 5 bits: meer dan de opvulling van een oud kenmerk
    if (tank) { zet(sit.vorm ? 1 : 0, 1); zet(sit.buiten ? 1 : 0, 1); zet(sit.damp ? 1 : 0, 1); zet(0, 2); }      // 27-12: ook 5 bits
    const extraM = !m && model && (sit.zonder || sit.hoog || sit.ex || sit.contactloos || sit.wand || sit.vorm || sit.buiten || sit.damp || sit.eig.size);
    if (!m && model && (sit.druk != null || !sit.tv || extraM)) { zet(sit.druk == null ? 0 : DRUKKEN.indexOf(sit.druk) + 1, 5); zet(sit.tv ? 0 : KM_TEMP.indexOf(sit.temp) + 1, 3); if (extraM) {      // situatie zonder medium: 41 bits
      zet(sit.zonder ? 1 : 0, 1); zet(sit.hoog ? HOOGTES.indexOf(sit.hoog) + 1 : 0, 3); zet(KM_PLEK.indexOf(sit.plek), 2); [sit.ex, sit.contactloos, sit.vorm, sit.buiten, sit.damp, sit.soort].forEach((x) => zet(x ? 1 : 0, 1)); zet(KM_WAND.indexOf(sit.wand), 2); zet(0, 3);
      for (let n = 0; n < 24; n++) zet(tb.eig[n] && sit.eig.has(tb.eig[n]) ? 1 : 0, 1); } }      // 8 bits: meer dan de opvulling van een oud kenmerk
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
        if (lees(1)) { const n = lees(4); for (let i = 0; i < n; i++) { const c = lees(6); if (c === 63) r.e2 = lees(16); else r.toe.push(tb.toe[r.model.id][c]); } }
        r.toeGezien = !!lees(1);
      }
      if (r.medium && b.length - p >= 2) r.sit.plek = KM_PLEK[lees(2)] || "";
      if (r.medium && b.length - p >= 5) { const w = DRUKKEN[lees(5) - 1]; r.sit.druk = w == null ? null : w; }
      if (r.medium && b.length - p >= 5) { r.sit.vorm = lees(1) ? "liggend" : ""; r.sit.buiten = !!lees(1); r.sit.damp = !!lees(1); lees(2); }
      if (!r.medium) { r.sit.tv = true; if (b.length - p >= 8) { const w = DRUKKEN[lees(5) - 1], g = lees(3); r.sit.druk = w == null ? null : w; if (g) { r.sit.temp = KM_TEMP[g - 1]; r.sit.tv = false; } }
        if (b.length - p >= 41) { r.sit.zonder = !!lees(1); const h = lees(3); r.sit.hoog = h ? HOOGTES[h - 1] : null; r.sit.plek = KM_PLEK[lees(2)] || ""; r.sit.ex = !!lees(1); r.sit.contactloos = !!lees(1); r.sit.vorm = lees(1) ? "liggend" : ""; r.sit.buiten = !!lees(1); r.sit.damp = !!lees(1); r.sit.soort = lees(1) ? "stort" : ""; r.sit.wand = KM_WAND[lees(2)] || ""; lees(3);
          r.sit.eig = new Set(); for (let n = 0; n < 24; n++) if (lees(1) && tb.eig[n]) r.sit.eig.add(tb.eig[n]); } }
      return r;
    } catch (e) { return null; }
  }
  function openKenmerk(r) {            // zelfde scherm als bij de klant
    const m = data.media.find((y) => y.id === r.medium);
    branche = m ? m.branches[0] : ""; medium = r.medium; nieuwBegin(); vorige = null; compleet = false; sit = Object.assign(legeSituatie(), r.sit, { tv: !!r.sit.tv }); sitGezien = r.sitGezien; model = r.model; if (!medium && model) { sit.doel = model.doel; sitGezien = true; sit.direct = !sit.zonder; } k = Object.assign({}, r.k);
    let mist = r.mist;
    if (model) { opschonen(); mist = mist || Object.keys(r.k).some((g) => k[g] !== r.k[g]); r.toe.forEach((c) => { if (toebehorenLijst().some((a) => a.code === c)) toe.add(c); else mist = true; }); if (r.e2 != null) { if (lengteKan(r.e2)) e2 = r.e2; else mist = true; } toeGezien = r.toeGezien; }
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
  window.DINEL_KENMERK = { maak: maakKenmerk, lees: leesKenmerk, open: openKenmerk, toestand: () => ({ medium: medium || "", sit: Object.assign({}, sit, { eig: [...sit.eig].sort() }), sitGezien, model: model && model.id, k: Object.assign({}, k), toe: [...toe].sort(), e2: lengte2(), toeGezien, stap }) };

  // ── samen kijken en vragen voor de klant: gedeelde kern in configurator_samen/ (Frank 26-12) ──
  const eigenMedium = () => !!med() && !data.kenmerk.media.includes(medium);      // intern met Claude opgezocht: de website kent het niet
  const staatNu = () => ({ b: branche, m: medium, s: { tv: sit.tv, d: sit.doel, q: sit.plek, x: sit.ex, t: sit.temp, r: sit.druk, h: sit.hoog, c: sit.contactloos, w: sit.wand, vo: sit.vorm, bu: sit.buiten, da: sit.damp, di: sit.direct, zo: sit.zonder, so: sit.soort, e: [...sit.eig].sort() }, g: sitGezien, o: model ? model.id : null, k: Object.keys(k).sort().map((q) => [q, k[q]]), a: [...toe].sort(), l2: lengte2(), z: toeGezien, p: stap });
  function zetStaat(o) {               // alleen waarden die in de configurator bestaan; al het andere wordt geweigerd
    if (!o || typeof o !== "object" || !o.s || typeof o.s !== "object") return false;
    const m = o.o == null ? null : data.modellen.find((q) => q.id === o.o), nl = (x) => x === null || x === "";
    if (m === undefined || !(nl(o.b) || data.branches.some((q) => q.id === o.b)) || !(nl(o.m) || data.media.some((q) => q.id === o.m))) return false;
    const s = o.s, lijst = (x) => (Array.isArray(x) ? x.slice(0, 40) : []);
    if (medium !== o.m || branche !== o.b) { branche = o.b; medium = o.m; nieuwBegin(); } vorige = null;
    sit = { doel: data.doelen.some((d) => d.id === s.d) ? s.d : "", plek: ["boven", "zij"].includes(s.q) ? s.q : "", ex: s.x === true, tv: s.tv === true, temp: KM_TEMP.includes(s.t) ? s.t : 60, druk: DRUKKEN.includes(s.r) ? s.r : null, hoog: HOOGTES.includes(s.h) ? s.h : null, contactloos: s.c === true, wand: KM_WAND.includes(s.w) ? s.w : "", vorm: s.vo === "liggend" ? "liggend" : "", buiten: s.bu === true, damp: s.da === true, direct: s.di === true, zonder: s.zo === true, soort: s.so === "stort" ? "stort" : "", eig: new Set(lijst(s.e).filter((i) => data.eigenschappen.some((e) => e.id === i))) };
    wensDoel = "";                     // een oude wens uit het zoekveld mag de overgenomen situatie niet aanvullen (samen kijken)
    if (model !== m) adviesX = null;
    sitGezien = o.g === true; model = m; k = {}; toe = new Set(); e2 = null; toeGezien = false;
    if (m) {
      lijst(o.k).forEach((q) => {
        if (!Array.isArray(q)) return;
        const [g, w] = q;
        if (["E", "R", "K"].includes(g) ? Number.isInteger(w) && w > 0 && w <= 100000 : typeof g === "string" && typeof w === "string" && segm(m, g) && optie(m, g, w)) k[g] = w;
      });
      opschonen();
      const kan = new Set(toebehorenLijst().map((a) => a.code));
      lijst(o.a).forEach((c) => { if (kan.has(c)) toe.add(c); });
      if (Number.isInteger(o.l2) && lengteKan(o.l2)) e2 = o.l2;
      toeGezien = o.z === true;
    }
    const l = stappen();
    const eerst = l.findIndex((q) => !gekozen(q)), wil = l.indexOf(o.p);      // nooit verder dan wat er is ingevuld
    stap = l[wil < 0 || eerst >= 0 && wil > eerst ? Math.max(0, eerst) : wil];
    teken();
    return true;
  }
  // antwoord van de klant (of een klik van de medewerker) verwerken in de situatie
  let wensDoel = "";                   // meten of schakelen, al beantwoord voordat het medium gekozen is
  const isHoog = (id) => id === "hoog" || id === "hoogsilo";
  function vraagTerug(id) {            // 'wijzig' bij een beantwoorde vraag: keuze ongedaan, dan komt de vraag terug
    if (id === "plek" || id === "plekmeten") sit.plek = ""; else if (isHoog(id)) sit.hoog = null; else if (id === "ex") sit.ex = false; else if (id === "los") sit.contactloos = false; else if (id === "wand") sit.wand = ""; else if (id === "doel" && !model) sit.doel = wensDoel = "";
    else if (med() && data.eigenschappen.some((e) => e.id === id)) { if (med().vooraf.includes(id)) sit.eig.add(id); else sit.eig.delete(id); }
    teken();
  }
  function pasVraagToe(id, w) {
    if (id === "doel" && ["branche", "medium"].includes(stap)) { wensDoel = w; return teken(); }
    if (isHoog(id)) { const h = +String(w).slice(1); if (HOOGTES.includes(h)) { sit.hoog = h; teken(); } return; }
    if ((id === "plek" || id === "plekmeten") && ["boven", "zij"].includes(w)) sit.plek = w;
    else if (id === "doel" && doelen().some((d) => d.id === w)) sit.doel = w;
    else if (id === "ex") sit.ex = w === "ja";
    else if (id === "los") sit.contactloos = w === "ja";
    else if (id === "warm") { if (w === "ja") sit.temp = KM_TEMP[Math.min(KM_TEMP.length - 1, KM_TEMP.indexOf(sit.temp) + 1)]; }
    else if (id === "wand") { if (w && KM_WAND.includes(w)) sit.wand = w; }
    else if (id === "k-" + stap && segKeuzes().includes(w)) { const s = segm(model, stap); k = Object.assign(eerder(s.key), { [s.key]: w }, later(s.key)); opschonen(); return volgende(); }
    else if (data.eigenschappen.some((e) => e.id === id)) { if (w === "ja") sit.eig.add(id); else sit.eig.delete(id); }
    else return;
    teken();
  }
  const segKeuzes = () => { const s = model && segm(model, stap); return s ? s.opties.filter((x) => mogelijk(model, s.key, x, eerder(s.key)) && !nietMogelijk(model, sit, s.key, x.code)).map((x) => x.code) : []; };
  const VRAAG_KNOPPEN = (id) => (isHoog(id) ? HOOGTES.map((h) => "h" + h) : id.startsWith("k-") ? (id === "k-" + stap ? segKeuzes() : []) : id === "plek" || id === "plekmeten" ? ["boven", "zij"] : id === "doel" ? (sit.doel ? [] : doelen().map((d) => d.id).filter((x) => x !== "overig")) : id === "wand" ? KM_WAND.slice(1) : ["ex", "los", "warm"].includes(id) || data.eigenschappen.some((e) => e.id === id) ? ["ja", "nee"] : []);
  // verder in gesprek na de configuratie: productgroepen die bij de branche horen; stortgoed heeft eigen vragen
  const VERDER = { voeding: ["afsluiter", "druktemp", "kijkglas"], water: ["flow", "analyse", "leiding"], chemie: ["leiding", "afsluiter", "veilig"], petro: ["slang", "veilig", "filter"], farma: ["afsluiter", "kijkglas", "druktemp"], verwarming: ["stoom", "druktemp", "veilig"], transport: ["slang", "filter", "flow"], bouw: ["slangafsluiter", "perslucht", "afsluiter"], machine: ["perslucht", "druktemp", "filter"], kunststof: ["perslucht", "slangafsluiter", "filter"] };
  function slimmeVragen() {            // [{id, controle, knoppen: [antwoord], doe}], belangrijkste eerst
    const uit = [], mm = med(), vast = (...l) => l.map((id) => ({ id }));
    if (stap === "branche" || stap === "medium") return [{ id: "puur" }, { id: "doel", knoppen: ["meten", "schakelen"], gekozen: (w) => wensDoel === w }, { id: "vervang" }];
    if ((stap === "situatie" || stap === "model") && mm) {
      if (!sit.doel) return [{ id: "doel", knoppen: VRAAG_KNOPPEN("doel") }];
      if (sit.doel === "overig") return [];
      const nu = rangschik(sit), top = nu[0] && nu[0].m.id, ids = nu.map((c) => c.m.id);
      if (!sit.plek && sit.doel === "meten" && wandMeten()) uit.push({ id: "plekmeten", gewicht: 900, knoppen: ["boven", "zij"], label: (w) => (w === "boven" ? "Van bovenaf" : "Onderin de wand") });
      if (!sit.plek && sit.doel === "schakelen") uit.push({ id: "plek", gewicht: 2000, knoppen: ["boven", "zij"], label: (w) => (w === "boven" ? "Van bovenaf" : "Zijkant") });
      if (sit.doel === "meten" && !sit.hoog) uit.push({ id: mm.stort ? "hoogsilo" : "hoog", gewicht: 1000, knoppen: VRAAG_KNOPPEN("hoog") });
      const proef = (id, anders, w, factor, controle) => {      // alleen vragen wat het advies kan veranderen; het scherm laat zien wat er verandert
        const dan = rangschik(Object.assign({}, sit, anders)), t2 = dan[0] && dan[0].m.id, weg = ids.filter((i) => !dan.some((c) => c.m.id === i));
        if (t2 === top && !weg.length) return;
        uit.push({ id, controle, n: sit.temp, extra: t2 ? "" : "Let op: bij " + (controle ? "Nee" : "Ja") + " past geen enkele serie en is overleg met Dinel nodig.", gewicht: ((t2 !== top ? 100 : 0) + weg.length) * factor, knoppen: ["ja", "nee"] });
      };
      if (!sit.ex) proef("ex", { ex: true }, "ja", mm.brandbaar || mm.stofex ? 5 : 1);
      const warm = KM_TEMP[KM_TEMP.indexOf(sit.temp) + 1];
      if (warm) proef("warm", { temp: warm }, "ja", hygienisch(sit) ? 4 : 1);
      if (!sit.contactloos) proef("los", { contactloos: true }, "ja", 0.4);
      if (!sit.wand && data.modellen.some((m) => ids.includes(m.id) && wandTelt(m))) uit.push({ id: "wand", gewicht: 850, knoppen: VRAAG_KNOPPEN("wand"), label: (w) => t("wand")[KM_WAND.indexOf(w)] });
      eigLijst().forEach((e) => {
        const eig = new Set(sit.eig);
        if (eig.has(e.id)) { eig.delete(e.id); proef(e.id, { eig }, "nee", 0.3, true); }
        else { eig.add(e.id); proef(e.id, { eig }, "ja", e.id.startsWith("liquid-gases") || e.id.startsWith("aggressive") ? 0.2 : 1); }
      });
      // wat de klant al beantwoordde niet nog eens vragen
      return uit.filter((v) => { const al = samen && samen.beantwoord(v.id); return !al || v.id === "warm" && al.n !== v.n; }).sort((a, b) => b.gewicht - a.gewicht).slice(0, 5);
    }
    if (stap === "klaar") return vast("stuks", "wanneer", "mail").map((v) => (v.id === "wanneer" ? Object.assign(v, { extra: "De levertijd is " + lab(S.levertijd) + "." }) : v));
    if (stap === "situatie") return [];      // de vragen staan rechts op het scherm
    return [{ id: "k-" + stap, knoppen: VRAAG_KNOPPEN("k-" + stap), gekozen: (w) => k[stap] === w }];
  }
  function tweedeTaal() {              // zelfde scherm in de andere taal, buiten beeld; het offertevak doet niet mee
    const mij = [laatsteAdvies, knopTekst, toeGezien], u = $("stap-uitleg"), uit = [u.hidden, u.textContent], doos = el("div", "opties");
    try {
      u.textContent = ""; u.hidden = true;
      if (stap === "klaar") S.intern = false;
      const titel = stapKop(); tekenStap(doos);
      return { titel, uitleg: u.hidden ? "" : u.textContent, doos, deel: stap === "klaar" ? ".samenvatting-kaart" : "" };
    } finally { S.intern = true; [laatsteAdvies, knopTekst, toeGezien] = mij; u.hidden = uit[0]; u.textContent = uit[1]; }
  }
  const samen = window.EBORA_SAMEN ? window.EBORA_SAMEN({
    onderwerp: "dnl", naam: "Dinel-configurator", S, taal: () => taal, zetTaal: (x) => { taal = x; }, klaar: () => !!data,
    staat: staatNu, zet: zetStaat, begin: (d) => d.b === null && !d.o, stap: () => stap, teken: () => teken(), tweede: tweedeTaal,
    teksten: window.DINEL_VRAGENLIJST, sleutel: (id, L) => (data.eigenschappen.some((e) => e.id === id) ? Object.keys(L).sort((x, y) => y.length - x.length).find((x) => id.startsWith(x)) : null),
    vragen: slimmeVragen, verder: () => (stap !== "klaar" ? [] : (med() && med().stort ? ["slangafsluiter", "perslucht", "filter"] : VERDER[branche] || ["afsluiter", "flow", "druktemp"]).map((x) => "v-" + x)),
    knoppen: VRAAG_KNOPPEN, antwoord: pasVraagToe, terug: vraagTerug, naAntwoord: (id, w) => { if (id === "doel" && ["branche", "medium"].includes(stap)) wensDoel = w; },
    antwoordTekst: (w, id) => (isHoog(id) ? hoogteTekst(+String(w).slice(1)) : id && id.startsWith("k-") && model && segm(model, stap) ? lab((optie(model, stap, w) || {}).label) || w : id === "wand" ? t("wand")[KM_WAND.indexOf(w)] : KM_PLEK.includes(w) && w ? plekTekst(w) : lab((data.doelen.find((d) => d.id === w) || {}).naam)),
    notitie: () => [(med() ? "Medium: " + med().naam.nl + ". " : "") + (model ? "Bestelcode: " + codeVan(model, k) : "")],
    eigen: () => (eigenMedium() ? "Dit medium is met Claude opgezocht en staat niet op de website. De klant ziet dit scherm daarom niet. Kies samen het medium uit de lijst dat er het meest op lijkt." : ""),
    anders: (w) => { const r = leesKenmerk(w); if (!r) return "Dit klopt niet. Een Meekijk-ID heeft 4 cijfers."; openKenmerk(r); return ""; }, bijFout: () => kenmerkRegel(),
  }) : null;
  if (samen) { window.DINEL_KANAAL = (...x) => window.EBORA_KANAAL("dnl", ...x); window.DINEL_SAMEN = { staat: staatNu, zet: zetStaat, info: samen.info }; window.DINEL_VRAGEN = samen.vragen; }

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
    branche = medium = ""; nieuwBegin(); model = m; k = Object.assign({}, x); opschonen(); toeGezien = true; sit.doel = m.doel; sit.tv = sit.direct = sitGezien = true;      // de eindcontrole vraagt naar medium, temperatuur en druk
    (toeCodes || []).forEach((c) => { if (toebehorenLijst().some((a) => a.code === c)) toe.add(c); });
    stap = stappen().slice(0, -1).find((q) => !gekozen(q)) || "klaar";
    teken(); document.querySelector(".configpaneel").scrollTop = 0;
    if (stap !== "klaar") uitleg(t("codeDeel"));
  }
  // vervallen types met de opvolger die Dinel noemt (dinel.cz, Product archive, 28-12-2026). Een rij = [herkenning, naam, serie of regelaar]
  const OUD = [[/^CLM-?40N?-?20/, "CLM-40N-20", "CLM-40"], [/^CLMX-?36/, "CLMX-36", "CLM-36"], [/^CLS-?203/, "CLS-203", "CLS-23"], [/^CLS-?18/, "CLS-18", "CLS-23"], [/^CLS-?53/, "CLS-53", "RFLS-53"], [/^CLS-?([123])(?!\d)/, "CLS-$1", "DLS-27"],
    [/^FLD-?48/, "FLD-48", "FLD-32"], [/^ULM-?53L/, "ULM-53L", "ULM-53"], [/^ULM-?55/, "ULM-55", "ULM-53"], [/^LCU-?2421/, "LCU-2421", "LCU-1221"], [/^NSU-?911/, "NSU-911", "NSSU-811"], [/^SNSU/, "SNSU", "NSSU-811"], [/^DNSU/, "DNSU", "NDSU-822"], [/^PIU-?420/, "PIU-420", "IRU-420"], [/^PLC-?423/, "PLC-423", "PDU-420"], [/^DMP(?![A-Z])/, "DMP", "PDU-420"]];
  function startSerie(m) {             // serie kiezen zoals bij "Alle series": medium, temperatuur en druk komen dan nog aan de orde
    branche = medium = ""; nieuwBegin(); sit.doel = m.doel; sit.tv = sit.direct = true; model = m; opschonen(); stap = "model"; volgende();
  }
  function typeKaarten(q) {            // [kaarten] bij een getypt type of een bestelcode; leeg = het is geen type
    const x = schoonCode(q), z = x.replace(/-/g, ""), o = z.length > 2 && OUD.find(([rx]) => rx.test(x)), g = !o && leesCode(q);
    const nu = () => data.modellen.filter((m) => { const n = m.id.replace(/-/g, ""); return n.startsWith(z) || z.startsWith(n) && !/^\d/.test(z.slice(n.length)); }).sort((a, b) => Math.abs(a.id.replace(/-/g, "").length - z.length) - Math.abs(b.id.replace(/-/g, "").length - z.length)).slice(0, 6).map((m) => kaart("Dinel " + m.id, lab(m.naam), false, () => startSerie(m), { media: m.foto }));
    if (o) {
      const naam = x.match(o[0])[0].replace(o[0], o[1]), kop = t("oudType", { x: naam }), m = data.modellen.find((y) => y.id === o[2]);
      return m ? [el("p", "let-op", kop + ". " + t("oudOpvolger")), kaart("Dinel " + m.id, lab(m.naam), false, () => startSerie(m), { media: m.foto }), ...(z.length < 5 ? nu() : [])] : [el("p", "let-op", kop + ". " + t("oudUnit", { y: o[2] }))];
    }
    if (g) return [kaart("Dinel " + codeVan(g.model, g.keuzes), lab(g.model.naam), false, () => openCode(g.model, g.keuzes), { media: g.model.foto })];
    if (z.length < 3) return [];
    return nu();
  }
  function codeVak() {
    const f = el("form", "code-vak"), l = el("label", null, t("codeVraag")), rij = el("div", "hulp-invoer"), i = el("input", "form-invoer"), b = el("button", "knop-verder", t("codeKnop")), uit = el("div", "code-uit");
    i.type = "text"; i.id = l.htmlFor = "code-invoer"; i.placeholder = t("codePh"); i.autocomplete = "off"; i.spellcheck = false; b.type = "submit"; uit.setAttribute("role", "alert");
    f.onsubmit = async (ev) => {
      ev.preventDefault(); uit.textContent = "";
      if (!i.value.trim()) return i.focus();
      if (samen && samen.isNummer(i.value)) return samen.open(i.value.trim());
      if (lijktKenmerk(i.value)) { const r = leesKenmerk(i.value); if (r) return openKenmerk(r); uit.append(el("p", null, t("kenmerkFout"))); return; }
      const g = leesCode(i.value);
      if (g) return openCode(g.model, g.keuzes);
      const tk = typeKaarten(i.value); if (tk.length && (tk[0].tagName === "P" || !S.intern)) { uit.append(...tk); return; }      // vervallen type, of een type zonder volledige code
      if (S.intern) {                  // vrij getypte of oude schrijfwijze: de server leest ruimer (dinel_codes.py)
        b.disabled = true;
        try {
          const d = await vraagServer("api/code", { code: i.value }), m = data.modellen.find((x) => x.id === d.model);
          if (!d.rest) return openCode(m, d.keuzes, d.toebehoren);
          uit.append(el("p", null, t("codeRest", { x: d.rest }))); const o = el("button", "link-knop", t("codeToch")); o.type = "button"; o.onclick = () => openCode(m, d.keuzes, d.toebehoren); uit.append(o);
        } catch (e) { if (tk.length) uit.append(...tk); else uit.append(el("p", null, e.message)); }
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
  function kiesMedium(m) {
    if (medium !== m) {
      medium = m; nieuwBegin();
      if (vorige) {                    // ander medium: antwoorden en keuzes blijven staan, alleen de bijzonderheden van het vorige medium vervallen
        const mag = new Set(eigLijst().map((e) => e.id)), oud = vorige;
        sit = Object.assign({}, oud.sit, { doel: doelen().some((d) => d.id === oud.sit.doel) ? oud.sit.doel : "", eig: new Set([...sit.eig, ...[...oud.sit.eig].filter((e) => mag.has(e) && !oud.vooraf.includes(e))]) });
        if (oud.model) { model = oud.model; k = Object.assign({}, oud.k); toe = new Set(oud.toe); e2 = oud.e2; toeGezien = oud.toeGezien; }
      }
    }
    volgendeStart();
  }
  function nieuwBegin() { bewaar(); model = null; k = {}; toe = new Set(); e2 = null; toeGezien = false; adviesX = null; laatsteAdvies = null; if (samen) samen.wisAntwoorden(true); antwoorden = {}; antwoordenOpen = false; verwerkt = ""; voorAanpassing = null; sit = legeSituatie(); sitGezien = false; voorafNu = medium ? med().vooraf : []; sit.eig = new Set(voorafNu); }
  function volgendeStart() { const l = stappen(); stap = l[l.indexOf(stap) + 1]; teken(); document.querySelector(".configpaneel").scrollTop = 0; }
  const mediumKaart = (m) => kaart(lab(m.naam), m.kenmerken.map(lab).join(" · "), medium === m.id, () => { if (!m.branches.includes(branche)) { branche = m.branches[0]; medium = null; } stap = "medium"; kiesMedium(m.id); });
  // 'saus' vindt ook 'sauzen', 'druif' ook 'druiven': z/v tussen klinkers telt als s/f, meervoud op -en valt weg
  const stam = (x) => x.split(/([^a-z0-9]+)/).map((w) => (w.length < 4 ? w : w.replace(/(sen|zen)$/, "s").replace(/ven$/, "f").replace(/([^aeiou])en$/, "$1"))).join("");
  // beginnen met wat u wel weet (Frank 27-12: "Ik weet alleen dat ik een tank heb met dik schuim"). Woorden erbij die klanten gebruiken; zonder accenten
  const TREF = { "foam-": "schuim schuimt bier foam froth schaum", "barriers-": "roerwerk mixer menger roeren ladder spiraal obstakel agitator stirrer ruhrwerk ruhrer", "very-small": "klein smal nauw small narrow eng", vacuum: "vacuum onderdruk unterdruck", "sticking": "plakt plakkerig kleeft kleverig aankoek vastplakken sticky build-up klebrig anhaftung",
    hygienic: "hygiene hygienisch voedsel voeding reiniging schoonmaken cip food cleaning lebensmittel reinigung", "very-volatile": "damp dampen vluchtig oplosmiddel vapour vapor solvent dampf fluchtig", aggressive: "zuur zuren agressief corrosief acid corrosive saure aggressiv", "liquid-gas": "lpg propaan vloeibaar", "changing": "wisselt verandert mengsel varies wechselt", "settled-dust": "stof stoffig dust dusty staub silo", "extreme-dust": "stof stoffig dust dusty staub silo",
    "piece-": "brokken klonten lumps brocken", "highly-abr": "schuurt slijtage abrasive verschleiss", "extremely-light": "licht vlokken light leicht", "flammable-dust": "explosief stof explosive dust explosiv staub", "mechanical-": "obstakel silo trekstang" };
  const SITS = () => [[klein(t("wand")[2]), "kunststof plastic glas polyester ibc plastic glass kunststoff", (x) => { x.wand = "kunststof"; }], [klein(t("wand")[3]), "beton betonnen put kelder concrete sump schacht", (x) => { x.wand = "beton"; }]].map(([n, w, f]) => [t("tankVan", { x: n }), w, f]).concat([
    [t("buitenJa"), "buiten regen zon open outdoor outside rain sun freien offen", (x) => { x.buiten = true; }], [t("vEx").replace("?", ""), "atex explosie explosiegevaar zone hazardous explosion", (x) => { x.ex = true; }], [t("boven100"), "heet stoom kokend hot steam boiling heiss dampf", (x) => { x.temp = 150; x.tv = false; }],
    [t("contactloos"), "contactloos aanraken raken contact beruhren", (x) => { x.contactloos = true; }], [t("dampJa"), "condens condensatie condensation kondensat", (x) => { x.damp = true; }]]);
  function startSituatie(doe) { branche = ""; medium = ""; nieuwBegin(); vorige = null; sit.zonder = sit.tv = true; if (doe) doe(sit); stap = "situatie"; teken(); document.querySelector(".configpaneel").scrollTop = 0; }
  const kiesEig = (e) => () => startSituatie((x) => { x.soort = e.stort ? "stort" : ""; x.eig.add(e.id); });
  function situatiesBij(q) {           // "tank met dik schuim" -> dik schuim, los schuim; meeste woorden goed staat bovenaan
    const kaal = (x) => x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""), weg = "tank silo met een heb hebt ik het de van voor mijn erg veel with the have and for mit ein eine habe der die das".split(" "), l = kaal(q).split(/[^a-z0-9-]+/).filter((w) => w.length > 2 && !weg.includes(w)).map(stam);
    if (!l.length) return [];
    const score = (tekst) => { const ws = kaal(tekst).split(/[^a-z0-9-]+/).filter((w) => w.length > 2).map(stam); return l.filter((w) => ws.some((x) => x.startsWith(w) || w.length > 4 && w.startsWith(x) && x.length > 3)).length; };
    return data.eigenschappen.filter((e) => !e.id.startsWith("higher-pressure")).map((e) => [lab(e.naam), TALEN.map(([c]) => TL.label(e.naam, c)).join(" ") + " " + ((Object.entries(TREF).find(([k2]) => e.id.startsWith(k2)) || [])[1] || ""), kiesEig(e)])
      .concat(SITS().map(([n, w, f]) => [n, n + " " + w, () => startSituatie(f)])).map((x) => [score(x[1]), x]).filter((x) => x[0]).sort((a, b) => b[0] - a[0]).slice(0, 6).map((x) => x[1]);
  }
  function tekenBranches(doos) {
    const rij = el("div", "zoekrij"), i = el("input", "form-invoer"), uit = el("div", "opties raster-2"), tegels = el("div", "opties raster-2");
    const tk = el("h3", "tussenkop", t("branche"));
    i.type = "search"; i.placeholder = t("zoekStart"); i.setAttribute("aria-label", t("zoekStart")); i.value = zoekterm;
    const kaal = (x) => x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const zoeken = () => {
      zoekterm = i.value; uit.textContent = "";
      const q = kaal(zoekterm.trim());
      tegels.hidden = tk.hidden = !!q; doos.querySelectorAll(".direct-rij, .begin-sit").forEach((x) => { x.hidden = !!q; });
      if (!q) return;
      const l = data.media.filter((m) => !m.variant && TALEN.some(([c]) => { const n = kaal(TL.label(m.naam, c)); return n.includes(q) || stam(n).includes(stam(q)); }));
      const ty = typeKaarten(zoekterm); if (ty.length) { uit.append(el("div", "groep", t("typeGevonden")), ...ty); return; }
      const sl = situatiesBij(zoekterm);
      if (sl.length) { uit.append(el("div", "groep", t("uwTank"))); sl.forEach(([n, , doe]) => uit.append(kaart(n[0].toUpperCase() + n.slice(1), t("sitKaart"), false, doe))); if (l.length) uit.append(el("div", "groep", t("medium"))); }
      l.slice(0, 12).forEach((m) => uit.append(mediumKaart(m)));
      if (!l.length && !sl.length) { uit.append(el("p", "prijs-noot", t("zoekLeeg"))); const b = el("button", "knop-alle", t("beginSit")); b.type = "button"; b.onclick = () => startSituatie(); uit.append(b); }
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
    const bs = el("div", "begin-sit"), br = el("div", "bereik-suggesties"), kn = el("button", "knop-verder", t("beginSit")); kn.type = "button"; kn.onclick = () => startSituatie();
    data.eigenschappen.filter((e) => !e.stort && !e.id.startsWith("higher-pressure") && !e.id.startsWith("changing")).forEach((e) => { const b = el("button", "", lab(e.naam)); b.type = "button"; b.onclick = kiesEig(e); br.append(b); });
    bs.append(el("h3", "tussenkop", t("weetNiet")), el("p", "prijs-noot", t("weetNietUitleg")), br, kn);
    doos.append(bs, direct, tk, tegels);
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
        if (window.EBORA_MEDIUM) window.EBORA_MEDIUM.toon(naam);          // meteen ook voor de andere configuratoren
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
  const eigLijst = () => { const mm = med(); return data.eigenschappen.filter((e) => !mm ? !sit.zonder || e.stort === isStort() : mm.situatie && !e.stort || !mm.situatie && e.stort === mm.stort); };
  const klein = (x) => (taal === "de" ? x : x[0].toLowerCase() + x.slice(1));
  const eigNamen = (l) => l.map((e) => klein(lab(e.naam))).join(" · ");
  function plekMag(m, plek, key, code) {      // montage volgens het datablad; Dinel zegt er niets over = niet uitsluiten
    const g = m.montage; if (!plek || !g) return true;
    const w = key && g[key] && g[key][code] || g.serie;
    return w.includes(plek === "boven" ? "b" : "z");
  }
  function geschiktVoor(m, s) {
    if (m.doel !== "overig" && !plekMag(m, s.plek)) return false;
    if (m.doel === "overig") return !(s.doel && s.doel !== "overig" || s.ex && !m.atex || med() && !oordeel(m) || raakt(m) && s.temp > m.tmax && !s.tv && !(segm(m, "perf") || { opties: [] }).opties.some((o) => o.code.includes("T")) || drukTekort(m, model === m ? k : {}, s));
    if (s.doel && m.doel !== s.doel || s.ex && !m.atex || s.contactloos && !m.contactloos || ["metaal", "beton"].includes(s.wand) && m.doorwand || med() && !oordeel(m) || !med() && s.zonder && !dekking(m, null, isStort(s))) return false;
    // 0 = Dinel raadt het af; geen oordeel (undefined) = wel tonen, met de voorwaarde "navragen". Behalve bij explosief stof.
    if (m.doel !== "overig" && !data.eigenschappen.every((e) => !s.eig.has(e.id) || e.series[m.id] > 0 || e.series[m.id] === undefined && !e.id.startsWith("flammable"))) return false;
    if (s.plek === "zij" && eisenVan(m, s).some((e) => e.boven && e.hard)) return false;
    return !(s.temp > m.tmax) || (segm(m, "perf") || { opties: [] }).opties.some((o) => o.code.includes("T"));
  }
  // hoogste druk in bar bij deze uitvoering en temperatuur (dinel_druk.py): null = Dinel noemt geen grens, Infinity = sensor zit buiten de tank
  function drukMax(m, x, temp) {
    if (m.id === "PPM-35") { const o = optie(m, "druk", x.druk), n = o ? bereikBar(o) : 0; return n > 0 ? 2 * n : null; }      // datablad: overbelasting tot 2 x het bereik
    if (data.druk.buiten.includes(m.id)) return Infinity;
    const heet = x.perf ? x.perf.includes("T") : temp > m.tmax, rij = (data.druk.max[m.id] || []).find(([soort, el]) => (soort === "*" || (soort === "t") === heet) && (!el || el.includes(x.el)));
    const punt = rij && rij[2].find(([t2]) => temp <= t2); return punt ? punt[1] : rij && data.druk.streep.includes(m.id) ? 0 : null;
  }
  // standaard afdichting onder de sensor: null = zit er niet of geen regel voor dit product, anders bar (tussen de tabelwaarden rechtlijnig)
  function afdMax(m, x, temp) {
    const a = data.druk.afd; if (!med() || !a.series.includes(m.id) || /^(NPT|Cl)/.test(x.proc || "")) return null;
    const l = a.bar[x.el === "25" ? "34" : "38"][a.soort[med().rij] || "water"]; if (!l) return -1;      // -1: Dinel noemt dit product niet bij deze afdichting
    const i = a.temp.findIndex((g) => temp <= g); if (i < 0) return 0;
    return Math.floor(i ? l[i - 1] + (l[i] - l[i - 1]) * (temp - a.temp[i - 1]) / (a.temp[i] - a.temp[i - 1]) : l[0]);
  }
  const drukTekort = (m, x, s) => { if (s.druk == null) return false; const b = drukMax(m, x, s.temp); return b != null && b < s.druk; };
  const drukOnbekend = (m, x, s) => s.druk > 0 && m.doel !== "overig" && drukMax(m, x, s.temp) == null;      // Dinel noemt geen grens: wel tonen, niet als eerste keus
  const drukVraag = () => t(sit.doel === "overig" ? "vDrukL" : "vDruk");
  const drukTekst = (w) => (w === 0 ? t(sit.doel === "overig" ? "drukGeenL" : "drukOpen0") : t("drukTot", { n: w }));
  function zetDruk(w) {                // de echte grenzen vervangen Dinels grove bijzonderheid "druk boven 2 bar"
    sit.druk = sit.druk === w ? null : w; [...sit.eig].filter((x) => x.startsWith("higher-pressure")).forEach((x) => sit.eig.delete(x));
  }
  const perfPast = (m, s, code) => (code[0] === "X") === !!s.ex && code.includes("T") === (s.temp > m.tmax || moetHeet(m, s));
  const hygienisch = (s) => [...s.eig].some((i) => i.startsWith("hygienic"));
  const triClamp = (m) => (segm(m, "proc") || { opties: [] }).opties.some((o) => o.code.startsWith("Cl"));
  // ── voorwaarden tellen mee in het advies: wat niet voldoet valt af, en advies en voorwaarde spreken elkaar nooit tegen (Frank 26-12) ──
  const eisenVan = (m, s) => {         // [{el, boven, heet, hard}] bij dit medium en deze bijzonderheden
    const v = data.voorwaarden, nrs = [];
    if (med() && oordeel(m) === 1) nrs.push((v.medium[m.id] || {})[med().rij]);
    if (m.doel !== "overig") data.eigenschappen.forEach((e) => { if (s.eig.has(e.id) && e.series[m.id] === 1) nrs.push((v.eig[m.id] || {})[e.id]); });
    return nrs.filter((n) => n != null && v.eis[n]).map((n) => Object.assign({ n }, v.eis[n]));
  };
  const elVoldoet = (m, soort, code) => { const l = (data.voorwaarden.soort[m.id] || {})[soort]; return !l || l.includes(code); };
  const elTekort = (m, s, code, hard) => eisenVan(m, s).filter((e) => e.el && !!e.hard === hard && !elVoldoet(m, e.el, code));
  const moetHeet = (m, s) => !!med() && med().rij === "ketel" && eisenVan(m, s).some((e) => e.heet) && (segm(m, "perf") || { opties: [] }).opties.some((o) => o.code.includes("T"));
  const elLiever = (m, code) => { const n = med() && oordeel(m, code) === 1 ? ((data.voorwaarden.el[m.id] || {})[med().rij] || {})[code] : null; return n != null && data.voorwaarden.liever.includes(n) ? 1 : 0; };
  function tekstNr(m, n, code) {       // raadt de tekst iets anders aan, maar is deze elektrode hier toch de beste? Dan de tekst die daarbij past
    const v = data.voorwaarden, e = v.eis[n], w = v.anders[n];
    if (w == null || code == null || !(v.liever.includes(n) || e && e.el && !elVoldoet(m, e.el, code))) return n;
    const b = voorbeeld(m, sit); return b && b.x.el === code ? w : n;
  }
  function nietMogelijk(m, s, key, code) {      // reden waarom deze keuze niet bij de situatie past, of ""
    if (!plekMag(m, s.plek, key, code)) return t("nietPlek")[s.plek === "boven" ? 0 : 1];
    if (key === "perf") { const reden = s.ex && code[0] !== "X" ? t("nietEx") : s.temp > m.tmax && !code.includes("T") ? t("nietHeet") : moetHeet(m, s) && !code.includes("T") ? t("eisHeet") : "";
      if (reden) return reden;
      const els = segm(m, "el"), kan = (pc) => !els || els.opties.some((o) => mogelijk(m, "el", o, { perf: pc }) && !drukTekort(m, { perf: pc, el: o.code }, s) && !nietMogelijk(m, Object.assign({}, s, { druk: null }), "el", o.code));      // blijft er bij deze uitvoering een geschikte elektrode over?
      return !kan(code) && segm(m, "perf").opties.some((o) => kan(o.code)) ? t("geenEl") : "";
    }
    if (key === "druk" && s.druk > 0) { const o = optie(m, key, code), n = bereikBar(o); return (n > 0 || s.druk > 1) && n <= (DRUKKEN[DRUKKEN.indexOf(s.druk) - 1] || 0) ? t("bereikLaag") : ""; }      // zeker te laag voor de genoemde druk
    if (key !== "el") return "";
    { const x = { perf: model === m ? k.perf : null, el: code }; if (drukTekort(m, x, s)) { const n = drukMax(m, x, s.temp); return n ? t("drukEl", { n }) : t("drukEl0"); } }
    if (m.doel === "meten" && s.hoog && m.lengte) {      // deze elektrode is er niet lang genoeg voor de tank
      const l = lengteVan(m, Object.assign({}, model === m ? k : {}, { el: code })), vorige = (HOOGTES[HOOGTES.indexOf(s.hoog) - 1] || 0) * 1000;
      if (l && l.max && l.max <= vorige && segm(m, "el").opties.some((o) => { const q = lengteVan(m, Object.assign({}, model === m ? k : {}, { el: o.code })); return q && q.max > vorige; })) return t("elKort", { n: l.max / 1000 });
    }
    if (med() && oordeel(m) > 0 && oordeel(m, code) === 0) return t("nietVoor", { m: medNaam() });
    const tekort = elTekort(m, s, code, true);
    return tekort.length && segm(m, "el").opties.some((o) => !elTekort(m, s, o.code, true).length) ? t("eisEl")[tekort[0].el] : "";
  }
  function voorbeeld(m, s) {          // goedkoopste uitvoering die bij de situatie past: {x, prijs, w}; null = kan niet
    const meten = m.doel === "meten", h = meten ? s.hoog || 1 : 0, perf = segm(m, "perf"), els = segm(m, "el");
    let beste = null;
    (perf ? perf.opties.map((o) => o.code).filter((c) => perfPast(m, s, c)) : [null]).forEach((pc) => (els ? els.opties.map((o) => o.code).filter((c) => plekMag(m, s.plek, "el", c)) : [null]).forEach((ec) => {
      const w = !med() ? 2 : ec == null ? oordeel(m) : oordeel(m, ec) || 0;
      if (!w || ec != null && elTekort(m, s, ec, true).length) return;
      if (m.doel !== "overig" && drukTekort(m, { perf: pc, el: ec }, s)) return;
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
      const c = { x, prijs, w, los: (ec == null ? 0 : elTekort(m, s, ec, false).length + elLiever(m, ec)) + (drukOnbekend(m, { perf: pc, el: ec }, s) ? 1 : 0) + montageStraf(m, ec, s) + smal(m, ec, s) }, r = (y) => (y.prijs == null ? 1e9 : y.prijs);
      if (!beste || c.w > beste.w || c.w === beste.w && (c.los < beste.los || c.los === beste.los && r(c) < r(beste))) beste = c;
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
    uit.forEach((c) => { c.straf = c.mits.reduce((n, e) => n + (e.series[c.m.id] === 1 ? 1 : 2), 0) + (hygienisch(s) && !triClamp(c.m) && !c.m.doorwand ? 0.5 : 0) + (c.w === 1 ? 1 : 0) + (c.m.doorwand && s.wand !== "kunststof" ? 1 : 0) + (drukOnbekend(c.m, c.x, s) ? 2 : 0) + montageStraf(c.m, c.x.el, s) + smal(c.m, c.x.el, s); });
    uit.sort((a, b) => a.straf - b.straf || b.voorkeur - a.voorkeur || p(a) - p(b));
    uit.forEach((c, i) => { c.broer = uit.slice(0, i).find((q) => q.principe === c.principe) || null; });
    return uit.sort((a, b) => a.straf - b.straf || b.voorkeur - a.voorkeur || !!a.broer - !!b.broer || p(a) - p(b));
  }
  window.DINEL_ADVIES = (mediumId, s) => {      // voor de toetsen: advies met de voorwaarden die erbij getoond worden
    const oud = [medium, sit]; medium = mediumId; sit = Object.assign({ doel: "", plek: "", wand: "", ex: false, temp: 60, hoog: null, contactloos: false }, s, { eig: new Set(s.eig || (med() || { vooraf: [] }).vooraf) });
    try { return rangschik(sit).map((c) => ({ id: c.m.id, prijs: c.prijs, x: c.x, w: c.w, code: codeVan(c.m, c.x), let_: voorwaarden(c.m, c.x.el), straf: c.straf })); } finally { [medium, sit] = oud; }
  };
  // waarom staat deze serie niet bovenaan (Frank 26-12)? Zelfde regels en volgorde als rangschik(): eerst voorwaarden, dan toepassing, meetprincipe en prijs
  function achter(c, top) {
    const uit = [], heeft = (x, e) => x.mits.some((q) => q.id === e.id && (q.series[x.m.id] === 1) === (e.series[c.m.id] === 1)), clamp = (x) => hygienisch(sit) && !triClamp(x.m) && !x.m.doorwand, wand = (x) => x.m.doorwand && sit.wand !== "kunststof";
    if (c.straf > top.straf) {
      if (c.w === 1 && top.w !== 1) uit.push(t("aMedium", { m: medNaam() }));
      const meer = c.mits.filter((e) => !heeft(top, e)), ja = meer.filter((e) => e.series[c.m.id] === 1), nvt = meer.filter((e) => e.series[c.m.id] !== 1);
      if (nvt.length) uit.push(t("aOnbekend", { x: eigNamen(nvt) })); if (ja.length) uit.push(t("aEis", { x: eigNamen(ja) }));
      if (drukOnbekend(c.m, c.x, sit) && !drukOnbekend(top.m, top.x, sit)) uit.push(t("aDruk"));
      if (smal(c.m, c.x.el, sit) > smal(top.m, top.x.el, sit)) uit.push(t("aSmal"));
      if (montageStraf(c.m, c.x.el, sit) > montageStraf(top.m, top.x.el, sit)) uit.push(t("aMontage"));
      if (wand(c) && !wand(top)) uit.push(t("aWand")); if (clamp(c) && !clamp(top)) uit.push(t("aClamp"));
    } else if (top.voorkeur && !c.voorkeur) uit.push(t("aVoorkeur"));
    else if (c.broer) uit.push(t("aBroer", { s: c.broer.m.id }));
    const d = S.toonPrijs && c.prijs != null && top.prijs != null ? verkoop(Math.round(c.prijs)) - verkoop(Math.round(top.prijs)) : 0, geld = (n) => euro(n).replace(/[.,]00$/, "").replace(" ", "\u00a0");
    if (c.prijs == null && top.prijs != null) uit.push(t("aAanvraag")); else if (d >= 1) uit.push(t("aDuur", { d: geld(d) }));
    if (!uit.length) uit.push(t("aGelijk")); if (d <= -1) uit.push(t("aGoedkoop", { d: geld(-d) }));
    return uit;
  }
  // geen onderscheid in voorwaarden, toepassing of prijs: dan adviseren wij ze allemaal (Frank 26-12)
  const evenGoed = (c, top) => c === top || c.straf === top.straf && c.voorkeur === top.voorkeur && c.prijs != null && top.prijs != null && Math.abs(c.prijs - top.prijs) < 1;
  const doelen = () => data.doelen.filter((d) => data.modellen.some((m) => m.doel === d.id && (!med() || raakt(m) && oordeel(m) > 0)));
  // continu meten: alles gaat van bovenaf, behalve een druksensor die onderin in de wand wordt geschroefd (Frank 26-12)
  const wandMeten = () => { const s = Object.assign({}, sit, { plek: "zij" }); return sit.doel === "meten" && data.modellen.some((m) => m.doel === "meten" && geschiktVoor(m, s) && voorbeeld(m, s)); };
  const plekTekst = (c) => (c === "zij" && sit.doel === "meten" ? t("plekMeten") : t("plekken")[KM_PLEK.indexOf(c)]);
  function tekenSituatie(doos) {
    const mm = med(), ds = doelen(), los = sit.direct && !!model, telt = (doe) => !los || doe(model);      // los = de klant koos zelf deze serie
    if (los) sit.doel = model.doel; else if (ds.length === 1) sit.doel = ds[0].id;
    if (!sit.doel && ds.some((d) => d.id === wensDoel)) sit.doel = wensDoel;
    wensDoel = "";
    uitleg((mm ? lab(mm.naam) + ": " + mm.kenmerken.map(lab).join(", ") + ". " : "") + t(los ? "situatieLos" : sit.zonder && !mm ? "situatieZonder" : "situatieUitleg"));
    const zoekM = (los || sit.zonder) && !mm ? mediumZoek(() => { sitGezien = false; teken(); }) : null; if (los && zoekM) doos.append(zoekM);
    if (S.intern && mm && mm.ai) doos.append(aiBlok(mm));
    const vraag = (tekst, opties, nu, zet) => {
      const v = el("div", "vraag"), r = el("div", "bereik-suggesties");
      v.setAttribute("role", "group"); v.setAttribute("aria-label", tekst);
      opties.forEach(([w, n]) => { const aan = nu instanceof Set ? nu.has(w) : nu === w, b = el("button", aan ? "actief" : "", n); b.type = "button"; b.setAttribute("aria-pressed", String(aan)); b.onclick = () => { zet(w); sitGezien = false; teken(); }; r.append(b); });
      v.append(el("h4", null, tekst), r); doos.append(v);
      return v;
    };
    if (!los) {                        // de enige verplichte vraag: duidelijk gemarkeerd zolang hij open staat, en altijd bovenaan (Frank 27-12)
      const v = vraag(t("vDoel"), ds.map((d) => [d.id, lab(d.naam)]), sit.doel, (w) => { sit.doel = w; });
      if (!sit.doel) { v.classList.add("verplicht"); v.querySelector("h4").append(" ", el("span", "verplicht-merk", t("verplicht"))); v.querySelector("h4").after(el("p", "prijs-noot", t("kiesEen"))); }
      if (zoekM) doos.append(zoekM);
    }
    const eerstEig = sit.zonder && !mm, eigVraag = () => {
        const el_ = eigLijst().filter((e) => !e.id.startsWith("higher-pressure") && telt((m) => [0, 1].includes(e.series[m.id])));
        const v = !el_.length ? el("div") : vraag(t("vEig"), el_.map((e) => [e.id, lab(e.naam)]), sit.eig, (w) => { if (sit.eig.has(w)) sit.eig.delete(w); else sit.eig.add(w); });
        if (mm && mm.kleeft && !mm.stort && !mm.vooraf.some((i) => i.startsWith("sticking"))) v.append(el("p", "prijs-noot", t("kleeftNiet", { m: lab(mm.naam) })));
        if (mm && mm.vooraf.length) v.append(el("p", "prijs-noot", t("vooraf", { m: medNaam() })));
    };
    if (eerstEig) vraag(t("vSoort"), [["", t("soortVloei")], ["stort", t("soortStort")]], sit.soort, (w) => { if (w !== sit.soort) { sit.soort = w; sit.eig = new Set(); } });
    if (eerstEig && sit.doel !== "overig") eigVraag();
    if (sit.doel) {
      if (sit.doel === "meten" && sit.plek === "zij" && !wandMeten()) sit.plek = "";
      const plekken = KM_PLEK.filter((c) => !c || telt((m) => plekMag(m, c)));      // sommige series kunnen maar op een plek
      if (los && plekken.length === 2) sit.plek = plekken[1];
      else if (sit.doel === "schakelen" || !los && wandMeten()) { const v = vraag(t("vPlek"), plekken.map((c) => [c, plekTekst(c)]), sit.plek, (w) => { sit.plek = w; }); if (sit.doel === "meten") v.append(el("p", "prijs-noot", t("plekUitleg"))); }
      if (sit.doel === "meten") vraag(t(isStort() ? "vHoogStort" : "vHoog"), HOOGTES.map((h) => [h, hoogteTekst(h)]), sit.hoog, (w) => { sit.hoog = sit.hoog === w ? null : w; });
      const vt = vraag(t("vTemp"), [[60, t("tot", { n: "60 °C" })], [85, t("van85")], [100, t("van100")], [150, t("boven100")]], sit.tv ? null : sit.temp, (w) => { sit.temp = w; sit.tv = false; });
      if (sit.temp === 60 && [...sit.eig].some((i) => i.startsWith("hygienic"))) vt.append(el("p", "let-op", t("cipWarm")));
      vraag(drukVraag(), DRUKKEN.map((w) => [w, drukTekst(w)]), sit.druk, zetDruk).append(el("p", "prijs-noot", t(sit.doel === "overig" ? "drukUitlegL" : "drukUitleg")));
      const ex = vraag(t("vEx"), [[false, t("nee")], [true, t("ja")]], sit.ex, (w) => { sit.ex = w; });
      if (mm && (mm.brandbaar || mm.stofex)) ex.append(el("p", "let-op", t(mm.brandbaar ? "brandbaar" : "stofex", { m: mm.brandbaar ? lab(mm.naam) : medNaam() })));
      if (sit.doel !== "overig") {
        if (los ? wandTelt(model) : data.modellen.some((m) => m.doel === sit.doel && wandTelt(m) && (!mm || oordeel(m) > 0))) vraag(t("vWand"), KM_WAND.map((c, i) => [c, t("wand")[i]]), sit.wand, (w) => { sit.wand = w; }).append(el("p", "prijs-noot", t("wandUitleg")));
        const jaNee = [[false, t("nee")], [true, t("ja")]];
        if (sit.doel === "meten" && mm && !mm.stort && !leidt(mm) && telt((m) => data.montage.liggend.includes(m.id))) vraag(t("vVorm"), jaNee, sit.vorm === "liggend", (w) => { sit.vorm = w ? "liggend" : ""; });
        if (sit.doel === "schakelen" && (mm || sit.zonder) && !isStort() && telt((m) => !!data.montage.damp[m.id])) vraag(t("vDamp"), jaNee, sit.damp, (w) => { sit.damp = w; });
        if (telt((m) => data.montage.zon.includes(m.id) || !!data.montage.weer[m.id])) vraag(t("vBuiten"), jaNee, sit.buiten, (w) => { sit.buiten = w; });
        if (telt((m) => !m.contactloos)) vraag(t("vContact"), [[false, t("maaktNiet")], [true, t("contactloos")]], sit.contactloos, (w) => { sit.contactloos = w; });
        if (!eerstEig) eigVraag();
      }
    }
    const k2 = el("button", "knop-verder", t(adviesKan() && !los ? "toonAdvies" : "verder")); k2.type = "button";
    k2.onclick = async () => {
      if (!sit.doel) {                 // niet stil weigeren: naar de vraag toe en zeggen wat er mist
        const v = doos.querySelector(".verplicht"); v.classList.add("mist"); melding.textContent = t("eerstDoel"); v.scrollIntoView({ block: "center", behavior: "smooth" }); v.querySelector("button").focus({ preventScroll: true }); return;
      }
      if (antwoordSleutel() && antwoordSleutel() !== verwerkt && sit.doel !== "overig") {      // eerst de antwoorden van de klant verwerken
        k2.disabled = true; k2.textContent = "Antwoorden verwerken…"; melding.textContent = "Dit duurt meestal 10 tot 20 seconden.";
        try { await verwerkAntwoorden(); } catch (e) { verwerkt = antwoordSleutel(); k2.disabled = false; k2.textContent = "Toon advies zonder de antwoorden"; melding.textContent = "Antwoorden verwerken is niet gelukt: " + e.message; return; }
      }
      naSituatie();
    };
    const melding = el("p", "prijs-noot"); melding.setAttribute("role", "status");
    knopTekst = () => { k2.textContent = antwoordSleutel() && antwoordSleutel() !== verwerkt && sit.doel !== "overig" ? "Advies aanpassen en tonen" : t(adviesKan() && !los ? "toonAdvies" : "verder"); };
    knopTekst();
    doos.append(k2, melding);
  }
  let knopTekst = () => {};
  function sitTekst() {
    const r = [];
    if (sit.doel) r.push(lab(data.doelen.find((d) => d.id === sit.doel).naam));
    if (sit.plek && sit.doel !== "overig") r.push(klein(plekTekst(sit.plek)));
    if (sit.doel === "meten" && sit.hoog) r.push(klein(hoogteTekst(sit.hoog)));
    if (sit.doel && !sit.tv) r.push(sit.temp === 60 ? klein(t("tot", { n: "60 °C" })) : t({ 85: "van85", 100: "van100", 150: "boven100" }[sit.temp]));
    if (sit.druk != null) r.push(klein(drukTekst(sit.druk)));
    if (sit.ex) r.push("ATEX");
    if (sit.contactloos) r.push(klein(t("contactloos")));
    if (sit.doel !== "overig") {
      if (sit.wand) r.push(klein(lab(data.montage.tekst[0][0])) + ": " + klein(t("wand")[KM_WAND.indexOf(sit.wand)]));
      if (sit.vorm) r.push(klein(t("vormLig"))); if (sit.buiten) r.push(klein(t("buitenJa"))); if (sit.damp) r.push(klein(t("dampJa")));
    }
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
    if (!branche && !sit.zonder) {     // via alle series: het doel volgt uit de serie, de temperatuur is nog niet gevraagd
      if (sit.doel !== m.doel) Object.assign(sit, { doel: m.doel, plek: "", hoog: null, wand: "", contactloos: false });
      if (!sitGezien) sit.tv = true; sit.direct = true;
    }
    if (S.intern && laatsteAdvies && med()) vraagServer("api/advies-gekozen", { advies: adviesInfo(m.id) }).catch(() => { /* logboek mag nooit in de weg zitten */ }); if (model !== m) { if (model) bewaar(); model = m; k = {}; toe = new Set(); e2 = null; toeGezien = false; neemOver(x); const oud = Object.assign({}, k); opschonen(); meldVerlies(oud); }
    if (adviesKan()) { const l = rangschik(sit); adviesTop = l.length ? l[0].m.id : ""; } adviesX = x || null; volgende(); }
  const prijsMeta = (c) => (S.toonPrijs && c.prijs != null ? " · " + t("richt", { p: euro(verkoop(Math.round(c.prijs))).replace(/[.,]00$/, "").replace(" ", "\u00a0") }) : "");
  // ── wat betekent "onder voorwaarden"? uitleg per medium, elektrode en bijzonderheid (dinel_voorwaarden.py) ──
  // de tank zelf (dinel_montage.py): [nummer van de tekst, strafpunten in het advies]
  function montage(m, el, s) {
    const M = data.montage, uit = [], mm = med(), ref = (M.ref[m.id] || []).includes(el), h = (M.hulp[m.id] || {})[s.wand];
    if (h != null && !ref) uit.push([h, h === M.nr.plaat ? 0.5 : 1]);
    if (s.ex && s.wand === "kunststof" && M.ex.includes(m.id)) uit.push([M.nr.aarde, 0]);
    if (s.vorm === "liggend" && M.liggend.includes(m.id) && !ref && mm && !mm.stort && !leidt(mm)) uit.push([M.nr.liggend, 1]);
    if (s.damp && (M.damp[m.id] || []).includes(el)) uit.push([M.nr.damp, 2]);
    if (s.buiten && M.zon.includes(m.id)) uit.push([M.nr.zon, 0]);
    if (s.buiten && mm && !mm.stort && (M.weer[m.id] || []).includes(el)) uit.push([M.nr.weer, 0.5]);
    return uit;
  }
  const leidt = (mm) => mm.kenmerken.some((x) => x.nl === "elektrisch geleidend"), montageStraf = (m, el, s) => montage(m, el, s).reduce((n, x) => n + x[1], 0);
  const wandTelt = (m) => m.doorwand || !!data.montage.hulp[m.id];
  function voorwaarden(m, elCode) {
    if (m.doel === "overig") {
      if (!med()) return [];
      const l = overig(m)[1].map((n) => { const [kop, bron, x] = data.overig.tekst[n]; return { kop: lab(kop), tekst: lab(x), bron }; }), nr = (data.voorwaarden.medium[m.id] || {})[med().rij];
      if (!l.length && oordeel(m) === 1 && nr != null) { const [bron, x] = data.voorwaarden.tekst[tekstNr(m, nr)]; l.push({ kop: lab(med().naam), tekst: lab(x), bron }); }      // voorwaarde uit Dinels tabel
      return l;
    }
    const v = data.voorwaarden, uit = [],
      zet = (kop, n) => { if (n == null) return; const [bron, x] = v.tekst[tekstNr(m, n, elCode)]; const al = uit.find((u) => u.tekst === lab(x)); if (al) al.kop += ", " + klein(kop); else uit.push({ kop, tekst: lab(x), bron }); };
    if (med()) {
      const rij = med().rij, w = elCode == null ? oordeel(m) : oordeel(m, elCode);
      const dubbel = rij === "zuur" && data.eigenschappen.some((e) => e.id.startsWith("aggressive") && sit.eig.has(e.id) && e.series[m.id] === 1);      // zelfde voorwaarde staat al bij 'Sterke zuren'
      if (dubbel) { /* zie hieronder */ } else if (oordeel(m) === 1) zet(lab(med().naam), (v.medium[m.id] || {})[rij]);
      else if (w === 1) zet(lab(segm(m, "el").titel) + " " + elCode, ((v.el[m.id] || {})[rij] || {})[elCode]);
    }
    if (["ULM-70", "ULM-54"].includes(m.id) && data.eigenschappen.some((e) => sit.eig.has(e.id) && e.series[m.id] > 0)) zet(t("trechter"), v.trechter);
    if (sit.zonder && !med() && smal(m, elCode, sit) >= 1) uit.push({ kop: t("medium"), tekst: t("vwSmal"), bron: "D" });
    if (elCode != null || !segm(m, "el")) montage(m, elCode, sit).forEach(([n]) => { const [kop, bron, x] = data.montage.tekst[n]; uit.push({ kop: lab(kop), tekst: lab(x), bron }); });
    if (m.doel !== "overig") data.eigenschappen.forEach((e) => { if (sit.eig.has(e.id) && e.series[m.id] !== 2 && e.series[m.id] !== 0) zet(lab(e.naam), e.series[m.id] === 1 ? (v.eig[m.id] || {})[e.id] : v.onbekend); });
    return uit;
  }
  const voorwaardeRegels = (l) => l.map((x) => { const r = el("span", "pm-regel pm-min"), s2 = el("span"); s2.append(el("strong", null, x.kop + ": "), x.tekst + " ", el("em", "bron-merk", "(" + t("bron" + x.bron) + ")")); r.append(el("span", "pm-teken", "!"), s2); return r; });
  const voorwaardeBlok = (l) => (l.length ? [el("span", "voorwaarde-kop", t("kopVoorwaarden") + ":"), ...voorwaardeRegels(l)] : []);
  function redenen(c, eerste, alle) {
    const ja = [], let_ = [];
    if (med() && c.w === 2) ja.push(t("wGoed", { m: medNaam() })); else if (sit.zonder && smal(c.m, c.x.el, sit) <= 0.5) ja.push(t(isStort() ? "wBreedStort" : "wBreed"));
    let_.push(...voorwaarden(c.m, c.x.el));
    if (c.voorkeur) ja.push(lab(data.voorkeur[med().rij].tekst));
    if (c.goed.length) ja.push(t("wEig", { x: eigNamen(c.goed) }));
    if (sit.plek && c.m.montage) ja.push(t("wPlek")[sit.plek === "boven" ? 0 : 1]);
    if (sit.contactloos) ja.push(t("wContact"));
    if (c.m.doorwand) { if (sit.wand === "kunststof") ja.push(t("wWand")); else if (!let_.length) let_.push({ kop: t("vWand").replace("?", ""), tekst: t("wWandLet"), bron: "D" }); }
    if (sit.druk > 0) { const n = drukMax(c.m, c.x, sit.temp); if (n != null && n !== Infinity) ja.push(t("wDruk", { n })); }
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
    voorAanpassing = begin; medium = d.medium.id; sit.temp = d.temp; sit.eig = new Set(d.eig); verwerkt = antwoordSleutel(); bewaar(); model = null; k = {}; adviesX = null;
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
  // alleen lokaal: ligt er iets dat bij deze situatie past? null = voldoet niet, anders aandachtspunten
  function voorraadPast(a) {
    const m = data.modellen.find((x) => x.id === a.model), x = a.keuzes || {}, uit = []; if (!m || !geschiktVoor(m, sit)) return null;
    for (const [key, c] of Object.entries(x)) if (segm(m, key) && nietMogelijk(m, sit, key, c)) return null;
    if (x.perf && !perfPast(m, sit, x.perf) && (sit.ex || x.perf[0] !== "X")) return null;      // een ATEX-uitvoering mag ook buiten een zone
    if (x.el && !oordeel(m, x.el)) return null;
    if (drukTekort(m, x, sit)) return null; if (sit.druk > 0 && drukMax(m, x, sit.temp) == null) uit.push("hoogste druk nakijken bij Dinel");
    if (m.doel === "meten" && sit.hoog && x.E && x.E < sit.hoog * 1000 && !x.R) return null;
    voorwaarden(m, x.el).forEach((v) => uit.push(v.kop + ": " + v.tekst)); if (a.rest) uit.push("afwijkend: " + a.rest);
    return uit;
  }
  function voorraadKies(a) {           // uitvoering overnemen, medium en situatie blijven staan
    model = data.modellen.find((x) => x.id === a.model); k = Object.assign({}, a.keuzes); toe = new Set(); e2 = null; adviesX = null; opschonen(); toeGezien = true;
    stap = stappen().slice(0, -1).find((q) => !gekozen(q)) || "klaar"; teken(); document.querySelector(".configpaneel").scrollTop = 0;
  }
  function tekenAdvies(doos) {
    if (S.intern && window.EBORA_VOORRAAD) window.EBORA_VOORRAAD.toon({ past: voorraadPast, kies: voorraadKies });
    let alle = rangschik(sit); const top = alle[0], gelijk = alle.filter((c) => evenGoed(c, top)); alle = gelijk.concat(alle.filter((c) => !gelijk.includes(c)));
    if (S.intern) laatsteAdvies = alle.map((c, n) => ({ serie: c.m.id, waarom: redenen(c, n === 0, alle).ja, achter: n ? achter(c, top) : [], uitvoering: codeVan(c.m, c.x), prijs: c.prijs == null ? null : Math.round(c.prijs), let_op: redenen(c, false, alle).let_.map((x) => x.kop + ": " + x.tekst + " (" + t("bron" + x.bron) + ")") }));
    uitleg((med() ? lab(med().naam) + ". " : "") + sitTekst() + ".");
    if (!med()) { const z = mediumZoek(() => { sitGezien = true; teken(); }); z.querySelector("h4").textContent = t("weetMedium"); z.querySelector("h4").after(el("p", "prijs-noot", t("voorlopig"))); doos.append(z); }
    const w = el("button", "link-knop", t("wijzig")); w.type = "button"; w.onclick = () => { stap = "situatie"; teken(); };
    doos.append(w);
    const ab = aangepastBlok(); if (ab) doos.append(ab);
    if (!top) {
      doos.append(el("p", "let-op", t(sit.doel === "meten" && sit.plek === "zij" && rangschik(Object.assign({}, sit, { plek: "" })).length ? "zijMeten" : "geenSerie")));
      const opties = data.eigenschappen.filter((e) => sit.eig.has(e.id)).map((e) => [lab(e.naam), { eig: new Set([...sit.eig].filter((i) => i !== e.id)) }, () => sit.eig.delete(e.id)]);
      if (sit.plek) opties.push([plekTekst(sit.plek), { plek: "" }, () => { sit.plek = ""; }]);
      if (sit.druk != null) opties.push([drukTekst(sit.druk), { druk: null }, () => { sit.druk = null; }]);
      if (sit.contactloos) opties.push([t("contactloos"), { contactloos: false }, () => { sit.contactloos = false; }]);
      opties.forEach(([n, anders, doe]) => { const a = rangschik(Object.assign({}, sit, anders)).length; if (!a) return; const b = el("button", "link-knop", t("zonder", { x: n, n: a })); b.type = "button"; b.onclick = () => { doe(); teken(); }; doos.append(b); });
      return;
    }
    // het advies
    if (gelijk.length > 1) doos.append(el("p", "keus-gelijk", t("aGelijken", { n: gelijk.length })));
    gelijk.forEach((c) => {
    const r = redenen(c, true, alle), a = el("div", "advieskaart"), kop = el("div", "advies-kop"), tekst = el("div", "details");
    if (c.m.foto) { const f = el("div", "media"), i = el("img"); i.src = c.m.foto; i.alt = "Dinel " + c.m.id; f.append(i); kop.append(f); }
    tekst.append(el("span", "advies-label", t("onsAdvies")), el("h3", null, "Dinel " + c.m.id), el("p", "oms", lab(c.m.tekst)), el("p", "model-meta", lab(c.m.naam) + prijsMeta(c)));
    kop.append(tekst);
    const b = el("button", "knop-verder", t("kiesDeze", { s: c.m.id })); b.type = "button"; b.onclick = () => kiesSerie(c.m, c.x);
    const kol = el("div", "advies-kolommen"), l1 = el("div"), l2 = el("div");
    l1.append(el("h4", null, t("waarom")), ...regels("plus", "✓", r.ja));
    l2.append(el("h4", null, t("min")), ...regels("min", "−", c.m.plusmin.min.map(lab)));
    kol.append(l1, l2); a.append(kop, kol);
    if (r.let_.length) { const vb = el("div", "voorwaarde-vak"); vb.append(...voorwaardeBlok(r.let_)); a.append(vb); }
    a.append(b); doos.append(a);
    });
    // alle andere mogelijkheden, open en genummerd in volgorde van voorkeur (Frank 25-12)
    if (alle.length > gelijk.length) doos.append(el("div", "groep", t("alternatieven")));
    alle.slice(gelijk.length).forEach((c, n) => {
      const uitl = c.broer && c.straf === top.straf && c.voorkeur === top.voorkeur ? "" : c.broer ? t("zelfde", { s: c.broer.m.id }) : t("kiesAls", { x: lab(c.principe.kies) });
      const kt = kaart("Dinel " + c.m.id, uitl, model === c.m, () => kiesSerie(c.m, c.x), { code: String(n + 1 + gelijk.length), media: c.m.foto, meta: lab(c.m.naam) + prijsMeta(c) }), d = kt.querySelector(".details"), r2 = redenen(c, false, alle);
      const plus = r2.ja.filter((x) => c.voorkeur && x === lab(data.voorkeur[med().rij].tekst)).concat(c.m.plusmin.plus.map(lab)).slice(0, 2);
      const ab2 = el("span", "keus-achter"); ab2.append(el("strong", null, t("achter")), " " + achter(c, top).join(". ") + ".");
      d.append(ab2, ...regels("plus", "+", plus), ...voorwaardeBlok(r2.let_), ...(r2.let_.length ? [] : regels("min", "−", c.m.plusmin.min.slice(0, 1).map(lab))));
      doos.append(kt);
    });
    doos.append(principesBlok(), el("p", "prijs-noot", t("mailAdvies") + " " + t("bron")));
  }
  const principesBlok = () => uitklap(t("principes"), false, (d) => { const r = el("div", "principes"); data.principes.forEach((p) => { const v = el("div", "principe"); v.append(el("h4", null, lab(p.naam)), el("p", "model-meta", p.series.join(", ")), plusMin(p)); r.append(v); }); d.append(r); });
  function tekenSeries(doos) {
    if (adviesKan()) return tekenAdvies(doos);
    uitleg(branche === "" ? t("alleUitleg") : (med() ? lab(med().naam) + ". " : "") + sitTekst() + ". " + (med() ? t("bron") : ""));
    const w = el("button", "link-knop", t("wijzig")); w.type = "button"; w.onclick = () => { stap = "situatie"; teken(); };
    if (branche !== "") doos.append(w);
    doos.append(principesBlok());
    const r = el("div", "opties raster-2"), zoek = branche === "" ? Object.assign({}, sit, { doel: "" }) : sit, ms = data.modellen.filter((m) => geschiktVoor(m, zoek) && (m.doel === "overig" || voorbeeld(m, zoek)));
    const zet = (titel, lijst) => { if (!lijst.length) return; r.append(el("div", "groep", titel)); lijst.forEach((m) => { const kt = kaart("Dinel " + m.id, lab(m.tekst), model === m, () => kiesSerie(m, null), { media: m.foto, plusmin: m.plusmin, meta: lab(m.naam) + (m.atex ? " · ATEX" : "") + (S.toonPrijs && m.vanaf ? " · " + t("vanaf") + " " + euro(m.vanaf) : "") }); kt.querySelector(".details").append(...voorwaardeBlok(med() ? voorwaarden(m) : [])); r.append(kt); }); };
    if (med()) { zet(t("goed", { m: medNaam() }), ms.filter((m) => raakt(m) && oordeel(m) === 2)); zet(t("redelijk", { m: medNaam() }), ms.filter((m) => raakt(m) && oordeel(m) === 1)); zet(lab(data.groepen.find((g) => g.id === "regel").naam), ms.filter((m) => !raakt(m))); }
    else data.groepen.forEach((g) => zet(lab(g.naam), ms.filter((m) => m.groep === g.id)));
    if (!ms.length) r.append(el("p", "prijs-noot", t("geenSerie")));
    const niet = med() ? data.modellen.filter((m) => m.doel === "overig" && raakt(m) && !ms.includes(m) && waaromNiet(m)) : [];
    if (niet.length) { r.append(el("div", "groep", t("nietPassend"))); niet.forEach((m) => r.append(kaart("Dinel " + m.id, lab(m.tekst), false, () => {}, { media: m.foto, blok: waaromNiet(m), meta: lab(m.naam) }))); }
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
      const veto = nietMogelijk(model, sit, s.key, o.code);
      const kan = vrij.includes(o) && !veto, d = optiePrijs(o, Object.assign({}, k, { [s.key]: o.code })) - laagst;
      const kt = kaart(lab(o.label), advies ? t("adviesKeuze") : w == null ? (s.key === "dn" && data.overig.flow[o.code] ? t("debiet", { a: getal(+(data.overig.flow[o.code] * 0.3).toPrecision(2)), b: getal(+(data.overig.flow[o.code] * 12).toPrecision(3)) }) : "") : t(["nietVoor", "mits", "voor"][w], { m: medNaam() }), k[s.key] === o.code, () => { const oud = Object.assign({}, k, { [s.key]: null }); k = Object.assign(eerder(s.key), { [s.key]: o.code }, later(s.key)); opschonen(); meldVerlies(oud); volgende(); },
        { code: o.code, omsKlasse: advies ? "oordeel-advies" : w == null ? "" : "oordeel-" + w, blok: kan ? "" : veto || t("nietMogelijk"), prijs: !S.toonPrijs || !kan || !verschil ? "" : d < 0.005 ? t("geenMeerprijs") : "+ " + euro(verkoop(d)) });
      if (w === 1 && kan) { const n = oordeel(model) === 1 ? (data.voorwaarden.medium[model.id] || {})[mm.rij] : ((data.voorwaarden.el[model.id] || {})[mm.rij] || {})[o.code]; if (n != null) { const [bron, x] = data.voorwaarden.tekst[tekstNr(model, n, o.code)]; kt.querySelector(".details").append(...voorwaardeRegels([{ kop: t("kopVoorwaarden"), tekst: lab(x), bron }])); } }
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
  // continu meten: korter dan de vorige hoogteklasse is zeker te kort voor de tank, dus die maten bieden wij niet aan (Frank 26-12)
  const teKort = (mm) => model.doel === "meten" && !!sit.hoog && mm <= (HOOGTES[HOOGTES.indexOf(sit.hoog) - 1] || 0) * 1000;
  function tekenLengte(doos) {
    const p = lengteVan(model, k), kort = sit.plek === "zij" && ["DLS-35", "DLS-27"].includes(model.id) ? { 20: 300, 21: 200, 22: 200, 25: 200 }[k.el] : 0;
    if (kort) doos.append(el("p", "let-op", t("lengteZij", { n: kort })));
    if (p.vast) { uitleg(t("lengteVast")); return snel(doos, p.vast.map((v) => v.mm), k.E, (w) => w + " mm", (w) => { k.E = w; }); }
    uitleg(t("lengteUitleg", { a: p.min, b: p.max }));
    const eigen = model.doel === "meten" && sit.hoog ? [Math.min(p.max, sit.hoog * 1000)] : [];      // de hoogte van de tank zelf hoort er altijd bij
    snel(doos, [...new Set([100, 200, 300, 500, 750, 1000, 1500, 2000, 3000, 5000, 10000, 20000].concat(eigen))].sort((a, b) => a - b).filter((w) => w >= p.min && w <= p.max && !teKort(w)).slice(0, 9), k.E, (w) => w + " mm", (w) => { k.E = w; });
    invoerRij(doos, "mm", k.E, p.min, p.max, (w) => Math.round(w), (w) => { k.E = w; });
  }
  function tekenBereik(doos) {
    const b = model.bereik, g = bereikGrens(k), m = (w) => getal(w / 10) + " m";
    const std = b.stappen || (b.per ? [g[0], Math.round(g[1] / 2), g[1]] : [10, 20, 25, 40, 50, 60, 100, 160, 250, 400, 600, 1000]);
    uitleg(t(b.stappen ? "bereikStap" : b.per ? "bereikFabriek" : "bereikUitleg", { a: getal(g[0] / 10), b: getal(g[1] / 10), p: euro(verkoop(b.afwijkend || 0)) }));
    snel(doos, std.filter((w) => !teKort(w * 100)), k.R, m, (w) => { k.R = w; });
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
  // Pompregeling tussen minimum en maximum: altijd twee sensoren (Frank 27-12, datablad LCU-1221: minimum = O, maximum = C). Zit het contact in
  // de bestelcode, dan is de tweede sensor een andere uitvoering; bij de andere series stelt de klant het in met de magneetpen.
  const TWEE = /^N?LCU-/, paar = () => !!model && gekozenToe().some((a) => TWEE.test(a.code));
  const lengteKan = (mm) => { const p = lengteVan(model, k); return !!p && (p.vast ? p.vast.some((v) => v.mm === mm) : mm >= p.min && mm <= p.max); };
  const lengte2 = () => (e2 != null && e2 !== k.E && paar() && lengteKan(e2) ? e2 : null);
  function tweede() {                  // keuzes van de tweede sensor, of null
    if (!paar()) return null;
    const x = Object.assign({}, k), l = lengte2(), o = k.state && optie(model, "state", k.state === "O" ? "C" : "O");
    if (l != null) x.E = l;
    if (o && mogelijk(model, "state", o, x)) x.state = o.code;
    return x;
  }
  function sensoren() {                // [{ x, code, aantal, naam }] zoals ze op de offerte komen
    const x2 = tweede(), c = codeVan(model, k); if (!x2) return [{ x: k, code: c, aantal: 1, naam: t("bestelcode") }];
    const c2 = codeVan(model, x2); if (c2 === c) return [{ x: k, code: c, aantal: 2, naam: t("sensorBeide") }];
    const min = k.state ? k.state === "O" : sit.plek === "zij" ? null : k.E > x2.E;      // van bovenaf reikt de langste tot het minimum
    return [{ x: k, code: c, aantal: 1, naam: min == null ? t("bestelcode") : t(min ? "sensorMin" : "sensorMax") }, { x: x2, code: c2, aantal: 1, naam: min == null ? t("sensorTwee") : t(min ? "sensorMax" : "sensorMin") }];
  }
  const aantalToe = (a) => (a.groep === "montage" && paar() ? 2 : 1), keer = (n) => (n > 1 ? n + " × " : "");
  function tweeVak() {
    const v = el("div", "let-op twee-vak"), x2 = tweede(), c2 = codeVan(model, x2), p = lengteVan(model, k);
    v.append(el("strong", null, t("tweeKop")), el("p", null, t("tweeUitleg")));
    if (x2.state !== k.state) v.append(el("p", null, t("tweeCode", { c: c2 })));
    if (p && k.E != null && !(p.vast && p.vast.length < 2)) {
      const i = el(p.vast ? "select" : "input", "form-invoer"), l = el("label", null, t("tweeLengte") + " (mm)"), f = el("p", "uitkomst"); i.id = l.htmlFor = "lengte-twee"; f.setAttribute("role", "alert");
      if (p.vast) p.vast.forEach((q) => i.append(new Option(String(q.mm), q.mm))); else { i.type = "text"; i.inputMode = "numeric"; }
      i.value = x2.E;
      i.onchange = () => { const w = Math.round(parseFloat(i.value.trim().replace(",", "."))); if (!lengteKan(w)) { f.textContent = t("buiten", { a: getal(p.min), b: getal(p.max) }); return; } e2 = w === k.E ? null : w; teken(); };
      v.append(l, i, f, el("p", "klein", t("tweeLengteUitleg")));
    }
    return v;
  }
  function tekenToebehoren(doos) {
    toeGezien = true;
    uitleg(t("toebehorenUitleg"));
    let g = "";
    toebehorenLijst().forEach((a) => { if (a.groep !== g) { g = a.groep; doos.append(el("div", "groep", t(g))); } const twee = TWEE.test(a.code); doos.append(kaart(lab(a.label), twee ? t("tweeKaart") : "", toe.has(a.code), () => { if (toe.has(a.code)) toe.delete(a.code); else toe.add(a.code); teken(); const tv = twee && document.querySelector(".twee-vak"); if (tv) tv.scrollIntoView({ block: "center", behavior: "smooth" }); }, { meer: true, media: a.foto, prijs: S.toonPrijs ? keer(aantalToe(a)) + euro(verkoop(a.prijs)) : "" })); if (twee && toe.has(a.code)) doos.append(tweeVak()); });
    const v = el("button", "knop-verder", t("verder")); v.type = "button"; v.onclick = volgende;
    doos.append(v);
  }

  // ── overzicht ────────────────────────────────────────────────────────────────────────────────
  function samenvatting() {
    const r = med() ? [[t("medium"), lab(med().naam) + " (" + med().kenmerken.map(lab).join(", ") + ")"]] : raakt(model) ? [[t("medium"), t("mediumOpen")]] : [];
    if (sit.doel) r.push([t("situatie"), sitTekst()]);
    r.push([t("serie"), "Dinel " + model.id + ": " + lab(model.naam)]);
    model.segmenten.forEach((s) => r.push([lab(s.titel), lab(optie(model, s.key, k[s.key]).label)]));
    if (k.E != null) r.push([lab(model.lengte.titel), k.E + " mm"]);
    if (k.R != null) r.push([lab(model.bereik.titel), getal(k.R / 10) + " m"]);
    if (k.K != null) r.push([lab(model.kabel.titel), k.K + " m"]);
    if (paar()) sensoren().forEach((q) => { const p = S.toonPrijs ? bereken(model, q.x) : null; r.push([q.naam, keer(q.aantal) + q.code + (p == null ? "" : " (" + euro(rond(q.aantal * verkoop(p))) + ")")]); });
    return r;
  }
  const gekozenToe = () => toebehorenLijst().filter((a) => toe.has(a.code));
  function prijsTotaal() { const l = sensoren().map((q) => [q.aantal, bereken(model, q.x)]); return l.some((q) => q[1] == null) ? null : rond(l.reduce((s, q) => s + q[0] * verkoop(q[1]), 0) + gekozenToe().reduce((s, a) => s + aantalToe(a) * verkoop(a.prijs), 0)); }
  function lijstItems(rijen) { const ul = el("ul", "samenvatting-lijst"); rijen.forEach(([a, b]) => { const li = el("li", "samenvatting-item"); li.append(el("span", "samenvatting-label", a), el("span", "samenvatting-waarde", b)); ul.append(li); }); return ul; }
  function toeLijst(l) {              // gekozen toebehoren met een klein fotootje
    const ul = el("ul", "samenvatting-lijst toe-lijst");
    l.forEach((a) => { const li = el("li", "samenvatting-item"), f = el("span", "toe-foto"); if (a.foto) { const i = el("img"); i.src = a.foto; i.alt = ""; f.append(i); } li.append(f, el("span", "toe-naam", keer(aantalToe(a)) + lab(a.label)), el("span", "toe-prijs", S.toonPrijs ? euro(rond(aantalToe(a) * verkoop(a.prijs))) : "")); ul.append(li); });
    return ul;
  }
  // ── technische eindcontrole (Frank 26-12): alles nog een keer uit de regels van Dinel en de situatie ──
  const C = window.EBORA_CONTROLE({ taal: () => taal });
  function controle() {
    const m = model, uit = [], mis = [], add = (soort, q, v, ga, vraag) => uit.push(C.punt(soort, q, v, ga, vraag)), naar = (q) => () => { stap = q; teken(); }, naarSit = () => { stap = "situatie"; teken(); }, perfT = () => (k.perf || "").includes("T");
    m.segmenten.forEach((s) => { const o = optie(m, s.key, k[s.key]); if (!o) add("fout", "openStap", { x: lab(s.titel) }, naar(s.key)); else if (!mogelijk(m, s.key, o, k)) mis.push([s.key, lab(s.titel) + " (" + lab(o.label) + ")"]); });
    mis.forEach(([q, x]) => add("fout", "combiFout", { x }, naar(q))); if (!mis.length) add("ok", "combi");
    const medV = () => mediumZoek(() => naSituatie(true)), tMax = perfT() ? 150 : m.tmax;
    if (raakt(m) && !med()) { const x = data.overig.vraag[m.id]; if (x) uit.push({ soort: "let", tekst: lab(x), ga: naarSit, vraag: medV }); else add("let", "productOpen", {}, naarSit, medV); uit[uit.length - 1].open = true; }      // medium onbekend: de vraag staat meteen open (Frank 27-12)
    if (raakt(m)) {
      if (sit.tv) add("let", "tempOpen", { b: tMax + " °C" }, naarSit, kortVraag(t("vTemp"), [[60, t("tot", { n: "60 °C" })], [85, t("van85")], [100, t("van100")], [150, t("boven100")]], null, (w) => { sit.temp = w; sit.tv = false; }));
      else if (sit.temp > m.tmax && !perfT()) add("fout", "tempFout", { a: sit.temp + " °C", b: m.tmax + " °C" }, segm(m, "perf") ? naar("perf") : naarSit); else add("ok", "temp", { a: sit.temp + " °C" });
    }
    if (data.montage.hulp[m.id] && !(data.montage.ref[m.id] || []).includes(k.el) && !sit.wand) uit.push({ soort: "let", tekst: t("wandOpen"), ga: naarSit, vraag: kortVraag(t("vWand"), KM_WAND.map((c, i) => [c, t("wand")[i]]), "", (w) => { sit.wand = w; }) });
    if (raakt(m) && !med()) voorwaarden(m, k.el).forEach((q) => uit.push({ soort: "let", tekst: q.kop + ": " + q.tekst.trim().replace(/\.$/, "") }));
    if (m.id === "EFM-115" && med() && oordeel(m) && !overig(m)[1].includes(data.overig.gelMits)) uit.push({ soort: "ok", tekst: lab(data.overig.geleidt).replace("{m}", medNaam()) });
    if (raakt(m) && med()) {
      const w = k.el != null ? oordeel(m, k.el) : oordeel(m), x = k.el != null ? lab(segm(m, "el").titel) + " " + k.el : "Dinel " + m.id, md = { x, m: medNaam() }, vw = voorwaarden(m, k.el);
      if (w === 0) add("fout", "productFout", md, segm(m, "el") ? naar("el") : naarSit); else if (w === 1 && !vw.length) add("let", "productMits", md); else if (w === 2) add("ok", "product", md);
      vw.forEach((q) => uit.push({ soort: "let", tekst: q.kop + ": " + q.tekst.trim().replace(/\.$/, "") }));
    }
    if (paar()) {
      if (k.state) uit.push({ soort: "ok", tekst: t("cTweeO") }); else uit.push({ soort: "let", tekst: t("cTweeStel") });
      if (k.E != null && lengte2() == null && sit.plek !== "zij" && lengteVan(m, k) && !((lengteVan(m, k).vast || [0, 0]).length < 2)) uit.push({ soort: "let", tekst: t("cTweeLengte", { n: k.E }), ga: naar("toebehoren") });
      if (k.state && lengte2() != null && sit.plek !== "zij" && (k.state === "O") !== (k.E > lengte2())) uit.push({ soort: "let", tekst: t("cTweeOm"), ga: naar("toebehoren") });
    }
    if (raakt(m) && (med() || m.doel !== "overig")) {
      const perf = k.perf || "", naarPerf = segm(m, "perf") ? naar("perf") : naarSit;
      if (sit.ex) { const ok = !!m.atex && (!perf || perf[0] === "X"); add(ok ? "ok" : "fout", ok ? "ex" : "exFout", {}, naarPerf); }
      if (sit.plek) { const ok = plekMag(m, sit.plek) && m.segmenten.every((s) => k[s.key] == null || plekMag(m, sit.plek, s.key, k[s.key])); add(ok ? "ok" : "fout", ok ? "montage" : "montageFout", {}, naarSit); }
      if (m.doel === "meten") {        // hoogte is een klasse ("tot 6 m"): onder de vorige klasse is het zeker te kort, ertussen nakijken
        const heeft = k.R != null ? k.R * 100 : k.E != null ? k.E : k.bereikmax ? parseInt(k.bereikmax, 10) * 1000 : null, vorige = (HOOGTES[HOOGTES.indexOf(sit.hoog) - 1] || 0) * 1000;
        if (!sit.hoog) add("let", "hoogteOpen", {}, naarSit, kortVraag(t(isStort() ? "vHoogStort" : "vHoog"), HOOGTES.map((h) => [h, hoogteTekst(h)]), sit.hoog, (h) => { sit.hoog = h; }));
        else if (heeft != null) { const s = heeft >= sit.hoog * 1000 ? ["ok", "lengte"] : heeft <= vorige ? ["fout", "lengteFout"] : ["let", "lengteKrap"]; add(s[0], s[1], { b: hoogteTekst(sit.hoog) }, naar(stappen().find((q) => ["lengte", "E", "R", "bereik", "bereikmax"].includes(q)) || "situatie")); }
      }
    }
    if (m.id === "PPM-35" && k.druk && sit.druk > 0) {      // bereik tegen de genoemde druk
      const o = optie(m, "druk", k.druk), n = bereikBar(o), v = { a: lab(o.label), b: klein(drukTekst(sit.druk)) };
      if (n > 0) add(n < sit.druk ? "let" : n > sit.druk * 4 ? "let" : "ok", n < sit.druk ? "bereikKlein" : n > sit.druk * 4 ? "bereikGroot" : "bereik", v, naar("druk"));
    }
    if (raakt(m)) {
      const vraagD = kortVraag(drukVraag(), DRUKKEN.map((q) => [q, drukTekst(q)]), sit.druk, zetDruk), b = drukMax(m, k, sit.temp), w = sit.druk, v = { a: w == null ? "" : drukTekst(w), b: b + " bar" };
      if (b === 0) add(w > 0 ? "fout" : w === 0 ? "ok" : "let", "drukLoos", {}, naarSit, vraagD); else if (b !== Infinity) { if (w == null) add("let", b == null ? "drukVraag" : "drukOpen", v, naarSit, vraagD); else if (w === 0) add("ok", m.doel === "overig" ? "druk" : "drukGeen", v); else if (b == null) add("let", "drukNavraag", v); else add(b < w ? "fout" : "ok", b < w ? "drukFout" : "druk", v, segm(m, "el") ? naar("el") : naarSit); }
      const z = afdMax(m, k, sit.temp); if (w > 0 && z != null && z < w) add("let", z < 0 ? "afdVraag" : "afdLaag", { a: w + " bar", b: Math.max(z, 0) + " bar", m: medNaam() });
      if (sit.ex && w > 0 && b !== Infinity) add("let", "exDruk");
    }
    return uit;
  }
  const controleNl = () => { const oud = taal; taal = "nl"; try { return C.regels(controle()); } finally { taal = oud; } };
  function tekenKlaar(doos) {
    compleet = true;
    doos.className = "laatste-stap";
    const c = codeVan(model, k), ks = el("div", "samenvatting-kaart"), kop = el("h3", null, t("bestelcode") + ": " + c), kn = el("button", "link-knop", t("kopieer"));
    kn.type = "button";
    kn.onclick = async () => { try { await navigator.clipboard.writeText(c); kn.textContent = t("gekopieerd"); } catch (e) { /* geen toegang tot klembord */ } };
    ks.append(kop, kn, C.kaart(controle()), lijstItems(samenvatting()));
    const anr = (data.artikelnr || {})[c];
    const kr = kenmerkRegel(); if (kr) kn.after(kr);
    if (anr) kn.after(el("p", "prijs-noot", t("artikelnr") + ": " + anr + (S.intern ? " (staat klaar om te importeren in Logic4)" : "")));
    const p = prijsTotaal(), extra = gekozenToe(), pt = el("div", "prijs-totaal");
    if (extra.length) ks.append(el("div", "groep", t("toebehoren")), toeLijst(extra));
    if (S.toonPrijs && p != null) { const b = el("span", "prijs-vast", euro(p)); b.append(el("small", null, " " + t("exBtw"))); pt.append(b); ks.append(pt, el("p", "prijs-noot", t("prijsNoot", { j: data.prijsjaar, l: lab(S.levertijd) }))); }
    else { pt.append(el("span", "prijs-aanvraag", t("opAanvraag"))); ks.append(pt, el("p", "prijs-noot", t("aanvraagNoot"))); }
    const ws = data.webshop[c];
    if (ws && S.artikelUrl) { const b = el("div", "webshop-blok"), a = el("a", "knop-bestellen", t("directKnop")); a.href = S.artikelUrl.replace("{id}", ws.id); a.target = "_top"; b.append(el("p", null, t("direct") + " (" + ws.code + ")."), a); ks.append(b); }
    const pr = data.principes.find((q) => q.series.includes(model.id));
    ks.append(el("div", "groep", t("plus") + " / " + t("min").toLowerCase()), plusMin(model.plusmin));
    if (pr) ks.append(uitklap(lab(pr.naam), false, (d) => d.append(plusMin(pr))));
    if (model.specs.length) ks.append(el("div", "groep", t("kenmerken")), lijstItems(model.specs.map((s) => [lab(s[0]), lab(s[1])])));
    if (S.intern && p != null && S.lijstFactor > 0 && S.inkoopFactor > 0) { const lijst = rond(sensoren().reduce((x, q) => x + q.aantal * bereken(model, q.x), 0) * S.lijstFactor); ks.append(el("p", "prijs-noot", "Alleen intern zichtbaar, " + (paar() ? "beide sensoren " : "") + "zonder toebehoren: onze inkoopprijs " + euro(rond(lijst * S.inkoopFactor)) + ", brutoprijs Dinel " + euro(lijst) + ".")); }
    const ouder = new URLSearchParams(location.search).get("ouder") || "";      // contactformulier alvast laden
    if (window.parent !== window && (S.ouderOrigins || []).includes(ouder)) window.parent.postMessage({ type: "ebora-dinel-laatste-stap" }, ouder);
    doos.append(ks, S.intern && l4 ? l4.kaart() : aanvraagKaart(c));
  }

  // ── interne versie (dinel_dashboard.py): artikel direct in Logic4 aanmaken ─────────────────────
  function invoer(waarde, zet, soort) { const i = el(soort === "vak" ? "textarea" : "input"); if (soort !== "vak") i.type = "text"; if (soort === "getal") i.inputMode = "decimal"; i.value = waarde; i.oninput = () => zet(i.value); return i; }
  const l4 = window.EBORA_LOGIC4 ? window.EBORA_LOGIC4({      // scherm en offerte: configurator_samen/intern.js
    S, lab, extra: gekozenToe, sleutel: () => sensoren().map((q) => q.code).join("+") + "|" + gekozenToe().map((a) => a.code).join("|"),
    body: () => ({ advies: adviesInfo(model.id), model: model.id, keuzes: k, toebehoren: gekozenToe().map((a) => a.code) }),
    ligt: () => (data.webshop[codeVan(model, k)] || {}).id,
    aantal: () => sensoren()[0].aantal, aantalExtra: aantalToe,
    tweede: () => { const q = sensoren()[1]; return q ? { code: q.code, body: { advies: adviesInfo(model.id), model: model.id, keuzes: q.x, toebehoren: [] } } : null; },
    offerte: () => ({ advies: adviesInfo(model.id), code: codeVan(model, k), samenvatting: samenvatting().filter(([a]) => a !== t("medium") && a !== t("situatie")).concat(controleNl().map((x) => ["Technische controle", x])) }),
    uitleg: (extra) => "Maakt deze uitvoering aan met het eerste vrije artikelnummer: prijs " + data.prijsjaar + ", leverancier Dinel, foto, teksten NL/EN/DE en kenmerken. " + (extra.length ? "Elk gekozen toebehoren wordt een apart artikel; wat al in Logic4 staat, wordt niet opnieuw aangemaakt." : "Gekozen toebehoren worden aparte artikelen als ze nog niet bestaan."),
    pdfNaam: "Adviesrapport", pdfMap: "Dashboard\\Dinel\\Adviezen bij offertes",
  }) : null;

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
    gekozenToe().forEach((a) => r.push("Toebehoren: " + keer(aantalToe(a)) + a.code + " (" + lab(a.label) + ")"));
    if (med()) voorwaarden(model, k.el).forEach((x) => r.push("Voorwaarde " + x.kop + ": " + x.tekst + " (" + t("bron" + x.bron) + ")"));
    r.push("", "Technische controle:", ...controleNl().map((x) => "- " + x), "");
    r.push("Prijs " + data.prijsjaar + ": " + (p == null ? "op aanvraag" : euro(p) + " excl. btw (Ebora-verkoopprijs)"));
    if ((data.artikelnr || {})[codeVan(model, k)]) r.push("Ebora-artikelnummer: " + data.artikelnr[codeVan(model, k)] + " (kan nog te importeren zijn in Logic4)");
    if (data.webshop[codeVan(model, k)]) r.push("Staat in de webshop: artikel " + data.webshop[codeVan(model, k)].code);
    taal = oud;
    r.push("", "Aantal: " + (c.aantal || "1") + (paar() ? " (sets van twee sensoren met toebehoren)" : ""), "Aanhef: " + (c.aanhef || "-"), "Naam: " + [c.voornaam, c.achternaam].filter(Boolean).join(" "), "Land: " + (c.land || "-"), "Taal klant: " + taal.toUpperCase(), "Privacy-akkoord: " + (c.akkoord === "ja" ? "ja" : "nee"));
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
    const r1 = el("div", "form-rij"), r2 = el("div", "form-rij"), aantal = veld(paar() ? "aantalSets" : "aantal", "number", true); aantal.invoer.name = "aantal"; if (paar()) aantal.append(el("p", "prijs-noot", t("setUitleg"))); aantal.invoer.min = "1"; aantal.invoer.value = "1";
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
    TALEN.forEach(([c, n]) => { const b = el("button", c === taal ? "actief" : ""); b.type = "button"; b.append(el("span", "taal-code", c.toUpperCase()), n); b.onclick = async () => { m.hidden = true; $("taal-knop").setAttribute("aria-expanded", "false"); await TL.laad(c); taal = c; vasteTeksten(); teken(); }; m.append(b); });
    TL.noot(taal);
  }
  async function start() {
    const q = new URLSearchParams(location.search), w = TL.begin(q.get("taal") || q.get("lang"));
    await TL.laad(w); taal = w;
    vasteTeksten();
    $("taal-knop").onclick = () => { const m = $("taal-menu"); m.hidden = !m.hidden; $("taal-knop").setAttribute("aria-expanded", String(!m.hidden)); };
    document.addEventListener("click", (ev) => { if (!$("taal-menu").hidden && !ev.target.closest(".taal-keuze")) { $("taal-menu").hidden = true; $("taal-knop").setAttribute("aria-expanded", "false"); } });      // ernaast tikken sluit het menu
    $("opnieuw").onclick = () => { if (l4) l4.opnieuw(); if (samen) samen.wisAntwoorden(); wensDoel = ""; model = null; k = {}; toe = new Set(); e2 = null; toeGezien = false; branche = medium = null; zoekterm = ""; nieuwBegin(); vorige = null; compleet = false; adviesTop = ""; gezien.clear(); stap = "branche"; teken(); };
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
        if (z && data.doelen.some((d) => d.id === z.doel)) { sit = Object.assign(legeSituatie(), { doel: z.doel, plek: ["boven", "zij"].includes(z.plek) ? z.plek : "", ex: !!z.ex, temp: [60, 85, 100, 150].includes(z.temp) ? z.temp : 60, druk: DRUKKEN.includes(z.druk) ? z.druk : null, hoog: HOOGTES.includes(z.hoog) ? z.hoog : null, contactloos: !!z.contactloos, wand: KM_WAND.includes(z.wand) ? z.wand : "", vorm: z.vorm === "liggend" ? "liggend" : "", buiten: !!z.buiten, damp: !!z.damp, eig: new Set((z.eig || []).filter((i) => data.eigenschappen.some((e) => e.id === i))) }); sitGezien = true; stap = "model"; }
      } catch (e) { /* onleesbare link: gewoon bij de situatie beginnen */ }
    } else if (bq) { branche = bq.id; stap = "medium"; }
    const m = data.modellen.find((x) => x.id === q.get("model"));
    if (m) { if (!mq) { branche = medium = ""; sit.doel = m.doel; sit.tv = sit.direct = true; } sitGezien = !!mq; model = m; opschonen(); stap = "model"; volgende(); }
    $("app").hidden = false;
    const km = q.get("kenmerk") && leesKenmerk(q.get("kenmerk"));      // link met kenmerk
    if (km) openKenmerk(km); else teken();
    if (window.EBORA_MEDIUM) window.EBORA_MEDIUM.koppel("dinel", (r) => { const m = r.dinel; if (!data.media.some((x) => x.id === m.id)) data.media.push(m); branche = m.branches[0]; medium = null; stap = "medium"; kiesMedium(m.id); });
    if (window.parent !== window) {
      const meld = () => window.parent.postMessage({ type: "ebora-dinel-hoogte", hoogte: document.documentElement.scrollHeight, smal: window.innerWidth <= 760 }, "*");
      document.addEventListener("keydown", (ev) => { if (ev.key === "Escape") window.parent.postMessage({ type: "ebora-dinel-esc" }, "*"); });
      try { new ResizeObserver(meld).observe(document.body); } catch (e) { /* oude browser */ }
    }
  }
  start();
})();
