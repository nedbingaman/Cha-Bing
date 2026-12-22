'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';

export default function Add() {
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [kind, setKind] = useState('expense');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const cents = Math.round(parseFloat(amount) * 100);
    const { error } = await supabase.from('transactions').insert({
      id: 'tx_' + Date.now(),
      date,
      description,
      amount: cents,
      kind,
    });
    setLoading(false);
    if (!error) router.push('/ledger');
    else alert(error.message);
  }

  return (
    <main style={{ padding: 20, maxWidth: 480, margin: '0 auto' }}>
      <h1 className="serif" style={{ fontSize: 24 }}>Add transaction</h1>
      <form onSubmit={submit} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 16 }}>
        <input type="date" value={date} onChange={e => setDate(e.target.value)} required style={{ padding: 12, borderRadius: 12, border: '1px solid var(--line)' }} />
        <input placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} style={{ padding: 12, borderRadius: 12, border: '1px solid var(--line)' }} />
        <input type="number" step="0.01" placeholder="Amount" value={amount} onChange={e => setAmount(e.target.value)} required style={{ padding: 12, borderRadius: 12, border: '1px solid var(--line)' }} />
        <select value={kind} onChange={e => setKind(e.target.value)} style={{ padding: 12, borderRadius: 12, border: '1px solid var(--line)' }}>
          <option value="expense">Expense</option>
          <option value="income">Income</option>
          <option value="transfer">Transfer</option>
        </select>
        <button type="submit" className="btn" disabled={loading}>{loading ? '…' : 'Save'}</button>
      </form>
    </main>
  );
}
