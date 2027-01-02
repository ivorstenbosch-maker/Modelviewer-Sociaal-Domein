# Modelviewer Sociaal Domein

**[Open de Modelviewer Sociaal Domein](https://ivorstenbosch-maker.github.io/Modelviewer-Sociaal-Domein/domein.html#home)** — de enige primaire ingang voor het raadplegen en beoordelen van de registratieontwerpen in samenhang. De hoofdingang van GitHub Pages verwijst hiernaar.

De domeinviewer toont het centrale begrippenkader, behoeften, registraties, afhankelijkheden, diagrammen, objecttypen, attributen, logische relaties, operaties en API-contracten. Filter op bronperspectief of open details via de viewerselector en de bronverwijzingen. De catalogus harmoniseert bronontwerpen niet automatisch.

## Actieve publicatie en noodzakelijke bestanden

| Bestand | Functie |
| --- | --- |
| `domein.html` | Primaire domeinviewer, inclusief [centraal begrippenkader](https://ivorstenbosch-maker.github.io/Modelviewer-Sociaal-Domein/domein.html#begrippen) |
| `openplan.html`, `brede-intake.html`, `werk.html`, `inburgering.html` | Detailweergaven: noodzakelijk voor de registratieontwerpselector, detailverwijzingen, diagrammen en feedbackcontext |
| `methodeviewer.html` | AGM 2.0-methodiek, gelinkt vanuit de viewers en hun feedbackcontext |
| `openplan-uitwerking.html` | Zelfstandige detailweergave van het uitgewerkte voorstel voor het configureerbare deel van OpenPlan (noodzaak, conceptueel en logisch); geen onderdeel van de domeinsamenstelling of de registratieontwerpselector |
| `index.html` | Doorverwijzing van de hoofd-URL naar `domein.html#home` |

De vijf registratie- en domeinprojecties bevatten hun eigen UI en brongegevens. Er zijn geen aparte lokale integratie-assets meer nodig.

## Basis en bronverantwoordelijkheid

De [generieke doelarchitectuur voor Raadplegen, Integreren en Itereren](https://github.com/ivorstenbosch-maker/AGM2.0/blob/main/activiteiten/Subtooling/DOELARCHITECTUUR.md) wordt centraal onderhouden in AGM2.0. De vier registratieprojecties zijn brongebonden publicaties van de ontwerpen in [ArchitectuurSociaalDomein](https://github.com/ivorstenbosch-maker/ArchitectuurSociaalDomein). De [AGM-viewergenerator en het viewercontract](https://github.com/ivorstenbosch-maker/AGM2.0/blob/main/activiteiten/Subtooling/modelviewer/VIEWERCONTRACT.md) beheren de generieke presentatielaag. Deze repository is geen tweede ontwerpbron.

- **Home:** scope, registratiebeschrijvingen en bronversies. Doel, informatieverantwoordelijkheid, conceptuele inhoud, afbakening en open vraagstukken staan in een vaste leesvolgorde; Situering toont dezelfde broninhoud. Op de primaire domeinhomepage staat de functionele samenhang centraal.
- **Raadplegen:** een alleen-lezen projectie van ontwerpgegevens (conceptuele GET), geen live registratie-API.
- **Itereren:** de feedbackmodus gebruikt lokale opslag gedeeld tussen de domeinviewer en de vier detailviewers. Exporteer één JSON-bestand (`modelviewer.iteratie`, schema 2) met broncontext, methode, scope en identificatie. Geen automatische bronmutaties, geen persoonsgegevens; het proefwachtwoord is een UI-schakelaar, geen authenticatie. Feedback op eerdere bouwversies blijft exporteerbaar.

Genereer de methodeviewer in AGM2.0 met `node activiteiten/Subtooling/modelviewer/genereer-methode.mjs`, controleer met `--check` en publiceer de exacte gegenereerde HTML. Bewerk de gegenereerde HTML niet handmatig.

## Vervallen publicaties (deprecated)

Sinds 2 januari 2027 is `integraal.html` geen zelfstandige viewer meer. De URL verwijst door naar de domeinviewer. De eigen integratiegenerator, configuratie, UI, dataprojecties en SVG's zijn uit de actuele publicatie verwijderd. De oude businessarchitectuurprojectie had een afwijkende historische bronbasis; haar gegevens en proefkoppelingen zijn niet automatisch opgenomen of geharmoniseerd in de domeinviewer. De [volledige laatste versie vóór uitfasering](https://github.com/ivorstenbosch-maker/Modelviewer-Sociaal-Domein/tree/b3549d09cbed720e2535573cc7575472b7c4aca7) blijft in Git raadpleegbaar.

De overige oude URL's zijn uitsluitend kleine compatibiliteitsdoorverwijzingen, geen actieve parallelle producten:
- `begrippen.html` → `domein.html#begrippen`
- `brede-intake-compact.html`, `werk-compact.html`, `inburgering-compact.html` → bijbehorende registratieontwerpweergave (bestaande fragmenten blijven behouden)
- `planviewer-compact-proef.html` → OpenPlan (bestaand fragment blijft behouden)
- `planviewer-compact.html`, `evaluatieviewer.html`, `logische-interface.html` → OpenPlan Home (historische fragmenten worden niet vertaald)

De oudere zelfstandige proefprojecties zijn bewaard in de [vastgelegde publicatie vóór de eerdere opschoning](https://github.com/ivorstenbosch-maker/Modelviewer-Sociaal-Domein/tree/d74a1f6e86f7b6078165b9f1d1277ed21d950763). Het losse compatibiliteitsbestand `viewer-iteration.js` en de publieke map `proefviewer/` zijn al vervallen. De [oude AGM-repository](https://github.com/ivorstenbosch-maker/AGM) is deprecated en alleen bedoeld voor historische herleidbaarheid.

## Herkomst en regeneratie

De vier projectconfiguraties genereren de oorspronkelijke basisprojecties. De actuele publicatie is de daaropvolgende generieke compositie, die de centrale semantiek combineert met de bestaande ontwerpselecties en het domeinperspectief. Zie de [compositieconfiguratie](https://github.com/ivorstenbosch-maker/ArchitectuurSociaalDomein/tree/main/Registratieontwerpen/publicatie) en de [generieke compositieservice](https://github.com/ivorstenbosch-maker/AGM2.0/blob/main/activiteiten/Subtooling/modelviewer/compose_viewers.py). Genereer de basisprojecties vanuit een checkout van ArchitectuurSociaalDomein met een naastgelegen AGM2.0-checkout:

```sh
python3 ../AGM2.0/activiteiten/Subtooling/modelviewer/genereer-compact.py --config "<projectconfiguratie>"
```

| Publicatie | Gezaghebbende projectconfiguratie |
| --- | --- |
| `openplan.html` | [OpenPlan](https://github.com/ivorstenbosch-maker/ArchitectuurSociaalDomein/blob/main/Registratieontwerpen/OpenPlan/publicatie/modelviewer-compact-proef.json) |
| `brede-intake.html` | [Brede Intake](https://github.com/ivorstenbosch-maker/ArchitectuurSociaalDomein/blob/main/Registratieontwerpen/Profiel/Brede%20Intake/publicatie/modelviewer-compact.json) |
| `werk.html` | [Werk](https://github.com/ivorstenbosch-maker/ArchitectuurSociaalDomein/blob/main/Registratieontwerpen/Profiel/Werk/publicatie/modelviewer-compact.json) |
| `inburgering.html` | [Inburgering](https://github.com/ivorstenbosch-maker/ArchitectuurSociaalDomein/blob/main/Registratieontwerpen/Profiel/Inburgering/publicatie/modelviewer-compact.json) |
| `openplan-uitwerking.html` | [OpenPlan-uitwerking](https://github.com/ivorstenbosch-maker/ArchitectuurSociaalDomein/blob/main/Registratieontwerpen/OpenPlan/publicatie/modelviewer-compact-uitwerking.json) |

De oude naam van de OpenPlan-configuratie blijft geldig als generatoraanroep. De [private OpenPlan-bronmap](https://github.com/ivorstenbosch-maker/ArchitectuurSociaalDomein/tree/main/Registratieontwerpen/OpenPlan/publicatie/proefviewer) bevat het effectieve specificatieprofiel, de projectpresentatie en bronvergrendeling; dit is geen tweede publieke viewer. De [historische bevroren projectie](https://github.com/ivorstenbosch-maker/Modelviewer-Sociaal-Domein/tree/46b8374cffdca6152cc50830d2de173e6f8ec417/proefviewer) blijft beschikbaar voor audit. Afgeleide HTML-projecties zijn geen ontwerpbronnen. Gebruik `--check` bij generatie met de vastgelegde bron en bouwomgeving. De bronstatus en itembeoordelingen blijven afzonderlijk herkenbaar; status van uitvoerproducten volgt uit de geconfigureerde bronnen.

`openplan-uitwerking.html` is een zelfstandige detailweergave met het viewercontract `markdown-leesindex-1.0`. Het voorstel voor het configureerbare deel van OpenPlan is geen registratieontwerp met een 0.45-bronprojectie, maar drie Markdown-laagbestanden (noodzaak, conceptueel, logisch) met een gegenereerde [leesindex](https://github.com/ivorstenbosch-maker/ArchitectuurSociaalDomein/blob/main/Registratieontwerpen/OpenPlan/uitwerking/configureerbaar-deel/leesindex.json). De viewer toont de voorstelrijen met hun regelverwijzing naar de vastgelegde tabellen en de drie Mermaid-diagrammen, en verwijst vanuit de modelselector naar `domein.html` en `openplan.html`. Het voorstel neemt niet deel aan `compositie.json` en is geen ontwerpbron; de voorgestelde configuratie blijft expliciet open (voorstel ter beoordeling).

De samengestelde publicatie is reproduceerbaar met de vastgelegde originele HTML-bronprojecties en de compositieconfiguratie. De ontwerpbroncommits worden bij wijziging afzonderlijk vastgelegd; de betekenisinformatie heeft haar eigen actuele broncommit. De bron-ID en bronversie van elk feedbackdetail blijven herleidbaar. De oude integrale architectuurviewer wordt niet meer gegenereerd of gepubliceerd vanuit deze repository.
