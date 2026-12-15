import { alien } from "./logo.mjs";

// Draw at twice the design resolution. Keep the pixel grid aligned to whole
// pixels, while letting the browser rasterize the type at full resolution.
const ink = "#191432";
const gold = "#ffdc68";
const font = '"Space Grotesk Variable", sans-serif';

function trophy(ctx, center) {
  const palette = {
    k: ink,
    w: "#fffce6",
    h: "#fff496",
    y: "#ffcf36",
    a: "#ffa222",
    o: "#de601e",
    r: "#913237",
    v: "#53458c",
  };
  const rows = [
    "....kkkkkkkkkkkkkkkkkkkkkk....",
    "....kwwwwwwwwwwwwwwwwwwhhk....",
    "....khhhhhhhhhhhhhhhhyyyok....",
    ".kkkkkaaaaaaaaaaaaaaaaaokkkkk.",
    "kyyyykhwwhyyyyyyyyyyyaookyyyok",
    "khkkokhwwhyyyyyyyyyyyaookokkak",
    "kyk.kkhwwhyyyyyyyyyyyaookk.kyk",
    "kyk..khwwyyyyyyyyyyyyaook..kyk",
    "kak..khhhyyyyyyyyyyyyaook..kak",
    "kaak.khyyyyyyyyyyyyyyaook.kaok",
    ".kaakkhyyyyyyyyyyyyyaookkkoak.",
    "..koookhyyyyyyyyyyyaaookoook..",
    "...kkokhyyyyyyyyyyaaoookkkk...",
    ".....kkkhyyyyyyyyaaoookk......",
    ".......kkhyyyyyyaaoookk.......",
    "........kkhyyyaaaoookk........",
    ".........kkkaaaaookkk.........",
    "...........krrrrrrk...........",
    "...........khhyaaok...........",
    "...........kkyaookk...........",
    "............khyaok............",
    "............khyaok............",
    "...........kkhyaokk...........",
    "..........khhyyaaook..........",
    ".........khhyyyyyaaok.........",
    "........kkkkkkkkkkkkkk........",
    "........kvvvvvvvvvvvvk........",
    ".......kkvkkkkkkkkkkvkk.......",
    ".......kvvkhhhyyyaakvvk.......",
    ".......kvvkaaaaaaookvvk.......",
    "......kkkkkkkkkkkkkkkkkk......",
  ];
  const star = [
    "....o....",
    "...ooo...",
    "...ooo...",
    "ooooooooo",
    ".ooooooo.",
    "..ooooo..",
    "..oo.oo..",
    ".oo...oo.",
  ];
  function paint(lines, x, y, step) {
    lines.forEach((line, i) =>
      [...line].forEach((c, j) => {
        if (!palette[c]) return;
        ctx.fillStyle = palette[c];
        ctx.fillRect(x + j * step, y + i * step, step, step);
      }),
    );
  }
  paint(rows, 360, center - 186, 12);
  paint(star, 495, center - 118, 10);
}

function sky(ctx, center) {
  const floor = center + 180;
  const sky = ctx.createLinearGradient(0, 0, 0, floor);
  sky.addColorStop(0, "#211746");
  sky.addColorStop(0.58, "#5136a7");
  sky.addColorStop(1, "#c38eff");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1080, floor);
  const glow = ctx.createRadialGradient(540, center, 90, 540, center, 390);
  glow.addColorStop(0, "#ffcb91aa");
  glow.addColorStop(1, "#b078ff00");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 1080, floor);
  // Stepped mountain silhouettes behind the pedestal.
  function ridge(color, heights) {
    ctx.fillStyle = color;
    for (let x = 0; x < 1080; x += 12) {
      const pos = (x / 1080) * (heights.length - 1),
        i = Math.floor(pos);
      const h =
        Math.round(heights[i] + (heights[i + 1] - heights[i]) * (pos - i)) * 12;
      ctx.fillRect(x, floor - h, 12, h);
    }
  }
  ridge("#8055cf", [12, 9, 16, 8, 11, 4, 0, 5, 11, 7, 15, 10, 14]);
  ridge("#49318a", [13, 7, 10, 6, 1, 0, 2, 7, 5, 11, 8]);
  ridge(ink, [6, 3, 5, 1, 0, 0, 0, 2, 5, 3, 7]);
  let seed = 37;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < floor / 5; i++) {
    const x = Math.floor(random() * 180) * 6,
      y = Math.floor((random() * (floor - 120)) / 6) * 6;
    if (x > 290 && x < 790) continue;
    ctx.fillStyle = i % 3 ? "#d1baff88" : "#fff8ee";
    ctx.fillRect(x, y, 6, 6);
  }
  for (const [x, y, s] of [
    [224, -96, 11],
    [305, 28, 6],
    [790, -180, 7],
    [856, -23, 12],
    [972, -135, 5],
    [108, -205, 5],
    [762, -93, 5],
    [386, -170, 6],
  ]) {
    ctx.fillStyle = s > 7 ? gold : "#fff6da";
    for (let i = -3; i <= 3; i++) {
      const w = [3, 1, 0, 0][Math.abs(i)];
      ctx.fillRect(x - w * s, center + y + i * s, (2 * w + 1) * s, s);
    }
  }
  ctx.fillStyle = ink;
  ctx.fillRect(324, floor - 6, 432, 12);
}

