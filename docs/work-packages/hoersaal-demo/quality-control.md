# Arbeitspaket Quality Control

**QA implementiert die Gegner-KI für Grunt und Drone.** Setzt beide als Computer-Controller um, die der gemeinsamen Simulation Eingaben liefern. Der Grunt nähert sich dem Avatar und greift bei Kontakt an. Die Drone hält Abstand und greift nach den im Gameplay-Intent festgelegten Regeln für Distanz, Sicht und Deckung an. Verwendet die Werte aus dem Enemy-Record.

Schreibt automatisierte Tests für die Controller und führt die gemeinsame Browserabnahme durch. Prüft dabei auch Tastatur, Maus und Waffenwechsel. Ordnet Steuerung und Waffenwechsel den Gates `controls` und `weapons` zu. Gleicht die Erwähnung von Gegner-Drops im Gate `weapons` mit der aktuellen Kistenregel in WEAPON-CHOICE ab. Die Prüfung des Gegnercodes übernimmt eine Person, die ihn nicht geschrieben hat, mit frischer, lesender Reviewer-Sitzung.

## AIM-v7-Referenzen

- `tenure.gameplay#Record:Enemy[grunt]` und `tenure.gameplay#Record:Enemy[drone]` für Verhalten und Werte. [Gameplay-Intent](../../../aim/tenure/gameplay/tenure.gameplay.aim)
- `tenure#Requirements[ACTOR-CONTROL]`, `tenure#Requirements[SHARED-RULES]` und `tenure#Requirements[TEST-MODE]` für Controller und Prüfumgebung. [Root-Intent](../../../aim/tenure/tenure.aim)
- `tenure.verification#Requirements[REPEATABLE]`, `tenure.verification#Record:QualityGate[controls]` und `tenure.verification#Record:QualityGate[weapons]` für die Testfälle. [Verification-Intent](../../../aim/tenure/verification/tenure.verification.aim)
- AIM v7.0 §11 für den Wechsel zwischen Realizer und einer unabhängigen Reviewer-Sitzung. [Spezifikation](../../../aim/specs/spec.md)

## Abnahmekriterien

- Ein automatisierter Grunt-Test zeigt Annäherung, Kontaktangriff und den im Enemy-Record festgelegten Angriffstakt.
- Automatisierte Drone-Tests zeigen die festgelegte Reaktion auf Distanz und Deckung und den im Enemy-Record festgelegten Angriffstakt.
- Der Wiederholungstest dokumentiert bei identischem Startzustand, Seed und Verlauf der Spielereingaben dieselben Gegneraktionen und denselben Endzustand.
- Ein Prüflauf im Browser belegt die gemeinsame Demoabnahme. Der Nachweis nennt Version, Digest, Seed, reproduzierbare Schritte und erwartetes sowie beobachtetes Ergebnis. Der unabhängige Review des Gegnercodes ist verlinkt.

[Gemeinsame Abnahme](README.md#gemeinsame-abnahme)
