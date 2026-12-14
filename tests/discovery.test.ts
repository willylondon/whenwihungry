import { expect, it } from "vitest";
import { openingHours } from "@/lib/opening-hours";
import { distanceKm } from "@/components/browse/personal-spots";

it("supports JSON-encoded schedules, weekday text and legacy arrays", () => {
  expect(openingHours(JSON.stringify({ "All Days": "7 AM - 9 PM" }))).toEqual(["All Days: 7 AM - 9 PM"]);
  expect(openingHours({ weekday_text: ["Monday: Closed"], open_now: true })).toEqual(["Monday: Closed"]);
  expect(openingHours(["Daily", null])).toEqual(["Daily"]);
  expect(openingHours("{invalid")).toEqual([]);
  expect(openingHours({ open_now: true })).toEqual([]);
});

it("measures straight-line kilometres locally", () => {
  expect(distanceKm(18, -77, { lat: 18, lng: -77 })).toBe(0);
  expect(distanceKm(18, -77, { lat: 19, lng: -77 })).toBeCloseTo(111.195, 2);
});
