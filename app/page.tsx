import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

export default async function Home() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  return (
    <main style={{ padding: 20, maxWidth: 480, margin: '0 auto' }}>
      <h1 className="serif" style={{ fontSize: 28 }}>Cha-Bing</h1>
      <p className="muted">Welcome. December test run.</p>
      <div className="card">
        <p>Core screens (Home, Ledger, Bills, NW, Goals) will be ported here.</p>
        <p>Schema is ready. Import your JSON backup via the migration script once Supabase is running.</p>
      </div>
    </main>
  );
}
