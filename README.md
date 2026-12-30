# Modelviewer Sociaal Domein

Interactieve gegevensmodellen voor het sociaal domein.

- **[Integrale modelviewer — businessarchitectuur en AGM 2.0](https://ivorstenbosch-maker.github.io/Modelviewer-Sociaal-Domein/integraal.html)** (architectuur v0.2; OpenPlan logisch 0.84.0; Brede Intake, Werk en Inburgering logisch 0.1.0; twaalf expliciet als proef gemarkeerde koppelingen). [Bronmanifest en generator](integratie/README.md).

- [Bestaande modelviewer](https://ivorstenbosch-maker.github.io/Modelviewer-Sociaal-Domein/)
- [Planregistratie — compacte Planviewer, beoordelingsversie](https://ivorstenbosch-maker.github.io/Modelviewer-Sociaal-Domein/planviewer-compact.html) (logisch ontwerp 0.82.0, conceptueel ontwerp 6.21.0; selectieve leesroute vanuit Plan en Evaluatie met integrale begrippenlijst in volzinnen, het integrale object- en attribuutoverzicht en de ontwerpbesluiten bij de opgenomen begrippen en relaties)
- [Planregistratie — compacte proefviewer](https://ivorstenbosch-maker.github.io/Modelviewer-Sociaal-Domein/planviewer-compact-proef.html) (proefmigratie 0.45.0, gegenereerd uit een bevroren projectie; [projectie, configuratie en regeneratie](proefviewer/README.md))
- [Logisch ontwerp — interactieve leesinterface](https://ivorstenbosch-maker.github.io/Modelviewer-Sociaal-Domein/logische-interface.html) (logisch ontwerp 0.82.0, conceptueel ontwerp 6.21.0)
- [Evaluatie — interactieve proefprojectie](https://ivorstenbosch-maker.github.io/Modelviewer-Sociaal-Domein/evaluatieviewer.html) (metamodel 0.37.0; aparte leesweergave)

De Evaluatieviewer toont de modelinhoud, verbindingen, kwalificaties, herleidbare broninhoud en afzonderlijke proefinformatie. Het betreft een afgebakende projectieproef, geen tweede gezaghebbend ontwerp.

De logische leesinterface is een gegenereerde, zelfstandige HTML-momentopname van het ontwerp en de daarin opgenomen bronnen. De viewer bevat een zoekfunctie, navigatie en inhoudelijke previews van verwijzingen. De gezaghebbende ontwerpbronnen en de generator worden afzonderlijk beheerd; de HTML wordt niet handmatig inhoudelijk bijgewerkt.


## Generieke compacte registratieviewers — Home en itereren

- [OpenPlan](https://ivorstenbosch-maker.github.io/Modelviewer-Sociaal-Domein/planviewer-compact-proef.html#home)
- [Brede Intake](https://ivorstenbosch-maker.github.io/Modelviewer-Sociaal-Domein/brede-intake-compact.html#home)
- [Werk](https://ivorstenbosch-maker.github.io/Modelviewer-Sociaal-Domein/werk-compact.html#home)
- [Inburgering](https://ivorstenbosch-maker.github.io/Modelviewer-Sociaal-Domein/inburgering-compact.html#home)

Home, raadplegen en itereren zijn één generieke AGM-service. Home toont de scope en registratiebeschrijvingen uit de bronprojectie van het gekozen model; bestaande deeplinks blijven geldig. Ontgrendel de feedbackmodus met het eerder afgesproken proefwachtwoord. Dit is een client-side UI-schakelaar, geen authenticatie; gebruik geen persoonsgegevens.

Feedback blijft lokaal in dezelfde browser en publicatiemap, ook bij het wisselen van registratieontwerp. De export (schema `modelviewer.iteratie`, versie 2) bevat één verzameling met per feedbackpunt een context-ID naar de bijbehorende methode, scope, broncommit, bronmanifest en bouwgegevens. Eerdere lokale Brede Intake-feedback wordt geïmporteerd. De oorspronkelijke opslag blijft intact.

De service is structureel opgenomen in de [AGM-viewergenerator en het viewercontract](https://github.com/ivorstenbosch-maker/AGM2.0/blob/f0fb20db12d58d784d8955c04a881d9fc8a1f396/activiteiten/Subtooling/modelviewer/VIEWERCONTRACT.md). De vier gepubliceerde viewers gebruiken de ingebedde generieke UI-bundel met behoud van hun bestaande gecomprimeerde bronprojecties; de eerstvolgende volledige regeneratie actualiseert ook de bouwmetadata van de projectie. Het losse `viewer-iteration.js` blijft als compatibiliteitsbestand voor oudere gecachte HTML beschikbaar.

GET betekent hier raadpleging van een statische, brongebonden ontwerpprojectie. Er is geen nieuw live gegevenscontract, geen serveropslag en geen automatische mutatie van bronnen. De historische beoordelingsviewer, de losse methodeviewer en de afzonderlijke integrale viewer blijven ongewijzigd.
