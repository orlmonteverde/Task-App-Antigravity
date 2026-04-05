import React from 'react';
import { 
  Plus, 
  List, 
  Clock, 
  CheckCircle2, 
  TrendingUp, 
  Folder, 
  Calendar as CalendarIcon,
  Rocket,
  MoreVertical
} from 'lucide-react';
import { cn } from '../lib/utils';

export default function Dashboard() {
  const tasks = [
    {
      id: 1,
      title: 'Finalizar reporte de arquitectura',
      description: 'Revisar los diagramas de flujo y actualizar la sección de seguridad.',
      priority: 'Alta Prioridad',
      category: 'Trabajo',
      due: 'Hoy, 18:00',
      completed: false,
      highPriority: true,
      collaborators: [
        'https://lh3.googleusercontent.com/aida-public/AB6AXuCDDACymSsyZf8NT6OVPoI8i5SrEjA6RZRkwnMpSgBq3zezpP0mkUkySFMzG0YdSZnbk9S_CNu9UlXDXaisApValazgjEa7o82XwfA3n3eB5bOn9JAtFz_R3ZbH1zOcVgKKZbLOlhb9JGCnvWfwuv_raqoLm1frz2rfEiZEG7a4FQJH6JGyhiVyny0QvIw7gF-SdJ9DocGjBnmIYS0gPZnW1mB2Zg_huDIvdbH1rZFQ3B2DZhEfP4G1FFv6DubzZ2FVQaCYgWOhjVY',
        'https://lh3.googleusercontent.com/aida-public/AB6AXuAfb0_zShBrEXKpbMnG47tZRFWqFeGWRnO0mBXBNnK67a_KFAyLNEfZjIYGI1cSilRLOLIyqe8cRazGsX3q7eguFPrvHIsl1boecIxqd_R0XI9NcGi67dYFzGJTYSiwkB19p3BpCSIbP5S4jdVfoPYGTizMZ8I12QIJZnqi9NBIG4rulxiQvYEEAfNxdGp1McrHSWA5-5GSOExgg3Ckes0oZ2OMMSvP9PpeMy1esXSL6LcksNxWWWwjTTv40q47tFLswVxHvzF6nx8'
      ]
    },
    {
      id: 2,
      title: 'Comprar suministros de oficina',
      description: 'Papel reciclado, cartuchos de tinta y nuevos organizadores.',
      priority: 'Media',
      category: 'Personal',
      due: 'Mañana',
      completed: false,
      highPriority: false,
    },
    {
      id: 3,
      title: 'Sesión de meditación matutina',
      description: '15 minutos de respiración profunda y enfoque.',
      priority: 'Completada',
      category: 'Salud',
      due: 'Finalizado 09:15',
      completed: true,
      highPriority: false,
    },
    {
      id: 4,
      title: 'Responder correos de clientes',
      description: 'Seguimiento de las consultas del fin de semana.',
      priority: 'Baja',
      category: 'Trabajo',
      due: '24 Oct',
      completed: false,
      highPriority: false,
    }
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto w-full">
      <div className="flex flex-col md:flex-row justify-between items-end md:items-center mb-12 gap-6">
        <div>
          <h2 className="text-4xl font-black font-headline tracking-tight text-on-surface mb-2">Mi Flujo Actual</h2>
          <p className="text-on-surface-variant max-w-lg">Orquesta tus prioridades y mantén el ritmo de tu productividad.</p>
        </div>
        <button className="primary-gradient text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 shadow-lg hover:shadow-primary/20 transition-all hover:scale-[1.02] active:scale-95">
          <Plus size={20} />
          <span>Nueva Tarea</span>
        </button>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Left Column: Filters */}
        <div className="col-span-12 lg:col-span-3 space-y-10">
          <section>
            <h3 className="text-xs font-bold uppercase tracking-widest text-outline mb-6 font-label">Filtros de Estado</h3>
            <div className="flex flex-col gap-2">
              <button className="flex items-center justify-between px-4 py-3 rounded-lg bg-primary-container/10 text-primary font-bold transition-all">
                <span className="flex items-center gap-3">
                  <List size={20} />
                  <span>Todas</span>
                </span>
                <span className="text-xs bg-primary-container text-white px-2 py-0.5 rounded-full">12</span>
              </button>
              <button className="flex items-center justify-between px-4 py-3 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all">
                <span className="flex items-center gap-3">
                  <Clock size={20} />
                  <span>Activas</span>
                </span>
                <span className="text-xs text-outline font-bold">8</span>
              </button>
              <button className="flex items-center justify-between px-4 py-3 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-all">
                <span className="flex items-center gap-3">
                  <CheckCircle2 size={20} />
                  <span>Completadas</span>
                </span>
                <span className="text-xs text-outline font-bold">4</span>
              </button>
            </div>
          </section>

          <section>
            <h3 className="text-xs font-bold uppercase tracking-widest text-outline mb-6 font-label">Categorías</h3>
            <div className="grid grid-cols-1 gap-2">
              {['Trabajo', 'Personal', 'Salud'].map((cat, i) => (
                <label key={cat} className="flex items-center gap-3 p-3 rounded-lg border-2 border-transparent hover:bg-surface-container-low cursor-pointer transition-all">
                  <div className={cn(
                    "w-3 h-3 rounded-full",
                    i === 0 ? "bg-blue-500" : i === 1 ? "bg-purple-500" : "bg-orange-500"
                  )} />
                  <span className="flex-1 text-sm font-medium">{cat}</span>
                  <input defaultChecked={i < 2} className="rounded text-primary focus:ring-primary border-outline-variant" type="checkbox" />
                </label>
              ))}
            </div>
          </section>

          <div className="p-6 rounded-2xl bg-tertiary-fixed text-on-tertiary-fixed ghost-shadow relative overflow-hidden group">
            <div className="relative z-10">
              <TrendingUp className="text-3xl mb-4" size={32} />
              <h4 className="font-headline font-bold text-lg mb-1">Productividad Alta</h4>
              <p className="text-sm opacity-80">Has completado 4 tareas más que el lunes pasado. ¡Sigue así!</p>
            </div>
            <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform duration-700">
              <TrendingUp size={96} strokeWidth={3} />
            </div>
          </div>
        </div>

        {/* Right Column: Task List */}
        <div className="col-span-12 lg:col-span-9">
          <div className="flex items-baseline justify-between mb-8">
            <h3 className="text-2xl font-headline font-bold text-on-surface">Próximas Tareas</h3>
            <div className="h-0.5 flex-1 mx-8 bg-surface-container-highest rounded-full opacity-30"></div>
            <button className="text-sm font-bold text-primary hover:underline">Ordenar por fecha</button>
          </div>

          <div className="space-y-3">
            {tasks.map((task) => (
              <div 
                key={task.id}
                className={cn(
                  "group flex items-center gap-6 p-5 rounded-xl transition-all",
                  task.completed 
                    ? "bg-surface-container-low opacity-60" 
                    : "bg-surface-container-lowest ghost-shadow hover:bg-surface-bright",
                  task.highPriority && "border-l-4 border-primary"
                )}
              >
                <button className={cn(
                  "flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all",
                  task.completed 
                    ? "bg-primary border-primary text-white" 
                    : "border-outline-variant hover:border-primary group-hover:border-primary"
                )}>
                  {task.completed ? <CheckCircle2 size={18} /> : <div className="w-4 h-4 rounded-full group-hover:bg-primary/20" />}
                </button>

                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <span className={cn(
                      "text-[10px] font-label font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter",
                      task.completed ? "bg-surface-container-highest text-on-surface-variant" : 
                      task.priority === 'Alta Prioridad' ? "bg-error-container text-on-error-container" :
                      task.priority === 'Media' ? "bg-tertiary-fixed text-on-tertiary-fixed-variant" :
                      "bg-secondary-fixed text-on-secondary-fixed-variant"
                    )}>
                      {task.priority}
                    </span>
                    <span className="text-on-surface-variant text-[11px] font-medium flex items-center gap-1">
                      <Folder size={12} /> {task.category}
                    </span>
                  </div>
                  <h4 className={cn("text-lg font-bold text-on-surface", task.completed && "line-through")}>{task.title}</h4>
                  <p className="text-sm text-on-surface-variant line-clamp-1">{task.description}</p>
                </div>

                <div className="text-right flex flex-col items-end gap-2">
                  <div className={cn(
                    "flex items-center gap-1.5",
                    task.due === 'Mañana' ? "text-error" : "text-on-surface-variant"
                  )}>
                    <CalendarIcon size={14} />
                    <span className="text-xs font-semibold">{task.due}</span>
                  </div>
                  {task.collaborators && (
                    <div className="flex -space-x-2">
                      {task.collaborators.map((src, i) => (
                        <img 
                          key={i} 
                          src={src} 
                          alt="Team member" 
                          className="w-6 h-6 rounded-full border-2 border-white object-cover" 
                          referrerPolicy="no-referrer"
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 p-12 rounded-3xl border-2 border-dashed border-outline-variant/30 flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-full bg-surface-container-low flex items-center justify-center mb-6">
              <Rocket className="text-primary" size={40} />
            </div>
            <h3 className="text-3xl font-headline font-extrabold text-on-surface-variant mb-4">¿Listo para el siguiente paso?</h3>
            <p className="text-on-surface-variant max-w-sm mb-8">No dejes que las ideas se escapen. El flujo de trabajo ideal comienza con una sola tarea bien definida.</p>
            <button className="bg-surface-container-highest text-primary font-bold px-8 py-3 rounded-xl hover:bg-surface-variant transition-all">Explorar Plantillas</button>
          </div>
        </div>
      </div>
    </div>
  );
}
