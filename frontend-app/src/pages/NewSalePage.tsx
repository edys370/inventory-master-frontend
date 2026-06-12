import { useEffect, useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
}

interface Client {
  id: number;
  firstName: string;
  lastName: string;
  identification: string;
}

interface CartItem {
  productId: number;
  name: string;
  price: number;
  quantity: number;
}

export function NewSalePage() {
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [selectedClientId, setSelectedClientId] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [pRes, cRes] = await Promise.all([
          api.get('/productos'),
          api.get('/clientes')
        ]);
        setProducts(pRes.data);
        setClients(cRes.data);
      } catch (error) {
        console.error('Error fetching checkout data:', error);
      }
    };
    fetchData();
  }, []);

  const addToCart = (product: Product) => {
    const existing = cart.find(item => item.productId === product.id);
    if (existing) {
      if (existing.quantity >= product.stock) return alert('No hay más stock asignado en inventario');
      setCart(cart.map(item => 
        item.productId === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      if (product.stock <= 0) return alert('Producto sin stock operativo disponible');
      setCart([...cart, { productId: product.id, name: product.name, price: product.price, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId: number) => {
    setCart(cart.filter(item => item.productId !== productId));
  };

  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const handleSubmit = async () => {
    if (!selectedClientId) return alert('Selecciona un cliente operativo');
    if (cart.length === 0) return alert('Agrega ítems de hardware al registro de venta');

    setLoading(true);
    try {
      await api.post('/ventas', {
        clientId: parseInt(selectedClientId),
        items: cart.map(item => ({ productId: item.productId, quantity: item.quantity }))
      });
      alert('Transacción de venta registrada con éxito');
      navigate('/ventas'); // Te redirigirá al listado histórico de transacciones
    } catch (error: any) {
      alert('Error: ' + (error.response?.data?.message || 'Fallo desconocido en el servidor'));
    } finally {
      setLoading(false);
    }
  };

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
      </aside>

      {/* Contenedor de Contenido Principal */}
      <main className="flex-1 min-w-0 flex flex-col bg-slate-50">
        
        {/* Cabecera Superior */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-10">
          <h1 className="text-xl font-bold text-slate-900">Initialize Transaction</h1>
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse"></span>
            DISPATCH_STATION_READY
          </div>
        </header>

        {/* Layout en Rejilla Modular de Dos Columnas */}
        <div className="p-6 max-w-[1440px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1">
          
          {/* Columna Izquierda (8 de 12 espacios): Catálogo de Selección de Ítems */}
          <div className="lg:col-span-7 space-y-4 overflow-y-auto max-h-[calc(100vh-120px)] pr-2 custom-scrollbar">
            <div className="bg-white p-4 border border-slate-200 rounded-xl shadow-sm">
              <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Select Available Hardware Assets</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {products.map(prod => (
                <div 
                  key={prod.id} 
                  className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between hover:border-slate-300 transition-colors"
                >
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 truncate">{prod.name}</h4>
                    <p className="text-xl font-mono font-bold text-teal-600 mt-2">${Number(prod.price).toFixed(2)}</p>
                    <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                      <span className={`w-1.5 h-1.5 rounded-full ${prod.stock > 0 ? 'bg-teal-500' : 'bg-red-500'}`}></span>
                      In-Stock: {prod.stock} units
                    </p>
                  </div>
                  
                  <button 
                    type="button"
                    onClick={() => addToCart(prod)}
                    disabled={prod.stock <= 0}
                    className="w-full mt-4 py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-slate-300 text-slate-700 disabled:opacity-40 disabled:cursor-not-allowed rounded-lg text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5"
                  >
                    <span className="material-symbols-outlined text-[16px]">add_shopping_cart</span>
                    STAGE ITEM
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Columna Derecha (5 de 12 espacios): Resumen del Carrito y Selección de Cliente */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl shadow-sm p-6 flex flex-col justify-between max-h-[calc(100vh-120px)]">
            <div className="flex flex-col space-y-4 flex-1 overflow-hidden">
              
              <h2 className="text-md font-bold text-slate-900 flex items-center gap-2 pb-2 border-b border-slate-100">
                <span className="material-symbols-outlined text-teal-600">receipt_long</span>
                Transaction Manifest
              </h2>

              {/* Selector de Cliente */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Target Operator Client</label>
                <div className="relative">
                  <select 
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:border-slate-900 focus:bg-white focus:outline-none focus:ring-0 appearance-none" 
                    value={selectedClientId} 
                    onChange={(e) => setSelectedClientId(e.target.value)}
                  >
                    <option value="">-- RESOLVE CLIENT NODE --</option>
                    {clients.map(c => (
                      <option key={c.id} value={c.id}>
                        {c.firstName} {c.lastName} [{c.identification}]
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Listado del Manifiesto / Carrito */}
              <div className="flex-1 overflow-y-auto pr-1 custom-scrollbar pt-2">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-100 text-slate-400 text-[10px] uppercase font-bold tracking-wider">
                      <th className="pb-2">Staged Asset</th>
                      <th className="pb-2 w-16 text-center">Qty</th>
                      <th className="pb-2 w-20 text-right">Subtotal</th>
                      <th className="pb-2 w-10 text-right"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50 text-xs">
                    {cart.map(item => (
                      <tr key={item.productId} className="hover:bg-slate-50/50 transition-colors">
                        <td className="py-3 font-semibold text-slate-800 truncate max-w-[150px]">{item.name}</td>
                        <td className="py-3 text-center font-mono font-medium text-slate-500">x{item.quantity}</td>
                        <td className="py-3 text-right font-mono font-bold text-slate-900">${(item.price * item.quantity).toFixed(2)}</td>
                        <td className="py-3 text-right">
                          <button 
                            type="button"
                            onClick={() => removeFromCart(item.productId)} 
                            className="text-slate-400 hover:text-red-600 transition-colors p-1"
                          >
                            <span className="material-symbols-outlined text-[16px]">delete</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                    {cart.length === 0 && (
                      <tr>
                        <td colSpan={4} className="py-12 text-center text-slate-400 font-medium">
                          <span className="material-symbols-outlined text-3xl mb-1 block text-slate-300">shopping_basket</span>
                          Manifest is empty.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Sumatoria Total y Botón de Commit */}
            <div className="border-t border-slate-200 pt-4 mt-4 bg-white">
              <div className="flex justify-between items-baseline mb-4">
                <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">Total Ledger Amount:</span>
                <span className="text-2xl font-mono font-bold text-slate-950">
                  ${total.toFixed(2)}
                </span>
              </div>
              <button 
                type="button"
                onClick={handleSubmit}
                disabled={loading}
                className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold uppercase rounded-lg shadow-md transition-all active:scale-[0.98] tracking-widest flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <span className="material-symbols-outlined text-[18px]">lock_status_saving</span>
                {loading ? 'PROCESSING RELAY...' : 'COMMIT TRANSACTION'}
              </button>
            </div>

          </div>

        </div>
      </main>

    </div>
  );
}