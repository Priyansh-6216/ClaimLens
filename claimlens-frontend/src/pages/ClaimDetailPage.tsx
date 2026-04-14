import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, BrainCircuit, ShieldCheck, Clock, User, Building2, CreditCard, AlertCircle } from 'lucide-react';
import axios from 'axios';

export default function ClaimDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [claim, setClaim] = useState<any>(null);
  const [insight, setInsight] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [claimRes, insightRes] = await Promise.all([
          axios.get(`http://localhost:8080/api/v1/claims/${id}`),
          axios.get(`http://localhost:8080/api/v1/claims/${id}/ai-insight`)
        ]);
        setClaim(claimRes.data);
        setInsight(insightRes.data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  if (loading) return <div className="animate-pulse h-full w-full bg-white/5 rounded-3xl" />;
  if (!claim) return <div className="text-gray-500">Claim not found.</div>;

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <button 
        onClick={() => navigate('/claims')}
        className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group mb-4"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Back to Explorer
      </button>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="text-sm font-semibold uppercase tracking-wider text-blue-400">Claim Detailed File</span>
            <div className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                claim.status === 'APPROVED' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-red-500/10 text-red-500 border-red-500/20'
            }`}>
              {claim.status}
            </div>
          </div>
          <h1 className="text-4xl font-bold font-mono tracking-tight">{claim.claimNumber}</h1>
        </div>
        
        <div className="flex gap-4">
           <button className="px-6 py-2 rounded-xl bg-white/5 border border-white/10 text-sm font-semibold hover:bg-white/10 transition-all">
            Download PDF
          </button>
          <button className="px-6 py-2 rounded-xl bg-blue-600 border border-blue-500 text-sm font-semibold hover:bg-blue-500 shadow-[0_0_20px_rgba(37,99,235,0.3)] transition-all">
            Update Status
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Data Grid */}
        <div className="lg:col-span-2 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-panel p-6 rounded-2xl space-y-4">
              <div className="flex items-center gap-2 text-gray-400 mb-2">
                <User className="w-4 h-4" />
                <h3 className="text-xs font-bold uppercase tracking-widest text-blue-400/80">Member Info</h3>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-mono">ID Reference</p>
                <p className="text-lg font-medium">M00{claim.memberId}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                    <p className="text-xs text-gray-500 uppercase font-mono">First Name</p>
                    <p className="font-medium text-white/90">John</p>
                </div>
                <div>
                     <p className="text-xs text-gray-500 uppercase font-mono">Last Name</p>
                    <p className="font-medium text-white/90">Doe</p>
                </div>
              </div>
            </div>

            <div className="glass-panel p-6 rounded-2xl space-y-4">
              <div className="flex items-center gap-2 text-gray-400 mb-2">
                <Building2 className="w-4 h-4" />
                <h3 className="text-xs font-bold uppercase tracking-widest text-blue-400/80">Provider Details</h3>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-mono">ID Reference</p>
                <p className="text-lg font-medium">PR00{claim.provider_id || claim.providerId}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-mono">Organization Name</p>
                <p className="font-medium text-white/90">City Medical Center</p>
              </div>
            </div>

            <div className="glass-panel p-6 rounded-2xl space-y-4">
              <div className="flex items-center gap-2 text-gray-400 mb-2">
                <CreditCard className="w-4 h-4" />
                <h3 className="text-xs font-bold uppercase tracking-widest text-blue-400/80">Financial Summary</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                    <p className="text-xs text-gray-500 uppercase font-mono">Billed Amt</p>
                    <p className="text-xl font-bold text-white">${claim.totalBilledAmount.toFixed(2)}</p>
                </div>
                <div>
                    <p className="text-xs text-gray-500 uppercase font-mono">Paid Amt</p>
                    <p className="text-xl font-bold text-emerald-400">${(claim.totalPaidAmount || 0).toFixed(2)}</p>
                </div>
              </div>
            </div>

            <div className="glass-panel p-6 rounded-2xl space-y-4">
              <div className="flex items-center gap-2 text-gray-400 mb-2">
                <Clock className="w-4 h-4" />
                <h3 className="text-xs font-bold uppercase tracking-widest text-blue-400/80">Timeline</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                    <p className="text-xs text-gray-500 uppercase font-mono">Claim Date</p>
                    <p className="font-medium">{claim.claimDate}</p>
                </div>
                <div>
                    <p className="text-xs text-gray-500 uppercase font-mono">Received</p>
                    <p className="font-medium">{claim.receivedDate}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-panel rounded-2xl overflow-hidden">
             <div className="bg-white/5 px-6 py-3 border-b border-white/5">
                <h3 className="text-sm font-bold uppercase tracking-widest text-blue-400">Claim Line Items</h3>
             </div>
             <div className="p-0">
                <table className="w-full text-left">
                    <thead className="bg-white/5">
                        <tr>
                            <th className="px-6 py-3 text-[10px] font-bold text-gray-500 uppercase">LN</th>
                            <th className="px-6 py-3 text-[10px] font-bold text-gray-500 uppercase">Service Code</th>
                            <th className="px-6 py-3 text-[10px] font-bold text-gray-500 uppercase">Amt Billed</th>
                            <th className="px-6 py-3 text-[10px] font-bold text-gray-500 uppercase">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        <tr className="bg-blue-500/[0.02]">
                            <td className="px-6 py-4 text-sm font-mono text-gray-500">01</td>
                            <td className="px-6 py-4 text-sm font-medium">99214 - Office Visit</td>
                            <td className="px-6 py-4 text-sm font-bold">${claim.totalBilledAmount.toFixed(2)}</td>
                            <td className="px-6 py-4">
                                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 uppercase tracking-tighter">Verified</span>
                            </td>
                        </tr>
                    </tbody>
                </table>
             </div>
          </div>
        </div>

        {/* Right Column: AI Insight (X-FACTOR) */}
        <div className="space-y-6">
          <div className="glass-panel p-6 rounded-2xl border-blue-500/30 relative overflow-hidden group shadow-[0_0_50px_rgba(59,130,246,0.1)]">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-[50px] -mr-16 -mt-16 group-hover:bg-blue-500/20 transition-all duration-700" />
            
            <div className="flex items-center gap-3 mb-6 relative z-10">
              <div className="p-2 bg-blue-500 rounded-lg shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                <BrainCircuit className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-bold text-lg">AI <span className="text-blue-400">Lens</span> Insight</h3>
            </div>

            <div className="space-y-4 relative z-10">
              <div className="p-4 bg-white/5 rounded-xl border border-white/10 italic text-sm text-gray-300 leading-relaxed">
                "{insight?.insight || 'No automated analysis available for this claim record.'}"
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                    <p className="text-[10px] uppercase font-bold text-gray-500 mb-1">Confidence</p>
                    <p className="text-lg font-bold text-blue-400">{insight?.confidenceScore || 0}%</p>
                </div>
                <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                    <p className="text-[10px] uppercase font-bold text-gray-500 mb-1">Claim Status</p>
                    <p className="text-lg font-bold text-emerald-400 uppercase tracking-tight">{insight?.suggestedAction || claim.status}</p>
                </div>
              </div>

              <div className="pt-4 flex items-center gap-2 text-[10px] text-gray-500 uppercase tracking-widest font-bold border-t border-white/5 mt-4">
                <ShieldCheck className="w-3 h-3 text-blue-500" />
                ML Policy Engine v4.2.1-stable
              </div>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl space-y-4 h-fit">
            <div className="flex items-center gap-2 text-gray-400 mb-2">
              <AlertCircle className="w-4 h-4" />
              <h3 className="text-xs font-bold uppercase tracking-widest text-red-400">Risk Assessment</h3>
            </div>
            <div className="space-y-4">
                <div className="flex justify-between items-end">
                    <span className="text-sm text-gray-400">Calculated Risk</span>
                    <span className={`text-2xl font-black ${claim.riskScore > 75 ? 'text-red-500' : 'text-blue-500'}`}>{claim.riskScore.toFixed(0)}%</span>
                </div>
                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                    <div 
                        className={`h-full rounded-full transition-all duration-1000 ${claim.riskScore > 75 ? 'bg-red-500' : 'bg-blue-500'}`} 
                        style={{ width: `${claim.riskScore}%` }}
                    />
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">
                    Flagged for manual review because {claim.riskScore > 50 ? 'patterns match high-denial probability' : 'this record falls into standard processing tiers'}.
                </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
