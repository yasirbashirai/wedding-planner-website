/* ========================================
   NIKKAH & BEYOND - Professional JS
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ===== PRELOADER =====
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => preloader.classList.add('hidden'), 1800);
  });
  setTimeout(() => preloader.classList.add('hidden'), 4000); // Fallback

  // ===== CUSTOM CURSOR =====
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');

  if (window.matchMedia('(hover: hover) and (min-width: 769px)').matches && cursor && follower) {
    let mx = 0, my = 0, fx = 0, fy = 0;

    document.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      cursor.style.left = mx + 'px';
      cursor.style.top = my + 'px';
    });

    (function animateFollower() {
      fx += (mx - fx) * 0.12;
      fy += (my - fy) * 0.12;
      follower.style.left = fx + 'px';
      follower.style.top = fy + 'px';
      requestAnimationFrame(animateFollower);
    })();

    document.querySelectorAll('a, button, input, textarea, select, .portfolio-item, .service-card').forEach(el => {
      el.addEventListener('mouseenter', () => { cursor.classList.add('hover'); follower.classList.add('hover'); });
      el.addEventListener('mouseleave', () => { cursor.classList.remove('hover'); follower.classList.remove('hover'); });
    });
  }

  // ===== HEADER SCROLL =====
  const header = document.getElementById('header');
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 60);
    backToTop.classList.toggle('visible', y > 500);
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ===== MOBILE NAV =====
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    nav.classList.toggle('open');
    document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
  });

  nav.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      nav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // ===== SMOOTH SCROLL =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // ===== ACTIVE NAV LINK =====
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 120;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(l => l.classList.remove('active'));
        const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
        if (activeLink) activeLink.classList.add('active');
      }
    });
  });

  // ===== HERO SLIDER =====
  const slides = document.querySelectorAll('.hero-slide');
  const slideDots = document.querySelectorAll('.slide-dot');
  let currentSlide = 0;
  let slideInterval;

  function goToSlide(i) {
    slides.forEach(s => s.classList.remove('active'));
    slideDots.forEach(d => d.classList.remove('active'));
    currentSlide = i;
    slides[currentSlide].classList.add('active');
    slideDots[currentSlide].classList.add('active');
  }

  function nextSlide() {
    goToSlide((currentSlide + 1) % slides.length);
  }

  function startSlider() {
    slideInterval = setInterval(nextSlide, 6000);
  }

  slideDots.forEach(dot => {
    dot.addEventListener('click', () => {
      clearInterval(slideInterval);
      goToSlide(parseInt(dot.dataset.slide));
      startSlider();
    });
  });

  startSlider();

  // ===== SCROLL ANIMATIONS (AOS-like) =====
  const aosElements = document.querySelectorAll('[data-aos]');

  const aosObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.getAttribute('data-aos-delay') || 0;
        setTimeout(() => {
          entry.target.classList.add('aos-animate');
        }, parseInt(delay));
        aosObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  aosElements.forEach(el => aosObserver.observe(el));

  // ===== COUNTER ANIMATION =====
  const counters = document.querySelectorAll('[data-count]');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count);
        const duration = 2000;
        const startTime = performance.now();

        function easeOutQuart(t) { return 1 - Math.pow(1 - t, 4); }

        function updateCounter(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const easedProgress = easeOutQuart(progress);
          el.textContent = Math.floor(easedProgress * target);

          if (progress < 1) {
            requestAnimationFrame(updateCounter);
          } else {
            el.textContent = target;
          }
        }

        requestAnimationFrame(updateCounter);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => counterObserver.observe(c));

  // ===== TESTIMONIAL SLIDER =====
  const testimonials = document.querySelectorAll('.testimonial');
  const testPrev = document.getElementById('testPrev');
  const testNext = document.getElementById('testNext');
  const testDotsContainer = document.getElementById('testDots');
  let currentTest = 0;
  let testAutoInterval;

  // Create dots
  testimonials.forEach((_, i) => {
    const dot = document.createElement('span');
    dot.classList.add('dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => { goToTest(i); resetTestAuto(); });
    testDotsContainer.appendChild(dot);
  });

  const testDots = testDotsContainer.querySelectorAll('.dot');

  function goToTest(i) {
    testimonials.forEach(t => t.classList.remove('active'));
    testDots.forEach(d => d.classList.remove('active'));
    currentTest = i;
    testimonials[currentTest].classList.add('active');
    testDots[currentTest].classList.add('active');
  }

  function resetTestAuto() {
    clearInterval(testAutoInterval);
    testAutoInterval = setInterval(() => goToTest((currentTest + 1) % testimonials.length), 6000);
  }

  testPrev.addEventListener('click', () => {
    goToTest((currentTest - 1 + testimonials.length) % testimonials.length);
    resetTestAuto();
  });

  testNext.addEventListener('click', () => {
    goToTest((currentTest + 1) % testimonials.length);
    resetTestAuto();
  });

  resetTestAuto();

  // ===== PORTFOLIO FILTER =====
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      portfolioItems.forEach((item, index) => {
        const category = item.dataset.category;
        const shouldShow = filter === 'all' || category === filter;

        if (shouldShow) {
          item.classList.remove('hidden');
          item.style.animation = `fadeInUp 0.5s ${index * 0.05}s both`;
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  // ===== LIGHTBOX =====
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxInfo = document.getElementById('lightboxInfo');
  const lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('.portfolio-zoom').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const item = btn.closest('.portfolio-item');
      const img = item.querySelector('img');
      const title = item.querySelector('h3').textContent;

      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxInfo.textContent = title;
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  // ===== CONTACT FORM =====
  const form = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Basic validation
    const required = form.querySelectorAll('[required]');
    let valid = true;
    required.forEach(field => {
      if (!field.value.trim()) {
        valid = false;
        field.style.borderColor = '#e74c3c';
        field.addEventListener('input', () => { field.style.borderColor = ''; }, { once: true });
      }
    });

    // Email validation
    const email = form.querySelector('#email');
    if (email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      valid = false;
      email.style.borderColor = '#e74c3c';
    }

    if (!valid) return;

    // Simulate submission
    const originalHTML = submitBtn.innerHTML;
    submitBtn.classList.add('loading');
    submitBtn.innerHTML = '<span>Sending...</span> <i class="fas fa-spinner fa-spin"></i>';

    setTimeout(() => {
      submitBtn.classList.remove('loading');
      submitBtn.classList.add('success');
      submitBtn.innerHTML = '<span>Message Sent!</span> <i class="fas fa-check"></i>';

      // Show success notification
      showNotification('Thank you! We\'ll get back to you within 24 hours.', 'success');

      setTimeout(() => {
        submitBtn.classList.remove('success');
        submitBtn.innerHTML = originalHTML;
        form.reset();
      }, 4000);
    }, 2000);
  });

  // ===== NOTIFICATION SYSTEM =====
  function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
      position: fixed; top: 100px; right: 30px; z-index: 10001;
      background: ${type === 'success' ? '#4caf50' : '#333'}; color: white;
      padding: 16px 28px; border-radius: 12px;
      font-size: 14px; font-weight: 500;
      box-shadow: 0 10px 40px rgba(0,0,0,0.2);
      transform: translateX(120%); transition: transform 0.5s cubic-bezier(0.22,1,0.36,1);
      display: flex; align-items: center; gap: 10px;
      max-width: 400px;
    `;
    notification.innerHTML = `<i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i> ${message}`;
    document.body.appendChild(notification);

    requestAnimationFrame(() => {
      notification.style.transform = 'translateX(0)';
    });

    setTimeout(() => {
      notification.style.transform = 'translateX(120%)';
      setTimeout(() => notification.remove(), 500);
    }, 5000);
  }

  // ===== PARALLAX HERO =====
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const heroContent = document.querySelector('.hero-content');
    if (heroContent && scrolled < window.innerHeight) {
      heroContent.style.transform = `translateY(${scrolled * 0.25}px)`;
      heroContent.style.opacity = 1 - (scrolled / window.innerHeight) * 0.6;
    }
  });

  // ===== SERVICE CARD HOVER TILT =====
  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      if (window.innerWidth <= 768) return;
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
      card.style.transform = `perspective(1000px) rotateY(${x}deg) rotateX(${-y}deg) translateY(-10px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // ===== NEWSLETTER FORM =====
  const newsletterForms = document.querySelectorAll('.newsletter-form');
  newsletterForms.forEach(nf => {
    nf.addEventListener('submit', e => {
      e.preventDefault();
      showNotification('Thanks for subscribing! Stay tuned for inspiration.', 'success');
      nf.reset();
    });
  });

});

// Fade in animation keyframe (used by portfolio filter)
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(style);
