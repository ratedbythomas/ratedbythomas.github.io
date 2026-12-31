(() => {
  // Analytics loads only after a valid, saved acceptance.
  const analyticsReady = true;
  const id = 'G-LCQLFZWYWK';
  const key = 'rbt-cookie-choice-v1';
  const lifetime = 183 * 86400000;
  const disableKey = 'ga-disable-' + id;
  const adsDenied = {ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied'};
  let started = false;
  let tagState = 'off';
  let expiryTimer;

  document.querySelectorAll('[data-contact]').forEach(link => {
    link.href = 'mailto:travelwiththomasyt@gmail.com';
  });

  function readChoice() {
    try {
      const choice = JSON.parse(localStorage.getItem(key));
      const now = Date.now();
      if (choice && ['accept', 'decline'].includes(choice.value) &&
          Number.isFinite(choice.savedAt) && choice.savedAt <= now && now - choice.savedAt < lifetime) {
        return choice;
      }
    } catch {
      // An unreadable preference leaves analytics disabled.
    }
    return null;
  }

  function clearAnalytics() {
    window[disableKey] = true;
    for (const entry of document.cookie.split(';')) {
      const name = entry.split('=')[0].trim();
      if (name !== '_ga' && !name.startsWith('_ga_')) continue;
      for (const domain of ['', '; Domain=' + location.hostname, '; Domain=ratedbythomas.com']) {
        document.cookie = name + '=; Max-Age=0; Path=/' + domain;
      }
    }
  }

  function enableAnalytics() {
    if (!analyticsReady || started || readChoice()?.value !== 'accept') return;
    // Only canonical site pages are measured. Never use the raw query or fragment.
    const canonical = document.querySelector('link[rel="canonical"]')?.href;
    if (!canonical) return;
    started = true;
    tagState = 'loading';
    window[disableKey] = false;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    let referrer = '';
    try { referrer = new URL(document.referrer).origin; } catch {}
    gtag('consent', 'default', {...adsDenied, analytics_storage: 'denied'});
    gtag('consent', 'update', {...adsDenied, analytics_storage: 'granted'});
    gtag('js', new Date());
    gtag('config', id, {
      page_location: canonical,
      page_referrer: referrer,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      redact_email: true
    });
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    tag.addEventListener('load', () => { tagState = 'loaded'; updateStatus(); });
    tag.addEventListener('error', () => { tagState = 'blocked'; updateStatus(); });
    document.head.append(tag);
  }

  const panel = document.createElement('section');
  panel.className = 'cookie-panel';
  panel.hidden = true;
  panel.setAttribute('aria-labelledby', 'cookie-heading');
  panel.innerHTML = `
    <div>
      <h2 id="cookie-heading" tabindex="-1">A quick word on cookies.</h2>
      <p>I use optional analytics cookies to understand how people use Rated By Thomas and improve the website. You can accept or decline them. <a href="/privacy.html">Privacy Policy</a></p>
      <p data-cookie-status aria-live="polite"></p>
    </div>
    <div class="cookie-actions">
      <button type="button" data-choice="decline">Decline</button>
      <button type="button" data-choice="accept">Accept</button>
      <button type="button" data-cookie-close>Close</button>
    </div>`;
  document.body.append(panel);
  const status = panel.querySelector('[data-cookie-status]');
  const close = panel.querySelector('[data-cookie-close]');
  let opener;

  function updateStatus() {
    const choice = readChoice()?.value;
    status.textContent = choice ? 'Current choice: ' + (choice === 'accept' ? 'Accept' : 'Decline') + '.' : 'No choice saved.';
    if (choice !== 'accept') status.textContent += ' Analytics collection is off.';
    else if (tagState === 'loading') status.textContent += ' Google Analytics is loading.';
    else if (tagState === 'loaded') status.textContent += ' Google Analytics tag loaded.';
    else if (tagState === 'blocked') status.textContent += ' Google Analytics could not load. Your browser or network may be blocking it.';
    else status.textContent += ' Analytics collection is off.';
  }

  function showSettings(trigger) {
    opener = trigger;
    panel.hidden = false;
    document.body.classList.add('cookie-panel-open');
    updateStatus();
    if (trigger) panel.querySelector('h2').focus();
  }

  function hideSettings(event) {
    const focusedControl = document.activeElement;
    const focusWasInPanel = panel.contains(focusedControl);
    const usedKeyboard = event?.type === 'keydown' || event?.detail === 0;

    panel.hidden = true;
    document.body.classList.remove('cookie-panel-open');
    if (!focusWasInPanel) return;

    if (usedKeyboard) {
      const destination = opener?.isConnected ? opener : document.querySelector('main');
      if (!destination) return;
      if (!opener) destination.setAttribute('tabindex', '-1');
      destination.focus({preventScroll: true});
    } else {
      focusedControl.blur();
    }
  }

  function applyChoice() {
    clearTimeout(expiryTimer);
    const record = readChoice();
    if (record?.value === 'accept') {
      enableAnalytics();
    } else {
      clearAnalytics();
      if (started) {
        location.reload();
        return;
      }
    }
    updateStatus();
    if (record) {
      expiryTimer = setTimeout(applyChoice, Math.min(2147483647, record.savedAt + lifetime - Date.now() + 10));
    } else {
      showSettings();
    }
  }

  document.querySelectorAll('[data-cookie-settings]').forEach(button => {
    button.addEventListener('click', () => showSettings(button));
  });
  close.addEventListener('click', hideSettings);
  panel.addEventListener('keydown', event => {
    if (event.key === 'Escape') hideSettings(event);
  });
  panel.querySelectorAll('[data-choice]').forEach(button => {
    button.addEventListener('click', event => {
      try {
        localStorage.setItem(key, JSON.stringify({value: button.dataset.choice, savedAt: Date.now()}));
      } catch {
        clearAnalytics();
        if (started) location.reload();
        status.textContent = 'This browser could not save a preference. Analytics is off.';
        return;
      }
      hideSettings(event);
      applyChoice();
    });
  });
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) applyChoice();
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) applyChoice();
  });
  applyChoice();

  // Kit reports a completed form submission before double-opt-in confirmation.
  // Never inspect its event detail, which can contain subscriber information.
  document.addEventListener('ckjs:submission:complete', event => {
    const form = event.target.closest?.('form[data-uid="e23b220add"]');
    if (!form || !analyticsReady || !started || readChoice()?.value !== 'accept') return;
    function gtag() { window.dataLayer.push(arguments); }
    gtag('event', 'newsletter_signup', {
      form_id: '10344809',
      subscription_status: 'pending_confirmation'
    });
  });
})();
