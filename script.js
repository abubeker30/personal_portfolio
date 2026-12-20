/**
 * Abubeker Mohammed - Personal Portfolio Interactive Scripts
 * Features: Typewriter, Theme Toggle, Skills & Project Filter, Modal Preview, Form Validation
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic Copyright Year
  const yearElement = document.getElementById('current-year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // 2. Typewriter Effect tailored to Abubeker's Disciplines
  const typewriterElement = document.getElementById('typewriter');
  if (typewriterElement) {
    const words = [
      'responsive websites & web apps.',
      'clean UI/UX prototypes in Figma.',
      'cinematic videos & dynamic edits.',
      'practical information systems.'
    ];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function type() {
      const currentWord = words[wordIndex];

      if (isDeleting) {
        typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 45;
      } else {
        typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 95;
      }

      if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        typeSpeed = 1800; // Pause at end of phrase
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 400; // Pause before next phrase
      }

      setTimeout(type, typeSpeed);
    }

    type();
  }

  // 3. Theme Toggle (Dark / Light Mode)
  const themeToggle = document.getElementById('theme-toggle');
  const root = document.documentElement;

  const savedTheme = localStorage.getItem('abubeker-portfolio-theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme) {
    root.setAttribute('data-theme', savedTheme);
  } else if (!systemPrefersDark) {
    root.setAttribute('data-theme', 'light');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = root.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', newTheme);
      localStorage.setItem('abubeker-portfolio-theme', newTheme);
    });
  }

  // 4. Header Scroll Effect & Active Section Highlighting
  const header = document.getElementById('header');
  const backToTopBtn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    if (scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    if (backToTopBtn) {
      if (scrollY > 400) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Active Navigation link observer
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.desktop-nav .nav-link');

  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -70% 0px',
    threshold: 0
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => sectionObserver.observe(section));

  // 5. Mobile Drawer Navigation
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  if (mobileMenuBtn && mobileDrawer) {
    const toggleMobileMenu = () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      document.body.classList.toggle('mobile-menu-open', isOpen);
      mobileMenuBtn.setAttribute('aria-expanded', isOpen);
    };

    mobileMenuBtn.addEventListener('click', toggleMobileMenu);

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (mobileDrawer.classList.contains('open')) {
          toggleMobileMenu();
        }
      });
    });
  }

  // 6. Skills Category Filter
  const skillTabs = document.querySelectorAll('.filter-tab');
  const skillCards = document.querySelectorAll('.skill-card');

  skillTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      skillTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.getAttribute('data-skill-filter');

      skillCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // 7. Projects Filter
  const projectFilterBtns = document.querySelectorAll('.project-filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  projectFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      projectFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // 8. Project Details Modal Data tailored for Abubeker Mohammed
  const projectData = {
    goldensunset: {
      title: 'Golden Serenity - Sunset Landscape & Architectural Silhouette',
      badge: 'Camera Operation & Landscape',
      image: 'assets/camera-sunset-mosque.jpg',
      description: 'A telephoto focal length composition capturing the golden hour sky over the mosque minaret and dome, backed by atmospheric mountain ridges with silhouettes of birds in flight. Captured with manual exposure and white balance by Bexel Khariq.',
      features: [
        'Golden hour natural lighting capture with manual white balance calibration',
        'Atmospheric depth layering using optical telephoto compression',
        'Silhouette framing balancing architectural lines against organic mountain slopes',
        'Published and watermarked under creative signature © Bexel Khariq'
      ],
      tech: ['Camera Operation', 'Golden Hour', 'Composition', 'Telephoto Lens', 'Natural Lighting'],
      demoUrl: 'https://www.linkedin.com/in/abubeker-mohammed',
      githubUrl: 'https://www.linkedin.com/in/abubeker-mohammed'
    },
    kombolchanight: {
      title: 'Kombolcha Nocturne - Architectural Night & Long Exposure',
      badge: 'Night Photography & Architecture',
      image: 'assets/camera-kombolcha-night.jpg',
      description: 'A nighttime long-exposure capture of Kombolcha Institute of Technology, highlighting the neon signage, ambient ground illumination, and serene fountain reflections against the night sky.',
      features: [
        'Long exposure capture on tripod with low ISO for noise-free dark skies',
        'Dynamic light balancing between bright neon lettering and ambient landscape lights',
        'Water reflections captured in the curved plaza fountain foreground',
        'Architectural framing highlighting the campus landmark at night'
      ],
      tech: ['Night Photography', 'Long Exposure', 'Tripod Stabilization', 'ISO Control', 'Kombolcha Campus'],
      demoUrl: 'https://www.linkedin.com/in/abubeker-mohammed',
      githubUrl: 'https://www.linkedin.com/in/abubeker-mohammed'
    },
    goldencloudscape: {
      title: 'Vibrant Horizons - Dramatic Cloudscape & Valley Town Panorama',
      badge: 'Landscape & High-Dynamic Photography',
      image: 'assets/camera-golden-cloudscape.jpg',
      description: 'A high-dynamic-range panoramic landscape capturing dramatic cumulus cloud formations bathed in sunset amber, overlooking the valley settlements.',
      features: [
        'High-dynamic-range composition preserving cloud highlight textures and valley shadow details',
        'Vibrant golden and violet sky gradients captured during late afternoon twilight',
        'Deep depth of field from foreground rooftops across to distant mountain horizon',
        'Captured and curated under creative alias © Bexel Khariq'
      ],
      tech: ['Landscape Photography', 'Cloudscape', 'Dynamic Range', 'Framing', 'Color Grading'],
      demoUrl: 'https://www.linkedin.com/in/abubeker-mohammed',
      githubUrl: 'https://www.linkedin.com/in/abubeker-mohammed'
    },
    campushub: {
      title: 'CampusHub - Student Portal & Resource Directory',
      badge: 'Web Development & Systems',
      description: 'CampusHub was designed to streamline resource distribution among university students. It combines a clean, accessible web user interface with a structured database to organize lecture notes, exam schedules, and department announcements.',
      features: [
        'Responsive mobile-first layout built with clean semantic HTML5, CSS3, and JavaScript',
        'Intuitive resource navigation with real-time keyword search and department filters',
        'Database schema designed for handling student authentication and file metadata',
        'Fast page load times with optimized assets and zero framework bloat'
      ],
      tech: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'SQL / DBMS', 'Systems Analysis', 'Git'],
      demoUrl: 'https://www.linkedin.com/in/abubeker-mohammed',
      githubUrl: 'https://github.com'
    },
    amperfumeseller: {
      title: 'AM Perfume Seller - Online Fragrance Store',
      badge: 'E-commerce Website & Product Showcase',
      image: 'assets/am-perfume-valentino.webp',
      description: 'AM Perfume Seller is a premium online fragrance storefront concept focused on elegant product presentation, clear scent discovery, and a simple shopping flow that works smoothly on any device.',
      features: [
        'Responsive product catalogue that keeps fragrance imagery and details clear on phones, tablets, and desktops',
        'Premium product presentation for featured fragrances and seasonal collections',
        'Customer-friendly product discovery flow with categories, scent notes, and product highlights',
        'Conversion-focused interface prepared for shopping-cart and checkout integration'
      ],
      tech: ['E-commerce', 'Responsive Design', 'Product Catalogue', 'UI/UX', 'Mobile-first'],
      demoUrl: '#contact',
      githubUrl: 'https://github.com'
    },
    finflow: {
      title: 'FinFlow - Mobile Financial Wallet & Budgeting UI',
      badge: 'UI/UX Design Case Study',
      description: 'An in-depth UI/UX design project for a modern financial management mobile app. Focused on reducing friction in daily expense logging and providing clear visual analytics.',
      features: [
        'User research, persona development, and wireframe ideation',
        'High-fidelity interactive prototype created in Figma with dark/light themes',
        'Consistent design system including atomic UI components, typography, and icon sets',
        'Usability testing conducted with university peers to validate navigation clarity'
      ],
      tech: ['Figma', 'UI/UX Research', 'Prototyping', 'Design Systems', 'Wireframing'],
      demoUrl: 'https://www.linkedin.com/in/abubeker-mohammed',
      githubUrl: 'https://github.com'
    },
    urbanpulse: {
      title: 'Urban Pulse - Cinematic Video & Event Highlight Reel',
      badge: 'Camera Operation & Video Editing',
      description: 'A dynamic video production showcasing high-energy camera work and polished post-production editing for campus events and brand promotions.',
      features: [
        'Manual DSLR / mirrorless camera operation with cinematic 24fps framing and depth of field',
        'Gimbal tracking shots, camera movement, and creative composition',
        'Multi-track editing in Adobe Premiere Pro and DaVinci Resolve with precise audio-sync',
        'Custom color grading LUTs applied to match the energetic mood of the event'
      ],
      tech: ['Camera Operation', 'Premiere Pro', 'DaVinci Resolve', 'Color Grading', 'Sound Design'],
      demoUrl: 'https://www.linkedin.com/in/abubeker-mohammed',
      githubUrl: 'https://github.com'
    }
  };

  const modal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalTitle = document.getElementById('modal-title');
  const modalBadge = document.getElementById('modal-badge');
  const modalDesc = document.getElementById('modal-desc');
  const modalFeatures = document.getElementById('modal-features');
  const modalTech = document.getElementById('modal-tech');
  const modalDemoBtn = document.getElementById('modal-demo-btn');
  const modalGithubBtn = document.getElementById('modal-github-btn');
  const modalImgBox = document.getElementById('modal-image-box');
  const modalImg = document.getElementById('modal-image');

  const openModal = (projectId) => {
    const data = projectData[projectId];
    if (!data || !modal) return;

    modalTitle.textContent = data.title;
    modalBadge.textContent = data.badge;
    modalDesc.textContent = data.description;
    
    // Populate Image if present
    if (data.image && modalImgBox && modalImg) {
      modalImg.src = data.image;
      modalImg.alt = data.title;
      modalImgBox.style.display = 'flex';
    } else if (modalImgBox) {
      modalImgBox.style.display = 'none';
    }

    // Clear and populate features
    modalFeatures.innerHTML = '';
    data.features.forEach(feat => {
      const li = document.createElement('li');
      li.textContent = feat;
      modalFeatures.appendChild(li);
    });

    // Clear and populate tech pills
    modalTech.innerHTML = '';
    data.tech.forEach(t => {
      const span = document.createElement('span');
      span.className = 'tech-pill';
      span.textContent = t;
      modalTech.appendChild(span);
    });

    if (modalDemoBtn) modalDemoBtn.href = data.demoUrl;
    if (modalGithubBtn) modalGithubBtn.href = data.githubUrl;

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.modal-trigger').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projId = btn.getAttribute('data-project');
      openModal(projId);
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) {
        closeModal();
      }
    });
  }

  // 9. Interactive Contact Form with Validation & Feedback
  const contactForm = document.getElementById('contact-form');
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');

  function showToast(msg = 'Message sent successfully!') {
    if (!toast) return;
    toastMessage.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 4500);
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('name');
      const emailInput = document.getElementById('email');
      const messageInput = document.getElementById('message');
      const submitBtn = document.getElementById('submit-btn');

      let isValid = true;

      // Validate Name
      if (!nameInput.value.trim()) {
        nameInput.closest('.form-group').classList.add('has-error');
        isValid = false;
      } else {
        nameInput.closest('.form-group').classList.remove('has-error');
      }

      // Validate Email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailInput.value.trim())) {
        emailInput.closest('.form-group').classList.add('has-error');
        isValid = false;
      } else {
        emailInput.closest('.form-group').classList.remove('has-error');
      }

      // Validate Message
      if (!messageInput.value.trim()) {
        messageInput.closest('.form-group').classList.add('has-error');
        isValid = false;
      } else {
        messageInput.closest('.form-group').classList.remove('has-error');
      }

      if (!isValid) return;

      // Simulate sending
      submitBtn.disabled = true;
      const originalText = submitBtn.querySelector('.btn-text').textContent;
      submitBtn.querySelector('.btn-text').textContent = 'Sending...';

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.querySelector('.btn-text').textContent = originalText;
        showToast(`Thank you, ${nameInput.value.trim()}! Your message has been received by Abubeker.`);
        contactForm.reset();
      }, 1000);
    });

    // Clear error on input
    contactForm.querySelectorAll('input, textarea').forEach(input => {
      input.addEventListener('input', () => {
        input.closest('.form-group').classList.remove('has-error');
      });
    });
  }
});
