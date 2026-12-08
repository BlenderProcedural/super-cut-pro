# Cutroom Pro — product page

This repository holds only the description page of **Cutroom Pro**, a video editing add-on for Blender 5.2 and 5.3. It does not contain the add-on.

Live page: https://blenderprocedural.github.io/cutroom-pro/

## Embedding

The store description shows the page in an iframe. The page is about 11,830 px tall at the store's 832 px column:

```html
<iframe src="https://blenderprocedural.github.io/cutroom-pro/?v=1"
        width="100%" height="11840" style="border:0;display:block;width:100%"
        loading="lazy" title="Cutroom Pro"></iframe>
```

Raise the `?v=` number when the page changes: GitHub Pages caches files for about ten minutes.

Inside a frame, `assets/embed.js` opens links in a new tab and posts `{type: "cutroom-pro-height", height}` to the parent page, so a host that listens can size the frame.

## Contents

- `index.html`, `assets/` — the page, its style and scripts (`loops.js` plays the silent loops when they come into view)
- `media/` — silent loops, the promo film and the tutorial, with poster frames
- `images/store/` — the store's featured and gallery images

© BlenderProcedural. All rights reserved.
