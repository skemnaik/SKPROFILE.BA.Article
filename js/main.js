/* ==========================================================================
   ENTERPRISE ARTICLE HUB - JAVASCRIPT CONTROLLER
   Author: Suresh Kemnaik
   Features: Theme Switcher, Reading Progress, TOC ScrollSpy, Copy Buttons,
             Client-side Search & Category Filtering
   ========================================================================== */

(function () {
  'use strict';

  // --- Theme Management ---
  const THEME_KEY = 'suresh_article_theme';
  const htmlEl = document.documentElement;
  const themeToggleBtns = document.querySelectorAll('.theme-toggle-btn');

  function initTheme() {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme) {
      setTheme(savedTheme);
    } else {
      // Default to dark or check system preference
      const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      setTheme(prefersDark ? 'dark' : 'light');
    }
  }

  function setTheme(theme) {
    if (theme === 'light') {
      htmlEl.setAttribute('data-theme', 'light');
      updateThemeIcons('light');
    } else {
      htmlEl.removeAttribute('data-theme');
      updateThemeIcons('dark');
    }
    localStorage.setItem(THEME_KEY, theme);
  }

  function toggleTheme() {
    const currentTheme = htmlEl.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    setTheme(currentTheme === 'light' ? 'dark' : 'light');
  }

  function updateThemeIcons(theme) {
    themeToggleBtns.forEach(btn => {
      btn.innerHTML = theme === 'light' 
        ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`
        : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`;
    });
  }

  themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', toggleTheme);
  });

  // --- Mobile Menu Toggle ---
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('mobile-open');
    });
  }

  // --- Reading Progress Tracker ---
  const progressBar = document.getElementById('reading-progress');
  if (progressBar) {
    window.addEventListener('scroll', () => {
      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight > 0) {
        const scrolled = (window.scrollY / docHeight) * 100;
        progressBar.style.width = scrolled + '%';
      }
    }, { passive: true });
  }

  // --- Copy Code & Prompt Snippet Functionality ---
  const copyButtons = document.querySelectorAll('.btn-copy-code');
  copyButtons.forEach(btn => {
    btn.addEventListener('click', async () => {
      const codeBlock = btn.closest('.code-container')?.querySelector('pre code');
      if (!codeBlock) return;
      const textToCopy = codeBlock.innerText;

      try {
        await navigator.clipboard.writeText(textToCopy);
        const originalText = btn.innerHTML;
        btn.innerHTML = `✓ Copied!`;
        btn.style.color = '#10b981';
        btn.style.borderColor = '#10b981';
        setTimeout(() => {
          btn.innerHTML = originalText;
          btn.style.color = '';
          btn.style.borderColor = '';
        }, 2000);
      } catch (err) {
        console.error('Failed to copy text: ', err);
      }
    });
  });

  // --- Table of Contents Active ScrollSpy ---
  const tocLinks = document.querySelectorAll('.toc-link');
  if (tocLinks.length > 0) {
    const headings = Array.from(document.querySelectorAll('.article-body h2, .article-body h3'));

    function updateTOC() {
      const scrollPos = window.scrollY + 120;
      let currentHeadingId = '';

      for (let i = 0; i < headings.length; i++) {
        if (headings[i].offsetTop <= scrollPos) {
          currentHeadingId = headings[i].id;
        } else {
          break;
        }
      }

      tocLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === '#' + currentHeadingId) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
    }

    window.addEventListener('scroll', updateTOC, { passive: true });
    updateTOC();
  }

  // --- Homepage Search & Category Filter ---
  const searchInput = document.getElementById('article-search-input');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const articleCards = document.querySelectorAll('.article-card');

  function filterArticles() {
    if (!articleCards.length) return;

    const searchTerm = (searchInput ? searchInput.value : '').toLowerCase().trim();
    const activeFilterBtn = document.querySelector('.filter-btn.active');
    const activeCategory = activeFilterBtn ? activeFilterBtn.getAttribute('data-filter') : 'all';

    let matchCount = 0;

    articleCards.forEach(card => {
      const title = (card.querySelector('.article-card-title')?.textContent || '').toLowerCase();
      const snippet = (card.querySelector('.article-card-snippet')?.textContent || '').toLowerCase();
      const skill = (card.querySelector('.meta-core-skill')?.textContent || '').toLowerCase();
      const category = card.getAttribute('data-category') || '';

      const matchesSearch = !searchTerm || 
        title.includes(searchTerm) || 
        snippet.includes(searchTerm) || 
        skill.includes(searchTerm);

      const matchesCategory = activeCategory === 'all' || category === activeCategory;

      if (matchesSearch && matchesCategory) {
        card.style.display = 'flex';
        matchCount++;
      } else {
        card.style.display = 'none';
      }
    });

    const noResultsEl = document.getElementById('no-search-results');
    if (noResultsEl) {
      noResultsEl.style.display = matchCount === 0 ? 'block' : 'none';
    }
  }

  if (searchInput) {
    searchInput.addEventListener('input', filterArticles);
  }

  if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        filterArticles();
      });
    });
  }

  // Initialize Theme on load
  initTheme();
})();

