"use client";

import { useState, useSyncExternalStore } from "react";
import { track } from "@vercel/analytics";

const noSubscription = () => () => {};
type Channel = "native" | "copy" | "whatsapp" | "facebook";

/** Listing shares keep their canonical URL. Story links identify the selected channel. */
export function SocialShare({ url, name, article = false }: { url: string; name: string; article?: boolean }) {
  const [copyState, setCopyState] = useState<"ready" | "copied" | "manual">("ready");
  const canNativeShare = useSyncExternalStore(noSubscription, () => typeof navigator.share === "function", () => false);
  const link = (channel: Channel) => article ? url + "?via=" + channel : url;
  const record = (channel: Channel) => {
    if (article) track("Story share selected", { channel, story: new URL(url).pathname });
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(link("copy"));
      setCopyState("copied");
      setTimeout(() => setCopyState("ready"), 2000);
      record("copy");
    } catch {
      setCopyState("manual");
    }
  };

  return (
    <div className="share-row" aria-label={`Share ${name}`} role="group">
      {canNativeShare && <button type="button" className="share-pill share-pill-primary" onClick={() => {
        record("native");
        navigator.share({ title: name, url: link("native") }).catch(() => {});
      }}>Share</button>}
      <a className="share-pill" href={`https://wa.me/?text=${encodeURIComponent(name + " - " + link("whatsapp"))}`} target="_blank" rel="noopener noreferrer" onClick={() => record("whatsapp")}>
        WhatsApp<span className="sr-only"> (opens in a new tab)</span>
      </a>
      <a className="share-pill" href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(link("facebook"))}`} target="_blank" rel="noopener noreferrer" onClick={() => record("facebook")}>
        Facebook<span className="sr-only"> (opens in a new tab)</span>
      </a>
      <button type="button" className="share-pill" onClick={copyToClipboard}>{copyState === "copied" ? "Link copied" : "Copy link"}</button>
      <span className="sr-only" role="status">{copyState === "copied" ? "Link copied" : copyState === "manual" ? "Select the link to copy it manually" : ""}</span>
      {copyState === "manual" && <input aria-label="Link to copy" readOnly value={link("copy")} onFocus={event => event.currentTarget.select()} />}
    </div>
  );
}
