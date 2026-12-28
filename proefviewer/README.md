# Proefviewer — projectie en configuratie

Deze map bevat de invoer waarmee `planviewer-compact-proef.html` in deze repository reproduceerbaar is. De pagina is de compacte Planviewer als proefmigratie: dezelfde indeling en leesroute, maar gevuld uit een bevroren projectie in plaats van rechtstreeks uit de ontwerpbronnen.

## Bestanden

| Bestand | Rol |
| --- | --- |
| `projectie.json` | Bevroren projectie van de viewer: negen categorieën met records (naam, tekst, bron, bronpad, SHA-256), zeventien diagrammen met hun Mermaid-bron, de kern, het specificatieprofiel, de beoordelingen en de bronmanifestatie. 4.036.020 bytes, bestands-SHA-256 `FCCEC8C1B3D933E234A6114E1943D2097A6AF618026E7E8FB6FAA35222D0133B`, canonieke payload-SHA-256 `2c5c1dc7e5c3dcd1298413e1424fdeb43a9ff69a4ca006a1f99f4c96f543a336`. |
| `proefviewer.json` | Casusconfiguratie: de projectie, het uitvoerpad `../planviewer-compact-proef.html`, de afleidingsregel `definities.objecttypenUitBegrippen` en de volledige presentatie (startpagina, koppen, introteksten, navigatie, labels en de vaste teksten van de diensten). |

De presentatie hoort bij deze casus en staat daarom hier, niet in de generator of de template.

## Herkomst

De projectie is een bevriezing van de weergave zoals gepubliceerd in commit `0c78fd6` van deze repository. De inhoud komt uit `Registratieontwerpen/OpenPlan/toetsing/proefmigratie-0.45.0` van `ivorstenbosch-maker/ArchitectuurSociaalDomein` op broncommit `fced35f804a5a995ea27aea7bdeda0d72d9da44f`; elk record houdt zijn eigen bronpad en SHA-256 en de projectie bevat de volledige bronmanifestatie met verwijzingen naar die commit. De status in de projectie is `proefmigratie — geaccepteerd`.

## Regenereren

De generator staat in AGM 2.0: `activiteiten/Subtooling/modelviewer/genereer-proefviewer.py`, met `proefviewer.template.html` ernaast. Voer vanuit een checkout van AGM 2.0 uit, met dit pad als configuratie:

```sh
python3 activiteiten/Subtooling/modelviewer/genereer-proefviewer.py --config "<pad>/proefviewer/proefviewer.json"
python3 activiteiten/Subtooling/modelviewer/genereer-proefviewer.py --config "<pad>/proefviewer/proefviewer.json" --check
```

Onder Windows met `py -3` in plaats van `python3`. De generator werkt met de Python-standaardbibliotheek; een Node.js-omgeving is niet nodig. `--check` schrijft niets en meldt of de gepubliceerde HTML nog overeenkomt. De uitvoer is deterministisch: twee generaties leveren dezelfde bytes en dus dezelfde SHA-256.

De generator neemt de projectie ongewijzigd over, vult lege objecttypedefinities aan uit het gelijknamige begrip in `begrippen.yaml` (elf objecttypen in deze projectie; de vijf objecttypen met een eigen definitie blijven ongemoeid) en legt in het `bouw`-blok de canonieke SHA-256 van de onbewerkte projectie vast. De aangevulde records krijgen `definitiebron`; de viewer toont die notitie onder de definitie. De presentatie wordt vooraf aan de projectie getoetst: een onbekende pagina, categorie of diagram is een generatiefout.

## Open punt

De teksten in de projectie en de presentatie zijn overgenomen uit de bestaande publicatie en zijn daar niet op zinsbouw herzien. Tien van de zeventien lopende teksten in de presentatie bevatten een puntkomma-keten en zouden de AGM-zinsbouwregel niet halen. De generator herschrijft die teksten niet en toetst ze niet, omdat ze geen ontwerpbron zijn; herschrijven is een inhoudelijke stap in de ontwerp-repository, waarna een nieuwe projectie volgt. Net als bij de 0.45-kandidaatweergave is de zinsbouwcontrole hier geen publicatieblokkade: het doel is juist om de bestaande tekst te beoordelen. Deze weergave accepteert die tekst niet.

## Beperking

De projectie wordt niet uit YAML afgeleid. Zolang `ivorstenbosch-maker/ArchitectuurSociaalDomein` niet lokaal beschikbaar is, is de reproduceerbaarheid beperkt tot dit artefact: dezelfde projectie en configuratie geven dezelfde HTML. Bij een nieuwe bronversie hoort een nieuwe projectie uit de ontwerp-repository, waarna de bestands- en payload-SHA-256 in deze README worden bijgewerkt.
