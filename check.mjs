// Sanity checks for the library pack: unique ids, valid patterns, and that common KiCad footprint
// names pick the package we expect.
import { PACKAGES } from "./src/library/packages.mjs";
const BUILTIN = ["0201|0603metric", "0402|1005metric", "(?<!\\d)0603(?!metric)|1608metric", "0805|2012metric", "1206|3216metric", "sot-?23(?!-?[56])", "sot-?23-?5", "soic-?8\\b|sop-?8\\b", "soic-?14", "qfn-?32", "sot-?223"];
let bad = 0;
const ids = new Set();
for (const p of PACKAGES) {
  if (ids.has(p.id)) { console.log("duplicate id", p.id); bad++; }
  ids.add(p.id);
  try { new RegExp(p.match, "i"); } catch (e) { console.log("bad pattern", p.id, e.message); bad++; }
  if (!p.pads.length) { console.log("no pads", p.id); bad++; }
}
const first = (fp) => {
  for (const m of BUILTIN) if (new RegExp(m, "i").test(fp)) return `builtin:${m}`;
  return PACKAGES.find((p) => new RegExp(p.match, "i").test(fp))?.id ?? "none";
};
const want = {
  "R_1210_3225Metric": "lib-1210", "R_2512_6332Metric": "lib-2512", "CP_Tantalum_Case-B_EIA-3528-21_Reflow": "lib-tant-b",
  "D_SOD-123": "lib-sod123", "D_SOD-123F": "lib-sod123f", "D_SOD-323": "lib-sod323", "D_SMA": "lib-sma", "D_SMB": "lib-smb", "D_SMC": "lib-smc",
  "SOT-23-6": "lib-sot23-6", "SOT-323_SC-70": "lib-sot323", "SOT-363_SC-70-6": "lib-sot363", "SOT-89-3": "lib-sot89", "TO-252-2": "lib-dpak",
  "SOIC-16_3.9x9.9mm_P1.27mm": "lib-soic16", "TSSOP-20_4.4x6.5mm_P0.65mm": "lib-tssop20", "TSSOP-8_4.4x3mm_P0.65mm": "lib-tssop8", "MSOP-10_3x3mm_P0.5mm": "lib-msop10",
  "QFN-24-1EP_4x4mm_P0.5mm_EP2.6x2.6mm": "lib-qfn24-4", "LQFP-48_7x7mm_P0.5mm": "lib-lqfp48", "LQFP-64_10x10mm_P0.5mm": "lib-lqfp64",
  "Crystal_SMD_3225-4Pin_3.2x2.5mm": "lib-xtal3225", "CP_Elec_6.3x7.7": "lib-ecap63x77", "CP_Elec_5x5.4": "lib-ecap5x5",
};
for (const [fp, id] of Object.entries(want)) { const got = first(fp); if (got !== id) { console.log(`${fp}: expected ${id}, got ${got}`); bad++; } }
console.log(bad ? `${bad} problem(s)` : `ok: ${PACKAGES.length} packages, ${Object.keys(want).length} footprint names`);
process.exit(bad ? 1 : 0);
