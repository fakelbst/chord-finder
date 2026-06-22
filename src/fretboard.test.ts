import { describe, expect, it } from "vitest";
import type { GuitarVoicing } from "./music";
import { getFretboardLayout } from "./fretboard";

describe("getFretboardLayout", () => {
  it("places open-position chord markers above the strings and fretted notes inside stable fret cells", () => {
    const voicing: GuitarVoicing = {
      title: "开放指型",
      frets: [null, 3, 2, 0, 1, 0],
      fingers: [null, 3, 2, null, 1, null],
      bassString: 1,
      muted: 1,
      span: 2,
    };

    const layout = getFretboardLayout(voicing);

    expect(layout.startFret).toBe(1);
    expect(layout.hasNut).toBe(true);
    expect(layout.stringLabelSide).toBe("left");
    expect(layout.displayStrings.map((string) => string.label).join("")).toBe("EBGDAE");
    expect(layout.frets).toEqual([1, 2, 3, 4, 5]);
    expect(layout.strings.map((string) => string.marker)).toEqual(["x", null, null, "o", null, "o"]);
    expect(layout.strings.map((string) => string.fretIndex)).toEqual([null, 2, 1, null, 0, null]);
  });

  it("labels shifted positions and keeps fret indexes relative to the visible window", () => {
    const voicing: GuitarVoicing = {
      title: "8品把位",
      frets: [8, 10, 10, 9, 8, 8],
      fingers: [1, 3, 3, 2, 1, 1],
      bassString: 0,
      muted: 0,
      span: 2,
    };

    const layout = getFretboardLayout(voicing);

    expect(layout.startFret).toBe(8);
    expect(layout.hasNut).toBe(false);
    expect(layout.positionLabel).toBe("8品起");
    expect(layout.frets).toEqual([8, 9, 10, 11, 12]);
    expect(layout.strings.map((string) => string.fretIndex)).toEqual([0, 2, 2, 1, 0, 0]);
  });

  it("shifts away from the nut when a second-position shape would otherwise overflow the five visible frets", () => {
    const voicing: GuitarVoicing = {
      title: "2品把位",
      frets: [2, 4, 6, 6, 5, 2],
      fingers: [1, 2, 4, 4, 3, 1],
      bassString: 0,
      muted: 0,
      span: 4,
    };

    const layout = getFretboardLayout(voicing);

    expect(layout.startFret).toBe(2);
    expect(layout.hasNut).toBe(false);
    expect(layout.frets).toEqual([2, 3, 4, 5, 6]);
    expect(layout.strings.map((string) => string.fretIndex)).toEqual([0, 2, 4, 4, 3, 0]);
  });
});
