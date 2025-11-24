import React from 'react';
import { AppView } from '../types';
import { LayoutDashboard, FolderOpen, Settings, LogOut, User } from 'lucide-react';

interface SidebarProps {
  currentView: AppView;
  setCurrentView: (view: AppView) => void;
  user: any;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView, user, onLogout }) => {
  const menuItems = [
    { id: AppView.DASHBOARD, label: 'Dashboard', icon: LayoutDashboard },
    { id: AppView.FILES, label: 'My Files', icon: FolderOpen },
    { id: AppView.SETTINGS, label: 'Settings', icon: Settings },
  ];

  return (
    <div className="w-full md:w-20 lg:w-64 flex-shrink-0 flex flex-col items-center py-8 z-50">
      {/* Logo Area */}
      <div className="mb-12 flex flex-col items-center">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/30 mb-2">
          <div className="w-6 h-6 border-2 border-white rounded-lg rotate-45" />
        </div>
        <span className="hidden lg:block text-xs tracking-[0.2em] font-bold text-white/60 uppercase mt-2">GlassFlow</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 flex flex-col gap-6 w-full px-4">
        {menuItems.map((item) => {
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              className={`group flex items-center gap-4 p-3 rounded-2xl transition-all duration-300 ${
                isActive 
                  ? 'bg-white/20 text-white shadow-[0_0_20px_rgba(255,255,255,0.2)]' 
                  : 'text-white/40 hover:text-white hover:bg-white/5'
              }`}
            >
              <item.icon size={24} className={`transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
              <span className="hidden lg:block font-medium tracking-wide">{item.label}</span>
              {isActive && (
                <div className="hidden lg:block ml-auto w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_10px_#60A5FA]" />
              )}
            </button>
          );
        })}
      </nav>

      {/* User / Logout */}
      <div className="mt-auto px-4 w-full">
         <div className="hidden lg:flex items-center gap-3 mb-4 p-3 rounded-2xl bg-white/5 border border-white/5">
             <div className="w-8 h-8 rounded-full bg-gradient-to-r from-pink-500 to-orange-400 flex items-center justify-center text-xs font-bold">
                 {user?.displayName ? user.displayName[0] : <User size={14} />}
             </div>
             <div className="flex-1 min-w-0">
                 <p className="text-sm font-medium truncate text-white/90">{user?.displayName || 'Guest'}</p>
                 <p className="text-xs text-white/40 truncate">{user?.email || 'demo@glassflow.app'}</p>
             </div>
         </div>

        <button 
          onClick={onLogout}
          className="w-full flex items-center justify-center lg:justify-start gap-4 p-3 rounded-2xl text-red-300/60 hover:text-red-300 hover:bg-red-500/10 transition-all"
        >
          <LogOut size={24} />
          <span className="hidden lg:block font-medium">Disconnect</span>
        </button>
      </div>
    </div>
  );
};