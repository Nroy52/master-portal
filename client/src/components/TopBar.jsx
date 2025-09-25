import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Plus, Bell, Settings } from 'lucide-react';

export default function TopBar({ context = 'Personal', setContext = () => {} }) {
  const loc = useLocation();

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b">
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center gap-2">

        {/* Brand */}
        <Link to="/" className="mr-2">
          <div className="leading-tight">
            <div className="font-semibold">Jai Reddy</div>
            <div className="text-xs text-slate-500 -mt-1">Portal</div>
          </div>
        </Link>

        {/* Context selector */}
        <select
          className="h-9 rounded-xl border px-3 text-sm"
          value={context}
          onChange={(e) => setContext(e.target.value)}
        >
          <option>Personal</option>
          <option>Business</option>
          <option>Trust</option>
        </select>

        {/* Primary nav */}
        <nav className="flex items-center gap-2 ml-2">
          <Link
            to="/contacts"  /* ✅ matches route */
            className={`btn btn-outline ${loc.pathname.startsWith('/contacts') ? 'ring-1 ring-slate-300' : ''}`}
            title="Contacts"
          >
            Contacts
          </Link>
          <Link
            to="/vault"
            className={`btn btn-outline ${loc.pathname.startsWith('/vault') && !loc.pathname.endsWith('/review') ? 'ring-1 ring-slate-300' : ''}`}
            title="Vault"
          >
            Vault
          </Link>
          <Link
            to="/vault/review"
            className={`btn btn-outline ${loc.pathname.endsWith('/review') ? 'ring-1 ring-slate-300' : ''}`}
            title="Review"
          >
            Review
          </Link>
        </nav>

        {/* Search */}
        <div className="relative ml-3 hidden md:block">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            placeholder="Search…"
            className="w-72 h-9 pl-9 pr-3 rounded-xl border"
          />
        </div>

        {/* Right controls */}
        <div className="ml-auto flex items-center gap-2">
          <button className="btn btn-outline" title="Quick add">
            <Plus className="w-4 h-4" />
            <span className="ml-1">Quick add</span>
          </button>
          <button className="btn btn-ghost" title="Notifications">
            <Bell className="w-5 h-5" />
          </button>
          <Link to="#" className="btn btn-outline" title="Settings">
            <Settings className="w-4 h-4" />
            <span className="ml-1">Settings</span>
          </Link>
          <div className="flex items-center gap-2 pl-2">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500" />
            <div className="leading-none">
              <div className="text-sm font-medium">Jai Reddy</div>
              <div className="text-[11px] text-slate-500">Owner</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
