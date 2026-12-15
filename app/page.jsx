"use client";
import {
  useState as state,
  useRef,
  useEffect,
  useLayoutEffect,
  useMemo,
  memo,
} from "react";
import {
  Gamepad2,
  Ellipsis,
  ArrowLeft,
  ArrowRight,
  Copy,
  Sparkles,
  LoaderCircle,
  Trophy,
  BookOpen,
  Volume2,
  Settings,
  Search,
  Undo2,
  Trash2,
  Plus,
  Minus,
  Focus,
  Lightbulb,
  X,
  Shapes,
  ArrowDownAZ,
  History,
  ChevronRight,
  Check,
  Lock,
  HelpCircle,
  Star,
  Download,
  Upload,
  Target,
  Moon,
  Sun,
  Coffee,
  WandSparkles,
  RotateCcw,
  Award,
  Share2,
} from "lucide-react";
import { publicSite, promote } from "./public-site.mjs";
import { get, set } from "idb-keyval";
import {
  base,
  art,
  key,
  goals,
  combine,
  suggest,
  pathFor,
  challenges as routes,
} from "./engine.mjs";
import Pixel from "./pixels";
import { extraCards } from "./extra-cards.mjs";
import { parseSave, upgradeSave } from "./upgrade-save.mjs";
import { ChallengeList, RunBar, TrophyList } from "./panels.jsx";
import { milestones, proof } from "./milestones.mjs";
import { FirstNotice, ShareAward } from "./achievement.jsx";
const colors = [
  "#ffe78c",
  "#ffbddc",
  "#abdbff",
  "#acedd2",
  "#d8c2ff",
  "#ffc9a4",
];
const collections = [
  ["☕", "First day on the job", "Developer", "Coffee", "Bug"],
  [
    "🎭",
    "LinkedIn starter pack",
    "LARP",
    "Humbled",
    "Founder Mode",
    "Aura Farming",
  ],
  ["📟", "Weekend canceled", "Friday", "Deploy", "Outage", "On Call"],
  [
    "🧠",
    "Terminally online",
    "Brainrot",
    "67",
    "Clanker",
    "Delulu",
    "Crashout",
  ],
  ["🦆", "Duck dynasty", "Rubber Duck", "Duckling", "QuackGPT"],
  ["🏡", "Out of office", "Vacation", "Goat Farmer", "Touch Grass", "Offline"],
  ["⚡", "Ship it", "Git", "GitHub", "Pull Request", "LGTM", "Merge Conflict"],
  [
    "🍿",
    "Just one more",
    "Shuffle Jail",
    "Lost Afternoon",
    "Still Watching",
    "Unskippable Ad",
  ],
  [
    "🪙",
    "Burn rate",
    "Tokenmaxxing",
    "Surprise Invoice",
    "Bankruptcy",
    "Free Tier",
  ],
  [
    "🎤",
    "Meeting bingo",
    "You're Muted",
    "Potato Cam",
    "Calendar Collision",
    "Reply All Apocalypse",
  ],
  [
    "🧑‍💻",
    "IDE crisis",
    "Tab Addiction",
    "Confident Typo",
    "Extension Overload",
    "Exit Crisis",
  ],
  [
    "🐈",
    "The internet was a mistake",
    "Cat Meme",
    "CatGPT",
    "Cat Offline",
    "Cat Filter",
  ],
  [
    "🚀",
    "Silicon Valley",
    "Pitch Deck",
    "Vibe Coding",
    "Wrapper",
    "Unicorn",
    "Layoffs",
  ],
  [
    "🧪",
    "QA horror stories",
    "Streak Funeral",
    "Phantom Steps",
    "Double Charge",
    "Driver Cancelled",
  ],
  [
    "🛰️",
    "Everything is down",
    "DNS",
    "CrashLoopBackOff",
    "Disk Full",
    "Error Flood",
    "Pager Fatigue",
  ],
];

const levels = [
  [0, "Intern"],
  [3, "Bug Hunter"],
  [7, "Console Cowboy"],
  [12, "Code Goblin"],
  [30, "Vibe Coder"],
  [60, "Merge Wizard"],
  [100, "10x Developer"],
  [200, "Staff Sorcerer"],
  [350, "Kernel Whisperer"],
  [600, "Cloud Architect"],
  [1000, "Chief Meme Officer"],
  [2000, "Localhost Legend"],
  [3500, "Stack Deity"],
  [5000, "Goat Farmer"],
];
function Preference({ icon: Icon, label, note, enabled, toggle }) {
  return (
    <button
      className="preference"
      role="switch"
      aria-checked={enabled}
      aria-label={label}
      onClick={toggle}
    >
      <Icon size={21} />
      <span>
        {label}
        {note && <small>{note}</small>}
      </span>
      <i aria-hidden="true">
        <Check size={13} />
      </i>
    </button>
  );
}
const supportURL = "https://www.buymeacoffee.com/ojasvv";
function DiscoveryPath({
  name,
  steps,
  recipes,
  back,
  pinned,
  toggle,
  icon,
  won,
  share,
  site,
}) {
  const [copied, setCopied] = state(false);
  async function copyPath() {
    const summary = "I made " + name + " in Merge Conflict!";
    const body = steps.map(([a, b, c]) => a + " + " + b + " → " + c).join("\n");
    const text = promote(summary + "\n" + body, site);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      window.prompt("Copy your path", text);
    }
  }
  return (
    <>
      <div className="pathHeading">
        <button className="backLink" onClick={back}>
          <ArrowLeft size={17} />
          Discoveries
        </button>
        <div className="pathTitle">
          {icon(name, 36)}
          <h3>{name}</h3>
          <button
            className="fav"
            title="Toggle favorite"
            aria-pressed={pinned}
            onClick={toggle}
          >
            <Star fill={pinned ? "#ffd134" : "none"} />
          </button>
        </div>
      </div>
      <div className="pathBody" tabIndex={0} aria-label="Discovery path">
        {won && (
          <button className="albumLink" onClick={share}>
            <Trophy />
            World first<b>Share</b>
            <Share2 size={17} />
          </button>
        )}
        {steps.length ? (
          <>
            <h4>
              Discovery path{" "}
              <span>
                {steps.length} {steps.length === 1 ? "merge" : "merges"}
              </span>
            </h4>
            <ol>
              {steps.map(([a, b, n]) => (
                <li key={n}>
                  <span>
                    {a} <b>+</b> {b}
                  </span>
                  <ArrowRight size={16} aria-hidden="true" />
                  <strong>{n}</strong>
                </li>
              ))}
            </ol>
          </>
        ) : (
          <p>This is one of your four starting elements.</p>
        )}
        {recipes.length > 1 && (
          <>
            <h4>Other known recipes</h4>
            {recipes.slice(1).map(({ k }) => (
              <p key={k}>{k.replace("|", " + ")}</p>
            ))}
          </>
        )}
      </div>
      {!!steps.length && (
        <div className="pathFooter">
          <button className="primary" onClick={copyPath} aria-live="polite">
            {copied ? <Check /> : <Copy />}
            {copied ? "Path copied" : "Copy path"}
          </button>
        </div>
      )}
    </>
  );
}
function nextMove(items, focus) {
  const known = new Set(items);
  const priority = focus ? [focus] : [...items].reverse().slice(0, 10);
  for (const a of priority) {
    const offset = Math.floor(Math.random() * items.length);
    for (let i = 0; i < items.length; i++) {
      const b = items[(i + offset) % items.length],
        c = combine(a, b);
      if (c && !known.has(c)) return [a, b, c];
    }
  }
  return suggest(known);
}
const tile = (name, x, y) => ({ name, x, y, id: Math.random() });
const fresh = () => ({
  items: [...base],
  tiles: base.map((n, i) =>
    tile(
      n,
      ...[
        [-155, -91],
        [134, -113],
        [-128, 110],
        [159, 87],
      ][i],
    ),
  ),
  history: [],
  first: [],
  count: 0,
});
let audio;
// Short pitch bends give the tile a light lift and a soft two-part landing.
function tileSound(lift) {
  try {
    audio ??= new AudioContext();
    if (audio.state === "suspended") audio.resume();
    const now = audio.currentTime;
    const layers = lift
      ? [
          [310, 600, 0.065, 0.057, 0],
          [670, 960, 0.019, 0.042, 0.012],
        ]
      : [
          [350, 125, 0.105, 0.103, 0],
          [820, 435, 0.042, 0.047, 0],
          [235, 188, 0.034, 0.086, 0.046],
        ];
    for (const [from, to, volume, duration, offset] of layers) {
      const at = now + offset;
      const tone = audio.createOscillator(),
        gain = audio.createGain();
      tone.type = lift ? "sine" : "triangle";
      tone.frequency.setValueAtTime(from, at);
      tone.frequency.exponentialRampToValueAtTime(to, at + duration * 0.75);
      gain.gain.setValueAtTime(0, at);
      gain.gain.linearRampToValueAtTime(volume, at + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + duration);
      tone.connect(gain).connect(audio.destination);
      tone.start(at);
      tone.stop(at + duration + 0.004);
    }
  } catch {}
}

