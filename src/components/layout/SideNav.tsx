import React from 'react';
import { ActivityNav, NavigationTab } from '../../types';
import {
  Files,
  Search,
  Workflow,
  Bot,
  Settings,
  User,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';

interface SideNavProps {
  activeNav: ActivityNav;
  onNavChange: (nav: ActivityNav) => void;
  onTabChange?: (tab: NavigationTab) => void;
  agentCount?: number;
  onOpenSettings: () => void;
  onOpenAccount: () => void;
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
}

export const SideNav: React.FC<SideNavProps> = ({
  activeNav,
  onNavChange,
  agentCount = 4,
  onOpenSettings,
  onOpenAccount,
  isSidebarOpen,
  onToggleSidebar,
}) => {
  const handleItemClick = (nav: ActivityNav) => {
    if (activeNav === nav && isSidebarOpen) {
      onToggleSidebar();
    } else {
      onNavChange(nav);
    }
  };

  const navItems = [
    {
      id: 'files' as ActivityNav,
      icon: Files,
      label: 'Workspace Explorer',
      shortcut: '⌘1',
    },
    {
      id: 'search' as ActivityNav,
      icon: Search,
      label: 'Global Workspace Search',
      shortcut: '⌘F',
    },
    {
      id: 'plan' as ActivityNav,
      icon: Workflow,
      label: 'Pipeline Stages',
      shortcut: '⌘2',
    },
    {
      id: 'agents' as ActivityNav,
      icon: Bot,
      label: 'Multi-Agent Swarm',
      badge: agentCount,
      shortcut: '⌘3',
    },
  ];

  return (
    <nav className="w-12 border-r border-white/[0.08] bg-[#0a0a0d] flex flex-col items-center py-2.5 justify-between flex-shrink-0 z-20 select-none">
      {/* Primary Top Activities */}
      <div className="flex flex-col items-center gap-1.5 w-full">
        {navItems.map((item) => {
          const isActive = activeNav === item.id && isSidebarOpen;
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              onClick={() => handleItemClick(item.id)}
              className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors duration-150 relative group cursor-pointer ${
                isActive
                  ? 'text-white bg-white/[0.1]'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.05]'
              }`}
              title={item.label}
              aria-label={item.label}
            >
              <Icon
                size={16}
                strokeWidth={isActive ? 2 : 1.8}
                className={`transition-transform duration-150 ${
                  isActive ? 'scale-105 text-white' : 'group-hover:scale-105'
                }`}
              />

              {item.badge !== undefined && item.badge > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#00f2ff] text-[#042f2e] text-[9px] font-mono font-bold px-1 rounded-full min-w-[14px] h-[14px] flex items-center justify-center shadow-md border border-[#0a0a0d]">
                  {item.badge}
                </span>
              )}

              {/* Tooltip */}
              <div className="absolute left-full ml-3 px-2.5 py-1 bg-[#181822] text-zinc-200 text-[11px] font-medium rounded-lg shadow-2xl border border-white/[0.1] opacity-0 group-hover:opacity-100 whitespace-nowrap z-50 pointer-events-none transition-all duration-150 transform group-hover:translate-x-0 -translate-x-1 flex items-center gap-2">
                <span>{item.label}</span>
                {item.shortcut && (
                  <kbd className="text-[9px] font-mono text-zinc-400 bg-white/[0.06] px-1 py-0.2 rounded border border-white/[0.08]">
                    {item.shortcut}
                  </kbd>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Bottom Activities */}
      <div className="flex flex-col items-center gap-1.5 w-full pt-2 border-t border-white/[0.06]">
        {/* Toggle Sidebar Collapse */}
        <button
          onClick={onToggleSidebar}
          className="w-9 h-9 text-zinc-400 hover:text-cyan-300 hover:bg-white/[0.05] rounded-xl flex items-center justify-center transition-all relative group cursor-pointer"
          title={isSidebarOpen ? 'Collapse Sidebar (⌘B)' : 'Expand Sidebar (⌘B)'}
          aria-label="Toggle Sidebar"
        >
          {isSidebarOpen ? (
            <PanelLeftClose size={15} strokeWidth={1.8} />
          ) : (
            <PanelLeftOpen size={15} strokeWidth={1.8} />
          )}
          <span className="absolute left-full ml-3 px-2.5 py-1 bg-[#181822] text-zinc-200 text-[11px] font-medium rounded-lg shadow-2xl border border-white/[0.1] opacity-0 group-hover:opacity-100 whitespace-nowrap z-50 pointer-events-none transition-all duration-150 transform group-hover:translate-x-0 -translate-x-1">
            {isSidebarOpen ? 'Collapse Sidebar (⌘B)' : 'Expand Sidebar (⌘B)'}
          </span>
        </button>

        {/* Settings */}
        <button
          onClick={onOpenSettings}
          className="w-9 h-9 text-zinc-400 hover:text-[#00f2ff] hover:bg-white/[0.05] rounded-xl flex items-center justify-center transition-all relative group cursor-pointer"
          title="IDE Settings (⌘,)"
          aria-label="Settings"
        >
          <Settings size={15} strokeWidth={1.8} />
          <span className="absolute left-full ml-3 px-2.5 py-1 bg-[#181822] text-zinc-200 text-[11px] font-medium rounded-lg shadow-2xl border border-white/[0.1] opacity-0 group-hover:opacity-100 whitespace-nowrap z-50 pointer-events-none transition-all duration-150 transform group-hover:translate-x-0 -translate-x-1">
            Settings (⌘,)
          </span>
        </button>

        {/* Account Profile */}
        <button
          onClick={onOpenAccount}
          className="w-9 h-9 text-zinc-400 hover:text-purple-300 hover:bg-white/[0.05] rounded-xl flex items-center justify-center transition-all relative group cursor-pointer"
          title="Developer Profile & Quotas"
          aria-label="Developer Profile"
        >
          <User size={15} strokeWidth={1.8} />
          <span className="absolute left-full ml-3 px-2.5 py-1 bg-[#181822] text-zinc-200 text-[11px] font-medium rounded-lg shadow-2xl border border-white/[0.1] opacity-0 group-hover:opacity-100 whitespace-nowrap z-50 pointer-events-none transition-all duration-150 transform group-hover:translate-x-0 -translate-x-1">
            Developer Account
          </span>
        </button>
      </div>
    </nav>
  );
};
