# MOTORA

MOTORA storefront frontend with an interactive online 3D motorcycle showroom.

## Run / publish

Upload the contents of this folder to the root of the GitHub Pages repository. Open `index.html` locally or publish the folder through GitHub Pages.

## 3D showroom

The section `#showroom3d` uses Google Model Viewer and three Mint GLB motorcycle models. Visitors can select a model, rotate it with mouse/touch and zoom. Model and poster URLs are online; see `ASSET-SOURCES.md` for licenses, sources and runtime dependencies.

## Project files

- `index.html` — page structure and metadata
- `motora.css` — existing styles plus the responsive 3D showroom
- `motora.js` — existing storefront behavior and content
- `motora-3d.js` — 3D model selector and loading fallback
- `header.mp4` — supplied hero video
- `sitemap.xml` and Google verification file — supplied SEO files

## Important notes

- Online image/model/CDN availability depends on the visitor's network and cannot be guaranteed in every region.
- The uploaded archive did not include the PHP/API backend referenced by parts of the existing frontend. This is a frontend/GitHub Pages package, not a complete PHP/MySQL deployment.
- Existing product names, prices and specifications in the supplied frontend remain sample storefront content and should be verified before presenting them as real inventory.
