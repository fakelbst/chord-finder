import { type CSSProperties, useMemo, useState } from "react";
import {
  BookOpen,
  Guitar,
  KeyboardMusic,
  Music2,
  Search,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import {
  GROUPS,
  QUALITIES,
  ROOTS,
  Chord,
  GuitarVoicing,
  frequencyFromMidi,
  generateGuitarVoicings,
  makeChord,
  parseChordQuery,
} from "./music";
import { getFretboardLayout } from "./fretboard";
import { getPianoKeyboardLayout } from "./piano";

const COMMON_QUALITY_IDS = new Set([
  "maj",
  "min",
  "dim",
  "aug",
  "5",
  "7",
  "maj7",
  "m7",
  "mMaj7",
  "dim7",
  "m7b5",
  "7sus4",
  "9",
  "maj9",
  "m9",
  "11",
  "m11",
  "13",
  "maj13",
  "m13",
]);

const GROUP_LABELS = [
  "Basic triads",
  "Suspended / added",
  "Sixth chords",
  "Seventh chords",
  "Extended chords",
  "Altered dominants",
];

const QUALITY_NAMES: Record<string, string> = {
  maj: "Major triad",
  min: "Minor triad",
  dim: "Diminished triad",
  aug: "Augmented triad",
  "5": "Power chord",
  sus2: "Suspended second",
  sus4: "Suspended fourth",
  add9: "Added ninth",
  madd9: "Minor added ninth",
  "6": "Sixth chord",
  m6: "Minor sixth",
  "69": "Six-nine chord",
  m69: "Minor six-nine",
  "7": "Dominant seventh",
  maj7: "Major seventh",
  m7: "Minor seventh",
  mMaj7: "Minor major seventh",
  dim7: "Diminished seventh",
  m7b5: "Half-diminished seventh",
  "7sus4": "Dominant suspended fourth",
  "9": "Dominant ninth",
  maj9: "Major ninth",
  m9: "Minor ninth",
  "11": "Eleventh chord",
  m11: "Minor eleventh",
  "13": "Dominant thirteenth",
  maj13: "Major thirteenth",
  m13: "Minor thirteenth",
  "7b5": "Dominant flat five",
  "7#5": "Dominant sharp five",
  "7b9": "Dominant flat nine",
  "7#9": "Dominant sharp nine",
  "7#11": "Lydian dominant",
  "7b13": "Dominant flat thirteen",
  alt: "Altered dominant",
};

const QUALITY_MOODS: Record<string, string> = {
  maj: "Stable and bright, a clean starting point for major-key harmony.",
  min: "Soft and inward, with a clear minor-color center.",
  dim: "Compressed and unstable, naturally asking to resolve.",
  aug: "Symmetrical and floating, useful for chromatic movement.",
  "5": "Open and direct, built for strong guitar and rock voicings.",
  sus2: "Bright and suspended, avoiding the third for a more open sound.",
  sus4: "Held in tension, waiting for the fourth to resolve downward.",
  add9: "Clear and modern, adding color without the gravity of a seventh.",
  madd9: "Minor warmth with a transparent ninth on top.",
  "6": "Gentler than a major seventh, warm and settled.",
  m6: "Minor color with a jazz-leaning melodic lift.",
  "69": "Open, polished, and clean for pop and jazz endings.",
  m69: "Soft but complex, with a refined minor sonority.",
  "7": "The classic dominant pull, often resolving by a fifth.",
  maj7: "Polished and luminous, common in jazz and city-pop harmony.",
  m7: "Smooth and flexible, a core color in ii-V-I progressions.",
  mMaj7: "Mysterious and cinematic, rooted in melodic minor color.",
  dim7: "Fully symmetrical and tense, excellent for passing motion.",
  m7b5: "Dark but directional, a standard minor-key pre-dominant sound.",
  "7sus4": "Dominant tension with the third intentionally withheld.",
  "9": "Wider than a dominant seventh, great for funk and jazz color.",
  maj9: "Clear and spacious, a soft extension of major harmony.",
  m9: "Rounded and deep, common in R&B and jazz voicings.",
  "11": "A dense extension with friction between the third and eleventh.",
  m11: "Broad, low-saturation minor color with a suspended top.",
  "13": "A full dominant sound without becoming too heavy.",
  maj13: "Bright Lydian color with a sophisticated upper structure.",
  m13: "Complex and smooth, useful for slow minor harmony.",
  "7b5": "Dominant energy sharpened by an unstable fifth.",
  "7#5": "A dominant sound that pushes outward through the raised fifth.",
  "7b9": "A classic minor-key dominant with pointed tension.",
  "7#9": "Blues-heavy tension with major and minor color at once.",
  "7#11": "Bright dominant color with a Lydian edge.",
  "7b13": "A darker dominant extension, useful before minor resolution.",
  alt: "Maximum altered tension, usually aimed at a strong resolution.",
};

const TONE_LABELS: Record<string, string> = {
  "1": "Root",
  b2: "Flat second",
  "2": "Second",
  b3: "Minor third",
  "3": "Major third",
  "4": "Fourth",
  b5: "Flat fifth",
  "5": "Perfect fifth",
  "#5": "Sharp fifth",
  "6": "Sixth",
  bb7: "Diminished seventh",
  b7: "Minor seventh",
  "7": "Major seventh",
  b9: "Flat ninth",
  "9": "Ninth",
  "#9": "Sharp ninth",
  "11": "Eleventh",
  "#11": "Sharp eleventh",
  b13: "Flat thirteenth",
  "13": "Thirteenth",
};

const TONE_DESCRIPTIONS: Record<string, string> = {
  "1": "Names the chord and anchors the tonal center.",
  b2: "Adds a sharp, close tension above the root.",
  "2": "Creates a gentle suspended color and often reads as a ninth.",
  b3: "Defines the minor quality of the chord.",
  "3": "Defines the major quality with a bright, stable color.",
  "4": "Suspends the third and creates unresolved forward motion.",
  b5: "Destabilizes the fifth and drives diminished or altered color.",
  "5": "Supports the chord structure and reinforces the root.",
  "#5": "Expands the chord outward with an augmented lift.",
  "6": "Adds a warm color that feels softer than a seventh.",
  bb7: "Completes the symmetrical diminished-seventh sound.",
  b7: "Provides dominant, blues, and jazz gravity.",
  "7": "Adds a refined major-seventh edge and gentle suspense.",
  b9: "A pointed upper tension, especially strong on dominant chords.",
  "9": "Opens the voicing with a modern upper extension.",
  "#9": "A blues-rock tension that hints at both major and minor color.",
  "11": "Adds suspended width above the seventh-chord frame.",
  "#11": "Creates a bright Lydian color over the chord.",
  b13: "Darkens a dominant sound with a tense upper extension.",
  "13": "Adds fullness while keeping the voicing agile.",
};

function qualityLabel(id: string) {
  return QUALITY_NAMES[id] ?? id;
}

function qualityMood(id: string) {
  return QUALITY_MOODS[id] ?? "A useful chord color for arranging and reharmonization.";
}

function toneLabel(degree: string) {
  return TONE_LABELS[degree] ?? degree;
}

function toneDescription(degree: string) {
  return TONE_DESCRIPTIONS[degree] ?? "Adds harmonic color to the chord.";
}

function positionLabel(startFret: number, hasNut: boolean) {
  return hasNut ? "Open position" : `Position ${startFret}`;
}

function App() {
  const [root, setRoot] = useState("C");
  const [qualityId, setQualityId] = useState("maj7");
  const [query, setQuery] = useState("Cmaj7");
  const [showAll, setShowAll] = useState(false);
  const [bass, setBass] = useState<string | undefined>();

  const chord = useMemo(() => makeChord(root as never, qualityId, bass as never), [root, qualityId, bass]);
  const voicings = useMemo(() => generateGuitarVoicings(chord), [chord]);
  const visibleQualities = showAll ? QUALITIES : QUALITIES.filter((item) => COMMON_QUALITY_IDS.has(item.id));

  const submitQuery = () => {
    const parsed = parseChordQuery(query);
    if (!parsed) return;
    setRoot(parsed.root);
    setQualityId(parsed.qualityId);
    setBass(parsed.bass);
  };

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <main className="app-shell" id="main-content">
      <section className="hero-panel">
        <div className="chord-title">
          <div className="brand">
            <span className="brand-mark">
              <Music2 size={22} />
            </span>
            <span>
              <strong>Chord Finder</strong>
              <small>Harmony control panel</small>
              <span className="brand-status">
                <span className="status-led" aria-hidden="true" />
                SYS READY
              </span>
            </span>
          </div>
          <div className="readout-chord">
            <p>Current chord</p>
            <h1>{chord.symbol}</h1>
            <span>
              {qualityLabel(chord.quality.id)}
              {bass ? ` / ${bass} bass` : ""}
            </span>
          </div>
        </div>
        <div className="readout-panel">
          <form
            className="search"
            onSubmit={(event) => {
              event.preventDefault();
              submitQuery();
            }}
          >
            <Search size={18} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Try Cmaj7, F#m9, Bb7alt..."
              aria-label="Search chords"
            />
          </form>

          <div className="readout-main">
            <div className="note-summary">
              <span>Chord tones</span>
              <strong>{chord.notes.join(" · ")}</strong>
            </div>
          </div>

          <div className="tone-strip" aria-label="Chord intervals">
            {chord.quality.tones.map((tone) => (
              <div className="tone-card" key={tone.degree}>
                <strong>{tone.degree}</strong>
                <small>{toneLabel(tone.degree)}</small>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="workspace-grid">
        <aside className="control-rail">
          <div className="control-block">
          <div className="section-heading">
            <SlidersHorizontal size={18} />
            <h2>Root note</h2>
          </div>
          <div className="root-grid">
            {ROOTS.map((item) => (
              <button
                aria-pressed={item === root}
                className={item === root ? "selected" : ""}
                key={item}
                type="button"
                onClick={() => {
                  setRoot(item);
                  setQuery(`${item}${chord.quality.symbol}`);
                }}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="bass-picker">
            <span>Bass / inversion</span>
            <div>
              <button
                aria-pressed={!bass}
                className={!bass ? "selected" : ""}
                type="button"
                onClick={() => {
                  setBass(undefined);
                  setQuery(chord.symbol.replace(/\/.+$/, ""));
                }}
              >
                Root
              </button>
              {chord.notes.map((note) => (
                <button
                  aria-pressed={bass === note}
                  className={bass === note ? "selected" : ""}
                  key={note}
                  type="button"
                  onClick={() => {
                    setBass(note as never);
                    setQuery(`${root}${chord.quality.symbol}/${note}`);
                  }}
                >
                  /{note}
                </button>
              ))}
            </div>
          </div>
          </div>

          <div className="control-block">
          <div className="section-heading with-action">
            <span>
              <Sparkles size={18} />
              <h2>Chord quality</h2>
            </span>
            <button aria-pressed={showAll} type="button" onClick={() => setShowAll(!showAll)}>
              {showAll ? "Common" : "All"}
            </button>
          </div>
          <div className="quality-groups">
            {GROUPS.map((group, groupIndex) => {
              const items = visibleQualities.filter((item) => item.group === group);
              if (!items.length) return null;
              return (
                <div className="quality-row" key={group}>
                  <span>{GROUP_LABELS[groupIndex] ?? "Other"}</span>
                  <div>
                    {items.map((item) => (
                      <button
                        aria-pressed={item.id === qualityId}
                        className={item.id === qualityId ? "selected" : ""}
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setQualityId(item.id);
                          setQuery(`${root}${item.symbol}`);
                        }}
                      >
                        {root}
                        {item.symbol}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
          </div>
        </aside>

        <div className="study-stack">
          <section className="instrument-panel piano-panel">
            <div className="section-heading">
              <KeyboardMusic size={19} />
              <h2>Piano keyboard</h2>
            </div>
            <Piano chord={chord} />
          </section>

          <section className="guitar-section">
            <div className="section-heading with-action">
              <span>
                <Guitar size={19} />
              <h2>Guitar voicings</h2>
              </span>
              <small>LH FINGERING</small>
            </div>
            <div className="voicing-grid">
              {voicings.slice(0, 6).map((voicing, index) => (
                <Fretboard chord={chord} key={`${voicing.frets.join("-")}-${index}`} voicing={voicing} index={index} />
              ))}
            </div>
          </section>

          <section className="theory-section">
            <div className="section-heading">
              <BookOpen size={18} />
              <h2>Tone notes</h2>
            </div>
            <div className="tone-explain-grid">
              {chord.quality.tones.map((tone, index) => (
                <article className="explain-card" key={tone.degree}>
                  <span>{chord.notes[index % chord.notes.length]}</span>
                  <strong>
                    {tone.degree} · {toneLabel(tone.degree)}
                  </strong>
                  <p>{toneDescription(tone.degree)}</p>
                </article>
              ))}
            </div>
            <p className="mood-line">{qualityMood(chord.quality.id)}</p>
          </section>
        </div>
      </div>
      </main>
    </>
  );
}

function Piano({ chord }: { chord: Chord }) {
  const layout = useMemo(() => getPianoKeyboardLayout(chord), [chord]);

  return (
    <div className="piano-wrap">
      <div className="octave-labels">
        <span>{layout.octaves.map((octave) => octave.label).join(" · ")}</span>
        <span>{layout.octaves[1]?.label ?? ""} focus</span>
      </div>
      <div className="piano" role="img" aria-label={`${chord.symbol} piano keyboard, middle octave highlighted`}>
        {layout.octaves.map((octave) => (
          <div className={`piano-octave ${octave.focus ? "focus" : "context"}`} key={octave.label}>
            <span className="octave-tag">{octave.label}</span>
            <div className="octave-keys">
              {octave.keys.map((key) => (
                <button
                  className={`piano-key ${key.black ? "black" : "white"} ${key.focus ? "in-focus" : ""} ${
                    key.active ? "active" : ""
                  } ${key.root ? "root" : ""}`}
                  key={key.midi}
                  type="button"
                  title={key.name}
                  onClick={() => playMidi(key.midi)}
                >
                  {key.active && <span>{key.note}</span>}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Fretboard({ chord, voicing, index }: { chord: Chord; voicing: GuitarVoicing; index: number }) {
  const layout = getFretboardLayout(voicing);
  const pattern = voicing.frets.map((fret) => (fret === null ? "x" : fret === 0 ? "o" : fret)).join(" ");
  const ariaPattern = voicing.frets
    .map((fret, stringIndex) => {
      const name = layout.strings[stringIndex]?.name ?? "";
      if (fret === null) return `${name} string muted`;
      if (fret === 0) return `${name} string open`;
      return `${name} string fret ${fret}`;
    })
    .join(", ");

  return (
    <article className="fret-card">
      <header>
        <span>{index === 0 ? "Recommended" : positionLabel(layout.startFret, layout.hasNut)}</span>
        <strong>{chord.symbol}</strong>
      </header>
      <div className="fret-card-meta">
        <span>{pattern}</span>
        <span>{positionLabel(layout.startFret, layout.hasNut)}</span>
      </div>

      <div
        className="fretboard-diagram"
        data-string-label-side={layout.stringLabelSide}
        role="img"
        aria-label={`${chord.symbol} guitar voicing: ${ariaPattern}`}
      >
        <div className="fret-numbers" aria-hidden="true">
          {layout.frets.map((fret) => (
            <span key={fret}>{fret}</span>
          ))}
        </div>

        <div className="fret-area">
          <div className="string-labels" aria-hidden="true">
            {layout.displayStrings.map((string) => (
              <span key={`${string.name}-${string.stringIndex}`}>{string.label}</span>
            ))}
          </div>

          <div className="fret-markers" aria-hidden="true">
            {layout.displayStrings.map((string) => (
              <span
                className={string.marker ? `is-${string.marker}` : ""}
                key={`${string.name}-${string.stringIndex}`}
              >
                {string.marker?.toUpperCase() ?? ""}
              </span>
            ))}
          </div>

          <div className={`fret-box ${layout.hasNut ? "has-nut" : ""}`}>
            {layout.displayStrings.map((string, displayIndex) => (
              <span
                className="diagram-string"
                key={`${string.name}-${string.stringIndex}`}
                style={
                  {
                    "--string-size": string.stringIndex < 2 ? "3px" : "2px",
                    gridRow: displayIndex + 1,
                  } as CSSProperties
                }
              />
            ))}
            {Array.from({ length: layout.frets.length + 1 }, (_, lineIndex) => (
              <span
                className={lineIndex === 0 ? "fret-wire is-top" : "fret-wire"}
                key={lineIndex}
                style={
                  {
                    gridColumn: lineIndex === layout.frets.length ? layout.frets.length : lineIndex + 1,
                    justifySelf: lineIndex === layout.frets.length ? "end" : "start",
                  } as CSSProperties
                }
              />
            ))}
            {layout.displayStrings.map((string, displayIndex) =>
              string.fretIndex === null ? null : (
                <span
                  className="finger-dot"
                  key={`${string.name}-${string.stringIndex}-${string.fret}`}
                  style={
                    {
                      gridColumn: string.fretIndex + 1,
                      gridRow: displayIndex + 1,
                    } as CSSProperties
                  }
                >
                  {string.finger}
                </span>
              ),
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

let audioContext: AudioContext | null = null;

function getAudio() {
  audioContext = audioContext ?? new AudioContext();
  return audioContext;
}

function playMidi(midi: number, delay = 0, duration = 0.7) {
  const ctx = getAudio();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.value = frequencyFromMidi(midi);
  gain.gain.setValueAtTime(0.0001, ctx.currentTime + delay);
  gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + delay + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + delay + duration);
  osc.connect(gain).connect(ctx.destination);
  osc.start(ctx.currentTime + delay);
  osc.stop(ctx.currentTime + delay + duration + 0.04);
}

export default App;
