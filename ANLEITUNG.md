# Atemschutz-App FFW Bettingen – Einrichtung

Die App besteht aus diesen 5 Dateien:
`index.html`, `sw.js`, `manifest.webmanifest`, `icon-192.png`, `icon-512.png`

## Sofort testen (nur PC)
ZIP-Datei zuerst **entpacken** (Rechtsklick → „Alle extrahieren“), dann Doppelklick auf `index.html`. Die App öffnet sich im Browser und speichert auf diesem PC.
Der Dropbox-Abgleich funktioniert so noch nicht, dafür braucht die App eine Internetadresse (Schritt 1).

## Schritt 1: App online stellen (GitHub Pages, kostenlos)
1. Auf https://github.com ein kostenloses Konto anlegen (am besten mit der Feuerwehr-E-Mail).
2. Oben rechts „+“ → „New repository“. Name: `atemschutz`. Sichtbarkeit: **Public**. „Create repository“.
3. Auf der neuen Seite „uploading an existing file“ anklicken, die 5 Dateien hineinziehen, unten „Commit changes“.
4. „Settings“ → links „Pages“ → bei „Branch“ `main` und `/ (root)` wählen → „Save“.
5. Nach 1–2 Minuten ist die App erreichbar unter:
   `https://DEIN-GITHUB-NAME.github.io/atemschutz/`

Hinweis: „Public“ heißt nur, dass der Programmcode öffentlich ist. Die Daten der Geräteträger liegen **nicht** bei GitHub, sondern auf den Geräten bzw. in der Dropbox.

Updates: Neue Version der Dateien genauso hochladen (gleiche Namen), dann werden sie ersetzt.

## Schritt 2: Dropbox-Schlüssel anlegen (einmalig, nur eine Person)
1. Auf https://www.dropbox.com/developers/apps anmelden → „App erstellen“.
2. „Bereichsbezogener Zugriff“ → **„Vollständige Dropbox“** (nicht „App-Ordner“, sonst hätte jeder einen eigenen Ordner) → Name z. B. `Atemschutz-FFW-Bettingen` → „App erstellen“.
3. Reiter „Berechtigungen“: Haken bei `files.metadata.read`, `files.content.read`, `files.content.write` → unten „Senden“.
4. Reiter „Einstellungen“:
   - „Nutzer während der Entwicklung“ → **„Weitere Nutzer aktivieren“**, damit sich auch die anderen mit ihrem eigenen Konto anmelden können.
   - Bei „Umleitungs-URIs“ eintragen (jeweils „Hinzufügen“):
     `https://ding3ns.github.io/Atemschutz/` und `https://ding3ns.github.io/Atemschutz/index.html`
   - „Öffentliche Clients zulassen (Implicit Grant & PKCE)“ → **Zulassen**.
   - Den „App-Schlüssel“ kopieren und an alle Nutzer weitergeben. Das „App-Geheimnis“ wird nicht gebraucht.

## Schritt 3: Geräte verbinden (jeder auf jedem Gerät einmal)
1. `https://ding3ns.github.io/Atemschutz/` öffnen.
2. „Mehr“ → „Dropbox-Abgleich“ → App-Schlüssel einfügen → „Mit Dropbox verbinden“.
3. Mit dem **eigenen** Dropbox-Konto anmelden und „Zulassen“ tippen.
4. Den **gemeinsamen Feuerwehr-Ordner** auswählen (alle denselben!) → „Diesen Ordner verwenden“.
   Die App legt dort den Unterordner `Atemschutz` mit der Datei `atemschutz-daten.json` an.
   Wer später dazukommt, öffnet diesen Unterordner `Atemschutz` und bestätigt ihn.
5. Oben rechts steht danach „Dropbox: aktuell“.

Die App liest und schreibt nur diese eine Datei. Ohne Netz arbeitet sie normal weiter und gleicht ab, sobald wieder Internet da ist.
Änderungen von mehreren Personen werden zusammengeführt, es geht nichts verloren.

## Als App auf den Startbildschirm
- **Android (Chrome):** Menü ⋮ → „App installieren“ bzw. „Zum Startbildschirm hinzufügen“.
- **iPhone (Safari):** Teilen-Symbol → „Zum Home-Bildschirm“.

## Drucken
„Pass“ → Träger (oder alle) und Jahr wählen → „Drucken / PDF“.
Im Druckdialog „Als PDF speichern“ wählen, um eine Sammel-PDF zu erhalten. Format: A4 quer.

## Regeln der Ampel
- Untersuchung: gültig bis zum eingetragenen Monat (Vorschlag 36 Monate, ab 50 Jahren am Untersuchungstag 12 Monate)
- Unterweisung, Belastungsübung (nur „erfüllt“), Einsatz oder Übung unter Atemschutz: jeweils 12 Monate
- Alle Fristen gelten bis zum Monatsende. Gelb = läuft in diesem oder im nächsten Monat ab.
