import type { Chord } from "./music";
import { pianoKeys, pitchClass } from "./music";

export type PianoKeyLayout = ReturnType<typeof pianoKeys>[number] & {
  active: boolean;
  root: boolean;
  focus: boolean;
};

export type PianoOctaveLayout = {
  label: string;
  startMidi: number;
  endMidi: number;
  focus: boolean;
  keys: PianoKeyLayout[];
};

export type PianoKeyboardLayout = {
  keys: PianoKeyLayout[];
  octaves: PianoOctaveLayout[];
  focusLabel: string;
};

export function getPianoKeyboardLayout(chord: Chord, centerStartMidi = 60): PianoKeyboardLayout {
  const contextOctaves = 1;
  const octaveSize = 12;
  const startMidi = centerStartMidi - octaveSize * contextOctaves;
  const endMidi = centerStartMidi + octaveSize * contextOctaves + octaveSize - 1;
  const centerEndMidi = centerStartMidi + octaveSize - 1;
  const chordPitchClasses = new Set(chord.pitchClasses);
  const rootPc = pitchClass(chord.root);

  const keys: PianoKeyLayout[] = pianoKeys(startMidi, endMidi).map((key) => {
    const focus = key.midi >= centerStartMidi && key.midi <= centerEndMidi;
    const active = focus && chordPitchClasses.has(key.pc);
    return {
      ...key,
      active,
      root: active && key.pc === rootPc,
      focus,
    };
  });

  const octaves = Array.from({ length: 3 }, (_, octaveIndex) => {
    const octaveStart = startMidi + octaveIndex * octaveSize;
    const octaveEnd = octaveStart + octaveSize - 1;
    const octaveKeys = keys.filter((key) => key.midi >= octaveStart && key.midi <= octaveEnd);
    return {
      label: `${octaveKeys[0]?.name ?? ""}-${octaveKeys.at(-1)?.name ?? ""}`,
      startMidi: octaveStart,
      endMidi: octaveEnd,
      focus: octaveStart === centerStartMidi,
      keys: octaveKeys,
    };
  });

  return {
    keys,
    octaves,
    focusLabel: `${octaves[1]?.label ?? ""} 高亮`,
  };
}
