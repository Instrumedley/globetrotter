# Globetrotter

Phase 1: chronological playback, year selection, trip cards, speed controls and empty years. No globe or geocoding yet.

## Run locally
Requires Node.js 20+.

```sh
npm install
npm run dev
```
Open http://localhost:3000. The bundled snapshot is from the current sheet, including incomplete years and original spellings. It is personal travel data: review before pushing to a public repository.

## Live Google Sheets
Enable Google Sheets API in a Google Cloud project, create a service account, share the sheet with its email as Viewer, and copy `.env.example` to `.env.local`. Set the sheet ID, tab, service account email and private key. Keep credentials private. Reload the page to fetch current values. Failed reads display the bundled snapshot with a warning. No sheet writes occur.

The parser reads year headers, skips empty cells, reverses trips within each year, sorts years ascending, extracts flags and country names, and preserves destination lines as written. Country-only trips and empty years are supported. No dates or routes are inferred.

## GitHub
Create an empty repository, then run:

```sh
git init
git add .
git commit -m "Initial Globetrotter project"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/globetrotter.git
git push -u origin main
```

Use a private repository if keeping the bundled travel snapshot private. Live credentials must never be committed. A publicly deployed site exposes the travel data it displays.

## Next phase
Add a globe consuming the same Year/Trip model, with coordinates stored separately from source labels.
