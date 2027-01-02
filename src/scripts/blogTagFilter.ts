function applyFilter() {
  const filter = document.getElementById('tag-filter');
  if (!filter) return;

  const radios = Array.from(filter.querySelectorAll('input'));
  const requested = new URLSearchParams(location.search).get('tag');
  const selected =
    radios.find((radio) => radio.value === requested)?.value ?? '';

  for (const radio of radios) {
    radio.checked = radio.value === selected;
  }
  for (const post of document.querySelectorAll<HTMLElement>('[data-tags]')) {
    const tags: string[] = JSON.parse(post.dataset.tags!);
    post.hidden = selected !== '' && !tags.includes(selected);
  }
  filter.hidden = false;
}

document.addEventListener('astro:page-load', () => {
  applyFilter();
  const filter = document.getElementById('tag-filter');
  if (!filter) return;
  filter.onchange = ({ target }) => {
    if (!(target instanceof HTMLInputElement)) return;
    const url = new URL(location.href);
    if (target.value) {
      url.searchParams.set('tag', target.value);
    } else {
      url.searchParams.delete('tag');
    }
    if (url.href === location.href) return;

    history.pushState(history.state, '', url);
    applyFilter();
  };
});
window.addEventListener('popstate', applyFilter);
