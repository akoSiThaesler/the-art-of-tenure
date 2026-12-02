# Arbeitspaket Game Design

Legt die Hörsaal-Testszene fest. Wählt eine vorhandene Kartenvariante, die Kiste mit der zweiten Waffe aus dem Waffen-Record und eine zum Bedrohungsbudget passende Gegnerbelegung mit Grunt und Drone. Vereinbart den festen Seed mit Architect und QA.

Klärt die beobachtbaren Regeln für die Gegner. Für die Drone legt ihr fest, was Abstand halten bedeutet und wie Sichtlinie und Deckung ihr Verhalten beeinflussen. Ergänzt fehlende Regeln oder Werte im Gameplay-Intent. Gebt für beide Gegnertypen ein Beispiel, das QA direkt als Testfall verwenden kann.

## AIM-v7-Referenzen

- `tenure.gameplay#Record:RoomPlan[2]` und `tenure.gameplay#Requirements[ROOM-MAPS]` für den Hörsaal und die Kartenvariante. [Gameplay-Intent](../../../aim/tenure/gameplay/tenure.gameplay.aim)
- `tenure.gameplay#Record:Weapon` und `tenure.gameplay#Requirements[WEAPON-CHOICE]` für Rotstift, Kiste und zweite Waffe. [Gameplay-Intent](../../../aim/tenure/gameplay/tenure.gameplay.aim)
- `tenure.gameplay#Record:Enemy[grunt]` und `tenure.gameplay#Record:Enemy[drone]` für das jeweilige Gegnerverhalten. [Gameplay-Intent](../../../aim/tenure/gameplay/tenure.gameplay.aim)

## Abnahmekriterien

- Die Übergabe nennt Kartenvariante, Seed, zweite Waffe, Position der Kiste und Gegnerbelegung. Development und QA können daraus denselben Teststart herstellen.
- Für Grunt und Drone gibt es je eine beschriebene Ausgangssituation und ein erwartetes, beobachtbares Verhalten. Bei der Drone sind auch die Erwartungen vor und hinter Deckung geklärt. Alle verwendeten Regeln und Spielwerte stehen im Gameplay-Intent.
- Die Testszene erlaubt, die zweite Waffe aufzunehmen und beide Gegnerarten in einem Durchlauf zu beobachten.

[Gemeinsame Abnahme](README.md#gemeinsame-abnahme)
