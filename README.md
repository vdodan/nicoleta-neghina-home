# nicoleta-neghina-home

The /home-2027 page on nicoletaneghina.com (Squarespace 7.1), kept in git instead of pasted code blocks.

- `src/` is the source: `styles.css`, `block-a.html` (hero → testimoniale), `block-b.html` (programare + Calendly), `main.js` (tangle + line).
- `node build.mjs` bundles it into `dist/nn-home.js` (commit the dist file; jsDelivr serves it).
- Squarespace holds only the mounts in `squarespace/`: block A loads the script, block B is an empty mount.
- Served from `https://cdn.jsdelivr.net/gh/vdodan/nicoleta-neghina-home@main/dist/nn-home.js`.

Ship a change: edit `src/` → `node build.mjs` → check `preview/index.html` → commit + push → purge
`https://purge.jsdelivr.net/gh/vdodan/nicoleta-neghina-home@main/dist/nn-home.js` → hard-reload the page.

Images are her originals on the Squarespace CDN. Client hub: `~/JARVIS/01-fab-squad/clients/nicoleta-neghina/`.
