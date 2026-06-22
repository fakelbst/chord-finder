import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("current chord hero layout", () => {
  it("places chord-note letters before interval-number cards and keeps the hero compact", () => {
    const app = readFileSync(new URL("./App.tsx", import.meta.url), "utf8");
    const css = readFileSync(new URL("./App.css", import.meta.url), "utf8");
    const hero = app.slice(app.indexOf('<section className="hero-panel">'), app.indexOf('<div className="workspace-grid">'));

    expect(hero.indexOf('className="note-summary"')).toBeLessThan(hero.indexOf('className="tone-strip"'));
    expect(css).toContain("min-height: 124px");
    expect(css).not.toContain("min-height: 168px");
  });
});
