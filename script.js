
const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('.nav-links');

if (toggle && links) {
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });

  links.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation');
    });
  });
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Scroll reveal animation
if (
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
  'IntersectionObserver' in window
) {
  document.documentElement.classList.add('reveal-ready');

  const revealTargets = document.querySelectorAll(
    '.section-head,.about-grid,.timeline-item,.skill-card,.project-card,.writing-card,.achievement-list article,.volunteer-grid article,.cv-panel,.contact-panel'
  );

  revealTargets.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -35px 0px'
  });

  revealTargets.forEach(el => observer.observe(el));
}

// Ambient particles, pointer glow and reading progress
(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const layer = document.createElement('div');
  layer.className = 'ambient-particles';
  layer.setAttribute('aria-hidden', 'true');

  const count = window.innerWidth < 700 ? 18 : 38;

  for (let i = 0; i < count; i++) {
    const dot = document.createElement('i');

    dot.style.setProperty('--size', (Math.random() * 2.2 + 1).toFixed(1) + 'px');
    dot.style.setProperty('--x', (Math.random() * 100).toFixed(2) + '%');
    dot.style.setProperty('--y', (Math.random() * 100 + 20).toFixed(2) + '%');
    dot.style.setProperty('--duration', (Math.random() * 18 + 18).toFixed(1) + 's');
    dot.style.setProperty('--delay', (-Math.random() * 35).toFixed(1) + 's');
    dot.style.setProperty('--drift', (Math.random() * 90 - 45).toFixed(0) + 'px');
    dot.style.setProperty('--alpha', (Math.random() * 0.35 + 0.18).toFixed(2));

    layer.appendChild(dot);
  }

  document.body.appendChild(layer);

  let pointerTick = false;

  window.addEventListener('pointermove', e => {
    if (pointerTick) return;
    pointerTick = true;

    requestAnimationFrame(() => {
      document.body.style.setProperty('--pointer-x', e.clientX + 'px');
      document.body.style.setProperty('--pointer-y', e.clientY + 'px');
      pointerTick = false;
    });
  }, { passive: true });

  const progress = document.createElement('div');
  progress.className = 'scroll-progress';
  progress.setAttribute('aria-hidden', 'true');
  document.body.appendChild(progress);

  let scrollTick = false;

  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? window.scrollY / max * 100 : 0) + '%';
    scrollTick = false;
  };

  window.addEventListener('scroll', () => {
    if (!scrollTick) {
      scrollTick = true;
      requestAnimationFrame(updateProgress);
    }
  }, { passive: true });

  updateProgress();
})();

// Share portfolio
(() => {
  const button = document.getElementById('share-portfolio');
  const status = document.getElementById('share-status');

  if (!button || !status) return;

  const portfolioURL =
    'https://raheel-ahmed-ideas-and-works.raheelaly981.workers.dev/';

  button.addEventListener('click', async () => {
    const shareData = {
      title: 'Raheel Ahmed — Ideas & Works',
      text: 'Explore my portfolio: literature, writing and technology.',
      url: portfolioURL
    };

    status.textContent = '';

    try {
      if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
        await navigator.share(shareData);
        status.textContent = 'Portfolio sharing opened successfully.';
        return;
      }

      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(portfolioURL);
        status.textContent = 'Portfolio link copied! You can now paste and share it.';
        return;
      }

      status.textContent = 'Portfolio link: ' + portfolioURL;

    } catch (error) {
      if (error.name !== 'AbortError') {
        status.textContent = 'Please copy this link: ' + portfolioURL;
      }
    }
  });
})();

// Subtle 3D card response
(() => {
  if (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    !window.matchMedia('(hover: hover) and (pointer: fine)').matches
  ) return;

  const cards = document.querySelectorAll(
    '.project-card,.skill-card,.journey-card'
  );

  cards.forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;

      card.style.transform =
        `perspective(900px) rotateX(${(-y * 3).toFixed(2)}deg) rotateY(${(x * 3).toFixed(2)}deg) translateY(-5px)`;
    });

    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });
})();

// Open Gmail Compose
(() => {
  const emailAddress = 'raheelaly981@gmail.com';

  function openGmail(subject = '', body = '') {
    const gmailURL =
      'https://mail.google.com/mail/?view=cm&fs=1' +
      '&to=' + encodeURIComponent(emailAddress) +
      '&su=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);

    window.open(gmailURL, '_blank', 'noopener,noreferrer');
  }

  // Prepare Email form
  const form = document.getElementById('message-form');

  if (form) {
    form.addEventListener('submit', event => {
      event.preventDefault();

      if (!form.reportValidity()) return;

      const data = new FormData(form);

      const name = String(data.get('name') || '');
      const email = String(data.get('email') || '');
      const subject = String(data.get('subject') || 'Portfolio enquiry');
      const message = String(data.get('message') || '');

      const body =
        'Name: ' + name +
        '\nEmail: ' + email +
        '\n\n' + message;

      openGmail(subject, body);
    });
  }

  // Email address link in Contact section
  document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();
      openGmail('Hello Raheel', '');
    });
  });
})();
