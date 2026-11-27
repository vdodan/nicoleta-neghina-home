# nicoleta-neghina-home

The /home-2027 page on nicoletaneghina.com (Squarespace 7.1), kept in git instead of pasted code blocks.

- `src/` is the source: `styles.css`, `block-a.html` (hero → testimoniale), `block-b.html` (programare + Calendly), `main.js` (tangle + line).
- `node build.mjs` bundles it into `dist/nn-home.js` (commit the dist file; jsDelivr serves it).
- Squarespace holds only the mounts in `squarespace/`: block A loads the script, block B is an empty mount.
- Served from jsDelivr pinned to a commit: `https://cdn.jsdelivr.net/gh/vdodan/nicoleta-neghina-home@<sha>/dist/nn-home.js`.
  `@main` is not used: jsDelivr kept serving a stale build for hours after purges, and browsers cache it for 7 days.

Ship a change: edit `src/` → `node build.mjs` → check `preview/` → `node release.mjs "message"` → paste the printed
block A snippet into the first code block on /home-2027 (Squarespace's editor auto-closes `<div>`: type the div, jump to
the end, then type the script; read the editor back before saving).

Images are her originals on the Squarespace CDN. Client hub: `~/JARVIS/01-fab-squad/clients/nicoleta-neghina/`.

## Gotcha: overlays on Squarespace

`main#page` is z-index 9 and the fixed header z-index 10. The page-wide thread overlay is an absolute SVG inserted as the first child of `<body>` at z-index 10: it paints over the content, and the header (same z, later in the DOM) stays on top. Her theme also makes `blockquote footer` a flex row, so our footers set `display:block` explicitly.
