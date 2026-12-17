(() => {
  // Enable separately after completing the Batch 15 checks in README.md.
  const analyticsReady = false;
  const newsletterReady = false;
  const id = 'G-LCQLFZWYWK';
  const key = 'rbt-cookie-choice-v1';
  const lifetime = 183 * 86400000;
  const disableKey = 'ga-disable-' + id;
  const adsDenied = {ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied'};
  let started = false;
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

  function showSettings(trigger) {
    opener = trigger;
    panel.hidden = false;
    document.body.classList.add('cookie-panel-open');
    const choice = readChoice()?.value;
    status.textContent = choice ? 'Current choice: ' + (choice === 'accept' ? 'Accept' : 'Decline') + '.' : 'No choice saved.';
    if (!analyticsReady) status.textContent += ' Analytics collection is currently off.';
    if (trigger) panel.querySelector('h2').focus();
  }

  function hideSettings() {
    panel.hidden = true;
    document.body.classList.remove('cookie-panel-open');
    if (opener) opener.focus();
    else if (panel.contains(document.activeElement)) document.querySelector('.skip')?.focus();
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
    if (event.key === 'Escape') hideSettings();
  });
  panel.querySelectorAll('[data-choice]').forEach(button => {
    button.addEventListener('click', () => {
      try {
        localStorage.setItem(key, JSON.stringify({value: button.dataset.choice, savedAt: Date.now()}));
      } catch {
        clearAnalytics();
        if (started) location.reload();
        status.textContent = 'This browser could not save a preference. Analytics is off.';
        return;
      }
      hideSettings();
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

  const newsletter = document.querySelector('[data-newsletter]');
  if (newsletterReady && newsletter) {
    newsletter.hidden = false;
    const template = newsletter.querySelector('template');
    newsletter.querySelector('[data-load-newsletter]').addEventListener('click', () => {
      const embed = template.content.querySelector('script');
      const script = document.createElement('script');
      script.async = true;
      script.dataset.uid = embed.dataset.uid;
      script.src = embed.getAttribute('src');
      script.addEventListener('error', () => {
        newsletter.querySelector('[data-newsletter-status]').textContent =
          'The signup form could not load. Please refresh the page to try again.';
      });
      newsletter.querySelector('[data-newsletter-intro]').hidden = true;
      template.replaceWith(script);
    }, {once: true});
  }
})();
