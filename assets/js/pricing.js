/**
 * Tredex - Pricing Page Script
 * Handles: Tier Tabs, Plan Selection, Dynamic Calculator, WhatsApp Submission, URL Routing
 * Safe for multi-page architecture (exits gracefully if elements are missing)
 */
(function() {
  'use strict';

  // 🔹 Safe DOM Helpers
  const qs = (sel) => document.querySelector(sel);
  const qsa = (sel) => [...document.querySelectorAll(sel)];
  const formatPrice = (n) => `$${Number(n).toLocaleString()}`;

  // 🔹 CONFIGURATION (Easy to maintain)
  const CONFIG = {
    whatsappNumber: '2348106109492',
    basePrices: { startup: 497, zoom: 797, hatch: 1297 },
    tierMultipliers: { standard: 1, advanced: 1.6, premium: 2.2 },
    currency: 'USD'
  };

  // State
  let state = {
    selectedPlan: 'startup',
    selectedTier: 'standard',
    total: 0
  };

  // =========================================
  // 🔹 MODULE 1: TIER TAB SWITCHING
  // =========================================
  const initTierTabs = () => {
    qsa('.tier-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        qsa('.tier-tab').forEach(t => t.classList.remove('active'));
        qsa('.tier-content').forEach(c => c.classList.remove('active'));
        tab.classList.add('active');
        state.selectedTier = tab.dataset.tier;
        qs(`#tier-${state.selectedTier}`)?.classList.add('active');
        updateTotal();
      });
    });
  };

  // =========================================
  // 🔹 MODULE 2: PLAN SELECTION & HIGHLIGHTING
  // =========================================
  const initPlanSelection = () => {
    qsa('.pricing-card').forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('.btn')) return; // Ignore button clicks
        qsa('.pricing-card').forEach(c => c.classList.remove('highlighted'));
        card.classList.add('highlighted');
        state.selectedPlan = card.dataset.plan || 'startup';
        updateTotal();
      });
    });
  };

  // =========================================
  // 🔹 MODULE 3: DYNAMIC PRICING CALCULATOR
  // =========================================
  const initCalculator = () => {
    const totalDisplay = qs('#dynamic-total');
    const checkboxes = qsa('input[type="checkbox"].service-check');
    if (!totalDisplay) return;

    window.updateTotal = () => {
      const base = CONFIG.basePrices[state.selectedPlan] || 0;
      const multiplier = CONFIG.tierMultipliers[state.selectedTier] || 1;
      
      let addons = 0;
      checkboxes.forEach(cb => {
        if (cb.checked) addons += parseFloat(cb.dataset.addon || 0);
      });

      state.total = Math.round((base * multiplier) + addons);
      totalDisplay.textContent = formatPrice(state.total);
      
      // Update hidden form field for submission
      const hiddenTotal = qs('input[name="estimated_total"]');
      if (hiddenTotal) hiddenTotal.value = state.total;
    };

    checkboxes.forEach(cb => cb.addEventListener('change', updateTotal));
    updateTotal();
  };

  // =========================================
  // 🔹 MODULE 4: URL PARAMS & AUTO-SCROLL
  // =========================================
  const initUrlRouting = () => {
    const params = new URLSearchParams(window.location.search);
    const planParam = params.get('plan');
    const tierParam = params.get('tier') || 'standard';

    if (!planParam && !qs('#pricing-calculator')) return;

    // Auto-select tier tab
    qsa('.tier-tab').forEach(tab => {
      tab.classList.toggle('active', tab.dataset.tier === tierParam);
    });
    qsa('.tier-content').forEach(content => {
      content.classList.toggle('active', content.id === `tier-${tierParam}`);
    });
    state.selectedTier = tierParam;

    // Highlight matching plan & scroll to it
    if (planParam) {
      state.selectedPlan = planParam;
      setTimeout(() => {
        const target = qs(`.pricing-card[data-plan="${planParam}"]`);
        if (target) {
          target.classList.add('highlighted');
          target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        updateTotal();
      }, 200);
    }
  };

  // =========================================
  // 🔹 MODULE 5: WHATSAPP FORM SUBMISSION
  // =========================================
  const initWhatsAppSubmit = () => {
    const form = qs('#pricing-form');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      if (!btn || btn.disabled) return;

      // Loading state
      btn.disabled = true;
      const originalText = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Sending...';

      // Gather data
      const formData = new FormData(form);
      const name = formData.get('client_name')?.trim() || 'Not provided';
      const email = formData.get('client_email')?.trim() || 'Not provided';
      const website = formData.get('client_website')?.trim() || 'None';
      
      // Get selected services
      const selectedServices = qsa('input.service-check:checked')
        .map(cb => cb.dataset.label || cb.nextElementSibling?.textContent?.trim() || cb.id)
        .join(', ') || 'None';

      // Format message
      const message = `🚀 *New Tredex Project Request*\n\n👤 *Name:* ${name}\n📧 *Email:* ${email}\n🌐 *Website:* ${website}\n📦 *Plan:* ${state.selectedPlan.toUpperCase()}\n🎯 *Tier:* ${state.selectedTier.charAt(0).toUpperCase() + state.selectedTier.slice(1)}\n✅ *Services:* ${selectedServices}\n💰 *Est. Total:* ${formatPrice(state.total)}\n\n📅 *Submitted via:* Website Pricing Calculator`;

      // Simulate brief processing delay for UX
      await new Promise(res => setTimeout(res, 600));

      // Open WhatsApp
      const waUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');

      // Reset form & button
      btn.disabled = false;
      btn.innerHTML = originalText;
      form.reset();
      qsa('input.service-check:checked').forEach(cb => cb.checked = false);
      updateTotal();
    });
  };

  // =========================================
  // 🔹 MODULE 6: MOBILE STICKY TOTAL
  // =========================================
  const initStickyTotal = () => {
    const sticky = qs('#sticky-total');
    const totalDisplay = qs('#dynamic-total');
    if (!sticky || window.innerWidth > 768) return;

    const calcSection = qs('#pricing-calculator');
    if (!calcSection) return;

    const observer = new IntersectionObserver(([entry]) => {
      sticky.style.transform = entry.isIntersecting ? 'translateY(0)' : 'translateY(100%)';
    }, { threshold: 0.9 });

    observer.observe(calcSection);
    
    // Sync text
    if (totalDisplay) {
      const observer = new MutationObserver(() => {
        qs('#sticky-total-value').textContent = totalDisplay.textContent;
      });
      observer.observe(totalDisplay, { childList: true, characterData: true, subtree: true });
    }
  };

  // =========================================
  // 🔹 INITIALIZATION
  // =========================================
  const init = () => {
    initUrlRouting();
    initTierTabs();
    initPlanSelection();
    initCalculator();
    initWhatsAppSubmit();
    initStickyTotal();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();