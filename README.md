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


## Brede Intake — iteratieproef

[Open Home](https://ivorstenbosch-maker.github.io/Modelviewer-Sociaal-Domein/brede-intake-compact.html#home).

- Home toont de scope en gekoppelde registratiebeschrijvingen uit de bestaande bronprojectie; de methodeviewer en bronmanifest zijn rechtstreeks toegankelijk.
- Feedbackmodus: ontgrendel met het proefwachtwoord uit de oplevering. Dit is uitsluitend een client-side UI-schakelaar, geen authenticatie. Gebruik geen persoonsgegevens. Feedback wordt in dezelfde browser bewaard (localStorage); exporteer het JSON-bestand vóór het wissen van browsergegevens.
- De export (schema `modelviewer.iteratie`, versie 1) bevat broncommit, bronmanifest, AGM-methode en activiteiten, scope, registratie-ID's, bronverwijzingen en feedback per viewer, pagina, registratie of detail. Verwerk de feedback in de gezaghebbende ontwerpbronnen, niet in de HTML-projectie.
- De service is voor deze proef afzonderlijk opgenomen in `viewer-iteration.js` met beperkte presentatiehooks in `brede-intake-compact.html`. De gecomprimeerde modeldata blijft geheel ongewijzigd. De compacte-viewergenerator wordt buiten deze repository beheerd; neem de hooks bij de eerstvolgende regeneratie over in die generator om de service te behouden. De andere registratieviewers zijn nog niet aangepast.
- GET betekent hier raadpleging van een statische, brongebonden ontwerpprojectie. Er is geen nieuw live gegevenscontract, geen serveropslag en geen automatische mutatie van bronnen.
