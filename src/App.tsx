import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import TopNav from './components/TopNav';
import Dashboard from './components/Dashboard';
import Calendar from './components/Calendar';
import TaskDetail from './components/TaskDetail';

export default function App() {
  const [activeView, setActiveView] = useState('dashboard');

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'calendar':
        return <Calendar />;
      case 'tasks':
        return <TaskDetail />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-background font-body">
      <Sidebar activeView={activeView} onViewChange={setActiveView} />
      <main className="md:ml-64 min-h-screen flex flex-col">
        <TopNav />
        <div className="flex-1">
          {renderView()}
        </div>
      </main>
    </div>
  );
}
