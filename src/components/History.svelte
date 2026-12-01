<script lang="ts">
  import type { DirectoryIndex } from '../../tools/catalog/types.ts';
  import { buildBrowseList, buildHistoryList } from '../lib/browse.ts';
  import { artwork, clock, day, loadCatalog, type ShowCard } from '../lib/data.ts';
  import { loadDirectory } from '../lib/directory.ts';
  import { save, saved } from '../lib/saved.svelte.ts';
  import Cover from './Cover.svelte';

  document.title = 'Last played · dopepod';
  let shows = $state.raw<ShowCard[]>([]);
  let directory = $state.raw<DirectoryIndex | null>(null);
  void loadCatalog().then((c) => (shows = c.shows), () => {});
  void loadDirectory().then((d) => (directory = d), () => {});

  const allShows = $derived(buildBrowseList(shows, directory));
  const played = $derived(buildHistoryList(saved.progress, allShows, saved.favoriteShows, 50));

  function clear() {
    if (!confirm('Forget everything you have played in this browser?')) return;
    saved.progress = {};
    save();
  }
</script>

<section class="panel list" aria-labelledby="played">
  <div class="bar-head">
    <h1 id="played">Last played</h1>
    {#if played.length}<button class="btn on-teal" onclick={clear}>Clear</button>{/if}
  </div>
  {#if played.length}
    <ol class="ranked">
      {#each played as item, i (item.id)}
        <li>
          <span class="dot" aria-hidden="true">{i + 1}</span>
          <a class="card" href="#/show/{item.p.show}/{item.id}">
            <Cover title={item.show.title || item.p.title} src={artwork(item.show)} size={48} />
            <span class="grow">
              <strong lang={item.show.language || undefined}>{item.p.title}</strong>
              <span class="meta">
                {[
                  item.show.title,
                  item.p.done ? 'Played' : `${clock(item.p.t)}${item.p.d ? ` of ${clock(item.p.d)}` : ''}`,
                  day(new Date(item.p.at).toISOString()),
                ].filter(Boolean).join(' · ')}
              </span>
            </span>
          </a>
        </li>
      {/each}
    </ol>
  {:else}
    <p class="notice" role="status">Nothing yet. Episodes you play appear here.</p>
  {/if}
</section>
