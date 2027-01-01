# Modelviewer Sociaal Domein

**[Open de actuele modelviewer](https://ivorstenbosch-maker.github.io/Modelviewer-Sociaal-Domein/)** — generieke compacte registratieviewer volgens AGM 2.0. De hoofdingang opent OpenPlan; met de ontwerpselector wissel je tussen de vier registratieontwerpen.

| Registratieontwerp | Actuele Home |
| --- | --- |
| OpenPlan | [OpenPlan](https://ivorstenbosch-maker.github.io/Modelviewer-Sociaal-Domein/openplan.html#home) |
| Brede Intake | [Brede Intake](https://ivorstenbosch-maker.github.io/Modelviewer-Sociaal-Domein/brede-intake.html#home) |
| Werk | [Werk](https://ivorstenbosch-maker.github.io/Modelviewer-Sociaal-Domein/werk.html#home) |
| Inburgering | [Inburgering](https://ivorstenbosch-maker.github.io/Modelviewer-Sociaal-Domein/inburgering.html#home) |

## Basis en bronverantwoordelijkheid

Deze publicatie is de eerste toepassing van de [generieke doelarchitectuur voor Raadplegen, Integreren en Itereren](https://github.com/ivorstenbosch-maker/AGM2.0/blob/main/activiteiten/Subtooling/DOELARCHITECTUUR.md) (AGM-bron, toegang vereist). VTB is de tweede toepassing; de integratieservice is generiek. OpenZaak-iteratie is de baselinegedreven proef. De doelarchitectuur wordt centraal onderhouden in AGM2.0, niet in deze publicatierepository.

De vier compacte HTML-viewers zijn gegenereerde, brongebonden publicaties van de ontwerpen in [ArchitectuurSociaalDomein](https://github.com/ivorstenbosch-maker/ArchitectuurSociaalDomein). De [AGM 2.0-viewergenerator en het viewercontract](https://github.com/ivorstenbosch-maker/AGM2.0/blob/main/activiteiten/Subtooling/modelviewer/VIEWERCONTRACT.md) beheren de ene generieke presentatielaag. Deze publicatierepository is geen tweede ontwerpbron. De vier actieve bestanden hebben gelijkwaardige canonieke namen (`openplan.html`, `brede-intake.html`, `werk.html`, `inburgering.html`). De oude actieve adressen verwijzen met behoud van URL-fragment naar hun opvolger, zodat ook bestaande feedbackcontexten bereikbaar blijven.

- **Home:** de methode, scope, registratiebeschrijvingen en bronversie van het gekozen ontwerp.
- **Raadplegen:** een alleen-lezen projectie van ontwerpgegevens (conceptuele GET), geen live registratie-API.
- **Itereren:** ontgrendel de feedbackmodus met het eerder afgesproken proefwachtwoord. Feedback wordt lokaal gedeeld tussen de vier registratieviewers en de Begrippenviewer in dezelfde browser en publicatiemap. Exporteren levert één JSON-bestand (`modelviewer.iteratie`, schema 2) met per feedbackpunt de broncontext, methode, scope en identificatie. Geen automatische bronmutaties, geen persoonsgegevens; het wachtwoord is een UI-schakelaar, geen authenticatie.

## Afzonderlijke producten

- [Begrippenviewer Sociaal Domein](https://ivorstenbosch-maker.github.io/Modelviewer-Sociaal-Domein/begrippen.html#home) — het volledige centrale begrippenkader, 134 begrippen, betekenisrelaties en afzonderlijke getypeerde voorstellen. Dezelfde compacte UI en iteratieservice; bronconfiguratie in [ArchitectuurSociaalDomein](https://github.com/ivorstenbosch-maker/ArchitectuurSociaalDomein/tree/main/Registratieontwerpen/Begrippenmodel/publicatie). De vier registratieviewers houden hun gepinde selecties.

- [AGM 2.0-methodeviewer](https://ivorstenbosch-maker.github.io/Modelviewer-Sociaal-Domein/methodeviewer.html) — afgeleide leesweergave van de centrale AGM-bronnen in dezelfde vormgeving als de registratieviewers, rechtstreeks bereikbaar vanuit Home. Genereer in AGM2.0 met `node activiteiten/Subtooling/modelviewer/genereer-methode.mjs`, controleer met `--check` en publiceer de exacte gegenereerde HTML in deze repository. Bewerk de gepubliceerde HTML niet handmatig.
- [Integrale architectuurviewer](https://ivorstenbosch-maker.github.io/Modelviewer-Sociaal-Domein/integraal.html) — apart architectuurproduct (businessarchitectuur en registratieoverstijgende samenhang), met [eigen bronmanifest en generator](integratie/README.md). De detailregistratieviewers zijn de canonieke AGM-weergave; de integrale viewer is geen tweede registratieontwerp.

## Historische publicaties

De grote, oudere detailviewers zijn uit de actieve publicatie gehaald. Hun inhoud is volledig aanwezig in de [vastgelegde publicatie vóór opschoning](https://github.com/ivorstenbosch-maker/Modelviewer-Sociaal-Domein/tree/d74a1f6e86f7b6078165b9f1d1277ed21d950763); de oude URL's geven een korte doorverwijzing in plaats van een 404. Historische hashes worden niet automatisch vertaald naar nieuwe modelelementen.

| Historische publicatie | Vastgelegde HTML |
| --- | --- |
| Oude startviewer | [index.html](https://github.com/ivorstenbosch-maker/Modelviewer-Sociaal-Domein/blob/d74a1f6e86f7b6078165b9f1d1277ed21d950763/index.html) |
| Oude Planviewer | [planviewer-compact.html](https://github.com/ivorstenbosch-maker/Modelviewer-Sociaal-Domein/blob/d74a1f6e86f7b6078165b9f1d1277ed21d950763/planviewer-compact.html) |
| Afzonderlijke Evaluatieviewer | [evaluatieviewer.html](https://github.com/ivorstenbosch-maker/Modelviewer-Sociaal-Domein/blob/d74a1f6e86f7b6078165b9f1d1277ed21d950763/evaluatieviewer.html) |
| Oude logische leesinterface | [logische-interface.html](https://github.com/ivorstenbosch-maker/Modelviewer-Sociaal-Domein/blob/d74a1f6e86f7b6078165b9f1d1277ed21d950763/logische-interface.html) |

Het losse compatibiliteitsbestand `viewer-iteration.js` en de openbare documentatiemap `proefviewer/` zijn vervallen. Alle vier actuele viewers hebben de iteratieservice ingebed; ververs een eventueel nog gecachte oude pagina. De [oude AGM-repository](https://github.com/ivorstenbosch-maker/AGM) is deprecated en alleen bedoeld voor historische herleidbaarheid.


## Herkomst en regeneratie

De definitieve openbare bestandsnamen komen uit de vier projectconfiguraties; de broncommit, bronvergrendeling en ontwerpselectie zijn onveranderd. Genereer vanuit een checkout van ArchitectuurSociaalDomein met een naastgelegen AGM2.0-checkout:

```sh
python3 ../AGM2.0/activiteiten/Subtooling/modelviewer/genereer-compact.py --config "<projectconfiguratie>"
```

| Publicatie | Gezaghebbende projectconfiguratie |
| --- | --- |
| `openplan.html` | [OpenPlan](https://github.com/ivorstenbosch-maker/ArchitectuurSociaalDomein/blob/main/Registratieontwerpen/OpenPlan/publicatie/modelviewer-compact-proef.json) |
| `brede-intake.html` | [Brede Intake](https://github.com/ivorstenbosch-maker/ArchitectuurSociaalDomein/blob/main/Registratieontwerpen/Profiel/Brede%20Intake/publicatie/modelviewer-compact.json) |
| `werk.html` | [Werk](https://github.com/ivorstenbosch-maker/ArchitectuurSociaalDomein/blob/main/Registratieontwerpen/Profiel/Werk/publicatie/modelviewer-compact.json) |
| `inburgering.html` | [Inburgering](https://github.com/ivorstenbosch-maker/ArchitectuurSociaalDomein/blob/main/Registratieontwerpen/Profiel/Inburgering/publicatie/modelviewer-compact.json) |

De oude naam van de OpenPlan-configuratie blijft geldig als generatoraanroep. De [private OpenPlan-bronmap](https://github.com/ivorstenbosch-maker/ArchitectuurSociaalDomein/tree/main/Registratieontwerpen/OpenPlan/publicatie/proefviewer) bevat het effectieve specificatieprofiel, de projectpresentatie en bronvergrendeling; dit is geen tweede publieke viewer. De [historische bevroren projectie](https://github.com/ivorstenbosch-maker/Modelviewer-Sociaal-Domein/tree/46b8374cffdca6152cc50830d2de173e6f8ec417/proefviewer) blijft beschikbaar voor audit. Afgeleide HTML-projecties zijn geen ontwerpbronnen. Gebruik `--check` bij generatie met de vastgelegde bron en bouwomgeving. De bronstatus en itembeoordelingen blijven afzonderlijk herkenbaar; status van uitvoerproducten volgt uit de geconfigureerde bronnen.

Deze naamswijziging heeft uitsluitend titel, publicatieroutes en bijbehorende presentatie-/configuratiehashes aangepast; de gegevensprojecties zijn inhoudelijk gelijk. De oorspronkelijke bouwmetadata is herkenbaar en wordt bij volledige regeneratie vernieuwd.
