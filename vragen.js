/* Vragen voor de klant bij het samen kijken (Frank 26-12-2026). Per vraag en taal: [vraag, waarom het belangrijk is]; tip = alleen voor de medewerker.
   Over de verbinding gaat alleen de naam van de vraag; de website haalt de tekst hier op. Zo ziet de klant hem in de eigen taal en kan
   niemand er een andere tekst in zetten. Geen typenummers noemen. Namen van bijzonderheden: begin van het id in dinel_media.py. */
window.DINEL_VRAGENLIJST = {
  "puur": {
    nl: ["Wat zit er precies in de tank, en is het puur of gemengd?", "Het product bepaalt welke sensoren geschikt zijn."],
    en: ["What exactly is in the tank, and is it pure or mixed?", "The product determines which sensors are suitable."],
    de: ["Was genau ist im Behälter, und ist es rein oder gemischt?", "Das Produkt bestimmt, welche Sensoren geeignet sind."] },
  "doel": {
    nl: ["Wilt u de hoogte continu weten, of alleen een signaal bij vol of leeg?", "Voor continu meten en voor een signaal zijn verschillende sensoren nodig."],
    en: ["Do you want to know the level continuously, or only get a signal when full or empty?", "Continuous measurement and a signal require different sensors."],
    de: ["Möchten Sie den Füllstand ständig wissen oder nur ein Signal bei voll oder leer?", "Für ständiges Messen und für ein Signal braucht man verschiedene Sensoren."] },
  "vervang": {
    nl: ["Vervangt u een bestaande sensor? Welk merk en type?", "Dan zijn de aansluiting, het signaal en de lengte meteen bekend."], tip: "Vraag ook wat er niet beviel.",
    en: ["Are you replacing an existing sensor? Which make and type?", "That tells us the connection, the signal and the length straight away."],
    de: ["Ersetzen Sie einen vorhandenen Sensor? Welche Marke und welcher Typ?", "Dann sind Anschluss, Signal und Länge sofort bekannt."] },
  "plek": {
    nl: ["Komt de sensor van bovenaf in de tank, of in de zijkant?", "Veel sensoren kunnen maar op één van die plekken."], tip: "Vraag ook of er al een aansluiting zit en hoeveel ruimte er boven de tank is.",
    en: ["Will the sensor be fitted from above or in the side of the tank?", "Many sensors can only be fitted in one of those places."],
    de: ["Kommt der Sensor von oben in den Behälter oder in die Seite?", "Viele Sensoren passen nur an eine dieser Stellen."] },
  "plekmeten": {
    nl: ["Kan de sensor van bovenaf, of zit er onderin de tank een aansluiting voor een druksensor?", "Van bovenaf kan het vaakst. Een druksensor onderin meet hoeveel vloeistof erboven staat en heeft een aansluiting in de tankwand nodig."], tip: "Een druksensor aan een kabel hoort bij 'van bovenaf': die laat u in de vloeistof zakken, bijvoorbeeld in een put of bron.",
    en: ["Can the sensor be fitted from above, or is there a connection for a pressure sensor low in the tank?", "From above is the most common option. A pressure sensor at the bottom measures how much liquid is above it and needs a connection in the tank wall."],
    de: ["Kann der Sensor von oben montiert werden, oder gibt es unten im Behälter einen Anschluss für einen Drucksensor?", "Von oben geht es am häufigsten. Ein Drucksensor unten misst, wie viel Flüssigkeit darüber steht, und braucht einen Anschluss in der Behälterwand."] },
  "hoog": {
    nl: ["Hoe hoog is de tank?", "De hoogte bepaalt het meetbereik en de lengte van de sensor, en dus ook de prijs."],
    en: ["How high is the tank?", "The height determines the measuring range and the length of the sensor, and therefore the price."],
    de: ["Wie hoch ist der Behälter?", "Die Höhe bestimmt den Messbereich und die Länge des Sensors und damit auch den Preis."] },
  "hoogsilo": {
    nl: ["Hoe hoog is de silo?", "De hoogte bepaalt het meetbereik en de lengte van de sensor, en dus ook de prijs."],
    en: ["How high is the silo?", "The height determines the measuring range and the length of the sensor, and therefore the price."],
    de: ["Wie hoch ist das Silo?", "Die Höhe bestimmt den Messbereich und die Länge des Sensors und damit auch den Preis."] },
  "ex": {
    nl: ["Is de plek van de sensor een ATEX-zone?", "Daar mag alleen een goedgekeurde sensor worden gebruikt."], tip: "De klant vindt de zone in het explosieveiligheidsdocument.",
    en: ["Will the sensor be located in an ATEX zone?", "Only an approved sensor may be used there."],
    de: ["Befindet sich der Sensor in einer ATEX-Zone?", "Dort darf nur ein zugelassener Sensor verwendet werden."] },
  "warm": {
    nl: ["Wordt het warmer dan {n} °C, ook bij het reinigen?", "De hoogste temperatuur telt. Bij het reinigen is het vaak warmer dan in gebruik."],
    en: ["Will it get hotter than {n} °C, including during cleaning?", "The highest temperature counts. Cleaning is often hotter than normal use."],
    de: ["Wird es wärmer als {n} °C, auch bei der Reinigung?", "Es zählt die höchste Temperatur. Beim Reinigen ist es oft wärmer als im Betrieb."] },
  "los": {
    nl: ["Moet de sensor vrij blijven van het product?", "Dat kan nodig zijn bij agressief, plakkend of schurend product."],
    en: ["Must the sensor stay clear of the product?", "That may be necessary with aggressive, sticky or abrasive products."],
    de: ["Darf der Sensor das Produkt nicht berühren?", "Das kann bei aggressiven, klebrigen oder scheuernden Produkten nötig sein."] },
  "wand": {
    nl: ["Waarvan is de tankwand?", "Capacitieve en geleidende sensoren gebruiken een metalen wand als tweede elektrode. Door kunststof of glas heen meten kan soms ook."],
    en: ["What is the tank wall made of?", "Capacitive and conductive sensors use a metal wall as second electrode. Measuring through plastic or glass is sometimes possible too."],
    de: ["Woraus besteht die Behälterwand?", "Kapazitive und konduktive Sensoren nutzen eine Metallwand als zweite Elektrode. Durch Kunststoff oder Glas hindurch messen geht manchmal auch."] },

  "foam-continuous": {
    nl: ["Staat er dik, blijvend schuim op het product?", "Dik schuim dempt het signaal van een sensor die van boven kijkt, en een andere sensor kan het voor vloeistof aanzien."],
    en: ["Is there thick, lasting foam on the product?", "Thick foam dampens the signal of a sensor looking from above, and another sensor may mistake it for liquid."],
    de: ["Steht dicker, bleibender Schaum auf dem Produkt?", "Dicker Schaum dämpft das Signal eines Sensors, der von oben misst, und ein anderer Sensor kann ihn für Flüssigkeit halten."] },
  "foam-incoherent": {
    nl: ["Komt er los schuim op het product, bijvoorbeeld bij het vullen?", "Schuim kan de meting verstoren of een schakelaar te vroeg laten schakelen."],
    en: ["Does loose foam form on the product, for example during filling?", "Foam can disturb the measurement or make a switch react too early."],
    de: ["Bildet sich lockerer Schaum auf dem Produkt, zum Beispiel beim Befüllen?", "Schaum kann die Messung stören oder einen Schalter zu früh auslösen."] },
  "barriers-in": {
    nl: ["Zit er een roerwerk, ladder, spiraal of iets anders in de tank?", "Dat kan valse signalen geven, en een staaf of kabel kan erin vastlopen."],
    en: ["Is there an agitator, ladder, coil or anything else inside the tank?", "That can cause false signals, and a rod or cable may get caught in it."],
    de: ["Gibt es ein Rührwerk, eine Leiter, eine Heizschlange oder etwas anderes im Behälter?", "Das kann falsche Signale verursachen, und ein Stab oder Seil kann sich darin verfangen."] },
  "very-small": {
    nl: ["Is het een heel kleine tank?", "Dan is er weinig afstand tot het product en weinig ruimte voor een staaf."],
    en: ["Is it a very small tank?", "Then there is little distance to the product and little room for a rod."],
    de: ["Ist es ein sehr kleiner Behälter?", "Dann ist der Abstand zum Produkt klein und es gibt wenig Platz für einen Stab."] },
  "higher-pressure": {
    nl: ["Staat er meer dan 2 bar druk op de tank?", "Niet elke sensor en niet elke aansluiting kan tegen die druk."],
    en: ["Is the tank under more than 2 bar of pressure?", "Not every sensor and not every connection can withstand that pressure."],
    de: ["Steht der Behälter unter mehr als 2 bar Druck?", "Nicht jeder Sensor und nicht jeder Anschluss hält diesem Druck stand."] },
  "vacuum": {
    nl: ["Kan er vacuüm in de tank ontstaan?", "Een meting met geluid heeft lucht nodig en werkt dan niet."],
    en: ["Can a vacuum occur in the tank?", "Measuring with sound needs air and does not work in that case."],
    de: ["Kann im Behälter ein Vakuum entstehen?", "Eine Messung mit Schall braucht Luft und funktioniert dann nicht."] },
  "changing-density": {
    nl: ["Wisselt de dichtheid, bijvoorbeeld door temperatuur of een ander recept?", "Een druksensor rekent de hoogte uit met het gewicht van het product. Verandert dat, dan klopt de hoogte niet meer."],
    en: ["Does the density vary, for example due to temperature or a different recipe?", "A pressure sensor calculates the level from the weight of the product. If that changes, the level is no longer correct."],
    de: ["Schwankt die Dichte, zum Beispiel durch Temperatur oder ein anderes Rezept?", "Ein Drucksensor berechnet den Füllstand aus dem Gewicht des Produkts. Ändert sich das, stimmt der Füllstand nicht mehr."] },
  "changing-dk-density": {
    nl: ["Wisselt het vochtgehalte of de dichtheid van het materiaal?", "Daardoor ziet een sensor het materiaal beter of slechter, en kan de meting verlopen."],
    en: ["Does the moisture content or density of the material vary?", "A sensor then detects the material better or worse, and the measurement may drift."],
    de: ["Schwankt der Feuchtegehalt oder die Dichte des Materials?", "Dadurch erkennt ein Sensor das Material besser oder schlechter, und die Messung kann abweichen."] },
  "changing-dk": {
    nl: ["Komt er wel eens een ander product of een andere samenstelling in dezelfde tank?", "Sommige sensoren worden op één product ingesteld. Bij een ander product klopt de meting dan niet meer."],
    en: ["Does the same tank sometimes hold a different product or composition?", "Some sensors are set for one product. With another product the measurement is no longer correct."],
    de: ["Kommt manchmal ein anderes Produkt oder eine andere Zusammensetzung in denselben Behälter?", "Manche Sensoren werden auf ein Produkt eingestellt. Bei einem anderen Produkt stimmt die Messung dann nicht mehr."] },
  "sticking-el": {
    nl: ["Blijft het product aan de wand of aan de sensor plakken?", "Een laagje op de sensor kan lijken op product. De meter kan dan vol aangeven terwijl de tank leeg is."],
    en: ["Does the product stick to the wall or to the sensor?", "A layer on the sensor can look like product. The meter may then show full while the tank is empty."],
    de: ["Bleibt das Produkt an der Wand oder am Sensor haften?", "Eine Schicht auf dem Sensor kann wie Produkt wirken. Dann wird voll angezeigt, obwohl der Behälter leer ist."] },
  "hygienic-app": {
    nl: ["Is het een hygiënische toepassing en wordt de tank gereinigd met CIP?", "Dan is een hygiënische aansluiting nodig en moet de sensor tegen het reinigen kunnen."],
    en: ["Is it a hygienic application and is the tank cleaned with CIP?", "Then a hygienic connection is needed and the sensor must withstand the cleaning."],
    de: ["Ist es eine hygienische Anwendung und wird der Behälter mit CIP gereinigt?", "Dann ist ein hygienischer Anschluss nötig und der Sensor muss die Reinigung vertragen."] },
  "very-volatile": {
    nl: ["Verdampt het product sterk?", "Damp boven het product kan een meting met geluid laten afwijken."],
    en: ["Does the product evaporate strongly?", "Vapour above the product can affect a measurement with sound."],
    de: ["Verdampft das Produkt stark?", "Dampf über dem Produkt kann eine Messung mit Schall verfälschen."] },
  "aggressive-inorg": {
    nl: ["Zit er een sterk zuur in de tank?", "Zuur kan metaal en afdichtingen aantasten."], tip: "Vraag ook welk zuur het is, hoe sterk en hoe warm.",
    en: ["Is there a strong acid in the tank?", "Acid can attack metal and seals."],
    de: ["Ist eine starke Säure im Behälter?", "Säure kann Metall und Dichtungen angreifen."] },
  "liquid-gases": {
    nl: ["Gaat het om een vloeibaar gemaakt gas?", "Dan staat de tank onder druk en gelden er strengere eisen."],
    en: ["Is it a liquefied gas?", "Then the tank is under pressure and stricter requirements apply."],
    de: ["Handelt es sich um ein verflüssigtes Gas?", "Dann steht der Behälter unter Druck und es gelten strengere Anforderungen."] },
  "settled-dust": {
    nl: ["Blijft er een laag stof op de sensor liggen?", "De sensor kan die laag voor materiaal aanzien."],
    en: ["Does a layer of dust settle on the sensor?", "The sensor may mistake that layer for material."],
    de: ["Bleibt eine Staubschicht auf dem Sensor liegen?", "Der Sensor kann diese Schicht für Material halten."] },
  "extreme-dust": {
    nl: ["Stuift het heel erg, ook tijdens het vullen?", "Stof in de lucht dempt het signaal van een sensor die van boven kijkt."],
    en: ["Is it extremely dusty, including during filling?", "Dust in the air dampens the signal of a sensor looking from above."],
    de: ["Staubt es sehr stark, auch beim Befüllen?", "Staub in der Luft dämpft das Signal eines Sensors, der von oben misst."] },
  "piece-material": {
    nl: ["Zitten er stukken in van meer dan 10 mm?", "Grote stukken kunnen een staaf buigen of beschadigen."],
    en: ["Does it contain pieces larger than 10 mm?", "Large pieces can bend or damage a rod."],
    de: ["Sind Stücke von mehr als 10 mm enthalten?", "Große Stücke können einen Stab verbiegen oder beschädigen."] },
  "highly-abrasive": {
    nl: ["Schuurt het materiaal sterk, zoals zand?", "Dan slijt een sensor die in het materiaal hangt."],
    en: ["Is the material very abrasive, like sand?", "Then a sensor hanging in the material will wear."],
    de: ["Scheuert das Material stark, zum Beispiel wie Sand?", "Dann verschleißt ein Sensor, der im Material hängt."] },
  "extremely-light": {
    nl: ["Is het materiaal heel licht?", "Licht materiaal is voor een sensor moeilijker te herkennen."],
    en: ["Is the material very light?", "Light material is harder for a sensor to detect."],
    de: ["Ist das Material sehr leicht?", "Leichtes Material ist für einen Sensor schwerer zu erkennen."] },
  "flammable-dust": {
    nl: ["Kan het stof ontploffen?", "Dan is waarschijnlijk een ATEX-uitvoering nodig."], tip: "De klant vindt dat in het explosieveiligheidsdocument.",
    en: ["Can the dust explode?", "Then an ATEX version is probably needed."],
    de: ["Kann der Staub explodieren?", "Dann ist wahrscheinlich eine ATEX-Ausführung nötig."] },
  "mechanical-obst": {
    nl: ["Zitten er balken, een schroef of andere obstakels in de silo?", "Dat kan valse signalen geven, en een staaf of kabel kan ertegenaan komen."],
    en: ["Are there beams, a screw or other obstacles in the silo?", "That can cause false signals, and a rod or cable may hit them."],
    de: ["Gibt es Balken, eine Schnecke oder andere Hindernisse im Silo?", "Das kann falsche Signale verursachen, und ein Stab oder Seil kann dagegenstoßen."] },

  "k-perf": {
    nl: ["Komt de sensor in een ATEX-zone, en in welke?", "Daarvan hangt de uitvoering af."], tip: "De klant vindt de zone in het explosieveiligheidsdocument.",
    en: ["Will the sensor be in an ATEX zone, and which one?", "The version depends on it."],
    de: ["Kommt der Sensor in eine ATEX-Zone, und in welche?", "Davon hängt die Ausführung ab."] },
  "k-proc": {
    nl: ["Welke aansluiting zit er nu op de tank, en in welke maat?", "Zo past de sensor op de bestaande opening."], tip: "Vraag of het schroefdraad, een flens of Tri-Clamp is.",
    en: ["Which connection is on the tank now, and in what size?", "That way the sensor fits the existing opening."],
    de: ["Welcher Anschluss ist jetzt am Behälter, und in welcher Größe?", "So passt der Sensor auf die vorhandene Öffnung."] },
  "k-con": {
    nl: ["Wilt u een stekker of een vaste kabel?", "Bij een stekker is vaak een contrastekker met kabel nodig."], tip: "Die kunt u meteen meeleveren.",
    en: ["Would you like a connector or a fixed cable?", "A connector often requires a mating plug with cable."],
    de: ["Möchten Sie einen Stecker oder ein festes Kabel?", "Bei einem Stecker braucht man oft eine Kupplung mit Kabel."] },
  "k-out": {
    nl: ["Welk signaal verwacht uw besturing?", "De uitgang moet passen op de ingang van de PLC of het relais."],
    en: ["Which signal does your control system expect?", "The output must match the input of the PLC or relay."],
    de: ["Welches Signal erwartet Ihre Steuerung?", "Der Ausgang muss zum Eingang der SPS oder des Relais passen."] },
  "k-el": {
    nl: ["Waar is de tank van gemaakt?", "Een kunststof tank geleidt niet. Sommige sensoren hebben dan een mantelbuis of een extra plaatje nodig."],
    en: ["What is the tank made of?", "A plastic tank is not conductive. Some sensors then need a reference tube or an extra plate."],
    de: ["Woraus besteht der Behälter?", "Ein Kunststoffbehälter leitet nicht. Manche Sensoren brauchen dann ein Mantelrohr oder eine zusätzliche Platte."] },
  "k-disp": {
    nl: ["Wilt u de stand ook bij de tank zelf aflezen?", "Zo niet, dan kan een uitvoering zonder display volstaan."],
    en: ["Do you also want to read the level at the tank itself?", "If not, a version without a display may be sufficient."],
    de: ["Möchten Sie den Füllstand auch direkt am Behälter ablesen?", "Wenn nicht, kann eine Ausführung ohne Anzeige genügen."] },
  "k-state": {
    nl: ["Moet de uitgang aan of uit zijn als er geen product bij de sensor is?", "Dit bepaalt ook wat er gebeurt als de draad breekt of de spanning wegvalt."],
    en: ["Should the output be on or off when there is no product at the sensor?", "This also determines what happens if a wire breaks or the power fails."],
    de: ["Soll der Ausgang ein- oder ausgeschaltet sein, wenn kein Produkt am Sensor ist?", "Das bestimmt auch, was bei Drahtbruch oder Spannungsausfall passiert."] },
  "k-bereikmax": {
    nl: ["Wat is de grootste afstand van de sensor tot het product?", "Het meetbereik moet daarboven liggen."],
    en: ["What is the greatest distance from the sensor to the product?", "The measuring range must be larger than that."],
    de: ["Wie groß ist der größte Abstand vom Sensor zum Produkt?", "Der Messbereich muss darüber liegen."] },
  "k-mem": {
    nl: ["Wat komt er precies tegen het membraan aan, ook bij het reinigen?", "Het materiaal van het membraan moet daartegen kunnen."],
    en: ["What exactly touches the membrane, including during cleaning?", "The membrane material must be able to withstand it."],
    de: ["Was genau kommt mit der Membran in Berührung, auch bei der Reinigung?", "Das Material der Membran muss das vertragen."] },
  "k-druk": {
    nl: ["Wat is de hoogste druk, ook bij een drukstoot?", "Het bereik moet boven die piek liggen."],
    en: ["What is the highest pressure, including pressure surges?", "The range must be above that peak."],
    de: ["Wie hoch ist der höchste Druck, auch bei einem Druckstoß?", "Der Bereich muss über dieser Spitze liegen."] },
  "k-meet": {
    nl: ["Meet u ten opzichte van de buitenlucht of absoluut?", "Daarvan hangt de meetwijze af."],
    en: ["Do you measure relative to the outside air or absolute?", "The measuring method depends on it."],
    de: ["Messen Sie relativ zur Außenluft oder absolut?", "Davon hängt die Messart ab."] },
  "k-dn": {
    nl: ["Welke leidingmaat is het?", "De nominale maat moet bij de leiding passen."],
    en: ["What is the pipe size?", "The nominal size must match the pipe."],
    de: ["Welche Rohrgröße ist es?", "Die Nennweite muss zum Rohr passen."] },
  "k-E": {
    nl: ["Hoeveel afstand zit er tussen de aansluiting en het laagste punt dat u wilt meten?", "Daarmee ligt de lengte vast."], tip: "Vraag ook hoeveel ruimte er tot de bodem overblijft.",
    en: ["What is the distance between the connection and the lowest point you want to measure?", "That determines the length."],
    de: ["Wie groß ist der Abstand zwischen dem Anschluss und dem tiefsten Punkt, den Sie messen möchten?", "Damit steht die Länge fest."] },
  "k-R": {
    nl: ["Wat is het hoogste niveau dat u wilt meten?", "Het meetbereik moet daarboven liggen."],
    en: ["What is the highest level you want to measure?", "The measuring range must be above that."],
    de: ["Welchen höchsten Füllstand möchten Sie messen?", "Der Messbereich muss darüber liegen."] },
  "k-K": {
    nl: ["Hoeveel meter is het van de sensor naar de kast?", "Met voldoende lengte hoeft de kabel niet te worden verlengd."], tip: "Neem wat extra.",
    en: ["How many metres is it from the sensor to the cabinet?", "With sufficient length the cable does not need to be extended."],
    de: ["Wie viele Meter sind es vom Sensor zum Schaltschrank?", "Bei ausreichender Länge muss das Kabel nicht verlängert werden."] },
  "k-toebehoren": {
    nl: ["Wat hebt u al liggen: contrastekker, lasmof, voeding of uitlezing?", "Wat ontbreekt, kan in dezelfde offerte mee."],
    en: ["What do you already have: mating plug, weld-on socket, power supply or display unit?", "Anything missing can be included in the same quotation."],
    de: ["Was haben Sie schon: Kupplung, Einschweißmuffe, Netzteil oder Anzeige?", "Was fehlt, kann in dasselbe Angebot."] },
  "stuks": {
    nl: ["Hoeveel stuks hebt u nodig, en zijn er meer tanks met dezelfde meting?", "Dan kan alles in één offerte."],
    en: ["How many do you need, and are there more tanks with the same measurement?", "Then everything can go in one quotation."],
    de: ["Wie viele Stück brauchen Sie, und gibt es weitere Behälter mit derselben Messung?", "Dann passt alles in ein Angebot."] },
  "wanneer": {
    nl: ["Wanneer moet de sensor er zijn?", "Zo weten we of de levertijd past."],
    en: ["When do you need the sensor?", "That way we know whether the delivery time is suitable."],
    de: ["Wann brauchen Sie den Sensor?", "So wissen wir, ob die Lieferzeit passt."] },
  "mail": {
    nl: ["Naar welk mailadres mag de offerte?", "Dan sturen we hem meteen naar de juiste persoon."], tip: "U kunt de offerte hieronder meteen in Logic4 maken.",
    en: ["To which email address can we send the quotation?", "Then we can send it straight to the right person."],
    de: ["An welche E-Mail-Adresse dürfen wir das Angebot senden?", "Dann schicken wir es gleich an die richtige Person."] },

  /* verder in gesprek: eigen tekst voor Dinel, de rest staat in configurator_samen/vragen.js */
  "v-afsluiter": {
    nl: ["Wilt u het vullen of legen ook automatisch laten stoppen op dit signaal?", "Met een elektrische of pneumatische afsluiter stopt het vullen vanzelf als de tank vol is."], tip: "Kogelkranen, vlinderkleppen en regelkleppen met aandrijving, bijvoorbeeld van Bürkert, Georg Fischer, ARI of J+J.",
    en: ["Would you also like filling or emptying to stop automatically on this signal?", "With an electric or pneumatic valve, filling stops by itself when the tank is full."],
    de: ["Soll das Befüllen oder Entleeren bei diesem Signal auch automatisch stoppen?", "Mit einer elektrischen oder pneumatischen Armatur stoppt das Befüllen von selbst, wenn der Behälter voll ist."] },
  "v-flow": {
    nl: ["Wilt u ook weten hoeveel er door de leiding stroomt?", "Samen met het niveau ziet u dan precies wat er in en uit de tank gaat."], tip: "Flowmeters van Bürkert, FIP FLS of IFM.",
    en: ["Would you also like to know how much flows through the pipe?", "Together with the level, you then see exactly what goes in and out of the tank."],
    de: ["Möchten Sie auch wissen, wie viel durch die Leitung fließt?", "Zusammen mit dem Füllstand sehen Sie dann genau, was in den Behälter hinein- und hinausgeht."] },
};
