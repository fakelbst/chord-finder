import { describe, expect, it } from "vitest";
import { generateGuitarVoicings, makeChord } from "./music";

describe("generateGuitarVoicings", () => {
  it("prefers the common open Cmaj7 shape over high-position open-string hybrids", () => {
    const [recommended] = generateGuitarVoicings(makeChord("C", "maj7"));

    expect(recommended.frets).toEqual([null, 3, 2, 0, 0, 0]);
  });
});
