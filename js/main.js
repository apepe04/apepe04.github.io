const VALID_LANGS = ['it', 'en'];
const EMAIL = 'anthonypepe2004@outlook.com';
const REPO_COUNT_ENDPOINT = 'https://api.github.com/users/apepe04';

let currentLang = 'it';
let activeTrack = 'all';
let searchQuery = '';
let revealObserver = null;
let filterTimer = null;
let searchTimer = null;
let toastTimer = null;
let lastArchTrigger = null;

const translations = {
  it: {
    page_title: 'Antonio Pepe · Ingegnere Informatico',
    page_description:
      'Antonio Pepe, ingegnere informatico e studente magistrale in AI & Data Engineering all’Università di Pisa. Sistemi in produzione, automazioni AI e applicazioni web.',
    skip_link: 'Vai al contenuto',
    nav_projects: 'Progetti',
    nav_experience: 'Esperienze',
    nav_education: 'Formazione',
    nav_skills: 'Competenze',
    nav_contact: 'Contatti',
    nav_label: 'Navigazione principale',
    menu_label: 'Menu',
    lang_label: 'Lingua',

    hero_role: 'Ingegnere Informatico · AI & Data Engineering all’Università di Pisa',
    hero_summary:
      'Progetto e metto in produzione software per l’industria: gestionali, automazioni AI e servizi web.',
    btn_contact: 'Contattami',
    hero_repos_label: 'GitHub',
    hero_socials_label: 'Link rapidi',
    tech_label: 'Tecnologie principali',

    projects_title: 'Progetti',
    projects_intro:
      'Sistemi in produzione, ricerca applicata e progetti open source. Ogni scheda apre il codice o lo schema di architettura.',
    filter_group: 'Filtra i progetti',
    filter_all: 'Tutti',
    filter_production: 'Produzione',
    filter_ai: 'AI & Dati',
    filter_systems: 'Sistemi',
    search_placeholder: 'Cerca progetto…',
    search_aria: 'Cerca progetto',
    no_projects_found: 'Nessun progetto trovato.',

    track_production: 'Produzione',
    track_ai: 'AI & Dati',
    track_systems: 'Sistemi',
    private_label: 'Privato',
    btn_repo: 'Apri repository',
    btn_live_site: 'Sito live',
    btn_architecture: 'Architettura',

    proj_petruzzi_title: 'PetruzziManager',
    proj_petruzzi_desc:
      'Gestionale e portale B2B per Caseificio Petruzzi. Gli ordini arrivano da WhatsApp ed email, un parser LLM li trasforma in righe d’ordine, le dashboard di produzione si aggiornano via SSE e i dati restano allineati con l’ERP Passepartout Mexal.',
    proj_noji_title: 'NoJI',
    proj_noji_desc:
      'Piattaforma di recruiting con un’unica API di candidatura e tre database specializzati: MongoDB per profili e CV, Neo4j per il grafo di competenze e candidati, Redis per sessioni e cache delle query.',
    proj_http3_title: 'HTTP/3 su IoT',
    proj_http3_desc:
      'Tesi triennale: misura del consumo energetico di HTTP/3 (Quiche, OpenSSL, Ngtcp2) su Raspberry Pi 3B+ con Otii Arc e analisi in Python.',
    proj_gpai_title: 'General Purpose AI',
    proj_gpai_desc:
      'Web app in JavaScript che usa un modello AI per trovare servizi e soluzioni pratiche ai problemi di casa: dal termosifone rotto a chi chiamare.',
    proj_heartmusic_desc:
      'App Android che legge battito cardiaco (Wear OS) e segnale EEG per suggerire playlist. Stack: Kotlin, Jetpack Compose, Flask, PostgreSQL, Docker.',
    proj_smarthealth_desc:
      'Monitoraggio remoto di battito e saturazione O₂ con sensori Contiki-NG via CoAP, backend Python su MySQL e interfaccia Tkinter.',
    proj_meetingme_desc:
      'Sito vetrina e presentazione commerciale di MeetingMe, hub per standup Scrum che gira interamente in LAN: architettura air-gapped, WebRTC P2P e pagine prezzi.',

    alt_portrait: 'Ritratto di Antonio Pepe',
    alt_rpi: 'Scheda Raspberry Pi Model B+ vista dall’alto',
    alt_scope: 'Segnali su schermo di oscilloscopio Tektronix',
    alt_board: 'Scheda microcontrollore embedded vista dall’alto',
    alt_basilicata: 'Colline della Basilicata',

    exp_title: 'Esperienze',
    exp_intro:
      'Software gestionale in produzione e cinque stagioni di servizio certificato in Basilicata.',
    exp_plate_caption:
      'Paterno di Lucania e Val d’Agri, Basilicata · territorio in cui si sono svolti entrambi gli incarichi.',
    exp_dev_job: 'Gestionale Caseificio Petruzzi',
    exp_dev_period: 'Piattaforma full-stack & B2B',
    exp_dev_desc:
      'Piattaforma gestionale full-stack e portale clienti B2B (caseificiopetruzzi.com) con acquisizione automatica degli ordini da WhatsApp AI (parsing LLM) ed email. Include dashboard operative per produzione e confezionamento, direzione e autisti, aggiornamenti in tempo reale via SSE e sincronizzazione cloud bidirezionale con Passepartout Mexal ERP.',
    exp_life_job: 'Bagnino BLS-AED',
    exp_life_period: 'Estati 2021–2025',
    exp_life_desc:
      'Sorveglianza e sicurezza in piscina con brevetto della Società Nazionale di Salvamento e abilitazione alla rianimazione cardiopolmonare BLS-AED.',
    tag_sns: 'Società Nazionale di Salvamento',

    edu_title: 'Formazione e titoli',
    edu_intro:
      'Studi ingegneristici all’Università di Pisa, competenze linguistiche e attestati tecnici.',
    edu_group_academic: 'Percorso accademico',
    edu_master_title: 'Laurea Magistrale in AI & Data Engineering',
    edu_master_sub: 'Università di Pisa (AIDE) · Machine learning, Big Data e sistemi distribuiti',
    edu_master_date: '2026–oggi',
    edu_bach_title: 'Laurea Triennale in Ingegneria Informatica (L\u20118)',
    edu_bach_sub:
      'Università di Pisa · Tesi sul consumo energetico di HTTP/3 su Raspberry Pi 3B+',
    edu_hs_title: 'Diploma di Liceo Scientifico · Scienze Applicate',
    edu_hs_sub:
      'I.I.S. G. Peano, Marsiconuovo (PZ) · Sito web per questionari di orientamento',
    edu_group_creds: 'Lingue e attestati',
    lang_it_name: 'Italiano',
    lang_it_note: 'Madrelingua in ambito accademico e professionale',
    lang_it_tag: 'Nativo',
    lang_en_name: 'Inglese B2',
    lang_en_note: 'Certificazione Cambridge Assessment English e idoneità Università di Pisa',
    cert_eipass: 'European Informatics Passport · Competenze informatiche',
    cert_samsung: 'Percorso PCTO su progettazione e sviluppo di app mobile',
    cert_eni: 'Corporate University · Dinamiche d’impresa e settore energetico',
    cert_game_title: 'Gamification e Algoritmi',
    cert_game_desc: 'Progetti PON su pensiero computazionale e progettazione algoritmica',

    skills_title: 'Competenze',
    skills_intro:
      'Linguaggi, database, framework e strumenti utilizzati in produzione e nei progetti universitari.',
    skill_prog: 'Linguaggi',
    skill_ai_web: 'AI, Backend & Web',
    skill_db: 'Database',
    skill_infra: 'Infrastruttura & Strumenti',

    contact_title: 'Contatti',
    contact_intro:
      'Disponibile per collaborazioni tecniche, progetti software e opportunità in ambito AI e Data Engineering.',
    btn_copy_email: 'Copia email',
    btn_call: 'Telefono',
    toast_copied: 'Copiata',
    social_label: 'Profili',
    credits_label: 'Foto',
    footer_copy:
      '© 2026 Antonio Pepe · Paterno di Lucania (PZ) e Pisa. Autorizzo il trattamento dei dati personali ai sensi del D.Lgs. 196/2003 e GDPR 2016/679.',

    arch_close: 'Chiudi',
    arch_petruzzi_lede:
      'Come un ordine che arriva su WhatsApp diventa una riga di produzione, senza passare da un foglio di calcolo.',
    arch_noji_lede:
      'Profili, CV e competenze hanno forme diverse. Tre database se ne occupano, l’API resta una sola.',
    arch_http3_lede:
      'La catena di misura della tesi: carico HTTP/3 sul Raspberry Pi, consumo elettrico letto dall’Otii Arc.',
    arch_private_note:
      'Codice e dati restano privati; lo schema mostra i componenti principali.',
    arch_thesis_note: 'Tesi di laurea triennale. Il codice è pubblico su GitHub.',

    arch_petruzzi_svg_title: 'Schema di architettura di PetruzziManager',
    arch_petruzzi_n1: 'Ordini in ingresso',
    arch_petruzzi_n1s: 'WhatsApp · Email',
    arch_petruzzi_n2: 'Parser ordini',
    arch_petruzzi_n2s: 'FastAPI · LLM',
    arch_petruzzi_n3: 'Dati e dashboard',
    arch_petruzzi_n3s: 'SQLite (WAL) · SSE in tempo reale',
    arch_petruzzi_n4: 'Sincronizzazione bidirezionale',
    arch_petruzzi_n4s: 'Portale B2B · ERP Passepartout Mexal',

    arch_noji_svg_title: 'Schema di architettura di NoJI',
    arch_noji_n1: 'API candidature',
    arch_noji_n1s: 'FastAPI · REST',
    arch_noji_g: 'Livello dati poliglotta',
    arch_noji_m: 'Profili e CV',
    arch_noji_n: 'Competenze e candidati',
    arch_noji_r: 'Sessioni e cache delle query',

    arch_http3_svg_title: 'Schema di architettura del benchmark HTTP/3',
    arch_http3_n1: 'Generatore di carico',
    arch_http3_n1s: 'Python · richieste HTTP/3',
    arch_http3_n2s: 'OpenSSL · Quiche · ngtcp2',
    arch_http3_n3s: 'Profilazione hardware dei consumi'
  },
  en: {
    page_title: 'Antonio Pepe · Computer Engineer',
    page_description:
      'Antonio Pepe, computer engineer and MSc student in AI & Data Engineering at the University of Pisa. Production systems, AI automation and web applications.',
    skip_link: 'Skip to content',
    nav_projects: 'Projects',
    nav_experience: 'Experience',
    nav_education: 'Education',
    nav_skills: 'Skills',
    nav_contact: 'Contact',
    nav_label: 'Main navigation',
    menu_label: 'Menu',
    lang_label: 'Language',

    hero_role: 'Computer Engineer · M.Sc. in AI & Data Engineering at the University of Pisa',
    hero_summary:
      'I design and ship software for industry: management platforms, AI automation and web services.',
    btn_contact: 'Contact me',
    hero_repos_label: 'GitHub',
    hero_socials_label: 'Quick links',
    tech_label: 'Main technologies',

    projects_title: 'Projects',
    projects_intro:
      'Production systems, applied research and open-source projects. Each card opens the code or the architecture diagram.',
    filter_group: 'Filter projects',
    filter_all: 'All',
    filter_production: 'Production',
    filter_ai: 'AI & Data',
    filter_systems: 'Systems',
    search_placeholder: 'Search projects…',
    search_aria: 'Search projects',
    no_projects_found: 'No projects found.',

    track_production: 'Production',
    track_ai: 'AI & Data',
    track_systems: 'Systems',
    private_label: 'Private',
    btn_repo: 'Open repository',
    btn_live_site: 'Live site',
    btn_architecture: 'Architecture',

    proj_petruzzi_title: 'PetruzziManager',
    proj_petruzzi_desc:
      'Management platform and B2B portal for Caseificio Petruzzi. Orders arrive from WhatsApp and email, an LLM parser turns them into order lines, production dashboards update over SSE, and data stays in sync with the Passepartout Mexal ERP.',
    proj_noji_title: 'NoJI',
    proj_noji_desc:
      'Recruiting platform with a single application API and three specialised databases: MongoDB for profiles and resumes, Neo4j for the skill and candidate graph, Redis for sessions and query caching.',
    proj_http3_title: 'HTTP/3 on IoT',
    proj_http3_desc:
      "Bachelor's thesis: energy consumption benchmarks of HTTP/3 (Quiche, OpenSSL, Ngtcp2) on Raspberry Pi 3B+ using Otii Arc and Python analysis.",
    proj_gpai_title: 'General Purpose AI',
    proj_gpai_desc:
      'JavaScript web app that uses an AI model to turn household problems into practical services and fixes: from a broken radiator to who to call.',
    proj_heartmusic_desc:
      'Android app reading heart rate (Wear OS) and EEG signals to recommend playlists. Stack: Kotlin, Jetpack Compose, Flask, PostgreSQL, Docker.',
    proj_smarthealth_desc:
      'Remote heart rate and O₂ monitoring using Contiki-NG sensors over CoAP, a Python and MySQL backend, and a Tkinter monitor.',
    proj_meetingme_desc:
      'Marketing site for MeetingMe, a Scrum standup hub that runs entirely on the local network: air-gapped architecture, peer-to-peer WebRTC and pricing pages.',

    alt_portrait: 'Portrait of Antonio Pepe',
    alt_rpi: 'Top view of a Raspberry Pi Model B+ circuit board',
    alt_scope: 'Triangle and square wave signals on a Tektronix oscilloscope screen',
    alt_board: 'Overhead view of an embedded microcontroller board',
    alt_basilicata: 'Hills of Basilicata',

    exp_title: 'Experience',
    exp_intro:
      'Production management software and five summer seasons of certified service in Basilicata.',
    exp_plate_caption:
      'Paterno di Lucania and Val d’Agri, Basilicata · where both work roles took place.',
    exp_dev_job: 'Caseificio Petruzzi Management Platform',
    exp_dev_period: 'Full-stack platform & B2B',
    exp_dev_desc:
      'Full-stack management platform and B2B customer portal (caseificiopetruzzi.com) with automated order intake via WhatsApp AI (LLM parsing) and email. Features dedicated operational dashboards for production and packaging, management, and delivery drivers, real-time SSE updates, and bidirectional cloud sync with Passepartout Mexal ERP.',
    exp_life_job: 'BLS-AED lifeguard',
    exp_life_period: 'Summers 2021–2025',
    exp_life_desc:
      'Pool supervision and emergency readiness certified by the Italian National Lifesaving Society with BLS-AED resuscitation qualification.',
    tag_sns: 'Italian National Lifesaving Society',

    edu_title: 'Education & credentials',
    edu_intro:
      'Engineering degrees at the University of Pisa, language proficiency, and technical certificates.',
    edu_group_academic: 'Academic degrees',
    edu_master_title: 'M.Sc. in AI & Data Engineering',
    edu_master_sub:
      'University of Pisa (AIDE) · Machine learning, Big Data, and distributed systems',
    edu_master_date: '2026–present',
    edu_bach_title: 'B.Sc. in Computer Engineering (L\u20118)',
    edu_bach_sub:
      'University of Pisa · Thesis on HTTP/3 power consumption on Raspberry Pi 3B+',
    edu_hs_title: 'High School Diploma · Applied Sciences',
    edu_hs_sub:
      'I.I.S. G. Peano, Marsiconuovo (PZ) · Web application for student orientation surveys',
    edu_group_creds: 'Languages & certificates',
    lang_it_name: 'Italian',
    lang_it_note: 'Native fluency in academic and professional settings',
    lang_it_tag: 'Native',
    lang_en_name: 'English B2',
    lang_en_note:
      'Cambridge Assessment English certificate and University of Pisa qualification',
    cert_eipass: 'European Informatics Passport · Core IT skills certificate',
    cert_samsung: 'Mobile application design and development training program',
    cert_eni: 'Corporate University · Business operations and energy sector program',
    cert_game_title: 'Gamification & Algorithms',
    cert_game_desc: 'Computational thinking and algorithmic design workshops',

    skills_title: 'Skills',
    skills_intro:
      'Languages, databases, frameworks, and tools used in production and university projects.',
    skill_prog: 'Languages',
    skill_ai_web: 'AI, Backend & Web',
    skill_db: 'Databases',
    skill_infra: 'Infrastructure & Tools',

    contact_title: 'Contact',
    contact_intro:
      'Available for technical collaborations, software projects, and AI or Data Engineering roles.',
    btn_copy_email: 'Copy email',
    btn_call: 'Phone',
    toast_copied: 'Copied',
    social_label: 'Profiles',
    credits_label: 'Photos',
    footer_copy:
      '© 2026 Antonio Pepe · Paterno di Lucania (PZ) and Pisa, Italy. Personal data processing authorized under Legislative Decree 196/2003 and GDPR 2016/679.',

    arch_close: 'Close',
    arch_petruzzi_lede:
      'How an order sent on WhatsApp becomes a production line item without passing through a spreadsheet.',
    arch_noji_lede:
      'Profiles, resumes and skills have different shapes. Three databases handle them; the API stays one.',
    arch_http3_lede:
      'The measurement chain from the thesis: HTTP/3 load on the Raspberry Pi, power draw read by the Otii Arc.',
    arch_private_note: 'Code and data stay private; the diagram shows the main components.',
    arch_thesis_note: "Bachelor's thesis. The code is public on GitHub.",

    arch_petruzzi_svg_title: 'PetruzziManager architecture diagram',
    arch_petruzzi_n1: 'Order intake',
    arch_petruzzi_n1s: 'WhatsApp · Email',
    arch_petruzzi_n2: 'Order parser',
    arch_petruzzi_n2s: 'FastAPI · LLM',
    arch_petruzzi_n3: 'Data & dashboards',
    arch_petruzzi_n3s: 'SQLite (WAL) · real-time SSE',
    arch_petruzzi_n4: 'Bidirectional sync',
    arch_petruzzi_n4s: 'B2B portal · Passepartout Mexal ERP',

    arch_noji_svg_title: 'NoJI architecture diagram',
    arch_noji_n1: 'Application API',
    arch_noji_n1s: 'FastAPI · REST',
    arch_noji_g: 'Polyglot data layer',
    arch_noji_m: 'Profiles & resumes',
    arch_noji_n: 'Skills & candidate graph',
    arch_noji_r: 'Sessions & query cache',

    arch_http3_svg_title: 'HTTP/3 benchmark architecture diagram',
    arch_http3_n1: 'Client load generator',
    arch_http3_n1s: 'Python · HTTP/3 requests',
    arch_http3_n2s: 'OpenSSL · Quiche · ngtcp2',
    arch_http3_n3s: 'Hardware power profiling'
  }
};

