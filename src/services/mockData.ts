// src/services/mockData.ts
import type{ Vehiculo, Conductor } from '../types';

export const mockVehiculos: Vehiculo[] = [
  { id: '1', placa: 'TRN-001', modelo: '2023', tipo: 'Turbo' },
  { id: '2', placa: 'TRN-002', modelo: '2022', tipo: 'Sencillo' },
];

export const mockConductores: Conductor[] = [
  { id: '1', nombre: 'Juan Pérez', cedula: '1061000', licenciaVencimiento: '2025-12-31' },
  { id: '2', nombre: 'Maria Lopez', cedula: '1061001', licenciaVencimiento: '2024-06-15' },
];