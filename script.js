

    'use strict';

    /* ── Header scroll effect ── */
    const header = document.getElementById('header');
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 60);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    /* ── Hamburger / Mobile Menu ── */
    const hamburger   = document.getElementById('hamburger');
    const mobileMenu  = document.getElementById('mobileMenu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    const toggleMenu = (open) => {
      const isOpen = open ?? !mobileMenu.classList.contains('open');
      mobileMenu.classList.toggle('open', isOpen);
      hamburger.classList.toggle('active', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    };

    hamburger.addEventListener('click', () => toggleMenu());
    mobileLinks.forEach(link => link.addEventListener('click', () => toggleMenu(false)));

    /* ── Intersection Observer — Scroll Reveal ── */
    const revealEls = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach(el => observer.observe(el));

    /* ── Smooth anchor scroll ── */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const target = document.querySelector(anchor.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        
        const isMobile = window.innerWidth <= 768;
        const offsetTop = target.getBoundingClientRect().top + window.scrollY - (isMobile ? 64 : 80);
        
        window.scrollTo({ top: offsetTop, behavior: 'smooth' });
      });
    });

    /* ── Mobile: prevent zoom on input focus ── */
    if (window.matchMedia('(max-width: 768px)').matches) {
      document.querySelectorAll('input, select, textarea').forEach(el => {
        el.addEventListener('focus', () => {
          viewport.style.content = 'width=device-width, initial-scale=1, maximum-scale=1';
        });
        el.addEventListener('blur', () => {
          viewport.style.content = 'width=device-width, initial-scale=1';
        });
      });
    }

    /* ── Mobile: handle safe area for notched devices ── */
    if (window.matchMedia('(max-width: 768px)').matches) {
      document.documentElement.style.setProperty('--sat', 'env(safe-area-inset-top)');
      document.body.style.paddingBottom = 'env(safe-area-inset-bottom)';
    }

    /* ── WhatsApp magnetic hover effect ── */
    const waBtn = document.querySelector('.whatsapp-btn');
    if (waBtn) {
      document.addEventListener('mousemove', (e) => {
        const rect = waBtn.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top  + rect.height / 2;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const dist = Math.hypot(dx, dy);
        const range = 120;

        if (dist < range) {
          const strength = (range - dist) / range;
          waBtn.style.transform = `translate(${dx * strength * 0.35}px, ${dy * strength * 0.35}px) scale(1.08)`;
        } else {
          waBtn.style.transform = '';
        }
      });
    }

    /* ── Active nav link highlight on scroll ── */
    const sections  = document.querySelectorAll('section[id], div[id="contacto"]');
    const navLinks  = document.querySelectorAll('.nav-links a');

    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            navLinks.forEach(link => {
              link.style.color = link.getAttribute('href') === `#${entry.target.id}`
                ? 'var(--text)'
                : '';
            });
          }
        });
      },
      { threshold: 0.4 }
    );

    sections.forEach(s => navObserver.observe(s));
 