export type NoteName =
  | "C"
  | "C#"
  | "Db"
  | "D"
  | "D#"
  | "Eb"
  | "E"
  | "F"
  | "F#"
  | "Gb"
  | "G"
  | "G#"
  | "Ab"
  | "A"
  | "A#"
  | "Bb"
  | "B";

export type ChordTone = {
  degree: string;
  semitone: number;
  label: string;
  role: string;
  description: string;
};

export type ChordQuality = {
  id: string;
  symbol: string;
  name: string;
  group: string;
  aliases: string[];
  tones: ChordTone[];
  mood: string;
};

export type Chord = {
  root: NoteName;
  quality: ChordQuality;
  bass?: NoteName;
  notes: string[];
  pitchClasses: number[];
  symbol: string;
  chineseName: string;
};

export type GuitarVoicing = {
  title: string;
  frets: Array<number | null>;
  fingers: Array<number | null>;
  bassString: number;
  muted: number;
  span: number;
};

export const ROOTS: NoteName[] = [
  "C",
  "Db",
  "D",
  "Eb",
  "E",
  "F",
  "Gb",
  "G",
  "Ab",
  "A",
  "Bb",
  "B",
  "C#",
  "D#",
  "F#",
  "G#",
  "A#",
];

export const SHARP_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
export const FLAT_NAMES = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];

const NOTE_INDEX: Record<NoteName, number> = {
  C: 0,
  "C#": 1,
  Db: 1,
  D: 2,
  "D#": 3,
  Eb: 3,
  E: 4,
  F: 5,
  "F#": 6,
  Gb: 6,
  G: 7,
  "G#": 8,
  Ab: 8,
  A: 9,
  "A#": 10,
  Bb: 10,
  B: 11,
};

const DEGREE_META: Record<string, Omit<ChordTone, "degree" | "semitone">> = {
  "1": { label: "根音", role: "Root", description: "决定和弦名称与听感中心。" },
  b2: { label: "降二度", role: "Flat Ninth", description: "制造强烈紧张，常见于属七降九。" },
  "2": { label: "二度", role: "Second", description: "柔和悬浮，也可作为九度色彩。" },
  b3: { label: "小三度", role: "Minor Third", description: "赋予和弦小调色彩。" },
  "3": { label: "大三度", role: "Major Third", description: "明确明亮的大调性质。" },
  "4": { label: "四度", role: "Fourth", description: "悬挂三度，形成未解决感。" },
  b5: { label: "减五度", role: "Diminished Fifth", description: "强烈不稳定，是减和弦与半减七的核心。" },
  "5": { label: "纯五度", role: "Perfect Fifth", description: "支撑和弦结构，稳定根音。" },
  "#5": { label: "增五度", role: "Augmented Fifth", description: "带来漂浮、扩张的色彩。" },
  "6": { label: "六度", role: "Sixth", description: "比七度更温和，常用于爵士与流行终止。" },
  bb7: { label: "重降七度", role: "Diminished Seventh", description: "减七和弦的对称张力来源。" },
  b7: { label: "小七度", role: "Minor Seventh", description: "属功能、蓝调和爵士常用色彩。" },
  "7": { label: "大七度", role: "Major Seventh", description: "清澈、精致、略带悬念。" },
  b9: { label: "降九度", role: "Flat Ninth", description: "比九度更尖锐的属和弦张力。" },
  "9": { label: "九度", role: "Ninth", description: "在七和弦上增加开阔与现代感。" },
  "#9": { label: "升九度", role: "Sharp Ninth", description: "经典蓝调/摇滚张力，兼有大小三度暗示。" },
  "11": { label: "十一度", role: "Eleventh", description: "扩展悬挂感，适合 sus 与小和弦。" },
  "#11": { label: "升十一度", role: "Sharp Eleventh", description: "Lydian 色彩，明亮又带一点偏航感。" },
  b13: { label: "降十三度", role: "Flat Thirteenth", description: "属和弦的暗色扩展张力。" },
  "13": { label: "十三度", role: "Thirteenth", description: "丰满而不沉重的高阶扩展音。" },
};

