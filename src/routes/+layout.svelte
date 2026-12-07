<script>
  import './styles.scss';
  import { onMount } from 'svelte';
  import { haptics, cardPop } from '$lib/feel.js';

  onMount(haptics); // LABEL: site-feel
  onMount(cardPop); // LABEL: card-pop
</script>

<main>
  <slot />
</main>
