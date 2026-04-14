import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { Activity, LayoutDashboard, FileText, History, LogOut } from 'lucide-react';

export default function MainLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/login');
  };

  const navItemClass = ({ isActive }: { isActive: boolean }) => 
    `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
      isActive 
      ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.15)]' 
      : 'text-gray-400 hover:text-white hover:bg-white/5'
    }`;

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#030712]">
      {/* Sidebar - Glassmorphic Sidebar */}
      <aside className="w-64 glass-panel border-r border-white/5 flex flex-col justify-between hidden md:flex shrink-0">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-10">
            <div className="bg-blue-500/20 p-2 rounded-lg border border-blue-500/30">
              <Activity className="w-6 h-6 text-blue-400" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-white">Claim<span className="text-blue-400">Lens</span></h1>
          </div>

          <nav className="flex flex-col gap-2">
            <NavLink to="/dashboard" className={navItemClass}>
              <LayoutDashboard className="w-5 h-5" />
              <span className="font-medium">Overview</span>
            </NavLink>
            <NavLink to="/claims" className={navItemClass}>
              <FileText className="w-5 h-5" />
              <span className="font-medium">Claims Hub</span>
            </NavLink>
            <NavLink to="/audit" className={navItemClass}>
              <History className="w-5 h-5" />
              <span className="font-medium">Audit Time-Travel</span>
            </NavLink>
          </nav>
        </div>

        <div className="p-6">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 text-gray-400 hover:text-red-400 w-full px-4 py-3 rounded-xl hover:bg-red-500/10 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Sign out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-transparent pointer-events-none" />
        <div className="flex-1 overflow-y-auto p-8 relative z-10 w-full">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
