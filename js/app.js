(function () {
  const header = document.getElementById('ftco-navbar');
  const backToTopBtn = document.getElementById('backToTopBtn');

  function handleScroll() {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 40);
    if (backToTopBtn) {
      backToTopBtn.hidden = y < 450;
    }
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Mobile menu toggle
  const mobileToggleBtn = document.getElementById('mobileToggleBtn');
  const mainNav = document.getElementById('mainNav');
  mobileToggleBtn.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    mobileToggleBtn.setAttribute('aria-expanded', String(isOpen));
  });

  // Mobile dropdown toggles
  document.querySelectorAll('.has-dropdown .dropdown-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (window.innerWidth < 992) {
        const isOpen = btn.parentElement.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(isOpen));
      }
    });
  });

  // Close mobile nav on link click
  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      mobileToggleBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // Scroll Reveal Animations (GPU-friendly)
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealItems.forEach((el) => revealObserver.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  // Smooth Ease-Out Counter (0 -> 9,000)
  const counterEl = document.getElementById('counterNumber');
  let counterStarted = false;
  function animateCounter() {
    if (counterStarted || !counterEl) return;
    counterStarted = true;
    const target = Number(counterEl.dataset.target) || 9000;
    const duration = 1400;
    const start = performance.now();

    function step(now) {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 4); // easeOutQuart
      counterEl.textContent = Math.floor(eased * target).toLocaleString('en-IN');
      if (t < 1) {
        requestAnimationFrame(step);
      } else {
        counterEl.textContent = target.toLocaleString('en-IN');
      }
    }
    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window && counterEl) {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          animateCounter();
          counterObserver.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    counterObserver.observe(counterEl);
  } else {
    animateCounter();
  }

  // Video Modal
  const videoModal = document.getElementById('videoModal');
  const youtubeFrame = document.getElementById('youtubeFrame');
  const videoUrl = 'https://www.youtube.com/embed/ESg1UiRQ9AA?autoplay=1';

  document.getElementById('openVideoBtn').addEventListener('click', () => {
    youtubeFrame.src = videoUrl;
    videoModal.hidden = false;
  });

  function closeVideo() {
    videoModal.hidden = true;
    youtubeFrame.src = '';
  }

  document.getElementById('closeVideoBtn').addEventListener('click', closeVideo);
  videoModal.addEventListener('click', (e) => {
    if (e.target === videoModal) closeVideo();
  });

  // Donate Modal
  const donateModal = document.getElementById('donateModal');
  const donateFormWrap = document.getElementById('donateFormWrap');
  const donateSuccess = document.getElementById('donateSuccess');
  const donorAmountInput = document.getElementById('donorAmount');

  document.querySelectorAll('.open-donate-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      donateModal.hidden = false;
      mainNav.classList.remove('open');
    });
  });

  document.querySelectorAll('.amt-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document
        .querySelectorAll('.amt-btn')
        .forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      donorAmountInput.value = btn.dataset.amt;
    });
  });

  function closeDonate() {
    donateModal.hidden = true;
    donateSuccess.hidden = true;
    donateFormWrap.hidden = false;
  }

  document.getElementById('closeDonateBtn').addEventListener('click', closeDonate);
  document.getElementById('donateDoneBtn').addEventListener('click', closeDonate);
  donateModal.addEventListener('click', (e) => {
    if (e.target === donateModal) closeDonate();
  });

  document.getElementById('donateForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('donorName').value.trim();
    const amt = donorAmountInput.value;
    document.getElementById(
      'donateSuccessMsg'
    ).textContent = `Thank you, ${name}! Your pledge of ₹${amt} to Kishalay Foundation has been recorded.`;
    donateFormWrap.hidden = true;
    donateSuccess.hidden = false;
  });

  // Escape key closes modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!videoModal.hidden) closeVideo();
      if (!donateModal.hidden) closeDonate();
    }
  });

  // Contact Form
  const contactForm = document.getElementById('contactForm');
  const contactSuccess = document.getElementById('contactSuccess');
  const contactPhone = document.getElementById('contactPhone');

  contactPhone.addEventListener('input', () => {
    contactPhone.value = contactPhone.value.replace(/[^0-9]/g, '');
  });

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    contactForm.hidden = true;
    contactSuccess.hidden = false;
  });

  document.getElementById('contactResetBtn').addEventListener('click', () => {
    contactForm.reset();
    contactSuccess.hidden = true;
    contactForm.hidden = false;
  });

  // Image Fallbacks
  document.querySelectorAll('img[data-fallback]').forEach((img) => {
    img.addEventListener('error', () => {
      const div = document.createElement('div');
      div.className = img.className ? `${img.className} img-fallback` : 'img-fallback';
      div.textContent = img.dataset.fallback || 'Kishalay Foundation';
      img.replaceWith(div);
    });
  });
})();
