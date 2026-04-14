import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, ArrowUpRight, AlertCircle, CheckCircle2, Clock, XCircle } from 'lucide-react';
import axios from 'axios';

export default function ClaimsPage() {
  const [claims, setClaims] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchClaims = async () => {
      try {
        const res = await axios.get('http://localhost:8080/api/v1/claims');
        setClaims(res.data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchClaims();
  }, []);

  const getStatusStyle = (status: string) => {
    switch (status.toUpperCase()) {
      case 'APPROVED': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      case 'DENIED': return 'text-red-400 bg-red-500/10 border-red-500/20';
      case 'IN_REVIEW': return 'text-orange-400 bg-orange-500/10 border-orange-500/20';
      default: return 'text-blue-400 bg-blue-500/10 border-blue-500/20';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status.toUpperCase()) {
      case 'APPROVED': return <CheckCircle2 className="w-4 h-4" />;
      case 'DENIED': return <XCircle className="w-4 h-4" />;
      case 'IN_REVIEW': return <Clock className="w-4 h-4" />;
      default: return <AlertCircle className="w-4 h-4" />;
    }
  };

  const filteredClaims = claims.filter(c => 
    c.claimNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div className="animate-pulse h-full w-full bg-white/5 rounded-3xl" />;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Claims <span className="text-gradient">Explorer</span></h1>
          <p className="text-gray-400">Search and manage transactional claims history.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search claim ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 w-64 transition-all"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 glass-panel rounded-xl text-sm font-medium hover:bg-white/10 transition-all border-white/10">
            <Filter className="w-4 h-4" />
            Filters
          </button>
        </div>
      </header>

      <div className="glass-panel rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/5 bg-white/5">
                <th className="px-6 py-4 text-sm font-semibold text-gray-400">Claim ID</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-400">Member ID</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-400">Date</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-400">Amount</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-400">Status</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-400">Risk Score</th>
                <th className="px-6 py-4 text-sm font-semibold text-gray-400 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filteredClaims.map((claim) => (
                <tr key={claim.id} className="group hover:bg-white/[0.02] transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-mono text-blue-400 text-sm">{claim.claimNumber}</span>
                  </td>
                  <td className="px-6 py-4 text-sm">{claim.memberId}</td>
                  <td className="px-6 py-4 text-sm text-gray-400">{claim.claimDate}</td>
                  <td className="px-6 py-4 font-semibold">${claim.totalBilledAmount.toFixed(2)}</td>
                  <td className="px-6 py-4">
                    <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${getStatusStyle(claim.status)}`}>
                      {getStatusIcon(claim.status)}
                      {claim.status}
                    </div>
                  </td>
                   <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                       <div className="w-24 h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full transition-all duration-1000 ${
                            claim.riskScore > 75 ? 'bg-red-500' : claim.riskScore > 40 ? 'bg-orange-500' : 'bg-blue-500'
                          }`}
                          style={{ width: `${claim.riskScore}%` }}
                        />
                      </div>
                      <span className="text-xs text-gray-500 font-medium">{claim.riskScore.toFixed(0)}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Link 
                      to={`/claims/${claim.id}`}
                      className="inline-flex items-center gap-1 text-sm font-medium text-gray-400 hover:text-white transition-colors"
                    >
                      Details
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredClaims.length === 0 && (
          <div className="p-12 text-center text-gray-500">
            No claims found matching your search.
          </div>
        )}
      </div>
    </div>
  );
}
