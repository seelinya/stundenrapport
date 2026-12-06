# marc-lustenberger – neue Website

Statische One-Page-Website (HTML/CSS/JS, keine Abhängigkeiten, kein Build).
`index.html` im Browser öffnen oder den Ordner auf ein beliebiges Hosting kopieren.

## Aufbau

Hero · Steckbrief · Über mich · Statement · Mini-Spiel «Schwing gegen Marc» · Erfolge · Kraft/Technik/Kopf · News · Sponsoren · Fanartikel · Kontakt

Das Mini-Spiel steckt in `game.js` (Canvas, keine Abhängigkeiten). Schwierigkeit und Dauer
stehen oben in der Datei (`LEVELS`, `DURATION`, `TAP`).

## Inhalte pflegen

Alles Wiederkehrende steht oben in `main.js`:

- `CONTACT_EMAIL` – Kontaktadresse
- `SPONSORS` – Sponsoren nach Kategorie (Logos in `assets/logos/`, optional mit `url`)
- `PRODUCTS` – Fanartikel mit Preis (`chf`), Grössen und Versandhinweis (Bilder in `assets/img/`)

Das Kontakt- und Bestellformular steckt in `form.js`: Felder je Anliegen, Warenkorb mit
Mengen und T-Shirt-Grössen, Lieferung (Post oder Abholung), Zahlung (TWINT oder Rechnung).
Versandkosten: Abholung gratis, genau 1 T-Shirt CHF 5, sonst CHF 12 (Funktion `shipping`).
Die Website hat kein Backend: Beim Absenden öffnet sich das E-Mail-Programm mit der fertigen
Nachricht an `CONTACT_EMAIL`. Für echten Versand ohne E-Mail-Programm braucht es später einen
Formulardienst beim Hosting.

## Bilder

Die Fotos und Logos in `assets/` sind aus Screenshots von marc-lustenberger.ch
ausgeschnitten und deshalb eher niedrig aufgelöst. Vor dem Livegang durch die
Originaldateien ersetzen (gleiche Dateinamen), vor allem `hero-action.jpg`,
`action-2.jpg`, `action-3.jpg`, die Fanartikel-Bilder und die Sponsorenlogos.

## Quellen der Fakten

marc-lustenberger.ch (Portrait, Sponsoren, Fanartikel, Kontakt), ESV-Schwingerportrait,
schlussgang.ch, SRF Sport, Luzerner Zeitung und Entlebucher Schwingerverband.


## Branding (Moodboard)

- Farben: Blau `#4F6B7F`, Schwarz `#000000`, Sand `#EEEBE4`, Weiss – definiert in `brand.css`
- Schriften: Titel Lato Black / Black Italic, Text Lato Light / Light Italic, Roustel nur selten (Unterschrift)
- Fotos aus dem Moodboard liegen in `assets/img/` (max. 1600 px, nie hochskaliert)
- Paket-Buttons (`data-pack`) füllen das Kontaktformular automatisch vor

## Landing Page `schwingen.html`

«Tauch ein ins Sägemehl»: dunkle Landing Page mit Sägemehlstaub (Canvas), Spotlight, einem Ring,
der beim Scrollen wächst, fünf Kapiteln (Ring, Griff, Plattwurf, Respekt, Kranz) und dem Mini-Spiel.
Verlinkt dezent im Footer der Startseite. Dateien: `schwingen.html`, `schwingen.css`, `schwingen.js`, `game.js`.

## Instagram-Feed

Der Bereich «Neben dem Sägemehl» auf der Startseite zeigt die 10 neuesten Beiträge als Laufband, sobald in
`main.js` die Variable `INSTAGRAM_FEED_URL` gesetzt ist. Einrichtung (einmalig, gratis):
1. Auf behold.so ein Konto erstellen und das Instagram-Konto @marc_lustenberger verbinden.
2. Einen Feed vom Typ «JSON» anlegen und die Feed-URL kopieren (z. B. `https://feeds.behold.so/…`).
3. Die URL in `main.js` bei `INSTAGRAM_FEED_URL` eintragen.
Ohne Feed-URL laufen acht Platzhalter-Bilder durch, die auf das Instagram-Profil verlinken.

## Hero-Video
`assets/video/hero.mp4` ist ein Platzhalter-Clip aus emotionalen Totalen mit fliegendem Sägemehl, leichter Handkamera, Lichtreflex und Filmkorn (S/W, 1280×720, ca. 22 s, ~2 MB). Neu rendern: `node tools/hero-video/record.js` (Bilder und Reihenfolge in `tools/hero-video/render.html`).
Mit echten Videoclips ersetzen: Datei gleich benennen, stumm, ideal 10–20 s, 1280×720, H.264, unter 4 MB.
Das Video wird erst nach dem Laden der Seite geholt; bis dahin ist `jubel.jpg` zu sehen.
