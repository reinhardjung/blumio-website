import { config, fields, singleton } from '@keystatic/core';

// Fotos liegen in src/assets/fotos/ (Quelle und Lizenz: src/assets/fotos/QUELLEN.md); hier nur die Auswahl
const FOTOS = ['hero', 'saisonstrauss', 'abo', 'hochzeit', 'firmen', 'atelier', 'markt', 'pfingstrosen', 'tulpen', 'eustoma', 'trockenblumen', 'rosen', 'eimer', 'pfingstrosen-vase', 'arrangement'];
const foto = (label: string) => fields.select({ label, options: FOTOS.map((f) => ({ label: f, value: f })), defaultValue: FOTOS[1]! });

// Lokal: Keystatic schreibt in src/content/, danach committen und pushen → CI baut, CMX liefert aus.
export default config({
  storage: { kind: 'local' },
  ui: { brand: { name: 'Blumio' } },
  singletons: {
    start: singleton({
      label: 'Startseite',
      path: 'src/content/start',
      format: { data: 'json' },
      schema: {
        kicker: fields.text({ label: 'Überzeile' }),
        title: fields.text({ label: 'Titel' }),
        lead: fields.text({ label: 'Einleitung', multiline: true }),
        cta: fields.text({ label: 'Knopf-Text' }),
        ctaHref: fields.text({ label: 'Knopf-Ziel', defaultValue: '#sortiment' }),
        cta2: fields.text({ label: 'Zweiter Knopf' }),
        cta2Href: fields.text({ label: 'Zweiter Knopf – Ziel', defaultValue: '#abo' }),
        intro: fields.text({ label: 'Leitsatz unter dem Kopfbild', multiline: true }),
        moodTitle: fields.text({ label: 'Text im grossen Stimmungsbild' }),
        galleryTitle: fields.text({ label: 'Galerie – Titel' }),
        gallery: fields.array(foto('Foto'), { label: 'Galerie', itemLabel: (p) => p.value }),
        season: fields.array(fields.text({ label: 'Blume' }), { label: 'Gerade in Saison', itemLabel: (p) => p.value }),
        offers: fields.array(
          fields.object({ title: fields.text({ label: 'Titel' }), text: fields.text({ label: 'Text', multiline: true }), price: fields.text({ label: 'Preis' }), image: foto('Foto') }),
          { label: 'Sortiment', itemLabel: (p) => p.fields.title.value },
        ),
        plans: fields.array(
          fields.object({ name: fields.text({ label: 'Name' }), price: fields.text({ label: 'Preis (CHF)' }), text: fields.text({ label: 'Text' }), featured: fields.checkbox({ label: 'Hervorheben' }) }),
          { label: 'Abo-Grössen', itemLabel: (p) => p.fields.name.value },
        ),
        planNote: fields.text({ label: 'Hinweis zu den Abos' }),
        aboutTitle: fields.text({ label: 'Atelier – Titel' }),
        about: fields.text({ label: 'Atelier – Text', multiline: true }),
        facts: fields.array(fields.object({ value: fields.text({ label: 'Zahl' }), label: fields.text({ label: 'Beschriftung' }) }), { label: 'Zahlen', itemLabel: (p) => p.fields.label.value }),
        address: fields.text({ label: 'Adresse' }),
        phone: fields.text({ label: 'Telefon' }),
        email: fields.text({ label: 'E-Mail' }),
        hours: fields.array(fields.text({ label: 'Zeile' }), { label: 'Öffnungszeiten', itemLabel: (p) => p.value }),
        demoNote: fields.text({ label: 'Hinweis in der Fusszeile', multiline: true }),
      },
    }),
  },
});
