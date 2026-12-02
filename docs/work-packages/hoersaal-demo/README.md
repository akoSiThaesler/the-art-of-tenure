# Arbeitspakete für die Hörsaal-Demo

In dieser Runde entsteht ein testbarer Browserprototyp im Hörsaal. Der Avatar lässt sich mit Tastatur und Maus steuern, kann zwischen zwei Waffen wechseln und trifft auf Grunts und Drones mit eigenem Verhalten. **Development** baut Steuerung, Waffen und Integration. **Quality Control (QA)** implementiert die Gegner-KI und erstellt die reproduzierbaren Prüfungen.

Für die Demo verwendet ihr Hörsaal, Raum 2 aus `tenure.gameplay#Record:RoomPlan[2]`, eine bestehende Kartenvariante und einen festen Seed. Startwaffe ist der Rotstift. Die zweite Waffe kommt aus der Kiste und wird von Game Design aus dem Waffen-Record ausgewählt. [Gameplay-Intent](../../../aim/tenure/gameplay/tenure.gameplay.aim) · [Raumvarianten](../../../design/rooms/rooms.json)

## Arbeitspakete je Rolle

| Rolle | Liefert |
| --- | --- |
| [Game Design](game-design.md) | Festgelegte Testszene, Waffenwahl und beobachtbare Gegnerregeln |
| [Architect](architect.md) | Gemeinsame Schnittstelle für Controller, Simulation und Darstellung |
| [Development](development.md) | Spielbaren Browserstand mit Steuerung, Waffenwechsel und eingebundenen Gegnern |
| [Quality Control](quality-control.md) | Grunt- und Drone-Controller, automatisierte Tests und Demo-Nachweis |
| [Deployment](deployment.md) | Startbaren, versionierten Test-Build mit Image-Digest und Übergabe an QA |

## Gemeinsame Abnahme

Alle Schritte beziehen sich auf denselben Build und dieselbe Hörsaal-Testszene.

1. **Starten.** Eine Person öffnet den Build über die dokumentierte Test-URL oder startet das angegebene Container-Image. Build-Version, Image-Digest und Seed stehen im Nachweis. Spiel und `/version.json` zeigen dieselbe Version.
2. **Steuern und treffen.** Die Person bewegt den Avatar mit WASD oder den Pfeiltasten, zielt mit der Maus und feuert per Linksklick. Ein Schuss in die Deckung endet dort. Ein Treffer auf einen Gegner löst sichtbares Feedback und eine Änderung seiner Gesundheitsanzeige aus.
3. **Waffe wechseln.** Der Avatar startet mit dem Rotstift, nimmt die zweite Waffe per **E** aus der Kiste auf und wechselt mit **Q** zwischen beiden. Die Anzeige markiert jeweils die aktive Waffe. Nach dem Wechsel zur anderen Ansicht sind Position, Gesundheit und aktive Waffe aus demselben Simulationsstand sichtbar.
4. **Gegnerverhalten zeigen.** Ein Grunt nähert sich dem Avatar und greift bei Kontakt an. Die Drone hält Abstand und feuert nach der im Gameplay-Intent festgelegten Regel. Der Browserlauf zeigt beides, die automatisierten Tests belegen auch den Angriffstakt.
5. **Wiederholen.** QA führt den automatisierten Test mit demselben Seed und derselben Folge von Spielereingaben erneut aus. Gegneraktionen und Endzustand stimmen überein. Eine Person, die den Gegnercode nicht geschrieben hat, prüft das Verhalten im frischen, lesenden Reviewer-Modus.

Der Nachweis gilt für die Hörsaal-Demo. Die reguläre Releasefreigabe folgt den Build- und Candidate-Gates aus [tenure.verification](../../../aim/tenure/verification/tenure.verification.aim).

## Übergabe zwischen den Rollen

Game Design und Architect halten die Testszene und die Schnittstelle früh fest. Development beginnt mit einem einfachen Test-Controller. QA verwendet denselben Vertrag für die Gegner. Deployment bereitet den Testlauf parallel vor.

Haltet je Rolle im Pull Request oder in der Übergabe die betroffenen AIM-Adressen, den Commit oder Build, den Start- oder Testbefehl und das beobachtete Ergebnis fest. Offene Entscheidungen erhalten die zuständige Rolle. Spielregeln und Werte werden im zuständigen Intent festgelegt. [Arbeitsregeln](../../../AGENTS.md)
