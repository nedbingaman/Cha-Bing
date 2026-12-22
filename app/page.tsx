import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { BottomNav } from '@/components/BottomNav';

export default async function Home() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const { data: txns } = await supabase
    .from('transactions')
    .select('amount, kind, date')
    .gte('date', '2026-12-01')
    .lte('date', '2026-12-31');

  const spent = (txns || []).filter(t => t.kind === 'expense').reduce((s, t) => s + t.amount, 0);
  const income = (txns || []).filter(t => t.kind === 'income').reduce((s, t) => s + t.amount, 0);

  return (
    <>
      <main style={{ padding: 20, maxWidth: 480, margin: '0 auto', paddingBottom: 80 }}>
        <h1 className="serif" style={{ fontSize: 28, marginBottom: 4 }}>Cha-Bing</h1>
        <p className="muted" style={{ marginTop: 0 }}>December 2026</p>
        <div className="card" style={{ marginTop: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div><div className="muted">Spent</div><div style={{ fontSize: 20 }}>${(spent / 100).toFixed(2)}</div></div>
            <div><div className="muted">Income</div><div style={{ fontSize: 20 }}>${(income / 100).toFixed(2)}</div></div>
          </div>
        </div>
        <p style={{ marginTop: 24 }} className="muted">Add transactions from the Ledger tab. Bills and Goals are ready once data is imported.</p>
      </main>
      <BottomNav />
    </>
  );
}
