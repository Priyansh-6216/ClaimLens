import { useEffect, useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { DollarSign, FileText, AlertTriangle, Clock } from 'lucide-react';
import axios from 'axios';

export default function DashboardPage() {
  const [summary, setSummary] = useState<any>(null);
  const [trends, setTrends] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [sumRes, trendsRes] = await Promise.all([
          axios.get('http://localhost:8080/api/v1/dashboard/summary'),
          axios.get('http://localhost:8080/api/v1/dashboard/monthly-trends')
        ]);
        setSummary(sumRes.data);
        setTrends(trendsRes.data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="animate-pulse h-full w-full bg-white/5 rounded-3xl" />;

  const formatCurrency = (val: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="mb-8">
        <h1 className="text-3xl font-bold mb-2 text-white">Platform <span className="text-gradient">Overview</span></h1>
        <p className="text-gray-400">Welcome back. Here's what's happening with claims operations today.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-panel p-6 rounded-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-bl-full -mr-16 -mt-16 transition-all group-hover:scale-110" />
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-blue-500/20 rounded-xl">
              <FileText className="w-6 h-6 text-blue-400" />
            </div>
            <h3 className="text-gray-400 font-medium">Total Claims</h3>
          </div>
          <p className="text-3xl font-bold">{summary?.totalClaims.toLocaleString()}</p>
        </div>

        <div className="glass-panel p-6 rounded-2xl border-emerald-500/20 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-bl-full -mr-16 -mt-16 transition-all group-hover:scale-110" />
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-emerald-500/20 rounded-xl">
              <DollarSign className="w-6 h-6 text-emerald-400" />
            </div>
            <h3 className="text-gray-400 font-medium">Paid Amount</h3>
          </div>
          <p className="text-3xl font-bold">{formatCurrency(summary?.totalPaidAmount)}</p>
        </div>

        <div className="glass-panel p-6 rounded-2xl border-red-500/20 relative overflow-hidden group">
           <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 rounded-bl-full -mr-16 -mt-16 transition-all group-hover:scale-110" />
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-red-500/20 rounded-xl">
              <AlertTriangle className="w-6 h-6 text-red-400" />
            </div>
            <h3 className="text-gray-400 font-medium">Denied Claims</h3>
          </div>
          <p className="text-3xl font-bold">{summary?.deniedClaims.toLocaleString()}</p>
        </div>

        <div className="glass-panel p-6 rounded-2xl border-orange-500/20 relative overflow-hidden group">
           <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-bl-full -mr-16 -mt-16 transition-all group-hover:scale-110" />
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-orange-500/20 rounded-xl">
              <Clock className="w-6 h-6 text-orange-400" />
            </div>
            <h3 className="text-gray-400 font-medium">Turnaround Time</h3>
          </div>
          <p className="text-3xl font-bold">{summary?.avgTurnaroundDays} <span className="text-lg font-normal text-gray-500">days</span></p>
        </div>
      </div>

      <div className="glass-panel p-6 rounded-2xl h-[400px]">
        <h3 className="text-xl font-bold mb-6">Approval vs Denial Trends</h3>
        <ResponsiveContainer width="100%" height="85%">
          <AreaChart data={trends} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorApproved" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorDenied" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="month" stroke="#4b5563" />
            <YAxis stroke="#4b5563" />
            <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#030712', borderColor: '#1f2937', borderRadius: '12px' }}
              itemStyle={{ color: '#fff' }}
            />
            <Area type="monotone" dataKey="approved" stroke="#3b82f6" fillOpacity={1} fill="url(#colorApproved)" />
            <Area type="monotone" dataKey="denied" stroke="#ef4444" fillOpacity={1} fill="url(#colorDenied)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
