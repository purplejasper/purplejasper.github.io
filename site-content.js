/*
 * EDITABLE PORTFOLIO CONTENT
 * Change the values in PORTFOLIO_CONTENT to update the homepage copy.
 * Keep the property names unchanged: only edit the text between quotes.
 */
(() => {
  const PORTFOLIO_CONTENT_EN = {
    seo: {
      title: 'Marica Mariniello — UX/UI Designer & Visual Design Specialist',
      author: 'Marica Mariniello',
      description: 'UX/UI Designer with a strong Visual Design background: responsive interfaces, visual systems, reusable UI patterns and design delivery.'
    },

    links: {
      email: 'mailto:mariniello.marica@gmail.com',
      linkedin: 'https://www.linkedin.com/in/maricamariniello/',
      behance: 'https://www.behance.net/maricamarinie'
    },

    navigation: {
      logo: 'Marica Mariniello',
      work: 'Work',
      about: 'About',
      contact: "Let's talk"
    },

    language: {
      label: 'Choose site language',
      italian: 'Italiano',
      english: 'English'
    },

    hero: {
      words: ['UX / UI', 'VISUAL', 'SYSTEMS', 'DESIGN']
    },

    badge: {
      microLeft: ['UX/UI', 'VISUAL', 'DESIGNER'],
      microRight: ['DIGITAL', 'PROFILE'],
      firstName: 'MARICA',
      fullName: 'MARICA MARINIELLO',
      role: 'UX/UI Designer',
      roleSecondary: '+ Visual Design Specialist',
      status: 'OPEN TO WORK',
      monogram: 'MM✦',
      id: 'ID 0001',
      frontLabel: 'Fronte del badge',
      backLabel: 'Retro del badge',
      professionalId: 'PROFESSIONAL ID',
      contactDetails: 'CONTACT / DETAILS',
      showBack: 'Mostra il retro del badge di Marica Mariniello',
      showFront: 'Mostra il fronte del badge di Marica Mariniello',
      linkedinLabel: 'LinkedIn ↗'
    },

    introduction: {
      eyebrow: 'Marica Mariniello — UX/UI Designer & Visual Design Specialist',
      visualKicker: 'UI × Visual Systems',
      displayTitleLead: 'Design with',
      displayTitleAccent: 'clarity.',
      displayTitleClose: 'Built with character.',
      title: 'I design clear, consistent digital experiences by combining UI design, visual systems and a strong graphic design background.',
      description: 'With 6+ years of experience in visual and digital design and 2+ years focused on UI/Web Design, I work across responsive interfaces, content hierarchy, reusable patterns and design delivery.',
      skills: ['UI Design', 'Responsive Design', 'Visual Systems'],
      primaryCta: 'View Selected Work',
      secondaryCta: 'About Me',
      cvCta: 'Download CV',
      experienceTag: '6+ yrs · Visual & Digital',
      visualCore: 'MM✦',
      visualOrbitTop: 'UI DESIGN',
      visualOrbitRight: 'RESPONSIVE',
      visualOrbitBottom: 'VISUAL SYSTEMS',
      experienceValue: '06+',
      experienceLabel: 'years visual & digital',
      interfaceValue: '02+',
      interfaceLabel: 'years focused on UI/Web'
    },

    work: {
      title: 'Portfolio',
      description: 'Five projects across product design, UI design, visual systems and editorial illustration.',
      mockupLabel: 'Mockup coming soon',
      viewCaseStudy: 'View Case Study',
      investmentProject: {
        key: 'investment',
        number: '01',
        name: 'Investment Screening Assistant',
        title: 'Investment Screening Assistant',
        description: 'A mobile concept for Italian real estate professionals that turns market, area and urban-planning data into one clear screening flow, with contextual AI supporting professional judgement.',
        skills: ['Product Design', 'UX Research', 'Data Visualization', 'AI UX']
      },
      projects: [
        {
          key: 'rally',
          number: '03',
          name: 'Arkipiù × Rallye Monte-Carlo 2026',
          title: 'Event Visual System',
          description: 'A sponsorship identity developed across vehicle livery, racewear and event communication, translating the Arkipiù brand into a coherent, high-impact system for the Rallye Monte-Carlo 2026.',
          skills: ['Visual Direction', 'Livery Design', 'Brand Applications']
        },
        {
          key: 'arkipiu',
          number: '02',
          name: 'Arkipiù',
          title: 'Corporate Website Redesign',
          description: 'End-to-end redesign of a corporate real estate website across 12 pages, focused on clarifying brand positioning, improving content hierarchy and creating a more coherent responsive experience.',
          skills: ['UI Design', 'Information Architecture', 'Responsive Design', 'Design QA'],
          stats: [
            { value: '12', label: 'pages redesigned' },
            { value: '+89%', label: 'unique visitors' },
            { value: '+111%', label: 'organic Google sessions YoY' }
          ],
          note: 'Website performance measured during the 12 months following the redesign.'
        },
        {
          key: 'naili',
          number: '04',
          name: 'INAIL Campania × NWM Network',
          title: 'Naili & Gatto Perry — Illustrated Safety Stories',
          description: 'End-to-end character art and comic illustration for two editions of an educational publication, turning workplace health and safety into clear, engaging visual stories.',
          skills: ['Illustration', 'Character Art', 'Comics', 'Concept Art']
        },
        {
          key: 'buildit',
          number: '05',
          name: 'BUILDIT',
          title: 'Brand & Visual Identity',
          description: 'A complete identity system for a modern, sustainable construction company, developed from logo strategy and colour through physical and digital brand applications.',
          skills: ['Logo Design', 'Visual Identity', 'Brand Applications']
        }
      ]
    },

    about: {
      eyebrow: 'About',
      title: 'Designing at the intersection of visual language and digital experience',
      paragraphs: [
        "I'm a UX/UI Designer with a strong background in Visual and Graphic Design.",
        'My experience spans corporate websites, conversion-focused landing pages, visual identities, editorial projects and digital communication.',
        'Over the last few years, I have progressively focused my work on interface design, responsive experiences, information architecture and reusable UI systems.',
        'I collaborate with Marketing, Development and internal stakeholders from early content and design decisions through implementation, handoff and Design QA.'
      ]
    },

    capabilities: {
      eyebrow: 'Capabilities',
      groups: [
        { title: 'UX', items: ['Information Architecture', 'User Flows', 'Wireframing', 'Prototyping', 'Competitor Analysis', 'User Feedback', 'Design Thinking'] },
        { title: 'UI', items: ['Responsive UI', 'Mobile-first Design', 'Visual Hierarchy', 'UI Patterns', 'Reusable Components', 'Design System Fundamentals'] },
        { title: 'Delivery', items: ['Figma', 'Developer Handoff', 'Design QA', 'HTML / CSS', 'Wix Studio', 'Cross-device QA'] },
        { title: 'Visual', items: ['Typography', 'Visual Systems', 'Brand Consistency', 'Editorial Design', 'Adobe Creative Suite'] }
      ]
    },

    approach: {
      eyebrow: 'Core expertise',
      title: 'From visual systems to digital experiences',
      titleFirstLine: 'From visual systems',
      titlePrefix: 'to ',
      titleAccent: 'digital experiences',
      description: 'I connect visual direction and interface design across digital products, brand identities and editorial communication.',
      principles: [
        { number: '01', title: 'UX/UI Design', description: 'Responsive interfaces, information architecture, user flows and reusable UI systems.', href: '/case-studies/arkipiu/' },
        { number: '02', title: 'Digital Design', description: 'Visual systems and communication assets designed consistently across digital touchpoints.', href: '/case-studies/brand-digital-design/' },
        { number: '03', title: 'Brand Identity', description: 'Distinctive identities, art direction and flexible brand applications for digital and print.', href: '/case-studies/brand-digital-design/' },
        { number: '04', title: 'Editorial Design', description: 'Editorial layouts, brochures, posters and presentation systems shaped through typography, grids and clear visual hierarchy.', href: '/case-studies/naili-gatto-perry/' }
      ]
    },

    experience: {
      eyebrow: 'Experience',
      roles: [
        { title: 'UI & Visual Designer', company: 'Arkipiù', period: '2025 – Present' },
        { title: 'UI & Web Designer', company: 'Groupline Shop', period: '2023 – 2025' },
        { title: 'Brand & Graphic Designer', company: 'ItAres', period: '2020 – 2023' },
        { title: 'Visual & Digital Designer', company: 'NWM Network', period: '2021 – 2023' },
        { title: 'Digital Illustrator / Visual & Information Design', company: 'INAIL / NWM Network', period: '2022 – 2024' }
      ]
    },

    education: {
      eyebrow: 'Education & continuous learning',
      description: 'My background combines formal education in graphic design with continuous specialization in UX/UI and digital product design.',
      courses: [
        { title: 'Google UX Design Professional Certificate', detail: 'Google, 2026' },
        { title: 'Interaction Design: Interface', detail: 'LinkedIn Learning, 2026' },
        { title: 'Figma Essentials', detail: 'LinkedIn Learning, 2026' },
        { title: 'UI Design', detail: 'Learnn, 2025' }
      ],
      studies: [
        { title: 'BA in Graphic Arts', detail: 'Accademia di Belle Arti', period: '2019–2022' },
        { title: 'Master in Concept Art, Design & 2D Color', detail: 'Rainbow Academy', period: '2022–2023' }
      ]
    },

    tools: {
      eyebrow: 'Tools',
      groups: [
        { title: 'UX/UI & Prototyping', items: ['Figma', 'FigJam'] },
        { title: 'Design', items: ['Adobe Photoshop', 'Adobe Illustrator', 'Adobe InDesign', 'PowerPoint'] },
        { title: 'Web', items: ['Wix Studio', 'WordPress', 'HTML5', 'CSS3', 'Visual Studio Code'] },
        { title: 'Workflow', items: ['Monday', 'Google Workspace', 'Jira', 'Trello'] },
        { title: 'AI', items: ['ChatGPT', 'Claude', 'Midjourney', 'Lovable'] }
      ],
      ticker: ['Figma', 'Wix Studio', 'HTML5', 'CSS3', 'Photoshop', 'Illustrator', 'InDesign', 'FigJam']
    },

    contact: {
      title: "Let's create clear digital experiences.",
      highlightedWord: 'experiences.',
      description: "I'm currently interested in opportunities across UI/UX Design, Visual UI Design and Product Design, where I can combine my visual background with interface and experience design.",
      cta: 'Get in touch'
    },

    footer: {
      copyright: '© 2026 Marica Mariniello',
      backToTop: 'Back to top ↑',
      linkedinTitle: 'LinkedIn',
      linkedinAriaLabel: 'Marica Mariniello on LinkedIn',
      behanceTitle: 'Behance',
      behanceAriaLabel: 'Marica Mariniello on Behance'
    },

    carousel: {
      previous: 'Previous',
      next: 'Next',
      previousAriaLabel: 'Show previous project',
      nextAriaLabel: 'Show next project',
      chooseProjectAriaLabel: 'Choose project',
      selectedWorkAriaLabel: 'Selected work',
      showProjectAriaLabel: 'Show project',
      openCaseStudyAriaLabel: 'Open case study'
    },

    cursor: {
      view: 'VIEW',
      flip: 'FLIP',
      back: 'BACK',
      drag: 'DRAG'
    },

    accessibility: {
      viewRelatedWork: 'View work related to'
    }
  };

  const PORTFOLIO_CONTENT_IT = JSON.parse(JSON.stringify(PORTFOLIO_CONTENT_EN));

  Object.assign(PORTFOLIO_CONTENT_IT.seo, {
    title: 'Marica Mariniello — UX/UI Designer e Visual Design Specialist',
    description: 'UX/UI Designer con una solida esperienza nel Visual Design: interfacce responsive, sistemi visivi, pattern UI riutilizzabili e design delivery.'
  });
  Object.assign(PORTFOLIO_CONTENT_IT.navigation, { work: 'Progetti', about: 'Chi sono', contact: 'Parliamone' });
  Object.assign(PORTFOLIO_CONTENT_IT.language, { label: 'Scegli la lingua del sito' });
  PORTFOLIO_CONTENT_IT.hero.words = ['UX / UI', 'VISUAL', 'SISTEMI', 'DESIGN'];
  Object.assign(PORTFOLIO_CONTENT_IT.badge, {
    microRight: ['PROFILO', 'DIGITALE'],
    roleSecondary: '+ Visual Design Specialist',
    status: 'DISPONIBILE',
    professionalId: 'ID PROFESSIONALE',
    contactDetails: 'CONTATTI',
    showBack: 'Mostra il retro del badge di Marica Mariniello',
    showFront: 'Mostra il fronte del badge di Marica Mariniello'
  });
  Object.assign(PORTFOLIO_CONTENT_IT.introduction, {
    eyebrow: 'Marica Mariniello — UX/UI Designer & Visual Design Specialist',
    visualKicker: 'UI × Visual Systems',
    displayTitleLead: 'Design with',
    displayTitleAccent: 'clarity.',
    displayTitleClose: 'Built with character.',
    title: 'Progetto esperienze digitali chiare e coerenti, unendo UI design, sistemi visivi e una solida esperienza nel graphic design.',
    description: 'Unisco oltre 6 anni di esperienza nel visual e digital design a più di 2 anni in UI e Web Design. Progetto siti e landing page responsive, lavorando su struttura dei contenuti, gerarchie visive e pattern UI, in collaborazione con Marketing e Sviluppo.',
    skills: ['UI Design', 'Design responsive', 'Sistemi visivi'],
    primaryCta: 'Guarda i progetti',
    secondaryCta: 'Chi sono',
    cvCta: 'Scarica il CV',
    experienceTag: '6+ anni · Visual & Digital',
    visualOrbitRight: 'RESPONSIVE',
    visualOrbitBottom: 'SISTEMI VISIVI',
    experienceLabel: 'anni nel visual e digital',
    interfaceLabel: 'anni dedicati a UI/Web'
  });
  Object.assign(PORTFOLIO_CONTENT_IT.work, {
    title: 'Portfolio',
    description: 'Cinque progetti tra product design, UI design, sistemi visivi e illustrazione editoriale.',
    mockupLabel: 'Mockup in arrivo',
    viewCaseStudy: 'Vedi il case study'
  });
  Object.assign(PORTFOLIO_CONTENT_IT.work.investmentProject, {
    title: 'Investment Screening Assistant',
    description: 'Un concept mobile per professionisti del Real Estate italiano che riunisce dati di mercato, area e urbanistica in un unico flusso di screening, con l’AI come supporto contestuale al giudizio professionale.',
    skills: ['Product Design', 'Ricerca UX', 'Data Visualization', 'AI UX']
  });
  Object.assign(PORTFOLIO_CONTENT_IT.work.projects[0], {
    title: 'Visual System per Eventi',
    description: 'Adattamento dell’identità Arkipiù a livrea dell’auto, tute dell’equipaggio e comunicazione dell’evento, mantenendo riconoscibilità e coerenza su supporti e scale differenti.',
    skills: ['Art Direction', 'Livery Design', 'Brand Application']
  });
  Object.assign(PORTFOLIO_CONTENT_IT.work.projects[1], {
    title: 'Corporate Website Redesign',
    description: 'Redesign end-to-end di un sito corporate Real Estate di 12 pagine, orientato a chiarire il posizionamento, migliorare la gerarchia dei contenuti e costruire un’esperienza responsive più coerente.',
    skills: ['UI Design', 'Architettura dell’informazione', 'Design responsive', 'Design QA'],
    stats: [
      { value: '12', label: 'pagine riprogettate' },
      { value: '+89%', label: 'visitatori unici' },
      { value: '+111%', label: 'sessioni organiche Google YoY' }
    ],
    note: 'Performance misurate nei 12 mesi successivi al redesign.'
  });
  Object.assign(PORTFOLIO_CONTENT_IT.work.projects[2], {
    title: 'Naili & Gatto Perry',
    description: 'Character art e illustrazioni per due edizioni di una pubblicazione educativa sulla salute e sicurezza sul lavoro, sviluppata nell’ambito del progetto “Sicuri e Connessi”.',
    skills: ['Illustrazione', 'Character Art', 'Fumetto', 'Concept Art']
  });
  Object.assign(PORTFOLIO_CONTENT_IT.work.projects[3], {
    title: 'Brand & Visual Identity',
    description: 'Progettazione di un’identità visiva per il settore delle costruzioni: dal simbolo e dalla palette cromatica alle applicazioni su materiali aziendali, abbigliamento e touchpoint digitali.',
    skills: ['Logo Design', 'Visual Identity', 'Brand Application']
  });
  Object.assign(PORTFOLIO_CONTENT_IT.about, {
    eyebrow: 'Chi sono',
    title: 'Progetto tra linguaggio visivo ed esperienza digitale',
    paragraphs: [
      'Sono una UX/UI Designer con una solida esperienza nel Visual e Graphic Design.',
      'Il mio percorso comprende siti corporate, landing page orientate alla conversione, identità visive, progetti editoriali e comunicazione digitale.',
      'Negli ultimi anni ho concentrato progressivamente il mio lavoro su interface design, esperienze responsive, architettura dell’informazione e sistemi UI riutilizzabili.',
      'Collaboro con Marketing, Sviluppo e stakeholder interni dalle prime decisioni su contenuti e design fino a implementazione, handoff e Design QA.'
    ]
  });
  PORTFOLIO_CONTENT_IT.capabilities.eyebrow = 'Competenze';
  PORTFOLIO_CONTENT_IT.capabilities.groups = [
    { title: 'UX', items: ['Architettura dell’informazione', 'User flow', 'Wireframing', 'Prototipazione', 'Analisi dei competitor', 'Feedback degli utenti', 'Design Thinking'] },
    { title: 'UI', items: ['UI responsive', 'Design mobile-first', 'Gerarchia visiva', 'Pattern UI', 'Componenti riutilizzabili', 'Fondamenti di Design System'] },
    { title: 'Delivery', items: ['Figma', 'Handoff per sviluppatori', 'Design QA', 'HTML / CSS', 'Wix Studio', 'QA cross-device'] },
    { title: 'Visual', items: ['Tipografia', 'Sistemi visivi', 'Coerenza di brand', 'Editorial Design', 'Adobe Creative Suite'] }
  ];
  Object.assign(PORTFOLIO_CONTENT_IT.approach, {
    eyebrow: 'Competenze principali',
    title: 'Dai sistemi visivi alle esperienze digitali',
    titleFirstLine: 'Dai sistemi visivi',
    titlePrefix: 'alle ',
    titleAccent: 'esperienze digitali',
    description: 'Collego direzione visiva e interface design tra prodotti digitali, identità di brand e comunicazione editoriale.',
    principles: [
      { number: '01', title: 'UX/UI Design', description: 'Interfacce responsive, architettura dell’informazione, user flow e sistemi UI riutilizzabili.', href: '/case-studies/arkipiu/' },
      { number: '02', title: 'Digital Design', description: 'Sistemi visivi e asset di comunicazione coerenti su tutti i touchpoint digitali.', href: '/case-studies/brand-digital-design/' },
      { number: '03', title: 'Brand Identity', description: 'Identità distintive, art direction e applicazioni flessibili per digitale e stampa.', href: '/case-studies/brand-digital-design/' },
      { number: '04', title: 'Editorial Design', description: 'Layout editoriali, brochure, poster e presentazioni costruiti con tipografia, griglie e una gerarchia visiva chiara.', href: '/case-studies/naili-gatto-perry/' }
    ]
  });
  PORTFOLIO_CONTENT_IT.experience.eyebrow = 'Esperienza';
  PORTFOLIO_CONTENT_IT.education.eyebrow = 'Formazione continua';
  PORTFOLIO_CONTENT_IT.education.description = 'Il mio percorso unisce una formazione accademica nel graphic design a una specializzazione continua in UX/UI e digital product design.';
  PORTFOLIO_CONTENT_IT.tools.eyebrow = 'Strumenti';
  Object.assign(PORTFOLIO_CONTENT_IT.contact, {
    title: "Let's create clear digital experiences.",
    highlightedWord: 'experiences.',
    description: 'Sono interessata a opportunità in UI/UX Design, Visual UI Design e Product Design, dove unire la mia esperienza visiva alla progettazione di interfacce ed esperienze.',
    cta: 'Get in touch'
  });
  Object.assign(PORTFOLIO_CONTENT_IT.footer, {
    backToTop: 'Torna su ↑',
    linkedinAriaLabel: 'Marica Mariniello su LinkedIn',
    behanceAriaLabel: 'Marica Mariniello su Behance'
  });
  Object.assign(PORTFOLIO_CONTENT_IT.carousel, {
    previous: 'Precedente',
    next: 'Successivo',
    previousAriaLabel: 'Mostra il progetto precedente',
    nextAriaLabel: 'Mostra il progetto successivo',
    chooseProjectAriaLabel: 'Scegli un progetto',
    selectedWorkAriaLabel: 'Progetti selezionati',
    showProjectAriaLabel: 'Mostra il progetto',
    openCaseStudyAriaLabel: 'Apri il case study'
  });
  Object.assign(PORTFOLIO_CONTENT_IT.cursor, { view: 'APRI', flip: 'GIRA', back: 'FRONTE', drag: 'TRASCINA' });
  PORTFOLIO_CONTENT_IT.accessibility.viewRelatedWork = 'Guarda i progetti relativi a';

  const languagePreference = (() => {
    try { return window.localStorage.getItem('portfolio-language') === 'it' ? 'it' : 'en'; }
    catch { return 'en'; }
  })();
  let PORTFOLIO_CONTENT = languagePreference === 'it' ? PORTFOLIO_CONTENT_IT : PORTFOLIO_CONTENT_EN;

  window.PORTFOLIO_CONTENTS = { en: PORTFOLIO_CONTENT_EN, it: PORTFOLIO_CONTENT_IT };
  window.PORTFOLIO_LANGUAGE = languagePreference;
  window.PORTFOLIO_CONTENT = PORTFOLIO_CONTENT;
  window.setPortfolioLanguage = (language) => {
    const nextLanguage = language === 'it' ? 'it' : 'en';
    if (nextLanguage === window.PORTFOLIO_LANGUAGE) return;
    try { window.localStorage.setItem('portfolio-language', nextLanguage); } catch {}
    window.PORTFOLIO_LANGUAGE = nextLanguage;
    document.querySelectorAll('[data-language-switch]').forEach((control) => {
      control.dataset.language = nextLanguage;
      control.querySelectorAll('button[data-language]').forEach((button) => {
        button.setAttribute('aria-pressed', String(button.dataset.language === nextLanguage));
      });
    });
    document.documentElement.classList.add('language-changing');
    window.setTimeout(() => window.location.reload(), 340);
  };

  const text = (element, value) => {
    if (element && value !== undefined) element.textContent = value;
  };

  const texts = (elements, values = []) => {
    Array.from(elements || []).forEach((element, index) => text(element, values[index]));
  };

  const markSection = (key, originalLabel) => {
    const marked = document.querySelector(`[data-content-section="${key}"]`);
    if (marked) return marked;
    const section = Array.from(document.querySelectorAll('section')).find((item) =>
      Array.from(item.querySelectorAll('p')).some((paragraph) => paragraph.textContent.trim() === originalLabel)
    );
    if (section) section.dataset.contentSection = key;
    return section;
  };

  const applyProject = (article, project) => {
    if (!article || !project) return;
    const title = article.querySelector('h3');
    const copy = title?.parentElement;
    const visual = article.firstElementChild;
    const visualText = visual?.querySelectorAll('p');
    if (visualText?.length) text(visualText[visualText.length - 1], project.name);
    const label = title?.previousElementSibling;
    if (label) text(label, `${project.number} — ${project.name}`);
    text(title, project.title);
    text(title?.nextElementSibling, project.description);
    Array.from(copy?.querySelectorAll('ul li') || []).forEach((item, index) => {
      const skill = project.skills?.[index];
      item.textContent = skill || '';
      item.hidden = !skill;
    });

    const stats = copy?.querySelectorAll('.grid-cols-3 > div');
    Array.from(stats || []).forEach((stat, index) => {
      text(stat.querySelector('p:first-child'), project.stats?.[index]?.value);
      text(stat.querySelector('p:last-child'), project.stats?.[index]?.label);
    });
    if (project.note) text(copy?.querySelector('.col-span-3'), project.note);
    const caseStudy = Array.from(copy?.querySelectorAll('a, button') || []).find((item) =>
      /case study/i.test(item.textContent)
    );
    text(caseStudy, PORTFOLIO_CONTENT.work.viewCaseStudy);
  };

  const applyContent = () => {
    const content = PORTFOLIO_CONTENT;

    document.documentElement.lang = window.PORTFOLIO_LANGUAGE;
    document.title = content.seo.title;
    document.querySelectorAll('meta[name="author"]').forEach((meta) => meta.content = content.seo.author);
    document.querySelectorAll('meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]').forEach((meta) => meta.content = content.seo.description);
    document.querySelectorAll('meta[property="og:title"], meta[name="twitter:title"]').forEach((meta) => meta.content = content.seo.title);

    const navigation = document.querySelectorAll('header nav a');
    const [brand, ...navLinks] = navigation;
    texts(navLinks, [content.navigation.work, content.navigation.about, content.navigation.contact]);
    if (brand && !brand.querySelector('.nav-brand__short')) {
      const full = document.createElement('span');
      full.className = 'nav-brand__full';
      full.textContent = content.navigation.logo;
      const short = document.createElement('span');
      short.className = 'nav-brand__short';
      short.textContent = content.navigation.logo.split(' ')[0];
      brand.setAttribute('aria-label', content.navigation.logo);
      brand.replaceChildren(full, short);
    }

    texts(document.querySelectorAll('#top > span'), content.hero.words);

    const introduction = document.querySelector('#top .hero-intro-copy');
    if (introduction) {
      text(introduction.querySelector('[data-intro="eyebrow"]'), content.introduction.eyebrow);
      text(introduction.querySelector('[data-intro="title-lead"]'), content.introduction.displayTitleLead);
      text(introduction.querySelector('[data-intro="title-accent"]'), content.introduction.displayTitleAccent);
      text(introduction.querySelector('[data-intro="title-close"]'), content.introduction.displayTitleClose);
      const title = introduction.querySelector('h1');
      if (title) {
        title.setAttribute('aria-label', [
          content.introduction.displayTitleLead,
          content.introduction.displayTitleAccent,
          content.introduction.displayTitleClose
        ].filter(Boolean).join(' '));
      }
      text(introduction.querySelector('[data-intro="description"]'), content.introduction.description);
      text(introduction.querySelector('[data-intro="primary-cta"]'), content.introduction.primaryCta);
      text(introduction.querySelector('[data-intro="secondary-cta"]'), content.introduction.secondaryCta);
    } else {
      const originalIntroduction = document.querySelector('#top + section:not(#work)');
      if (originalIntroduction) {
        const paragraphs = originalIntroduction.querySelectorAll('p');
        text(paragraphs[0], content.introduction.eyebrow);
        text(originalIntroduction.querySelector('h1'), content.introduction.title);
        text(paragraphs[1], content.introduction.description);
        texts(originalIntroduction.querySelectorAll('ul:first-of-type li'), content.introduction.skills);
        texts(originalIntroduction.querySelectorAll('a'), [content.introduction.primaryCta, content.introduction.secondaryCta, content.introduction.cvCta]);
        const tag = originalIntroduction.querySelector('img + span');
        text(tag, content.introduction.experienceTag);
      }
    }

    const work = document.querySelector('#work');
    if (work) {
      const heading = work.querySelector('h2');
      if (heading && heading.dataset.typeReveal !== 'true') heading.innerHTML = content.work.title.replace('\n', '<br>');
      const headerParagraph = heading?.parentElement?.querySelector('p');
      text(headerParagraph, content.work.description);
      work.querySelectorAll('.work-carousel-visual span, article > div:first-child span').forEach((label) => text(label, content.work.mockupLabel));
      const projectsByKey = new Map(content.work.projects.map((project) => [project.key, project]));
      Array.from(work.querySelectorAll('article:not([data-carousel-clone]):not([data-investment-project])'))
        .forEach((article, index) => applyProject(
          article,
          projectsByKey.get(article.dataset.projectKey) || content.work.projects[index]
        ));
      applyProject(work.querySelector('article[data-investment-project]'), content.work.investmentProject);
    }

    const about = document.querySelector('#about');
    if (about) {
      text(about.querySelector('p'), content.about.eyebrow);
      const aboutTitle = about.querySelector('h2');
      if (aboutTitle?.dataset.revealWords !== 'true') text(aboutTitle, content.about.title);
      texts(about.querySelectorAll('div:last-child > p'), content.about.paragraphs);
    }

    const capabilities = markSection('capabilities', 'Capabilities');
    if (capabilities) {
      text(capabilities.querySelector('p'), content.capabilities.eyebrow);
      Array.from(capabilities.querySelectorAll('h3')).forEach((heading, index) => {
        text(heading, content.capabilities.groups[index]?.title);
        texts(heading.parentElement?.querySelectorAll('li'), content.capabilities.groups[index]?.items);
      });
    }

    const approach = markSection('approach', 'Design approach');
    if (approach) {
      const topParagraphs = approach.querySelectorAll(':scope > div > p');
      text(topParagraphs[0], content.approach.eyebrow);
      const approachTitle = approach.querySelector('h2');
      if (approachTitle) {
        approachTitle.dataset.approachHeading = 'true';
        approachTitle.setAttribute('aria-label', content.approach.title);
        approachTitle.innerHTML = `<span class="approach-heading__first-line">${content.approach.titleFirstLine}</span><br><span class="approach-heading__second-line"><span class="approach-heading__prefix">${content.approach.titlePrefix}</span><span class="approach-heading__gradient">${content.approach.titleAccent}</span></span>`;
      }
      text(topParagraphs[1], content.approach.description);
      Array.from(approach.querySelectorAll('h3')).forEach((heading, index) => {
        const principle = content.approach.principles[index];
        const row = heading.parentElement;
        text(row?.querySelector('span'), principle?.number);
        text(heading, principle?.title);
        text(row?.querySelector('p'), principle?.description);
      });
    }

    const tools = markSection('tools', 'Tools');
    if (tools) {
      text(tools.querySelector('p'), content.tools.eyebrow);
      const groups = tools.querySelectorAll(':scope > div:first-child > div > div');
      Array.from(groups).forEach((group, index) => {
        text(group.querySelector('p'), content.tools.groups[index]?.title);
        texts(group.querySelectorAll('li'), content.tools.groups[index]?.items);
      });
      const tickerItems = tools.querySelectorAll('.ticker-track > div:first-child > span');
      texts(tickerItems, content.tools.ticker.map((item) => `${item}✦`));
      const duplicateTickerItems = tools.querySelectorAll('.ticker-track > div:last-child > span');
      texts(duplicateTickerItems, content.tools.ticker.map((item) => `${item}✦`));
    }

    const contact = document.querySelector('#contact');
    if (contact) {
      const contactTitle = contact.querySelector('h2');
      if (contactTitle && contactTitle.dataset.kineticReady !== 'true' && contactTitle.dataset.gradientReady !== 'true') {
        const prefix = content.contact.title.replace(content.contact.highlightedWord, '').trimEnd();
        contactTitle.innerHTML = `${prefix} <span class="italic">${content.contact.highlightedWord}</span>`;
      }
      text(contact.querySelector('h2 + p'), content.contact.description);
      const email = contact.querySelector('a[href^="mailto:"]');
      if (email) {
        email.href = content.links.email;
        text(email, content.contact.cta);
      }
    }

    const footer = document.querySelector('footer');
    if (footer) {
      text(footer.querySelector('p'), content.footer.copyright);
      text(footer.querySelector('a[href="#top"]'), content.footer.backToTop);
      const linkedIn = footer.querySelector('[data-linkedin-footer]');
      if (linkedIn) {
        linkedIn.href = content.links.linkedin;
        linkedIn.title = content.footer.linkedinTitle;
        linkedIn.setAttribute('aria-label', content.footer.linkedinAriaLabel);
      }
      const behance = footer.querySelector('[data-behance-footer]');
      if (behance) {
        behance.href = content.links.behance;
        behance.title = content.footer.behanceTitle;
        behance.setAttribute('aria-label', content.footer.behanceAriaLabel);
      }
    }
  };

  const applyAfterHydration = () => {
    applyContent();
    [220, 780, 1400].forEach((delay) => window.setTimeout(applyContent, delay));
  };

  const start = () => {
    if (typeof window.__whenPortfolioHydrated === 'function') {
      window.__whenPortfolioHydrated(applyAfterHydration);
      return;
    }
    applyAfterHydration();
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
