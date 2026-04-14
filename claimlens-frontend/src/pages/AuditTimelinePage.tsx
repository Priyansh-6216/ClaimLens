import { useState } from 'react';
import { History, Search, User, Clock, ChevronRight, Filter } from 'lucide-react';

// Mock audit data based on our schema
const MOCK_AUDIT_LOGS = [
  { id: 1, entity: 'claims', entityId: 'CLM1002', action: 'UPDATE', field: 'status', oldVal: 'RECEIVED', newVal: 'DENIED', user: 'system_auto_svc', date: '2024-03-06 14:22:01' },
  { id: 2, entity: 'claims', entityId: 'CLM1001', action: 'UPDATE', field: 'status', oldVal: 'IN_REVIEW', newVal: 'APPROVED', user: 'analyst@claimlens.com', date: '2024-03-05 09:15:33' },
  { id: 3, entity: 'claims', entityId: 'CLM1001', action: 'UPDATE', field: 'total_allowed_amount', oldVal: '0.00', newVal: '1500.00', user: 'analyst@claimlens.com', date: '2024-03-05 09:14:12' },
  { id: 4, entity: 'claims', entityId: 'CLM1001', action: 'INSERT', field: 'header', oldVal: null, newVal: 'CREATED', user: 'provider_portal_api', date: '2024-03-01 10:00:00' },
];

export default function AuditTimelinePage() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Audit <span className="text-gradient-warm">Time-Traveler</span></h1>
          <p className="text-gray-400">Chronological history of all system state changes and manual overrides.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search entity ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/50 w-64 transition-all"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 glass-panel rounded-xl text-sm font-medium hover:bg-white/10 transition-all border-white/10">
            <Filter className="w-4 h-4" />
            All Entities
          </button>
        </div>
      </header>

      <div className="relative">
        {/* Timeline Vertical Line */}
        <div className="absolute left-[39px] top-6 bottom-6 w-0.5 bg-gradient-to-b from-orange-500/50 via-blue-500/30 to-transparent hidden md:block" />

        <div className="space-y-12">
            {MOCK_AUDIT_LOGS.map((log) => (
                <div key={log.id} className="relative md:pl-20 group transition-all">
                    {/* Timeline Node */}
                    <div className="absolute left-[31px] top-2 w-4 h-4 rounded-full bg-[#030712] border-2 border-orange-500 shadow-[0_0_15px_rgba(249,115,22,0.5)] z-10 hidden md:block group-hover:scale-125 transition-transform" />
                    
                    <div className="glass-panel p-6 rounded-3xl relative overflow-hidden group-hover:bg-white/[0.07] transition-all border-white/5 group-hover:border-orange-500/20">
                        <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-orange-500/20 rounded-xl">
                                    <History className="w-5 h-5 text-orange-400" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg text-white">Record Modified: <span className="font-mono text-orange-400 text-sm">{log.entityId}</span></h3>
                                    <div className="flex items-center gap-2 text-xs text-gray-500 mt-1 font-medium">
                                        <Clock className="w-3 h-3" />
                                        {log.date}
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-2xl border border-white/5 h-fit">
                                <User className="w-3 h-3 text-gray-400" />
                                <span className="text-xs font-semibold text-gray-300">{log.user}</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                            <div className="space-y-1">
                                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Field Attribute</p>
                                <p className="font-mono text-sm uppercase text-blue-400">{log.field.replace('_', ' ')}</p>
                            </div>

                            <div className="md:col-span-2 flex items-center justify-between bg-black/20 p-4 rounded-2xl border border-white/5">
                                <div className="flex-1 text-center">
                                    <p className="text-[10px] font-bold text-gray-600 uppercase mb-1">Before</p>
                                    <div className="px-2 py-1 rounded bg-red-500/10 text-red-500 border border-red-500/20 text-xs font-mono inline-block">
                                        {log.oldVal === null ? 'NULL' : log.oldVal}
                                    </div>
                                </div>
                                <ChevronRight className="w-5 h-5 text-gray-600 shrink-0" />
                                <div className="flex-1 text-center">
                                    <p className="text-[10px] font-bold text-gray-600 uppercase mb-1">After</p>
                                    <div className="px-2 py-1 rounded bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-xs font-mono inline-block">
                                        {log.newVal}
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div className="mt-6 pt-6 border-t border-white/5 flex items-center justify-between">
                            <span className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">Action Segment: {log.action}</span>
                            <button className="text-xs font-bold text-gray-500 hover:text-white transition-colors">Revert Changes (Preview Only)</button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
}
