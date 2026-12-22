# blumio.ch – Demo-Website (CMX One)

Demo-Homepage für **blumio.ch**, ein fiktives Blumenatelier. Zeigt, wie Kunden-Websites mit CMX One gebaut und
ausgeliefert werden. Astro (immer statisch) + Tailwind, Inhalte mit Keystatic. Erstellt aus der Vorlage
`deploy/services/git/astro-starter` von CMX One.

## Arbeiten

```bash
npm install
npm run dev     # Vorschau unter http://localhost:4321
npm run cms     # Keystatic unter http://localhost:4321/keystatic (schreibt nach src/content/start.json)
npm run build   # reines HTML in dist/
```

- Texte, Preise, Öffnungszeiten: `src/content/start.json` (oder Keystatic)
- Farben und Schriften: `src/styles/global.css` (`@theme`), Aufbau: `src/pages/index.astro`
- Schriften (Fraunces, Inter Tight) und Fotos liegen im Build, keine externen Anfragen
- Fotos: `src/assets/fotos/` (Unsplash-Lizenz, Quelle je Bild in `src/assets/fotos/QUELLEN.md`); Astro erzeugt AVIF/WebP in mehreren Grössen. Welches Foto wo erscheint, ist in Keystatic wählbar.

## Wo die Website läuft

- **Code:** dieses GitHub-Repo ist die Sicherung. In CMX One heisst das Arbeits-Repo `cmx-websites/blumio.ch` (Forgejo auf blumio).
  Ein Push dort baut die Website und CMX liefert sie auf den Hosting-Server aus (zuerst Stage).
- **Hosting:** externer Hosting-Server (nicht blumio selbst), damit die Website eine Neuinstallation des Testservers überlebt.

## Nach einer Neuinstallation von blumio (CMX One)

1. Hosting-Server wieder einbinden: Server „blumio.ch · Hosting“ mit SSH-Benutzer `cloudmeister` anlegen, Befehl der
   Karte „CMX-Zugang“ auf dem Hosting-Server ausführen, „Prüfen“, dann „Server vorbereiten“ (ohne Kennwort).
2. Instanz Typ Astro mit Domain `blumio.ch` anlegen (legt das Forgejo-Repo neu an) und „Auf Server anlegen“:
   CMX übernimmt die laufende Website unverändert (Regel 87).
3. Code ins neue Forgejo-Repo bringen:
   ```bash
   git remote add forgejo https://git.blumio.ch/cmx-websites/blumio.ch.git   # Adresse aus CMX übernehmen
   git push --force forgejo main
   ```
