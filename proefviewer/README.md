# Proefviewer — projectie en configuratie

De compacte viewer presenteert de bevroren, versievaste projectie van het OpenPlan-ontwerp. De oorspronkelijke ontwerpbronnen blijven gezaghebbend. De modelviewer bestaat uit één presentatiecomponent met Voorbereiding, Logische uitwerking en Implementatie, een modelselectie in de vaste bovenbalk, één schermvullende modelwerkruimte en horizontale specificatieprofieltabs.

| Bestand | Rol |
| --- | --- |
| `projectie.json` | Ongewijzigde bevroren projectie: negen categorieën, zeventien Mermaid-diagrammen, effectieve specificaties, beoordelingen en bronmanifestatie. |
| `proefviewer.json` | Verwijzingen naar de bestanden voor generatie en uitvoer. |
| `presentatie.json` | Publicatiekopie van de projectspecifieke presentatieconfiguratie. |
| `begripkoppelingen.json` | Publicatiekopie van de expliciete bronketen objecttype → informatieconcept → begrip, vastgelegd bij broncommit en hashes. |

De gezaghebbende [projectpresentatie](https://github.com/ivorstenbosch-maker/ArchitectuurSociaalDomein/tree/3296208b77bfd47a4487c513e3b782f26f202def/Registratieontwerpen/OpenPlan/publicatie/proefviewer) en de [AGM-presentatiestandaard en generator](https://github.com/ivorstenbosch-maker/AGM2.0/tree/2a5784a0461d75b63714a4fe937b334294861a40/activiteiten/Subtooling/modelviewer) zijn gescheiden. Algemene methodische inleidingen, menunamen en specificatieprofielteksten staan in `presentatiestandaard.json`, niet in de template. OpenPlan is het enige beschikbare registratieontwerp; later kunnen URL's naar andere gepubliceerde registratieontwerpen in de configuratie worden toegevoegd.

De bevroren projectie is gebaseerd op ontwerpbroncommit `fced35f804a5a995ea27aea7bdeda0d72d9da44f`. Bestands-SHA-256 `fccec8c1b3d933e234a6114e1943d2097a6af618026e7e8fb6faa35222d0133b`. De elf ontbrekende objecttypedefinities worden via bestaande expliciete begripkoppelingen gepresenteerd zonder aanvullende verantwoordingstekst. Bronrecords, Mermaid, specificaties en beoordelingsrecords blijven ongewijzigd.

## Regenereren

Gebruik de versie van AGM in bovenstaande link:

```sh
python3 activiteiten/Subtooling/modelviewer/genereer-proefviewer.py --config "<pad>/proefviewer/proefviewer.json"
python3 activiteiten/Subtooling/modelviewer/genereer-proefviewer.py --config "<pad>/proefviewer/proefviewer.json" --check
```

De generator draait met de Python-standaardbibliotheek. Gebruik dezelfde bouwomgeving voor byte-identieke HTML. De rechtstreekse YAML/Mermaid-publicatieroute en technische consolidatie volgen apart; deze UI-release verandert de ontwerpbronnen niet.
