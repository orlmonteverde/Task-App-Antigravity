import React from 'react';
import Sidebar from './components/Sidebar';
import TopNav from './components/TopNav';
import Dashboard from './components/Dashboard';

export default function App() {
  return (
    <div className="min-h-screen bg-background text-on-background font-body">
      <Sidebar />
      <main className="md:ml-64 min-h-screen flex flex-col">
        <TopNav />
        <div className="flex-1">
          <Dashboard />
        </div>
      </main>
    </div>
  );
}
