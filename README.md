# Hydration Horizon

Hydration Horizon is a small, dependency-free dashboard for reviewing daily drinks, water intake, and caffeine. It ships with realistic sample data, runs entirely in the browser, and keeps the code approachable for incremental improvements.

## Run locally

```bash
npm start
```

Open `http://localhost:4173`. No install step is required.

## Check the project

```bash
npm run check
```

The check command runs the Node test suite and syntax-checks the browser and server modules.

## Project structure

- `index.html` contains the dashboard landmarks and stat-card shell.
- `app.mjs` renders the sample log and summary.
- `lib.mjs` contains pure calculation and formatting helpers.
- `styles.css` defines the responsive dashboard design.
- `server.mjs` provides a minimal local static server.
- `test/dashboard.test.mjs` covers the core calculations.

The sample data is local and illustrative; this project is not medical advice.