function applyTranslations(root = document) {
  const dict = translations[currentLang];

  root.querySelectorAll('[data-i18n]').forEach((el) => {
    const value = dict[el.getAttribute('data-i18n')];
    if (value) el.textContent = value;
  });

  root.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const value = dict[el.getAttribute('data-i18n-placeholder')];
    if (value) el.setAttribute('placeholder', value);
  });

  root.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
    const value = dict[el.getAttribute('data-i18n-aria-label')];
    if (value) el.setAttribute('aria-label', value);
  });

  root.querySelectorAll('[data-i18n-alt]').forEach((el) => {
    const value = dict[el.getAttribute('data-i18n-alt')];
    if (value) el.setAttribute('alt', value);
  });
}

function setLang(lang, persist = true) {
  const next = VALID_LANGS.includes(lang) ? lang : 'it';
  const dict = translations[next];
  currentLang = next;
  document.documentElement.lang = next;
  document.title = dict.page_title;

  const description = document.getElementById('meta-description');
  if (description) description.setAttribute('content', dict.page_description);

  applyTranslations(document);

  document.querySelectorAll('[data-lang]').forEach((btn) => {
    const active = btn.dataset.lang === next;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  if (persist) {
    try {
      localStorage.setItem('apepe-lang', next);
    } catch {}
  }

  if (activeTrack !== 'all' || searchQuery) applyFilters(false);
}

window.setLang = setLang;

function projectMatches(card) {
  if (activeTrack !== 'all' && card.dataset.track !== activeTrack) return false;

  if (searchQuery) {
    const haystack = `${card.textContent} ${card.dataset.search || ''}`.toLowerCase();
    return searchQuery
      .split(/\s+/)
      .filter(Boolean)
      .every((term) => haystack.includes(term));
  }

  return true;
}

function applyFilters(animate = true) {
  const grid = document.getElementById('projects-grid');
  const empty = document.getElementById('projects-empty');
  if (!grid) return;

  const cards = Array.from(grid.querySelectorAll('.project-card'));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const shouldAnimate = animate && !reduceMotion;

  clearTimeout(filterTimer);

  const commit = () => {
    cards.forEach((card) => {
      const visible = projectMatches(card);
      card.hidden = !visible;
      card.classList.remove('is-filtering-out', 'is-filtering-in');

      if (visible) {
        // A filtered-in card must never wait on a scroll observer.
        if (card.hasAttribute('data-reveal') && !card.classList.contains('is-in')) {
          card.classList.add('is-in');
        }
        if (revealObserver) revealObserver.unobserve(card);
      }
    });

    const visibleCards = cards.filter((card) => !card.hidden);

    if (shouldAnimate) {
      visibleCards.forEach((card, index) => {
        card.style.setProperty('--fd', `${Math.min(index * 45, 220)}ms`);
        card.classList.add('is-filtering-in');
      });
    }

    if (empty) empty.hidden = visibleCards.length > 0;
  };

  if (!shouldAnimate) {
    commit();
    return;
  }

  cards.forEach((card) => card.classList.add('is-filtering-out'));
  filterTimer = setTimeout(commit, 160);
}

function initFilters() {
  const buttons = document.querySelectorAll('[data-track-filter]');
  const searchInput = document.getElementById('repo-search');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTrack = btn.dataset.trackFilter || 'all';
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      applyFilters(true);
    });
  });

  searchInput?.addEventListener('input', (event) => {
    const value = event.target.value;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      searchQuery = value.trim().toLowerCase();
      applyFilters(true);
    }, 140);
  });

  // A filter left active when the page loads (back/forward cache) is re-applied.
  if (activeTrack !== 'all') applyFilters(false);
}

