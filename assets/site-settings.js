(() => {
  const contactEmail = 'travelwiththomasyt@gmail.com';
  const measurementId = 'G-LCQLFZWYWK';
  let analyticsStarted = false;

  document.querySelectorAll('[data-contact]').forEach((link) => {
    link.href = `mailto:${contactEmail}`;
  });

  function enableAnalytics() {
    if (analyticsStarted) return;
    analyticsStarted = true;

    window.dataLayer = window.dataLayer || [];
    function gtag() {
      window.dataLayer.push(arguments);
    }
    gtag('js', new Date());
    gtag('config', measurementId, {
      // The site has real page navigation. Each document starts one page view.
      page_location: location.origin + location.pathname,
      page_referrer: document.referrer.split(/[?#]/, 1)[0],
      redact_email: true
    });

    const tag = document.createElement('script');
    tag.async = true;
    tag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    document.head.append(tag);
  }

  function enableNewsletter() {
    const section = document.querySelector('[data-newsletter]');
    const template = document.querySelector('#newsletter-embed');
    if (!section || !template) return;

    const embed = template.content.querySelector('script');
    const script = document.createElement('script');
    script.async = true;
    script.dataset.uid = embed.dataset.uid;
    script.src = embed.getAttribute('src');
    section.hidden = false;
    template.replaceWith(script);
  }

  // Batch 15 owns activation. This script makes no third-party requests by itself.
  window.ratedByThomasIntegrations = Object.freeze({ enableAnalytics, enableNewsletter });
})();
