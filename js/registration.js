(() => {
  const form = document.querySelector('#registration-form-fields');
  const frame = document.querySelector('.registration-submit-frame');
  const status = document.querySelector('#form-status');
  const submitButton = form?.querySelector('.form-submit');

  if (!form || !frame || !status || !submitButton) return;

  // Keep the custom status message while preserving native validation when JS is unavailable.
  form.noValidate = true;

  let hasSubmitted = false;

  form.addEventListener('submit', (event) => {
    form.classList.add('was-validated');

    if (!form.checkValidity()) {
      event.preventDefault();
      status.classList.add('is-error');
      status.textContent = 'Please complete the highlighted fields before submitting.';
      form.querySelector(':invalid')?.focus();
      return;
    }

    hasSubmitted = true;
    submitButton.disabled = true;
    status.classList.remove('is-error');
    status.textContent = 'Sending your registration…';
  });

  frame.addEventListener('load', () => {
    if (!hasSubmitted) return;
    status.textContent = 'Thanks — your registration has been sent. We’ll be in touch soon.';
    submitButton.disabled = false;
    form.reset();
    form.classList.remove('was-validated');
    hasSubmitted = false;
  });

  form.addEventListener('input', () => {
    if (status.classList.contains('is-error')) {
      status.classList.remove('is-error');
      status.textContent = '';
    }
  });
})();
