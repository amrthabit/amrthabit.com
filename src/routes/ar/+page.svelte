<script>
  import Appearance from '$lib/components/Appearance.svelte';
  import { VERSIONS } from '$lib/history.js';
  import { STACK } from '$lib/stacks.js';

  // client-side navigation from / must retarget the document language
  $effect(() => {
    const root = document.documentElement;
    root.lang = 'ar';
    root.dir = 'rtl';
  });
</script>

<svelte:head>
  <title>عمرو ثابت</title>
  <meta name="description" content="مطور برمجيات ومهندس أنظمة بث مقيم في أونتاريو، كندا." />
  <link rel="alternate" hreflang="en" href="https://amrthabit.com/" />
  <link rel="alternate" hreflang="ar" href="https://amrthabit.com/ar" />
  <meta property="og:title" content="عمرو ثابت" />
  <meta property="og:description" content="مطور برمجيات ومهندس أنظمة بث مقيم في أونتاريو، كندا." />
  <meta property="og:type" content="profile" />
  <meta property="og:url" content="https://amrthabit.com/ar" />
  <meta property="og:locale" content="ar_AR" />
</svelte:head>

<div class="chrome" dir="rtl" lang="ar">
  <article class="page">
    <div class="langbar">
      <a href="/" hreflang="en" lang="en">English</a>
      <Appearance
        labels={{
          button: 'المظهر',
          text: 'النص',
          color: 'اللون',
          width: 'العرض',
          small: 'صغير',
          standard: 'قياسي',
          large: 'كبير',
          auto: 'تلقائي',
          light: 'فاتح',
          dark: 'داكن',
          wide: 'عريض'
        }}
      />
    </div>
    <h1>عمرو ثابت</h1>

    <aside class="infobox">
      <div class="ib-title">عمرو ثابت</div>
      <table>
        <tbody>
          <tr><th>الإقامة</th><td>أونتاريو، كندا</td></tr>
          <tr><th>الجامعة</th><td>جامعة ماكماستر (بكالوريوس علوم الحاسوب، 2025)</td></tr>
          <tr><th>صاحب العمل</th><td>إيفرتز مايكروسيستمز</td></tr>
          <tr><th>المنصب</th><td>مهندس مشاريع من الدرجة الثانية</td></tr>
          <tr class="more"><th>وُلد</th><td>أغسطس 2001، اليمن</td></tr>
          <tr class="more"><th>النشأة</th><td>الرياض، ثم هاميلتون</td></tr>
          <tr class="more"><th>الثانوية</th><td>مدرسة غلينديل، 2019</td></tr>
          <tr class="more"><th>المعدل</th><td>3.82، لائحة شرف العميد</td></tr>
          
          <tr><th>الموقع</th><td><a href="/ar">amrthabit.com</a></td></tr>
        </tbody>
      </table>
    </aside>

    <aside class="versions">
      <div class="ib-title">النسخ السابقة</div>
      {#each VERSIONS as ver (ver.v)}
        <a href="/history/{ver.v}/" rel="external" dir="ltr">
          <span>v{Number(ver.v)}</span><span>{ver.when}</span>
        </a>
      {/each}
    </aside>

    <p class="lead">
      أنا مطوّر برمجيات ومهندس أنظمة بث مقيم في أونتاريو، كندا، وأعمل مهندس مشاريع من الدرجة الثانية
      في شركة إيفرتز مايكروسيستمز. درست علوم الحاسوب في جامعة ماكماستر من 2020 إلى 2025، وكان مشروع
      تخرجي، أبدومَيد، تطبيقًا للتعلم الآلي في رصد إصابات البطن من الصور الطبية، وقد بنيت واجهتيه
      الأمامية والخلفية. التحقت بإيفرتز متدرّبًا في هندسة المشاريع في يناير 2024، ورُقّيت في 2025.
      أنشر وأصون أنظمة البث وإدارة الأصول الإعلامية لشبكات بث أمريكية، وأبني الأدوات التي تستخدمها
      فرق التشغيل للتحقق منها وإصلاحها. معظم ما أبنيه يعمل على أجهزتي الخاصة في المنزل.
      <span class="rev-date">آخر مراجعة 2026-12-06</span>
    </p>

    <p>
      في 5 ديسمبر 2026 أصدرت أربعة مشاريع عامة جديدة:
      <a href="https://github.com/amrthabit/tv-media-ui" target="_blank" rel="noopener noreferrer">tv-media-ui</a>،
      <a href="https://github.com/amrthabit/ios-lift-logger" target="_blank" rel="noopener noreferrer">ios-lift-logger</a>،
      <a href="https://github.com/amrthabit/claude-setup" target="_blank" rel="noopener noreferrer">claude-setup</a>
      و<a href="https://github.com/amrthabit/stem-spectrum" target="_blank" rel="noopener noreferrer">stem-spectrum</a>.
      وأعمل كذلك على محرك الرياضيات الذي يعمل خلف
      <a href="https://maths.amr.ooo" target="_blank" rel="noopener noreferrer">maths.amr.ooo</a>، وما زال قيد التطوير.
      <span class="rev-date">آخر مراجعة 2026-12-06</span>
    </p>

    <h2>المسيرة المهنية</h2>
    <table class="wikitable">
      <caption class="more">بدأت على خط إنتاج في مخبز وفي مستودع. وأقرب ما وصلت إليه الوظيفتان من خطوط الوسائط هو المذياع، الذي لم يكن بالإمكان، لأسفي الشديد، إعادة ترميزه أو تمريره عبر FFmpeg.</caption>
      <thead>
        <tr><th>السنوات</th><th>المنصب</th><th>المؤسسة</th><th class="more">ملاحظات</th></tr>
      </thead>
      <tbody>
        <tr><td>2025&ndash;حتى الآن</td><td>مهندس مشاريع من الدرجة الثانية</td><td>إيفرتز مايكروسيستمز</td><td class="more">أنظمة البث وإدارة الأصول الإعلامية لشبكات أمريكية، ونقل الفيديو عبر الشبكات، ولا سيما SMPTE ST 2110-40 الذي يحمل الترجمات وإشارات الإعلانات والرمز الزمني ومعظم المشكلات المثيرة للاهتمام. المبدأ: أي مشكلة لا أستطيع إصلاحها فلا بد أنها قادمة من المنبع.</td></tr>
        <tr><td>2024&ndash;2025</td><td>متدرّب في هندسة المشاريع</td><td>إيفرتز مايكروسيستمز</td><td class="more">خوادم البث عبر شبكة متعددة المواقع، وترقيات في أكثر من ثلاثين محطة، وإرشاد متدرّبَين، وأكثر من اثني عشر دليلًا تقنيًا.</td></tr>
        <tr><td>2020&ndash;2022</td><td>مشغّل آلات</td><td>Aspire Bakeries، أنكاستر</td><td class="more">بيغل ومافن تيم هورتونز، وبعضها يُؤكل طازجًا من خط الإنتاج على سبيل ضبط الجودة.</td></tr>
        <tr><td>2020</td><td>مساعد مستودع</td><td>أديداس، باريس، أونتاريو</td><td class="more">شحن أحذية «ييزي» إلى أشخاص أرادوها بشدة.</td></tr>
      </tbody>
    </table>

    <h2>المشاريع</h2>
    <table class="wikitable">
      <caption class="more">أستضيف كل ما أبنيه تقريبًا على أجهزتي في المنزل، وأعدّ ذلك ميزة لا هواية، وأؤكد أن المنظومة أبسط مما تبدو. من المفترض أن يكون كل ما هنا متاحًا: إذا تعذّر تحميل صفحة فراسلني، لتصبح جزءًا من منظومة المراقبة.</caption>
      <thead>
        <tr><th>المشروع</th><th>الوصف</th><th class="more">التقنيات</th><th class="more">ملاحظات</th></tr>
      </thead>
      <tbody>
        <tr><td dir="ltr">amrthabit.com</td><td>هذا الموقع</td><td class="more" dir="ltr">{STACK['amrthabit.com']}</td><td class="more">أنغولار ثم سفلت ثم هذا.</td></tr>
        <tr><td dir="ltr"><a href="https://ketype.com" target="_blank" rel="noopener noreferrer">ketype.com</a></td><td>لعبة كتابة</td><td class="more" dir="ltr">{STACK['ketype.com']}</td><td class="more">اكتب بسرعة</td></tr>
        <tr><td dir="ltr"><a href="https://wordle.amr.ooo" target="_blank" rel="noopener noreferrer">wordle.amr.ooo</a></td><td>لعبة كلمات جماعية</td><td class="more" dir="ltr">{STACK['wordle.amr.ooo']}</td><td class="more">ووردل، لكن يمكنك أن تخسر أمام أصدقائك</td></tr>
        <tr><td dir="ltr"><a href="https://snake.amr.ooo" target="_blank" rel="noopener noreferrer">snake.amr.ooo</a></td><td>لعبة أركيد جماعية</td><td class="more" dir="ltr">{STACK['snake.amr.ooo']}</td><td class="more">الثعبان، حيث العقبة هي الآخرون</td></tr>
        <tr><td dir="ltr"><a href="https://outlier.amr.ooo" target="_blank" rel="noopener noreferrer">outlier.amr.ooo</a></td><td>لعبة جماعية</td><td class="more" dir="ltr">{STACK['outlier.amr.ooo']}</td><td class="more">جِد المختلف</td></tr>
        <tr><td dir="ltr"><a href="https://tetris.amr.ooo" target="_blank" rel="noopener noreferrer">tetris.amr.ooo</a></td><td>لعبة ألغاز جماعية (قيد الاختبار)</td><td class="more" dir="ltr">{STACK['tetris.amr.ooo']}</td><td class="more">من خادم صغير في المنزل</td></tr>
        <tr><td dir="ltr"><a href="https://brockmsa.ca" target="_blank" rel="noopener noreferrer">brockmsa.ca</a></td><td>موقع رابطة الطلبة المسلمين في جامعة بروك</td><td class="more" dir="ltr">{STACK['brockmsa.ca']}</td><td class="more">مواقيت الصلاة والفعاليات والموارد.</td></tr>
        <tr><td dir="ltr"><a href="https://maths.amr.ooo" target="_blank" rel="noopener noreferrer">maths.amr.ooo</a></td><td>محرك الرياضيات (قيد التطوير)</td><td class="more" dir="ltr">{STACK['maths.amr.ooo']}</td><td class="more"></td></tr>
        <tr><td dir="ltr"><a href="https://github.com/amrthabit/tv-media-ui" target="_blank" rel="noopener noreferrer">tv-media-ui</a></td><td>واجهة وسائط للتلفاز</td><td class="more" dir="ltr">{STACK['tv-media-ui']}</td><td class="more"></td></tr>
        <tr><td dir="ltr"><a href="https://github.com/amrthabit/ios-lift-logger" target="_blank" rel="noopener noreferrer">ios-lift-logger</a></td><td>مسجّل تمارين رفع الأثقال والجري للآيفون</td><td class="more" dir="ltr">{STACK['ios-lift-logger']}</td><td class="more"></td></tr>
        <tr><td dir="ltr"><a href="https://github.com/amrthabit/claude-setup" target="_blank" rel="noopener noreferrer">claude-setup</a></td><td>إعداد Claude Code</td><td class="more" dir="ltr">{STACK['claude-setup']}</td><td class="more"></td></tr>
        <tr><td dir="ltr"><a href="https://github.com/amrthabit/stem-spectrum" target="_blank" rel="noopener noreferrer">stem-spectrum</a></td><td>محلل طيف المقاطع الصوتية</td><td class="more" dir="ltr">{STACK['stem-spectrum']}</td><td class="more"></td></tr>
        <tr class="more"><td><a href="https://github.com/amrthabit/claude-statusline" target="_blank" rel="noopener noreferrer">claude-statusline</a></td><td>شريط حالة لـ Claude Code</td><td class="more" dir="ltr">{STACK['claude-statusline']}</td><td class="more">نُقل من بايثون إلى C: من 45 إلى 0.7 ملي ثانية. نعم، كان ضروريًا.</td></tr>
        <tr class="more"><td>Abdomaid</td><td>مشروع التخرج: رصد الإصابات في الصور الطبية</td><td class="more" dir="ltr">{STACK['Abdomaid']}</td><td class="more">دقة 65 بالمئة: أفضل من التخمين على الأقل.</td></tr>
        <tr class="more"><td>منتدى</td><td>مواضيع وتعليقات وتصويت وبحث (متوقف)</td><td class="more" dir="ltr">{STACK['Forum']}</td><td class="more">من المنزل.</td></tr>
      </tbody>
    </table>

    <footer class="page-foot">
      <p>
        &copy; 2026 عمرو ثابت. لا تدريب للذكاء الاصطناعي. <a href="/LICENSE.txt">الترخيص</a>
        &middot; <a href="mailto:contact@amrthabit.com">البريد</a>
        &middot; <a href="https://github.com/amrthabit" target="_blank" rel="noopener noreferrer">GitHub</a>
        &middot; <a href="https://linkedin.com/in/AmrThabit" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        &middot; <a href="https://instagram.com/thbbit" target="_blank" rel="noopener noreferrer">إنستغرام</a>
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
  .wikitable td[dir='ltr'] {
    text-align: left;
  }
</style>
