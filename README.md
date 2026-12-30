# Fünf Timer

Fünf parallele Timer und Routinen mit Sprachansagen, als Offline-Web-App für das iPhone.

**App öffnen:** https://tobi375.github.io/fuenf-timer/

## Installieren

1. Die Adresse in Safari öffnen.
2. Teilen → „Zum Home-Bildschirm“ → „Als Web-App öffnen“ eingeschaltet lassen → Hinzufügen.
3. Die App einmal mit Internet vom Home-Bildschirm aus öffnen. Danach läuft sie auch offline.

## Daten

Alle Timer, Routinen und Einstellungen liegen nur auf dem jeweiligen Gerät. Hier im Repository liegt nur der Programmcode, keine Daten. Eine Kopie der eigenen Daten gibt es in der App unter Ansagen → Daten → „Sicherung kopieren“.

## Dateien

| Datei | Zweck |
| --- | --- |
| `index.html` | die App |
| `sw.js` | speichert die App für die Offline-Nutzung |
| `manifest.json` | Name, Farben und Symbol der App |
| `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` | App-Symbole |

Für ein Update die geänderten Dateien hochladen und in `sw.js` die `VERSION` hochzählen.
