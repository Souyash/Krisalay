(function () {
  const backToTopBtn = document.getElementById('backToTopBtn');
  const mobileToggleBtn = document.getElementById('mobileToggleBtn');
  const mainNav = document.getElementById('mainNav');

  // Hero 4-Image Slideshow
  const heroSlides = document.querySelectorAll('.hero-slide');
  const heroDots = document.querySelectorAll('.hero-dot');
  if (heroSlides.length > 0) {
    let activeSlide = 0;
    let slideTimer = null;
    const reducedMotion =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function goToSlide(idx) {
      heroSlides[activeSlide].classList.remove('is-active');
      if (heroDots[activeSlide]) heroDots[activeSlide].classList.remove('is-active');
      activeSlide = (idx + heroSlides.length) % heroSlides.length;
      heroSlides[activeSlide].classList.add('is-active');
      if (heroDots[activeSlide]) heroDots[activeSlide].classList.add('is-active');
    }

    function startSlideshow() {
      if (reducedMotion) return;
      clearInterval(slideTimer);
      slideTimer = setInterval(() => goToSlide(activeSlide + 1), 4500);
    }

    heroDots.forEach((dot, idx) => {
      dot.addEventListener('click', () => {
        goToSlide(idx);
        startSlideshow();
      });
    });

    startSlideshow();
  }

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

/* =========================================================
   Interactive 10-Initiative Radial Wheel Component
   ========================================================= */
(function initRadialWheel() {
  const wheelRing = document.getElementById('wheelRing');
  const wheelStage = document.getElementById('wheelStage');
  if (!wheelRing || !wheelStage) return;

  /**
   * Editable JSON/Array of all 10 Kishalay Foundation initiatives.
   * Update titles, descriptions, stats, or `url` targets here.
   */
  const WHEEL_INITIATIVES = [
    {
      id: 'organic-farming',
      label: ['ORGANIC', 'FARMING'],
      title: 'Organic Farming',
      color: '#F59200',
      description:
        'Training smallholder farmers in the Sundarbans and Purulia in chemical-free, sustainable agriculture to restore soil health and boost family incomes.',
      stats: [
        { value: '1,200+', label: 'Farmers Trained' },
        { value: '35+ Villages', label: 'Active Clusters' },
      ],
      url: '#about',
    },
    {
      id: 'menstrual-healthcare',
      label: ['MENSTRUAL', 'HEALTHCARE'],
      title: 'Menstrual Healthcare',
      color: '#E0C923',
      description:
        'Conducting menstrual hygiene awareness workshops and distributing eco-friendly sanitary pads to adolescent girls and women across rural Bengal.',
      stats: [
        { value: '4,500+', label: 'Women Reached' },
        { value: '60+ Camps', label: 'Awareness Drives' },
      ],
      url: '#programs',
    },
    {
      id: 'mangrove-plantation',
      label: ['MANGROVE', 'PLANTATION'],
      title: 'Mangrove Plantation',
      color: '#8DC63F',
      description:
        'Protecting vulnerable Sundarban riverbanks from cyclones and erosion through community-led mangrove sapling nurseries and coastal restoration.',
      stats: [
        { value: '50,000+', label: 'Saplings Planted' },
        { value: 'Gosaba & Godkhali', label: 'Coastal Zones' },
      ],
      url: '#about',
    },
    {
      id: 'early-education',
      label: ['EARLY', 'EDUCATION'],
      title: 'Early Education',
      color: '#2AB39A',
      description:
        'Partnering with government primary schools and running joyful community learning hubs so no rural child is deprived of foundational literacy.',
      stats: [
        { value: '9,000+', label: 'Children Reached' },
        { value: '48 Centers', label: 'Learning Hubs' },
      ],
      url: '#programs',
    },
    {
      id: 'rain-water-harvesting',
      label: ['RAIN WATER', 'HARVESTING'],
      title: 'Rain Water Harvesting',
      color: '#00A5CE',
      description:
        'Building community rainwater harvesting tanks and pond filtration systems to ensure safe drinking and irrigation water in salinity-affected islands.',
      stats: [
        { value: '24+ Units', label: 'Water Systems' },
        { value: 'Year-Round', label: 'Clean Access' },
      ],
      url: '#about',
    },
    {
      id: 'child-nutrition',
      label: ['CHILD', 'NUTRITION'],
      title: 'Child Nutrition',
      color: '#007B8A',
      description:
        'Providing daily nutritious meals and growth monitoring at our Edukids centers—because we believe one cannot learn on an empty stomach.',
      stats: [
        { value: '110+ Daily', label: 'Satjelia Meals' },
        { value: 'Zero Hunger', label: 'Classroom Goal' },
      ],
      url: '#donate-impact',
    },
    {
      id: 'health-clinic',
      label: ['HEALTH', 'CLINIC'],
      title: 'Health Clinic',
      color: '#5D5D5D',
      description:
        'Operating mobile preventive healthcare checkups, maternal wellness camps, and essential medicine support in remote, underserved blocks.',
      stats: [
        { value: '3,800+', label: 'Checkups Done' },
        { value: '12+ Doctors', label: 'Volunteer Network' },
      ],
      url: '#programs',
    },
    {
      id: 'women-empowerment',
      label: ['WOMEN', 'EMPOWERMENT'],
      title: 'Women Empowerment',
      color: '#A81E73',
      description:
        'Supporting rural women self-help groups with tailoring, handicrafts, financial literacy, and leadership roles in village development.',
      stats: [
        { value: '850+', label: 'Women Empowered' },
        { value: '25+ SHGs', label: 'Active Groups' },
      ],
      url: '#about',
    },
    {
      id: 'skill-development',
      label: ['SKILL', 'DEVELOPMENT'],
      title: 'Skill Development',
      color: '#D92323',
      description:
        'Bridging the rural-urban divide with vocational training, digital literacy, and youth mentorship programs for sustainable employment.',
      stats: [
        { value: '1,500+', label: 'Youth Skilled' },
        { value: 'IT & Crafts', label: 'Training Tracks' },
      ],
      url: '#about',
    },
    {
      id: 'livelihood-support',
      label: ['LIVELIHOOD', 'SUPPORT'],
      title: 'Livelihood Support',
      color: '#F04E2E',
      description:
        'Distributing fruit saplings, small-scale livestock, and disaster-recovery kits so vulnerable families can rebuild resilient livelihoods.',
      stats: [
        { value: '2,200+', label: 'Families Supported' },
        { value: '6+ Districts', label: 'Bengal & Jharkhand' },
      ],
      url: '#contactUs',
    },
  ];

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const total = WHEEL_INITIATIVES.length;
  const stepDeg = 360 / total; // 36 deg per segment

  // Exact geometry matching the reference diagram (larger, bold proportions)
  const rInner = 106;
  const rShoulder = 146;
  const rOuter = 308;
  const halfWedgeDeg = 14.2; // 28.4 deg wedge -> crisp 7.6 deg white gap between wedges
  const halfNeckDeg = 5.4;   // Narrow neck connecting into the white center hub

  function polar(r, deg) {
    const rad = ((deg - 90) * Math.PI) / 180;
    return { x: r * Math.cos(rad), y: r * Math.sin(rad) };
  }

  function buildWedgeWithNeckPath(centerDeg) {
    const wL = centerDeg - halfWedgeDeg;
    const wR = centerDeg + halfWedgeDeg;
    const nL = centerDeg - halfNeckDeg;
    const nR = centerDeg + halfNeckDeg;

    const pNeckInL = polar(rInner, nL);
    const pNeckOutL = polar(rShoulder, nL);
    const pShoulderL = polar(rShoulder + 6, wL);
    const pOuterL = polar(rOuter, wL);
    const pOuterR = polar(rOuter, wR);
    const pShoulderR = polar(rShoulder + 6, wR);
    const pNeckOutR = polar(rShoulder, nR);
    const pNeckInR = polar(rInner, nR);

    return [
      `M ${pNeckInL.x.toFixed(2)} ${pNeckInL.y.toFixed(2)}`,
      `L ${pNeckOutL.x.toFixed(2)} ${pNeckOutL.y.toFixed(2)}`,
      `L ${pShoulderL.x.toFixed(2)} ${pShoulderL.y.toFixed(2)}`,
      `L ${pOuterL.x.toFixed(2)} ${pOuterL.y.toFixed(2)}`,
      `A ${rOuter} ${rOuter} 0 0 1 ${pOuterR.x.toFixed(2)} ${pOuterR.y.toFixed(2)}`,
      `L ${pShoulderR.x.toFixed(2)} ${pShoulderR.y.toFixed(2)}`,
      `L ${pNeckOutR.x.toFixed(2)} ${pNeckOutR.y.toFixed(2)}`,
      `L ${pNeckInR.x.toFixed(2)} ${pNeckInR.y.toFixed(2)}`,
      'Z',
    ].join(' ');
  }

  function buildNeckCollarPath(centerDeg) {
    const nL = centerDeg - halfNeckDeg;
    const nR = centerDeg + halfNeckDeg;
    const pInL = polar(rInner, nL);
    const pOutL = polar(rShoulder, nL);
    const pOutR = polar(rShoulder, nR);
    const pInR = polar(rInner, nR);

    return [
      `M ${pInL.x.toFixed(2)} ${pInL.y.toFixed(2)}`,
      `L ${pOutL.x.toFixed(2)} ${pOutL.y.toFixed(2)}`,
      `A ${rShoulder} ${rShoulder} 0 0 1 ${pOutR.x.toFixed(2)} ${pOutR.y.toFixed(2)}`,
      `L ${pInR.x.toFixed(2)} ${pInR.y.toFixed(2)}`,
      'Z',
    ].join(' ');
  }

  const labelGroups = [];

  WHEEL_INITIATIVES.forEach((item, index) => {
    const angle = index * stepDeg;
    const g = document.createElementNS(SVG_NS, 'g');
    g.setAttribute('class', 'wheel-petal');
    g.setAttribute('tabindex', '0');
    g.setAttribute('role', 'button');
    g.setAttribute('aria-label', `${item.title} — click to view details`);
    g.dataset.id = item.id;

    // Main colored wedge + neck
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', buildWedgeWithNeckPath(angle));
    path.setAttribute('fill', item.color);
    path.setAttribute('filter', 'url(#petalInnerShadow)');
    g.appendChild(path);

    // Darker shaded neck collar matching the reference diagram
    const collar = document.createElementNS(SVG_NS, 'path');
    collar.setAttribute('d', buildNeckCollarPath(angle));
    collar.setAttribute('fill', 'rgba(0, 0, 0, 0.2)');
    collar.setAttribute('pointer-events', 'none');
    g.appendChild(collar);

    // Label group positioned at wedge center; rAF loop keeps it 100% upright
    const labelPos = polar(228, angle);
    const labelAnchor = document.createElementNS(SVG_NS, 'g');
    labelAnchor.setAttribute(
      'transform',
      `translate(${labelPos.x.toFixed(2)}, ${labelPos.y.toFixed(2)})`
    );

    const uprightGroup = document.createElementNS(SVG_NS, 'g');
    uprightGroup.setAttribute('transform', `rotate(${-angle})`);
    labelGroups.push({ el: uprightGroup, baseAngle: angle });

    const text = document.createElementNS(SVG_NS, 'text');
    text.setAttribute('class', 'wheel-petal-text');
    text.setAttribute('x', '0');
    text.setAttribute('y', item.label.length > 1 ? '-4' : '4');

    item.label.forEach((line, lineIdx) => {
      const tspan = document.createElementNS(SVG_NS, 'tspan');
      tspan.setAttribute('x', '0');
      tspan.setAttribute('dy', lineIdx === 0 ? '0' : '16');
      tspan.textContent = line;
      text.appendChild(tspan);
    });

    uprightGroup.appendChild(text);
    labelAnchor.appendChild(uprightGroup);
    g.appendChild(labelAnchor);

    // Hover & focus pause/zoom behavior
    const activate = () => {
      isPaused = true;
      wheelStage.classList.add('is-paused');
      g.classList.add('is-active');
    };
    const deactivate = () => {
      isPaused = false;
      wheelStage.classList.remove('is-paused');
      g.classList.remove('is-active');
    };

    g.addEventListener('mouseenter', activate);
    g.addEventListener('mouseleave', deactivate);
    g.addEventListener('focus', activate);
    g.addEventListener('blur', deactivate);

    // Click action -> open Initiative Detail Modal
    // To redirect instead, replace `openInitiativeModal(item)` with:
    // window.location.href = item.url;
    const handleSelect = () => openInitiativeModal(item);
    g.addEventListener('click', handleSelect);
    g.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleSelect();
      }
    });

    wheelRing.appendChild(g);
  });

  // Initiative Detail Modal logic
  const initModal = document.getElementById('initiativeModal');
  const closeInitBtn = document.getElementById('closeInitiativeBtn');
  const initLearnMore = document.getElementById('initiativeLearnMore');

  function openInitiativeModal(item) {
    if (!initModal) return;
    const badge = document.getElementById('initiativeBadge');
    badge.textContent = 'Kishalay Initiative';
    badge.style.backgroundColor = item.color;

    document.getElementById('initiativeTitle').textContent = item.title;
    document.getElementById('initiativeDesc').textContent = item.description;
    document.getElementById('initiativeStats').innerHTML = item.stats
      .map(
        (s) => `
      <div class="initiative-stat-box">
        <strong>${s.value}</strong>
        <span>${s.label}</span>
      </div>`
      )
      .join('');

    initLearnMore.href = item.url;
    initModal.hidden = false;
  }

  function closeInitiativeModal() {
    if (initModal) initModal.hidden = true;
  }

  if (closeInitBtn) {
    closeInitBtn.addEventListener('click', closeInitiativeModal);
  }
  if (initLearnMore) {
    initLearnMore.addEventListener('click', closeInitiativeModal);
  }
  if (initModal) {
    initModal.addEventListener('click', (e) => {
      if (e.target === initModal) closeInitiativeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && initModal && !initModal.hidden) {
      closeInitiativeModal();
    }
  });

  // Unified requestAnimationFrame Rotation + Upright Text + Scroll Zoom
  const prefersReduced =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let isPaused = false;
  let currentAngle = 0;
  let lastTime = performance.now();
  const degPerSec = 10; // 36 seconds per full 360-degree clockwise revolution

  function tickWheel(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.1);
    lastTime = now;

    if (!isPaused && !prefersReduced) {
      currentAngle = (currentAngle + degPerSec * dt) % 360;
      wheelRing.setAttribute('transform', `rotate(${currentAngle.toFixed(3)})`);
      for (let i = 0; i < labelGroups.length; i++) {
        const lg = labelGroups[i];
        lg.el.setAttribute(
          'transform',
          `rotate(${(-(currentAngle + lg.baseAngle)).toFixed(3)})`
        );
      }
    }
    requestAnimationFrame(tickWheel);
  }

  if (!prefersReduced) {
    requestAnimationFrame(tickWheel);
  }

  // Scroll-Linked Zoom Driver (0.95 entering -> 1.15 center -> 0.95 leaving)
  const scrollTrack = document.getElementById('wheelScrollTrack');
  const zoomLayer = document.getElementById('wheelZoomLayer');

  if (scrollTrack && zoomLayer && !prefersReduced) {
    let ticking = false;
    function updateScrollZoom() {
      ticking = false;
      const rect = scrollTrack.getBoundingClientRect();
      const totalScrollable = rect.height - window.innerHeight;
      if (totalScrollable <= 0) {
        zoomLayer.style.setProperty('--wheel-scroll-scale', '1');
        return;
      }
      const raw = -rect.top / totalScrollable;
      const progress = Math.max(0, Math.min(1, raw));
      const peakCurve = Math.sin(progress * Math.PI);
      const scale = 0.95 + peakCurve * 0.2; // 0.95 -> 1.15 -> 0.95
      zoomLayer.style.setProperty('--wheel-scroll-scale', scale.toFixed(3));
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateScrollZoom);
        }
      },
      { passive: true }
    );
    updateScrollZoom();
  }
})();
