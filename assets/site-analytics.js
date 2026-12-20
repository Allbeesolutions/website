/* AllBee public-site analytics. Consent-first; no private journey/form telemetry. */
(function () {
  'use strict';
  var GA = 'G-TEX4FWGJFQ';
  var KEY = 'allbee-analytics-consent-v2';
  // Fixed public routes only: never send arbitrary slugs or private page IDs.
  var PUBLIC = new Set(["", "about", "birthday-invitations", "business-launch-invitations", "contact", "courses", "digitalmarketing", "housewarming-invitations", "invitation-samples", "nikah-invitations", "portfolio", "privacy", "refund", "services", "terms", "top-templates", "webdevelopment", "wedding-invitations", "course-python", "course-ms-office", "course-photoshop", "course-spoken-english", "course-basic-computers", "course-hardware"]);
  var DEMOS = new Set(["album-launch", "birthday", "birthday-vip", "blessed-abode", "botanical-letterpress", "business-launch", "business-opening", "celebration-gallery", "christian-wedding", "cinema-trailer", "emerald-crescent", "fun-fiesta", "hindu-wedding", "housewarming-blueprint", "housewarming-joy", "luxury-watch", "midnight-celebration", "modern-vows", "museum-exhibit", "muslim-wedding", "netflix-premiere", "newspaper-special", "nikah-calligraphy", "nikah-geometry", "nikah-makkah-night", "nikah-noor", "nikah-ottoman", "noor-garden", "opening-gala", "passport-journey", "royal-birthday", "royal-scroll", "sakeenah-luxe", "space-journey", "sweet-home", "time-capsule", "wedding-magazine", "wedding-timeline", "weddingly-story"]);
  var consent = null;
  var initialized = false;
  function privacyBlocked() {
    return navigator.doNotTrack === '1' || navigator.doNotTrack === 'yes' || navigator.globalPrivacyControl === true;
  }
  var dnt = privacyBlocked();
  var DISABLE = 'ga-disable-' + GA;
  function permitted() {
    if (privacyBlocked() || consent !== 'yes' || location.search || location.hash || (location.pathname||'/').toLowerCase()!==route) return false;
    try { return localStorage.getItem(KEY) === 'yes'; } catch (_) { return false; }
  }
  function disable() {
    if(window[DISABLE]===true) return;
    window[DISABLE] = true;
    if (initialized) try { window.gtag('consent', 'update', {analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'}); } catch (_) {}
  }
  var route = (location.pathname || '/').toLowerCase();
  var demo = /^\/demo\/([a-z0-9-]{1,60})(?:\.html)?$/.exec(route);
  var leaf = route.replace(/^\//, '').replace(/\.html$/, '').replace(/\/$/, '');
  // Static public routes only. Dynamic identifiers and query/hash values are private.
  // GA4 may send page_location and page_referrer automatically, so never load
  // a vendor script on links with URL parameters, even when pathname is public.
  if (location.search || location.hash) return;
  if (demo ? !DEMOS.has(demo[1]) : !PUBLIC.has(leaf)) return;
  var path = demo ? '/demo/' + demo[1] : (leaf ? '/' + leaf : '/');
  try { consent = dnt ? 'no' : localStorage.getItem(KEY); } catch (_) { consent = 'no'; }
  if (consent !== 'yes' && consent !== 'no') consent = null;

  function enable() {
    if (initialized || !permitted()) return;
    window[DISABLE] = false;
    initialized = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    window.gtag('js', new Date());
    window.gtag('config', GA, { anonymize_ip: true, allow_google_signals: false, allow_ad_personalization_signals: false, page_path: path,
      page_location: location.origin + path, page_referrer: '' });
    var script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA;
    document.head.appendChild(script);
  }
  function track(name) {
    if (!initialized || !permitted()) { if(initialized) disable(); return; }
    if(window[DISABLE])return;
    if (!/^(?:whatsapp_click|cta_click|order_start_click)$/.test(name)) return;
    try { window.gtag('event', name, { page_path: path }); } catch (_) { /* optional telemetry */ }
  }
  // Existing marketing scripts can call this safely, including before consent.
  window.AllBeeAnalytics = { track: track };
  function update(choice) {
    var wasEnabled = initialized;
    if (privacyBlocked()) { consent = 'no'; disable(); return; }
    consent = choice;
    try { localStorage.setItem(KEY, choice); } catch (_) { consent = 'no'; disable(); }
    var box = document.getElementById('allbee-analytics-choice');
    if (box) box.remove();
    ensureControl();
    var control = document.getElementById('allbee-analytics-manage');
    if(control){control.setAttribute('aria-expanded','false');if(control.focus)control.focus();}
    if (permitted()) {
      if(wasEnabled && window[DISABLE]) location.reload();
      else enable();
    } else {
      // The documented per-tag disable flag prevents vendor sends even
      // if the SDK is still resident. Reload only after a saved withdrawal.
      disable();
      try { if(wasEnabled && localStorage.getItem(KEY)==='no') location.reload(); } catch (_) {}
    }
  }
  function ensureStyles() {
    if (document.querySelector('link[data-allbee-analytics-css]')) return;
    var sheet = document.createElement('link');
    sheet.rel = 'stylesheet';
    sheet.href = '/assets/site-analytics.css';
    sheet.setAttribute('data-allbee-analytics-css', '1');
    document.head.appendChild(sheet);
  }
  function prompt() {
    if (privacyBlocked() || document.getElementById('allbee-analytics-choice')) return;
    var control = document.getElementById('allbee-analytics-manage');
    if(control)control.setAttribute('aria-expanded','true');
    var box = document.createElement('aside');
    box.id = 'allbee-analytics-choice';
    box.setAttribute('role', 'region');
    box.setAttribute('aria-label', 'Optional site analytics');
    var heading = document.createElement('strong');
    heading.textContent = 'Optional AllBee website analytics';
    box.appendChild(heading);
    var copy = document.createElement('p');
    copy.textContent = 'Allow optional public page visits and broad navigation actions through Google Analytics? Our own event collector excludes form values, searches, customer details and payment activity. Change your choice anytime from Privacy settings.';
    box.appendChild(copy);
    function button(label, value) {
      var btn = document.createElement('button');
      btn.type = 'button'; btn.textContent = label;
      btn.setAttribute('data-analytics-choice',value);
      btn.addEventListener('click', function () { update(value); });
      return btn;
    }
    box.appendChild(button('Allow analytics', 'yes'));
    box.appendChild(button('No thanks', 'no'));
    var close = document.createElement('button'); close.type='button'; close.textContent='Close';
    function dismiss(){box.remove();if(control){control.setAttribute('aria-expanded','false');if(control.focus)control.focus();}}
    close.addEventListener('click',dismiss);
    box.addEventListener('keydown',function(event){if(event.key==='Escape')dismiss();});
    box.appendChild(close);
    document.body.appendChild(box);
  }
  function ensureControl() {
    if (privacyBlocked() || document.getElementById('allbee-analytics-manage')) return;
    var control = document.createElement('button');
    control.id = 'allbee-analytics-manage'; control.type = 'button';
    control.textContent = 'Privacy settings';
    control.setAttribute('aria-expanded','false');
    control.setAttribute('aria-label', 'Change optional website analytics permission');
    control.addEventListener('click', prompt);
    document.body.appendChild(control);
  }
  function init() {
    if (dnt) return;
    ensureStyles();
    ensureControl();
    if (permitted()) enable();
    // No unsolicited analytics dialog.
    if(window.addEventListener){
      window.addEventListener('storage',function(event){if(event.key===KEY||event.key===null){if(!permitted()){consent='no';disable();}}});
      window.addEventListener('hashchange',function(){if(!permitted())disable();});
      window.addEventListener('popstate',function(){if(!permitted())disable();});
    }
    document.addEventListener('click', function (event) {
      if (!event.isTrusted || !permitted()) return;
      var el = event.target.closest && event.target.closest('a,button');
      if (!el || el.closest('form,#allbee-analytics-choice,#allbee-analytics-manage')) return;
      var href = (el.getAttribute('href') || '').trim();
      if (/^https:\/\/(?:api\.)?wa\.me\//.test(href)) track('whatsapp_click');
      else if (el.matches('[data-open-lead],.btn-primary,.nav-cta,.hero-cta')) track('cta_click');
      else if (/^\/order(?:\.html)?(?:$|[?#])/.test(href)) track('order_start_click');
    }, { passive: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
