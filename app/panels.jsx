import { useEffect, useState } from "react";
import {
  Check,
  ArrowRight,
  Lock,
  RotateCcw,
  Search,
  Trophy,
  X,
} from "lucide-react";
import { goals } from "./engine.mjs";
import { milestoneRows, milestones } from "./milestones.mjs";

function remaining(run) {
  const n = run.limit - run.count;
  return n + " merge" + (n === 1 ? "" : "s") + " left";
}
export function RunBar({ run, title, icon, challenge }) {
  return (
    <div className="runBar">
      <div className="goalIcon">{icon(run.goal, 31)}</div>
      <div className="runTitle">
        <small>Challenge · {title}</small>
        <strong>Craft {run.goal}</strong>
      </div>
      <div
        className={"budget" + (run.limit - run.count < 3 ? " low" : "")}
        role="status"
      >
        {remaining(run)}
        <div aria-hidden>
          {Array.from({ length: run.limit }, (_, i) => (
            <i key={i} className={i < run.limit - run.count ? "left" : ""} />
          ))}
        </div>
      </div>
      <button title="Restart challenge" onClick={() => challenge(run.goal)}>
        <RotateCcw size={16} />
        <span>Restart</span>
      </button>
      <button className="endRun" onClick={() => challenge(null)}>
        <X size={16} />
        End run
      </button>
    </div>
  );
}

const secret = new Set(["Touch Grass", "Container Dating", "This Game"]);
const engineering = new Set([
  "Code",
  "AI",
  "GitHub",
  "Internet",
  "React",
  "Unicorn",
  "JavaScript",
  "Stack Overflow",
  "Merge Conflict",
  "ChatGPT",
  "Kubernetes",
  "Profit",
  "Rust",
  "Full Stack",
]);
export function ChallengeList({
  run,
  names,
  icon,
  challenge,
  routes,
  unlocked,
  wins,
  resume,
}) {
  const [filter, filterBy] = useState("All");
  const rows = goals
    .map((goal, i) => ({
      goal,
      title: names[i],
      budget: routes[goal].length + 3,
      type: secret.has(goal)
        ? "Secrets"
        : engineering.has(goal)
          ? "Engineering"
          : "Memes",
      hidden: secret.has(goal) && !unlocked.has(goal),
      won: wins.includes(goal),
    }))
    .filter((row) => filter === "All" || row.type === filter)
    .sort(
      (a, b) =>
        Number(a.hidden) - Number(b.hidden) ||
        Number(a.won) - Number(b.won) ||
        a.budget - b.budget,
    );
  return (
    <>
      <div className="clearCount">
        <Trophy size={17} fill="#ffdc62" />
        {wins.length} / {goals.length} cleared
      </div>
      {run ? (
        <button className="resume" onClick={resume}>
          {icon(run.goal, 32)}
          <span>
            Craft {run.goal}
            <small>
              {remaining(run)} · Finish or end on the board to switch.
            </small>
          </span>
          <b>
            Resume <ArrowRight size={16} />
          </b>
        </button>
      ) : (
        <p>
          Start with four elements. Craft the target within the limit. Only
          successful merges count. Your free play board stays saved.
        </p>
      )}
      <div className="tabs">
        {["All", "Engineering", "Memes", "Secrets"].map((n) => (
          <button
            key={n}
            aria-pressed={filter === n}
            className={filter === n ? "active" : ""}
            onClick={() => filterBy(n)}
          >
            {n}
          </button>
        ))}
      </div>
      <div className="challengeList" key={filter}>
        {rows.map(({ goal, title, budget, hidden, won, type }) => (
          <button
            key={goal}
            data-goal={hidden ? undefined : goal}
            className={"mission " + type + (won ? " cleared" : "")}
            disabled={hidden || !!run}
            onClick={() => challenge(goal)}
          >
            <span className="goalIcon">
              {hidden ? <Lock size={21} /> : icon(goal, 30)}
            </span>
            <span className="missionText">
              <strong>{hidden ? "Secret challenge" : "Craft " + goal}</strong>
              <small>{hidden ? "Discover it in free play first" : title}</small>
            </span>
            {!hidden && <span className="missionLimit">{budget} merges</span>}
            {!hidden && !run && (
              <b>
                {won ? (
                  <>
                    <Check size={15} /> Replay
                  </>
                ) : (
                  <>
                    Start <ArrowRight size={15} />
                  </>
                )}
              </b>
            )}
          </button>
        ))}
      </div>
    </>
  );
}

export function TrophyList({ awards, icon, shareFirst, online, checked }) {
  const [search, find] = useState("");
  const [claims, load] = useState(null);
  const offline = location.protocol === "file:";
  useEffect(() => {
    if (offline || !online) return;
    const controller = new AbortController();
    fetch("/api/first?claimed=milestones", { signal: controller.signal })
      .then((r) => r.json())
      .then(({ claimed }) =>
        load(Array.isArray(claimed) ? new Set(claimed) : false),
      )
      .catch(() => {
        if (!controller.signal.aborted) load(false);
      });
    return () => controller.abort();
  }, [online, offline]);
  // Show only online titles this player has actually encountered.
  const won = new Set(Object.keys(awards));
  const played = new Set([...(checked || []), ...won]);
  const discoveries = [...played]
    .filter((element) => !milestones.includes(element))
    .map((element) => ({ element, category: "Online discovery" }));
  const rows = [...milestoneRows, ...discoveries]
    .filter(({ element, category }) =>
      (element + " " + category)
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
    )
    .sort(
      (a, b) =>
        Number(won.has(b.element)) - Number(won.has(a.element)) ||
        a.element.localeCompare(b.element),
    );
  return (
    <>
      <p>
        Race for {milestoneRows.length} built-in milestones and every new online
        discovery. Each title has one winner worldwide.
      </p>
      {offline ? (
        <small>Open the online game to enter the race.</small>
      ) : online === false || claims === false ? (
        <small>Live trophy status unavailable.</small>
      ) : null}
      <div className="search">
        <Search size={17} />
        <input
          aria-label="Search trophies"
          placeholder="Search trophies or categories"
          value={search}
          onChange={(e) => find(e.target.value)}
        />
      </div>
      <div
        className="trophyList"
        role="region"
        aria-label="Trophy list"
        tabIndex={0}
        key={search}
      >
        {rows.length === 0 && <p>No trophies found.</p>}
        {rows.map(({ element: n, category }) => (
          <button
            className="row"
            key={n}
            disabled={!won.has(n)}
            onClick={() => shareFirst(n)}
          >
            {icon(n)}
            <div>
              {n}
              <small>{category}</small>
            </div>
            {won.has(n) ? (
              <>
                <span className="yours">You were first · Share</span>
                <Trophy size={16} fill="#ffde63" />
              </>
            ) : played.has(n) || (claims && claims.has(n)) ? (
              <span className="claimed">Already claimed</span>
            ) : (
              <span>{claims ? "Unclaimed" : "Rare milestone"}</span>
            )}
          </button>
        ))}
      </div>
    </>
  );
}
