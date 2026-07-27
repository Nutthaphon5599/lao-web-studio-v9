'use client';

import { useState } from 'react';

export default function QuoteForm({ t, locale }) {
  const [state, setState] = useState({ status: 'idle', message: '' });

  async function submit(event) {
    event.preventDefault();
    setState({ status: 'loading', message: '' });
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    try {
      const response = await fetch('/api/quotations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, locale })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Unable to send request');
      form.reset();
      setState({ status: 'success', message: t.sent });
    } catch (error) {
      setState({ status: 'error', message: error.message });
    }
  }

  return <form className="quoteForm" onSubmit={submit}>
    <input name="website" tabIndex="-1" autoComplete="off" className="honeypot" aria-hidden="true" />
    <input name="name" placeholder={t.name} required maxLength="120" />
    <input name="business" placeholder={t.business} required maxLength="160" />
    <input type="email" name="email" placeholder="Email" required maxLength="200" />
    <input name="phone" placeholder="WhatsApp / Phone" required maxLength="50" />
    <select name="service" defaultValue="" required><option value="" disabled>{t.service}</option>{t.serviceOptions.map(v=><option key={v} value={v}>{v}</option>)}</select>
    <select name="budget" defaultValue="" required><option value="" disabled>{t.budget}</option>{t.budgetOptions.map(v=><option key={v} value={v}>{v}</option>)}</select>
    <textarea name="details" placeholder={t.details} required maxLength="3000" />
    <button className="button primary" type="submit" disabled={state.status === 'loading'}>{state.status === 'loading' ? 'Sending…' : t.send}</button>
    {state.status === 'success' && <p className="success">{state.message}</p>}
    {state.status === 'error' && <p className="error">{state.message}</p>}
  </form>;
}
