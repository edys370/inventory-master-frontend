import { useEffect, useState } from 'react';
import api from '../services/api';

export function DashboardPage() {
  const [stats, setStats] = useState({
    totalProducts: 0,
    lowStockCount: 0,
    todaySales: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/dashboard/stats');
        setStats(res.data);
      } catch (error) {
        console.error('Error fetching stats:', error);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-800 font-sans">
      
      {/* Barra de Navegación Lateral (Sidebar) */}
      <aside className="w-[280px] bg-white border-r border-slate-200 flex flex-col sticky top-0 h-screen shrink-0 z-20">
        <div className="p-6 flex items-center gap-2">
          <div className="w-8 h-8 bg-slate-900 flex items-center justify-center rounded-lg">
            <span className="material-symbols-outlined text-white text-lg">inventory_2</span>
          </div>
          <span className="text-lg font-bold text-slate-900 tracking-tight">Inventory Master</span>
        </div>
        
        <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
          <a className="flex items-center gap-3 px-4 py-2.5 rounded-lg bg-slate-100 text-slate-900 font-bold transition-colors" href="#">
            <span className="material-symbols-outlined">dashboard</span>
            <span className="text-sm font-medium">Dashboard</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-slate-500 hover:bg-slate-50 transition-colors" href="#">
            <span className="material-symbols-outlined">package_2</span>
            <span className="text-sm font-medium">Products</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-slate-500 hover:bg-slate-50 transition-colors" href="#">
            <span className="material-symbols-outlined">category</span>
            <span className="text-sm font-medium">Categories</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-slate-500 hover:bg-slate-50 transition-colors" href="#">
            <span className="material-symbols-outlined">person</span>
            <span className="text-sm font-medium">Clients</span>
          </a>
          <div className="pt-4 pb-2 px-4">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">System</span>
          </div>
          <a className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-slate-500 hover:bg-slate-50 transition-colors" href="#">
            <span className="material-symbols-outlined">api</span>
            <span className="text-sm font-medium">Hardware API</span>
          </a>
        </nav>
        
        <div className="p-4 border-t border-slate-200">
          <div className="flex items-center gap-3 p-2 rounded-xl bg-slate-50">
            <div className="w-10 h-10 rounded-full bg-slate-200 border border-slate-300 flex items-center justify-center">
              <span className="material-symbols-outlined text-slate-500">person</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-slate-800 truncate">Operator Terminal</p>
              <p className="text-[10px] text-slate-400 truncate">Master Admin</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Área de Contenido Principal */}
      <main className="flex-1 min-w-0 flex flex-col bg-slate-50">
        
        {/* Cabecera Superior (Top App Bar) */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-10">
          <div className="flex items-center gap-4 flex-1">
            <h1 className="text-xl font-bold text-slate-900">Operational Dashboard</h1>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse"></span>
            TERMINAL_ONLINE
          </div>
        </header>

        {/* Panel de Control de Métricas */}
        <div className="p-6 space-y-6 max-w-[1440px] w-full mx-auto">
          
          <div className="bg-white p-6 border border-slate-200 rounded-xl shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">System Overview</h2>
            <p className="text-sm text-slate-500 mt-1">Real-time infrastructure statistics and monitoring metrics telemetry.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Total Productos */}
            <div className="bg-white p-6 border border-slate-200 rounded-lg shadow-sm flex items-center justify-between group hover:border-slate-300 transition-colors">
              <div>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Total Products</p>
                <h2 className="text-3xl font-bold text-slate-900 mt-1">{stats.totalProducts}</h2>
              </div>
              <div className="p-4 bg-teal-50 text-teal-600 rounded-lg">
                <span className="material-symbols-outlined text-2xl">inventory_2</span>
              </div>
            </div>

            {/* Stock Bajo */}
            <div className="bg-white p-6 border border-slate-200 rounded-lg shadow-sm flex items-center justify-between group hover:border-slate-300 transition-colors">
              <div>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Low Stock Warning</p>
                <h2 className={`text-3xl font-bold mt-1 ${stats.lowStockCount > 0 ? 'text-red-600' : 'text-slate-900'}`}>
                  {stats.lowStockCount}
                </h2>
              </div>
              <div className={`p-4 rounded-lg ${stats.lowStockCount > 0 ? 'bg-red-50 text-red-600' : 'bg-slate-50 text-slate-400'}`}>
                <span className="material-symbols-outlined text-2xl">warning</span>
              </div>
            </div>

            {/* Ventas Hoy */}
            <div className="bg-white p-6 border border-slate-200 rounded-lg shadow-sm flex items-center justify-between group hover:border-slate-300 transition-colors">
              <div>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Today's Sales</p>
                <h2 className="text-3xl font-bold text-emerald-600 mt-1">
                  ${Number(stats.todaySales).toFixed(2)}
                </h2>
              </div>
              <div className="p-4 bg-emerald-50 text-emerald-600 rounded-lg">
                <span className="material-symbols-outlined text-2xl">payments</span>
              </div>
            </div>

          </div>

          {/* Sección de Mensaje Informativo de Terminal Estilo Stitch */}
          <div className="border border-dashed border-slate-200 bg-white/50 rounded-xl p-8 text-center max-w-xl mx-auto mt-8">
            <span className="material-symbols-outlined text-4xl text-slate-300">terminal</span>
            <h4 className="font-semibold text-slate-700 mt-2">Active Data Relays Secure</h4>
            <p className="text-xs text-slate-400 mt-1">Use the navigation menu to process new transaction nodes or map hardware classifications.</p>
          </div>

        </div>
      </main>

    </div>
  );
}