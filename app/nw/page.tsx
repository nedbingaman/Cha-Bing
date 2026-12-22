import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { BottomNav } from '@/components/BottomNav';

export default async function NW() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const { data: accounts } = await supabase.from('accounts').select('id, name').eq('archived', false);
  const { data: balances } = await supabase.from('balances').select('account_id, amount, period').order('period', { ascending: false });

  return (
    <>
      <main style={{ padding: 20, maxWidth: 480, margin: '0 auto', paddingBottom: 80 }}>
        <h1 className="serif" style={{ fontSize: 24 }}>Net Worth</h1>
        <p className="muted">Account balances from imported snapshots.</p>
        <div style={{ marginTop: 16 }}>
          {(accounts || []).map(a => {
            const latest = (balances || []).find(b => b.account_id === a.id);
            return (
              <div key={a.id} className="card" style={{ marginBottom: 8, padding: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <div>{a.name}</div>
                  <div>{latest ? `$${(latest.amount / 100).toFixed(2)}` : '—'}</div>
                </div>
              </div>
            );
          })}
          {(!accounts || accounts.length === 0) && <p className="muted">No accounts yet. Import your backup.</p>}
        </div>
      </main>
      <BottomNav />
    </>
  );
}
