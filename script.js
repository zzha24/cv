document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const body = document.body;
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  const themeToggle = document.getElementById('themeToggle');
  const THEME_KEY = 'cv-theme';
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

  /* ---------- 主题：默认跟随系统，手动切换后记忆 ---------- */
  const storedTheme = (() => {
    try { return localStorage.getItem(THEME_KEY); } catch (error) { return null; }
  })();

  const applyTheme = (theme) => {
    body.classList.toggle('dark-theme', theme === 'dark');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#183b56' : '#eaf4fb');
    themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
    themeToggle.setAttribute('aria-label', theme === 'dark' ? '切换到浅色主题' : '切换到深色主题');
  };

  applyTheme(storedTheme || (prefersDark.matches ? 'dark' : 'light'));

  themeToggle.addEventListener('click', () => {
    const next = body.classList.contains('dark-theme') ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem(THEME_KEY, next); } catch (error) { /* 隐私模式下忽略 */ }
  });

  if (!storedTheme) {
    prefersDark.addEventListener('change', (event) => applyTheme(event.matches ? 'dark' : 'light'));
  }

  /* ---------- 移动端菜单 ---------- */
  const closeNav = () => {
    nav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  };

  navToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeNav();
  });

  document.addEventListener('click', (event) => {
    if (!nav.classList.contains('open')) return;
    if (nav.contains(event.target) || navToggle.contains(event.target)) return;
    closeNav();
  });

  /* ---------- 锚点平滑滚动 ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href');
      if (targetId.length < 2) return;
      const target = document.querySelector(targetId);
      if (!target) return;
      event.preventDefault();
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      closeNav();
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  });

  /* ---------- 滚动进入动画与导航高亮 ---------- */
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((element) => revealObserver.observe(element));

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        document.querySelectorAll('.nav-link').forEach((link) => {
          const isActive = link.getAttribute('href') === `#${entry.target.id}`;
          link.classList.toggle('active', isActive);
          if (isActive) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    document.querySelectorAll('main section[id]').forEach((section) => sectionObserver.observe(section));
  } else {
    revealItems.forEach((element) => element.classList.add('in-view'));
  }

  /* ---------- 作品卡片跳转 ---------- */
  const projectDetails = {
    'ink-bamboo': { url: 'projects/ink-bamboo.html' },
    'street-life': { url: 'projects/street-life.html' },
    'field-study': { url: 'projects/field-study.html' }
  };

  const openProject = (card) => {
    const detail = projectDetails[card.dataset.project];
    if (detail) window.location.href = detail.url;
  };

  document.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('click', () => openProject(card));
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openProject(card);
      }
    });
  });

  /* ---------- 复制邮箱 ---------- */
  const copyButton = document.getElementById('copyEmail');
  if (copyButton) {
    const email = copyButton.dataset.email;
    const hint = copyButton.querySelector('.copy-hint');
    let resetTimer = 0;

    const setHint = (text) => {
      if (hint) hint.textContent = text;
    };

    copyButton.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(email);
        setHint('已复制 ✓');
      } catch (error) {
        setHint('请手动复制');
      }
      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => setHint('复制邮箱 ↗'), 2200);
    });
  }

  /* ---------- 头像倾斜 ---------- */
  const avatar = document.getElementById('avatar');
  if (avatar && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    avatar.addEventListener('pointermove', (event) => {
      const bounds = avatar.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      avatar.style.transform = `rotateX(${-y * 8}deg) rotateY(${x * 10}deg)`;
    });
    avatar.addEventListener('pointerleave', () => { avatar.style.transform = ''; });
  }

  /* ---------- 打印 / 存为 PDF ---------- */
  const printButton = document.getElementById('printCv');
  if (printButton) printButton.addEventListener('click', () => window.print());

  /* ---------- 页脚年份 ---------- */
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());

  root.classList.add('ready');
});
