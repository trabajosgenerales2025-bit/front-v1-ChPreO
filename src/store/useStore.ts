// src/store/useStore.ts
import { create } from 'zustand';
import type { Usuario, Vehiculo, Conductor, Reporte } from '../types';

interface AppState {
  // estado de los datos
  currentUser: Usuario | null;
  vehiculos: Vehiculo[];
  conductores: Conductor[];
  reportes: Reporte[]; // agregamos esta linea para que homeview la encuentre
  
  // funciones para modificar el estado
  setCurrentUser: (user: Usuario | null) => void;
  setVehiculos: (v: Vehiculo[]) => void;
  setConductores: (c: Conductor[]) => void;
  setReportes: (r: Reporte[]) => void; // funcion para cargar reportes del servidor
  logout: () => void;
}

export const useStore = create<AppState>((set) => ({
  // valores iniciales por defecto
  currentUser: null,
  vehiculos: [],
  conductores: [],
  reportes: [], // inicializamos como lista vacia para evitar el error de undefined

  // implementacion de las funciones de actualizacion
  setCurrentUser: (user) => set({ currentUser: user }),
  setVehiculos: (v) => set({ vehiculos: v }),
  setConductores: (c) => set({ conductores: c }),
  setReportes: (r) => set({ reportes: r }),
  
  // limpia todo el estado al salir por seguridad
  logout: () => set({ 
    currentUser: null, 
    vehiculos: [], 
    conductores: [], 
    reportes: [] 
  }),
}));