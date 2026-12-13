// Builds every add-on into dist/<id>-<version>.tarnip-addon and writes index.json (the catalog the
// app reads). Run: npm ci && npm run build. Files are served from this repository's main branch.
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync, existsSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { strToU8, zipSync } from "fflate";
import { PACKAGES } from "./src/library/packages.mjs";

const require = createRequire(import.meta.url);
const RAW = "https://raw.githubusercontent.com/sailorshahi/tarnippnp-addons/main/dist/";

const ADDONS = [
  {
    manifest: {
      id: "opencv", name: "OpenCV vision", version: "5.0.0-1", kind: "opencv", minApp: "0.9.0", license: "Apache-2.0",
      homepage: "https://opencv.org",
      description: "OpenCV (WebAssembly). Adds template matching: teach the bottom camera a picture of an odd part (connector, LED, part with markings) and it finds position, angle and which way round.",
    },
    files: () => ({ "opencv.js": readFileSync(require.resolve("@techstark/opencv-js/dist/opencv.js")), "LICENSE.txt": strToU8("OpenCV is licensed under the Apache License 2.0. https://github.com/opencv/opencv/blob/4.x/LICENSE\nBuild: @techstark/opencv-js (Apache-2.0).\n") }),
  },
  {
    manifest: {
      id: "packages-common", name: "Common SMD packages", version: "1.0.0", kind: "library", minApp: "0.9.0", license: "CC0-1.0",
      description: `${PACKAGES.length} more packages for the library: 1210-2512, tantalum A-D, SOD/SMA/SMB/SMC diodes, SOT-23-6, SC-70, SOT-89, DPAK, SOIC-16, TSSOP, MSOP, QFN, LQFP, crystals, electrolytics.`,
    },
    files: () => ({ "packages.json": strToU8(JSON.stringify(PACKAGES, null, 1)) }),
  },
];

if (existsSync("dist")) rmSync("dist", { recursive: true });
mkdirSync("dist");
const index = [];
for (const a of ADDONS) {
  const files = { "addon.json": strToU8(JSON.stringify(a.manifest, null, 2)), ...a.files() };
  const zip = zipSync(files, { level: 9, mtime: new Date("2026-01-01T00:00:00Z") });
  const name = `${a.manifest.id}-${a.manifest.version}.tarnip-addon`;
  writeFileSync(`dist/${name}`, zip);
  const sha256 = createHash("sha256").update(zip).digest("hex");
  index.push({ ...a.manifest, url: RAW + name, sha256, size: zip.length });
  console.log(`${name}  ${(zip.length / 1e6).toFixed(2)} MB  ${sha256}`);
}
writeFileSync("index.json", JSON.stringify({ format: 1, addons: index }, null, 2) + "\n");
