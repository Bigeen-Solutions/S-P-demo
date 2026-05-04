/**
 * SAN P STUNNING CONSTRUCTION — main.js
 * jQuery + Vanilla JS interactions
 * Concerns: Nav, Animations, Counter, Testimonials, Gallery, Form
 */

$(function () {

  /* ─── 1. NAVBAR — scroll + hamburger ─────────────────── */
  const $nav = $('#navbar');
  const $hamburger = $('#hamburger');
  const $mobileMenu = $('#mobile-menu');

  $(window).on('scroll.nav', function () {
    $nav.toggleClass('scrolled', $(this).scrollTop() > 40);
  });

  $hamburger.on('click', function () {
    $mobileMenu.toggleClass('open');
    const isOpen = $mobileMenu.hasClass('open');
    $(this).attr('aria-expanded', isOpen);
  });

  $mobileMenu.find('a').on('click', function () {
    $mobileMenu.removeClass('open');
  });

  /* ─── 2. SMOOTH ACTIVE NAV LINK ───────────────────────── */
  const sections = ['hero','services','why','scale','gallery','contact'];

  $(window).on('scroll.spy', function () {
    const scrollY = $(this).scrollTop() + 100;
    sections.forEach(function (id) {
      const $section = $('#' + id);
      if (!$section.length) return;
      const top = $section.offset().top;
      const bottom = top + $section.outerHeight();
      if (scrollY >= top && scrollY < bottom) {
        $('.nav-links a').removeClass('active');
        $('.nav-links a[href="#' + id + '"]').addClass('active');
      }
    });
  });

  /* ─── 3. HERO ANIMATE IN — trigger on load ────────────── */
  $(window).on('load', function () {
    setTimeout(function () {
      $('.animate-in').addClass('visible');
    }, 100);
  });
  // Fallback in case load already fired
  if (document.readyState === 'complete') {
    setTimeout(function () {
      $('.animate-in').addClass('visible');
    }, 100);
  }

  /* ─── 4. SCROLL REVEAL — IntersectionObserver ─────────── */
  const revealOptions = { threshold: 0.15, rootMargin: '0px 0px -60px 0px' };

  // Why cards
  const whyObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        const $card = $(entry.target);
        const idx = $card.index('.wc-reveal');
        setTimeout(function () {
          $card.addClass('wc-visible');
        }, idx * 120);
        whyObserver.unobserve(entry.target);
      }
    });
  }, revealOptions);

  $('.wc-reveal').each(function () { whyObserver.observe(this); });

  // Progress bar in scale section
  const progressObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        $('.smp-fill').css('width', '68%');
        progressObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  if ($('.scale-mockup').length) progressObserver.observe($('.scale-mockup')[0]);

  /* ─── 5. COUNTER ANIMATION ─────────────────────────────── */
  function animateCounters () {
    $('.stat-num').each(function () {
      const $el = $(this);
      const target = parseInt($el.data('target'), 10);
      let current = 0;
      const increment = Math.ceil(target / 60);
      const timer = setInterval(function () {
        current = Math.min(current + increment, target);
        $el.text(current);
        if (current >= target) clearInterval(timer);
      }, 24);
    });
  }

  const counterObserver = new IntersectionObserver(function (entries) {
    if (entries[0].isIntersecting) {
      animateCounters();
      counterObserver.disconnect();
    }
  }, { threshold: 0.5 });

  if ($('.hero-stats').length) counterObserver.observe($('.hero-stats')[0]);

  /* ─── 6. GALLERY FILTER ────────────────────────────────── */
  $('.gf-btn').on('click', function () {
    const filter = $(this).data('filter');
    $('.gf-btn').removeClass('active');
    $(this).addClass('active');

    $('.gallery-item').each(function () {
      const cat = $(this).data('cat');
      if (filter === 'all' || cat === filter) {
        $(this).removeClass('hidden');
      } else {
        $(this).addClass('hidden');
      }
    });
  });

  /* ─── 7. TESTIMONIALS SLIDER ───────────────────────────── */
  const $cards = $('.testimonial-card');
  let currentSlide = 0;
  const total = $cards.length;

  // Build dots
  const $dotsContainer = $('#t-dots');
  for (let i = 0; i < total; i++) {
    const $dot = $('<div class="t-dot" role="button" tabindex="0" aria-label="Slide ' + (i+1) + '"></div>');
    if (i === 0) $dot.addClass('active');
    $dot.on('click', function () { goToSlide($(this).index()); });
    $dotsContainer.append($dot);
  }

  function goToSlide (n) {
    $cards.removeClass('active');
    $(currentSlide).removeClass('active');
    currentSlide = (n + total) % total;
    $cards.eq(currentSlide).addClass('active');
    $('.t-dot').removeClass('active').eq(currentSlide).addClass('active');
  }

  $('#t-next').on('click', function () { goToSlide(currentSlide + 1); });
  $('#t-prev').on('click', function () { goToSlide(currentSlide - 1); });

  // Auto-advance every 5s
  let autoSlide = setInterval(function () { goToSlide(currentSlide + 1); }, 5000);
  $('.t-controls').on('click', function () {
    clearInterval(autoSlide);
    autoSlide = setInterval(function () { goToSlide(currentSlide + 1); }, 6000);
  });

  /* ─── 8. QUOTE FORM ────────────────────────────────────── */
  $('#quote-form').on('submit', function (e) {
    e.preventDefault();
    let valid = true;

    // Basic validation
    $(this).find('[required]').each(function () {
      const val = $(this).val().trim();
      if (!val) {
        $(this).addClass('invalid');
        valid = false;
      } else {
        $(this).removeClass('invalid');
      }
    });

    if (!valid) return;

    const $btn = $('#submit-btn');
    const $label = $('#btn-label');

    // Loading state
    $btn.prop('disabled', true);
    $label.text('Sending…');
    $btn.css('opacity', '0.7');

    // Simulate async submission (replace with real endpoint)
    setTimeout(function () {
      $btn.hide();
      $('#form-success').fadeIn(400);

      // Reset after delay
      setTimeout(function () {
        $('#quote-form')[0].reset();
        $btn.show().prop('disabled', false).css('opacity', '1');
        $label.text('Send My Quote Request');
        $('#form-success').fadeOut(400);
      }, 5000);
    }, 1400);
  });

  // Remove invalid on input
  $('input, select, textarea').on('input change', function () {
    $(this).removeClass('invalid');
  });

  /* ─── 9. SMOOTH SCROLL FOR ALL ANCHOR LINKS ───────────── */
  $('a[href^="#"]').on('click', function (e) {
    const target = $(this).attr('href');
    if (target === '#') return;
    const $target = $(target);
    if (!$target.length) return;
    e.preventDefault();
    $('html, body').animate({
      scrollTop: $target.offset().top - 72
    }, 700, 'swing');
  });

  /* ─── 10. SERVICE CARD HOVER TILT (subtle) ─────────────── */
  if (window.matchMedia('(hover: hover)').matches) {
    $('.service-card').on('mousemove', function (e) {
      const rect = this.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * -6;
      $(this).css('transform', 'translateY(-4px) rotateX(' + y + 'deg) rotateY(' + x + 'deg)');
    }).on('mouseleave', function () {
      $(this).css({ transform: '', transition: 'transform 0.5s ease' });
    });
  }

});
