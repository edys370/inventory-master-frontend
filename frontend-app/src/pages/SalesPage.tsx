import { useEffect, useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

interface Sale {
  id: number;
  total: number;
  createdAt: string;
  client: {
    firstName: string;
    lastName: string;
  };
  details: any[];
}

export function SalesPage() {
  const [sales, setSales] = useState<Sale[]>([]);
  const navigate = useNavigate();

  const fetchSales = async () => {
    try {
      const res = await api.get('/ventas');
      setSales(res.data);
    } catch (error) {
      console.error('Error fetching sales:', error);
    }
  };

  useEffect(() => {
    fetchSales();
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
          <a className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-slate-500 hover:bg-slate-50 transition-colors" href="#">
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
          <a className="flex items-center gap-3 px-4 py-2.5 rounded-lg bg-slate-100 text-slate-900 font-bold transition-colors" href="#">
            <span className="material-symbols-outlined">sync_alt</span>
            <span className="text-sm font-medium">Transactions</span>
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
        
        {/* Cabecera Superior */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-10">
          <div className="flex items-center gap-4 flex-1">
            <h1 className="text-xl font-bold text-slate-900">Transaction History</h1>
          </div>
          <div className="flex items-center gap-4">
            <button 
              type="button"
              onClick={() => navigate('/ventas/nueva')}
              className="flex items-center gap-2 bg-[#006a61] hover:bg-[#005049] text-white px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider shadow-sm transition-all active:scale-95"
            >
              <span className="material-symbols-outlined text-[18px]">add</span>
              Initialize Sale
            </button>
          </div>
        </header>

        {/* Historial de Ventas */}
        <div className="p-6 max-w-[1440px] w-full mx-auto">
          <div className="bg-white border border-slate-200 rounded-lg shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/50">
              <span className="text-xs font-semibold text-slate-500">
                Displaying {sales.length} verified historical ledger transactions
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 text-[11px] uppercase font-bold border-b border-slate-200 tracking-wider">
                    <th className="px-6 py-3 w-32">Invoice Code</th>
                    <th className="px-6 py-3">Timestamp Node</th>
                    <th className="px-6 py-3">Assigned Operator Client</th>
                    <th className="px-6 py-3">Ledger Total</th>
                    <th className="px-6 py-3 text-right w-32">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {sales.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-12 text-center text-slate-400 font-medium">
                        <span className="material-symbols-outlined text-4xl mb-1 block text-slate-300">receipt_long</span>
                        No verified ledger entries recorded in system cluster.
                      </td>
                    </tr>
                  ) : (
                    sales.map((sale) => (
                      <tr key={sale.id} className="hover:bg-slate-50 transition-colors group">
                        <td className="px-6 py-4 font-mono text-xs text-slate-400">#TR-REC-{sale.id}</td>
                        <td className="px-6 py-4 text-slate-500 font-mono text-xs">
                          {new Date(sale.createdAt).toLocaleString()}
                        </td>
                        <td className="px-6 py-4">
                          <div className="font-semibold text-slate-900">
                            {sale.client ? `${sale.client.firstName} ${sale.client.lastName}` : 'Consumidor Final'}
                          </div>
                        </td>
                        <td className="px-6 py-4 font-mono font-bold text-emerald-600">
                          ${Number(sale.total).toFixed(2)}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                            <button 
                              type="button"
                              className="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-[11px] uppercase rounded transition-all tracking-wider flex items-center gap-1"
                              onClick={() => alert(`Visualizing metadata details for Node Receipt #${sale.id}`)}
                            >
                              <span className="material-symbols-outlined text-[14px]">visibility</span>
                              Review
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>

    </div>
  );
}