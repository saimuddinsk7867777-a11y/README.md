import React from 'react';
import { Users, UserCheck, AlertCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', users: 400 },
  { name: 'Tue', users: 300 },
  { name: 'Wed', users: 600 },
  { name: 'Thu', users: 800 },
  { name: 'Fri', users: 500 },
  { name: 'Sat', users: 900 },
  { name: 'Sun', users: 700 },
];

export const Dashboard = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          label="Total Users" 
          value="12,345" 
          icon={<Users className="text-blue-600" />} 
          trend="+12% this week"
        />
        <StatCard 
          label="Active Now" 
          value="1,203" 
          icon={<UserCheck className="text-green-600" />} 
          trend="+5% from yesterday"
        />
        <StatCard 
          label="Pending Reports" 
          value="45" 
          icon={<AlertCircle className="text-orange-600" />} 
          trend="Requires attention"
          alert
        />
      </div>

      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <h2 className="text-lg font-semibold mb-4">New Signups</h2>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="users" fill="#e11d48" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ label, value, icon, trend, alert = false }: { label: string; value: string; icon: React.ReactNode; trend: string; alert?: boolean }) => (
  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-start justify-between">
    <div>
      <p className="text-slate-500 text-sm font-medium">{label}</p>
      <h3 className="text-3xl font-bold mt-2 text-slate-900">{value}</h3>
      <p className={`text-sm mt-2 ${alert ? 'text-orange-600 font-medium' : 'text-green-600'}`}>
        {trend}
      </p>
    </div>
    <div className="p-3 bg-slate-50 rounded-lg">
      {icon}
    </div>
  </div>
);
