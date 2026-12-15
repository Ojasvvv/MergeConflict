import { promote } from "./public-site.mjs";
import { useState, useEffect } from "react";
import {
  Share2,
  Copy,
  Mail,
  Camera,
  Download,
  X,
  ExternalLink,
} from "lucide-react";
import Pixel from "./pixels";

export function FirstNotice({ name, share, dismiss }) {
  return (
    <div className="firstNotice" role="status">
      <Pixel name="cup" size={42} />
      <div>
        <strong>World first!</strong>
        <span>You were first to unlock {name}.</span>
      </div>
      <button onClick={share}>
        <Share2 size={16} /> Share
      </button>
      <button aria-label="Dismiss award" onClick={dismiss}>
        <X size={18} />
      </button>
    </div>
  );
}

// Portrait PNG for social apps that accept images instead of prefilled links.
function storyCard(name, emoji, site) {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext("2d");
  const ink = "#231f34",
    purple = "#744adc",
    yellow = "#ffe78c";
  ctx.fillStyle = "#f5f0ff";
  ctx.fillRect(0, 0, 1080, 1920);
  ctx.fillStyle = "#d2c2ed";
  for (let y = 0; y < 1920; y += 54)
    for (let x = 0; x < 1080; x += 54) {
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, 2 * Math.PI);
      ctx.fill();
    }
  function box(x, y, w, h, color) {
    for (const d of [15, 0]) {
      ctx.beginPath();
      ctx.roundRect(x, y + d, w, h, 54);
      ctx.fillStyle = d ? ink : color;
      ctx.strokeStyle = ink;
      ctx.lineWidth = 8;
      ctx.fill();
      ctx.stroke();
    }
  }
  function text(line, y, size, color = ink, max = 866) {
    ctx.fillStyle = color;
    ctx.textAlign = "center";
    ctx.font = "bold " + size + 'px "Space Grotesk Variable",sans-serif';
    ctx.fillText(line, 540, y, max);
  }
  text("Merge Conflict", 325, 78);
  box(80, 475, 920, 940, "white");
  text("🏆", 708, 155);
  text("WORLD FIRST", 834, 76, purple);
  text("I was first to unlock", 939, 55);
  box(135, 1009, 810, 185, yellow);
  text(emoji + "  " + name, 1128, 73, ink, 740);
  text("Who’s next?", 1330, 57);
  if (site) {
    text("Try this game here", 1558, 52);
    text(site, 1650, 47, purple, 960);
  } else text("Merge Conflict", 1590, 58, purple);
  return new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
}

export function ShareAward({ name, emoji = "🏆", earnedAt, site }) {
  const [note, status] = useState(""),
    [file, prepare] = useState(null);
  useEffect(() => {
    let active = true;
    prepare(null);
    document.fonts.ready
      .then(() => storyCard(name, emoji, site))
      .then((blob) => {
        if (!active) return;
        if (!blob) throw Error();
        prepare(
          new File(
            [blob],
            "merge-conflict-" + name.replaceAll(/[^a-z0-9]/gi, "-") + ".png",
            { type: "image/png" },
          ),
        );
      })
      .catch(() => {
        if (active)
          status("Image unavailable. You can still copy your achievement.");
      });
    return () => {
      active = false;
    };
  }, [name, emoji, site]);
  const title = "I was the first to unlock " + name + " in Merge Conflict!";
  const message = promote(title, site);
  const esc = encodeURIComponent;
  function download() {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(file);
    a.download = file.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
    status("Story card saved. Attach the PNG to your post or message.");
  }
  const canShareImage =
    file &&
    typeof navigator.share === "function" &&
    navigator.canShare?.({ files: [file], text: message });
  async function share(event) {
    if (!file) {
      event.preventDefault();
      return;
    }
    if (!canShareImage) {
      // Keep the link's text draft. Web composers cannot attach a local file.
      download();
      return;
    }
    event.preventDefault();
    try {
      await navigator.share({ files: [file], text: message });
    } catch (e) {
      if (e.name !== "AbortError")
        status(
          "Sharing didn't open. Save the story card and attach it manually.",
        );
    }
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      status("Copied! Paste it anywhere.");
    } catch {
      window.prompt("Copy your achievement", message);
    }
  }
  return (
    <div className="awardPanel">
      <div className="awardTicket">
        <Pixel name="cup" size={68} />
        <b>World first</b>
        <span>You were the first to unlock</span>
        <h3>
          {emoji} {name}
        </h3>
        <small>
          Merge Conflict · {new Date(earnedAt).toLocaleDateString()}
        </small>
      </div>
      <p className="sharePreview">{message}</p>
      <div className="shareGrid">
        <a
          onClick={share}
          aria-disabled={!file}
          target="_blank"
          rel="noopener noreferrer"
          href={"https://twitter.com/intent/tweet?text=" + esc(message)}
        >
          <ExternalLink size={17} />
          Post on X
        </a>
        <a
          onClick={share}
          aria-disabled={!file}
          target="_blank"
          rel="noopener noreferrer"
          href={
            "https://mail.google.com/mail/?view=cm&fs=1&su=" +
            esc(title) +
            "&body=" +
            esc(message)
          }
        >
          <Mail size={17} />
          Gmail
        </a>
        <button disabled={!file} onClick={share}>
          <Camera size={17} />
          Instagram
        </button>
        <button onClick={copy}>
          <Copy size={17} />
          Copy text
        </button>
        <button disabled={!file} onClick={download}>
          <Download size={17} />
          Story card
        </button>
        {canShareImage ? (
          <button disabled={!file} onClick={share}>
            <Share2 size={17} />
            More apps
          </button>
        ) : (
          <a
            onClick={share}
            aria-disabled={!file}
            href={"mailto:?subject=" + esc(title) + "&body=" + esc(message)}
          >
            <Mail size={17} />
            Email
          </a>
        )}
      </div>
      <small role="status">
        {note ||
          (!file
            ? "Preparing your image…"
            : canShareImage
              ? "Choose the app in your share sheet to send the image and text."
              : "Attach the downloaded PNG to your draft or upload it to Instagram.")}
      </small>
    </div>
  );
}
