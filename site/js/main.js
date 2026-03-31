/* ============================================================
   THE PRO MAN INC. — MAIN JAVASCRIPT
   ============================================================ */

(function () {
  'use strict';

  /* --- Header Scroll Effect --- */
  const header = document.querySelector('.header');
  if (header) {
    let lastScroll = 0;
    window.addEventListener('scroll', function () {
      const currentScroll = window.pageYOffset;
      if (currentScroll > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
      lastScroll = currentScroll;
    }, { passive: true });
  }

  /* --- Mobile Navigation --- */
  const menuToggle = document.querySelector('.header__menu-toggle');
  const mobileNav = document.querySelector('.header__nav');

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', function () {
      const isOpen = mobileNav.classList.contains('open');
      mobileNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      document.body.style.overflow = isOpen ? '' : 'hidden';
    });

    // Close mobile nav when clicking a link
    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* --- Mobile Dropdown Toggle --- */
  const dropdowns = document.querySelectorAll('.header__dropdown');
  dropdowns.forEach(function (dropdown) {
    const toggle = dropdown.querySelector('.header__dropdown-toggle');
    if (toggle && window.innerWidth <= 1024) {
      toggle.addEventListener('click', function (e) {
        e.preventDefault();
        dropdown.classList.toggle('open');
      });
    }
  });

  /* --- FAQ Accordion --- */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(function (item) {
    const question = item.querySelector('.faq-item__question');
    if (question) {
      question.addEventListener('click', function () {
        const isOpen = item.classList.contains('open');

        // Close all other FAQ items
        faqItems.forEach(function (other) {
          if (other !== item) {
            other.classList.remove('open');
          }
        });

        item.classList.toggle('open');
      });
    }
  });

  /* --- Gallery Filtering --- */
  const filterBtns = document.querySelectorAll('.gallery-filter-btn');
  const galleryItems = document.querySelectorAll('.portfolio-item');

  if (filterBtns.length > 0 && galleryItems.length > 0) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const filter = this.getAttribute('data-filter');

        // Update active button
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        this.classList.add('active');

        // Filter items
        galleryItems.forEach(function (item) {
          const category = item.getAttribute('data-category');
          if (filter === 'all' || category === filter) {
            item.style.display = '';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }

  /* --- Contact Form Validation --- */
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      let isValid = true;
      var requiredFields = contactForm.querySelectorAll('[required]');

      requiredFields.forEach(function (field) {
        var errorEl = document.getElementById(field.id + '-error');
        if (!field.value.trim()) {
          isValid = false;
          field.style.borderColor = '#D14839';
          if (errorEl) {
            errorEl.style.display = 'block';
            errorEl.textContent = 'This field is required';
          }
        } else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
          isValid = false;
          field.style.borderColor = '#D14839';
          if (errorEl) {
            errorEl.style.display = 'block';
            errorEl.textContent = 'Please enter a valid email address';
          }
        } else {
          field.style.borderColor = '';
          if (errorEl) {
            errorEl.style.display = 'none';
          }
        }
      });

      // Check honeypot
      var honeypot = contactForm.querySelector('.ohnohoney input');
      if (honeypot && honeypot.value) {
        e.preventDefault();
        return;
      }

      if (!isValid) {
        e.preventDefault();
      }
    });

    // Clear error on input
    contactForm.querySelectorAll('input, select, textarea').forEach(function (field) {
      field.addEventListener('input', function () {
        this.style.borderColor = '';
        var errorEl = document.getElementById(this.id + '-error');
        if (errorEl) {
          errorEl.style.display = 'none';
        }
      });
    });
  }

  /* --- GSAP ScrollTrigger Animations --- */
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    // Check for reduced motion preference
    var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReducedMotion) {
      // Animate section headers
      var sectionHeaders = document.querySelectorAll('.section-header');
      sectionHeaders.forEach(function (header) {
        gsap.set(header, { opacity: 0, y: 30 });
        gsap.to(header, {
          scrollTrigger: {
            trigger: header,
            start: 'top 85%',
            toggleActions: 'play none none none'
          },
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out'
        });
      });

      // Animate service cards
      var serviceCards = document.querySelectorAll('.service-card');
      serviceCards.forEach(function (card, index) {
        gsap.set(card, { opacity: 0, y: 40 });
        gsap.to(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none none'
          },
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: index * 0.1,
          ease: 'power2.out'
        });
      });

      // Animate process steps
      var processSteps = document.querySelectorAll('.process-step');
      processSteps.forEach(function (step, index) {
        gsap.set(step, { opacity: 0, y: 40 });
        gsap.to(step, {
          scrollTrigger: {
            trigger: step,
            start: 'top 85%',
            toggleActions: 'play none none none'
          },
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: index * 0.15,
          ease: 'power2.out'
        });
      });

      // Animate why-cards
      var whyCards = document.querySelectorAll('.why-card');
      whyCards.forEach(function (card, index) {
        gsap.set(card, { opacity: 0, y: 40 });
        gsap.to(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none none'
          },
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: index * 0.1,
          ease: 'power2.out'
        });
      });

      // Animate portfolio items
      var portfolioItems = document.querySelectorAll('.portfolio-item');
      portfolioItems.forEach(function (item, index) {
        gsap.set(item, { opacity: 0, scale: 0.95 });
        gsap.to(item, {
          scrollTrigger: {
            trigger: item,
            start: 'top 90%',
            toggleActions: 'play none none none'
          },
          opacity: 1,
          scale: 1,
          duration: 0.5,
          delay: index * 0.05,
          ease: 'power2.out'
        });
      });

      // Animate testimonial cards
      var testimonialCards = document.querySelectorAll('.testimonial-card');
      testimonialCards.forEach(function (card, index) {
        gsap.set(card, { opacity: 0, y: 30 });
        gsap.to(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none none'
          },
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: index * 0.1,
          ease: 'power2.out'
        });
      });

      // Animate trust bar items
      var trustItems = document.querySelectorAll('.trust-bar__item');
      trustItems.forEach(function (item, index) {
        gsap.set(item, { opacity: 0, y: 20 });
        gsap.to(item, {
          scrollTrigger: {
            trigger: item,
            start: 'top 90%',
            toggleActions: 'play none none none'
          },
          opacity: 1,
          y: 0,
          duration: 0.5,
          delay: index * 0.1,
          ease: 'power2.out'
        });
      });

      // Animate FAQ items
      var faqAnimItems = document.querySelectorAll('.faq-item');
      faqAnimItems.forEach(function (item, index) {
        gsap.set(item, { opacity: 0, x: -20 });
        gsap.to(item, {
          scrollTrigger: {
            trigger: item,
            start: 'top 90%',
            toggleActions: 'play none none none'
          },
          opacity: 1,
          x: 0,
          duration: 0.5,
          delay: index * 0.05,
          ease: 'power2.out'
        });
      });

      // Animate CTA banner
      var ctaBanners = document.querySelectorAll('.cta-banner');
      ctaBanners.forEach(function (banner) {
        var content = banner.querySelector('.container');
        if (content) {
          gsap.set(content, { opacity: 0, y: 30 });
          gsap.to(content, {
            scrollTrigger: {
              trigger: banner,
              start: 'top 80%',
              toggleActions: 'play none none none'
            },
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power2.out'
          });
        }
      });

      // Animate hero content
      var heroContent = document.querySelector('.hero__content');
      if (heroContent) {
        var heroElements = heroContent.children;
        Array.from(heroElements).forEach(function (el, index) {
          gsap.set(el, { opacity: 0, y: 30 });
          gsap.to(el, {
            opacity: 1,
            y: 0,
            duration: 0.7,
            delay: 0.3 + (index * 0.15),
            ease: 'power2.out'
          });
        });
      }
    }
  }

  /* --- Scroll-Driven Hero Frame Animation --- */
  var heroCanvas = document.getElementById('heroFrameCanvas');
  if (heroCanvas && typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    var ctx = heroCanvas.getContext('2d');
    var frameCount = 121;
    var currentFrame = -1;
    var images = [];
    var heroTrack = document.querySelector('.hero-scroll__track');
    var framesLoaded = 0;

    // Set canvas size with retina support
    function resizeCanvas() {
      var dpr = window.devicePixelRatio || 1;
      heroCanvas.width = window.innerWidth * dpr;
      heroCanvas.height = window.innerHeight * dpr;
      ctx.scale(dpr, dpr);
      heroCanvas.style.width = window.innerWidth + 'px';
      heroCanvas.style.height = window.innerHeight + 'px';
      // Redraw current frame after resize
      if (currentFrame >= 0) {
        var saved = currentFrame;
        currentFrame = -1;
        drawFrame(saved);
      }
    }

    // Preload all frames
    function preloadFrames() {
      for (var i = 1; i <= frameCount; i++) {
        var img = new Image();
        img.onload = function () {
          framesLoaded++;
          // Draw first frame once loaded
          if (framesLoaded === 1) {
            drawFrame(0);
          }
        };
        img.src = 'assets/frames/frame_' + String(i).padStart(4, '0') + '.jpg';
        images.push(img);
      }
    }

    // Draw frame (only when index changes)
    function drawFrame(index) {
      if (index === currentFrame) return;
      currentFrame = index;
      var img = images[index];
      if (img && img.complete) {
        var dpr = window.devicePixelRatio || 1;
        var cw = heroCanvas.width / dpr;
        var ch = heroCanvas.height / dpr;
        var iw = img.naturalWidth;
        var ih = img.naturalHeight;

        // Cover-fit: scale to fill, center crop
        var scale = Math.max(cw / iw, ch / ih);

        // On mobile, zoom in slightly (1.2x)
        if (window.innerWidth < 768) {
          scale = scale * 1.2;
        }

        var sw = iw * scale;
        var sh = ih * scale;
        var sx = (cw - sw) / 2;
        var sy = (ch - sh) / 2;

        ctx.clearRect(0, 0, cw, ch);
        ctx.drawImage(img, sx, sy, sw, sh);
      }
    }

    resizeCanvas();
    preloadFrames();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    // ScrollTrigger for frame scrubbing
    if (heroTrack) {
      gsap.to({}, {
        scrollTrigger: {
          trigger: heroTrack,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          onUpdate: function (self) {
            var frameIndex = Math.min(
              Math.floor(self.progress * (frameCount - 1)),
              frameCount - 1
            );
            requestAnimationFrame(function () { drawFrame(frameIndex); });

            // Show final CTA at 85% progress
            var finalCta = document.querySelector('.hero-scroll__final-cta');
            if (finalCta) {
              if (self.progress > 0.85) {
                finalCta.style.display = 'flex';
                finalCta.style.opacity = '1';
              } else {
                finalCta.style.display = 'none';
                finalCta.style.opacity = '0';
              }
            }
          }
        }
      });
    }
  }

})();
