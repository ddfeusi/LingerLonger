# Linger Longer – Prototyp

Klickbare Demo-App für die Jungfrau Region. Eine einzige `index.html`, gehostet über GitHub Pages.

## Struktur
- `app.jsx` – die gesamte App (hier Änderungen machen)
- `entry.jsx` – Einstiegspunkt für den Build
- `makehtml.js` – bettet das Bundle in die finale `index.html` ein
- `index.html` – der fertige Build (wird von GitHub Pages ausgeliefert)

## Änderungen machen (z. B. via Claude Code)
1. `app.jsx` bearbeiten
2. `npm install` (nur beim ersten Mal)
3. `npm run build` → erzeugt neue `index.html`
4. Committen & pushen → GitHub Pages deployt automatisch (~1 Min.)

Wichtig: `index.html` nie direkt bearbeiten, sie wird beim Build überschrieben.
