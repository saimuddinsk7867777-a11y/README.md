import React from 'react';
import { Search, MoreVertical, Ban, Trash2 } from 'lucide-react';

const users = [
  { id: 1, name: 'Alice Johnson', age: 24, gender: 'Female', location: 'New York', status: 'Active', joined: '2 days ago' },
  { id: 2, name: 'Bob Smith', age: 29, gender: 'Male', location: 'Los Angeles', status: 'Active', joined: '1 week ago' },
  { id: 3, name: 'Charlie Brown', age: 32, gender: 'Male', location: 'Chicago', status: 'Reported', joined: '3 days ago' },
  { id: 4, name: 'Diana Prince', age: 27, gender: 'Female', location: 'Miami', status: 'Banned', joined: '1 month ago' },
  { id: 5, name: 'Evan Wright', age: 25, gender: 'Male', location: 'Seattle', status: 'Active', joined: '5 hours ago' },
];

export const UsersPage = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">User Management</h1>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Search users..." 
            className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          />
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 font-semibold text-slate-600">Name</th>
              <th className="px-6 py-4 font-semibold text-slate-600">Details</th>
              <th className="px-6 py-4 font-semibold text-slate-600">Location</th>
              <th className="px-6 py-4 font-semibold text-slate-600">Status</th>
              <th className="px-6 py-4 font-semibold text-slate-600">Joined</th>
              <th className="px-6 py-4 font-semibold text-slate-600 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-500">
                      {user.name[0]}
                    </div>
                    <div>
                      <div className="font-medium text-slate-900">{user.name}</div>
                      <div className="text-sm text-slate-500">ID: #{user.id}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-slate-600">
                  {user.age} • {user.gender}
                </td>
                <td className="px-6 py-4 text-slate-600">
                  {user.location}
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                    user.status === 'Active' ? 'bg-green-50 text-green-700 border-green-200' :
                    user.status === 'Reported' ? 'bg-orange-50 text-orange-700 border-orange-200' :
                    'bg-red-50 text-red-700 border-red-200'
                  }`}>
                    {user.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-slate-500 text-sm">
                  {user.joined}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="p-2 hover:bg-red-50 text-slate-400 hover:text-red-600 rounded-lg transition-colors" title="Ban User">
                      <Ban size={18} />
                    </button>
                    <button className="p-2 hover:bg-red-50 text-slate-400 hover:text-red-600 rounded-lg transition-colors" title="Delete Account">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
