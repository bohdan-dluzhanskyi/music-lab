# Scientific Context

The relationships below are either mathematical identities, established
acoustic relationships or explicit project mappings. Musical quality is a
listener outcome. The geometry does not establish consonance or compositional
intent. Numerical calculations use JavaScript Number. Test-specific tolerances
are in their assertions. For example, 11F tests and contracts preserve relative
microtonal offset to 0.000001 cent in its supported domain. Tolerances cannot
suppress intentional canonical edits.

| Topic                       | Formula, units and assumptions                                                                                                                                                                                              | Implementation and limitations                                                                                                                                                                                                                                                                              |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Equal temperament and pitch | A440 in 12-TET gives f = 440 × 2^((m−69)/12) Hz, m = 69+12 log₂(f/440), cents from nearest pitch = 100(m−round(m)). Interval cents = 1200 log₂(f₂/f₁). General step conversion uses the reference and divisions per octave. | [frequency.ts](../src/core/music/frequency.ts), [notes.ts](../src/core/music/notes.ts) and [intervals.ts](../src/core/music/intervals.ts). f must be positive and finite for inverse; canonical notes have narrower audio limits. Nearest note metadata is derived. [core test](../src/tests/core.test.ts). |
| Note clock                  | θ = 360 log₂(f/fref) degrees. Clock uses θ mod 360. Inverse f=fref × 2^(θ/360). MIDI clock uses 30° per semitone from MIDI 69 by default.                                                                                   | [noteClock.ts](../src/core/geometry/noteClock.ts). Upward origin, clockwise with x=r sin θ and y=−r cos θ after conversion to radians. Folded angle loses octave. [geometry test](../src/tests/geometry.test.ts).                                                                                           |
| Logarithmic spirals         | At θ radians, musical r=r₀2^(θ/2π) and golden r=r₀φ^(2θ/π). Musical radius doubles per turn, golden grows by φ each quarter-turn. Intersection mapping uses a=ln 2, b=4 ln φ, R=exp(ab/(b−a)), fᵢ=fref R^i.                 | [spiral.ts](../src/core/geometry/spiral.ts). Uses matching starting radii and winding geometry; project mapping into Hz is a convention. Exponentials can overflow outside practical domains. [geometry test](../src/tests/geometry.test.ts).                                                               |
| Golden ratio and Fibonacci  | φ=(1+√5)/2, golden angle 360/φ² degrees or 2π/φ² radians. Golden interval 1200 log₂φ cents. F₀=0, F₁=1, Fₙ=Fₙ₋₁+Fₙ₋₂, consecutive ratios with nonzero divisor.                                                              | [constants.ts](../src/core/mathematics/constants.ts), [fibonacci.ts](../src/core/mathematics/fibonacci.ts). Count 0–79 integer for direct Fibonacci. [core test](../src/tests/core.test.ts).                                                                                                                |
| Harmonics                   | Harmonic n has fₙ=n f₀ in Hz; n starts at 1. Visualization amplitude 1/n is a project convention.                                                                                                                           | [harmonics.ts](../src/core/music/harmonics.ts) uses finite positive fundamental and integer count ≥1. Actual additive partials and bounded synthesis have separate [engine rules](../src/engines/audio/constants.ts). [audio test](../src/tests/audio.test.ts).                                             |
| Lissajous                   | x=sin(a t+φ), y=sin(b t), inclusive t from 0 to 2π×cycles radians. Ratios a,b dimensionless and positive; phase φ is radians.                                                                                               | [lissajous.ts](../src/core/geometry/lissajous.ts) validates finite values, positive cycles and 2–10,000 sample count. Finite sampling approximates the curve. [geometry test](../src/tests/geometry.test.ts).                                                                                               |
| Chord geometry and theory   | Clock point per exact constituent frequency. Scales and chord intervals are semitone patterns relative to roots. Inversion and progression helpers organize pitch relationships.                                            | [chordGeometry.ts](../src/core/geometry/chordGeometry.ts), [music modules](../src/core/music). Clock can superpose different octaves or repeated pitches. [theory test](../src/tests/theory.test.ts) and [geometry test](../src/tests/geometry.test.ts).                                                    |
| Angular sequences           | θᵢ=iΔ degrees, fᵢ=fref 2^(θᵢ/360), with optional modulo-360 fold.                                                                                                                                                           | [angleSequence.ts](../src/core/geometry/angleSequence.ts) takes positive finite reference and count 1–256, finite step. Fold is deliberate. [geometry test](../src/tests/geometry.test.ts).                                                                                                                 |

## Generation, hybridization and rhythm

For [generateFrequencies](../src/core/composition/generators.ts), i is zero-based,
fref is finite positive Hz and count is integer 1–64. The seven paths use
fref × Fᵢ₊₁, fref × φ^i, fref × 2^(i × goldenAngle/360), fref × R^i,
fref × 2^((6+6 sin(2πi/period))/12), fref × (i+1), and fref × 2^x
respectively. The last updates x to r x (1−x), with seed in (0,1) and r in
(0,4]. Period is finite positive. Optional octave folding uses the fractional
part of log₂(f/fref). Overflow or nonpositive output is rejected. Compare
[generators.test.ts](../src/tests/generators.test.ts).

[Hybrid blend](../src/core/composition/hybrid.ts) uses
2^((1−w)log₂(fclassical)+w log₂(fmath)), with positive finite frequencies and
w in [0,1]. Endpoints return originals and sequence lengths must match.
[Composition quantization](../src/core/composition/quantization.ts) minimizes
distance in fractional MIDI across the allowed scale with lower MIDI on exact
ties. It is explicit and many inputs can converge to identical notes.
[Euclidean rhythm](../src/core/composition/rhythm.ts) marks step i when
floor((i+1)p/n) differs from floor(ip/n), with 1–256 steps n, integer pulses p
in [0,n] and wrapped integer rotation. [Sequence generation](../src/core/composition/sequence.ts)
uses i × duration quarter-note beats, preserves holes for skipped steps and
converts beats to seconds with 60×beats/BPM. Compare
[composition.test.ts](../src/tests/composition.test.ts) and the generator tests.

## Research records

The original protocols, scores, interpretation limits and historical inputs are
preserved in [the research register](../docs/research/README.md) and
[experiment methodology](../docs/experiments.md). The archive carries those
documents in full. Ratings use 1–10 scales for consonance, emotionality,
melodicity, originality and willingness to listen again.

| Record                                    | Evidence and next question                                                                                       |
| ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| [001](../docs/research/experiment-001.md) | Historical single listener, Classical 42/50, Mathematical 15/50, Hybrid 26/50. Source audio unverified.          |
| [002](../docs/research/experiment-002.md) | Historical angular parameters and generation reported. Audio missing and ratings unconfirmed.                    |
| [003](../docs/research/experiment-003.md) | Historical single listener. Weights 0/10/25/50/75/100% gave totals 27/46/45/36/46/40. Quantization held enabled. |
| [004](../docs/research/experiment-004.md) | Fine weight sweep planned. No results.                                                                           |
| [005](../docs/research/experiment-005.md) | Multitrack hybrid study planned. No results.                                                                     |

[H-001–H-005](../docs/research/hypotheses.md) remain open. They concern possible
appeal of mathematical algorithms, nonmonotonic weight effects, quantization's
perceptual influence, classical harmonic context and generator-specific
structures. Preserve controls, independent variables, original stimuli,
generator parameters/version, seed when applicable, measurement method and
listener context. Stage 14 will specify structured records, reproducible
sweeps, blinded/randomized trials and objective comparisons. No missing audio
or ratings have been reconstructed.
