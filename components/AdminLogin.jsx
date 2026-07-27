'use client';
import { useState } from 'react';
import { createSupabaseBrowserClient } from '@/lib/supabase/client';

export default function AdminLogin({ locale }) {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  async function submit(e) {
    e.preventDefault(); setLoading(true); setError('');
    const supabase = createSupabaseBrowserClient();
    if (!supabase) { setError('Supabase environment variables are missing.'); setLoading(false); return; }
    const fd = new FormData(e.currentTarget);
    const { error } = await supabase.auth.signInWithPassword({ email: fd.get('email'), password: fd.get('password') });
    if (error) { setError(error.message); setLoading(false); return; }
    window.location.href = `/${locale}/admin`;
  }
  return <form onSubmit={submit} className="adminLoginForm">
    <input type="email" name="email" placeholder="Admin email" required />
    <input type="password" name="password" placeholder="Password" required minLength="6" />
    <button className="button primary" disabled={loading}>{loading ? 'Signing in…' : 'Sign in'}</button>
    {error && <p className="error">{error}</p>}
  </form>;
}
