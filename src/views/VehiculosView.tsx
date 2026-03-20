import { Truck, Plus, Search } from 'lucide-react';
import { useStore } from '../store/useStore';

export function VehiculosView() {
  // obtenemos los vehiculos del estado global para mostrarlos en la tabla
  const vehiculos = useStore((state) => state.vehiculos);

  return (
    <div className="space-y-6">
      {/* cabecera con titulo y accion principal */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">flota de vehiculos</h1>
          <p className="text-slate-500 text-sm">administracion de camiones y camionetas transtimbio</p>
        </div>
        <button className="flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-xl font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
          <Plus size={20} />
          registrar vehiculo
        </button>
      </div>

      {/* buscador simple para filtrar la tabla */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-3">
        <Search className="text-slate-400" size={20} />
        <input 
          type="text" 
          placeholder="buscar por placa..." 
          className="flex-1 outline-none text-slate-600 bg-transparent placeholder:text-slate-400"
        />
      </div>

      {/* tabla de datos responsiva */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 uppercase text-[10px] tracking-widest font-bold">
                <th className="px-6 py-4">placa</th>
                <th className="px-6 py-4">modelo</th>
                <th className="px-6 py-4">tipo</th>
                <th className="px-6 py-4 text-center">estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {vehiculos.map((v) => (
                <tr key={v.id} className="hover:bg-blue-50/30 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3 font-bold text-slate-700">
                      <div className="p-2 bg-slate-100 rounded-lg group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors text-slate-400">
                        <Truck size={16} />
                      </div>
                      {v.placa}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-500 text-sm font-medium">{v.modelo}</td>
                  <td className="px-6 py-4">
                    <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-tighter">
                      {v.tipo}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center items-center">
                      <span className="flex items-center gap-1.5 px-3 py-1 bg-green-50 text-green-700 rounded-full text-[11px] font-bold">
                        <div className="size-1.5 bg-green-500 rounded-full animate-pulse" />
                        operativo
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}