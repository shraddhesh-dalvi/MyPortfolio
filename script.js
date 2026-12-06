// ========== THEME TOGGLE ==========
(function () {
  const body = document.body;
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;

  function apply(mode) {
    if (mode === 'light') {
      body.classList.add('light');
      btn.textContent = '🌞 Light';
      btn.setAttribute('aria-pressed', 'true');
    } else {
      body.classList.remove('light');
      btn.textContent = '🌙 Dark';
      btn.setAttribute('aria-pressed', 'false');
    }
  }

  const saved = localStorage.getItem('theme');
  apply(saved === 'light' ? 'light' : 'dark');

  btn.addEventListener('click', () => {
    const next = body.classList.contains('light') ? 'dark' : 'light';
    apply(next);
    localStorage.setItem('theme', next);
  });
})();

// ========== TYPING ANIMATION ==========
(function () {
  const title = document.getElementById('typing-title');
  if (!title) return;

  const text = "I’m Shraddhesh Dalvi — Java Developer & Software Engineer";
  let index = 0;

  function type() {
    if (index < text.length) {
      title.textContent += text.charAt(index);
      index++;
      setTimeout(type, 80);
    }
  }

  type();
})();

// ========== BUBBLES ANIMATION ==========
(function () {
  const heroBubbles = document.getElementById('hero-bubbles');
  if (!heroBubbles) return;

  for (let i = 0; i < 20; i++) {
    const bubble = document.createElement('div');
    bubble.className = 'bubble';

    const size = Math.random() * 50 + 10;

    bubble.style.width = `${size}px`;
    bubble.style.height = `${size}px`;
    bubble.style.top = `${Math.random() * 100}%`;
    bubble.style.left = `${Math.random() * 100}%`;
    bubble.style.animationDuration = `${5 + Math.random() * 5}s`;

    heroBubbles.appendChild(bubble);
  }
})();

// ========== SLIDER WITH AUTO-PLAY ==========
(function () {
  const slider = document.querySelector('.slider');
  if (!slider) return;

  const slides = slider.querySelector('.slides');
  const images = slides ? slides.querySelectorAll('img') : [];
  const prevBtn = slider.querySelector('.prev');
  const nextBtn = slider.querySelector('.next');

  if (!slides || images.length === 0 || !prevBtn || !nextBtn) return;

  let index = 0;
  let autoPlay = null;

  function showSlide(nextIndex) {
    if (nextIndex < 0) {
      index = images.length - 1;
    } else if (nextIndex >= images.length) {
      index = 0;
    } else {
      index = nextIndex;
    }

    slides.style.transform = `translateX(-${index * 100}%)`;
  }

  function startAutoPlay() {
    stopAutoPlay();
    autoPlay = setInterval(() => showSlide(index + 1), 3000);
  }

  function stopAutoPlay() {
    if (autoPlay) clearInterval(autoPlay);
  }

  prevBtn.addEventListener('click', () => {
    stopAutoPlay();
    showSlide(index - 1);
    startAutoPlay();
  });

  nextBtn.addEventListener('click', () => {
    stopAutoPlay();
    showSlide(index + 1);
    startAutoPlay();
  });

  startAutoPlay();
})();

// ========== SKILL BARS ANIMATION ==========
(function () {
  const bars = document.querySelectorAll('.skill-bar');
  if (!bars.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const progress = entry.target.querySelector('.progress');
      const width = progress?.getAttribute('data-width');

      if (progress && width) {
        progress.style.setProperty('--width', width);
      }

      observer.unobserve(entry.target);
    });
  }, { threshold: 0.3 });

  bars.forEach((bar) => observer.observe(bar));
})();

// ========== COUNTERS ANIMATION ==========
(function () {
  const counters = document.querySelectorAll('[data-target]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const element = entry.target;
      const target = Number(element.getAttribute('data-target')) || 0;
      let count = 0;

      const timer = setInterval(() => {
        count += target / 100;

        if (count >= target) {
          element.textContent = target;
          clearInterval(timer);
        } else {
          element.textContent = Math.floor(count);
        }
      }, 20);

      observer.unobserve(element);
    });
  }, { threshold: 0.3 });

  counters.forEach((el) => observer.observe(el));
})();

// ========== FADE-IN ANIMATIONS ==========
(function () {
  const fadeElements = document.querySelectorAll('.fade-in');
  if (!fadeElements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  fadeElements.forEach((el) => observer.observe(el));
})();

// ========== BACK TO TOP BUTTON ==========
(function () {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  function toggleButton() {
    btn.style.display = window.scrollY > 300 ? 'block' : 'none';
  }

  window.addEventListener('scroll', toggleButton, { passive: true });
  toggleButton();

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

// ========== CONTACT FORM WITH EMAILJS ==========
(function () {
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');

  if (!form || !feedback || typeof emailjs === 'undefined') return;

  emailjs.init({
    publicKey: 'YOUR_PUBLIC_KEY'
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;

    feedback.textContent = 'Sending...';
    feedback.style.color = 'var(--accent)';

    try {
      await emailjs.sendForm(
        'YOUR_SERVICE_ID',
        'YOUR_TEMPLATE_ID',
        form
      );

      feedback.textContent = 'Message sent successfully!';
      feedback.style.color = '#25d366';
      form.reset();
    } catch (error) {
      console.error('EmailJS error:', error);
      feedback.textContent = 'Failed to send message. Please email me directly.';
      feedback.style.color = '#ff4d4f';
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
})();

// ========== FOOTER YEAR ==========
(function () {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
