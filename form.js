// Contact form. It says "sent" only when the form service confirms that it received the enquiry.
{
  const form = document.getElementById('enquiry');
  const status = document.getElementById('status');
  const button = form.querySelector('button');
  const sendTo = form.dataset.sendTo.trim();
  const required = [...form.querySelectorAll('[required]')];

  if (sendTo) document.getElementById('draft-note').remove();

  function check(field) {
    const ok = field.value.trim() !== '' && field.validity.valid;
    field.setAttribute('aria-invalid', String(!ok));
    field.closest('.field').querySelector('.error').hidden = ok;
    return ok;
  }

  for (const field of required) {
    field.addEventListener('input', () => {
      if (field.getAttribute('aria-invalid') === 'true') check(field);
    });
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    status.textContent = '';
    const wrong = required.filter((field) => !check(field));
    if (wrong.length) { wrong[0].focus(); return; }

    if (!sendTo) {
      status.textContent = form.dataset.unconnected;
      return;
    }

    button.disabled = true;
    try {
      const reply = await fetch(sendTo, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });
      if (!reply.ok) throw new Error(reply.status);
      form.reset();
      status.textContent = form.dataset.sent;
    } catch {
      status.textContent = form.dataset.failed;
    }
    button.disabled = false;
  });
}