function openArchitecture(key, trigger) {
  const dialog = document.getElementById('arch-dialog');
  if (!dialog) return;

  const panels = dialog.querySelectorAll('[data-arch-panel]');
  let activePanel = null;

  panels.forEach((panel) => {
    const match = panel.dataset.archPanel === key;
    panel.hidden = !match;
    if (match) activePanel = panel;
  });

  const title = activePanel?.querySelector('.arch-title');
  if (title?.id) dialog.setAttribute('aria-labelledby', title.id);
  else dialog.removeAttribute('aria-labelledby');

  lastArchTrigger = trigger || null;

  if (typeof dialog.showModal === 'function') dialog.showModal();
  else dialog.setAttribute('open', '');
}

function initArchitecture() {
  const dialog = document.getElementById('arch-dialog');
  if (!dialog) return;

  document.querySelectorAll('[data-arch]').forEach((btn) => {
    btn.addEventListener('click', () => openArchitecture(btn.dataset.arch, btn));
  });

  const close = () => {
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
  };

  document.getElementById('arch-close')?.addEventListener('click', close);

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) close();
  });

  dialog.addEventListener('close', () => {
    lastArchTrigger?.focus();
  });
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('is-visible');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2200);
}

async function copyEmail() {
  let copied = false;

  try {
    await navigator.clipboard.writeText(EMAIL);
    copied = true;
  } catch {
    try {
      const field = document.createElement('textarea');
      field.value = EMAIL;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.top = '-1000px';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      copied = document.execCommand('copy');
      field.remove();
    } catch {
      copied = false;
    }
  }

  if (copied) showToast(translations[currentLang].toast_copied);
}

