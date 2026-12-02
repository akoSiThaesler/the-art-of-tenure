# Arbeitspaket Architect

Definiert mit Development und QA den Controller-Vertrag. Legt anhand eines Beispiels fest, welchen Simulationszustand ein Controller pro Schritt liest und welche Eingaben er liefert, etwa Bewegung, Zielpunkt und Angriff. Beschreibt, wie die gemeinsame Simulation Treffer, Zeit und Zufall verarbeitet und wie beide Ansichten zwischen Bildschirm- und Raumkoordinaten umrechnen.

Vereinbart mit QA einen reproduzierbaren Einstieg in die Hörsaal-Szene. Falls ihr den AIM-Testmodus für die Demo nutzt, verwendet dessen Startkonfiguration. Ein lokaler Testaufbau kann die Szene ebenfalls mit dem gleichen Seed und Startzustand bereitstellen.

## AIM-v7-Referenzen

- `tenure#Requirements[SHARED-RULES]` und `tenure#Requirements[ACTOR-CONTROL]` für den Vertrag und die gemeinsame Simulation. [Root-Intent](../../../aim/tenure/tenure.aim)
- `tenure#Requirements[RANDOM-FROM-SEED]` und `tenure#Requirements[TEST-MODE]` für reproduzierbare Prüfläufe. [Root-Intent](../../../aim/tenure/tenure.aim)
- `tenure.gameplay#Requirements[VIEW-SWITCH]` für zwei Ansichten desselben Zustands. [Gameplay-Intent](../../../aim/tenure/gameplay/tenure.gameplay.aim)

## Abnahmekriterien

- Development kann einen einfachen Test-Controller anbinden. QA kann einen Gegner-Controller mit derselben Schnittstelle ausführen. Beide Beispiele nennen lesbaren Zustand und abgegebene Eingaben für einen konkreten Schritt.
- Zwei bildschirmlose Läufe mit demselben Build, Seed, Startzustand und denselben Controller-Eingaben liefern denselben prüfbaren Zustand.
- Der Vertrag zeigt an einem Zielpunkt, wie beide Ansichten auf dieselbe Position im Raum abbilden. Die Simulationsschritte verwenden feste Zeitschritte.

[Gemeinsame Abnahme](README.md#gemeinsame-abnahme)
