import { useState } from 'react';
import { Eye, EyeOff, AlertCircle, Truck, Loader2 } from 'lucide-react';
import { useStore } from '../store/useStore';
import { toast } from 'sonner';

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Traemos la acción de guardar usuario del Store
  const setCurrentUser = useStore((state) => state.setCurrentUser);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // SIMULACIÓN DE API: En el futuro aquí irá AWS Cognito / Lambda
      await new Promise(resolve => setTimeout(resolve, 1500));

      if (email === 'admin@transtimbio.com' && password === 'admin123') {
        setCurrentUser({
          id: '1',
          nombre: 'Administrador Transtimbio',
          email: email,
          rol: 'Administrador',
          cedula: '12345678'
        });
        toast.success('Sesión iniciada correctamente');
      } else {
        toast.error('Credenciales no válidas');
      }
    } catch (error) {
      toast.error('Error de conexión con el servidor');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Logo y Encabezado */}
        <div className="text-center mb-8">
          <div className="inline-flex p-4 bg-blue-600 rounded-3xl shadow-xl shadow-blue-200 mb-4 text-white">
            <Truck size={40} />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">TRANSTIMBIO</h1>
          <p className="text-slate-500 mt-2 font-medium">Inspección Preoperacional de Flota</p>
        </div>

        {/* Tarjeta de Formulario */}
        <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/60 p-8 border border-slate-100">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                Correo Electrónico
              </label>
              <input
                type="email"
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder:text-slate-400"
                placeholder="ejemplo@transtimbio.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                Contraseña
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg shadow-blue-100 flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {isLoading ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                'Iniciar Sesión'
              )}
            </button>
          </form>

          {/* Aviso de Seguridad */}
          <div className="mt-8 flex gap-3 p-4 bg-blue-50/50 rounded-xl border border-blue-100/50">
            <AlertCircle className="text-blue-600 shrink-0" size={20} />
            <p className="text-xs text-blue-800 leading-relaxed">
              El acceso es estrictamente para personal de operación y mantenimiento. 
              Recuerde que cada chequeo genera un reporte legal firmado.
            </p>
          </div>
        </div>
        
        <p className="text-center mt-8 text-slate-400 text-sm">
          v2.0.0 • Sistema Cloud-Ready
        </p>
      </div>
    </div>
  );
}