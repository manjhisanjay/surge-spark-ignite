import React, { useState } from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function AdminUserTable({ users }) {
  const [sortKey, setSortKey] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');
  const [search, setSearch] = useState('');

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortOrder('asc');
    }
  };

  const filtered = users.filter(u =>
    u.fullName.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  const sorted = [...filtered].sort((a, b) => {
    const valA = a[sortKey];
    const valB = b[sortKey];
    if (sortOrder === 'asc') return valA > valB ? 1 : -1;
    return valA < valB ? 1 : -1;
  });

  const badgeColor = (status) => {
    if (status === 'active') return 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30';
    if (status === 'inactive') return 'bg-amber-500/20 text-amber-300 border border-amber-500/30';
    return 'bg-red-500/20 text-red-300 border border-red-500/30';
  };

  return (
    <div className="w-full bg-[#050506] text-white font-['Inter']">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <h2 className="text-2xl md:text-3xl font-semibold">Users Overview</h2>
          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="Search by name or email"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-2xl placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#5E6AD2]"
            />
            <Icon name="Search" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-white/5 shadow-[0_8px_32px_rgba(0,0,0,0.4)] backdrop-blur-lg">
          <table className="min-w-full text-sm">
            <thead className="border-b border-white/10">
              <tr>
                {[
                  { key: 'fullName', label: 'Name' },
                  { key: 'email', label: 'Email' },
                  { key: 'status', label: 'Status' },
                  { key: 'subscription', label: 'Plan' },
                  { key: 'createdAt', label: 'Joined' }
                ].map(col => (
                  <th
                    key={col.key}
                    onClick={() => handleSort(col.key)}
                    className="px-4 py-3 text-left font-medium text-white/60 cursor-pointer select-none hover:text-white transition-colors duration-300"
                  >
                    <div className="flex items-center gap-2">
                      {col.label}
                      {sortKey === col.key && (
                        <Icon name={sortOrder === 'asc' ? 'ChevronUp' : 'ChevronDown'} className="w-4 h-4" />
                      )}
                    </div>
                  </th>
                ))}
                <th className="px-4 py-3 text-right font-medium text-white/60">Actions</th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((user) => (
                <tr key={user.id} className="border-b border-white/10 hover:bg-white/5 transition-colors duration-300">
                  <td className="px-4 py-4 flex items-center gap-3">
                    <img
                      src={user.avatar}
                      alt={user.fullName}
                      className="w-10 h-10 rounded-full object-cover border border-white/20"
                      onError={(e) => { e.target.src = 'https://placehold.co/40x40/e2e8f0/64748b?text=U'; }}
                    />
                    <div>
                      <div className="font-medium">{user.fullName}</div>
                      <div className="text-white/50 text-xs">ID: {user.id.slice(0, 8)}</div>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-white/80">{user.email}</td>
                  <td className="px-4 py-4">
                    <span className={`px-2 py-1 text-xs rounded-full ${badgeColor(user.status)}`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-white/80">{user.subscription}</td>
                  <td className="px-4 py-4 text-white/60">{new Date(user.createdAt).toLocaleDateString()}</td>
                  <td className="px-4 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 rounded-lg bg-white/10 hover:bg-white/20 hover:scale-105 active:scale-95 transition-all duration-300">
                        <Icon name="Edit3" className="w-4 h-4" />
                      </button>
                      <button className="p-2 rounded-lg bg-white/10 hover:bg-white/20 hover:scale-105 active:scale-95 transition-all duration-300">
                        <Icon name="Trash2" className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 flex items-center justify-between text-white/60 text-sm">
          <div>Showing {sorted.length} of {users.length} users</div>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">Prev</button>
            <span className="px-3 py-1 rounded-lg bg-[#5E6AD2] text-white">1</span>
            <button className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}