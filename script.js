(function () {
  const translations = {
    en: {
      pageTitle: 'Aurora Space — Download',
      subtitle: 'Choose your device architecture to start downloading.',
      language: 'Language',
      help: 'Help',
      support: 'Support',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      missingLink: (arch) => `Download link for ${arch} is not set yet.`
    },
    id: {
      pageTitle: 'Aurora Space — Download',
      subtitle: 'Pilih arsitektur perangkat kamu untuk mulai mengunduh.',
      language: 'Bahasa',
      help: 'Bantuan',
      support: 'Support',
      openMenu: 'Buka menu',
      closeMenu: 'Tutup menu',
      missingLink: (arch) => `Link download untuk ${arch} belum diatur.`
    }
  };

  let currentLang = localStorage.getItem('aurora-lang') === 'id' ? 'id' : 'en';

  const menuToggle = document.getElementById('menu-toggle');
  const drawerClose = document.getElementById('drawer-close');
  const drawer = document.getElementById('nav-drawer');
  const scrim = document.getElementById('drawer-scrim');
  const toast = document.getElementById('download-toast');
  const pageSubtitle = document.getElementById('page-subtitle');
  const labelLanguage = document.getElementById('label-language');
  const labelCommunity = document.getElementById('label-community');
  const textSupport = document.getElementById('text-support');
  const langButtons = document.querySelectorAll('.lang-option');

  let toastTimer = null;

  function applyLanguage(lang) {
    currentLang = lang === 'id' ? 'id' : 'en';
    localStorage.setItem('aurora-lang', currentLang);
    const t = translations[currentLang];
    document.documentElement.lang = currentLang;
    document.title = t.pageTitle;
    pageSubtitle.textContent = t.subtitle;
    labelLanguage.textContent = t.language;
    labelCommunity.textContent = t.help;
    textSupport.textContent = t.support;
    menuToggle.setAttribute('aria-label', t.openMenu);
    drawerClose.setAttribute('aria-label', t.closeMenu);

    langButtons.forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-lang') === currentLang);
    });
  }

  function setDrawerOpen(open) {
    drawer.classList.toggle('is-open', open);
    scrim.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    scrim.setAttribute('aria-hidden', String(!open));
    menuToggle.setAttribute('aria-expanded', String(open));
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2800);
  }

  menuToggle.addEventListener('click', () => setDrawerOpen(true));
  drawerClose.addEventListener('click', () => setDrawerOpen(false));
  scrim.addEventListener('click', () => setDrawerOpen(false));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
      setDrawerOpen(false);
    }
  });

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.getAttribute('data-lang'));
    });
  });

  document.querySelectorAll('.download-btn').forEach((button) => {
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
})();
