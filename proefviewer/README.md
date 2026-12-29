# Compacte modelviewer OpenPlan — directe bronpublicatie

De viewer wordt met één generieke AGM-service opgebouwd uit de gezaghebbende 0.45-projectbronnen (YAML, effectieve specificaties en structurele Mermaid-diagrammen). Deze map bevat geen actieve kopieën van de projectie, projectconfiguratie of begripsmapping meer.

- [Bronconfiguratie OpenPlan](https://github.com/ivorstenbosch-maker/ArchitectuurSociaalDomein/blob/601e772603ae740cfddd87952d4b851302f5018d/Registratieontwerpen/OpenPlan/publicatie/modelviewer-compact-proef.json)
- [Projectpresentatie en bronvergrendeling](https://github.com/ivorstenbosch-maker/ArchitectuurSociaalDomein/tree/601e772603ae740cfddd87952d4b851302f5018d/Registratieontwerpen/OpenPlan/publicatie/proefviewer)
- [AGM-service en afhankelijkheden](https://github.com/ivorstenbosch-maker/AGM2.0/blob/4dfc9a24dbb94dc23d398d91241989e23adefe3a/activiteiten/Subtooling/modelviewer/VIEWERCONTRACT.md)
- [Gegenereerde viewer](../planviewer-compact-proef.html)

Regenereer met `genereer-compact.py --config <modelviewer-compact-proef.json>` vanuit de hierboven gelinkte AGM-versie. De HTML werkt zelfstandig. De historische bevroren projectie en oude config blijven [via de vorige publicatiecommit](https://github.com/ivorstenbosch-maker/Modelviewer-Sociaal-Domein/tree/46b8374cffdca6152cc50830d2de173e6f8ec417/proefviewer) beschikbaar voor audit. De bronstatus komt uit het oorspronkelijke manifest, de itembeoordelingen worden afzonderlijk bewaard en gepresenteerd.

De drie nieuwe outputplaatsen voor API, MIM en Sparx Enterprise Architect zijn voorlopig placeholders. Conceptuele samenhang wordt inline uitgeklapt en de schermvullende werkruimte is alleen voor Modellen.
