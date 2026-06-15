(function () {
  const supportedLanguages = ['he', 'en'];
  const defaultLanguage = 'he';
  const languageNames = { he: 'עברית', en: 'English' };

  const copy = {
    he: {
      meta: {
        title: 'Glutty by Mor | מתכונים ללא גלוטן',
        description: 'Glutty by Mor היא אפליקציה עברית למתכונים ללא גלוטן, חיפוש חכם, מועדפים, דירוגים ורשימות קניות.',
        ogDescription: 'עולם של מתכונים ללא גלוטן, בעברית ובחוויית מובייל נעימה.',
      },
      nav: ['מסכים', 'יכולות', 'אמון', 'תמיכה'],
      navDownload: 'להורדה',
      skip: 'דלגו לתוכן',
      brandLabel: 'Glutty by Mor - דף הבית',
      navLabel: 'ניווט ראשי',
      navLinksLabel: 'קישורי אתר',
      languageLabel: 'בחירת שפה',
      hero: {
        kicker: 'מתכונים ללא גלוטן, בעברית',
        lede: 'אפליקציה יפה ונוחה למציאת מתכונים ללא גלוטן, שמירת מועדפים, דירוגים, תמונות קהילה ורשימות קניות שמתאימות למתכונים שבחרתם.',
        actionsLabel: 'קישורי הורדה',
        appStoreSmall: 'זמינה ב',
        googleSmall: 'בקרוב גם ב',
        statsLabel: 'נקודות עיקריות',
        stats: [
          ['חיפוש', 'לפי זמן, קושי וקטגוריה'],
          ['קהילה', 'דירוגים, תגובות ותמונות'],
          ['קניות', 'רשימות לפי מתכונים'],
        ],
      },
      screens: {
        label: 'החוויה באפליקציה',
        title: 'מהרעיון למתכון, ומהמתכון לקנייה.',
        sideLabel: 'מסכי מוצר אמיתיים',
        sideTitle: 'כל מסך בנוי סביב פעולה אחת ברורה.',
        sideBody: 'גלילה קצרה מציגה את המסכים המרכזיים: השראה, חיפוש, ורשימת קניות.',
        captions: ['השראה יומית ומתכונים מומלצים', 'חיפוש וסינון לפי מה שחשוב לכם', 'רשימת קניות שנבנית סביב המתכונים'],
        alts: ['מסך הבית של Glutty by Mor', 'מסך חיפוש מתכונים', 'רשימת קניות לפי מתכונים'],
      },
      features: {
        label: 'יכולות מרכזיות',
        title: 'כלים קטנים שהופכים בישול ללא גלוטן להרבה יותר פשוט.',
        cards: [
          ['חיפוש מדויק', 'מצאו מתכון לפי שם, רכיב, זמן הכנה, רמת קושי, קטגוריה ודירוג.'],
          ['מועדפים אישיים', 'שמרו מתכונים שאהבתם וחזרו אליהם במהירות לפני האפייה או הבישול.'],
          ['רשימת קניות חכמה', 'בחרו מתכונים, התאימו כמויות וסמנו מוצרים תוך כדי קנייה.'],
          ['קהילה מנוהלת', 'דירוגים, תגובות ותמונות משתמשים עם אפשרות דיווח וניהול תוכן.'],
        ],
      },
      how: {
        label: 'זרימה פשוטה',
        title: 'פותחים, בוחרים, מבשלים.',
        body: 'העמודים באפליקציה בנויים סביב הפעולות היומיומיות: למצוא רעיון, לבדוק רכיבים, לשמור למועדפים ולהכין רשימת קניות בלי להעתיק ידנית.',
        steps: [
          ['מגלים מתכון', 'מסך הבית והחיפוש מציפים רעיונות מותאמים ללא גלוטן.'],
          ['בודקים לפני שמכינים', 'רואים מנות, זמן, דירוגים ורכיבים בצורה ברורה.'],
          ['יוצאים לקניות', 'רשימת הקניות מתעדכנת לפי המתכונים והכמויות שבחרתם.'],
        ],
      },
      trust: {
        label: 'מוכן לחנות',
        title: 'פרטיות, תמיכה וכללי קהילה במקום ברור אחד.',
        body: 'האתר כולל את העמודים שאפל דורשת, עם גישה ישירה למדיניות פרטיות, תמיכה ותנאי שימוש וקהילה.',
        links: ['מדיניות פרטיות', 'תמיכה', 'תנאי שימוש וקהילה'],
      },
      final: {
        title: 'Glutty by Mor מחכה לכם במטבח.',
        body: 'התחילו עם מתכון אחד, שמרו את מה שאהבתם, והפכו את הקניות למסודרות יותר.',
      },
      footer: ['מדיניות פרטיות', 'תמיכה', 'תנאי שימוש וקהילה'],
    },
    en: {
      meta: {
        title: 'Glutty by Mor | Gluten-Free Recipes',
        description: 'Glutty by Mor is a gluten-free recipe app with smart search, favorites, ratings, community photos, and recipe-based shopping lists.',
        ogDescription: 'A polished gluten-free recipe experience with search, favorites, community photos, and shopping lists.',
      },
      nav: ['Screens', 'Features', 'Trust', 'Support'],
      navDownload: 'Download',
      skip: 'Skip to content',
      brandLabel: 'Glutty by Mor - Home',
      navLabel: 'Main navigation',
      navLinksLabel: 'Site links',
      languageLabel: 'Choose language',
      hero: {
        kicker: 'Gluten-free recipes, beautifully organized',
        lede: 'A calm, practical recipe app for discovering gluten-free meals and bakes, saving favorites, rating recipes, sharing community photos, and building shopping lists from the recipes you choose.',
        actionsLabel: 'Download links',
        appStoreSmall: 'Available on the',
        googleSmall: 'Coming soon to',
        statsLabel: 'Key highlights',
        stats: [
          ['Search', 'By time, difficulty, and category'],
          ['Community', 'Ratings, comments, and photos'],
          ['Shopping', 'Lists built from recipes'],
        ],
      },
      screens: {
        label: 'Inside the app',
        title: 'From idea to recipe, and from recipe to shopping.',
        sideLabel: 'Real product screens',
        sideTitle: 'Each screen is shaped around one clear action.',
        sideBody: 'A short scroll introduces the core flows: inspiration, search, and recipe-based shopping.',
        captions: ['Daily inspiration and featured recipes', 'Search and filters that match how you cook', 'Shopping lists built around selected recipes'],
        alts: ['Glutty by Mor home screen', 'Recipe search screen', 'Recipe-based shopping list screen'],
      },
      features: {
        label: 'Core features',
        title: 'Small tools that make gluten-free cooking much easier.',
        cards: [
          ['Precise search', 'Find recipes by name, ingredient, prep time, difficulty, category, and rating.'],
          ['Personal favorites', 'Save the recipes you love and return to them quickly before baking or cooking.'],
          ['Smart shopping lists', 'Choose recipes, adjust servings, and check off ingredients while shopping.'],
          ['Managed community', 'Ratings, comments, and user photos with reporting and moderation tools.'],
        ],
      },
      how: {
        label: 'Simple flow',
        title: 'Open, choose, cook.',
        body: 'The app is built around everyday kitchen actions: find an idea, review ingredients, save favorites, and prepare a shopping list without copying anything by hand.',
        steps: [
          ['Discover a recipe', 'Home and search surfaces bring forward gluten-free recipe ideas.'],
          ['Review before cooking', 'Servings, time, ratings, and ingredients are shown clearly.'],
          ['Shop with less friction', 'The shopping list updates around the recipes and quantities you picked.'],
        ],
      },
      trust: {
        label: 'Store ready',
        title: 'Privacy, support, and community rules in one clear place.',
        body: 'The website includes the public pages required for App Store review, with direct access to privacy, support, terms, and community information.',
        links: ['Privacy Policy', 'Support', 'Terms and Community Rules'],
      },
      final: {
        title: 'Glutty by Mor is ready for your kitchen.',
        body: 'Start with one recipe, save what you love, and make your next shopping trip more organized.',
      },
      footer: ['Privacy Policy', 'Support', 'Terms and Community'],
    },
  };

  const legalCopy = {
    privacy: {
      he: {
        title: 'מדיניות פרטיות',
        updated: 'עודכן לאחרונה: 15 ביוני 2026',
        intro: 'Glutty by Mor אוספת מידע הדרוש להפעלת האפליקציה, ניהול חשבון, שמירת מועדפים, תגובות, תמונות מתכונים, דירוגים ורשימות קניות.',
        sections: [
          ['מידע שנאסף', ['פרטי חשבון כמו כתובת אימייל, שם ומזהה משתמש.', 'תוכן משתמשים כמו תגובות, דירוגים, תמונות ודיווחים.', 'פעילות בתוך האפליקציה כגון מועדפים, רשימות קניות ולייקים.']],
          ['שימוש במידע', 'המידע משמש להפעלת האפליקציה, התאמת חוויה אישית, תמיכה, אבטחה, מניעת שימוש לרעה וניהול תוכן קהילתי.'],
          ['שירותים חיצוניים', 'האפליקציה משתמשת ב-Supabase עבור התחברות, מסד נתונים, אחסון ופונקציות שרת. כלי ייבוא מתכונים למנהלים עשוי להשתמש ב-OpenAI דרך פונקציה מאובטחת בצד שרת.'],
          ['מחיקת חשבון', 'משתמשים יכולים למחוק את חשבונם מתוך מסך הפרופיל באפליקציה. מחיקה מסירה את הפרופיל ופעילות אישית הקשורה אליו, למעט מידע שעשוי להידרש מטעמי אבטחה, חוק או מניעת שימוש לרעה.'],
          ['יצירת קשר', 'לשאלות פרטיות ותמיכה: '],
        ],
      },
      en: {
        title: 'Privacy Policy',
        updated: 'Last updated: June 15, 2026',
        intro: 'Glutty by Mor collects the information needed to operate the app, manage accounts, save favorites, support comments, recipe photos, ratings, and shopping lists.',
        sections: [
          ['Data We Collect', ['Account details such as email address, name, and user ID.', 'User content such as comments, ratings, photos, and reports.', 'In-app activity such as favorites, shopping lists, and likes.']],
          ['How We Use Data', 'We use this information to provide app functionality, personalize the experience, offer support, maintain security, prevent abuse, and moderate community content.'],
          ['Third-Party Services', 'The app uses Supabase for authentication, database, storage, and server functions. Admin recipe import tools may use OpenAI through a secure server-side function.'],
          ['Account Deletion', 'Users can delete their account from the Profile screen in the app. Deletion removes the profile and related personal activity, except for information we may need to retain for security, legal, or abuse-prevention reasons.'],
          ['Contact', 'For privacy and support questions: '],
        ],
      },
    },
    support: {
      he: {
        title: 'תמיכה',
        intro: 'צריכים עזרה עם Glutty by Mor? אפשר לפנות אלינו בנושאי התחברות, מחיקת חשבון, תוכן קהילתי, דיווחים, תמונות מתכונים או שאלות כלליות על האפליקציה.',
        sections: [
          ['יצירת קשר', 'אימייל תמיכה: '],
          ['דיווח על תוכן', 'ניתן לדווח מתוך האפליקציה על תגובות, תמונות או תוכן שאינו מתאים. צוות הניהול בודק דיווחים ומטפל בהם בהתאם.'],
          ['מחיקת חשבון', 'מחיקת חשבון זמינה מתוך מסך הפרופיל באפליקציה.'],
        ],
      },
      en: {
        title: 'Support',
        intro: 'Need help with Glutty by Mor? Contact us about sign-in, account deletion, community content, reports, recipe photos, or general app questions.',
        sections: [
          ['Contact', 'Support email: '],
          ['Report Content', 'You can report comments, photos, or inappropriate content from inside the app. The moderation team reviews reports and handles them accordingly.'],
          ['Account Deletion', 'Account deletion is available from the Profile screen in the app.'],
        ],
      },
    },
    terms: {
      he: {
        title: 'תנאי שימוש וקהילה',
        intro: 'Glutty by Mor מיועדת לשיתוף וגילוי מתכונים ללא גלוטן. השימוש באפליקציה כפוף לשמירה על שיח מכבד, תוכן מתאים והתנהלות אחראית.',
        sections: [
          ['תוכן משתמשים', 'משתמשים עשויים להעלות תגובות, דירוגים ותמונות. אין להעלות תוכן פוגעני, מטעה, מפר זכויות, פרסומי או כזה שאינו קשור למתכונים וקהילה.'],
          ['דיווח וחסימה', 'ניתן לדווח על תוכן או משתמשים. מנהלי האפליקציה רשאים להסיר תוכן, לחסום משתמשים או להגביל פעילות במקרה של הפרת הכללים.'],
          ['מידע תזונתי ורגישות', 'המתכונים באפליקציה מיועדים כהשראה ועזרה בבישול. חשוב לבדוק רכיבים, תוויות וסביבת הכנה לפי הרגישות האישית שלכם.'],
          ['יצירת קשר', 'לשאלות: '],
        ],
      },
      en: {
        title: 'Terms and Community Rules',
        intro: 'Glutty by Mor is designed for discovering and sharing gluten-free recipes. Use of the app requires respectful communication, appropriate content, and responsible behavior.',
        sections: [
          ['User Content', 'Users may upload comments, ratings, and photos. Do not upload offensive, misleading, rights-infringing, promotional, or unrelated content.'],
          ['Reporting and Blocking', 'Users can report content or other users. App administrators may remove content, block users, or restrict activity when rules are violated.'],
          ['Nutrition and Sensitivity', 'Recipes in the app are intended as inspiration and cooking support. Always check ingredients, labels, and preparation environments according to your personal sensitivity.'],
          ['Contact', 'For questions: '],
        ],
      },
    },
  };

  function getLanguage() {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = params.get('lang');
    const stored = window.localStorage.getItem('glutty-language');
    const candidate = supportedLanguages.includes(fromUrl) ? fromUrl : stored;
    return supportedLanguages.includes(candidate) ? candidate : defaultLanguage;
  }

  function setText(selector, value, root = document) {
    const el = root.querySelector(selector);
    if (el) el.textContent = value;
  }

  function setMeta(selector, value) {
    const el = document.querySelector(selector);
    if (el) el.setAttribute('content', value);
  }

  function setKicker(value) {
    const kicker = document.querySelector('.kicker');
    if (!kicker) return;
    const icon = kicker.querySelector('svg');
    kicker.textContent = '';
    if (icon) kicker.appendChild(icon);
    kicker.appendChild(document.createTextNode(value));
  }

  function localizeUrl(url, lang) {
    const [base, hash = ''] = url.split('#');
    if (/^(https?:|mailto:)/.test(url)) return url;
    const next = new URL(base || 'index.html', window.location.href);
    next.searchParams.set('lang', lang);
    return `${next.pathname.split('/').pop()}${next.search}${hash ? `#${hash}` : ''}`;
  }

  function updateLinks(lang) {
    document.querySelectorAll('a[href$=".html"], a[href*=".html#"]').forEach((link) => {
      const href = link.getAttribute('href');
      if (href) link.setAttribute('href', localizeUrl(href, lang));
    });
  }

  function setLanguage(lang) {
    const text = copy[lang];
    const isRtl = lang === 'he';
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    window.localStorage.setItem('glutty-language', lang);

    document.title = text.meta.title;
    setMeta('meta[name="description"]', text.meta.description);
    setMeta('meta[property="og:description"]', text.meta.ogDescription);
    setText('.skip-link', text.skip);
    document.querySelector('.brand')?.setAttribute('aria-label', text.brandLabel);
    document.querySelector('.nav')?.setAttribute('aria-label', text.navLabel);
    document.querySelector('.nav-links')?.setAttribute('aria-label', text.navLinksLabel);
    document.querySelector('.language-toggle')?.setAttribute('aria-label', text.languageLabel);

    document.querySelectorAll('[data-lang-button]').forEach((button) => {
      const active = button.getAttribute('data-lang-button') === lang;
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    const navLinks = document.querySelectorAll('.nav-links a');
    text.nav.forEach((item, index) => setText(`.nav-links a:nth-child(${index + 1})`, item));
    if (navLinks[3]) navLinks[3].setAttribute('href', localizeUrl('support.html', lang));
    setText('.nav-cta span', text.navDownload);

    setKicker(text.hero.kicker);
    setText('.hero-lede', text.hero.lede);
    document.querySelector('.hero-actions')?.setAttribute('aria-label', text.hero.actionsLabel);
    setText('.store-button-primary small', text.hero.appStoreSmall);
    setText('.hero-actions .store-button:not(.store-button-primary) small', text.hero.googleSmall);
    document.querySelector('.hero-stats')?.setAttribute('aria-label', text.hero.statsLabel);
    text.hero.stats.forEach(([title, body], index) => {
      setText(`.hero-stats div:nth-child(${index + 1}) dt`, title);
      setText(`.hero-stats div:nth-child(${index + 1}) dd`, body);
    });

    setText('#screens .section-heading .section-label', text.screens.label);
    setText('#screens-title', text.screens.title);
    setText('.screens-copy .section-label', text.screens.sideLabel);
    setText('.screens-copy h3', text.screens.sideTitle);
    setText('.screens-copy p:last-child', text.screens.sideBody);
    text.screens.captions.forEach((caption, index) => setText(`.screen-card:nth-child(${index + 1}) figcaption`, caption));
    text.screens.alts.forEach((alt, index) => {
      const img = document.querySelector(`.screen-card:nth-child(${index + 1}) img`);
      if (img) img.setAttribute('alt', alt);
    });

    setText('#features .section-label', text.features.label);
    setText('#features h2', text.features.title);
    text.features.cards.forEach(([title, body], index) => {
      setText(`.feature-card:nth-child(${index + 1}) h3`, title);
      setText(`.feature-card:nth-child(${index + 1}) p`, body);
    });

    setText('.how-section .section-label', text.how.label);
    setText('#how-title', text.how.title);
    setText('.how-layout > div > p:last-child', text.how.body);
    text.how.steps.forEach(([title, body], index) => {
      setText(`.timeline li:nth-child(${index + 1}) strong`, title);
      setText(`.timeline li:nth-child(${index + 1}) p`, body);
    });

    setText('#trust .section-label', text.trust.label);
    setText('#trust h2', text.trust.title);
    setText('#trust .trust-copy p:last-child', text.trust.body);
    text.trust.links.forEach((label, index) => setText(`.trust-links a:nth-child(${index + 1}) span`, label));

    setText('#final-title', text.final.title);
    setText('.final-content > p', text.final.body);
    setText('.final-cta .store-button-primary small', text.hero.appStoreSmall);
    setText('.final-cta .store-button:not(.store-button-primary) small', text.hero.googleSmall);
    text.footer.forEach((label, index) => setText(`.footer-links a:nth-child(${index + 1})`, label));
    updateLinks(lang);
  }

  function renderLegalPage(lang) {
    const page = document.querySelector('[data-legal-page]');
    if (!page) return;
    const type = page.getAttribute('data-legal-page');
    const content = legalCopy[type]?.[lang];
    if (!content) return;
    const homeLabel = lang === 'he' ? 'חזרה לדף הבית' : 'Back to home';
    const langLabel = lang === 'he' ? 'בחירת שפה' : 'Choose language';
    const sectionHtml = content.sections.map(([title, body]) => {
      const bodyHtml = Array.isArray(body)
        ? `<ul>${body.map((item) => `<li>${item}</li>`).join('')}</ul>`
        : `<p>${body}${title === 'יצירת קשר' || title === 'Contact' ? '<a href="mailto:lielcpc@gmail.com">lielcpc@gmail.com</a>' : ''}</p>`;
      return `<h2>${title}</h2>${bodyHtml}`;
    }).join('');
    page.innerHTML = `
      <article class="legal-card">
        <div class="legal-topbar">
          <a href="${localizeUrl('index.html', lang)}">${homeLabel}</a>
          <div class="language-toggle" role="group" aria-label="${langLabel}">
            <button type="button" data-lang-button="he" aria-pressed="${lang === 'he'}">עברית</button>
            <button type="button" data-lang-button="en" aria-pressed="${lang === 'en'}">EN</button>
          </div>
        </div>
        <h1>${content.title}</h1>
        ${content.updated ? `<p>${content.updated}</p>` : ''}
        <p>${content.intro}</p>
        ${sectionHtml}
      </article>
    `;
    document.title = `${content.title} | Glutty by Mor`;
    document.querySelectorAll('[data-lang-button]').forEach((button) => {
      button.addEventListener('click', () => {
        const nextLang = button.getAttribute('data-lang-button');
        if (!supportedLanguages.includes(nextLang)) return;
        const next = new URL(window.location.href);
        next.searchParams.set('lang', nextLang);
        window.history.replaceState({}, '', next);
        document.documentElement.lang = nextLang;
        document.documentElement.dir = nextLang === 'he' ? 'rtl' : 'ltr';
        window.localStorage.setItem('glutty-language', nextLang);
        renderLegalPage(nextLang);
      });
    });
  }

  const currentLanguage = getLanguage();
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === 'he' ? 'rtl' : 'ltr';
  renderLegalPage(currentLanguage);

  if (!document.querySelector('[data-legal-page]')) {
    setLanguage(currentLanguage);
    document.querySelectorAll('[data-lang-button]').forEach((button) => {
      button.addEventListener('click', () => {
        const nextLang = button.getAttribute('data-lang-button');
        if (!supportedLanguages.includes(nextLang)) return;
        const next = new URL(window.location.href);
        next.searchParams.set('lang', nextLang);
        window.history.replaceState({}, '', next);
        setLanguage(nextLang);
        if (window.ScrollTrigger) ScrollTrigger.refresh();
      });
    });
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const loader = document.querySelector('.site-loader');
  if (!window.gsap || reduceMotion || !document.querySelector('.hero')) {
    if (loader) loader.style.display = 'none';
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  gsap.set('[data-animate="fade-up"]', { autoAlpha: 0, y: 34 });
  gsap.set('[data-animate="scale-in"]', { autoAlpha: 0, y: 26, scale: 0.96 });
  gsap.set('[data-animate="card"]', { autoAlpha: 0, y: 40, rotateX: 6 });
  gsap.set('[data-animate="timeline"]', { autoAlpha: 0, x: currentLanguage === 'he' ? 42 : -42 });
  gsap.set('.hero-shot-main', { y: 32, rotate: -5, scale: 0.98 });
  gsap.set('.hero-shot-alt', { y: 80, rotate: 6, scale: 0.92 });

  const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
  intro
    .to('.loader-brand', { autoAlpha: 1, y: 0, duration: 0.45 })
    .to('.loader-panel', { scaleY: 0, transformOrigin: 'top', duration: 0.82, ease: 'power4.inOut' }, '+=0.12')
    .to(loader, { autoAlpha: 0, duration: 0.25, onComplete: () => loader && (loader.style.display = 'none') }, '-=0.08')
    .from('.site-header', { autoAlpha: 0, y: -22, duration: 0.55 }, '-=0.2')
    .from('#hero-title span', { autoAlpha: 0, yPercent: 110, stagger: 0.1, duration: 0.8 }, '-=0.32')
    .to('[data-hero] [data-animate="fade-up"]', { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.65 }, '-=0.5')
    .to('.mobile-hero-preview', { autoAlpha: 1, y: 0, scale: 1, duration: 0.7 }, '-=0.5')
    .to('.hero-shot-main', { autoAlpha: 1, y: 0, rotate: -3, scale: 1, duration: 0.9 }, '-=0.75')
    .to('.hero-shot-alt', { autoAlpha: 0.85, y: 0, rotate: 4, scale: 1, duration: 0.9 }, '-=0.82');

  gsap.utils.toArray('[data-animate="fade-up"]').forEach((el) => {
    if (el.closest('[data-hero]')) return;
    gsap.to(el, {
      autoAlpha: 1,
      y: 0,
      duration: 0.72,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 82%' },
    });
  });

  gsap.utils.toArray('[data-animate="scale-in"]').forEach((el) => {
    if (el.classList.contains('mobile-hero-preview')) return;
    gsap.to(el, {
      autoAlpha: 1,
      y: 0,
      scale: 1,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 78%' },
    });
  });

  gsap.utils.toArray('[data-animate="card"]').forEach((el, index) => {
    gsap.to(el, {
      autoAlpha: 1,
      y: 0,
      rotateX: 0,
      duration: 0.72,
      delay: (index % 4) * 0.06,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 84%' },
    });
  });

  gsap.utils.toArray('[data-animate="timeline"]').forEach((el, index) => {
    gsap.to(el, {
      autoAlpha: 1,
      x: 0,
      duration: 0.68,
      delay: index * 0.08,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 86%' },
    });
  });

  gsap.to('.ambient-lines span', {
    xPercent: currentLanguage === 'he' ? -18 : 18,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    },
  });

  gsap.to('.hero-shot-main', {
    y: -90,
    rotate: -1,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    },
  });

  gsap.to('.hero-shot-alt', {
    y: -150,
    rotate: 1,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    },
  });

  const screensRow = document.querySelector('[data-screens-row]');
  if (screensRow && window.innerWidth >= 900) {
    const distance = () => Math.min(280, Math.max(0, screensRow.scrollWidth - screensRow.clientWidth + 120));
    gsap.to(screensRow, {
      x: () => currentLanguage === 'he' ? -distance() : distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: '.screens-stage',
        start: 'top 76%',
        end: 'bottom 24%',
        scrub: 0.9,
        invalidateOnRefresh: true,
      },
    });
  }

  document.querySelectorAll('.feature-card, .screen-card, .trust-links a, .store-button').forEach((el) => {
    el.addEventListener('pointermove', (event) => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
      el.style.setProperty('--my', `${event.clientY - rect.top}px`);
    });
  });
})();
