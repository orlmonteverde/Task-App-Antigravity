import React from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Clock, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles
} from 'lucide-react';
import { cn } from '../lib/utils';

export default function Calendar() {
  const days = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const calendarDays = Array.from({ length: 31 }, (_, i) => i + 1);
  
  return (
    <div className="p-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <span className="text-primary font-bold tracking-widest text-xs uppercase mb-2 block">Your Timeline</span>
          <h3 className="font-headline text-4xl font-extrabold text-on-surface leading-tight">October 2023</h3>
        </div>
        <div className="flex items-center gap-2 p-1 bg-surface-container-low rounded-xl shadow-inner">
          <button className="px-5 py-2 text-sm font-semibold rounded-lg bg-surface-container-lowest text-primary shadow-sm">Mes</button>
          <button className="px-5 py-2 text-sm font-medium text-on-surface-variant hover:bg-surface-container-high rounded-lg transition-colors">Semana</button>
          <button className="px-5 py-2 text-sm font-medium text-on-surface-variant hover:bg-surface-container-high rounded-lg transition-colors">Día</button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8 items-start">
        <div className="xl:col-span-3 bg-surface-container-lowest rounded-2xl ghost-shadow overflow-hidden">
          <div className="grid grid-cols-7 border-b border-outline-variant/10">
            {days.map(day => (
              <div key={day} className="py-4 text-center text-xs font-bold text-outline uppercase tracking-tighter">{day}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 auto-rows-[120px]">
            {/* Empty cells for start of month */}
            <div className="p-2 bg-surface-container-low/30"></div>
            <div className="p-2 bg-surface-container-low/30"></div>
            
            {calendarDays.map(day => (
              <div 
                key={day} 
                className={cn(
                  "p-2 relative group hover:bg-surface-bright transition-colors cursor-pointer border-r border-b border-outline-variant/10",
                  day === 8 && "bg-primary-container/10 border-2 border-primary-container/20"
                )}
              >
                <span className={cn(
                  "text-sm font-medium",
                  day === 8 ? "text-primary font-bold" : "text-outline"
                )}>{day}</span>
                
                <div className="mt-2 space-y-1">
                  {day === 2 && (
                    <div className="px-2 py-1 bg-secondary-container text-on-secondary-container text-[10px] font-bold rounded-md truncate">Project Kickoff</div>
                  )}
                  {day === 7 && (
                    <div className="px-2 py-1 bg-primary text-white text-[10px] font-bold rounded-md truncate border-l-4 border-primary-container">Sprint Review</div>
                  )}
                  {day === 8 && (
                    <>
                      <div className="px-2 py-1 bg-white shadow-sm text-primary text-[10px] font-bold rounded-md truncate">Today's Sync</div>
                      <div className="px-2 py-1 bg-tertiary-fixed text-on-tertiary-fixed-variant text-[10px] font-bold rounded-md truncate">Review PRs</div>
                    </>
                  )}
                  {day === 11 && (
                    <div className="px-2 py-1 bg-surface-container text-on-secondary-fixed-variant text-[10px] font-bold rounded-md truncate">Final Delivery</div>
                  )}
                  {day === 16 && (
                    <div className="px-2 py-1 bg-primary text-white text-[10px] font-bold rounded-md truncate">Client Call</div>
                  )}
                  {day === 21 && (
                    <div className="px-2 py-1 bg-secondary-container text-on-secondary-container text-[10px] font-bold rounded-md truncate">Deep Work</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-panel p-6 rounded-2xl ghost-shadow border border-white/20">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-headline font-bold text-lg">Resumen del Día</h4>
              <span className="px-3 py-1 bg-primary-container text-[10px] font-black text-white rounded-full uppercase tracking-widest">Hoy</span>
            </div>
            <p className="text-xs text-on-surface-variant font-medium mb-6">Miércoles, 8 de Octubre</p>
            
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="w-1 bg-primary rounded-full"></div>
                <div>
                  <h5 className="text-sm font-bold text-on-surface">Daily Sync Meeting</h5>
                  <p className="text-[10px] text-outline mt-1 flex items-center gap-1">
                    <Clock size={12} /> 09:30 AM - 10:00 AM
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-1 bg-tertiary-fixed-dim rounded-full"></div>
                <div>
                  <h5 className="text-sm font-bold text-on-surface">Review Pull Requests</h5>
                  <p className="text-[10px] text-outline mt-1 flex items-center gap-1">
                    <Clock size={12} /> 11:30 AM - 12:30 PM
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-1 bg-surface-variant rounded-full"></div>
                <div>
                  <h5 className="text-sm font-bold text-outline line-through">Draft Pitch Deck</h5>
                  <p className="text-[10px] text-outline mt-1 flex items-center gap-1">
                    <CheckCircle2 size={12} /> Completed
                  </p>
                </div>
              </div>
            </div>
            
            <button className="w-full mt-8 py-3 rounded-xl bg-surface-container-high text-on-surface text-xs font-bold hover:bg-surface-container-highest transition-colors flex items-center justify-center gap-2">
              Ver detalles del día
              <ArrowRight size={14} />
            </button>
          </div>

          <div className="bg-gradient-to-br from-[#00488d] to-[#005fb8] p-6 rounded-2xl text-white shadow-xl relative overflow-hidden group">
            <div className="absolute -right-4 -bottom-4 opacity-10 transform group-hover:scale-110 transition-transform duration-700">
              <Sparkles size={120} />
            </div>
            <h4 className="font-headline font-bold text-lg relative z-10">Orchestrate Pro</h4>
            <p className="text-xs text-on-primary-container mt-2 mb-6 relative z-10 leading-relaxed">Automatiza tus flujos de trabajo con sugerencias basadas en IA.</p>
            <button className="relative z-10 px-4 py-2 bg-white text-primary text-[10px] font-black rounded-lg uppercase tracking-widest shadow-lg">Upgrade Now</button>
          </div>
        </div>
      </div>
    </div>
  );
}
