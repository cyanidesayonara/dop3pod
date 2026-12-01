import assert from 'node:assert/strict';
import { test } from 'node:test';
import { moveQueueItem, type QueuedItem } from '../../../src/lib/queue-ops.ts';

const item = (id: string): QueuedItem => ({ id, show: 's1', title: `Ep ${id}`, showTitle: 'Show' });

test('moveQueueItem moves items up and down without mutating input', () => {
  const original = [item('a'), item('b'), item('c')];
  const movedUp = moveQueueItem(original, 'b', -1);
  assert.deepEqual(movedUp.map((q) => q.id), ['b', 'a', 'c']);
  assert.deepEqual(original.map((q) => q.id), ['a', 'b', 'c']);

  const movedDown = moveQueueItem(original, 'b', 1);
  assert.deepEqual(movedDown.map((q) => q.id), ['a', 'c', 'b']);
});

test('moveQueueItem leaves queue unchanged at boundaries or for unknown id', () => {
  const original = [item('a'), item('b')];
  assert.deepEqual(moveQueueItem(original, 'a', -1).map((q) => q.id), ['a', 'b']);
  assert.deepEqual(moveQueueItem(original, 'b', 1).map((q) => q.id), ['a', 'b']);
  assert.deepEqual(moveQueueItem(original, 'missing', 1).map((q) => q.id), ['a', 'b']);
});
