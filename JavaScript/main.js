/**
 * Krishna Jewellers — Main JavaScript
 */

(function () {
  'use strict';

  const DEBUG = false; // set true during development to enable console logs

  /* ---- Mobile viewport height fix (address bar resize) ---- */
  function setViewportHeight() {
    document.documentElement.style.setProperty('--vh', `${window.innerHeight * 0.01}px`);
  }

  setViewportHeight();
  window.addEventListener('resize', setViewportHeight, { passive: true });
  window.addEventListener('orientationchange', setViewportHeight);

  /* ---- Product Data (image-by-image categorization) ---- */
  const CATEGORY_LABELS = {
    bridal: 'Bridal',
    gold: 'Gold',
    diamond: 'Diamond',
    daily: 'Daily Wear',
    temple: 'Temple Style',
    silver: 'Silver & Pooja'
  };

  /* Each item reviewed and assigned by actual content in the photo */
  const PRODUCT_CATALOG = [
    { id: 1,  category: 'bridal',  title: 'South Indian Bridal Set' },
    { id: 2,  category: 'silver',  title: 'Silver Saraswati Idol' },
    { id: 3,  category: 'gold',    title: 'Purple Chandbali Earrings' },
    { id: 4,  category: 'diamond', title: 'Designer Ring Collection' },
    { id: 5,  category: 'silver',  title: 'Silver Radha Krishna Idol' },
    { id: 6,  category: 'temple',  title: 'Temple Style Lion Bangle' },
    { id: 7,  category: 'silver',  title: 'Silver Payal Anklets' },
    { id: 8,  category: 'silver',  title: 'Silver Pooja Thali Set' },
    { id: 9,  category: 'daily',   title: 'Gold Curb Chain Necklace' },
    { id: 10, category: 'silver',  title: 'Silver Payal Collection' },
    { id: 11, category: 'gold',    title: 'Ornate Gold Chain Necklace' },
    { id: 12, category: 'silver',  title: 'Silver Krishna & Cow Idol' },
    { id: 13, category: 'gold',    title: 'Gold Sapphire Bangles' },
    { id: 14, category: 'gold',    title: 'Gold Rudraksha Haaram Mala' },
    { id: 15, category: 'silver',  title: 'Silver Ganesha Idol' },
    { id: 16, category: 'silver',  title: 'Silver Elephant Figurine' },
    { id: 17, category: 'silver',  title: 'Brass Hanuman Idol' },
    { id: 18, category: 'diamond', title: 'Gemstone Ring Collection' },
    { id: 19, category: 'diamond', title: 'Silver Diamond Ring Set' },
    { id: 20, category: 'gold',    title: 'Gold Lion Pendant Chain' },
    { id: 21, category: 'daily',   title: 'Textured Gold Chain' },
    { id: 22, category: 'silver',  title: 'Silver Kamadhenu Idol' },
    { id: 23, category: 'bridal',  title: 'Diamond Bridal Choker Set' },
    { id: 24, category: 'bridal',  title: 'Traditional Gold Bridal Necklace' },
    { id: 25, category: 'gold',    title: 'Pearl Chandbali Earrings' },
    { id: 26, category: 'diamond', title: 'Diamond Engagement Ring Set' },
    { id: 27, category: 'diamond', title: 'Premium Ring Collection' },
    { id: 28, category: 'gold',    title: 'Gold Lion Head Bracelet' },
    { id: 29, category: 'silver',  title: 'Silver Lakshmi Idol' },
    { id: 30, category: 'gold',    title: 'Gold Spacer Chain Necklace' },
    { id: 31, category: 'diamond', title: 'Gold & Sapphire Statement Ring' },
    { id: 32, category: 'silver',  title: 'Silver Elephant Diya Lamps' },
    { id: 33, category: 'temple',  title: 'Temple Gold Ruby Necklace' },
    { id: 34, category: 'diamond', title: 'Ruby & Diamond Ring Collection' },
    { id: 35, category: 'silver',  title: 'Silver Goddess Idol' },
    { id: 36, category: 'daily',   title: '18K Gold Flat Chain' },
    { id: 37, category: 'silver',  title: 'Silver Kalash Pooja Set' },
    { id: 38, category: 'silver',  title: 'Silver Payal & Toe Rings' },
    { id: 39, category: 'bridal',  title: 'Diamond Collar Necklace Set' },
    { id: 40, category: 'bridal',  title: 'Traditional Bridal Gold Set' },
    { id: 41, category: 'temple',  title: 'Temple Peacock Necklace Set' },
    { id: 42, category: 'silver',  title: 'Silver Pooja Decorative Set' },
    { id: 43, category: 'bridal',  title: 'Complete Bridal Collection' },
    { id: 44, category: 'temple',  title: 'Gold Temple Payal Anklet' },
    { id: 45, category: 'temple',  title: 'Antique Temple Necklace Set' },
    { id: 46, category: 'silver',  title: 'Silver Sapphire Bangles' },
    { id: 47, category: 'diamond', title: 'Solitaire Diamond Rings' },
    { id: 48, category: 'diamond', title: 'Diamond Cocktail Rings' },
    { id: 49, category: 'temple',  title: 'Temple Jhumka Necklace Set' },
    { id: 50, category: 'silver',  title: 'Silver Ganesha Idol' },
    { id: 51, category: 'temple',  title: 'Temple Turquoise Necklace Set' }
  ];

  function buildProducts() {
    return PRODUCT_CATALOG.map(item => {
      const num = String(item.id).padStart(2, '0');
      const ext = item.id === 40 ? 'png' : 'jpeg';
      return {
        id: item.id,
        src: `Images/img${num}.jpg.${ext}`,
        title: item.title,
        category: item.category,
        label: CATEGORY_LABELS[item.category]
      };
    });
  }

  const products = buildProducts();
  let currentFilter = 'all';
  let visibleCount = 8;
  let lightboxIndex = 0;
  let filteredProducts = [...products];

  /* ---- DOM Elements ---- */
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');
  const header = document.getElementById('header');
  const heroSlider = document.getElementById('heroSlider');
  const heroPrev = document.getElementById('heroPrev');
  const heroNext = document.getElementById('heroNext');
  const heroDots = document.getElementById('heroDots');
  const filterTabs = document.getElementById('filterTabs');
  const collectionsGrid = document.getElementById('collectionsGrid');
  const collectionCount = document.getElementById('collectionCount');
  const loadMoreBtn = document.getElementById('loadMoreBtn');
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const backToTop = document.getElementById('backToTop');
  const testimonialSlider = document.getElementById('testimonialSlider');
  const testimonialDots = document.getElementById('testimonialDots');

  /* ---- Mobile Navigation ---- */
  if (hamburger && nav) {
    hamburger.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      hamburger.classList.toggle('active', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    nav.querySelectorAll('.nav__link').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  // Close mobile nav with Escape and trap focus while open
  if (hamburger && nav) {
    let navFocusHandler = null;
    function enableNavFocusTrap() {
      const focusable = Array.from(nav.querySelectorAll('a, button, input, [tabindex]:not([tabindex="-1"])')).filter(Boolean);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      first.focus();

      navFocusHandler = function (e) {
        if (e.key === 'Escape') {
          nav.classList.remove('open');
          hamburger.classList.remove('active');
          hamburger.setAttribute('aria-expanded', 'false');
          document.body.style.overflow = '';
          hamburger.focus();
          document.removeEventListener('keydown', navFocusHandler);
          navFocusHandler = null;
          return;
        }
        if (e.key === 'Tab') {
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      };

      document.addEventListener('keydown', navFocusHandler);
    }

    // observe nav open/close to enable/disable focus trap
    const navObserver = new MutationObserver(mutations => {
      mutations.forEach(m => {
        if (m.attributeName === 'class') {
          const isOpen = nav.classList.contains('open');
          if (isOpen && !navFocusHandler) enableNavFocusTrap();
          if (!isOpen && navFocusHandler) {
            document.removeEventListener('keydown', navFocusHandler);
            navFocusHandler = null;
          }
        }
      });
    });
    navObserver.observe(nav, { attributes: true });
  }

  /* ---- Active Nav on Scroll ---- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__link');

  function updateActiveNav() {
    if (!sections.length || !navLinks.length) return;
    const scrollY = window.scrollY + 120;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });

  /* ---- Header shadow on scroll ---- */
  if (header) {
    window.addEventListener('scroll', () => {
      header.style.boxShadow = window.scrollY > 10
        ? '0 4px 16px rgba(52, 78, 65, 0.14)'
        : '0 1px 3px rgba(52, 78, 65, 0.08)';
    }, { passive: true });
  }

  /* ---- Hero Slider ---- */
  if (heroSlider && heroDots && heroPrev && heroNext) {
    const heroSlides = heroSlider.querySelectorAll('.hero__slide');
    let heroIndex = 0;
    let heroTimer;

    function initHeroDots() {
      heroDots.innerHTML = '';
      heroSlides.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.className = `hero__dot${i === 0 ? ' active' : ''}`;
        dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
        dot.addEventListener('click', () => goToHeroSlide(i));
        heroDots.appendChild(dot);
      });
    }

    function goToHeroSlide(index) {
      heroSlides[heroIndex].classList.remove('active');
      heroDots.children[heroIndex]?.classList.remove('active');
      heroIndex = (index + heroSlides.length) % heroSlides.length;
      heroSlides[heroIndex].classList.add('active');
      heroDots.children[heroIndex]?.classList.add('active');
    }

    function startHeroAutoplay() {
      clearInterval(heroTimer);
      heroTimer = setInterval(() => goToHeroSlide(heroIndex + 1), 5500);
    }

    heroPrev.addEventListener('click', () => { goToHeroSlide(heroIndex - 1); startHeroAutoplay(); });
    heroNext.addEventListener('click', () => { goToHeroSlide(heroIndex + 1); startHeroAutoplay(); });
    initHeroDots();
    startHeroAutoplay();
  }

  /* ---- Collections Grid ---- */
  function renderProducts(append) {
    if (!append) collectionsGrid.innerHTML = '';
    const toShow = filteredProducts.slice(0, visibleCount);

    toShow.forEach((product, idx) => {
      if (append && idx < visibleCount - 8) return;
      const card = document.createElement('article');
      card.className = 'product-card';
      card.dataset.index = products.indexOf(product);
      card.innerHTML = `
        <div class="product-card__img-wrap">
          <img class="product-card__img" src="${product.src}" alt="${product.title}" loading="lazy">
          <span class="product-card__tag">${product.label}</span>
        </div>
        <div class="product-card__body">
          <h4 class="product-card__title">${product.title}</h4>
          <p class="product-card__meta">${product.label} · Visit store for price</p>
        </div>
      `;
      card.addEventListener('click', () => openLightbox(products.indexOf(product)));
      collectionsGrid.appendChild(card);
    });

    const label = currentFilter === 'all' ? 'all' : CATEGORY_LABELS[currentFilter];
    collectionCount.textContent = currentFilter === 'all'
      ? `Showing ${Math.min(visibleCount, filteredProducts.length)} of ${filteredProducts.length} pieces`
      : `Showing ${Math.min(visibleCount, filteredProducts.length)} ${label} pieces`;

    loadMoreBtn.style.display = visibleCount >= filteredProducts.length ? 'none' : 'inline-flex';
  }

  function setFilter(filter) {
    currentFilter = filter;
    visibleCount = 8;
    filteredProducts = filter === 'all'
      ? [...products]
      : products.filter(p => p.category === filter);

    filterTabs.querySelectorAll('.filter-tab').forEach(tab => {
      tab.classList.toggle('active', tab.dataset.filter === filter);
    });

    renderProducts(false);

    const collectionsSection = document.getElementById('collections');
    if (collectionsSection && window.location.hash.includes('collections')) {
      collectionsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  if (filterTabs) {
    filterTabs.addEventListener('click', e => {
      const tab = e.target.closest('.filter-tab');
      if (tab) setFilter(tab.dataset.filter);
    });
  }

  document.querySelectorAll('.category-card__btn').forEach(btn => {
    btn.addEventListener('click', () => {
      setFilter(btn.dataset.filter);
      document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  document.querySelectorAll('[data-filter-link]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      setFilter(link.dataset.filterLink);
      document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
      visibleCount += 8;
      renderProducts(true);
    });
  }

  renderProducts(false);

  /* ---- Lightbox ---- */
  if (lightbox && lightboxImg && lightboxCaption && lightboxClose && lightboxPrev && lightboxNext) {
    let lastFocusedEl = null;
    function openLightbox(index) {
      lastFocusedEl = document.activeElement;
      lightboxIndex = index;
      const product = products[lightboxIndex];
      lightboxImg.src = product.src;
      lightboxImg.alt = product.title;
      lightboxCaption.textContent = `${product.title} — ${product.label}`;
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
      // focus the close button
      lightboxClose.focus();
      enableLightboxFocusTrap();
    }

    function closeLightbox() {
      lightbox.hidden = true;
      document.body.style.overflow = '';
      disableLightboxFocusTrap();
      if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') lastFocusedEl.focus();
    }

    function navigateLightbox(dir) {
      lightboxIndex = (lightboxIndex + dir + products.length) % products.length;
      const product = products[lightboxIndex];
      lightboxImg.src = product.src;
      lightboxImg.alt = product.title;
      lightboxCaption.textContent = `${product.title} — ${product.label}`;
    }

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', () => navigateLightbox(-1));
    lightboxNext.addEventListener('click', () => navigateLightbox(1));
    lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

    function enableLightboxFocusTrap() {
      const focusable = Array.from(lightbox.querySelectorAll('a, button, input, textarea, select, [tabindex]:not([tabindex="-1"])')).filter(Boolean);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      // handler to trap Tab and handle Escape and arrow keys
      lightbox.__trapHandler = function (e) {
        if (e.key === 'Escape') { closeLightbox(); return; }
        if (e.key === 'ArrowLeft') { navigateLightbox(-1); return; }
        if (e.key === 'ArrowRight') { navigateLightbox(1); return; }
        if (e.key === 'Tab') {
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault(); last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault(); first.focus();
          }
        }
      };
      document.addEventListener('keydown', lightbox.__trapHandler);
    }

    function disableLightboxFocusTrap() {
      if (lightbox.__trapHandler) {
        document.removeEventListener('keydown', lightbox.__trapHandler);
        delete lightbox.__trapHandler;
      }
    }
  }

  /* ---- Testimonials ---- */
  let testimonialCards = [];
  let testimonialIndex = 0;
  if (testimonialSlider && testimonialDots) {
    testimonialCards = testimonialSlider.querySelectorAll('.testimonial-card');
    testimonialCards.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = `testimonial-dot${i === 0 ? ' active' : ''}`;
      dot.setAttribute('aria-label', `Testimonial ${i + 1}`);
      dot.addEventListener('click', () => goToTestimonial(i));
      testimonialDots.appendChild(dot);
    });

    function goToTestimonial(index) {
      testimonialCards[testimonialIndex].classList.remove('active');
      testimonialDots.children[testimonialIndex]?.classList.remove('active');
      testimonialIndex = index;
      testimonialCards[testimonialIndex].classList.add('active');
      testimonialDots.children[testimonialIndex]?.classList.add('active');
    }

    setInterval(() => goToTestimonial((testimonialIndex + 1) % testimonialCards.length), 6000);
  }

  /* ---- Contact Form Validation ---- */
  const validators = {
    name: val => val.trim().length >= 2 || 'Please enter your full name (min 2 characters).',
    phone: val => /^[\d\s+\-()]{10,15}$/.test(val.replace(/\s/g, '')) || 'Please enter a valid phone number.',
    email: val => !val || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) || 'Please enter a valid email address.',
    subject: val => val !== '' || 'Please select a subject.',
    message: val => val.trim().length >= 10 || 'Message must be at least 10 characters.',
    consent: val => val || 'Please agree to be contacted.'
  };

  function validateField(name) {
    const field = contactForm.elements[name];
    const errorEl = document.getElementById(`${name}Error`);
    if (!field || !errorEl) return true;

    const value = field.type === 'checkbox' ? field.checked : field.value;
    const result = validators[name](value);

    if (result === true) {
      field.classList.remove('error');
      errorEl.textContent = '';
      return true;
    }

    field.classList.add('error');
    errorEl.textContent = result;
    return false;
  }

  if (contactForm) {
    contactForm.querySelectorAll('input, select, textarea').forEach(field => {
      field.addEventListener('blur', () => validateField(field.name));
      field.addEventListener('input', () => {
        if (field.classList.contains('error')) validateField(field.name);
      });
    });

    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      if (formSuccess) formSuccess.hidden = true;

      const fields = ['name', 'phone', 'email', 'subject', 'message', 'consent'];
      const allValid = fields.every(f => validateField(f));

      if (!allValid) {
        const firstError = contactForm.querySelector('.error');
        firstError?.focus();
        return;
      }

  const formData = new FormData(contactForm);
  const data = Object.fromEntries(formData.entries());
  if (DEBUG) console.log('Form submitted:', data);

      contactForm.reset();
      if (formSuccess) {
        formSuccess.hidden = false;
        formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }

  /* ---- Back to Top ---- */
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---- Scroll Reveal ---- */
  const revealEls = document.querySelectorAll(
    '.section__header, .about__grid, .category-card, .why-card, .info-card, .contact-form, .owner-card'
  );
  revealEls.forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));

  /* ---- Touch swipe for hero (mobile) ---- */
  let touchStartX = 0;
  heroSlider.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  heroSlider.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 50) {
      goToHeroSlide(diff > 0 ? heroIndex + 1 : heroIndex - 1);
      startHeroAutoplay();
    }
  }, { passive: true });

  /* ---- Map lazy-load toggle handling ---- */
  (function setupMapToggle() {
    const contactMap = document.getElementById('contactMap');
    const mapToggleBtn = document.getElementById('mapToggleBtn');
    if (!contactMap || !mapToggleBtn) return;

    const iframe = contactMap.querySelector('iframe');
    if (!iframe) return;

    // We'll lazy-load the iframe: move its src to data-src and clear src
    const src = iframe.getAttribute('src') || '';
    if (src) {
      iframe.setAttribute('data-src', src);
      iframe.removeAttribute('src');
    }

    let loaded = false;
    mapToggleBtn.addEventListener('click', () => {
      // load iframe on first click
      if (!loaded) {
        const dataSrc = iframe.getAttribute('data-src');
        if (dataSrc) {
          iframe.setAttribute('src', dataSrc);
          loaded = true;
        }
      }

      // toggle visibility class
      const showing = contactMap.classList.toggle('show-iframe');
      mapToggleBtn.textContent = showing ? 'Hide map' : 'Show map';
    });
  })();

})();