const SEMITONES: Record<string, number> = {
  "1": 0,
  b2: 1,
  "2": 2,
  b3: 3,
  "3": 4,
  "4": 5,
  b5: 6,
  "5": 7,
  "#5": 8,
  "6": 9,
  bb7: 9,
  b7: 10,
  "7": 11,
  b9: 13,
  "9": 14,
  "#9": 15,
  "11": 17,
  "#11": 18,
  b13: 20,
  "13": 21,
};

function q(
  id: string,
  symbol: string,
  name: string,
  group: string,
  degrees: string[],
  mood: string,
  aliases: string[] = [],
): ChordQuality {
  return {
    id,
    symbol,
    name,
    group,
    aliases,
    mood,
    tones: degrees.map((degree) => ({
      degree,
      semitone: SEMITONES[degree],
      ...DEGREE_META[degree],
    })),
  };
}

export const QUALITIES: ChordQuality[] = [
  q("maj", "", "大三和弦", "基础三和弦", ["1", "3", "5"], "稳定、明亮，是多数大调和声的起点。", ["M"]),
  q("min", "m", "小三和弦", "基础三和弦", ["1", "b3", "5"], "内敛、柔和，常带一点叙事感。", ["-", "mi"]),
  q("dim", "dim", "减三和弦", "基础三和弦", ["1", "b3", "b5"], "压缩且不稳定，天然想要解决。", ["o"]),
  q("aug", "aug", "增三和弦", "基础三和弦", ["1", "3", "#5"], "对称、漂浮，适合作为转调连接。", ["+"]),
  q("5", "5", "强力和弦", "基础三和弦", ["1", "5"], "只有根音和五度，开放、直接、适合摇滚。", ["power"]),
  q("sus2", "sus2", "挂二和弦", "挂留/附加", ["1", "2", "5"], "去掉三度，让和弦保持明亮悬浮。"),
  q("sus4", "sus4", "挂四和弦", "挂留/附加", ["1", "4", "5"], "四度等待解决到三度，具有推动感。", ["sus"]),
  q("add9", "add9", "加九和弦", "挂留/附加", ["1", "3", "5", "9"], "不含七度，清澈且适合流行配器。"),
  q("madd9", "madd9", "小加九和弦", "挂留/附加", ["1", "b3", "5", "9"], "小调核心上叠加透明的九度。"),
  q("6", "6", "六和弦", "六和弦", ["1", "3", "5", "6"], "比 maj7 更朴素温暖，常用作大调终止。"),
  q("m6", "m6", "小六和弦", "六和弦", ["1", "b3", "5", "6"], "小调中带一点爵士与旋律小调气息。"),
  q("69", "6/9", "六九和弦", "六和弦", ["1", "3", "5", "6", "9"], "开放、干净，常用于流行与爵士大和弦。"),
  q("m69", "m6/9", "小六九和弦", "六和弦", ["1", "b3", "5", "6", "9"], "柔软但复杂，小调色彩更精致。"),
  q("7", "7", "属七和弦", "七和弦", ["1", "3", "5", "b7"], "最典型的解决张力，常导向下属五度的和弦。", ["dom7"]),
  q("maj7", "maj7", "大七和弦", "七和弦", ["1", "3", "5", "7"], "精致、清亮，城市流行和爵士常用。", ["M7", "△7"]),
  q("m7", "m7", "小七和弦", "七和弦", ["1", "b3", "5", "b7"], "温和、顺滑，是 ii-V-I 的常客。", ["-7"]),
  q("mMaj7", "mMaj7", "小大七和弦", "七和弦", ["1", "b3", "5", "7"], "神秘、电影感强，常见于旋律小调。", ["mM7"]),
  q("dim7", "dim7", "减七和弦", "七和弦", ["1", "b3", "b5", "bb7"], "完全对称，适合转位与经过。", ["o7"]),
  q("m7b5", "m7b5", "半减七和弦", "七和弦", ["1", "b3", "b5", "b7"], "小调 ii 级常用，阴影但有方向。", ["ø7", "half-dim"]),
  q("7sus4", "7sus4", "属七挂四和弦", "七和弦", ["1", "4", "5", "b7"], "保留属七张力，同时弱化三度倾向。"),
  q("9", "9", "属九和弦", "扩展和弦", ["1", "3", "5", "b7", "9"], "属七基础上更开阔，适合 funk 与爵士。"),
  q("maj9", "maj9", "大九和弦", "扩展和弦", ["1", "3", "5", "7", "9"], "清澈、宽阔，适合柔和铺底。", ["M9"]),
  q("m9", "m9", "小九和弦", "扩展和弦", ["1", "b3", "5", "b7", "9"], "圆润深色，R&B 与爵士常用。", ["-9"]),
  q("11", "11", "十一和弦", "扩展和弦", ["1", "3", "5", "b7", "9", "11"], "高阶扩展，三度与十一度会产生摩擦。"),
  q("m11", "m11", "小十一和弦", "扩展和弦", ["1", "b3", "5", "b7", "9", "11"], "宽阔、低饱和，小调氛围很强。"),
  q("13", "13", "十三和弦", "扩展和弦", ["1", "3", "5", "b7", "9", "13"], "属功能最丰满的常规扩展之一。"),
  q("maj13", "maj13", "大十三和弦", "扩展和弦", ["1", "3", "5", "7", "9", "#11", "13"], "Lydian 质感，明亮而高级。", ["M13"]),
  q("m13", "m13", "小十三和弦", "扩展和弦", ["1", "b3", "5", "b7", "9", "11", "13"], "复杂但柔顺，适合慢速铺陈。"),
  q("7b5", "7b5", "属七降五和弦", "变化属和弦", ["1", "3", "b5", "b7"], "把五度变成紧张音，导向感更强。"),
  q("7#5", "7#5", "属七升五和弦", "变化属和弦", ["1", "3", "#5", "b7"], "增五带来强烈向外扩张。", ["7+5"]),
  q("7b9", "7b9", "属七降九和弦", "变化属和弦", ["1", "3", "5", "b7", "b9"], "经典小调属功能，紧张而明确。"),
  q("7#9", "7#9", "属七升九和弦", "变化属和弦", ["1", "3", "5", "b7", "#9"], "布鲁斯味很强，明暗同时存在。"),
  q("7#11", "7#11", "属七升十一和弦", "变化属和弦", ["1", "3", "5", "b7", "9", "#11"], "Lydian dominant 色彩，明亮又有解决力。"),
  q("7b13", "7b13", "属七降十三和弦", "变化属和弦", ["1", "3", "5", "b7", "9", "b13"], "偏暗的属扩展，适合小调解决。"),
  q("alt", "7alt", "变化属和弦", "变化属和弦", ["1", "3", "b7", "b9", "#9", "b13"], "集中使用变化张力，通常强烈导向解决。", ["alt7"]),
];

