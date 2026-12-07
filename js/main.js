const VALID_LANGS = ['it', 'en'];

let currentLang = 'it';
let allRepos = [];
let activeFilter = 'all';
let searchQuery = '';

let revealObserver = null;

const translations = {
  it: {
    page_title: 'Antonio Pepe · Ingegnere Informatico',
    nav_projects: 'Progetti',
    nav_experience: 'Esperienze',
    nav_education: 'Formazione',
    nav_skills: 'Competenze',
    nav_contact: 'Contatti',

    hero_repos_label: 'GitHub Repos',
    hero_role: 'Ingegnere Informatico · AI & Data Engineering all’Università di Pisa',
    hero_summary: 'Soluzioni AI, sistemi distribuiti, applicazioni web.',
    btn_contact: 'Contattami',
    btn_view_project: 'Vedi progetto →',

    projects_title: 'Progetti',
    projects_intro:
      'Repository open source su protocolli di rete, applicazioni web, mobile e machine learning.',
    filter_all: 'Tutti',
    search_placeholder: 'Cerca progetto…',
    no_projects_found: 'Nessun progetto trovato.',
    no_description: 'Repository software su GitHub.',

    repo_http3_title: 'HTTP/3 su IoT',
    repo_http3:
      'Tesi triennale: misura del consumo energetico di HTTP/3 (Quiche, OpenSSL, Ngtcp2) su Raspberry Pi 3B+ con Otii Arc e analisi in Python.',
    repo_heartmusic:
      'App Android che legge battito cardiaco (Wear OS) e segnale EEG per suggerire playlist. Stack: Kotlin, Jetpack Compose, Flask, PostgreSQL, Docker.',
    repo_smarthealth:
      'Monitoraggio remoto di battito e saturazione O₂ con sensori Contiki-NG via CoAP, backend Python su MySQL e interfaccia Tkinter.',
    repo_gpai_title: 'General Purpose AI',
    repo_gpai:
      'Applicazione web JavaScript con AI per individuare servizi e soluzioni pratiche a problemi domestici quotidiani.',
    repo_quake:
      'Pipeline di machine learning in Python per l’analisi e la classificazione di dati sismici.',
    repo_meetingme_title: 'MeetingMe',
    repo_meetingme:
      'Interfaccia web in HTML e CSS per la pianificazione di incontri e sessioni.',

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
    lang_en_note:
      'Certificazione Cambridge Assessment English e idoneità Università di Pisa',
    cert_eipass: 'European Informatics Passport · Competenze informatiche',
    cert_samsung: 'Percorso PCTO su progettazione e sviluppo di app mobile',
    cert_eni: 'Corporate University · Dinamiche d’impresa e settore energetico',
    cert_game_title: 'Gamification e Algoritmi',
    cert_game_desc:
      'Progetti PON su pensiero computazionale e progettazione algoritmica',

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
    footer_copy:
      '© 2026 Antonio Pepe · Paterno di Lucania (PZ) e Pisa. Autorizzo il trattamento dei dati personali ai sensi del D.Lgs. 196/2003 e GDPR 2016/679.'
  },
  en: {
    page_title: 'Antonio Pepe · Computer Engineer',
    nav_projects: 'Projects',
    nav_experience: 'Experience',
    nav_education: 'Education',
    nav_skills: 'Skills',
    nav_contact: 'Contact',

    hero_repos_label: 'GitHub Repos',
    hero_role: 'Computer Engineer · M.Sc. in AI & Data Engineering at the University of Pisa',
    hero_summary: 'AI solutions, distributed systems, web applications.',
    btn_contact: 'Contact me',
    btn_view_project: 'View project →',

    projects_title: 'Projects',
    projects_intro:
      'Open-source repositories covering network protocols, web and mobile apps, and machine learning.',
    filter_all: 'All',
    search_placeholder: 'Search projects…',
    no_projects_found: 'No projects found.',
    no_description: 'Open-source repository on GitHub.',

    repo_http3_title: 'HTTP/3 on IoT',
    repo_http3:
      "Bachelor's thesis: energy consumption benchmarks of HTTP/3 (Quiche, OpenSSL, Ngtcp2) on Raspberry Pi 3B+ using Otii Arc and Python analysis.",
    repo_heartmusic:
      'Android app reading heart rate (Wear OS) and EEG signals to recommend playlists. Stack: Kotlin, Jetpack Compose, Flask, PostgreSQL, Docker.',
    repo_smarthealth:
      'Remote heart rate and O₂ monitoring using Contiki-NG sensors over CoAP, a Python and MySQL backend, and a Tkinter monitor.',
    repo_gpai_title: 'General Purpose AI',
    repo_gpai:
      'JavaScript web app using AI to match everyday household problems with practical guidance and services.',
    repo_quake:
      'Python machine learning pipeline for seismic data analysis and classification.',
    repo_meetingme_title: 'MeetingMe',
    repo_meetingme:
      'HTML and CSS web interface for organizing and scheduling meetings.',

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
    footer_copy:
      '© 2026 Antonio Pepe · Paterno di Lucania (PZ) and Pisa, Italy. Personal data processing authorized under Legislative Decree 196/2003 and GDPR 2016/679.'
  }
};