function beep(win, count = 0, award = false) {
  try {
    audio ??= new AudioContext();
    audio.resume();
    (award
      ? [392, 494, 587, 784, 988]
      : win
        ? [
            440,
            659,
            880,
            ...(count >= 3 ? [988 + Math.min(12, count) * 22] : []),
          ]
        : [330, 490]
    ).forEach((hz, i) => {
      let o = audio.createOscillator(),
        g = audio.createGain(),
        t = audio.currentTime + i * 0.073;
      o.type = "triangle";
      o.frequency.value = hz;
      o.connect(g);
      g.connect(audio.destination);
      g.gain.setValueAtTime(0.12, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.17);
      o.start(t);
      o.stop(t + 0.18);
    });
  } catch {}
}
const Card = memo(function Card({
  n,
  id,
  x,
  y,
  mini,
  prior,
  spark,
  styleClass,
  fresh,
  variant,
  starred,
  emoji,
  actions,
  tile,
}) {
  const t = mini ? { name: n } : tile;
  const index = base.indexOf(n);
  return (
    <button
      aria-label={n}
      aria-description={spark ? "Makes a new discovery" : undefined}

      data-tile={id}
      title={
        prior
          ? "Already made " + prior
          : mini
            ? n + " · Right-click for details"
            : undefined
      }
      style={{
        "--tile-color": colors[index < 0 ? n.charCodeAt(0) % 6 : index],
        ...(mini ? {} : { left: x, top: y }),
      }}
      className={"chip " + styleClass + " " + (mini ? "mini " : "") + variant}
      onPointerDown={(e) => {
        e.stopPropagation();
        actions.current.start(e, t);
      }}
      onClick={(e) => {
        if (e.detail === 0) actions.current.tap(t);
      }}
      onContextMenu={(e) => {
        e.preventDefault();
        actions.current.info(n);
      }}
    >
      <Pixel name={n} size={mini ? 25 : 34} emoji={emoji} />
      <span className="label">{n}</span>
      {starred && <Star size={11} className="starMark" fill="#ffdb4e" />}
      {spark && (
        <span aria-hidden className="spark">
          ✦
        </span>
      )}
      {prior && !spark && <Check className="tick" size={14} />}
      {fresh && (
        <span className="burst" aria-hidden>
          {Array.from({ length: 14 }, (_, i) => (
            <i key={i} style={{ "--n": i, background: colors[i % 6] }} />
          ))}
        </span>
      )}
    </button>
  );
});

