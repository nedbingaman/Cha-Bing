import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { BottomNav } from '@/components/BottomNav';

export default async function Goals() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const { data: goals } = await supabase.from('goals').select('*').order('priority_rank');

  return (
    <>
      <main style={{ padding: 20, maxWidth: 480, margin: '0 auto', paddingBottom: 80 }}>
        <h1 className="serif" style={{ fontSize: 24 }}>Goals</h1>
        <div style={{ marginTop: 16 }}>
          {(goals || []).map(g => (
            <div key={g.id} className="card" style={{ marginBottom: 8, padding: 12 }}>
              <div>{g.name}</div>
              <div className="muted" style={{ fontSize: 13 }}>{g.kind} · target ${(g.target || 0) / 100}</div>
            </div>
          ))}
          {(!goals || goals.length === 0) && <p className="muted">No goals yet. Import your backup to load them.</p>}
        </div>
      </main>
      <BottomNav />
    </>
  );
}