const fallbackRepos = [
  {
    name: 'Evalutation-of-Energy-Consumption-of-versions-of-HTTP-3',
    html_url: 'https://github.com/apepe11/Evalutation-of-Energy-Consumption-of-versions-of-HTTP-3',
    description: '',
    language: 'Python'
  },
  {
    name: 'HeartMusic',
    html_url: 'https://github.com/apepe11/HeartMusic',
    description: '',
    language: 'Kotlin'
  },
  {
    name: 'SmartHealth',
    html_url: 'https://github.com/apepe11/SmartHealth',
    description: '',
    language: 'Python'
  }
];

const repoMedia = {
  rpi: {
    src: 'assets/raspberry-pi-b-top.jpg',
    width: 1920,
    height: 1287,
    altIt: 'Scheda Raspberry Pi Model B+ vista dall’alto',
    altEn: 'Top view of a Raspberry Pi Model B+ circuit board'
  },
  scope: {
    src: 'assets/triangular-wave-and-square-wave-on-oscilloscope.jpg',
    width: 1498,
    height: 1382,
    altIt: 'Segnali su schermo di oscilloscopio Tektronix',
    altEn: 'Triangle and square wave signals on a Tektronix oscilloscope screen'
  },
  board: {
    src: 'assets/arduino-uno-board.jpg',
    width: 1920,
    height: 1444,
    altIt: 'Scheda microcontrollore embedded vista dall’alto',
    altEn: 'Overhead view of an embedded microcontroller board'
  }
};

function isHttp3Repo(name) {
  const n = name.toLowerCase();
  return n.includes('http3') || n.includes('http-3') || n.includes('http_3') || n.includes('enery');
}

function getRepoMediaSlot(repo) {
  if (isHttp3Repo(repo.name)) return 'rpi';
  if (repo.name === 'HeartMusic') return 'scope';
  if (repo.name === 'SmartHealth') return 'board';
  return null;
}

function getRepoTitle(repo) {
  if (isHttp3Repo(repo.name)) return translations[currentLang].repo_http3_title;
  if (repo.name === 'General-Purpose-AI') return translations[currentLang].repo_gpai_title;
  if (repo.name === 'meetingme-site') return translations[currentLang].repo_meetingme_title;
  return repo.name.replace(/[-_]+/g, ' ');
}

function getRepoDescription(repo) {
  if (isHttp3Repo(repo.name)) return translations[currentLang].repo_http3;
  if (repo.name === 'HeartMusic') return translations[currentLang].repo_heartmusic;
  if (repo.name === 'SmartHealth') return translations[currentLang].repo_smarthealth;
  if (repo.name === 'General-Purpose-AI') return translations[currentLang].repo_gpai;
  if (repo.name === 'HeartQuakeML') return translations[currentLang].repo_quake;
  if (repo.name === 'meetingme-site') return translations[currentLang].repo_meetingme;
  return repo.description || translations[currentLang].no_description;
}

function setLang(lang, persist = true) {
  const next = VALID_LANGS.includes(lang) ? lang : 'it';
  currentLang = next;
  document.documentElement.lang = next;
  document.title = translations[next].page_title;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (translations[next][key]) el.textContent = translations[next][key];
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (translations[next][key]) el.setAttribute('placeholder', translations[next][key]);
  });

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

  renderRepos(activeFilter, searchQuery, false);
}

window.setLang = setLang;

