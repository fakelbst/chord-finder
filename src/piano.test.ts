import { describe, expect, it } from "vitest";
import { makeChord } from "./music";
import { getPianoKeyboardLayout } from "./piano";

describe("getPianoKeyboardLayout", () => {
  it("shows one context octave on each side of the highlighted middle octave", () => {
    const layout = getPianoKeyboardLayout(makeChord("C", "maj7"));

    expect(layout.keys).toHaveLength(36);
    expect(layout.keys[0].name).toBe("C3");
    expect(layout.keys.at(-1)?.name).toBe("B5");
    expect(layout.octaves.map((octave) => octave.label)).toEqual(["C3-B3", "C4-B4", "C5-B5"]);
  });

  it("only highlights chord notes in the middle octave", () => {
    const layout = getPianoKeyboardLayout(makeChord("C", "maj7"));
    const activeKeys = layout.keys.filter((key) => key.active).map((key) => key.name);
    const rootKeys = layout.keys.filter((key) => key.root).map((key) => key.name);

    expect(activeKeys).toEqual(["C4", "E4", "G4", "B4"]);
    expect(rootKeys).toEqual(["C4"]);
    expect(layout.keys.find((key) => key.name === "C3")?.active).toBe(false);
    expect(layout.keys.find((key) => key.name === "C5")?.active).toBe(false);
  });
});
