# Haus-Organisation

Einfache Webapp für Hausaufgaben und Putzplan. Keine Server, keine Cloud. Alle Daten bleiben im Browser (localStorage).

## Dateien (alle in dasselbe Repository hochladen)

| Datei | Wofür |
|---|---|
| `index.html` | die ganze App |
| `manifest.webmanifest` | App-Name und Farben für den Home-Bildschirm |
| `sw.js` | Offline-Modus (legt die App im Cache ab) |
| `icon-180.png`, `icon-192.png`, `icon-512.png` | App-Symbol |
| `README.md` | diese Anleitung |

## Veröffentlichen mit GitHub Pages

1. Auf [github.com](https://github.com) anmelden und oben rechts **+ → New repository** wählen.
2. Name vergeben (z. B. `haus-organisation`). Sichtbarkeit **Public** wählen (bei kostenlosen Konten nötig für Pages). **Create repository**.
3. Im neuen Repository auf **uploading an existing file** klicken und **alle Dateien aus der Tabelle** hineinziehen. Unten **Commit changes**.
4. Oben auf **Settings → Pages** gehen.
5. Unter **Build and deployment → Source** „Deploy from a branch“ wählen. Bei **Branch** `main` und Ordner `/ (root)` auswählen, dann **Save**.
6. Nach 1–2 Minuten erscheint oben die Adresse: `https://DEIN-NAME.github.io/haus-organisation/`.

Hinweis: Die Seite ist dann öffentlich erreichbar, deine Daten aber nicht – die liegen nur auf deinem Gerät.

## Auf dem iPhone als App ablegen

1. Die Adresse in **Safari** öffnen.
2. Teilen-Symbol (Quadrat mit Pfeil) → **Zum Home-Bildschirm**.
3. Mit **Hinzufügen** bestätigen. Die App startet nun im Vollbild mit eigenem Symbol.

## Offline-Modus

Nach dem ersten Öffnen über die https-Adresse speichert der Browser die App. Danach startet sie auch ohne Internet. (Lokal per Doppelklick auf die Datei funktioniert der Offline-Modus nicht, die App selbst aber schon.)

## Die App später ändern

1. Geänderte Dateien im Repository ersetzen (oder erneut hochladen).
2. In `sw.js` die Zahl bei `const CACHE = "haus-v1"` erhöhen (z. B. `haus-v2`), sonst zeigt der Browser womöglich weiter die alte Version.
3. Die App auf dem iPhone ein- bis zweimal komplett schließen und neu öffnen. Gespeicherte Daten bleiben erhalten.

## Wichtig zu den Daten

- Die Daten gehören zu genau dieser Adresse und diesem Browser. Die App auf dem Home-Bildschirm und Safari können getrennte Speicher haben – nimm daher nach dem Anlegen eine **Sicherung** (Reiter „Sicherung“ → Exportieren) und lies sie bei Bedarf über „Importieren“ in die App ein.
- Löschst du Safari-Verlaufsdaten/Website-Daten, sind die Daten weg. Die App erinnert dich oben, wenn die letzte Sicherung zu lange her ist.
