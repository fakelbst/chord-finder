import type { GuitarVoicing } from "./music";

export const GUITAR_STRING_NAMES = ["E", "A", "D", "G", "B", "E"] as const;

export type StringMarker = "x" | "o";

export type FretboardStringLayout = {
  name: string;
  label: string;
  stringIndex: number;
  fret: number | null;
  finger: number | null;
  marker: StringMarker | null;
  fretIndex: number | null;
};

export type FretboardLayout = {
  startFret: number;
  frets: number[];
  hasNut: boolean;
  positionLabel: string | null;
  stringLabelSide: "left";
  strings: FretboardStringLayout[];
  displayStrings: FretboardStringLayout[];
};

export function getFretboardLayout(
  voicing: GuitarVoicing,
  stringNames: readonly string[] = GUITAR_STRING_NAMES,
): FretboardLayout {
  const positiveFrets = voicing.frets.filter((fret): fret is number => fret !== null && fret > 0);
  const minFret = positiveFrets.length ? Math.min(...positiveFrets) : 1;
  const maxFret = positiveFrets.length ? Math.max(...positiveFrets) : 0;
  const fretCount = 5;
  const fitsOpenPosition = minFret <= 2 && maxFret <= fretCount;
  const startFret = fitsOpenPosition ? 1 : minFret;
  const frets = Array.from({ length: fretCount }, (_, index) => startFret + index);
  const strings: FretboardStringLayout[] = voicing.frets.map((fret, stringIndex) => {
    const isOpen = fret === 0;
    const isMuted = fret === null;
    const fretIndex = fret !== null && fret > 0 ? fret - startFret : null;
    const marker: StringMarker | null = isMuted ? "x" : isOpen ? "o" : null;
    return {
      name: stringNames[stringIndex] ?? "",
      label: stringNames[stringIndex] ?? "",
      stringIndex,
      fret,
      finger: voicing.fingers[stringIndex] ?? null,
      marker,
      fretIndex: fretIndex !== null && fretIndex >= 0 && fretIndex < fretCount ? fretIndex : null,
    };
  });

  return {
    startFret,
    frets,
    hasNut: startFret === 1,
    positionLabel: startFret === 1 ? null : `${startFret}品起`,
    stringLabelSide: "left",
    strings,
    displayStrings: [...strings].reverse(),
  };
}
