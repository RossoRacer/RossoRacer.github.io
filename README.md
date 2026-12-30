# GNM Audio Engineering website

Live at https://rossoracer.github.io

## Adding a new plug-in or app

1. Open `products.json` and copy one of the existing entries (the whole block between `{` and `}`).
2. Change the `id` (lower case, no spaces), `name`, `kind` (`"plugin"` or `"app"`), `tagline`, `description`, `platform`, `image` and `repo`.
3. Set `status`:
   - `"soon"`: shows a greyed "Coming soon" button.
   - `"source"`: shows "View on GitHub".
   - `"released"`: shows a Download button that goes to the repo's latest release (`https://github.com/<repo>/releases/latest`). Add `"downloadUrl"` to point somewhere else.
4. Save. The card appears on the front page and a page for it appears at `product.html?p=<id>`. Nothing else needs changing.

A product that needs a hand-made page (like Pōwehi) gets its own folder, for example `mysynth/index.html`, and `"page": "mysynth/"` in its entry.

## Publishing a release of an app

On the app's own GitHub repo: Releases, Draft a new release, create a tag such as `v1.0`, drag in the zipped `.app`, Publish. Then change that product's `status` here to `"released"`.

## Files

- `index.html` front page, `product.html` generic product page, `404.html` not-found page
- `products.json` the list of products (the only file you normally edit)
- `style.css`, `site.js` shared look and behaviour
- `powehi/` the Pōwehi page and its pictures
