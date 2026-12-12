const VALID_LANGS = ['it', 'en'];
const EMAIL = ['anthonypepe2004', 'outlook.com'].join('@');

let currentLang = 'it';
let activeTrack = 'all';
let searchQuery = '';
let revealObserver = null;
let filterTimer = null;
let searchTimer = null;
let toastTimer = null;

const translations = {
  it: {
    page_title: 'Antonio Pepe · Ingegnere Informatico',
    page_description:
      'Antonio Pepe, ingegnere informatico e studente magistrale in AI & Data Engineering all’Università di Pisa. Sistemi in produzione, automazioni AI e architetture distribuite.',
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
    btn_view_case: 'Vedi PetruzziManager',
    hero_socials_label: 'Profili professionali',
    tech_label: 'Tecnologie principali',

    projects_title: 'Progetti',
    projects_intro:
      'Un sistema in produzione come caso studio principale, seguito da progetti di ricerca e sistemi distribuiti con problema, soluzione, risultato e ruolo.',

    case_kicker: 'Caso studio · In produzione',
    case_role:
      'Ruolo: Sviluppatore Full-Stack & AI (progetto completo in autonomia) · Caseificio Petruzzi Andrea S.r.l.',
    btn_live_portal: 'caseificiopetruzzi.com',
    case_metrics_aria: 'Metriche operative',
    metric_time_label: 'Inserimento ordini / giorno',
    metric_time_val: '~40 min → ~5 min',
    metric_intake_label: 'Canali automatizzati',
    metric_intake_val: 'WhatsApp AI + Email + B2B',
    metric_dash_label: 'Dashboard live (SSE)',
    metric_dash_val: '3 reparti in tempo reale',
    metric_sync_label: 'Operatività & ERP',
    metric_sync_val: '24/7 · Sync Mexal ERP',

    label_problem: 'Problema',
    label_solution: 'Soluzione',
    label_result: 'Risultato',

    case_problem:
      'Gli ordini B2B arrivavano in testo libero su WhatsApp ed email, richiedendo ~40 minuti al giorno di trascrizione manuale su fogli e gestionale con rischio di errori in produzione e spedizione.',
    case_solution:
      'Backend FastAPI con parser LLM strutturato e validazione catalogo, persistenza su SQLite (WAL), aggiornamento in tempo reale via Server-Sent Events per produzione, direzione e autisti, e sync cloud bidirezionale con Passepartout Mexal ERP.',
    case_result:
      'Tempo di inserimento ordini ridotto a ~5 minuti, portale clienti attivo su caseificiopetruzzi.com e operatività continua in produzione senza fogli di calcolo intermedi.',

    arch_petruzzi_svg_title: 'Architettura di sistema di PetruzziManager',
    arch_petruzzi_n1: 'Acquisizione',
    arch_petruzzi_n1s: 'WhatsApp · Email',
    arch_petruzzi_n1s2: 'Portale B2B',
    arch_petruzzi_n2: 'FastAPI & LLM',
    arch_petruzzi_n2s: 'Parsing ordini',
    arch_petruzzi_n2s2: 'Validazione SKU',
    arch_petruzzi_n3: 'SQLite & SSE',
    arch_petruzzi_n3s: 'SQLite (WAL)',
    arch_petruzzi_n3s2: 'Dashboard React live',
    arch_petruzzi_n4: 'Cloud Sync',
    arch_petruzzi_n4s2: 'Passepartout Mexal',
    arch_petruzzi_caption:
      'Flusso end-to-end in produzione: il codice e i dati aziendali restano privati.',

    pinned_label: 'Repository GitHub selezionati',
    filter_group: 'Filtra i progetti',
    filter_all: 'Tutti',
    filter_ai: 'AI & Dati',
    filter_systems: 'Sistemi',
    filter_web: 'Web & Prodotto',
    search_placeholder: 'Cerca progetto…',
    search_aria: 'Cerca progetto',
    no_projects_found: 'Nessun progetto trovato.',

    track_ai: 'AI & Dati',
    track_systems: 'Sistemi',
    track_web: 'Web & Prodotto',
    btn_repo: 'Apri repository',
    btn_live_site: 'Sito live',

    arch_noji_svg_title: 'Architettura poliglotta di NoJI: FastAPI su MongoDB, Neo4j e Redis',
    arch_noji_n1: 'FastAPI REST API',
    arch_noji_n1s: 'Unico punto d’accesso',
    arch_noji_m: 'Profili & CV',
    arch_noji_m2: 'Documenti JSON',
    arch_noji_n: 'Grafo skill',
    arch_noji_n2: 'Matching Cypher',
    arch_noji_r: 'Sessioni',
    arch_noji_r2: 'Cache query',
    role_noji: 'Ruolo: Backend & data layer poliglotta (progetto di gruppo universitario)',
    noji_p:
      'Profili semistrutturati, relazioni tra competenze e ricerche rapide mal si adattano a un unico motore relazionale.',
    noji_s:
      'API FastAPI unificata su MongoDB (profili/CV), Neo4j (grafo competenze e candidati) e Redis (sessioni e cache).',
    noji_r:
      'Query di matching su grafo isolate dai documenti pesanti, con latenza ridotta tramite caching Redis.',
    noji_private_reason:
      'Repository privato: progetto accademico di Data Engineering attualmente in fase di valutazione.',

    arch_http3_svg_title: 'Catena di misura energetica HTTP/3 su Raspberry Pi 3B+ e Otii Arc Pro',
    arch_http3_chart: 'Profilazione energetica per stack QUIC / TLS',
    proj_http3_title: 'HTTP/3 su IoT',
    role_http3: 'Ruolo: Autore unico · Tesi triennale, Università di Pisa',
    http3_p:
      'L’impatto energetico reale delle diverse implementazioni QUIC/HTTP/3 su hardware IoT vincolato è poco documentato.',
    http3_s:
      'Banco di misura replicabile su Raspberry Pi 3B+ con Otii Arc Pro, confrontando Quiche, OpenSSL e ngtcp2 con script Python.',
    http3_r:
      'Dataset comparativo di consumo per handshake e trasferimenti HTTP/3 pubblicato come repository open source.',

    arch_hm_svg_title: 'Pipeline biometrica HeartMusic da Wear OS ed EEG alle playlist',
    role_heartmusic: 'Ruolo: Sviluppo Android & backend Flask (progetto di gruppo universitario)',
    hm_p:
      'Le playlist statiche non si adattano in tempo reale allo stato fisiologico dell’utente durante studio o attività.',
    hm_s:
      'App Kotlin/Jetpack Compose integrata con sensori Wear OS e flussi EEG, collegata a un backend Flask + PostgreSQL in Docker.',
    hm_r:
      'Raccomandazione adattiva delle tracce guidata da battito cardiaco e stato mentale, con cronologia sessioni salvata.',

    arch_gpai_svg_title: 'Flusso di triage AI per la manutenzione domestica',
    arch_gpai_n1: 'Segnalazione',
    arch_gpai_n1s: 'Guasto in casa',
    arch_gpai_n1s2: 'Testo libero',
    arch_gpai_n2s: 'Diagnosi rapida',
    arch_gpai_n2s2: 'Urgenza & categoria',
    arch_gpai_n3: 'Piano d’azione',
    arch_gpai_n3s: 'Check fai-da-te',
    arch_gpai_n3s2: 'Tecnico indicato',
    proj_gpai_title: 'Assistente AI Manutenzione Domestica',
    role_gpai: 'Ruolo: Sviluppo frontend & integrazione LLM (progetto di gruppo universitario)',
    gpai_p:
      'Davanti a un guasto domestico è difficile capire subito se intervenire in sicurezza o quale tecnico contattare.',
    gpai_s:
      'Web app JavaScript con prompt strutturato per classificare il problema, suggerire verifiche preliminari e indirizzare al servizio giusto.',
    gpai_r:
      'Prototipo funzionante con flusso guidato in linguaggio naturale dal sintomo alla lista di azioni pratiche.',

    arch_mm_svg_title: 'Architettura LAN air-gapped WebRTC P2P di MeetingMe',
    role_meetingme: 'Ruolo: Design & sviluppo sito prodotto',
    mm_p:
      'I team in reti isolate necessitano di standup audio/video locali senza dipendenze cloud esterne.',
    mm_s:
      'Sito prodotto e documentazione commerciale per l’hub Scrum in LAN con architettura air-gapped, WebRTC P2P e piani licenza.',
    mm_r:
      'Landing leggera pubblicata su GitHub Pages con posizionamento tecnico chiaro e caricamento istantaneo.',

    arch_sh_svg_title: 'Architettura IoT SmartHealth con Contiki-NG, CoAP e MySQL',
    arch_sh_n3s: 'Monitor clinico',
    arch_sh_n3s2: 'Soglie & alert',
    role_smarthealth: 'Ruolo: Nodi Contiki-NG & backend Python (progetto di gruppo universitario)',
    sh_p:
      'Raccogliere parametri vitali da sensori a bassa potenza con overhead di rete minimo e alert immediati.',
    sh_s:
      'Rete di nodi Contiki-NG su protocollo CoAP collegata a un collector Python su MySQL e console Tkinter.',
    sh_r:
      'Telemetria continua di battito e SpO₂ con persistenza storica e segnalazione automatica fuori soglia.',

    alt_portrait: 'Ritratto di Antonio Pepe',
    alt_basilicata: 'Colline della Basilicata',

    exp_title: 'Esperienze',
    exp_intro: 'Sviluppo software e automazione AI in produzione per l’industria alimentare.',
    exp_dev_job: 'Software Developer & AI Engineer (Freelance)',
    exp_dev_period: 'In produzione · Full-Stack & AI',
    exp_dev_desc:
      'Progettazione, sviluppo e messa in produzione di PetruzziManager e del portale B2B caseificiopetruzzi.com: acquisizione automatica ordini da WhatsApp AI (parsing LLM) ed email, dashboard live via SSE per produzione, direzione e autisti, e sincronizzazione bidirezionale con Passepartout Mexal ERP.',
    exp_plate_caption:
      'Paterno di Lucania e Val d’Agri, Basilicata · sede del progetto industriale in produzione.',
    exp_other_label: 'Altre esperienze:',
    exp_other_text:
      'Bagnino BLS-AED certificato SNS presso Hotel Kiris, Viggiano (5 stagioni estive, 2021–2025).',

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
      'Distinzione netta tra tecnologie usate ogni giorno in produzione e stack approfonditi in progetti distribuiti e accademici.',
    skill_tier_prod: 'Uso quotidiano / Produzione',
    skill_tier_prod_sub: 'Stack con cui progetto, rilascio e mantengo software reale.',
    skill_tier_acad: 'Progetti & Sistemi Distribuiti',
    skill_tier_acad_sub:
      'Database NoSQL, Big Data, ML e protocolli di rete usati in ricerca e corsi magistrali.',

    contact_title: 'Contatti',
    contact_intro:
      'Disponibile per collaborazioni tecniche, progetti software e opportunità in ambito AI e Data Engineering.',
    btn_copy_email: 'Copia email',
    btn_copy_email_full: 'Copia indirizzo email',
    btn_write_email: 'Scrivi email',
    toast_copied: 'Copiata',
    footer_copy:
      '© 2026 Antonio Pepe · Pisa & Basilicata · Nessun cookie di profilazione proprietario.'
  },
  en: {
    page_title: 'Antonio Pepe · Computer Engineer',
    page_description:
      'Antonio Pepe, computer engineer and M.Sc. student in AI & Data Engineering at the University of Pisa. Production systems, AI automation and distributed architectures.',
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
    btn_view_case: 'View Case Study',
    hero_socials_label: 'Professional profiles',
    tech_label: 'Core technologies',

    projects_title: 'Projects',
    projects_intro:
      'A production system as flagship case study, followed by applied research and distributed projects framed by problem, solution, result and role.',

    case_kicker: 'Flagship Case Study · In Production',
    case_role:
      'Role: Solo Full-Stack & AI Engineer · Caseificio Petruzzi Andrea S.r.l.',
    btn_live_portal: 'caseificiopetruzzi.com',
    case_metrics_aria: 'Operational metrics',
    metric_time_label: 'Daily order entry time',
    metric_time_val: '~40 min → ~5 min',
    metric_intake_label: 'Automated channels',
    metric_intake_val: 'WhatsApp AI + Email + B2B',
    metric_dash_label: 'Live SSE dashboards',
    metric_dash_val: '3 real-time departments',
    metric_sync_label: 'Operations & ERP',
    metric_sync_val: '24/7 · Mexal ERP Sync',

    label_problem: 'Problem',
    label_solution: 'Solution',
    label_result: 'Result',

    case_problem:
      'B2B orders arrived as unstructured WhatsApp messages and emails, requiring ~40 minutes daily of manual transcription across spreadsheets and ERP with high error risk in production and delivery.',
    case_solution:
      'FastAPI backend with structured LLM parsing and SKU validation, SQLite (WAL) persistence, real-time Server-Sent Events dashboards for production, management and drivers, plus bidirectional cloud sync with Passepartout Mexal ERP.',
    case_result:
      'Order entry cut to ~5 minutes per day, live B2B portal running on caseificiopetruzzi.com, and continuous 24/7 production operation with zero intermediate spreadsheets.',

    arch_petruzzi_svg_title: 'PetruzziManager system architecture diagram',
    arch_petruzzi_n1: 'Order Intake',
    arch_petruzzi_n1s: 'WhatsApp · Email',
    arch_petruzzi_n1s2: 'B2B Portal',
    arch_petruzzi_n2: 'FastAPI & LLM',
    arch_petruzzi_n2s: 'LLM Parser',
    arch_petruzzi_n2s2: 'SKU Validation',
    arch_petruzzi_n3: 'SQLite & SSE',
    arch_petruzzi_n3s: 'SQLite (WAL)',
    arch_petruzzi_n3s2: 'Live React Views',
    arch_petruzzi_n4: 'Cloud Sync',
    arch_petruzzi_n4s2: 'Passepartout Mexal',
    arch_petruzzi_caption:
      'End-to-end production dataflow: proprietary source code and company records stay private.',

    pinned_label: 'Curated GitHub repositories',
    filter_group: 'Filter projects',
    filter_all: 'All',
    filter_ai: 'AI & Data',
    filter_systems: 'Systems',
    filter_web: 'Web & Product',
    search_placeholder: 'Search projects…',
    search_aria: 'Search projects',
    no_projects_found: 'No projects found.',

    track_ai: 'AI & Data',
    track_systems: 'Systems',
    track_web: 'Web & Product',
    btn_repo: 'Open repository',
    btn_live_site: 'Live site',

    arch_noji_svg_title: 'NoJI polyglot architecture: FastAPI over MongoDB, Neo4j and Redis',
    arch_noji_n1: 'FastAPI REST API',
    arch_noji_n1s: 'Single entry point',
    arch_noji_m: 'Profiles & CVs',
    arch_noji_m2: 'JSON documents',
    arch_noji_n: 'Skill graph',
    arch_noji_n2: 'Cypher matching',
    arch_noji_r: 'Sessions',
    arch_noji_r2: 'Query cache',
    role_noji: 'Role: Backend & polyglot data layer (university team project)',
    noji_p:
      'Semi-structured resumes, skill relationships, and fast session lookups fit poorly inside a single relational engine.',
    noji_s:
      'Unified FastAPI service over MongoDB (profiles & CVs), Neo4j (skill-candidate graph), and Redis (sessions & query cache).',
    noji_r:
      'Graph matching queries isolated from heavy document payloads, with lower read latency via Redis caching.',
    noji_private_reason:
      'Private repository: academic database engineering project currently under evaluation.',

    arch_http3_svg_title: 'HTTP/3 energy measurement pipeline on Raspberry Pi 3B+ and Otii Arc Pro',
    arch_http3_chart: 'Energy profiling across QUIC / TLS stacks',
    proj_http3_title: 'HTTP/3 on IoT',
    role_http3: "Role: Sole author · Bachelor's thesis, University of Pisa",
    http3_p:
      'Real-world energy overhead of competing QUIC/HTTP/3 stacks on constrained IoT hardware is rarely measured.',
    http3_s:
      'Reproducible benchmark rig on Raspberry Pi 3B+ with Otii Arc Pro comparing Quiche, OpenSSL, and ngtcp2 via Python scripts.',
    http3_r:
      'Comparative energy dataset across HTTP/3 handshakes and transfers published as an open-source repository.',

    arch_hm_svg_title: 'HeartMusic biometric pipeline from Wear OS and EEG to playlists',
    role_heartmusic: 'Role: Android & Flask backend developer (university team project)',
    hm_p:
      'Static playlists do not adapt in real time to a user’s physiological state while studying or exercising.',
    hm_s:
      'Kotlin/Jetpack Compose Android app reading Wear OS heart rate and EEG streams, backed by Flask and PostgreSQL in Docker.',
    hm_r:
      'Adaptive track recommendations driven by live heart rate and focus state, with persisted session history.',

    arch_gpai_svg_title: 'AI triage flow for home maintenance issues',
    arch_gpai_n1: 'Issue Report',
    arch_gpai_n1s: 'Home fault',
    arch_gpai_n1s2: 'Free text',
    arch_gpai_n2s: 'Fast triage',
    arch_gpai_n2s2: 'Urgency & trade',
    arch_gpai_n3: 'Action Plan',
    arch_gpai_n3s: 'Safe DIY checks',
    arch_gpai_n3s2: 'Right specialist',
    proj_gpai_title: 'Home Maintenance Triage AI',
    role_gpai: 'Role: Frontend & LLM integration developer (university team project)',
    gpai_p:
      'When something breaks at home, it is hard to tell whether a quick check is safe or which specialist to call.',
    gpai_s:
      'JavaScript web app with structured LLM prompting to classify household faults, suggest safe checks, and route to the right service.',
    gpai_r:
      'Working natural-language triage prototype turning symptom descriptions into concrete next steps.',

    arch_mm_svg_title: 'MeetingMe air-gapped LAN WebRTC P2P architecture',
    role_meetingme: 'Role: Product site design & development',
    mm_p:
      'Teams on isolated networks need local audio/video standups without external cloud dependencies.',
    mm_s:
      'Product website and technical positioning for a LAN-only Scrum hub built on air-gapped WebRTC P2P.',
    mm_r:
      'Lightweight site shipped on GitHub Pages with clear architecture messaging and instant load times.',

    arch_sh_svg_title: 'SmartHealth IoT architecture with Contiki-NG, CoAP and MySQL',
    arch_sh_n3s: 'Clinical monitor',
    arch_sh_n3s2: 'Thresholds & alerts',
    role_smarthealth: 'Role: Contiki-NG nodes & Python backend (university team project)',
    sh_p:
      'Collect vital signs from low-power sensors with minimal network overhead and immediate threshold alerts.',
    sh_s:
      'Contiki-NG sensor network over CoAP feeding a Python collector, MySQL database, and Tkinter monitoring console.',
    sh_r:
      'Continuous heart-rate and SpO₂ telemetry with historical logging and automatic out-of-range alerts.',

    alt_portrait: 'Portrait of Antonio Pepe',
    alt_basilicata: 'Hills of Basilicata',

    exp_title: 'Experience',
    exp_intro: 'Production software engineering and AI automation for the food industry.',
    exp_dev_job: 'Software Developer & AI Engineer (Freelance)',
    exp_dev_period: 'In Production · Full-Stack & AI',
    exp_dev_desc:
      'Architected, built, and deployed PetruzziManager and the B2B portal caseificiopetruzzi.com: automated WhatsApp AI (LLM parsing) and email order intake, live SSE dashboards for production, management, and drivers, and bidirectional sync with Passepartout Mexal ERP.',
    exp_plate_caption:
      'Paterno di Lucania & Val d’Agri, Basilicata · home of the production industrial deployment.',
    exp_other_label: 'Other Experience:',
    exp_other_text:
      'Certified BLS-AED Lifeguard (SNS) at Hotel Kiris, Viggiano (5 summer seasons, 2021–2025).',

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
      'Clear separation between tools used daily in production and stacks applied in distributed and academic projects.',
    skill_tier_prod: 'Production & Daily Stack',
    skill_tier_prod_sub: 'Tools I use to design, ship, and maintain production software.',
    skill_tier_acad: 'Academic & Distributed Systems',
    skill_tier_acad_sub:
      'NoSQL databases, Big Data, ML, and network protocols used in research and M.Sc. projects.',

    contact_title: 'Contact',
    contact_intro:
      'Available for technical collaborations, software projects, and AI or Data Engineering roles.',
    btn_copy_email: 'Copy email',
    btn_copy_email_full: 'Copy email address',
    btn_write_email: 'Write email',
    toast_copied: 'Copied',
    footer_copy:
      '© 2026 Antonio Pepe · Pisa & Basilicata · No first-party profiling cookies.'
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

  if (activeTrack !== 'all') applyFilters(false);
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

function initEmailProtection() {
  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', copyEmail);
  });

  document.getElementById('open-email')?.addEventListener('click', () => {
    window.location.href = `mailto:${EMAIL}`;
  });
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
  initEmailProtection();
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
  let savedLang = 'it';
  try {
    savedLang = localStorage.getItem('apepe-lang') || 'it';
  } catch {}

  setLang(savedLang, false);
  initMotion();
  initControls();
});
