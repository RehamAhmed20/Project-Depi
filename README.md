# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.


## Run the project

Open two terminals in the project folder:

```bash
npm run server
```

```bash
npm run dev
```

The React app runs on Vite and the JSON Server API runs at `http://localhost:3001`.

## Member 4 - Favorites & Map

- Favorites are stored in the `favorites` collection in `db.json`.
- Each favorite record contains `userId` and `placeId`.
- `/favorites` is available to logged-in users.
- `/map` displays approved places that have valid latitude and longitude values.
- Map markers use React Leaflet and OpenStreetMap.
