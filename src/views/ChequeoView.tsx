// src/views/ChequeoView.tsx
import { useState } from 'react';
import { Camera, Save, AlertCircle, ChevronRight, ChevronLeft } from 'lucide-react';
import { useStore } from '../store/useStore';
import { toast } from 'sonner';

// definicion de secciones para el chequeo de transtimbio
const SECCIONES = [
  { id: 'documentos', label: 'documentos y equipo' },
  { id: 'exterior', label: 'estado exterior y llantas' },
  { id: 'motor', label: 'niveles y motor' },
  { id: 'seguridad', label: 'elementos de seguridad' }
];

export function ChequeoView() {
  // obtenemos datos del store
  const { vehiculos, conductores } = useStore();
  
  // control de pasos del formulario
  const [paso, setPaso] = useState(1);
  const [vehiculoSel, setVehiculoSel] = useState('');
  const [conductorSel, setConductorSel] = useState('');
  
  // estado para guardar respuestas y fotos
  const [respuestas, setRespuestas] = useState<Record<string, string>>({});
  const [fotos, setFotos] = useState<Record<string, boolean>>({});

  // funcion para actualizar estado de un item (bien/mal)
  const marcarItem = (itemId: string, estado: string) => {
    setRespuestas(prev => ({ ...prev, [itemId]: estado }));
  };

  // funcion simulada para abrir la camara del celular
  const tomarFoto = (itemId: string) => {
    // aqui ira la logica real de la camara mas adelante
    setFotos(prev => ({ ...prev, [itemId]: true }));
    toast.success('foto adjuntada como evidencia');
  };

  // validacion y guardado final
  const guardarReporte = () => {
    if (!vehiculoSel || !conductorSel) {
      toast.error('faltan datos iniciales');
      setPaso(1);
      return;
    }
    toast.success('inspeccion guardada con exito');
    // aqui luego enviaremos los datos a aws
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-20">
      
      {/* cabecera y barra de progreso */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <h1 className="text-xl font-bold text-slate-900">nueva inspeccion</h1>
        <p className="text-slate-500 text-sm">registro preoperacional diario</p>
        
        <div className="mt-6 h-2 bg-slate-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-blue-600 transition-all duration-300" 
            style={{ width: `${(paso / 2) * 100}%` }}
          />
        </div>
      </div>

      {/* paso 1: seleccion de personal y equipo */}
      {paso === 1 && (
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4 animate-in fade-in">
          <h2 className="font-bold text-slate-800 border-b pb-2">datos generales</h2>
          
          <div className="space-y-4 pt-2">
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase">seleccionar vehiculo</label>
              <select 
                className="w-full mt-1 p-3 bg-slate-50 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                value={vehiculoSel}
                onChange={(e) => setVehiculoSel(e.target.value)}
              >
                <option value="">seleccione placa...</option>
                {vehiculos.map(v => <option key={v.id} value={v.id}>{v.placa} - {v.tipo}</option>)}
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-500 uppercase">conductor asignado</label>
              <select 
                className="w-full mt-1 p-3 bg-slate-50 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                value={conductorSel}
                onChange={(e) => setConductorSel(e.target.value)}
              >
                <option value="">seleccione conductor...</option>
                {conductores.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
              </select>
            </div>
          </div>
        </div>
      )}

      {/* paso 2: lista de chequeo con opcion de foto */}
      {paso === 2 && (
        <div className="space-y-4 animate-in slide-in-from-right">
          {SECCIONES.map((seccion) => (
            <div key={seccion.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="bg-slate-50 p-4 border-b border-slate-100">
                <h3 className="font-bold text-slate-700 uppercase text-xs tracking-wider">{seccion.label}</h3>
              </div>
              
              <div className="p-4 space-y-4">
                
                {/* fila de item de inspeccion */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-3 hover:bg-slate-50 rounded-xl transition-colors">
                  <span className="text-slate-700 font-medium text-sm flex-1">estado de frenos y aire</span>
                  
                  <div className="flex items-center gap-2">
                    {/* boton de camara */}
                    <button 
                      onClick={() => tomarFoto(seccion.id + '_frenos')}
                      className={`p-2 rounded-lg transition-all ${fotos[seccion.id + '_frenos'] ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-400 hover:text-blue-500'}`}
                    >
                      <Camera size={20} />
                    </button>

                    {/* botones de estado */}
                    <div className="flex bg-slate-100 p-1 rounded-xl">
                      <button 
                        onClick={() => marcarItem(seccion.id + '_frenos', 'bien')}
                        className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${respuestas[seccion.id + '_frenos'] === 'bien' ? 'bg-green-500 text-white shadow-md' : 'text-slate-500 hover:bg-slate-200'}`}
                      >bien</button>
                      <button 
                        onClick={() => marcarItem(seccion.id + '_frenos', 'mal')}
                        className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${respuestas[seccion.id + '_frenos'] === 'mal' ? 'bg-red-500 text-white shadow-md' : 'text-slate-500 hover:bg-slate-200'}`}
                      >mal</button>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          ))}
          
          {/* alerta sobre politicas */}
          <div className="flex items-start gap-3 p-4 bg-amber-50 border border-amber-100 rounded-2xl">
            <AlertCircle className="text-amber-600 shrink-0" size={20} />
            <p className="text-xs text-amber-800 leading-relaxed">
              recuerde que segun la politica de transtimbio, si un item critico se marca en **mal**, el vehiculo no puede salir a operacion.
            </p>
          </div>
        </div>
      )}

      {/* controles de navegacion fijos al fondo */}
      <div className="flex items-center justify-between gap-4 pt-4">
        {paso > 1 ? (
          <button 
            onClick={() => setPaso(paso - 1)}
            className="flex items-center gap-2 text-slate-500 font-bold px-4 py-3 hover:text-slate-700 transition-all"
          >
            <ChevronLeft size={20} /> atras
          </button>
        ) : <div />}
        
        {paso < 2 ? (
          <button 
            onClick={() => setPaso(paso + 1)}
            className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all"
          >
            siguiente <ChevronRight size={20} />
          </button>
        ) : (
          <button 
            onClick={guardarReporte}
            className="bg-green-600 text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-green-200 hover:bg-green-700 transition-all"
          >
            <Save size={20} /> guardar 
          </button>
        )}
      </div>

    </div>
  );
}