export const GROUPS = Array.from(new Set(QUALITIES.map((quality) => quality.group)));

export function prefersFlats(root: NoteName) {
  return root.includes("b") || ["F", "Bb", "Eb", "Ab", "Db", "Gb"].includes(root);
}

export function noteName(index: number, flats = false) {
  const normalized = ((index % 12) + 12) % 12;
  return (flats ? FLAT_NAMES : SHARP_NAMES)[normalized];
}

export function pitchClass(note: NoteName) {
  return NOTE_INDEX[note];
}

export function makeChord(root: NoteName, qualityId: string, bass?: NoteName): Chord {
  const quality = QUALITIES.find((item) => item.id === qualityId) ?? QUALITIES[0];
  const rootPc = pitchClass(root);
  const flats = prefersFlats(root);
  const pitchClasses = Array.from(new Set(quality.tones.map((tone) => (rootPc + tone.semitone) % 12)));
  const notes = pitchClasses.map((pc) => noteName(pc, flats));
  const suffix = quality.symbol;
  const symbol = `${root}${suffix}${bass ? `/${bass}` : ""}`;
  return {
    root,
    quality,
    bass,
    notes,
    pitchClasses,
    symbol,
    chineseName: `${root} ${quality.name}${bass ? ` / ${bass}低音` : ""}`,
  };
}

