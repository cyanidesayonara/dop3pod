export const browseState = $state({
  query: '',
  category: 'All',
  language: 'all',
  shown: 30,
});

export function setBrowseQuery(v: string) {
  if (browseState.query === v) return;
  browseState.query = v;
  browseState.shown = 30;
}

export function setBrowseCategory(v: string) {
  if (browseState.category === v) return;
  browseState.category = v;
  browseState.shown = 30;
}

export function setBrowseLanguage(v: string) {
  if (browseState.language === v) return;
  browseState.language = v;
  browseState.shown = 30;
}

export function showMoreBrowse(step = 30) {
  browseState.shown += step;
}
