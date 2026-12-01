export type QueuedItem = { id: string; show: string; title: string; showTitle: string };

/** Returns a new queue with the item at `id` shifted by `delta` (-1 up, 1 down). */
export function moveQueueItem<T extends { id: string }>(queue: readonly T[], id: string, delta: -1 | 1): T[] {
  const i = queue.findIndex((item) => item.id === id);
  const j = i + delta;
  if (i < 0 || j < 0 || j >= queue.length) return [...queue];
  const next = [...queue];
  [next[i], next[j]] = [next[j], next[i]];
  return next;
}
