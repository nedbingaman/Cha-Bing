import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { BottomNav } from '@/components/BottomNav';
import Link from 'next/link';

export default async function Ledger() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const { data: txns } = await supabase
    .from('transactions')
    .select('id, date, description, amount, kind, category_id')
    .order('date', { ascending: false })
    .limit(100);

  return (
    <>
      <main style={{ padding: 20, maxWidth: 480, margin: '0 auto', paddingBottom: 80 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 className="serif" style={{ fontSize: 24 }}>Ledger</h1>
          <Link href="/add" className="btn" style={{ textDecoration: 'none', padding: '8px 14px' }}>+ Add</Link>
        </div>
        <div style={{ marginTop: 16 }}>
          {(txns || []).map(t => (
            <div key={t.id} className="card" style={{ marginBottom: 8, padding: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <div>
                  <div>{t.description || '(no description)'}</div>
                  <div className="muted" style={{ fontSize: 13 }}>{t.date} · {t.kind}</div>
                </div>
                <div style={{ color: t.kind === 'expense' ? 'var(--danger)' : 'var(--accent)' }}>
                  {t.kind === 'expense' ? '-' : ''}${(t.amount / 100).toFixed(2)}
                </div>
              </div>
            </div>
          ))}
          {(!txns || txns.length === 0) && <p className="muted">No transactions yet. Add one or import your backup.</p>}
        </div>
      </main>
      <BottomNav />
    </>
  );
}
