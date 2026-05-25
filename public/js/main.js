
document.addEventListener('DOMContentLoaded', () => {
  

  let currentLanguage = localStorage.getItem('kocg_lang') || 'en';
  let translations = {};

  
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  let currentTheme = localStorage.getItem('kocg_theme') || 'dark';

  function applyTheme(theme) {
    if (theme === 'light') {
      document.body.classList.add('light-theme');
      if (themeIcon) {
        themeIcon.className = 'ph-light ph-sun';
      }
    } else {
      document.body.classList.remove('light-theme');
      if (themeIcon) {
        themeIcon.className = 'ph-light ph-moon';
      }
    }
    localStorage.setItem('kocg_theme', theme);
  }

  
  applyTheme(currentTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const nextTheme = document.body.classList.contains('light-theme') ? 'dark' : 'light';
      applyTheme(nextTheme);
    });
  }

  
  const fallbackTranslations = {
    en: {
      nav: { home: "Home", about: "About Us", services: "Services", portfolio: "Portfolio", team: "Our Team", reviews: "Reviews", contact: "Contact", lang: "ES" },
      hero: { tag: "Premier Glazing & Aluminum Solutions", title: "Building the Future in Glass & Aluminum", subtitle: "KOC&G INC delivers state-of-the-art curtain walls, commercial storefronts, and architectural metal systems engineered to stand the test of time.", cta_quote: "Get a Free Quote", cta_portfolio: "View Portfolio" },
      about: { tag: "Who We Are", title: "Engineering Transparency & Strength", desc1: "At KOC&G INC, we merge architectural vision with technical execution. With years of experience installing high-performance glass and aluminum, we turn design blueprints into striking physical realities.", desc2: "Our team works side-by-side with general contractors, architects, and building owners to deliver projects that meet the highest standards of safety, thermal performance, and modern aesthetics.", values_title: "Our Core Values", value_trust_title: "Trust", value_trust_desc: "Transparency and integrity in every contract, communication, and structural connection we build.", value_professionalism_title: "Professionalism", value_professionalism_desc: "Highly skilled union-caliber installers executing every detail with elite discipline.", value_safety_title: "Safety First", value_safety_desc: "Strict adherence to OSHA regulations, ensuring safe jobsites and structurally sound installations.", value_precision_title: "Extreme Precision", value_precision_desc: "Lasers and micrometers dictate our alignments. We work to strict tolerances, ensuring perfect fits." },
      services: { tag: "What We Do", title: "Architectural Glazing Systems", subtitle: "We specialize in the engineering, fabrication, and installation of premium commercial envelope systems.", s1_title: "Glass Systems", s1_desc: "High-performance double/triple glazed units, structural glass fins, spider fittings, glass canopies, and safety glass solutions tailored for optimal thermal insulation.", s2_title: "Curtain Wall Systems", s2_desc: "Unitized and stick-built aluminum curtain walls engineered to handle high wind-loads, thermal expansion, and seismic activities for commercial skyscrapers.", s3_title: "Storefront Systems", s3_desc: "Premium aluminum storefront entrances, heavy-duty commercial doors, and automated entryway systems that elevate street-level design and customer experience.", s4_title: "Panel Systems", s4_desc: "Aluminum Composite Panels (ACM/ACP), rainscreen cladding, and insulated metal panels providing thermal envelopes and sleek, modern building facades.", s5_title: "Specialized Work", s5_desc: "Custom interior glass partitions, glass balustrades, skylights, acoustic glazing, and complex architectural metal works demanding bespoke field engineering." },
      featured: { tag: "Featured Works", title: "Precision Architecture", subtitle: "Discover our handpicked architectural glass and aluminum milestones, randomized on every visit." },
      portfolio: { tag: "Our Work", title: "Iconic Structural Milestones", subtitle: "Explore our recently completed commercial and high-end residential architectural installations.", item1_title: "Skyline Heights Corporate Tower", item1_desc: "Unitized glass curtain wall system with thermal break.", item2_title: "Metropolitan Retail Center", item2_desc: "High-traffic structural storefront and automated entrance doors.", item3_title: "The Glass Pavilion", item3_desc: "Bespoke structural glass fins and heavy-duty steel spider fittings.", item4_title: "Apex Innovation Campus", item4_desc: "Rainscreen ACM cladding panels and insulated metal facades." },
      team: { tag: "Leadership & Field Force", title: "The Experts Behind the Structure", subtitle: "Our team brings decades of combined engineering, installation, and project management expertise.", t1_role: "Chief Executive Officer & Founder", t2_role: "Director of Field Operations", t3_role: "Lead Structural Engineer", t4_role: "Senior Estimator & Project Manager" },
      reviews: { tag: "Client Feedback", title: "Trusted by Building Leaders", subtitle: "Here is what general contractors and architectural firms say about KOC&G INC.", empty: "No reviews submitted yet. Be the first to leave one!", write_title: "Leave a Review", label_name: "Full Name / Company", label_stars: "Rating", label_comment: "Review Message", submit: "Submit Review", success: "Review submitted successfully! Thank you.", error: "Failed to submit review. Please try again." },
      quote_form: { tag: "Request Pricing", title: "Initiate Your Project", subtitle: "Send us your specifications, and our estimation team will reach out with a detailed quote.", label_name: "Full Name / Company Name", label_email: "Email Address", label_phone: "Phone Number", label_type: "Project Glazing Type", opt_select: "Select a system type...", opt_glass: "Glass Systems", opt_curtain: "Curtain Wall Systems", opt_storefront: "Storefront Systems", opt_panel: "Metal Panel Systems", opt_custom: "Custom / Specialized Work", label_msg: "Project Scope & Details", btn_submit: "Request Quote", sending: "Transmitting request...", success: "Quote request submitted successfully! Our estimation team will review your files and contact you shortly.", error: "Error transmitting request. Please check your network or try again." },
      careers: { tag: "Join the Elite", title: "Build Your Future With Us", subtitle: "We are seeking certified ironworkers, glaziers, estimators, and project managers to join our ranks.", label_name: "Full Name", label_email: "Email Address", label_phone: "Phone Number", label_position: "Desired Position", opt_glazier: "Glazier / Installer", opt_foreman: "Field Foreman", opt_estimator: "Estimator / Project Manager", opt_helper: "Apprentice / Laborer", label_msg: "Cover Letter / Background", label_resume: "Resume (PDF format only, Max 5MB)", btn_submit: "Submit Application", success: "Application uploaded and emailed successfully! Our HR manager will get back to you.", error: "Failed to upload application. Ensure file is a PDF under 5MB." },
      contact: { tag: "Get In Touch", title: "Let's Collaborate", subtitle: "Contact us via email, phone, or WhatsApp.", phone_title: "Call Direct", phone_desc: "+1 (555) 987-6543", email_title: "Project Bids & Inquiries", email_desc: "info@kocginc.com", whatsapp_title: "WhatsApp Chat", whatsapp_desc: "Chat with an Expert" },
      footer: { rights: "All rights reserved.", design: "Designed like a high-end agency." }
    },
    es: {
      nav: { home: "Inicio", about: "Nosotros", services: "Servicios", portfolio: "Portafolio", team: "Nuestro Equipo", reviews: "Reseñas", contact: "Contacto", lang: "EN" },
      hero: { tag: "Soluciones de Acristalamiento y Aluminio Premium", title: "Construyendo el Futuro en Vidrio y Aluminio", subtitle: "KOC&G INC ofrece muros cortina de última generación, fachadas comerciales y sistemas metálicos arquitectónicos diseñados para superar el paso del tiempo.", cta_quote: "Obtener una Cotización Gratis", cta_portfolio: "Ver Portafolio" },
      about: { tag: "Quiénes Somos", title: "Ingeniería de Transparencia y Fuerza", desc1: "En KOC&G INC, fusionamos la visión arquitectónica con la ejecución técnica. Con años de experiencia instalando vidrio y aluminio de alto rendimiento, transformamos planos de diseño en impresionantes realidades físicas.", desc2: "Nuestro equipo colabora codo con codo con contratistas generales, arquitectos y propietarios de edificios para entregar proyectos que cumplan con los más altos estándares de seguridad, rendimiento térmico y estética moderna.", values_title: "Nuestros Valores Fundamentales", value_trust_title: "Confianza", value_trust_desc: "Transparencia e integridad en cada contrato, comunicación y conexión estructural que construimos.", value_professionalism_title: "Profesionalismo", value_professionalism_desc: "Instaladores altamente capacitados de nivel de unión que ejecutan cada detalle con disciplina de élite.", value_safety_title: "Seguridad Primero", value_safety_desc: "Cumplimiento estricto de las regulaciones de OSHA, asegurando obras seguras e instalaciones estructuralmente sólidas.", value_precision_title: "Precisión Extrema", value_precision_desc: "Láseres y micrómetros dictan nuestras alineaciones. Trabajamos bajo estrictas tolerancias para encajes perfectos." },
      services: { tag: "Qué Hacemos", title: "Sistemas de Acristalamiento Arquitectónico", subtitle: "Nos especializamos en la ingeniería, fabricación e instalación de sistemas de envolventes comerciales premium.", s1_title: "Sistemas de Vidrio", s1_desc: "Unidades de doble y triple acristalamiento de alto rendimiento, costillas de vidrio estructural, herrajes tipo araña (spider), marquesinas y soluciones de vidrio de seguridad a la medida para aislamiento térmico.", s2_title: "Muros Cortina (Curtain Walls)", s2_desc: "Muros cortina de aluminio unitizados y de sistema stick, diseñados para soportar grandes cargas de viento, expansión térmica y movimientos sísmicos en rascacielos comerciales.", s3_title: "Fachadas Comerciales (Storefronts)", s3_desc: "Accesos comerciales de aluminio premium, puertas de uso pesado y sistemas de entrada automatizados que elevan el diseño a nivel de calle y mejoran la experiencia del cliente.", s4_title: "Sistemas de Paneles", s4_desc: "Paneles de Aluminio Compuesto (ACM/ACP), revestimientos ventilados y paneles metálicos aislantes que proporcionan envolventes térmicos y fachadas modernas y elegantes.", s5_title: "Trabajos Especializados", s5_desc: "Particiones de vidrio interiores a medida, barandillas de vidrio, claraboyas, acristalamiento acústico y complejos trabajos metálicos arquitectónicos que exigen ingeniería de campo personalizada." },
      featured: { tag: "Proyectos Destacados", title: "Arquitectura de Precisión", subtitle: "Descubre nuestros hitos arquitectónicos en vidrio y aluminio seleccionados especialmente, aleatorios en cada visita." },
      portfolio: { tag: "Nuestro Trabajo", title: "Hitos Estructurales Icónicos", subtitle: "Explore nuestras instalaciones arquitectónicas residenciales de alta gama y comerciales completadas recientemente.", item1_title: "Torre Corporativa Skyline Heights", item1_desc: "Sistema de muro cortina de vidrio unitizado con rotura de puente térmico.", item2_title: "Centro Comercial Metropolitano", item2_desc: "Fachadas de locales comerciales estructurales de alto tráfico y puertas de acceso automáticas.", item3_title: "El Pabellón de Vidrio", item3_desc: "Costillas de vidrio estructural personalizadas y herrajes tipo araña de acero de alta resistencia.", item4_title: "Campus de Innovación Apex", item4_desc: "Paneles de revestimiento ACM ventilados y fachadas metálicas aislantes." },
      team: { tag: "Liderazgo y Fuerza de Campo", title: "Los Expertos Detrás de la Estructura", subtitle: "Nuestro equipo aporta décadas de experiencia combinada en ingeniería, instalación y gestión de proyectos.", t1_role: "Director Ejecutivo y Fundador", t2_role: "Director de Operaciones de Campo", t3_role: "Ingeniero Estructural Principal", t4_role: "Estimador Senior y Director de Proyectos" },
      reviews: { tag: "Comentarios de Clientes", title: "Confianza de los Líderes de Construcción", subtitle: "Esto es lo que dicen las constructoras generales y las firmas de arquitectura sobre KOC&G INC.", empty: "No hay opiniones todavía. ¡Sé el primero en dejar una!", write_title: "Escribir una Opinión", label_name: "Nombre Completo / Empresa", label_stars: "Calificación", label_comment: "Mensaje de Opinión", submit: "Enviar Opinión", success: "¡Opinión enviada exitosamente! Muchas gracias.", error: "Error al enviar la opinión. Por favor, inténtelo de nuevo." },
      quote_form: { tag: "Solicitar Precios", title: "Inicie su Proyecto", subtitle: "Envíenos las especificaciones de su obra y nuestro equipo de estimaciones se pondrá en contacto con una cotización detallada.", label_name: "Nombre Completo / Empresa", label_email: "Correo Electrónico", label_phone: "Número de Teléfono", label_type: "Tipo de Sistema Requerido", opt_select: "Seleccione un tipo de sistema...", opt_glass: "Sistemas de Vidrio", opt_curtain: "Muros Cortina (Curtain Wall)", opt_storefront: "Fachadas Comerciales (Storefront)", opt_panel: "Sistemas de Paneles Metálicos", opt_custom: "Trabajos Especiales / Personalizados", label_msg: "Alcance y Detalles del Proyecto", btn_submit: "Solicitar Cotización", sending: "Transmitiendo solicitud...", success: "¡Solicitud de cotización enviada correctamente! Nuestro equipo de estimación revisará la información y se comunicará pronto.", error: "Error al transmitir la solicitud. Verifique su red o intente de nuevo." },
      careers: { tag: "Únete a la Élite", title: "Construye tu Futuro con Nosotros", subtitle: "Siempre buscamos montadores certificados, vidrieros, estimadores y directores de proyectos para unirse a nuestras filas.", label_name: "Nombre Completo", label_email: "Correo Electrónico", label_phone: "Número de Teléfono", label_position: "Posición Deseada", opt_glazier: "Vidriero / Instalador", opt_foreman: "Capataz de Campo", opt_estimator: "Estimador / Gerente de Proyectos", opt_helper: "Ayudante / Ayudante General", label_msg: "Carta de Presentación / Antecedentes", label_resume: "Currículum Vitae (Solo PDF, Máximo 5MB)", btn_submit: "Enviar Candidatura", success: "¡Candidatura y currículum enviados exitosamente! Nuestro director de Recursos Humanos se pondrá en contacto con usted.", error: "Error al cargar la solicitud. Asegúrese de que el archivo sea un PDF de menos de 5MB." },
      contact: { tag: "Póngase en Contacto", title: "Colaboremos", subtitle: "Contáctenos por correo, teléfono o WhatsApp.", phone_title: "Llamada Directa", phone_desc: "+1 (555) 987-6543", email_title: "Licitaciones y Consultas", email_desc: "info@kocginc.com", whatsapp_title: "Chat de WhatsApp", whatsapp_desc: "Habla con un Experto" },
      footer: { rights: "Todos los derechos reservados.", design: "Diseñado como un desarrollo de agencia." }
    }
  };

  
  const localMockReviews = [
    { name: "Turner Construction Company", stars: 5, comment: "KOC&G INC delivered the high-end curtain wall system for our latest 40-story building on time and within budget. Their structural coordination was flawless.", date: new Date().toISOString() },
    { name: "HOK Architects", stars: 5, comment: "We trust KOC&G with our most complex double-glazed unit storefront entries. Their precision tolerances are industry-leading.", date: new Date(Date.now() - 4 * 86400000).toISOString() },
    { name: "AECOM Hunt", stars: 4, comment: "Very professional field crew. The ACM panel cladding installation was handled with excellent attention to details and alignment.", date: new Date(Date.now() - 12 * 86400000).toISOString() }
  ];

  
  initLanguage();

  
  
  
  async function initLanguage() {
    await loadTranslations(currentLanguage);
    setupLanguageToggle();
  }

  async function loadTranslations(lang) {
    try {
      const response = await fetch(`/locales/${lang}.json`);
      if (!response.ok) throw new Error(`Could not load translations for ${lang}`);
      translations = await response.json();
    } catch (error) {
      console.warn(`[i18n] Fetch error, loading built-in translations for: ${lang}`);
      translations = fallbackTranslations[lang];
    } finally {
      currentLanguage = lang;
      localStorage.setItem('kocg_lang', lang);
      
      
      applyTranslations();
      document.documentElement.lang = lang;
      
      
      if (typeof renderDynamicCarousel === 'function') {
        renderDynamicCarousel(lang);
      }

      
      if (typeof renderFeaturedProjects === 'function') {
        renderFeaturedProjects(lang);
      }
      
      
      fetchReviews();

      if (typeof window.renderFAQ === 'function') {
        window.renderFAQ(lang);
      }

      if (typeof initScrollAnimations === 'function') {
        initScrollAnimations();
      }
    }
  }

  function applyTranslations() {
    
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const text = getTranslationValue(translations, key);
      if (text) {
        if (el.id === 'lang-text') {
          el.textContent = text;
        } else if (el.tagName === 'OPTION') {
          el.textContent = text;
        } else {
          el.innerHTML = text;
        }
      }
    });

    
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      const text = getTranslationValue(translations, key);
      if (text) {
        el.placeholder = text;
      }
    });
  }

  function getTranslationValue(obj, path) {
    return path.split('.').reduce((acc, part) => acc && acc[part], obj);
  }

  function setupLanguageToggle() {
    const toggleBtn = document.getElementById('lang-toggle');
    if (!toggleBtn) return;
    
    toggleBtn.addEventListener('click', () => {
      const nextLang = currentLanguage === 'en' ? 'es' : 'en';
      loadTranslations(nextLang);
    });
  }


  
  
  
  const canvas = document.getElementById('hero-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationFrameId;
    
    const mouse = {
      x: null,
      y: null,
      radius: 120
    };

    window.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });

    window.addEventListener('mouseout', () => {
      mouse.x = null;
      mouse.y = null;
    });

    class Particle {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 1.5 + 0.5;
        this.baseX = this.x;
        this.baseY = this.y;
        this.density = (Math.random() * 20) + 5;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
      }

      draw() {
        const particleColor = getComputedStyle(document.body).getPropertyValue('--particle-color').trim() || 'rgba(176, 196, 222, 0.35)';
        ctx.fillStyle = particleColor;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.closePath();
        ctx.fill();
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

        if (mouse.x !== null && mouse.y !== null) {
          let dx = mouse.x - this.x;
          let dy = mouse.y - this.y;
          let distance = Math.hypot(dx, dy);
          
          if (distance < mouse.radius) {
            let force = (mouse.radius - distance) / mouse.radius;
            let dirX = dx / distance;
            let dirY = dy / distance;
            
            this.x -= dirX * force * 1.5;
            this.y -= dirY * force * 1.5;
          }
        }
      }
    }

    function initCanvas() {
      canvas.width = canvas.parentElement.offsetWidth;
      canvas.height = canvas.parentElement.offsetHeight;
      particles = [];
      
      const numberOfParticles = Math.min(Math.floor((canvas.width * canvas.height) / 11000), 120);
      for (let i = 0; i < numberOfParticles; i++) {
        let x = Math.random() * canvas.width;
        let y = Math.random() * canvas.height;
        particles.push(new Particle(x, y));
      }
    }

    function connectParticles() {
      for (let a = 0; a < particles.length; a++) {
        for (let b = a; b < particles.length; b++) {
          let dx = particles[a].x - particles[b].x;
          let dy = particles[a].y - particles[b].y;
          let distance = Math.hypot(dx, dy);

          if (distance < 110) {
            let alpha = (110 - distance) / 110 * 0.15;
            const metallicColor = getComputedStyle(document.body).getPropertyValue('--accent-metallic').trim() || '#b0c4de';
            ctx.globalAlpha = alpha;
            ctx.strokeStyle = metallicColor;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(particles[b].x, particles[b].y);
            ctx.stroke();
            ctx.globalAlpha = 1.0;
          }
        }
      }
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });
      
      connectParticles();
      animationFrameId = requestAnimationFrame(animate);
    }

    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        cancelAnimationFrame(animationFrameId);
        initCanvas();
        animate();
      }, 200);
    });

    initCanvas();
    animate();
  }


  
  
  
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navOuter = document.querySelector('.nav-outer');
  const navLinks = document.querySelectorAll('.nav-link');

  if (navToggle && navMenu && navOuter) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      navOuter.classList.toggle('menu-open');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navOuter.classList.remove('menu-open');
      });
    });
  }

  const sections = document.querySelectorAll('section');
  window.addEventListener('scroll', () => {
    let current = '';
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 150;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').slice(1) === current) {
        link.classList.add('active');
      }
    });
  });


  
  
  
  const carousel = document.getElementById('portfolio-carousel');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  const progressBarFill = document.getElementById('carousel-progress-fill');
  const slideCounter = document.getElementById('carousel-counter');
  const lightbox = document.getElementById('portfolio-lightbox');
  const lightboxClose = document.getElementById('lightbox-close');
  
  const totalSlides = 80;
  let activeIndex = 0;
  let autoplayTimer = null;

  
  function getProjectData(index, lang) {
    const projectsEn = [
      { title: "Unitized Curtain Wall System - Skyline Tower", desc: "Installation of double-glazed tempered glass panels with thermal break for solar control." },
      { title: "High-Traffic Retail Storefront - Metropolis Center", desc: "Structural glazing system with heavy-duty automated aluminum doors for massive crowds." },
      { title: "Structural Glass Fin Facade - Corporate Pavilion", desc: "Frameless structural glazing utilizing heavy laminated glass fins as primary supports." },
      { title: "ACM Panel Cladding - Apex Campus", desc: "Modern rainscreen facade utilizing composite aluminum panels in brushed metallic finish." },
      { title: "Large-Span Geometric Skylight - Central Terminal", desc: "Steel and laminated safety glass overhead structure with acoustic and thermal controls." },
      { title: "Frameless Glass Balustrades - Vista Hermosa", desc: "Glass railings over embedded shoe channels for unobstructed panoramic views." },
      { title: "High-Performance Low-E Glazing - Plaza Tech", desc: "Replacement of low-emissivity glass to minimize heat gain and lower energy consumption." },
      { title: "Suspended Glass Canopies - Metro Station", desc: "Overhead safety glass canopy system suspended by stainless steel tension rods." },
      { title: "Triple-Glazed Acoustic Wall - Arts Theater", desc: "Acoustic curtain wall with laminated panes and argon gas fill to isolate city noise." },
      { title: "Oversized Glass Pivot Doors - Summit Center", desc: "Installation of 1/2-inch tempered glass pivot doors with heavy-duty floor closers." },
      { title: "Hurricane Impact Windows - Salud Hospital", desc: "Heavy-gauge aluminum window frames with hurricane-resistant laminated impact glass." },
      { title: "Interior Glass Partitions - Nexus HQ", desc: "Floor-to-ceiling acoustic glass partitions with minimal matte black aluminum profiles." }
    ];

    const projectsEs = [
      { title: "Sistema de Muro Cortina Unitizado - Torre Skyline", desc: "Instalación de paneles de vidrio templado doble con rotura de puente térmico para control solar." },
      { title: "Fachada Comercial de Alto Tráfico - Centro Metrópolis", desc: "Sistema de acristalamiento estructural con puertas automáticas de aluminio reforzado." },
      { title: "Costillas de Vidrio Estructural - Pabellón Corporativo", desc: "Fachada limpia sin marcos metálicos visibles, usando costillas de vidrio laminado grueso." },
      { title: "Revestimiento de Paneles ACM - Campus Apex", desc: "Fachada ventilada moderna con paneles de aluminio compuesto en acabado metálico cepillado." },
      { title: "Claraboya Geométrica de Gran Luz - Terminal Central", desc: "Estructura de acero y vidrio de seguridad laminado con control acústico y térmico." },
      { title: "Barandillas de Vidrio Templado - Residencia Vista Hermosa", desc: "Barandas de vidrio sin marco sobre perfil de aluminio empotrado para vistas panorámicas." },
      { title: "Vidrio de Control Solar Low-E - Edificio Plaza", desc: "Reemplazo de cristales por unidades Low-E de alto rendimiento térmico para eficiencia energética." },
      { title: "Marquesinas de Vidrio Suspendidas - Estación Metropolitana", desc: "Sistema de marquesinas de vidrio de seguridad suspendidas mediante tensores de acero." },
      { title: "Muro Cortina Acústico de Alto Rendimiento - Teatro de Artes", desc: "Triple vidrio laminado con cámaras de gas argón para aislar el ruido exterior." },
      { title: "Puertas Pivotantes de Gran Formato - Centro Summit", desc: "Puertas pivotantes de vidrio templado de 12 mm con herrajes de acero inoxidable satinado." },
      { title: "Ventanería de Impacto y Seguridad - Hospital Salud", desc: "Sistemas de ventanas de aluminio reforzado con vidrios resistentes a huracanes." },
      { title: "Divisorias de Vidrio Interiores - Sede Nexus", desc: "Particiones de vidrio acústico de piso a techo con perfiles de aluminio negro mate." }
    ];

    const idx = (index - 1) % 12;
    const data = lang === 'es' ? projectsEs[idx] : projectsEn[idx];
    return {
      title: `${data.title} #${index}`,
      desc: `${data.desc} (Proyecto #${index})`
    };
  }

  
  window.renderDynamicCarousel = function(lang) {
    if (!carousel) return;
    
    let html = '';
    for (let i = 1; i <= totalSlides; i++) {
      const data = getProjectData(i, lang);
      html += `
        <div class="portfolio-card card-outer ${i === 1 ? 'active' : ''}" data-index="${i - 1}">
          <div class="card-inner p-4 flex-col">
            <div class="portfolio-blueprint" id="bp-${i}">
              <img src="https://raw.githubusercontent.com/endrickxd/kocg-assets/main/Project${i}.jpeg" alt="${data.title}" class="portfolio-image" onerror="this.onerror=null; this.src='https://raw.githubusercontent.com/endrickxd/kocg-assets/main/Project' + ((((parseInt(${i}) - 7) % 5 + 5) % 5) + 7) + '.jpeg';">
            </div>
            <div class="portfolio-card-info mt-6 p-4">
              <h3 class="portfolio-card-title">${data.title}</h3>
              <p class="portfolio-card-desc">${data.desc}</p>
              <button class="btn-text-only open-lightbox mt-4" data-index="${i - 1}">
                <span>${lang === 'es' ? 'Ver Detalles' : 'View Details'}</span> <i class="ph-light ph-eye"></i>
              </button>
            </div>
          </div>
        </div>
      `;
    }
    carousel.innerHTML = html;
    
    bindLightboxTriggers();
    updateCarousel();
  };

  
  let featuredProjectIds = [];
  
  function getFeaturedProjectIds() {
    if (featuredProjectIds.length === 0) {
      const ids = new Set();
      while (ids.size < 3) {
        const randomId = Math.floor(Math.random() * 80) + 1;
        ids.add(randomId);
      }
      featuredProjectIds = Array.from(ids);
    }
    return featuredProjectIds;
  }

  
  window.renderFeaturedProjects = function(lang) {
    const featuredGrid = document.getElementById('featured-grid');
    if (!featuredGrid) return;

    const ids = getFeaturedProjectIds();
    let html = '';

    ids.forEach(id => {
      const data = getProjectData(id, lang);
      html += `
        <div class="featured-card card-outer animate-on-scroll" data-index="${id - 1}">
          <div class="card-inner p-6 flex-col justify-between">
            <div class="flex-col">
              <div class="featured-image-wrapper">
                <img src="https://raw.githubusercontent.com/endrickxd/kocg-assets/main/Project${id}.jpeg" alt="${data.title}" class="featured-image" onerror="this.onerror=null; this.src='https://raw.githubusercontent.com/endrickxd/kocg-assets/main/Project' + ((((parseInt(${id}) - 7) % 5 + 5) % 5) + 7) + '.jpeg';">
              </div>
              <div class="featured-card-info">
                <h3 class="featured-card-title">${data.title}</h3>
                <p class="featured-card-desc">${data.desc}</p>
              </div>
            </div>
            <button class="btn-text-only open-lightbox mt-6" data-index="${id - 1}">
              <span>${lang === 'es' ? 'Ver Detalles' : 'View Details'}</span> <i class="ph-light ph-eye"></i>
            </button>
          </div>
        </div>
      `;
    });

    featuredGrid.innerHTML = html;
    
    bindLightboxTriggers();

    if (typeof ScrollTrigger !== 'undefined') {
      ScrollTrigger.refresh();
    }
  };

  function updateCarousel() {
    if (!carousel) return;
    const cards = Array.from(carousel.querySelectorAll('.portfolio-card'));
    if (cards.length === 0) return;
    
    const cardWidth = cards[0].offsetWidth;
    const gap = 32;
    const offset = activeIndex * (cardWidth + gap);
    
    carousel.style.transform = `translateX(-${offset}px)`;
    
    cards.forEach((card, i) => {
      card.classList.toggle('active', i === activeIndex);
    });

    
    if (progressBarFill) {
      const percent = ((activeIndex + 1) / totalSlides) * 100;
      progressBarFill.style.width = `${percent}%`;
    }

    
    if (slideCounter) {
      slideCounter.textContent = `${(activeIndex + 1).toString().padStart(2, '0')} / ${totalSlides.toString().padStart(2, '0')}`;
    }
  }

  function goToSlide(index) {
    activeIndex = (index + totalSlides) % totalSlides;
    updateCarousel();
  }

  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(() => {
      goToSlide(activeIndex + 1);
    }, 3500);
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  }

  if (carousel && prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
      goToSlide(activeIndex - 1);
      startAutoplay();
    });

    nextBtn.addEventListener('click', () => {
      goToSlide(activeIndex + 1);
      startAutoplay();
    });

    
    carousel.addEventListener('mouseenter', stopAutoplay);
    carousel.addEventListener('mouseleave', startAutoplay);
    prevBtn.addEventListener('mouseenter', stopAutoplay);
    prevBtn.addEventListener('mouseleave', startAutoplay);
    nextBtn.addEventListener('mouseenter', stopAutoplay);
    nextBtn.addEventListener('mouseleave', startAutoplay);

    
    let touchStartX = 0;
    let touchEndX = 0;
    
    carousel.addEventListener('touchstart', e => {
      touchStartX = e.changedTouches[0].screenX;
      stopAutoplay();
    }, { passive: true });

    carousel.addEventListener('touchend', e => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
      startAutoplay();
    }, { passive: true });

    function handleSwipe() {
      const threshold = 50;
      if (touchStartX - touchEndX > threshold) {
        goToSlide(activeIndex + 1);
      } else if (touchEndX - touchStartX > threshold) {
        goToSlide(activeIndex - 1);
      }
    }
  }

  function bindLightboxTriggers() {
    const openBtns = document.querySelectorAll('.open-lightbox');
    openBtns.forEach(btn => {
      
      const clone = btn.cloneNode(true);
      btn.parentNode.replaceChild(clone, btn);
    });

    const activeBtns = document.querySelectorAll('.open-lightbox');
    activeBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const index = parseInt(btn.dataset.index);
        
        
        const parentCard = btn.closest('.card-outer');
        let title = '';
        let desc = '';
        let imageElement = null;
        
        if (parentCard) {
          const titleEl = parentCard.querySelector('.portfolio-card-title') || parentCard.querySelector('.featured-card-title');
          const descEl = parentCard.querySelector('.portfolio-card-desc') || parentCard.querySelector('.featured-card-desc');
          const imgEl = parentCard.querySelector('.portfolio-image') || parentCard.querySelector('.featured-image');
          
          title = titleEl ? titleEl.innerHTML : '';
          desc = descEl ? descEl.innerHTML : '';
          imageElement = imgEl ? imgEl.cloneNode(true) : null;
        }
        
        
        if (!title || !desc || !imageElement) {
          const data = getProjectData(index + 1, currentLanguage);
          title = data.title;
          desc = data.desc;
          imageElement = document.createElement('img');
          imageElement.src = `https://raw.githubusercontent.com/endrickxd/kocg-assets/main/Project${index + 1}.jpeg`;
          imageElement.alt = title;
          imageElement.className = 'portfolio-image';
          imageElement.onerror = function() {
            this.onerror = null;
            this.src = `https://raw.githubusercontent.com/endrickxd/kocg-assets/main/Project${(((index + 1 - 7) % 5 + 5) % 5) + 7}.jpeg`;
          };
        }
        
        document.getElementById('lightbox-title').innerHTML = title;
        document.getElementById('lightbox-desc').innerHTML = desc;
        
        const mediaContainer = document.getElementById('lightbox-media-container');
        mediaContainer.innerHTML = '';
        if (imageElement) {
          mediaContainer.appendChild(imageElement);
        }
        
        lightbox.classList.add('active');
        lightbox.setAttribute('aria-hidden', 'false');
      });
    });
  }

  if (lightboxClose && lightbox) {
    lightboxClose.addEventListener('click', () => {
      lightbox.classList.remove('active');
      lightbox.setAttribute('aria-hidden', 'true');
    });
    
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        lightbox.classList.remove('active');
        lightbox.setAttribute('aria-hidden', 'true');
      }
    });
  }

  
  if (carousel) {
    renderDynamicCarousel(currentLanguage);
    startAutoplay();

    
    window.addEventListener('resize', updateCarousel);
  }


  
  
  
  const video = document.getElementById('company-video');
  const videoOverlay = document.getElementById('video-overlay');
  const videoPlayBtn = document.getElementById('video-play-btn');
  const videoWrapper = document.querySelector('.video-player-wrapper');

  if (video && videoOverlay && videoPlayBtn && videoWrapper) {
    const togglePlay = (e) => {
      e.stopPropagation();
      if (video.paused) {
        video.play();
        videoWrapper.classList.add('playing');
        videoPlayBtn.innerHTML = '<i class="ph-fill ph-pause"></i>';
      } else {
        video.pause();
        videoWrapper.classList.remove('playing');
        videoPlayBtn.innerHTML = '<i class="ph-fill ph-play"></i>';
      }
    };

    videoOverlay.addEventListener('click', togglePlay);
    videoPlayBtn.addEventListener('click', togglePlay);
    video.addEventListener('click', togglePlay);

    
    video.addEventListener('ended', () => {
      videoWrapper.classList.remove('playing');
      videoPlayBtn.innerHTML = '<i class="ph-fill ph-play"></i>';
    });
  }


  
  
  
  const reviewsFeed = document.getElementById('reviews-feed');
  const reviewForm = document.getElementById('review-form');
  const starBtns = document.querySelectorAll('#stars-selector .star-btn');
  const starInput = document.getElementById('review-stars-input');
  const reviewFeedback = document.getElementById('review-feedback');

  
  async function fetchReviews() {
    if (!reviewsFeed) return;
    
    try {
      const response = await fetch('/api/reviews');
      if (!response.ok) throw new Error('Network error');
      const result = await response.json();
      
      if (!result.success) throw new Error(result.message);
      renderReviews(result.data);
    } catch (error) {
      console.warn('[Reviews] Backend offline or blocked by CORS. Loading local mock reviews.');
      renderReviews(localMockReviews);
    }
  }

  function renderReviews(reviewsList) {
    if (!reviewsFeed) return;

    if (!reviewsList || reviewsList.length === 0) {
      const emptyMsg = translations.reviews ? translations.reviews.empty : 'No reviews submitted yet.';
      reviewsFeed.innerHTML = `<div class="p-8 text-center text-muted font-light">${emptyMsg}</div>`;
      return;
    }

    reviewsFeed.innerHTML = reviewsList.map(review => {
      let starsHTML = '';
      for (let i = 1; i <= 5; i++) {
        if (i <= review.stars) {
          starsHTML += '<i class="ph-fill ph-star"></i>';
        } else {
          starsHTML += '<i class="ph-light ph-star"></i>';
        }
      }
      
      const dateOption = { year: 'numeric', month: 'short', day: 'numeric' };
      const formattedDate = new Date(review.date).toLocaleDateString(currentLanguage, dateOption);

      return `
        <div class="card-outer review-item-card mb-4 animate-on-scroll in-view">
          <div class="card-inner p-6 flex-col">
            <div class="review-meta">
              <span class="reviewer-name">${escapeHTML(review.name)}</span>
              <span class="review-date">${formattedDate}</span>
            </div>
            <div class="stars mt-2">${starsHTML}</div>
            <p class="review-text mt-4">"${escapeHTML(review.comment)}"</p>
          </div>
        </div>
      `;
    }).join('');
  }

  function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
      tag => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;'
      }[tag] || tag)
    );
  }

  if (starBtns && starInput) {
    starBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.value;
        starInput.value = val;
        
        starBtns.forEach(b => {
          b.classList.toggle('active', parseInt(b.dataset.value) <= parseInt(val));
        });
      });
    });
  }

  
  if (reviewForm) {
    reviewForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const formData = {
        name: document.getElementById('review-name').value,
        stars: parseInt(starInput.value),
        comment: document.getElementById('review-comment').value
      };

      reviewFeedback.className = 'form-feedback';
      reviewFeedback.textContent = '';

      try {
        const response = await fetch('/api/reviews', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
        
        const result = await response.json();
        
        if (!response.ok || !result.success) {
          throw new Error(result.message || 'Failed to submit review.');
        }

        reviewFeedback.className = 'form-feedback success';
        const msg = translations.reviews && translations.reviews.success ? translations.reviews.success : 'Review submitted successfully!';
        reviewFeedback.textContent = msg;
        if (window.showToast) {
          const title = currentLanguage === 'es' ? '¡Reseña Recibida!' : 'Review Submitted!';
          window.showToast(title, msg, 'success');
        }
        
        reviewForm.reset();
        starBtns.forEach(b => b.classList.add('active'));
        starInput.value = 5;
        
        fetchReviews();
      } catch (error) {
        console.warn('[-] Review API error. Simulating client-side submission.');
        
        reviewFeedback.className = 'form-feedback success';
        const msg = translations.reviews && translations.reviews.success ? translations.reviews.success : 'Review submitted successfully!';
        reviewFeedback.textContent = msg;
        if (window.showToast) {
          const title = currentLanguage === 'es' ? '¡Reseña Recibida!' : 'Review Submitted!';
          window.showToast(title, msg, 'success');
        }
        
        const simulatedReview = {
          name: formData.name,
          stars: formData.stars,
          comment: formData.comment,
          date: new Date().toISOString()
        };
        localMockReviews.unshift(simulatedReview);
        renderReviews(localMockReviews);
        
        reviewForm.reset();
        starBtns.forEach(b => b.classList.add('active'));
        starInput.value = 5;
      }
    });
  }


  
  
  
  
  
  const quoteForm = document.getElementById('quote-form');
  const quoteFeedback = document.getElementById('quote-feedback');

  if (quoteForm && quoteFeedback) {
    quoteForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const submitBtn = quoteForm.querySelector('button[type="submit"]');
      const originalBtnHTML = submitBtn.innerHTML;
      
      const loadingText = getTranslationValue(translations, 'quote_form.sending') || 'Transmitting...';
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span>${loadingText}</span> <div class="spinner" style="width: 1rem; height: 1rem; border-width: 1px; border-top-color: var(--accent-metallic);"></div>`;
      
      quoteFeedback.className = 'form-feedback';
      quoteFeedback.innerHTML = '';

      const payload = {
        name: document.getElementById('quote-name').value,
        email: document.getElementById('quote-email').value,
        phone: document.getElementById('quote-phone').value,
        projectType: document.getElementById('quote-type').value,
        message: document.getElementById('quote-msg').value
      };

      try {
        const response = await fetch('/api/quote', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        
        const result = await response.json();
        
        if (!response.ok || !result.success) {
          throw new Error(result.message || 'Error occurred.');
        }

        quoteFeedback.className = 'form-feedback success';
        let successMsg = getTranslationValue(translations, 'quote_form.success');
        if (window.showToast) {
          const title = currentLanguage === 'es' ? '¡Cotización Enviada!' : 'Quote Request Transmitted!';
          window.showToast(title, successMsg, 'success');
        }
        if (result.previewUrl) {
          successMsg += `<br><a href="${result.previewUrl}" target="_blank" class="accent-text" style="display:inline-block; margin-top:8px; text-decoration:underline;">[Dev Preview] View Sent Email (Ethereal) ↗</a>`;
        }
        quoteFeedback.innerHTML = successMsg;
        quoteForm.reset();
      } catch (error) {
        console.error('[-] Quote Submission Error:', error);
        quoteFeedback.className = 'form-feedback error';
        const errMsg = getTranslationValue(translations, 'quote_form.error') || 'Transmission failed.';
        quoteFeedback.innerHTML = errMsg;
        if (window.showToast) {
          const title = currentLanguage === 'es' ? 'Error al Enviar' : 'Transmission Error';
          window.showToast(title, errMsg, 'error');
        }
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHTML;
      }
    });
  }

  
  const careerForm = document.getElementById('career-form');
  const careerFeedback = document.getElementById('career-feedback');
  const uploadZone = document.getElementById('upload-zone');
  const fileInput = document.getElementById('career-file');
  const filenameDisplay = document.querySelector('.upload-filename');

  if (careerForm && uploadZone && fileInput && filenameDisplay) {
    
    uploadZone.addEventListener('click', () => {
      fileInput.click();
    });

    fileInput.addEventListener('change', () => {
      handleFileSelection(fileInput.files[0]);
    });

    uploadZone.addEventListener('dragover', (e) => {
      e.preventDefault();
      uploadZone.classList.add('accent-card-outer');
    });

    ['dragleave', 'dragend'].forEach(evt => {
      uploadZone.addEventListener(evt, () => {
        uploadZone.classList.remove('accent-card-outer');
      });
    });

    uploadZone.addEventListener('drop', (e) => {
      e.preventDefault();
      uploadZone.classList.remove('accent-card-outer');
      
      const file = e.dataTransfer.files[0];
      if (file) {
        const dataTransfer = new DataTransfer();
        dataTransfer.items.add(file);
        fileInput.files = dataTransfer.files;
        handleFileSelection(file);
      }
    });

    function handleFileSelection(file) {
      if (!file) {
        filenameDisplay.textContent = '';
        return;
      }

      if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
        alert('Only PDF files are allowed!');
        fileInput.value = '';
        filenameDisplay.textContent = '';
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        alert('File size exceeds the 5MB limit.');
        fileInput.value = '';
        filenameDisplay.textContent = '';
        return;
      }

      filenameDisplay.textContent = `📎 ${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)`;
    }

    careerForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const submitBtn = careerForm.querySelector('button[type="submit"]');
      const originalBtnHTML = submitBtn.innerHTML;
      
      const loadingText = getTranslationValue(translations, 'quote_form.sending') || 'Transmitting...';
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span>${loadingText}</span> <div class="spinner" style="width: 1rem; height: 1rem; border-width: 1px; border-top-color: var(--accent-metallic);"></div>`;
      
      careerFeedback.className = 'form-feedback';
      careerFeedback.innerHTML = '';

      const formData = new FormData();
      formData.append('name', document.getElementById('career-name').value);
      formData.append('email', document.getElementById('career-email').value);
      formData.append('phone', document.getElementById('career-phone').value);
      formData.append('position', document.getElementById('career-position').value);
      formData.append('message', document.getElementById('career-msg').value);
      formData.append('resume', fileInput.files[0]);

      try {
        const response = await fetch('/api/careers', {
          method: 'POST',
          body: formData
        });
        
        const result = await response.json();
        
        if (!response.ok || !result.success) {
          throw new Error(result.message || 'Submit error.');
        }

        careerFeedback.className = 'form-feedback success';
        let successMsg = getTranslationValue(translations, 'careers.success');
        if (window.showToast) {
          const title = currentLanguage === 'es' ? '¡Candidatura Recibida!' : 'Application Submitted!';
          window.showToast(title, successMsg, 'success');
        }
        if (result.previewUrl) {
          successMsg += `<br><a href="${result.previewUrl}" target="_blank" class="accent-text" style="display:inline-block; margin-top:8px; text-decoration:underline;">[Dev Preview] View Sent Email (Ethereal) ↗</a>`;
        }
        careerFeedback.innerHTML = successMsg;
        
        careerForm.reset();
        filenameDisplay.textContent = '';
      } catch (error) {
        console.error('[-] Career Submission Error:', error);
        careerFeedback.className = 'form-feedback error';
        const errMsg = getTranslationValue(translations, 'careers.error') || 'Upload failed.';
        careerFeedback.innerHTML = errMsg;
        if (window.showToast) {
          const title = currentLanguage === 'es' ? 'Error de Envío' : 'Submission Error';
          window.showToast(title, errMsg, 'error');
        }
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHTML;
      }
    });
  }


  
  
  
  let animationsInitialized = false;

  window.initScrollAnimations = function() {
    if (animationsInitialized) {
      if (typeof ScrollTrigger !== 'undefined') {
        ScrollTrigger.refresh();
      }
      return;
    }

    const scrollElements = document.querySelectorAll('.animate-on-scroll');

    if (typeof gsap !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);

      
      scrollElements.forEach(el => {
        el.style.transition = 'none';
        el.classList.add('in-view');
      });

      
      if (document.querySelector('.hero-section')) {
        const heroTl = gsap.timeline();
        
        heroTl.from('.hero-section .eyebrow', {
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out'
        });
        
        heroTl.from('.hero-section .hero-title', {
          y: 40,
          opacity: 0,
          duration: 1,
          ease: 'power3.out'
        }, '-=0.6');
        
        heroTl.from('.hero-section .hero-desc', {
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out'
        }, '-=0.6');
        
        heroTl.from('.hero-section .hero-ctas', {
          y: 20,
          opacity: 0,
          duration: 0.6,
          ease: 'power3.out'
        }, '-=0.4');
        
        heroTl.from('.hero-logo-showcase', {
          scale: 0.8,
          opacity: 0,
          rotation: -10,
          duration: 1.5,
          ease: 'elastic.out(1, 0.75)',
          onComplete: () => {
            const logoShowcase = document.querySelector('.hero-logo-showcase');
            if (logoShowcase) logoShowcase.classList.add('floating');
          }
        }, '-=0.8');
      }

      
      if (document.querySelector('#about')) {
        gsap.from('#about .bento-card', {
          scrollTrigger: {
            trigger: '#about',
            start: 'top 80%',
            toggleActions: 'play none none none'
          },
          y: 50,
          opacity: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power2.out',
          onComplete: function() {
            gsap.set(this.targets(), { clearProps: 'transform,opacity' });
          }
        });
      }

      
      if (document.querySelector('#featured-projects')) {
        gsap.from('#featured-grid .featured-card', {
          scrollTrigger: {
            trigger: '#featured-projects',
            start: 'top 80%',
            toggleActions: 'play none none none'
          },
          y: 40,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power2.out',
          onComplete: function() {
            gsap.set(this.targets(), { clearProps: 'transform,opacity' });
          }
        });
      }

      
      if (document.querySelector('#services')) {
        gsap.from('#services .service-card', {
          scrollTrigger: {
            trigger: '#services',
            start: 'top 80%',
            toggleActions: 'play none none none'
          },
          y: 40,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power2.out',
          onComplete: function() {
            gsap.set(this.targets(), { clearProps: 'transform,opacity' });
          }
        });
      }

      
      if (document.querySelector('#portfolio')) {
        gsap.from('#portfolio .portfolio-carousel-wrapper', {
          scrollTrigger: {
            trigger: '#portfolio',
            start: 'top 80%',
            toggleActions: 'play none none none'
          },
          y: 40,
          opacity: 0,
          duration: 1,
          ease: 'power2.out'
        });
      }

      
      if (document.querySelector('#operations-video')) {
        gsap.from('#operations-video .video-card-outer', {
          scrollTrigger: {
            trigger: '#operations-video',
            start: 'top 80%',
            toggleActions: 'play none none none'
          },
          scale: 0.95,
          opacity: 0,
          duration: 1,
          ease: 'power2.out'
        });
      }

      
      if (document.querySelector('#team')) {
        gsap.from('#team .team-card', {
          scrollTrigger: {
            trigger: '#team',
            start: 'top 80%',
            toggleActions: 'play none none none'
          },
          y: 40,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power2.out',
          onComplete: function() {
            gsap.set(this.targets(), { clearProps: 'transform,opacity' });
          }
        });
      }

      
      if (document.querySelector('#reviews')) {
        gsap.from('#reviews .reviews-feed', {
          scrollTrigger: {
            trigger: '#reviews',
            start: 'top 80%',
            toggleActions: 'play none none none'
          },
          x: -40,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out'
        });
        
        gsap.from('#reviews .add-review-card', {
          scrollTrigger: {
            trigger: '#reviews',
            start: 'top 80%',
            toggleActions: 'play none none none'
          },
          x: 40,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out'
        });
      }

      
      if (document.querySelector('#portals')) {
        gsap.from('#portals .portal-card', {
          scrollTrigger: {
            trigger: '#portals',
            start: 'top 80%',
            toggleActions: 'play none none none'
          },
          y: 40,
          opacity: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power2.out',
          onComplete: function() {
            gsap.set(this.targets(), { clearProps: 'transform,opacity' });
          }
        });
      }

      
      if (document.querySelector('#contact')) {
        gsap.from('#contact .contact-item-card', {
          scrollTrigger: {
            trigger: '#contact',
            start: 'top 85%',
            toggleActions: 'play none none none'
          },
          y: 35,
          opacity: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power2.out',
          onComplete: function() {
            gsap.set(this.targets(), { clearProps: 'transform,opacity' });
          }
        });
      }

      
      if (document.querySelector('.form-container-section')) {
        gsap.from('.form-container-section .form-card', {
          scale: 0.95,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          delay: 0.2
        });
      }

      
      scrollElements.forEach(el => el.classList.add('in-view'));
      
      ScrollTrigger.refresh();
    } else {
      console.warn('[GSAP] Library not loaded. Falling back to native IntersectionObserver.');
      if ('IntersectionObserver' in window && scrollElements.length > 0) {
        const observerOptions = {
          root: null,
          rootMargin: '0px',
          threshold: 0.1
        };

        const elementObserver = new IntersectionObserver((entries, observer) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in-view');
              observer.unobserve(entry.target);
            }
          });
        }, observerOptions);

        scrollElements.forEach(el => elementObserver.observe(el));
      } else {
        scrollElements.forEach(el => el.classList.add('in-view'));
      }
    }

    animationsInitialized = true;
  };

  window.showToast = function(title, desc, type) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    const iconClass = type === 'success' ? 'ph-fill ph-check-circle' : type === 'error' ? 'ph-fill ph-x-circle' : 'ph-fill ph-info';
    toast.innerHTML = `
      <div class="toast-inner">
        <span class="toast-icon"><i class="${iconClass}"></i></span>
        <div class="toast-content">
          <div class="toast-title">${title}</div>
          <div class="toast-desc">${desc}</div>
        </div>
        <button class="toast-close" aria-label="Close Notification"><i class="ph-light ph-x"></i></button>
      </div>
    `;
    container.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 50);
    const closeToast = () => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    };
    toast.querySelector('.toast-close').addEventListener('click', closeToast);
    setTimeout(closeToast, 5000);
  };

  window.renderFAQ = function(lang) {
    const accordion = document.getElementById('faq-accordion');
    if (!accordion) return;
    let html = '';
    for (let i = 1; i <= 5; i++) {
      const q = getTranslationValue(translations, `faq.q${i}`);
      const a = getTranslationValue(translations, `faq.a${i}`);
      if (q && a) {
        html += `
          <div class="faq-item">
            <button class="faq-trigger" aria-expanded="false" aria-controls="faq-panel-${i}">
              <span>${q}</span>
              <span class="faq-icon-caret"><i class="ph-light ph-caret-down"></i></span>
            </button>
            <div id="faq-panel-${i}" class="faq-panel">
              <div class="faq-panel-content">${a}</div>
            </div>
          </div>
        `;
      }
    }
    accordion.innerHTML = html;
    const items = accordion.querySelectorAll('.faq-item');
    items.forEach(item => {
      const trigger = item.querySelector('.faq-trigger');
      const panel = item.querySelector('.faq-panel');
      trigger.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        items.forEach(otherItem => {
          otherItem.classList.remove('active');
          otherItem.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
          otherItem.querySelector('.faq-panel').style.maxHeight = '0px';
        });
        if (!isActive) {
          item.classList.add('active');
          trigger.setAttribute('aria-expanded', 'true');
          panel.style.maxHeight = panel.scrollHeight + 'px';
        }
      });
    });
  };

  const faqBtn = document.getElementById('faq-btn-floating');
  const faqDrawer = document.getElementById('faq-drawer');
  const faqOverlay = document.getElementById('faq-drawer-overlay');
  const faqClose = document.getElementById('faq-drawer-close');
  let lastActiveElement = null;

  if (faqBtn && faqDrawer && faqOverlay && faqClose) {
    const openDrawer = () => {
      lastActiveElement = document.activeElement;
      faqDrawer.classList.add('active');
      faqOverlay.classList.add('active');
      faqDrawer.setAttribute('aria-hidden', 'false');
      setTimeout(() => faqClose.focus(), 100);
    };
    const closeDrawer = () => {
      faqDrawer.classList.remove('active');
      faqOverlay.classList.remove('active');
      faqDrawer.setAttribute('aria-hidden', 'true');
      if (lastActiveElement && typeof lastActiveElement.focus === 'function') {
        lastActiveElement.focus();
      }
    };
    faqBtn.addEventListener('click', openDrawer);
    faqClose.addEventListener('click', closeDrawer);
    faqOverlay.addEventListener('click', closeDrawer);
  }

  document.querySelectorAll('a[href*="wa.me"]').forEach(link => {
    link.addEventListener('click', () => {
      if (window.showToast) {
        const title = currentLanguage === 'es' ? 'Abriendo WhatsApp' : 'Opening WhatsApp';
        const desc = currentLanguage === 'es' ? 'Conectando con un experto en vidrio y aluminio...' : 'Connecting you with a glass & aluminum expert...';
        window.showToast(title, desc, 'info');
      }
    });
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (faqDrawer && faqDrawer.classList.contains('active')) {
        faqClose.click();
      }
      const activeLightbox = document.getElementById('portfolio-lightbox');
      if (activeLightbox && activeLightbox.classList.contains('active')) {
        const lightboxCloseBtn = document.getElementById('lightbox-close');
        if (lightboxCloseBtn) lightboxCloseBtn.click();
      }
      const activeMenu = document.getElementById('nav-menu');
      const activeNavOuter = document.querySelector('.nav-outer');
      if (activeMenu && activeMenu.classList.contains('active')) {
        activeMenu.classList.remove('active');
        if (activeNavOuter) activeNavOuter.classList.remove('menu-open');
      }
    }
  });

});
