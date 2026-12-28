(function () {
  const backToTopBtn = document.getElementById('backToTopBtn');
  const mobileToggleBtn = document.getElementById('mobileToggleBtn');
  const mainNav = document.getElementById('mainNav');

  // Back to top visibility
  window.addEventListener(
    'scroll',
    () => {
      if (backToTopBtn) backToTopBtn.hidden = window.scrollY < 450;
    },
    { passive: true }
  );

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Mobile Menu
  mobileToggleBtn.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    mobileToggleBtn.setAttribute('aria-expanded', String(isOpen));
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      mobileToggleBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // About Us Interactive Tabs
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.tab;
      tabBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      tabPanels.forEach((p) => {
        p.hidden = p.id !== targetId;
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
    });
  });

  // Scroll Reveal Animations
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  // Counter Animation (0 -> 9,000)
  const counterEl = document.getElementById('counterNumber');
  let counterRan = false;
  function runCounter() {
    if (counterRan || !counterEl) return;
    counterRan = true;
    const target = Number(counterEl.dataset.target) || 9000;
    const duration = 1200;
    const start = performance.now();
    function step(now) {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 4);
      counterEl.textContent = Math.floor(eased * target).toLocaleString('en-IN');
      if (t < 1) requestAnimationFrame(step);
      else counterEl.textContent = target.toLocaleString('en-IN');
    }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window && counterEl) {
    const cObs = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        runCounter();
        cObs.disconnect();
      }
    });
    cObs.observe(counterEl);
  } else {
    runCounter();
  }

  // Interactive Donation Impact Selector
  const impactMap = {
    500: 'Provides learning kits & school supplies for 1 rural child.',
    1000: 'Funds nutritious mid-day meals for 10 children in our centers.',
    2500: 'Supports a village Learning Hub with teaching aids for a month.',
    5000: 'Sponsors a preventive healthcare & hygiene camp for a rural cluster.',
  };
  let selectedDonationAmount = 500;
  const impactPreviewEl = document.getElementById('impactPreviewText');

  document.querySelectorAll('.impact-amt-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document
        .querySelectorAll('.impact-amt-btn')
        .forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      selectedDonationAmount = Number(btn.dataset.amt);
      if (impactPreviewEl) {
        impactPreviewEl.textContent =
          impactMap[selectedDonationAmount] || impactMap[500];
      }
    });
  });

  // Video Modal
  const videoModal = document.getElementById('videoModal');
  const youtubeFrame = document.getElementById('youtubeFrame');
  document.getElementById('openVideoBtn').addEventListener('click', () => {
    youtubeFrame.src = 'https://www.youtube.com/embed/ESg1UiRQ9AA?autoplay=1';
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

  function syncModalAmount(amt) {
    donorAmountInput.value = amt;
    document.querySelectorAll('.amt-btn').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.amt) === Number(amt));
    });
  }

  document.querySelectorAll('.open-donate-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      syncModalAmount(selectedDonationAmount);
      donateModal.hidden = false;
      mainNav.classList.remove('open');
    });
  });

  document.querySelectorAll('.amt-btn').forEach((btn) => {
    btn.addEventListener('click', () => syncModalAmount(btn.dataset.amt));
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
