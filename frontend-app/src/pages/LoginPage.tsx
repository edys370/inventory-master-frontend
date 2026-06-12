import React, { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const res = await api.post('/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      navigate('/'); // Redirige a la raíz del Dashboard tras un login exitoso
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al iniciar sesión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#131b2e] min-h-screen flex flex-col font-sans text-slate-800 relative">
      {/* Layer de Fondo (Patrón Técnico Blueprint) */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute inset-0 opacity-30" 
          style={{ 
            backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px)', 
            backgroundSize: '24px 24px' 
          }}
        ></div>
      </div>

      {/* Contenedor Principal */}
      <main className="relative z-10 flex-grow flex items-center justify-center p-6">
        <div className="w-full max-w-[440px]">
          
          {/* Encabezado e Identidad de la Marca */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="w-12 h-12 bg-teal-600 flex items-center justify-center rounded-lg shadow-lg">
                <span className="material-symbols-outlined text-white text-[28px]">inventory_2</span>
              </div>
              <span className="text-white text-2xl font-semibold tracking-tight">Inventory Master</span>
            </div>
            <p className="text-slate-400 text-base">Industrial Precision Asset Management</p>
          </div>

          {/* Tarjeta de Login */}
          <div className="bg-white rounded-xl shadow-2xl overflow-hidden border border-slate-200/30">
            <div className="p-8">
              <h1 className="text-2xl font-semibold text-slate-800 mb-2">Welcome Back</h1>
              <p className="text-slate-500 mb-6 text-sm">Please enter your credentials to access the terminal.</p>

              {/* Mensaje de Error Dinámico */}
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm mb-4 animate-pulse">
                  {error}
                </div>
              )}

              {/* Formulario de Login */}
              <form onSubmit={handleLogin} className="space-y-6">
                
                {/* Campo de Correo Electrónico */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-600 block" htmlFor="email">
                    OPERATOR EMAIL
                  </label>
                  <div className="relative group">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-teal-600 transition-colors">
                      alternate_email
                    </span>
                    <input 
                      className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 transition-all focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-200/50" 
                      id="email" 
                      name="email" 
                      placeholder="operator@system.io" 
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* Campo de Contraseña */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-semibold text-slate-600 block" htmlFor="password">
                      ACCESS CODE
                    </label>
                    <a className="text-xs text-teal-600 hover:underline transition-all" href="#">
                      RECOVER ACCESS
                    </a>
                  </div>
                  <div className="relative group">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-teal-600 transition-colors">
                      lock_open
                    </span>
                    <input 
                      className="w-full pl-11 pr-20 py-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 transition-all focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-200/50" 
                      id="password" 
                      name="password" 
                      placeholder="••••••••••••" 
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* Botón de Submit Dinámico */}
                <button 
                  className={`w-full py-4 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold rounded-lg shadow-md transition-all active:scale-[0.98] flex items-center justify-center gap-2 uppercase tracking-widest ${loading ? 'opacity-70 cursor-wait' : ''}`} 
                  type="submit"
                  disabled={loading}
                >
                  <span>{loading ? 'AUTHENTICATING...' : 'INITIALIZE LOGIN'}</span>
                  {!loading && <span className="material-symbols-outlined text-[18px]">arrow_forward</span>}
                </button>
              </form>

              {/* Enlaces Alternativos */}
              <div className="mt-8 pt-6 border-t border-slate-100 text-center">
                <p className="text-slate-500 text-sm">
                  Unauthorized access is strictly monitored. 
                  <a className="text-teal-600 font-semibold hover:underline ml-1" href="#">Request Access</a>
                </p>
              </div>
            </div>

            {/* Barra de Estatus Inferior */}
            <div className="bg-slate-50 flex items-center justify-between px-8 py-3 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse"></span>
                <span className="text-xs text-slate-500 font-medium">SYSTEM OPERATIONAL</span>
              </div>
              <span className="text-xs text-slate-400">v2.4.0-PRIME</span>
            </div>
          </div>

          {/* Enlaces Periféricos del Footer */}
          <div className="mt-6 flex justify-center gap-6">
            <a className="text-slate-400 text-xs hover:text-white transition-colors" href="#">PRIVACY_PROTOCOL</a>
            <a className="text-slate-400 text-xs hover:text-white transition-colors" href="#">SYSTEM_STATUS</a>
            <a className="text-slate-400 text-xs hover:text-white transition-colors" href="#">SUPPORT_LINE</a>
          </div>
        </div>
      </main>

      {/* Detalle Industrial Flotante */}
      <div className="fixed bottom-6 right-6 opacity-20 pointer-events-none hidden lg:block">
        <div className="flex flex-col items-end gap-1 border-r-2 border-teal-500 pr-4">
          <span className="text-xs font-medium text-teal-400">LATENCY: 14MS</span>
          <span className="text-xs font-medium text-white">GRID_ALPHA_STABLE</span>
        </div>
      </div>
    </div>
  );
}