export default function Home() {
  const [data, save] = state({
      game: fresh(),
      wins: [],
      extra: {},
      sound: true,
    }),
    [ready, init] = state(false),
    [modal, open] = state(""),
    [detail, inspect] = state(""),
    [q, query] = state(""),
    [view, move] = state({ x: 0, y: 0, z: 1 }),
    [choice, select] = state(null),
    [toast, say] = state(null),
    [ghost, drag] = state(null),
    [over, hover] = state(null),
    [pairTip, tip] = state(null),
    [limit, more] = state(80),
    [flash, shine] = state(null),
    [onlyStars, starred] = state(false),
    [collectionSearch, findItem] = state(""),
    [sortMode, mode] = state("Recent"),
    [jobs, setJobs] = state([]),
    [toolsOpen, toggleTools] = state(false),
    [virgin, touched] = state(true);
  const board = useRef(),
    inventory = useRef(),
    search = useRef(),
    freeView = useRef(),
    past = useRef([]),
    timer = useRef(),
    latest = useRef(data),
    shared = useRef(new Map()),
    requests = useRef(new Map()),
    misses = useRef(new Map()),
    completeCraft = useRef(),
    gesture = useRef(),
    file = useRef();
  const run = data.run,
    g = run || data.game,
    z = view.z;
  const unlocked = useMemo(() => new Set(data.game.items), [data.game.items]);
  const badges = useMemo(
    () =>
      collections.filter(([, , ...names]) =>
        names.every((n) => unlocked.has(n)),
      ).length,
    [unlocked],
  );
  const extraArt = useMemo(
    () =>
      new Map(Object.values(data.extra).map((card) => [card.name, card.emoji])),
    [data.extra],
  );
  const tileIndex = useMemo(
    () => new Map(g.tiles.map((t) => [String(t.id), t])),
    [g.tiles],
  );
  const goalTarget =
    !run && data.target && !unlocked.has(data.target) && pathFor(data.target)
      ? data.target
      : null;
  const discoveries = data.game.items.length - base.length;
  const level = levels.findLastIndex(([n]) => discoveries >= n),
    nextLevel = levels[level + 1]?.[0];
  const pinned = data.pins || [];
  const held = ghost || choice;
  const history = useMemo(
    () => new Map(g.history.map((h) => [h.k, h.c])),
    [g.history],
  );
  const sparks = useMemo(() => {
    const matches = new Set();
    if (!held || run || data.sparks === false) return matches;
    for (const item of g.items) {
      const result = combine(held.name, item);
      if (result && !unlocked.has(result)) matches.add(item);
    }
    return matches;
  }, [held?.name, g.items, unlocked, !!run, data.sparks]);
  const hoverTile = tileIndex.get(String(over));
  const previous =
    held && hoverTile ? history.get(key(held.name, hoverTile.name)) : null;
  const awards = data.awards || {};
  const awardCount = Object.keys(awards).length;
  // Show the latest win immediately. All earlier wins stay in World firsts.
  const [notice, setNotice] = state(null);
  const [sharing, shareName] = state("");
  useEffect(() => {
    if (!notice || modal) return;
    const handle = setTimeout(
      () => setNotice((current) => (current === notice ? null : current)),
      5000,
    );
    return () => clearTimeout(handle);
  }, [notice, modal]);
  const pending = useRef(new Set());
  const [online, setOnline] = state(null);
  const [config, configure] = state({});
  const site =
    config.site ||
    process.env.NEXT_PUBLIC_OFFLINE_SITE ||
    (ready && location.protocol === "https:"
      ? publicSite(location.origin)
      : null);
  const [outage, setOutage] = state(null);
  useEffect(() => {
    if (!outage || modal || notice) return;
    const id = setTimeout(() => setOutage(null), 9000);
    return () => clearTimeout(id);
  }, [outage, modal, notice]);
  const dialog = useRef();
  const [albumOrigin, setAlbumOrigin] = state(null);
  const restoreAlbum = useRef(null);
  function enterAlbum(panel) {
    setAlbumOrigin({ parent: modal, panel, scroll: dialog.current.scrollTop });
    open(panel);
  }
  function leaveAlbum() {
    restoreAlbum.current = albumOrigin;
    open(albumOrigin.parent);
    setAlbumOrigin(null);
  }
  useLayoutEffect(() => {
    if (!modal) return;
    const el = dialog.current;
    const previous = document.activeElement;
    const origin = restoreAlbum.current;
    restoreAlbum.current = null;
    el.scrollTop = origin?.scroll ?? 0;
    const trigger =
      origin && el.querySelector(`[data-album="${origin.panel}"]`);
    (trigger || el).focus({ preventScroll: true });
    return () => {
      if (previous?.isConnected) previous.focus({ preventScroll: true });
    };
  }, [modal, detail]);
  useEffect(() => {
    if (location.protocol !== "file:")
      fetch("/api/first")
        .then((r) => r.json())
        .then((c) => {
          setOnline(c.enabled);
          configure(c);
        })
        .catch(() => {});
  }, []);
  useEffect(() => {
    // Warm shared recipes alongside the configuration request.
    if (location.protocol === "file:") return;
    const controller = new AbortController();
    fetch("/api/craft", { signal: controller.signal })
      .then((response) => response.json())
      .then((rows) => {
        if (!controller.signal.aborted && Array.isArray(rows))
          shared.current = new Map(
            rows.map(({ pair, name, emoji }) => [pair, { name, emoji }]),
          );
      })
      .catch(() => {}); // Optional. POST will resolve any pair we don't have.
    return () => controller.abort();
  }, []);
  function dismiss() {
    setNotice(null);
  }
  function shareFirst(name) {
    shareName(name);
    show("Share achievement");
  }
  async function checkAward(name, pair, knownHistory, sharedResult) {
    if (
      (!sharedResult && !milestones.includes(name)) ||
      location.protocol === "file:" ||
      online === false ||
      pending.current.has(name) ||
      latest.current.checked?.includes(name)
    )
      return;
    const claims = pending.current;
    claims.add(name);
    try {
      // An anonymous retry token stays in this browser. Never send our save.
      const tokenKey = "mc-first:" + name;
      let token = await get(tokenKey);
      if (!token) {
        token = Array.from(crypto.getRandomValues(new Uint8Array(32)), (v) =>
          v.toString(16).padStart(2, "0"),
        ).join("");
        await set(tokenKey, token);
      }
      if (claims !== pending.current) return;
      const r = await fetch("/api/first", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, path: proof(knownHistory, pair), token }),
        signal: AbortSignal.timeout(12000),
      });
      if (!r.ok) return;
      const result = await r.json();
      const d = latest.current;
      if (
        claims !== pending.current ||
        d.checked?.includes(name) ||
        typeof result?.winner !== "boolean"
      )
        return;
      if (
        result.winner &&
        (result.name !== name || !Number.isFinite(Date.parse(result.earnedAt)))
      )
        return;
      const checked = [...(d.checked || []), name];
      if (result.winner) {
        update({
          ...d,
          checked,
          awards: { ...d.awards, [name]: result.earnedAt },
        });
        say(null);
        setNotice(name);
        if (d.sound) beep(true, 0, true);
      } else update({ ...d, checked });
    } catch {
      /* No unverified wins. A repeat craft can retry the same claim. */
    } finally {
      claims.delete(name);
    }
  }
  function pin(n) {
    update({
      ...data,
      pins: pinned.includes(n) ? pinned.filter((x) => x !== n) : [...pinned, n],
    });
  }
  function update(next) {
    // A reload can abort IndexedDB while leaving a challenge. Keep only a
    // per-tab exit marker until the free-play save commits.
    if (latest.current.run && !next.run) {
      try {
        sessionStorage.setItem("mc-exit", latest.current.run.goal);
        exitPending.current = true;
      } catch {}
    }
    latest.current = next;
    save(next);
  }
  function message(title, sub = "", win = false, conflict = false) {
    dismiss();
    clearTimeout(timer.current);
    say({ title, sub, win, conflict });
  }
  // Count display time only while the player can actually see the result.
  useEffect(() => {
    if (!toast || modal || notice || outage) return;
    timer.current = setTimeout(() => say(null), toast.win ? 4200 : 3200);
    return () => clearTimeout(timer.current);
  }, [toast, modal, notice, outage]);
  useEffect(() => {
    get("mc1")
      .then((d) => {
        // An immediate reload can interrupt the last IndexedDB write.
        try {
          const sound = sessionStorage.getItem("mc-sound");
          if (sound !== null)
            d = { ...(d || latest.current), sound: sound === "true" };
        } catch {}
        if (d) {
          try {
            const exited = sessionStorage.getItem("mc-exit");
            exitPending.current = !!exited;
            if (d.run && exited === d.run.goal)
              d = { ...d, run: null, viewport: d.lastFreeView };
          } catch {}
          update(upgradeSave(d));
          if (d.run) freeView.current = d.lastFreeView;
        }
        if (board.current) center();
        if (
          d?.viewport &&
          Number.isFinite(d.viewport.x + d.viewport.y + d.viewport.z) &&
          d.viewport.z > 0
        )
          move(d.viewport);
        if (
          d?.game.history.length ||
          d?.run ||
          (d?.game.tiles.length !== 4 && d)
        )
          touched(false);
      })
      .catch(() => message("Storage unavailable"))
      .finally(() => init(true));
    function keys(e) {
      if (
        e.key === "/" &&
        !document.querySelector("article") &&
        e.target.tagName !== "INPUT"
      ) {
        e.preventDefault();
        search.current?.focus();
      }
      if (
        (e.ctrlKey || e.metaKey) &&
        e.key === "z" &&
        e.target.tagName !== "INPUT" &&
        !document.querySelector("article")
      ) {
        e.preventDefault();
        document.querySelector('[title="Undo board change"]')?.click();
      }
      if (e.key === "Escape") {
        setOutage(null);
        toggleTools(false);
        tip(null);
        say(null);
        setAlbumOrigin(null);
        open("");
        select(null);
        inspect("");
      }
    }
    window.addEventListener("keydown", keys);
    return () => {
      window.removeEventListener("keydown", keys);
      clearTimeout(timer.current);
      for (const job of requests.current.values()) job.controller.abort();
      requests.current.clear();
    };
  }, []);
  const lastSaved = useRef(),
    exitPending = useRef(false);
  useEffect(() => {
    if (!ready) return;
    const progressChanged = lastSaved.current !== data;
    const persist = () => {
      lastSaved.current = data;
      set("mc1", { ...data, viewport: view, lastFreeView: freeView.current })
        .then(() => {
          if (data === latest.current) {
            try {
              sessionStorage.removeItem("mc-sound");
            } catch {}
          }
          if (exitPending.current && data === latest.current) {
            try {
              sessionStorage.removeItem("mc-exit");
              exitPending.current = false;
            } catch {}
          }
        })
        .catch(() => {
          lastSaved.current = undefined;
          message("Could not save progress");
        });
    };
    // A pending camera save is redundant after an inventory or board change.
    if (progressChanged) return persist();
    const id = setTimeout(persist, 240);
    return () => clearTimeout(id);
  }, [ready, data, view]);
  function edit(tiles, record = true) {
    tip(null);
    if (record) past.current = [...past.current.slice(-29), g.tiles];
    update({ ...data, [run ? "run" : "game"]: { ...g, tiles } });
    touched(false);
  }
  // Reserve the actual toolbar height, including the compact landscape bar.
  function playArea() {
    const el = board.current;
    const bottom = el.querySelector(".bottom").offsetTop - 7;
    const rank = el.querySelector(".top");
    const top = rank.offsetHeight ? rank.offsetTop + rank.offsetHeight + 6 : 6;
    return {
      width: el.clientWidth,
      height: Math.max(1, bottom - top),
      offset: (top + bottom - el.clientHeight) / 2,
    };
  }
  function center() {
    const { width, height, offset } = playArea();
    const z = Math.min(
      width < 570 ? 0.82 : 1,
      (width - 16) / 480,
      height / 300,
    );
    move({ x: 0, y: offset, z });
  }
  useEffect(() => {
    if (!ready) return;
    const el = board.current;
    let width = el.clientWidth,
      height = el.clientHeight;
    const resize = new ResizeObserver(() => {
      if (width === el.clientWidth && height === el.clientHeight) return;
      width = el.clientWidth;
      height = el.clientHeight;
      if (run) freeView.current = undefined;
      onResize.current();
    });
    resize.observe(el);
    return () => resize.disconnect();
  }, [ready, !!run]);
  const onResize = useRef();
  useLayoutEffect(() => {
    onResize.current = virgin ? center : fit;
  });
  function fit() {
    const ts = g.tiles;
    if (!ts.length) return center();
    const { width, height, offset } = playArea();
    const xs = ts.map((t) => t.x),
      ys = ts.map((t) => t.y),
      a = Math.min(...xs),
      b = Math.max(...xs),
      c = Math.min(...ys),
      d = Math.max(...ys),
      s = Math.max(
        0.05,
        Math.min(
          1,
          (width - 24) / (b - a + cardWidth(ts)),
          height / (d - c + 78),
        ),
      );
    move({
      z: s,
      x: (-(a + b) * s) / 2,
      y: offset - ((c + d) * s) / 2,
    });
  }
  function zoom(n) {
    let s = Math.min(2, Math.max(0.25, z + n));
    move({ x: (view.x * s) / z, y: (view.y * s) / z, z: s });
  }
  function hint() {
    let pair =
      run || goalTarget
        ? pathFor(run?.goal || goalTarget)
            .map((k) => {
              const [a, b] = k.split("|");
              return [a, b, combine(a, b)];
            })
            .find(
              ([a, b, c]) =>
                g.items.includes(a) &&
                g.items.includes(b) &&
                !g.items.includes(c),
            )
        : nextMove(g.items, choice?.name);
    if (!pair) {
      message("Every packaged element found!");
      return;
    }
    const [a, b] = pair;
    const w = board.current.clientWidth;
    const gap = Math.max(260, cardWidth([{ name: a }, { name: b }]) + 16);
    const scale = Math.min(1, (w - 32) / (2 * gap));
    const left = tile(a, -gap / 2, 0),
      right = tile(b, gap / 2, 0);
    const keep = g.tiles.filter((t) => !pairTip?.includes(t.id));
    const y = keep.length ? Math.max(...keep.map((t) => t.y)) + 154 : 0;
    left.y = right.y = y;
    edit([...keep, left, right]);
    move({ x: 0, y: -y * scale, z: scale });
    tip([left.id, right.id]);
    select(null);
    query("");
    message("💡 Try " + a + " + " + b, "I put them together on the board.");
  }
  function cardWidth(tiles) {
    return Math.max(
      185,
      ...tiles.map((t) => Math.min(360, 80 + t.name.length * 10)),
    );
  }
  function tidy() {
    if (!g.tiles.length) return;
    const { width: w, height: h, offset } = playArea();
    const cols = Math.max(
      1,
      Math.round(Math.sqrt(((g.tiles.length * w) / Math.max(120, h)) * 0.42)),
    );
    const rows = Math.ceil(g.tiles.length / cols);
    const spacing = Math.max(250, cardWidth(g.tiles) + 16);
    const z = Math.min(1, (w - 22) / (cols * spacing), h / (rows * 116));
    edit(
      g.tiles.map((t, i) =>
        tile(
          t.name,
          ((i % cols) -
            (Math.min(cols, g.tiles.length - Math.floor(i / cols) * cols) - 1) /
              2) *
            spacing,
          (Math.floor(i / cols) - (rows - 1) / 2) * 116,
        ),
      ),
    );
    move({ x: 0, y: offset, z: Math.max(0.05, z) });
    select(null);
  }
  function spot(name) {
    const radius = Math.min(180, 52 + name.length * 6);
    const { width: w, height: h, offset } = playArea();
    const dx = Math.max(0, w / 2 - radius * z - 6),
      dy = Math.max(0, h / 2 - 43 * z);
    // Try the middle first, then the widest available gaps. Use measured
    // card widths so a long title doesn't cover both neighbors.
    const occupied = Array.from(
      board.current.querySelectorAll(".world .chip"),
      (el) => ({
        x: parseFloat(el.style.left),
        y: parseFloat(el.style.top),
        w: el.offsetWidth,
        h: el.offsetHeight,
      }),
    );
    let best,
      score = -1;
    for (const y of [
      0,
      -dy,
      dy,
      -dy / 2,
      dy / 2,
      -dy * 0.75,
      dy * 0.75,
      -dy * 0.25,
      dy * 0.25,
    ]) {
      for (const x of [0, -dx, dx, -dx / 2, dx / 2]) {
        const point = { x: (x - view.x) / z, y: (offset + y - view.y) / z };
        let room = Infinity;
        for (const t of occupied) {
          room = Math.min(
            room,
            Math.max(
              Math.abs(point.x - t.x) / (t.w / 2 + radius),
              Math.abs(point.y - t.y) / (t.h / 2 + 43),
            ),
          );
          if (room <= score) break;
        }
        if (room >= 1) return point;
        if (room > score) {
          best = point;
          score = room;
        }
      }
    }
    return best;
  }
  function tap(t) {
    dismiss();
    say(null);
    if (choice && !t.id && choice.name === t.name) {
      // Repeating an inventory pick places another copy. Leave both available
      // for a deliberate board merge, including on touch screens.
      const { x, y } = spot(t.name);
      edit([...g.tiles, tile(t.name, x, y)]);
      select(null);
      if (data.sound) tileSound(false);
      return;
    }
    if (choice) {
      if (choice.id === t.id) return select(null);
      craft(choice, t);
      return;
    }
    if (!t.id) {
      const p = spot(t.name);
      t = tile(t.name, p.x, p.y);
      if (data.sound) tileSound(false);
      edit([...g.tiles, t]);
    }
    select(t);
  }
  function clearBoard() {
    select(null);
    toggleTools(false);
    cancelCrafts();
    say(null);
    edit([]);
  }
  function cancelCrafts() {
    setOutage(null);
    for (const job of requests.current.values()) job.controller.abort();
    requests.current.clear();
    setJobs([]);
  }
  // Responses must use the current selection, viewport and game, even if
  // other merges completed while this pair was travelling to the server.
  useLayoutEffect(() => {
    completeCraft.current = finishCraft;
  });
  async function craft(a, b) {
    dismiss();
    setOutage(null);
    select(null);
    say(null);
    const k = key(a.name, b.name);
    const known = combine(a.name, b.name) || (!run && data.extra[k]?.name);
    if (known || run) return finishCraft(a, b, known);
    const active = requests.current;
    if (active.has(k)) return;
    const onlinePlay =
      location.protocol !== "file:" && config.cerebras !== false;
    const card = onlinePlay && shared.current.get(k);
    if (card) return finishCraft(a, b, card.name, card, true);
    if (!onlinePlay || misses.current.get(k) > Date.now())
      return finishCraft(a, b, null);
    if (active.size >= 4) {
      return message(
        "Four pairs are mixing",
        "Try a built-in recipe or wait a moment.",
      );
    }
    const controller = new AbortController();
    active.set(k, { k, a, b, controller });
    setJobs([...active.values()]);
    const timeout = setTimeout(() => controller.abort(), 8500);
    let reply;
    try {
      const response = await fetch("/api/craft", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          a: a.name,
          b: b.name,
        }),
        signal: controller.signal,
      });
      if (!response.ok) throw Error();
      reply = await response.json();
      if (
        !reply ||
        typeof reply !== "object" ||
        (!reply.name && !reply.settled && !reply.error)
      )
        throw Error();
    } catch {
      reply = {
        error: controller.signal.aborted
          ? "That pair timed out"
          : "Cloud unavailable",
      };
    } finally {
      clearTimeout(timeout);
    }
    if (active.get(k)?.controller !== controller) return;
    active.delete(k);
    setJobs([...active.values()]);
    if (!reply.name && reply.settled) {
      if (misses.current.size >= 256)
        misses.current.delete(misses.current.keys().next().value);
      misses.current.set(k, Date.now() + 30000);
    }
    if (reply.error && !["ingredient", "pending"].includes(reply.code)) {
      dismiss();
      say(null);
      setOutage({ pair: a.name + " + " + b.name });
      return;
    }
    if (reply.name) setOutage(null);
    if (reply.error)
      return message(
        reply.error,
        "Couldn’t merge " + a.name + " + " + b.name + ". Try again.",
      );
    completeCraft.current(a, b, reply.name, reply);
  }
  function finishCraft(a, b, c, reply, immediate = !reply) {
    const k = key(a.name, b.name);
    const d = latest.current,
      current = d.run || d.game;
    if (reply && d.run) return;
    const extra =
      reply && c
        ? { ...d.extra, [k]: { name: c, emoji: reply.emoji } }
        : d.extra;
    if (!c) {
      const alt = !run && nextMove(current.items, a.name);
      message(
        "Merge Conflict",
        alt
          ? "No match for " +
              a.name +
              " + " +
              b.name +
              ". Try " +
              alt[0] +
              " + " +
              alt[1] +
              "."
          : "Get a hint to find your next move.",
        false,
        true,
      );
      return;
    }

    // Fresh replies, snapshot hits and saved pairs all need the same verified
    // claim. Repeating a saved pair can recover a lost winner response.
    void checkAward(c, k, current.history, !run && extra[k]?.name === c);
    const isNew =
        current.items === data.game.items
          ? !unlocked.has(c)
          : !current.items.includes(c),
      pos = b.id ? b : a.id ? a : spot(c);
    const rect = board.current.getBoundingClientRect();
    const dx = Math.max(
        0,
        rect.width / 2 - Math.max(120, cardWidth([{ name: c }]) / 2) * z - 6,
      ),
      dy = Math.max(0, rect.height / 2 - 112);
    const clamp = (v, d) => Math.max(-d, Math.min(d, v));
    const result = tile(
      c,
      (clamp(pos.x * z + view.x, dx) - view.x) / z,
      (clamp(pos.y * z + view.y, dy) - view.y) / z,
    );
    // A later tap, drag or merge may already have used an ingredient.
    // Preserve that action and award the discovery in the inventory only.
    const onBoard =
      immediate ||
      [a, b].every(
        (t) =>
          !t.id ||
          (current.tiles.some((tile) => tile.id === t.id) &&
            choice?.id !== t.id &&
            gesture.current?.t?.id !== t.id),
      );
    if (immediate) tip(null);
    if (onBoard) shine(isNew ? result.id : null);
    if (isNew && immediate) {
      query("");
      starred(false);
      inventory.current?.scrollTo(0, 0);
    }
    const tiles = !onBoard
      ? current.tiles
      : [
          ...current.tiles.filter((t) => t.id !== a.id && t.id !== b.id),
          result,
        ];
    const chain = isNew ? (current.chain || 0) + 1 : 0;
    const next = {
      ...current,
      chain,
      best: Math.max(chain, current.best || 0),
      tiles,
      items: isNew ? [...current.items, c] : current.items,
      history: (
        current.history === g.history
          ? history.has(k)
          : current.history.some((h) => h.k === k)
      )
        ? current.history
        : [...current.history, { k, c }],
      count: current.count + 1,
    };
    if (onBoard) past.current = [...past.current.slice(-29), current.tiles];
    touched(false);
    const owned =
      current.items === data.game.items ? unlocked : new Set(current.items);
    const count = current.items.length - base.length;
    const rank = levels.findLastIndex(([n]) => count >= n);
    const promotion = !run && isNew && count + 1 === levels[rank + 1]?.[0];
    const earned =
      !run &&
      isNew &&
      collections.find(
        ([, , ...items]) =>
          items.includes(c) && items.every((n) => n === c || owned.has(n)),
      );
    if (d.sound) beep(isNew, chain, earned || c === run?.goal || promotion);
    if (run && (c === run.goal || next.count >= run.limit)) {
      const won = c === run.goal;
      update({
        ...d,
        run: null,
        wins: won ? [...new Set([...d.wins, c])] : d.wins,
      });
      past.current = [];
      if (freeView.current) move(freeView.current);
      else refit.current = true;
      message(
        won ? "🏆 Challenge cleared!" : "Out of moves",
        won
          ? c + " in " + next.count + " merges. Free play restored."
          : "Try again from Challenges.",
        won,
      );
      return;
    }
    update({ ...d, extra, [run ? "run" : "game"]: next });
    message(
      (isNew ? "✨ Discovered " : "") +
        c +
        (chain >= 3 ? " · " + chain + "× 🔥" : ""),
      "",
      isNew,
    );
    if (earned)
      message(
        earned[0] + " Set complete · " + earned[1],
        c +
          " was the last piece! " +
          (badges + 1) +
          " of " +
          collections.length +
          " sets.",
        true,
      );
    else if (promotion)
      message(
        "🏆 Level up · " + levels[rank + 1][1],
        c + " unlocked your new rank!",
        true,
      );
  }
  function start(e, t) {
    setOutage(null);
    if (e.button !== 0 || gesture.current) return;
    const x = e.clientX,
      y = e.clientY;
    gesture.current = { x, y, t, id: e.pointerId };
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function hit(e, s) {
    for (const el of document.elementsFromPoint(e.clientX, e.clientY)) {
      const tile = tileIndex.get(el.dataset.tile);
      if (tile && tile.id !== s.t?.id) return tile;
    }
  }
  function motion(e) {
    const s = gesture.current;
    if (!s || e.pointerId !== s.id) return;
    let dx = e.clientX - s.x,
      dy = e.clientY - s.y;
    if (!s.moving && Math.hypot(dx, dy) < 6) return;
    if (!s.moving) {
      say(null);
      if (s.t && data.sound) tileSound(true);
      s.moving = true;
      s.view = view;
      select(null);
    }
    if (!s.t) move({ ...view, x: s.view.x + dx, y: s.view.y + dy });
    else {
      drag({ ...s.t, x: e.clientX, y: e.clientY });
      hover(hit(e, s)?.id);
    }
  }
  function stop(e) {
    const s = gesture.current;
    if (!s || e.pointerId !== s.id) return;
    gesture.current = null;
    drag(null);
    hover(null);
    if (e.type === "pointercancel") return;
    if (!s.t) {
      say(null);
      select(null);
      return;
    }
    if (!s.moving) return tap(s.t);
    const target = hit(e, s);
    if (target) return craft(s.t, target);
    let r = board.current.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY > r.bottom ||
      e.clientY < r.top
    ) {
      if (s.t.id) edit(g.tiles.filter((t) => t.id !== s.t.id));
      return;
    }
    let p = tile(
      s.t.name,
      (e.clientX - r.left - r.width / 2 - view.x) / z,
      (e.clientY - r.top - r.height / 2 - view.y) / z,
    );
    if (data.sound) tileSound(false);
    edit([...g.tiles.filter((t) => t.id !== s.t.id), p]);
  }
  function show(m) {
    setAlbumOrigin(null);
    toggleTools(false);
    findItem("");
    more(80);
    select(null);
    inspect("");
    query("");
    open(m);
  }
  function info(n) {
    show("Discoveries");
    inspect(n);
  }
  function emojiFor(n) {
    return art[n] || extraCards.get(n)?.emoji || extraArt.get(n);
  }
  function icon(n, size = 26) {
    return <Pixel name={n} size={size} emoji={emojiFor(n)} />;
  }
  const actions = useRef();
  useLayoutEffect(() => {
    actions.current = { tap, start, info };
  });
  function chip(t, mini = false, floating = false) {
    const n = t.name;
    const prior = held && history.get(key(n, held.name));
    const spark = sparks.has(n) && (mini || held?.id !== t.id);
    const glow = pairTip?.includes(t.id);
    const fresh = t.id === flash && !!t.id;
    const styleClass =
      (t.id && jobs.some((job) => job.a.id === t.id || job.b.id === t.id)
        ? " mixing"
        : "") +
      (glow ? " marked" : "") +
      (n.length > 9 ? " wide" : "") +
      (prior ? " tried" : "") +
      (fresh ? " popper" : "");
    const variant =
      (floating ? "ghost " : ghost?.id === t.id && t.id ? "faded " : "") +
      ((over === t.id && t.id) || (choice?.id === t.id && t.id)
        ? "chosen"
        : "");
    return (
      <Card
        key={t.id || n}
        tile={mini ? undefined : t}
        id={t.id}
        x={t.x}
        y={t.y}
        actions={actions}
        n={n}
        mini={mini}
        prior={prior}
        spark={spark}
        fresh={fresh}
        styleClass={styleClass}
        variant={variant}
        starred={mini && pinned.includes(n)}
        emoji={emojiFor(n)}
      />
    );
  }
  function newRun(goal) {
    const start = fresh();
    if (innerHeight < 720 && innerWidth <= 880)
      for (const tile of start.tiles) tile.y *= 0.56;
    return { ...start, goal, limit: routes[goal].length + 3 };
  }
  // A new challenge adds a header. Fit after it takes up space.
  const refit = useRef(false);
  useLayoutEffect(() => {
    if (refit.current) {
      refit.current = false;
      fit();
    }
  }, [g]);
  function challenge(goal) {
    cancelCrafts();
    past.current = [];
    tip(null);
    say(null);
    starred(false);
    if (goal) {
      if (!run) freeView.current = view;
      refit.current = true;
    } else if (freeView.current) move(freeView.current);
    else refit.current = true;
    show("");
    touched(false);
    update({
      ...data,
      run: goal ? newRun(goal) : null,
    });
  }
  function exportSave() {
    const a = document.createElement("a");
    a.download = "merge-conflict.json";
    a.href = URL.createObjectURL(new Blob([JSON.stringify(data)]));
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  async function loadSave(e) {
    const input = e.target;
    const selected = input.files[0];
    if (!selected) return;
    try {
      const v = parseSave(await selected.text(), routes);
      if (confirm("Replace this browser’s progress with this save?")) {
        cancelCrafts();
        misses.current.clear();
        pending.current = new Set();
        dismiss();
        freeView.current = undefined;
        tip(null);
        starred(false);
        refit.current = true;
        update(v);
        past.current = [];
        show("");
        touched(false);
      }
    } catch {
      show("");
      message("Invalid save file", "Your progress is unchanged.");
    }
    input.value = "";
  }
  function trace(n, seen = new Set()) {
    let h = g.history.find((x) => x.c === n);
    if (!h || seen.has(n)) return [];
    seen.add(n);
    let [a, b] = h.k.split("|");
    return [...trace(a, seen), ...trace(b, seen), [a, b, n]];
  }
  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    const results = g.items.filter(
      (n) =>
        (!onlyStars || pinned.includes(n)) &&
        (!term || n.toLowerCase().includes(term)),
    );
    if (sortMode === "A–Z") results.sort();
    if (sortMode === "Recent" && g.items.length > 4) results.reverse();
    return results;
  }, [g.items, sortMode, onlyStars, q, data.pins]);
  const collection = useMemo(() => {
    if (modal !== "Discoveries" || detail) return [];
    const term = collectionSearch.toLowerCase();
    return g.items
      .filter((n) => !term || n.toLowerCase().includes(term))
      .reverse();
  }, [g.items, collectionSearch, modal, detail]);
  const names = [
    "Hello, world!",
    "Dependency injection",
    "It’s a feature",
    "Could’ve been an email",
    "Replace yourself",
    "Push to main",
    "Go online",
    "Just one more framework",
    "Exit strategy",
    "Quiet quitting",
    "What is NaN?",
    "Copy, paste, repeat",
    "Friday deploy",
    "Career change",
    "Pick a side",
    "Buy now, refactor never",
    "Talk to someone",
    "Open to work",
    "Duck intelligence",
    "Prompt engineer",
    "Overkill",
    "Quit Vim",
    "Actually make money",
    "Rewrite everything",
    "Two jobs, one salary",
    "Thrilled to announce",
    "One more video",
    "Log off",
    "Ship happens",
    "Roll credits",
    "Fake it till you ship it",
    "Farming simulator",
    "Six fingers later",
    "Burn the credits",
    "One more scroll",
    "Do the math",
    "Where’s the product?",
    "Unmute yourself",
    "Show the receipts",
    "Redemption season",
    "Do not disturb",
    "Silicon coworker",
  ];
  return (
    <main
      className={(data.dark ? "night" : "") + (notice ? " hasAward" : "")}
      onPointerDownCapture={(e) => {
        if (toolsOpen && !e.target.closest(".moreTools")) toggleTools(false);
      }}
      onPointerMove={motion}
      onPointerUp={stop}
      onPointerCancel={stop}
    >
      <header>
        <div className="brand">
          <Pixel name="alien" size={39} />
          Merge Conflict
        </div>
        <nav>
          {[
            ["Play", Gamepad2],
            ["Challenges", Trophy],
            ["Discoveries", BookOpen],
          ].map(([n, I]) => (
            <button
              key={n}
              title={n}
              aria-label={n}
              className={(modal || "Play") === n ? "active" : ""}
              onClick={() => show(n === "Play" ? "" : n)}
            >
              <I size={19} />
              <span>{n}</span>
            </button>
          ))}
        </nav>
        <div className="tools">
          <a
            className="coffee"
            title="Buy me a coffee"
            aria-label="Buy me a coffee"
            href={supportURL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Coffee />
          </a>
          <button
            className="desktopOnly"
            title={data.dark ? "Light mode" : "Dark mode"}
            onClick={() => update({ ...data, dark: !data.dark })}
          >
            {data.dark ? <Sun /> : <Moon />}
          </button>
          <a
            className="repo"
            aria-label="View Merge Conflict on GitHub"
            title="View on GitHub"
            href="https://github.com/Ojasvvv/MergeConflict"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
          </a>
          <button title="Settings" onClick={() => show("Settings")}>
            <Settings />
          </button>
        </div>
      </header>
      {run && (
        <RunBar
          run={run}
          title={names[goals.indexOf(run.goal)]}
          icon={icon}
          challenge={challenge}
        />
      )}
      <div className="layout">
        <section
          ref={board}
          onPointerDown={(e) => start(e, null)}
          onWheel={(e) => zoom(e.deltaY > 0 ? -0.1 : 0.1)}
          style={{ backgroundPosition: view.x + "px " + view.y + "px" }}
          aria-label="Crafting board"
        >
          <div
            className="world"
            style={{
              transform:
                "translate(" + view.x + "px," + view.y + "px) scale(" + z + ")",
            }}
          >
            {ready && virgin && !held && (
              <div className="guide">
                <svg viewBox="0 0 280 130">
                  <path d="M93 34 Q50 42 34 5 M32 20 L33 4 L49 9 M185 94 Q225 85 246 125 M230 121 L247 126 L247 109" />
                </svg>
                Drag to combine!<i className="glint">✦</i>
                <i className="glint two">✦</i>
              </div>
            )}
            {ready && g.tiles.map((t) => chip(t))}
          </div>
          {ready && !g.tiles.length && (
            <div className="empty" onPointerDown={(e) => e.stopPropagation()}>
              <span>Fresh start?</span>
              <button
                className="primary"
                onClick={() => {
                  edit(fresh().tiles);
                  center();
                  touched(true);
                }}
              >
                <RotateCcw size={17} />
                Restore starters
              </button>
            </div>
          )}
          {ghost && hoverTile && (
            <div className="dropLabel">
              {previous ? "↻ " + previous : "Release to combine"}
            </div>
          )}
          <div className="top" onPointerDown={(e) => e.stopPropagation()}>
            {!run && (
              <button
                className="rank"
                title="Your progress"
                onClick={() => show("Your progress")}
              >
                <Pixel name="cup" size={33} />
                <span>
                  <strong>
                    Lv. {level + 1} <b>{levels[level][1]}</b>
                  </strong>
                  <span className="meter">
                    <i
                      style={{
                        width: nextLevel
                          ? (100 * (discoveries - levels[level][0])) /
                              (nextLevel - levels[level][0]) +
                            "%"
                          : "100%",
                      }}
                    />
                  </span>
                </span>
                <small>
                  {discoveries}
                  {nextLevel ? "/" + nextLevel : ""}
                </small>
              </button>
            )}
          </div>
          {goalTarget && (
            <button
              className="tracking"
              title="Stop tracking"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() => update({ ...data, target: null })}
            >
              <Target size={16} />
              {goalTarget}
              <X size={14} />
            </button>
          )}
          <button
            className="help"
            title="How to play"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={() => show("How to play")}
          >
            <HelpCircle />
          </button>
          <div className="bottom" onPointerDown={(e) => e.stopPropagation()}>
            <div className="bar">
              <button
                title="Undo board change"
                onClick={() => {
                  select(null);
                  cancelCrafts();
                  if (past.current.length) edit(past.current.pop(), false);
                  else message("Nothing to undo");
                }}
              >
                <Undo2 />
              </button>
              <button
                className="desktopOnly"
                title="Clear board"
                onClick={clearBoard}
              >
                <Trash2 />
              </button>
              <button title="Arrange cards" onClick={tidy}>
                <WandSparkles />
              </button>
            </div>
            <button className="hint" onClick={hint}>
              <Lightbulb fill="#ffdb45" /> Get a hint
            </button>
            <div className="bar">
              <button
                className="desktopOnly"
                title="Zoom out"
                onClick={() => zoom(-0.1)}
              >
                <Minus />
              </button>
              <button
                className="percent desktopOnly"
                title="Reset view"
                onClick={center}
              >
                {Math.round(z * 100)}%
              </button>
              <button
                className="desktopOnly"
                title="Zoom in"
                onClick={() => zoom(0.1)}
              >
                <Plus />
              </button>
              <button title="Fit all" onClick={fit}>
                <Focus />
              </button>
              <div className="moreTools">
                <button
                  title="More board tools"
                  aria-expanded={toolsOpen}
                  onClick={() => toggleTools(!toolsOpen)}
                >
                  <Ellipsis />
                </button>
                {toolsOpen && (
                  <div className="toolMenu">
                    <div>
                      <button title="Zoom out" onClick={() => zoom(-0.1)}>
                        <Minus />
                      </button>
                      <button title="Reset view" onClick={center}>
                        {Math.round(z * 100)}%
                      </button>
                      <button title="Zoom in" onClick={() => zoom(0.1)}>
                        <Plus />
                      </button>
                    </div>
                    <button onClick={clearBoard}>
                      <Trash2 />
                      Clear board
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
          {outage && !notice && !modal && (
            <div
              className="outage"
              role="alert"
              onPointerDown={(e) => e.stopPropagation()}
            >
              <button
                aria-label="Dismiss service notice"
                onClick={() => setOutage(null)}
              >
                <X size={18} />
              </button>
              <strong>New recipes are temporarily unavailable</strong>
              <p>Try {outage.pair} again later. Built-in recipes still work.</p>
              <p>
                I’m a solo student developer. If you’re enjoying the game,
                consider buying me a coffee to help cover server costs.
              </p>
              <a href={supportURL} target="_blank" rel="noopener noreferrer">
                <Coffee size={16} />
                Buy me a coffee
              </a>
            </div>
          )}
          {!notice && !outage && (choice || toast || jobs.length > 0) && (
            <div
              role="status"
              aria-live="polite"
              className={
                "toast " +
                (choice && !toast
                  ? "selection"
                  : toast?.win
                    ? "win"
                    : !toast
                      ? "waiting"
                      : "")
              }
            >
              {choice && !toast ? (
                <>
                  <strong>Combine {choice.name} with…</strong>
                  <small>
                    {sparks.size
                      ? "✦ marks a new discovery"
                      : "Tap another element"}
                  </small>
                </>
              ) : toast ? (
                <>
                  <strong>
                    {toast.conflict && <Pixel name="alien" size={24} />}
                    {toast.title}
                  </strong>
                  {toast.sub && <small>{toast.sub}</small>}
                </>
              ) : (
                <strong>
                  <LoaderCircle size={17} />
                  {jobs.length > 1
                    ? jobs.length + " pairs mixing"
                    : jobs[0].a.name + " + " + jobs[0].b.name}
                </strong>
              )}
            </div>
          )}
        </section>
        <aside>
          <h2>
            <Shapes />
            Elements <span>{g.items.length}</span>
          </h2>
          <div className="search">
            <Search size={19} />
            <input
              ref={search}
              aria-label="Search elements"
              onKeyDown={(e) => {
                if (e.key === "Enter" && list.length) {
                  tap({ name: list[0] });
                  query("");
                }
                if (e.key === "Escape") {
                  setOutage(null);
                  query("");
                  e.target.blur();
                }
              }}
              placeholder="Search elements"
              value={q}
              onChange={(e) => query(e.target.value)}
            />
            {!q && <kbd>/</kbd>}
            {q && (
              <button
                aria-label="Clear search"
                onClick={() => {
                  query("");
                  search.current?.focus();
                }}
              >
                <X size={16} />
              </button>
            )}
          </div>
          <div className="sort">
            <button
              aria-label={"Change sort order, " + sortMode}
              title="Change sort order"
              onClick={() => {
                const next =
                  sortMode === "Recent"
                    ? "A–Z"
                    : sortMode === "A–Z"
                      ? "Oldest"
                      : "Recent";
                mode(next);
                if (innerWidth <= 880)
                  message(
                    next === "A–Z"
                      ? "Alphabetical"
                      : next === "Oldest"
                        ? "Oldest first"
                        : "Newest first",
                  );
                inventory.current.scrollTop = 0;
              }}
            >
              {sortMode === "A–Z" ? <ArrowDownAZ /> : <History />}
              {sortMode === "Recent"
                ? "Newest first"
                : sortMode === "A–Z"
                  ? "Alphabetical"
                  : "First discovered"}
            </button>
            <button
              className={onlyStars ? "onlyStars" : ""}
              title="Favorites"
              aria-pressed={onlyStars}
              onClick={() => {
                starred(!onlyStars);
                inventory.current.scrollTop = 0;
              }}
            >
              <Star fill={onlyStars ? "#ffd134" : "none"} />
              Favorites
            </button>
          </div>
          <div
            ref={inventory}
            className="inventory"
            onScroll={(e) => {
              let t = e.currentTarget;
              if (
                t.scrollHeight - t.scrollTop - t.clientHeight < 180 &&
                limit < list.length
              )
                more(limit + 80);
            }}
          >
            {list.slice(0, limit).map((n) => chip({ name: n }, true))}
            {!list.length && (
              <div className="emptylist">
                {onlyStars
                  ? "Star elements in Discoveries to keep them here."
                  : "404. Element not found."}
                <button
                  onClick={() => {
                    query("");
                    starred(false);
                  }}
                >
                  Show all
                </button>
              </div>
            )}
          </div>
        </aside>
      </div>
      {ghost && chip(ghost, false, true)}
      {notice && !modal && (
        <FirstNotice
          name={notice}
          dismiss={dismiss}
          share={() => {
            shareFirst(notice);
            dismiss();
          }}
        />
      )}
      {modal && (
        <div className="shade" onClick={() => show("")}>
          <article
            ref={dialog}
            tabIndex={-1}
            aria-modal="true"
            onKeyDown={(e) => {
              if (e.key !== "Tab") return;
              const controls = [
                ...e.currentTarget.querySelectorAll(
                  "button:not(:disabled),input:not([hidden]),a[href],[tabindex='0']",
                ),
              ].filter((el) => el.getClientRects().length);
              const first = controls[0],
                last = controls.at(-1);
              if (
                e.shiftKey &&
                (document.activeElement === first ||
                  document.activeElement === e.currentTarget)
              ) {
                e.preventDefault();
                last?.focus();
              } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first?.focus();
              }
            }}
            className={
              modal === "Discoveries" && detail
                ? "pathPanel"
                : modal === "Settings"
                  ? "settingsPanel"
                  : modal === "Challenges"
                    ? "challengePanel"
                    : modal === "World firsts"
                      ? "trophyPanel"
                      : ""
            }
            role="dialog"
            aria-label={modal}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="dialogTitle">
              {albumOrigin && (
                <button
                  className="albumBack"
                  aria-label={"Back to " + albumOrigin.parent}
                  title={"Back to " + albumOrigin.parent}
                  onClick={leaveAlbum}
                >
                  <ArrowLeft size={20} />
                </button>
              )}
              {modal === "Settings" && <Pixel name="alien" size={30} />}
              {!(modal === "Discoveries" && detail) && modal}
              <button title="Close" aria-label="Close" onClick={() => show("")}>
                <X />
              </button>
            </h2>
            {modal === "Share achievement" && sharing && (
              <ShareAward site={site || null} key={sharing} name={sharing} />
            )}
            {modal === "World firsts" && (
              <TrophyList
                awards={awards}
                icon={icon}
                shareFirst={shareFirst}
                online={online}
                checked={data.checked}
              />
            )}
            {modal === "Your progress" && (
              <>
                <p>
                  {discoveries} discoveries · {g.history.length} combinations ·{" "}
                  {data.wins.length} challenges won
                </p>
                <button
                  className="albumLink"
                  data-album="Collections"
                  onClick={() => enterAlbum("Collections")}
                >
                  <Award />
                  Collections{" "}
                  <b>
                    {badges}/{collections.length}
                  </b>
                  <ChevronRight />
                </button>
                <p>
                  Best discovery chain <b>{g.best || 0}×</b> · Make new elements
                  in a row to build a chain. There's no time limit.
                </p>
                {levels.map(([num, name], i) => (
                  <div
                    className={"levelrow " + (i === level ? "here" : "")}
                    key={name}
                  >
                    {i <= level ? (
                      <Pixel name="cup" size={24} />
                    ) : (
                      <Lock size={17} />
                    )}
                    <b>{name}</b>
                    <small>{num} discoveries</small>
                  </div>
                ))}
              </>
            )}
            {modal === "Collections" && (
              <>
                <p>
                  Collect sets in free play. Pick a missing item to guide your
                  hints toward it. You can stop tracking anytime.
                </p>
                {collections.map(([emoji, label, ...names]) => (
                  <div
                    className={
                      "set " +
                      (names.every((n) => unlocked.has(n)) ? "done" : "")
                    }
                    key={label}
                  >
                    <h3>
                      {emoji} {label}{" "}
                      <small>
                        {names.filter((n) => unlocked.has(n)).length}/
                        {names.length}
                      </small>
                    </h3>
                    <div>
                      {names.map((n) => (
                        <button
                          key={n}
                          disabled={!!run}
                          className={unlocked.has(n) ? "found" : ""}
                          onClick={() => {
                            if (unlocked.has(n)) {
                              info(n);
                              return;
                            }
                            update({ ...data, target: n });
                            show("");
                            message(
                              "Tracking " + n,
                              "Get a hint to find the next ingredient.",
                            );
                          }}
                        >
                          {unlocked.has(n) ? (
                            <Check size={14} />
                          ) : (
                            <Target size={14} />
                          )}
                          {n}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </>
            )}
            {modal === "Challenges" && (
              <ChallengeList
                {...{ run, names, icon, challenge, routes, unlocked }}
                wins={data.wins}
                resume={() => show("")}
              />
            )}
            {modal === "Discoveries" &&
              (detail ? (
                <DiscoveryPath
                  key={detail}
                  name={detail}
                  steps={trace(detail)}
                  recipes={g.history.filter((h) => h.c === detail)}
                  back={() => inspect("")}
                  pinned={pinned.includes(detail)}
                  toggle={() => pin(detail)}
                  icon={icon}
                  won={Object.hasOwn(awards, detail)}
                  share={() => shareFirst(detail)}
                  site={site}
                />
              ) : (
                <>
                  <p>
                    {g.items.length} elements · {g.history.length} recipes ·{" "}
                    {awardCount} world {awardCount === 1 ? "first" : "firsts"}
                  </p>
                  <button
                    className="albumLink"
                    data-album="Collections"
                    onClick={() => enterAlbum("Collections")}
                  >
                    <Award />
                    Collections{" "}
                    <b>
                      {badges}/{collections.length}
                    </b>
                    <ChevronRight />
                  </button>
                  <button
                    className="albumLink"
                    data-album="World firsts"
                    onClick={() => enterAlbum("World firsts")}
                  >
                    <Trophy />
                    World firsts
                    <b>{awardCount} won</b>
                    <ChevronRight />
                  </button>
                  <div className="search">
                    <Search size={18} />
                    <input
                      placeholder="Filter discoveries"
                      value={collectionSearch}
                      onChange={(e) => {
                        findItem(e.target.value);
                        more(80);
                      }}
                    />
                  </div>
                  {collection.length === 0 && (
                    <p role="status">No discoveries match that search.</p>
                  )}
                  {collection.slice(0, limit).map((n) => (
                    <button className="row" key={n} onClick={() => inspect(n)}>
                      {icon(n)}
                      {n}
                      {Object.hasOwn(awards, n) && (
                        <Trophy size={16} fill="#ffde63" />
                      )}
                      <ChevronRight />
                    </button>
                  ))}
                  {collection.length > limit && (
                    <button
                      className="primary"
                      onClick={() => more(limit + 80)}
                    >
                      Show more
                    </button>
                  )}
                </>
              ))}
            {modal === "Settings" && (
              <>
                <div className="preferences">
                  <Preference
                    icon={Moon}
                    label="Dark mode"
                    enabled={!!data.dark}
                    toggle={() => update({ ...data, dark: !data.dark })}
                  />
                  <Preference
                    icon={Volume2}
                    label="Sound effects"
                    enabled={data.sound}
                    toggle={() => {
                      try {
                        sessionStorage.setItem("mc-sound", String(!data.sound));
                      } catch {}
                      if (!data.sound) beep(true);
                      update({ ...data, sound: !data.sound });
                    }}
                  />
                  <Preference
                    icon={Sparkles}
                    label="Discovery sparks"
                    note="Mark pairs that unlock a new element."
                    enabled={data.sparks !== false}
                    toggle={() =>
                      update({ ...data, sparks: data.sparks === false })
                    }
                  />
                </div>
                <div className="saveTools">
                  <h3>Game progress</h3>
                  <small>Saved automatically in this browser.</small>
                  <div>
                    <button onClick={exportSave}>
                      <Download />
                      Export save
                    </button>
                    <button onClick={() => file.current.click()}>
                      <Upload />
                      Import save
                    </button>
                  </div>
                  <input
                    hidden
                    ref={file}
                    type="file"
                    accept=".json"
                    onChange={loadSave}
                  />
                </div>
                <button
                  className="instructions"
                  onClick={() => show("How to play")}
                >
                  <HelpCircle size={20} />
                  How to play
                  <ChevronRight size={18} />
                </button>
              </>
            )}
            {modal === "How to play" && (
              <>
                <p>
                  Tap two different ingredients to combine them. Tap the same
                  inventory item twice to place two copies. Tap both cards on
                  the board or drag one onto the other to merge them.
                </p>
                <p>
                  Drag empty space to pan. Scroll to zoom. Drop a card back in
                  Elements to remove it. Undo restores board positions and keeps
                  discoveries.
                </p>
                <p>
                  Right-click an element or open Discoveries to trace its
                  origins and star favorites. A check mark means you’ve tried
                  that pair. Use / to search and Enter to select the first
                  match. Stuck? Get a hint for an undiscovered combination.
                </p>
                <p>
                  In online free play, unsolved pairs are sent to Cerebras. New
                  recipes are shared across players. Challenges use fixed
                  recipes. Choose End run on the board to return to free play.
                </p>
                <button className="primary" onClick={() => show("")}>
                  Let’s cook
                </button>
              </>
            )}
          </article>
        </div>
      )}
    </main>
  );
}
