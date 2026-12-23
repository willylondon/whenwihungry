"use client";

import Link from "next/link";
import { useEffect, useRef, type ComponentProps } from "react";
import { track } from "@vercel/analytics";
import { SocialShare } from "@/components/place/social-share";
import { siteUrl } from "@/lib/site-url";
import styles from "./food-story.module.css";

type StoryLinkProps = Omit<ComponentProps<typeof Link>, "href" | "onClick"> & {
  href: string;
  source: "directory" | "search" | "read-next" | "comparison" | "reviews" | "feature" | "guide";
};

export function StoryLink({ href, source, ...props }: StoryLinkProps) {
  return <Link {...props} href={href} onClick={() => track("Story link clicked", { source, destination: href })} />;
}

// Accept only campaign labels we publish. Never pass through arbitrary query text.
const channels = new Set(["instagram", "facebook", "tiktok", "whatsapp", "copy", "native"]);

export function ArticleTools({ path, name }: { path: string; name: string }) {
  const tools = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const article = tools.current?.closest("article");
    if (!article) return;
    const tag = new URLSearchParams(window.location.search).get("via") ?? "";
    const channel = channels.has(tag) ? tag : "untagged";
    if (channel !== "untagged") track("Story referral", { story: path, channel });

    // Count once per mounted story, only after 30 visible seconds and halfway through the text.
    let remaining = 30_000;
    let started = 0;
    let timer: number | undefined;
    const cleanup = () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", visibility);
      window.removeEventListener("scroll", checkDepth);
    };
    const checkDepth = () => {
      if (document.hidden || remaining > 0 || !tools.current) return;
      const start = article.getBoundingClientRect().top;
      const end = tools.current.getBoundingClientRect().top;
      if ((start + end) / 2 > window.innerHeight) return;
      cleanup();
      track("Story engaged", { story: path, channel });
    };
    function visibility() {
      if (document.hidden) {
        if (timer !== undefined) remaining = Math.max(0, remaining - (performance.now() - started));
        window.clearTimeout(timer);
        timer = undefined;
        return;
      }
      started = performance.now();
      timer = window.setTimeout(() => {
        timer = undefined;
        remaining = 0;
        window.addEventListener("scroll", checkDepth, { passive: true });
        checkDepth();
      }, remaining);
    }
    document.addEventListener("visibilitychange", visibility);
    visibility();
    return cleanup;
  }, [path]);

  return <div ref={tools} className={styles.tools}>
    <p className={styles.kicker}>Share this story</p>
    <SocialShare name={name} url={siteUrl(path)} article />
  </div>;
}
