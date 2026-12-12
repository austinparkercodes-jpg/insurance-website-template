/* Generated JavaScript */

    (function() {
      // Local headerId for this specific header instance (avoid global collisions)
      const headerId = 'header-header-id-5e1x86';
      const openClass = 'header-open-header-id-5e1x86';

      // Sticky Background/Text Color — only wired up when actually configured.
      

      // Expose mobile menu toggles once globally (avoid redefining across multiple headers)
      if (!window.toggleMobileMenu) {
        window.toggleMobileMenu = function(headerId) {
          const headerEl = document.getElementById(headerId);
          const mobileMenu = document.getElementById('mobile-menu-' + headerId);
          const button = document.getElementById('mobile-menu-button-' + headerId);
          
          if (headerEl && mobileMenu && button) {
            // Extract the header ID to build the correct open class name
            const headerIdParts = headerId.split('-');
            const blockId = headerIdParts.slice(1).join('-'); // Remove 'header-' prefix
            const dynamicOpenClass = 'header-open-' + blockId;
            
            const isOpen = headerEl.classList.toggle(dynamicOpenClass);
            if (isOpen) {
              button.innerHTML = '<div class="close-icon" style="width: 24px; height: 24px; display: flex; align-items: center; justify-content: center; position: relative;"><div style="width: 20px; height: 2px; background-color: currentColor; border-radius: 1px; transform: rotate(45deg); position: absolute;"></div><div style="width: 20px; height: 2px; background-color: currentColor; border-radius: 1px; transform: rotate(-45deg); position: absolute;"></div></div>';
            } else {
              button.innerHTML = '<div class="hamburger-icon" style="width: 24px; height: 24px; display: flex; flex-direction: column; justify-content: space-around; align-items: center;"><div style="width: 20px; height: 2px; background-color: currentColor; border-radius: 1px;"></div><div style="width: 20px; height: 2px; background-color: currentColor; border-radius: 1px;"></div><div style="width: 20px; height: 2px; background-color: currentColor; border-radius: 1px;"></div></div>';
            }
          }
        };
      }

      if (!window.toggleMobileSubmenu) {
        window.toggleMobileSubmenu = function(headerId, index) {
          const submenu = document.getElementById('mobile-submenu-' + headerId + '-' + index);
          const button = document.getElementById('mobile-submenu-toggle-' + headerId + '-' + index);
          
          if (submenu) {
            const isHidden = (submenu.style.display === 'none' || submenu.style.display === '');
            submenu.style.display = isHidden ? 'block' : 'none';
            if (button) {
              button.innerHTML = isHidden
                ? '<svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>'
                : '<svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>';
            }
          }
        };
      }

      // Close mobile menu when resizing to desktop (for this specific header)
      function handleResize() {
        const headerEl = document.getElementById(headerId);
        const button = document.getElementById('mobile-menu-button-' + headerId);
        if (window.innerWidth >= 768 && headerEl && headerEl.classList.contains(openClass)) {
          headerEl.classList.remove(openClass);
          if (button) {
            button.innerHTML = '<div class="hamburger-icon" style="width: 24px; height: 24px; display: flex; flex-direction: column; justify-content: space-around; align-items: center;"><div style="width: 20px; height: 2px; background-color: currentColor; border-radius: 1px;"></div><div style="width: 20px; height: 2px; background-color: currentColor; border-radius: 1px;"></div><div style="width: 20px; height: 2px; background-color: currentColor; border-radius: 1px;"></div></div>';
          }
        }
      }
      
      // Add resize handler for this header instance
      if (!window.headerResizeHandlers) {
        window.headerResizeHandlers = [];
        window.addEventListener('resize', function() {
          window.headerResizeHandlers.forEach(handler => handler());
        });
      }
      window.headerResizeHandlers.push(handleResize);

      // Normalize z-index across multiple headers so the top-most header is always above later ones
      if (!window.normalizeHeaderZIndex) {
        window.normalizeHeaderZIndex = function() {
          try {
            const headers = Array.from(document.querySelectorAll('header[id^="header-"]'));
            if (!headers.length) return;
            // sort by vertical position (top-most first)
            headers.sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
            let base = 1000000;
            const step = 10;
            headers.forEach((el, idx) => {
              const computed = window.getComputedStyle(el);
              if (computed.position === 'static') {
                el.style.position = 'relative';
              }
              el.style.zIndex = String(base - idx * step);
            });
          } catch (e) {
            // no-op
          }
        };
      }

      // Add hover effects for desktop submenus (scoped to this header instance classes)
      function initSubmenuHover() {
        // Wait a bit for DOM to be fully ready
        setTimeout(() => {
          const menuItems = document.querySelectorAll('.header-menu-item-header-id-5e1x86');
          
          menuItems.forEach((item, index) => {
            const submenu = item.querySelector('.header-submenu-header-id-5e1x86');
            
            if (submenu) {
              // Add unique ID to submenu for better targeting
              submenu.id = 'submenu-' + headerId + '-' + index;
              
              // Add hover event to the menu item
              item.addEventListener('mouseenter', function(e) {
                // Hide all other submenus first
                const allSubmenus = document.querySelectorAll('.header-submenu-header-id-5e1x86');
                allSubmenus.forEach(sub => {
                  if (sub !== submenu) {
                    sub.style.opacity = '0';
                    sub.style.visibility = 'hidden';
                    sub.style.pointerEvents = 'none';
                  }
                });
                
                // Show this submenu
                submenu.style.opacity = '1';
                submenu.style.visibility = 'visible';
                submenu.style.pointerEvents = 'auto';
              });
              
              item.addEventListener('mouseleave', function(e) {
                // Check if mouse is moving to submenu
                const relatedTarget = e.relatedTarget;
                if (relatedTarget && submenu.contains(relatedTarget)) {
                  return; // Don't hide if moving to submenu
                }
                
                submenu.style.opacity = '0';
                submenu.style.visibility = 'hidden';
                submenu.style.pointerEvents = 'none';
              });
              
              // Also handle submenu hover to keep it open
              submenu.addEventListener('mouseenter', function() {
                submenu.style.opacity = '1';
                submenu.style.visibility = 'visible';
                submenu.style.pointerEvents = 'auto';
              });
              
              submenu.addEventListener('mouseleave', function() {
                submenu.style.opacity = '0';
                submenu.style.visibility = 'hidden';
                submenu.style.pointerEvents = 'none';
              });
            }
          });

          // After setting up, normalize header z-index stacking across the page
          if (window.normalizeHeaderZIndex) {
            window.normalizeHeaderZIndex();
          }
        }, 100);
      }

      // Add smooth in-page scrolling for header anchors
      function initAnchorScroll() {
        try {
          const headerEl = document.getElementById(headerId);
          if (!headerEl) return;
          const anchorSelector = '#' + headerId + ' a[href^="#"], #mobile-menu-' + headerId + ' a[href^="#"]';
          const anchors = Array.from(document.querySelectorAll(anchorSelector));
          anchors.forEach(a => {
            a.addEventListener('click', function(e) {
              const href = a.getAttribute('href') || '';
              if (!href.startsWith('#')) return;
              const id = href.replace(/^#/, '');
              const el = document.getElementById(id);
              if (!el) return;
              e.preventDefault();
              const sticky = !!(headerEl && (getComputedStyle(headerEl).position === 'sticky' || getComputedStyle(headerEl).position === 'fixed'));
              const headerHeight = sticky ? (headerEl.offsetHeight || 0) : 0;
              const rect = el.getBoundingClientRect();
              const top = window.scrollY + rect.top - (headerHeight || 0);
              window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
              // Close mobile menu if open
              const mobileMenu = document.getElementById('mobile-menu-' + headerId);
              const openClassCandidates = Array.from(headerEl.classList).filter(c => c.startsWith('header-open-'));
              if (mobileMenu && openClassCandidates.length) {
                openClassCandidates.forEach(c => headerEl.classList.remove(c));
                const button = document.getElementById('mobile-menu-button-' + headerId);
                if (button) {
                  button.innerHTML = '<div class="hamburger-icon" style="width: 24px; height: 24px; display: flex; flex-direction: column; justify-content: space-around; align-items: center;"><div style="width: 20px; height: 2px; background-color: currentColor; border-radius: 1px;"></div><div style="width: 20px; height: 2px; background-color: currentColor; border-radius: 1px;"></div><div style="width: 20px; height: 2px; background-color: currentColor; border-radius: 1px;"></div></div>';
                }
              }
            });
          });
        } catch (e) {}
      }

      // Initialize when DOM is ready
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function(){ initSubmenuHover(); initAnchorScroll(); });
      } else {
        initSubmenuHover();
        initAnchorScroll();
      }
      
      // Also try to initialize after a short delay as backup
      setTimeout(() => {
        initSubmenuHover();
        if (window.normalizeHeaderZIndex) window.normalizeHeaderZIndex();
        initAnchorScroll();
      }, 500);
    })();
  


    function submitInputForm(event, formId) {
      event.preventDefault();
      const form = document.getElementById(formId);
      const successDiv = document.getElementById(formId + '-success');
      const errorDiv = document.getElementById(formId + '-error');
      const submitButton = form.querySelector('button[type="submit"]');
      submitButton.disabled = true;
      successDiv.style.display = 'none';
      errorDiv.style.display = 'none';
      const formData = new FormData(form);
      const webhookUrl = "";

      function onDone(ok) {
        submitButton.disabled = false;
        if (ok) {
          successDiv.style.display = 'block';
          form.reset();
        } else {
          errorDiv.style.display = 'block';
        }
      }

      if (webhookUrl) {
        // FormData posted directly — the browser sets the multipart
        // boundary itself, so file uploads and every other field type
        // (including checkbox groups, which produce repeated same-name
        // entries) all come through correctly with no manual serialization.
        fetch(webhookUrl, { method: 'POST', body: formData })
          .then((res) => onDone(res.ok))
          .catch(() => onDone(false));
      } else {
        const data = {};
        for (const [key, value] of formData.entries()) data[key] = value;
        console.log('Input form submitted:', data);
        console.log('Would send to:', "quotes@example.com");
        setTimeout(() => onDone(true), 800);
      }
    }
  


    (function(){
      const el = document.getElementById('nc-counter-id-s8r7ym');
      if (!el) return;
      const layout = 'number';
      const numberType = 'standard';
      const startVal = 0;
      const endVal = 35;
      const total = Math.max(0.0001, 35);
      const delayMs = Math.max(0, 0) * 1000;
      const duration = Math.max(0.0001, 2) * 1000;
      const targetPercent = Math.max(0, Math.min(100, (endVal / total) * 100));
      const numEl = el.querySelector('.nc-num');
      const barFill = el.querySelector('.nc-bar-fill');
      const barNum = el.querySelector('.nc-bar-num');
      const progCircle = el.querySelector('.nc-progress');
      const radius = 50; const circumference = 2 * Math.PI * radius;
      let rafId;
      const startTime = performance.now() + delayMs;
      const tick = (t) => {
        const elapsed = t - startTime;
        if (elapsed < 0) { rafId = requestAnimationFrame(tick); return; }
        const k = Math.min(1, elapsed / duration);
        const eased = 1 - Math.pow(1 - k, 3);
        const currentVal = startVal + (endVal - startVal) * eased;
        const pct = targetPercent * eased;
        const display = (numberType === 'percent') ? Math.round(Math.max(0, Math.min(100, (currentVal / total) * 100))) : Math.round(currentVal);
        if (layout === 'circle') {
          if (progCircle) {
            progCircle.setAttribute('stroke-dasharray', ((pct / 100) * circumference) + ' ' + (circumference * 10));
          }
          if (numEl) numEl.textContent = display + (numberType === 'percent' ? '%' : '');
        } else if (layout === 'bar') {
          if (barFill) barFill.style.width = pct + '%';
          if (barNum) barNum.textContent = display + (numberType === 'percent' ? '%' : '');
        } else {
          if (numEl) numEl.textContent = display + (numberType === 'percent' ? '%' : '');
        }
        if (k < 1) { rafId = requestAnimationFrame(tick); }
      };
      rafId = requestAnimationFrame(tick);
      el.addEventListener('remove', () => { if (rafId) cancelAnimationFrame(rafId); });
    })();
  


    (function(){
      const el = document.getElementById('nc-counter-id-sdn2cx');
      if (!el) return;
      const layout = 'number';
      const numberType = 'standard';
      const startVal = 0;
      const endVal = 4000;
      const total = Math.max(0.0001, 4000);
      const delayMs = Math.max(0, 0) * 1000;
      const duration = Math.max(0.0001, 2) * 1000;
      const targetPercent = Math.max(0, Math.min(100, (endVal / total) * 100));
      const numEl = el.querySelector('.nc-num');
      const barFill = el.querySelector('.nc-bar-fill');
      const barNum = el.querySelector('.nc-bar-num');
      const progCircle = el.querySelector('.nc-progress');
      const radius = 50; const circumference = 2 * Math.PI * radius;
      let rafId;
      const startTime = performance.now() + delayMs;
      const tick = (t) => {
        const elapsed = t - startTime;
        if (elapsed < 0) { rafId = requestAnimationFrame(tick); return; }
        const k = Math.min(1, elapsed / duration);
        const eased = 1 - Math.pow(1 - k, 3);
        const currentVal = startVal + (endVal - startVal) * eased;
        const pct = targetPercent * eased;
        const display = (numberType === 'percent') ? Math.round(Math.max(0, Math.min(100, (currentVal / total) * 100))) : Math.round(currentVal);
        if (layout === 'circle') {
          if (progCircle) {
            progCircle.setAttribute('stroke-dasharray', ((pct / 100) * circumference) + ' ' + (circumference * 10));
          }
          if (numEl) numEl.textContent = display + (numberType === 'percent' ? '%' : '');
        } else if (layout === 'bar') {
          if (barFill) barFill.style.width = pct + '%';
          if (barNum) barNum.textContent = display + (numberType === 'percent' ? '%' : '');
        } else {
          if (numEl) numEl.textContent = display + (numberType === 'percent' ? '%' : '');
        }
        if (k < 1) { rafId = requestAnimationFrame(tick); }
      };
      rafId = requestAnimationFrame(tick);
      el.addEventListener('remove', () => { if (rafId) cancelAnimationFrame(rafId); });
    })();
  


    (function(){
      const el = document.getElementById('nc-counter-id-4m8ymk');
      if (!el) return;
      const layout = 'number';
      const numberType = 'standard';
      const startVal = 0;
      const endVal = 100;
      const total = Math.max(0.0001, 100);
      const delayMs = Math.max(0, 0) * 1000;
      const duration = Math.max(0.0001, 2) * 1000;
      const targetPercent = Math.max(0, Math.min(100, (endVal / total) * 100));
      const numEl = el.querySelector('.nc-num');
      const barFill = el.querySelector('.nc-bar-fill');
      const barNum = el.querySelector('.nc-bar-num');
      const progCircle = el.querySelector('.nc-progress');
      const radius = 50; const circumference = 2 * Math.PI * radius;
      let rafId;
      const startTime = performance.now() + delayMs;
      const tick = (t) => {
        const elapsed = t - startTime;
        if (elapsed < 0) { rafId = requestAnimationFrame(tick); return; }
        const k = Math.min(1, elapsed / duration);
        const eased = 1 - Math.pow(1 - k, 3);
        const currentVal = startVal + (endVal - startVal) * eased;
        const pct = targetPercent * eased;
        const display = (numberType === 'percent') ? Math.round(Math.max(0, Math.min(100, (currentVal / total) * 100))) : Math.round(currentVal);
        if (layout === 'circle') {
          if (progCircle) {
            progCircle.setAttribute('stroke-dasharray', ((pct / 100) * circumference) + ' ' + (circumference * 10));
          }
          if (numEl) numEl.textContent = display + (numberType === 'percent' ? '%' : '');
        } else if (layout === 'bar') {
          if (barFill) barFill.style.width = pct + '%';
          if (barNum) barNum.textContent = display + (numberType === 'percent' ? '%' : '');
        } else {
          if (numEl) numEl.textContent = display + (numberType === 'percent' ? '%' : '');
        }
        if (k < 1) { rafId = requestAnimationFrame(tick); }
      };
      rafId = requestAnimationFrame(tick);
      el.addEventListener('remove', () => { if (rafId) cancelAnimationFrame(rafId); });
    })();
  


    (function(){
      const el = document.getElementById('nc-counter-id-h28pds');
      if (!el) return;
      const layout = 'number';
      const numberType = 'standard';
      const startVal = 0;
      const endVal = 50;
      const total = Math.max(0.0001, 50);
      const delayMs = Math.max(0, 0) * 1000;
      const duration = Math.max(0.0001, 2) * 1000;
      const targetPercent = Math.max(0, Math.min(100, (endVal / total) * 100));
      const numEl = el.querySelector('.nc-num');
      const barFill = el.querySelector('.nc-bar-fill');
      const barNum = el.querySelector('.nc-bar-num');
      const progCircle = el.querySelector('.nc-progress');
      const radius = 50; const circumference = 2 * Math.PI * radius;
      let rafId;
      const startTime = performance.now() + delayMs;
      const tick = (t) => {
        const elapsed = t - startTime;
        if (elapsed < 0) { rafId = requestAnimationFrame(tick); return; }
        const k = Math.min(1, elapsed / duration);
        const eased = 1 - Math.pow(1 - k, 3);
        const currentVal = startVal + (endVal - startVal) * eased;
        const pct = targetPercent * eased;
        const display = (numberType === 'percent') ? Math.round(Math.max(0, Math.min(100, (currentVal / total) * 100))) : Math.round(currentVal);
        if (layout === 'circle') {
          if (progCircle) {
            progCircle.setAttribute('stroke-dasharray', ((pct / 100) * circumference) + ' ' + (circumference * 10));
          }
          if (numEl) numEl.textContent = display + (numberType === 'percent' ? '%' : '');
        } else if (layout === 'bar') {
          if (barFill) barFill.style.width = pct + '%';
          if (barNum) barNum.textContent = display + (numberType === 'percent' ? '%' : '');
        } else {
          if (numEl) numEl.textContent = display + (numberType === 'percent' ? '%' : '');
        }
        if (k < 1) { rafId = requestAnimationFrame(tick); }
      };
      rafId = requestAnimationFrame(tick);
      el.addEventListener('remove', () => { if (rafId) cancelAnimationFrame(rafId); });
    })();
  


    function submitContactForm(event, formId) {
      event.preventDefault();

      const form = document.getElementById(formId);
      const buttonText = form.querySelector('.' + formId + '-button-text');
      const spinner = form.querySelector('.' + formId + '-spinner');
      const successDiv = document.getElementById(formId + '-success');
      const errorDiv = document.getElementById(formId + '-error');
      const submitButton = form.querySelector('button[type="submit"]');

      buttonText.style.display = 'none';
      spinner.style.display = 'inline';
      submitButton.disabled = true;

      successDiv.style.display = 'none';
      errorDiv.style.display = 'none';

      const formData = new FormData(form);
      const webhookUrl = "";

      function onDone(ok) {
        buttonText.style.display = 'inline';
        spinner.style.display = 'none';
        submitButton.disabled = false;
        if (ok) {
          successDiv.style.display = 'block';
          form.reset();
        } else {
          errorDiv.style.display = 'block';
        }
      }

      if (webhookUrl) {
        // FormData posted directly — the browser sets the multipart
        // boundary itself, so every field type comes through correctly
        // with no manual serialization.
        fetch(webhookUrl, { method: 'POST', body: formData })
          .then((res) => onDone(res.ok))
          .catch(() => onDone(false));
      } else {
        const data = {};
        for (const [key, value] of formData.entries()) data[key] = value;
        console.log('Contact form submitted:', data);
        console.log('Would send to:', "#");
        setTimeout(() => onDone(true), 800);
      }
    }

    (function() {
      const form = document.getElementById('contact-form-form-id-frrxb2');
      if (form) {
        console.log('Contact form initialized:', 'contact-form-form-id-frrxb2');
      }
    })();
  


