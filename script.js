/**
 * Portfolio interactions
 * - Language toggle (EN/AR) with RTL support
 * - Mobile navigation toggle
 * - Header scroll state
 * - Active nav link on scroll
 * - Reveal-on-scroll animations
 * - Footer year
 */
(function () {
  'use strict';

  const header = document.getElementById('site-header');
  const toggle = document.getElementById('nav-toggle');
  const menu = document.getElementById('nav-menu');
  const navLinks = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const revealItems = Array.from(document.querySelectorAll('.reveal'));
  const yearEl = document.getElementById('year');
  const langToggle = document.getElementById('lang-toggle');
  const langToggleLabel = document.getElementById('lang-toggle-label');

  const translations = {
    en: {
      'brand.name': 'Abdulkarim',
      'nav.about': 'About',
      'nav.skills': 'Skills',
      'nav.experience': 'Experience',
      'nav.projects': 'Projects',
      'nav.education': 'Education',
      'nav.contact': 'Contact',
      'hero.eyebrow': 'Based in Riyadh, Saudi Arabia',
      'hero.title': 'Hi, I\'m <span class="text-accent">Abdulkarim</span><br />Al Shammari',
      'hero.subtitle': 'Junior Data Scientist',
      'hero.subtitle2': 'Python & Machine Learning',
      'hero.lead': 'I turn raw data into clear insights and practical solutions — from exploratory analysis and visualization to machine learning and Python-based applications.',
      'hero.cta': 'Get in touch',
      'hero.work': 'View my work',
      'hero.status': 'Open to opportunities',
      'hero.stat.projects': 'Projects',
      'hero.stat.roles': 'Roles',
      'hero.stat.degreeNum': 'BSc',
      'hero.stat.degree': 'CS Degree',
      'hero.scroll': 'Scroll',
      'name.full': 'Abdulkarim Al Shammari',
      'about.eyebrow': 'About me',
      'about.title': 'A bit about <span class="text-accent">who I am</span>',
      'about.p1': 'I\'m a <strong>Junior Data Scientist</strong> with a BSc in Computer Science and hands-on project experience in data analysis, visualization, classical machine learning, and Python-based application development.',
      'about.p2': 'I\'ve built analytical projects using <strong>Pandas</strong> and <strong>Plotly</strong>, as well as an internal records-management system using <strong>FastAPI</strong>, <strong>SQLAlchemy</strong>, and <strong>SQLite</strong>. I\'m passionate about applying data-driven methods to solve practical business problems and turning complex information into clear, actionable stories.',
      'about.location.label': 'Location',
      'about.location.value': 'Riyadh, Saudi Arabia',
      'about.languages.label': 'Languages',
      'about.languages.value': 'Arabic & English',
      'about.education.label': 'Education',
      'about.education.value': 'BSc Computer Science, Hail University',
      'about.focus.label': 'Focus',
      'about.focus.value': 'Data Science & Machine Learning',
      'skills.eyebrow': 'Skills',
      'skills.title': 'Tools &amp; technologies <span class="text-accent">I work with</span>',
      'skills.lead': 'A practical toolkit I use to analyze data, build models, and deliver useful applications.',
      'skills.programming': 'Programming',
      'skills.analysis': 'Data Analysis',
      'skills.viz': 'Visualization',
      'skills.ml': 'Machine Learning',
      'skills.ml.classical': 'Classical ML',
      'skills.ml.regression': 'Regression',
      'skills.ml.classification': 'Classification',
      'skills.db': 'Databases',
      'skills.web': 'Web & Environment',
      'skills.frontend': 'Front-End',
      'exp.eyebrow': 'Experience',
      'exp.title': 'Where I\'ve <span class="text-accent">contributed</span>',
      'exp.lead': 'Professional roles where I built practical skills in development and IT support.',
      'exp.hayat.date': 'May 2025',
      'exp.hayat.place': 'Riyadh, Saudi Arabia',
      'exp.hayat.role': 'IT Support Specialist',
      'exp.hayat.company': 'Hayat Health Care',
      'exp.hayat.p1': 'Installed and configured operating systems and business applications.',
      'exp.hayat.p2': 'Diagnosed and resolved hardware and software issues.',
      'exp.hayat.p3': 'Configured printers and supported endpoint connectivity.',
      'exp.hayat.p4': 'Connected computers to the organizational domain and maintained the company website.',
      'exp.fab.date': 'Sep 2020 – Nov 2020',
      'exp.fab.place': 'Hail, Saudi Arabia',
      'exp.fab.role': 'Web Developer (COOP)',
      'exp.fab.company': 'FABLAB Hail',
      'exp.fab.p1': 'Designed databases based on project requirements.',
      'exp.fab.p2': 'Developed user interfaces for web applications.',
      'exp.fab.p3': 'Integrated application interfaces with databases.',
      'proj.eyebrow': 'Projects',
      'proj.title': 'Things I\'ve <span class="text-accent">built &amp; explored</span>',
      'proj.lead': 'A selection of projects spanning data analysis, machine learning, and web application development.',
      'proj.tag.webapp': 'Web App',
      'proj.tag.data': 'Data Analysis',
      'proj.tag.ml': 'Machine Learning',
      'proj.p1.title': 'Administrative Circulars & Decisions System',
      'proj.p1.desc': 'An internal web application for managing administrative circulars and decisions, featuring department-based access permissions and automated Excel data import with an AI-assisted workflow to speed up processing.',
      'proj.p2.title': 'University Ranking Analysis',
      'proj.p2.desc': 'Compared three university-ranking systems using Pandas and Plotly, visualizing the results to support meaningful university comparisons and recommendations.',
      'proj.p3.title': 'Saudi Used Cars Prediction',
      'proj.p3.desc': 'Performed data cleaning and exploratory data analysis on Saudi used-car data, built a linear-regression prediction workflow, and presented insights through an interactive Streamlit app.',
      'proj.p4.title': 'Football Players Transfer Prediction',
      'proj.p4.desc': 'Developed regression and classification workflows to estimate football players\' transfer values and assign descriptive categories.',
      'proj.p5.title': 'Jadarat Jobs Analysis',
      'proj.p5.desc': 'Analyzed job market data from Jadarat (2023) and built a visual storytelling narrative to connect insights with clear, compelling visualizations.',
      'proj.p6.title': 'World Happiness Report',
      'proj.p6.desc': 'Analyzed global happiness data from 2015 to 2019 to explore trends and compare the happiest countries over time.',
      'edu.eyebrow': 'Education',
      'edu.title': 'Learning &amp; <span class="text-accent">credentials</span>',
      'edu.lead': 'The academic foundation and training that support my work in data and technology.',
      'edu.bsc.date': '2015 – 2021',
      'edu.bsc.title': 'BSc in Computer Science',
      'edu.bsc.place': 'Hail University · Hail, Saudi Arabia',
      'edu.bsc.note': 'Built a solid foundation in computing, programming, and problem solving.',
      'edu.tuwaiq.date': 'Oct 2024 – Nov 2024',
      'edu.tuwaiq.title': 'Data Science & Machine Learning',
      'edu.tuwaiq.place': 'Tuwaiq Academy · Riyadh, Saudi Arabia',
      'edu.tuwaiq.note': 'Hands-on training in NumPy, Pandas, visualization (Matplotlib, Seaborn, Plotly), classical ML, computer vision, NLP, SQL, and web scraping.',
      'edu.sce.date': 'Apr 2025 – Present',
      'edu.sce.title': 'Saudi Council of Engineers',
      'edu.sce.place': 'Specialist Membership · Saudi Arabia',
      'edu.sce.note': 'Official professional accreditation granting the legal right to practice the profession.',
      'edu.learn.date': 'Ongoing',
      'edu.learn.title': 'Continuous Learning',
      'edu.learn.place': 'Self-driven growth',
      'edu.learn.note': 'Always exploring new tools and ideas in data science, machine learning, and software development.',
      'contact.eyebrow': 'Contact',
      'contact.title': 'Let\'s <span class="text-accent">connect</span>',
      'contact.lead': 'I\'m open to new opportunities, collaborations, and interesting data problems. Feel free to reach out — I\'ll be happy to get in touch.',
      'contact.cta': 'Say hello',
      'contact.email.label': 'Email',
      'contact.phone.label': 'Phone',
      'contact.location.label': 'Location',
      'contact.location.value': 'Riyadh, Saudi Arabia',
      'footer.built': 'Built with care.'
    },
    ar: {
      'brand.name': 'عبدالكريم',
      'nav.about': 'نبذة عني',
      'nav.skills': 'المهارات',
      'nav.experience': 'الخبرة',
      'nav.projects': 'المشاريع',
      'nav.education': 'التعليم',
      'nav.contact': 'تواصل',
      'hero.eyebrow': 'مقيم في الرياض، المملكة العربية السعودية',
      'hero.title': 'مرحباً، أنا <span class="text-accent">عبدالكريم</span><br />آل شمري',
      'hero.subtitle': 'عالم بيانات مبتدئ',
      'hero.subtitle2': 'Python وتعلم الآلة',
      'hero.lead': 'أحوّل البيانات الخام إلى رؤى واضحة وحلول عملية — من التحليل الاستكشافي والتصور البياني إلى تعلم الآلة وتطوير التطبيقات المبنية بلغة Python.',
      'hero.cta': 'تواصل معي',
      'hero.work': 'استعرض أعمالي',
      'hero.status': 'متاح للفرص المهنية',
      'hero.stat.projects': 'مشاريع',
      'hero.stat.roles': 'مناصب',
      'hero.stat.degreeNum': 'بكالوريوس',
      'hero.stat.degree': 'علوم حاسب',
      'hero.scroll': 'تمرير',
      'name.full': 'عبدالكريم آل شمري',
      'about.eyebrow': 'نبذة عني',
      'about.title': 'لمحة عن <span class="text-accent">من أنا</span>',
      'about.p1': 'أنا <strong>عالم بيانات مبتدئ</strong> حاصل على درجة البكالوريوس في علوم الحاسب، ولدي خبرة عملية في مشاريع تحليل البيانات، والتصور البياني، وتعلم الآلة الكلاسيكي، وتطوير التطبيقات المبنية بلغة Python.',
      'about.p2': 'نفذت مشاريع تحليلية باستخدام <strong>Pandas</strong> و<strong>Plotly</strong>، بالإضافة إلى تطوير نظام داخلي لإدارة التعاميم والقرارات باستخدام <strong>FastAPI</strong> و<strong>SQLAlchemy</strong> و<strong>SQLite</strong>. أطمح إلى توظيف الأساليب المبنية على البيانات لحل مشكلات الأعمال العملية وتحويل المعلومات المعقدة إلى رؤى واضحة وقابلة للتنفيذ.',
      'about.location.label': 'الموقع',
      'about.location.value': 'الرياض، المملكة العربية السعودية',
      'about.languages.label': 'اللغات',
      'about.languages.value': 'العربية والإنجليزية',
      'about.education.label': 'التعليم',
      'about.education.value': 'بكالوريوس علوم حاسب، جامعة حائل',
      'about.focus.label': 'مجال التركيز',
      'about.focus.value': 'علم البيانات وتعلم الآلة',
      'skills.eyebrow': 'المهارات',
      'skills.title': 'الأدوات والتقنيات <span class="text-accent">التي أستخدمها</span>',
      'skills.lead': 'مجموعة أدوات عملية أستخدمها لتحليل البيانات وبناء النماذج وتقديم تطبيقات مفيدة.',
      'skills.programming': 'البرمجة',
      'skills.analysis': 'تحليل البيانات',
      'skills.viz': 'التصور البياني',
      'skills.ml': 'تعلم الآلة',
      'skills.ml.classical': 'تعلم الآلة الكلاسيكي',
      'skills.ml.regression': 'الانحدار',
      'skills.ml.classification': 'التصنيف',
      'skills.db': 'قواعد البيانات',
      'skills.web': 'الويب والبيئة التقنية',
      'skills.frontend': 'تطوير الواجهات الأمامية',
      'exp.eyebrow': 'الخبرة',
      'exp.title': 'محطات <span class="text-accent">ساهمت فيها</span>',
      'exp.lead': 'أدوار مهنية اكتسبت من خلالها مهارات عملية في التطوير والدعم التقني.',
      'exp.hayat.date': 'مايو 2025',
      'exp.hayat.place': 'الرياض، المملكة العربية السعودية',
      'exp.hayat.role': 'أخصائي دعم تقني',
      'exp.hayat.company': 'حياة للرعاية الصحية',
      'exp.hayat.p1': 'تثبيت وتهيئة أنظمة التشغيل والتطبيقات الخاصة بالعمل.',
      'exp.hayat.p2': 'تشخيص وحل مشكلات الأجهزة والبرمجيات.',
      'exp.hayat.p3': 'إعداد الطابعات ودعم اتصال الأجهزة الطرفية.',
      'exp.hayat.p4': 'ربط أجهزة الحاسب بنطاق المؤسسة وصيانة موقع الشركة.',
      'exp.fab.date': 'سبتمبر 2020 – نوفمبر 2020',
      'exp.fab.place': 'حائل، المملكة العربية السعودية',
      'exp.fab.role': 'مطوّر ويب (تدريب تعاوني)',
      'exp.fab.company': 'فابلاب حائل',
      'exp.fab.p1': 'تصميم قواعد البيانات بناءً على متطلبات المشروع.',
      'exp.fab.p2': 'تطوير واجهات المستخدم لتطبيقات الويب.',
      'exp.fab.p3': 'ربط واجهات التطبيق بقواعد البيانات.',
      'proj.eyebrow': 'المشاريع',
      'proj.title': 'أعمال <span class="text-accent">بنيتها واستكشفتها</span>',
      'proj.lead': 'مجموعة مختارة من المشاريع في تحليل البيانات وتعلم الآلة وتطوير تطبيقات الويب.',
      'proj.tag.webapp': 'تطبيق ويب',
      'proj.tag.data': 'تحليل بيانات',
      'proj.tag.ml': 'تعلم الآلة',
      'proj.p1.title': 'نظام التعاميم والقرارات الإدارية',
      'proj.p1.desc': 'تطبيق ويب داخلي لإدارة التعاميم والقرارات الإدارية، يتضمن صلاحيات وصول حسب الإدارة واستيرادًا آليًا لبيانات Excel مع مسار عمل مدعوم بالذكاء الاصطناعي لتسريع المعالجة.',
      'proj.p2.title': 'تحليل تصنيفات الجامعات',
      'proj.p2.desc': 'مقارنة بين ثلاثة أنظمة لتصنيف الجامعات باستخدام Pandas وPlotly، مع عرض النتائج بصريًا لدعم المقارنات والتوصيات.',
      'proj.p3.title': 'التنبؤ بأسعار السيارات المستعملة في السعودية',
      'proj.p3.desc': 'تنظيف البيانات وتحليلها استكشافيًا لبيانات السيارات المستعملة في السعودية، وبناء نموذج انحدار خطي للتنبؤ، وعرض النتائج عبر تطبيق Streamlit تفاعلي.',
      'proj.p4.title': 'التنبؤ بانتقالات لاعبي كرة القدم',
      'proj.p4.desc': 'تطوير نماذج انحدار وتصنيف لتقدير قيم انتقالات اللاعبين وتصنيفهم ضمن فئات وصفية.',
      'proj.p5.title': 'تحليل وظائف جدارات',
      'proj.p5.desc': 'تحليل بيانات سوق العمل من منصة جدارات (2023) وبناء سرد قصصي بصري يربط النتائج بعروض مرئية واضحة وجذابة.',
      'proj.p6.title': 'تقرير السعادة العالمي',
      'proj.p6.desc': 'تحليل بيانات السعادة العالمية من 2015 إلى 2019 لاستكشاف الاتجاهات ومقارنة أسعد الدول عبر الزمن.',
      'edu.eyebrow': 'التعليم',
      'edu.title': 'التعلّم <span class="text-accent">والمؤهلات</span>',
      'edu.lead': 'الأساس الأكاديمي والتدريب الذي يدعم عملي في البيانات والتقنية.',
      'edu.bsc.date': '2015 – 2021',
      'edu.bsc.title': 'بكالوريوس علوم الحاسب',
      'edu.bsc.place': 'جامعة حائل · حائل، المملكة العربية السعودية',
      'edu.bsc.note': 'بناء أساس متين في الحوسبة والبرمجة وحل المشكلات.',
      'edu.tuwaiq.date': 'أكتوبر 2024 – نوفمبر 2024',
      'edu.tuwaiq.title': 'علم البيانات وتعلم الآلة',
      'edu.tuwaiq.place': 'أكاديمية طويق · الرياض، المملكة العربية السعودية',
      'edu.tuwaiq.note': 'تدريب عملي على NumPy وPandas والتصور البياني (Matplotlib, Seaborn, Plotly) وتعلم الآلة الكلاسيكي والرؤية الحاسوبية ومعالجة اللغة الطبيعية وSQL واستخلاص البيانات من الويب.',
      'edu.sce.date': 'أبريل 2025 – حتى الآن',
      'edu.sce.title': 'الهيئة السعودية للمهندسين',
      'edu.sce.place': 'عضوية متخصص · المملكة العربية السعودية',
      'edu.sce.note': 'اعتماد مهني رسمي يمنح الحق النظامي لممارسة المهنة.',
      'edu.learn.date': 'مستمر',
      'edu.learn.title': 'تعلّم مستمر',
      'edu.learn.place': 'تطوير ذاتي',
      'edu.learn.note': 'أستكشف باستمرار أدوات وأفكارًا جديدة في علم البيانات وتعلم الآلة وتطوير البرمجيات.',
      'contact.eyebrow': 'تواصل',
      'contact.title': 'لنتواصل <span class="text-accent">معًا</span>',
      'contact.lead': 'أنا منفتح على الفرص الجديدة والتعاون وحل مشكلات البيانات المثيرة للاهتمام. يسعدني تواصلك معي.',
      'contact.cta': 'راسلني',
      'contact.email.label': 'البريد الإلكتروني',
      'contact.phone.label': 'الهاتف',
      'contact.location.label': 'الموقع',
      'contact.location.value': 'الرياض، المملكة العربية السعودية',
      'footer.built': 'صُمّم بعناية.'
    }
  };

  function getInitialLang() {
    try {
      const saved = localStorage.getItem('site-lang');
      if (saved === 'ar' || saved === 'en') return saved;
    } catch (e) { /* ignore */ }
    return 'en';
  }

  function applyLanguage(lang) {
    const dict = translations[lang] || translations.en;
    const isAr = lang === 'ar';

    document.documentElement.lang = lang;
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';
    document.body.classList.toggle('lang-ar', isAr);

    // Text nodes
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    // HTML content (for elements containing <span class="text-accent"> etc.)
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    // Toggle button
    if (langToggleLabel) {
      langToggleLabel.textContent = isAr ? 'EN' : 'AR';
    }
    if (langToggle) {
      langToggle.setAttribute('aria-label', isAr ? 'Switch to English' : 'التبديل إلى العربية');
      langToggle.setAttribute('title', isAr ? 'English' : 'العربية');
    }

    // Image alt text (for language toggle)
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-alt');
      if (dict[key] !== undefined) {
        el.setAttribute('alt', dict[key]);
      }
    });

    // Update meta description lightly
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', isAr
        ? 'عبدالكريم آل شمري — عالم بيانات مبتدئ متخصص في Python وتحليل البيانات وتعلم الآلة. موقع تعريفي وسيرة ذاتية.'
        : 'Abdulkarim Al Shammari — Junior Data Scientist specializing in Python, data analysis, and machine learning. Portfolio and resume.'
      );
    }

    document.title = isAr
      ? 'عبدالكريم آل شمري | عالم بيانات مبتدئ'
      : 'Abdulkarim Al Shammari | Junior Data Scientist';

    try { localStorage.setItem('site-lang', lang); } catch (e) { /* ignore */ }
  }

  let currentLang = getInitialLang();
  applyLanguage(currentLang);

  if (langToggle) {
    langToggle.addEventListener('click', function () {
      currentLang = currentLang === 'en' ? 'ar' : 'en';
      applyLanguage(currentLang);
    });
  }

  // Footer year
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Header scroll state
  function handleHeaderScroll() {
    if (!header) return;
    if (window.scrollY > 10) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  // Mobile menu
  function openMenu() {
    if (!toggle || !menu) return;
    toggle.classList.add('open');
    menu.classList.add('open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', currentLang === 'ar' ? 'إغلاق القائمة' : 'Close menu');
  }

  function closeMenu() {
    if (!toggle || !menu) return;
    toggle.classList.remove('open');
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', currentLang === 'ar' ? 'فتح القائمة' : 'Open menu');
  }

  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      const isOpen = menu.classList.contains('open');
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    // Close menu when a nav link is clicked
    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        closeMenu();
      });
    });

    // Close on Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('open')) {
        closeMenu();
        toggle.focus();
      }
    });

    // Close when clicking outside
    document.addEventListener('click', function (e) {
      if (!menu.classList.contains('open')) return;
      const withinHeader = header && header.contains(e.target);
      if (!withinHeader) {
        closeMenu();
      }
    });

    // Reset menu state when resizing to desktop
    let resizeTimer;
    window.addEventListener('resize', function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        if (window.innerWidth > 900) {
          closeMenu();
        }
      }, 100);
    });
  }

  // Active nav link on scroll (scrollspy)
  function updateActiveLink() {
    const offset = 120;
    let currentId = '';

    sections.forEach(function (section) {
      const top = section.offsetTop - offset;
      const bottom = top + section.offsetHeight;
      if (window.scrollY >= top && window.scrollY < bottom) {
        currentId = section.getAttribute('id');
      }
    });

    // If near bottom of page, mark last as active
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 60) {
      const last = sections[sections.length - 1];
      if (last) currentId = last.getAttribute('id');
    }

    navLinks.forEach(function (link) {
      const href = link.getAttribute('href');
      const isMatch = href === '#' + currentId;
      link.classList.toggle('active', isMatch);
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });
  window.addEventListener('load', updateActiveLink);
  updateActiveLink();

  // Reveal on scroll
  function revealAll() {
    revealItems.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (prefersReduced.matches) {
    revealAll();
  } else if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    revealItems.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback: show everything
    revealAll();
  }

  // Handle reduced-motion preference changes
  if (prefersReduced.addEventListener) {
    prefersReduced.addEventListener('change', function (e) {
      if (e.matches) revealAll();
    });
  }
})();
