<script>
  import Appearance from '$lib/components/Appearance.svelte';
  import { VERSIONS } from '$lib/history.js';
  import { STACK } from '$lib/stacks.js';

  // client-side navigation from /ar must restore the document language
  $effect(() => {
    const root = document.documentElement;
    root.lang = 'en';
    root.dir = 'ltr';
  });

  const personSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    dateModified: __BUILD_DATE__,
    mainEntity: {
      '@type': 'Person',
      name: 'Amr Thabit',
      url: 'https://amrthabit.com',
      email: 'mailto:contact@amrthabit.com',
      homeLocation: { '@type': 'Place', name: 'Ontario, Canada' },
      jobTitle: 'Project Engineer II',
      worksFor: { '@type': 'Organization', name: 'Evertz Microsystems' },
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'McMaster University' },
      knowsLanguage: ['en', 'ar'],
      sameAs: [
        'https://github.com/amrthabit',
        'https://linkedin.com/in/AmrThabit',
        'https://instagram.com/thbbit'
      ]
    }
  });
</script>

<svelte:head>
  <title>Amr Thabit</title>
  <meta name="description" content="Software developer and broadcast systems engineer in Ontario, Canada." />
  <link rel="alternate" hreflang="en" href="https://amrthabit.com/" />
  <link rel="alternate" hreflang="ar" href="https://amrthabit.com/ar" />
  <meta property="og:title" content="Amr Thabit" />
  <meta property="og:description" content="Software developer and broadcast systems engineer in Ontario, Canada." />
  <meta property="og:type" content="profile" />
  <meta property="og:url" content="https://amrthabit.com/" />
  <meta property="og:locale" content="en_CA" />
  {@html `<script type="application/ld+json">${personSchema}<\/script>`}
</svelte:head>

