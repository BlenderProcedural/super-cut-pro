# Super Cut Pro — product page

This repository holds only the description page of **Super Cut Pro**, a video editing add-on for Blender 5.2 and 5.3. It does not contain the add-on.

Live page: https://blenderprocedural.github.io/super-cut-pro/

## Embedding

The store description shows the page in an iframe:

```html
<iframe src="https://blenderprocedural.github.io/super-cut-pro/?v=1"
        width="100%" height="11830" style="border:0;display:block;width:100%"
        loading="lazy" title="Super Cut Pro"></iframe>
```

Raise the `?v=` number when the page changes: GitHub Pages caches files for about ten minutes.

Inside a frame (or with `?embed=1`) the page is laid out 832 px wide and zoomed to the frame width, so its height is
always 832 : 11830 and the iframe's `aspect-ratio` fits it at any column width; the frame never scrolls.
The tour and the tutorial are YouTube players (4OSHbTrtmmU, H3dCdCc5zK0); the chapter list reloads the tutorial at
its start time.

Inside a frame, `assets/embed.js` opens links in a new tab and posts `{type: "super-cut-pro-height", height}` to the parent page, so a host that listens can size the frame.

## Contents

- `index.html`, `assets/` — the page, its style and scripts (`loops.js` plays the silent loops when they come into view)
- `media/` — silent loops and the promo film, with poster frames
- `images/store/` — the store's featured and gallery images

© BlenderProcedural. All rights reserved.
