# Autohaus Ostbevern – Statische Website

Vollständig statische Website (Vanilla HTML/CSS/JS) – ohne Build-Step, ohne Framework, ohne Abhängigkeiten.

## Struktur
```
.
├── index.html         # Startseite
├── impressum.html     # Impressum
├── datenschutz.html   # Datenschutzerklärung
├── style.css          # Alle Styles
├── script.js          # Interaktionen (Formular, Animationen)
└── assets/            # Bilder
    ├── hero-bg.jpg
    ├── parts.jpg
    ├── service-repair.jpg
    ├── tires.jpg
    ├── towing.jpg
    └── transporter.jpg
```

## Lokal testen
Einfach `index.html` im Browser öffnen – oder einen Mini-Webserver starten:
```bash
python3 -m http.server 8000
```

## Deployment

### GitHub Pages
1. Repository erstellen, alle Dateien hochladen
2. Settings → Pages → Source: `main` Branch, Root
3. Fertig!

### Vercel
1. Repository mit Vercel verbinden
2. Framework Preset: **Other** (Static Site)
3. Deploy – keine Konfiguration nötig

### Netlify
Drag & Drop des Ordners auf netlify.com/drop

## Hinweise
- Das Kontaktformular nutzt einen `mailto:`-Link (öffnet Mail-Programm). Für serverseitiges Senden z.B. Formspree, Web3Forms oder Netlify Forms einbinden.
- Alle Assets sind lokal – keine externen CDN-Abhängigkeiten.
- Alle Links sind relativ.
