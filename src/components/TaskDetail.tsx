import React from 'react';
import { 
  ArrowLeft, 
  Bolt, 
  Plus, 
  CheckCircle2, 
  Circle, 
  X, 
  Save, 
  Archive, 
  Trash2, 
  Calendar as CalendarIcon, 
  Clock, 
  Folder,
  Users
} from 'lucide-react';
import { cn } from '../lib/utils';

export default function TaskDetail() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12 lg:flex lg:gap-12">
      <div className="flex-1 space-y-10">
        <div className="space-y-2">
          <div className="flex items-center gap-3 text-on-tertiary-fixed-variant bg-tertiary-fixed px-3 py-1 rounded-full w-fit">
            <Bolt size={18} />
            <span className="text-[10px] font-semibold tracking-wide uppercase">HIGH PRIORITY</span>
          </div>
          <h2 className="text-5xl font-extrabold font-headline text-on-surface tracking-tight">Q4 Strategy Proposal</h2>
          <p className="text-on-surface-variant font-medium">Created on Oct 24 • Last updated 2 hours ago</p>
        </div>

        <div className="space-y-4">
          <h3 className="font-headline text-xl font-bold text-on-surface">Description</h3>
          <div className="bg-surface-container-lowest p-6 rounded-xl ghost-shadow border-l-4 border-primary">
            <p className="text-on-surface-variant leading-relaxed">
              Finalize the presentation for the board of directors regarding the Q4 expansion strategy. Focus on the APAC market entry and logistics infrastructure partners. Include the risk mitigation roadmap and projected ROI for the first 18 months.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-headline text-xl font-bold text-on-surface">Sub-tasks</h3>
            <button className="text-primary font-semibold flex items-center gap-1 hover:bg-primary-container/10 px-3 py-1 rounded-lg transition-colors">
              <Plus size={18} /> Add Task
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-surface-container-low p-5 rounded-xl flex items-center gap-4 hover:bg-surface-bright transition-all group">
              <CheckCircle2 className="text-primary cursor-pointer" size={20} />
              <span className="flex-1 font-medium text-on-surface-variant">Gather market research data</span>
              <X className="opacity-0 group-hover:opacity-100 text-outline cursor-pointer" size={16} />
            </div>
            <div className="bg-surface-container-low p-5 rounded-xl flex items-center gap-4 hover:bg-surface-bright transition-all group">
              <Circle className="text-outline cursor-pointer" size={20} />
              <span className="flex-1 font-medium text-on-surface">Draft financial projections</span>
              <X className="opacity-0 group-hover:opacity-100 text-outline cursor-pointer" size={16} />
            </div>
            <div className="bg-surface-container-low p-5 rounded-xl flex items-center gap-4 hover:bg-surface-bright transition-all group">
              <Circle className="text-outline cursor-pointer" size={20} />
              <span className="flex-1 font-medium text-on-surface">Review with legal team</span>
              <X className="opacity-0 group-hover:opacity-100 text-outline cursor-pointer" size={16} />
            </div>
            <div className="bg-surface-container-lowest border-2 border-dashed border-outline-variant p-5 rounded-xl flex items-center justify-center gap-2 text-outline hover:border-primary hover:text-primary cursor-pointer transition-all">
              <Plus size={20} />
              <span className="font-semibold">New Subtask</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-headline text-xl font-bold text-on-surface">Notes</h3>
          <div className="bg-surface-container-low p-6 rounded-xl">
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center shrink-0">
                <Save className="text-on-secondary-container" size={14} />
              </div>
              <p className="text-on-surface-variant italic">Remember to mention the partnership with the Global Logistics Group during the presentation.</p>
            </div>
          </div>
        </div>
      </div>

      <aside className="lg:w-80 space-y-6 mt-12 lg:mt-0">
        <div className="bg-surface-container-lowest p-6 rounded-xl ghost-shadow space-y-6">
          <div className="space-y-3">
            <button className="w-full primary-gradient text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform">
              <Save size={18} />
              Guardar Cambios
            </button>
            <button className="w-full bg-surface-container-high text-on-surface py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-surface-variant transition-colors">
              <Archive size={18} />
              Archivar
            </button>
            <button className="w-full text-error font-semibold flex items-center justify-center gap-2 py-3 hover:bg-error-container/20 rounded-xl transition-colors">
              <Trash2 size={18} />
              Eliminar Tarea
            </button>
          </div>

          <div className="h-px bg-outline-variant opacity-20"></div>

          <div className="space-y-4">
            <h4 className="text-[10px] font-bold text-outline tracking-widest uppercase">Schedule</h4>
            <div className="space-y-3">
              <div>
                <span className="text-xs font-semibold text-on-surface-variant mb-1 block">Due Date</span>
                <div className="bg-surface-container-low flex items-center gap-3 px-4 py-3 rounded-lg">
                  <CalendarIcon className="text-primary" size={18} />
                  <span className="text-on-surface font-medium">Oct 31, 2023</span>
                </div>
              </div>
              <div>
                <span className="text-xs font-semibold text-on-surface-variant mb-1 block">Time</span>
                <div className="bg-surface-container-low flex items-center gap-3 px-4 py-3 rounded-lg">
                  <Clock className="text-primary" size={18} />
                  <span className="text-on-surface font-medium">09:00 AM</span>
                </div>
              </div>
            </div>
          </div>

          <div className="h-px bg-outline-variant opacity-20"></div>

          <div className="space-y-4">
            <h4 className="text-[10px] font-bold text-outline tracking-widest uppercase">Workspace</h4>
            <div className="flex items-center gap-3 bg-secondary-container px-4 py-3 rounded-lg">
              <Folder className="text-on-secondary-fixed-variant" size={18} />
              <span className="text-on-secondary-fixed-variant font-bold">Strategic Planning</span>
            </div>
          </div>

          <div className="p-4 rounded-xl border border-outline-variant/15 bg-surface-container-lowest">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-bold text-on-surface">Overall Progress</span>
              <span className="text-sm font-bold text-primary">33%</span>
            </div>
            <div className="w-full bg-surface-container-highest rounded-full h-1">
              <div className="primary-gradient h-1 rounded-full" style="width: 33%"></div>
            </div>
          </div>
        </div>

        <div className="bg-surface-container-low p-6 rounded-xl space-y-4">
          <h4 className="text-[10px] font-bold text-outline tracking-widest uppercase flex items-center gap-2">
            <Users size={14} />
            Collaborators
          </h4>
          <div className="flex -space-x-2">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA66YgVPDKonACjHc5Sg0WViXKgXN76Ml6Fw7uCk3ST3-izgyS-GqrIbDnnJsmOFQG_U7T6sogtc0uV23xTH0e_OUxRicqyykJVP7TSTaNQK8QVmZ4yqlgP_7vHKlpmIm7dLwOR8ZKGX-rxp3KBjbvklPorQFGa2c0X_xkC75SSv2BoyD_bDzeWxyZeb8W2ENC2-3WuY6BMwuw0zyXIfyaYJXbKukZbafRESmx0NO5NmbMR8eJEu9jiphDUoy-nGROuOCxS_fh4JpQ" 
              alt="Team member" 
              className="w-8 h-8 rounded-full border-2 border-surface-container-low object-cover" 
              referrerPolicy="no-referrer"
            />
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTmBXhU-DamgBweWDx9TrbqjfHNnXjM3-rV3R1Yq459kc5j8KzkQjZznjN9S-vHeswm7c6wmN5bRmm9LtQi2pSQN494YnT9PHVoYvwVSco_glAm1Bt-ZCAa4367zYyo7H3hnTrJ--m-uDU_C1DPK9tjJEuWXiYxV0f7gM_AOc6vbSK7WnsAlhITwUIZQIC432C6kaGcgLRqzH3m8W8PtDgqg1Sakd6BP7e32R3cQehSvCyTIS8sxykfYHh6LENeI2VSkm0LfGe-Y4" 
              alt="Team member" 
              className="w-8 h-8 rounded-full border-2 border-surface-container-low object-cover" 
              referrerPolicy="no-referrer"
            />
            <div className="w-8 h-8 rounded-full bg-primary-container text-white text-[10px] flex items-center justify-center font-bold border-2 border-surface-container-low">
              +4
            </div>
          </div>
          <button className="w-full py-2 border border-outline-variant rounded-lg text-sm font-semibold text-on-surface-variant hover:bg-surface-container-high transition-colors">
            Manage Access
          </button>
        </div>
      </aside>
    </div>
  );
}
