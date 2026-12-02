# Arbeitspaket Development

Baut die spielbare Hörsaal-Szene im Browser. Bindet die Tastatur und den Mauszeiger an den mit Architect vereinbarten Controller an. Implementiert Schüsse, Treffer und die Anzeige der aktiven Waffe. Verwendet die bestehende Regel für Aufnahme und Wechsel mit E und Q. Bindet zunächst einen Test-Controller und anschließend die Gegner-Controller aus QA an.

Prüft die vorhandene Avatarbewegung auf Wiederverwendung. Übernehmt die Teile, die zum aktuellen Gameplay-Intent passen. [Development-PR #8](https://github.com/nemicko/the-art-of-tenure/pull/8)

## AIM-v7-Referenzen

- `tenure.gameplay#Requirements[MOVE-AIM-FIRE]`, `tenure.gameplay#Requirements[TARGETS]`, `tenure.gameplay#Requirements[HIT-RULE]` und `tenure.gameplay#Requirements[HIT-FEEDBACK]` für Steuerung, Schuss und Trefferanzeige. [Gameplay-Intent](../../../aim/tenure/gameplay/tenure.gameplay.aim)
- `tenure.gameplay#Requirements[WEAPON-CHOICE]`, `tenure.gameplay#Requirements[HUD]` und `tenure.gameplay#Requirements[VIEW-SWITCH]` für Waffen, Anzeige und Ansichten. [Gameplay-Intent](../../../aim/tenure/gameplay/tenure.gameplay.aim)
- `tenure#Requirements[SHARED-RULES]` und `tenure#Requirements[ACTOR-CONTROL]` für die Integration der Controller. [Root-Intent](../../../aim/tenure/tenure.aim)

## Abnahmekriterien

- Im Hörsaal bewegt die Tastatur den Avatar. Der Mauszeiger bestimmt den Zielpunkt und Linksklick feuert. Ein Schuss endet an der ersten gültigen Kollision. Ein Treffer löst sichtbares Feedback und die passende Änderung der Gesundheitsanzeige aus.
- Der Avatar startet mit dem Rotstift. **E** nimmt die zweite Waffe an der Kiste auf. **Q** schaltet zwischen den beiden Waffen um. Die Anzeige markiert die aktive Waffe und die Schüsse verwenden die Werte der jeweils aktiven Waffe aus dem Record.
- Der Wechsel zwischen Isometrie und flacher Ansicht erhält Position, Gesundheit und Waffenstand. Die QA-Controller laufen im integrierten Browserstand über denselben Simulationsvertrag wie der Avatar.

[Gemeinsame Abnahme](README.md#gemeinsame-abnahme)
