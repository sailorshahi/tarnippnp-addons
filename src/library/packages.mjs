// Common SMD packages for TarnipPnP's package library (library pack add-on).
// Sizes are typical datasheet values; check a part's own datasheet for unusual makers.
// Pads are as seen from below (the bottom camera), mm, footprint 0°, pin 1 first.

const chip = (len, wid, padL) => { const x = len / 2 - padL / 2; return [{ x: -x, y: 0, w: padL, h: wid }, { x, y: 0, w: padL, h: wid }]; };
const dual = (n, pitch, span, padL, padW) => {
  const per = n / 2, out = [];
  for (let i = 0; i < per; i++) out.push({ x: +((i - (per - 1) / 2) * pitch).toFixed(3), y: -span / 2, w: padW, h: padL });
  for (let i = 0; i < per; i++) out.push({ x: +(((per - 1) / 2 - i) * pitch).toFixed(3), y: span / 2, w: padW, h: padL });
  return out;
};
const quad = (per, pitch, size, padL, padW, ep = 0) => {
  const out = [], e = +(size / 2 - padL / 2).toFixed(3);
  for (let i = 0; i < per; i++) {
    const t = +((i - (per - 1) / 2) * pitch).toFixed(3);
    out.push({ x: -e, y: -t, w: padL, h: padW }, { x: t, y: -e, w: padW, h: padL }, { x: e, y: t, w: padL, h: padW }, { x: -t, y: e, w: padW, h: padL });
  }
  if (ep > 0) out.push({ x: 0, y: 0, w: ep, h: ep });
  return out;
};
const P = (id, name, match, l, w, height, vision, pads, speed = 100) => ({ id: `lib-${id}`, name, match, body: { l, w }, height, vision, pads, tip: "", speed });

