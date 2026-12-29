(() => {
  const STORAGE_KEY = 'aurora-lang';

  const translations = {
    en: {
      pageTitle: 'Aurora Space — Download',
      taglineLead: 'Your games. ',
      taglineAccent: 'One space.',
      subtitle: 'Access, manage, and launch your favorite games with Aurora — built for a smooth, distraction-free experience on Android.',
      labelLanguage: 'Language',
      labelHelp: 'Help',
      support: 'Support',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      missingLink: (arch) => `Download link for ${arch} is not set yet.`
    },
    id: {
      pageTitle: 'Aurora Space — Download',
      taglineLead: 'Game kamu. ',
      taglineAccent: 'Satu ruang.',
      subtitle: 'Akses, kelola, dan jalankan game favoritmu dengan Aurora — dirancang untuk pengalaman yang ringan dan fokus di Android.',
      labelLanguage: 'Bahasa',
      labelHelp: 'Bantuan',
      support: 'Support',
      openMenu: 'Buka menu',
      closeMenu: 'Tutup menu',
      missingLink: (arch) => `Link download untuk ${arch} belum diatur.`
    }
  };

  let currentLang = localStorage.getItem(STORAGE_KEY) === 'id' ? 'id' : 'en';
  let toastTimer = null;

  const menuToggle = document.getElementById('menu-toggle');
  const drawerClose = document.getElementById('drawer-close');
  const navDrawer = document.getElementById('nav-drawer');
  const drawerScrim = document.getElementById('drawer-scrim');
  const toastEl = document.getElementById('download-toast');
  const pageTagline = document.getElementById('page-tagline');
  const pageSubtitle = document.getElementById('page-subtitle');
  const labelLanguage = document.getElementById('label-language');
  const labelCommunity = document.getElementById('label-community');
  const textSupport = document.getElementById('text-support');
  const langButtons = document.querySelectorAll('.lang-option');
  const downloadButtons = document.querySelectorAll('.download-btn');

  function applyLanguage(lang) {
    currentLang = lang === 'id' ? 'id' : 'en';
    localStorage.setItem(STORAGE_KEY, currentLang);

    const copy = translations[currentLang];
    document.documentElement.lang = currentLang;
    document.title = copy.pageTitle;

    pageTagline.textContent = '';
    pageTagline.append(document.createTextNode(copy.taglineLead));
    const accent = document.createElement('span');
    accent.className = 'tagline__accent';
    accent.textContent = copy.taglineAccent;
    pageTagline.append(accent);

    pageSubtitle.textContent = copy.subtitle;
    labelLanguage.textContent = copy.labelLanguage;
    labelCommunity.textContent = copy.labelHelp;
    textSupport.textContent = copy.support;
    menuToggle.setAttribute('aria-label', copy.openMenu);
    drawerClose.setAttribute('aria-label', copy.closeMenu);

    langButtons.forEach((button) => {
      button.classList.toggle('is-active', button.getAttribute('data-lang') === currentLang);
    });
  }

  function setDrawerOpen(isOpen) {
    navDrawer.classList.toggle('is-open', isOpen);
    drawerScrim.classList.toggle('is-open', isOpen);
    navDrawer.setAttribute('aria-hidden', String(!isOpen));
    drawerScrim.setAttribute('aria-hidden', String(!isOpen));
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2800);
  }

  function loadDownloadLinks() {
    fetch(`downloads.json?t=${Date.now()}`, { cache: 'no-store' })
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (!data || typeof data !== 'object') {
          return;
        }
        downloadButtons.forEach((button) => {
          const arch = button.getAttribute('data-arch') || '';
          const rawUrl = data[arch];
          if (typeof rawUrl === 'string') {
            const url = rawUrl.trim();
            if (url && (url.startsWith('https://') || url.startsWith('http://'))) {
              button.setAttribute('href', url);
              button.setAttribute('rel', 'noopener noreferrer');
            }
          }
        });
      })
      .catch(() => {});
  }

  menuToggle.addEventListener('click', () => setDrawerOpen(true));
  drawerClose.addEventListener('click', () => setDrawerOpen(false));
  drawerScrim.addEventListener('click', () => setDrawerOpen(false));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navDrawer.classList.contains('is-open')) {
      setDrawerOpen(false);
    }
  });

  langButtons.forEach((button) => {
    button.addEventListener('click', () => {
      applyLanguage(button.getAttribute('data-lang'));
    });
  });

  downloadButtons.forEach((button) => {
    button.addEventListener('click', (event) => {
      const href = button.getAttribute('href') || '';
      if (href.startsWith('#download-')) {
        event.preventDefault();
        const arch = button.getAttribute('data-arch') || '';
        showToast(translations[currentLang].missingLink(arch));
      }
    });
  });

  applyLanguage(currentLang);
  loadDownloadLinks();
})();
