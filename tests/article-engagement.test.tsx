// @vitest-environment jsdom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ArticleTools } from "@/components/reviews/article-tools";
import { track } from "@vercel/analytics";

vi.mock("@vercel/analytics", () => ({ track: vi.fn() }));

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.clearAllMocks();
  vi.unstubAllGlobals();
  history.replaceState(null, "", "/");
});

describe("story analytics", () => {
  it.each(["instagram", "private-unrecognised-tag"])("only counts visible time and one halfway read for %s", via => {
    vi.useFakeTimers();
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    history.replaceState(null, "", "/reviews/noa-bakehouse?via=" + via);
    const hidden = vi.spyOn(document, "hidden", "get").mockReturnValue(false);
    const parent = document.createElement("article");
    const root = createRoot(parent);
    const story = "/reviews/noa-bakehouse";
    const channel = via === "instagram" ? via : "untagged";
    act(() => root.render(<ArticleTools path={story} name="NOA Bakehouse" />));
    const box = vi.spyOn(parent.firstElementChild!, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 5000));
    if (via === "instagram") expect(track).toHaveBeenCalledWith("Story referral", { story, channel });
    else expect(track).not.toHaveBeenCalled();
    vi.clearAllMocks();
    vi.advanceTimersByTime(10000);
    hidden.mockReturnValue(true);
    document.dispatchEvent(new Event("visibilitychange"));
    vi.advanceTimersByTime(60000);
    hidden.mockReturnValue(false);
    document.dispatchEvent(new Event("visibilitychange"));
    vi.advanceTimersByTime(19999);
    expect(track).not.toHaveBeenCalled();
    vi.advanceTimersByTime(1);
    expect(track).not.toHaveBeenCalled();
    box.mockReturnValue(new DOMRect(0, 100));
    window.dispatchEvent(new Event("scroll"));
    window.dispatchEvent(new Event("scroll"));
    expect(track).toHaveBeenCalledOnce();
    expect(track).toHaveBeenCalledWith("Story engaged", { story, channel });
    act(() => root.unmount());
  });
});
