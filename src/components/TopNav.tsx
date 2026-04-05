import React from 'react';
import { Search, Bell, Settings, Sun, Moon } from 'lucide-react';
import { motion } from 'motion/react';
import { useTheme } from './ThemeProvider';

export default function TopNav() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="flex justify-between items-center px-8 w-full sticky top-0 z-40 bg-background dark:bg-slate-950 h-16 transition-all">
      <div className="flex items-center gap-6 flex-1">
        <h2 className="text-xl font-bold text-on-surface dark:text-white font-headline">Orchestrate</h2>
        <div className="relative hidden lg:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-outline text-sm" size={16} />
          <input 
            className="bg-surface-container-low border-none rounded-full pl-10 pr-4 py-1.5 text-sm w-64 focus:ring-2 focus:ring-primary-container transition-all" 
            placeholder="Search workflow..." 
            type="text"
          />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleTheme}
          className="relative w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-high dark:hover:bg-slate-800 transition-colors"
          title="Toggle theme"
        >
          <motion.div
            initial={false}
            animate={theme === 'dark' ? { rotate: 90, scale: 0, opacity: 0 } : { rotate: 0, scale: 1, opacity: 1 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="absolute"
          >
            <Sun className="text-on-surface-variant" size={20} />
          </motion.div>
          <motion.div
            initial={false}
            animate={theme === 'dark' ? { rotate: 0, scale: 1, opacity: 1 } : { rotate: -90, scale: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="absolute"
          >
            <Moon className="text-on-surface-variant" size={20} />
          </motion.div>
        </button>
        <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-high dark:hover:bg-slate-800 transition-colors">
          <Bell className="text-on-surface-variant" size={20} />
        </button>
        <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-high dark:hover:bg-slate-800 transition-colors">
          <Settings className="text-on-surface-variant" size={20} />
        </button>
        <div className="flex items-center gap-3 pl-4 border-l border-outline-variant/20">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-on-surface">Alex Rivera</p>
            <p className="text-[10px] text-on-surface-variant uppercase tracking-wider font-bold">Pro Plan</p>
          </div>
          <div className="w-8 h-8 rounded-full bg-surface-container-highest overflow-hidden shadow-sm">
            <img 
              alt="User profile" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCC8ChvT5pmCalXnGEb4Tr9F7Hy52vaXNU1tkKxkXB-Z-1cbFZjKTsnlCuzce0q0_r3K7e69J_2HnRoHIhc2S3uga-gsI-nh0ysV1SapqDTR9yaU66RCx_6nMVYDqoYoW3Pc1cceAyToQNSS4fM2onIFCGWGV91gWRjROsK25fWnC-K4Pa690dl7w2jtwN4yLZPNRTGbP18Rs45JigvuunIN-S_bkgqu7FHolO0QThddWDG2_ODx0EbA5ey1JhOoweIgatmGejhCuI"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