(function(){
  function findCountTextNode(root) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    var n = walker.nextNode();
    while (n) {
      var t = (n.textContent || '').trim();
      if (t && /\d/.test(t) && /^[$€£¥]?[\d,]+(\.\d+)?[%+kKmM]?$/.test(t)) return n;
      n = walker.nextNode();
    }
    return null;
  }
  function findFirstTextNode(root) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function(n) { return (n.textContent && n.textContent.trim()) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT; }
    });
    return walker.nextNode();
  }
  function formatCount(v, format, original) {
    switch (format) {
      case 'comma': return v.toLocaleString();
      case 'percent': return v + '%';
      case 'plus': return v + '+';
      case 'k': return v >= 1000 ? (v / 1000).toFixed(v % 1000 === 0 ? 0 : 1) + 'k' : String(v);
      default:
        var m = original.match(/[^\d.\s,]+\s*$/);
        return v.toLocaleString() + (m ? m[0] : '');
    }
  }
  function splitTextWords(root) {
    var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, IMG: 1, SVG: 1, INPUT: 1, TEXTAREA: 1 };
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function(n) {
        var parent = n.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        if (SKIP[parent.tagName]) return NodeFilter.FILTER_REJECT;
        if (!n.textContent || !n.textContent.trim()) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var textNodes = [];
    var n = walker.nextNode();
    while (n) { textNodes.push(n); n = walker.nextNode(); }
    textNodes.forEach(function(t) {
      var text = t.textContent || '';
      var frag = document.createDocumentFragment();
      text.split(/(\s+)/).forEach(function(chunk, i) {
        if (/^\s+$/.test(chunk)) {
          frag.appendChild(document.createTextNode(chunk));
        } else if (chunk) {
          var span = document.createElement('span');
          span.className = 'motion-word';
          span.style.setProperty('--motion-word-index', String(i));
          span.textContent = chunk;
          frag.appendChild(span);
        }
      });
      t.replaceWith(frag);
    });
  }
  function cssMs(node, prop, fallback) {
    var raw = node.style.getPropertyValue(prop);
    var m = raw && raw.match(/[\d.]+/);
    return m ? parseFloat(m[0]) : fallback;
  }

  // Vanilla-JS twin of MotionWrapper.tsx's loadGsapScrollTrigger -- same CDN
  // URLs, same shared-promise dedupe, same catch-to-null-on-failure so a
  // blocked/offline CDN falls back to the .motion-scroll-scrub{opacity:1}
  // static state instead of throwing into the page's own init().
  var gsapLoadPromise = null;
  function loadGsapScrollTrigger() {
    if (typeof window === 'undefined') return Promise.resolve(null);
    if (window.gsap && window.ScrollTrigger) return Promise.resolve({ gsap: window.gsap, ScrollTrigger: window.ScrollTrigger });
    if (gsapLoadPromise) return gsapLoadPromise;
    function loadScript(src) {
      return new Promise(function(resolve, reject) {
        var existing = document.querySelector('script[data-gsap-src="' + src + '"]');
        if (existing) {
          if (existing.__loaded) { resolve(); return; }
          existing.addEventListener('load', function() { resolve(); });
          existing.addEventListener('error', function() { reject(new Error('gsap load failed')); });
          return;
        }
        var el = document.createElement('script');
        el.src = src;
        el.async = true;
        el.setAttribute('data-gsap-src', src);
        el.onload = function() { el.__loaded = true; resolve(); };
        el.onerror = function() { reject(new Error('gsap load failed: ' + src)); };
        document.head.appendChild(el);
      });
    }
    gsapLoadPromise = loadScript('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js')
      .then(function() { return loadScript('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js'); })
      .then(function() {
        var g = window.gsap;
        var ST = window.ScrollTrigger;
        if (!g || !ST) return null;
        g.registerPlugin(ST);
        return { gsap: g, ScrollTrigger: ST };
      })
      .catch(function() { return null; });
    return gsapLoadPromise;
  }

  // Vanilla-JS twin of MotionWrapper.tsx's findScrollableAncestor -- static
  // export pages always scroll window (no canvas exists in an export), but
  // this stays in sync with the React copy anyway rather than silently
  // diverging into a second, undocumented reason the two implementations
  // don't match.
  function findScrollableAncestor(el) {
    var node = el.parentElement;
    while (node && node !== document.body) {
      var style = getComputedStyle(node);
      var scrollable = (style.overflowY === 'auto' || style.overflowY === 'scroll')
        && node.scrollHeight > node.clientHeight + 1;
      if (scrollable) return node;
      node = node.parentElement;
    }
    return undefined;
  }

  function runJsDriven(node) {
    var kind = node.getAttribute('data-motion');
    if (kind === 'split-reveal' && node.dataset.motionSplit !== 'done') {
      splitTextWords(node);
      node.dataset.motionSplit = 'done';
    }
    if (kind === 'count-up' && node.dataset.motionCount !== 'done') {
      var target = findCountTextNode(node);
      if (target) {
        var original = target.textContent || '';
        var inferred = parseInt(original.replace(/[^\d.-]/g, ''), 10);
        var toAttr = node.getAttribute('data-motion-count-to');
        var fromAttr = node.getAttribute('data-motion-count-from');
        var to = toAttr != null ? Number(toAttr) : (isFinite(inferred) ? inferred : 100);
        var from = fromAttr != null ? Number(fromAttr) : 0;
        var dur = cssMs(node, '--motion-duration', 1600);
        var format = node.getAttribute('data-motion-count-format') || 'integer';
        node.dataset.motionCount = 'done';
        var start = performance.now();
        (function tick(now) {
          var t = Math.min(1, (now - start) / dur);
          var eased = 1 - Math.pow(1 - t, 3);
          var v = Math.round(from + (to - from) * eased);
          target.textContent = formatCount(v, format, original);
          if (t < 1) requestAnimationFrame(tick);
        })(performance.now());
      }
    }
    if (kind === 'typewriter' && node.dataset.motionType !== 'done') {
      var target2 = findFirstTextNode(node);
      if (target2) {
        var overrideText = node.getAttribute('data-motion-type-text');
        var original2 = overrideText || target2.textContent || '';
        target2.textContent = '';
        node.dataset.motionType = 'done';
        var dur2 = cssMs(node, '--motion-duration', 1600);
        var delay2 = cssMs(node, '--motion-delay', 0);
        var chars = original2.split('');
        var perChar = chars.length > 0 ? dur2 / chars.length : 0;
        setTimeout(function() {
          chars.forEach(function(ch, i) {
            setTimeout(function() { target2.textContent = (target2.textContent || '') + ch; }, i * perChar);
          });
        }, delay2);
      }
    }
  }

  function activate(node) {
    if (node.classList.contains('motion-active')) return;
    node.classList.remove('motion-pending');
    node.classList.add('motion-active');
    // The deferred half of wrapWithMotion's startsActive guard: a css-raw
    // block that didn't start active has its composed shorthand parked in
    // this attribute instead of the initial style, precisely so it doesn't
    // start playing before the real trigger fires.
    var deferredAnim = node.getAttribute('data-motion-css-animation');
    if (deferredAnim) node.style.animation = deferredAnim;
    runJsDriven(node);
  }

  function initNode(node) {
    var kind = node.getAttribute('data-motion');
    var trigger = node.getAttribute('data-motion-trigger');
    var isContinuous = kind === 'pulse' || kind === 'bounce' || kind === 'rotate-loop' || kind === 'ken-burns' || kind === 'shimmer-loop' || kind === 'marquee';
    var isHover = kind === 'hover-lift' || kind === 'hover-zoom' || kind === 'hover-glow' || kind === 'hover-tilt' || kind === 'hover-shine';

    if (trigger === 'mount' || isContinuous || isHover) {
      activate(node);
    } else if (trigger === 'scroll') {
      // Matches canvas's dedicated early-return for this trigger — stays
      // pending forever; parallax's own scroll-linked transform (below)
      // doesn't depend on the active/pending class at all.
    } else {
      // Default trigger: in-view. Fires once, then disconnects.
      if ('IntersectionObserver' in window) {
        var obs = new IntersectionObserver(function(entries) {
          if (entries[0] && entries[0].isIntersecting) {
            activate(node);
            obs.disconnect();
          }
        }, { threshold: 0.15 });
        obs.observe(node);
      } else {
        activate(node);
      }
    }

    if (kind === 'parallax') {
      var raf = 0;
      function update() {
        raf = 0;
        var rect = node.getBoundingClientRect();
        var viewportH = window.innerHeight || 1;
        var progress = 1 - Math.max(0, Math.min(1, (rect.top + rect.height / 2) / viewportH));
        var rangePx = cssMs(node, '--motion-parallax-range', 20);
        var shift = (progress - 0.5) * (rangePx * 2);
        node.style.setProperty('--motion-parallax-y', shift + 'px');
      }
      function onScroll() { if (!raf) raf = requestAnimationFrame(update); }
      update();
      // Capture phase for the same reason as MotionWrapper.tsx: scroll does
      // not bubble, so a bubbling window listener misses any inner scroller.
      window.addEventListener('scroll', onScroll, { passive: true, capture: true });
      window.addEventListener('resize', onScroll);
    }

    if (kind === 'hover-tilt') {
      var tiltRaf = 0;
      node.addEventListener('mousemove', function(e) {
        var rect = node.getBoundingClientRect();
        var cx = rect.left + rect.width / 2;
        var cy = rect.top + rect.height / 2;
        var rotateY = ((e.clientX - cx) / (rect.width / 2)) * 6;
        var rotateX = -((e.clientY - cy) / (rect.height / 2)) * 6;
        if (tiltRaf) cancelAnimationFrame(tiltRaf);
        tiltRaf = requestAnimationFrame(function() {
          node.style.setProperty('--motion-tilt-x', rotateX.toFixed(2) + 'deg');
          node.style.setProperty('--motion-tilt-y', rotateY.toFixed(2) + 'deg');
        });
      });
      node.addEventListener('mouseleave', function() {
        if (tiltRaf) cancelAnimationFrame(tiltRaf);
        node.style.setProperty('--motion-tilt-x', '0deg');
        node.style.setProperty('--motion-tilt-y', '0deg');
      });
    }

    if (kind === 'scroll-scrub') {
      loadGsapScrollTrigger().then(function(g) {
        if (!g) return;
        var distance = cssMs(node, '--motion-scrub-distance', 80);
        var fromScale = cssMs(node, '--motion-scrub-scale-from', 0.92);
        var pin = node.getAttribute('data-motion-pin') === '1';
        var scroller = findScrollableAncestor(node);
        g.gsap.fromTo(
          node,
          { opacity: 0, y: distance, scale: fromScale },
          {
            opacity: 1, y: 0, scale: 1, ease: 'none',
            scrollTrigger: {
              trigger: node,
              scroller: scroller,
              start: 'top 85%',
              end: pin ? '+=100%' : 'top 35%',
              scrub: true,
              pin: pin || undefined,
            },
          }
        );
      });
    }
  }

  function init() {
    var nodes = document.querySelectorAll('.motion[data-motion]');
    for (var i = 0; i < nodes.length; i++) initNode(nodes[i]);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
