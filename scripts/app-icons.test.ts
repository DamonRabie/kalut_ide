// @vitest-environment node
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const tauri = join(import.meta.dirname, "../src-tauri");
const config = JSON.parse(readFileSync(join(tauri, "tauri.conf.json"), "utf8")) as {
  bundle: { icon: string[] };
};

describe("app icons", () => {
  // Tauri reads the window icon as 8-bit RGBA. A 16-bit PNG builds, but the app crashes at launch.
  it.each(config.bundle.icon.filter((path) => path.endsWith(".png")))("%s is an 8-bit RGBA PNG", (path) => {
    const header = readFileSync(join(tauri, path));
    expect({ bitDepth: header[24], colorType: header[25] }).toEqual({ bitDepth: 8, colorType: 6 });
  });
});
