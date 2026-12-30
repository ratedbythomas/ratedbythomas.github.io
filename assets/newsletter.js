(() => {
  const section = document.querySelector('[data-newsletter]');
  if (!section) return;
  const status = section.querySelector('[data-newsletter-status]');
  const embed = section.querySelector('script[data-uid="e23b220add"]');
  let completed = false;

  function prepareForm() {
    const form = section.querySelector('form[data-uid="e23b220add"]');
    if (!form) return;
    completed = true;
    status.textContent = '';
    const heading = form.querySelector('.formkit-header h2');
    if (heading?.textContent === 'Another Round?' && !heading.querySelector('.star')) {
      const questionMark = document.createElement('span');
      questionMark.className = 'star';
      questionMark.textContent = '?';
      heading.replaceChildren(document.createTextNode('Another Round'), questionMark);
    }
    const smallPrint = form.querySelector('.formkit-guarantee p');
    const copy = "I won't spam you, pinky promise. Unsubscribe at any time.";
    if (smallPrint && smallPrint.textContent !== copy) smallPrint.textContent = copy;
    const input = form.querySelector('input[type="email"]');
    if (input) input.autocomplete = 'email';
    const errors = form.querySelector('[data-element="errors"]');
    if (errors) errors.setAttribute('aria-live', 'polite');
    const success = form.querySelector('.formkit-alert-success');
    if (success) success.setAttribute('role', 'status');
  }

  new MutationObserver(prepareForm).observe(section, {childList: true, subtree: true});
  prepareForm();
  embed?.addEventListener('error', () => {
    status.textContent = 'The signup form could not load. Please refresh the page to try again.';
  });
  setTimeout(() => {
    if (!completed) {
      status.textContent = 'The signup form has not appeared. Your browser may be blocking Kit. Please refresh to try again.';
    }
  }, 15000);
})();
