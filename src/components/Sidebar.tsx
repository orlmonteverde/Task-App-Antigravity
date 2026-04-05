import React from 'react';
import { 
  LayoutDashboard, 
  CheckCircle2, 
  Calendar as CalendarIcon, 
  FolderOpen, 
  Archive, 
  HelpCircle, 
  Settings,
  Plus
} from 'lucide-react';
import { cn } from '../lib/utils';

interface SidebarProps {
  activeView: string;
  onViewChange: (view: string) => void;
}

export default function Sidebar({ activeView, onViewChange }: SidebarProps) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'tasks', label: 'My Tasks', icon: CheckCircle2 },
    { id: 'calendar', label: 'Calendar', icon: CalendarIcon },
    { id: 'projects', label: 'Projects', icon: FolderOpen },
    { id: 'archive', label: 'Archive', icon: Archive },
  ];

  return (
    <aside className="hidden md:flex h-screen w-64 fixed left-0 top-0 bg-surface-container-low dark:bg-slate-900 flex-col p-4 space-y-2 z-50">
      <div className="mb-8 px-2 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl primary-gradient flex items-center justify-center text-white shadow-lg">
          <CalendarIcon size={20} />
        </div>
        <div>
          <h1 className="text-2xl font-black tracking-tight text-primary-container font-headline">The Flow</h1>
          <p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">Personal Workspace</p>
        </div>
      </div>

      <button className="w-full py-3 mb-6 primary-gradient text-white rounded-lg font-semibold flex items-center justify-center gap-2 shadow-md hover:brightness-110 transition-all active:translate-x-1 duration-200">
        <Plus size={18} />
        New Task
      </button>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all active:translate-x-1 duration-200",
              activeView === item.id 
                ? "bg-surface-container-lowest dark:bg-slate-800 text-primary-container font-semibold shadow-sm" 
                : "text-on-surface-variant hover:bg-surface-container-high dark:hover:bg-slate-800"
            )}
          >
            <item.icon size={20} fill={activeView === item.id ? "currentColor" : "none"} />
            <span className="text-sm font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="pt-4 mt-4 border-t border-outline-variant/20 flex flex-col space-y-1">
        <button className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container-high dark:hover:bg-slate-800 rounded-lg transition-all">
          <HelpCircle size={20} />
          <span className="text-sm font-medium">Help</span>
        </button>
        <button className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container-high dark:hover:bg-slate-800 rounded-lg transition-all">
          <Settings size={20} />
          <span className="text-sm font-medium">Settings</span>
        </button>
      </div>
    </aside>
  );
}