export const PACKAGES = [
  // Chips not in the built-in set
  P("1210", "1210", "1210|3225metric(?!.*crystal)", 3.2, 2.5, 0.9, "body", chip(3.2, 2.5, 0.5)),
  P("1812", "1812", "1812|4532metric", 4.5, 3.2, 1.2, "body", chip(4.5, 3.2, 0.6), 80),
  P("2010", "2010", "2010|5025metric", 5.0, 2.5, 0.6, "body", chip(5.0, 2.5, 0.6)),
  P("2512", "2512", "2512|6332metric", 6.3, 3.2, 0.6, "body", chip(6.3, 3.2, 0.7), 80),
  // Tantalum (EIA case)
  P("tant-a", "Tantalum A (3216-18)", "cp_tantalum_case-a|tantal.*3216|case-?a_", 3.2, 1.6, 1.6, "body", chip(3.2, 1.2, 0.8)),
  P("tant-b", "Tantalum B (3528-21)", "cp_tantalum_case-b|tantal.*3528|case-?b_", 3.5, 2.8, 1.9, "body", chip(3.5, 2.2, 0.8)),
  P("tant-c", "Tantalum C (6032-28)", "cp_tantalum_case-c|tantal.*6032|case-?c_", 6.0, 3.2, 2.5, "body", chip(6.0, 2.2, 1.3), 80),
  P("tant-d", "Tantalum D (7343-31)", "cp_tantalum_case-d|tantal.*7343|case-?d_", 7.3, 4.3, 2.8, "body", chip(7.3, 2.4, 1.3), 70),
  // Diodes
  P("sod123", "SOD-123", "sod-?123(?!f)", 2.7, 1.6, 1.1, "body", chip(3.7, 0.6, 0.6)),
  P("sod123f", "SOD-123F", "sod-?123f", 2.7, 1.6, 1.0, "body", chip(3.7, 0.9, 0.7)),
  P("sod323", "SOD-323", "sod-?323", 1.7, 1.3, 1.0, "body", chip(2.5, 0.35, 0.4)),
  P("sod523", "SOD-523", "sod-?523", 1.2, 0.8, 0.6, "body", chip(1.6, 0.3, 0.3)),
  P("minimelf", "MiniMELF (SOD-80)", "minimelf|sod-?80", 3.5, 1.5, 1.5, "body", chip(3.5, 1.4, 0.4)),
  P("sma", "SMA (DO-214AC)", "\\bd_sma\\b|do-?214ac|(?<![a-z])sma(?![a-z])", 4.3, 2.6, 2.2, "body", chip(5.0, 1.5, 1.2), 80),
  P("smb", "SMB (DO-214AA)", "\\bd_smb\\b|do-?214aa", 4.3, 3.6, 2.3, "body", chip(5.4, 2.0, 1.4), 80),
  P("smc", "SMC (DO-214AB)", "\\bd_smc\\b|do-?214ab", 6.9, 5.9, 2.3, "body", chip(7.9, 3.0, 1.5), 70),
  // Small transistors
  P("sot23-6", "SOT-23-6", "sot-?23-?6", 2.9, 2.8, 1.1, "pads", dual(6, 0.95, 2.6, 0.55, 0.4)),
  P("sot323", "SOT-323 (SC-70)", "sot-?323|sc-?70(?!-)", 2.0, 2.1, 1.0, "pads", [{ x: -0.65, y: -0.85, w: 0.3, h: 0.45 }, { x: 0.65, y: -0.85, w: 0.3, h: 0.45 }, { x: 0, y: 0.85, w: 0.3, h: 0.45 }]),
  P("sot363", "SOT-363 (SC-70-6)", "sot-?363|sc-?70-?6", 2.0, 2.1, 1.0, "pads", dual(6, 0.65, 1.7, 0.45, 0.3)),
  P("sot89", "SOT-89-3", "sot-?89", 4.5, 4.1, 1.5, "pads", [{ x: -1.5, y: -1.8, w: 0.5, h: 0.6 }, { x: 0, y: -1.3, w: 1.7, h: 1.6 }, { x: 1.5, y: -1.8, w: 0.5, h: 0.6 }], 80),
  P("dpak", "TO-252 (DPAK)", "to-?252|dpak", 6.6, 6.1, 2.3, "pads", [{ x: -2.28, y: -4.2, w: 0.8, h: 1.2 }, { x: 2.28, y: -4.2, w: 0.8, h: 1.2 }, { x: 0, y: 1.2, w: 5.4, h: 5.0 }], 60),
  // Two-row ICs
  P("soic16", "SOIC-16", "soic-?16", 9.9, 3.9, 1.6, "pads", dual(16, 1.27, 5.2, 0.8, 0.45), 70),
  P("tssop8", "TSSOP-8", "tssop-?8(?!\\d)", 3.0, 4.4, 1.1, "pads", dual(8, 0.65, 5.8, 0.6, 0.3), 80),
  P("tssop14", "TSSOP-14", "tssop-?14", 5.0, 4.4, 1.1, "pads", dual(14, 0.65, 5.8, 0.6, 0.3), 80),
  P("tssop16", "TSSOP-16", "tssop-?16", 5.0, 4.4, 1.1, "pads", dual(16, 0.65, 5.8, 0.6, 0.3), 80),
  P("tssop20", "TSSOP-20", "tssop-?20", 6.5, 4.4, 1.1, "pads", dual(20, 0.65, 5.8, 0.6, 0.3), 80),
  P("msop8", "MSOP-8", "msop-?8|vssop-?8", 3.0, 3.0, 1.0, "pads", dual(8, 0.65, 4.4, 0.6, 0.3), 80),
  P("msop10", "MSOP-10", "msop-?10|vssop-?10", 3.0, 3.0, 1.0, "pads", dual(10, 0.5, 4.4, 0.6, 0.25), 80),
  // Four-side ICs (QFN: pads under the body; QFP: leads beyond it)
  P("qfn16-3", "QFN-16 3x3", "qfn-?16.*3x3", 3, 3, 0.9, "pads", quad(4, 0.5, 3, 0.4, 0.25, 1.7), 80),
  P("qfn20-4", "QFN-20 4x4", "qfn-?20.*4x4", 4, 4, 0.9, "pads", quad(5, 0.5, 4, 0.4, 0.25, 2.6), 80),
  P("qfn24-4", "QFN-24 4x4", "qfn-?24.*4x4", 4, 4, 0.9, "pads", quad(6, 0.5, 4, 0.4, 0.25, 2.6), 80),
  P("qfn48-7", "QFN-48 7x7", "qfn-?48.*7x7", 7, 7, 0.9, "pads", quad(12, 0.5, 7, 0.4, 0.25, 5.2), 70),
  P("lqfp32", "LQFP-32 7x7", "lqfp-?32", 7, 7, 1.6, "pads", quad(8, 0.8, 9, 1.0, 0.37), 60),
  P("lqfp48", "LQFP-48 7x7", "lqfp-?48", 7, 7, 1.6, "pads", quad(12, 0.5, 9, 1.0, 0.22), 60),
  P("lqfp64", "LQFP-64 10x10", "lqfp-?64", 10, 10, 1.6, "pads", quad(16, 0.5, 12, 1.0, 0.22), 50),
  // Crystals
  P("xtal3225", "Crystal 3225 4-pad", "crystal.*3225|3225-?4pin", 3.2, 2.5, 0.8, "pads", [{ x: -1.1, y: -0.8, w: 1.0, h: 0.8 }, { x: 1.1, y: -0.8, w: 1.0, h: 0.8 }, { x: 1.1, y: 0.8, w: 1.0, h: 0.8 }, { x: -1.1, y: 0.8, w: 1.0, h: 0.8 }]),
  P("xtal5032", "Crystal 5032 2-pad", "crystal.*5032(?!-4)|5032-?2pin", 5.0, 3.2, 1.2, "body", chip(5.0, 2.0, 1.4)),
  // Aluminium electrolytics (tall: slow down, align on the base outline)
  P("ecap4x5", "Electrolytic 4x5.4", "elec.*4x5\\.[34]", 4.3, 4.3, 5.4, "body", chip(4.3, 1.0, 1.0), 50),
  P("ecap5x5", "Electrolytic 5x5.4", "elec.*5x5\\.[34]", 5.3, 5.3, 5.4, "body", chip(5.3, 1.0, 1.2), 50),
  P("ecap63x54", "Electrolytic 6.3x5.4", "elec.*6\\.3x5\\.[34]", 6.6, 6.6, 5.4, "body", chip(6.6, 1.0, 1.5), 45),
  P("ecap63x77", "Electrolytic 6.3x7.7", "elec.*6\\.3x7\\.7", 6.6, 6.6, 7.7, "body", chip(6.6, 1.0, 1.5), 40),
  P("ecap8x10", "Electrolytic 8x10", "elec.*8x10", 8.3, 8.3, 10.0, "body", chip(8.3, 1.0, 1.8), 35),
];
