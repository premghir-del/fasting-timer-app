# Fasting Timer

A simple, no-nonsense fasting timer. No backend, no accounts — everything is stored in `localStorage`.

## Features (Phase 1)

- Protocol selection: 16:8, 18:6, 20:4, OMAD, or a custom fasting window (12–36h)
- Live fasting timer with a circular progress ring, survives page refresh
- Plain-language fasting stage descriptions based on elapsed time
- Streak tracking (current + longest)
- History list of past fasts

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Data model

All state lives under a single `localStorage` key (`fastingApp.v1`) as a JSON blob with `currentFast`, `history`, and `settings`. See [src/lib/storage.js](src/lib/storage.js).