function headline(ctx, name, y) {
  // Prefer a single line. For long discoveries, balance two lines at a
  // word boundary, falling back to a character break for unspaced names.
  const width = (s) => ctx.measureText(s).width;
  const words = name.split(/\s+/);
  const parts = words.length > 1 ? words : Array.from(name);
  const sep = words.length > 1 ? " " : "";
  ctx.font = "700 100px " + font;
  let lines = [name];
  if (width(name) > 1120) {
    let best = Infinity;
    for (let i = 1; i < parts.length; i++) {
      const pair = [parts.slice(0, i).join(sep), parts.slice(i).join(sep)];
      const longest = Math.max(...pair.map(width));
      if (longest < best) {
        best = longest;
        lines = pair;
      }
    }
  }
  const size = Math.min(
    lines.length === 1 ? 108 : 84,
    Math.floor(93000 / Math.max(...lines.map(width))),
  );
  ctx.font = "700 " + size + "px " + font;
  ctx.fillStyle = "#fffaff";
  lines.forEach((line, i) =>
    ctx.fillText(line, 540, y + (i - (lines.length - 1) / 2) * size * 1.06),
  );
}

export async function awardArt(name, site, story = false) {
  await document.fonts.load("700 100px " + font, name);
  const canvas = document.createElement("canvas");
  canvas.width = 2160;
  canvas.height = story ? 3840 : 2160;
  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);
  ctx.fillStyle = ink;
  ctx.fillRect(0, 0, 1080, canvas.height / 2);
  const center = story ? 804 : 378;
  sky(ctx, center);
  trophy(ctx, center);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#ffffff";
  ctx.font = "700 52px " + font;
  const brandY = story ? 372 : 91;
  ctx.fillText("Merge Conflict", 581, brandY);
  const left =
    Math.round(581 - ctx.measureText("Merge Conflict").width / 2) - 82;
  alien.split("\n").forEach((row, y) =>
    [...row].forEach((pixel, x) => {
      if (pixel === ".") return;
      ctx.fillStyle = pixel === "k" ? ink : pixel === "p" ? "#b89aff" : "white";
      ctx.fillRect(left + x * 5, brandY - 32 + y * 5, 5, 5);
    }),
  );
  const label = story ? 1120 : 660;
  ctx.font = "700 44px " + font;
  ctx.fillStyle = gold;
  ctx.fillText("W O R L D   F I R S T", 540, label);
  for (const x of [148, 790]) ctx.fillRect(x, label - 3, 142, 6);
  headline(ctx, name, story ? (site ? 1300 : 1340) : site ? 818 : 849);
  if (site) {
    ctx.fillStyle = "#c3afff";
    ctx.font = "600 40px " + font;
    ctx.fillText(
      site.replace(/^https:\/\//, "").replace(/\/$/, ""),
      540,
      story ? 1550 : 985,
      940,
    );
  }
  return new Promise((resolve, reject) =>
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(Error("PNG encoding failed"))),
      "image/png",
    ),
  );
}
