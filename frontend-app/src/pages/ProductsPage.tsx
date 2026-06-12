import React, { useEffect, useState } from 'react';
import api from '../services/api';

interface Category {
  id: number;
  name: string;
}

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  description?: string;
  categoryId: number;
  category: Category;
}

export function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  
  // Form states
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('0');
  const [categoryId, setCategoryId] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    try {
      const [prodRes, catRes] = await Promise.all([
        api.get('/productos'),
        api.get('/categorias')
      ]);
      setProducts(prodRes.data);
      setCategories(catRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const toggleDrawer = (product?: Product) => {
    if (product) {
      setEditingId(product.id);
      setName(product.name);
      setDescription(product.description || '');
      setPrice(product.price.toString());
      setStock(product.stock.toString());
      setCategoryId(product.categoryId.toString());
      setIsDrawerOpen(true);
    } else if (isDrawerOpen) {
      setIsDrawerOpen(false);
      setEditingId(null);
    } else {
      setEditingId(null);
      setName('');
      setDescription('');
      setPrice('');
      setStock('0');
      if (categories.length > 0) setCategoryId(categories[0].id.toString());
      setIsDrawerOpen(true);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = { 
        name, 
        description, 
        price: parseFloat(price), 
        stock: parseInt(stock), 
        categoryId: parseInt(categoryId) 
      };

      if (editingId) {
        await api.put(`/productos/${editingId}`, data);
      } else {
        await api.post('/productos', data);
      }
      setIsDrawerOpen(false);
      fetchData();
    } catch (error) {
      console.error('Error saving product:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('¿Estás seguro de eliminar este producto?')) return;
    try {
      await api.delete(`/productos/${id}`);
      fetchData();
    } catch (error) {
      alert('Error al eliminar producto');
    }
  };

  // Métricas dinámicas en tiempo real basadas en tu data
  const totalItemsCount = products.reduce((acc, p) => acc + p.stock, 0);
  const lowStockCount = products.filter(p => p.stock <= 5).length;
  const totalValue = products.reduce((acc, p) => acc + (p.price * p.stock), 0);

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
          <a className="flex items-center gap-3 px-4 py-2.5 rounded-lg bg-slate-100 text-slate-900 font-bold transition-colors" href="#">
            <span className="material-symbols-outlined">package_2</span>
            <span className="text-sm font-medium">Products</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-slate-500 hover:bg-slate-50 transition-colors" href="#">
            <span className="material-symbols-outlined">category</span>
            <span className="text-sm font-medium">Categories</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-slate-500 hover:bg-slate-50 transition-colors" href="#">
            <span className="material-symbols-outlined">warehouse</span>
            <span className="text-sm font-medium">Inventory</span>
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
            <h1 className="text-xl font-bold text-slate-900">Product Management</h1>
          </div>
          <div className="flex items-center gap-4">
            <button 
              type="button"
              onClick={() => toggleDrawer()}
              className="flex items-center gap-2 bg-[#006a61] hover:bg-[#005049] text-white px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider shadow-sm transition-all active:scale-95"
            >
              <span className="material-symbols-outlined text-[18px]">add</span>
              Add Product
            </button>
          </div>
        </header>

        {/* Rejilla de Indicadores (Stats Summary) */}
        <div className="p-6 space-y-6 max-w-[1440px] w-full mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white p-6 border border-slate-200 rounded-lg shadow-sm flex items-center gap-4">
              <div className="p-3 bg-teal-50 text-teal-600 rounded-lg">
                <span className="material-symbols-outlined">inventory_2</span>
              </div>
              <div>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Total Items</p>
                <h2 className="text-xl font-bold text-slate-900 mt-0.5">{totalItemsCount}</h2>
              </div>
            </div>
            <div className="bg-white p-6 border border-slate-200 rounded-lg shadow-sm flex items-center gap-4">
              <div className="p-3 bg-red-50 text-red-600 rounded-lg">
                <span className="material-symbols-outlined">warning</span>
              </div>
              <div>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Low Stock</p>
                <h2 className="text-xl font-bold text-red-600 mt-0.5">{lowStockCount}</h2>
              </div>
            </div>
            <div className="bg-white p-6 border border-slate-200 rounded-lg shadow-sm flex items-center gap-4">
              <div className="p-3 bg-slate-50 text-slate-600 rounded-lg">
                <span className="material-symbols-outlined">category</span>
              </div>
              <div>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Categories</p>
                <h2 className="text-xl font-bold text-slate-900 mt-0.5">{categories.length}</h2>
              </div>
            </div>
            <div className="bg-white p-6 border border-slate-200 rounded-lg shadow-sm flex items-center gap-4">
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg">
                <span className="material-symbols-outlined">payments</span>
              </div>
              <div>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Total Value</p>
                <h2 className="text-xl font-bold text-slate-900 mt-0.5">${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</h2>
              </div>
            </div>
          </div>

          {/* Sección de Tabla de Inventario */}
          <div className="bg-white border border-slate-200 rounded-lg shadow-sm overflow-hidden">
            <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/50">
              <span className="text-xs font-semibold text-slate-500">
                Displaying {products.length} operational asset tracks
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 text-[11px] uppercase font-bold border-b border-slate-200 tracking-wider">
                    <th className="px-6 py-3 w-24">Code</th>
                    <th className="px-6 py-3">Name</th>
                    <th className="px-6 py-3">Category</th>
                    <th className="px-6 py-3">Stock</th>
                    <th className="px-6 py-3">Price</th>
                    <th className="px-6 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {products.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-12 text-center text-slate-400 font-medium">
                        <span className="material-symbols-outlined text-4xl mb-1 block text-slate-300">inventory_2</span>
                        No active products found in local registry.
                      </td>
                    </tr>
                  ) : (
                    products.map((prod) => (
                      <tr key={prod.id} className="hover:bg-slate-50 transition-colors group">
                        <td className="px-6 py-4 font-mono text-xs text-slate-400">IM-AS-{prod.id}</td>
                        <td className="px-6 py-4">
                          <div className="font-semibold text-slate-900">{prod.name}</div>
                          {prod.description && <p className="text-xs text-slate-400 mt-0.5">{prod.description}</p>}
                        </td>
                        <td className="px-6 py-4">
                          <span className="px-2 py-0.5 bg-slate-100 border border-slate-200 rounded text-[10px] font-medium text-slate-600">
                            {prod.category?.name || 'UNASSIGNED'}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-1.5">
                            <span className={`w-2 h-2 rounded-full ${prod.stock > 5 ? 'bg-teal-500' : 'bg-red-500'}`}></span>
                            <span className={`font-bold ${prod.stock <= 5 ? 'text-red-600' : 'text-slate-800'}`}>{prod.stock}</span>
                            <span className="text-xs text-slate-400">units</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 font-mono font-bold text-slate-900">${Number(prod.price).toFixed(2)}</td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button 
                              type="button"
                              onClick={() => toggleDrawer(prod)}
                              className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 text-slate-500 hover:text-teal-600 transition-colors"
                            >
                              <span className="material-symbols-outlined text-[20px]">edit</span>
                            </button>
                            <button 
                              type="button"
                              onClick={() => handleDelete(prod.id)}
                              className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-red-50 text-slate-500 hover:text-red-600 transition-colors"
                            >
                              <span className="material-symbols-outlined text-[20px]">delete</span>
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

      {/* Capa de Fondo Oscuro del Drawer Deslizante */}
      {isDrawerOpen && (
        <div 
          onClick={() => toggleDrawer()}
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] transition-opacity duration-300 animate-in fade-in"
        ></div>
      )}

      {/* Panel Deslizante Lateral (Formulario Completo) */}
      <aside className={`fixed top-0 right-0 h-full w-full max-w-[450px] bg-white z-[101] border-l border-slate-200 shadow-2xl flex flex-col transition-transform duration-300 ease-in-out ${isDrawerOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <form onSubmit={handleSave} className="h-full flex flex-col justify-between">
          
          {/* Header del Formulario */}
          <div className="p-6 border-b border-slate-200 flex items-center justify-between bg-slate-50/50">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                {editingId ? 'Modify Inventory Item' : 'New Inventory Item'}
              </h3>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">
                {editingId ? 'Update Asset Database' : 'Manual Asset Registration'}
              </p>
            </div>
            <button 
              type="button"
              onClick={() => toggleDrawer()}
              className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-slate-200 text-slate-400 transition-colors"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          {/* Inputs del Formulario */}
          <div className="flex-1 overflow-y-auto p-6 space-y-5">
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Product Name</label>
              <input 
                type="text" 
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:border-slate-900 focus:bg-white focus:outline-none focus:ring-0 transition-all"
                placeholder="e.g. Industrial Drill Press X-2"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Category</label>
              <select 
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:border-slate-900 focus:bg-white focus:outline-none focus:ring-0 transition-all appearance-none"
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                required
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Allocated Stock</label>
                <input 
                  type="number" 
                  min="0"
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:border-slate-900 focus:bg-white focus:outline-none focus:ring-0 transition-all"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Unit Price ($)</label>
                <input 
                  type="number" 
                  step="0.01"
                  min="0"
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:border-slate-900 focus:bg-white focus:outline-none focus:ring-0 transition-all"
                  placeholder="0.00"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Description</label>
              <textarea 
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:border-slate-900 focus:bg-white focus:outline-none focus:ring-0 transition-all resize-none" 
                placeholder="Technical specifications and hardware details..." 
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              ></textarea>
            </div>
            
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Asset Media</label>
              <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer group">
                <span className="material-symbols-outlined text-3xl text-slate-400 group-hover:text-slate-600 transition-colors">cloud_upload</span>
                <p className="mt-2 text-xs text-slate-500">PNG or JPG protocols up to 10MB</p>
              </div>
            </div>
          </div>

          {/* Botones de Envío */}
          <div className="p-6 border-t border-slate-200 bg-slate-50 flex gap-4">
            <button 
              type="button"
              onClick={() => toggleDrawer()}
              className="flex-1 py-3 border border-slate-300 bg-white text-slate-600 text-xs font-bold uppercase rounded-lg hover:bg-slate-50 transition-all active:scale-95"
            >
              Cancel
            </button>
            <button 
              type="submit"
              disabled={loading}
              className="flex-1 py-3 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold uppercase rounded-lg shadow-md transition-all active:scale-95 tracking-wider disabled:opacity-50"
            >
              {loading ? 'STORING...' : (editingId ? 'Update Asset' : 'Register Item')}
            </button>
          </div>
          
        </form>
      </aside>

    </div>
  );
}