export function parseChordQuery(query: string) {
  const cleaned = query.trim().replace(/\s+/g, "");
  const rootMatch = cleaned.match(/^(C#|Db|D#|Eb|F#|Gb|G#|Ab|A#|Bb|[A-G])/i);
  if (!rootMatch) return null;
  const rawRoot = rootMatch[1];
  const root = (rawRoot[0].toUpperCase() + rawRoot.slice(1)) as NoteName;
  const rest = cleaned.slice(rawRoot.length);
  const [qualityText, bassText] = rest.split("/");
  const sortedQualities = [...QUALITIES].sort((a, b) => b.symbol.length - a.symbol.length);
  const quality =
    sortedQualities.find((item) => [item.id, item.symbol, ...item.aliases].includes(qualityText)) ??
    sortedQualities.find((item) => {
      const lowerNames = [item.id, item.symbol, ...item.aliases.filter((alias) => !/^M\d/.test(alias))].map((name) =>
        name.toLowerCase(),
      );
      return lowerNames.includes(qualityText.toLowerCase());
    });
  const bass = bassText ? normalizeNote(bassText) : undefined;
  return { root, qualityId: quality?.id ?? (qualityText ? "maj" : "maj"), bass };
}

function normalizeNote(value: string): NoteName | undefined {
  const match = value.match(/^(C#|Db|D#|Eb|F#|Gb|G#|Ab|A#|Bb|[A-G])/i);
  if (!match) return undefined;
  return (match[1][0].toUpperCase() + match[1].slice(1)) as NoteName;
}

const STANDARD_TUNING = [40, 45, 50, 55, 59, 64];

export function generateGuitarVoicings(chord: Chord): GuitarVoicing[] {
  const pcs = new Set(chord.pitchClasses);
  const rootPc = pitchClass(chord.root);
  const bassPc = chord.bass ? pitchClass(chord.bass) : rootPc;
  const candidates = STANDARD_TUNING.map((open) => {
    const options: Array<number | null> = [null];
    for (let fret = 0; fret <= 12; fret += 1) {
      if (pcs.has((open + fret) % 12)) options.push(fret);
    }
    return options;
  });

  const voicings: GuitarVoicing[] = [];
  const walk = (stringIndex: number, frets: Array<number | null>) => {
    if (stringIndex === 6) {
      const played = frets
        .map((fret, index) => ({ fret, index }))
        .filter((item): item is { fret: number; index: number } => item.fret !== null);
      if (played.length < 4) return;
      const low = played[0];
      if (((STANDARD_TUNING[low.index] + low.fret) % 12) !== bassPc) return;
      const usedPcs = new Set(played.map((item) => (STANDARD_TUNING[item.index] + item.fret) % 12));
      if (!usedPcs.has(rootPc)) return;
      const required = requiredGuitarPitchClasses(chord, rootPc);
      if (!required.every((pc) => usedPcs.has(pc))) return;
      const fretted = played.map((item) => item.fret).filter((fret) => fret > 0);
      const min = fretted.length ? Math.min(...fretted) : 0;
      const max = fretted.length ? Math.max(...fretted) : 0;
      const span = max - min;
      if (span > 4) return;
      const muted = frets.filter((fret) => fret === null).length;
      voicings.push({
        title: min === 0 ? "开放指型" : `${min}品把位`,
        frets,
        fingers: assignFingers(frets),
        bassString: low.index,
        muted,
        span,
      });
      return;
    }

    for (const fret of candidates[stringIndex]) {
      if (frets.length === 0 && fret !== null && (STANDARD_TUNING[0] + fret) % 12 !== bassPc) {
        continue;
      }
      const next = [...frets, fret];
      const fretted = next.filter((item): item is number => item !== null && item > 0);
      if (fretted.length) {
        const span = Math.max(...fretted) - Math.min(...fretted);
        if (span > 4) continue;
      }
      if (next.filter((item) => item !== null).length + (5 - stringIndex) < 4) continue;
      walk(stringIndex + 1, next);
    }
  };

  walk(0, []);
  return rankVoicings(voicings, chord).slice(0, 8);
}

function requiredGuitarPitchClasses(chord: Chord, rootPc: number) {
  const allPcs = Array.from(new Set(chord.quality.tones.map((tone) => (rootPc + tone.semitone) % 12)));
  if (allPcs.length <= 6) return allPcs;

  const essentialDegrees = new Set(["1", "b3", "3", "4", "b5", "#5", "b7", "7"]);
  const essential = chord.quality.tones
    .filter((tone) => essentialDegrees.has(tone.degree))
    .map((tone) => (rootPc + tone.semitone) % 12);
  const topExtension = chord.quality.tones[chord.quality.tones.length - 1];
  return Array.from(new Set([...essential, (rootPc + topExtension.semitone) % 12]));
}

function rankVoicings(voicings: GuitarVoicing[], chord: Chord) {
  const rootPc = pitchClass(chord.root);
  const seen = new Set<string>();
  return voicings
    .filter((voicing) => {
      const key = voicing.frets.join(",");
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .sort((a, b) => {
      const score = (v: GuitarVoicing) => {
        const played = v.frets.filter((fret): fret is number => fret !== null);
        const fretted = played.filter((fret) => fret > 0);
        const rootCount = v.frets.filter(
          (fret, index) => fret !== null && (STANDARD_TUNING[index] + fret) % 12 === rootPc,
        ).length;
        const openCount = v.frets.filter((fret) => fret === 0).length;
        const minFret = fretted.length ? Math.min(...fretted) : 0;
        const maxFret = fretted.length ? Math.max(...fretted) : 0;
        const openPositionBonus = minFret > 0 && minFret <= 3 ? -10 : 0;
        const highOpenHybridPenalty = openCount > 0 && minFret >= 5 ? 36 : 0;
        return (
          v.muted * 6 +
          v.span * 6 +
          minFret * 2 +
          maxFret * 2 +
          highOpenHybridPenalty +
          openPositionBonus -
          rootCount * 2 -
          openCount * 2
        );
      };
      return score(a) - score(b);
    });
}

function assignFingers(frets: Array<number | null>) {
  const fretted = Array.from(new Set(frets.filter((fret): fret is number => fret !== null && fret > 0))).sort(
    (a, b) => a - b,
  );
  const map = new Map<number, number>();
  fretted.forEach((fret, index) => map.set(fret, Math.min(index + 1, 4)));
  return frets.map((fret) => (fret && fret > 0 ? map.get(fret) ?? 1 : null));
}

export function midiToName(midi: number, flats = false) {
  return `${noteName(midi % 12, flats)}${Math.floor(midi / 12) - 1}`;
}

export function pianoKeys(start = 48, end = 84) {
  return Array.from({ length: end - start + 1 }, (_, index) => {
    const midi = start + index;
    const pc = midi % 12;
    return {
      midi,
      pc,
      name: midiToName(midi),
      note: noteName(pc),
      octave: Math.floor(midi / 12) - 1,
      black: [1, 3, 6, 8, 10].includes(pc),
    };
  });
}

export function frequencyFromMidi(midi: number) {
  return 440 * 2 ** ((midi - 69) / 12);
}
