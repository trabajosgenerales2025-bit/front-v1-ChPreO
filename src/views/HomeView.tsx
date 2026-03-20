import { Truck, Users, ClipboardCheck, AlertTriangle, FileText } from 'lucide-react';
import { useStore } from '../store/useStore';

export function HomeView() {
  const { vehiculos, conductores, reportes } = useStore();

  // Datos de ejemplo para las tarjetas (KPIs)
  const stats = [
    { 
      label: 'Vehículos en Flota', 
      value: vehiculos.length || 12, // Usamos datos mock si el store está vacío
      icon: Truck, 
      color: 'text-blue-600', 
      bg: 'bg-blue-100' 
    },
    { 
      label: 'Conductores Activos', 
      value: conductores.length || 8, 
      icon: Users, 
      color: 'text-green-600', 
      bg: 'bg-green-100' 
    },
    { 
      label: 'Chequeos Hoy', 
      value: reportes.length || 45, 
      icon: ClipboardCheck, 
      color: 'text-purple-600', 
      bg: 'bg-purple-100' 
    },
    { 
      label: 'Licencias por Vencer', 
      value: 2, 
      icon: AlertTriangle, 
      color: 'text-amber-600', 
      bg: 'bg-amber-100' 
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Panel de Control</h1>
        <p className="text-slate-500">Resumen operativo de TRANSTIMBIO para hoy.</p>
      </div>

      {/* Grid de Tarjetas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-5">
            <div className={`p-4 rounded-xl ${stat.bg} ${stat.color}`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">{stat.label}</p>
              <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Sección de "Actividad Reciente" o "Accesos Rápidos" */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-50">
          <h2 className="font-bold text-slate-800">Acciones Frecuentes</h2>
        </div>
        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button className="flex items-center justify-between p-4 rounded-xl border border-dashed border-slate-200 hover:border-blue-500 hover:bg-blue-50 transition-all group">
            <span className="font-medium text-slate-700 group-hover:text-blue-700">Realizar Inspección de Salida</span>
            <ClipboardCheck size={20} className="text-slate-400 group-hover:text-blue-500" />
          </button>
          <button className="flex items-center justify-between p-4 rounded-xl border border-dashed border-slate-200 hover:border-blue-500 hover:bg-blue-50 transition-all group">
            <span className="font-medium text-slate-700 group-hover:text-blue-700">Ver Estado de Documentación</span>
            <FileText size={20} className="text-slate-400 group-hover:text-blue-500" />
          </button>
        </div>
      </div>
    </div>
  );
}