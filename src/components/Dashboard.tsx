import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  List, 
  Clock, 
  CheckCircle2, 
  Trash2,
} from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

type Task = {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
};

export default function Dashboard() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('orchestrate-tasks');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [
      { id: '1', text: 'Bienvenido a tu flujo de trabajo', completed: false, createdAt: Date.now() },
      { id: '2', text: 'Esta es una tarea de demostración', completed: true, createdAt: Date.now() - 1000 }
    ];
  });

  const [newTaskText, setNewTaskText] = useState('');
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

  useEffect(() => {
    localStorage.setItem('orchestrate-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!newTaskText.trim()) return;
    const newTask: Task = {
      id: crypto.randomUUID(),
      text: newTaskText.trim(),
      completed: false,
      createdAt: Date.now(),
    };
    setTasks([newTask, ...tasks]);
    setNewTaskText('');
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => 
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const filteredTasks = tasks.filter(t => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const activeCount = tasks.filter(t => !t.completed).length;
  const completedCount = tasks.filter(t => t.completed).length;

  return (
    <div className="p-8 max-w-5xl mx-auto w-full">
      <div className="mb-12">
        <h2 className="text-4xl font-black font-headline tracking-tight text-on-surface mb-2">Mis Tareas</h2>
        <p className="text-on-surface-variant max-w-lg">Gestiona rápidamente tus prioridades, sin distracciones.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Left Column: Filters */}
        <div className="md:col-span-4 lg:col-span-3 space-y-8">
          <section>
            <h3 className="text-xs font-bold uppercase tracking-widest text-outline mb-4 font-label">Filtros Rápidos</h3>
            <div className="flex flex-col gap-2">
              <button 
                onClick={() => setFilter('all')}
                className={cn(
                  "flex items-center justify-between px-4 py-3 rounded-xl font-bold transition-all",
                  filter === 'all' ? "bg-primary-container text-on-primary-container shadow-sm" : "text-on-surface-variant hover:bg-surface-container-high"
                )}
              >
                <span className="flex items-center gap-3">
                  <List size={20} />
                  <span>Todas</span>
                </span>
                <span className={cn(
                  "text-xs px-2 py-0.5 rounded-full",
                  filter === 'all' ? "bg-on-primary-container/20 text-on-primary-container" : "bg-surface-container-highest text-on-surface-variant font-bold"
                )}>{tasks.length}</span>
              </button>
              
              <button 
                onClick={() => setFilter('active')}
                className={cn(
                  "flex items-center justify-between px-4 py-3 rounded-xl font-bold transition-all",
                  filter === 'active' ? "bg-tertiary-container text-on-tertiary-container shadow-sm" : "text-on-surface-variant hover:bg-surface-container-high"
                )}
              >
                <span className="flex items-center gap-3">
                  <Clock size={20} />
                  <span>Pendientes</span>
                </span>
                <span className={cn(
                  "text-xs px-2 py-0.5 rounded-full",
                  filter === 'active' ? "bg-on-tertiary-container/30 text-on-tertiary-container" : "bg-surface-container-highest text-on-surface-variant font-bold"
                )}>{activeCount}</span>
              </button>
              
              <button 
                onClick={() => setFilter('completed')}
                className={cn(
                  "flex items-center justify-between px-4 py-3 rounded-xl font-bold transition-all",
                  filter === 'completed' ? "bg-secondary-container text-on-secondary-container shadow-sm" : "text-on-surface-variant hover:bg-surface-container-high"
                )}
              >
                <span className="flex items-center gap-3">
                  <CheckCircle2 size={20} />
                  <span>Completadas</span>
                </span>
                <span className={cn(
                  "text-xs px-2 py-0.5 rounded-full",
                  filter === 'completed' ? "bg-on-secondary-container/30 text-on-secondary-container" : "bg-surface-container-highest text-on-surface-variant font-bold"
                )}>{completedCount}</span>
              </button>
            </div>
          </section>
        </div>

        {/* Right Column: Task Input and List */}
        <div className="md:col-span-8 lg:col-span-9">
          
          <form onSubmit={addTask} className="relative mb-8 group">
            <input 
              type="text" 
              value={newTaskText}
              onChange={(e) => setNewTaskText(e.target.value)}
              placeholder="¿Qué necesitas hacer hoy?"
              className="w-full bg-surface-container-lowest border-2 border-outline-variant/30 rounded-2xl py-4 pl-6 pr-16 text-lg text-on-surface shadow-sm focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
            />
            <button 
              type="submit"
              disabled={!newTaskText.trim()}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 primary-gradient text-white rounded-xl flex items-center justify-center shadow-md hover:scale-105 active:scale-95 disabled:opacity-50 disabled:hover:scale-100 transition-all"
            >
              <Plus size={20} strokeWidth={3} />
            </button>
          </form>

          <div className="space-y-3">
            <AnimatePresence mode="popLayout">
              {filteredTasks.length === 0 ? (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="p-12 text-center text-on-surface-variant border-2 border-dashed border-outline-variant/30 rounded-2xl bg-surface-container-lowest/50 flex flex-col items-center justify-center gap-4"
                >
                  <CheckCircle2 size={48} className="text-outline-variant/30" />
                  <p className="font-medium text-lg">No hay tareas en esta vista.</p>
                </motion.div>
              ) : (
                filteredTasks.map((task) => (
                  <motion.div 
                    layout
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                    whileHover={{ scale: 1.01 }}
                    key={task.id}
                    className={cn(
                      "group flex items-center gap-4 p-4 rounded-2xl transition-all shadow-sm border border-transparent",
                      task.completed 
                        ? "bg-surface-container-low opacity-70" 
                        : "bg-surface-container-lowest hover:border-outline-variant/50 hover:shadow-md"
                    )}
                  >
                    <button 
                      onClick={() => toggleTask(task.id)}
                      className={cn(
                        "flex-shrink-0 w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all",
                        task.completed 
                          ? "bg-primary border-primary text-white" 
                          : "border-outline-variant hover:border-primary hover:bg-primary/10 text-transparent hover:text-primary/50"
                      )}
                    >
                      <CheckCircle2 size={16} className={cn(!task.completed && "opacity-0 group-hover:opacity-100")} />
                    </button>

                    <div className="flex-1">
                      <p className={cn(
                        "text-base font-medium transition-all duration-300", 
                        task.completed ? "text-on-surface-variant line-through" : "text-on-surface"
                      )}>
                        {task.text}
                      </p>
                    </div>

                    <button 
                      onClick={() => deleteTask(task.id)}
                      className="text-outline-variant hover:text-error hover:bg-error-container p-2 rounded-lg opacity-0 group-hover:opacity-100 focus:opacity-100 active:scale-95 transition-all"
                      title="Eliminar tarea"
                    >
                      <Trash2 size={18} />
                    </button>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
