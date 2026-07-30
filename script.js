/* ============================================================
   BOOSTIFY DIGITAL — SCRIPT
   Smooth scrolling · Scroll animations · Contact form · Nav
   ============================================================ */

(function () {
  'use strict';

  // ---- DOM REFERENCES ----
  const header      = document.getElementById('header');
  const navToggle   = document.getElementById('navToggle');
  const navLinks    = document.getElementById('navLinks');
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  // ---- HEADER SCROLL SHADOW ----
  // Add a subtle shadow when the user scrolls past the top of the page
  function handleHeaderScroll() {
    if (window.scrollY > 10) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleHeaderScroll, { passive: true });

  // ---- MOBILE NAVIGATION TOGGLE ----
  navToggle.addEventListener('click', function () {
    var isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  // Close mobile nav when a link is clicked
  navLinks.querySelectorAll('.nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // ---- SMOOTH SCROLLING ----
  // Works for all anchor links that point to an ID on the page
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (event) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;

      var targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      event.preventDefault();

      var headerOffset = parseInt(
        getComputedStyle(document.documentElement)
          .getPropertyValue('--header-h')
      ) || 72;

      var targetPosition =
        targetEl.getBoundingClientRect().top + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    });
  });

  // ---- SCROLL FADE-IN ANIMATIONS ----
  // Elements with the class "fade-in" will animate into view using
  // the IntersectionObserver API (no external library needed).
  var fadeElements = document.querySelectorAll('.fade-in');

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // animate only once
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    fadeElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback: just show everything immediately
    fadeElements.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  // ---- CONTACT FORM HANDLING ----
  var submitBtn = document.getElementById('contactSubmitBtn');
  var formError = document.getElementById('formError');

  contactForm.addEventListener('submit', function (event) {
    // Prevent the default page reload
    event.preventDefault();

    // Grab form field references
    var name    = document.getElementById('contactName');
    var email   = document.getElementById('contactEmail');
    var message = document.getElementById('contactMessage');

    // Hide any previous messages
    formSuccess.hidden = true;
    formError.hidden   = true;

    // Simple client-side validation
    var isValid = true;

    // Remove previous error states
    [name, email, message].forEach(function (input) {
      input.classList.remove('error');
    });

    if (name.value.trim() === '') {
      name.classList.add('error');
      isValid = false;
    }

    if (email.value.trim() === '' || !isValidEmail(email.value.trim())) {
      email.classList.add('error');
      isValid = false;
    }

    if (message.value.trim() === '') {
      message.classList.add('error');
      isValid = false;
    }

    if (!isValid) return;

    // Show loading state on button
    submitBtn.disabled  = true;
    submitBtn.textContent = 'Sending…';

    // Collect form data and send to Web3Forms
    var formData = new FormData(contactForm);

    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: formData
    })
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      if (data.success) {
        // Success — show message and reset form
        formSuccess.hidden = false;
        contactForm.reset();

        // Auto-hide after 6 seconds
        setTimeout(function () {
          formSuccess.hidden = true;
        }, 6000);
      } else {
        // API returned an error
        formError.hidden = false;
      }
    })
    .catch(function () {
      // Network or other error
      formError.hidden = false;
    })
    .finally(function () {
      // Restore button state
      submitBtn.disabled  = false;
      submitBtn.textContent = 'Send Message';
    });
  });

  // Simple email format check
  function isValidEmail(email) {
    // Basic regex to catch obvious mistakes
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
})();
