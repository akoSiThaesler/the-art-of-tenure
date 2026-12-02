# Arbeitspaket Deployment

Stellt den integrierten Stand als versioniertes Container-Image bereit. Führt den Build und die vorhandenen Smoke-Checks aus. Gebt QA die Test-URL oder einen vollständigen Startbefehl mit Image-Digest. Liefert den festgelegten Seed und den Einstieg in die Hörsaal-Demo zusammen mit der Versionsinformation aus.

Bei Einsatz des AIM-Testmodus startet ihr dieselbe Image-Version mit der vorgesehenen Konfiguration in der Testumgebung. Die öffentliche Spielumgebung verwendet die reguläre Konfiguration gemäß TEST-MODE.

## AIM-v7-Referenzen

- `tenure.release#Requirements[RELEASE-ID]`, `tenure.release#Requirements[TESTED-BUILD]` und `tenure.release#Requirements[SAME-BUILD]` für Nachvollziehbarkeit und Übergabe des Images. [Release-Intent](../../../aim/tenure/release/tenure.release.aim)
- `tenure.verification#Record:QualityGate[image-contract]` und `tenure.verification#Requirements[VERSION-CASE]` für Smoke-Check und Versionsvergleich. [Verification-Intent](../../../aim/tenure/verification/tenure.verification.aim)
- `tenure#Requirements[TEST-MODE]` für den Start in der Testumgebung. [Root-Intent](../../../aim/tenure/tenure.aim)

## Abnahmekriterien

- Der Build ist an Commit, Versionskennung und Image-Digest gebunden. Die automatisierten Tests und Smoke-Checks sind beim Build verlinkt.
- Eine andere Gruppe kann das übergebene Image mit den dokumentierten Schritten starten und die Hörsaal-Szene mit dem angegebenen Seed öffnen.
- `/version.json` und der Spielbildschirm zeigen dieselbe Versionskennung wie der Build-Nachweis. QA kann seinen Demo-Nachweis eindeutig demselben Image zuordnen.

[Gemeinsame Abnahme](README.md#gemeinsame-abnahme)
