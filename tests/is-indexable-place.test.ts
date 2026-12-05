import { describe, expect, it } from "vitest";
import { isIndexablePlace, type IndexablePlaceLike } from "@/lib/place-status";

describe("isIndexablePlace", () => {
  const description = "a".repeat(180);

  it.each<[IndexablePlaceLike, boolean]>([
    [{}, false],
    [{ address: "King Street" }, false],
    [{ description, address: "   " }, false],
    [{ description: `  ${description.slice(1)}  `, address: "King Street" }, false],
    [{ description: `  ${description}  `, address: "King Street" }, true],
    [{ community_review_count: 0 }, false],
    [{ community_review_count: -1 }, false],
    [{ community_review_count: 1 }, true],
    [{ slug: "rok-hotel-kingston" }, true],
    [{ slug: "rok-hotel-kingston-comeback" }, false],
    [{ review_video_url: "https://www.tiktok.com/@example" }, false],
    [{ review_video_url: "https://www.tiktok.com/@example/video/123" }, true],
    [{ has_critic_review: true, verdict: "WORTH_IT" }, false],
    [{ verdict: "WORTH_IT", headline: "Written verdict", published_at: "2026-10-07", review_status: "draft" }, false],
    [{ verdict: "WORTH_IT", headline: "Written verdict", published_at: "2026-10-07", review_status: "published" }, true]
  ])("checks the available editorial signals in %j", (place, expected) => {
    expect(isIndexablePlace(place)).toBe(expected);
  });
});
