import { awardArt } from "./award-art.mjs";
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

export function ShareAward({ name, site }) {
  const [note, status] = useState(""),
    [card, prepare] = useState(null),
    [saving, setSaving] = useState(false);
  const basename =
    "merge-conflict-" + name.replaceAll(/[^a-z0-9]+/gi, "-").toLowerCase();
  useEffect(() => {
    let active = true,
      url;
    prepare(null);
    awardArt(name, site)
      .then((blob) => {
        if (!active) return;
        url = URL.createObjectURL(blob);
        prepare({
          url,
          file: new File([blob], basename + ".png", { type: "image/png" }),
        });
      })
      .catch(() => {
        if (active)
          status("Image unavailable. You can still copy the caption.");
      });
    return () => {
      active = false;
      if (url) URL.revokeObjectURL(url);
    };
  }, [name, site, basename]);
  const file = card?.file;
  const title = "I was the first to discover “" + name + "” in Merge Conflict.";
  const message = site ? title + "\n\nYour turn → " + site : title;
  const esc = encodeURIComponent;
  async function story() {
    setSaving(true);
    try {
      const blob = await awardArt(name, site, true);
      saveImage(blob, basename + "-story.png");
      status("Story image saved.");
    } catch {
      status("Couldn’t save the story. Try again.");
    } finally {
      setSaving(false);
    }
  }
  function saveImage(blob, filename) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  }
  function download() {
    saveImage(file, file.name);
    status("Image saved. Attach the PNG to your post or message.");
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
        {card && (
          <img src={card.url} alt={"World first in Merge Conflict: " + name} />
        )}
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
        <button disabled={saving} onClick={story}>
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
