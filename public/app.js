(function () {
  const html = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const langSelect = document.getElementById('langSelect');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  const toastEl = document.getElementById('toast');

  // 1. Theme Persistence
  const savedTheme = localStorage.getItem('mm_theme');
  if (savedTheme === 'dark' || savedTheme === 'light') {
    html.setAttribute('data-theme', savedTheme);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    html.setAttribute('data-theme', 'dark');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', next);
      localStorage.setItem('mm_theme', next);
    });
  }

  // 2. Mobile Navigation
  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const expanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      mobileMenuBtn.setAttribute('aria-expanded', String(!expanded));
      mobileNav.hidden = expanded;
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.hidden = true;
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Bilingual Role Lens Data (EN & HR)
  const roleContent = {
    en: {
      all: {
        eyebrow: 'End-to-End Product Professional',
        heading: 'Equally at home shaping strategy with leadership and shipping the next sprint',
        description:
          'With 15 years in tech (10+ in Product Management) across startups, scale-ups, and enterprises, I bring full end-to-end product ownership — from ideation and discovery to scaling teams and shipping reliably.',
        highlights: [
          '<strong>End-to-End Ownership:</strong> Connecting business strategy with product execution.',
          '<strong>Scaling People &amp; Squads:</strong> Grew a product org from 2 up to 4 PMs, a Scrum Master, and a QA Lead, and scaled Torneo from 5–6 people to 2 cross-functional squads (~20 people at peak).',
          '<strong>Bias to Action &amp; Closing Loops:</strong> Proactively aligning and following through across Engineering, QA, DevOps, Security, Compliance, Legal, and HR — surfacing blockers early and resolving loose ends so nothing stalls.',
          '<strong>Enterprise Scale &amp; Compliance:</strong> Led banking products serving 20M+ users across 4 continents; fluent in GDPR, EU AI Act, and NIST standards.',
          '<strong>Hands-On AI Workflows:</strong> Experienced in utilizing Claude, GitHub Copilot, Microsoft Copilot, Antigravity, and Linear integrations to accelerate product discovery and delivery.'
        ]
      },
      director: {
        eyebrow: 'Product Director / Group PM Lens',
        heading: 'Scaling product organizations, people, and processes through growth and pivots',
        description:
          'Experienced partnering directly with CPOs and Boards on product strategy while managing Product Managers, Scrum Masters, and QA leads — and scaling teams as startups and scale-ups grow.',
        highlights: [
          '<strong>People Leadership &amp; Org-Wide Mentoring:</strong> Direct management of Product Managers, a Scrum Master, and a QA Team Lead — paired with active mentoring across the organization since 2016 whenever needed: coaching engineers on presentations, executive/client communication, and assertive speaking, guiding project and account delivery, and helping fellow PMs sharpen their product craft.',
          '<strong>Multi-Squad Scaling:</strong> Scaled Torneo at Sofascore from 5–6 people to 10 and launched a 2nd squad (~20 people at peak) — leading both squads directly until the mentored 2nd PM took independent ownership.',
          '<strong>Executive &amp; Board Alignment:</strong> Regular reporting to CPO, executive teams, and Boards on vision, roadmap, and business outcomes.',
          '<strong>Pragmatic AI Adoption:</strong> Introducing AI across discovery and delivery where it creates real leverage, keeping human judgment central.'
        ]
      },
      pm: {
        eyebrow: 'Product Manager / Staff PM Lens',
        heading: 'Connecting real users, business models, and engineering execution end-to-end',
        description:
          'Proven ownership across B2C scale-ups (Sofascore/Torneo), enterprise B2B (banking security, computer vision, telecom), and 0 → 1 product creation (App Protector SDK & Silea).',
        highlights: [
          '<strong>Full-Lifecycle Craft:</strong> Led flagship banking auth (20M+ users, 100+ banks), built App Protector SDK from scratch with engineering, and created Silea 0 → 1.',
          '<strong>Customer &amp; Market Closeness:</strong> User interviews, enterprise workshops, commercial PoCs (Scania test track), and 100+ C-level conference talks.',
          '<strong>Compliance &amp; Commercial Fluency:</strong> Product P&amp;L, pricing, plus hands-on GDPR, EU AI Act / Cloud Act, and NIST standards literacy.',
          '<strong>Practical AI Leverage:</strong> Claude + Linear requirement pipelines, Copilot, and Antigravity for PRDs, analysis, QA/UAT, and execution.'
        ]
      },
      po: {
        eyebrow: 'Product Owner / Senior PO Lens',
        heading: 'Hands-on backlog clarity, calm agile cadence, and reliable production delivery',
        description:
          'Deep experience owning entire product ecosystems end-to-end — leading complex rewrites, keeping multidisciplinary squads unblocked, and mentoring product colleagues.',
        highlights: [
          '<strong>Full Ecosystem Ownership:</strong> Led squads across Design, UX, Backend, Mobile (Flutter/iOS/Android), Web, and QA.',
          '<strong>Zero-Dogma Agile:</strong> Fluent in Scrum and Kanban using Linear, Jira, YouTrack, and GitLab — adapted to the team, not rigid theater.',
          '<strong>Product &amp; Org-Wide Mentorship:</strong> Mentoring product colleagues from 2017 onwards across client approach, discovery, execution, and product management practices — alongside coaching engineers on presentations and assertive executive/client communication since 2016.',
          '<strong>Shipping Under Ambiguity:</strong> Comfortable stepping in to fill gaps, close loops across departments, and push priority work to production.'
        ]
      }
    },
    hr: {
      all: {
        eyebrow: 'End-to-End Product profesionalac',
        heading: 'Jednako siguran u oblikovanju strategije s vodstvom i isporuci idućeg sprinta',
        description:
          'S 15 godina u tehnologiji (10+ u Product Managementu) u startupima, scale-upima i enterprise sustavima donosim potpunu end-to-end odgovornost — od ideacije i discoveryja do skaliranja timova i pouzdane isporuke.',
        highlights: [
          '<strong>End-to-End odgovornost:</strong> Povezivanje poslovne strategije s product isporukom.',
          '<strong>Skaliranje ljudi i timova:</strong> Razvio product organizaciju s 2 na 4 PM-a, Scrum Mastera i QA Leada te skalirao Torneo s 5–6 ljudi na 2 cross-functional tima (~20 ljudi na vrhuncu).',
          '<strong>Proaktivnost i dovršavanje započetog:</strong> Aktivno usklađivanje i praćenje napretka kroz Engineering, QA, DevOps, Security, Compliance, Legal i HR — rano rješavanje prepreka kako ništa ne bi stajalo na mjestu.',
          '<strong>Enterprise razina i regulativa:</strong> Vodio bankarske proizvode za 20M+ korisnika na 4 kontinenta; praktična pismenost u GDPR-u, EU AI Actu i NIST standardima.',
          '<strong>Praktični AI tokovi rada:</strong> Iskustvo u primjeni alata Claude, GitHub Copilot, Microsoft Copilot, Antigravity i Linear integracija za ubrzanje product discoveryja i isporuke.'
        ]
      },
      director: {
        eyebrow: 'Product Director / Group PM pogled',
        heading: 'Skaliranje product organizacija, ljudi i procesa kroz rast i promjene smjera',
        description:
          'Iskustvo izravne suradnje s CPO-om i Upravama na strategiji proizvoda uz vođenje Product Managera, Scrum Mastera i QA voditelja — te skaliranje timova kroz faze rasta.',
        highlights: [
          '<strong>Vođenje ljudi i mentoriranje kroz organizaciju:</strong> Izravno vođenje Product Managera, Scrum Mastera i QA Team Leada — uz aktivno mentoriranje članova organizacije od 2016. gdje i kada je potrebno: od rada s inženjerima na prezentacijama, asertivnoj komunikaciji i nastupima pred klijentima i direktorima, preko projektnog i account managementa, do unaprjeđenja product vještina kolega.',
          '<strong>Skaliranje više timova:</strong> Skalirao Torneo u Sofascoreu s 5–6 na 10 ljudi i pokrenuo 2. tim (~20 ljudi na vrhuncu) — vodeći oba tima dok mentorirani 2. PM nije preuzeo samostalno vođenje.',
          '<strong>Suradnja s Upravom i vodstvom:</strong> Redovito izvještavanje prema CPO-u, izvršnom vodstvu i Upravi o viziji, roadmapu i poslovnim rezultatima.',
          '<strong>Pragmatična primjena AI-a:</strong> Uvođenje AI-a u discovery i isporuku tamo gdje donosi stvarnu vrijednost, držeći ljudsku prosudbu u središtu.'
        ]
      },
      pm: {
        eyebrow: 'Product Manager / Staff PM pogled',
        heading: 'Povezivanje stvarnih korisnika, poslovnih modela i inženjerske isporuke end-to-end',
        description:
          'Dokazana odgovornost u B2C scale-upima (Sofascore/Torneo), enterprise B2B okruženjima (bankarska sigurnost, computer vision, telekomi) i 0 → 1 razvoju proizvoda (App Protector SDK i Silea).',
        highlights: [
          '<strong>Cijeli životni ciklus:</strong> Vodio ključnu bankarsku autentifikaciju (20M+ korisnika, 100+ banaka), s timom od nule izgradio App Protector SDK te samostalno stvorio Sileu 0 → 1.',
          '<strong>Bliskost korisnicima i tržištu:</strong> Razgovori s korisnicima, enterprise radionice, komercijalni PoC-ovi (Scanijina testna staza) i predavanja pred 100+ C-level lidera.',
          '<strong>Regulativa i komercijala:</strong> P&amp;L proizvoda, cjenovni modeli te praktično poznavanje GDPR-a, EU AI Act / Cloud Act dokumentacije i NIST standarda.',
          '<strong>Praktična primjena AI-a:</strong> Claude + Linear tok zahtjeva, Copilot i Antigravity za PRD-ove, analize, QA/UAT i isporuku.'
        ]
      },
      po: {
        eyebrow: 'Product Owner / Senior PO pogled',
        heading: 'Jasan backlog, miran agilni ritam i pouzdana isporuka u produkciju',
        description:
          'Duboko iskustvo vođenja cijelih product ekosustava end-to-end — od složenih tehničkih redizajna i otklanjanja prepreka za timove do mentoriranja kolega.',
        highlights: [
          '<strong>Odgovornost za cijeli ekosustav:</strong> Vođenje multidisciplinarnih timova (Design, UX, Backend, Mobile Flutter/iOS/Android, Web, QA).',
          '<strong>Agilnost bez dogme:</strong> Scrum i Kanban u alatima Linear, Jira, YouTrack i GitLab — prilagođeno ljudima i fazi tima.',
          '<strong>Mentorstvo u productu i organizaciji:</strong> Mentoriranje kolega u productu od 2017. nadalje kroz pristup klijentima, discovery, isporuku i product management prakse — uz podršku inženjerima u prezentacijama i asertivnoj komunikaciji prema klijentima i vodstvu od 2016.',
          '<strong>Isporuka u neizvjesnosti:</strong> Spremnost uskočiti gdje treba, povezati odjele i dovršiti započeto te dovesti prioritetni posao do produkcije.'
        ]
      }
    }
  };

  let currentLang = 'en';
  let currentRole = 'all';

  // Store original English strings for lossless EN <-> HR toggling
  const originalText = new Map();
  const originalHtml = new Map();
  const originalTitle = document.title;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    originalText.set(el, el.textContent);
  });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    originalHtml.set(el, el.innerHTML);
  });

  const lensTabs = document.querySelectorAll('.lens-tab');
  const lensEyebrow = document.getElementById('lensEyebrow');
  const lensHeading = document.getElementById('lensHeading');
  const lensDescription = document.getElementById('lensDescription');
  const lensHighlights = document.getElementById('lensHighlights');

  function applyRoleLens(roleKey, updateUrl) {
    const langSet = roleContent[currentLang] || roleContent.en;
    const key = langSet[roleKey] ? roleKey : 'all';
    currentRole = key;
    const data = langSet[key];

    lensTabs.forEach((tab) => {
      const isMatch = tab.dataset.role === key;
      tab.classList.toggle('active', isMatch);
      tab.setAttribute('aria-selected', String(isMatch));
    });

    if (lensEyebrow) lensEyebrow.textContent = data.eyebrow;
    if (lensHeading) lensHeading.textContent = data.heading;
    if (lensDescription) lensDescription.textContent = data.description;
    if (lensHighlights) {
      lensHighlights.innerHTML = data.highlights.map((item) => `<li>${item}</li>`).join('');
    }

    if (updateUrl && window.history && window.history.replaceState) {
      const url = new URL(window.location.href);
      if (key === 'all') {
        url.searchParams.delete('role');
      } else {
        url.searchParams.set('role', key);
      }
      window.history.replaceState({}, '', url.toString());
    }
  }

  lensTabs.forEach((tab) => {
    tab.addEventListener('click', () => applyRoleLens(tab.dataset.role, true));
  });

  // 4. Experience Accordion
  const expCards = document.querySelectorAll('.exp-card');
  const toggleAllBtn = document.getElementById('toggleAllExp');

  function labelFor(open) {
    if (currentLang === 'hr') return open ? 'Sakrijte' : 'Detalji';
    return open ? 'Hide' : 'Details';
  }

  function setCardOpen(card, open) {
    card.classList.toggle('is-open', open);
    const btn = card.querySelector('.exp-toggle');
    if (btn) {
      btn.setAttribute('aria-expanded', String(open));
      btn.querySelector('span').textContent = labelFor(open);
    }
  }

  function syncToggleAllLabel() {
    if (!toggleAllBtn) return;
    const allOpen = Array.from(expCards).every((c) => c.classList.contains('is-open'));
    if (currentLang === 'hr') {
      toggleAllBtn.textContent = allOpen ? 'Sakrijte sve detalje' : 'Prikažite sve detalje';
    } else {
      toggleAllBtn.textContent = allOpen ? 'Collapse All Details' : 'Expand All Details';
    }
  }

  expCards.forEach((card) => {
    const btn = card.querySelector('.exp-toggle');
    if (btn) {
      btn.addEventListener('click', () => {
        const isOpen = card.classList.contains('is-open');
        setCardOpen(card, !isOpen);
        syncToggleAllLabel();
      });
    }
  });

  if (toggleAllBtn) {
    toggleAllBtn.addEventListener('click', () => {
      const allOpen = Array.from(expCards).every((c) => c.classList.contains('is-open'));
      expCards.forEach((card) => setCardOpen(card, !allOpen));
      syncToggleAllLabel();
    });
  }

  // 4b. Expandable Product Cards (work.html)
  const prodCards = document.querySelectorAll('.product-card-expandable');
  const toggleAllProdBtn = document.getElementById('toggleAllProd');

  function prodLabelFor(open) {
    if (currentLang === 'hr') return open ? 'Prikažite manje ▴' : 'Prikažite više ▾';
    return open ? 'Show Less ▴' : 'Read More ▾';
  }

  function setProdOpen(card, open) {
    card.classList.toggle('is-open', open);
    const btn = card.querySelector('.product-more-btn');
    if (btn) {
      btn.setAttribute('aria-expanded', String(open));
      btn.querySelector('span').textContent = prodLabelFor(open);
    }
  }

  function syncToggleAllProdLabel() {
    if (!toggleAllProdBtn) return;
    const allOpen = Array.from(prodCards).every((c) => c.classList.contains('is-open'));
    if (currentLang === 'hr') {
      toggleAllProdBtn.textContent = allOpen ? 'Sakrijte sve proizvode' : 'Prikažite sve proizvode';
    } else {
      toggleAllProdBtn.textContent = allOpen ? 'Collapse All Products' : 'Expand All Products';
    }
  }

  prodCards.forEach((card) => {
    const btn = card.querySelector('.product-more-btn');
    if (btn) {
      btn.addEventListener('click', () => {
        const isOpen = card.classList.contains('is-open');
        setProdOpen(card, !isOpen);
        syncToggleAllProdLabel();
      });
    }
  });

  if (toggleAllProdBtn) {
    toggleAllProdBtn.addEventListener('click', () => {
      const allOpen = Array.from(prodCards).every((c) => c.classList.contains('is-open'));
      prodCards.forEach((card) => setProdOpen(card, !allOpen));
      syncToggleAllProdLabel();
    });
  }

  // 5. Language Switcher (EN / HR)
  function applyLanguage(lang, updateUrl) {
    const target = lang === 'hr' ? 'hr' : 'en';
    currentLang = target;
    html.setAttribute('lang', target);
    localStorage.setItem('mm_lang', target);
    if (langSelect) langSelect.value = target;

    const dict = (window.MM_I18N && window.MM_I18N[target]) || null;

    if (target === 'hr' && dict) {
      const pageMap = {
        home: 'meta.homeTitle',
        work: 'meta.workTitle',
        silea: 'meta.sileaTitle',
        resources: 'meta.resourcesTitle'
      };
      const pageKey = pageMap[document.body.dataset.page] || 'meta.homeTitle';
      if (dict[pageKey]) document.title = dict[pageKey];

      originalText.forEach((orig, el) => {
        const key = el.getAttribute('data-i18n');
        el.textContent = dict[key] !== undefined ? dict[key] : orig;
      });
      originalHtml.forEach((orig, el) => {
        const key = el.getAttribute('data-i18n-html');
        el.innerHTML = dict[key] !== undefined ? dict[key] : orig;
      });
    } else {
      document.title = originalTitle;
      originalText.forEach((orig, el) => {
        el.textContent = orig;
      });
      originalHtml.forEach((orig, el) => {
        el.innerHTML = orig;
      });
    }

    // Refresh dynamic components in the active language
    applyRoleLens(currentRole, false);
    expCards.forEach((card) => {
      const btn = card.querySelector('.exp-toggle');
      if (btn) btn.querySelector('span').textContent = labelFor(card.classList.contains('is-open'));
    });
    syncToggleAllLabel();
    prodCards.forEach((card) => {
      const btn = card.querySelector('.product-more-btn');
      if (btn) btn.querySelector('span').textContent = prodLabelFor(card.classList.contains('is-open'));
    });
    syncToggleAllProdLabel();

    if (updateUrl && window.history && window.history.replaceState) {
      const url = new URL(window.location.href);
      if (target === 'en') {
        url.searchParams.delete('lang');
      } else {
        url.searchParams.set('lang', 'hr');
      }
      window.history.replaceState({}, '', url.toString());
    }
  }

  if (langSelect) {
    langSelect.addEventListener('change', () => applyLanguage(langSelect.value, true));
  }

  // Initialize role & language from URL or localStorage
  const params = new URLSearchParams(window.location.search);
  const initialRole = params.get('role');
  if (initialRole && roleContent.en[initialRole.toLowerCase()]) {
    currentRole = initialRole.toLowerCase();
  }

  const urlLang = params.get('lang');
  const savedLang = localStorage.getItem('mm_lang');
  const initialLang =
    urlLang === 'hr' || urlLang === 'en'
      ? urlLang
      : savedLang === 'hr' || savedLang === 'en'
        ? savedLang
        : 'en';

  applyLanguage(initialLang, false);

  // 6. Sticky Right-Side Contact Popover
  const stickyBtn = document.getElementById('stickyContactBtn');
  const stickyPopover = document.getElementById('stickyContactPopover');

  if (stickyBtn && stickyPopover) {
    stickyBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = stickyPopover.hidden;
      stickyPopover.hidden = !willOpen;
      stickyBtn.setAttribute('aria-expanded', String(willOpen));
    });

    document.addEventListener('click', (e) => {
      if (!stickyPopover.hidden && !stickyPopover.contains(e.target) && e.target !== stickyBtn) {
        stickyPopover.hidden = true;
        stickyBtn.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !stickyPopover.hidden) {
        stickyPopover.hidden = true;
        stickyBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // 7. Copy Email + Toast
  let toastTimer;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  }

  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.dataset.copyEmail || 'mmaricm@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        showToast(currentLang === 'hr' ? `Kopirano: ${email}` : `Copied ${email} to clipboard`);
      } catch {
        showToast(`Email: ${email}`);
      }
    });
  });

  // 8. Dynamic Year
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 9. Instant snap for cross-page hash navigation (e.g., index.html#silea-project)
  if (window.location.hash) {
    const targetEl = document.querySelector(window.location.hash);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  }
})();
