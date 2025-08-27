/**
 * Massage Spa Application - Optimized Version
 * Sin alertas - Modo oscuro por defecto - Responsive
 */

class MassageSpaApp {
  constructor() {
    this.config = {
      whatsappNumber: '51919292253',
      particleCount: 30, // Reducido para mejor performance
      animationSpeed: 0.016,
      scrollThreshold: 100,
      debounceDelay: 200,
      throttleDelay: 16,
      intersectionThreshold: 0.1
    };

    this.state = {
      isLoaded: false,
      isScrolling: false,
      currentSection: 'hero',
      formData: {},
      particleSystem: null,
      observers: new Map(),
      eventListeners: new Map(),
      animationFrames: new Set()
    };

    this.init();
  }

  /**
   * Initialize the application
   */
  init() {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.setupApp());
    } else {
      this.setupApp();
    }
  }

  setupApp() {
    this.initializeParticleSystem();
    this.setupSmoothScrolling();
    this.setupFormHandling();
    this.initializeNavigationSystem();
    this.initializeAdvancedAnimations();
    this.setupResponsiveHandling();

    this.state.isLoaded = true;
    console.log('🌙 Massage Spa App - Modo Oscuro Iniciado');
  }

  /**
   * Optimized Particle System
   */
  initializeParticleSystem() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const particles = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();

    // Enhanced Particle class for dark mode
    class Particle {
      constructor() {
        this.reset();
        this.life = Math.random() * 0.8 + 0.4;
        this.maxLife = this.life;
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.8;
        this.vy = (Math.random() - 0.5) * 0.8;
        this.radius = Math.random() * 3 + 1;
        this.baseOpacity = Math.random() * 0.4 + 0.2;
        // Dark mode particle colors - elegantes y sutiles
        this.hue = Math.random() * 60 + 280; // Púrpura-azul spectrum
        this.saturation = Math.random() * 40 + 40;
        this.lightness = Math.random() * 30 + 50;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.life -= 0.002;

        if (this.life <= 0 || this.x < -50 || this.x > canvas.width + 50 || 
            this.y < -50 || this.y > canvas.height + 50) {
          this.reset();
          this.life = this.maxLife;
        }

        // Gentle movement
        this.vx += (Math.random() - 0.5) * 0.08;
        this.vy += (Math.random() - 0.5) * 0.08;
        this.vx *= 0.98;
        this.vy *= 0.98;
      }

      draw() {
        const lifeRatio = this.life / this.maxLife;
        const currentOpacity = this.baseOpacity * lifeRatio;

        ctx.globalAlpha = currentOpacity;
        ctx.beginPath();

        const gradient = ctx.createRadialGradient(
          this.x, this.y, 0,
          this.x, this.y, this.radius * 2
        );
        gradient.addColorStop(0, `hsla(${this.hue}, ${this.saturation}%, ${this.lightness}%, 0.6)`);
        gradient.addColorStop(1, `hsla(${this.hue}, ${this.saturation}%, ${this.lightness}%, 0)`);

        ctx.fillStyle = gradient;
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Adjust particle count based on device
    const particleCount = window.innerWidth < 768 ? 15 : this.config.particleCount;

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });

      requestAnimationFrame(animate);
    };

    animate();

    // Handle resize
    window.addEventListener('resize', this.throttle(() => {
      resizeCanvas();
      // Adjust particle count on resize
      const newCount = window.innerWidth < 768 ? 15 : this.config.particleCount;
      while (particles.length > newCount) particles.pop();
      while (particles.length < newCount) particles.push(new Particle());
    }, 200));

    this.state.particleSystem = { canvas, ctx, particles };
  }

  /**
   * Enhanced Smooth Scrolling
   */
  setupSmoothScrolling() {
    const easeInOutCubic = t => t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;

    const smoothScrollTo = (targetElement, duration = 800) => {
      if (!targetElement) return;

      const startPosition = window.pageYOffset;
      const targetPosition = targetElement.getBoundingClientRect().top + startPosition - 80;
      const distance = targetPosition - startPosition;
      let startTime = null;

      const animation = currentTime => {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const progress = Math.min(timeElapsed / duration, 1);

        const easeProgress = easeInOutCubic(progress);
        window.scrollTo(0, startPosition + distance * easeProgress);

        if (progress < 1) {
          requestAnimationFrame(animation);
        }
      };

      requestAnimationFrame(animation);
    };

    // Navigation link handler
    const handleNavigationClick = (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;

      e.preventDefault();
      const targetId = link.getAttribute('href');

      if (targetId === '#' || targetId.length <= 1) return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        smoothScrollTo(targetElement);
        this.updateActiveNavLink(targetId);
      }
    };

    // Button handler for hero section
    const handleButtonClick = (e) => {
      const button = e.target.closest('.btn');
      if (!button) return;

      if (button.classList.contains('hero-cta')) {
        e.preventDefault();
        const reservarSection = document.getElementById('reservar');
        if (reservarSection) {
          smoothScrollTo(reservarSection);
        }
      } else if (button.classList.contains('hero-secondary')) {
        e.preventDefault();
        const serviciosSection = document.getElementById('servicios');
        if (serviciosSection) {
          smoothScrollTo(serviciosSection, 600);
        }
      }
    };

    // Add event listeners
    document.addEventListener('click', handleNavigationClick);
    document.addEventListener('click', handleButtonClick);

    // Specifically target navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          smoothScrollTo(targetElement);
          this.updateActiveNavLink(targetId);
        }
      });
    });
  }

  /**
   * Enhanced Form Handling
   */
  setupFormHandling() {
    const form = document.getElementById('reservationForm');
    if (!form) return;

    // Populate service dropdown
    this.populateServiceDropdown();

    // Set minimum date to today
    const fechaField = form.querySelector('[name="fecha"]');
    if (fechaField) {
      const today = new Date().toISOString().split('T')[0];
      fechaField.min = today;
    }

    // Form validation setup
    const validators = {
      nombre: {
        validate: (value) => value.trim().length >= 2 && /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(value.trim()),
        message: 'Ingrese un nombre válido (mínimo 2 caracteres, solo letras)'
      },
      telefono: {
        validate: (value) => /^(\+?51)?[9][0-9]{8}$/.test(value.replace(/\s/g, '')),
        message: 'Ingrese un teléfono válido (ej: 987654321)'
      },
      fecha: {
        validate: (value) => {
          if (!value) return false;
          const date = new Date(value);
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          return date >= today;
        },
        message: 'Seleccione una fecha válida'
      },
      hora: {
        validate: (value) => /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/.test(value),
        message: 'Seleccione una hora válida'
      },
      habitacion: {
        validate: (value) => !!value,
        message: 'Seleccione el número de habitación'
      }
    };

    // Real-time validation
    Object.keys(validators).forEach(fieldName => {
      const field = form.querySelector(`[name="${fieldName}"]`);
      if (field) {
        field.addEventListener('blur', () => {
          this.validateField(field, validators[fieldName]);
        });

        // Clear errors on focus
        field.addEventListener('focus', () => {
          field.classList.remove('error');
          const errorElement = field.parentNode.querySelector('.field-error');
          if (errorElement) errorElement.style.display = 'none';
        });
      }
    });

    // Form submission
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const submitButton = form.querySelector('button[type="submit"]');
      const originalContent = submitButton.innerHTML;

      // Show loading state
      submitButton.innerHTML = `
        <svg class="btn-icon" viewBox="0 0 24 24" fill="currentColor">
          <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/>
          <path d="M22 12A10 10 0 0 0 12 2" stroke="currentColor" stroke-width="2">
            <animateTransform attributeName="transform" type="rotate" dur="1s" repeatCount="indefinite" values="0 12 12;360 12 12"/>
          </path>
        </svg>
        Enviando...
      `;
      submitButton.disabled = true;

      // Validate form
      const isValid = await this.validateForm(form, validators);

      if (isValid) {
        // Submit to WhatsApp
        setTimeout(() => {
          this.submitToWhatsApp(form);
          submitButton.innerHTML = originalContent;
          submitButton.disabled = false;
          // Reset form after successful submission
          form.reset();
        }, 1000);
      } else {
        submitButton.innerHTML = originalContent;
        submitButton.disabled = false;
      }
    });
  }

  /**
   * Populate Service Dropdown
   */
  populateServiceDropdown() {
    const serviceSelect = document.querySelector('[name="servicio"]');
    if (!serviceSelect) return;

    const services = [
      { value: 'Masaje Relajante - $48 USD', text: 'Masaje Relajante - $48 USD' },
      { value: 'Masaje Inka - $65 USD', text: 'Masaje Inka - $65 USD' },
      { value: 'Masaje Sueco - $65 USD', text: 'Masaje Sueco - $65 USD' },
      { value: 'Piedras Calientes - $75 USD', text: 'Piedras Calientes - $75 USD' },
      { value: 'Masaje de Parejas - $120 USD', text: 'Masaje de Parejas - $120 USD' },
      { value: 'Tratamiento Premium - $95 USD', text: 'Tratamiento Premium - $95 USD' }
    ];

    // Clear existing options except the first one
    const firstOption = serviceSelect.querySelector('option[value=""]');
    serviceSelect.innerHTML = '';
    if (firstOption) {
      serviceSelect.appendChild(firstOption);
    } else {
      const defaultOption = document.createElement('option');
      defaultOption.value = '';
      defaultOption.textContent = 'Seleccionar servicio...';
      serviceSelect.appendChild(defaultOption);
    }

    // Add service options
    services.forEach(service => {
      const option = document.createElement('option');
      option.value = service.value;
      option.textContent = service.text;
      serviceSelect.appendChild(option);
    });
  }

  /**
   * Field Validation
   */
  validateField(field, validator) {
    const value = field.value.trim();
    const isValid = validator.validate(value);

    this.toggleFieldState(field, isValid, validator.message);
    return isValid;
  }

  /**
   * Complete Form Validation
   */
  async validateForm(form, validators) {
    let isValid = true;
    const errors = [];

    // Validate all fields
    for (const [fieldName, validator] of Object.entries(validators)) {
      const field = form.querySelector(`[name="${fieldName}"]`);
      if (field) {
        const fieldValid = this.validateField(field, validator);
        if (!fieldValid) {
          isValid = false;
          errors.push(fieldName);
        }
      }
    }

    // Validate service selection
    const servicioField = form.querySelector('[name="servicio"]');
    if (!servicioField.value) {
      isValid = false;
      this.toggleFieldState(servicioField, false, 'Seleccione un tipo de masaje');
      errors.push('servicio');
    } else {
      this.toggleFieldState(servicioField, true);
    }

    // Validate habitacion selection
    const habitacionField = form.querySelector('[name="habitacion"]');
    if (!habitacionField.value) {
      isValid = false;
      this.toggleFieldState(habitacionField, false, 'Seleccione el número de habitación');
      errors.push('habitacion');
    } else {
      this.toggleFieldState(habitacionField, true);
    }

    if (!isValid) {
      this.focusFirstErrorField(form);
    }

    return isValid;
  }

  /**
   * WhatsApp Submission - Optimized
   */
  submitToWhatsApp(form) {
    const formData = new FormData(form);
    const data = {};

    // Extract form data
    for (let [key, value] of formData.entries()) {
      data[key] = value;
    }

    // Format date
    let fechaFormatted = 'No especificada';
    if (data.fecha) {
      try {
        const date = new Date(data.fecha + 'T00:00:00');
        fechaFormatted = date.toLocaleDateString('es-PE', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        });
      } catch (e) {
        fechaFormatted = data.fecha;
      }
    }

    // Format time
    let horaFormatted = 'No especificada';
    if (data.hora) {
      try {
        const [hours, minutes] = data.hora.split(':');
        const date = new Date();
        date.setHours(parseInt(hours), parseInt(minutes));
        horaFormatted = date.toLocaleTimeString('es-PE', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        });
      } catch (e) {
        horaFormatted = data.hora;
      }
    }

    // Create WhatsApp message
    const message = `¡Hola! Quiero reservar un masaje:

🧘‍♀️ *Servicio:* ${data.servicio || 'No especificado'}
👤 *Nombre:* ${data.nombre || 'No especificado'}
📱 *Teléfono:* ${data.telefono || 'No especificado'}
📅 *Fecha:* ${fechaFormatted}
🕐 *Hora:* ${horaFormatted}
🏨 *Habitación:* ${data.habitacion || 'No especificada'}
📝 *Notas adicionales:* ${data.notas || 'Ninguna'}

¡Gracias!`;

    // Create WhatsApp URL
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${this.config.whatsappNumber}?text=${encodedMessage}`;

    // Open WhatsApp
    setTimeout(() => {
      // Try to open in new window first
      const newWindow = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

      // Fallback for blocked popups
      if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
        window.location.href = whatsappUrl;
      }
    }, 500);
  }

  /**
   * Navigation System with Auto-Hide
   */
  initializeNavigationSystem() {
    const header = document.getElementById('header');
    if (!header) return;

    let lastScrollY = window.scrollY;

    const handleScroll = this.throttle(() => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > this.config.scrollThreshold) {
        header.classList.add('scrolled');

        // Auto-hide on mobile when scrolling down
        if (window.innerWidth <= 768) {
          if (currentScrollY > lastScrollY + 10) {
            header.classList.add('hidden');
          } else if (currentScrollY < lastScrollY - 10) {
            header.classList.remove('hidden');
          }
        }
      } else {
        header.classList.remove('scrolled', 'hidden');
      }

      lastScrollY = currentScrollY;

      // Update active nav link based on scroll position
      this.updateActiveNavOnScroll();
    }, this.config.throttleDelay);

    window.addEventListener('scroll', handleScroll);
  }

  /**
   * Advanced Animations with Performance Optimization
   */
  initializeAdvancedAnimations() {
    // Service card staggered animations
    const cards = document.querySelectorAll('.service-card');
    cards.forEach((card, index) => {
      card.style.animationDelay = `${index * 0.1 + 0.3}s`;
    });

    // Enhanced button hover effects
    document.querySelectorAll('.btn').forEach(btn => {
      btn.addEventListener('mouseenter', () => {
        if (!btn.disabled) {
          btn.style.transform = 'translateY(-2px) scale(1.02)';
        }
      });

      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });

      // Touch device support
      btn.addEventListener('touchstart', () => {
        if (!btn.disabled) {
          btn.style.transform = 'scale(0.98)';
        }
      });

      btn.addEventListener('touchend', () => {
        setTimeout(() => {
          btn.style.transform = '';
        }, 150);
      });
    });

    // Intersection Observer for elements
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, {
      threshold: this.config.intersectionThreshold,
      rootMargin: '0px 0px -50px 0px'
    });

    // Observe elements that should animate on scroll
    document.querySelectorAll('.service-card, .pricing-card, .form-container').forEach(el => {
      observer.observe(el);
    });

    this.state.observers.set('animations', observer);
  }

  /**
   * Enhanced Responsive Handling
   */
  setupResponsiveHandling() {
    const handleResize = this.debounce(() => {
      const width = window.innerWidth;

      // Apply responsive classes
      document.documentElement.classList.toggle('mobile', width < 768);
      document.documentElement.classList.toggle('tablet', width >= 768 && width < 1024);
      document.documentElement.classList.toggle('desktop', width >= 1024);

      // Adjust particle system for performance
      if (this.state.particleSystem) {
        const canvas = this.state.particleSystem.canvas;
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }

      // Optimize animations for mobile
      if (width < 768) {
        document.documentElement.style.setProperty('--animation-duration', '0.2s');
      } else {
        document.documentElement.style.setProperty('--animation-duration', '0.6s');
      }
    }, this.config.debounceDelay);

    window.addEventListener('resize', handleResize);

    // Initial call
    handleResize();
  }

  // Utility Functions
  debounce(func, delay) {
    let timeoutId;
    return (...args) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
  }

  throttle(func, delay) {
    let lastCall = 0;
    return (...args) => {
      const now = Date.now();
      if (now - lastCall >= delay) {
        lastCall = now;
        func.apply(this, args);
      }
    };
  }

  // UI Helper Methods
  toggleFieldState(field, isValid, message = '') {
    const errorElement = field.parentNode.querySelector('.field-error') || 
                        this.createErrorElement();

    if (isValid) {
      field.classList.remove('error');
      field.classList.add('valid');
      if (errorElement) errorElement.style.display = 'none';
    } else {
      field.classList.remove('valid');
      field.classList.add('error');
      errorElement.textContent = message;
      errorElement.style.display = 'block';
      if (!field.parentNode.contains(errorElement)) {
        field.parentNode.appendChild(errorElement);
      }
    }
  }

  createErrorElement() {
    const errorElement = document.createElement('div');
    errorElement.className = 'field-error';
    errorElement.style.cssText = `
      color: #ff6b6b;
      font-size: 0.875rem;
      margin-top: 0.5rem;
      display: none;
      font-weight: 500;
      animation: slideDown 0.3s ease;
    `;
    return errorElement;
  }

  updateActiveNavLink(targetId) {
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === targetId) {
        link.classList.add('active');
      }
    });
  }

  updateActiveNavOnScroll() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;

      if (scrollPos >= top && scrollPos < bottom) {
        const targetId = '#' + section.id;
        this.updateActiveNavLink(targetId);
        this.state.currentSection = section.id;
      }
    });
  }

  focusFirstErrorField(form) {
    const firstErrorField = form.querySelector('.error');
    if (firstErrorField) {
      setTimeout(() => {
        firstErrorField.focus();
        firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);
    }
  }

  // Cleanup method
  destroy() {
    this.state.observers.forEach(observer => observer.disconnect());
    this.state.observers.clear();

    // Cancel animation frames
    this.state.animationFrames.forEach(id => cancelAnimationFrame(id));
    this.state.animationFrames.clear();
  }
}

// Enhanced CSS for Dark Mode and Responsive Design
const enhancedStyles = `
  <style>
    /* Dark Mode Variables - Por Defecto */
    :root {
      --bg-primary: #ffffff;     /* Cambiado de #0a0a0a a #ffffff */
      --bg-secondary: #f8f9fa;   /* Cambiado de #1a1a1a a #f8f9fa */
      --bg-tertiary: #f1f3f5;    /* Cambiado de #2a2a2a a #f1f3f5 */
      --text-primary: #212529;   /* Cambiado de #ffffff a #212529 */
      --text-secondary: #495057; /* Cambiado de #cccccc a #495057 */
      --text-muted: #868e96;     /* Cambiado de #888888 a #868e96 */
      --accent-primary: #6366f1;  /* Se mantiene igual */
      --accent-secondary: #8b5cf6; /* Se mantiene igual */
      --border-color: #dee2e6;   /* Cambiado de #333333 a #dee2e6 */
      --error-color: #ff6b6b;    /* Se mantiene igual */
      --success-color: #4ade80;  /* Se mantiene igual */
      --warning-color: #fbbf24;  /* Se mantiene igual */
    }

    /* Enhanced Field Validation */
    .field-error {
      color: var(--error-color);
      font-size: 0.875rem;
      margin-top: 0.5rem;
      display: none;
      font-weight: 500;
      animation: slideDown 0.3s ease;
    }

    .form-control.error {
      border-color: var(--error-color) !important;
      box-shadow: 0 0 0 3px rgba(255, 107, 107, 0.1) !important;
    }

    .form-control.valid {
      border-color: var(--success-color) !important;
      box-shadow: 0 0 0 3px rgba(74, 222, 128, 0.1) !important;
    }

    /* Navigation Enhanced */
    .nav-link.active {
      color: var(--accent-primary) !important;
      background: rgba(99, 102, 241, 0.1);
      border-radius: 8px;
    }

    /* Header Auto-Hide */
    .header.hidden {
      transform: translateY(-100%);
      transition: transform 0.3s ease-in-out;
    }

    .header.scrolled {
      background: rgba(10, 10, 10, 0.95);
      backdrop-filter: blur(10px);
      border-bottom: 1px solid var(--border-color);
    }

    /* Enhanced Particle Canvas */
    .particle-canvas {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: 0;
      pointer-events: none;
      opacity: 0.6;
    }

    /* Enhanced Animations */
    @keyframes slideDown {
      0% {
        opacity: 0;
        transform: translateY(-10px);
      }
      100% {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes fadeInUp {
      0% {
        opacity: 0;
        transform: translateY(30px);
      }
      100% {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .animate-in {
      animation: fadeInUp var(--animation-duration) ease-out forwards;
    }

    /* Button Enhanced States */
    .btn {
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
      transform: none !important;
    }

    .btn:hover:not(:disabled) {
      transform: translateY(-2px) scale(1.02);
    }

    .btn:active:not(:disabled) {
      transform: translateY(0) scale(0.98);
    }

    /* Enhanced Form Controls */
    .form-control {
      background: var(--bg-tertiary);
      border: 1px solid var(--border-color);
      color: var(--text-primary);
      transition: all 0.3s ease;
    }

    .form-control:focus {
      border-color: var(--accent-primary);
      box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
      background: var(--bg-secondary);
    }

    .form-control::placeholder {
      color: var(--text-muted);
    }

    /* Service Card Enhancements */
    .service-card {
      background: var(--bg-secondary);
      border: 1px solid var(--border-color);
      transition: all 0.3s ease;
      opacity: 0;
      transform: translateY(30px);
      animation: fadeInUp 0.6s ease-out forwards;
    }

    .service-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
      border-color: var(--accent-primary);
    }

    /* Responsive Design */
    @media (max-width: 768px) {
      :root {
        --animation-duration: 0.2s;
      }

      .particle-canvas {
        opacity: 0.3;
      }

      .form-control:focus {
        transform: none;
      }

      .btn {
        min-height: 48px;
        font-size: 1rem;
      }

      .service-card {
        margin-bottom: 1rem;
      }

      .header {
        transition: transform 0.3s ease;
      }
    }

    @media (max-width: 480px) {
      .service-card:hover {
        transform: translateY(-4px);
      }
    }

    /* Touch Device Optimizations */
    @media (hover: none) {
      .btn:hover {
        transform: none;
      }

      .service-card:hover {
        transform: none;
      }
    }

    /* High Performance Mode for Low-End Devices */
    @media (max-width: 768px) and (max-height: 1024px) {
      * {
        animation-duration: 0.2s !important;
        transition-duration: 0.2s !important;
      }
    }

    /* Dark Mode Specific Enhancements */
    body {
      background: var(--bg-primary);
      color: var(--text-primary);
    }

    .text-primary {
      color: var(--text-primary) !important;
    }

    .text-secondary {
      color: var(--text-secondary) !important;
    }

    .text-muted {
      color: var(--text-muted) !important;
    }
  </style>
`;

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeApp);
} else {
  initializeApp();
}

function initializeApp() {
  // Inject enhanced styles
  document.head.insertAdjacentHTML('beforeend', enhancedStyles);

  // Initialize the application
  window.massageSpaApp = new MassageSpaApp();

  console.log('🌙 Massage Spa App - Dark Mode Loaded');
}

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
  if (window.massageSpaApp) {
    window.massageSpaApp.destroy();
  }
});

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = MassageSpaApp;
}