function initCopyEmail() {
  document.getElementById('copy-email')?.addEventListener('click', copyEmail);
}

function initControls() {
  const menuBtn = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  const closeMenu = () => {
    if (!mobileNav || !menuBtn) return;
    mobileNav.classList.add('is-closed');
    menuBtn.setAttribute('aria-expanded', 'false');
  };

  menuBtn?.addEventListener('click', () => {
    if (!mobileNav) return;
    const willOpen = mobileNav.classList.contains('is-closed');
    mobileNav.classList.toggle('is-closed', !willOpen);
    menuBtn.setAttribute('aria-expanded', String(willOpen));
  });

  mobileNav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });

  document.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => setLang(btn.dataset.lang, true));
  });

  initFilters();
  initArchitecture();
  initCopyEmail();
}

function initMotion() {
  const reveals = document.querySelectorAll('[data-reveal]');
  const marquee = document.getElementById('tech-marquee');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-in'));
    return;
  }

  revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          revealObserver.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.06 }
  );

  reveals.forEach((el) => revealObserver.observe(el));

  if (marquee) {
    let marqueeVisible = true;
    const syncMarquee = () => {
      marquee.classList.toggle('is-paused', !marqueeVisible || document.hidden);
    };
    const marqueeObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          marqueeVisible = entry.isIntersecting;
          syncMarquee();
        }
      },
      { threshold: 0 }
    );
    marqueeObserver.observe(marquee);
    document.addEventListener('visibilitychange', syncMarquee);
  }
}

async function loadGitHubStats() {
  const countEl = document.getElementById('github-repos-count');
  if (!countEl) return;

  try {
    const res = await fetch(REPO_COUNT_ENDPOINT, {
      headers: { Accept: 'application/vnd.github+json' }
    });
    if (!res.ok) return;

    const data = await res.json();
    if (Number.isInteger(data.public_repos)) {
      countEl.textContent = String(data.public_repos);
    }
  } catch {
    // Keep the static fallback count when offline or rate-limited.
  }
}

document.addEventListener('DOMContentLoaded', () => {
  let savedLang = 'it';
  try {
    savedLang = localStorage.getItem('apepe-lang') || 'it';
  } catch {}

  setLang(savedLang, false);
  initMotion();
  initControls();
  loadGitHubStats();
});
