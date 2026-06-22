import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("piano key labels", () => {
  it("keeps the root dot attached to the note label instead of layering two bottom markers", () => {
    const css = readFileSync(new URL("./App.css", import.meta.url), "utf8");

    expect(css).not.toContain(".piano-key.root::after");
    expect(css).toContain(".piano-key.root span::before");
  });
});
