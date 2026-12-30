# Modelviewer Sociaal Domein

**[Open de actuele modelviewer](https://ivorstenbosch-maker.github.io/Modelviewer-Sociaal-Domein/)** — generieke compacte registratieviewer volgens AGM 2.0. De hoofdingang opent OpenPlan; met de ontwerpselector wissel je tussen de vier registratieontwerpen.

| Registratieontwerp | Actuele Home |
| --- | --- |
| OpenPlan | [OpenPlan](https://ivorstenbosch-maker.github.io/Modelviewer-Sociaal-Domein/planviewer-compact-proef.html#home) |
| Brede Intake | [Brede Intake](https://ivorstenbosch-maker.github.io/Modelviewer-Sociaal-Domein/brede-intake-compact.html#home) |
| Werk | [Werk](https://ivorstenbosch-maker.github.io/Modelviewer-Sociaal-Domein/werk-compact.html#home) |
| Inburgering | [Inburgering](https://ivorstenbosch-maker.github.io/Modelviewer-Sociaal-Domein/inburgering-compact.html#home) |

## Basis en bronverantwoordelijkheid

De vier compacte HTML-viewers zijn gegenereerde, brongebonden publicaties van de ontwerpen in [ArchitectuurSociaalDomein](https://github.com/ivorstenbosch-maker/ArchitectuurSociaalDomein). De [AGM 2.0-viewergenerator en het viewercontract](https://github.com/ivorstenbosch-maker/AGM2.0/blob/main/activiteiten/Subtooling/modelviewer/VIEWERCONTRACT.md) beheren de ene generieke presentatielaag. Deze publicatierepository is geen tweede ontwerpbron. De bestaande bestandsnamen en deeplinks van de vier actuele viewers blijven behouden, ook de historische bestandsnaam `planviewer-compact-proef.html`. [Herkomst en regeneratie OpenPlan](proefviewer/README.md).

- **Home:** de methode, scope, registratiebeschrijvingen en bronversie van het gekozen ontwerp.
- **Raadplegen:** een alleen-lezen projectie van ontwerpgegevens (conceptuele GET), geen live registratie-API.
- **Itereren:** ontgrendel de feedbackmodus met het eerder afgesproken proefwachtwoord. Feedback wordt lokaal gedeeld tussen de vier viewers in dezelfde browser en publicatiemap. Exporteren levert één JSON-bestand (`modelviewer.iteratie`, schema 2) met per feedbackpunt de broncontext, methode, scope en identificatie. Geen automatische bronmutaties, geen persoonsgegevens; het wachtwoord is een UI-schakelaar, geen authenticatie.

## Afzonderlijke producten

- [AGM 2.0-methodeviewer](https://ivorstenbosch-maker.github.io/Modelviewer-Sociaal-Domein/methodeviewer.html) — leesweergave van de methode, rechtstreeks bereikbaar vanuit Home.
- [Integrale architectuurviewer](https://ivorstenbosch-maker.github.io/Modelviewer-Sociaal-Domein/integraal.html) — apart architectuurproduct (businessarchitectuur en registratieoverstijgende samenhang), met [eigen bronmanifest en generator](integratie/README.md). De detailregistratieviewers zijn de canonieke AGM-weergave; de integrale viewer is geen tweede registratieontwerp.

## Historische publicaties

De grote, oudere detailviewers zijn uit de actieve publicatie gehaald. Hun inhoud is volledig aanwezig in de [vastgelegde publicatie vóór opschoning](https://github.com/ivorstenbosch-maker/Modelviewer-Sociaal-Domein/tree/d74a1f6e86f7b6078165b9f1d1277ed21d950763); de oude URL's geven een korte doorverwijzing in plaats van een 404. Historische hashes worden niet automatisch vertaald naar nieuwe modelelementen.

| Historische publicatie | Vastgelegde HTML |
| --- | --- |
| Oude startviewer | [index.html](https://github.com/ivorstenbosch-maker/Modelviewer-Sociaal-Domein/blob/d74a1f6e86f7b6078165b9f1d1277ed21d950763/index.html) |
| Oude Planviewer | [planviewer-compact.html](https://github.com/ivorstenbosch-maker/Modelviewer-Sociaal-Domein/blob/d74a1f6e86f7b6078165b9f1d1277ed21d950763/planviewer-compact.html) |
| Afzonderlijke Evaluatieviewer | [evaluatieviewer.html](https://github.com/ivorstenbosch-maker/Modelviewer-Sociaal-Domein/blob/d74a1f6e86f7b6078165b9f1d1277ed21d950763/evaluatieviewer.html) |
| Oude logische leesinterface | [logische-interface.html](https://github.com/ivorstenbosch-maker/Modelviewer-Sociaal-Domein/blob/d74a1f6e86f7b6078165b9f1d1277ed21d950763/logische-interface.html) |

Het losse `viewer-iteration.js` blijft voorlopig als klein compatibiliteitsbestand voor oudere gecachte HTML beschikbaar; de actuele vier viewers hebben de service ingebed. De [oude AGM-repository](https://github.com/ivorstenbosch-maker/AGM) is deprecated en alleen bedoeld voor historische herleidbaarheid.
