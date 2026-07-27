'use client';

import { useState } from 'react';

export default function QuoteForm({ t }) {
  const [sent, setSent] = useState(false);
  function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      t.formIntro,
      `${t.name}: ${data.get('name')}`,
      `${t.business}: ${data.get('business')}`,
      `${t.service}: ${data.get('service')}`,
      `${t.budget}: ${data.get('budget')}`,
      `${t.details}: ${data.get('details')}`
    ].join('\n');
    window.open(`https://wa.me/8562052811825?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    setSent(true);
  }
  return <form className="quoteForm" onSubmit={submit}>
    <input name="name" placeholder={t.name} required />
    <input name="business" placeholder={t.business} required />
    <select name="service" defaultValue="" required><option value="" disabled>{t.service}</option>{t.serviceOptions.map(v=><option key={v}>{v}</option>)}</select>
    <select name="budget" defaultValue="" required><option value="" disabled>{t.budget}</option>{t.budgetOptions.map(v=><option key={v}>{v}</option>)}</select>
    <textarea name="details" placeholder={t.details} required />
    <button className="button primary" type="submit">{t.send}</button>
    {sent && <p className="success">{t.sent}</p>}
  </form>;
}
