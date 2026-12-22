// One-time migration script.
// Usage (after npm install):
//   SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... node scripts/migrate.js path/to/cha-bing-2026-12-21.json
//
// Get the service role key from Supabase → Project Settings → API (secret key).
// Never expose it in the browser or commit it.

const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error('Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY');
  process.exit(1);
}

const supabase = createClient(url, key);
const file = process.argv[2];
if (!file) {
  console.error('Pass path to JSON backup');
  process.exit(1);
}

const data = JSON.parse(fs.readFileSync(file, 'utf8'));

async function upsert(table, rows) {
  if (!rows || rows.length === 0) return;
  const { error } = await supabase.from(table).upsert(rows, { onConflict: 'id' });
  if (error) console.error(table, error.message);
  else console.log(table, rows.length);
}

(async () => {
  await upsert('category_groups', data.category_groups);
  await upsert('categories', data.categories);
  await upsert('account_types', data.account_types);
  await upsert('accounts', data.accounts);
  await upsert('recurring', data.recurring);
  await upsert('goals', data.goals);
  await upsert('balances', data.balances);
  // transactions can be large; batch if needed
  if (data.transactions) {
    for (let i = 0; i < data.transactions.length; i += 100) {
      await upsert('transactions', data.transactions.slice(i, i + 100));
    }
  }
  if (data.closed_periods) {
    await upsert('closed_periods', data.closed_periods.map(p => ({ period: p })));
  }
  console.log('Migration complete');
})();
