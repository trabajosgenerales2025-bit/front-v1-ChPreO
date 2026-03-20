// src/App.tsx
import { useState } from 'react';
import { Toaster } from 'sonner';
import { MainLayout } from './layouts/MainLayout';
import { useStore } from './store/useStore';

// importamos todas las vistas desde el index.ts en una sola linea
import { Login, HomeView, VehiculosView, ChequeoView } from './views';

function App() {
  // obtenemos el usuario del estado global
  const currentUser = useStore((state) => state.currentUser);
  
  // estado para controlar que pantalla se muestra
  const [currentView, setCurrentView] = useState('home');

  // si no hay sesion, mostramos el login
  if (!currentUser) {
    return (
      <>
        <Toaster position="top-right" richColors />
        <Login />
      </>
    );
  }

  // layout principal con el menu lateral y el area de contenido
  return (
    <>
      <Toaster position="top-right" richColors />
      <MainLayout currentView={currentView} onNavigate={setCurrentView}>
        
        {/* bloque de rutas: mostramos la vista segun el estado */}
        {currentView === 'home' && <HomeView />}
        {currentView === 'vehiculos' && <VehiculosView />}
        {currentView === 'chequeo' && <ChequeoView />}
        
        {/* vista temporal para conductores */}
        {currentView === 'conductores' && (
          <div className="p-8 bg-white rounded-2xl border border-slate-100 shadow-sm">
            <h2 className="text-xl font-bold text-slate-800">gestion de conductores</h2>
            <p className="text-slate-500">proximamente: lista de personal operativo</p>
          </div>
        )}

      </MainLayout>
    </>
  );
}

export default App;