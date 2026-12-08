import test from "node:test";
import assert from "node:assert/strict";
import { assessWeather, describeLeafImage, filterListings, getCalendar, inspectLeafPixels } from "../domain.mjs";

test("weather checks flag heavy rain and high temperature", () => {
  const alerts = assessWeather(36, 55);
  assert.deepEqual(alerts.map(({ level }) => level), ["warning", "danger"]);
  assert.equal(assessWeather(25, 3)[0].level, "good");
});

test("calendar adapts its seasonal guidance to the selected region", () => {
  assert.match(getCalendar("nord", 0)[0].action, /Récolter/);
  assert.match(getCalendar("centre", 2)[0].action, /Préparer/);
  assert.equal(getCalendar("not-a-zone", 0).length, 3);
});

test("market search matches product or location without changing the source", () => {
  const listings = [{ product: "Maïs jaune", location: "Bafoussam" }, { product: "Tomates", location: "Douala" }];
  assert.equal(filterListings(listings, "BAFOUS").length, 1);
  assert.equal(filterListings(listings, "").length, 2);
});

test("leaf image inspection produces cautious observations and rejects malformed data", () => {
  const pixels = new Uint8ClampedArray([40, 120, 35, 255, 50, 130, 40, 255]);
  const stats = inspectLeafPixels(pixels);
  assert.equal(stats.greenRatio, 1);
  assert.match(describeLeafImage(stats).title, /Aucun signe/);
  assert.match(describeLeafImage({ ...stats, brownRatio: 0.2 }).title, /Colorations/);
  assert.throws(() => inspectLeafPixels(new Uint8ClampedArray([1, 2, 3])), TypeError);
});
