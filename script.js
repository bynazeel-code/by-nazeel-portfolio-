/**
 * NAZEEL MUHAMMED — PREMIUM CINEMATIC VIDEO EDITOR PORTFOLIO
 * Minimal, Fluid, and Cinematic Interactions
 */

document.addEventListener('DOMContentLoaded', () => {

  // ------------------------------------------------------------------------
  // 1. Minimal Cinematic Preloader
  // ------------------------------------------------------------------------
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      if (preloader) {
        preloader.classList.add('loaded');
      }
    }, 700);
  });
  // Fallback timeout in case window load is delayed
  setTimeout(() => {
    if (preloader && !preloader.classList.contains('loaded')) {
      preloader.classList.add('loaded');
    }
  }, 1800);

  // ------------------------------------------------------------------------
  // 2. Custom Cinematic Cursor (Desktop Fine Pointer Only)
  // ------------------------------------------------------------------------
  const cursorDot = document.getElementById('cursor-dot');
  const cursorRing = document.getElementById('cursor-ring');
  const cursorLabel = document.getElementById('cursor-label');

  if (cursorDot && cursorRing && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    });

    function renderCursor() {
      // Smooth interpolation for cinematic lagging ring
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;
      requestAnimationFrame(renderCursor);
    }
    requestAnimationFrame(renderCursor);

    // Interactive Hover Elements
    const interactiveElements = document.querySelectorAll('a, button, input, textarea, .video-trigger, .skill-pill, .software-item');

    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursorRing.classList.add('cursor-active');
        if (el.classList.contains('video-trigger') || el.closest('.video-trigger')) {
          if (cursorLabel) cursorLabel.textContent = 'PLAY';
        } else if (el.tagName === 'A' || el.tagName === 'BUTTON') {
          if (cursorLabel) cursorLabel.textContent = 'VIEW';
        }
      });

      el.addEventListener('mouseleave', () => {
        cursorRing.classList.remove('cursor-active');
        if (cursorLabel) cursorLabel.textContent = '';
      });
    });

    document.addEventListener('mouseleave', () => {
      cursorDot.style.opacity = '0';
      cursorRing.style.opacity = '0';
    });

    document.addEventListener('mouseenter', () => {
      cursorDot.style.opacity = '1';
      cursorRing.style.opacity = '1';
    });
  }

  // ------------------------------------------------------------------------
  // 3. Navigation Header Scroll State & Mobile Drawer
  // ------------------------------------------------------------------------
  const header = document.getElementById('header');
  const menuToggle = document.getElementById('menu-toggle');
  const siteNav = document.getElementById('site-nav');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Active Section Spy
    let currentId = '';
    const scrollPos = window.pageYOffset + 240;

    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentId = sec.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  }, { passive: true });

  if (menuToggle && siteNav) {
    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', !isExpanded);
      menuToggle.classList.toggle('active');
      siteNav.classList.toggle('active');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        siteNav.classList.remove('active');
      });
    });
  }

  // ------------------------------------------------------------------------
  // 4. Timecode Clock Display (24 FPS SMPTE Timecode Emulation)
  // ------------------------------------------------------------------------
  const timecodeEl = document.getElementById('hero-timecode');
  if (timecodeEl) {
    let frames = 18;
    let seconds = 24;
    let minutes = 1;
    let hours = 0;

    function pad(n) {
      return n.toString().padStart(2, '0');
    }

    setInterval(() => {
      frames++;
      if (frames >= 24) { // 24 FPS standard cinematic rate
        frames = 0;
        seconds++;
        if (seconds >= 60) {
          seconds = 0;
          minutes++;
          if (minutes >= 60) {
            minutes = 0;
            hours++;
          }
        }
      }
      timecodeEl.textContent = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}:${pad(frames)}`;
    }, 41.6); // ~24 FPS tick
  }

  // ------------------------------------------------------------------------
  // 5. Immersive Video Lightbox Modal
  // ------------------------------------------------------------------------
  const modal = document.getElementById('video-modal');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalClose = document.getElementById('modal-close');
  const modalTitle = document.getElementById('modal-title');
  const modalVideoBox = document.getElementById('modal-video-box');
  const modalCollabBtn = document.getElementById('modal-collab-btn');
  const videoTriggers = document.querySelectorAll('.video-trigger');

  function openVideoModal(title, src, type) {
    if (modalTitle) modalTitle.textContent = title || 'Cinematic Preview';
    if (modalVideoBox) {
      modalVideoBox.innerHTML = ''; // reset previous

      if (src.includes('youtube') || src.includes('vimeo')) {
        const iframe = document.createElement('iframe');
        iframe.src = src;
        iframe.title = title || 'Cinematic Video';
        iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
        iframe.allowFullscreen = true;
        modalVideoBox.appendChild(iframe);
      } else {
        const video = document.createElement('video');
        video.src = src;
        video.controls = true;
        video.autoplay = true;
        video.playsInline = true;
        video.style.width = '100%';
        video.style.height = '100%';
        modalVideoBox.appendChild(video);
      }
    }

    if (modal) {
      modal.removeAttribute('hidden');
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeVideoModal() {
    if (modal) {
      modal.classList.remove('active');
      setTimeout(() => {
        modal.setAttribute('hidden', '');
        if (modalVideoBox) modalVideoBox.innerHTML = '';
      }, 300);
      document.body.style.overflow = '';
    }
  }

  videoTriggers.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const title = btn.getAttribute('data-video-title');
      const src = btn.getAttribute('data-video-src');
      const type = btn.getAttribute('data-video-type') || 'video';
      openVideoModal(title, src, type);
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeVideoModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeVideoModal);
  if (modalCollabBtn) modalCollabBtn.addEventListener('click', closeVideoModal);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
      closeVideoModal();
    }
  });

  // ------------------------------------------------------------------------
  // 6. Scroll-Triggered Reveal Animations
  // ------------------------------------------------------------------------
  const revealElements = document.querySelectorAll('.showreel-featured-card, .cinematic-card-compact, .shortform-showreel-card, .cinematic-project-card, .vertical-project-card, .skills-block, .education-card, .contact-editorial-layout');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.7s cubic-bezier(0.25, 1, 0.5, 1), transform 0.7s cubic-bezier(0.25, 1, 0.5, 1)';
    revealObserver.observe(el);
  });

});
