/**
 * TREDEX Design System - Core JavaScript
 * Vanilla JS, modular, production-ready
 */
(function() {
  'use strict';

  // DOM References
  const header = document.querySelector('.header');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  const mobileOverlay = document.querySelector('.mobile-overlay');
  const modalOverlay = document.querySelector('.modal-overlay');
  const modalClose = document.querySelector('.modal__close');
  const floatingBtns = document.querySelectorAll('.float-btn');
  const body = document.body;

  /**
   * Mobile Menu Controller
   */
  function toggleMobileMenu() {
    const isOpen = mobileMenu.classList.contains('active');
    mobileMenu.classList.toggle('active');
    mobileOverlay.classList.toggle('active');
    body.style.overflow = isOpen ? '' : 'hidden';
  }

  function closeMobileMenu() {
    mobileMenu.classList.remove('active');
    mobileOverlay.classList.remove('active');
    body.style.overflow = '';
  }

  /**
   * Sticky Header Controller
   */
  function handleHeaderScroll() {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  /**
   * Modal / Popup Controller
   */
  function openModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.add('active');
    body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove('active');
    body.style.overflow = '';
  }

  /**
   * Smooth Scroll Handler
   */
  function initSmoothScroll() {
    const anchors = document.querySelectorAll('a[href^="#"]');
    anchors.forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          const headerOffset = 90;
          const elementPosition = targetEl.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
          
          closeMobileMenu(); // Auto-close mobile nav on link click
        }
      });
    });
  }

  /**
   * Floating Button Interaction
   */
  function initFloatingButtons() {
    floatingBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const action = e.currentTarget.dataset.action;
        if (!action) return;

        switch(action) {
          case 'open-modal':
            openModal();
            break;
          case 'scroll-contact':
            const contact = document.querySelector('#contact');
            if (contact) contact.scrollIntoView({ behavior: 'smooth', block: 'start' });
            break;
          case 'scroll-top':
            window.scrollTo({ top: 0, behavior: 'smooth' });
            break;
        }
      });
    });
  }

  /**
   * Initialization & Event Binding
   */
  function init() {
    // Header Scroll Effect
    window.addEventListener('scroll', handleHeaderScroll);
    handleHeaderScroll(); // Run on load

    // Mobile Menu
    if (mobileToggle) mobileToggle.addEventListener('click', toggleMobileMenu);
    if (mobileOverlay) mobileOverlay.addEventListener('click', closeMobileMenu);
    if (mobileMenu) {
      const menuLinks = mobileMenu.querySelectorAll('a');
      menuLinks.forEach(link => link.addEventListener('click', closeMobileMenu));
    }

    // Modal System
    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalOverlay) {
      modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
      });
      
      // Trigger popup after 9 seconds
      setTimeout(() => {
        // Only open if user hasn't scrolled too far down (UX best practice)
        if (window.scrollY < 300) openModal();
      }, 9000);
    }

    // Smooth Scroll & Floating Actions
    initSmoothScroll();
    initFloatingButtons();
  }

  // Safe DOM Ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();