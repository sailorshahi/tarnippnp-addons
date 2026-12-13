# TarnipPnP add-ons

Optional feature packs for [TarnipPnP](https://github.com/sailorshahi/pnp-console), the machine software for a hobby SMT
pick-and-place. The app's **Add-ons** tab reads [index.json](index.json) and installs what you choose. An add-on is a zip
(`.tarnip-addon`) with an `addon.json` at the top. It holds only data, JavaScript and WebAssembly, no native programs.
The app checks each download against the SHA-256 in the index before it installs it.

| Add-on | Kind | What it adds |
| --- | --- | --- |
| OpenCV vision | Vision engine | OpenCV (WebAssembly) for template matching: teach the bottom camera a picture of an odd part. |
| Common SMD packages | Library pack | 42 more packages (chips to 2512, tantalum, diodes, SC-70, SOT-89, DPAK, TSSOP, MSOP, QFN, LQFP, crystals, electrolytics). |

## Offline install

Download a file from [dist/](dist) and use **Add-ons → Install from file** in the app.

## Building

```
npm ci
node check.mjs     # library pack sanity checks
npm run build      # dist/*.tarnip-addon + index.json
```

Bump an add-on's `version` in `build.mjs` when its contents change; the app offers the update.

## addon.json

```json
{ "id": "opencv", "name": "OpenCV vision", "version": "5.0.0-1", "kind": "opencv", "minApp": "0.9.0", "description": "..." }
```

`kind` is one of `opencv`, `library` (`packages.json`: a list of packages), `ml-runtime`, `model`, `firmware`.

## Licences

OpenCV: Apache License 2.0 (build from `@techstark/opencv-js`). Package data: CC0.
