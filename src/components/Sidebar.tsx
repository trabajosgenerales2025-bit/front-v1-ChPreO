import { 
  Home, Truck, Users, ClipboardCheck, 
  FileText, Settings, LogOut, X 
} from 'lucide-react';
import { useStore } from '../store/useStore';

interface SidebarProps {
  onClose?: () => void;
  activeView: string;
  onNavigate: (view: any) => void;
}

export function Sidebar({ onClose, activeView, onNavigate }: SidebarProps) {
  const logout = useStore((state) => state.logout);

  const menuItems = [
    { id: 'home', label: 'Inicio', icon: Home },
    { id: 'chequeo', label: 'Nuevo Chequeo', icon: ClipboardCheck },
    { id: 'vehiculos', label: 'Vehículos', icon: Truck },
    { id: 'conductores', label: 'Conductores', icon: Users },
    { id: 'reportes', label: 'Historial', icon: FileText },
    { id: 'ajustes', label: 'Configuración', icon: Settings },
  ];

  return (
    <div className="h-full flex flex-col bg-slate-900 text-slate-300 w-64">
      {/* Header Sidebar */}
      <div className="p-6 flex items-center justify-between border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-lg">
            <Truck size={20} className="text-white" />
          </div>
          <span className="font-bold text-white tracking-wider">TRANSTIMBIO</span>
        </div>
        {onClose && (
          <button onClick={onClose} className="lg:hidden text-slate-400 hover:text-white">
            <X size={24} />
          </button>
        )}
      </div>

      {/* Navegación */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => {
              onNavigate(item.id);
              if (onClose) onClose();
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              activeView === item.id 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' 
                : 'hover:bg-slate-800 hover:text-white'
            }`}
          >
            <item.icon size={20} />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Footer Sidebar */}
      <div className="p-4 border-t border-slate-800">
        <button 
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-xl transition-all"
        >
          <LogOut size={20} />
          <span className="font-medium">Cerrar Sesión</span>
        </button>
      </div>
    </div>
  );
}