<div class="chrome">
  <article class="page">
    <div class="langbar">
      <a href="/ar" hreflang="ar" lang="ar">العربية</a>
      <Appearance />
    </div>
    <h1>Amr Thabit</h1>

    <aside class="infobox">
      <div class="ib-title">Amr Thabit</div>
      <table>
        <tbody>
          <tr><th>Residence</th><td>Ontario, Canada</td></tr>
          <tr><th>Alma mater</th><td>McMaster University (BS Computer Science, 2025)</td></tr>
          <tr><th>Employer</th><td>Evertz Microsystems</td></tr>
          <tr><th>Title</th><td>Project Engineer II</td></tr>
          <tr class="more"><th>Born</th><td>August 2001, Yemen</td></tr>
          <tr class="more"><th>Raised</th><td>Riyadh, then Hamilton</td></tr>
          <tr class="more"><th>High school</th><td>Glendale Secondary, 2019</td></tr>
          <tr class="more"><th>Average</th><td>3.82, Dean's Honours List</td></tr>
          
          <tr><th>Website</th><td><a href="/">amrthabit.com</a></td></tr>
        </tbody>
      </table>
    </aside>

    <aside class="versions">
      <div class="ib-title">Previous versions</div>
      {#each VERSIONS as ver (ver.v)}
        <a href="/history/{ver.v}/" rel="external" dir="ltr">
          <span>v{Number(ver.v)}</span><span>{ver.when}</span>
        </a>
      {/each}
    </aside>

    <p class="lead">
      I'm a software developer and broadcast systems engineer in Ontario, Canada, working as a
      Project Engineer II at Evertz Microsystems. I studied computer science at McMaster University
      from 2020 to 2025; my capstone project, Abdomaid, used machine learning to detect abdominal
      injuries in medical imaging, and I built its front and back ends. I joined Evertz as a project
      engineering co-op in January 2024 and was promoted in 2025. I deploy and maintain broadcast
      playout and media asset management systems for American broadcasters, and build the tools
      operations teams use to check and fix them. Most of what I build runs on my own hardware at
      home.
      <span class="rev-date">Revised 2026-12-06</span>
    </p>

    <p>
      On 5 December 2026 I released four new public projects:
      <a href="https://github.com/amrthabit/tv-media-ui" target="_blank" rel="noopener noreferrer">tv-media-ui</a>,
      <a href="https://github.com/amrthabit/ios-lift-logger" target="_blank" rel="noopener noreferrer">ios-lift-logger</a>,
      <a href="https://github.com/amrthabit/claude-setup" target="_blank" rel="noopener noreferrer">claude-setup</a>
      and <a href="https://github.com/amrthabit/stem-spectrum" target="_blank" rel="noopener noreferrer">stem-spectrum</a>.
      I also maintain the maths engine behind <a href="https://maths.amr.ooo" target="_blank" rel="noopener noreferrer">maths.amr.ooo</a>,
      which is still in progress.
      <span class="rev-date">Revised 2026-12-06</span>
    </p>

    <h2>Career</h2>
    <table class="wikitable">
      <caption class="more">I started on a bakery line and in a warehouse. The closest either got to a media pipeline was the radio, which, to my lasting frustration, could not be re-encoded or piped through FFmpeg.</caption>
      <thead>
        <tr><th>Years</th><th>Position</th><th>Organization</th><th class="more">Notes</th></tr>
      </thead>
      <tbody>
        <tr><td>2025&ndash;present</td><td>Project Engineer II</td><td>Evertz Microsystems</td><td class="more">Playout and media asset management for American broadcasters; video over IP, including SMPTE ST 2110-40, which carries the captions, ad triggers, timecode and most of the interesting problems. Guiding principle: any problem I cannot fix must be coming from upstream.</td></tr>
        <tr><td>2024&ndash;2025</td><td>Project engineering co-op</td><td>Evertz Microsystems</td><td class="more">Playout servers across a multi-site network, upgrades at more than thirty stations, two co-ops mentored, over a dozen runbooks.</td></tr>
        <tr><td>2020&ndash;2022</td><td>Machine operator</td><td>Aspire Bakeries, Ancaster</td><td class="more">Tim Hortons bagels and muffins, some eaten fresh off the line as quality assurance.</td></tr>
        <tr><td>2020</td><td>Warehouse associate</td><td>adidas, Paris, Ontario</td><td class="more">Shipping Yeezys to people who wanted them very badly.</td></tr>
      </tbody>
    </table>

    <h2>Projects</h2>
    <table class="wikitable">
      <caption class="more">I run nearly everything I build on my own hardware at home, which I regard as a feature rather than a hobby. I maintain the setup is simpler than it sounds. Everything here is supposed to be up: if a page fails to load, email me and you are part of the monitoring stack.</caption>
      <thead>
        <tr><th>Project</th><th>What it is</th><th class="more">Stack</th><th class="more">Notes</th></tr>
      </thead>
      <tbody>
        <tr><td>amrthabit.com</td><td>This site</td><td class="more" dir="ltr">{STACK['amrthabit.com']}</td><td class="more">Angular, then Svelte, now this.</td></tr>
        <tr><td><a href="https://ketype.com" target="_blank" rel="noopener noreferrer">ketype.com</a></td><td>Typing game</td><td class="more" dir="ltr">{STACK['ketype.com']}</td><td class="more">Type fast, feel good</td></tr>
        <tr><td><a href="https://wordle.amr.ooo" target="_blank" rel="noopener noreferrer">wordle.amr.ooo</a></td><td>Multiplayer word game</td><td class="more" dir="ltr">{STACK['wordle.amr.ooo']}</td><td class="more">Wordle, but you can lose to your friends</td></tr>
        <tr><td><a href="https://snake.amr.ooo" target="_blank" rel="noopener noreferrer">snake.amr.ooo</a></td><td>Multiplayer arcade game</td><td class="more" dir="ltr">{STACK['snake.amr.ooo']}</td><td class="more">Snake, where the obstacle is other people</td></tr>
        <tr><td><a href="https://outlier.amr.ooo" target="_blank" rel="noopener noreferrer">outlier.amr.ooo</a></td><td>Multiplayer party game</td><td class="more" dir="ltr">{STACK['outlier.amr.ooo']}</td><td class="more">Find the odd one out</td></tr>
        <tr><td><a href="https://tetris.amr.ooo" target="_blank" rel="noopener noreferrer">tetris.amr.ooo</a></td><td>Multiplayer puzzle game (in testing)</td><td class="more" dir="ltr">{STACK['tetris.amr.ooo']}</td><td class="more">Served from a small server at home</td></tr>
        <tr><td><a href="https://brockmsa.ca" target="_blank" rel="noopener noreferrer">brockmsa.ca</a></td><td>Website for the Brock Muslim Students' Association</td><td class="more" dir="ltr">{STACK['brockmsa.ca']}</td><td class="more">Prayer times, events and resources.</td></tr>
        <tr><td><a href="https://maths.amr.ooo" target="_blank" rel="noopener noreferrer">maths.amr.ooo</a></td><td>Maths engine (in progress)</td><td class="more" dir="ltr">{STACK['maths.amr.ooo']}</td><td class="more"></td></tr>
        <tr><td><a href="https://github.com/amrthabit/tv-media-ui" target="_blank" rel="noopener noreferrer">tv-media-ui</a></td><td>TV media interface</td><td class="more" dir="ltr">{STACK['tv-media-ui']}</td><td class="more"></td></tr>
        <tr><td><a href="https://github.com/amrthabit/ios-lift-logger" target="_blank" rel="noopener noreferrer">ios-lift-logger</a></td><td>iPhone lift and run logger</td><td class="more" dir="ltr">{STACK['ios-lift-logger']}</td><td class="more"></td></tr>
        <tr><td><a href="https://github.com/amrthabit/claude-setup" target="_blank" rel="noopener noreferrer">claude-setup</a></td><td>Claude Code setup</td><td class="more" dir="ltr">{STACK['claude-setup']}</td><td class="more"></td></tr>
        <tr><td><a href="https://github.com/amrthabit/stem-spectrum" target="_blank" rel="noopener noreferrer">stem-spectrum</a></td><td>Stem spectrum analyser</td><td class="more" dir="ltr">{STACK['stem-spectrum']}</td><td class="more"></td></tr>
        <tr class="more"><td><a href="https://github.com/amrthabit/claude-statusline" target="_blank" rel="noopener noreferrer">claude-statusline</a></td><td>Claude Code status line</td><td class="more" dir="ltr">{STACK['claude-statusline']}</td><td class="more">Ported from Python to C: 45 ms to 0.7 ms. Yes, it was necessary.</td></tr>
        <tr class="more"><td>Abdomaid</td><td>Capstone: injury detection in medical imaging</td><td class="more" dir="ltr">{STACK['Abdomaid']}</td><td class="more">65 percent accuracy: at minimum, better than guessing.</td></tr>
        <tr class="more"><td>Forum</td><td>Topics, comments, votes, search (retired)</td><td class="more" dir="ltr">{STACK['Forum']}</td><td class="more">Served from home.</td></tr>
      </tbody>
    </table>

    <footer class="page-foot">
      <p>
        &copy; 2026 Amr Thabit. No AI training. <a href="/LICENSE.txt">Licence</a>
        &middot; <a href="mailto:contact@amrthabit.com">Email</a>
        &middot; <a href="https://github.com/amrthabit" target="_blank" rel="noopener noreferrer">GitHub</a>
        &middot; <a href="https://linkedin.com/in/AmrThabit" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        &middot; <a href="https://instagram.com/thbbit" target="_blank" rel="noopener noreferrer">Instagram</a>
      </p>
    </footer>
  </article>
</div>

<style>
  /* Only per-language rules live here; the shared article skin is in styles.scss */
  .page-foot p {
    margin: 0;
    font-size: 12px;
  }
</style>
