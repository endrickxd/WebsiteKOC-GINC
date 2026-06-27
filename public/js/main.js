
document.addEventListener('DOMContentLoaded', () => {
  const getApiUrl = (endpoint) => {
    if (window.API_BASE_URL) {
      return `${window.API_BASE_URL}${endpoint}`;
    }
    if (window.location.origin.startsWith('file://')) {
      return `http://localhost:3000${endpoint}`;
    }
    if (window.location.port && window.location.port !== '3000' && window.location.hostname === 'localhost') {
      return `http://localhost:3000${endpoint}`;
    }
    return endpoint;
  };

  let currentLanguage = localStorage.getItem('kocg_lang') || 'en';
  let translations = {};
  window.preloaderFinished = !document.getElementById('preloader') || !!sessionStorage.getItem('kocg_visited');



  const preloader = document.getElementById('preloader');
  const progressBar = document.getElementById('preloader-progress-bar');

  if (preloader) {
    if (!!sessionStorage.getItem('kocg_visited')) {
      preloader.style.display = 'none';
      window.preloaderFinished = true;
    } else {
      window.preloaderFinished = false;
      const preloaderTl = gsap.timeline({
        onComplete: () => {
          gsap.to(preloader, {
            opacity: 0,
            duration: 0.6,
            ease: 'power2.out',
            onComplete: () => {
              preloader.style.display = 'none';
              window.preloaderFinished = true;
              sessionStorage.setItem('kocg_visited', 'true');
              if (typeof window.triggerHeroEntrance === 'function') {
                window.triggerHeroEntrance();
              }
            }
          });
        }
      });
      preloaderTl.fromTo('.preloader-logo', 
        { opacity: 0, scale: 0.8 }, 
        { opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out' }
      );
      preloaderTl.to(progressBar, 
        { width: '100%', duration: 1.2, ease: 'power2.inOut' },
        '-=0.2'
      );
      preloaderTl.to('.preloader-logo',
        { scale: 0.9, opacity: 0.8, duration: 0.4, ease: 'power2.in' }
      );
    }
  }

  window.triggerSuccessModal = function(title, message) {
    const modal = document.getElementById('success-modal');
    const modalTitle = document.getElementById('success-modal-title');
    const modalDesc = document.getElementById('success-modal-desc');
    const modalClose = document.getElementById('success-modal-close');
    if (modal && modalTitle && modalDesc) {
      modalTitle.textContent = title;
      modalDesc.innerHTML = message;
      modal.classList.add('active');
      const closeModal = () => {
        modal.classList.remove('active');
      };
      modalClose.onclick = closeModal;
      modal.onclick = (e) => {
        if (e.target === modal) {
          closeModal();
        }
      };
    }
  };

  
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
      team: { tag: "Leadership & Vision", title: "Executive Spotlight", subtitle: "Discover the expertise and vision driving KOC&G INC's structural masterpieces.", ceo_name: "Cesar Almendarez", ceo_role: "Chief Executive Officer & Founder", ceo_desc: "Cesar is the CEO of KOC&G INC and a leader passionate about his work. He focuses on guiding his team with excellence, ensuring success and the highest quality in every glazing and aluminum project." },
      reviews: { tag: "Client Feedback", title: "Trusted by Building Leaders", subtitle: "Here is what general contractors and architectural firms say about KOC&G INC.", empty: "No reviews submitted yet. Be the first to leave one!", write_title: "Leave a Review", label_name: "Full Name / Company", label_stars: "Rating", label_comment: "Review Message", submit: "Submit Review", success: "Review submitted successfully! Thank you.", error: "Failed to submit review. Please try again.", sort_label: "Sort by:", sort_recent: "Most recent", sort_oldest: "Oldest", sort_highest: "Highest rating", sort_lowest: "Lowest rating" },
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
      team: { tag: "Liderazgo y Visión", title: "Perfil Ejecutivo", subtitle: "Descubra la experiencia y la visión que impulsan las obras maestras estructurales de KOC&G INC.", ceo_name: "Cesar Almendarez", ceo_role: "Director Ejecutivo y Fundador", ceo_desc: "Cesar es el CEO de KOC&G INC y es un líder apasionado por su trabajo. Se enfoca en guiar a su equipo con excelencia, asegurando el éxito y la máxima calidad en cada proyecto de acristalamiento y aluminio." },
      reviews: { tag: "Comentarios de Clientes", title: "Confianza de los Líderes de Construcción", subtitle: "Esto es lo que dicen las constructoras generales y las firmas de arquitectura sobre KOC&G INC.", empty: "No hay opiniones todavía. ¡Sé el primero en dejar una!", write_title: "Escribir una Opinión", label_name: "Nombre Completo / Empresa", label_stars: "Calificación", label_comment: "Mensaje de Opinión", submit: "Enviar Opinión", success: "¡Opinión enviada exitosamente! Muchas gracias.", error: "Error al enviar la opinión. Por favor, inténtelo de nuevo.", sort_label: "Ordenar por:", sort_recent: "Más recientes", sort_oldest: "Más antiguas", sort_highest: "Mejor valoración", sort_lowest: "Peor valoración" },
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
      
      if (typeof window.renderGallery === 'function') {
        const activeFilterBtn = document.querySelector('.filter-btn.active');
        const activeFilter = activeFilterBtn ? activeFilterBtn.dataset.filter : 'all';
        window.renderGallery(lang, activeFilter);
      }
      
      fetchReviews();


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

  let lastScrollY = window.pageYOffset;
  const navOuter = document.querySelector('.nav-outer');
  const backToTopBtn = document.getElementById('back-to-top');

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  const sections = document.querySelectorAll('section');
  window.addEventListener('scroll', () => {
    let current = '';
    const scrollY = window.pageYOffset;
    
    if (navOuter) {
      if (scrollY > lastScrollY && scrollY > 100) {
        navOuter.classList.add('nav-hidden');
      } else {
        navOuter.classList.remove('nav-hidden');
      }
    }
    
    if (backToTopBtn) {
      if (scrollY > 300) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }

    lastScrollY = scrollY;
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 150;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') && link.getAttribute('href').slice(1) === current) {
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
  
  const allProjects = [
    {
      imgId: 7,
      category: "curtain",
      en: { title: "Skyline Corporate Tower", desc: "Installation of a high-performance double-glazed thermo-acoustic curtain wall, maximizing the building's energy efficiency." },
      es: { title: "Torre Corporativa Skyline", desc: "Instalación de muro cortina con vidrio doble termoacústico de alto rendimiento, maximizando la eficiencia energética del edificio." }
    },
    {
      imgId: 8,
      category: "storefront",
      en: { title: "Metropolis Shopping Mall", desc: "High-resistance structural glass facade and automated aluminum entryways engineered for heavy pedestrian traffic." },
      es: { title: "Centro Comercial Metrópolis", desc: "Fachada de vidrio estructural de alta resistencia y accesos automáticos de aluminio diseñados para un alto tráfico de personas." }
    },
    {
      imgId: 9,
      category: "glass",
      en: { title: "Nexus Glass Pavilion", desc: "Clean, minimalist structural glazing supported by tempered laminated glass fins and stainless steel spider fittings." },
      es: { title: "Pabellón de Cristal Nexus", desc: "Estructura limpia y minimalista soportada por costillas de vidrio laminado templado y herrajes tipo araña de acero inoxidable." }
    },
    {
      imgId: 10,
      category: "panels",
      en: { title: "Apex Tech Campus", desc: "Modern exterior cladding utilizing composite aluminum panels (ACM) combined with state-of-the-art ventilated facades." },
      es: { title: "Campus Tecnológico Apex", desc: "Revestimiento exterior moderno utilizando paneles de aluminio compuesto (ACM) combinados con fachadas ventiladas de última generación." }
    },
    {
      imgId: 11,
      category: "custom",
      en: { title: "Central Transport Terminal", desc: "Large-span geometric skylight dome featuring tempered safety glass, engineered for seismic loads and high wind resistance." },
      es: { title: "Terminal Central de Transporte", desc: "Cúpula y claraboya de gran dimensión con vidrios de seguridad templados, diseñada para soportar cargas sísmicas y fuertes vientos." }
    },
    {
      imgId: 12,
      category: "glass",
      en: { title: "Vista Hermosa Balustrades", desc: "Heavy-duty glass railings using laminated safety glass and minimalist stainless steel hardware." },
      es: { title: "Barandillas Vista Hermosa", desc: "Barandas de vidrio de alta resistencia utilizando vidrio laminado de seguridad y herrajes minimalistas de acero." }
    },
    {
      imgId: 13,
      category: "glass",
      en: { title: "Tech Plaza Office Fit-Out", desc: "Acoustic interior glass partitions and modular doors for modern commercial office spaces." },
      es: { title: "Acondicionamiento Plaza Tech", desc: "Particiones de vidrio acústico interior y puertas modulares para oficinas comerciales modernas." }
    },
    {
      imgId: 14,
      category: "custom",
      en: { title: "Metro Station Canopies", desc: "Architectural steel and glass canopies engineered to provide shelter and natural light at transit entrance points." },
      es: { title: "Marquesinas de la Estación de Metro", desc: "Marquesinas arquitectónicas de acero y vidrio diseñadas para proveer refugio e iluminación natural en accesos de tránsito." }
    },
    {
      imgId: 15,
      category: "curtain",
      en: { title: "Arts Theater Acoustic Wall", desc: "High-end soundproof glass curtain wall designed to block external urban noise while maintaining panoramic views." },
      es: { title: "Muro Acústico del Teatro de Artes", desc: "Muro cortina insonorizado de alta gama diseñado para bloquear el ruido urbano externo manteniendo vistas panorámicas." }
    },
    {
      imgId: 16,
      category: "storefront",
      en: { title: "Summit Center Pivot Doors", desc: "Large-format architectural aluminum pivot doors integrated with custom glass side panels." },
      es: { title: "Puertas Pivotantes de Summit Center", desc: "Puertas pivotantes de aluminio arquitectónico de gran formato integradas con paneles laterales de vidrio a medida." }
    },
    {
      imgId: 17,
      category: "custom",
      en: { title: "Health Hospital Glazing", desc: "Specialized antimicrobial-coated glass systems and security storefronts for clinical environments." },
      es: { title: "Ventanería de Hospital de Salud", desc: "Sistemas de vidrio especializados con revestimiento antimicrobiano y accesos de seguridad para ambientes clínicos." }
    },
    {
      imgId: 18,
      category: "glass",
      en: { title: "Nexus HQ Acoustic Partitions", desc: "Frameless double-glazed partitions offering superior sound isolation and glass-to-glass joints." },
      es: { title: "Particiones Acústicas Nexus HQ", desc: "Particiones de doble vidrio sin marco que ofrecen aislamiento acústico superior y juntas de vidrio a vidrio." }
    },
    {
      imgId: 19,
      category: "curtain",
      en: { title: "Aerospace Research Center", desc: "High-performance pressure-equalized curtain wall system designed for extreme thermal shifts." },
      es: { title: "Centro de Investigación Aeroespacial", desc: "Sistema de muro cortina igualado por presión de alto rendimiento diseñado para cambios térmicos extremos." }
    },
    {
      imgId: 20,
      category: "storefront",
      en: { title: "Vanguard Retail Storefront", desc: "Ultra-clear low-iron glass storefront showcasing commercial merchandise with maximum visibility." },
      es: { title: "Fachada Comercial Vanguard", desc: "Frente comercial de vidrio ultra claro con bajo contenido de hierro que exhibe mercancía con máxima visibilidad." }
    },
    {
      imgId: 21,
      category: "panels",
      en: { title: "Titanium Business Park", desc: "Architectural metallic facade clad in premium ACM panels with an integrated linear layout." },
      es: { title: "Parque Empresarial Titanio", desc: "Fachada metálica arquitectónica revestida con paneles ACM de primera calidad con diseño lineal integrado." }
    },
    {
      imgId: 22,
      category: "custom",
      en: { title: "Pacific Museum Skylights", desc: "Custom-engineered overhead glazing designed to filter UV light and protect historic exhibits." },
      es: { title: "Tragaluces del Museo del Pacífico", desc: "Acristalamiento superior diseñado a medida para filtrar la luz UV y proteger exhibiciones históricas." }
    },
    {
      imgId: 23,
      category: "glass",
      en: { title: "Meridian Residential Balconies", desc: "Frameless glass balustrades with structural glass railings offering unobstructed coastal views." },
      es: { title: "Balcones Residenciales Meridian", desc: "Barandas de vidrio sin marco con pasamanos estructurales que ofrecen vistas costeras despejadas." }
    },
    {
      imgId: 24,
      category: "curtain",
      en: { title: "Horizon Finance Center", desc: "Stately unitized glass curtain wall reflecting corporate prestige and modern architectural design." },
      es: { title: "Centro Financiero Horizonte", desc: "Muro cortina unitizado de vidrio reflejante que proyecta prestigio corporativo y diseño moderno." }
    },
    {
      imgId: 25,
      category: "storefront",
      en: { title: "Grand Plaza Hotel Entrance", desc: "Heavy-duty automatic sliding glass entryways with custom bronze-anodized aluminum frame profiles." },
      es: { title: "Entrada del Hotel Grand Plaza", desc: "Accesos automáticos de vidrio deslizante de alta resistencia con perfiles de aluminio anodizado bronce." }
    },
    {
      imgId: 26,
      category: "panels",
      en: { title: "Innovation Lab Cladding", desc: "Insulated metal panel system offering outstanding thermal insulation and a sleek exterior look." },
      es: { title: "Revestimiento del Lab de Innovación", desc: "Sistema de paneles metálicos aislantes que ofrece un excelente aislamiento térmico y estética exterior elegante." }
    },
    {
      imgId: 27,
      category: "custom",
      en: { title: "Greenhouse Botanical Dome", desc: "Architectural glass dome structure using specialized high-transmittance curved laminated safety glass." },
      es: { title: "Domo Botánico del Invernadero", desc: "Estructura de domo de vidrio arquitectónico utilizando vidrio laminado de seguridad curvo de alta transmitancia." }
    },
    {
      imgId: 28,
      category: "curtain",
      en: { title: "Starlight Observation Tower", desc: "Circular structural curtain wall utilizing faceted double glass panes for a full panoramic view." },
      es: { title: "Torre de Observación Starlight", desc: "Muro cortina estructural circular que utiliza paneles de doble vidrio facetados para una vista panorámica completa." }
    },
    {
      imgId: 29,
      category: "storefront",
      en: { title: "Boutique District Entrances", desc: "Elegant frameless glass entryways featuring custom heavy-duty patch fittings and locking hardware." },
      es: { title: "Accesos del Distrito de Boutiques", desc: "Entradas elegantes de vidrio templado sin marcos con accesorios de parche de alta resistencia a medida." }
    },
    {
      imgId: 30,
      category: "panels",
      en: { title: "Matrix Data Center Facade", desc: "Perforated architectural metal screens paired with insulated composite panels for thermal efficiency." },
      es: { title: "Fachada del Centro de Datos Matrix", desc: "Pantallas metálicas arquitectónicas perforadas combinadas con paneles compuestos aislantes para eficiencia térmica." }
    },
    {
      imgId: 31,
      category: "glass",
      en: { title: "Infinity Pool Windbreaks", desc: "Thick structural glass windbreak panels designed to withstand high winds on luxury rooftop terraces." },
      es: { title: "Cortavientos de Piscina Infinity", desc: "Paneles cortavientos de vidrio estructural grueso diseñados para soportar fuertes vientos en terrazas de lujo." }
    },
    {
      imgId: 32,
      category: "custom",
      en: { title: "Atrium Cable-Net Glass Wall", desc: "High-tension structural cable-net glass wall providing maximum transparency for a grand lobby." },
      es: { title: "Muro de Vidrio Soportado por Cables", desc: "Muro de vidrio estructural soportado por una red de cables de alta tensión, brindando máxima transparencia." }
    },
    {
      imgId: 33,
      category: "curtain",
      en: { title: "Aero City Office Hub", desc: "Thermally broken unitized curtain wall utilizing reflective blue double-glazed architectural glass." },
      es: { title: "Centro de Oficinas Aero City", desc: "Muro cortina unitizado con rotura de puente térmico y vidrio azul reflectante de alto rendimiento." }
    },
    {
      imgId: 34,
      category: "storefront",
      en: { title: "Metropolitan Theater Entry", desc: "Grand multi-door aluminum storefront entrance designed for safe, high-volume public egress." },
      es: { title: "Acceso del Teatro Metropolitano", desc: "Gran frente comercial de aluminio con múltiples puertas diseñado para una evacuación pública segura de alto volumen." }
    },
    {
      imgId: 35,
      category: "panels",
      en: { title: "Transit Terminal Metal Cladding", desc: "Sturdy structural metal panels protecting the exterior shell from high-traffic urban wear." },
      es: { title: "Revestimiento Metálico de Terminal", desc: "Paneles metálicos estructurales robustos que protegen el exterior del desgaste urbano de alto tráfico." }
    },
    {
      imgId: 36,
      category: "glass",
      en: { title: "Penthouse Skylight Loft", desc: "High-insulation flat glass skylights with integrated remote-controlled dynamic solar shading." },
      es: { title: "Tragaluz del Loft Penthouse", desc: "Tragaluces planos de vidrio de alto aislamiento con persianas solares dinámicas controladas a distancia." }
    },
    {
      imgId: 37,
      category: "custom",
      en: { title: "Zenith Canopy System", desc: "Suspended glass canopy featuring point-supported safety glass and stainless steel tie rods." },
      es: { title: "Sistema de Marquesina Zenith", desc: "Marquesina de vidrio suspendida con soporte puntual de vidrio de seguridad y tirantes de acero inoxidable." }
    },
    {
      imgId: 38,
      category: "curtain",
      en: { title: "Cybernetics Corporate Park", desc: "State-of-the-art active ventilated curtain wall with integrated architectural lighting channels." },
      es: { title: "Parque Corporativo Cybernetics", desc: "Muro cortina ventilado activo de última generación con canales de iluminación arquitectónica integrados." }
    },
    {
      imgId: 39,
      category: "storefront",
      en: { title: "City Hall Main Entrances", desc: "Monumental architectural bronze-clad storefront entries with custom heavy-duty pivots." },
      es: { title: "Entradas Principales del Palacio Municipal", desc: "Accesos comerciales monumentales revestidos de bronce con pivotes de alta resistencia a medida." }
    },
    {
      imgId: 40,
      category: "panels",
      en: { title: "Apex Distribution Center", desc: "Insulated metal panel walls engineered for optimal thermal regulation and rapid site installation." },
      es: { title: "Centro de Distribución Apex", desc: "Paredes de paneles metálicos aislantes diseñadas para una regulación térmica óptima y rápida instalación." }
    },
    {
      imgId: 41,
      category: "glass",
      en: { title: "Lakeside Sunroom Glass", desc: "High-transmittance insulated glass walls for residential sunrooms, maximizing solar heat gain." },
      es: { title: "Vidrio de Sala Solar junto al Lago", desc: "Paredes de vidrio aislante de alta transmitancia para salas solares residenciales, maximizando la ganancia térmica." }
    },
    {
      imgId: 42,
      category: "custom",
      en: { title: "Museum Floating Glass Bridge", desc: "Structural glass flooring panels engineered with triple-laminated slip-resistant safety glass." },
      es: { title: "Puente Flotante de Vidrio del Museo", desc: "Paneles de piso de vidrio estructural diseñados con triple laminación y tratamiento antideslizante de seguridad." }
    },
    {
      imgId: 43,
      category: "curtain",
      en: { title: "Genesis Science Center", desc: "Bespoke faceted curtain wall facade matching complex angular building shapes and structural loads." },
      es: { title: "Centro de Ciencias Génesis", desc: "Fachada de muro cortina facetada a medida que se adapta a formas angulares complejas y cargas estructurales." }
    },
    {
      imgId: 45,
      category: "storefront",
      en: { title: "Luxury Brand Retail Entry", desc: "High-security storefront using burglar-resistant laminated safety glass and stainless steel frames." },
      es: { title: "Entrada Comercial de Marca de Lujo", desc: "Frente comercial de alta seguridad utilizando vidrio laminado antirrobo y perfiles de acero inoxidable." }
    },
    {
      imgId: 46,
      category: "panels",
      en: { title: "Omni Industrial Park Facade", desc: "Heavy-gauge textured metal panels providing a durable finish against harsh environments." },
      es: { title: "Fachada del Parque Industrial Omni", desc: "Paneles metálicos texturizados de calibre grueso que brindan un acabado duradero contra ambientes hostiles." }
    },
    {
      imgId: 47,
      category: "glass",
      en: { title: "Vista Panorama Glass Deck", desc: "Structural glass railing system utilizing bottom-channel shoe mounts for seamless views." },
      es: { title: "Terraza de Vidrio Vista Panorama", desc: "Sistema de baranda de vidrio estructural utilizando montaje de perfil base inferior para vistas ininterrumpidas." }
    },
    {
      imgId: 48,
      category: "custom",
      en: { title: "Eco-Atrium Biosphere Glazing", desc: "Complex architectural steel-and-glass dome envelope containing microclimate environmental controls." },
      es: { title: "Acristalamiento de la Biosfera Eco-Atrio", desc: "Envolvente complejo de acero y vidrio para domo que alberga controles ambientales de microclima." }
    },
    {
      imgId: 49,
      category: "curtain",
      en: { title: "Summit Office Skyscraper", desc: "Thermally isolated high-wind curtain wall system with integrated shading elements." },
      es: { title: "Rascacielos de Oficinas Summit", desc: "Sistema de muro cortina con aislamiento térmico y resistencia a altos vientos con elementos de sombreado integrados." }
    },
    {
      imgId: 50,
      category: "storefront",
      en: { title: "Boulevard Commerce Center", desc: "Thermally-broken commercial storefront framing with insulated double glass panels." },
      es: { title: "Centro Comercial Boulevard", desc: "Perfilería comercial con rotura de puente térmico y paneles de doble vidrio aislante." }
    },
    {
      imgId: 51,
      category: "panels",
      en: { title: "Modernist Tech Annex", desc: "Contrast-rich facade featuring composite ACM panels and dark anodized aluminum profiles." },
      es: { title: "Anexo Tecnológico Modernista", desc: "Fachada de alto contraste con paneles ACM compuestos y perfiles de aluminio anodizado oscuro." }
    },
    {
      imgId: 52,
      category: "glass",
      en: { title: "Executive Boardroom Partitions", desc: "Smart glass interior partitions that switch from clear to opaque for private meetings." },
      es: { title: "Particiones de Sala de Juntas Ejecutiva", desc: "Particiones interiores de vidrio inteligente que cambian de transparente a opaco para reuniones privadas." }
    },
    {
      imgId: 53,
      category: "custom",
      en: { title: "Plaza Grand Entrance Canopy", desc: "Overhead structural canopy made with tempered safety glass and suspended steel rods." },
      es: { title: "Marquesina de Entrada Plaza Grand", desc: "Marquesina estructural superior fabricada con vidrio templado de seguridad y tirantes de acero suspendidos." }
    },
    {
      imgId: 54,
      category: "curtain",
      en: { title: "Harbor Corporate Center", desc: "Unitized high-reflectivity glass curtain wall facade capturing beautiful coastal light reflections." },
      es: { title: "Centro Corporativo Harbor", desc: "Muro cortina unitizado de vidrio de alta reflectividad que captura hermosos reflejos de luz costera." }
    },
    {
      imgId: 55,
      category: "storefront",
      en: { title: "Urban Market Entry", desc: "Heavy-duty commercial glass sliding entrances and storefront partitions for public markets." },
      es: { title: "Acceso de Mercado Urbano", desc: "Entradas deslizantes comerciales y particiones de tienda de vidrio de alta resistencia para mercados públicos." }
    }
  ];

  const totalSlides = 12;
  let activeIndex = 0;
  let autoplayTimer = null;

  function getProjectData(index, lang) {
    const project = allProjects[(index - 1) % allProjects.length];
    const data = lang === 'es' ? project.es : project.en;
    return {
      title: data.title,
      desc: data.desc,
      imgId: project.imgId,
      category: project.category
    };
  }

  window.renderDynamicCarousel = function(lang) {
    if (!carousel) return;
    
    let html = '';
    for (let i = 1; i <= totalSlides; i++) {
      const data = getProjectData(i, lang);
      html += `
        <div class="portfolio-card ${i === 1 ? 'active' : ''}" data-index="${i - 1}">
          <div class="portfolio-image-wrapper" data-index="${i - 1}" style="cursor: pointer;">
            <img src="https://raw.githubusercontent.com/endrickxd/kocg-assets/main/Project${data.imgId}.jpeg" alt="${data.title}" class="portfolio-image" onerror="this.onerror=null; this.src='assets/project${(i - 1) % 5 + 1}.jpg';">
            <div class="portfolio-hover-overlay">
              <div class="zoom-icon-circle">
                <i class="ph-light ph-magnifying-glass-plus"></i>
              </div>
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
        const randomId = Math.floor(Math.random() * 12) + 1;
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
        <div class="featured-card animate-on-scroll" data-index="${id - 1}">
          <div class="portfolio-image-wrapper" data-index="${id - 1}" style="cursor: pointer;">
            <img src="https://raw.githubusercontent.com/endrickxd/kocg-assets/main/Project${data.imgId}.jpeg" alt="${data.title}" class="portfolio-image" onerror="this.onerror=null; this.src='assets/project${(id - 1) % 5 + 1}.jpg';">
            <div class="portfolio-hover-overlay">
              <div class="zoom-icon-circle">
                <i class="ph-light ph-magnifying-glass-plus"></i>
              </div>
              <span class="zoom-overlay-text">${lang === 'es' ? 'Ampliar' : 'Zoom'}</span>
            </div>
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
    const imgWrappers = document.querySelectorAll('.portfolio-image-wrapper');
    imgWrappers.forEach(wrap => {
      const clone = wrap.cloneNode(true);
      wrap.parentNode.replaceChild(clone, wrap);
    });

    const triggerOpen = (wrap) => {
      const index = parseInt(wrap.dataset.index);
      let imageElement = wrap.querySelector('img');
      imageElement = imageElement ? imageElement.cloneNode(true) : null;
      
      if (!imageElement) {
        const data = getProjectData(index + 1, currentLanguage);
        imageElement = document.createElement('img');
        imageElement.src = `https://raw.githubusercontent.com/endrickxd/kocg-assets/main/Project${data.imgId}.jpeg`;
        imageElement.alt = data.title;
        imageElement.className = 'portfolio-image';
        imageElement.onerror = function() {
          this.onerror = null;
          this.src = `assets/project${(index % 5) + 1}.jpg`;
        };
      }
      
      const mediaContainer = document.getElementById('lightbox-media-container');
      mediaContainer.innerHTML = '';
      if (imageElement) {
        mediaContainer.appendChild(imageElement);
      }
      
      lightbox.classList.add('active');
      lightbox.setAttribute('aria-hidden', 'false');
    };

    const activeWraps = document.querySelectorAll('.portfolio-image-wrapper');
    activeWraps.forEach(wrap => {
      wrap.addEventListener('click', (e) => {
        e.stopPropagation();
        triggerOpen(wrap);
      });
    });
  }

  if (lightboxClose && lightbox) {
    lightboxClose.addEventListener('click', () => {
      lightbox.classList.remove('active');
      lightbox.setAttribute('aria-hidden', 'true');
    });
    
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox || e.target.classList.contains('lightbox-content') || e.target.classList.contains('lightbox-media')) {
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


  
  
  
  const videoOverlay = document.getElementById('video-overlay');
  const videoPlayBtn = document.getElementById('video-play-btn');
  const videoWrapper = document.getElementById('video-wrapper');

  if (videoOverlay && videoPlayBtn && videoWrapper) {
    const placeholder = document.getElementById('company-video-placeholder');
    if (placeholder) {
      const videoId = 'x4nliPFUbnA';
      const maxResUrl = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
      const hqUrl = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
      const img = new Image();
      img.onload = function() {
        if (this.width > 120) {
          placeholder.style.backgroundImage = `url('${maxResUrl}')`;
        } else {
          placeholder.style.backgroundImage = `url('${hqUrl}')`;
        }
      };
      img.onerror = function() {
        placeholder.style.backgroundImage = `url('${hqUrl}')`;
      };
      img.src = maxResUrl;
    }

    const playVideo = (e) => {
      e.stopPropagation();
      videoWrapper.classList.add('playing');
      
      const iframe = document.createElement('iframe');
      iframe.setAttribute('class', 'company-video');
      iframe.setAttribute('id', 'company-video');
      iframe.setAttribute('src', 'https://www.youtube.com/embed/x4nliPFUbnA?autoplay=1&rel=0&showinfo=0&controls=1');
      iframe.setAttribute('title', 'KOC&G INC operations');
      iframe.setAttribute('frameborder', '0');
      iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
      iframe.setAttribute('allowfullscreen', 'true');
      iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
      iframe.style.width = '100%';
      iframe.style.height = '100%';
      iframe.style.position = 'absolute';
      iframe.style.top = '0';
      iframe.style.left = '0';
      
      const placeholderEl = document.getElementById('company-video-placeholder');
      if (placeholderEl) {
        placeholderEl.remove();
      }
      
      videoWrapper.insertBefore(iframe, videoOverlay);
      
      videoOverlay.style.display = 'none';
    };

    videoOverlay.addEventListener('click', playVideo);
    videoPlayBtn.addEventListener('click', playVideo);
  }


  
  
  
  const reviewsFeed = document.getElementById('reviews-feed');
  const reviewForm = document.getElementById('review-form');
  const starBtns = document.querySelectorAll('#stars-selector .star-btn');
  const starInput = document.getElementById('review-stars-input');
  const reviewFeedback = document.getElementById('review-feedback');

  
  let activeReviews = [];
  const reviewsSortSelect = document.getElementById('reviews-sort');

  if (reviewsSortSelect) {
    reviewsSortSelect.addEventListener('change', () => {
      sortAndRenderReviews();
    });
  }

  async function fetchReviews() {
    if (!reviewsFeed) return;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2500);
    try {
      const response = await fetch(getApiUrl('/api/reviews'), { signal: controller.signal });
      clearTimeout(timeoutId);
      if (!response.ok) throw new Error('Network error');
      const result = await response.json();
      if (!result || !result.success) throw new Error('Invalid response');
      const dbReviews = result.data || [];
      const uniqueMockReviews = localMockReviews.filter(mock => 
        !dbReviews.some(db => db.name === mock.name && db.comment === mock.comment)
      );
      activeReviews = [...dbReviews, ...uniqueMockReviews];
      sortAndRenderReviews();
    } catch (error) {
      clearTimeout(timeoutId);
      console.warn('[Reviews] Backend offline or blocked by CORS. Loading local mock reviews.');
      activeReviews = [...localMockReviews];
      sortAndRenderReviews();
    }
  }

  function sortAndRenderReviews() {
    const sortBy = reviewsSortSelect ? reviewsSortSelect.value : 'recent';
    const sorted = [...activeReviews];
    
    if (sortBy === 'recent') {
      sorted.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (sortBy === 'oldest') {
      sorted.sort((a, b) => new Date(a.date) - new Date(b.date));
    } else if (sortBy === 'highest') {
      sorted.sort((a, b) => b.stars - a.stars || new Date(b.date) - new Date(a.date));
    } else if (sortBy === 'lowest') {
      sorted.sort((a, b) => a.stars - b.stars || new Date(b.date) - new Date(a.date));
    }
    
    const countEl = document.getElementById('reviews-count');
    if (countEl) {
      const count = sorted.length;
      if (currentLanguage === 'es') {
        countEl.textContent = count === 1 ? '1 reseña' : `${count} reseñas`;
      } else {
        countEl.textContent = count === 1 ? '1 review' : `${count} reviews`;
      }
    }
    
    renderReviews(sorted);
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

      const imageHTML = review.image ? `
        <div class="portfolio-image-wrapper mt-4" data-index="-1" style="cursor: pointer; max-width: 320px; aspect-ratio: 16/10;">
          <img src="${review.image}" alt="Work photo by ${escapeHTML(review.name)}" class="portfolio-image" onerror="this.style.display='none';">
          <div class="portfolio-hover-overlay">
            <div class="zoom-icon-circle" style="width: 2.5rem; height: 2.5rem; font-size: 1.1rem;">
              <i class="ph-light ph-magnifying-glass-plus"></i>
            </div>
          </div>
        </div>
      ` : '';

      return `
        <div class="card-outer review-item-card mb-4 animate-on-scroll in-view">
          <div class="card-inner p-6 flex-col">
            <div class="review-meta">
              <span class="reviewer-name">${escapeHTML(review.name)}</span>
              <span class="review-date">${formattedDate}</span>
            </div>
            <div class="stars mt-2">${starsHTML}</div>
            <p class="review-text mt-4">"${escapeHTML(review.comment)}"</p>
            ${imageHTML}
          </div>
        </div>
      `;
    }).join('');

    bindLightboxTriggers();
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

  
  const reviewUploadZone = document.getElementById('review-upload-zone');
  const reviewFileInput = document.getElementById('review-image');
  const reviewFilenameDisplay = document.getElementById('review-upload-filename');

  if (reviewUploadZone && reviewFileInput && reviewFilenameDisplay) {
    reviewUploadZone.addEventListener('click', () => {
      reviewFileInput.click();
    });

    reviewFileInput.addEventListener('change', () => {
      handleReviewFileSelection(reviewFileInput.files[0]);
    });

    reviewUploadZone.addEventListener('dragover', (e) => {
      e.preventDefault();
      reviewUploadZone.classList.add('accent-card-outer');
    });

    ['dragleave', 'dragend'].forEach(evt => {
      reviewUploadZone.addEventListener(evt, () => {
        reviewUploadZone.classList.remove('accent-card-outer');
      });
    });

    reviewUploadZone.addEventListener('drop', (e) => {
      e.preventDefault();
      reviewUploadZone.classList.remove('accent-card-outer');
      
      const file = e.dataTransfer.files[0];
      if (file) {
        const dataTransfer = new DataTransfer();
        dataTransfer.items.add(file);
        reviewFileInput.files = dataTransfer.files;
        handleReviewFileSelection(file);
      }
    });

    function handleReviewFileSelection(file) {
      if (!file) {
        reviewFilenameDisplay.textContent = '';
        return;
      }

      if (!file.type.startsWith('image/')) {
        alert('Only image files are allowed!');
        reviewFileInput.value = '';
        reviewFilenameDisplay.textContent = '';
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        alert('File size exceeds the 5MB limit.');
        reviewFileInput.value = '';
        reviewFilenameDisplay.textContent = '';
        return;
      }

      reviewFilenameDisplay.textContent = file.name;
    }
  }

  if (reviewForm) {
    reviewForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const submissionData = new FormData(reviewForm);
      reviewFeedback.className = 'form-feedback';
      reviewFeedback.textContent = '';
      reviewFeedback.style.color = '';

      try {
        const response = await fetch(getApiUrl('/api/reviews'), {
          method: 'POST',
          body: submissionData
        });
        
        let result;
        try {
          result = await response.json();
        } catch (jsonErr) {}
        
        if (!response.ok) {
          const errMsg = result && result.error ? `${result.message} (${result.error})` : (result && result.message ? result.message : 'Server error');
          reviewFeedback.className = 'form-feedback error';
          reviewFeedback.style.color = 'var(--accent-bright)';
          reviewFeedback.textContent = errMsg;
          return;
        }

        reviewFeedback.className = 'form-feedback success';
        reviewFeedback.style.color = '';
        const msg = translations.reviews && translations.reviews.success ? translations.reviews.success : 'Review submitted successfully!';
        reviewFeedback.textContent = msg;
        if (window.triggerSuccessModal) {
          const title = currentLanguage === 'es' ? '¡Reseña Recibida!' : 'Review Submitted!';
          window.triggerSuccessModal(title, msg);
        }
        
        reviewForm.reset();
        if (reviewFilenameDisplay) reviewFilenameDisplay.textContent = '';
        starBtns.forEach(b => b.classList.add('active'));
        starInput.value = 5;
        
        fetchReviews();
      } catch (error) {
        if (error.name === 'TypeError') {
          console.warn('[-] Network error. Simulating client-side submission.');
          
          reviewFeedback.className = 'form-feedback success';
          const msg = translations.reviews && translations.reviews.success ? translations.reviews.success : 'Review submitted successfully!';
          reviewFeedback.textContent = msg;
          if (window.triggerSuccessModal) {
            const title = currentLanguage === 'es' ? '¡Reseña Recibida!' : 'Review Submitted!';
            window.triggerSuccessModal(title, msg);
          }
          
          const nameVal = document.getElementById('review-name').value;
          const starsVal = parseInt(starInput.value);
          const commentVal = document.getElementById('review-comment').value;
          const file = reviewFileInput ? reviewFileInput.files[0] : null;

          if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
              const simulatedReview = {
                name: nameVal,
                stars: starsVal,
                comment: commentVal,
                image: reader.result,
                date: new Date().toISOString()
              };
              localMockReviews.unshift(simulatedReview);
              activeReviews = [...localMockReviews];
              sortAndRenderReviews();
              
              reviewForm.reset();
              if (reviewFilenameDisplay) reviewFilenameDisplay.textContent = '';
              starBtns.forEach(b => b.classList.add('active'));
              starInput.value = 5;
            };
            reader.readAsDataURL(file);
          } else {
            const simulatedReview = {
              name: nameVal,
              stars: starsVal,
              comment: commentVal,
              image: null,
              date: new Date().toISOString()
            };
            localMockReviews.unshift(simulatedReview);
            activeReviews = [...localMockReviews];
            sortAndRenderReviews();
            
            reviewForm.reset();
            if (reviewFilenameDisplay) reviewFilenameDisplay.textContent = '';
            starBtns.forEach(b => b.classList.add('active'));
            starInput.value = 5;
          }
        } else {
          reviewFeedback.className = 'form-feedback error';
          reviewFeedback.style.color = 'var(--accent-bright)';
          reviewFeedback.textContent = error.message || 'An error occurred.';
        }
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
        const response = await fetch(getApiUrl('/api/quote'), {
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
        let fullMsg = successMsg;
        if (result.previewUrl) {
          fullMsg += `<br><a href="${result.previewUrl}" target="_blank" class="accent-text" style="display:inline-block; margin-top:12px; text-decoration:underline; font-weight:600;">[Dev Preview] View Sent Email (Ethereal) ↗</a>`;
        }
        quoteFeedback.innerHTML = fullMsg;
        if (window.triggerSuccessModal) {
          const title = currentLanguage === 'es' ? '¡Solicitud Recibida!' : 'Quotation Submitted!';
          window.triggerSuccessModal(title, fullMsg);
        }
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
        const response = await fetch(getApiUrl('/api/careers'), {
          method: 'POST',
          body: formData
        });
        
        const result = await response.json();
        
        if (!response.ok || !result.success) {
          throw new Error(result.message || 'Submit error.');
        }

        careerFeedback.className = 'form-feedback success';
        let successMsg = getTranslationValue(translations, 'careers.success');
        let fullMsg = successMsg;
        if (result.previewUrl) {
          fullMsg += `<br><a href="${result.previewUrl}" target="_blank" class="accent-text" style="display:inline-block; margin-top:12px; text-decoration:underline; font-weight:600;">[Dev Preview] View Sent Email (Ethereal) ↗</a>`;
        }
        careerFeedback.innerHTML = fullMsg;
        if (window.triggerSuccessModal) {
          const title = currentLanguage === 'es' ? '¡Candidatura Recibida!' : 'Application Submitted!';
          window.triggerSuccessModal(title, fullMsg);
        }
        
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
        const hasCustomGsap = el.closest('#about') || el.closest('#featured') || el.closest('#services') || el.closest('#portals') || el.closest('#contact') || el.closest('#reviews') || el.closest('#team') || el.classList.contains('hero-logo-showcase');
        if (hasCustomGsap) {
          el.style.transition = 'none';
          el.classList.add('in-view');
        } else {
          ScrollTrigger.create({
            trigger: el,
            start: 'top 85%',
            onEnter: () => el.classList.add('in-view')
          });
        }
      });

      
      window.triggerHeroEntrance = function() {
        if (!document.querySelector('.hero-section')) return;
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
      };

      if (window.preloaderFinished) {
        window.triggerHeroEntrance();
      }

      
      if (document.querySelector('#about')) {
        gsap.from('#about .bento-card', {
          scrollTrigger: {
            trigger: '#about',
            start: 'top 80%',
            toggleActions: 'play none none none'
          },
          y: 35,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power3.out',
          onComplete: function() {
            gsap.set(this.targets(), { clearProps: 'transform,opacity' });
          }
        });
      }

      
      if (document.querySelector('#featured')) {
        gsap.from('#featured-grid .featured-card', {
          scrollTrigger: {
            trigger: '#featured',
            start: 'top 80%',
            toggleActions: 'play none none none'
          },
          y: 35,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power3.out',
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
          y: 35,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power3.out',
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
          y: 35,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out'
        });
      }

      
      if (document.querySelector('#operations-video')) {
        gsap.from('#operations-video .video-card-outer', {
          scrollTrigger: {
            trigger: '#operations-video',
            start: 'top 80%',
            toggleActions: 'play none none none'
          },
          scale: 0.97,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out'
        });
      }

      
      if (document.querySelector('#team')) {
        gsap.from('#team .ceo-slideshow-container', {
          scrollTrigger: {
            trigger: '#team',
            start: 'top 80%',
            toggleActions: 'play none none none'
          },
          x: -35,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          onComplete: function() {
            gsap.set(this.targets(), { clearProps: 'transform,opacity' });
          }
        });
        
        gsap.from('#team .ceo-info', {
          scrollTrigger: {
            trigger: '#team',
            start: 'top 80%',
            toggleActions: 'play none none none'
          },
          x: 35,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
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
          x: -30,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out'
        });
        
        gsap.from('#reviews .add-review-card', {
          scrollTrigger: {
            trigger: '#reviews',
            start: 'top 80%',
            toggleActions: 'play none none none'
          },
          x: 30,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out'
        });
      }

      
      if (document.querySelector('#portals')) {
        gsap.from('#portals .portal-card', {
          scrollTrigger: {
            trigger: '#portals',
            start: 'top 80%',
            toggleActions: 'play none none none'
          },
          y: 35,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power3.out',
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
          y: 30,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power3.out',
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

      document.querySelectorAll('.section-header').forEach(header => {
        gsap.from(header.querySelectorAll('.eyebrow, .section-title, .section-subtitle'), {
          scrollTrigger: {
            trigger: header,
            start: 'top 85%',
            toggleActions: 'play none none none'
          },
          y: 30,
          opacity: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power2.out'
        });
      });

      if (document.querySelector('.footer')) {
        gsap.from('.footer .footer-col', {
          scrollTrigger: {
            trigger: '.footer',
            start: 'top 90%',
            toggleActions: 'play none none none'
          },
          y: 30,
          opacity: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power2.out'
        });
      }
      
      scrollElements.forEach(el => {
        const hasCustomGsap = el.closest('#about') || el.closest('#featured-projects') || el.closest('#services') || el.closest('#portals') || el.closest('#contact') || el.closest('#reviews') || el.closest('#team') || el.classList.contains('hero-logo-showcase');
        if (hasCustomGsap) {
          el.classList.add('in-view');
        }
      });
      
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

  window.renderGallery = function(lang, filter = 'all') {
    const galleryGridEl = document.getElementById('gallery-grid');
    if (!galleryGridEl) return;

    const getCategoryName = (cat, l) => {
      const cats = {
        en: { curtain: "Curtain Walls", storefront: "Storefronts", glass: "Glass Systems", panels: "Metal Panels", custom: "Specialized" },
        es: { curtain: "Muros Cortina", storefront: "Frentes Comerciales", glass: "Sistemas de Vidrio", panels: "Paneles Metálicos", custom: "Especiales" }
      };
      return cats[l]?.[cat] || cat;
    };

    let html = '';
    allProjects.forEach((project, idx) => {
      if (filter !== 'all' && project.category !== filter) return;
      
      const data = lang === 'es' ? project.es : project.en;
      html += `
        <div class="featured-card gallery-item-modern gallery-card" data-index="${idx}" data-category="${project.category}" style="opacity: 0; transform: translateY(20px);">
          <div class="portfolio-image-wrapper" data-index="${idx}" style="cursor: pointer;">
            <img src="https://raw.githubusercontent.com/endrickxd/kocg-assets/main/Project${project.imgId}.jpeg" alt="${data.title}" class="portfolio-image" loading="lazy" onerror="this.onerror=null; this.src='assets/project${(idx % 5) + 1}.jpg';">
            <div class="portfolio-hover-overlay">
              <div class="zoom-icon-circle">
                <i class="ph-light ph-magnifying-glass-plus"></i>
              </div>
              <span class="zoom-overlay-text">${lang === 'es' ? 'Ampliar' : 'Zoom'}</span>
            </div>
          </div>
        </div>
      `;
    });

    galleryGridEl.innerHTML = html;
    bindLightboxTriggers();

    const cards = galleryGridEl.querySelectorAll('.gallery-card');
    if (typeof gsap !== 'undefined' && cards.length > 0) {
      gsap.to(cards, {
        opacity: 1,
        y: 0,
        duration: 0.4,
        stagger: 0.05,
        ease: "power2.out",
        overwrite: "auto"
      });
    } else {
      cards.forEach(card => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      });
    }
  };

  const galleryGridEl = document.getElementById('gallery-grid');
  if (galleryGridEl) {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');
        const filter = btn.dataset.filter;
        window.renderGallery(currentLanguage, filter);
      });
    });

    window.renderGallery(currentLanguage, 'all');
  }

  const ceoSlides = document.querySelectorAll('.ceo-slide');
  if (ceoSlides.length > 0) {
    let currentCeoSlide = 0;
    setInterval(() => {
      ceoSlides[currentCeoSlide].classList.remove('active');
      currentCeoSlide = (currentCeoSlide + 1) % ceoSlides.length;
      ceoSlides[currentCeoSlide].classList.add('active');
    }, 4000);
  }

  initLanguage();
});
