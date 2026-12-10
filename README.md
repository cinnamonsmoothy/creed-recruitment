# Creed Recruitment website

Public website source for https://cinnamonsmoothy.github.io/creed-recruitment/.

Pushes to `main` deploy automatically through GitHub Pages.

## Build

Requires Node.js 22 or later:

```sh
npm run build:pages
```

Deployable files are built into `dist-pages/`.

Vacancies load from the public read-only jobs feed configured in `vacancies/jobs-runtime-config.js`. The Google spreadsheet, backend configuration, authentication state and integration history are maintained separately and are not published in this repository.
