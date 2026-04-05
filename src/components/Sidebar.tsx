import React from 'react';
import { 
  CheckCircle2, 
  Calendar as CalendarIcon, 
  HelpCircle, 
  Settings
} from 'lucide-react';

export default function Sidebar() {
  return (
    <aside className="hidden md:flex h-screen w-64 fixed left-0 top-0 bg-surface-container-low dark:bg-slate-900 flex-col p-4 space-y-2 z-50 shadow-sm border-r border-outline-variant/10">
      <div className="mb-8 px-2 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl primary-gradient flex items-center justify-center text-white shadow-lg">
          <CalendarIcon size={20} />
        </div>
        <div>
          <h1 className="text-2xl font-black tracking-tight text-primary-container font-headline">The Flow</h1>
          <p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">Personal Workspace</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 mt-4">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all bg-surface-container-lowest dark:bg-slate-800 text-primary-container font-semibold shadow-sm">
          <CheckCircle2 size={20} fill="currentColor" />
          <span className="text-sm font-medium">My Tasks</span>
        </button>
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
