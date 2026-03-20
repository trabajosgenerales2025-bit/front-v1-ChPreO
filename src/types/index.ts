
export type Rol = 'Administrador' | 'Programador' | 'Operador Isla' | 'Inspector';
export type EstadoItem = 'bien' | 'regular' | 'mal' | 'no_aplica';

export interface Usuario {
  id: string;
  nombre: string;
  email: string;
  rol: Rol;
  cedula: string;
}

export interface Vehiculo {
  id: string;
  placa: string;
  modelo: string;
  tipo: string;
}

export interface Conductor {
  id: string;
  nombre: string;
  cedula: string;
  licenciaVencimiento: string;
}

// También agregamos estas para que el Store no falle más adelante
export interface ItemReporte {
  itemId: string;
  estado: EstadoItem;
  observaciones?: string;
  fotoUrl?: string;
}

export interface Reporte {
  id: string;
  fecha: string;
  vehiculoId: string;
  conductorId: string;
  inspectorId: string;
  items: ItemReporte[];
  firmaConductor?: string;
  firmaInspector?: string;
}