# Integrale leesviewer — Sociaal Domein

Deze statische viewer presenteert twee **afzonderlijke gezaghebbende ontwerpbronnen** via een gezamenlijke leesprojectie. De oorspronkelijke modellen worden niet gewijzigd.

- ArchiMate: model.json, overdracht met BO/BN/REQ en negen originele SVG-views.
- AGM 2.0: OpenPlan, Brede Intake, Werk, Inburgering; selectie uit behoeften, registratiearchitectuur, conceptueel en logisch ontwerp. De details en versies verwijzen naar de vastgezette broncommit. Niet ieder bronveld, ontwerpdetail, logisch relatietype of open punt is als zelfstandig record geprojecteerd.
- Eigen namespace per model en type; gelijke namen of IDs impliceren geen semantische identiteit.
- Proefkoppelingen in config.json zijn handmatig geformuleerde hypotheses, geen normatieve mappings of automatische dekkingsanalyse. Afwezigheid van een link is geen bewijs van een lacune.
- Een aantal logische relaties verwijst naar externe of samengestelde typen; niet-resolveerbare eindpunten worden niet als lokale objecttypen geconstrueerd. De bronbestanden blijven leidend. Het project toont nog geen uitgewerkte applicatie- en data-architectuur in ArchiMate.

## Reproduceren

Vereisten: Node.js 20+ en de twee git-repositories met de vastgelegde commits lokaal beschikbaar. Vanuit de publicatierepository:

```sh
node integratie/genereer.mjs ../AI-COMMAND-CENTER ../AGM2.0
node integratie/genereer.mjs ../AI-COMMAND-CENTER ../AGM2.0 --check
```

De generator leest de exacte commitobjecten, controleert de Git-blob-SHA's, en schrijft deterministisch de bestanden in `integratie/data/`. De config bevat beide broncommits, alle ingelezen bronbestanden met Git-blob-ID en de proefkoppelingen. Bij actualisering: beoordeel bronwijzigingen, wijzig de commit- en blob-ID's en herbeoordeel de proefkoppelingen. Open `integraal.html` lokaal of via GitHub Pages. De [actuele compacte registratieviewer](../index.html) is de afzonderlijke, canonieke detailweergave. De integrale viewer blijft een eigen architectuurproduct; historische detailviewers zijn via de Git-historie raadpleegbaar.
