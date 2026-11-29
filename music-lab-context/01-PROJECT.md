# Project

Music Lab investigates connections between mathematics and music and provides a
local workstation for applying them. Its audience includes composers, musicians,
educators and researchers. Its scientific purpose is reproducible comparison
of generated stimuli and musical structures. Claims about appeal, originality
or emotion need listening evidence and study design.

| Capability           | Snapshot status                                                                                                                                                                                           |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Forward generation   | Implemented. Geometry and number sequences produce pitches, optionally folded, blended, quantized and rhythmically gated.                                                                                 |
| Reverse analysis     | Planned Stage 13. Existing frequency, interval and theory utilities provide primitives. Analyzer route is a placeholder.                                                                                  |
| Composition          | Implemented. Multitrack editing, Piano Roll, track waveform and mix flags, local persistence and shared transport.                                                                                        |
| Scores               | Standard staff, guitar/bass/ukulele tablature and Piano Grand Staff share prepared rhythm and source IDs. 11F interactive editing is implemented and accepted. |
| Audio                | Oscillator and additive preview synthesis plus composition sequencing. Realistic instruments and dedicated Mixer are planned.                                                                             |
| Science              | Mathematical visualizations and written experiment records exist. Experiments Laboratory and versioned provenance are planned.                                                                            |
| Offline and platform | Desktop-oriented browser app tested with local production preview and external requests blocked. Tauri desktop packaging and target platform acceptance are future work.                                  |

The functional contract uses one canonical composition with exact frequency and
timing, source identity, Undo/Redo and shared transport. Quality requirements
cover deterministic calculation, explicit approximation and quantization,
accessible interaction, local data ownership, bounded audio resources,
ownership-safe cancellation and regression evidence. The [Constitution](../.specify/memory/constitution.md)
defines fourteen mandatory principles. See [Decisions](08-DECISIONS-AND-TECHNICAL-DEBT.md).

Current limits include browser audio activation, supported score tokens and
instrument ranges, bounded search and SVG display, oscillator timbres, no project
exchange or project migration, and no language-switching UI. The manifest declares
Tonal, which current application source does not import. Mathematical identities
and models are separated from open hypotheses in [Scientific Context](05-SCIENTIFIC-CONTEXT.md).

## Dependency versions

Declared ranges and locked versions come from [package.json](../package.json)
and [package-lock.json](../package-lock.json).

| Package                     | Declared | Locked  | Role        |
| --------------------------- | -------- | ------- | ----------- |
| lucide-react                | ^1.81.0  | 1.81.0  | Runtime     |
| react                       | ^19.3.1  | 19.3.1  | Runtime     |
| react-dom                   | ^19.3.1  | 19.3.1  | Runtime     |
| react-router-dom            | ^7.18.7  | 7.18.7  | Runtime     |
| tonal                       | ^6.13.0  | 6.13.0  | Runtime     |
| tone                        | ^15.1.22 | 15.1.22 | Runtime     |
| vexflow                     | ^5.11.0  | 5.11.0  | Runtime     |
| zustand                     | ^5.1.0   | 5.1.0   | Runtime     |
| @eslint/js                  | ^10.0.1  | 10.0.1  | Development |
| @types/node                 | ^26.6.11 | 26.6.11 | Development |
| @types/react                | ^19.3.0  | 19.3.3  | Development |
| @types/react-dom            | ^19.3.0  | 19.3.0  | Development |
| @vitejs/plugin-react        | ^6.3.0   | 6.3.0   | Development |
| @vitest/coverage-v8         | ^5.1.2   | 5.1.2   | Development |
| eslint                      | ^10.15.0 | 10.15.0 | Development |
| eslint-plugin-react-hooks   | ^7.1.1   | 7.1.1   | Development |
| eslint-plugin-react-refresh | ^0.5.8   | 0.5.8   | Development |
| globals                     | ^17.14.0 | 17.14.0 | Development |
| prettier                    | ^3.10.1  | 3.10.1  | Development |
| sass                        | ^1.108.2 | 1.108.2 | Development |
| typescript                  | ~6.0.3   | 6.0.3   | Development |
| typescript-eslint           | ^8.73.0  | 8.74.0  | Development |
| vite                        | ^8.4.0   | 8.4.0   | Development |
| vitest                      | ^5.1.2   | 5.1.2   | Development |
