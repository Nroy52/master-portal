import React from 'react';
import TopBar from '../components/TopBar.jsx';

export default function Network() {
  const [context, setContext] = React.useState('Business');

  // Dummy contacts (no external imports required)
  const [contacts] = React.useState([
    {
      id: 'c1',
      name: 'Aisha Khan',
      email: 'aisha@northcap.co',
      phone: '+44 7700 900001',
      company: 'NorthCap',
      role: 'Partner',
      geo: 'London',
      tiers: 'inner',
      types: ['investor', 'advisor'],
      trust: 82, influence: 88, loyalty: 79, mutual: 84
    },
    {
      id: 'c2',
      name: 'Carlos Mendes',
      email: 'carlos@flowops.io',
      phone: '+1 415 555 0198',
      company: 'FlowOps',
      role: 'COO',
      geo: 'San Francisco',
      tiers: 'professional',
      types: ['partner'],
      trust: 70, influence: 65, loyalty: 72, mutual: 68
    },
    {
      id: 'c3',
      name: 'Hannah Lee',
      email: 'hannah@nhs.org',
      phone: '+44 20 0000 0000',
      company: 'NHS',
      role: 'Procurement',
      geo: 'Manchester',
      tiers: 'professional',
      types: ['client', 'regulator'],
      trust: 63, influence: 60, loyalty: 61, mutual: 58
    },
    {
      id: 'c4',
      name: 'Priya Patel',
      email: 'priya@seedfund.vc',
      phone: '+44 7700 900002',
      company: 'SeedFund',
      role: 'Analyst',
      geo: 'London',
      tiers: 'extended',
      types: ['investor'],
      trust: 55, influence: 50, loyalty: 52, mutual: 48
    }
  ]);

  const rsi = (c) => {
    const w = { trust: 0.35, influence: 0.35, loyalty: 0.2, mutual: 0.1 };
    const s = (c.trust||0)*w.trust + (c.influence||0)*w.influence + (c.loyalty||0)*w.loyalty + (c.mutual||0)*w.mutual;
    return Math.round(s);
  };

  const getRsiBadge = (score) => {
    if (score >= 80) return <div class="badge bg-emerald-100 text-emerald-800">Key</div>;
    if (score >= 60) return <div class="badge bg-amber-100 text-amber-800">Valued</div>;
    return <div class="badge">Standard</div>;
  }

  return (
    <div class="min-h-screen bg-slate-50">
      <TopBar context={context} setContext={setContext} />
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        <header class="pb-8">
          <h1 class="text-3xl font-bold leading-tight text-slate-900">Contacts</h1>
          <p class="mt-2 text-sm text-slate-600">Your professional network directory (demo data).</p>
        </header>

        <div class="bg-white shadow-lg rounded-2xl">
          <div class="overflow-x-auto">
            <table class="w-full text-sm text-left text-slate-500">
              <thead class="bg-slate-50 text-xs text-slate-700 uppercase">
                <tr>
                  <th scope="col" class="px-6 py-3">Name</th>
                  <th scope="col" class="px-6 py-.3">Company / Role</th>
                  <th scope="col" class="px-6 py-3">Contact</th>
                  <th scope="col" class="px-6 py-3">Location</th>
                  <th scope="col" class="px-6 py-3">Tier</th>
                  <th scope="col" class="px-6 py-3">Types</th>
                  <th scope="col" class="px-6 py-3 text-center">RSI</th>
                </tr>
              </thead>
              <tbody>
                {contacts.map((c, index) => (
                  <tr key={c.id} class="bg-white border-b hover:bg-slate-50">
                    <td class="px-6 py-4 font-medium text-slate-900 whitespace-nowrap">{c.name}</td>
                    <td class="px-6 py-4">
                      <div>{c.company}</div>
                      <div class="text-xs text-slate-500">{c.role}</div>
                    </td>
                    <td class="px-6 py-4">
                      <div>{c.email}</div>
                      <div class="text-xs text-slate-500">{c.phone}</div>
                    </td>
                    <td class="px-6 py-4">{c.geo}</td>
                    <td class="px-6 py-4 capitalize">{c.tiers}</td>
                    <td class="px-6 py-4">
                      <div class="flex flex-wrap gap-1">
                        {c.types.map(t => <span key={t} class="badge">{t}</span>)}
                      </div>
                    </td>
                    <td class="px-6 py-4 text-center">
                      <div class="flex items-center justify-center">
                        {getRsiBadge(rsi(c))}
                      </div>
                    </td>
                  </tr>
                ))}
                {!contacts.length && (
                  <tr>
                    <td colSpan="7" class="text-center text-slate-500 py-12">
                      No contacts found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}

