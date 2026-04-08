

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

    /* ── Inventory Filters ── */
    function filterVehicles() {
      const brand = document.getElementById('filter-brand')?.value || '';
      const type = document.getElementById('filter-type')?.value || '';
      const price = document.getElementById('filter-price')?.value || '';
      const sort = document.getElementById('filter-sort')?.value || 'featured';
      
      const cards = document.querySelectorAll('.car-card');
      const vehicleCount = document.getElementById('vehicle-count');
      
      let visibleCards = Array.from(cards).filter(card => {
        const cardBrand = card.dataset.brand || '';
        const cardType = card.dataset.type || '';
        const cardPrice = parseInt(card.dataset.price) || 0;
        
        let matches = true;
        
        if (brand && cardBrand !== brand) matches = false;
        if (type && cardType !== type) matches = false;
        if (price && cardPrice > parseInt(price)) matches = false;
        
        return matches;
      });
      
      cards.forEach(card => card.classList.add('hidden'));
      
      if (sort === 'price-asc') {
        visibleCards.sort((a, b) => (parseInt(a.dataset.price) || 0) - (parseInt(b.dataset.price) || 0));
      } else if (sort === 'price-desc') {
        visibleCards.sort((a, b) => (parseInt(b.dataset.price) || 0) - (parseInt(a.dataset.price) || 0));
      } else if (sort === 'hp-desc') {
        visibleCards.sort((a, b) => (parseInt(b.dataset.hp) || 0) - (parseInt(a.dataset.hp) || 0));
      }
      
      visibleCards.forEach(card => card.classList.remove('hidden'));
      
      if (vehicleCount) {
        vehicleCount.textContent = visibleCards.length;
      }
      
      visibleCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
      });
    }
    
    window.filterVehicles = filterVehicles;
    
    function clearFilters() {
      const selects = document.querySelectorAll('.filter-select');
      selects.forEach(select => select.value = '');
      filterVehicles();
    }
    
    window.clearFilters = clearFilters;
    
    function filterByType(type) {
      const typeSelect = document.getElementById('filter-type');
      if (typeSelect) {
        typeSelect.value = type;
        filterVehicles();
        document.getElementById('vehiculos')?.scrollIntoView({ behavior: 'smooth' });
      }
    }
    
    window.filterByType = filterByType;
    
    /* ── Offer Countdown ── */
    function updateOfferCountdowns() {
      const offers = document.querySelectorAll('.offer-countdown[data-ends]');
      const now = new Date();
      
      offers.forEach(offer => {
        const endDate = new Date(offer.dataset.ends);
        const diff = endDate - now;
        
        if (diff > 0) {
          const days = Math.floor(diff / (1000 * 60 * 60 * 24));
          const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
          
          if (days > 0) {
            offer.textContent = `Termina en ${days} días`;
          } else if (hours > 0) {
            offer.textContent = `Termina en ${hours} horas`;
          }
        } else {
          offer.textContent = 'Oferta terminada';
        }
      });
    }
    
    updateOfferCountdowns();
    setInterval(updateOfferCountdowns, 60000);
    
    /* ── Track Contact Clicks ── */
    document.querySelectorAll('a[href*="wa.me"], a[href^="tel:"]').forEach(link => {
      link.addEventListener('click', () => {
        console.log('Lead: Contact click', { type: link.href.includes('wa.me') ? 'whatsapp' : 'phone' });
      });
    });
    
    /* ── Track Vehicle Views ── */
    document.querySelectorAll('.car-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.car-card');
        const brand = card?.querySelector('.car-card-brand')?.textContent || '';
        const model = card?.querySelector('.car-card-name')?.textContent || '';
        console.log('Lead: Vehicle view', { brand, model });
      });
    });
 