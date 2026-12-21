// This browser key can only insert messages. The table has no public read policy.
export const delivery = String.raw`
  document.addEventListener('submit', async event => {
    const form = event.target;
    if (form.id !== 'letter') return;
    event.preventDefault();
    const submit = form.querySelector('button');
    if (submit.disabled) return;
    const message = byId('message').value.trim();
    const reply = byId('reply').value.trim();
    const status = byId('delivery-status');
    if (!message || (reply && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(reply))) {
      status.textContent = !message ? 'Write a message first.' : 'Check your email address or leave it blank.';
      byId(!message ? 'message' : 'reply').focus();
      return;
    }

    submit.disabled = true;
    byId('message').readOnly = byId('reply').readOnly = true;
    status.textContent = 'Sending…';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch('https://vfcrvahyohlrouzoncum.supabase.co/rest/v1/messages', {
        method: 'POST',
        headers: {
          apikey: 'sb_publishable_ODZip0loNDWaAxKaJUbt-A_369laTCo',
          'Content-Type': 'application/json',
          Prefer: 'return=minimal'
        },
        body: JSON.stringify({message, reply_email: reply || null}),
        signal: controller.signal
      });
      if (response.status !== 201) {
        status.textContent = response.status === 429 ? 'Please try again in a minute.' : 'Couldn’t send. Try again or use Mail.';
        return;
      }
      const post = form.closest('.post');
      const receipt = post.querySelector('.received');
      post.style.setProperty('--sheet-height', form.offsetHeight + 'px');
      form.inert = true;
      post.classList.add('sent');
      status.textContent = 'Message sent.';
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      setTimeout(() => {
        form.reset();
        post.classList.add('delivered');
        receipt.hidden = false;
        byId('again').focus({preventScroll:true});
      }, reduced ? 0 : 2850);
    } catch {
      status.textContent = 'Couldn’t confirm delivery. Your text is still here. Check your connection or use Mail.';
    } finally {
      clearTimeout(timeout);
      if (!form.inert) submit.disabled = false;
      byId('message').readOnly = byId('reply').readOnly = false;
    }
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('#again')) return;
    const form = byId('letter');
    const post = form.closest('.post');
    post.classList.remove('sent','delivered');
    post.querySelector('.received').hidden = true;
    byId('delivery-status').textContent = '';
    form.inert = false;
    form.querySelector('button').disabled = false;
    byId('message').focus();
  });
`;
