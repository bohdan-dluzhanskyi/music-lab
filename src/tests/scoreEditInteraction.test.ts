import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import ScoreNoteInspector from '@/features/notation/ScoreNoteInspector';
import { scoreEditingFixture } from './fixtures/interactiveScoreEditing';

it('presents exact source values and explicit keyboard-operable actions', () => {
  const note = scoreEditingFixture().notes[0]!;
  const html = renderToStaticMarkup(createElement(ScoreNoteInspector, {
    note, beat: note.startBeat, current: true,
    apply: () => 'applied', cancel: () => {}, audition: () => {},
  }));
  expect(html).toContain('Original: 447 Hz, beat 0.1375, duration 0.3333333333333333 beats, velocity 0.63');
  for (const action of ['Apply', 'Cancel', 'Audition']) expect(html).toContain('>' + action + '</button>');
  expect(html).toContain('aria-labelledby="score-inspector-title"');
});
