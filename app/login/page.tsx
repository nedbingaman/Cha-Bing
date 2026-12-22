'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const router = useRouter();
  const supabase = createClient();

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) setMessage(error.message);
    else {
      router.push('/');
      router.refresh();
    }
  }

  async function handleSignUp(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    const { error } = await supabase.auth.signUp({ email, password });
    setLoading(false);
    if (error) setMessage(error.message);
    else {
      router.push('/');
      router.refresh();
    }
  }

  return (
    <main style={{ padding: 20, maxWidth: 400, margin: '40px auto' }}>
      <h1 className="serif" style={{ fontSize: 24 }}>Who goes there?</h1>
      <form onSubmit={handleLogin} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ padding: 12, borderRadius: 12, border: '1px solid var(--line)', background: 'var(--surface)' }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ padding: 12, borderRadius: 12, border: '1px solid var(--line)', background: 'var(--surface)' }}
        />
        <button type="submit" className="btn" disabled={loading}>
          {loading ? '…' : 'Log in'}
        </button>
        <button type="button" onClick={handleSignUp} className="btn" style={{ background: 'var(--surface-2)', color: 'var(--ink)' }} disabled={loading}>
          Create account
        </button>
        {message && <p className="muted">{message}</p>}
      </form>
    </main>
  );
}
