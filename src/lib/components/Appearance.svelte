<script>
  import { browser } from '$app/environment';

  let { labels = {} } = $props();
  const L = $derived({
    button: 'Appearance',
    text: 'Text',
    color: 'Color',
    width: 'Width',
    small: 'Small',
    standard: 'Standard',
    large: 'Large',
    auto: 'Automatic',
    light: 'Light',
    dark: 'Dark',
    wide: 'Wide',
    ...labels
  });

  // The inline script in app.html applied saved settings before paint;
  // read them back as the initial state. On the server, defaults are fine.
  const ds = browser ? document.documentElement.dataset : {};
  let panelOpen = $state(false);
  let theme = $state(ds.theme ?? 'light'); // light unless the visitor picks otherwise
  let font = $state(ds.font ?? 'standard');
  let width = $state(ds.width ?? 'standard');

  const LIGHT = '#ffffff';
  const DARK = '#101418';

  $effect(() => {
    const d = document.documentElement.dataset;
    if (theme === 'light') delete d.theme;
    else d.theme = theme;
    if (font === 'standard') delete d.font;
    else d.font = font;
    if (width === 'standard') delete d.width;
    else d.width = width;

    // keep the browser chrome color in step with the effective theme
    const dark =
      theme === 'dark' || (theme === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? DARK : LIGHT);

    try {
      localStorage.setItem('appearance', JSON.stringify({ theme, font, width }));
    } catch {
      // private browsing; settings just will not persist
    }
  });
</script>

<svelte:window
  onclick={(e) => {
    if (panelOpen && e.target instanceof Element && !e.target.closest('.appearance')) {
      panelOpen = false;
    }
  }}
  onkeydown={(e) => {
    if (e.key === 'Escape') panelOpen = false;
  }}
/>

<div class="appearance">
  <button
    type="button"
    class="app-btn"
    aria-expanded={panelOpen}
    aria-controls="appearance-panel"
    onclick={() => (panelOpen = !panelOpen)}
  >
    {L.button}
  </button>
  {#if panelOpen}
    <div class="app-panel" id="appearance-panel">
      <fieldset>
        <legend>{L.text}</legend>
        <label><input type="radio" bind:group={font} value="small" /> {L.small}</label>
        <label><input type="radio" bind:group={font} value="standard" /> {L.standard}</label>
        <label><input type="radio" bind:group={font} value="large" /> {L.large}</label>
      </fieldset>
      <fieldset>
        <legend>{L.color}</legend>
        <label><input type="radio" bind:group={theme} value="system" /> {L.auto}</label>
        <label><input type="radio" bind:group={theme} value="light" /> {L.light}</label>
        <label><input type="radio" bind:group={theme} value="dark" /> {L.dark}</label>
      </fieldset>
      <fieldset>
        <legend>{L.width}</legend>
        <label><input type="radio" bind:group={width} value="standard" /> {L.standard}</label>
        <label><input type="radio" bind:group={width} value="wide" /> {L.wide}</label>
      </fieldset>
    </div>
  {/if}
</div>

<style>
  .appearance {
    position: relative;
  }
  /* the same look as the language link beside it */
  .app-btn {
    border: none;
    background: none;
    color: var(--link);
    font: inherit;
    cursor: pointer;
  }
  .app-btn:hover {
    text-decoration: underline;
  }
  .app-btn:focus-visible {
    outline: 2px solid var(--link);
    outline-offset: 2px;
  }
  /* drops from the button, which sits at the top of the card */
  .app-panel {
    position: absolute;
    inset-inline-end: 0;
    top: calc(100% + 6px);
    z-index: 100;
    width: min(200px, calc(100vw - 24px));
    max-height: calc(100vh - 24px);
    overflow-y: auto;
    background: var(--box-strong);
    border: none;
    border-radius: 14px;
    padding: 12px 14px 6px;
    font-weight: 400;
    text-align: start;
    font-size: 13px;
  }
  .app-panel fieldset {
    border: none;
    margin-bottom: 10px;
  }
  .app-panel legend {
    font-weight: 700;
    font-size: 12px;
    margin-bottom: 3px;
  }
  .app-panel label {
    display: block;
    cursor: pointer;
    padding: 1px 0;
  }
  .app-panel input {
    accent-color: var(--link);
    margin-inline-end: 4px;
  }
</style>
