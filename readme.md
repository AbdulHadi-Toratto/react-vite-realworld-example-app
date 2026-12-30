# Pipeline Playground !!

A small, self-contained React + Vite app for trying CI/CD pipeline stages. The page has a local SVG illustration and a button that simulates install, test, build, and deploy—no API, external image, or font services required.

## Requirements

- Node.js 20.19+ (Node.js 22+ is also supported)
- npm

## Run locally

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Select **Run demo pipeline** to watch the stages complete.

## Pipeline commands

| Stage | Command | Purpose |
| --- | --- | --- |
| Install | `npm ci` | Install the locked dependencies |
| Test | `npm test` | Run the built-in Node test suite |
| Build | `npm run build` | Create the production app in `dist/` |
| Check | `npm run check` | Run tests and the production build |
| Preview | `npm run preview` | Serve the production build locally |
