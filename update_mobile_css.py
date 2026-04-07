import re

with open("c:/Users/Usuario/Documents/react/pagina-basica-diler/style.css", "r", encoding="utf-8") as f:
    content = f.read()

new_media = """    @media (max-width: 768px) {
      :root {
        --radius-sm: 10px;
        --radius-md: 16px;
        --radius-lg: 24px;
      }
      
      /* Header */
      .header { padding: 0 20px; height: 70px; }
      .header.scrolled { height: 60px; background: rgba(14,14,14,0.95); box-shadow: 0 4px 30px rgba(0,0,0,0.5); }
      .logo-mark { width: 32px; height: 32px; border-radius: 8px; }
      .logo-name { font-size: 20px; }
      .logo-tagline { display: none; }
      .nav-links, .btn-contact { display: none; }
      .hamburger { display: flex; }
      
      /* Mobile Menu */
      .mobile-menu { inset: 70px 0 0 0; gap: 28px; background: rgba(5,5,5,0.98); }
      .mobile-menu a { font-size: 2.2rem; }
      .mobile-menu .btn { margin-top: 16px; width: 80%; justify-content: center; padding: 16px; font-size: 16px; }
      
      /* Hero */
      .hero { 
        padding: 90px 20px 40px; 
        display: flex;
        flex-direction: column;
        background: radial-gradient(circle at top, rgba(0,229,160,0.05) 0%, transparent 60%);
      }
      .hero-visual {
        order: 2;
        width: 100%;
        padding: 40px 0 20px;
      }
      .hero-car-wrap {
        max-width: 340px;
        margin: 0 auto;
      }
      .hero-car-wrap img {
        aspect-ratio: 16/10;
        filter: drop-shadow(0 20px 40px rgba(0,229,160,0.3));
      }
      .hero-car-glow {
        width: 80%;
        height: 40px;
        filter: blur(15px);
        bottom: -10px;
      }
      .hero-badge {
        top: auto;
        bottom: 15px;
        right: 10px;
        padding: 12px 16px;
        background: rgba(20,20,20,0.95);
        backdrop-filter: blur(10px);
        box-shadow: 0 10px 30px rgba(0,0,0,0.5);
        border: 1px solid rgba(255,255,255,0.08);
      }
      .hero-eyebrow { margin-bottom: 24px; justify-content: center; }
      .hero-title { font-size: clamp(3rem, 12vw, 4rem); text-align: center; }
      .hero-subtitle { font-size: 15px; margin: 24px auto 32px; text-align: center; color: #a0a0a0; }
      .hero-ctas { flex-direction: column; width: 100%; gap: 16px; padding: 0 10px; }
      .hero-ctas .btn { width: 100%; justify-content: center; padding: 16px; font-size: 15px; border-radius: 100px; }
      .hero-stats { 
        flex-direction: column; 
        gap: 24px; 
        align-items: center;
        padding-top: 32px;
        border-top-color: rgba(255,255,255,0.05);
      }
      .hero-stat-num { font-size: 2.2rem; }
      
      /* Sections */
      section { padding: 60px 20px; }
      .section-header { 
        flex-direction: column; 
        align-items: center; 
        text-align: center;
        gap: 16px; 
        margin-bottom: 40px;
      }
      .section-header .display-lg { font-size: 2.8rem; }
      .section-header .btn-ghost { display: none; }
      
      /* Marquee */
      .marquee-track { gap: 40px; }
      .marquee-item { font-size: 11px; }
      
      /* Vehicles Grid */
      .bento-grid { 
        grid-template-columns: 1fr; 
        gap: 24px; 
      }
      .car-card:nth-child(n) { grid-column: span 1; }
      .car-card { border-radius: var(--radius-lg); border: 1px solid rgba(255,255,255,0.04); background: linear-gradient(145deg, #141414 0%, #0d0d0d 100%); }
      .car-card-img { aspect-ratio: 16/10; }
      .car-card-info { padding: 24px; }
      .car-card-name { font-size: 1.5rem; margin-bottom: 14px; }
      .car-card-specs { gap: 12px; margin-bottom: 20px; max-height: none; }
      .spec-item { background: rgba(255,255,255,0.03); padding: 6px 10px; border-radius: 6px; }
      .spec-val { color: #d0d0d0; }
      .car-card-footer { padding-top: 16px; border-top-color: rgba(255,255,255,0.05); }
      .car-price { font-size: 1.4rem; color: var(--primary); }
      .car-btn { width: 44px; height: 44px; background: rgba(0,229,160,0.1); border-color: rgba(0,229,160,0.2); }
      
      /* Features */
      .features-grid { 
        grid-template-columns: 1fr; 
        gap: 16px; 
        background: transparent;
        border: none;
      }
      .feature-item { 
        padding: 32px 24px; 
        background: var(--bg-card); 
        border-radius: var(--radius-lg);
        border: 1px solid rgba(255,255,255,0.04);
        text-align: center;
        display: flex;
        flex-direction: column;
        align-items: center;
      }
      .feature-icon { 
        width: 56px; 
        height: 56px; 
        margin-bottom: 20px; 
        border-radius: 16px;
      }
      .feature-title { font-size: 1.3rem; }
      
      /* Testimonials */
      .testimonials-grid { 
        grid-template-columns: 1fr; 
        gap: 20px; 
      }
      .testimonial-card { padding: 28px; background: linear-gradient(135deg, #141414 0%, #080808 100%); }
      
      /* Trust/Map */
      .trust-grid { gap: 32px; }
      .trust-info { gap: 24px; text-align: center; align-items: center; }
      .trust-item { padding: 20px; width: 100%; border-radius: var(--radius-lg); align-items: center; flex-direction: column; text-align: center; }
      .trust-item-icon { margin-bottom: 8px; width: 48px; height: 48px; }
      .trust-map-wrap { border-radius: var(--radius-lg); }
      .trust-map-wrap iframe { height: 320px; }
      .map-pin-overlay { 
        top: auto; 
        bottom: 20px;
        left: 50%; 
        transform: translateX(-50%);
        padding: 12px 16px; 
        width: 85%;
        justify-content: center;
        border-radius: 100px;
        box-shadow: 0 10px 40px rgba(0,0,0,0.8);
      }
      
      /* CTA Banner */
      .cta-banner { padding: 60px 20px; }
      .cta-inner { padding: 40px 24px; border-radius: var(--radius-lg); }
      .cta-actions { 
        flex-direction: column; 
        align-items: stretch; 
        gap: 16px;
      }
      .cta-actions .btn { 
        width: 100%; 
        justify-content: center; 
        padding: 16px;
      }
      .cta-title { font-size: 2.2rem; }
      
      /* Footer */
      .footer { padding: 48px 20px 24px; }
      .footer-top { 
        grid-template-columns: 1fr; 
        gap: 32px; 
        margin-bottom: 32px;
      }
      .footer-brand { text-align: left; }
      .footer-brand p { max-width: 100%; font-size: 14px; }
      .footer-col { text-align: left; }
      .footer-col ul { align-items: flex-start; }
      .footer-bottom { 
        flex-direction: column; 
        gap: 16px; 
        text-align: left;
        align-items: flex-start;
      }
      .footer-legal { flex-wrap: wrap; justify-content: flex-start; gap: 20px; }
      
      /* WhatsApp Button */
      .whatsapp-btn { 
        bottom: 24px; 
        right: 24px; 
        width: 64px; 
        height: 64px; 
      }
      .whatsapp-btn svg { width: 32px; height: 32px; }
      .whatsapp-tooltip { display: none; }
    }"""

new_content = re.sub(r'@media \(max-width: 768px\) \{.+?(?=@media \(max-width: 400px\))', new_media + "\n\n    ", content, flags=re.DOTALL)

with open("c:/Users/Usuario/Documents/react/pagina-basica-diler/style.css", "w", encoding="utf-8") as f:
    f.write(new_content)
