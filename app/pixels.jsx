const icons = {
  alien: `..k.......k..
...k.....k...
..kkkkkkkkk..
.kpppppppppk.
kkpwwpppwwpkk
kppkkpppkkppk
kpppppppppppk
kpkpkkkkkpkpk
kpkpppppppkpk
k.kkkkkkkkk.k
...kk...kk...
..kk.....kk..`,
  Electricity: `.......kk...
......kyk...
.....kyyk...
....kyyyk...
...kyyyk....
..kyyyyk....
.kyyyyykkkkk
kyyyyyyyyyok
kkkkkyyyyok.
....kyyyok..
....kyyok...
...kyyok....
...kyok.....
..kyok......
..kok.......
..kk........`,
  Logic: `....kk.kk....
..kkrrkrrkk..
.krlrrkrrlrk.
.krrprkrprrk.
krrpprkrrpprk
klrrrrkrrrrlk
krrpprkrpprrk
.kprrrkrrrpk.
.krrprkrprrk.
..kkrrkrrkk..
....kk.kk....`,
  Human: `...kkkkkk...
..kbbbbbbk..
.kbwwbbbbbk.
.kbwbbbbbbk.
.kbbbbbbbbk.
.kbbkbbkbbk.
.kbbkbbkbbk.
..kbbbbbbk..
...kkkkkk...
..kbbbbbbk..
.kbwbbbbbbk.
kbwbbbbbbbbk
kbbbaaaabbbk
kkkkkkkkkkkk`,
  Time: `kkkkkkkkkkkk
kooooooooook
kkkkkkkkkkkk
.kwwwwwwwwk.
.kwwwwwwwwk.
..kwyyyywk..
...kyyyyk...
....kyyk....
....kyyk....
...kwyywk...
..kwwyywwk..
.kwwyyyywwk.
.kyyyyyyyyk.
kkkkkkkkkkkk
kooooooooook
kkkkkkkkkkkk`,
  cup: `..kkkkkkkkkk..
..kyyyyyyyyk..
kkkywyyyyyokkk
kykywyyyyyokyk
kykywyyyyyokyk
.kkkyyyyyokkk.
..kkkyyyokk...
....kkookk....
.....kyok.....
....kkyokk....
...kkkkkkkk...
...kooyyyok...
...kkkkkkkk...`,
};
const colors = {
  k: "#211c34",
  y: "#ffde35",
  o: "#f79439",
  r: "#ff83ad",
  l: "#ffd2e9",
  p: "#a380ff",
  u: "#7446db",
  g: "#79ffd2",
  n: "#393252",
  w: "white",
  b: "#58aaff",
  a: "#3275dc",
};
// One path per color instead of a React node for each painted pixel.
const sprites = new Map(
  Object.entries(icons).map(([name, grid]) => {
    const rows = grid.split("\n");
    const shapes = new Map();
    rows.forEach((row, y) =>
      [...row].forEach((c, x) => {
        if (colors[c])
          shapes.set(c, (shapes.get(c) || "") + "M" + x + " " + y + "h1v1h-1z");
      }),
    );
    return [
      name,
      {
        viewBox:
          "0 0 " + Math.max(...rows.map((x) => x.length)) + " " + rows.length,
        paths: [...shapes].map(([c, d]) => (
          <path key={c} d={d} fill={colors[c]} />
        )),
      },
    ];
  }),
);
export default function Pixel({ name, size = 32, emoji }) {
  const sprite = sprites.get(name);
  if (!sprite)
    return (
      <span style={{ fontSize: size * 0.88, lineHeight: 1 }}>
        {emoji || "💡"}
      </span>
    );
  return (
    <svg
      aria-hidden
      width={size}
      height={size}
      viewBox={sprite.viewBox}
      shapeRendering="crispEdges"
    >
      {sprite.paths}
    </svg>
  );
}
