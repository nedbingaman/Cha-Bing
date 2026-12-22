import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { BottomNav } from '@/components/BottomNav';

export default async function Bills() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const { data: recurring } = await supabase
    .from('recurring')
    .select('id, name, amount, frequency, kind, "group"')
    .eq('active', true)
    .order('name');

  return (
    <>
      <main style={{ padding: 20, maxWidth: 480, margin: '0 auto', paddingBottom: 80 }}>
        <h1 className="serif" style={{ fontSize: 24 }}>Bills & Recurring</h1>
        <div style={{ marginTop: 16 }}>
          {(recurring || []).map(r => (
            <div key={r.id} className="card" style={{ marginBottom: 8, padding: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <div>
                  <div>{r.name}</div>
                  <div className="muted" style={{ fontSize: 13 }}>{r.frequency}{r.group ? ` · ${r.group}` : ''}</div>
                </div>
                <div>${(r.amount / 100).toFixed(2)}</div>
              </div>
            </div>
          ))}
          {(!recurring || recurring.length === 0) && <p className="muted">No recurring items yet. Import your backup to load them.</p>}
        </div>
      </main>
      <BottomNav />
    </>
  );
}
