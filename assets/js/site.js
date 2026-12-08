(() => {
  const root = document.documentElement;
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  const storageKey = 'rz-color-theme';
  let preference;

  try {
    preference = localStorage.getItem(storageKey);
  } catch {
    // The current tab can still switch themes when storage is unavailable.
  }

  const currentTheme = () => preference === 'dark' || preference === 'light'
    ? preference
    : systemTheme.matches ? 'dark' : 'light';

  root.dataset.theme = currentTheme();

  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('.theme-toggle');
    const applyTheme = () => {
      const dark = currentTheme() === 'dark';
      root.dataset.theme = dark ? 'dark' : 'light';
      toggle.setAttribute('aria-pressed', String(dark));
      toggle.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
    };

    applyTheme();
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      preference = currentTheme() === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(storageKey, preference);
      } catch {
        // Keep the choice for this page.
      }
      applyTheme();
    });
    systemTheme.addEventListener('change', applyTheme);

    const header = document.querySelector('.site-header');
    const updateScrollPadding = () => {
      root.style.setProperty('--site-header-height', `${header.offsetHeight}px`);
    };
    updateScrollPadding();
    new ResizeObserver(updateScrollPadding).observe(header);

    const pronunciation = document.querySelector('.pronunciation-button');
    if (!pronunciation) return;

    const audio = document.querySelector('#name-pronunciation');
    const status = document.querySelector('.pronunciation-status');
    pronunciation.addEventListener('click', async () => {
      status.textContent = '';
      audio.currentTime = 0;
      try {
        await audio.play();
      } catch {
        status.textContent = 'Pronunciation audio could not play. Italian stress: ric-CAR-do zac-CO-ne.';
      }
    });
  });
})();
