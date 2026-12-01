<script lang="ts">
  import { artwork, clock } from '../lib/data.ts';
  import { player } from '../lib/player.svelte.ts';
  import { clearQueue, moveInQueue, playQueuedItem, removeFromQueue } from '../lib/queue.ts';
  import { saved } from '../lib/saved.svelte.ts';
  import Cover from './Cover.svelte';

  const RATES = [0.75, 1, 1.25, 1.5, 1.75, 2];
  let drag = $state<number | null>(null);
  let queueOpen = $state(false);
  let queueError = $state('');
  $effect(() => { void player.episode; drag = null; });
  $effect(() => { void saved.queue; void queueOpen; queueError = ''; });
  const shown = $derived(drag ?? player.time);
  const pct = $derived(player.duration ? Math.min(100, (shown / player.duration) * 100) : 0);
</script>

<svelte:window onkeydown={(e) => { if (e.key === 'Escape' && queueOpen) queueOpen = false; }} />

{#if player.episode && player.show}
  <section class="player" aria-label="Player">
    {#if queueOpen}
      <div class="queue-drawer" id="player-queue" role="region" aria-label="Up next">
        <div class="queue-head">
          <strong>Up next ({saved.queue.length})</strong>
          <div class="queue-actions">
            {#if saved.queue.length}<button class="link" onclick={clearQueue}>Clear</button>{/if}
            <button class="icon-btn queue-close" aria-label="Close queue" title="Close" onclick={() => (queueOpen = false)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12" /></svg>
            </button>
          </div>
        </div>
        {#if queueError}<p class="player-error" role="alert">{queueError}</p>{/if}
        {#if saved.queue.length}
          <ol class="ranked queue-list">
            {#each saved.queue as q, i (q.id)}
              <li>
                <span class="dot" aria-hidden="true">{i + 1}</span>
                <button class="resume" onclick={async () => { queueError = await playQueuedItem(q); }}>
                  <span class="grow"><strong>{q.title}</strong><span class="meta">{q.showTitle}</span></span>
                </button>
                <div class="queue-actions">
                  <button class="icon-btn queue-move" disabled={i === 0} aria-label="Move {q.title} up" title="Move up" onclick={() => moveInQueue(q.id, -1)}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
                  </button>
                  <button class="icon-btn queue-move" disabled={i === saved.queue.length - 1} aria-label="Move {q.title} down" title="Move down" onclick={() => moveInQueue(q.id, 1)}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12l7 7 7-7" /></svg>
                  </button>
                  <button class="link" aria-label="Remove {q.title} from the queue" onclick={() => removeFromQueue(q.id)}>Remove</button>
                </div>
              </li>
            {/each}
          </ol>
        {:else}
          <p class="notice" role="status">Queue is empty. Use Queue on any episode to play it next.</p>
        {/if}
      </div>
    {/if}
    {#if player.error}
      <p class="player-error" role="alert">
        {player.error}
        <button class="link" onclick={() => player.retry()}>Try again</button>
        {#if player.show.link}<a href={player.show.link} target="_blank" rel="noopener noreferrer">Show website</a>{/if}
      </p>
    {/if}
    <input
      class="seek" type="range" min="0" max={Math.max(1, Math.floor(player.duration))} step="1" value={shown} style:--p="{pct}%"
      aria-label="Seek" aria-valuetext="{clock(shown)} of {clock(player.duration)}"
      oninput={(e) => (drag = e.currentTarget.valueAsNumber)}
      onchange={(e) => { player.seek(e.currentTarget.valueAsNumber); drag = null; }}
      onpointercancel={() => (drag = null)}
    />
    <div class="player-row">
      <a class="now-playing" href="#/show/{player.show.id}/{player.episode.id}">
        <Cover title={player.show.title} src={artwork(player.show)} size={48} />
        <span class="grow">
          <strong lang={player.show.language || undefined}>{player.episode.title}</strong>
          <span class="meta">{player.waiting && !player.error ? 'Loading…' : player.show.title}</span>
        </span>
      </a>
      <div class="controls">
        <button class="icon-btn opt" disabled={!player.previous} aria-label="Older episode" title="Older episode" onclick={() => player.play(player.show!, player.previous!)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path class="fill" d="M6 5h2v14H6zM20 5v14L9 12z" /></svg>
        </button>
        <button class="icon-btn num" aria-label="Back 15 seconds" title="Back 15 seconds (J)" onclick={() => player.skip(-15)}>−15</button>
        <button class="round big" aria-label={player.playing ? 'Pause' : 'Play'} title="Play or pause (K)" onclick={() => player.toggle()}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {#if player.playing}<path class="fill" d="M7 5h4v14H7zM13 5h4v14h-4z" />{:else}<path class="fill" d="M8 5v14l11-7z" />{/if}
          </svg>
        </button>
        <button class="icon-btn num" aria-label="Forward 30 seconds" title="Forward 30 seconds (L)" onclick={() => player.skip(30)}>+30</button>
        <button class="icon-btn opt" disabled={!player.next} aria-label="Newer episode" title="Newer episode" onclick={() => player.play(player.show!, player.next!)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path class="fill" d="M16 5h2v14h-2zM4 5v14l11-7z" /></svg>
        </button>
      </div>
      <div class="extras">
        <span class="time">{clock(shown)} / {clock(player.duration)}</span>
        <button class="queue-btn" aria-expanded={queueOpen} aria-controls="player-queue" aria-label="Up next ({saved.queue.length})" title="Up next" onclick={() => (queueOpen = !queueOpen)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" /></svg>
          {#if saved.queue.length}<span class="num">{saved.queue.length}</span>{/if}
        </button>
        <select class="sleep" aria-label="Sleep timer" value={player.sleep} onchange={(e) => player.setSleep(e.currentTarget.value)}>
          <option value="">Sleep off</option>
          {#each ['15', '30', '45', '60'] as m (m)}<option value={m}>Sleep {player.sleep === m ? player.sleepLeft : m}m</option>{/each}
          <option value="end">Sleep at end</option>
        </select>
        <select aria-label="Speed" value={saved.rate} onchange={(e) => player.setRate(Number(e.currentTarget.value))}>
          {#each RATES as r (r)}<option value={r}>{r}×</option>{/each}
        </select>
        <input class="volume" type="range" min="0" max="1" step="0.05" value={saved.volume} style:--p="{saved.volume * 100}%" aria-label="Volume" aria-valuetext="{Math.round(saved.volume * 100)}%" oninput={(e) => player.setVolume(e.currentTarget.valueAsNumber)} />
      </div>
    </div>
  </section>
{/if}
