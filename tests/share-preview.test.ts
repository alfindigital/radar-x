import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("shared links carry an absolute base and a 1200x630 image", () => {
  const layout = readFileSync("src/app/layout.tsx", "utf8");
  assert.match(layout, /metadataBase: new URL\("https:\/\/radarx\.web\.id"\)/);
  assert.match(layout, /card: "summary_large_image"/);
  assert.match(layout, /siteName: "RadarX", url: "\.\/"/, "WhatsApp needs og:url");

  const png = readFileSync("src/app/opengraph-image.png");
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630]);
  assert.ok(png.length < 300_000, "chat apps drop heavy preview images");
  assert.ok(readFileSync("src/app/opengraph-image.alt.txt", "utf8").length > 20);
});
