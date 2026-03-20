import { useState } from 'react';
import { Sidebar } from '../components/Sidebar';
import { Menu, UserCircle } from 'lucide-react';
import { useStore } from '../store/useStore';

interface MainLayoutProps {
  children: React.ReactNode;
  currentView: string;
  onNavigate: (view: any) => void;
}

export function MainLayout({ children, currentView, onNavigate }: MainLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const user = useStore((state) => state.currentUser);

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar para Escritorio */}
      <div className="hidden lg:block">
        <Sidebar activeView={currentView} onNavigate={onNavigate} />
      </div>

      {/* Sidebar para Móvil (Overlay) */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsSidebarOpen(false)} />
          <div className="fixed inset-y-0 left-0 w-64 shadow-2xl animate-in slide-in-from-left">
            <Sidebar 
              activeView={currentView} 
              onNavigate={onNavigate} 
              onClose={() => setIsSidebarOpen(false)} 
            />
          </div>
        </div>
      )}

      {/* Contenido Principal */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-30">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg"
          >
            <Menu size={24} />
          </button>
          
          <div className="flex-1" />

          <div className="flex items-center gap-3 pl-4 border-l border-slate-100">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-slate-900 leading-none">{user?.nombre}</p>
              <p className="text-xs text-slate-500 mt-1">{user?.rol}</p>
            </div>
            <UserCircle size={32} className="text-slate-400" />
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}