function createRepoCard(repo, index, animateEnter) {
  const card = document.createElement('article');
  card.className = animateEnter ? 'project-card is-entering' : 'project-card';
  if (animateEnter) {
    card.style.animationDelay = `${Math.min(index * 45, 220)}ms`;
  }

  const link = document.createElement('a');
  link.className = 'project-card-link';
  link.href = repo.html_url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';

  const mediaKey = getRepoMediaSlot(repo);
  if (mediaKey && repoMedia[mediaKey]) {
    const asset = repoMedia[mediaKey];
    const mediaWrap = document.createElement('div');
    mediaWrap.className = 'project-media';

    const img = document.createElement('img');
    img.src = asset.src;
    img.width = asset.width;
    img.height = asset.height;
    img.alt = currentLang === 'it' ? asset.altIt : asset.altEn;
    img.loading = 'lazy';
    img.decoding = 'async';

    mediaWrap.appendChild(img);
    link.appendChild(mediaWrap);
  }

  const body = document.createElement('div');
  body.className = 'project-body';

  const head = document.createElement('div');
  head.className = 'project-head';

  const title = document.createElement('h3');
  title.className = 'project-title';
  title.textContent = getRepoTitle(repo);

  const lang = document.createElement('span');
  lang.className = 'project-lang';
  lang.textContent = repo.name === 'SmartHealth' ? 'C · Python' : repo.language || 'Code';

  head.append(title, lang);

  const desc = document.createElement('p');
  desc.className = 'project-desc';
  desc.textContent = getRepoDescription(repo);

  const cta = document.createElement('span');
  cta.className = 'project-cta';
  cta.textContent = translations[currentLang].btn_view_project;

  body.append(head, desc, cta);
  link.appendChild(body);
  card.appendChild(link);
  return card;
}

function renderRepos(filterLang = 'all', searchTxt = '', animateEnter = true) {
  const container = document.getElementById('repos-container');
  if (!container) return;

  let filtered = allRepos;

  if (filterLang !== 'all') {
    filtered = filtered.filter((repo) => {
      if (filterLang === 'C') {
        return repo.language === 'C' || repo.language === 'C++' || repo.name === 'SmartHealth';
      }
      return repo.language === filterLang;
    });
  }

  const query = searchTxt.trim().toLowerCase();
  if (query) {
    filtered = filtered.filter(
      (repo) =>
        repo.name.toLowerCase().includes(query) ||
        getRepoTitle(repo).toLowerCase().includes(query) ||
        getRepoDescription(repo).toLowerCase().includes(query)
    );
  }

  container.replaceChildren();

  if (filtered.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'projects-empty';
    empty.textContent = translations[currentLang].no_projects_found;
    container.appendChild(empty);
    return;
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  filtered.forEach((repo, idx) => {
    const card = createRepoCard(repo, idx, animateEnter && !reduceMotion);
    if (!animateEnter && revealObserver) {
      card.setAttribute('data-reveal', '');
      card.style.setProperty('--d', `${Math.min(idx * 65, 260)}ms`);
      revealObserver.observe(card);
    }
    container.appendChild(card);
  });
}

async function loadGitHubStats() {
  const countEl = document.getElementById('github-repos-count');
  if (!countEl) return;

  try {
    const res = await fetch('https://api.github.com/users/apepe11');
    if (res.ok) {
      const data = await res.json();
      if (typeof data.public_repos === 'number') {
        countEl.textContent = String(data.public_repos);
      }
    }
  } catch {
    // Keep clean HTML fallback count when offline or rate-limited.
  }
}

async function loadGitHubRepos() {
  try {
    const res = await fetch('https://api.github.com/users/apepe11/repos?sort=pushed&per_page=100');
    if (res.ok) {
      const data = await res.json();
      const priority = {
        'Evalutation-of-Energy-Consumption-of-versions-of-HTTP-3': 1,
        HeartMusic: 2,
        SmartHealth: 3,
        'General-Purpose-AI': 4,
        HeartQuakeML: 5,
        'meetingme-site': 6
      };
      const clean = data
        .filter((r) => !r.fork && r.name !== 'apepe11.github.io' && r.name !== 'apepe11')
        .sort((a, b) => (priority[a.name] || 99) - (priority[b.name] || 99));
      if (clean.length > 0) {
        allRepos = clean;
      }
    }
  } catch {
    // Fallback repositories remain active when offline or rate-limited.
  }

  renderRepos(activeFilter, searchQuery, false);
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

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });

  document.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => setLang(btn.dataset.lang, true));
  });

  const searchInput = document.getElementById('repo-search');
  searchInput?.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderRepos(activeFilter, searchQuery, true);
  });

  const filterBtns = document.querySelectorAll('#repo-filters .chip-btn');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      activeFilter = btn.getAttribute('data-filter') || 'all';
      renderRepos(activeFilter, searchQuery, true);
    });
  });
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

document.addEventListener('DOMContentLoaded', () => {
  allRepos = fallbackRepos;

  let savedLang = 'it';
  try {
    savedLang = localStorage.getItem('apepe-lang') || 'it';
  } catch {}

  initMotion();
  setLang(savedLang, false);
  initControls();
  loadGitHubStats();
  loadGitHubRepos();
});
